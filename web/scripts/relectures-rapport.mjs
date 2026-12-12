// Écrit le rapport d'un lot de la campagne « deux lecteurs spécialisés, correction, vérification du diff, reprise »
// à partir du résultat enregistré du workflow. Usage (depuis la racine du dépôt) :
//   node web/scripts/relectures-rapport.mjs <tâche.output> <numéro> <slug> <fichier « vu par la séance principale ».md>
import fs from "node:fs";
const [sortie, numero, slug, vuFichier] = process.argv.slice(2);
const R = JSON.parse(fs.readFileSync(sortie, "utf8")).result;
const VU = fs.readFileSync(vuFichier, "utf8");
const TITRES = { radioactivite: "Radioactivité", noyaux: "Noyaux, masse et énergie", "dipole-rc": "Dipôle RC", logarithme: "Logarithme", exponentielle: "Exponentielle", suites: "Suites", "expression-genetique": "Expression génétique", meiose: "Méiose", transmission: "Transmission" };
const pt = (p) => `- **${p.cle}** : ${p.defaut}${p.preuve ? `\n  - Preuve : ${p.preuve}` : ""}${p.correction ? `\n  - Correction proposée : ${p.correction}` : ""}`;
const liste = (a) => (a && a.length ? a.map(pt).join("\n") : "Aucun.");
const h = (c) => String(c || "").trim().split(/\s+/)[0];
const vu = (nom) => { const m = VU.match(new RegExp(`<!-- ${nom} -->\\n([\\s\\S]*?)(?=\\n<!-- |$)`)); return m ? m[1].trim() : "(rien noté)"; };
let m = `# Relectures spécialisées de ${R.resultats.map((r) => `\`/pilote/${r.nom}\``).join(", ")} : correction et vérification\n\n`;
m += `Leçons déjà en ligne, relues sur le commit ${R.base} par deux lecteurs à question unique, sans navigateur : science et calculs ; exercices (tirages par code, plus les captures de chaque exercice à 390 px). Puis, par leçon : un correcteur, un lecteur neuf sur le diff, une reprise, et ce que la séance principale a vu sur les captures avant de fusionner. Les constats sont enregistrés tels que rendus ; les hash sont ceux des branches locales \`lentilles/<leçon>\` et \`reprise/<leçon>\`, fusionnées telles quelles.\n\n`;
m += `| Leçon | Bloquants | À corriger | À discuter | Corrigés | Non corrigés | Vérification du diff | Commit fusionné |\n|---|---|---|---|---|---|---|---|\n`;
for (const r of R.resultats) {
  const st = {}; for (const c of r.corrige.constats || []) st[c.statut] = (st[c.statut] || 0) + 1;
  m += `| ${TITRES[r.nom] || r.nom} | ${r.relu.bloquants.length} | ${r.relu.aCorriger.length} | ${r.relu.aDiscuter.length} | ${st["corrigé"] || 0} | ${(st["non corrigé"] || 0) + (st["sans objet"] || 0)} | ${r.verif.bloquants.length} bloquant(s), ${r.verif.aCorriger.length} à corriger | ${h(r.commit)} |\n`;
}
m += `\n`;
for (const r of R.resultats) {
  m += `## ${TITRES[r.nom] || r.nom} (\`/pilote/${r.nom}\`)\n\n`;
  m += `### 1. Les deux lecteurs (commit ${R.base})\n\n#### Bloquants (${r.relu.bloquants.length})\n\n${liste(r.relu.bloquants)}\n\n#### À corriger (${r.relu.aCorriger.length})\n\n${liste(r.relu.aCorriger)}\n\n#### À discuter (${r.relu.aDiscuter.length})\n\n${liste(r.relu.aDiscuter)}\n\n`;
  if (r.relu.nonVerifie) m += `Non vérifié par les lecteurs : ${r.relu.nonVerifie}\n\n`;
  m += `### 2. La correction (commit ${h(r.corrige.commit)})\n\n${r.corrige.resume || ""}\n\n${(r.corrige.constats || []).map((c) => `- ${c.cle} — **${c.statut}**${c.note ? ` : ${c.note}` : ""}`).join("\n")}\n\nContrôles rendus par le correcteur : ${r.corrige.controles || ""}\n\nNon vérifié par le correcteur : ${r.corrige.nonVerifie || ""}\n\n`;
  m += `### 3. La vérification du diff par un lecteur neuf (${R.base} → ${h(r.corrige.commit)})\n\n#### Bloquants (${r.verif.bloquants.length})\n\n${liste(r.verif.bloquants)}\n\n#### À corriger (${r.verif.aCorriger.length})\n\n${liste(r.verif.aCorriger)}\n\nNon vérifié : ${r.verif.nonVerifie || ""}\n\n`;
  m += `### 4. La reprise (commit ${h(r.reprise.commit)})\n\n${r.reprise.resume || ""}\n\n${(r.reprise.constats || []).map((c) => `- ${c.cle} — **${c.statut}**${c.note ? ` : ${c.note}` : ""}`).join("\n")}\n\nContrôles : ${r.reprise.controles || ""}\n\nNon vérifié : ${r.reprise.nonVerifie || ""}\n\n`;
  m += `### 5. Vu par la séance principale avant la fusion\n\n${vu(r.nom)}\n\n`;
}
const commun = vu("commun");
if (commun !== "(rien noté)") m += `## Ce qui vaut pour tout le lot\n\n${commun}\n`;
const f = `docs/revue-externe/rapports/${numero}-relectures-specialisees-${slug}.md`;
fs.writeFileSync(f, m);
console.log(f, m.length, "caractères");
