// lecon-sdk.mjs <consigne.txt> <sortie.jsonl> <modèle> <plafond en $> <dossier du dépôt>
// Fait tourner une consigne par le SDK d'agents, payée par la clé BAC_CLE_API passée à ce seul processus.
import fs from "node:fs";
import { query } from "@anthropic-ai/claude-agent-sdk";
const [, , consigne, sortie, modele, plafond, cwd] = process.argv;
const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(CLAUDE|SESSION_INGRESS_URL$|MAX_THINKING_TOKENS$|BAC_CLE_API$)/.test(k)));
env.ANTHROPIC_API_KEY = process.env.BAC_CLE_API;
if (process.env.LECON_API_CONFIG) env.CLAUDE_CONFIG_DIR = process.env.LECON_API_CONFIG;
const out = fs.createWriteStream(sortie, { flags: "a" });
let code = 1;
for await (const m of query({
  prompt: fs.readFileSync(consigne, "utf8"),
  options: { cwd, model: modele, maxBudgetUsd: Number(plafond), permissionMode: "auto", settingSources: ["user", "project", "local"], systemPrompt: { type: "preset", preset: "claude_code" }, env },
})) {
  out.write(JSON.stringify(m) + "\n");
  if (m.type === "result") code = m.is_error ? 1 : 0;
}
out.end();
process.exitCode = code;
