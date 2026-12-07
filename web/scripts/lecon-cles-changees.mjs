// Les clés d'étapes dont le texte a changé entre deux commits : depuis la racine du dépôt, node web/scripts/lecon-cles-changees.mjs <base> <tête> <leçon>
import { execSync } from "node:child_process";
const [base, tete, nom] = process.argv.slice(2);
const f = `web/src/components/pilote/${nom}-moteur.js`;
const src = execSync(`git show ${tete}:${f}`, { encoding: "utf8", maxBuffer: 1e8 }).split("\n");
const diff = execSync(`git diff -U0 ${base} ${tete} -- ${f}`, { encoding: "utf8", maxBuffer: 1e8 });
const cles = new Set();
for (const m of diff.matchAll(/^@@ -\d+(?:,\d+)? \+(\d+)(?:,(\d+))? @@/gm)) {
  const d = Number(m[1]), n = m[2] === undefined ? 1 : Number(m[2]);
  for (let l = d; l < d + Math.max(n, 1); l++) {
    let k = null;
    for (let i = Math.min(l, src.length) - 1; i >= 0 && !k; i--) { const c = src[i].match(/\bcle\s*:\s*['"`]([\w-]+)['"`]/); if (c) k = c[1]; }
    cles.add(k || "(avant la première étape)");
  }
}
console.log(nom + " : " + [...cles].join(","));
