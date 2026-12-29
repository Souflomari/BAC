// @ts-nocheck
/**
 * Les exercices de la leçon « Intégration par parties et applications » (V3), huit gabarits.
 * Format : voir modele.js. Chaque réponse est calculée ici ; le vérificateur (scripts/pilotes-exercices.mjs)
 * rejoue des centaines de tirages et refuse un leurre qui se confond avec la bonne réponse. Chaque leurre
 * mène à un résultat faux (règle B3) et porte le nom de son erreur.
 *
 * Plan d'auteur : docs/refonte/specs/integration-parties.md §8. Capacités : celles du cadre 2025, SExp 1.3.1,
 * 1.3.2, 1.3.4 ; SM 1.4.1, 1.4.3 (l'axe des abscisses), 1.4.4 (prouver des inégalités). Formulations des sujets :
 * « À l'aide d'une intégration par parties calculer … », « Montrer que : … » (encadrement, SM 2024 R), « le volume
 * du solide engendré par la rotation d'un tour complet autour de l'axe des abscisses de la portion de la courbe »
 * (SM 2023 R, III 2-c). Aucun énoncé ne nomme l'inégalité de la moyenne : la correction la nomme.
 * Niveaux : H1 (1, 2a, 7a), H2 (2b, 3, 5, 6, 7b), H3 (4, 8) ; poids de tirage : lecture de l'auteur, à relire,
 * non portée par ce fichier. Non fait : cos et sin (une fois sur dix, au plan) restent au gabarit 1 seulement ; la
 * variante SM du gabarit 8 (√x · ln x), qui demande un champ `filieres` par variante (le format n'en a qu'un par
 * gabarit).
 * Gabarit 5 : e^{−x²}, qui ne trouvait jamais deux leurres faux (ses trois encadrements sont vrais), n'est pas tiré ;
 * un encadrement aux bornes interverties est faux pour une fonction croissante comme pour une décroissante.
 * Rejets : un leurre égal à la réponse ou à un autre leurre, ou dont la conclusion est vraie (B3).
 */
import { frTex } from "./nombre.js";

const CAP_IPP = ["maths-sexp 1.3.1", "maths-sm 1.4.1"];
const CAP_SM = ["maths-sm 1.4.1"];
const CAP_ENC = ["maths-sexp 1.3.2", "maths-sm 1.4.4"];
const CAP_VOL = ["maths-sexp 1.3.4", "maths-sm 1.4.3"];
const CAP_VIPP = ["maths-sexp 1.3.4", "maths-sexp 1.3.1", "maths-sm 1.4.3", "maths-sm 1.4.1"];
const ESSAIS = 400;
const ECHEC = "tirage impossible";
const E = Math.E, PI = Math.PI;

/* ---------- des valeurs exactes : Σ c·(e^m, ln b, 1) devant un facteur commun (π, π², rien) ---------- */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const ppcm = (a, b) => (a / pgcd(a, b)) * b;
const rat = (x) => {
  for (let d = 1; d <= 120; d++) { const n = Math.round(x * d); if (Math.abs(x * d - n) < 1e-9) { const g = pgcd(n, d) || 1; return [n / g, d / g]; } }
  throw new Error("nombre non rationnel");
};
/** les clés : une puissance de e, un logarithme, la constante */
const EXP = (m) => ({ k: m === 0 ? "" : m === 1 ? "e" : `e^{${m}}`, v: Math.exp(m), o: m });
const LNK = (b) => ({ k: `\\ln ${b}`, v: Math.log(b), o: 0.5 });
const UN = { k: "", v: 1, o: 0 };
/** Q(facteur, valeur du facteur, [[coefficient, clé], …]) */
function Q(pre, pv, termes) {
  const t = [];
  termes.forEach(([c, key]) => {
    if (c === 0) return;
    const r = t.find((x) => x.k === key.k);
    if (r) r.c = rat(r.c[0] / r.c[1] + c); else t.push({ c: rat(c), k: key.k, v: key.v, o: key.o ?? 0 });
  });
  const tt = t.filter((x) => x.c[0] !== 0).sort((u, v) => v.o - u.o);
  // un terme positif en tête (3 − e s'écrit 3 − e, pas −e + 3)
  if (tt.length > 1 && tt[0].c[0] < 0) { const i = tt.findIndex((x) => x.c[0] > 0); if (i > 0) tt.unshift(...tt.splice(i, 1)); }
  return { pre, pv, t: tt };
}
const val = (q) => q.pv * q.t.reduce((s, x) => s + (x.c[0] / x.c[1]) * x.v, 0);
function tex(q) {
  if (!q.t.length) return "0";
  const D = q.t.reduce((m, x) => ppcm(m, x.c[1]), 1);
  let parts = q.t.map((x) => [(x.c[0] * D) / x.c[1], x.k]);
  const neg = parts.every((p) => p[0] < 0);                                   // tout est négatif : le signe sort devant la fraction
  if (neg) parts = parts.map(([n, k]) => [-n, k]);
  const un = (n, k, i, avecPre) => {
    const a = Math.abs(n), signe = n < 0 ? "-" : i ? "+" : "";
    const corps = a === 1 && (k || (avecPre && q.pre)) ? "" : String(a);
    return `${signe}${corps}${avecPre ? q.pre : ""}${avecPre && q.pre && k ? " " : ""}${k}`;
  };
  let N;
  if (parts.length === 1) N = un(parts[0][0], parts[0][1], 0, true);
  else N = `${q.pre}${q.pre ? "(" : ""}${parts.map(([n, k], i) => un(n, k, i, false)).join("")}${q.pre ? ")" : ""}`;
  if (neg && D === 1 && parts.length > 1 && !q.pre) N = `\\left(${N}\\right)`;
  const corps = D === 1 ? N : `\\dfrac{${N}}{${D}}`;
  return neg ? `-${corps}` : corps;
}
const tx = (q) => `$${tex(q)}$`;
const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return (s * h) / 3; };
const proche = (a, b) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b));
/** garde la bonne réponse, puis les leurres qui ne lui ressemblent pas ni ne se ressemblent entre eux */
function distincts(bonne, leurres, n) {
  const vus = [val(bonne)], sortie = [];
  for (const l of leurres) {
    const v = val(l.q);
    if (!Number.isFinite(v) || vus.some((u) => proche(u, v))) continue;
    vus.push(v); sortie.push(l);
    if (sortie.length === n) break;
  }
  return sortie.length === n ? sortie : null;
}
const sansDoublon = (opts) => {
  const vus = new Set(opts.filter((o) => o.ok).map((o) => String(o.t)));
  return opts.filter((o) => (o.ok ? true : vus.has(String(o.t)) ? false : (vus.add(String(o.t)), true)));
};
const nb = (x) => {
  if (Number.isInteger(x)) return String(x);
  const [n, d] = rat(x);
  return d === 1 ? String(n) : n < 0 ? `-\\dfrac{${-n}}{${d}}` : `\\dfrac{${n}}{${d}}`;
};
const sg = (c, premier) => (c < 0 ? "-" : premier ? "" : "+");
/** αx + β en TeX */
const lin = (a, b) => `${a === 1 ? "" : a === -1 ? "-" : a}x${b === 0 ? "" : ` ${b < 0 ? "-" : "+"} ${Math.abs(b)}`}`;
/** (αx + β)^p, ou αx + β seul */
const bor = (a, b) => (b < 0 ? `{${b}}` : String(b));
const eKx = (k) => (k === 1 ? "e^{x}" : k === -1 ? "e^{-x}" : `e^{${k}x}`);
/** les bornes d'une intégrale, pour KaTeX */
const intg = (a, b, f) => `\\displaystyle\\int_{${a}}^{${b}} ${f}\\,dx`;
const crochet = (f, a, b) => `\\Big[${f}\\Big]_{${a}}^{${b}}`;

