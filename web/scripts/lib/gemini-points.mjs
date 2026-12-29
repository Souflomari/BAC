/**
 * gemini-points — le format commun de gemini-plan.mjs et gemini-relecture.mjs :
 * trois listes (Bloquant / À corriger / À discuter), chaque point avec sa clé d'étape et sa correction en une phrase.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { bilan, BudgetAtteint, AucunModele } from "../gemini.mjs";
import { WEB } from "./pilote-etapes.mjs";

export const SCHEMA_POINTS = {
  type: "object",
  properties: {
    points: {
      type: "array",
      items: {
        type: "object",
        properties: {
          niveau: { type: "string", enum: ["Bloquant", "À corriger", "À discuter"] },
          etape: { type: "string", description: "la clé ou le numéro de l'étape (ou de la question, de la partie) concernée" },
          point: { type: "string", description: "le défaut, avec la citation exacte qui le prouve" },
          preuve: { type: "string", description: "le calcul, la phrase ou la règle qui établit le défaut" },
          correction: { type: "string", description: "la correction, en une phrase" },
        },
        required: ["niveau", "etape", "point", "preuve", "correction"],
      },
    },
    non_verifie: { type: "string", description: "ce que tu n'as pas pu vérifier avec ce seul texte" },
  },
  required: ["points", "non_verifie"],
};

export const NIVEAUX = ["Bloquant", "À corriger", "À discuter"];

export function markdownPoints({ titre, intro, rep, avertissement }) {
  const pts = (rep && rep.json && rep.json.points) || [];
  const b = bilan();
  const L = [`# ${titre}`, "", intro, ""];
  if (avertissement) L.push(`> ${avertissement}`, "");
  if (rep && !pts.length) L.push("> **Aucun point signalé.** Ce n'est pas la preuve que le texte est sain : un petit modèle qui répond vite et sans rien trouver n'a probablement pas lu avec soin. Relancer avec un modèle plus fort avant de s'y fier.", "");
  for (const n of NIVEAUX) {
    const l = pts.filter((p) => p.niveau === n);
    L.push(`## ${n} (${l.length})`, "");
    if (!l.length) L.push("Aucun.", "");
    l.forEach((p, i) => L.push(`${i + 1}. **${p.etape}** — ${p.point}`, `   - Preuve : ${p.preuve}`, `   - Correction : ${p.correction}`, ""));
  }
  L.push("## Décompte", "", `- Bloquant ${pts.filter((p) => p.niveau === "Bloquant").length} · À corriger ${pts.filter((p) => p.niveau === "À corriger").length} · À discuter ${pts.filter((p) => p.niveau === "À discuter").length}`);
  L.push(`- Modèle : ${(rep && rep.modele) || "aucun"} · jetons ${b.entree} en entrée, ${b.sortie} en sortie · coût estimé ${b.cout_usd.toFixed(3)} $ (prix rapportés, à revérifier ; plafond ${b.plafond_usd} $)`);
  L.push("", "## Ce qui n'a pas été vérifié", "", (rep && rep.json && rep.json.non_verifie) || "—", "");
  return L.join("\n");
}

/** Écrit le rapport (.md et .json) et rend le chemin sans extension. */
export function ecrire(dossier, nom, md, json) {
  const d = path.resolve(dossier || path.join(WEB, ".gemini-rapports"));
  mkdirSync(d, { recursive: true });
  const base = path.join(d, `${nom}-${new Date().toISOString().slice(0, 16).replace(/[:T]/g, "-")}`);
  writeFileSync(`${base}.md`, md);
  writeFileSync(`${base}.json`, JSON.stringify(json, null, 2));
  return base;
}

/** Message d'erreur lisible pour un script qui n'a pas pu appeler le modèle ; rend le code de sortie. */
export function echec(e) {
  if (e instanceof BudgetAtteint || e instanceof AucunModele) { console.error(`\n${e.message}`); return 2; }
  console.error(`\n${e.message}`);
  return 1;
}
