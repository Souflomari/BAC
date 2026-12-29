// @ts-nocheck
/**
 * Les exercices de la leçon « Dérivation et étude de fonctions » (V3), sept gabarits.
 * Format : voir modele.js. Chaque réponse est calculée ici ; les leurres sont construits en nombres et
 * filtrés en valeur (`distincts`, `sansDoublon`). Plan : docs/refonte/specs/derivation.md §8.
 */
import { frTex } from "./nombre.js";

const pgcd = (x, y) => (y ? pgcd(y, x % y) : Math.abs(x));
const nb = (x) => {
  if (Number.isInteger(x)) return String(x);
  for (const d of [2, 3, 4, 5, 6, 8, 9, 10, 12, 16, 25]) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 1e-9) {
      const g = pgcd(Math.abs(n), d), N = n / g, D = d / g;
      return D === 1 ? String(N) : N < 0 ? `-\\dfrac{${-N}}{${D}}` : `\\dfrac{${N}}{${D}}`;
    }
  }
  return frTex(x, 3);
};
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
const eqT = (m, b) => {
  const mx = m === 0 ? "" : m === 1 ? "x" : m === -1 ? "-x" : `${m}x`;
  if (!mx) return `y = ${b}`;
  if (b === 0) return `y = ${mx}`;
  return `y = ${mx}${b > 0 ? `+${b}` : b}`;
};
const sansDoublon = (opts) => {
  const vus = new Set(opts.filter((o) => o.ok).map((o) => String(o.t)));
  return opts.filter((o) => (o.ok ? true : vus.has(String(o.t)) ? false : (vus.add(String(o.t)), true)));
};
const distincts = (rep, pieges) => {
  const vus = [rep];
  return pieges.filter((p) => {
    if (!Number.isFinite(p.v) || vus.some((v) => Math.abs(v - p.v) <= 0.011)) return false;
    vus.push(p.v);
    return true;
  });
};