export const EXERCICES = [
  /* 1 — le choix de u et de v′ */
  {
    id: "ipp-choix",
    titre: "Quel choix pour l’intégration par parties ?",
    niveau: 1,
    capacites: CAP_IPP,
    erreurs: ["dériver l’exponentielle et intégrer le polynôme", "dériver cos ou sin et intégrer le polynôme", "intégrer ln x : v′ = ln x", "le produit entier comme u", "ln x coupé en x et (ln x)/x", "v′ = ln x pour ln x seul"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const cas = h.pick(["exp", "exp", "exp", "ln", "ln", "trig", "lnseul"]);
        const c = h.pick([1, 2, 3]), forme = h.pick(["x", "x + c", "2x − c"]);
        const P = forme === "x" ? "x" : forme === "x + c" ? `x + ${c}` : `2x - ${c}`;
        const Pd = forme === "2x − c" ? "2" : "1";
        const Pu = (forme === "x" ? "x" : `(${P})`);
        const dem = (I, extra) => `<p>On veut calculer $I = ${I}$ à l’aide d’une intégration par parties.</p>${extra || ""}`;
        const Q1 = "Quel choix de $u$ et de $v'$ simplifie le calcul ?";
        const UV = (u, v) => `$u(x) = ${u}$ et $v'(x) = ${v}$`;
        let enonce, opts, corr;
        if (cas === "exp") {
          const k = h.pick([-2, -1, 1, 2]), [a, b] = h.pick([[0, 1], [-1, 0], [0, 2]]), g = eKx(k);
          enonce = dem(intg(a, b, `${Pu === "x" ? "x" : `(${P})`}${g}`));
          opts = [
            { t: UV(P, g), ok: true },
            { t: UV(g, P), fb: `Tu as dérivé l’exponentielle et intégré le polynôme : $${Pu}$ dérivé donne ${Pd === "1" ? "$1$" : "$2$"} et l’exponentielle reste une exponentielle ; ici, le polynôme est ce qui se simplifie en le dérivant.`, erreur: "dériver l’exponentielle et intégrer le polynôme" },
            { t: UV(`${Pu}${g}`, "1"), fb: "Tu as pris le produit entier comme $u$, avec $v' = 1$ : il resterait à intégrer $x$ fois la dérivée du produit, plus compliqué que l’intégrale de départ.", erreur: "le produit entier comme u" },
          ];
          corr = [{ tex: `u(x) = ${P}, \\quad u'(x) = ${Pd}`, r: "on dérive le facteur que la dérivée simplifie : le polynôme perd un degré" }, { tex: `v'(x) = ${g}, \\quad v(x) = ${k === 1 ? g : k === -1 ? "-e^{-x}" : k < 0 ? `-\\dfrac{1}{${-k}}${g}` : `\\dfrac{1}{${k}}${g}`}`, r: "on primitive le facteur qui reste simple : l’exponentielle" }];
        } else if (cas === "ln") {
          const [a, bx] = h.pick([["1", "e"], ["1", "2"], ["1", "3"]]);
          enonce = dem(intg(a, bx, `${Pu}\\ln x`));
          opts = [
            { t: UV("\\ln x", P), ok: true },
            { t: UV(P, "\\ln x"), fb: "Tu as mis $\\ln x$ en $v'$ : il faudrait une primitive de $\\ln x$, que la table n’a pas. Et $\\ln x$ se dérive bien : il devient $\\dfrac{1}{x}$.", erreur: "intégrer ln x : v′ = ln x" },
            { t: UV(`${Pu}\\ln x`, "1"), fb: "Tu as pris le produit entier comme $u$, avec $v' = 1$ : il resterait à intégrer $x$ fois la dérivée du produit, plus compliqué que l’intégrale de départ.", erreur: "le produit entier comme u" },
          ];
          corr = [{ tex: "u(x) = \\ln x, \\quad u'(x) = \\dfrac{1}{x}", r: "$\\ln x$ se dérive bien, il se primitive mal" }, { tex: `v'(x) = ${P}, \\quad v(x) = ${forme === "x" ? "\\dfrac{x^{2}}{2}" : forme === "x + c" ? `\\dfrac{x^{2}}{2} + ${c === 1 ? "" : c}x` : `x^{2} - ${c === 1 ? "" : c}x`}`, r: "on primitive le polynôme" }];
        } else if (cas === "trig") {
          const f = h.pick(["\\cos x", "\\sin x"]);
          enonce = dem(intg(0, "\\pi", `x${f}`));
          opts = [
            { t: UV("x", f), ok: true },
            { t: UV(f, "x"), fb: "Tu as dérivé le cosinus ou le sinus et intégré $x$ : c’est $x$ qui se simplifie en le dérivant ($x' = 1$) ; $\\cos$ et $\\sin$ se primitivent aussi bien qu’ils se dérivent.", erreur: "dériver cos ou sin et intégrer le polynôme" },
            { t: UV(`x${f}`, "1"), fb: "Tu as pris le produit entier comme $u$, avec $v' = 1$ : il resterait à intégrer $x$ fois la dérivée du produit, plus compliqué que l’intégrale de départ.", erreur: "le produit entier comme u" },
          ];
          corr = [{ tex: "u(x) = x, \\quad u'(x) = 1", r: "on dérive le facteur que la dérivée simplifie" }, { tex: `v'(x) = ${f}, \\quad v(x) = ${f === "\\cos x" ? "\\sin x" : "-\\cos x"}`, r: "on primitive l’autre facteur" }];
        } else {
          const [a, bx] = h.pick([["1", "e"], ["1", "2"], ["1", "3"]]);
          enonce = dem(intg(a, bx, "\\ln x"));
          opts = [
            { t: UV("\\ln x", "1"), ok: true },
            { t: UV("1", "\\ln x"), fb: "Tu as mis $\\ln x$ en $v'$ : il faudrait une primitive de $\\ln x$, c’est ce qu’on cherche.", erreur: "v′ = ln x pour ln x seul" },
            { t: UV("x", "\\dfrac{\\ln x}{x}"), fb: "Le produit $x \\times \\dfrac{\\ln x}{x}$ redonne bien $\\ln x$, mais $v(x) = \\dfrac{(\\ln x)^{2}}{2}$ : il resterait à intégrer $\\dfrac{(\\ln x)^{2}}{2}$, plus compliqué que $\\ln x$.", erreur: "ln x coupé en x et (ln x)/x" },
          ];
          corr = [{ tex: "\\ln x = \\ln x \\times 1", r: "un produit dont un facteur vaut $1$" }, { tex: "u(x) = \\ln x, \\ u'(x) = \\dfrac{1}{x} ; \\quad v'(x) = 1, \\ v(x) = x", r: "on dérive $\\ln x$, on primitive $1$" }];
        }
        if (new Set(opts.map((o) => o.t)).size < 3) continue;
        return { enonce, questions: [{ type: "qcm", q: Q1, sujet: "choisir u et v′ pour une intégration par parties", options: h.melange(opts) }], correction: corr };
      }
      throw new Error(ECHEC);
    },
  },

  /* 2 — le calcul : la ligne de la formule, puis la valeur */
  {
    id: "ipp-calcul",
    titre: "Calculer par parties",
    niveau: 1,
    capacites: CAP_IPP,
    erreurs: ["signe de la formule : un + à la place du −", "u′ dans le crochet", "l’exponentielle prise pour sa propre primitive", "e⁰ lu 0", "ln 1 lu 1", "crochet seul : l’intégrale qui reste oubliée", "F(a) − F(b)", "chaque facteur primitivé"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        if (h.int(0, 2) > 0) {
          // (a) ∫ₐᵇ (αx + β) e^{kx} dx : u = αx + β, v′ = e^{kx}
          const al = h.pick([1, 2]), be = h.int(-2, 2), k = h.pick([-1, 1, 2]), [a, b] = h.pick([[0, 1], [-1, 0], [0, 2]]);
          const ev = (fn, x, sg_) => fn(x).map(([c, key]) => [sg_ * c, key]);
          const Fq = (x) => [[(al * x + be) / k - al / (k * k), EXP(k * x)]];          // F(x) = e^{kx} × (…)
          const brut = (x) => [[(al * x + be) / k, EXP(k * x)]];
          const vrai = Q("", 1, [...ev(Fq, b, 1), ...ev(Fq, a, -1)]);
          if (!proche(val(vrai), simpson((x) => (al * x + be) * Math.exp(k * x), a, b))) throw new Error("valeur fausse");
          const crochetSeul = Q("", 1, [...ev(brut, b, 1), ...ev(brut, a, -1)]);
          const signe = Q("", 1, [...ev(brut, b, 1), ...ev(brut, a, -1), [al / (k * k), EXP(k * b)], [-al / (k * k), EXP(k * a)]]);
          const cb = Q("", 1, [...ev(Fq, a, 1), ...ev(Fq, b, -1)]);
          // l’exponentielle prise pour sa propre primitive, deux fois : [(αx + β)e^{kx}] − α[e^{kx}]
          const facteur = Q("", 1, [[al * b + be - al, EXP(k * b)], [-(al * a + be) + al, EXP(k * a)]]);
          const zero = a === 0 ? Q("", 1, [...ev(Fq, b, 1)]) : null;                  // e⁰ lu 0 : le terme de la borne 0 disparaît
          // chaque facteur primitivé : (∫ αx + β) × (∫ e^{kx})
          const dG = (al * (b * b - a * a)) / 2 + be * (b - a);
          const prod = Q("", 1, [[dG / k, EXP(k * b)], [-dG / k, EXP(k * a)]]);
          const lePrime = al === 1 ? "" : `${al} \\times `;
          const L = [
            { q: signe, t: "signe de la formule : un + à la place du −", fb: "Tu as additionné : la formule retranche l’intégrale qui reste, $[uv] - \\int u'v$." },
            ...(Math.abs(k) !== 1 ? [{ q: facteur, t: "l’exponentielle prise pour sa propre primitive", fb: `Tu as pris $e^{${k}x}$ pour sa propre primitive : une primitive de $e^{${k}x}$ est $\\dfrac{1}{${k}}e^{${k}x}$, il faut diviser par $${k}$.` }] : []),
            { q: crochetSeul, t: "crochet seul : l’intégrale qui reste oubliée", fb: "Tu t’es arrêté au crochet : il faut retrancher l’intégrale qui reste, $\\int u'v$." },
            { q: cb, t: "F(a) − F(b)", fb: "Tu as évalué dans le mauvais sens : borne du haut moins borne du bas." },
            ...(zero ? [{ q: zero, t: "e⁰ lu 0", fb: "Tu as lu $e^{0}$ comme $0$ : $e^{0} = 1$, et le terme de la borne $0$ ne disparaît pas." }] : []),
            { q: prod, t: "chaque facteur primitivé", fb: "Tu as primitivé chaque facteur et multiplié : l’intégrale d’un produit n’est pas le produit des intégrales." },
          ];
          const choisis = distincts(vrai, h.melange(L), 3);
          if (!choisis) continue;
          const uTex = lin(al, be), g = eKx(k), U = uTex.includes(" ") ? `(${uTex})` : uTex;
          const vTex = k === 1 ? g : k === -1 ? "-e^{-x}" : `\\dfrac{1}{${k}}${g}`;
          const pv = k === -1 ? `\\left(${vTex}\\right)` : vTex;
          const ligne = (sig) => `${intg(a, b, `${U}${g}`)} = ${crochet(`${U}${pv}`, a, b)} ${sig} ${intg(a, b, `${lePrime}${pv}`)}`;
          const ligneFausse = `${intg(a, b, `${U}${g}`)} = ${crochet(`${lePrime}${pv}`, a, b)} - ${intg(a, b, `${U}${pv}`)}`;
          const optsLigne = sansDoublon([
            { t: `$${ligne("-")}$`, ok: true },
            { t: `$${ligne("+")}$`, fb: "Tu as additionné : la formule est $[uv] - \\int u'v$, l’intégrale qui reste se retranche.", erreur: "signe de la formule : un + à la place du −" },
            { t: `$${ligneFausse}$`, fb: "Tu as mis $u'$ dans le crochet : le crochet porte sur $u \\times v$, et l’intégrale sur $u' \\times v$.", erreur: "u′ dans le crochet" },
          ]);
          return {
            enonce: `<p>À l’aide d’une intégration par parties, calculer $I = ${intg(a, b, `${U}${g}`)}$.</p><p>On pose $u(x) = ${uTex}$ et $v'(x) = ${g}$.</p>`,
            questions: [
              { type: "qcm", q: "Quelle est l’égalité donnée par la formule d’intégration par parties ?", sujet: "écrire la formule : le crochet moins l’intégrale qui reste", options: h.melange(optsLigne) },
              { type: "qcm", q: "Quelle est la valeur de $I$ ?", sujet: "évaluer le crochet et l’intégrale qui reste", options: h.melange([{ t: tx(vrai), ok: true }, ...choisis.map((l) => ({ t: tx(l.q), fb: l.fb, erreur: l.t }))]) },
            ],
            correction: [
              { tex: `u'(x) = ${al}, \\quad v(x) = ${vTex}`, r: "on dérive $u$, on primitive $v'$" },
              { tex: ligne("-"), r: "le crochet moins l’intégrale qui reste" },
              { tex: `${crochet(`${U}${pv}`, a, b)} = ${tex(crochetSeul)}, \\quad ${intg(a, b, `${lePrime}${pv}`)} = ${tex(Q("", 1, [...ev(brut, b, 1), ...ev(brut, a, -1), ...ev(Fq, b, -1), ...ev(Fq, a, 1)]))}`, r: "la valeur du crochet, puis celle de l’intégrale qui reste : borne du haut moins borne du bas" },
              { tex: `I = ${tex(vrai)}`, r: "le crochet moins l’intégrale qui reste" },
            ],
          };
        }
        // (b) ∫₁^e xⁿ ln x dx : u = ln x, v′ = xⁿ ; valeur (n eⁿ⁺¹ + 1)/(n + 1)²
        const n = h.pick([0, 1, 2, 3]);
        const vrai = Q("", 1, [[n / ((n + 1) ** 2), EXP(n + 1)], [1 / ((n + 1) ** 2), UN]]);
        if (!proche(val(vrai), simpson((x) => x ** n * Math.log(x), 1, E))) throw new Error("valeur fausse");
        const cs = n === 0 ? "e" : `\\dfrac{e^{${n + 1}}}{${n + 1}}`;
        const crochetSeul = Q("", 1, [[1 / (n + 1), EXP(n + 1)]]);
        const signe = Q("", 1, [[1 / (n + 1) + 1 / ((n + 1) ** 2), EXP(n + 1)], [-1 / ((n + 1) ** 2), UN]]);
        const lnUn = Q("", 1, [[1 / (n + 1) - 1 / ((n + 1) ** 2), EXP(n + 1)], [-1 / (n + 1) + 1 / ((n + 1) ** 2), UN]]);
        const inverse = Q("", 1, [[-n / ((n + 1) ** 2), EXP(n + 1)], [-1 / ((n + 1) ** 2), UN]]);
        const L = [
          { q: crochetSeul, t: "crochet seul : l’intégrale qui reste oubliée", fb: `Tu t’es arrêté au crochet $${cs}$ : il faut retrancher l’intégrale qui reste.` },
          { q: signe, t: "signe de la formule : un + à la place du −", fb: "Tu as additionné : la formule retranche l’intégrale qui reste, $[uv] - \\int u'v$." },
          { q: lnUn, t: "ln 1 lu 1", fb: "Tu as lu $\\ln 1$ comme $1$ : $\\ln 1 = 0$, donc le terme de la borne $1$ du crochet est nul." },
          { q: inverse, t: "F(a) − F(b)", fb: "Tu as évalué dans le mauvais sens : borne du haut moins borne du bas." },
        ];
        const choisis = distincts(vrai, h.melange(L), 3);
        if (!choisis) continue;
        const xn = n === 0 ? "" : n === 1 ? "x" : `x^{${n}}`;
        const vTex = n === 0 ? "x" : `\\dfrac{x^{${n + 1}}}{${n + 1}}`;
        const aff = n === 0 ? "\\ln x" : `${xn}\\ln x`;
        const ligne = (sig) => `${intg(1, "e", aff)} = ${crochet(`${vTex}\\ln x`, 1, "e")} ${sig} ${intg(1, "e", `${vTex}\\times\\dfrac{1}{x}`)}`;
        const ligneFausse = `${intg(1, "e", aff)} = ${crochet(`${vTex}\\times\\dfrac{1}{x}`, 1, "e")} - ${intg(1, "e", `${vTex}\\ln x`)}`;
        const optsLigne = sansDoublon([
          { t: `$${ligne("-")}$`, ok: true },
          { t: `$${ligne("+")}$`, fb: "Tu as additionné : la formule est $[uv] - \\int u'v$, l’intégrale qui reste se retranche.", erreur: "signe de la formule : un + à la place du −" },
          { t: `$${ligneFausse}$`, fb: "Tu as mis $u'$ dans le crochet : le crochet porte sur $u \\times v$, et l’intégrale sur $u' \\times v$.", erreur: "u′ dans le crochet" },
        ]);
        return {
          enonce: `<p>À l’aide d’une intégration par parties, calculer $I = ${intg(1, "e", aff)}$.</p><p>On pose $u(x) = \\ln x$ et $v'(x) = ${n === 0 ? "1" : xn}$.</p>`,
          questions: [
            { type: "qcm", q: "Quelle est l’égalité donnée par la formule d’intégration par parties ?", sujet: "écrire la formule : le crochet moins l’intégrale qui reste", options: h.melange(optsLigne) },
            { type: "qcm", q: "Quelle est la valeur de $I$ ?", sujet: "évaluer le crochet et l’intégrale qui reste", options: h.melange([{ t: tx(vrai), ok: true }, ...choisis.map((l) => ({ t: tx(l.q), fb: l.fb, erreur: l.t }))]) },
          ],
          correction: [
            { tex: `u'(x) = \\dfrac{1}{x}, \\quad v(x) = ${vTex}`, r: "$\\ln x$ se dérive en $\\dfrac{1}{x}$, qui mange un $x$" },
            { tex: ligne("-"), r: "le crochet moins l’intégrale qui reste" },
            { tex: `I = ${n === 0 ? "e - (e - 1)" : `${cs} - \\dfrac{e^{${n + 1}} - 1}{${(n + 1) ** 2}}`} = ${tex(vrai)}`, r: `$\\ln e = 1$ et $\\ln 1 = 0$ : le crochet vaut $${cs}$` },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 3 — l'enchaînement : la seconde intégrale est donnée par la question précédente */
  {
    id: "ipp-enchainee",
    titre: "Deux intégrales de suite",
    niveau: 2,
    capacites: CAP_IPP,
    erreurs: ["le 2 de u′ perdu", "signe de la formule : un + à la place du −", "h évaluée à la place de sa primitive", "ln 1 lu 1", "crochet seul : l’intégrale qui reste oubliée", "borne du bas oubliée dans le crochet", "valeur de G(1) mal évaluée", "valeur de G(e) mal évaluée", "F(a) − F(b)"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        if (h.int(0, 2) > 0) {
          // (a) h(x) = (x + c)eˣ, H(x) = (x + c − 1)eˣ donnée ; J = ∫ (x + c)² eˣ dx = [(x + c)² eˣ] − 2I
          const c = h.pick([0, 1, 2]), [a, b] = h.pick([[-1, 0], [0, 1], [-2, 0]]);
          const uTex = c ? `(x + ${c})` : "x", hTex = `${uTex}e^{x}`, HTex = `${c - 1 === 0 ? "x" : `(x ${c - 1 < 0 ? "-" : "+"} ${Math.abs(c - 1)})`}e^{x}`;
          const H = (x) => (x + c - 1) * Math.exp(x), hh = (x) => (x + c) * Math.exp(x);
          const I = Q("", 1, [[b + c - 1, EXP(b)], [-(a + c - 1), EXP(a)]]);
          const J = Q("", 1, [[(b + c) ** 2 - 2 * (b + c - 1), EXP(b)], [-((a + c) ** 2) + 2 * (a + c - 1), EXP(a)]]);
          if (!proche(val(I), simpson(hh, a, b)) || !proche(val(J), simpson((x) => (x + c) ** 2 * Math.exp(x), a, b))) throw new Error("valeur fausse");
          const cr = Q("", 1, [[(b + c) ** 2, EXP(b)], [-((a + c) ** 2), EXP(a)]]);
          // les leurres de J
          const perdu = Q("", 1, [[(b + c) ** 2 - (b + c - 1), EXP(b)], [-((a + c) ** 2) + (a + c - 1), EXP(a)]]);                  // le 2 perdu : − I
          const plus = Q("", 1, [[(b + c) ** 2 + 2 * (b + c - 1), EXP(b)], [-((a + c) ** 2) - 2 * (a + c - 1), EXP(a)]]);            // + 2I
          const hb = Q("", 1, [[(b + c) ** 2 - 2 * (b + c), EXP(b)], [-((a + c) ** 2) + 2 * (a + c), EXP(a)]]);                       // 2h au lieu de 2H
          const L = [
            { q: perdu, t: "le 2 de u′ perdu", fb: `Tu as perdu le 2 de $u'(x) = 2${uTex}$ : l’intégrale qui reste est $2I$, pas $I$.` },
            { q: plus, t: "signe de la formule : un + à la place du −", fb: "Tu as additionné : la formule retranche l’intégrale qui reste." },
            { q: hb, t: "h évaluée à la place de sa primitive", fb: "Tu as évalué $h$ aux bornes : le crochet porte sur $H$, une primitive de $h$, pas sur $h$." },
            { q: cr, t: "crochet seul : l’intégrale qui reste oubliée", fb: "Tu t’es arrêté au crochet : il faut retrancher $2I$." },
          ];
          const choisis = distincts(J, h.melange(L), 3);
          if (!choisis) continue;
          
          const lignes = (sig, k) => `J = ${crochet(`${uTex}^{2}e^{x}`, a, b)} ${sig} ${intg(a, b, `${k}${uTex}e^{x}`)}`;
          const optsL = sansDoublon([
            { t: `$${lignes("-", "2")}$`, ok: true },
            { t: `$${lignes("-", "")}$`, fb: `Tu as perdu le 2 de $u'(x) = 2${uTex}$ : ce 2 reste dans l’intégrale.`, erreur: "le 2 de u′ perdu" },
            { t: `$${lignes("+", "2")}$`, fb: "Tu as additionné : la formule retranche l’intégrale qui reste.", erreur: "signe de la formule : un + à la place du −" },
          ]);
          return {
            enonce: `<p>Soit $h(x) = ${hTex}$ sur $\\mathbb{R}$. On admet que $H : x \\mapsto ${HTex}$ est une primitive de $h$ ; on pose $I = ${intg(a, b, "h(x)")}$ et $J = ${intg(a, b, `${uTex}^{2}e^{x}`)}$.</p><p>À l’aide d’une intégration par parties, calculer $J$ (avec $u(x) = ${uTex}^{2}$ et $v'(x) = e^{x}$).</p>`,
            questions: [
              { type: "qcm", q: "Quelle est la ligne de la formule d’intégration par parties pour $J$ ?", sujet: "écrire la formule avec u′ = 2(x + c)", options: h.melange(optsL) },
              { type: "qcm", q: "Quelle est la valeur de $J$ ?", sujet: "reconnaître 2I et évaluer le crochet", options: h.melange([{ t: tx(J), ok: true }, ...choisis.map((l) => ({ t: tx(l.q), fb: l.fb, erreur: l.t }))]) },
            ],
            correction: [
              { tex: lignes("-", "2"), r: `$u'(x) = 2${uTex}$ : le 2 suit dans l’intégrale` },
              { tex: `${intg(a, b, `2${uTex}e^{x}`)} = 2I = 2${crochet(HTex, a, b)} = ${tex(Q("", 1, I.t.map((x) => [(2 * x.c[0]) / x.c[1], { k: x.k, v: x.v, o: x.o }])))}`, r: "la seconde intégrale est $2I$, déjà calculée avec la primitive $H$" },
              { tex: `J = ${cr.t.length > 1 ? `(${tex(cr)})` : tex(cr)} - 2I = ${tex(J)}`, r: "le crochet moins $2I$" },
            ],
          };
        }
        // (b) ∫₁^e (ln x)² dx = e − 2, avec x ↦ x ln x − x donnée
        const forme = h.pick(["carre", "carre", "un-moins"]);
        if (forme === "carre") {
          const J = Q("", 1, [[2, UN]]);                                          // ∫₁^e 2 ln x dx = 2[x ln x − x]₁^e = 2
          if (!proche(val(J), simpson((x) => 2 * Math.log(x), 1, E))) throw new Error("valeur fausse");
          const L = [
            { q: Q("", 1, [[1, UN]]), t: "le 2 de u′ perdu", fb: "Tu as perdu le 2 de $u'(x) = \\dfrac{2\\ln x}{x}$ : l’intégrale qui reste est $2\\int \\ln x\\,dx$, pas $\\int \\ln x\\,dx$." },
            { q: Q("", 1, [[-2, UN]]), t: "F(a) − F(b)", fb: "Tu as évalué la primitive dans le mauvais sens : borne du haut moins borne du bas." },
            { q: Q("", 1, [[0, UN]]), t: "ln 1 lu 1", fb: "Tu as lu $\\ln 1$ comme $1$ dans $H(1)$ : $H(1) = 1 \\times \\ln 1 - 1 = 0$ au lieu de $-1$, et l’intégrale vaut $2(H(e) - H(1)) = 2(0 - 0) = 0$." },
          ];
          const choisis = distincts(J, h.melange(L), 3);
          if (!choisis) continue;
          const optsL = sansDoublon([
            { t: `$${intg(1, "e", "(\\ln x)^{2}")} = ${crochet("x(\\ln x)^{2}", 1, "e")} - ${intg(1, "e", "2\\ln x")}$`, ok: true },
            { t: `$${intg(1, "e", "(\\ln x)^{2}")} = ${crochet("x(\\ln x)^{2}", 1, "e")} - ${intg(1, "e", "\\ln x")}$`, fb: "Tu as perdu le 2 de $u'(x) = \\dfrac{2\\ln x}{x}$ : ce 2 reste dans l’intégrale.", erreur: "le 2 de u′ perdu" },
            { t: `$${intg(1, "e", "(\\ln x)^{2}")} = ${crochet("x(\\ln x)^{2}", 1, "e")} + ${intg(1, "e", "2\\ln x")}$`, fb: "Tu as additionné : la formule retranche l’intégrale qui reste.", erreur: "signe de la formule : un + à la place du −" },
          ]);
          return {
            enonce: `<p>On admet que $H : x \\mapsto x\\ln x - x$ est une primitive de $x \\mapsto \\ln x$ sur $]0\\,;+\\infty[$.</p><p>À l’aide d’une intégration par parties, montrer que $${intg(1, "e", "(\\ln x)^{2}")} = e - 2$ (avec $u(x) = (\\ln x)^{2}$ et $v'(x) = 1$).</p>`,
            questions: [
              { type: "qcm", q: "Quelle est la ligne de la formule d’intégration par parties ?", sujet: "écrire la formule avec u′ = 2 ln x / x", options: h.melange(optsL) },
              { type: "qcm", q: "Quelle est la valeur de $\\displaystyle\\int_{1}^{e} 2\\ln x\\,dx$ ?", sujet: "reconnaître 2 fois l’intégrale de ln, avec la primitive donnée", options: h.melange([{ t: tx(J), ok: true }, ...choisis.map((l) => ({ t: tx(l.q), fb: l.fb, erreur: l.t }))]) },
            ],
            correction: [
              { tex: `${intg(1, "e", "(\\ln x)^{2}")} = ${crochet("x(\\ln x)^{2}", 1, "e")} - ${intg(1, "e", "2\\ln x")}`, r: "$u'(x) = \\dfrac{2\\ln x}{x}$ : le 2 suit dans l’intégrale, et $x \\times \\dfrac{2\\ln x}{x} = 2\\ln x$" },
              { tex: `${intg(1, "e", "\\ln x")} = ${crochet("x\\ln x - x", 1, "e")} = (e - e) - (0 - 1) = 1`, r: "la primitive donnée, avec $\\ln e = 1$ et $\\ln 1 = 0$" },
              { tex: "e - 2 \\times 1 = e - 2", r: "le crochet vaut $e$, et l’intégrale qui reste vaut $2 \\times 1$" },
            ],
          };
        }
        // ∫₁^e (1 − ln x)² dx = 2e − 5, avec x ↦ 2x − x ln x donnée pour 1 − ln x
        const J = Q("", 1, [[2, EXP(1)], [-5, UN]]);
        if (!proche(val(J), simpson((x) => (1 - Math.log(x)) ** 2, 1, E))) throw new Error("valeur fausse");
        const L = [
          { q: Q("", 1, [[1, EXP(1)], [-3, UN]]), t: "le 2 de u′ perdu", fb: "Tu as perdu un 2 : $u'(x) = -\\dfrac{2(1 - \\ln x)}{x}$ et l’intégrale qui reste est $-2\\int (1 - \\ln x)\\,dx$." },
          { q: Q("", 1, [[2, EXP(1)], [-3, UN]]), t: "valeur de G(1) mal évaluée", fb: "Tu as pris $G(1) = 1$ : $G(1) = 2 \\times 1 - 1 \\times \\ln 1 = 2$, et la borne du bas se retranche." },
          { q: Q("", 1, [[4, EXP(1)], [-5, UN]]), t: "valeur de G(e) mal évaluée", fb: "Tu as pris $G(e) = 2e$ : $G(e) = 2e - e\\ln e = e$." },
          { q: Q("", 1, [[2, EXP(1)], [-4, UN]]), t: "borne du bas oubliée dans le crochet", fb: "Tu as oublié la borne du bas dans le crochet : en $1$, $x(1 - \\ln x)^{2} = 1$ et il se retranche." },
        ];
        const choisis = distincts(J, h.melange(L), 3);
        if (!choisis) continue;
        return {
          enonce: `<p>On admet que $G : x \\mapsto 2x - x\\ln x$ est une primitive de $x \\mapsto 1 - \\ln x$ sur $]0\\,;+\\infty[$.</p><p>En utilisant une intégration par parties, calculer $K = ${intg(1, "e", "(1 - \\ln x)^{2}")}$ (avec $u(x) = (1 - \\ln x)^{2}$ et $v'(x) = 1$).</p>`,
          questions: [
            { type: "qcm", q: "Quelle est la valeur de $K$ ?", sujet: "reconnaître la primitive donnée dans l’intégrale qui reste", options: h.melange([{ t: tx(J), ok: true }, ...choisis.map((l) => ({ t: tx(l.q), fb: l.fb, erreur: l.t }))]) },
          ],
          correction: [
            { tex: `K = ${crochet("x(1 - \\ln x)^{2}", 1, "e")} + ${intg(1, "e", "2(1 - \\ln x)")}`, r: "$u'(x) = -\\dfrac{2(1 - \\ln x)}{x}$ : le crochet moins l’intégrale qui reste donne un plus" },
            { tex: `${intg(1, "e", "2(1 - \\ln x)")} = 2${crochet("2x - x\\ln x", 1, "e")} = 2(e - 2) = 2e - 4`, r: "la primitive donnée, avec $\\ln e = 1$ et $\\ln 1 = 0$" },
            { tex: "K = (0 - 1) + 2e - 4 = 2e - 5", r: "le crochet vaut $0 - 1$" },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 4 — la double intégration par parties (SM) */
  {
    id: "ipp-double",
    titre: "Deux intégrations par parties",
    niveau: 3,
    filieres: ["SM"],
    capacites: CAP_SM,
    erreurs: ["signe à la première intégration", "signe à la seconde intégration", "facteur 2 perdu à la première", "facteur 1/2 perdu en simplifiant", "arrêt après la première intégration", "l’exponentielle prise pour sa propre primitive"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        if (h.int(0, 2) > 0) {
          // ∫₀¹ x² e^{kx} dx, k ∈ {−1, 1, 2}
          const k = h.pick([-1, 1, 2]);
          const e1 = EXP(k);
          // x² → ∫ = e^k/k − (2/k) J1 ; J1 = e^k/k − (e^k − 1)/k²
          const J1 = [[1 / k - 1 / (k * k), e1], [1 / (k * k), UN]];
          const vrai = Q("", 1, [[1 / k - 2 / (k * k) + 2 / (k * k * k), e1], [-2 / (k * k * k), UN]]);
          if (!proche(val(vrai), simpson((x) => x * x * Math.exp(k * x), 0, 1))) throw new Error("valeur fausse");
          const signe2 = Q("", 1, [[1 / k - 2 / (k * k) - 2 / (k * k * k), e1], [2 / (k * k * k), UN]]);
          const deux = Q("", 1, [[1 / k - 1 / (k * k) + 1 / (k * k * k), e1], [-1 / (k * k * k), UN]]);
          const arret = Q("", 1, [[1 / k, e1]]);
          const sansK = Q("", 1, [[1 - 2 + 2, e1], [-2, UN]]);
          const g = eKx(k), vTex = k === 1 ? g : k === -1 ? "-e^{-x}" : `\\dfrac{1}{${k}}${g}`;
          const pv = k === -1 ? `\\left(${vTex}\\right)` : vTex;
          const L = [
            { q: signe2, t: "signe à la seconde intégration", fb: "Tu as additionné à la seconde intégration par parties : la formule retranche l’intégrale qui reste, à chaque fois." },
            { q: deux, t: "facteur 2 perdu à la première", fb: `Tu as perdu le 2 de $u'(x) = 2x$ à la première intégration : l’intégrale qui reste est $${intg(0, 1, `2x${pv}`)}$, avec ce 2.` },
            { q: arret, t: "arrêt après la première intégration", fb: `Tu t’es arrêté au crochet de la première intégration : il reste $${intg(0, 1, `2x${pv}`)}$ à calculer, par une seconde intégration par parties.` },
            ...(Math.abs(k) !== 1 ? [{ q: sansK, t: "l’exponentielle prise pour sa propre primitive", fb: "Tu as pris $e^{" + k + "x}$ pour sa propre primitive : il faut diviser par $" + k + "$ à chaque primitive." }] : []),
          ];
          const choisis = distincts(vrai, h.melange(L), 3);
          if (!choisis) continue;
          const ligne = () => `${intg(0, 1, `x^{2}${g}`)} = ${crochet(`x^{2}${pv}`, 0, 1)} - ${intg(0, 1, `2x${pv}`)}`;
          const optsL = sansDoublon([
            { t: `$${ligne()}$`, ok: true },
            { t: `$${intg(0, 1, `x^{2}${g}`)} = ${crochet(`x^{2}${pv}`, 0, 1)} - ${intg(0, 1, `x${pv}`)}$`, fb: "Tu as perdu le 2 de $u'(x) = 2x$ : ce 2 reste dans l’intégrale.", erreur: "facteur 2 perdu à la première" },
            { t: `$${intg(0, 1, `x^{2}${g}`)} = ${crochet(`x^{2}${pv}`, 0, 1)} + ${intg(0, 1, `2x${pv}`)}$`, fb: "Tu as additionné : la formule retranche l’intégrale qui reste.", erreur: "signe à la première intégration" },
          ]);
          return {
            enonce: `<p>En utilisant deux intégrations par parties successives, calculer $I = ${intg(0, 1, `x^{2}${g}`)}$.</p><p>Première intégration : $u(x) = x^{2}$ et $v'(x) = ${g}$.</p>`,
            questions: [
              { type: "qcm", q: "Quelle est l’égalité donnée par la première intégration par parties ?", sujet: "écrire la formule avec u′ = 2x", options: h.melange(optsL) },
              { type: "qcm", q: "Quelle est la valeur de $I$ ?", sujet: "enchaîner deux intégrations par parties", options: h.melange([{ t: tx(vrai), ok: true }, ...choisis.map((l) => ({ t: tx(l.q), fb: l.fb, erreur: l.t }))]) },
            ],
            correction: [
              { tex: ligne(), r: "première intégration par parties : $u'(x) = 2x$, $v(x) = " + vTex.replace(/\\\\/g, "\\") + "$" },
              { tex: `${crochet(`x^{2}${pv}`, 0, 1)} = ${tex(Q("", 1, [[1 / k, e1]]))}`, r: "le crochet de la première intégration : le terme en $0$ est nul" },
              { tex: `${intg(0, 1, `x${g}`)} = ${crochet(`x${pv}`, 0, 1)} - ${intg(0, 1, pv)} = ${tex(Q("", 1, J1))}`, r: "seconde intégration par parties, avec $u(x) = x$ et $v'(x) = " + g + "$ : le signe est encore un moins" },
              { tex: `I = ${tex(Q("", 1, [[1 / k, e1]]))} ${k < 0 ? "+" : "-"} ${Math.abs(2 / k) === 1 ? "" : Math.abs(2 / k)}${Q("", 1, J1).t.length > 1 ? `\\left(${tex(Q("", 1, J1))}\\right)` : `${Math.abs(2 / k) === 1 ? "" : " \\times "}${tex(Q("", 1, J1))}`} = ${tex(vrai)}`, r: "on reporte la seconde intégrale, retranchée avec le facteur $\\dfrac{2}{k}$ de la première ligne (ici $k = " + k + "$)" },
            ],
          };
        }
        // ∫₁^e x (ln x)² dx = (e² − 1)/4 (forme de SM 2023 R, III 1-b, bornes fixes)
        const vrai = Q("", 1, [[1 / 4, EXP(2)], [-1 / 4, UN]]);
        if (!proche(val(vrai), simpson((x) => x * Math.log(x) ** 2, 1, E))) throw new Error("valeur fausse");
        const L = [
          { q: Q("", 1, [[1 / 2, EXP(2)], [-1 / 2, EXP(2)], [-1 / 2, UN]]), t: "facteur 1/2 perdu en simplifiant", fb: "Tu as gardé le 2 de $u'(x) = \\dfrac{2\\ln x}{x}$ sans le simplifier avec le $\\dfrac{1}{2}$ de $v(x) = \\dfrac{x^{2}}{2}$ : $\\dfrac{x^{2}}{2} \\times \\dfrac{2\\ln x}{x} = x\\ln x$, pas $2x\\ln x$." },
          { q: Q("", 1, [[1 / 2, EXP(2)], [1 / 4, EXP(2)], [1 / 4, UN]]), t: "signe à la première intégration", fb: "Tu as additionné à la première intégration : la formule retranche l’intégrale qui reste." },
          { q: Q("", 1, [[1 / 2, EXP(2)]]), t: "arrêt après la première intégration", fb: "Tu t’es arrêté au crochet $\\Big[\\dfrac{x^{2}}{2}(\\ln x)^{2}\\Big]_{1}^{e} = \\dfrac{e^{2}}{2}$ : il reste $\\int x\\ln x\\,dx$, par une seconde intégration par parties." },
          { q: Q("", 1, [[-1 / 4, EXP(2)], [1 / 4, UN]]), t: "signe à la seconde intégration", fb: "Tu as additionné à la seconde intégration par parties : la formule retranche l’intégrale qui reste, à chaque fois." },
        ];
        const choisis = distincts(vrai, h.melange(L), 3);
        if (!choisis) continue;
        const optsL = sansDoublon([
          { t: `$${intg(1, "e", "x(\\ln x)^{2}")} = ${crochet("\\dfrac{x^{2}}{2}(\\ln x)^{2}", 1, "e")} - ${intg(1, "e", "x\\ln x")}$`, ok: true },
          { t: `$${intg(1, "e", "x(\\ln x)^{2}")} = ${crochet("\\dfrac{x^{2}}{2}(\\ln x)^{2}", 1, "e")} - ${intg(1, "e", "2x\\ln x")}$`, fb: "Tu as perdu le $\\dfrac{1}{2}$ en simplifiant : $\\dfrac{x^{2}}{2} \\times \\dfrac{2\\ln x}{x} = x\\ln x$.", erreur: "facteur 1/2 perdu en simplifiant" },
          { t: `$${intg(1, "e", "x(\\ln x)^{2}")} = ${crochet("\\dfrac{x^{2}}{2}(\\ln x)^{2}", 1, "e")} + ${intg(1, "e", "x\\ln x")}$`, fb: "Tu as additionné : la formule retranche l’intégrale qui reste.", erreur: "signe à la première intégration" },
        ]);
        return {
          enonce: `<p>En utilisant une double intégration par parties, calculer $I = ${intg(1, "e", "x(\\ln x)^{2}")}$.</p><p>Première intégration : $u(x) = (\\ln x)^{2}$ et $v'(x) = x$.</p>`,
          questions: [
            { type: "qcm", q: "Quelle est l’égalité donnée par la première intégration par parties ?", sujet: "simplifier (x²/2) × (2 ln x / x)", options: h.melange(optsL) },
            { type: "qcm", q: "Quelle est la valeur de $I$ ?", sujet: "enchaîner deux intégrations par parties", options: h.melange([{ t: tx(vrai), ok: true }, ...choisis.map((l) => ({ t: tx(l.q), fb: l.fb, erreur: l.t }))]) },
          ],
          correction: [
            { tex: `${intg(1, "e", "x(\\ln x)^{2}")} = ${crochet("\\dfrac{x^{2}}{2}(\\ln x)^{2}", 1, "e")} - ${intg(1, "e", "x\\ln x")}`, r: "$u'(x) = \\dfrac{2\\ln x}{x}$ et $v(x) = \\dfrac{x^{2}}{2}$ : $\\dfrac{x^{2}}{2} \\times \\dfrac{2\\ln x}{x} = x\\ln x$" },
            { tex: `${intg(1, "e", "x\\ln x")} = \\dfrac{1 + e^{2}}{4}`, r: "seconde intégration par parties, avec $u(x) = \\ln x$ et $v'(x) = x$ (bac 2021)" },
            { tex: `I = \\dfrac{e^{2}}{2} - \\dfrac{1 + e^{2}}{4} = ${tex(vrai)}`, r: "le crochet vaut $\\dfrac{e^{2}}{2}$" },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 5 — encadrer sans primitive */
  {
    id: "encadrer-moyenne",
    titre: "Encadrer une intégrale",
    niveau: 2,
    capacites: CAP_ENC,
    erreurs: ["longueur de l’intervalle oubliée", "bornes de x au lieu des valeurs de f", "m et M intervertis", "seule la borne du haut, sans la longueur", "longueur ajoutée au lieu d’être multipliée", "a + b à la place de b − a"],
    gen(h) {
      // un nombre « coefficient × symbole » : c vaut le coefficient, s le symbole TeX, v la valeur
      const SY = { "": 1, "\\ln 2": Math.LN2, "e^{-4}": Math.exp(-4) };
      const N = (c, s) => ({ c, s, v: c * SY[s] });
      const fam = [
        { f: (c) => (x) => c / (1 + x * x), tex: (c) => `\\dfrac{${c}}{1 + x^{2}}`, dec: true, iv: [[0, 2], [1, 3], [0, 3]], val: (c, x) => N(c / (1 + x * x), ""), cs: [1, 2, 5] },
        { f: () => (x) => 1 / x, tex: () => "\\dfrac{1}{x}", dec: true, iv: [[1, 3], [2, 4], [1, 4]], val: (c, x) => N(1 / x, ""), cs: [1] },
        { f: () => (x) => Math.sqrt(x), tex: () => "\\sqrt{x}", dec: false, iv: [[1, 4]], val: (c, x) => N(Math.sqrt(x), ""), cs: [1] },
        { f: () => (x) => Math.log(1 + x), tex: () => "\\ln(1 + x)", dec: false, iv: [[1, 3]], val: (c, x) => (x === 1 ? N(1, "\\ln 2") : N(2, "\\ln 2")), cs: [1] },
      ];
      const ecr = (o, mult = 1) => (o.s === "" ? nb(o.c * mult) : o.c * mult === 1 ? o.s : `${nb(o.c * mult)}\\,${o.s}`);
      for (let essai = 0; essai < ESSAIS; essai++) {
        const F = h.pick(fam), c = h.pick(F.cs), [a, b] = h.pick(F.iv), L = b - a, f = F.f(c);
        const va = F.val(c, a), vb = F.val(c, b);
        if (Math.abs(va.v - f(a)) > 1e-9 || Math.abs(vb.v - f(b)) > 1e-9) throw new Error("valeur de la fonction fausse");
        const [m, M] = va.v < vb.v ? [va, vb] : [vb, va];
        const vrai = simpson(f, a, b);
        const seuleHaut = h.int(0, 3) === 0;
        const I = intg(a, b, "f(x)");
        // une affirmation « lo ≤ I ≤ hi » (ou « I ≤ hi ») : vraie ou fausse, d'après la vraie valeur
        const vraie = (lo, hi) => (seuleHaut ? true : lo <= vrai + 1e-9) && vrai <= hi + 1e-9;
        const texte = (lo, hi) => (seuleHaut ? `$${I} \\le ${hi}$` : `$${lo} \\le ${I} \\le ${hi}$`);
        const bonne = { t: texte(ecr(m, L), ecr(M, L)), ok: true };
        const leurres = [];
        const pose = (lo, hi, loV, hiV, fb, erreur) => { if (!vraie(loV, hiV)) leurres.push({ t: texte(lo, hi), fb, erreur }); };
        pose(ecr(m), ecr(M), m.v, M.v, `Tu as oublié la longueur de l’intervalle : $\\int_{${a}}^{${b}} M\\,dx = M(b - a) = M \\times ${L}$, pas $M$.`, seuleHaut ? "seule la borne du haut, sans la longueur" : "longueur de l’intervalle oubliée");
        pose(String(a * L), String(b * L), a * L, b * L, "Tu as pris les bornes de $x$ comme encadrement de $f(x)$ : $m$ et $M$ encadrent $f(x)$, pas $x$.", "bornes de x au lieu des valeurs de f");
        if (m.s === "") pose(nb(m.c + L), nb(M.c + L), m.v + L, M.v + L, `Tu as ajouté la longueur de l’intervalle : l’aire d’un rectangle est un produit, $M \\times ${L}$, pas $M + ${L}$.`, "longueur ajoutée au lieu d’être multipliée");
        if (a !== 0) pose(ecr(m, a + b), ecr(M, a + b), m.v * (a + b), M.v * (a + b), `Tu as multiplié par $a + b = ${a + b}$ : la longueur de l’intervalle est $b - a = ${L}$.`, "a + b à la place de b − a");
        // m et M échangés : l'encadrement double se lit à l'envers (borne du bas plus grande que celle du haut), il ne sert donc qu'en dernier recours
        const inverse = [];
        const fbInv = F.dec ? "Tu as lu $m = f(a)$ et $M = f(b)$ : $f$ décroît, donc $f(a)$ est le plus grand des deux et $f(b)$ le plus petit." : "Tu as lu $m = f(b)$ et $M = f(a)$ : $f$ croît, donc $f(a)$ est le plus petit des deux et $f(b)$ le plus grand.";
        if (!vraie(M.v * L, m.v * L)) inverse.push({ t: texte(ecr(M, L), ecr(m, L)), fb: fbInv, erreur: "m et M intervertis" });
        if (seuleHaut) leurres.push(...inverse.splice(0));
        const sel = [...h.melange(leurres), ...inverse].filter((l, i, t) => t.findIndex((u) => u.t === l.t) === i && l.t !== bonne.t);
        if (sel.length < 2) continue;
        const opts = [bonne, ...sel.slice(0, 2)];
        const demande = seuleHaut ? `$${I} \\le M(b - a)$` : `$m(b - a) \\le ${I} \\le M(b - a)$`;
        return {
          enonce: `<p>Soit $f(x) = ${F.tex(c)}$ sur $[${a}\\,;${b}]$. On note $a$ et $b$ les bornes de l’intervalle, $m$ et $M$ le minimum et le maximum de $f$ sur cet intervalle.</p>`,
          questions: [{ type: "qcm", q: `Montrer que : ${demande}. Quel encadrement obtient-on, avec les nombres ?`, sujet: "encadrer une intégrale entre deux rectangles", options: h.melange(sansDoublon(opts)) }],
          correction: [
            { t: `$f$ est ${F.dec ? "décroissante" : "croissante"} sur $[${a}\\,;${b}]$ : pour tout $x$ de $[${a}\\,;${b}]$, $${ecr(m)} \\le f(x) \\le ${ecr(M)}$.` },
            { tex: `${ecr(m)} \\times ${L} \\le ${I} \\le ${ecr(M)} \\times ${L}`, r: "l’ordre de l’intégrale, avec $a \\le b$ : $\\int_a^b m\\,dx = m(b - a)$, c’est l’inégalité de la moyenne" },
            { t: `On obtient ${texte(ecr(m, L), ecr(M, L))}.` },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 6 — la positivité pour prouver une inégalité */
  {
    id: "positivite-inegalite",
    titre: "Prouver une inégalité",
    niveau: 2,
    capacites: CAP_ENC,
    erreurs: ["une intégrale est une aire : jugée positive", "f(α) = 0 : intégrale jugée nulle", "bornes dans le mauvais ordre", "ordre de x² et de x inversé", "conclusion en égalité"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        if (h.int(0, 2) > 0) {
          // (a) f de signe constant entre 0 et α ; ∫₀^α f = c α (α² − p)
          const p = h.pick([2, 3, 5]), cc = h.pick([1, 2, 3]), neg = true, alNeg = h.int(0, 3) === 0;   // f ≤ 0, comme au bac SM 2019
          const I0 = intg(0, "\\alpha", "f(x)");
          const egal = `${I0} = ${cc === 1 ? "" : String(cc)}\\alpha(\\alpha^{2} - ${p})`;
          const sgf = neg ? "\\le 0" : "\\ge 0", contre = neg ? "\\ge 0" : "\\le 0";
          const bonneCcl = `\\alpha^{2} - ${p} ${sgf}`, faux = `\\alpha^{2} - ${p} ${contre}`;
          let opts;
          if (!alNeg) {
            opts = [
              { t: `$f ${sgf}$ sur $[0\\,;\\alpha]$ et $0 < \\alpha$, donc $${I0} ${sgf}$ : $${bonneCcl}$`, ok: true },
              { t: `$${I0}$ est une aire et $0 < \\alpha$, donc $${I0} ${contre}$ : $${faux}$`, fb: neg ? "Tu as lu l’intégrale comme une aire, donc positive : $f$ est négative sur $[0\\,;\\alpha]$, l’intégrale est négative." : "Tu as jugé l’intégrale négative : $f$ est positive sur $[0\\,;\\alpha]$, l’intégrale est positive.", erreur: "une intégrale est une aire : jugée positive" },
              { t: `$f(\\alpha) = 0$ et $0 < \\alpha$, donc $${I0} = 0$ : $\\alpha^{2} - ${p} = 0$`, fb: "$f(\\alpha) = 0$ dit la valeur de $f$ en un point, pas l’intégrale sur tout $[0\\,;\\alpha]$.", erreur: "f(α) = 0 : intégrale jugée nulle" },
            ];
          } else {
            opts = [
              { t: `$f ${sgf}$ sur $[\\alpha\\,;0]$ et $\\alpha < 0$, bornes dans l’ordre inverse, donc $${I0} ${contre}$ : $${bonneCcl}$`, ok: true },
              { t: `$f ${sgf}$ sur $[\\alpha\\,;0]$ et $\\alpha < 0$, bornes dans l’ordre croissant, donc $${I0} ${sgf}$ : $${faux}$`, fb: "Tu as appliqué la positivité sans regarder l’ordre des bornes : avec $\\alpha < 0$, les bornes sont dans l’ordre inverse et le signe de l’intégrale s’inverse.", erreur: "bornes dans le mauvais ordre" },
              { t: `$f(\\alpha) = 0$ et $\\alpha < 0$, bornes dans l’ordre inverse, donc $${I0} = 0$ : $\\alpha^{2} - ${p} = 0$`, fb: "$f(\\alpha) = 0$ dit la valeur de $f$ en un point, pas l’intégrale sur tout l’intervalle.", erreur: "f(α) = 0 : intégrale jugée nulle" },
            ];
          }
          const intSgn = alNeg ? contre : sgf;
          return {
            enonce: `<p>Soit $f$ une fonction continue sur $\\mathbb{R}$, et $\\alpha$ un réel tel que $${alNeg ? "\\alpha < 0" : "\\alpha > 0"}$. On suppose que $f ${sgf}$ sur l’intervalle d’extrémités $0$ et $\\alpha$, que $f(\\alpha) = 0$, et que $${egal}$.</p><p>En déduire une inégalité sur $\\alpha$.</p>`,
            questions: [{ type: "qcm", q: "Quelle est la ligne qui donne l’inégalité sur $\\alpha$ ?", sujet: "prouver une inégalité par le signe de l’intégrale", options: h.melange(opts) }],
            correction: [
              { t: alNeg ? `$f ${sgf}$ sur $[\\alpha\\,;0]$ : $\\int_{\\alpha}^{0} f(x)\\,dx ${sgf}$, et $${I0} = -\\int_{\\alpha}^{0} f(x)\\,dx ${contre}$ (bornes dans l’ordre inverse).` : `$f ${sgf}$ sur $[0\\,;\\alpha]$, avec $0 \\le \\alpha$ : $${I0} ${sgf}$ (positivité de l’intégrale).` },
              { tex: `${cc === 1 ? "" : String(cc)}\\alpha(\\alpha^{2} - ${p}) ${intSgn}`, r: "le signe de l’intégrale, avec la valeur donnée" },
              { tex: `\\alpha^{2} - ${p} ${sgf}`, r: alNeg ? "on divise par $\\alpha < 0$ : l’inégalité change de sens" : "on divise par $\\alpha > 0$" },
            ],
          };
        }
        // (b) l'ordre : 0 ≤ x ≤ 1 ⇒ x² e^{kx} ≤ x e^{kx}, avec ∫₀¹ x e^{kx} dx donné
        const k = h.pick([1, -1, 2]);
        const V = Q("", 1, [[1 / k - 1 / (k * k), EXP(k)], [1 / (k * k), UN]]);
        if (!proche(val(V), simpson((x) => x * Math.exp(k * x), 0, 1))) throw new Error("valeur fausse");
        const g = eKx(k);
        const bonne = { t: `$x^{2}${g} \\le x${g}$ sur $[0\\,;1]$, donc $${intg(0, 1, `x^{2}${g}`)} \\le ${tex(V)}$`, ok: true };
        const inverse = { t: `$x^{2}${g} \\ge x${g}$ sur $[0\\,;1]$, donc $${intg(0, 1, `x^{2}${g}`)} \\ge ${tex(V)}$`, fb: "Tu as inversé l’ordre de $x^{2}$ et de $x$ : sur $[0\\,;1]$, $x^{2} \\le x$ (par exemple en $x = \\dfrac{1}{2}$, $\\dfrac{1}{4} \\le \\dfrac{1}{2}$).", erreur: "ordre de x² et de x inversé" };
        const egal = { t: `$x^{2}${g} \\le x${g}$ sur $[0\\,;1]$, donc $${intg(0, 1, `x^{2}${g}`)} = ${tex(V)}$`, fb: "Tu as conclu à l’égalité : l’ordre des fonctions donne l’ordre des intégrales, une inégalité, pas une égalité.", erreur: "conclusion en égalité" };
        return {
          enonce: `<p>On donne $${intg(0, 1, `x${g}`)} = ${tex(V)}$. Comparer $${intg(0, 1, `x^{2}${g}`)}$ et ce nombre.</p>`,
          questions: [{ type: "qcm", q: "Quelle est la justification ?", sujet: "comparer deux intégrales par l’ordre des fonctions", options: h.melange(sansDoublon([bonne, inverse, egal])) }],
          correction: [
            { t: `Sur $[0\\,;1]$, $0 \\le x \\le 1$ donc $x^{2} \\le x$, et $${g}$ est positif : $x^{2}${g} \\le x${g}$.` },
            { tex: `${intg(0, 1, `x^{2}${g}`)} \\le ${intg(0, 1, `x${g}`)} = ${tex(V)}`, r: "l’ordre de l’intégrale, avec $0 \\le 1$" },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 7 — le volume d'un solide de révolution, et les cm³ */
  {
    id: "volume",
    titre: "Le volume d’un solide de révolution",
    niveau: 2,
    capacites: CAP_VOL,
    erreurs: ["le rayon n’est pas élevé au carré", "2π ou la circonférence au lieu du disque", "l’intégrale rendue sans π", "le carré posé sur l’intégrale", "u.v. → cm³ avec k² ou k au lieu de k³", "volume laissé en u.v."],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const fam = h.pick(["rac", "cone", "exp", "inv", "boule"]);
        let fTex, a, b, fn, vrai, sansCarre, circ, sansPi, place, prim;
        if (fam === "rac") {
          a = 0; b = h.pick([1, 4, 9]); fTex = "\\sqrt{x}"; fn = Math.sqrt;
          const I1 = (2 / 3) * b ** 1.5;                                   // ∫ √x dx
          vrai = Q("\\pi", PI, [[(b * b) / 2, UN]]);
          sansCarre = Q("\\pi", PI, [[I1, UN]]); circ = Q("\\pi", PI, [[2 * I1, UN]]);
          sansPi = Q("", 1, [[(b * b) / 2, UN]]); place = Q("\\pi", PI, [[I1 * I1, UN]]);
          prim = "\\dfrac{x^{2}}{2}";
        } else if (fam === "cone") {
          const k = h.pick([1, 2, 3]); a = 0; b = h.pick([2, 3, 4]); fTex = k === 1 ? "x" : `${k}x`; fn = (x) => k * x;
          const I1 = (k * b * b) / 2;
          vrai = Q("\\pi", PI, [[(k * k * b ** 3) / 3, UN]]);
          sansCarre = Q("\\pi", PI, [[I1, UN]]); circ = Q("\\pi", PI, [[2 * I1, UN]]);
          sansPi = Q("", 1, [[(k * k * b ** 3) / 3, UN]]); place = Q("\\pi", PI, [[I1 * I1, UN]]);
          prim = `\\dfrac{${k * k === 1 ? "" : k * k}x^{3}}{3}`;
        } else if (fam === "exp") {
          a = 0; b = 1; fTex = "e^{x}"; fn = Math.exp;
          vrai = Q("\\pi", PI, [[1 / 2, EXP(2)], [-1 / 2, UN]]);
          sansCarre = Q("\\pi", PI, [[1, EXP(1)], [-1, UN]]); circ = Q("\\pi", PI, [[2, EXP(1)], [-2, UN]]);
          sansPi = Q("", 1, [[1 / 2, EXP(2)], [-1 / 2, UN]]); place = Q("\\pi", PI, [[1, EXP(2)], [-2, EXP(1)], [1, UN]]);
          prim = "\\dfrac{e^{2x}}{2}";
        } else if (fam === "inv") {
          a = 1; b = h.pick([2, 3, 4]); fTex = "\\dfrac{1}{x}"; fn = (x) => 1 / x;
          vrai = Q("\\pi", PI, [[1, UN], [-1 / b, UN]]);
          sansCarre = Q("\\pi", PI, [[1, LNK(b)]]); circ = Q("\\pi", PI, [[2, LNK(b)]]);
          sansPi = Q("", 1, [[1, UN], [-1 / b, UN]]); place = Q("\\pi", PI, [[1, { k: `(\\ln ${b})^{2}`, v: Math.log(b) ** 2 }]]);
          prim = "-\\dfrac{1}{x}";
        } else {
          const r = h.pick([1, 2, 3]); a = -r; b = r; fTex = `\\sqrt{${r * r} - x^{2}}`; fn = (x) => Math.sqrt(Math.max(0, r * r - x * x));
          vrai = Q("\\pi", PI, [[(4 * r ** 3) / 3, UN]]);
          sansCarre = Q("\\pi^{2}", PI * PI, [[(r * r) / 2, UN]]); circ = Q("\\pi^{2}", PI * PI, [[r * r, UN]]);
          sansPi = Q("", 1, [[(4 * r ** 3) / 3, UN]]); place = Q("\\pi^{3}", PI ** 3, [[(r ** 4) / 4, UN]]);
          prim = `${r * r === 1 ? "" : r * r}x - \\dfrac{x^{3}}{3}`;
        }
        if (!proche(val(vrai), PI * simpson((x) => fn(x) ** 2, a, b, 4000))) throw new Error("valeur fausse");
        const L = [
          { q: sansCarre, t: "le rayon n’est pas élevé au carré", fb: "Tu as oublié le carré : la tranche est un disque d’aire $\\pi f(x)^{2}$, pas $\\pi f(x)$." },
          { q: circ, t: "2π ou la circonférence au lieu du disque", fb: "Tu as pris la longueur du cercle, $2\\pi f(x)$ : l’aire du disque est $\\pi f(x)^{2}$." },
          { q: sansPi, t: "l’intégrale rendue sans π", fb: "Tu as perdu $\\pi$ : la tranche est un disque d’aire $\\pi f(x)^{2}$, et $\\pi$ reste devant l’intégrale." },
          { q: place, t: "le carré posé sur l’intégrale", fb: "Tu as élevé l’intégrale au carré : le carré porte sur $f(x)$, à l’intérieur de l’intégrale." },
        ];
        const choisis = distincts(vrai, h.melange(L), 3);
        if (!choisis) continue;
        const mul = (q, c) => Q(q.pre, q.pv, q.t.map((x) => [(c * x.c[0]) / x.c[1], { k: x.k, v: x.v, o: x.o }]));
                if (h.int(0, 2) > 0) {
          return {
            enonce: `<p>Calculer, en unités de volume, le volume du solide engendré par la rotation d’un tour complet autour de l’axe des abscisses de la portion de la courbe de $f(x) = ${fTex}$ relative à l’intervalle $[${a}\\,;${b}]$ (repère orthonormé).</p>`,
            questions: [{ type: "qcm", q: "Quel est ce volume, en u.v. ?", sujet: "calculer V = π ∫ f(x)² dx", options: h.melange([{ t: `${tx(vrai)} u.v.`, ok: true }, ...choisis.map((l) => ({ t: `${tx(l.q)} u.v.`, fb: l.fb, erreur: l.t }))]) }],
            correction: [
              { tex: `V = \\pi ${intg(a, b, `\\big(${fTex}\\big)^{2}`)}`, r: "la tranche en $x$ est un disque de rayon $f(x)$, d’aire $\\pi f(x)^{2}$" },
              { tex: `V = \\pi ${crochet(prim, a, b)}`, r: "une primitive de $f(x)^{2}$, une fois le carré calculé" },
              { tex: `V = ${tex(vrai)}\\ \\text{u.v.}`, r: "borne du haut moins borne du bas ; $\\pi$ reste devant" },
            ],
          };
        }
        // (b) en cm³ : l'unité mesure k cm, 1 u.v. = k³ cm³
        const k = h.pick([2, 3]);
        const cmV = mul(vrai, k ** 3);
        const unit = [
          { q: mul(vrai, k * k), t: "u.v. → cm³ avec k² ou k au lieu de k³", fb: `Tu as multiplié par $${k}^{2}$ : c’est le facteur d’une aire. Un volume se convertit avec $${k}^{3} = ${k ** 3}$.` },
          { q: mul(vrai, k), t: "u.v. → cm³ avec k² ou k au lieu de k³", fb: `Tu as multiplié par $${k}$ : c’est le facteur d’une longueur. Un volume se convertit avec $${k}^{3} = ${k ** 3}$.` },
          { q: vrai, t: "volume laissé en u.v.", fb: `Tu as laissé le volume en unités de volume : l’unité de longueur mesure $${k}$ cm, il faut convertir.` },
          { q: mul(choisis[0].q, k ** 3), t: choisis[0].t, fb: choisis[0].fb },
        ];
        const ch2 = distincts(cmV, h.melange(unit), 3);
        if (!ch2) continue;
        return {
          enonce: `<p>Calculer, en $\\text{cm}^{3}$, le volume du solide engendré par la rotation d’un tour complet autour de l’axe des abscisses de la portion de la courbe de $f(x) = ${fTex}$ relative à l’intervalle $[${a}\\,;${b}]$ (repère orthonormé, $\\|\\vec{i}\\| = ${k}$ cm).</p>`,
          questions: [{ type: "qcm", q: "Quel est ce volume, en cm³ ?", sujet: "convertir des unités de volume en cm³ : k³", options: h.melange([{ t: `${tx(cmV)} cm³`, ok: true }, ...ch2.map((l) => ({ t: `${tx(l.q)} cm³`, fb: l.fb, erreur: l.t }))]) }],
          correction: [
            { tex: `V = \\pi ${crochet(prim, a, b)} = ${tex(vrai)}\\ \\text{u.v.}`, r: "$V = \\pi \\int f(x)^{2}\\,dx$, en unités de volume" },
            { tex: `1\\ \\text{u.v.} = ${k} \\times ${k} \\times ${k} = ${k ** 3}\\ \\text{cm}^{3}`, r: "une unité de volume est le cube construit sur l’unité de longueur" },
            { tex: `V = ${tex(cmV)}\\ \\text{cm}^{3}`, r: "on convertit à la fin" },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 8 — le volume, avec une intégration par parties : f² est un produit */
  {
    id: "volume-ipp",
    titre: "Le volume d’un solide de révolution (2)",
    niveau: 3,
    capacites: CAP_VIPP,
    erreurs: ["le rayon n’est pas élevé au carré", "l’intégrale rendue sans π", "signe de la formule : un + à la place du −", "crochet seul : l’intégrale qui reste oubliée", "F(a) − F(b)", "crochet oublié : l’intégrale qui reste seule", "u.v. → cm³ avec k² ou k au lieu de k³"],
    gen(h) {
      const FAM = [
        { f: (x) => Math.sqrt(x * Math.exp(x)), tex: "\\sqrt{x\\,e^{x}}", f2: "x\\,e^{x}", a: 0, b: 1, ib: "0", ibe: "1", int: Q("", 1, [[1, UN]]), crochet: Q("", 1, [[1, EXP(1)]]), signe: Q("", 1, [[2, EXP(1)], [-1, UN]]), u: "x", up: "1", vp: "e^{x}", v: "e^{x}", uv: "x\\,e^{x}", rest: "e^{x}" },
        { f: (x) => Math.sqrt(x * Math.exp(-x)), tex: "\\sqrt{x\\,e^{-x}}", f2: "x\\,e^{-x}", a: 0, b: 1, int: Q("", 1, [[-2, EXP(-1)], [1, UN]]), crochet: Q("", 1, [[-1, EXP(-1)]]), signe: Q("", 1, [[-1, UN]]), u: "x", up: "1", vp: "e^{-x}", v: "-e^{-x}", uv: "-x\\,e^{-x}", rest: "-e^{-x}",
          /* le crochet seul et le signe donnent ici des volumes négatifs, qui s'éliminent d'eux-mêmes : deux erreurs à valeur positive à la place */
          alt: [{ q: Q("", 1, [[1, UN]]), t: "F(a) − F(b)", fb: "Tu as évalué le crochet dans le mauvais sens : borne du haut moins borne du bas." }, { q: Q("", 1, [[1, UN], [-1, EXP(-1)]]), t: "crochet oublié : l’intégrale qui reste seule", fb: "Tu n’as gardé que l’intégrale qui reste, changée de signe : le crochet $[uv]$ manque." }] },
        { f: (x) => Math.sqrt(Math.log(x)), tex: "\\sqrt{\\ln x}", f2: "\\ln x", a: 1, b: E, int: Q("", 1, [[1, UN]]), crochet: Q("", 1, [[1, EXP(1)]]), signe: Q("", 1, [[2, EXP(1)], [-1, UN]]), u: "\\ln x", up: "\\dfrac{1}{x}", vp: "1", v: "x", uv: "x\\ln x", rest: "1" },
        { f: (x) => Math.sqrt(x * Math.log(x)), tex: "\\sqrt{x\\ln x}", f2: "x\\ln x", a: 1, b: E, int: Q("", 1, [[1 / 4, EXP(2)], [1 / 4, UN]]), crochet: Q("", 1, [[1 / 2, EXP(2)]]), signe: Q("", 1, [[3 / 4, EXP(2)], [-1 / 4, UN]]), u: "\\ln x", up: "\\dfrac{1}{x}", vp: "x", v: "\\dfrac{x^{2}}{2}", uv: "\\dfrac{x^{2}}{2}\\ln x", rest: "\\dfrac{x}{2}" },
      ];
      for (let essai = 0; essai < ESSAIS; essai++) {
        const F = h.pick(FAM), k = h.pick([1, 1, 2]);
        const vrai0 = Q("\\pi", PI, F.int.t.map((x) => [x.c[0] / x.c[1], { k: x.k, v: x.v, o: x.o }]));
        if (!proche(val(vrai0), PI * simpson((x) => F.f(x) ** 2, F.a, F.b))) throw new Error("valeur fausse");
        const sc = (q) => Q("\\pi", PI, q.t.map((x) => [(x.c[0] / x.c[1]) * k ** 3, { k: x.k, v: x.v, o: x.o }]));
        const vrai = sc(F.int);
        const mk = (q) => sc(q);
        const L = [
          ...(F.alt ? F.alt.map((x) => ({ ...x, q: mk(x.q) })) : [
            { q: mk(F.crochet), t: "crochet seul : l’intégrale qui reste oubliée", fb: "Tu t’es arrêté au crochet : l’intégrale qui reste se retranche." },
            { q: mk(F.signe), t: "signe de la formule : un + à la place du −", fb: "Tu as additionné : la formule retranche l’intégrale qui reste." },
          ]),
          { q: Q("", 1, F.int.t.map((x) => [(x.c[0] / x.c[1]) * k ** 3, { k: x.k, v: x.v, o: x.o }])), t: "l’intégrale rendue sans π", fb: "Tu as perdu $\\pi$ : la tranche est un disque d’aire $\\pi f(x)^{2}$, et $\\pi$ reste devant l’intégrale." },
        ];
        if (k !== 1) L.push({ q: Q("\\pi", PI, F.int.t.map((x) => [(x.c[0] / x.c[1]) * k * k, { k: x.k, v: x.v, o: x.o }])), t: "u.v. → cm³ avec k² ou k au lieu de k³", fb: `Tu as multiplié par $${k}^{2}$ : c’est le facteur d’une aire. Un volume se convertit avec $${k}^{3} = ${k ** 3}$.` });
        // un seul « sans π » ne suffit pas : on veut aussi le carré oublié, quand il se calcule
        const choisis = distincts(vrai, h.melange(L), 3);
        if (!choisis) continue;
        const unite = k === 1 ? "u.v." : "cm³";
        const reste = Q("", 1, [...F.crochet.t.map((x) => [x.c[0] / x.c[1], { k: x.k, v: x.v, o: x.o }]), ...F.int.t.map((x) => [-x.c[0] / x.c[1], { k: x.k, v: x.v, o: x.o }])]);
        if (!proche(val(reste), simpson((x) => ({ "x\\,e^{x}": Math.exp(x), "-x\\,e^{-x}": -Math.exp(-x), "x\\ln x": 1, "\\dfrac{x^{2}}{2}\\ln x": x / 2 })[F.uv], F.a, F.b))) throw new Error("intégrale qui reste fausse");
        const aInt = F.a === 0 ? 0 : 1, bInt = F.b === 1 ? 1 : "e";
        return {
          enonce: `<p>Calculer le volume du solide engendré par la rotation d’un tour complet autour de l’axe des abscisses de la portion de la courbe de $f(x) = ${F.tex}$ relative à l’intervalle $[${aInt}\\,;${bInt}]$ (repère orthonormé${k === 1 ? "" : `, $\\|\\vec{i}\\| = ${k}$ cm`}). Le résultat est demandé en ${k === 1 ? "unités de volume" : "$\\text{cm}^{3}$"}.</p>`,
          questions: [
            { type: "qcm", q: "Quelle intégrale faut-il calculer ?", sujet: "écrire V = π ∫ f(x)² dx : le carré lève la racine", options: h.melange(sansDoublon([
              { t: `$V = \\pi ${intg(aInt, bInt, F.f2)}$`, ok: true },
              { t: `$V = \\pi ${intg(aInt, bInt, F.tex)}$`, fb: "Tu as oublié le carré : la tranche est un disque d’aire $\\pi f(x)^{2}$, pas $\\pi f(x)$.", erreur: "le rayon n’est pas élevé au carré" },
              { t: `$V = ${intg(aInt, bInt, F.f2)}$`, fb: "Tu as perdu $\\pi$ : la tranche est un disque, d’aire $\\pi f(x)^{2}$.", erreur: "l’intégrale rendue sans π" },
            ])) },
            { type: "qcm", q: `Quel est ce volume, en ${unite} ?`, sujet: "calculer le volume avec une intégration par parties", options: h.melange([{ t: `${tx(vrai)} ${unite}`, ok: true }, ...choisis.map((l) => ({ t: `${tx(l.q)} ${unite}`, fb: l.fb, erreur: l.t }))]) },
          ],
          correction: [
            { tex: `V = \\pi ${intg(aInt, bInt, F.f2)}`, r: "$f(x)^{2}$ lève la racine ; $\\pi$ reste devant" },
            { tex: `u(x) = ${F.u}, \\ u'(x) = ${F.up}, \\quad v'(x) = ${F.vp}, \\ v(x) = ${F.v}`, r: "on dérive ce que la dérivée simplifie, on primitive l’autre facteur" },
            { tex: `${intg(aInt, bInt, F.f2)} = ${crochet(F.uv, aInt, bInt)} - ${intg(aInt, bInt, F.rest.startsWith("-") ? `\\left(${F.rest}\\right)` : F.rest)}`, r: "le crochet moins l’intégrale qui reste" },
            { tex: `${crochet(F.uv, aInt, bInt)} = ${tex(F.crochet)}, \\quad ${intg(aInt, bInt, F.rest.startsWith("-") ? `\\left(${F.rest}\\right)` : F.rest)} = ${tex(reste)}`, r: "la valeur du crochet, puis celle de l’intégrale qui reste" },
            { tex: `${intg(aInt, bInt, F.f2)} = ${tex(F.crochet)} - ${reste.t.length > 1 ? `\\left(${tex(reste)}\\right)` : `(${tex(reste)})`} = ${tex(F.int)}`, r: "le crochet moins l’intégrale qui reste" },
            { tex: `V = ${tex(vrai0)}\\ \\text{u.v.}${k === 1 ? "" : ` = ${tex(vrai)}\\ \\text{cm}^{3}`}`, r: k === 1 ? "en unités de volume" : `1 u.v. = $${k}^{3} = ${k ** 3}$ cm³` },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },
];
