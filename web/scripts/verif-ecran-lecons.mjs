/**
 * verif-ecran-lecons — quelles leçons pilotes `scripts/verif-commit.sh` doit parcourir avec pilotes-fuites-ecran.
 *
 *   node scripts/verif-ecran-lecons.mjs <commit> [--base origin/claude/vibrant-fermi-v1lxj5]   (depuis web/)
 *
 * Écrit une ligne : « aucune », « toutes », ou les noms séparés par des virgules. Les fichiers comparés sont ceux
 * qui changent entre la base commune du commit avec la branche visée et le commit (ce que la PR apporte).
 *
 *   - un fichier propre à une leçon (src/components/pilote/<nom>-*.js, <Nom>Pilote.tsx, src/app/pilote/<nom>/…) :
 *     cette leçon ; ses exercices (…/exercices/…) ne comptent pas : pilotes-fuites-ecran ne lit que la leçon ;
 *   - tout autre fichier qui peut changer l'écran ou la mesure (le reste de src/, les dépendances, la configuration
 *     de Next et de Tailwind, le parcours et l'analyse, la liste des leçons, les plafonds) : toutes, comme la CI ;
 *   - le reste (content/, docs/, les autres scripts) : rien.
 * En cas de doute, toutes : le but est que verif-commit ne laisse pas passer ce que la CI fera tomber.
 */
import { execFileSync } from "node:child_process";
import { PILOTES } from "./lib/pilotes-ecran.mjs";

const args = process.argv.slice(2);
const commit = args.find((a) => !a.startsWith("--")) || "HEAD";
const iBase = args.indexOf("--base");
const base = iBase >= 0 ? args[iBase + 1] : "origin/claude/vibrant-fermi-v1lxj5";
const git = (...a) => execFileSync("git", a, { encoding: "utf8" }).trim();

let fichiers;
try {
  const mb = git("merge-base", base, commit);
  fichiers = git("diff", "--name-only", mb, commit).split("\n").filter(Boolean);
} catch {
  console.log("toutes"); // base injoignable : on ne sait pas ce qui a changé
  process.exit(0);
}

const parLongueur = [...PILOTES].sort((a, b) => b.length - a.length);
const pascal = (nom) => nom.split("-").map((m) => m[0].toUpperCase() + m.slice(1)).join("");
const PARTAGES = [
  /^web\/src\//,
  /^web\/package(-lock)?\.json$/,
  /^web\/(next|tailwind|postcss)\.config\./,
  /^web\/public\//,
  /^web\/scripts\/lib\/(pilotes-ecran|fuites-ecran-analyse|banc-navigateur)\.mjs$/,
  /^web\/scripts\/pilotes-fuites-ecran(\.plafonds\.json|\.mjs)$/,
  /^web\/scripts\/pilotes-parcours\.mjs$/,
];

const touchees = new Set();
let toutes = false;
for (const f of fichiers) {
  const composant = f.match(/^web\/src\/components\/pilote\/([^/]+)$/);
  const page = f.match(/^web\/src\/app\/pilote\/([^/]+)\/(.+)$/);
  if (/^web\/src\/components\/pilote\/exercices\//.test(f) || (page && page[2].startsWith("exercices/"))) continue;
  let nom = null;
  if (composant) {
    const b = composant[1];
    nom = parLongueur.find((p) => b.startsWith(`${p}-`) || b === `${pascal(p)}Pilote.tsx`) ?? null;
  } else if (page && PILOTES.includes(page[1])) {
    // pilote.css de logarithme est la feuille de style de toutes les leçons
    nom = page[1] === "logarithme" && page[2] === "pilote.css" ? null : page[1];
  }
  if (nom) touchees.add(nom);
  else if (PARTAGES.some((r) => r.test(f))) toutes = true;
}
console.log(toutes ? "toutes" : touchees.size ? [...touchees].join(",") : "aucune");
