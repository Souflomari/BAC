// @ts-nocheck
/**
 * Les exercices de la leçon « Fonction réciproque, Rolle et accroissements finis » (V3), dix gabarits.
 * Format : voir modele.js. Chaque réponse est calculée ici ; le vérificateur (scripts/pilotes-exercices.mjs)
 * rejoue des centaines de tirages et refuse un leurre qui se confond avec la bonne réponse. Chaque leurre
 * mène à un résultat faux (règle B3) et porte le nom de son erreur.
 *
 * Plan d'auteur : docs/refonte/specs/reciproque.md §8. Capacités : celles du cadre 2025, SExp 1.2.11 ; SM 1.2.6,
 * 1.2.7, 1.3.7, 1.3.17. Tout est exact (SM : pas de calculatrice) : entiers, fractions, racines de carrés
 * parfaits. Formulations des sujets : « Montrer que la fonction f admet une fonction réciproque f⁻¹ définie sur
 * un intervalle J qu'on déterminera » (2021 N, 7-a), « Calculer (f⁻¹)′(b) (remarquer que f⁻¹(b) = a) » (2020 N,
 * 8-c), « Montrer que : (∀ n ∈ ℕ), |u_{n+1} − α| ≤ k|u_n − α| » (SM 2021 à 2025).
 * Niveaux : R (1, 4, 6), E (2, 3, 7, 8, 9), P (5, 10) ; poids de tirage : lecture de l'auteur, à relire, non portée
 * par ce fichier. Gabarit 8 : forme d'entraînement, aucun sujet transcrit. Gabarit 9 : une seule famille
 * (√(x + p)), l'intervalle stable est I = [0 ; +∞[. Non fait : la variante « f⁻¹ dérivable sur J privé de f(a₀) »
 * du gabarit 3, la famille homographique du gabarit 9, la variante « tableau donné » du gabarit 1.
 * Rejets : un leurre égal à la réponse ou à un autre leurre, J = I par coïncidence, a = b au gabarit 3 (le
 * leurre 1/f′(b) retomberait juste), un milieu qui est le vrai c.
 */
import { frTex } from "./nombre.js";

const CAP_EX = ["maths-sexp 1.2.11", "maths-sm 1.2.7"];
const CAP_IN = ["maths-sm 1.2.6"];
const CAP_DE = ["maths-sexp 1.2.11", "maths-sm 1.3.7"];
const CAP_CO = ["maths-sexp 1.2.11", "maths-sm 1.2.7", "maths-sm 1.3.7"];
const CAP_RO = ["maths-sm 1.3.17"];
const ESSAIS = 400;
const ECHEC = "tirage impossible";
const pgcd = (x, y) => (y ? pgcd(y, x % y) : Math.abs(x));
/** un entier, un décimal exact ou une fraction simplifiée, pour KaTeX */
const nb = (x) => {
  if (Number.isInteger(x)) return String(x);
  for (let d = 2; d <= 720; d++) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 1e-9) { const g = pgcd(Math.abs(n), d), N = n / g, D = d / g; return D === 1 ? String(N) : N < 0 ? `-\\dfrac{${-N}}{${D}}` : `\\dfrac{${N}}{${D}}`; }
  }
  const iv = Math.round(1 / x);
  if (iv !== 0 && Math.abs(1 / x - iv) < 1e-9) return iv < 0 ? `-\\dfrac{1}{${-iv}}` : `\\dfrac{1}{${iv}}`;
  return frTex(x, 3);
};
/** un entier relatif entre accolades quand il est négatif : pour une borne d'intervalle */
const br = (x) => (x < 0 ? `{${nb(x)}}` : nb(x));
/** un décimal à une décimale, à la virgule : 36{,}1 */
const dec1 = (x) => frTex(x, 1);
const INF = "+\\infty";
const MINF = "{-\\infty}";
/** un intervalle : ouvert ou fermé à chaque bout, avec les bornes réelles ou infinies */
const bn = (v) => (v === Infinity ? INF : v === -Infinity ? MINF : br(v));
const itv = (a, oa, b, ob) => `${oa ? "]" : "["}${bn(a)} ; ${bn(b)}${ob ? "[" : "]"}`;
const sansDoublon = (opts) => {
  const vus = new Set(opts.filter((o) => o.ok).map((o) => String(o.t)));
  return opts.filter((o) => (o.ok ? true : vus.has(String(o.t)) ? false : (vus.add(String(o.t)), true)));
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
const horner = (cs, x) => cs.reduce((a, c) => a * x + c, 0);
const dpoly = (cs) => cs.slice(0, -1).map((c, i) => c * (cs.length - 1 - i));
const racineEntiere = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n ? r : null; };
/** « a x + b » en TeX, a et b entiers non nuls (ou b nul) */
const lin = (a, b) => `${a === 1 ? "" : a === -1 ? "-" : a}x${b === 0 ? "" : b > 0 ? `+${b}` : `${b}`}`;
/** un facteur x − c, entre parenthèses sauf pour c = 0 (jamais (x) seul) */
const fac = (c) => (c === 0 ? "x" : `(${xmc(c)})`);
/** (x − c)^e, ou x^e pour c = 0 */
const pw = (c, e) => (c === 0 ? `x^{${e}}` : `(${xmc(c)})^{${e}}`);
/** s x + c pour s = ±1 */
const lin1 = (s, c) => (s === 1 ? (c === 0 ? "x" : c > 0 ? `x+${c}` : `x-${-c}`) : c === 0 ? "-x" : c > 0 ? `${c}-x` : `-${-c}-x`);
/** x − c, ou x + c */
const xmc = (c) => (c === 0 ? "x" : c > 0 ? `x-${c}` : `x+${-c}`);
const racine = (fn, a, b) => {
  let lo = a, hi = b;
  const flo = fn(lo);
  for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if ((fn(m) < 0) === (flo < 0)) lo = m; else hi = m; }
  return (lo + hi) / 2;
};