export const EXERCICES = [
  /* 1 — nombre dérivé, équation de tangente et dérivabilité en un point */
  {
    id: "der-point-tangente",
    titre: "Tangente et dérivabilité en un point",
    niveau: 1,
    capacites: ["maths-sexp 1.2.5", "maths-sexp 1.2.22", "maths-sm 1.3.1", "maths-sm 1.3.16"],
    erreurs: [
      "valeur f(a) et nombre dérivé f′(a) confondus",
      "facteur (x − a) oublié dans l’équation de la tangente",
      "continuité prise pour une preuve de dérivabilité",
      "demi-tangente verticale confondue avec une asymptote",
      "asymptote verticale annoncée là où la fonction est définie",
      "terme du premier degré oublié en dérivant",
      "pente infinie confondue avec une pente nulle",
    ],
    gen(h) {
      const mode = h.pick(["tang", "deriv", "point"]);
      if (mode === "tang" || mode === "deriv") {
        let a, b, c, x0, fa, fpa, ord, ordSwap, ordNoA;
        do {
          a = h.pick([1, 2, -1]);
          b = h.pick([-4, -3, -2, 2, 3, 4]);
          c = h.int(-4, 5);
          x0 = h.pick([-2, -1, 1, 2, 3]);
          fa = a * x0 * x0 + b * x0 + c;
          fpa = 2 * a * x0 + b;
          ord = fa - fpa * x0;
          ordSwap = fpa - fa * x0;
          ordNoA = fa;
        } while (fpa === 0 || fa === fpa || fa === 0 || ord === ordNoA || ord === ordSwap);
        if (mode === "deriv") {
          return {
            enonce: `<p>Soit $f(x) = ${poly([a, b, c])}$, définie et dérivable sur $\\mathbb{R}$.</p>`,
            questions: [{
              type: "nombre", q: `Calculer le nombre dérivé $f'(${x0})$.`, sujet: "calcul du nombre dérivé",
              reponse: fpa, unite: "", tol: { abs: 0.005 },
              pieges: distincts(fpa, [
                { v: fa, fb: `Tu as calculé $f(${x0}) = ${fa}$ au lieu de la dérivée $f'(${x0}) = ${fpa}$.`, erreur: "valeur f(a) et nombre dérivé f′(a) confondus" },
                { v: 2 * a * x0, fb: `Tu as oublié le terme constant $${b}$ dans $f'(x) = ${poly([2 * a, b])}$.`, erreur: "terme du premier degré oublié en dérivant" },
              ]),
            }],
            correction: [
              { tex: `f'(x) = ${poly([2 * a, b])},\\quad f'(${x0}) = ${fpa}`, r: "On dérive terme à terme puis on évalue en x₀." },
            ],
          };
        }
        const opts = sansDoublon([
          { t: `$${eqT(fpa, ord)}$`, ok: true },
          { t: `$${eqT(fa, ordSwap)}$`, fb: `Tu as échangé $f(${x0}) = ${fa}$ et $f'(${x0}) = ${fpa}$. La pente de la tangente est $f'(${x0})$.`, erreur: "valeur f(a) et nombre dérivé f′(a) confondus" },
          { t: `$${eqT(fpa, ordNoA)}$`, fb: `Tu as écrit $f'(${x0})x + f(${x0})$ en oubliant le décalage $(x ${x0 < 0 ? `+ ${-x0}` : `- ${x0}`})$.`, erreur: "facteur (x − a) oublié dans l’équation de la tangente" },
        ]);
        return {
          enonce: `<p>Soit $f(x) = ${poly([a, b, c])}$, définie et dérivable sur $\\mathbb{R}$.</p>`,
          questions: [{
            type: "qcm", q: `Déterminer l’équation de la tangente $T$ à la courbe de $f$ au point d’abscisse $${x0}$.`, sujet: "équation de la tangente",
            options: h.melange(opts),
          }],
          correction: [
            { tex: `f'(x) = ${poly([2 * a, b])},\\quad f'(${x0}) = ${fpa},\\quad f(${x0}) = ${fa}`, r: "On calcule le nombre dérivé et l’ordonnée du point." },
            { tex: `y = ${fpa === 1 ? "" : fpa === -1 ? "-" : fpa}(x ${x0 < 0 ? `+ ${-x0}` : `- ${x0}`}) ${fa < 0 ? `- ${-fa}` : `+ ${fa}`} \\iff ${eqT(fpa, ord)}`, r: "Équation de la tangente." },
          ],
        };
      }
      const a = h.pick([-3, -2, -1, 1, 2, 3, 4]);
      const absCase = h.pick([true, false]);
      if (absCase) {
        const expr = `|x ${a < 0 ? `+ ${-a}` : `- ${a}`}|`;
        const opts = h.melange([
          { t: `non dérivable en $${a}$ : point anguleux`, ok: true },
          { t: `dérivable en $${a}$ : tangente horizontale`, fb: `Continue en $${a}$ n’entraîne pas dérivable : $f'_g(${a}) = -1 \\neq f'_d(${a}) = 1$.`, erreur: "continuité prise pour une preuve de dérivabilité" },
          { t: `non dérivable en $${a}$ : asymptote verticale $x = ${a}$`, fb: `$f(${a}) = 0$ existe et les pentes latérales sont finies ($-1$ et $1$) : pas d’asymptote.`, erreur: "asymptote verticale annoncée là où la fonction est définie" },
        ]);
        return {
          enonce: `<p>Soit $f(x) = ${expr}$, définie sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: `Étudier la dérivabilité de $f$ au point $${a}$ et son interprétation graphique.`, sujet: "point anguleux", options: opts }],
          correction: [
            { tex: `\\lim_{x \\to ${a}^{-}} \\dfrac{|x ${a < 0 ? `+ ${-a}` : `- ${a}`}|}{x ${a < 0 ? `+ ${-a}` : `- ${a}`}} = -1,\\quad \\lim_{x \\to ${a}^{+}} \\dfrac{|x ${a < 0 ? `+ ${-a}` : `- ${a}`}|}{x ${a < 0 ? `+ ${-a}` : `- ${a}`}} = 1`, r: "Le taux d’accroissement a deux limites différentes à gauche et à droite." },
            { tex: `f'_g(${a}) = -1,\\quad f'_d(${a}) = 1`, r: "Les nombres dérivés à gauche et à droite diffèrent." },
            { t: `$f$ n’est pas dérivable en $${a}$ : la courbe admet un point anguleux.` },
          ],
        };
      }
      const expr = `\\sqrt{x ${a < 0 ? `+ ${-a}` : `- ${a}`}}`;
      const opts = h.melange([
        { t: `non dérivable à droite en $${a}$ : demi-tangente verticale`, ok: true },
        { t: `non dérivable à droite en $${a}$ : asymptote verticale $x = ${a}$`, fb: `$f(${a}) = 0$ est défini : c’est le taux d’accroissement qui tend vers $+\\infty$, pas $f(x)$.`, erreur: "demi-tangente verticale confondue avec une asymptote" },
        { t: `dérivable à droite en $${a}$ : demi-tangente horizontale`, fb: `Le taux vaut $1/\\sqrt{x ${a < 0 ? `+ ${-a}` : `- ${a}`}} \\to +\\infty$, pas $0$.`, erreur: "pente infinie confondue avec une pente nulle" },
      ]);
      return {
        enonce: `<p>Soit $f(x) = ${expr}$, définie sur $[${a}, +\\infty[$.</p>`,
        questions: [{ type: "qcm", q: `Étudier la dérivabilité de $f$ à droite au point $${a}$ et interpréter géométriquement.`, sujet: "demi-tangente verticale", options: opts }],
        correction: [
          { tex: `\\lim_{x \\to ${a}^{+}} \\dfrac{f(x)-f(${a})}{x ${a < 0 ? `+ ${-a}` : `- ${a}`}} = \\lim_{x \\to ${a}^{+}} \\dfrac{1}{\\sqrt{x ${a < 0 ? `+ ${-a}` : `- ${a}`}}} = +\\infty`, r: "Taux d’accroissement de limite infinie." },
          { t: `$f$ n’est pas dérivable à droite en $${a}$ : demi-tangente verticale.` },
        ],
      };
    },
  },

  /* 2 — dérivée d'un produit et d'un quotient */
  {
    id: "der-produit-quotient",
    titre: "Dériver un produit ou un quotient",
    niveau: 1,
    capacites: ["maths-sexp 1.2.6", "maths-sm 1.3.2"],
    erreurs: [
      "dérivée d’un produit prise pour u′v′",
      "signe plus au numérateur d’un quotient",
      "ordre uv′ − u′v inversé au quotient",
      "signe moins dans la dérivée d’un produit",
      "signe faux sur le terme constant du numérateur",
    ],
    gen(h) {
      const isProd = h.pick([true, false]);
      if (isProd) {
        let a, b, c, x0, rep, uvp, moins;
        do {
          a = h.pick([2, 3, -2]);
          b = h.pick([-3, -1, 1, 2, 3]);
          c = h.pick([-4, -2, -1, 1, 2, 3]);
          x0 = h.pick([-2, -1, 1, 2]);
          const u = a * x0 + b, up = a, v = x0 * x0 + c, vp = 2 * x0;
          rep = up * v + u * vp;
          uvp = up * vp;
          moins = up * v - u * vp;
        } while (rep === 0 || Math.abs(rep - uvp) < 1 || Math.abs(rep - moins) < 1 || Math.abs(uvp - moins) < 1);
        const uStr = poly([a, b]), vStr = poly([1, 0, c]);
        return {
          enonce: `<p>Soit $f(x) = (${uStr})(${vStr})$, dérivable sur $\\mathbb{R}$.</p>`,
          questions: [{
            type: "nombre", q: `Calculer $f'(${x0})$.`, sujet: "dérivée d’un produit",
            reponse: rep, unite: "", tol: { abs: 0.005 },
            pieges: distincts(rep, [
              { v: uvp, fb: `Tu as calculé $u'(${x0})v'(${x0}) = ${uvp}$. La règle est $(uv)' = u'v + uv'$.`, erreur: "dérivée d’un produit prise pour u′v′" },
              { v: moins, fb: `Tu as soustrait les deux termes ($u'v - uv' = ${moins}$) au lieu de les additionner.`, erreur: "signe moins dans la dérivée d’un produit" },
            ]),
          }],
          correction: [
            { tex: `u(x) = ${uStr},\\ u'(x) = ${a},\\quad v(x) = ${vStr},\\ v'(x) = 2x`, r: "On identifie u et v." },
            { tex: `f'(${x0}) = ${a}\\times(${x0 * x0 + c}) + (${a * x0 + b})\\times(${2 * x0}) = ${rep}`, r: "On applique (uv)′ = u′v + uv′." },
          ],
        };
      }
      let a, b, d, num;
      do {
        a = h.pick([1, 2, 3, -1, -2]);
        b = h.pick([-5, -3, -2, -1, 1, 2, 3, 5]);
        d = h.pick([-3, -2, -1, 1, 2, 3]);
        num = -a * d - b;
      } while (num === 0 || Math.abs(num) > 15);
      const uStr = poly([a, b]), vStr = poly([1, -d]);
      const aV = a === 1 ? `(${vStr})` : a === -1 ? `-(${vStr})` : `${a}(${vStr})`;
      const numB = -a * d + b;
      const plusNum = poly([2 * a, b - a * d]);
      const opts = sansDoublon([
        { t: `$\\dfrac{${num}}{(${vStr})^2}$`, ok: true },
        { t: `$\\dfrac{${-num}}{(${vStr})^2}$`, fb: `Tu as inversé l’ordre au numérateur ($uv' - u'v$). On calcule toujours $u'v - uv'$.`, erreur: "ordre uv′ − u′v inversé au quotient" },
        { t: `$\\dfrac{${plusNum}}{(${vStr})^2}$`, fb: `Tu as mis un signe $+$ au numérateur ($u'v + uv'$). Pour un quotient, c’est $u'v - uv'$.`, erreur: "signe plus au numérateur d’un quotient" },
        ...(numB !== 0 ? [{ t: `$\\dfrac{${numB}}{(${vStr})^2}$`, fb: `Le numérateur $${aV} - (${uStr})$ se réduit à $${num}$ : en retirant la parenthèse, le terme $${b}$ change de signe.`, erreur: "signe faux sur le terme constant du numérateur" }] : []),
      ]);
      return {
        enonce: `<p>Soit $f(x) = \\dfrac{${uStr}}{${vStr}}$, définie et dérivable sur $\\mathbb{R} \\setminus \\{${d}\\}$.</p>`,
        questions: [{ type: "qcm", q: "Déterminer l’expression de $f'(x)$.", sujet: "dérivée d’un quotient", options: h.melange(opts) }],
        correction: [
          { tex: `f'(x) = \\dfrac{${aV} - (${uStr})\\cdot 1}{(${vStr})^2} = \\dfrac{${num}}{(${vStr})^2}`, r: "On applique (u/v)′ = (u′v − uv′)/v²." },
        ],
      };
    },
  },

  /* 3 — dérivée d'une composée u^n et sqrt(u) */
  {
    id: "der-composee",
    titre: "Dériver une fonction composée",
    niveau: 2,
    capacites: ["maths-sexp 1.2.5", "maths-sexp 1.2.6", "maths-sm 1.3.2"],
    erreurs: [
      "facteur intérieur u′ oublié",
      "exposant non abaissé dans (uⁿ)′",
      "facteur 2 oublié dans (√u)′",
      "racine oubliée au dénominateur de (√u)′",
    ],
    gen(h) {
      const mode = h.pick(["puiss", "rac"]);
      if (mode === "puiss") {
        const a = h.pick([2, 3, 4, -2, -3]);
        const b = h.pick([-5, -3, -1, 1, 2, 5]);
        const n = h.pick([3, 4]);
        const uStr = poly([a, b]);
        const coef = n * a;
        const opts = sansDoublon([
          { t: `$${coef}(${uStr})^{${n - 1}}$`, ok: true },
          { t: `$${n}(${uStr})^{${n - 1}}$`, fb: `Tu as oublié le facteur intérieur $u'(x) = ${a}$ dans $(u^n)' = n u' u^{n-1}$.`, erreur: "facteur intérieur u′ oublié" },
          { t: `$${coef}(${uStr})^{${n}}$`, fb: `L’exposant $${n}$ doit baisser d’une unité pour devenir $${n - 1}$.`, erreur: "exposant non abaissé dans (uⁿ)′" },
          { t: `$${n}(${uStr})^{${n}}$`, fb: `Il manque à la fois le facteur intérieur $u'(x) = ${a}$ et l’abaissement de l’exposant : $(u^n)' = n u' u^{n-1}$.`, erreur: "facteur intérieur u′ oublié" },
        ]);
        return {
          enonce: `<p>Soit $g(x) = (${uStr})^{${n}}$, dérivable sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: "Déterminer l’expression de $g'(x)$.", sujet: "dérivée de uⁿ", options: h.melange(opts) }],
          correction: [
            { tex: `u(x) = ${uStr},\\quad u'(x) = ${a}`, r: "On identifie la fonction intérieure." },
            { tex: `g'(x) = ${n}\\times(${a})(${uStr})^{${n - 1}} = ${coef}(${uStr})^{${n - 1}}`, r: "On applique (uⁿ)′ = n u′ uⁿ⁻¹." },
          ],
        };
      }
      // sqrt(x^2 + c) en x0 telle que x0^2 + c = s^2
      const cas = h.pick([
        { x0: 1, c: 8, s: 3 } /* √(x² + 3) en 1 est dans la leçon */,
        { x0: 3, c: 7, s: 4 },
        { x0: 4, c: 9, s: 5 },
        { x0: 2, c: 5, s: 3 },
      ]);
      const rep = cas.x0 / cas.s;
      const sansUp = 1 / (2 * cas.s);
      const sans2 = (2 * cas.x0) / cas.s;
      const opts = sansDoublon([
        { t: `$${nb(rep)}$`, ok: true },
        { t: `$${nb(sansUp)}$`, fb: `Tu as oublié $u'(${cas.x0}) = ${2 * cas.x0}$ au numérateur : $(\\sqrt{u})' = u'/(2\\sqrt{u})$.`, erreur: "facteur intérieur u′ oublié" },
        { t: `$${nb(sans2)}$`, fb: `Tu as oublié le facteur $2$ au dénominateur de $u'/(2\\sqrt{u})$.`, erreur: "facteur 2 oublié dans (√u)′" },
        { t: `$${nb(cas.x0 / (cas.s * cas.s))}$`, fb: `Tu as divisé par $2u(${cas.x0}) = ${2 * cas.s * cas.s}$ au lieu de $2\\sqrt{u(${cas.x0})} = ${2 * cas.s}$ : la racine a disparu du dénominateur.`, erreur: "racine oubliée au dénominateur de (√u)′" },
      ]);
      return {
        enonce: `<p>Soit $k(x) = \\sqrt{x^2 + ${cas.c}}$, dérivable sur $\\mathbb{R}$ car $x^2 + ${cas.c} > 0$.</p>`,
        questions: [{ type: "qcm", q: `Calculer $k'(${cas.x0})$.`, sujet: "dérivée de √u", options: h.melange(opts) }],
        correction: [
          { tex: `k'(x) = \\dfrac{2x}{2\\sqrt{x^2 + ${cas.c}}} = \\dfrac{x}{\\sqrt{x^2 + ${cas.c}}}`, r: "On applique (√u)′ = u′/(2√u)." },
          { tex: `k'(${cas.x0}) = \\dfrac{${cas.x0}}{\\sqrt{${cas.x0 * cas.x0 + cas.c}}} = ${nb(rep)}`, r: "On remplace x par la valeur demandée." },
        ],
      };
    },
  },

  /* 4 — signe de f', variations, extremum et signe de f par le tableau */
  {
    id: "der-variations-signe",
    titre: "Variations et signe par le tableau",
    niveau: 2,
    capacites: ["maths-sexp 1.2.7", "maths-sexp 1.2.8", "maths-sexp 1.2.13", "maths-sm 1.3.3", "maths-sm 1.3.4", "maths-sm 1.3.6"],
    erreurs: [
      "signe du trinôme inversé",
      "racines lues avec le signe opposé",
      "f′(a) = 0 pris pour un extremum sans changement de signe",
      "décroissance confondue avec un signe négatif",
      "monotonie refusée là où f′ s’annule",
      "signe de f confondu avec signe de f′",
    ],
    gen(h) {
      const mode = h.pick(["cub", "min", "noext"]);
      if (mode === "cub") {
        // f'(x) = 3(x - r1)(x - r2) avec r1 < r2 entiers et r1 + r2 pair pour coefficients entiers : f(x) = x^3 - 3/2(r1+r2)x^2 + 3 r1 r2 x
        const paires = [[-2, 0], [0, 2], [-3, 1], [-1, 3], [1, 3]];
        const [r1, r2] = h.pick(paires);
        const b = (-3 * (r1 + r2)) / 2, c = 3 * r1 * r2;
        const fStr = poly([1, b, c, 0]);
        const fac = (r) => (r < 0 ? `(x + ${-r})` : r > 0 ? `(x - ${r})` : "x");
        const opts = h.melange([
          { t: `$[${r1}, ${r2}]$`, ok: true },
          { t: `$\\left]-\\infty, ${r1}\\right]$`, fb: `Le coefficient dominant de $f'(x)$ est $3 > 0$ : $f'$ est positive à l’extérieur des racines, négative entre $${r1}$ et $${r2}$.`, erreur: "signe du trinôme inversé" },
          { t: `$[${-r2}, ${-r1}]$`, fb: `Les racines de $f'$ sont $${r1}$ et $${r2}$ : un facteur $(x + p)$ s’annule en $-p$, pas en $p$. Il faut lire les racines dans les facteurs avec leur signe.`, erreur: "racines lues avec le signe opposé" },
        ]);
        return {
          enonce: `<p>Soit $f(x) = ${fStr}$, dérivable sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: "Sur quel intervalle la fonction $f$ est-elle strictement décroissante ?", sujet: "signe de f′ et monotonie", options: opts }],
          correction: [
            { tex: `f'(x) = 3x^2 ${b < 0 ? `- ${-2 * b}x` : b > 0 ? `+ ${2 * b}x` : ""} ${c < 0 ? `- ${-c}` : c > 0 ? `+ ${c}` : ""} = 3${fac(r1)}${fac(r2)}`, r: "On factorise f′(x)." },
            { t: `$f'(x) \\le 0$ entre les racines $${r1}$ et $${r2}$, donc $f$ est strictement décroissante sur $[${r1}, ${r2}]$.` },
          ],
        };
      }
      if (mode === "min") {
        const a = h.pick([-3, -2, -1, 1, 2, 3]);
        const m = h.pick([1, 2, 3, 4]);
        const b = -2 * a, c = a * a + m;
        const opts = h.melange([
          { t: `$f(x) \\ge ${m} > 0$ pour tout $x \\in \\mathbb{R}$`, ok: true },
          { t: `$f(x) \\le 0$ sur $\\left]-\\infty, ${a}\\right]$ car $f$ y décroît`, fb: `Décroître ne veut pas dire être négative : le minimum en $${a}$ vaut $${m} > 0$.`, erreur: "décroissance confondue avec un signe négatif" },
          { t: `$f$ change de signe au point $x = ${a}$`, fb: `En $${a}$, c’est $f'$ qui change de signe ; $f(${a}) = ${m}$ reste strictement positif.`, erreur: "signe de f confondu avec signe de f′" },
        ]);
        return {
          enonce: `<p>Soit $f(x) = ${poly([1, b, c])}$. Son tableau de variations indique qu’elle décroît sur $\\left]-\\infty, ${a}\\right]$ jusqu’à $f(${a}) = ${m}$, puis croît sur $[${a}, +\\infty[$.</p>`,
          questions: [{ type: "qcm", q: "Que déduit-on sur le signe de $f$ sur $\\mathbb{R}$ ?", sujet: "signe par le tableau de variations", options: opts }],
          correction: [
            { tex: `(\\forall x \\in \\mathbb{R})\\ ;\\ f(x) \\ge f(${a}) = ${m} > 0`, r: "Le minimum absolu est strictement positif." },
          ],
        };
      }
      const a = h.pick([-2, -1, 1, 2, 3]);
      const opts = h.melange([
        { t: `aucun extremum : $f'$ reste positive des deux côtés de $${a}$`, ok: true },
        { t: `un extremum local en $${a}$ car $f'(${a}) = 0$`, fb: `$f'(${a}) = 0$ ne suffit pas : $f'(x) = 3(x ${a < 0 ? `+ ${-a}` : `- ${a}`})^2 \\ge 0$ ne change pas de signe.`, erreur: "f′(a) = 0 pris pour un extremum sans changement de signe" },
        { t: `croissante sur $\\left]-\\infty, ${a}\\right[ \\cup \\left]${a}, +\\infty\\right[$ mais pas sur $\\mathbb{R}$`, fb: `$f$ est continue et dérivable en $${a}$ : $f$ est strictement croissante sur $\\mathbb{R}$ tout entier.`, erreur: "monotonie refusée là où f′ s’annule" },
      ]);
      return {
        enonce: `<p>Soit $f(x) = (x ${a < 0 ? `+ ${-a}` : `- ${a}`})^3$, de dérivée $f'(x) = 3(x ${a < 0 ? `+ ${-a}` : `- ${a}`})^2$.</p>`,
        questions: [{ type: "qcm", q: `Que conclure au point d’abscisse $${a}$ ?`, sujet: "f′(a) = 0 sans extremum", options: opts }],
        correction: [
          { tex: `f'(${a}) = 0 \\text{ mais } f'(x) \\ge 0 \\text{ sur } \\mathbb{R}`, r: "f′ ne change pas de signe en ce point." },
          { t: `$f$ est strictement croissante sur $\\mathbb{R}$ et n’admet pas d’extremum en $${a}$.` },
        ],
      };
    },
  },

  /* 5 — lecture graphique du signe et de f(x) <= g(x) */
  {
    id: "der-graphique",
    titre: "Signe et inéquation sur une courbe",
    niveau: 2,
    capacites: ["maths-sexp 1.2.9", "maths-sexp 1.2.10", "maths-sm 1.3.5"],
    erreurs: [
      "sens de l’inéquation graphique inversé",
      "f(x) ≤ g(x) confondue avec f(x) ≤ 0",
    ],
    gen(h) {
      // f(x) = x(x - z), g(x) = x => intersections en 0 et r = z + 1 (z in {1, 3, 4} : x² − 2x est dans la leçon)
      const z = h.pick([1, 3, 4]);
      const r = z + 1;
      const W = 470, H = 278, L = 58, R = 440, T0 = 24, B = 232;
      const x0 = -1, x1 = r + 1.2, y0 = -Math.max(1.5, (z * z) / 4 + 0.6), y1 = r + 1.5;
      const X = (v) => L + ((R - L) * (v - x0)) / (x1 - x0);
      const Y = (v) => B - ((B - T0) * (v - y0)) / (y1 - y0);
      const f1 = (v) => v.toFixed(1);
      let pts = "";
      for (let i = 0; i <= 80; i++) {
        const xv = x0 + ((x1 - x0) * i) / 80, yv = xv * (xv - z);
        if (yv >= y0 - 0.5 && yv <= y1 + 0.5) pts += `${f1(X(xv))},${f1(Y(yv))} `;
      }
      let ticks = "";
      for (let k = 0; k <= r + 1; k++) {
        ticks += `<line x1="${f1(X(k))}" y1="${f1(Y(0) - 4)}" x2="${f1(X(k))}" y2="${f1(Y(0) + 4)}" stroke="var(--color-text-secondary)" stroke-width="1.3"/>`;
        ticks += `<text x="${f1(X(k))}" y="${f1(Y(0) + 22)}" text-anchor="middle" font-size="16" fill="var(--color-text-primary)">${k}</text>`;
      }
      const fig = `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Courbe de f en trait plein et droite g en tirets se coupant en 0 et en ${r}" style="max-width:470px;display:block;margin:8px 0">
        <line x1="${L}" y1="${f1(Y(0))}" x2="${R}" y2="${f1(Y(0))}" stroke="var(--color-text-secondary)" stroke-width="1.5"/>
        <line x1="${f1(X(0))}" y1="${T0}" x2="${f1(X(0))}" y2="${B}" stroke="var(--color-text-secondary)" stroke-width="1.5"/>
        ${ticks}
        <line x1="${f1(X(x0))}" y1="${f1(Y(x0))}" x2="${f1(X(x1))}" y2="${f1(Y(x1))}" stroke="var(--color-text-primary)" stroke-width="2.2" stroke-dasharray="7 5"/>
        <polyline fill="none" stroke="var(--color-signal)" stroke-width="2.6" points="${pts.trim()}"/>
        <circle cx="${f1(X(0))}" cy="${f1(Y(0))}" r="5.5" fill="var(--color-text-primary)"/>
        <circle cx="${f1(X(r))}" cy="${f1(Y(r))}" r="5.5" fill="var(--color-text-primary)"/>
        <text x="${f1(X(z * 0.5))}" y="${f1(Y(-z * z / 4) + 22)}" text-anchor="middle" font-size="16" font-weight="700" fill="var(--color-signal)">(Cf)</text>
        <text x="${L + 10}" y="${T0 + 22}" font-size="16" font-weight="700" fill="var(--color-text-primary)">(D) : y = g(x)</text>
      </svg>`;
      const opts = h.melange([
        { t: `$[0, ${r}]$`, ok: true },
        { t: `$[0, ${z}]$`, fb: `Sur $[0, ${z}]$, la courbe est sous l’axe des abscisses ($f(x) \\le 0$), pas sous la droite $(D)$ : $(C_f)$ reste sous $(D)$ jusqu’en $${r}$.`, erreur: "f(x) ≤ g(x) confondue avec f(x) ≤ 0" },
        { t: `$\\left]-\\infty, 0\\right] \\cup [${r}, +\\infty[$`, fb: `Sur cet ensemble, $(C_f)$ est au-dessus de $(D)$, donc $f(x) \\ge g(x)$.`, erreur: "sens de l’inéquation graphique inversé" },
      ]);
      return {
        enonce: `<p>La figure ci-dessous représente $(C_f)$ (trait plein) et la droite $(D)$ de $g$ (tirets), qui se coupent aux points marqués (toutes leurs intersections sont visibles sur la figure). $(C_f)$ coupe l’axe des abscisses en $0$ et $${z}$.</p>`,
        figure: fig,
        questions: [{ type: "qcm", q: "Résoudre graphiquement l’inéquation $f(x) \\le g(x)$.", sujet: "résolution graphique d’inéquation", options: opts }],
        correction: [
          { t: `$f(x) \\le g(x)$ correspond aux abscisses où $(C_f)$ est en dessous de $(D)$ (ou la touche) : l’ensemble des solutions est $[0, ${r}]$.` },
        ],
      };
    },
  },

  /* 6 — dérivée seconde, concavité et point d'inflexion */
  {
    id: "der-concavite-inflexion",
    titre: "Concavité et point d’inflexion",
    niveau: 2,
    capacites: ["maths-sexp 1.2.13", "maths-sexp 1.2.22", "maths-sm 1.3.6", "maths-sm 1.3.16"],
    erreurs: [
      "convexe et concave inversés",
      "f″(a) = 0 pris pour un point d’inflexion sans changement de signe",
      "point hors du domaine pris pour un point d’inflexion",
      "changement de signe de f″ non vu (inflexion manquée)",
    ],
    gen(h) {
      const mode = h.pick(["cub", "deg4", "pole"]);
      if (mode === "cub") {
        const a = h.pick([-2, -1, 1, 2, 3]);
        const b = -3 * a;
        const c = h.pick([-4, -2, 2, 4]);
        const fStr = poly([1, b, c, 1]);
        const opts = h.melange([
          { t: `convexe sur $[${a}, +\\infty[$, point d’inflexion d’abscisse $${a}$`, ok: true },
          { t: `concave sur $[${a}, +\\infty[$, point d’inflexion d’abscisse $${a}$`, fb: `Pour $x > ${a}$, $f''(x) = 6(x ${a < 0 ? `+ ${-a}` : `- ${a}`}) > 0$ : la courbe est convexe, pas concave.`, erreur: "convexe et concave inversés" },
          { t: `convexe sur $\\mathbb{R}$ tout entier, sans point d’inflexion`, fb: `$f''(x) = 6(x ${a < 0 ? `+ ${-a}` : `- ${a}`})$ change de signe en $${a}$ : il y a bien un point d’inflexion.`, erreur: "changement de signe de f″ non vu (inflexion manquée)" },
          { t: `concave sur $\\mathbb{R}$ tout entier, sans point d’inflexion`, fb: `$f''(x) = 6(x ${a < 0 ? `+ ${-a}` : `- ${a}`})$ est positif pour $x > ${a}$ : la courbe n’est pas concave partout, et elle change de concavité en $${a}$.`, erreur: "changement de signe de f″ non vu (inflexion manquée)" },
        ]);
        return {
          enonce: `<p>Soit $f(x) = ${fStr}$, deux fois dérivable sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: "Déterminer la concavité de $(C_f)$ et son éventuel point d’inflexion.", sujet: "concavité et inflexion", options: opts }],
          correction: [
            { tex: `f'(x) = ${poly([3, 2 * b, c])},\\quad f''(x) = 6x ${2 * b < 0 ? `- ${-2 * b}` : `+ ${2 * b}`} = 6(x ${a < 0 ? `+ ${-a}` : `- ${a}`})`, r: "On calcule f′ puis f″." },
            { t: `$f''$ s’annule en changeant de signe en $${a}$ : concave sur $\\left]-\\infty, ${a}\\right]$, convexe sur $[${a}, +\\infty[$, point d’inflexion en $${a}$.` },
          ],
        };
      }
      if (mode === "deg4") {
        const a = h.pick([-2, -1, 1, 2]);
        const opts = h.melange([
          { t: `$f''$ garde le signe $+$ autour de $${a}$ : courbe convexe`, ok: true },
          { t: `$f''(${a}) = 0$ : un point d’inflexion en $${a}$`, fb: `$f''(${a}) = 0$ ne suffit pas : $f''(x) = 12(x ${a < 0 ? `+ ${-a}` : `- ${a}`})^2$ reste positif de part et d’autre de $${a}$.`, erreur: "f″(a) = 0 pris pour un point d’inflexion sans changement de signe" },
          { t: `$f''$ garde le signe $+$ autour de $${a}$ : courbe concave`, fb: `Le signe est juste, le mot est inversé : $f'' \\ge 0$ veut dire convexe.`, erreur: "convexe et concave inversés" },
        ]);
        return {
          enonce: `<p>Soit $f(x) = (x ${a < 0 ? `+ ${-a}` : `- ${a}`})^4$, de dérivée seconde $f''(x) = 12(x ${a < 0 ? `+ ${-a}` : `- ${a}`})^2$.</p>`,
          questions: [{ type: "qcm", q: `Que conclure en $${a}$ ?`, sujet: "piège f″(a) = 0", options: opts }],
          correction: [
            { tex: `f''(${a}) = 0 \\text{ mais } f''(x) \\ge 0 \\text{ sur } \\mathbb{R}`, r: "Aucun changement de signe de f″." },
            { t: `Pas de point d’inflexion en $${a}$ : la courbe reste convexe sur $\\mathbb{R}$.` },
          ],
        };
      }
      const a = h.pick([-2, -1, 1, 2, 3]);
      const opts = h.melange([
        { t: `pas de point d’inflexion en $${a}$ car $${a}$ n’est pas dans le domaine de $f$`, ok: true },
        { t: `point d’inflexion en $${a}$ car $f''$ change de signe de part et d’autre de $${a}$`, fb: `Un point d’inflexion appartient à la courbe : ici $f$ n’est pas définie en $${a}$ (asymptote verticale).`, erreur: "point hors du domaine pris pour un point d’inflexion" },
        { t: `pas de point d’inflexion en $${a}$ car $f''$ garde le même signe de part et d’autre de $${a}$`, fb: `$f''$ change bien de signe : $(x ${a < 0 ? `+ ${-a}` : `- ${a}`})^3$ est négatif avant $${a}$, positif après. La raison est ailleurs : $f$ est-elle définie en $${a}$ ?`, erreur: "changement de signe de f″ non vu (inflexion manquée)" },
      ]);
      return {
        enonce: `<p>Soit $f(x) = \\dfrac{1}{x ${a < 0 ? `+ ${-a}` : `- ${a}`}}$, définie sur $\\mathbb{R} \\setminus \\{${a}\\}$, de dérivée seconde $f''(x) = \\dfrac{2}{(x ${a < 0 ? `+ ${-a}` : `- ${a}`})^3}$.</p>`,
        questions: [{ type: "qcm", q: `Que conclure sur l’existence d’un point d’inflexion en $${a}$ ?`, sujet: "inflexion et domaine", options: opts }],
        correction: [
          { t: `$f''$ change bien de signe autour de $${a}$, mais $${a} \\notin D_f$ : la courbe n’a pas de point d’inflexion en $${a}$.` },
        ],
      };
    },
  },

  /* 7 — branches infinies et optimisation */
  {
    id: "der-branches-optim",
    titre: "Branches infinies et optimisation",
    niveau: 3,
    capacites: ["maths-sexp 1.2.12", "maths-sexp 1.2.22", "maths-sm 1.3.16"],
    erreurs: [
      "asymptote oblique conclue sans le second calcul",
      "directions asymptotiques (Ox) et (Oy) inversées",
      "lim f(x)/x confondue avec lim f(x)",
      "asymptote oblique prise pour une branche parabolique",
      "maximum placé au milieu sans dériver",
      "point critique pris pour un maximum sans étudier le signe de V′",
      "lim f(x)/x infinie lue comme une pente",
    ],
    gen(h) {
      const mode = h.pick(["br-ob", "br-axe", "optim"]);
      if (mode === "br-ob" && h.pick([true, false])) {
        // une vraie asymptote oblique : sans elle, « branche parabolique » serait toujours la bonne réponse
        const a = h.pick([1, 2, 3]), b = h.pick([-3, -2, 2, 4]), k = h.pick([1, 2, 5]);
        const ax = a === 1 ? "x" : `${a}x`, d = `${ax} ${b < 0 ? `- ${-b}` : `+ ${b}`}`;
        return {
          enonce: `<p>Soit $f(x) = ${d} + \\dfrac{${k}}{x}$, définie sur $]0, +\\infty[$.</p>`,
          questions: [{
            type: "qcm", q: "Quelle est la nature de la branche infinie de $(C_f)$ au voisinage de $+\\infty$ ?", sujet: "asymptote oblique", options: h.melange([
              { t: `asymptote oblique d’équation $y = ${d}$`, ok: true },
              { t: `asymptote oblique d’équation $y = ${ax}$`, fb: `$\\lim f(x)/x = ${a}$ donne la pente. Le second calcul manque : $\\lim (f(x) - ${ax}) = ${b}$, et non $0$.`, erreur: "asymptote oblique conclue sans le second calcul" },
              { t: `branche parabolique de direction $y = ${ax}$`, fb: `Il faudrait $\\lim (f(x) - ${ax})$ infinie. Ici elle vaut $${b}$ : la courbe s’approche d’une droite.`, erreur: "asymptote oblique prise pour une branche parabolique" },
            ]),
          }],
          correction: [
            { tex: `\\lim_{x \\to +\\infty} \\dfrac{f(x)}{x} = ${a},\\quad \\lim_{x \\to +\\infty}(f(x) - ${ax}) = ${b}`, r: "On effectue les deux calculs dans l’ordre." },
            { t: `La droite d’équation $y = ${d}$ est asymptote oblique à $(C_f)$ au voisinage de $+\\infty$.` },
          ],
        };
      }
      if (mode === "br-ob") {
        const a = h.pick([1, 2, 3]);
        const k = h.pick([1, 2, 3]);
        const aTxt = a === 1 ? "x" : `${a}x`;
        const kTxt = k === 1 ? "\\sqrt{x}" : `${k}\\sqrt{x}`;
        const opts = h.melange([
          { t: `branche parabolique de direction $y = ${aTxt}$`, ok: true },
          { t: `asymptote oblique d’équation $y = ${aTxt}$`, fb: `$\\lim f(x)/x = ${a}$ ne suffit pas : $\\lim (f(x) - ${aTxt}) = \\lim ${kTxt} = +\\infty$, donc ce n’est pas une asymptote.`, erreur: "asymptote oblique conclue sans le second calcul" },
          { t: `asymptote horizontale d’équation $y = ${a}$`, fb: `Tu as confondu $\\lim f(x)/x = ${a}$ avec $\\lim f(x) = ${a}$. Ici $f(x) \\to +\\infty$.`, erreur: "lim f(x)/x confondue avec lim f(x)" },
        ]);
        return {
          enonce: `<p>Soit $f(x) = ${aTxt} + ${kTxt}$, définie sur $[0, +\\infty[$.</p>`,
          questions: [{ type: "qcm", q: "Quelle est la nature de la branche infinie de $(C_f)$ au voisinage de $+\\infty$ ?", sujet: "branche parabolique de direction y = ax", options: opts }],
          correction: [
            { tex: `\\lim_{x \\to +\\infty} \\dfrac{f(x)}{x} = ${a},\\quad \\lim_{x \\to +\\infty}(f(x) - ${aTxt}) = \\lim_{x \\to +\\infty} ${kTxt} = +\\infty`, r: "On effectue les deux calculs dans l’ordre." },
            { t: `$(C_f)$ admet au voisinage de $+\\infty$ une branche parabolique de direction asymptotique la droite $y = ${aTxt}$.` },
          ],
        };
      }
      if (mode === "br-axe") {
        const casOx = h.pick([true, false]);
        const k = h.pick([2, 3, 4]);
        if (casOx) {
          const opts = h.melange([
            { t: "branche parabolique de direction asymptotique l’axe $(Ox)$", ok: true },
            { t: "branche parabolique de direction asymptotique l’axe $(Oy)$", fb: `Ici $f(x)/x = ${k}/\\sqrt{x} \\to 0$ : la courbe s’aplatit vers $(Ox)$, pas vers $(Oy)$.`, erreur: "directions asymptotiques (Ox) et (Oy) inversées" },
            { t: "asymptote horizontale d’équation $y = 0$", fb: `C’est $f(x)/x$ qui tend vers $0$, alors que $f(x) \\to +\\infty$.`, erreur: "lim f(x)/x confondue avec lim f(x)" },
          ]);
          return {
            enonce: `<p>Soit $f(x) = ${k}\\sqrt{x}$ sur $[0, +\\infty[$.</p>`,
            questions: [{ type: "qcm", q: "Interpréter géométriquement le comportement de $(C_f)$ au voisinage de $+\\infty$.", sujet: "branche parabolique (Ox)", options: opts }],
            correction: [
              { tex: `\\lim_{x \\to +\\infty} f(x) = +\\infty,\\quad \\lim_{x \\to +\\infty}\\dfrac{f(x)}{x} = \\lim_{x \\to +\\infty}\\dfrac{${k}}{\\sqrt{x}} = 0`, r: "Rapport tendant vers 0." },
              { t: `Branche parabolique de direction asymptotique l’axe $(Ox)$.` },
            ],
          };
        }
        const opts = h.melange([
          { t: "branche parabolique de direction asymptotique l’axe $(Oy)$", ok: true },
          { t: "branche parabolique de direction asymptotique l’axe $(Ox)$", fb: `Ici $f(x)/x = ${k}x - 1/x \\to +\\infty$ : la courbe s’écrase contre la direction verticale $(Oy)$.`, erreur: "directions asymptotiques (Ox) et (Oy) inversées" },
          { t: `asymptote oblique d’équation $y = ${k}x$`, fb: `$f(x)/x = ${k}x - 1/x$ tend vers $+\\infty$ : ce n’est pas un coefficient directeur fini, donc pas d’asymptote oblique.`, erreur: "lim f(x)/x infinie lue comme une pente" },
        ]);
        return {
          enonce: `<p>Soit $f(x) = ${k}x^2 - 1$ sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: "Interpréter géométriquement le comportement de $(C_f)$ au voisinage de $+\\infty$.", sujet: "branche parabolique (Oy)", options: opts }],
          correction: [
            { tex: `\\lim_{x \\to +\\infty} f(x) = +\\infty,\\quad \\lim_{x \\to +\\infty}\\dfrac{f(x)}{x} = +\\infty`, r: "Rapport tendant vers +∞." },
            { t: `Branche parabolique de direction asymptotique l’axe $(Oy)$.` },
          ],
        };
      }
      // Optimisation : carton carré de côté L = 6*k (k in {1, 4, 5} : 12 et 18 cm sont dans la leçon), volume V(x) = x(L - 2x)^2, max en x = k
      const k = h.pick([1, 4, 5]);
      const L = 6 * k;
      const bord = 3 * k;
      const mil = bord / 2;
      const vmax = k * (L - 2 * k) ** 2;
      return {
        enonce: `<p>On découpe un carré de côté $x$ aux quatre coins d’un carton carré de côté $${L}\\text{ cm}$ pour former une boîte sans couvercle de volume $V(x) = x(${L} - 2x)^2$ sur $[0, ${bord}]$.</p>`,
        questions: [{
          type: "nombre", q: "Pour quelle valeur de $x$ (en cm) le volume $V(x)$ est-il maximal ?", sujet: "problème d’optimisation",
          reponse: k, unite: "cm", tol: { abs: 0.005 },
          pieges: distincts(k, [
            { v: mil, fb: `Tu as pris le milieu $${Number.isInteger(mil) ? mil : frTex(mil, 1)}$ de $[0, ${bord}]$ sans dériver. $V'(x) = 12(x - ${k})(x - ${bord})$ s’annule en $x = ${k}$.`, erreur: "maximum placé au milieu sans dériver" },
            { v: bord, fb: `En $x = ${bord}$, la dérivée s’annule aussi, mais $V(${bord}) = 0$ est le minimum.`, erreur: "point critique pris pour un maximum sans étudier le signe de V′" },
          ]),
        }],
        correction: [
          { tex: `V(x) = 4x^3 - ${4 * L}x^2 + ${L * L}x,\\quad V'(x) = 12(x - ${k})(x - ${bord})`, r: "On développe puis on dérive V." },
          { t: `$V'(x) > 0$ sur $[0, ${k}[$ et $V'(x) < 0$ sur $]${k}, ${bord}[$ : le volume est maximal en $x = ${k}\\text{ cm}$ ($V(${k}) = ${vmax}\\text{ cm}^3$).` },
        ],
      };
    },
  },
];
