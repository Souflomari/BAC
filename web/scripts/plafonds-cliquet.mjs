/**
 * plafonds-cliquet — un plafond ne remonte pas tout seul.
 *
 * POURQUOI. Les contrôles à plafond (`pilotes-fuites`, `pilotes-fuites-ecran`) tolèrent un nombre de
 * signalements par leçon, écrit dans un fichier `*.plafonds.json`. La règle : un plafond ne peut que
 * baisser, et une leçon nouvelle part de zéro. Rien ne la tenait : un agent chargé de « faire passer les
 * contrôles » peut relever le plafond au lieu de corriger, et l'a fait (dosage inscrit à 2 le 2026-12-03).
 * Ce contrôle compare chaque fichier de plafonds à sa version sur la branche de référence et refuse toute
 * hausse et toute entrée nouvelle au-dessus de zéro, sauf dérogation écrite avec sa raison dans
 * `plafonds-derogations.json` — fichier que seul le responsable de la fusion modifie.
 *
 *   node scripts/plafonds-cliquet.mjs [--porte] [--base origin/claude/vibrant-fermi-v1lxj5]   (depuis web/)
 *
 * Sans référence joignable (clone superficiel, fichier absent de la référence), le contrôle le dit et
 * passe : il ne peut rien comparer.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";

const args = process.argv.slice(2);
const porte = args.includes("--porte");
const iBase = args.indexOf("--base");
const base = iBase >= 0 ? args[iBase + 1] : "origin/claude/vibrant-fermi-v1lxj5";

const git = (...a) => execFileSync("git", a, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
const DEROG = "scripts/plafonds-derogations.json";
const derogations = existsSync(DEROG) ? JSON.parse(readFileSync(DEROG, "utf8")) : {};

let ecarts = 0, compares = 0;
for (const f of readdirSync("scripts").filter((n) => n.endsWith(".plafonds.json")).sort()) {
  const ici = JSON.parse(readFileSync(`scripts/${f}`, "utf8"));
  let ref;
  try { ref = JSON.parse(git("show", `${base}:web/scripts/${f}`)); }
  catch { console.log(`· ${f} : absent de ${base} (ou référence injoignable), rien à comparer`); continue; }
  compares++;
  for (const [lecon, valeur] of Object.entries(ici)) {
    const avant = ref[lecon];
    const hausse = avant === undefined ? valeur > 0 : valeur > avant;
    if (!hausse) continue;
    const d = derogations[f]?.[lecon];
    if (d && typeof d.raison === "string" && d.raison.trim() && valeur <= d.valeur) continue;
    ecarts++;
    console.log(avant === undefined
      ? `✗ ${f} : « ${lecon} » entre à ${valeur}. Une leçon nouvelle part de zéro : corrige les signalements, ou demande une dérogation motivée.`
      : `✗ ${f} : « ${lecon} » passe de ${avant} à ${valeur}. Un plafond ne remonte pas : corrige, ou demande une dérogation motivée.`);
  }
}
console.log(ecarts === 0
  ? `plafonds-cliquet : ${compares} fichier(s) comparé(s) à ${base}, aucune hausse ✓`
  : `plafonds-cliquet : ${ecarts} hausse(s) sans dérogation (${DEROG})`);
process.exit(porte && ecarts > 0 ? 1 : 0);