export const EXERCICES = [
  /* 1 — l'intervalle J : f continue et strictement monotone sur I, f⁻¹ est définie sur J = f(I) */
  {
    id: "rec-intervalle-j",
    titre: "L’intervalle de définition de la réciproque",
    niveau: 1,
    capacites: CAP_EX,
    erreurs: ["J recopié depuis I", "bornes de J rangées dans l’ordre de I", "borne atteinte prise pour ouverte", "limite prise pour valeur atteinte", "borne de I prise pour borne de J", "signe de f(0) perdu"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["affine", "affine", "carre", "homo", "inv"]);
        let f, fTex, I, J, sens, Jfaux = [], extra = null, calc = "";
        if (kind === "affine") {
          const a = h.pick([-4, -3, -2, 2, 3, 4]), b = h.int(-6, 6), p = h.int(-3, 2), q = p + h.int(2, 5);
          const ferme = h.int(0, 2) > 0;
          const fp = a * p + b, fq = a * q + b;
          fTex = lin(a, b); I = ferme ? `[${br(p)} ; ${q}]` : `[${br(p)} ; ${q}[`;
          sens = a > 0 ? "croissante" : "décroissante";
          const lo = Math.min(fp, fq), hi = Math.max(fp, fq);
          calc = `$f(${br(p)}) = ${fp}$ et $f(${q}) = ${fq}$.`;
          // leurre « bi » : f(p) juste, mais la borne q de I gardée à la place de f(q)
          if (fp === q) continue;
          const bi = ferme ? itv(Math.min(fp, q), false, Math.max(fp, q), false) : itv(Math.min(fp, q), fp > q, Math.max(fp, q), fp < q);
          if (bi === I) continue;
          if (ferme) { J = itv(lo, false, hi, false); Jfaux = [{ t: bi, e: "bi" }, { t: itv(lo, true, hi, true), e: "ouv" }]; }
          else { J = a > 0 ? itv(fp, false, fq, true) : itv(fq, true, fp, false); Jfaux = [{ t: a > 0 ? itv(fp, false, fq, false) : itv(fq, false, fp, false), e: "lim" }, { t: bi, e: "bi" }]; }
          Jfaux.push({ t: I, e: "rec" });
        } else if (kind === "carre") {
          const c = h.int(-4, 5), dec = h.int(0, 1) === 1;
          if (c === 0) continue;
          fTex = `x^{2}${c > 0 ? "+" : "-"}${Math.abs(c)}`; I = dec ? itv(-Infinity, true, 0, false) : "[0 ; +\\infty[";
          sens = dec ? "décroissante" : "croissante";
          J = itv(c, false, Infinity, true);
          calc = dec ? `$f(0) = ${c}$ et $f(x) \\to +\\infty$ quand $x \\to -\\infty$.` : `$f(0) = ${c}$ et $f(x) \\to +\\infty$ quand $x \\to +\\infty$.`;
          // leurres : borne ouverte, I recopié, et l’opposé de f(0) = c (le signe de c perdu)
          Jfaux = [{ t: itv(c, true, Infinity, true), e: "ouv" }, { t: I, e: "rec" }, { t: itv(-c, false, Infinity, true), e: "neg" }];
        } else if (kind === "homo") {
          const m = h.pick([0, 2, 3]), q = h.pick([2, 3, 5]), val = (q + m) / (q - 1);
          fTex = `\\dfrac{x${m === 0 ? "" : `+${m}`}}{x-1}`; I = `]1 ; ${q}]`; sens = "décroissante";
          J = itv(val, false, Infinity, true);
          calc = `$f(${q}) = ${nb(val)}$ et $f(x) \\to +\\infty$ quand $x \\to 1^{+}$.`;
          Jfaux = [{ t: itv(val, true, Infinity, true), e: "ouv" }, { t: I, e: "rec" }, { t: itv(1, false, Infinity, true), e: "bi" }];
        } else {
          const c = h.int(1, 5), a = h.pick([1, 2, 3]);
          fTex = `${c}-\\dfrac{${a === 1 ? 1 : a}}{x}`; I = "]0 ; +\\infty[";
          sens = "croissante";
          J = itv(-Infinity, true, c, true);
          calc = `$f(x) \\to -\\infty$ quand $x \\to 0^{+}$ et $f(x) \\to ${c}$ quand $x \\to +\\infty$.`;
          Jfaux = [{ t: itv(-Infinity, true, c, false), e: "lim" }, { t: itv(0, true, Infinity, true), e: "rec" }, { t: itv(-Infinity, true, 0, true), e: "ord" }];
        }
        const opts = sansDoublon([
          { t: `$${J}$`, ok: true },
          ...Jfaux.map((x) => ({
            t: `$${x.t}$`,
            fb: x.e === "rec" ? "Tu as recopié $I$ : $J$ est l’ensemble des valeurs de $f$, pas celui de ses antécédents." : x.e === "neg" ? "Tu as pris l’opposé de $f(0)$ : la borne de $J$ est la valeur de $f$ en $0$, avec son signe." : x.e === "ord" ? "Tu as rangé les bornes dans l’ordre de $I$, ou pris une autre borne : $J$ se lit sur les valeurs de $f$, du plus petit au plus grand." : x.e === "lim" ? "Tu as fermé une borne que $f$ n’atteint pas : $f$ tend vers cette valeur sans la prendre, la borne est ouverte." : x.e === "bi" ? "Tu as gardé une borne de $I$ comme borne de $J$ : ce n’est pas une valeur de $f$. $J$ se lit sur les valeurs de $f$, aux deux bouts de $I$." : "Tu as pris une valeur atteinte pour une borne ouverte : $f$ prend la valeur de sa borne fermée.",
            erreur: x.e === "rec" ? "J recopié depuis I" : x.e === "neg" ? "signe de f(0) perdu" : x.e === "ord" ? "bornes de J rangées dans l’ordre de I" : x.e === "lim" ? "limite prise pour valeur atteinte" : x.e === "bi" ? "borne de I prise pour borne de J" : "borne atteinte prise pour ouverte",
          })),
        ]);
        if (kind === "affine" && opts.length < 4) continue;
        if (opts.length < 3 || opts.some((o) => !o.ok && o.t === `$${I}$` && `$${J}$` === o.t)) continue;
        if (`$${J}$` === `$${I}$`) continue;
        return {
          enonce: `<p>Soit $f$ la fonction définie sur $I = ${I}$ par $f(x) = ${fTex}$. On admet que $f$ est continue et strictement ${sens} sur $I$.</p><p>Montrer que $f$ admet une fonction réciproque $f^{-1}$ définie sur un intervalle $J$ qu’on déterminera.</p>`,
          questions: [{ type: "qcm", q: "L’intervalle $J$ est :", sujet: "l’intervalle de définition de la réciproque", options: h.melange(opts) }],
          correction: [
            { t: `$f$ est continue et strictement ${sens} sur $I = ${I}$ : elle admet une fonction réciproque $f^{-1}$ définie sur $J = f(I)$.` },
            { t: `$f$ est ${sens} : les bornes de $J$ sont les valeurs de $f$ aux bornes de $I$ (ou les limites), dans l’ordre des valeurs. ${calc}` },
            { tex: `J = ${J}`, r: "$J$ se calcule, il ne se recopie pas." },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 2 — l'expression de f⁻¹ (SM) */
  {
    id: "rec-expression",
    titre: "Trouver l’expression de la réciproque",
    niveau: 2,
    filieres: ["SM"],
    capacites: CAP_IN,
    erreurs: ["f⁻¹ confondue avec 1/f", "mauvaise branche de la racine", "signes changés", "domaine I recopié", "multiplié au lieu de diviser", "bornes de J mal calculées"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["affine", "carre", "carre", "racine"]);
        let fTex, I, J, bon, faux, domJ, resol = [], dom3;
        if (kind === "affine") {
          const a = h.pick([-3, -2, 2, 3, 4]), b = h.pick([-5, -3, -2, 2, 3, 5]);
          fTex = lin(a, b); I = "\\mathbb{R}"; domJ = "\\mathbb{R}";
          const rap = (s1, c1) => (a > 0 ? `\\dfrac{${lin1(1, c1)}}{${a}}` : `\\dfrac{${lin1(-1, -c1)}}{${-a}}`);
          bon = rap(1, -b);
          resol = [{ tex: `y = ${fTex} \\iff ${a}x = y${b < 0 ? `+${-b}` : `-${b}`} \\iff x = ${a > 0 ? `\\dfrac{y${b < 0 ? `+${-b}` : `-${b}`}}{${a}}` : `\\dfrac{${b}-y}{${-a}}`}`, r: `On défait $${b > 0 ? "+" : "-"} ${Math.abs(b)}$ puis la multiplication par $${a}$.` }];
          faux = [
            { t: `\\dfrac{1}{${lin(a, b)}}`, e: "inv" },
            { t: rap(1, b), e: "sig" },
            { t: `${a}x${b < 0 ? `+${-b}` : `-${b}`}`, e: "mul" },
          ];
        } else if (kind === "carre") {
          const c = h.pick([-3, -2, -1, 1, 2, 3, 4]), dec = h.int(0, 1) === 1;
          fTex = `x^{2}${c > 0 ? "+" : "-"}${Math.abs(c)}`; I = dec ? itv(-Infinity, true, 0, false) : "[0 ; +\\infty[";
          domJ = itv(c, false, Infinity, true);
          dom3 = itv(-c, false, Infinity, true);
          resol = [{ tex: `y = x^{2}${c > 0 ? "+" : "-"}${Math.abs(c)} \\iff x^{2} = y${c > 0 ? "-" : "+"}${Math.abs(c)}` }, { tex: `x = ${dec ? "-" : ""}\\sqrt{y${c > 0 ? "-" : "+"}${Math.abs(c)}}`, r: dec ? `$x \\leq 0$ car $x \\in I = ${I}$ : on garde la racine négative.` : "$x \\geq 0$ car $x \\in I = [0 \\, ; +\\infty[$ : on garde la racine positive." }];
          const r = `\\sqrt{x${c > 0 ? "-" : "+"}${Math.abs(c)}}`, rs = `\\sqrt{x${c > 0 ? "+" : "-"}${Math.abs(c)}}`;
          bon = dec ? `-${r}` : r;
          faux = [
            { t: dec ? r : `-${r}`, e: "br" },
            { t: `\\dfrac{1}{x^{2}${c > 0 ? "+" : "-"}${Math.abs(c)}}`, e: "inv" },
            { t: dec ? rs : `-${rs}`, e: "brsig" },
          ];
        } else {
          const k = h.int(1, 5);
          fTex = `\\sqrt{x+${k}}`; I = `[-${k} ; +\\infty[`; domJ = "[0 ; +\\infty[";
          bon = `x^{2}-${k}`;
          dom3 = itv(-Infinity, true, 0, false);
          resol = [{ tex: `y = \\sqrt{x+${k}} \\iff y^{2} = x+${k} \\iff x = y^{2}-${k}`, r: "avec $y \\geq 0$." }];
          faux = [
            { t: `x^{2}+${k}`, e: "sig" },
            { t: `\\dfrac{1}{\\sqrt{x+${k}}}`, e: "inv" },
            { t: `\\sqrt{x^{2}-${k}}`, e: "sig" },
          ];
        }
        const fb = { mul: "Tu as multiplié par $a$ au lieu de diviser : pour défaire $ax$, on divise par $a$.", inv: "Tu as pris l’inverse de $f(x)$ : $f^{-1}$ n’est pas $1/f$. Le $-1$ est une notation, pas un exposant.", br: "Tu as gardé la mauvaise branche : $f^{-1}$ prend ses valeurs dans $I$, et le signe de la racine est celui de $I$.", brsig: "Tu as cumulé deux erreurs : la racine a le signe de $I$, et le signe sous la racine vient de l’opération défaite dans l’ordre inverse.", sig: "Tu as changé un signe en résolvant : on isole $x$ dans $y = f(x)$ en défaisant les opérations dans l’ordre inverse." };
        const er = { mul: "multiplié au lieu de diviser", inv: "f⁻¹ confondue avec 1/f", br: "mauvaise branche de la racine", brsig: "mauvaise branche de la racine", sig: "signes changés" };
        const opts = sansDoublon([{ t: `$${bon}$`, ok: true }, ...faux.map((x) => ({ t: `$${x.t}$`, fb: fb[x.e], erreur: er[x.e] }))]);
        if (opts.length < 3) continue;
        const dopts = sansDoublon([
          { t: `$${domJ}$`, ok: true },
          { t: `$${I}$`, fb: "Tu as recopié $I$ : $f^{-1}$ est définie sur $J = f(I)$, l’ensemble des valeurs de $f$.", erreur: "domaine I recopié" },
          { t: `$${kind === "affine" ? "[0 ; +\\infty[" : dom3}$`, fb: "Cet intervalle n’est pas celui des valeurs de $f$ : calcule $f$ aux bornes de $I$.", erreur: "bornes de J mal calculées" },
        ]);
        if (dopts.length < 3 || (kind === "affine")) { if (kind !== "affine" || dopts.length < 2) continue; }
        return {
          enonce: `<p>Soit $f$ la fonction définie sur $I = ${I}$ par $f(x) = ${fTex}$, continue et strictement monotone sur $I$.</p>`,
          questions: [
            { type: "qcm", q: "Pour $x$ dans $J = f(I)$, $f^{-1}(x) = $", sujet: "l’expression de la réciproque", options: h.melange(opts) },
            ...(kind === "affine" ? [] : [{ type: "qcm", q: "$f^{-1}$ est définie sur :", sujet: "l’intervalle de définition de la réciproque", options: h.melange(dopts) }]),
          ],
          correction: [
            ...(resol.length ? resol : [{ tex: `y = ${fTex}`, r: "On résout en $x$ : $x = f^{-1}(y)$, puis on renomme la variable." }]),
            { tex: `f^{-1}(x) = ${bon}`, r: "$f^{-1}$ n’est pas $1/f$." },
            ...(kind === "affine" ? [] : [{ t: `$f^{-1}$ est définie sur $J = f(I) = ${domJ}$.` }]),
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 3 — (f⁻¹)′(b) : la formule, et la tangente verticale */
  {
    id: "rec-derivee-point",
    titre: "La dérivée de la réciproque en un point",
    niveau: 2,
    capacites: CAP_DE,
    erreurs: ["1/f′(b) au lieu de 1/f′(a)", "signe perdu", "dérivable alors que f′(a) = 0", "tangente de f gardée pour f⁻¹"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const vert = h.int(0, 3) === 0;
        let cs, a;
        if (vert) {
          const m = h.int(-2, 3), n = h.int(-3, 3);
          cs = [1, -3 * m, 3 * m * m, -(m ** 3) + n]; // (x − m)³ + n
          a = m;
        } else if (h.int(0, 1)) {
          const p = h.int(1, 4);
          cs = [1, 0, p, h.int(-3, 3)]; // x³ + px + q
          a = h.pick([-2, -1, 1, 2, 3]);
        } else {
          const m = h.int(-2, 2), n = h.int(-3, 3);
          cs = [1, -3 * m, 3 * m * m, -(m ** 3) + n]; // (x − m)³ + n, a hors de m
          a = m + h.pick([-2, -1, 1, 2]);
        }
        const f = (x) => horner(cs, x), fp = (x) => horner(dpoly(cs), x);
        const b = f(a), fa = fp(a), fb2 = fp(b);
        if (a === b || Math.abs(b) > 90) continue;
        if (vert) {
          if (Math.abs(fb2) < 1e-9) continue;
        } else if (fa === 0 || fb2 === 0 || Math.abs(fa) === Math.abs(fb2) || Math.abs(fa) > 60 || Math.abs(fb2) > 400) continue;
        const fTex = poly(cs);
        const enonce = `<p>Soit $f(x) = ${fTex}$, continue et strictement croissante sur $\\mathbb{R}$ : elle admet une fonction réciproque définie sur $\\mathbb{R}$. On a $f(${a}) = ${b}$.</p>`;
        const inv = (v) => `\\dfrac{1}{${v}}`;
        let opts, corr;
        if (vert) {
          opts = sansDoublon([
            { t: `$f^{-1}$ n’est pas dérivable en $${b}$ : tangente verticale`, ok: true },
            { t: `$f^{-1}$ n’est pas dérivable en $${b}$ : tangente horizontale`, fb: "Tu as gardé la tangente de $f$. Le miroir échange avancer et monter : l’horizontale de $f$ devient verticale. Et une tangente horizontale donnerait une dérivée nulle, donc une fonction dérivable.", erreur: "tangente de f gardée pour f⁻¹" },
            { t: `$(f^{-1})'(${b}) = ${inv(fb2)}$`, fb: `Tu as dérivé $f$ au point d’arrivée $${b}$ : la formule demande $f'(f^{-1}(${b})) = f'(${a})$.`, erreur: "1/f′(b) au lieu de 1/f′(a)" },
            { t: `$f^{-1}$ est dérivable en $${b}$ : $f$ est dérivable en $${a}$`, fb: `Tu as oublié de vérifier que $f'(${a}) \\neq 0$ : ici $f'(${a}) = 0$, donc $f^{-1}$ n’est pas dérivable en $${b}$.`, erreur: "dérivable alors que f′(a) = 0" },
          ]);
          corr = [{ tex: `f'(x) = ${poly(dpoly(cs))}`, r: "On dérive $f$." }, { tex: `f'(${a}) = 0`, r: `$f^{-1}(${b}) = ${a}$ : on dérive en $${a}$, pas en $${b}$.` }, { t: `$f'(${a}) = 0$ : $f^{-1}$ n’est pas dérivable en $${b}$, sa courbe y a une tangente verticale.` }];
        } else {
          opts = sansDoublon([
            { t: `$${nb(1 / fa)}$`, ok: true },
            { t: `$${nb(1 / fb2)}$`, fb: `Tu as dérivé $f$ au point d’arrivée $${b}$ : $f'(${b}) = ${fb2}$. La formule demande $f'(f^{-1}(${b})) = f'(${a})$.`, erreur: "1/f′(b) au lieu de 1/f′(a)" },
            { t: `$${fb2}$`, fb: `Tu as dérivé $f$ au point d’arrivée $${b}$ et oublié l’inverse : la formule demande $\\dfrac{1}{f'(${a})}$, avec $f'(${a}) = ${fa}$.`, erreur: "1/f′(b) au lieu de 1/f′(a)" },
            { t: `$${nb(-1 / fa)}$`, fb: `Tu as perdu un signe : $f'(${a})$ et $(f^{-1})'(${b})$ ont le même signe.`, erreur: "signe perdu" },
          ]);
          corr = [{ tex: `f'(x) = ${poly(dpoly(cs))}`, r: "On dérive $f$." }, { tex: `f^{-1}(${b}) = ${a}, \\quad f'(${a}) = ${fa}`, r: `On dérive $f$ en $${a}$ = $f^{-1}(${b})$, pas en $${b}$.` }, { tex: `(f^{-1})'(${b}) = \\dfrac{1}{f'(${a})} = ${nb(1 / fa)}`, r: "la formule de la dérivée de la réciproque" }];
        }
        if (opts.length < 3) continue;
        const qs = [];
        if (!vert) {
          qs.push({
            type: "qcm", q: `Vérifier que $f^{-1}$ est dérivable en $${b}$ : quelle condition faut-il contrôler ?`, sujet: "la condition de dérivabilité de la réciproque",
            options: h.melange(sansDoublon([
              { t: `$f'(${a}) \\neq 0$`, ok: true },
              { t: `$f'(${b}) \\neq 0$`, fb: `Tu as contrôlé la dérivée au point d’arrivée $${b}$ : c’est $f'(f^{-1}(${b})) = f'(${a})$ qui doit être non nulle.`, erreur: "1/f′(b) au lieu de 1/f′(a)" },
              { t: `$f'(${b})$ existe`, fb: `Tu as regardé le point d’arrivée $${b}$ et seulement l’existence de la dérivée : la condition porte sur $f'(f^{-1}(${b})) = f'(${a})$, qui doit être non nulle (sinon tangente verticale).`, erreur: "1/f′(b) au lieu de 1/f′(a)" },
            ])),
          });
        }
        qs.push({ type: "qcm", q: `Calculer $(f^{-1})'(${b})$ (remarquer que $f^{-1}(${b}) = ${a}$).`, sujet: "la dérivée de la réciproque en un point", options: h.melange(opts) });
        return { enonce, questions: qs, correction: corr };
      }
      throw new Error(ECHEC);
    },
  },

  /* 4 — la courbe de f⁻¹ : ce que devient un élément de la courbe de f */
  {
    id: "rec-courbe",
    titre: "La courbe de la réciproque",
    niveau: 1,
    capacites: CAP_CO,
    erreurs: ["mauvaise symétrie", "pente gardée", "signe de la pente changé", "tangente horizontale gardée", "asymptote gardée", "sens de variation renversé"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["point", "pente", "horiz", "asyh", "asyv", "oblique"]);
        const a = h.pick([-3, -2, -1, 1, 2, 3, 4]), b = h.pick([-4, -3, -2, -1, 1, 2, 3, 5]);
        if (a === b) continue;
        let croit = h.int(0, 1) === 1;
        let enonce, q, ok, faux, specif = "";
        if (kind === "point") {
          enonce = `<p>La courbe de $f$ passe par le point $A(${a} \\, ; ${b})$. $f$ est continue et strictement monotone sur $\\mathbb{R}$.</p>`;
          q = "Quel point est sur la courbe de $f^{-1}$ ?";
          specif = `$A(${a} \\, ; ${b})$ devient $(${b} \\, ; ${a})$.`;
          ok = `$(${b} \\, ; ${a})$`;
          faux = [{ t: `$(${-a} \\, ; ${-b})$`, fb: "Tu as pris le symétrique par rapport à l’origine : la symétrie qui échange $x$ et $y$ est celle par rapport à la droite $y = x$.", erreur: "mauvaise symétrie" }, { t: `$(${a} \\, ; ${-b})$`, fb: "Tu as pris le symétrique par rapport à l’axe des abscisses : la courbe de $f^{-1}$ échange les coordonnées.", erreur: "mauvaise symétrie" }, { t: `$(${-b} \\, ; ${-a})$`, fb: "Tu as échangé les coordonnées mais changé leurs signes : le reflet dans $y = x$ ne change pas les signes.", erreur: "mauvaise symétrie" }];
        } else if (kind === "pente") {
          const m = h.pick([-3, -2, 2, 3, -0.5, 0.5]), mi = 1 / m;
          croit = m > 0;
          enonce = `<p>La courbe de $f$ passe par $A(${a} \\, ; ${b})$ et y admet une tangente de pente $${nb(m)}$. $f$ est continue et strictement monotone sur $\\mathbb{R}$, dérivable en $${a}$.</p>`;
          q = `La courbe de $f^{-1}$ admet au point $(${b} \\, ; ${a})$ une tangente de pente :`;
          ok = `$${nb(mi)}$`;
          specif = `$A(${a} \\, ; ${b})$ devient $(${b} \\, ; ${a})$, et la pente $m = ${nb(m)}$ devient $1/m = ${nb(mi)}$.`;
          faux = [{ t: `$${nb(m)}$`, fb: "Tu as gardé la pente : le miroir échange avancer et monter, une pente $m$ devient $1/m$.", erreur: "pente gardée" }, { t: `$${nb(-m)}$`, fb: "Tu as changé le signe : la symétrie dans $y = x$ ne renverse pas le sens de la tangente, elle inverse la pente.", erreur: "signe de la pente changé" }, { t: `$${nb(-mi)}$`, fb: "Tu as inversé la pente mais perdu son signe : $m$ et $1/m$ ont le même signe.", erreur: "signe de la pente changé" }];
        } else if (kind === "horiz") {
          enonce = `<p>La courbe de $f$ admet au point $A(${a} \\, ; ${b})$ une tangente horizontale. $f$ est continue et strictement monotone sur $\\mathbb{R}$.</p>`;
          q = `La courbe de $f^{-1}$ admet au point $(${b} \\, ; ${a})$ :`;
          ok = `une tangente verticale, d’équation $x = ${b}$`;
          specif = `La tangente horizontale en $A(${a} \\, ; ${b})$ devient la tangente verticale $x = ${b}$ en $(${b} \\, ; ${a})$.`;
          faux = [{ t: `une tangente horizontale, d’équation $y = ${a}$`, fb: "Tu as gardé la tangente : le miroir échange avancer et monter, une horizontale devient verticale.", erreur: "tangente horizontale gardée" }, { t: `une tangente horizontale, d’équation $y = ${b}$`, fb: "Tu as gardé la direction de la tangente et pris la mauvaise valeur : une horizontale devient verticale.", erreur: "tangente horizontale gardée" }, { t: `une tangente verticale, d’équation $x = ${a}$`, fb: `La tangente est verticale, mais elle passe par le point $(${b} \\, ; ${a})$ : son équation est $x = ${b}$.`, erreur: "mauvaise symétrie" }];
        } else if (kind === "asyh") {
          enonce = `<p>La courbe de $f$ admet la droite d’équation $y = ${b}$ pour asymptote en $+\\infty$. $f$ est continue et strictement croissante sur $\\mathbb{R}$.</p>`;
          q = "La courbe de $f^{-1}$ admet pour asymptote :";
          ok = `la droite verticale d’équation $x = ${b}$`;
          specif = `L’asymptote $y = ${b}$ devient l’asymptote $x = ${b}$.`;
          faux = [{ t: `la droite horizontale d’équation $y = ${b}$`, fb: "Tu as gardé l’asymptote : le miroir échange les rôles de $x$ et $y$, une horizontale devient verticale.", erreur: "asymptote gardée" }, { t: `la droite verticale d’équation $x = ${-b}$`, fb: "Tu as changé le signe de la valeur : la symétrie dans $y = x$ échange $x$ et $y$, sans les opposer.", erreur: "mauvaise symétrie" }, { t: `la droite horizontale d’équation $y = ${-b}$`, fb: "Tu as gardé la direction et changé le signe : le miroir rend l’asymptote verticale, d’équation $x = " + b + "$.", erreur: "asymptote gardée" }];
        } else if (kind === "asyv") {
          enonce = `<p>La courbe de $f$ admet la droite d’équation $x = ${a}$ pour asymptote verticale. $f$ est continue et strictement décroissante sur $]${br(a)} ; +\\infty[$.</p>`;
          q = "La courbe de $f^{-1}$ admet pour asymptote :";
          ok = `la droite horizontale d’équation $y = ${a}$`;
          specif = `L’asymptote $x = ${a}$ devient l’asymptote $y = ${a}$.`;
          faux = [{ t: `la droite verticale d’équation $x = ${a}$`, fb: "Tu as gardé l’asymptote : le miroir rend une verticale horizontale.", erreur: "asymptote gardée" }, { t: `la droite horizontale d’équation $y = ${-a}$`, fb: "Tu as changé le signe de la valeur : la symétrie dans $y = x$ échange $x$ et $y$, sans les opposer.", erreur: "mauvaise symétrie" }, { t: `la droite verticale d’équation $x = ${-a}$`, fb: "Tu as changé le signe et gardé la direction : le miroir rend l’asymptote horizontale, d’équation $y = " + a + "$.", erreur: "asymptote gardée" }];
        } else {
          const c = h.pick([-3, -2, -1, 1, 2, 3, 4]);
          enonce = `<p>La droite $(\\Delta)$ d’équation $y = -x${c > 0 ? "+" : "-"}${Math.abs(c)}$ est asymptote à la courbe de $f$ au voisinage de $-\\infty$. $f$ est continue et strictement décroissante sur $\\mathbb{R}$.</p>`;
          q = "La courbe de $f^{-1}$ admet pour asymptote :";
          const eq = `y = -x${c > 0 ? "+" : "-"}${Math.abs(c)}`;
          // quatre droites de même patron : la pente (±1) et le signe du terme constant se croisent
          const dr = (sx, sc) => `la droite d’équation $y = ${sx > 0 ? "" : "-"}x${sc * c > 0 ? "+" : "-"}${Math.abs(c)}$`;
          ok = dr(-1, 1);
          faux = [{ t: dr(-1, -1), fb: "Tu as changé le signe du terme constant : la droite perpendiculaire à $y = x$ est sa propre symétrique, elle ne bouge pas.", erreur: "mauvaise symétrie" }, { t: dr(1, 1), fb: "Tu as pris une droite de pente $1$ : $(\\Delta)$ est de pente $-1$, et la symétrie dans $y = x$ la laisse en place.", erreur: "mauvaise symétrie" }, { t: dr(1, -1), fb: "Tu as pris une droite de pente $1$ et changé le signe du terme constant : $(\\Delta)$ est de pente $-1$, et sa symétrique est elle-même.", erreur: "mauvaise symétrie" }];
          specif = `$(\\Delta)$ est de pente $-1$ : elle est perpendiculaire à $y = x$, donc sa propre symétrique. Comme $f$ est décroissante, l’asymptote de $f^{-1}$ en $+\\infty$ est $(\\Delta)$ : $${eq}$.`;
        }
        const sens = croit ? "croissante" : "décroissante";
        const opts = sansDoublon([{ t: ok, ok: true, ...(ok.startsWith("$") ? {} : {}) }, ...faux]);
        if (opts.length < 3) continue;
        const qs = [{ type: "qcm", q, sujet: "ce que devient un élément de la courbe dans le miroir", options: h.melange(opts) }];
        if (kind === "point" || kind === "pente") {
          qs.push({
            type: "qcm", q: `$f$ est strictement ${sens} sur $\\mathbb{R}$. Alors $f^{-1}$ est strictement :`, sujet: "le sens de variation de la réciproque",
            options: h.melange([
              { t: sens === "croissante" ? "croissante, comme $f$" : "décroissante, comme $f$", ok: true },
              { t: sens === "croissante" ? "décroissante : le miroir renverse le sens" : "croissante : le miroir renverse le sens", fb: "Tu as cru que le miroir renverse le sens. La symétrie échange $x$ et $y$ sans retourner la montée : $f^{-1}$ a le sens de variation de $f$.", erreur: "sens de variation renversé" },
              { t: sens === "croissante" ? "décroissante, comme $1/f$" : "croissante, comme $1/f$", fb: "Tu as confondu $f^{-1}$ et $1/f$. La réciproque a le sens de variation de $f$.", erreur: "sens de variation renversé" },
            ]),
          });
        }
        return {
          enonce, questions: qs,
          correction: [
            { t: "La courbe de $f^{-1}$ est la symétrique de celle de $f$ par rapport à la première bissectrice, la droite d’équation $y = x$." },
            { t: "On échange $x$ et $y$ : un point $(a \\, ; b)$ devient $(b \\, ; a)$, une pente $m$ devient $1/m$, une horizontale devient une verticale." },
            { t: specif },
            ...(kind === "point" || kind === "pente" ? [{ t: `$f$ est strictement ${sens} : $f^{-1}$ a le même sens de variation, elle est strictement ${sens}.` }] : []),
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 5 — un problème de bac : f′ nulle à la borne, J, le départ de la courbe, (g⁻¹)′(b) */
  {
    id: "rec-probleme",
    titre: "Un problème : la réciproque d’une restriction",
    niveau: 3,
    capacites: CAP_CO,
    erreurs: ["J recopié depuis I", "borne atteinte prise pour ouverte", "1/g′(b) au lieu de 1/g′(a)", "tangente horizontale gardée", "mauvaise symétrie"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["carre", "cube"]);
        let g, gp, gTex, gpTex, p, r;
        if (kind === "carre") {
          p = h.int(0, 3); r = h.pick([-4, -3, -2, -1, 1, 2, 3]);
          g = (x) => (x - p) ** 2 + r; gp = (x) => 2 * (x - p);
          gTex = `${pw(p, 2)}${r > 0 ? "+" : "-"}${Math.abs(r)}`; gpTex = `2${fac(p)}`;
        } else {
          p = h.int(0, 3); r = h.pick([-4, -3, -2, -1, 1, 2, 3]);
          g = (x) => (x - p) ** 3 + 3 * (x - p) ** 2 + r; gp = (x) => 3 * (x - p) ** 2 + 6 * (x - p);
          // g′(x) = 3(x − p)(x − p + 2) : nulle en p et en p − 2
          gTex = `${pw(p, 3)}+3${pw(p, 2)}${r > 0 ? "+" : "-"}${Math.abs(r)}`; gpTex = `3${fac(p)}${fac(p - 2)}`;
        }
        const a = p + h.pick([1, 2, 3]), b = g(a), ga = gp(a);
        if (Math.abs(b) > 80 || a === b || ga === 0 || Math.abs(ga) > 80) continue;
        const gb = gp(b);
        if (b < p || gb === 0 || Math.abs(1 / ga) === Math.abs(1 / gb)) continue;
        const gp0 = g(p);
        if (gp0 === p) continue;
        const I = `[${p} ; +\\infty[`;
        const J = `[${gp0} ; +\\infty[`;
        const q1 = {
          type: "qcm", q: "Pour montrer que $g$ admet une réciproque définie sur un intervalle $J$ :", sujet: "l’existence de la réciproque et son intervalle",
          options: h.melange(sansDoublon([
            { t: `$g$ est continue et strictement croissante sur $${I}$, donc $J = ${J}$`, ok: true },
            { t: `$g$ est continue et strictement croissante sur $${I}$, donc $J = ]${gp0} ; +\\infty[$`, fb: `Tu as pris une valeur atteinte pour une borne ouverte : $g(${p}) = ${gp0}$ est bien prise, la borne est fermée.`, erreur: "borne atteinte prise pour ouverte" },
            { t: `$g$ est continue et strictement croissante sur $${I}$, donc $J = ]${p} ; +\\infty[$`, fb: `Tu as repris la borne de $I$ : $J$ est l’ensemble des valeurs de $g$, il commence en $g(${p}) = ${gp0}$, valeur atteinte.`, erreur: "J recopié depuis I" },
          ])),
        };
        const q2 = {
          type: "qcm", q: "La courbe de $g^{-1}$ commence :", sujet: "le départ de la courbe de la réciproque",
          options: h.melange(sansDoublon([
            { t: `au point d’ordonnée $${p}$, avec une tangente verticale`, ok: true },
            { t: `au point d’ordonnée $${p}$, avec une tangente horizontale`, fb: "Tu as gardé la tangente de $g$ : le miroir échange avancer et monter, l’horizontale devient verticale.", erreur: "tangente horizontale gardée" },
            { t: `au point d’abscisse $${p}$, avec une tangente horizontale`, fb: `Tu as recopié le départ de la courbe de $g$ : le miroir échange les coordonnées, la courbe de $g^{-1}$ commence au point $(${gp0} \\, ; ${p})$, d’ordonnée $${p}$, avec une tangente verticale.`, erreur: "mauvaise symétrie" },
          ])),
        };
        const q3 = {
          type: "qcm", q: `Calculer $(g^{-1})'(${b})$ (remarquer que $g^{-1}(${b}) = ${a}$).`, sujet: "la dérivée de la réciproque en un point",
          options: h.melange(sansDoublon([
            { t: `$${nb(1 / ga)}$`, ok: true },
            { t: `$${nb(1 / gb)}$`, fb: `Tu as dérivé $g$ au point d’arrivée $${b}$ : $g'(${b}) = ${gb}$. La formule demande $g'(${a}) = ${ga}$.`, erreur: "1/g′(b) au lieu de 1/g′(a)" },
            { t: `$${gb}$`, fb: `Tu as dérivé $g$ au point d’arrivée $${b}$ et oublié l’inverse : la formule demande $\\dfrac{1}{g'(${a})}$, avec $g'(${a}) = ${ga}$.`, erreur: "1/g′(b) au lieu de 1/g′(a)" },
          ])),
        };
        return {
          enonce: `<p>Soit $g$ la fonction définie sur $${I}$ par $g(x) = ${gTex}$, avec $g'(x) = ${gpTex}$.</p><p>On donne $g'(x) > 0$ pour $x > ${p}$, $g'(${p}) = 0$, et $\\lim_{x \\to +\\infty} g(x) = +\\infty$.</p>`,
          questions: [q1, q2, q3],
          correction: [
            { t: `$g$ est continue sur $${I}$, strictement croissante ($g' > 0$ sauf en $${p}$) : elle admet une réciproque définie sur $J = g(${I}) = ${J}$.` },
            { tex: `g(${p}) = ${gp0}, \\quad g'(${p}) = 0`, r: `Le point $(${p} \\, ; ${gp0})$ devient $(${gp0} \\, ; ${p})$, et la tangente horizontale devient verticale.` },
            { tex: `(g^{-1})'(${b}) = \\dfrac{1}{g'(${a})} = ${nb(1 / ga)}`, r: `$g^{-1}(${b}) = ${a}$ : on dérive $g$ en $${a}$.` },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 6 — Rolle : les hypothèses (SM) */
  {
    id: "rolle-hypotheses",
    titre: "Le théorème de Rolle s’applique-t-il ?",
    niveau: 1,
    filieres: ["SM"],
    capacites: CAP_RO,
    erreurs: ["Rolle sans la dérivabilité", "Rolle refusé car f(a) = 0", "dérivabilité d’un polynôme mise en doute", "c pris au milieu", "Rolle sans f(a) = f(b)"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["poly", "poly0", "abs", "diff"]);
        const a = h.int(-3, 1), b = a + 2 * h.int(1, 3), mil = (a + b) / 2;
        const I = `[${br(a)} ; ${br(b)}]`, Io = `${br(a)} ; ${br(b)}`;
        let valeurs = "";
        const CONC = `il existe $c \\in \\, ]${Io}[$ tel que $f'(c) = 0$`;
        let fTex, ok, faux;
        if (kind === "poly" || kind === "poly0") {
          const s = h.pick([b + 1, b + 2, a - 1, a - 2]);
          const cs = kind === "poly0" ? [1, -(a + b + s), a * b + a * s + b * s, -a * b * s] : [1, -(a + b + s), a * b + a * s + b * s, -a * b * s - 0];
          const f = kind === "poly0" ? (x) => (x - a) * (x - b) * (x - s) : (x) => (x - a) * (x - b) * (x - s) + 0;
          void cs; void f;
          const k = kind === "poly0" ? 0 : h.pick([-3, -2, 2, 3, 5]);
          fTex = `${fac(a)}${fac(b)}${fac(s)}${k === 0 ? "" : k > 0 ? `+${k}` : `${k}`}`;
          const ff = (x) => (x - a) * (x - b) * (x - s) + k, fpp = (x) => 3 * x * x - 2 * (a + b + s) * x + (a * b + a * s + b * s);
          if (Math.abs(fpp(mil)) < 0.3) continue;
          valeurs = `$f(${br(a)}) = f(${br(b)}) = ${k}$.`;
          ok = `Rolle s’applique : ${CONC}`;
          faux = [{ t: `$f'(${nb(mil)}) = 0$ : la dérivée s’annule au milieu de $${I}$`, fb: `Tu as placé $c$ au milieu : Rolle donne l’existence d’un $c$, pas sa place. Ici $f'(${nb(mil)}) = ${nb(fpp(mil))} \\neq 0$.`, erreur: "c pris au milieu" }];
          if (kind === "poly0") faux.push({ t: `Rolle ne s’applique pas : $f(${br(a)}) = 0$ et $f(${b}) = 0$`, fb: "Tu as cru qu’une valeur nulle empêche Rolle. Il demande seulement $f(a) = f(b)$ : ici les deux valent $0$, et c’est exactement ce qu’il faut.", erreur: "Rolle refusé car f(a) = 0" });
          else faux.push({ t: `Rolle ne s’applique pas : $f(${br(a)}) = f(${b}) = ${k}$ n’est pas nul`, fb: "Tu as cru que les valeurs aux bornes doivent être nulles. Rolle demande seulement $f(a) = f(b)$, quelle que soit la valeur commune.", erreur: "Rolle refusé car f(a) = 0" });
          faux.push({ t: `Rolle ne s’applique pas : $f$ n’est pas dérivable sur $]${Io}[$`, fb: "Un polynôme est dérivable sur $\\mathbb{R}$ : toutes les hypothèses sont réunies.", erreur: "dérivabilité d’un polynôme mise en doute" });
          void ff;
        } else if (kind === "abs") {
          const m = mil + h.pick([0, 0]);
          fTex = `|x${m === 0 ? "" : m > 0 ? `-${m}` : `+${-m}`}|`;
          ok = `Rolle ne s’applique pas : $f$ n’est pas dérivable en $${nb(m)}$`;
          faux = [{ t: CONC, fb: `Tu as appliqué Rolle sans la dérivabilité : $f$ n’est pas dérivable en $${nb(m)}$, où ses demi-tangentes ont pour pentes $-1$ et $1$.`, erreur: "Rolle sans la dérivabilité" }, { t: `$f'(${nb(m)}) = 0$ : la dérivée s’annule au creux du V`, fb: `Au creux, il y a deux demi-tangentes de pentes $-1$ et $1$ : aucune n’est horizontale, et $f'(${nb(m)})$ n’existe pas.`, erreur: "c pris au milieu" }, { t: `Rolle ne s’applique pas : $f(${br(a)}) \\neq f(${b})$`, fb: `Tu as mal lu les valeurs : $f(${br(a)}) = f(${b})$. Ce qui manque est la dérivabilité en $${nb(m)}$.`, erreur: "Rolle sans f(a) = f(b)" }];
        } else {
          const cs = [1, h.pick([-2, -1, 1, 2]), h.pick([-3, 0, 3]), h.int(-2, 2)];
          const f = (x) => horner(cs, x);
          const fa = f(a), fb = f(b);
          if (fa === fb) continue;
          if (Math.abs(horner(dpoly(cs), mil)) < 1e-9) continue;
          valeurs = `$f(${br(a)}) = ${fa}$ et $f(${b}) = ${fb}$.`;
          fTex = poly(cs);
          ok = `Rolle ne s’applique pas : $f(${br(a)}) \\neq f(${b})$`;
          faux = [{ t: `Rolle s’applique : ${CONC}`, fb: `Tu as appliqué Rolle sans vérifier $f(a) = f(b)$ : ici $f(${br(a)}) = ${fa}$ et $f(${b}) = ${fb}$ diffèrent.`, erreur: "Rolle sans f(a) = f(b)" }, { t: `$f'(${nb(mil)}) = 0$ : la dérivée s’annule au milieu de $${I}$`, fb: "Tu as placé $c$ au milieu, sans même vérifier les hypothèses : $f(a) \\neq f(b)$, Rolle ne s’applique pas.", erreur: "c pris au milieu" }, { t: `Rolle ne s’applique pas : $f$ n’est pas dérivable sur $]${Io}[$`, fb: "Un polynôme est dérivable sur $\\mathbb{R}$ : c’est la valeur aux bornes qui manque.", erreur: "dérivabilité d’un polynôme mise en doute" }];
        }
        const opts = sansDoublon([{ t: ok.startsWith("on ") || ok.startsWith("Rolle") ? ok : ok, ok: true }, ...faux]);
        if (opts.length < 3) continue;
        const frm = (o) => ({ ...o, t: o.t.startsWith("il existe") ? `$f$ vérifie la conclusion : ${o.t}` : o.t });
        return {
          enonce: `<p>Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = ${fTex}$. On considère l’intervalle $${I}$.</p>`,
          questions: [{ type: "qcm", q: "Que peut-on affirmer sur $]" + Io + "[$ ?", sujet: "les hypothèses du théorème de Rolle", options: h.melange(opts.map(frm)) }],
          correction: [
            { t: "Le théorème de Rolle demande trois hypothèses : $f$ continue sur $[a \\, ; b]$, dérivable sur $]a \\, ; b[$, et $f(a) = f(b)$." },
            { t: kind === "abs" ? `$f$ n’est pas dérivable en $${nb(mil)}$, qui est dans $]${Io}[$ : on ne peut pas conclure.` : kind === "diff" ? `Ici ${valeurs} Elles diffèrent : on ne peut pas conclure avec Rolle.` : `Les trois hypothèses sont vérifiées (${valeurs}) : il existe $c \\in \\, ]${Io}[$ tel que $f'(c) = 0$. Le théorème ne dit pas où est $c$.` },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 7 — Rolle à f′, puis le théorème des accroissements finis à f″ (SM, forme 2019 N) */
  {
    id: "rolle-derivees",
    titre: "Rolle et accroissements finis sur les dérivées",
    niveau: 2,
    filieres: ["SM"],
    capacites: CAP_RO,
    erreurs: ["Rolle appliqué à f au lieu de f′", "Rolle au lieu du théorème des accroissements finis", "c remplacé par x₀", "facteur (x − x₀) oublié"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const p = h.int(-2, 0), q = p + h.int(1, 2), s = h.pick([q + 1, q + 2, p - 1, p - 2]);
        // f′(x) = 4(x − p)(x − q)(x − s)
        const cs = [1, -(p + q + s), p * q + p * s + q * s, -p * q * s]; // le polynôme sous 4(·) = f′/4
        const d1 = cs, d2 = dpoly(d1);
        const x0 = racine((x) => horner(d2, x), p, q);
        if (Math.abs(x0 - (p + q) / 2) < 0.02) continue;
        const f = (x) => horner([1, -4 * (p + q + s) / 3, 2 * (p * q + p * s + q * s), -4 * p * q * s, 0], x);
        const fa = f(p), fb = f(q);
        const fTex = `x^{4}${(-4 * (p + q + s)) % 3 === 0 ? "" : ""}`;
        void fTex; void fa; void fb;
        const fpTex = `4${fac(p)}${fac(q)}${fac(s)}`;
        const I = `[${br(p)} ; ${br(q)}]`;
        const o1 = h.melange(sansDoublon([
          { t: `à $f'$ sur $${I}$`, ok: true },
          { t: `à $f$ sur $${I}$`, fb: "Rolle appliqué à $f$ ferait s’annuler $f'$, pas $f''$. Pour atteindre $f''$, il faut l’appliquer à $f'$.", erreur: "Rolle appliqué à f au lieu de f′" },
          { t: `à $f''$ sur $${I}$`, fb: "Rolle appliqué à une fonction fait s’annuler sa dérivée : $f''(c) = 0$ vient de $f'$, pas de $f''$.", erreur: "Rolle appliqué à f au lieu de f′" },
        ]));
        const o2 = h.melange(sansDoublon([
          { t: "il existe $c$ entre $x$ et $x_0$ tel que $f''(x) - f''(x_0) = (x - x_0)\\, f'''(c)$", ok: true },
          { t: "il existe $c$ entre $x$ et $x_0$ tel que $f'''(c) = 0$", fb: "Tu as appliqué Rolle à $f''$ : il demanderait $f''(x) = f''(x_0)$, ce qui n’est pas le cas ici.", erreur: "Rolle au lieu du théorème des accroissements finis" },
          { t: "pour $c = x_0$, on a $f''(x) - f''(x_0) = (x - x_0)\\, f'''(c)$", fb: "Tu as pris $c$ égal à $x_0$ : le théorème dit seulement que $c$ existe entre $x$ et $x_0$.", erreur: "c remplacé par x₀" },
          { t: "il existe $c$ entre $x$ et $x_0$ tel que $f''(x) - f''(x_0) = f'''(c)$", fb: "Tu as oublié le facteur $(x - x_0)$ : le théorème s’écrit $f(b) - f(a) = f'(c)(b - a)$.", erreur: "facteur (x − x₀) oublié" },
        ]));
        return {
          enonce: `<p>Soit $f$ une fonction dérivable trois fois sur $\\mathbb{R}$, avec $f'(x) = ${fpTex}$. On pose $I = ${I}$.</p>`,
          questions: [
            { type: "qcm", q: `Pour montrer qu’il existe $x_0 \\in \\, ]${br(p)} ; ${br(q)}[$ tel que $f''(x_0) = 0$, on applique le théorème de Rolle…`, sujet: "appliquer Rolle à la dérivée", options: o1 },
            { type: "qcm", q: "On applique le théorème des accroissements finis à $f''$ entre $x$ et $x_0$ (avec $x \\neq x_0$ dans $I$). Il donne :", sujet: "le théorème des accroissements finis sur la dérivée seconde", options: o2 },
          ],
          correction: [
            { tex: `f'(${br(p)}) = f'(${q}) = 0`, r: "$f'$ prend la même valeur aux deux bornes : Rolle s’applique à $f'$ (continue et dérivable)." },
            { t: `Il existe $x_0 \\in \\, ]${br(p)} ; ${br(q)}[$ tel que $f''(x_0) = 0$. On ne le calcule pas : le théorème donne son existence.` },
            { tex: "f''(x) - f''(x_0) = (x - x_0)\\, f'''(c)", r: "Le théorème des accroissements finis appliqué à $f''$ : $c$ existe entre $x$ et $x_0$, il n’est pas connu." },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 8 — l'inégalité des accroissements finis : majorer |f′| (SM) */
  {
    id: "iaf-encadrer",
    titre: "Majorer avec l’inégalité des accroissements finis",
    niveau: 2,
    filieres: ["SM"],
    capacites: CAP_RO,
    erreurs: ["k pris égal au plus grand f′ d’une fonction décroissante", "f′ mal dérivée", "f prise pour f′", "|f′| prise au mauvais bout", "k divisé au lieu de multiplié", "égalité au lieu d’inégalité", "facteur (b − a) oublié"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["racine", "inv", "cube", "deux"]);
        let enonce, qk, okk, fk, qi, oki, fi, corr, dv = 0, qsl = null;
        if (kind === "racine") {
          const n = h.int(2, 6), e = h.pick([1, 2, 3]) / 10, k = 1 / (2 * n);
          enonce = `<p>Soit $f(x) = \\sqrt{x}$ sur $I = [${n * n} \\, ; +\\infty[$. On compare $f(${dec1(n * n + e)})$ et $f(${n * n})$.</p>`;
          qk = `Quel est le plus petit $k$ tel que $|f'(x)| \\leq k$ sur $I$ ?`; okk = `$${nb(k)}$`;
          fk = [{ t: `$${nb(1 / (2 * (n + 1)))}$`, fb: `Tu as pris $|f'|$ en un point à droite de ${n * n} : $|f'|$ y est plus petite que sur le reste de $I$. Elle est la plus grande en ${n * n}.`, erreur: "k pris égal au plus grand f′ d’une fonction décroissante" }, { t: `$${nb(1 / (2 * n * n))}$`, fb: `Tu as oublié la racine : $f'(x) = \\dfrac{1}{2\\sqrt{x}}$ vaut $\\dfrac{1}{${2 * n}}$ en $${n * n}$, pas $\\dfrac{1}{${2 * n * n}}$.`, erreur: "f′ mal dérivée" }, { t: `$${nb(n)}$`, fb: "Tu as pris la valeur de la racine : $k$ majore $|f'|$, pas $f$.", erreur: "f prise pour f′" }];
          dv = Math.sqrt(n * n + e) - n;
          qsl = `$k = ${nb(k)}$`;
          qi = `Avec le $k$ de la question précédente, que donne l’inégalité des accroissements finis pour $f(${dec1(n * n + e)}) - f(${n * n})$ ?`;
          oki = `$0 \\leq \\sqrt{${dec1(n * n + e)}} - ${n} \\leq ${nb(k * e)}$`;
          fi = [{ t: `$0 \\leq \\sqrt{${dec1(n * n + e)}} - ${n} \\leq ${nb(e / (2 * n * n))}$`, v: e / (2 * n * n), fb: `Tu as oublié la racine en dérivant : $f'(x) = \\dfrac{1}{2\\sqrt{x}}$, donc $k = \\dfrac{1}{${2 * n}}$ et non $\\dfrac{1}{${2 * n * n}}$.`, erreur: "f′ mal dérivée" }, { t: `$\\sqrt{${dec1(n * n + e)}} - ${n} = ${nb(k * e)}$`, eq: k * e, fb: "Le théorème donne une inégalité, pas une égalité : $c$ n’est pas connu.", erreur: "égalité au lieu d’inégalité" }, { t: `$\\sqrt{${dec1(n * n + e)}} - ${n} = ${nb(e / (2 * n * n))}$`, eq: e / (2 * n * n), fb: `Tu as écrit une égalité, et oublié la racine en dérivant : le théorème donne une inégalité, avec $k = \\dfrac{1}{${2 * n}}$ et non $\\dfrac{1}{${2 * n * n}}$.`, erreur: "égalité au lieu d’inégalité" }];
          corr = [{ tex: `f'(x) = \\dfrac{1}{2\\sqrt{x}} \\leq \\dfrac{1}{${2 * n}}`, r: `sur $I$, $\\sqrt{x} \\geq ${n}$` }, { tex: `0 \\leq \\sqrt{${dec1(n * n + e)}} - ${n} \\leq \\dfrac{1}{${2 * n}} \\times ${dec1(e)} = ${nb(k * e)}`, r: "l’inégalité des accroissements finis" }];
        } else if (kind === "inv") {
          const pp = h.int(1, 3), qq = pp + h.int(1, 3), k = 1 / (pp * pp);
          enonce = `<p>Soit $f(x) = \\dfrac{1}{x}$ sur $I = [${pp} \\, ; ${qq}]$. On compare $f(${qq})$ et $f(${pp})$.</p>`;
          qk = "Quel est le plus petit $k$ tel que $|f'(x)| \\leq k$ sur $I$ ?"; okk = `$${nb(k)}$`;
          fk = [{ t: `$${nb(1 / (qq * qq))}$`, fb: `Tu as pris la valeur de $|f'|$ en $${qq}$, où elle est la plus petite : $f$ décroît, et $|f'|$ est la plus grande en $${pp}$.`, erreur: "|f′| prise au mauvais bout" }, { t: `$${nb(-1 / (qq * qq))}$`, fb: `Tu as pris le plus grand $f'$ lui-même, qui est négatif : $k$ majore une valeur absolue, il ne peut pas être négatif.`, erreur: "k pris égal au plus grand f′ d’une fonction décroissante" }, { t: `$${nb(1 / pp)}$`, fb: `Tu as pris $f(${pp})$ au lieu de $|f'(${pp})|$ : $k$ majore la dérivée, pas la fonction.`, erreur: "f prise pour f′" }];
          dv = (qq - pp) / (pp * qq);
          qi = `Avec le $k$ de la question précédente, que donne l’inégalité des accroissements finis pour $|f(${qq}) - f(${pp})|$ ?`;
          oki = `$|f(${qq}) - f(${pp})| \\leq ${nb(k * (qq - pp))}$`;
          fi = [{ t: `$|f(${qq}) - f(${pp})| \\leq ${nb((qq - pp) / (2 * pp * pp))}$`, v: (qq - pp) / (2 * pp * pp), fb: "Tu as ajouté un facteur $\\dfrac{1}{2}$, comme pour $\\sqrt{x}$ : $|f'(x)| = \\dfrac{1}{x^{2}}$ n’en a pas.", erreur: "f′ mal dérivée" }, { t: `$|f(${qq}) - f(${pp})| = ${nb(k * (qq - pp))}$`, eq: k * (qq - pp), fb: "Le théorème donne une inégalité, pas une égalité : $c$ n’est pas connu.", erreur: "égalité au lieu d’inégalité" }, { t: `$|f(${qq}) - f(${pp})| = ${nb((qq - pp) / (2 * pp * pp))}$`, eq: (qq - pp) / (2 * pp * pp), fb: "Tu as écrit une égalité, et ajouté un facteur $\\dfrac{1}{2}$ comme pour $\\sqrt{x}$ : le théorème donne une inégalité, et $|f'(x)| = \\dfrac{1}{x^{2}}$ n’a pas ce facteur.", erreur: "égalité au lieu d’inégalité" }];
          corr = [{ tex: `|f'(x)| = \\dfrac{1}{x^{2}} \\leq \\dfrac{1}{${pp * pp}}`, r: `sur $I$, $x^{2} \\geq ${pp * pp}$` }, { tex: `|f(${qq}) - f(${pp})| \\leq \\dfrac{1}{${pp * pp}} \\times ${qq - pp} = ${nb(k * (qq - pp))}`, r: "l’inégalité des accroissements finis" }];
        } else if (kind === "cube") {
          const w = h.pick([1, 2]), k = 3 * w * w;
          enonce = `<p>Soit $f(x) = x^{3}$ sur $I = [0 \\, ; ${w}]$. On compare $f(${w})$ et $f(0)$.</p>`;
          qk = "Quel est le plus petit $k$ tel que $|f'(x)| \\leq k$ sur $I$ ?"; okk = `$${k}$`;
          fk = [{ t: `$${3 * w}$`, fb: `Tu as pris $3x$ au lieu de $3x^{2}$ : $f'(x) = 3x^{2}$ vaut $${k}$ en $${w}$.`, erreur: "f′ mal dérivée" }, { t: `$${w ** 3}$`, fb: "Tu as pris la valeur de $f$ en la borne : $k$ majore $|f'|$, pas $f$.", erreur: "f prise pour f′" }, { t: "$0$", fb: `Tu as pris la valeur de $f'$ en $0$, où elle est la plus petite : $f'$ croît sur $I$ et vaut $${k}$ en $${w}$.`, erreur: "|f′| prise au mauvais bout" }];
          dv = w ** 3;
          qi = `Avec le $k$ de la question précédente, que donne l’inégalité des accroissements finis pour $f(${w}) - f(0)$ ?`;
          oki = `$0 \\leq f(${w}) - f(0) \\leq ${k * w}$`;
          fi = [{ t: `$0 \\leq f(${w}) - f(0) \\leq ${nb(w / k)}$`, v: w / k, fb: "Tu as divisé par $k$ au lieu de multiplier : l’inégalité est $|f(b) - f(a)| \\leq k\\,|b - a|$.", erreur: "k divisé au lieu de multiplié" }, { t: `$f(${w}) - f(0) = ${k * w}$`, eq: k * w, fb: `Le théorème donne une inégalité, pas une égalité : ici $f(${w}) - f(0) = ${w ** 3}$ est bien plus petit que $${k * w}$.`, erreur: "égalité au lieu d’inégalité" }, { t: `$f(${w}) - f(0) = ${nb(w / k)}$`, eq: w / k, fb: "Tu as écrit une égalité, et divisé par $k$ au lieu de multiplier : l’inégalité est $|f(b) - f(a)| \\leq k\\,|b - a|$.", erreur: "égalité au lieu d’inégalité" }];
          corr = [{ tex: `|f'(x)| = 3x^{2} \\leq ${k}`, r: `sur $I$, $x^{2} \\leq ${w * w}$` }, { tex: `|f(${w}) - f(0)| \\leq ${k} \\times ${w} = ${k * w}`, r: "l’inégalité des accroissements finis" }];
        } else {
          const gg = h.pick(["carre", "cube"]);
          const f = gg === "carre" ? (x) => x * x : (x) => x ** 3, fpx = gg === "carre" ? (x) => 2 * x : (x) => 3 * x * x;
          const aa = h.pick([1, 2]), bb = aa + h.pick([2, 3]), mm = fpx(aa), MM = fpx(bb);
          const d = f(bb) - f(aa);
          enonce = `<p>Soit $f(x) = ${gg === "carre" ? "x^{2}" : "x^{3}"}$ sur $[${aa} \\, ; ${bb}]$. On sait que $${nb(mm)} \\leq f'(x) \\leq ${nb(MM)}$ sur cet intervalle.</p>`;
          qk = `Que donne l’inégalité des accroissements finis pour $f(${bb}) - f(${aa})$ ?`; okk = `$${nb(mm * (bb - aa))} \\leq f(${bb}) - f(${aa}) \\leq ${nb(MM * (bb - aa))}$`;
          dv = d;
          fk = [
            { t: `$${nb(mm)} \\leq f(${bb}) - f(${aa}) \\leq ${nb(MM)}$`, lo: mm, hi: MM, fb: "Tu as oublié le facteur $(b - a)$ : l’inégalité est $m(b - a) \\leq f(b) - f(a) \\leq M(b - a)$.", erreur: "facteur (b − a) oublié" },
            { t: `$f(${bb}) - f(${aa}) = ${nb(MM * (bb - aa))}$`, eq: MM * (bb - aa), fb: "Le théorème donne un encadrement, pas une égalité : $c$ n’est pas connu.", erreur: "égalité au lieu d’inégalité" },
            { t: `$f(${bb}) - f(${aa}) = ${nb(MM)}$`, eq: MM, fb: "Tu as écrit une égalité et oublié le facteur $(b - a)$ : le théorème donne un encadrement $m(b - a) \\leq f(b) - f(a) \\leq M(b - a)$, car $c$ n’est pas connu.", erreur: "égalité au lieu d’inégalité" },
          ];
          qi = null;
          corr = [{ tex: `${nb(mm)} \\times ${bb - aa} \\leq f(${bb}) - f(${aa}) \\leq ${nb(MM)} \\times ${bb - aa}`, r: "$m \\leq f' \\leq M$ donne $m(b - a) \\leq f(b) - f(a) \\leq M(b - a)$" }, { t: `Vérification : $f(${bb}) - f(${aa}) = ${nb(d)}$ est bien dans l’encadrement.` }];
        }
        // un leurre ne doit jamais être une affirmation vraie : on rejette tout leurre que la vraie valeur vérifie
        const faux1 = (x) => (x.eq != null ? Math.abs(x.eq - dv) > 1e-9 : x.v != null ? x.v < dv - 1e-9 : x.lo != null ? !(x.lo <= dv + 1e-9 && dv <= x.hi + 1e-9) : true);
        if (kind === "deux") fk = fk.filter(faux1);
        else fi = fi.filter(faux1);
        const optk = sansDoublon([{ t: okk, ok: true }, ...fk]);
        if (optk.length < (kind === "deux" ? 4 : 3)) continue;
        const qs = [{ type: "qcm", q: qk, sujet: kind === "deux" ? "l’encadrement par l’inégalité des accroissements finis" : "la borne k de |f′|", options: h.melange(optk) }];
        if (qi) {
          const opti = sansDoublon([{ t: oki, ok: true }, ...fi]);
          if (opti.length < 4) continue;
          qs.push({ type: "qcm", q: qi, sujet: "l’inégalité des accroissements finis", options: h.melange(opti) });
        }
        return { enonce, questions: qs, correction: corr };
      }
      throw new Error(ECHEC);
    },
  },

  /* 9 — une suite contractante : |u_{n+1} − α| ≤ k|u_n − α|, puis kⁿ (SM, forme 2021 N à 2025 N) */
  {
    id: "iaf-suite",
    titre: "Une suite contractante",
    niveau: 2,
    filieres: ["SM"],
    capacites: [...CAP_RO, "maths-sm 1.1.4"],
    erreurs: ["valeurs absolues oubliées", "égalité au lieu d’inégalité", "k·n au lieu de kⁿ", "exposant décalé", "limite de la majoration prise pour celle de la suite", "premier terme pris pour la limite", "tendre vers 0 confondu avec s’annuler"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const al = h.pick([2, 3]), pp = al * al - al, k = al === 2 ? h.pick([[1, 2], [1, 2], [1, 3]]) : h.pick([[1, 3], [1, 4]]);
        const kk = k[0] / k[1], u0 = h.pick([0, 1]);
        // f(x) = √(x + p), α = f(α), |f′| ≤ 1/(2√p) ≤ k sur [0 ; +∞[
        if (1 / (2 * Math.sqrt(pp)) > kk + 1e-12) continue;
        if (Math.abs(u0 - al) < 1e-9) continue;
        const kT = `\\dfrac{${k[0]}}{${k[1]}}`, e0 = al - u0;
        const sujet2 = h.pick(["2021 N", "2023 N", "2024 N"]);
        void sujet2;
        const q1 = {
          type: "qcm", q: `On sait que $|f'(x)| \\leq ${kT}$ pour tout $x$ de $I = [0 \\, ; +\\infty[$, et que $u_n$ et $\\alpha$ sont dans $I$. Que donne l’inégalité des accroissements finis ?`, sujet: "l’inégalité des accroissements finis appliquée à une suite",
          options: h.melange(sansDoublon([
            { t: `$|u_{n+1} - ${al}| \\leq ${kT}\\,|u_n - ${al}|$`, ok: true },
            { t: `$u_{n+1} - ${al} \\leq ${kT}\\,(u_n - ${al})$`, fb: `Tu as oublié les valeurs absolues : ici $u_0 = ${u0} < ${al}$, donc $u_n - ${al}$ est négatif, et l’inégalité sans valeurs absolues est fausse.`, erreur: "valeurs absolues oubliées" },
            { t: `$u_{n+1} - ${al} = ${kT}\\,(u_n - ${al})$`, fb: "Tu as oublié les valeurs absolues et écrit une égalité : le théorème donne une inégalité, la dérivée en $c$ est seulement majorée par $k$, et $u_n - \\alpha$ est négatif ici.", erreur: "égalité au lieu d’inégalité" },
          ])),
        };
        const q2 = {
          type: "qcm", q: "Par récurrence, pour tout $n \\in \\mathbb{N}$ : $\\mathord{|u_n - " + al + "|} \\leq$", sujet: "la majoration par kⁿ",
          options: h.melange(sansDoublon([
            { t: `$\\left(${kT}\\right)^{n} |u_0 - ${al}|$`, ok: true },
            { t: `$${kT} \\times n \\, |u_0 - ${al}|$`, fb: "Tu as multiplié $k$ par $n$ : à chaque pas, on multiplie l’écart par $k$ ; après $n$ pas, c’est $k^{n}$.", erreur: "k·n au lieu de kⁿ" },
            { t: `$\\left(${kT}\\right)^{n+1} |u_0 - ${al}|$`, fb: `Tu as décalé l’exposant : pour $n = 0$, on doit retrouver $|u_0 - ${al}|$, soit $k^{0}$ et non $k^{1}$.`, erreur: "exposant décalé" },
            { t: `$${kT} \\times (n+1) \\, |u_0 - ${al}|$`, fb: "Tu as multiplié $k$ par $n + 1$ au lieu d’élever à une puissance : à chaque pas, on multiplie l’écart par $k$ ; après $n$ pas, c’est $k^{n}$.", erreur: "k·n au lieu de kⁿ" },
          ])),
        };
        const q3 = {
          type: "qcm", q: "On en déduit que la suite $(u_n)$ :", sujet: "la limite d’une suite contractante",
          options: h.melange(sansDoublon([
            { t: `converge vers $${al}$, car $\\left(${kT}\\right)^{n} \\to 0$`, ok: true },
            { t: "converge vers $0$, car $\\left(" + kT + "\\right)^{n} \\to 0$", fb: "Tu as pris la limite de la majoration pour celle de la suite : c’est l’écart $|u_n - \\alpha|$ qui tend vers $0$, donc $u_n$ tend vers $\\alpha$.", erreur: "limite de la majoration prise pour celle de la suite" },
            u0 === 0
              ? { t: `ne converge pas, car $\\left(${kT}\\right)^{n}$ n’est jamais nul`, fb: "Une quantité peut tendre vers $0$ sans jamais s’annuler : $\\left(" + kT + "\\right)^{n} \\to 0$ suffit pour que l’écart $|u_n - \\alpha|$ tende vers $0$.", erreur: "tendre vers 0 confondu avec s’annuler" }
              : { t: `converge vers $${u0}$, la valeur de $u_0$`, fb: "Tu as pris le premier terme pour la limite : l’écart à $\\alpha$ diminue, la suite s’approche de $\\alpha$.", erreur: "premier terme pris pour la limite" },
          ])),
        };
        return {
          enonce: `<p>Soit $f(x) = \\sqrt{x + ${pp}}$ et $(u_n)$ la suite définie par $u_0 = ${u0}$ et $u_{n+1} = f(u_n)$. On admet que $u_n \\geq 0$ pour tout $n$ et que $\\alpha = ${al}$ vérifie $f(\\alpha) = \\alpha$.</p><p>Sur $I = [0 \\, ; +\\infty[$, $f'(x) = \\dfrac{1}{2\\sqrt{x + ${pp}}}$, donc $0 < f'(x) \\leq ${kT}$.</p>`,
          questions: [q1, q2, q3],
          correction: [
            { tex: `u_{n+1} - ${al} = f(u_n) - f(${al})`, r: `car $f(${al}) = ${al}$` },
            { tex: `|u_{n+1} - ${al}| \\leq ${kT}\\,|u_n - ${al}|`, r: "l’inégalité des accroissements finis, sur $I$" },
            { tex: `|u_n - ${al}| \\leq \\left(${kT}\\right)^{n} |u_0 - ${al}| = \\left(${kT}\\right)^{n} \\times ${e0}`, r: "par récurrence" },
            { t: `$0 < k < 1$ : $k^{n} \\to 0$, donc $u_n \\to ${al}$.` },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 10 — le théorème des accroissements finis : encadrer une expression, pour tout t > 0 (SM, forme 2024 N) */
  {
    id: "taf-encadrer-expression",
    titre: "Encadrer une expression pour tout t > 0",
    niveau: 3,
    filieres: ["SM"],
    capacites: CAP_RO,
    erreurs: ["bornes inversées", "c pris au milieu", "c pris égal à une borne"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["racine", "racine", "inv", "cube"]);
        let sujet, fTex, ok, f1, f2, f3, corr, dem;
        if (kind === "racine") {
          const a = h.pick([1, 4, 9]), r = Math.sqrt(a);
          sujet = `la fonction $f(x) = \\sqrt{x}$ sur $[${a} \\, ; ${a} + t]$`;
          fTex = `\\sqrt{${a}+t} - ${r}`;
          const lo = `\\dfrac{t}{2\\sqrt{${a}+t}}`, hi = `\\dfrac{t}{${2 * r}}`;
          ok = `$${lo} < ${fTex} < ${hi}$`;
          f1 = { t: `$${hi} < ${fTex} < ${lo}$`, fb: "Tu as inversé les bornes : $f'(x) = \\dfrac{1}{2\\sqrt{x}}$ décroît, donc la plus grande valeur est en $a$ et la plus petite en $a + t$.", erreur: "bornes inversées" };
          f2 = { t: `$${fTex} = \\dfrac{t}{2\\sqrt{${a}+\\frac{t}{2}}}$`, fb: "Tu as pris $c$ au milieu de l’intervalle. Le théorème ne dit pas où est $c$, seulement qu’il existe.", erreur: "c pris au milieu" };
          f3 = { t: `$${fTex} = ${hi}$`, fb: `Tu as pris $c = ${a}$, une borne : $c$ est strictement entre $${a}$ et $${a} + t$, et l’égalité est fausse dès que $t > 0$.`, erreur: "c pris égal à une borne" };
          dem = `$f'(x) = \\dfrac{1}{2\\sqrt{x}}$, et $f'$ décroît sur $[${a} \\, ; ${a} + t]$`;
          corr = [{ tex: `${fTex} = t\\, f'(c) = \\dfrac{t}{2\\sqrt{c}}, \\quad ${a} < c < ${a} + t`, r: "le théorème des accroissements finis" }, { t: "$c \\mapsto \\dfrac{1}{2\\sqrt{c}}$ décroît : $c$ est inconnu, mais coincé entre les deux bornes, ce qui suffit." }, { tex: `${lo} < ${fTex} < ${hi}`, r: "inégalités strictes, car $c$ est strictement entre les bornes" }];
        } else if (kind === "inv") {
          const a = h.pick([1, 2]);
          sujet = `la fonction $f(x) = \\dfrac{1}{x}$ sur $[${a} \\, ; ${a} + t]$`;
          fTex = a === 1 ? "\\dfrac{1}{1+t} - 1" : `\\dfrac{1}{${a}+t} - \\dfrac{1}{${a}}`;
          const lo = a === 1 ? "-t" : `-\\dfrac{t}{${a * a}}`, hi = `-\\dfrac{t}{(${a}+t)^{2}}`;
          ok = `$${lo} < ${fTex} < ${hi}$`;
          f1 = { t: `$${hi} < ${fTex} < ${lo}$`, fb: "Tu as inversé les bornes : $f'(x) = -\\dfrac{1}{x^{2}}$ croît, donc la plus petite valeur est en $a$ et la plus grande en $a + t$.", erreur: "bornes inversées" };
          f2 = { t: `$${fTex} = -\\dfrac{t}{(${a}+\\frac{t}{2})^{2}}$`, fb: "Tu as pris $c$ au milieu de l’intervalle. Le théorème ne dit pas où est $c$, seulement qu’il existe.", erreur: "c pris au milieu" };
          f3 = { t: `$${fTex} = ${lo}$`, fb: `Tu as pris $c = ${a}$, une borne : $c$ est strictement entre $${a}$ et $${a} + t$, et l’égalité est fausse dès que $t > 0$.`, erreur: "c pris égal à une borne" };
          dem = `$f'(x) = -\\dfrac{1}{x^{2}}$, et $f'$ croît sur $[${a} \\, ; ${a} + t]$`;
          corr = [{ tex: `${fTex} = t\\, f'(c) = -\\dfrac{t}{c^{2}}, \\quad ${a} < c < ${a} + t`, r: "le théorème des accroissements finis" }, { t: "$c \\mapsto -\\dfrac{1}{c^{2}}$ croît : $c$ est inconnu, mais coincé entre les deux bornes, ce qui suffit." }, { tex: `${lo} < ${fTex} < ${hi}`, r: "inégalités strictes, car $c$ est strictement entre les bornes" }];
        } else {
          sujet = "la fonction $f(x) = x^{3}$ sur $[1 \\, ; 1 + t]$";
          fTex = "(1+t)^{3} - 1";
          const lo = "3t", hi = "3t(1+t)^{2}";
          ok = `$${lo} < ${fTex} < ${hi}$`;
          f1 = { t: `$${hi} < ${fTex} < ${lo}$`, fb: "Tu as inversé les bornes : $f'(x) = 3x^{2}$ croît, donc la plus petite valeur est en $1$ et la plus grande en $1 + t$.", erreur: "bornes inversées" };
          f2 = { t: `$${fTex} = 3t\\left(1+\\frac{t}{2}\\right)^{2}$`, fb: "Tu as pris $c$ au milieu de l’intervalle. Le théorème ne dit pas où est $c$, seulement qu’il existe.", erreur: "c pris au milieu" };
          f3 = { t: `$${fTex} = ${hi}$`, fb: "Tu as pris $c = 1 + t$, une borne : $c$ est strictement entre $1$ et $1 + t$, et l’égalité est fausse dès que $t > 0$.", erreur: "c pris égal à une borne" };
          dem = "$f'(x) = 3x^{2}$, et $f'$ croît sur $[1 \\, ; 1 + t]$";
          corr = [{ tex: `${fTex} = t\\, f'(c) = 3tc^{2}, \\quad 1 < c < 1 + t`, r: "le théorème des accroissements finis" }, { t: "$c \\mapsto 3c^{2}$ croît : $c$ est inconnu, mais coincé entre les deux bornes, ce qui suffit." }, { tex: `${lo} < ${fTex} < ${hi}`, r: "inégalités strictes, car $c$ est strictement entre les bornes" }];
        }
        const opts = sansDoublon([{ t: ok, ok: true }, f1, f2, f3]);
        if (opts.length < 4) continue;
        return {
          enonce: `<p>On considère ${sujet}, avec $t > 0$. Le théorème des accroissements finis donne un $c$ strictement entre les deux bornes ; on ne connaît pas $c$. On a ${dem}.</p>`,
          questions: [{ type: "qcm", q: "Pour tout $t > 0$ :", sujet: "l’encadrement d’une expression par le théorème des accroissements finis", options: h.melange(opts) }],
          correction: corr,
        };
      }
      throw new Error(ECHEC);
    },
  },
];
