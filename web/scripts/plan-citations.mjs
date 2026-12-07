// Usage (depuis la racine du dépôt) : node web/scripts/plan-citations.mjs docs/refonte/specs/<plan>.md
// Une citation non retrouvée n'est pas forcément fausse : les formules du plan sont recomposées en clair, et les
// lignes de « copie modèle » du plan ne sont pas des citations. Elle désigne ce qu'il faut comparer à la main.
// Vérifie que les citations entre guillemets de la section « Au bac » d'un plan se retrouvent mot pour mot dans docs/sujets/.
import fs from "node:fs";
import path from "node:path";
const plan = process.argv[2];
const s = fs.readFileSync(plan, "utf8");
const sec = s.slice(s.indexOf("\n## 7."), s.indexOf("\n## 8."));
const norm = (x) => x.replace(/^\s*>\s?/gm, "").replace(/[*_`$\\{}]/g, "").replace(/\\text/g, "").replace(/\s+/g, " ").replace(/[’']/g, "'").replace(/ | /g, " ").trim().toLowerCase();
const fichiers = [];
const marche = (d) => { for (const f of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, f.name); if (f.isDirectory()) marche(p); else if (f.name.endsWith(".md")) fichiers.push(p); } };
marche("docs/sujets");
const corpus = fichiers.map((f) => [f, norm(fs.readFileSync(f, "utf8"))]);
const cit = [...sec.matchAll(/«\s*([^»]{40,})\s*»/g)].map((m) => m[1]);
let ok = 0; const ko = [];
for (const c of cit) {
  // une citation peut porter des coupes « […] » ou « … » : on vérifie chaque morceau d'au moins 25 caractères
  const morceaux = c.split(/\[…\]|…|\[\.\.\.\]/).map(norm).filter((x) => x.length >= 25);
  const tous = morceaux.every((m) => corpus.some(([, t]) => t.includes(m)));
  if (tous) ok++; else ko.push(c.slice(0, 150));
}
console.log(`${path.basename(plan)} : ${cit.length} citation(s) longue(s) dans « Au bac », ${ok} retrouvée(s) mot pour mot, ${ko.length} non retrouvée(s)`);
for (const k of ko) console.log("  ✗ «", k, "»");
