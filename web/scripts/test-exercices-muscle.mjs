/**
 * Les gabarits d'exercices de la leçon « muscle » : ce que le vérificateur commun ne voit pas.
 *   node scripts/test-exercices-muscle.mjs [--tirages 2000]
 * - l'appariement : la bonne option est recalculée à partir du texte des deux listes (FONCTIONS) ;
 * - le témoin de l'exercice 3 : posé seulement si le milieu empoisonné est dans l'expérience ;
 * - l'exercice 5 : chaque question qui renvoie à une figure la trouve (une figure par variante à figure) ;
 * - l'exercice 2 : deux pièges numériques de même valeur sont refusés ;
 * - toute étiquette d'erreur d'un tirage est déclarée dans `erreurs` du gabarit.
 */
import { EXERCICES } from "../src/components/pilote/exercices/muscle.js";
import { hasard } from "../src/components/pilote/exercices/hasard.js";

const n = Number(process.argv[process.argv.indexOf("--tirages") + 1]) || 2000;
const ex = Object.fromEntries(EXERCICES.map((e) => [e.id, e]));
const defauts = new Map();
const note = (d, g) => { if (!defauts.has(d)) defauts.set(d, g); };
const FONC = { "le Ca²⁺": "se fixe sur la troponine", "la troponine": "déplace la tropomyosine", "la tropomyosine": "recouvre ou découvre les sites de l’actine", "la fixation d’un ATP": "décroche la tête de l’actine", "l’hydrolyse de l’ATP": "redresse la tête", "le pivot de la tête": "tire l’actine vers le centre" };
let appar = 0;
for (let g = 1; g <= n; g++) {
  for (const e of EXERCICES) {
    const t = e.gen(hasard(g));
    for (const q of t.questions) for (const o of q.options || []) if (o.erreur && !e.erreurs.includes(o.erreur)) note(`${e.id} : étiquette non déclarée « ${o.erreur} »`, g);
    for (const q of t.questions) for (const p of q.pieges || []) if (!p.erreur || !e.erreurs.includes(p.erreur)) note(`${e.id} : piège sans étiquette déclarée`, g);
  }
  // exercice 4 : l'appariement
  const t4 = ex["cycle-mecanisme"].gen(hasard(g));
  const qa = t4.questions.find((q) => /Liste 1/.test(q.q));
  if (qa) {
    appar++;
    const m = qa.q.match(/Liste 1 : (.*?)\. Liste 2 : (.*?)\. Quels sont/);
    const l1 = m[1].split(" ; ").map((x) => x.replace(/^\d\. /, "")), l2 = Object.fromEntries(m[2].split(" ; ").map((x) => [x[0], x.slice(3)]));
    const juste = l1.map((nom, i) => `(${i + 1}, ${Object.keys(l2).find((k) => l2[k] === FONC[nom])})`).join(" ; ");
    const bonnes = qa.options.filter((o) => o.ok).map((o) => o.t);
    if (bonnes.length !== 1 || bonnes[0] !== juste) note(`appariement : option juste « ${bonnes[0]} » ≠ couples recalculés « ${juste} »`, g);
  }
  // exercice 3 : le témoin
  const t3 = ex["conditions-contraction"].gen(hasard(g));
  const temoin = t3.questions.some((q) => /témoin/.test(q.q));
  if (temoin && !/ATP, Ca²⁺ et poison de l’hydrolyse « ?/.test(t3.enonce) && !t3.enonce.includes("« ATP, Ca²⁺ et poison de l’hydrolyse »")) note("témoin posé sans milieu empoisonné", g);
  if (/On observe aucune/.test(t3.enonce)) note("énoncé : « On observe aucune »", g);
  // exercice 5 : les figures
  const t5 = ex["voies-atp"].gen(hasard(g));
  const nb = (t5.figure || "").split("<svg").length - 1;
  const veut = (t5.enonce.match(/Le graphique montre|Un schéma de synthèse/g) || []).length;
  if (nb !== veut) note(`exercice 5 : ${veut} figure(s) annoncée(s), ${nb} affichée(s)`, g);
  // exercice 2 : pièges distincts
  const q2 = ex["sarcomere-mesure"].gen(hasard(g)).questions[0];
  const vs = [q2.reponse, ...q2.pieges.map((p) => p.v)];
  if (new Set(vs.map((v) => v.toFixed(3))).size !== vs.length) note("exercice 2 : deux valeurs égales (réponse ou pièges)", g);
}
console.log(`${n} tirages, ${appar} appariements recalculés`);
if (defauts.size) { for (const [d, g] of defauts) console.log(`✗ ${d} (graine ${g})`); process.exit(1); }
console.log("test-exercices-muscle : aucun défaut ✓");
