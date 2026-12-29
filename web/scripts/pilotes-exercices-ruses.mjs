/**
 * pilotes-exercices-ruses — un élève qui ne sait rien peut-il réussir l'exercice ?
 *
 *   node scripts/pilotes-exercices-ruses.mjs [--pilote nom] [--tirages 300] [--porte] [--detail]
 *
 * Né de l'audit du 22 décembre 2026 (docs/audits/2026-12-22-audit-methode.md) : 42 relectures d'une autre
 * famille de modèles trouvaient, leçon après leçon, les mêmes défauts dans les exercices générés, alors
 * qu'un tirage par code les mesure. Le script tire chaque gabarit des centaines de fois et joue des ruses
 * sur chaque question à choix :
 *   R1  prendre l'option qui ressemble le plus aux deux autres (« vote par morceaux ») : information, hors porte,
 *       parce que la ressemblance calculée ne se voit à l'œil qu'une fois sur deux (vérifié sur des tirages) ;
 *   R2  prendre la plus longue ;
 *   R3  prendre la seule différente par la forme (seule chiffrée, seule justifiée, seule négative…) ;
 *   R4  prendre toujours la même place ;
 *   R5  lire la réponse dans une autre question du même exercice (elles sont à l'écran ensemble).
 * Une ruse est signalée quand elle réussit sur plus de SEUIL des tirages où la question sort, alors que le
 * hasard donne un tiers ; pour R5, plus d'un quart. Le plafond par leçon (pilotes-exercices-ruses.plafonds.json) ne fait que baisser.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CATALOGUE } from "../src/components/pilote/exercices/catalogue.js";
import { hasard } from "../src/components/pilote/exercices/hasard.js";

const ICI = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const val = (o, d) => (args.includes(o) ? args[args.indexOf(o) + 1] : d);
const SEUL = val("--pilote", null);
const TIRAGES = Number(val("--tirages", 300));
const PORTE = args.includes("--porte");
const DETAIL = args.includes("--detail");
const SEUIL = 0.65; // trois options : le hasard fait 0,33
const MIN = 30; // tirages où la question sort, au moins

/** Ce que l'élève lit : le TeX ramené à du texte. */
export const lu = (s) =>
  String(s ?? "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\\(?:left|right|displaystyle|mathrm|text|dfrac|frac|tfrac|,|;|!| )/g, " ")
    .replace(/\{,\}/g, ",")
    .replace(/[${}]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
/** Les morceaux qu'on compare d'une option à l'autre : mots, nombres, signes. */
const morceaux = (s) => lu(s).toLowerCase().match(/\\?[a-zà-öø-ÿœ]+|\d+(?:,\d+)?|[^\s\w]/gi) || [];
// un indice de formule (H_3O^+) ou un exposant n'est pas une valeur
const chiffree = (s) => /\d/.test(s.replace(/[_^]\s*[+−-]?\s*\d+/g, ""));
const justifiee = (s) => /\s:\s|(?<!\p{L})(car|donc|puisque)(?!\p{L})|(?<!\p{L})parce qu/u.test(s);
// lettres Unicode et non \b : \b coupe au « î » et lisait « ne » dans « chaîne », et il manquait « n’était »
const negative = (s) => /(?<!\p{L})(n['’]|(ne|pas|aucune?|jamais)(?!\p{L}))/iu.test(s);

/** L'option la plus proche des autres : la place du seul maximum, ou −1. */
function centrale(options) {
  const sacs = options.map((o) => morceaux(o.t));
  const note = sacs.map((a, i) =>
    sacs.reduce((n, b, j) => {
      if (i === j) return n;
      const reste = [...b];
      let c = 0;
      for (const x of a) { const k = reste.indexOf(x); if (k >= 0) { reste.splice(k, 1); c++; } }
      return n + (2 * c) / (a.length + b.length || 1);
    }, 0));
  const max = Math.max(...note);
  const ou = note.flatMap((x, i) => (max - x < 1e-9 ? [i] : []));
  const second = Math.max(...note.filter((x) => max - x >= 1e-9), 0);
  return ou.length === 1 && max - second > 0.08 ? ou[0] : -1;
}
function plusLongue(options) {
  const l = options.map((o) => lu(o.t).length);
  const max = Math.max(...l), i = l.indexOf(max);
  const autres = l.filter((_, j) => j !== i);
  const autre = Math.max(...autres);
  return max > 1.25 * autre && max - autre > 6 ? i : -1;
}
function seuleDeSaForme(options) {
  for (const f of [chiffree, justifiee, negative]) {
    const v = options.map((o) => f(lu(o.t)));
    const oui = v.filter(Boolean).length;
    if (options.length >= 3 && oui === 1) return v.indexOf(true);
    if (options.length >= 3 && oui === options.length - 1) return v.indexOf(false);
  }
  return -1;
}
const echapper = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
/** La bonne réponse de la question i se lit-elle dans l'intitulé d'une autre question ? */
function ailleurs(questions, i) {
  const q = questions[i];
  const autres = questions.filter((_, j) => j !== i).map((x) => lu(x.q));
  if (q.type === "qcm") {
    const bon = q.options.find((o) => o.ok);
    if (!bon) return false;
    const t = lu(bon.t);
    if (t.length < 8) return false;
    return autres.some((a) => a.toLowerCase().includes(t.toLowerCase()) && !q.options.some((o) => !o.ok && a.toLowerCase().includes(lu(o.t).toLowerCase())));
  }
  if (q.type === "nombre" && Number.isFinite(q.reponse)) {
    const formes = [2, 3, 4].map((n) => String(Number(q.reponse.toPrecision(n))).replace(".", ","));
    const utiles = [...new Set(formes)].filter((f) => f.replace(/[^\d]/g, "").replace(/^0+/, "").length >= 2 && !/^-?(10|100|1000)$/.test(f));
    const deja = lu(questions.enonce);
    return utiles.some((f) => {
      const re = new RegExp(`(^|[^\\d,])${echapper(f)}($|[^\\d,])`);
      return autres.some((a) => re.test(a)) && !re.test(deja);
    });
  }
  return false;
}

/** Le texte d'une question sans ses valeurs : deux tirages de la même question ont le même patron. */
const patron = (q) => q.q.replace(/\$[^$]*\$/g, "#").replace(/<[^>]*>/g, " ").replace(/[−-]?\d+(?:[,.]\d+)?/g, "#").replace(/\s+/g, " ").trim();

/** On compte par question, pas par place : une place qui sert plusieurs questions diluerait une question gagnable à tous les coups. */
export function ruses(ex, tirages = TIRAGES) {
  const Q = new Map();
  for (let g = 1; g <= tirages; g++) {
    let t;
    try { t = ex.gen(hasard(g)); } catch { continue; }
    const questions = Object.assign([...(t.questions || [])], { enonce: t.enonce });
    questions.forEach((q, i) => {
      const cle = `${i}|${patron(q)}`;
      const c = Q.get(cle) || { i, q: patron(q), n: 0, R1: 0, R2: 0, R3: 0, R5: 0, places: [], ex: {} };
      Q.set(cle, c);
      c.n++;
      const noter = (r) => { c[r]++; c.ex[r] ??= g; };
      if (q.type === "qcm" && q.options.length >= 3) {
        const bon = q.options.findIndex((o) => o.ok);
        c.places[bon] = (c.places[bon] || 0) + 1;
        if (centrale(q.options) === bon) noter("R1");
        if (plusLongue(q.options) === bon) noter("R2");
        if (seuleDeSaForme(q.options) === bon) noter("R3");
      }
      if (ailleurs(questions, i)) noter("R5");
    });
  }
  const trouves = [];
  const NOM = { R1: "l'option la plus proche des autres est la bonne", R2: "la plus longue est la bonne", R3: "la seule de sa forme est la bonne", R5: "la réponse se lit dans une autre question" };
  for (const c of Q.values()) {
    const ou = `question ${"abcdefgh"[c.i]} « ${c.q.slice(0, 60)} »`;
    if (c.n < MIN) continue;
    for (const r of ["R1", "R2", "R3", "R5"]) {
      const p = c[r] / c.n;
      // une réponse lisible ailleurs est un défaut dès qu'elle revient souvent, même sous le seuil des ruses
      if (p > (r === "R5" ? 0.25 : SEUIL)) trouves.push(`${r} ${ou} — ${NOM[r]} : ${Math.round(100 * p)} % des tirages (graine ${c.ex[r]})`);
    }
    const place = Math.max(0, ...c.places.map((x) => x || 0));
    if (place / c.n > SEUIL) trouves.push(`R4 ${ou} — la bonne réponse est à la même place : ${Math.round((100 * place) / c.n)} % des tirages`);
  }
  return trouves;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  let PLAFONDS = {};
  try { PLAFONDS = JSON.parse(readFileSync(path.join(ICI, "pilotes-exercices-ruses.plafonds.json"), "utf8")); } catch { /* première mesure */ }
  const parCode = {};
  let total = 0, rouge = false;
  for (const [pilote, liste] of Object.entries(CATALOGUE)) {
    if (SEUL && pilote !== SEUL) continue;
    const lignes = liste.flatMap((ex, k) => ruses(ex).map((d) => ({ code: d.slice(0, 2), t: `exercice ${k + 1} (${ex.id}) ${d}` })));
    const plafond = PLAFONDS[pilote] ?? 0;
    const porte = lignes.filter((l) => l.code !== "R1");
    const trop = porte.length > plafond;
    if (trop) rouge = true;
    total += porte.length;
    const c = {};
    for (const l of lignes) { c[l.code] = (c[l.code] || 0) + 1; parCode[l.code] = (parCode[l.code] || 0) + 1; }
    console.log(`${trop ? "✗" : porte.length < plafond ? "↓" : "✓"} ${pilote} : ${porte.length} signalement(s) (plafond ${plafond}) ${Object.entries(c).map(([a, b]) => `${a}×${b}`).join(" ")}`);
    if (DETAIL || (trop && PORTE)) for (const l of DETAIL ? lignes : porte) console.log(`    ${l.t}`);
  }
  console.log(`pilotes-exercices-ruses : ${total} signalement(s) R2 à R5, R1 pour information ; ${Object.entries(parCode).sort().map(([a, b]) => `${a}×${b}`).join(" ")}`);
  if (PORTE && rouge) { console.log("pilotes-exercices-ruses : une leçon dépasse son plafond ✗ (corriger le gabarit ; un plafond ne remonte pas)"); process.exit(1); }
}
