// @ts-nocheck
/**
 * Les exercices de la leçon « Les limites » (V3), huit gabarits.
 * Format : voir modele.js. Chaque réponse est calculée ici ; le vérificateur (scripts/pilotes-exercices.mjs)
 * rejoue des centaines de tirages et refuse un leurre qui se confond avec la bonne réponse. Chaque leurre
 * mène à un résultat faux (règle B3) et porte le nom de son erreur.
 *
 * Plan d'auteur : docs/refonte/specs/limites-continuite.md §8. Capacités : celles du cadre 2025,
 * `1.2.1` (continuité en un point) pour tous les gabarits, plus `1.2.22` (SExp) et `1.3.16` (SM) pour
 * les seules asymptotes horizontales et verticales (gabarits 1, 3 et 7), déclarées ensemble pour les
 * quatre filières. Formulations des sujets : « Etudier la continuité de f au point a », « Montrer que f
 * est continue à droite au point 0 », « la droite d'équation x = a est asymptote à la courbe (C) ».
 * Niveaux : le gabarit 1 est une application (1), le gabarit 8 une synthèse (3), les autres un
 * entraînement (2) ; le poids de tirage par filière (H1/H2/H3 : 50/35/15 en SExp, 40/40/20 en SM) est une
 * lecture de l'auteur, à relire, et n'est pas porté par ce fichier. Le gabarit 2 (b), la quantité
 * conjuguée, est un entraînement : aucun sujet transcrit n'en a besoin (note d'auteur, hors des textes affichés).
 * Saisie : fraction exacte ou décimal, tolérance absolue 0,005 toujours inférieure à |réponse| ; une
 * réponse 0 ou infinie se demande en QCM.
 */
import { frTex } from "./nombre.js";

const pgcd = (x, y) => (y ? pgcd(y, x % y) : Math.abs(x));
const CAP = ["maths-sexp 1.2.1", "maths-sm 1.2.1"];
const CAP_ASY = [...CAP, "maths-sexp 1.2.22", "maths-sm 1.3.16"];
const TOL = { abs: 0.005 };
/** un entier, un décimal exact (trois décimales au plus) ou une fraction simplifiée, pour KaTeX */
const nb = (x) => {
  if (Number.isInteger(x)) return String(x);
  for (const d of [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 1e-9) { const g = pgcd(Math.abs(n), d), N = n / g, D = d / g; return D === 1 ? String(N) : N < 0 ? `-\\dfrac{${-N}}{${D}}` : `\\dfrac{${N}}{${D}}`; }
  }
  return frTex(x, 3);
};
const frac = (n, d) => nb(n / d);
const signe = (b) => (b < 0 ? `- ${-b}` : `+ ${b}`);
/** un polynôme à partir de ses coefficients, du plus haut degré au terme constant : [2, -3, 1] → 2x^{2}-3x+1 */
const poly = (cs) => {
  const m = cs.length - 1;
  let s = "";
  cs.forEach((c, i) => {
    const e = m - i;
    if (c === 0) return;
    const v = e === 0 ? String(Math.abs(c)) : Math.abs(c) === 1 ? "" : String(Math.abs(c));
    const x = e === 0 ? "" : e === 1 ? "x" : `x^{${e}}`;
    s += (s ? (c < 0 ? "-" : "+") : c < 0 ? "-" : "") + v + x;
  });
  return s || "0";
};
/** le monôme c·x^e : mono(-1, 1) → -x ; mono(5, 2) → 5x^{2} */
const mono = (c, e) => poly([c, ...Array(e).fill(0)]);
/** x^i pour un diviseur : x ou x^{i} */
const xp = (i) => (i === 1 ? "x" : `x^{${i}}`);
/** le facteur (x − z), sans parenthèses quand z = 0 */
const pf = (z) => (z === 0 ? "x" : z > 0 ? `(x-${z})` : `(x+${-z})`);
const INF = (s) => (s > 0 ? "+\\infty" : "-\\infty");
/** retire les options qui se confondent (même texte) en gardant la bonne */
const sansDoublon = (opts) => {
  const vus = new Set(opts.filter((o) => o.ok).map((o) => String(o.t)));
  return opts.filter((o) => (o.ok ? true : vus.has(String(o.t)) ? false : (vus.add(String(o.t)), true)));
};
/** les leurres numériques : retire ceux qui se confondent avec la bonne réponse ou entre eux */
const distincts = (rep, pieges) => {
  const vus = [rep];
  return pieges.filter((p) => {
    if (!Number.isFinite(p.v) || vus.some((v) => Math.abs(v - p.v) <= 0.011)) return false;
    vus.push(p.v);
    return true;
  });
};
/** le polynôme P mis sous la forme a + c1/x + c2/x² + … (terme de plus haut degré en facteur) : [3, -5, 2] → 3-\dfrac{5}{x}+\dfrac{2}{x^{2}} */
const reduit = (P) => String(P[0]) + P.slice(1).map((c, i) => (c === 0 ? "" : `${c < 0 ? "-" : "+"}\\dfrac{${Math.abs(c)}}{${xp(i + 1)}}`)).join("");
const sgn = (x) => (x > 0 ? 1 : -1);
/** un entier dans le texte courant : le vrai signe moins */
const mn = (v) => String(v).replace("-", "−");

