// lecon-sdk.mjs <consigne.txt> <sortie.jsonl> <modèle> <plafond en $> <dossier du dépôt>
// Fait tourner une consigne par le SDK d'agents, payée par la clé BAC_CLE_API passée à ce seul processus
// (scripts/lecon-par-credit-api.sh, ADR 0051).
//
// La séance reste OUVERTE tant que le travail n'est pas rendu. Une consigne donnée d'un bloc finit avec le premier
// tour : or ce tour ne fait que lancer le workflow, qui tourne ensuite des heures en tâche de fond (le 8 décembre,
// deux lancements se sont arrêtés ainsi à 0,13 $, sans leçon). L'entrée est donc un flux qu'on ne ferme que
// lorsque le modèle écrit la marque de fin, qu'une erreur arrive (plafond de dépense compris), ou qu'un tour
// s'achève sans aucune tâche de fond et que rien ne se passe pendant cinq minutes.
import fs from "node:fs";
import { query } from "@anthropic-ai/claude-agent-sdk";

const [, , consigne, sortie, modele, plafond, cwd] = process.argv;
const MARQUE = "LEÇON RENDUE";
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(CLAUDE|SESSION_INGRESS_URL$|MAX_THINKING_TOKENS$|BAC_CLE_API$)/.test(k)));
env.ANTHROPIC_API_KEY = process.env.BAC_CLE_API;
if (process.env.LECON_API_CONFIG) env.CLAUDE_CONFIG_DIR = process.env.LECON_API_CONFIG;

let fermer;
const fin = new Promise((r) => { fermer = r; });
async function* entree() {
  const texte = `${fs.readFileSync(consigne, "utf8")}\n\nQuand tout est fini (et seulement alors), termine ton dernier message par la ligne : ${MARQUE}`;
  yield { type: "user", message: { role: "user", content: texte }, parent_tool_use_id: null };
  await fin;
}

const out = fs.createWriteStream(sortie, { flags: "a" });
let code = 1, taches = 0, repos = null;
// la durée est bornée ici (et non par `timeout`, qui mettrait le processus dans un autre groupe que son lanceur)
const heures = Number(process.env.LECON_API_HEURES || 11);
setTimeout(() => { fermer(); setTimeout(() => process.exit(code), 120000).unref(); }, heures * 3600 * 1000).unref();
const options = { cwd, model: modele, maxBudgetUsd: Number(plafond), permissionMode: "auto", settingSources: ["user", "project", "local"], systemPrompt: { type: "preset", preset: "claude_code" }, env };
for await (const m of query({ prompt: entree(), options })) {
  out.write(JSON.stringify(m) + "\n");
  if (repos) { clearTimeout(repos); repos = null; }
  if (m.type === "system" && m.subtype === "background_tasks_changed") taches = (m.tasks || []).length;
  if (m.type === "result") {
    code = m.is_error ? 1 : 0;
    if (m.is_error || String(m.result || "").includes(MARQUE)) fermer();
    else if (taches === 0) repos = setTimeout(fermer, 5 * 60 * 1000);
  }
}
out.end();
process.exitCode = code;
