/**
 * questions-pilote — ce que gemini-cle.mjs et questionnaire.mjs partagent pour poser les questions d'une leçon
 * pilote sans en montrer la clé : le mélange des options, leur étiquetage A, B, C, le regroupement des étapes
 * par partie, et le chargement des gabarits d'exercices et de leurs outils de comparaison.
 */
import path from "node:path";
import { pathToFileURL } from "node:url";
import { PILOTE } from "./pilote-etapes.mjs";

export const LETTRES = ["A", "B", "C", "D", "E"];

/** Mélange les options avec `rng` (de hasard.js) ; rend { affichees:[{lettre,t,ok}], lettreJuste }. */
export function presenter(rng, opts) {
  const m = rng.melange(opts.map((o) => ({ t: o.t, ok: !!o.ok })));
  const affichees = m.map((o, i) => ({ ...o, lettre: LETTRES[i] }));
  return { affichees, lettreJuste: affichees.find((o) => o.ok).lettre };
}
export const ligneOpts = (aff) => aff.map((o) => `   ${o.lettre}. ${o.t}`).join("\n");

/** Les étapes regroupées par partie : Map(beat → [[étape, indice]]), dans l'ordre. */
export function etapesParPartie(STEPS) {
  const parBeat = new Map();
  STEPS.forEach((st, i) => { (parBeat.get(st.beat ?? 0) || parBeat.set(st.beat ?? 0, []).get(st.beat ?? 0)).push([st, i]); });
  return parBeat;
}

const imp = (f) => import(pathToFileURL(path.join(PILOTE, f)).href);
/** { hasard, CATALOGUE, proche, lireNombre, normaliser } : le hasard des tirages, les gabarits, la comparaison. */
export async function chargerExercices() {
  const { hasard } = await imp("exercices/hasard.js");
  const { CATALOGUE } = await imp("exercices/catalogue.js");
  const { proche, lireNombre } = await imp("exercices/nombre.js");
  const { normaliser } = await imp("exercices/modele.js");
  return { hasard, CATALOGUE, proche, lireNombre, normaliser };
}