export const EXERCICES = [
  /* 1 — limite d'un polynôme ou d'un quotient de polynômes à l'infini */
  {
    id: "lim-infini",
    titre: "Une limite à l’infini",
    niveau: 1,
    capacites: CAP_ASY,
    erreurs: ["« ∞ − ∞ » prise pour 0", "l’infini opposé", "forme indéterminée prise pour une absence de limite", "« ∞/∞ » prise pour 1", "quotient des termes constants", "quotient des coefficients de tête, degrés ignorés", "asymptote verticale écrite pour une limite finie", "limite finie sans asymptote horizontale", "asymptote refusée : limite jugée inexistante"],
    gen(h) {
      const lead = () => h.pick([-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6]);
      const low = () => h.int(-9, 9);
      const mk = (deg, a) => [a, ...Array.from({ length: deg }, (_, i) => (i === 0 ? h.pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]) : low()))];
      const borne = h.pick([1, -1]), bt = borne > 0 ? "+\\infty" : "-\\infty", bs = borne > 0 ? "+" : "−";
      const poly1 = h.pick([true, false, false]);
      if (poly1) {
        const m = h.pick([2, 3]), a = lead(), P = mk(m, a);
        // un vrai « ∞ − ∞ » : le terme suivant est de signe opposé au terme de tête en la borne
        P[1] = -sgn(a) * borne * h.int(1, 9);
        const s = sgn(a) * (borne < 0 && m % 2 ? -1 : 1);
        const opts = sansDoublon([
          { t: `$${INF(s)}$`, ok: true },
          { t: `$${INF(-s)}$`, fb: `Tu as mal géré le signe : le terme de plus haut degré $${poly([a, ...Array(m).fill(0)])}$ tend vers $${INF(s)}$ en $${bt}$ (parité de l’exposant, signe du coefficient).`, erreur: "l’infini opposé" },
          { t: "$0$", fb: "Tu as pris « ∞ − ∞ » pour 0. Un polynôme a, à l’infini, la limite de son terme de plus haut degré.", erreur: "« ∞ − ∞ » prise pour 0" },
          { t: "c’est une forme indéterminée : pas de limite", fb: "Tu as jugé la forme indéterminée sans la lever. En mettant le terme de plus haut degré en facteur, la limite se lit.", erreur: "forme indéterminée prise pour une absence de limite" },
        ]);
        return {
          enonce: `<p>Soit $f(x) = ${poly(P)}$.</p>`,
          questions: [{ type: "qcm", q: `Calculer $\\displaystyle\\lim_{x \\to ${bt}} f(x)$.`, sujet: "la limite d’un polynôme à l’infini", options: h.melange(opts) }],
          correction: [
            { tex: `f(x) = ${xp(m)}\\left(${a}${P.slice(1).map((c, i) => (c === 0 ? "" : `${c < 0 ? "-" : "+"}\\dfrac{${Math.abs(c)}}{${xp(i + 1)}}`)).join("")}\\right)`, r: "On met le terme de plus haut degré en facteur." },
            { t: `$${xp(m)}$ tend vers $${m % 2 === 0 || borne > 0 ? "+" : "-"}\\infty$ en $${bt}$ et la parenthèse vers $${a}$ : la limite est $${INF(s)}$.` },
          ],
        };
      }
      const m = h.pick([1, 2, 3]), n = h.pick([1, 2, 3]);
      let a, d;
      do { a = lead(); d = lead(); } while (a === d);
      const P = mk(m, a), Q = mk(n, d), c0 = P[m], e0 = Q[n], r = a / d;
      const enonce = `<p>Soit $f(x) = \\dfrac{${poly(P)}}{${poly(Q)}}$.</p>`;
      const qLim = `Calculer $\\displaystyle\\lim_{x \\to ${bt}} f(x)$.`;
      const qs = [];
      let corr;
      if (m === n) {
        const ps = distincts(r, [
          { v: 1, fb: "Tu as lu « ∞/∞ » comme 1. Ce n’est pas une valeur : on met le terme de plus haut degré en facteur en haut et en bas.", erreur: "« ∞/∞ » prise pour 1" },
          ...(e0 !== 0 ? [{ v: c0 / e0, fb: "Tu as pris le quotient des termes constants. À l’infini, ce sont les termes de plus haut degré qui l’emportent.", erreur: "quotient des termes constants" }] : []),
        ]);
        qs.push({ type: "nombre", q: qLim + " (valeur exacte ou approchée à $0{,}01$ près)", sujet: "un quotient de polynômes de même degré à l’infini", reponse: r, tol: TOL, indice: "Mets le terme de plus haut degré en facteur en haut et en bas.", pieges: ps });
        corr = [{ tex: `\\lim_{x \\to ${bt}} f(x) = \\dfrac{${a}}{${d}} = ${nb(r)}`, r: "Les termes de plus haut degré ont le même degré : la limite est le quotient de leurs coefficients." }];
      } else if (m > n) {
        const s = sgn(r) * (borne < 0 && (m - n) % 2 ? -1 : 1);
        const opts = sansDoublon([
          { t: `$${INF(s)}$`, ok: true },
          { t: `$${INF(-s)}$`, fb: `Tu as mal géré le signe : le quotient des termes de plus haut degré est $\\dfrac{${a}}{${d}}\\,x^{${m - n}}$, qui tend vers $${INF(s)}$ en $${bt}$.`, erreur: "l’infini opposé" },
          { t: `$${nb(r)}$`, fb: "Tu as pris le quotient des coefficients de tête, comme si les degrés étaient égaux. Ici le haut a un degré plus grand que le bas.", erreur: "quotient des coefficients de tête, degrés ignorés" },
          { t: "c’est une forme indéterminée : pas de limite", fb: "Tu as jugé la forme indéterminée sans la lever. Le quotient des termes de plus haut degré donne un infini.", erreur: "forme indéterminée prise pour une absence de limite" },
        ]);
        qs.push({ type: "qcm", q: qLim, sujet: "un quotient dont le haut a le plus haut degré", options: h.melange(opts) });
        corr = [
          { tex: `f(x) = \\dfrac{${xp(m)}\\left(${reduit(P)}\\right)}{${xp(n)}\\left(${reduit(Q)}\\right)} = ${xp(m - n)} \\times \\dfrac{${reduit(P)}}{${reduit(Q)}}`, r: "On met le terme de plus haut degré en facteur en haut et en bas, puis on simplifie." },
          { t: `$${xp(m - n)}$ tend vers $${m - n === 0 || (m - n) % 2 === 0 || borne > 0 ? "+" : "-"}\\infty$ en $${bt}$ et le quotient vers $\\dfrac{${a}}{${d}} = ${nb(r)}$ : la limite est $${INF(s)}$.` },
        ];
      } else {
        const constOk = e0 !== 0 && c0 !== 0 && Math.abs(c0 / e0 - r) > 1e-9 && Math.abs(c0 / e0 - 1) > 1e-9;
        const faux = constOk ? c0 / e0 : 1;
        const opts = sansDoublon([
          { t: "$0$", ok: true },
          { t: `$${nb(r)}$`, fb: "Tu as pris le quotient des coefficients de tête, comme si les degrés étaient égaux. Ici le bas a un degré plus grand que le haut.", erreur: "quotient des coefficients de tête, degrés ignorés" },
          constOk ?{ t: `$${nb(faux)}$`, fb: "Tu as pris le quotient des termes constants. À l’infini, ils ne comptent pas.", erreur: "quotient des termes constants" } : { t: "$1$", fb: "Tu as lu « ∞/∞ » comme 1. Ce n’est pas une valeur.", erreur: "« ∞/∞ » prise pour 1" },
          { t: "c’est une forme indéterminée : pas de limite", fb: "Tu as jugé la forme indéterminée sans la lever. Le bas l’emporte : le quotient tend vers 0.", erreur: "forme indéterminée prise pour une absence de limite" },
        ]);
        qs.push({ type: "qcm", q: qLim, sujet: "un quotient dont le bas a le plus haut degré", options: h.melange(opts) });
        corr = [
          { tex: `f(x) = \\dfrac{${xp(m)}\\left(${reduit(P)}\\right)}{${xp(n)}\\left(${reduit(Q)}\\right)} = \\dfrac{1}{${xp(n - m)}} \\times \\dfrac{${reduit(P)}}{${reduit(Q)}}`, r: "On met le terme de plus haut degré en facteur en haut et en bas, puis on simplifie." },
          { t: `$\\dfrac{1}{${xp(n - m)}}$ tend vers $0$ en $${bt}$ et le quotient vers $\\dfrac{${a}}{${d}} = ${nb(r)}$ : la limite est $0$.` },
        ];
      }
      if (m <= n && h.pick([true, false])) {
        const l = m === n ? r : 0;
        qs.push({ type: "qcm", q: `Interpréter géométriquement ce résultat : que peut-on dire de la courbe $(C)$ de $f$ en $${bt}$ ?`, sujet: "l’asymptote horizontale", options: h.melange(sansDoublon([
          { t: "la droite d’équation $y = \\ell$ est asymptote à la courbe $(C)$, où $\\ell$ est la limite trouvée", ok: true },
          { t: "la droite d’équation $x = \\ell$ est asymptote à la courbe $(C)$, où $\\ell$ est la limite trouvée", fb: "Tu as écrit l’asymptote comme une droite verticale. Une limite finie ℓ à l’infini donne une asymptote horizontale, d’équation $y = ℓ$.", erreur: "asymptote verticale écrite pour une limite finie" },
          { t: "la courbe $(C)$ n’a pas d’asymptote horizontale : seule une limite infinie donne une asymptote", fb: "Tu as cru qu’une limite finie à l’infini ne donne pas d’asymptote. C’est l’inverse : $y = ℓ$ est asymptote horizontale.", erreur: "limite finie sans asymptote horizontale" },
          { t: "la courbe $(C)$ n’a pas d’asymptote : la limite n’existe pas", fb: "Tu as jugé la forme indéterminée sans la lever. La limite existe : $f$ a une limite finie ℓ à l’infini, et $y = ℓ$ est asymptote horizontale.", erreur: "asymptote refusée : limite jugée inexistante" },
        ])) });
        corr.push({ t: `La droite d’équation $y = ${nb(l)}$ est asymptote à $(C)$ en $${bt}$.` });
      }
      return { enonce, questions: qs, correction: corr };
    },
  },

  /* 2 — 0/0 : le facteur qui s'annule (a), la quantité conjuguée (b) */
  {
    id: "lim-zero-zero",
    titre: "Une limite en un point",
    niveau: 2,
    capacites: CAP,
    erreurs: ["« 0/0 » prise pour 0", "terme dominant appliqué en un point fini", "quotient des termes constants appliqué en un point", "conjugué multiplié en haut seulement", "terme constant du conjugué perdu"],
    gen(h) {
      if (h.pick([true, false])) {
        // (a) N = (x − r)(x − s), D = (x − r)(x − u), présentés développés
        let r, s, u;
        do { r = h.int(-3, 4); s = h.int(-5, 5); u = h.int(-5, 5); } while (s === r || u === r || s === u);
        const rep = (r - s) / (r - u);
        const N = [1, -(r + s), r * s], D = [1, -(r + u), r * u];
        const fac = (z) => (z === 0 ? "x" : z > 0 ? `x-${z}` : `x+${-z}`);
        const ps = distincts(rep, [
          { v: 0, fb: "Tu as lu « 0/0 » comme 0. Ce n’est pas une valeur : on factorise et on simplifie par $" + fac(r) + "$.", erreur: "« 0/0 » prise pour 0" },
          { v: 1, fb: "Tu as pris le quotient des coefficients de tête, qui sert à l’infini. Ici $x$ tend vers " + mn(r) + " : on cherche le facteur qui s’annule.", erreur: "terme dominant appliqué en un point fini" },
          ...(u !== 0 ? [{ v: s / u, fb: "Tu as pris le quotient des termes constants, $\\dfrac{" + r * s + "}{" + r * u + "}$ : il ne dit rien en " + mn(r) + ". Il faut le facteur qui s’annule.", erreur: "quotient des termes constants appliqué en un point" }] : []),
        ]);
        return {
          enonce: `<p>Soit $f(x) = \\dfrac{${poly(N)}}{${poly(D)}}$ pour $x \\neq ${r}$ et $x \\neq ${u}$.</p>`,
          questions: [{ type: "nombre", q: `Calculer $\\displaystyle\\lim_{x \\to ${r}} f(x)$ (valeur exacte ou approchée à $0{,}01$ près).`, sujet: "un quotient de polynômes « 0/0 » en un point", reponse: rep, tol: TOL, indice: `${mn(r)} annule le haut et le bas : mets $${fac(r)}$ en facteur des deux.`, pieges: ps }],
          correction: [
            { tex: `f(x) = \\dfrac{${pf(r)}${pf(s)}}{${pf(r)}${pf(u)}} = \\dfrac{${fac(s)}}{${fac(u)}}`, r: `Le haut et le bas s’annulent en ${mn(r)} : ils ont le facteur $${fac(r)}$ (pour $x \\neq ${r}$).` },
            { tex: `\\lim_{x \\to ${r}} f(x) = \\dfrac{${r - s}}{${r - u}} = ${nb(rep)}`, r: "On remplace $x$ dans le quotient simplifié." },
          ],
        };
      }
      // (b) (√(x + k) − c)/(x − r), conjugué : k = c² − r
      const c = h.pick([1, 2, 3, 4]), r = h.pick([-3, -2, -1, 0, 1, 2, 3].filter((v) => c * c - v > 0 && v + (c * c - v) > 0));
      const k = c * c - r, rep = 1 / (2 * c);
      const rac = `\\sqrt{x ${signe(k)}}`;
      const ps = distincts(rep, [
        { v: 1, fb: "Tu as multiplié le haut seulement par le conjugué : le nombre change. Il faut multiplier aussi le bas.", erreur: "conjugué multiplié en haut seulement" },
        { v: 1 / c, fb: "Tu as perdu le +" + c + " du conjugué : le dénominateur est $\\sqrt{x " + signe(k) + "} + " + c + "$, qui vaut $2 \\times " + c + "$ en " + mn(r) + ".", erreur: "terme constant du conjugué perdu" },
        { v: 0, fb: "Tu as lu « 0/0 » comme 0. Ce n’est pas une valeur : on multiplie par la quantité conjuguée.", erreur: "« 0/0 » prise pour 0" },
      ]);
      const xr = r === 0 ? "x" : r > 0 ? `x-${r}` : `x+${-r}`;
      return {
        enonce: `<p>Soit $f(x) = \\dfrac{${rac} - ${c}}{${xr}}$ pour $x > ${-k}$, $x \\neq ${r}$.</p>`,
        questions: [{ type: "nombre", q: `Calculer $\\displaystyle\\lim_{x \\to ${r}} f(x)$ (valeur exacte ou approchée à $0{,}01$ près).`, sujet: "la quantité conjuguée", reponse: rep, tol: TOL, indice: `Multiplie le haut et le bas par $${rac} + ${c}$.`, pieges: ps }],
        correction: [
          { tex: `f(x) = \\dfrac{(${rac} - ${c})(${rac} + ${c})}{(${xr})(${rac} + ${c})}`, r: "On multiplie en haut et en bas par la quantité conjuguée : $(a - b)(a + b) = a^2 - b^2$." },
          { tex: `= \\dfrac{${xr}}{(${xr})(${rac} + ${c})} = \\dfrac{1}{${rac} + ${c}}`, r: "On simplifie par $" + xr + "$." },
          { tex: `\\lim_{x \\to ${r}} f(x) = \\dfrac{1}{${c} + ${c}} = ${nb(rep)}`, r: "On remplace $x$ par " + mn(r) + "." },
        ],
      };
    },
  },

  /* 3 — signe, limite infinie et asymptotes */
  {
    id: "lim-signe-asymptote",
    titre: "Une limite en une valeur interdite",
    niveau: 2,
    capacites: CAP_ASY,
    erreurs: ["signe du côté ignoré", "forme déterminée jugée indéterminée", "asymptote verticale écrite y = a", "asymptote verticale refusée : limites différentes de chaque côté", "asymptote verticale refusée : limite jugée inexistante", "asymptote horizontale écrite x = α", "asymptote horizontale écrite y = a"],
    gen(h) {
      let a, al, be;
      do { a = h.int(-4, 4); al = h.pick([-3, -2, -1, 1, 2, 3]); be = h.int(-9, 9); } while (al * a + be === 0 || a === al || be === 0);
      const N = al * a + be, cote = h.pick([1, -1]), cs = cote > 0 ? "^{+}" : "^{-}";
      const s = sgn(N) * cote;
      const xa = a === 0 ? "x" : a > 0 ? `x-${a}` : `x+${-a}`;
      const num = poly([al, be]);
      const q1 = sansDoublon([
        { t: `$${INF(s)}$`, ok: true },
        { t: `$${INF(-s)}$`, fb: `Tu as oublié le signe du côté : le numérateur tend vers $${N}$ et $${xa}$ est ${cote > 0 ? "positif" : "négatif"} pour $x ${cote > 0 ? ">" : "<"} ${a}$ : le quotient est ${s > 0 ? "positif" : "négatif"}.`, erreur: "signe du côté ignoré" },
        { t: "c’est une forme indéterminée : pas de limite", fb: `Ce n’est pas une forme indéterminée : le numérateur tend vers $${N}$, un nombre non nul, et le dénominateur vers 0. Le quotient est un infini, avec un signe.`, erreur: "forme déterminée jugée indéterminée" },
      ]);
      const q2 = sansDoublon([
        { t: `la droite d’équation $x = ${a}$ est asymptote à la courbe $(C)$`, ok: true },
        { t: `la droite d’équation $y = ${a}$ est asymptote à la courbe $(C)$`, fb: `Tu as écrit l’asymptote comme une droite horizontale. Une limite infinie en ${mn(a)} donne une asymptote verticale, d’équation $x = ${a}$.`, erreur: "asymptote verticale écrite y = a" },
        { t: "aucune asymptote : les limites à gauche et à droite diffèrent", fb: "Tu as cru qu’il faut la même limite des deux côtés. Une limite infinie d’un seul côté suffit pour l’asymptote verticale.", erreur: "asymptote verticale refusée : limites différentes de chaque côté" },
        { t: `aucune asymptote : la limite en ${mn(a)} n’existe pas`, fb: `Tu as cru que la limite n’existe pas. Elle existe : le numérateur tend vers $${N}$, un nombre non nul, et le dénominateur vers 0 ; c’est un infini, qui donne une asymptote verticale.`, erreur: "asymptote verticale refusée : limite jugée inexistante" },
      ]);
      const q3 = sansDoublon([
        { t: `la droite d’équation $y = ${al}$`, ok: true },
        { t: `la droite d’équation $x = ${al}$`, fb: `Tu as écrit l’asymptote comme une droite verticale. La limite en $+\\infty$ vaut ${mn(al)} : l’asymptote est horizontale, d’équation $y = ${al}$.`, erreur: "asymptote horizontale écrite x = α" },
        { t: `la droite d’équation $y = ${a}$`, fb: `Tu as repris la valeur interdite ${mn(a)}. L’asymptote horizontale a pour équation $y = ℓ$, où ℓ = ${mn(al)} est la limite en $+\\infty$.`, erreur: "asymptote horizontale écrite y = a" },
      ]);
      return {
        enonce: `<p>Soit $f(x) = \\dfrac{${num}}{${xa}}$, définie sur $\\mathbb{R} \\setminus \\{${a}\\}$, et $(C)$ sa courbe représentative.</p>`,
        questions: [
          { type: "qcm", q: `Calculer $\\displaystyle\\lim_{x \\to ${a}${cs}} f(x)$.`, sujet: "le signe d’une limite infinie", options: h.melange(q1) },
          { type: "qcm", q: `Interpréter géométriquement le résultat : ${"on peut dire que"}…`, sujet: "l’asymptote verticale", options: h.melange(q2) },
          { type: "qcm", q: `On a aussi $\\displaystyle\\lim_{x \\to +\\infty} f(x) = ${al}$. Quelle droite est asymptote à $(C)$ en $+\\infty$ ?`, sujet: "l’asymptote horizontale", options: h.melange(q3) },
        ],
        correction: [
          { tex: `\\lim_{x \\to ${a}} (${num}) = ${N} \\neq 0`, r: "Le numérateur tend vers un nombre non nul." },
          { tex: `\\lim_{x \\to ${a}${cs}} f(x) = ${INF(s)}`, r: `Le dénominateur tend vers 0 par valeurs ${cote > 0 ? "positives" : "négatives"} : le signe du quotient est celui de ${mn(N)} × ${cote > 0 ? "(+)" : "(−)"}.` },
          { t: `La droite d’équation $x = ${a}$ est asymptote verticale à $(C)$ ; la droite d’équation $y = ${al}$ est asymptote horizontale en $+\\infty$.` },
        ],
      };
    },
  },

  /* 4 — deux formules qui se recollent : continuité au point a, paramètre m */
  {
    id: "continuite-morceaux",
    titre: "Deux formules, un point",
    niveau: 2,
    capacites: CAP,
    erreurs: ["paramètre égalé à la limite d’un seul morceau", "signe perdu en déplaçant un terme", "une seule limite latérale vérifiée"],
    gen(h) {
      const P2 = h.pick([
        { tex: "x^{2}", f: (x) => x * x },
        { tex: "-x^{2}", f: (x) => -x * x },
        { tex: "2x", f: (x) => 2 * x },
        { tex: "x^{2}-x", f: (x) => x * x - x },
      ]);
      let k, b, a, m;
      do { k = h.pick([-4, -3, -2, -1, 1, 2, 3, 4]); b = h.int(-6, 6); a = h.int(-2, 3); m = k * a + b - P2.f(a); } while (P2.f(a) === 0 || m === 0);
      const gauche = k * a + b;
      const ps = distincts(m, [
        { v: gauche, fb: `Tu as égalé $m$ à la limite à gauche, ${mn(gauche)}. Mais $s(${a}) = ${P2.f(a)} + m$ : c’est cette valeur qui doit valoir ${mn(gauche)}.`, erreur: "paramètre égalé à la limite d’un seul morceau" },
        { v: gauche + P2.f(a), fb: `Tu as perdu un signe en déplaçant ${mn(P2.f(a))} : de $${P2.f(a)} + m = ${gauche}$, on tire $m = ${gauche} - ${P2.f(a)}$.`.replace("- -", "+ "), erreur: "signe perdu en déplaçant un terme" },
      ]);
      const lg = `\\lim_{x \\to ${a}^{-}} s(x)`;
      const q2 = sansDoublon([
        { t: `$s(${a}) = ${lg}$ : la valeur en ${mn(a)} est égale à la limite à gauche`, ok: true },
        { t: `$m = ${lg}$ : le paramètre est égal à la limite à gauche`, fb: `Tu as égalé $m$ à la limite à gauche. C’est $s(${a}) = ${P2.f(a)} + m$, la valeur en ${mn(a)}, qui doit être égale à la limite à gauche.`, erreur: "paramètre égalé à la limite d’un seul morceau" },
        { t: `$s(${a}) = \\lim_{x \\to ${a}^{+}} s(x)$ : la valeur en ${mn(a)} est égale à la limite à droite`, fb: `Cette égalité est vraie pour toute valeur de $m$ : à droite, $s$ est un polynôme, sa limite est sa valeur. C’est l’égalité de $s(${a})$ et de la limite à gauche qui fixe $m$.`, erreur: "une seule limite latérale vérifiée" },
      ]);
      return {
        enonce: `<p>Soit $s$ la fonction définie sur $\\mathbb{R}$ par :</p><p>$$s(x) = \\begin{cases} ${poly([k, b])} & \\text{si } x < ${a} \\\\ ${P2.tex} + m & \\text{si } x \\geq ${a} \\end{cases}$$</p><p>où $m$ est un nombre réel.</p>`,
        questions: [
          { type: "qcm", q: `Pour que $s$ soit continue au point ${mn(a)}, quelle égalité impose une condition sur $m$ ?`, sujet: "l’égalité qui exprime la continuité en un point", options: h.melange(q2) },
          { type: "nombre", q: `Déterminer $m$ pour que $s$ soit continue au point ${mn(a)}.`, sujet: "recoller deux formules en un point", reponse: m, tol: TOL, indice: `$s(${a})$ se calcule avec la formule de $x \\geq ${a}$ ; la limite à gauche, avec celle de $x < ${a}$.`, pieges: ps },
        ],
        correction: [
          { tex: `\\lim_{x \\to ${a}^{-}} s(x) = ${poly([k, b]).replace("x", `(${a})`)} = ${gauche}`, r: "À gauche, $s$ est un polynôme." },
          { tex: `s(${a}) = ${P2.f(a)} + m`, r: `La valeur en ${mn(a)} vient de la formule de $x \\geq ${a}$.` },
          { tex: `\\lim_{x \\to ${a}^{+}} s(x) = s(${a}) = ${P2.f(a)} + m`, r: "À droite, $s$ est un polynôme : sa limite est sa valeur, pour tout $m$." },
          { tex: `${P2.f(a)} + m = ${gauche} \\iff m = ${m}`, r: `Continue au point ${mn(a)} : la valeur et la limite à gauche coïncident.` },
        ],
      };
    },
  },

  /* 5 — continuité à droite */
  {
    id: "continuite-droite",
    titre: "Continuité à droite en un point",
    niveau: 2,
    capacites: CAP,
    erreurs: ["« 0/0 » prise pour 0", "valeur donnée prise pour la limite", "simplification incomplète", "formule différente prise pour une rupture", "existence de la limite prise pour la continuité", "forme indéterminée prise pour une absence de limite"],
    gen(h) {
      const mode = h.pick(["cherche", "egal", "diff"]);
      let p, q, r, c;
      // f(x) = x(px + q)/(rx) pour x > 0 : limite q/r
      if (mode === "egal") { const k = h.pick([-3, -2, -1, 1, 2, 3]); r = h.int(2, 5); p = h.int(1, 4); q = k * r; c = k; }
      else { do { p = h.int(1, 4); q = h.int(-6, 6); r = h.int(2, 5); } while (q === 0); }
      const lim = q / r;
      if (mode === "diff") { do { c = h.int(-4, 4); } while (Math.abs(c - lim) < 0.011); }
      const ps = distincts(lim, [
        { v: 0, fb: "Tu as lu « 0/0 » comme 0. Ce n’est pas une valeur : on simplifie par $x$ (pour $x > 0$).", erreur: "« 0/0 » prise pour 0" },
        { v: q, fb: `Tu as perdu le facteur ${r} du dénominateur en simplifiant : $\\dfrac{x(${poly([p, q])})}{${r}x} = \\dfrac{${poly([p, q])}}{${r}}$.`, erreur: "simplification incomplète" },
      ]);
      const num = poly([p, q, 0]);
      const questions = [{ type: "nombre", q: `Calculer $\\displaystyle\\lim_{x \\to 0^{+}} f(x)$ (valeur exacte ou approchée à $0{,}01$ près).`, sujet: "la limite à droite d’un quotient « 0/0 »", reponse: lim, tol: TOL, indice: "Pour $x > 0$, mets $x$ en facteur en haut, puis simplifie par $x$.", pieges: ps }];
      if (mode === "diff") {
        questions.push({ type: "qcm", q: "Etudier la continuité à droite de $f$ au point $0$ : que conclure ?", sujet: "comparer la limite et la valeur", options: h.melange(sansDoublon([
          { t: "$f$ n’est pas continue à droite au point $0$ : la limite à droite est différente de $f(0)$", ok: true },
          { t: `$f$ est continue à droite au point $0$ : $f(0) = ${c}$ existe`, fb: "Tu as pris la valeur donnée pour la limite. Être définie en 0 ne suffit pas : il faut que la limite à droite soit égale à $f(0)$.", erreur: "valeur donnée prise pour la limite" },
          { t: "$f$ est continue à droite au point $0$ : la limite à droite existe", fb: `Tu as pris l’existence de la limite pour la continuité. La limite à droite existe, elle vaut $${nb(lim)}$, mais elle doit être égale à $f(0) = ${c}$.`, erreur: "existence de la limite prise pour la continuité" },
          { t: "on ne peut pas conclure : la limite en $0$ est de la forme « $0/0$ »", fb: `Tu as lu « 0/0 » comme une absence de limite. C’est une forme indéterminée : on simplifie par $x$, et la limite existe, elle vaut $${nb(lim)}$. On la compare alors à $f(0) = ${c}$.`, erreur: "forme indéterminée prise pour une absence de limite" },
        ])) });
      } else if (mode === "egal") {
        questions.push({ type: "qcm", q: "Etudier la continuité à droite de $f$ au point $0$ : que conclure ?", sujet: "comparer la limite et la valeur", options: h.melange(sansDoublon([
          { t: "$f$ est continue à droite au point $0$ : la limite à droite est égale à $f(0)$", ok: true },
          { t: `$f$ n’est pas continue à droite au point $0$ : $f$ n’a pas la même formule en $0$`, fb: "Tu as vu le changement de formule comme une rupture. Ce qui compte, c’est l’égalité de la limite à droite et de $f(0)$ : ici, elles sont égales.", erreur: "formule différente prise pour une rupture" },
          { t: `on ne peut pas conclure : la limite en $0$ est de la forme « $0/0$ »`, fb: "Tu as lu « 0/0 » comme une absence de limite. C’est une forme indéterminée : on simplifie, et la limite existe.", erreur: "forme indéterminée prise pour une absence de limite" },
        ])) });
      }
      return {
        enonce: `<p>Soit $f$ la fonction définie sur ${mode === "cherche" ? "$]0, +\\infty[$" : "$[0, +\\infty[$"} par ${mode === "cherche" ? "" : `$f(0) = ${c}$ et `}$f(x) = \\dfrac{${num}}{${r}x}$ si $x > 0$.</p>${mode === "cherche" ? "<p>On prolonge $f$ en $0$ : on cherche la valeur de $f(0)$ pour que $f$ soit continue à droite au point $0$.</p>" : ""}`,
        questions,
        correction: [
          { tex: `f(x) = \\dfrac{${num}}{${r}x} = \\dfrac{x(${poly([p, q])})}{${r}x} = \\dfrac{${poly([p, q])}}{${r}}`, r: "Pour $x > 0$, on met $x$ en facteur en haut, puis on simplifie par $x$." },
          { tex: `\\lim_{x \\to 0^{+}} f(x) = \\dfrac{${q}}{${r}} = ${nb(lim)}`, r: "On remplace $x$ par 0." },
          { t: mode === "diff" ? `Comme $f(0) = ${c} \\neq ${nb(lim)}$, $f$ n’est pas continue à droite au point $0$.` : mode === "egal" ? `Comme $f(0) = ${c}$ est égal à la limite à droite, $f$ est continue à droite au point $0$.` : `Pour que $f$ soit continue à droite au point $0$, il faut $f(0) = ${nb(lim)}$.` },
        ],
      };
    },
  },

  /* 6 — le théorème d'encadrement */
  {
    id: "encadrement",
    titre: "Une fonction que l’on ne connaît pas",
    niveau: 2,
    capacites: CAP,
    erreurs: ["encadrer pris pour borner", "la formule de f jugée nécessaire", "la limite d’une seule borne retenue", "limite de la borne mal calculée"],
    gen(h) {
      const cas = h.pick(["a", "a", "b", "c"]);
      if (cas === "a") {
        let l, p, r, q, s;
        do { l = h.int(-3, 5); p = h.int(1, 5); r = h.int(1, 5); q = h.int(2, 5); s = h.int(2, 5); } while (false);
        const basTex = q * l === 0 ? `\\dfrac{${-p}}{${q}x}` : `\\dfrac{${q * l}x - ${p}}{${q}x}`;
        const hautTex = s * l === 0 ? `\\dfrac{${r}}{${s}x^{2}}` : `\\dfrac{${s * l}x^{2} + ${r}}{${s}x^{2}}`;
        return {
          enonce: `<p>On ne connaît pas la fonction $f$. On sait seulement que, pour tout $x \\geq 1$ :</p><p>$$${basTex} \\leq f(x) \\leq ${hautTex}$$</p>`,
          questions: [{ type: "qcm", q: "Que peut-on dire de $f(x)$ quand $x$ tend vers $+\\infty$ ?", sujet: "le théorème d’encadrement", options: h.melange(sansDoublon([
            { t: `$f(x)$ tend vers $${l}$`, ok: true },
            { t: `$f$ est bornée, mais n’a pas de limite`, fb: "Tu as lu l’encadrement comme une simple borne. Les deux bornes ont la même limite : elles coincent $f$, qui a cette limite.", erreur: "encadrer pris pour borner" },
            { t: "on ne peut rien dire sans la formule de $f$", fb: "Tu as cru qu’il faut la formule de $f$. L’encadrement suffit : on n’a besoin que des limites des deux bornes.", erreur: "la formule de f jugée nécessaire" },
            { t: `$f(x)$ tend vers $${l === 0 ? 1 : 0}$`, fb: `Tu as mal calculé la limite des bornes : en séparant le terme en $\\dfrac{1}{x}$ (ou $\\dfrac{1}{x^{2}}$), qui tend vers 0, il reste la constante $${l}$.`, erreur: "limite de la borne mal calculée" },
          ])) }],
          correction: [
            { tex: `${basTex} = ${l === 0 ? "" : nb(l)} - \\dfrac{${p}}{${q}x} \\to ${l}`, r: "La borne de gauche tend vers $" + l + "$." },
            { tex: `${hautTex} = ${l === 0 ? "" : nb(l) + " + "}\\dfrac{${r}}{${s}x^{2}} \\to ${l}`, r: "La borne de droite tend vers la même limite." },
            { t: `D’après le théorème d’encadrement, $f(x)$ tend vers $${l}$.` },
          ],
        };
      }
      if (cas === "b") {
        const n = h.pick([2, 3]), k = h.int(1, 5);
        return {
          enonce: `<p>On ne connaît pas la fonction $f$. On sait seulement que $f(x) \\geq x^{${n}} - ${k}$ pour tout $x \\geq 0$.</p>`,
          questions: [{ type: "qcm", q: "Que peut-on dire de $f(x)$ quand $x$ tend vers $+\\infty$ ?", sujet: "la minoration par une fonction qui tend vers +∞", options: h.melange(sansDoublon([
            { t: "$f(x)$ tend vers $+\\infty$", ok: true },
            { t: "$f$ est minorée, mais n’a pas de limite", fb: "Tu as lu la minoration comme une simple borne. Quand la fonction qui minore tend vers $+\\infty$, $f$ y tend aussi.", erreur: "encadrer pris pour borner" },
            { t: "on ne peut rien dire sans la formule de $f$", fb: "Tu as cru qu’il faut la formule de $f$. La minoration suffit : $x^{" + n + "} - " + k + "$ tend vers $+\\infty$.", erreur: "la formule de f jugée nécessaire" },
            { t: "$f(x)$ tend vers $-\\infty$", fb: "Tu as mal calculé la limite de la borne : $x^{" + n + "}$ l’emporte sur la constante, donc $x^{" + n + "} - " + k + "$ tend vers $+\\infty$, pas $-\\infty$.", erreur: "limite de la borne mal calculée" },
          ])) }],
          correction: [
            { tex: `\\lim_{x \\to +\\infty} (x^{${n}} - ${k}) = +\\infty`, r: "Un polynôme a la limite de son terme de plus haut degré." },
            { t: "Si $f(x) \\geq g(x)$ et si $g$ tend vers $+\\infty$, alors $f$ tend vers $+\\infty$." },
          ],
        };
      }
      // (c) 0 ≤ f(x) ≤ k/x : réponse 0 (ou, une fois sur cinq, bornes de limites différentes)
      const k = h.int(2, 9), diff = h.int(0, 4) === 0;
      const fin = h.pick([`\\dfrac{${k}}{x}`, `\\dfrac{${k}}{\\sqrt{x}}`]);
      const haut = diff ? `1 + ${fin}` : fin;
      const bas = `0`;
      return {
        enonce: `<p>On ne connaît pas la fonction $f$. On sait seulement que, pour tout $x \\geq 1$ : $${bas} \\leq f(x) \\leq ${haut}$.</p>`,
        questions: [{ type: "qcm", q: "Que peut-on dire de $f(x)$ quand $x$ tend vers $+\\infty$ ?", sujet: "le théorème d’encadrement, avec une borne qui tend vers 0", options: h.melange(sansDoublon(diff ? [
          { t: "on ne peut pas conclure", ok: true },
          { t: "$f(x)$ tend vers $0$", fb: "Tu as retenu la limite d’une seule borne, celle de gauche. Pour conclure, il faut que les deux bornes aient la même limite : ici, 0 et 1.", erreur: "la limite d’une seule borne retenue" },
          { t: "$f(x)$ tend vers $1$", fb: "Tu as retenu la limite d’une seule borne, celle de droite. Pour conclure, il faut que les deux bornes aient la même limite : ici, 0 et 1.", erreur: "la limite d’une seule borne retenue" },
          { t: "$f$ est bornée, sans limite", fb: "Tu as lu l’encadrement comme une preuve qu’il n’y a pas de limite. Il ne dit pas cela : $f$ peut avoir une limite entre 0 et 1, ou ne pas en avoir. On ne peut pas conclure.", erreur: "encadrer pris pour borner" },
        ] : [
          { t: "$f(x)$ tend vers $0$", ok: true },
          { t: "$f$ est bornée, mais n’a pas de limite", fb: "Tu as lu l’encadrement comme une simple borne. Les deux bornes tendent vers 0 : elles coincent $f$.", erreur: "encadrer pris pour borner" },
          { t: "on ne peut rien dire sans la formule de $f$", fb: "Tu as cru qu’il faut la formule de $f$. L’encadrement suffit : on n’a besoin que des limites des deux bornes.", erreur: "la formule de f jugée nécessaire" },
          { t: "$f(x)$ tend vers $1$", fb: "Tu as mal calculé la limite des bornes : $" + haut + "$ tend vers 0, et la borne de gauche est 0.", erreur: "limite de la borne mal calculée" },
        ])) }],
        correction: diff ? [
          { tex: `\\lim_{x \\to +\\infty} \\left(${haut}\\right) = 1`, r: "La borne de gauche est 0 et celle de droite tend vers 1 : les deux bornes n’ont pas la même limite." },
          { t: "Le théorème d’encadrement ne s’applique pas : on ne peut pas conclure." },
        ] : [
          { tex: `\\lim_{x \\to +\\infty} ${haut} = 0`, r: "Une fonction de référence tend vers 0 à l’infini." },
          { t: "La borne de gauche est 0 : d’après le théorème d’encadrement, $f(x)$ tend vers $0$." },
        ],
      };
    },
  },

  /* 7 — un début de problème du bac : limites, interprétation, continuité */
  {
    id: "probleme-limites",
    titre: "Un début de problème",
    niveau: 2,
    capacites: CAP_ASY,
    erreurs: ["« ∞/∞ » prise pour 1", "quotient des termes constants", "terme dominant appliqué en un point fini", "« 0/0 » prise pour 0", "paramètre égalé à la limite d’un seul morceau", "signe perdu en déplaçant un terme", "valeur et limite confondues", "une seule limite latérale vérifiée", "côtés de la continuité inversés", "formule différente prise pour une rupture", "asymptote verticale écrite pour une limite finie", "limite finie sans asymptote horizontale"],
    gen(h) {
      // h(x) = P(x) si x ≤ a, (x − a)(px + q) / ((x − a)(rx + t)) si x > a : le quotient est de forme « 0/0 » en a
      let a, p, q, r, t, k, b0;
      do {
        a = h.pick([0, 1, -1, 2]); p = h.pick([1, 2, 3]); q = h.int(-5, 5); r = h.pick([1, 2, 3]); t = h.int(-5, 5); k = h.pick([-3, -2, -1, 1, 2, 3]); b0 = h.int(-5, 5);
      } while (r * a + t <= 0 || p * a + q === 0 || p === r || q === 0 || t === 0 || p * a + q === r * a + t);
      const L = (p * a + q) / (r * a + t), linf = p / r;
      const avecM = h.pick([true, false]);
      const continue_ = !avecM && Number.isInteger(L) && h.pick([true, false]);
      if (continue_) b0 = L - k * a;
      if (!continue_) { while (Math.abs(k * a + b0 - L) < 0.011 || k * a + b0 === 0) b0 += 1; }
      const P0 = k * a + b0, mm = L - P0;
      const Nd = [p, q - p * a, -a * q], Dd = [r, t - r * a, -a * t];
      const Ptex = poly([k, b0]) + (avecM ? " + m" : "");
      const ps1 = distincts(linf, [
        { v: 1, fb: "Tu as lu « ∞/∞ » comme 1. Ce n’est pas une valeur : on met les termes de plus haut degré en facteur.", erreur: "« ∞/∞ » prise pour 1" },
        ...(a !== 0 ? [{ v: q / t, fb: "Tu as pris le quotient des termes constants. À l’infini, ce sont les termes de plus haut degré qui l’emportent.", erreur: "quotient des termes constants" }] : []),
      ]);
      const ps2 = distincts(L, [
        { v: 0, fb: `Tu as lu « 0/0 » comme 0. Ce n’est pas une valeur : on simplifie par $${pf(a)}$.`, erreur: "« 0/0 » prise pour 0" },
        { v: linf, fb: `Tu as appliqué le terme dominant, qui sert à l’infini. Ici $x$ tend vers ${mn(a)} : on simplifie par le facteur qui s’annule.`, erreur: "terme dominant appliqué en un point fini" },
      ]);
      const q1b = sansDoublon([
        { t: "la droite d’équation $y = \\ell$ est asymptote à la courbe $(C)$, où $\\ell$ est la limite trouvée", ok: true },
        { t: "la droite d’équation $x = \\ell$ est asymptote à la courbe $(C)$, où $\\ell$ est la limite trouvée", fb: "Tu as écrit l’asymptote comme une droite verticale. Une limite finie ℓ en $+\\infty$ donne une asymptote horizontale, d’équation $y = ℓ$.", erreur: "asymptote verticale écrite pour une limite finie" },
        { t: "aucune asymptote : la limite est finie, pas infinie", fb: "Tu as cru qu’une limite finie à l’infini ne donne pas d’asymptote. C’est l’inverse : $y = ℓ$ est asymptote horizontale.", erreur: "limite finie sans asymptote horizontale" },
      ]);
      const q3 = avecM
        ? { type: "nombre", q: `Déterminer $m$ pour que $h$ soit continue au point ${mn(a)}.`, sujet: "le paramètre qui recolle deux formules", reponse: mm, tol: TOL, indice: `$h(${a})$ se calcule avec la formule de $x \\leq ${a}$ ; la limite à droite vient de la question précédente.`, pieges: distincts(mm, [
          { v: L, fb: `Tu as égalé $m$ à la limite à droite, $${nb(L)}$. Mais $h(${a}) = ${P0} + m$ : c’est cette valeur qui doit valoir $${nb(L)}$.`, erreur: "paramètre égalé à la limite d’un seul morceau" },
          { v: L + P0, fb: `Tu as perdu un signe en déplaçant $${P0}$ : de $${P0} + m = ${nb(L)}$, on tire $m = ${nb(L)} - ${P0 < 0 ? `(${P0})` : P0}$.`, erreur: "signe perdu en déplaçant un terme" },
        ]) }
        : { type: "qcm", q: `Etudier la continuité de $h$ au point ${mn(a)}.`, sujet: "conclure sur la continuité au point de jonction", options: h.melange(sansDoublon([
          { t: continue_ ? `$h$ est continue à gauche et à droite au point ${mn(a)}` : `$h$ est continue à gauche, mais pas à droite, au point ${mn(a)}`, ok: true },
          continue_
            ? { t: `$h$ est continue à gauche, mais pas à droite, au point ${mn(a)}`, fb: `Tu as oublié de calculer la limite à droite : elle vaut $${nb(L)}$, comme $h(${a}) = ${P0}$. Les deux côtés coïncident : $h$ est continue à droite aussi.`, erreur: "une seule limite latérale vérifiée" }
            : { t: `$h$ est continue à gauche et à droite au point ${mn(a)}`, fb: `Tu as pris l’existence de la valeur pour la continuité. La limite à droite, $${nb(L)}$, est différente de $h(${a}) = ${P0}$ : $h$ n’est pas continue à droite.`, erreur: "valeur et limite confondues" },
          { t: `$h$ est continue à droite, mais pas à gauche, au point ${mn(a)}`, fb: `Tu as inversé les côtés. À gauche, $h$ est donnée par un polynôme : sa limite est $h(${a}) = ${P0}$. Le côté à examiner est la droite, où la limite vaut $${nb(L)}$.`, erreur: "côtés de la continuité inversés" },
          { t: `$h$ n’est continue ni à gauche ni à droite au point ${mn(a)}`, fb: `Tu as vu le changement de formule comme une rupture des deux côtés. À gauche, $h$ est un polynôme : sa limite est $h(${a}) = ${P0}$. Seule la droite se compare, avec $${nb(L)}$.`, erreur: "formule différente prise pour une rupture" },
        ])) };
      return {
        enonce: `<p>Soit $h$ la fonction définie sur $\\mathbb{R}$ par :</p><p>$$h(x) = \\begin{cases} ${Ptex} & \\text{si } x \\leq ${a} \\\\ \\dfrac{${poly(Nd)}}{${poly(Dd)}} & \\text{si } x > ${a} \\end{cases}$$</p>${avecM ? "<p>où $m$ est un nombre réel.</p>" : ""}`,
        questions: [
          { type: "nombre", q: "Calculer $\\displaystyle\\lim_{x \\to +\\infty} h(x)$ (valeur exacte ou approchée à $0{,}01$ près).", sujet: "la limite à l’infini d’un quotient de polynômes", reponse: linf, tol: TOL, indice: "Mets le terme de plus haut degré en facteur en haut et en bas.", pieges: ps1 },
          { type: "qcm", q: "Interpréter géométriquement ce résultat : que peut-on dire de la courbe $(C)$ de $h$ ?", sujet: "l’asymptote horizontale", options: h.melange(q1b) },
          { type: "nombre", q: `Calculer $\\displaystyle\\lim_{x \\to ${a}^{+}} h(x)$ (valeur exacte ou approchée à $0{,}01$ près).`, sujet: "la limite à droite d’un quotient « 0/0 »", reponse: L, tol: TOL, indice: `${mn(a)} annule le haut et le bas : mets $${pf(a)}$ en facteur des deux.`, pieges: ps2 },
          q3,
        ],
        correction: [
          { tex: `\\lim_{x \\to +\\infty} h(x) = \\dfrac{${p}}{${r}}${nb(linf) === `\\dfrac{${p}}{${r}}` ? "" : ` = ${nb(linf)}`}`, r: `À l’infini, on garde les termes de plus haut degré : la droite d’équation $y = ${nb(linf)}$ est asymptote à $(C)$ en $+\\infty$.` },
          { tex: `h(x) = \\dfrac{${pf(a)}(${poly([p, q])})}{${pf(a)}(${poly([r, t])})} = \\dfrac{${poly([p, q])}}{${poly([r, t])}}`, r: `Pour $x > ${a}$, on simplifie par $${pf(a)}$.` },
          { tex: `\\lim_{x \\to ${a}^{+}} h(x) = ${nb(L)}`, r: "On remplace $x$ dans le quotient simplifié." },
          { t: avecM ? `Continue au point ${mn(a)} : $${P0} + m = ${nb(L)}$, donc $m = ${nb(mm)}$.` : continue_ ? `La valeur $h(${a}) = ${P0}$ et les deux limites coïncident : $h$ est continue au point ${mn(a)}.` : `La valeur $h(${a}) = ${P0}$ et la limite à droite $${nb(L)}$ diffèrent : $h$ n’est pas continue au point ${mn(a)}.` },
        ],
      };
    },
  },

  /* 8 — synthèse : encadrement, continuité et paramètre */
  {
    id: "continuite-encadrement",
    titre: "Une fonction connue en partie",
    niveau: 3,
    capacites: CAP,
    erreurs: ["paramètre égalé à la limite d’un seul morceau", "signe perdu en déplaçant un terme", "la formule de f jugée nécessaire", "une seule limite latérale vérifiée"],
    gen(h) {
      let k, b, l, p, q, m;
      const quad = h.pick([true, false]);
      do { k = h.int(-4, 4); b = h.int(-6, 6); l = h.int(-3, 5); p = h.int(1, 5); q = h.int(1, 5); m = l - b; } while (b === 0 || m === l || m === l + b || l + b === l || (!quad && k === 0));
      const gtex = poly(quad ? [1, k, b] : [k, b]) + " + m";
      const lo = poly([-p, l]), hi = poly([q, 0, l]);
      const ker = h.pick([true, false]);
      const opts = sansDoublon([
        { t: `$m = ${m}$`, ok: true },
        { t: `$m = ${l}$`, fb: `Tu as égalé $m$ à la limite à droite, $${l}$. Mais $f(0) = ${b} + m$ : c’est cette valeur qui doit valoir $${l}$.`, erreur: "paramètre égalé à la limite d’un seul morceau" },
        { t: `$m = ${l + b}$`, fb: `Tu as perdu un signe en déplaçant $${b}$ : de $${b} + m = ${l}$, on tire $m = ${l} - ${b < 0 ? `(${b})` : b}$.`, erreur: "signe perdu en déplaçant un terme" },
        ker ? { t: "on ne peut rien dire sans la formule de $f$ pour $x > 0$", fb: `Tu as cru qu’il faut la formule de $f$. L’encadrement donne la limite à droite en 0 : les deux bornes tendent vers ${l}.`, erreur: "la formule de f jugée nécessaire" } : { t: "toutes les valeurs de $m$ conviennent : la limite à gauche suffit", fb: "Tu as oublié la limite à droite. Pour être continue au point 0, $f$ doit avoir la même limite des deux côtés, égale à $f(0)$ : cela fixe $m$.", erreur: "une seule limite latérale vérifiée" },
      ]);
      return {
        enonce: `<p>Soit $f$ une fonction définie sur $\\mathbb{R}$ telle que $f(x) = ${gtex}$ pour $x \\leq 0$, où $m$ est un nombre réel, et dont on sait seulement que, pour tout $x$ de $]0, 1]$ :</p><p>$$${lo} \\leq f(x) \\leq ${hi}$$</p>`,
        questions: [{ type: "qcm", q: "Déterminer $m$ pour que $f$ soit continue au point $0$.", sujet: "encadrement et continuité en un point", options: h.melange(opts) }],
        correction: [
          { tex: `\\begin{gathered} \\lim_{x \\to 0^{+}} (${lo}) = ${l} \\\\ \\lim_{x \\to 0^{+}} (${hi}) = ${l} \\end{gathered}`, r: "Les deux bornes ont la même limite en 0." },
          { tex: `\\lim_{x \\to 0^{+}} f(x) = ${l}`, r: "Théorème d’encadrement : on n’a pas besoin de la formule de $f$ pour $x > 0$." },
          { tex: `f(0) = ${b} + m = ${l} \\iff m = ${m}`, r: "Continue au point 0 : la valeur et les deux limites coïncident." },
        ],
      };
    },
  },
];
