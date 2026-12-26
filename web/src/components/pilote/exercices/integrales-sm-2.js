// @ts-nocheck
/**
 * Les exercices de la leçon « Sommes de Riemann et suites d'intégrales » (V3), neuf gabarits, programme SM.
 * Format : voir modele.js. Chaque réponse est calculée ici ; le vérificateur (scripts/pilotes-exercices.mjs) rejoue des
 * centaines de tirages. Chaque leurre mène à un résultat faux et porte le nom de son erreur.
 *
 * Plan d'auteur : docs/refonte/specs/integrales-sm-2.md, §7. Capacités du cadre 2025 : SM 1.4.3, 1.4.4, 1.4.6, 1.4.7.
 * La fonction du sujet 2025 N (rédigée dans la leçon) n'est tirée nulle part, ni les sommes des étapes de la leçon.
 */
import { frTex } from "./nombre.js";

const C3 = ["maths-sm 1.4.3"], C4 = ["maths-sm 1.4.4"], C6 = ["maths-sm 1.4.6"], C7 = ["maths-sm 1.4.7"];
const SM = ["SM"];
const ESSAIS = 300;
/** les noms des erreurs, une fois pour toutes (repris dans le catalogue d'apprentissage) */
const ER = {
  largeur: "largeur 1/n oubliée",
  gauche: "hauteur lue à l’autre bord",
  enK: "hauteur lue en k, pas en k/n",
  sens: "bord haut et bord bas inversés",
  egale: "rectangles jugés égaux à l’aire",
  fausse: "fonction mal reconnue",
  hauteur: "hauteur au bout prise pour l’aire",
  terme: "limite des termes prise pour celle de la somme",
  depart: "départ du segment oublié",
  pas: "pas du segment mal lu",
  facteur: "facteur non accordé au pas",
  exposant: "facteur x − 1 oublié dans la différence",
  ordre: "ordre des intégrales inversé",
  minorant: "minorant pris pour majorant",
  majorant: "majorant qui ne tend pas vers 0",
  rang: "un rang d’écart",
  large: "largeur de la tranche oubliée",
  fuite: "tranche qui s’éloigne, donc limite 0",
  remplace: "t remplacé sans intégrer",
  prim: "primitive mal calculée",
  signe: "signe perdu en intégrant",
  milieu: "nombre du milieu donné pour la borne",
  carre: "carré du rayon oublié",
  pi: "volume non divisé par π",
  bornes: "bornes de x gardées pour y",
  axe: "rotation autour de l’autre axe",
  hypothese: "hypothèse de continuité absente",
  ecart: "limite de l’écart mal lue",
};
const n = (x) => String(x);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
const num = (reponse, extra) => ({ type: "nombre", reponse, tol: { abs: 0.006 }, ...extra });
/** une fraction simplifiée, puis son écriture décimale : « = » si elle tombe juste, « ≈ » sinon */
const valeur = (a, b, d = 2) => {
  const g = pgcd(a, b), A = a / g, B = b / g, v = A / B;
  if (B === 1) return n(A);
  const juste = Math.abs(v * 10 ** d - Math.round(v * 10 ** d)) < 1e-9;
  return `\\dfrac{${A}}{${B}}${juste ? "=" : "\\approx "}${juste ? frTex(v, d).replace(/0+$/, "") : frTex(v, d)}`;
};
/** « = 0,2 » si le décimal est exact au millième, « ≈ 0,272 » sinon */
const eq = (v, d = 3) => (Math.abs(v * 10 ** d - Math.round(v * 10 ** d)) < 1e-9 ? `=${dec(v, d)}` : `\\approx ${frTex(v, d)}`);
/** un décimal sans zéro inutile */
const dec = (v, d = 4) => { const t = frTex(v, d); return Number.isInteger(+v.toFixed(d)) ? n(Math.round(v)) : t.replace(/0+$/, ""); };
/** les pièges trop proches de la réponse, ou l'un de l'autre, s'en vont ; les tirages de FAM sont choisis pour qu'aucune fonction fausse n'y tombe */
const pieges = (rep, L, tol = 0.006) => { const vus = [rep]; return L.filter((p) => Number.isFinite(p.v) && !vus.some((v) => Math.abs(v - p.v) <= 1.15 * tol) && (vus.push(p.v), true)); };
const int = (a, b, f) => `\\displaystyle\\int_{${a}}^{${b}} ${f}`;
const S = (t, a = 1, b = "n") => `\\displaystyle\\sum_{k=${a}}^{${b}}${t}`;
const co = (k) => (k === 1 ? "" : n(k));
const simpson = (f, a, b, m = 400) => { const h = (b - a) / m; let s = f(a) + f(b); for (let i = 1; i < m; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
const KN = "\\frac{k}{n}";

/* des fonctions continues sur [0,1] : l'écriture en x, en k/n, l'écriture cachée du terme (1/n)f(k/n), l'intégrale, deux lectures fausses */
const FAM = [
  (h) => { const q = h.int(2, 4); return { f: (x) => 1 / (q + x), x: `\\dfrac{1}{${q}+x}`, kn: `\\dfrac{1}{${q}+${KN}}`, cache: `\\dfrac{1}{${q}n+k}`, I: Math.log((q + 1) / q), prim: `\\Big[\\ln(${q}+x)\\Big]_0^1=\\ln ${q + 1}-\\ln ${q}`, val: `\\approx ${frTex(Math.log((q + 1) / q), 2)}`,
    faux: [{ x: `\\dfrac{1}{${q}+x^2}`, f: (x) => 1 / (q + x * x), fb: "Le nombre $k$ n’est pas au carré." }, { x: `\\dfrac{x}{${q}+x}`, f: (x) => x / (q + x), fb: "Il n’y a pas de $k$ au numérateur." }] }; },
  () => { const q = 2; return { f: (x) => 1 / (q * q + x * x), x: `\\dfrac{1}{${q * q}+x^2}`, kn: `\\dfrac{1}{${q * q}+\\left(${KN}\\right)^2}`, cache: `\\dfrac{n}{${q * q}n^2+k^2}`, I: Math.atan(1 / q) / q, prim: `\\Big[\\dfrac{1}{${q}}\\arctan\\dfrac{x}{${q}}\\Big]_0^1=\\dfrac{1}{${q}}\\arctan\\dfrac{1}{${q}}`, val: `\\approx ${frTex(Math.atan(1 / q) / q, 2)}`,
    faux: [{ x: `\\dfrac{1}{${q * q}+x}`, f: (x) => 1 / (q * q + x), fb: "Le nombre $k$ est au carré : il donne $x^2$." }, { x: `\\dfrac{x}{${q * q}+x^2}`, f: (x) => x / (q * q + x * x), fb: "Il n’y a pas de $k$ au numérateur." }] }; },
  (h) => { const q = h.int(2, 5), I = Math.log((q + 1) / q) / 2; return { f: (x) => x / (q + x * x), x: `\\dfrac{x}{${q}+x^2}`, kn: `\\dfrac{${KN}}{${q}+\\left(${KN}\\right)^2}`, cache: `\\dfrac{k}{${q}n^2+k^2}`, I, prim: `\\Big[\\dfrac12\\ln(${q}+x^2)\\Big]_0^1=\\dfrac12(\\ln ${q + 1}-\\ln ${q})`, val: `\\approx ${frTex(I, 2)}`,
    faux: [{ x: `\\dfrac{1}{${q}+x^2}`, f: (x) => 1 / (q + x * x), fb: "Le $k$ du numérateur fait partie de la fonction : il donne $x$." }, { x: `\\dfrac{x^2}{${q}+x^2}`, f: (x) => (x * x) / (q + x * x), fb: "Au numérateur, $k$ n’est pas au carré." }] }; },
  (h) => { const p = h.pick([3, 4, 5]); return { f: (x) => x ** p, x: `x^${p}`, kn: `\\left(${KN}\\right)^${p}`, cache: `\\dfrac{k^${p}}{n^${p + 1}}`, I: 1 / (p + 1), prim: `\\Big[\\dfrac{x^${p + 1}}{${p + 1}}\\Big]_0^1`, val: `=${valeur(1, p + 1)}`,
    faux: [{ x: `x^${p + 1}`, f: (x) => x ** (p + 1), fb: "Compte les $n$ : l’un d’eux est la largeur $\\frac1n$, il ne va pas avec $k$." }, { x: `x^${p - 1}`, f: (x) => x ** (p - 1), fb: `L’exposant de $k$ est ${p}.` }] }; },
  (h) => { const c = h.pick([2, 3, -1, -2]), C = c === -1 ? "-" : n(c), I = (Math.exp(c) - 1) / c; return { f: (x) => Math.exp(c * x), x: `e^{${C}x}`, kn: `e^{${c === -1 ? "-\\frac{k}{n}" : `${c < 0 ? "-" : ""}\\frac{${Math.abs(c)}k}{n}`}}`, cache: null, I, prim: c === -1 ? "\\Big[-e^{-x}\\Big]_0^1=1-e^{-1}" : c < 0 ? `\\Big[-\\dfrac{e^{${c}x}}{${-c}}\\Big]_0^1=\\dfrac{1-e^{${c}}}{${-c}}` : `\\Big[\\dfrac{e^{${c}x}}{${c}}\\Big]_0^1=\\dfrac{e^{${c}}-1}{${c}}`, val: `\\approx ${frTex(I, 2)}`,
    faux: [{ x: c === -1 ? "e^{x}" : `e^{${c < 0 ? "-" : ""}x}`, f: (x) => Math.exp(c === -1 ? x : Math.sign(c) * x), fb: "Relis l’exposant : remplace seulement $\\frac kn$ par $x$." }, { x: `x\\,e^{${C}x}`, f: (x) => x * Math.exp(c * x), fb: "Il n’y a pas de $k$ devant l’exponentielle." }] }; },
  (h) => { const q = h.int(1, 4); return { f: (x) => 1 / (q + x) ** 2, x: `\\dfrac{1}{(${q}+x)^2}`, kn: `\\dfrac{1}{\\left(${q}+${KN}\\right)^2}`, cache: `\\dfrac{n}{(${co(q)}n+k)^2}`, I: 1 / (q * (q + 1)), prim: `\\Big[-\\dfrac{1}{${q}+x}\\Big]_0^1=${q === 1 ? "1" : `\\dfrac1{${q}}`}-\\dfrac1{${q + 1}}`, val: `=${valeur(1, q * (q + 1))}`,
    faux: [{ x: `\\dfrac{1}{${q}+x}`, f: (x) => 1 / (q + x), fb: "Le carré porte sur toute la parenthèse : il reste dans la fonction." }, { x: `\\dfrac{1}{${q}+x^2}`, f: (x) => 1 / (q + x * x), fb: "Le carré porte sur toute la parenthèse, pas seulement sur $k$." }] }; },
];
const quelle = (h, F) => ({ type: "qcm", q: "On met $\\dfrac1n$ devant la somme. Quelle fonction $f$ prend-on, avec $f\\left(\\dfrac kn\\right)$ dans la somme ?", options: h.melange([
  { t: `$f(x)=${F.x}$`, ok: true, fb: "Oui : on remplace $\\dfrac kn$ par $x$ partout." },
  ...F.faux.map((g) => ({ t: `$f(x)=${g.x}$`, fb: g.fb, erreur: ER.fausse })),
]) });
const limite = (F, extra = {}) => num(F.I, { q: "Calcule la limite de $u_n$, au centième.", indice: "C’est l’intégrale de $f$ sur $[0,1]$.", pieges: pieges(F.I, [
  { v: F.f(1), fb: "C’est la hauteur en $x=1$, pas l’aire.", erreur: ER.hauteur },
  ...F.faux.map((g) => ({ v: simpson(g.f, 0, 1), fb: g.fb, erreur: ER.fausse })),
  { v: 0, fb: "Chaque terme tend vers 0, mais il y en a $n$.", erreur: ER.terme },
]), ...extra });

export const EXERCICES = [
  /* 1 — un rectangle, et le total */
  {
    id: "rs-rectangles", titre: "L’aire d’un rectangle", niveau: 1, filieres: SM, capacites: C6,
    erreurs: [ER.largeur, ER.gauche, ER.enK, ER.sens, ER.egale],
    gen(h) {
      const F = h.pick([
        { x: "x^2", f: (x) => x * x, m: true }, { x: "x^3", f: (x) => x ** 3, m: true }, { x: "1+x^2", f: (x) => 1 + x * x, m: true }, { x: "\\sqrt{x}", f: Math.sqrt, m: true },
        { x: "\\dfrac{1}{1+x}", f: (x) => 1 / (1 + x), m: false }, { x: "4-x^2", f: (x) => 4 - x * x, m: false }, { x: "e^{-x}", f: (x) => Math.exp(-x), m: false },
      ]);
      const N = h.int(3, 6); let k = h.int(2, N - 1); if (F.x === "x^2" && N === 4 && k === 3) k = 2;
      const v = F.f(k / N) / N, T = 0.0008;
      return {
        enonce: `<p>On coupe $[0,1]$ en $${N}$ bandes de même largeur. Dans chaque bande, on dresse un rectangle. Sa hauteur est $f(x)=${F.x}$, prise <b>au bord droit</b> de la bande. On numérote les rectangles de gauche à droite, à partir de 1.</p>`,
        questions: [
          num(v, { q: `Calcule l’aire du rectangle numéro $${k}$ (une fraction, ou au millième).`, tol: { abs: T }, indice: `Le bord droit de la bande numéro $${k}$ est en $x=\\dfrac{${k}}{${N}}$.`, pieges: pieges(v, [
            { v: F.f(k / N), fb: "C’est la hauteur. Il manque la largeur de la bande.", erreur: ER.largeur },
            { v: F.f((k - 1) / N) / N, fb: "Tu as lu la hauteur au bord gauche.", erreur: ER.gauche },
            { v: F.f(k) / N, fb: `La hauteur se lit en $x=\\dfrac{${k}}{${N}}$, pas en $x=${k}$.`, erreur: ER.enK },
          ], T) }),
          { type: "qcm", q: "L’aire totale des rectangles, comparée à celle de la région sous la courbe, est :", options: h.melange([
            { t: "plus grande", ok: F.m, fb: F.m ? "Oui : la fonction croît, le bord droit est le plus haut." : "Ce serait vrai pour une fonction croissante. Ici, le bord droit est le plus bas.", ...(F.m ? {} : { erreur: ER.sens }) },
            { t: "plus petite", ok: !F.m, fb: F.m ? "Ce serait vrai pour une fonction décroissante. Ici, le bord droit est le plus haut." : "Oui : la fonction décroît, le bord droit est le plus bas.", ...(F.m ? { erreur: ER.sens } : {}) },
            { t: "égale", fb: "Les rectangles n’épousent pas la courbe. Au bord droit, la hauteur est la plus grande ou la plus petite.", erreur: ER.egale },
          ]) },
        ],
        correction: [
          { t: `La largeur est $\\dfrac{1}{${N}}$. Le bord droit de la bande numéro $${k}$ est en $\\dfrac{${k}}{${N}}$.` },
          { tex: `f\\left(\\dfrac{${k}}{${N}}\\right)${eq(F.f(k / N))}`, r: "la hauteur" },
          { tex: `\\dfrac{1}{${N}}\\times f\\left(\\dfrac{${k}}{${N}}\\right)${eq(v)}`, r: "largeur fois hauteur" },
          { t: `Sur $[0,1]$, $f$ est ${F.m ? "croissante : le bord droit est le plus haut, chaque rectangle dépasse la courbe" : "décroissante : le bord droit est le plus bas, chaque rectangle reste sous la courbe"}.` },
        ],
      };
    },
  },

  /* 2 — la forme directe : 1/n est déjà sorti */
  {
    id: "rs-directe", titre: "La limite d’une somme", niveau: 1, filieres: SM, capacites: C6,
    erreurs: [ER.fausse, ER.hauteur, ER.terme],
    gen(h) {
      const F = h.pick(FAM)(h);
      return {
        enonce: `<p>Pour tout entier $n\\geq 1$, on pose :</p>$$u_n=\\dfrac1n${S(F.kn)}$$`,
        questions: [quelle(h, F), limite(F)],
        correction: [
          { t: `On pose $f(x)=${F.x}$. Elle est continue sur $[0,1]$.` },
          { tex: `\\lim_{n\\to+\\infty}u_n=${int(0, 1, `${F.x}\\,dx`)}`, r: "c’est une somme de Riemann" },
          { tex: `${F.prim}`, r: "valeur en 1 moins valeur en 0" },
          { tex: `\\lim_{n\\to+\\infty}u_n${F.val}`, r: "au centième" },
        ],
      };
    },
  },

  /* 3 — la forme cachée */
  {
    id: "rs-cachee", titre: "La limite d’une somme de n termes", niveau: 2, filieres: SM, capacites: C6,
    erreurs: [ER.fausse, ER.hauteur, ER.terme, ER.largeur],
    gen(h) {
      const cas = h.pick(["cache", "cache", "np1", "sans"]);
      let F; do F = h.pick(FAM)(h); while (!F.cache);
      if (cas === "sans") {
        const m = Math.min(F.f(0), F.f(1)) > 0;
        if (!m) return this.gen(h);
        const bas = F.x.startsWith("\\dfrac{1}{(") ? F.f(1) : Math.min(F.f(0), F.f(1)), B = Math.round(1 / bas);
        return {
          enonce: `<p>Pour tout entier $n\\geq 1$, on pose :</p>$$u_n=${S(F.kn)}$$<p>On note $f(x)=${F.x}$, continue sur $[0,1]$.</p>`,
          questions: [{ type: "qcm", q: "Que fait $u_n$ quand $n$ tend vers l’infini ?", options: h.melange([
            { t: "elle tend vers l’infini, car ses termes restent loin de zéro", ok: true, fb: `Oui : il n’y a pas de $\\dfrac1n$ devant. Les $n$ termes valent tous au moins $\\dfrac{1}{${B}}$.` },
            { t: "elle tend vers l’intégrale de $f$, car $f$ est continue", fb: "Il faudrait $\\dfrac1n$ devant la somme. Ici, ce sont des hauteurs, pas des aires.", erreur: ER.largeur },
            { t: "elle tend vers zéro, car ses termes deviennent petits", fb: "Les termes ne tendent pas vers 0, et leur nombre augmente.", erreur: ER.terme },
          ]) }],
          correction: [
            { t: `Pour $x$ dans $[0,1]$, $${F.x}\\geq\\dfrac{1}{${B}}$. Chaque terme vaut donc au moins $\\dfrac{1}{${B}}$.` },
            { tex: `u_n\\geq\\dfrac{n}{${B}}`, r: "on ajoute $n$ lignes" },
            { t: "Le minorant tend vers $+\\infty$, donc $u_n$ aussi." },
          ],
        };
      }
      if (cas === "np1") return {
        enonce: `<p>Pour tout entier $n\\geq 1$, on pose :</p>$$u_n=\\dfrac{1}{n+1}${S(F.kn)}$$`,
        questions: [limite(F, { q: "Calcule la limite de $u_n$, au centième.", indice: "Par quoi multiplier $\\dfrac1n$ pour obtenir $\\dfrac{1}{n+1}$ ?" })],
        correction: [
          { tex: `u_n=\\dfrac{n}{n+1}\\times\\dfrac1n${S(F.kn)}`, r: "on fait apparaître $\\frac1n$" },
          { t: `$f(x)=${F.x}$ est continue sur $[0,1]$ : la somme de Riemann tend vers son intégrale. Et $\\dfrac{n}{n+1}$ tend vers 1.` },
          { tex: `${F.prim}`, r: "l’intégrale de $f$ sur $[0,1]$" },
          { tex: `\\lim_{n\\to+\\infty}u_n${F.val}`, r: "au centième" },
        ],
      };
      return {
        enonce: `<p>Pour tout entier $n\\geq 1$, on pose :</p>$$u_n=${S(F.cache)}$$`,
        questions: [quelle(h, F), limite(F)],
        correction: [
          { tex: `${F.cache}=\\dfrac1n\\times ${F.kn}`, r: "on sort $\\frac1n$, le reste s’écrit avec $\\frac kn$" },
          { t: `$f(x)=${F.x}$ est continue sur $[0,1]$ : c’est une somme de Riemann.` },
          { tex: `${F.prim}`, r: "l’intégrale de $f$ sur $[0,1]$" },
          { tex: `\\lim_{n\\to+\\infty}u_n${F.val}`, r: "au centième" },
        ],
      };
    },
  },

  /* 4 — un autre segment */
  {
    id: "rs-segment", titre: "Un autre segment, un autre pas", niveau: 2, filieres: SM, capacites: C6,
    erreurs: [ER.depart, ER.pas, ER.facteur],
    gen(h) {
      for (let e = 0; e < ESSAIS; e++) {
        const a = h.int(1, 4), Lg = h.int(2, 5), b = a + Lg, accord = h.pick([true, false]);
        const G = h.pick([
          { x: "x^2", k: (u) => `\\left(${u}\\right)^2`, I: (p, q) => (q ** 3 - p ** 3) / 3, prim: "\\dfrac{x^3}{3}" },
          { x: "\\sqrt{x}", k: (u) => `\\sqrt{${u}}`, I: (p, q) => (2 / 3) * (q ** 1.5 - p ** 1.5), prim: "\\dfrac23x\\sqrt x" },
          { x: "\\dfrac1x", k: (u) => `\\dfrac{1}{${u}}`, I: (p, q) => Math.log(q / p), prim: "\\ln x" },
        ]);
        if (G.x === "\\sqrt{x}" && a === 1 && Lg === 2) continue;   // la somme de la leçon
        const I = G.I(a, b), rep = accord ? I : I / Lg;
        if (rep > 100) continue;
        const P = pieges(rep, [
          { v: accord ? I / Lg : I, fb: accord ? `Le facteur $\\dfrac{${Lg}}{n}$ est déjà le pas. Il n’y a rien à corriger.` : `Le pas est $\\dfrac{${Lg}}{n}$, mais il n’y a que $\\dfrac1n$ devant la somme.`, erreur: ER.facteur },
          { v: G.I(G.x === "\\dfrac1x" ? NaN : 0, Lg) / (accord ? 1 : Lg), fb: `Tu as pris $[0,${Lg}]$. Remplace $k$ par 0 : on part de $${a}$.`, erreur: ER.depart },
          { v: accord ? NaN : I * Lg, fb: `Tu as multiplié par $${Lg}$. Pour passer de $\\dfrac{${Lg}}{n}$ à $\\dfrac1n$, on divise.`, erreur: ER.facteur },
          { v: G.I(a, a + 1), fb: `Remplace $k$ par $n$ : on arrive en $${b}$.`, erreur: ER.pas },
        ]);
        return {
          enonce: `<p>Pour tout entier $n\\geq 1$, on pose :</p>$$u_n=\\dfrac{${accord ? Lg : 1}}{n}${S(G.k(`${a}+\\frac{${Lg}k}{n}`))}$$`,
          questions: [
            { type: "qcm", q: `On ajoute le premier bord, $k=0$. Quand $k$ va de $0$ à $n$, le nombre $${a}+\\dfrac{${Lg}k}{n}$ parcourt :`, options: h.melange([
              { t: `$[${a},${b}]$`, ok: true, fb: `Oui : $k=0$ donne $${a}$, et $k=n$ donne $${a}+${Lg}$.` },
              { t: `$[0,${Lg}]$`, fb: `Remplace $k$ par 0 : tu trouves $${a}$, pas 0.`, erreur: ER.depart },
              { t: `$[${a},${a + 1}]$`, fb: `Remplace $k$ par $n$ : tu trouves $${a}+${Lg}$.`, erreur: ER.pas },
            ]) },
            num(rep, { q: "Calcule la limite de $u_n$, au centième.", indice: `Compare le facteur de devant avec le pas, $\\dfrac{${Lg}}{n}$.`, pieges: P }),
          ],
          correction: [
            { t: `Les nombres vont de $${a}$ à $${b}$, avec un pas de $\\dfrac{${Lg}}{n}$. La fonction $x\\mapsto ${G.x}$ est continue sur $[${a},${b}]$.` },
            ...(accord ? [] : [{ tex: `\\dfrac1n=\\dfrac{1}{${Lg}}\\times\\dfrac{${Lg}}{n}`, r: "on fait apparaître le pas" }]),
            { tex: `\\lim_{n\\to+\\infty}u_n=${accord ? "" : `\\dfrac{1}{${Lg}}`}${int(a, b, `${G.x}\\,dx`)}`, r: "somme de Riemann" },
            { tex: `${accord ? "" : `\\dfrac{1}{${Lg}}`}\\Big[${G.prim}\\Big]_{${a}}^{${b}}${Math.abs(rep * 100 - Math.round(rep * 100)) < 1e-9 ? `=${dec(rep, 2)}` : `\\approx ${frTex(rep, 2)}`}`, r: "valeur en haut moins valeur en bas" },
          ],
        };
      }
      throw new Error("tirage impossible");
    },
  },

  /* 5 — une suite d'intégrales */
  {
    id: "rs-suite", titre: "Une suite d’intégrales", niveau: 1, filieres: SM, capacites: C7,
    erreurs: [ER.exposant, ER.ordre, ER.minorant, ER.majorant, ER.rang],
    gen(h) {
      const q = h.int(2, 5);
      const G = h.pick([
        { t: "\\dfrac{x^n}{1+x^2}", g: "\\dfrac{1}{1+x^2}", M: 1, Mt: "1", m: 0.5, y: "x=0" },
        { t: `\\dfrac{x^n}{${q}+x}`, g: `\\dfrac{1}{${q}+x}`, M: 1 / q, Mt: `\\dfrac{1}{${q}}`, m: 1 / (q + 1), y: "x=0" },
        { t: "x^n e^{-x}", g: "e^{-x}", M: 1, Mt: "1", m: Math.exp(-1), y: "x=0" },
        { t: "x^n e^{x}", g: "e^{x}", M: Math.E, Mt: "e", m: 1, y: "x=1" },
        { t: `x^n\\sqrt{${q * q - 1}+x}`, g: `\\sqrt{${q * q - 1}+x}`, M: q, Mt: n(q), m: Math.sqrt(q * q - 1), y: "x=1" },
      ]);
      const p = h.pick([1, 3, 4, 9]), rep = G.M / (p + 1), T = 0.0008;
      return {
        enonce: `<p>Pour tout entier $n\\geq 1$, on pose :</p>$$I_n=${int(0, 1, `${G.t}\\,dx`)}$$`,
        questions: [
          { type: "qcm", q: `On pose $g(x)=${G.g}$ : $g$ est positive sur $[0,1]$. On trouve ${"$"}{I_{n+1}-I_n=${int(0, 1, `x^n(x-1)\\,g(x)\\,dx`)}}$. Quelle ligne est juste ?`, options: h.melange([
            { t: "$x-1\\le 0$, donc $(I_n)$ est décroissante", ok: true, fb: "Oui : sur $[0,1]$, $x^n\\ge0$, $g(x)>0$ et $x-1\\le0$. La différence est négative ou nulle." },
            { t: "$x^n\\ge 0$, donc $(I_n)$ est croissante", fb: "Il y a un autre facteur : quel est le signe de $x-1$ sur $[0,1]$ ?", erreur: ER.exposant },
            { t: "$x-1\\le 0$, donc $(I_n)$ est croissante", fb: "Une fonction négative a une intégrale négative, de 0 à 1. Donc $I_{n+1}\\le I_n$.", erreur: ER.ordre },
          ]) },
          num(rep, { q: `Sur $[0,1]$, on majore $${G.g}$ par sa plus grande valeur. Calcule le majorant obtenu pour $I_{${p}}$ (une fraction, ou au millième).`, tol: { abs: T }, indice: "Trouve la plus grande valeur, sors-la de l’intégrale, puis intègre $x^n$.", pieges: pieges(rep, [
            { v: G.m / (p + 1), fb: "Tu as pris la plus petite valeur : elle donne un minorant.", erreur: ER.minorant },
            { v: G.M, fb: `Il reste à multiplier par l’intégrale de $${p === 1 ? "x" : `x^{${p}}`}$.`, erreur: ER.majorant },
            { v: G.M / p, fb: `Une primitive de $${p === 1 ? "x" : `x^{${p}}`}$ est $\\dfrac{x^{${p + 1}}}{${p + 1}}$.`, erreur: ER.rang },
          ], T) }),
        ],
        correction: [
          { t: "Sur $[0,1]$ : $x^n\\ge0$, $x-1\\le0$ et $g(x)>0$. Donc $I_{n+1}-I_n\\le0$ : $(I_n)$ est décroissante." },
          { t: `Sur $[0,1]$, la plus grande valeur de $${G.g}$ est $${G.Mt}$, atteinte en $${G.y}$.` },
          { tex: `0\\le ${G.t}\\le ${G.Mt === "1" ? "" : G.Mt}x^n`, r: "on multiplie par $x^n\\ge0$" },
          { tex: `0\\le I_n\\le ${G.Mt === "1" ? "" : G.Mt}${int(0, 1, "x^n\\,dx")}=${G.Mt === "1" ? "" : `${G.Mt}\\times`}\\dfrac{1}{n+1}`, r: "on intègre l’encadrement" },
          { tex: `I_{${p}}\\le ${G.Mt === "1" ? "" : `${G.Mt}\\times`}\\dfrac{1}{${p + 1}}${Math.abs(rep * 1000 - Math.round(rep * 1000)) < 1e-9 ? "=" : "\\approx "}${Math.abs(rep * 1000 - Math.round(rep * 1000)) < 1e-9 ? dec(rep, 3) : frTex(rep, 3)}`, r: `on remplace $n$ par ${p}. Quand $n$ tend vers $+\\infty$, le majorant tend vers 0, donc $I_n$ aussi` },
        ],
      };
    },
  },

  /* 6 — une tranche qui s'éloigne */
  {
    id: "rs-tranche", titre: "Encadrer sur une tranche", niveau: 2, filieres: SM, capacites: C7,
    erreurs: [ER.sens, ER.large, ER.fuite],
    gen(h) {
      const c = h.int(2, 5), a = h.int(2, 6), q = h.int(1, 5), cr = h.pick([true, false]);
      const f = cr ? `\\dfrac{${a}t}{t+${q}}` : `${a}+\\dfrac{1}{t+${q}}`, fn = "f(n)", fc = `f(n+${c})`, rep = c * a;
      const [B, H] = cr ? [fn, fc] : [fc, fn];
      return {
        enonce: `<p>On pose $f(t)=${f}$ pour $t\\ge 0$. La fonction $f$ est ${cr ? "croissante" : "décroissante"} sur $\\left[0,+\\infty\\right[$. Pour tout entier naturel $n$, on pose :</p>$$u_n=${int("n", `n+${c}`, "f(t)\\,dt")}$$`,
        questions: [
          { type: "qcm", q: "Quel encadrement est juste pour tout $n$ ?", options: h.melange([
            { t: `$${c}\\,${B}\\le u_n\\le ${c}\\,${H}$`, ok: true, fb: `Oui : on encadre $f(t)$ sur la tranche, puis on intègre sur une largeur $${c}$.` },
            { t: `$${c}\\,${H}\\le u_n\\le ${c}\\,${B}$`, fb: `Ici $f$ est ${cr ? "croissante" : "décroissante"} : quel bord de la tranche est le plus haut ?`, erreur: ER.sens },
            { t: `$${B}\\le u_n\\le ${H}$`, fb: `La tranche a pour largeur $${c}$, pas 1.`, erreur: ER.large },
          ]) },
          num(rep, { q: "Calcule la limite de $u_n$.", indice: `Que devient $f(n)$ quand $n$ tend vers $+\\infty$ ? Et $f(n+${c})$ ?`, pieges: pieges(rep, [
            { v: a, fb: `C’est la limite de $f$. Il manque la largeur de la tranche, $${c}$.`, erreur: ER.large },
            { v: 0, fb: "La tranche s’éloigne, mais elle garde sa largeur et sa hauteur.", erreur: ER.fuite },
          ]) }),
        ],
        correction: [
          { tex: `n\\le t\\le n+${c}\\ \\Rightarrow\\ ${B}\\le f(t)\\le ${H}`, r: `$f$ est ${cr ? "croissante" : "décroissante"}` },
          { tex: `${c}\\,${B}\\le u_n\\le ${c}\\,${H}`, r: `on intègre sur une largeur $${c}$` },
          { t: `${cr ? `On écrit $f(t)=\\dfrac{${a}}{1+\\frac{${q}}{t}}$. ` : ""}Quand $t$ tend vers $+\\infty$, $f(t)$ tend vers $${a}$ : $f(n)$ et $f(n+${c})$ tendent vers $${a}$.` },
          { tex: `\\lim_{n\\to+\\infty}u_n=${c}\\times ${a}=${rep}`, r: "théorème des gendarmes" },
        ],
      };
    },
  },

  /* 7 — une valeur approchée */
  {
    id: "rs-approcher", titre: "Une valeur approchée, avec une intégrale", niveau: 2, filieres: SM, capacites: C4,
    erreurs: [ER.remplace, ER.prim, ER.signe, ER.milieu],
    gen(h) {
      const cas = h.pick(["ln", "exp", "atan"]);
      const x = h.pick(cas === "ln" ? [0.3, 0.4, 0.5, 0.6] : cas === "exp" ? [0.2, 0.3, 0.4, 0.5] : [0.6, 0.7, 0.8]), X = dec(x), T = 0.0008;
      const K = {
        ln: { g: "1-t", m: "\\dfrac{1}{1+t}", d: "1-t+t^2", nom: `\\ln ${dec(1 + x)}`, Pg: "t-\\dfrac{t^2}{2}", Pd: "t-\\dfrac{t^2}{2}+\\dfrac{t^3}{3}", lo: x - x * x / 2, hi: x - x * x / 2 + x ** 3 / 3, h0: 1 - x, h1: 1 - x + x * x, sd: x - x * x, se: x + x * x / 2, dd: x - x * x + x ** 3, de: x + x * x / 2 + x ** 3 / 3, pr: "Une primitive de $\\dfrac{1}{1+t}$ est $\\ln(1+t)$" },
        exp: { g: "1+t", m: "e^t", d: "1+t+t^2", nom: `e^{${X}}-1`, Pg: "t+\\dfrac{t^2}{2}", Pd: "t+\\dfrac{t^2}{2}+\\dfrac{t^3}{3}", lo: x + x * x / 2, hi: x + x * x / 2 + x ** 3 / 3, h0: 1 + x, h1: 1 + x + x * x, sd: x + x * x, se: x - x * x / 2, dd: x + x * x + x ** 3, de: x - x * x / 2 + x ** 3 / 3, pr: "Une primitive de $e^t$ est $e^t$" },
        atan: { g: "1-t^2", m: "\\dfrac{1}{1+t^2}", d: "1-t^2+t^4", nom: `\\arctan ${X}`, Pg: "t-\\dfrac{t^3}{3}", Pd: "t-\\dfrac{t^3}{3}+\\dfrac{t^5}{5}", lo: x - x ** 3 / 3, hi: x - x ** 3 / 3 + x ** 5 / 5, h0: 1 - x * x, h1: 1 - x * x + x ** 4, sd: x - x ** 3, se: x + x ** 3 / 3, dd: x - x ** 3 + x ** 5, de: x + x ** 3 / 3 + x ** 5 / 5, pr: "Une primitive de $\\dfrac{1}{1+t^2}$ est $\\arctan t$" },
      }[cas];
      const mil = cas === "ln" ? Math.log(1 + x) : cas === "exp" ? Math.exp(x) - 1 : Math.atan(x);
      const bas = Math.floor(K.lo * 1000 + 1e-9) / 1000, haut = Math.ceil(K.hi * 1000 - 1e-9) / 1000;
      const Q = (rep, cote, a, b, c) => num(rep, { q: `Calcule le nombre obtenu à ${cote}, au millième.`, tol: { abs: T }, indice: "Cherche une primitive, puis prends-la entre 0 et $" + X + "$.", pieges: pieges(rep, [
        { v: a, fb: `Tu as remplacé $t$ par $${X}$, sans intégrer.`, erreur: ER.remplace },
        { v: b, fb: "Reprends la primitive : quand l’exposant augmente de 1, on divise par le nouvel exposant.", erreur: ER.prim },
        { v: c, fb: "Relis les signes du polynôme avant d’intégrer.", erreur: ER.signe },
        { v: mil, fb: `C’est le nombre du milieu. On demande celui de ${cote}.`, erreur: ER.milieu },
      ], T) });
      const ex = (v) => Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-9 ? `=${dec(v, 3)}` : `\\approx ${frTex(v, 3)}`;
      return {
        enonce: `<p>Pour tout $t$ de $[0,1]$, on admet :</p>$$${K.g}\\le ${K.m}\\le ${K.d}$$<p>On intègre les trois membres de $0$ à $${X}$. Au milieu, on obtient $${K.nom}$.</p>`,
        questions: [Q(K.lo, "gauche", K.h0, K.sd, K.se), Q(K.hi, "droite", K.h1, K.dd, K.de)],
        correction: [
          { t: `${K.pr} : au milieu, on trouve bien $${K.nom}$.` },
          { tex: `\\Big[${K.Pg}\\Big]_0^{${X}}${ex(K.lo)}`, r: "à gauche" },
          { tex: `\\Big[${K.Pd}\\Big]_0^{${X}}${ex(K.hi)}`, r: "à droite" },
          { tex: `${dec(bas, 3)}\\le ${K.nom}\\le ${dec(haut, 3)}`, r: `on arrondit à gauche au-dessous, à droite au-dessus : l’erreur est au plus $${dec(haut - bas, 3)}$` },
        ],
      };
    },
  },

  /* 8 — un volume autour de l'axe des ordonnées */
  {
    id: "rs-volume", titre: "Un volume autour de l’axe des ordonnées", niveau: 1, filieres: SM, capacites: C3,
    erreurs: [ER.carre, ER.bornes, ER.axe, ER.pi],
    gen(h) {
      const cas = h.pick(["para", "lin", "cube", "ln"]);
      let k = 1, b, K;
      if (cas === "para") {
        do { k = h.int(1, 4); b = h.int(1, 3); } while ((k === 1 && b < 3) || k * b ** 4 > 100);
        const y = k === 1 ? "y" : `\\dfrac{y}{${k}}`;
        K = { c: `${co(k)}x^2`, d: k * b * b, ok: `x^2=${y}`, f1: `x^2=${k === 1 ? "\\sqrt y" : `\\sqrt{\\dfrac{y}{${k}}}`}`, f2: `x^2=${co(k * k)}y^4`, rep: (k * b ** 4) / 2, I: `${y}\\,dy`, p: [(2 / 3) * k * b ** 3, b * b / (2 * k), (k * k * b ** 5) / 5], prim: k === 1 ? "\\dfrac{y^2}{2}" : `\\dfrac{y^2}{${2 * k}}`, e: `=${dec((k * b ** 4) / 2, 1)}` };
      } else if (cas === "lin") {
        do { k = h.int(1, 5); b = h.int(1, 4); } while ((k === 1) || k * b ** 3 / 3 > 100);
        const y = `\\dfrac{y^2}{${k * k}}`;
        K = { c: `${k}x`, d: k * b, ok: `x^2=${y}`, f1: `x^2=\\dfrac{y}{${k}}`, f2: `x^2=${k * k}y^2`, rep: (k * b ** 3) / 3, I: `${y}\\,dy`, p: [(k * b * b) / 2, b ** 3 / (3 * k * k), (k * k * b ** 3) / 3], prim: `\\dfrac{y^3}{${3 * k * k}}`, e: `=${valeur(k * b ** 3, 3)}` };
      } else if (cas === "cube") {
        b = h.int(1, 2);
        K = { c: "x^3", d: b ** 3, ok: "x^2=y^{\\frac23}", f1: "x^2=y^{\\frac13}", f2: "x^2=y^6", rep: (3 * b ** 5) / 5, I: "y^{\\frac23}\\,dy", p: [(3 * b ** 4) / 4, b === 1 ? NaN : 0.6 * b ** (5 / 3), b ** 7 / 7], prim: "\\dfrac35y^{\\frac53}", e: b === 1 ? `=${valeur(3, 5)}` : "=\\dfrac35\\times32=19,2".replace("19,2", dec(19.2, 1)) };
      } else {
        b = h.int(2, 6);
        K = { c: "\\ln x", d: `\\ln ${b}`, a: 1, ok: "x^2=e^{2y}", f1: "x^2=e^{y}", f2: "x^2=(\\ln y)^2", rep: (b * b - 1) / 2, I: "e^{2y}\\,dy", p: [b - 1, (Math.exp(2 * b) - Math.exp(2)) / 2, simpson((x) => Math.log(x) ** 2, 1, b)], prim: "\\dfrac{e^{2y}}{2}", e: `=\\dfrac{${b * b}-1}{2}=${dec((b * b - 1) / 2, 1)}` };
      }
      const a = K.a || 0;
      return {
        enonce: `<p>On considère la courbe d’équation $y=${K.c}$, pour $x$ de $${a}$ à $${b}$. ${a ? "La région limitée par cette courbe, l’axe des abscisses, l’axe des ordonnées et la droite" : "La région limitée par cette courbe, l’axe des ordonnées et la droite"} d’équation $y=${K.d}$ tourne autour de <b>l’axe des ordonnées</b>. On note $V$ le volume du solide, en unités de volume.</p>`,
        questions: [
          { type: "qcm", q: "À la hauteur $y$, la tranche est un disque de rayon $x$. Quel est le carré du rayon ?", options: h.melange([
            { t: `$${K.ok}$`, ok: true, fb: "Oui : on part de l’équation de la courbe, et on isole $x$." },
            { t: `$${K.f1}$`, fb: "C’est le rayon $x$, pas son carré.", erreur: ER.carre },
            { t: `$${K.f2}$`, fb: "Tu as pris $f(y)$ pour rayon. On connaît la hauteur $y$, on cherche $x$.", erreur: ER.axe },
          ]) },
          num(K.rep, { q: "Calcule $\\dfrac{V}{\\pi}$ (une fraction, ou au centième).", indice: `La hauteur $y$ va de $0$ à $${K.d}$.`, pieges: pieges(K.rep, [
            { v: K.p[0], fb: "Tu as oublié le carré du rayon.", erreur: ER.carre },
            { v: K.p[1], fb: `Tu as gardé les bornes de $x$. La hauteur $y$ va de $0$ à $${K.d}$.`, erreur: ER.bornes },
            { v: K.rep * Math.PI, fb: "C’est $V$. La méthode est bonne : donne $\\dfrac{V}{\\pi}$.", erreur: ER.pi },
            { v: K.p[2], fb: "Tu as pris l’intégrale de $f(x)^2$ : c’est la formule de l’axe des abscisses. Ici, l’axe est vertical.", erreur: ER.axe },
          ]) }),
        ],
        correction: [
          { tex: K.ok, r: `on isole $x$ dans $y=${K.c}$` },
          { tex: `V=\\pi${int(0, K.d, K.I)}`, r: "des disques empilés, de bas en haut" },
          { tex: `\\dfrac{V}{\\pi}=\\Big[${K.prim}\\Big]_0^{${K.d}}${K.e}`, r: "valeur en haut moins valeur en bas" },
        ],
      };
    },
  },

  /* 9 — rédiger comme au bac */
  {
    id: "rs-rediger", titre: "La copie du bac, ligne par ligne", niveau: 3, filieres: SM, capacites: C6,
    erreurs: [ER.hypothese, ER.ecart, ER.hauteur, ER.fausse],
    gen(h) {
      const LI = (l) => l.map((x, i) => `<p><b>${i + 1}.</b> ${x}</p>`).join("");
      const F = h.pick(FAM)(h), c = h.int(2, 9), trou = h.pick([1, 4, 5]), I = int(0, 1, `${F.x}\\,dx`);
      const lignes = [
        `$f:x\\mapsto ${F.x}$ est continue sur $[0,1]$.`,
        `Donc $u_n$ tend vers $${I}$.`,
        `Pour tout $n\\geq 1$, ${"$"}{0\\le w_n-u_n\\le\\dfrac{${c}}{n}}$.`,
        "Donc $w_n-u_n$ tend vers 0, par le théorème des gendarmes.",
        `Donc $w_n=u_n+(w_n-u_n)$ tend vers $${I}$.`,
      ];
      const opts = {
        1: [{ t: "$f$ est continue sur $[0,1]$", ok: true, fb: "Oui : c’est l’hypothèse du théorème sur les sommes de Riemann." },
          { t: "$f$ est positive sur $[0,1]$", fb: "Le théorème ne demande pas le signe de $f$.", erreur: ER.hypothese },
          { t: "$f$ est définie sur $[0,1]$", fb: "Être définie ne suffit pas : le théorème demande plus.", erreur: ER.hypothese }],
        4: [{ t: "Donc $w_n-u_n$ tend vers 0", ok: true, fb: "Oui : les deux gendarmes ont la même limite, 0." },
          { t: "Donc $w_n$ tend vers 0", fb: "C’est l’écart entre les deux suites qui tend vers 0, pas $w_n$.", erreur: ER.ecart },
          { t: `Donc $w_n-u_n$ tend vers ${c}`, fb: `Le majorant $\\dfrac{${c}}{n}$ ne tend pas vers $${c}$.`, erreur: ER.ecart }],
        5: [{ t: "$w_n$ a la même limite que $u_n$", ok: true, fb: "Oui : leur écart tend vers 0." },
          { t: "$w_n$ tend vers 0, comme l’écart", fb: "L’écart tend vers 0. Il faut encore ajouter la limite de $u_n$.", erreur: ER.ecart },
          { t: `$w_n$ a pour limite celle de $u_n$, plus ${c}`, fb: `$\\dfrac{${c}}{n}$ tend vers 0, pas vers $${c}$.`, erreur: ER.ecart }],
      };
      return {
        enonce: `<p>On note $f(x)=${F.x}$. Pour ${"$"}{n\\geq 1}$, on pose $u_n=\\dfrac1n${S(F.kn)}$. Une autre suite $(w_n)$ vérifie ${"$"}{0\\le w_n-u_n\\le\\dfrac{${c}}{n}}$ pour tout $n\\geq 1$ (résultat admis). On cherche la limite de $w_n$. Voici une copie, avec une ligne effacée :</p>${LI(lignes.map((x, i) => (i === trou - 1 ? "<b>…</b>" : trou !== 5 && i === 4 ? "Donc $w_n=u_n+(w_n-u_n)$ a la même limite que $u_n$." : x)))}`,
        questions: [{ type: "qcm", q: `Que faut-il écrire à la ligne ${trou} ?`, options: h.melange(opts[trou]) }, num(F.I, { q: "Calcule la limite de $w_n$, au centième.", indice: "C’est l’intégrale de $f$ sur $[0,1]$.", pieges: pieges(F.I, [
          { v: 0, fb: "C’est la limite de $w_n-u_n$. Ajoute celle de $u_n$.", erreur: ER.ecart },
          { v: F.I + c, fb: `$\\dfrac{${c}}{n}$ tend vers 0, pas vers $${c}$.`, erreur: ER.ecart },
          { v: F.f(1), fb: "C’est la hauteur en $x=1$, pas l’aire.", erreur: ER.hauteur },
          ...F.faux.map((g) => ({ v: simpson(g.f, 0, 1), fb: `Tu as intégré une autre fonction. Relis $f(x)=${F.x}$.`, erreur: ER.fausse })),
        ]) })],
        correction: [...lignes.map((t, i) => ({ t: `<b>Ligne ${i + 1}.</b> ${t}` })), { tex: `${F.prim}`, r: "l’intégrale de $f$ sur $[0,1]$" }, { tex: `\\lim_{n\\to+\\infty}w_n${F.val}`, r: "au centième" }],
      };
    },
  },
];
