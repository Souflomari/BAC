/**
 * pilotes-paris — chaque pari dit à l'élève, après son choix, quelle option était la bonne.
 *
 *   node --no-warnings scripts/pilotes-paris.mjs [--pilote nom] [--porte] [--detail]
 *
 * Un pari est une question sans option `ok` : il n'est pas noté. Il porte `vrai: true` sur l'option que la leçon
 * établit, ou, si aucune ou plusieurs sont défendables, la raison dans `sansMarque`. Aucun plafond : un seul défaut
 * fait échouer --porte. Le script lit la présence des marques, pas leur justesse : elle reste au relecteur.
 * Il relit aussi les « Explique-moi autrement » (étape visée, réponse donnée) et compte les questions qui n'en ont pas.
 * Il tient aussi le bilan de fin de leçon : une seule règle, dans le noyau (`ctx.bilan()`), jamais recopiée.
 */
import { readFileSync } from "node:fs";
import { chargerEtapes, cheminMoteur, pilotesConnus } from "./lib/pilote-etapes.mjs";
import { defautsAutrement, defautsDesParis, defautsDuBilan, parisDe } from "./lib/paris-marques.mjs";

const args = process.argv.slice(2);
const SEUL = args.includes("--pilote") ? args[args.indexOf("--pilote") + 1] : null;
const DETAIL = args.includes("--detail");
const lecons = pilotesConnus().filter((l) => !SEUL || l === SEUL);
if (!lecons.length) { console.error(`leçon inconnue : ${SEUL}`); process.exit(2); }

let defauts = 0, paris = 0;
const sans = [], plusLoin = [];
let enScene = 0, ecrites = 0, manquent = 0;
for (const lecon of lecons) {
  const { STEPS, autrement } = await chargerEtapes(lecon);
  for (const s of parisDe(STEPS)) {
    paris++;
    if (s.pari.sansMarque) sans.push(`${lecon} / ${s.cle} : ${s.pari.sansMarque}`);
    if (s.pari.apresScene) enScene++;
    if (s.pari.tranche) plusLoin.push(`${lecon} / ${s.cle} : à partir de « ${s.pari.tranche} »`);
  }
  const autre = defautsAutrement(STEPS, autrement);
  ecrites += Object.keys(autrement || {}).length; manquent += autre.sans.length;
  if (DETAIL && autrement && autre.sans.length) console.log(`  sans autre explication — ${lecon} : ${autre.sans.join(", ")}`);
  for (const d of autre.defauts) { defauts++; console.log(`✗ ${lecon} / ${d.cle} : ${d.defaut}`); }
  for (const d of defautsDuBilan(readFileSync(cheminMoteur(lecon), "utf8"))) { defauts++; console.log(`✗ ${lecon} / bilan : ${d}`); }
  for (const d of defautsDesParis(STEPS)) { defauts++; console.log(`✗ ${lecon} / ${d.cle} : ${d.defaut}`); }
}
console.log(`${lecons.length} leçon(s), ${paris} paris, ${sans.length} sans marque, ${plusLoin.length} à marque différée, ${enScene} à la fin de la scène, ${defauts} défaut(s)`);
console.log(`« Explique-moi autrement » : ${ecrites} écrites, ${manquent} questions n'en ont pas encore`);
if (DETAIL || sans.length) for (const l of sans) console.log(`  sans marque — ${l}`);
if (DETAIL) for (const l of plusLoin) console.log(`  différée — ${l}`);
process.exit(args.includes("--porte") && defauts ? 1 : 0);
