// @ts-nocheck
/**
 * Les exercices de la leçon « Primitives et calcul intégral » (V3), neuf gabarits.
 * Format : voir modele.js. Chaque réponse est calculée ici ; le vérificateur (scripts/pilotes-exercices.mjs)
 * rejoue des centaines de tirages et refuse un leurre qui se confond avec la bonne réponse. Chaque leurre
 * mène à un résultat faux (règle B3) et porte le nom de son erreur ; pour les primitives, un leurre est
 * REFUSÉ s'il est lui-même une primitive de f (contrôle numérique), et deux options qui diffèrent d'une
 * constante sont refusées (ce seraient deux primitives).
 *
 * Plan d'auteur : docs/refonte/specs/primitives.md §8. Capacités : celles du cadre 2025, SExp 1.2.14,
 * 1.2.15, 1.3.1 à 1.3.3 ; SM 1.3.7, 1.3.8, 1.3.15, 1.4.1, 1.4.2. Formulations des sujets : « Montrer que la
 * fonction F est une primitive de f sur I » ; « Calculer l'intégrale » ; « Calculer l'aire du domaine plan
 * limité par … » ; pour les primitives, celles des capacités (« Déterminer une primitive de f sur I »).
 * Niveaux : H1 (gabarits 1, 3, 4), H2 (2, 5, 6), H3 (7, dont la variante de synthèse) ; poids de tirage : lecture
 * de l'auteur, à relire, non portée par ce fichier. Gabarit 4 : forme d'entraînement, aucun sujet transcrit.
 * Gabarit 8 : « pour aller plus loin », hors des deux cadres, servi depuis l'étape `moyenne` ; il déclare la
 * capacité de calcul d'intégrale (1.3.1 / 1.4.1) qu'il met en œuvre. Gabarit 9 : filière SM seulement.
 * Rejets : un leurre égal à la réponse, à un autre leurre ou lui-même une primitive de f ; F(a) = 0 quand le
 * leurre « F(b) seul » retomberait juste ; F₀(x₀) = 0 ou F₀(x₀) = f(x₀) pour la condition ; ‖i‖ = ‖j‖ = 1 ou
 * ‖i‖ + ‖j‖ = ‖i‖ × ‖j‖ pour la conversion en cm².
 */
import { frTex } from "./nombre.js";

const CAP_USU = ["maths-sexp 1.2.14", "maths-sm 1.3.8"];
const CAP_COMP = ["maths-sexp 1.2.15", "maths-sm 1.3.8"];
const CAP_COND = ["maths-sexp 1.2.14", "maths-sexp 1.2.15", "maths-sm 1.3.8"];
const CAP_INT = ["maths-sexp 1.3.1", "maths-sm 1.4.1"];
const CAP_PRO = ["maths-sexp 1.3.2", "maths-sm 1.4.1"];
const CAP_AIRE = ["maths-sexp 1.3.3", "maths-sm 1.4.2", "maths-sexp 1.3.2", "maths-sm 1.4.1"];
const CAP_SM = ["maths-sm 1.3.8", "maths-sm 1.3.15", "maths-sm 1.3.7", "maths-sm 1.4.1"];
const ESSAIS = 500;
const ECHEC = "tirage impossible";

/* ---------- les nombres exacts : des fractions ---------- */
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
class Fr {
  constructor(n, d = 1) { if (d < 0) { n = -n; d = -d; } const g = gcd(n, d) || 1; this.n = n / g; this.d = d / g; }
  add(o) { return new Fr(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { return new Fr(this.n * o.n, this.d * o.d); }
  div(o) { return new Fr(this.n * o.d, this.d * o.n); }
  neg() { return new Fr(-this.n, this.d); }
  get v() { return this.n / this.d; }
  eq(o) { return this.n === o.n && this.d === o.d; }
  /** pour KaTeX : 3 ; \dfrac{7}{3} ; -\dfrac{2}{3} */
  tex() { return this.d === 1 ? String(this.n) : `${this.n < 0 ? "-" : ""}\\dfrac{${Math.abs(this.n)}}{${this.d}}`; }
}
const Q = (n, d = 1) => new Fr(n, d);
// vrai si une valeur est la somme de deux autres : la réponse se trouverait en additionnant les options
const sommeDeDeux = (vals) => vals.some((x, i) => vals.some((y, j) => j !== i && vals.some((z, k) => k !== i && k > j && y.add(z).eq(x))));
/** une valeur à ajouter à une expression : « + \dfrac{1}{3} » ou « - 2 » */
const plus = (f) => (f.n < 0 ? `- ${f.neg().tex()}` : `+ ${f.tex()}`);
const sans = new Set();
/** un polynôme (coefficients du degré 0 au plus haut, des fractions) pour KaTeX */
const polyTex = (cs, v = "x") => {
  let s = "";
  for (let k = cs.length - 1; k >= 0; k--) {
    const c = cs[k];
    if (c.n === 0) continue;
    const a = c.n < 0 ? c.neg() : c, un = a.n === 1 && a.d === 1;
    const corps = k === 0 ? a.tex() : `${un ? "" : a.tex()}${k === 1 ? v : `${v}^{${k}}`}`;
    s += (s ? (c.n < 0 ? " - " : " + ") : c.n < 0 ? "-" : "") + corps;
  }
  return s || "0";
};
const polyEval = (cs, x) => cs.reduce((a, c, k) => a + c.v * x ** k, 0);
const polyInt = (cs) => [Q(0), ...cs.map((c, k) => c.div(Q(k + 1)))];
const polyDer = (cs) => cs.slice(1).map((c, k) => c.mul(Q(k + 1)));
const polyEvalFr = (cs, x) => cs.reduceRight((a, c) => a.mul(x).add(c), Q(0));
const polyMul = (a, b) => { const r = Array.from({ length: a.length + b.length - 1 }, () => Q(0)); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] = r[i + j].add(x.mul(y)); })); return r; };
/** un coefficient devant un terme : 1 et −1 s'effacent */
const cf = (c) => (c.n === 1 && c.d === 1 ? "" : c.n === -1 && c.d === 1 ? "-" : c.tex());
const num = (x, d = 3) => frTex(x, d);
const dec2 = (x) => frTex(x, 2).replace(/(\{,\}\d*?)0+$/, "$1").replace(/\{,\}$/, "");

/* ---------- le contrôle numérique d'une primitive ---------- */
const PTS = [0.7, 1.3, 2.1];
const dnum = (F, x) => (F(x + 1e-5) - F(x - 1e-5)) / 2e-5;
/** F est-elle une primitive de f (aux points de test, tous dans l'intervalle) ? */
const estPrimitive = (F, f, pts = PTS) => pts.every((x) => { const d = dnum(F, x), y = f(x); return Number.isFinite(d) && Math.abs(d - y) <= 1e-4 * Math.max(1, Math.abs(y)); });
/** deux fonctions qui diffèrent d'une constante (aux points de test) */
const aUneConstante = (F, G, pts = PTS) => { const d = pts.map((x) => F(x) - G(x)); return d.every((v) => Number.isFinite(v)) && d.every((v) => Math.abs(v - d[0]) < 1e-7); };
const jug = (cands, f, pts) => {
  // la première est la bonne : elle doit être une primitive ; les autres ni primitives ni égales à une constante près
  const [ok, ...autres] = cands;
  if (!estPrimitive(ok.F, f, pts)) throw new Error("la bonne réponse n'est pas une primitive : " + ok.t);
  // `nd` : une écriture qui n'existe pas sur l'intervalle (ln d'un nombre négatif) : jamais une primitive
  return autres.filter((c) => c.nd || (!estPrimitive(c.F, f, pts) && !aUneConstante(c.F, ok.F, pts) && Number.isFinite(c.F(pts[0]))));
};
const distincts = (cs, pts = PTS) => cs.every((a, i) => cs.every((b, j) => j <= i || (a.t !== b.t && !aUneConstante(a.F, b.F, pts))));
const opt = (c, i) => (i === 0 ? { t: `$${c.t}$`, ok: true } : { t: `$${c.t}$`, fb: c.fb, erreur: c.erreur });
const sansDoublonT = (os) => { const vus = new Set(); return os.filter((o) => (vus.has(o.t) ? false : (vus.add(o.t), true))); };
const sg = (x) => (x < 0 ? `\\left(${x}\\right)` : String(x));
const ER = {
  pd: "la dérivée de f écrite à la place d’une primitive",
  un: "exposant monté sans diviser par n + 1",
  inv2: "primitive de 1/x² prise pour un logarithme",
  fac: "facteur constant mal ajusté",
  trig: "primitive de cos ou de sin : facteur ou signe oublié",
  recopie: "la fonction recopiée comme primitive",
};

export const EXERCICES = [
  /* 1 — une primitive usuelle */
  {
    id: "primitive-usuelle",
    titre: "Une primitive usuelle",
    niveau: 1,
    capacites: CAP_USU,
    erreurs: [ER.pd, ER.un, ER.inv2, ER.fac, ER.trig, "formule de xⁿ appliquée à eˣ", "signe − ajouté à la primitive de eˣ", ER.recopie],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["poly", "poly", "poly", "inv2", "sqrt", "exp", "inv", "cos", "sin"]);
        const k = h.int(2, 6);
        let I = "\\mathbb{R}", f, ftex, c = [], pts = PTS;
        const L = (t, F, fb, erreur) => ({ t, F, fb, erreur });
        if (kind === "poly") {
          const a = h.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), b = h.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), n = h.int(0, 5), m = h.int(0, 5);
          if (n === m) continue;
          const cs = Array.from({ length: 6 }, () => Q(0));
          cs[n] = Q(a); cs[m] = Q(b);
          const Fc = polyInt(cs), dc = polyDer(cs), un = Array.from({ length: 7 }, () => Q(0));
          un[n + 1] = Q(a); un[m + 1] = Q(b);
          f = (x) => polyEval(cs, x); ftex = polyTex(cs);
          c = [L(polyTex(Fc), (x) => polyEval(Fc, x)),
            L(polyTex(dc), (x) => polyEval(dc, x), "Tu as dérivé $f$ au lieu de chercher une primitive : on cherche une fonction dont la dérivée est $f$.", ER.pd),
            L(polyTex(un), (x) => polyEval(un, x), "Tu as monté chaque exposant de 1 sans diviser par le nouvel exposant : $x^{n}$ a pour primitive $\\dfrac{x^{n+1}}{n+1}$.", ER.un)];
        } else if (kind === "inv2") {
          I = "]0 ; +\\infty["; f = (x) => k / (x * x); ftex = `\\dfrac{${k}}{x^{2}}`;
          c = [L(`-\\dfrac{${k}}{x}`, (x) => -k / x),
            L(`${k}\\ln x`, (x) => k * Math.log(x), "Tu as pris un logarithme : la primitive de $\\dfrac{1}{x}$ est $\\ln x$, pas celle de $\\dfrac{1}{x^{2}}$, qui est $-\\dfrac{1}{x}$.", ER.inv2),
            L(`-\\dfrac{${2 * k}}{x^{3}}`, (x) => -2 * k / x ** 3, "Tu as dérivé $f$ au lieu de chercher une primitive.", ER.pd)];
        } else if (kind === "sqrt") {
          I = "]0 ; +\\infty["; f = (x) => k / Math.sqrt(x); ftex = `\\dfrac{${k}}{\\sqrt{x}}`;
          c = [L(`${2 * k}\\sqrt{x}`, (x) => 2 * k * Math.sqrt(x)),
            L(k % 2 === 0 ? `${cf(Q(k / 2))}\\sqrt{x}` : `\\dfrac{${k}\\sqrt{x}}{2}`, (x) => k * Math.sqrt(x) / 2, "Tu as divisé par 2 au lieu de multiplier : $(\\sqrt{x})' = \\dfrac{1}{2\\sqrt{x}}$, donc une primitive de $\\dfrac{1}{\\sqrt{x}}$ est $2\\sqrt{x}$.", ER.fac),
            L(k % 2 === 0 ? `-\\dfrac{${k / 2}}{x\\sqrt{x}}` : `-\\dfrac{${k}}{2x\\sqrt{x}}`, (x) => -k / (2 * x * Math.sqrt(x)), "Tu as dérivé $f$ au lieu de chercher une primitive.", ER.pd)];
        } else if (kind === "exp") {
          f = (x) => k * Math.exp(x); ftex = `${k}\\mathrm{e}^{x}`;
          c = [L(`${k}\\mathrm{e}^{x}`, (x) => k * Math.exp(x)),
            L(`\\dfrac{${k}\\mathrm{e}^{x+1}}{x+1}`, (x) => k * Math.exp(x + 1) / (x + 1), "Tu as appliqué la formule de $x^{n}$ à l’exponentielle : $\\mathrm{e}^{x}$ n’est pas une puissance de $x$, sa primitive est elle-même.", "formule de xⁿ appliquée à eˣ"),
            L(`-${k}\\mathrm{e}^{x}`, (x) => -k * Math.exp(x), "Tu as ajouté un signe − : la dérivée de $-\\mathrm{e}^{x}$ est $-\\mathrm{e}^{x}$, pas $\\mathrm{e}^{x}$.", "signe − ajouté à la primitive de eˣ")];
        } else if (kind === "inv") {
          I = "]0 ; +\\infty["; f = (x) => k / x; ftex = `\\dfrac{${k}}{x}`;
          c = [L(`${k}\\ln x`, (x) => k * Math.log(x)),
            L(`-\\dfrac{${k}}{x^{2}}`, (x) => -k / (x * x), "Tu as dérivé $f$ au lieu de chercher une primitive.", ER.pd),
            L(`\\dfrac{\\ln x}{${k}}`, (x) => Math.log(x) / k, "Tu as divisé par $" + k + "$ au lieu de multiplier : la constante reste en facteur, $(" + k + "\\ln x)' = \\dfrac{" + k + "}{x}$.", ER.fac)];
        } else if (kind === "cos") {
          f = (x) => k * Math.cos(x); ftex = `${k}\\cos x`;
          c = [L(`${k}\\sin x`, (x) => k * Math.sin(x)),
            L(`-${k}\\sin x`, (x) => -k * Math.sin(x), "Tu as dérivé $f$ au lieu de chercher une primitive : $(\\cos x)' = -\\sin x$.", ER.pd),
            L(`${k}\\cos x`, (x) => k * Math.cos(x), "Tu as recopié $f$ : $(\\cos x)' = -\\sin x$, ce n’est pas $\\cos x$. La primitive de $\\cos x$ est $\\sin x$.", ER.recopie)];
        } else {
          f = (x) => k * Math.sin(x); ftex = `${k}\\sin x`;
          c = [L(`-${k}\\cos x`, (x) => -k * Math.cos(x)),
            L(`${k}\\cos x`, (x) => k * Math.cos(x), "Tu as oublié le signe − : $(\\cos x)' = -\\sin x$, donc une primitive de $\\sin x$ est $-\\cos x$.", ER.trig),
            L(`${k}\\sin x`, (x) => k * Math.sin(x), "Tu as recopié $f$ : $(\\sin x)' = \\cos x$, ce n’est pas $\\sin x$.", ER.recopie)];
        }
        let bons;
        try { bons = jug(c, f, pts); } catch (e) { if (/bonne réponse/.test(e.message)) throw e; continue; }
        if (bons.length < 2 || !distincts([c[0], ...bons])) continue;
        const choisis = h.melange(bons).slice(0, 2);
        const options = [c[0], ...choisis];
        return {
          enonce: `<p>Soit $f$ la fonction définie sur $${I}$ par $f(x) = ${ftex}$.</p>`,
          questions: [{ type: "qcm", q: `Déterminer une primitive de $f$ sur $${I}$.`, sujet: "les primitives usuelles", options: h.melange(options.map(opt)) }],
          correction: [
            { tex: `F(x) = ${c[0].t}`, r: "Une primitive, par la table des primitives usuelles, terme à terme." },
            { tex: `F'(x) = ${ftex} = f(x)`, r: "On vérifie en dérivant : on retrouve $f$." },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 2 — une primitive composée : u′uⁿ, u′/u, u′/u², u′/√u, u′eᵘ, cos(px + q), sin(px + q) */
  {
    id: "primitive-composee",
    titre: "Une primitive d’une fonction composée",
    niveau: 2,
    capacites: CAP_COMP,
    erreurs: [ER.fac, "dérivée de la puissance écrite à la place de la primitive", "primitive calculée facteur par facteur", "ln(u′) écrit à la place de ln(u)", "primitive de u′/u prise pour −1/u, ou de u′/u² pour un logarithme", "ln u écrit quand u est négatif sur l’intervalle", ER.un, ER.trig, ER.pd, ER.recopie],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["pow", "pow", "ln", "ln", "inv2", "sqrt", "exp", "exp", "cos", "sin"]);
        const trig = kind === "cos" || kind === "sin";
        const quad = !trig && h.int(0, 2) === 0;
        const p = h.pick([-3, -2, 2, 3]), q0 = h.int(-4, 4), c0 = h.int(1, 3);
        let ut, u, du, ptsI, I;
        if (quad) { ut = `x^{2} + ${c0}`; u = (x) => x * x + c0; du = (x) => 2 * x; }
        else { ut = polyTex([Q(q0), Q(p)]); u = (x) => p * x + q0; du = () => p; }
        // l'intervalle : u ne s'annule pas ; u > 0 pour √u ; u < 0 une fois sur trois pour u'/u
        let neg = false;
        if (!quad) {
          const z = -q0 / p;
          neg = kind === "ln" && h.int(0, 2) === 0;
          const pos = (side) => (side > 0) === (p > 0); // l'intervalle à droite du zéro : u > 0 si p > 0
          const droite = neg ? !pos(1) : pos(1);
          const want = kind === "sqrt" || kind === "pow" || true;
          // droite = true : l'intervalle est ]z ; +∞[, sinon ]−∞ ; z[
          const side = kind === "sqrt" ? pos(1) : (kind === "ln" ? droite : h.int(0, 1) === 1);
          if (Number.isInteger(z)) { /* le zéro est entier */ }
          I = side ? `]{${Number.isInteger(z) ? z : `${-q0}/${p}`}} ; +\\infty[` : `]{-\\infty} ; ${Number.isInteger(z) ? z : `${-q0}/${p}`}[`;
          const t0 = side ? z + 0.9 : z - 0.9;
          ptsI = [t0, t0 + (side ? 0.8 : -0.8), t0 + (side ? 1.7 : -1.7)];
        } else { I = "\\mathbb{R}"; ptsI = [0.7, 1.3, 2.1]; }
        // f est définie sur ℝ pour une puissance, une exponentielle ou une fonction trigonométrique de u affine : pas de demi-droite sans raison
        if (kind === "pow" || kind === "exp" || trig) I = "\\mathbb{R}";
        if (!quad && Number.isInteger(-q0 / p) === false) continue;
        // u′/u avec u′ < 0 : l'énoncé retournerait les signes de la fraction, et la correction parlerait d'un u absent de l'énoncé
        if (kind === "ln" && !quad && p < 0) continue;
        const uMoins = !quad && ptsI.every((x) => u(x) < 0);
        const lam = trig ? h.int(1, 6) : h.pick([1, 1, 2, 3, 4, 5, 6]);
        const uTex = `(${ut})`;
        const n = h.pick([2, 3, 4]);
        // la fonction f, sa primitive F et les leurres
        const duTex = quad ? "2x" : String(p);
        const coefF = quad ? `${2 * lam}x` : `${lam * p}`;       // le facteur devant g(u)
        const lamTex = lam === 1 ? "" : String(lam);
        const L = (t, F, fb, erreur) => ({ t, F, fb, erreur });
        let f, ftex, c;
        const facP = quad ? (x) => x * x : (x) => p * x;            // une primitive du facteur u′ (facteur par facteur)
        const facPt = quad ? "x^{2}" : `${p === 1 ? "" : p}x`;
        const pasPrim = "Tu as primitivé facteur par facteur, puis multiplié : la dérivée d’un produit n’est pas le produit des dérivées.";
        const aj = `Tu as oublié d’ajuster la constante : ici le facteur devant la fonction n’est pas exactement celui de $u'$.`;
        if (kind === "pow") {
          f = (x) => lam * du(x) * u(x) ** n; ftex = `${quad ? `${2 * lam}x` : `${lam * p}`}${uTex}^{${n}}`;
          const kk = Q(lam, n + 1), pd = Q(lam * (n + 1) * (quad ? 2 : p)), ff = kk.mul(Q(quad ? 1 : p));
          c = [L(`${cf(kk)}${uTex}^{${n + 1}}`, (x) => lam * u(x) ** (n + 1) / (n + 1)),
            L(`${cf(pd)}${quad ? "x" : ""}${uTex}^{${n}}`, (x) => lam * (n + 1) * du(x) * u(x) ** n, "Tu as écrit la dérivée de la puissance, $(u^{n+1})'$, à la place de la primitive : on cherche une fonction dont la dérivée est $f$.", "dérivée de la puissance écrite à la place de la primitive"),
            L(`${lam === 1 ? "" : lam}${uTex}^{${n + 1}}`, (x) => lam * u(x) ** (n + 1), "Tu as monté l’exposant sans diviser par $n + 1$ : $\\left(u^{n+1}\\right)' = (n+1)u'u^{n}$.", ER.un),
            L(`${cf(ff)}${quad ? "x^{2}" : "x"}${uTex}^{${n + 1}}`, (x) => ff.v * (quad ? x * x : x) * u(x) ** (n + 1), pasPrim, "primitive calculée facteur par facteur")];
        } else if (kind === "ln") {
          f = (x) => lam * du(x) / u(x);
          // jamais de fraction à double signe : p < 0 → on change le signe en haut et en bas (même fraction)
          ftex = !quad && p < 0 ? `\\dfrac{${-lam * p}}{${polyTex([Q(-q0), Q(-p)])}}` : `\\dfrac{${quad ? `${2 * lam}x` : `${lam * p}`}}{${ut}}`;
          const bonT = `${lamTex}\\ln\\left|${ut}\\right|`;
          c = [L(bonT, (x) => lam * Math.log(Math.abs(u(x)))),
            L(`-\\dfrac{${lamTex || 1}}{${ut}}`.replace("\\dfrac{1}", "\\dfrac{1}"), (x) => -lam / u(x), "Tu as pris $-\\dfrac{1}{u}$, la primitive de $\\dfrac{u'}{u^{2}}$. Ici le dénominateur n’est pas au carré : $f$ est de la forme $\\dfrac{u'}{u}$, de primitive $\\ln|u|$.", "primitive de u′/u prise pour −1/u, ou de u′/u² pour un logarithme"),
            ...(uMoins ? [Object.assign(L(`${lamTex}\\ln\\left(${ut}\\right)`, (x) => lam * Math.log(u(x)), "Tu as écrit $\\ln(u)$ alors que $u$ est négatif sur l’intervalle : $\\ln(u)$ n’y existe pas, il faut $\\ln|u|$.", "ln u écrit quand u est négatif sur l’intervalle"), { nd: true })] : []),
            ...(quad ? [L(`${lamTex}\\ln\\left|2x\\right|`, (x) => lam * Math.log(Math.abs(2 * x)), "Tu as pris le logarithme de $u'$ au lieu de celui de $u$ : la primitive de $\\dfrac{u'}{u}$ est $\\ln|u|$.", "ln(u′) écrit à la place de ln(u)")] : []),
            ...(lam !== 1 ? [L(`\\ln\\left|${ut}\\right|`, (x) => Math.log(Math.abs(u(x))), aj, ER.fac)] : [])];
        } else if (kind === "inv2") {
          f = (x) => lam * du(x) / u(x) ** 2; ftex = `\\dfrac{${quad ? `${2 * lam}x` : `${lam * p}`}}{\\left(${ut}\\right)^{2}}`;
          c = [L(`-\\dfrac{${lamTex || ""}${lamTex ? "" : ""}}{${ut}}`.replace("\\dfrac{}", "\\dfrac{1}"), (x) => -lam / u(x)),
            L(`${lamTex}\\ln\\left|${ut}\\right|`, (x) => lam * Math.log(Math.abs(u(x))), "Tu as pris un logarithme : $\\ln|u|$ est la primitive de $\\dfrac{u'}{u}$. Ici le dénominateur est au carré : une primitive de $\\dfrac{u'}{u^{2}}$ est $-\\dfrac{1}{u}$.", "primitive de u′/u prise pour −1/u, ou de u′/u² pour un logarithme"),
            // la vraie dérivée de f : −2λp²/u³ (u affine) ; 2λ(c − 3x²)/u³ (u = x² + c)
            L(quad ? `\\dfrac{${2 * lam}\\left(${c0} - 3x^{2}\\right)}{\\left(${ut}\\right)^{3}}` : `-\\dfrac{${2 * lam * p * p}}{\\left(${ut}\\right)^{3}}`, (x) => (quad ? 2 * lam * (c0 - 3 * x * x) : -2 * lam * p * p) / u(x) ** 3, "Tu as dérivé au lieu de chercher une primitive.", ER.pd),
            ...(lam !== 1 ? [L(`-\\dfrac{1}{${ut}}`, (x) => -1 / u(x), aj, ER.fac)] : [])];
        } else if (kind === "sqrt") {
          f = (x) => lam * du(x) / Math.sqrt(u(x)); ftex = `\\dfrac{${quad ? `${2 * lam}x` : `${lam * p}`}}{\\sqrt{${ut}}}`;
          c = [L(`${2 * lam}\\sqrt{${ut}}`, (x) => 2 * lam * Math.sqrt(u(x))),
            L(`${lamTex}\\sqrt{${ut}}`, (x) => lam * Math.sqrt(u(x)), "Tu as oublié le facteur 2 : $\\left(\\sqrt{u}\\right)' = \\dfrac{u'}{2\\sqrt{u}}$, donc une primitive de $\\dfrac{u'}{\\sqrt{u}}$ est $2\\sqrt{u}$.", ER.fac),
            L(`\\dfrac{${lamTex}\\sqrt{${ut}}}{2}`, (x) => lam * Math.sqrt(u(x)) / 2, "Tu as divisé par 2 au lieu de multiplier : une primitive de $\\dfrac{u'}{\\sqrt{u}}$ est $2\\sqrt{u}$.", ER.fac)];
        } else if (kind === "exp") {
          f = (x) => lam * du(x) * Math.exp(u(x)); ftex = `${coefF}\\mathrm{e}^{${ut}}`;
          c = [L(`${lamTex}\\mathrm{e}^{${ut}}`, (x) => lam * Math.exp(u(x))),
            L(`${cf(Q(lam * (quad ? 1 : p)))}${quad ? "x^{2}" : "x"}\\mathrm{e}^{${ut}}`, (x) => lam * facP(x) * Math.exp(u(x)), pasPrim, "primitive calculée facteur par facteur"),
            L(`${coefF}\\mathrm{e}^{${ut}}`, (x) => lam * du(x) * Math.exp(u(x)), "Tu as recopié $f$ : la dérivée de $\\mathrm{e}^{u}$ est $u'\\mathrm{e}^{u}$, ce qui change le facteur.", ER.recopie),
            ...(lam !== 1 ? [L(`\\mathrm{e}^{${ut}}`, (x) => Math.exp(u(x)), aj, ER.fac)] : [])];
        } else if (kind === "cos") {
          f = (x) => lam * Math.cos(p * x + q0); ftex = `${lamTex}\\cos\\left(${ut}\\right)`;
          const kc = Q(lam, p);
          c = [L(`${cf(kc)}\\sin\\left(${ut}\\right)`, (x) => (lam / p) * Math.sin(p * x + q0)),
            L(`${lamTex}\\sin\\left(${ut}\\right)`, (x) => lam * Math.sin(p * x + q0), "Tu as oublié de diviser par $p$ : $\\left(\\sin(px+q)\\right)' = p\\cos(px+q)$.", ER.trig),
            L(`${cf(kc.neg())}\\sin\\left(${ut}\\right)`, (x) => -(lam / p) * Math.sin(p * x + q0), "Tu as pris le facteur $-\\dfrac{1}{p}$ au lieu de $\\dfrac{1}{p}$ : $\\left(\\sin(px+q)\\right)' = p\\cos(px+q)$, donc on divise par $p$ en gardant son signe.", ER.trig)];
        } else {
          f = (x) => lam * Math.sin(p * x + q0); ftex = `${lamTex}\\sin\\left(${ut}\\right)`;
          const kc = Q(-lam, p);
          c = [L(`${cf(kc)}\\cos\\left(${ut}\\right)`, (x) => -(lam / p) * Math.cos(p * x + q0)),
            L(`${cf(kc.neg())}\\cos\\left(${ut}\\right)`, (x) => (lam / p) * Math.cos(p * x + q0), "Tu as pris le facteur $\\dfrac{1}{p}$ au lieu de $-\\dfrac{1}{p}$ : $\\left(\\cos(px+q)\\right)' = -p\\sin(px+q)$, donc une primitive de $\\sin$ s’écrit avec $-\\cos$.", ER.trig),
            L(`-${lamTex}\\cos\\left(${ut}\\right)`, (x) => -lam * Math.cos(p * x + q0), "Tu as oublié de diviser par $p$ : $\\left(\\cos(px+q)\\right)' = -p\\sin(px+q)$.", ER.trig)];
        }
        if (trig && Math.abs(p) === 1) continue;
        // un leurre ne s'annonce pas, et ne vaut pas une primitive
        let bons;
        try { bons = jug(c, f, ptsI); } catch (e) { if (/bonne réponse/.test(e.message)) throw new Error(e.message + " [" + kind + "]"); continue; }
        if (bons.length < 2 || !distincts([c[0], ...bons], ptsI)) continue;
        const choisis = h.melange(bons).slice(0, 2);
        const options = [c[0], ...choisis];
        const Itxt = I === "\\mathbb{R}" ? I : I;
        return {
          enonce: `<p>Soit $f$ la fonction définie sur $${Itxt}$ par $f(x) = ${ftex}$.</p>`,
          questions: [{ type: "qcm", q: `Déterminer une primitive de $f$ sur $${Itxt}$.`, sujet: "les formules de primitives lues à l’envers", options: h.melange(options.map(opt)) }],
          correction: [
            { t: `On repère $u(x) = ${ut}$ et $u'(x) = ${trig ? p : duTex}$ dans $f(x)$.` },
            { tex: `F(x) = ${c[0].t}`, r: "La formule de la table, la constante ajustée." },
            { tex: `F'(x) = ${ftex} = f(x)`, r: "On vérifie en dérivant : on retrouve $f$." },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 3 — montrer que F est une primitive de f : la première ligne de F′, puis la conclusion */
  {
    id: "verifier-primitive",
    titre: "Montrer que F est une primitive de f",
    niveau: 1,
    capacites: CAP_COMP,
    erreurs: ["dérivée d’un produit mal écrite : signe − entre les deux termes", "dérivée d’un produit mal écrite : u′ à la place de u dans le second terme", "primitive vérifiée en dérivant f au lieu de F", "primitive vérifiée par des valeurs en un point"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["exp", "exp", "xlnx", "axb", "racine"]);
        let I = "\\mathbb{R}", Ft, ft, ligne, fausse1, fausse2, fn, Fn, simpl;
        if (kind === "exp") {
          const s = h.pick([1, -1]), a = h.pick([-3, -2, -1, 1, 2, 3]), b = h.int(-4, 4), c0 = h.int(-4, 4);
          const P = [Q(c0), Q(b), Q(a)], dP = polyDer(P);
          const R = P.map((cc, k) => cc.mul(Q(s)).add(dP[k] || Q(0)));       // P′ + sP
          const e = s === 1 ? "\\mathrm{e}^{x}" : "\\mathrm{e}^{-x}";
          Ft = `\\left(${polyTex(P)}\\right)${e}`; ft = `\\left(${polyTex(R)}\\right)${e}`;
          Fn = (x) => polyEval(P, x) * Math.exp(s * x); fn = (x) => polyEval(R, x) * Math.exp(s * x);
          const ev = s === 1 ? e : `\\left(-${e}\\right)`;                // la dérivée de v = e^{sx}, entre parenthèses
          ligne = `F'(x) = \\left(${polyTex(dP)}\\right)${e} + \\left(${polyTex(P)}\\right)\\times ${ev}`;
          fausse1 = `F'(x) = \\left(${polyTex(dP)}\\right)${e} - \\left(${polyTex(P)}\\right)\\times ${ev}`;
          fausse2 = `F'(x) = \\left(${polyTex(dP)}\\right)${e} + \\left(${polyTex(dP)}\\right)\\times ${ev}`;
          const v1 = (x) => (polyEval(dP, x) - polyEval(P, x) * s) * Math.exp(s * x), v2 = (x) => polyEval(dP, x) * (1 + s) * Math.exp(s * x);
          if ([v1, v2].some((g) => [0.5, 1.5].every((x) => Math.abs(g(x) - fn(x)) < 1e-6)) || [0.5, 1.5].every((x) => Math.abs(v1(x) - v2(x)) < 1e-6)) continue;
          simpl = true;
        } else if (kind === "xlnx") {
          I = "]0 ; +\\infty["; Ft = "x\\ln x - x"; ft = "\\ln x"; Fn = (x) => x * Math.log(x) - x; fn = (x) => Math.log(x);
          ligne = "F'(x) = \\ln x + x\\times\\dfrac{1}{x} - 1"; fausse1 = "F'(x) = \\ln x - x\\times\\dfrac{1}{x} - 1"; fausse2 = "F'(x) = \\ln x + 1\\times\\dfrac{1}{x} - 1";
        } else if (kind === "axb") {
          I = "]0 ; +\\infty["; const a = h.pick([1, 2, 3, -1, -2]), b = h.pick([-3, -2, -1, 1, 2, 3]);
          Ft = `\\left(${polyTex([Q(b), Q(a)])}\\right)\\ln x`; Fn = (x) => (a * x + b) * Math.log(x);
          ft = `${a === 1 ? "" : a === -1 ? "-" : a}\\ln x + ${a === 1 ? "" : a}${b < 0 ? "" : ""}`; // remplacé ci-dessous
          const cst = `${a} ${plus(Q(b)).startsWith("-") ? "" : "+"}`; // non utilisé
          fn = (x) => a * Math.log(x) + a + b / x;
          ft = `${a === 1 ? "" : a === -1 ? "-" : a}\\ln x ${plus(Q(a))} ${b < 0 ? `- \\dfrac{${-b}}{x}` : `+ \\dfrac{${b}}{x}`}`;
          ligne = `F'(x) = ${a === 1 ? "" : a === -1 ? "-" : a}\\ln x + \\left(${polyTex([Q(b), Q(a)])}\\right)\\times\\dfrac{1}{x}`;
          fausse1 = `F'(x) = ${a === 1 ? "" : a === -1 ? "-" : a}\\ln x - \\left(${polyTex([Q(b), Q(a)])}\\right)\\times\\dfrac{1}{x}`; fausse2 = `F'(x) = ${a === 1 ? "" : a === -1 ? "-" : a}\\ln x ${a < 0 ? "-" : "+"} ${Math.abs(a)}\\times\\dfrac{1}{x}`;
        } else {
          I = "]0 ; +\\infty["; const al = h.pick([-2, -1, 1, 2, 3]), be = h.pick([2, 4]);
          Ft = `x\\left(${al} + ${be}\\sqrt{x} - \\ln x\\right)`; Fn = (x) => x * (al + be * Math.sqrt(x) - Math.log(x));
          fn = (x) => al + 1.5 * be * Math.sqrt(x) - Math.log(x) - 1;
          const cc = al - 1;
          ft = `${cc === 0 ? "" : cc} ${cc === 0 ? "" : "+"} ${1.5 * be}\\sqrt{x} - \\ln x`.trim().replace(/^\+ /, "");
          ligne = `F'(x) = 1\\times\\left(${al} + ${be}\\sqrt{x} - \\ln x\\right) + x\\times\\left(\\dfrac{${be}}{2\\sqrt{x}} - \\dfrac{1}{x}\\right)`;
          fausse1 = `F'(x) = 1\\times\\left(${al} + ${be}\\sqrt{x} - \\ln x\\right) - x\\times\\left(\\dfrac{${be}}{2\\sqrt{x}} - \\dfrac{1}{x}\\right)`; fausse2 = `F'(x) = 1\\times\\left(${al} + ${be}\\sqrt{x} - \\ln x\\right) + 1\\times\\left(\\dfrac{${be}}{2\\sqrt{x}} - \\dfrac{1}{x}\\right)`;
        }
        if (!estPrimitive(Fn, fn, kind === "exp" || kind === "xlnx" ? [0.6, 1.4, 2.2] : [0.6, 1.4, 2.2])) throw new Error("verifier-primitive : F n'est pas une primitive de f (" + kind + ")");
        const chaine = (u) => ({ t: u });
        const ex = `<p>Soit $F$ et $f$ les fonctions définies sur $${I}$ par $F(x) = ${Ft}$ et $f(x) = ${ft.replace(/\s+/g, " ")}$.</p><p>Montrer que $F$ est une primitive de $f$ sur $${I}$. On rédige en deux lignes.</p>`;
        return {
          enonce: ex,
          questions: [
            { type: "qcm", q: "Ligne 1 : que vaut $F'(x)$ ?", sujet: "dériver un produit pour vérifier une primitive", options: h.melange([
              { t: `$${ligne}$`, ok: true },
              { t: `$${fausse1}$`, fb: "Tu as mis un signe − entre les deux termes : la dérivée d’un produit s’écrit avec un signe +, $(uv)' = u'v + uv'$.", erreur: "dérivée d’un produit mal écrite : signe − entre les deux termes" },
              { t: `$${fausse2}$`, fb: "Dans le second terme, tu as dérivé $u$ en plus de $v$ : la formule est $(uv)' = u'v + uv'$, où $u$ reste intact devant $v'$.", erreur: "dérivée d’un produit mal écrite : u′ à la place de u dans le second terme" },
            ]) },
            { type: "qcm", q: "Ligne 2 : la conclusion ?", sujet: "ce qu’il faut vérifier pour une primitive", options: h.melange([
              { t: "on dérive $F$ et l’on retrouve $f$ sur l’intervalle", ok: true },
              { t: "on dérive $f$ et l’on retrouve $F$ sur l’intervalle", fb: "Tu as inversé le rôle des deux fonctions : c’est la primitive proposée, $F$, qu’on dérive.", erreur: "primitive vérifiée en dérivant f au lieu de F" },
              { t: "on compare $F(x)$ et $f(x)$ en un point de l’intervalle", fb: "Deux fonctions peuvent valoir la même chose en un point sans que l’une soit la dérivée de l’autre : la définition demande $F' = f$ sur tout l’intervalle.", erreur: "primitive vérifiée par des valeurs en un point" },
            ]) },
          ],
          correction: [
            { tex: ligne, r: "La dérivée d’un produit : $(uv)' = u'v + uv'$." },
            { tex: `F'(x) = ${ft.replace(/\s+/g, " ")} = f(x)`, r: "On simplifie : on retrouve $f$." },
            { t: `$F$ est dérivable sur $${I}$ et $F' = f$ : $F$ est une primitive de $f$ sur $${I}$.` },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 4 — la primitive qui vérifie une condition */
  {
    id: "primitive-condition",
    titre: "La primitive qui vérifie une condition",
    niveau: 1,
    capacites: CAP_COND,
    erreurs: ["constante prise égale à la valeur voulue : C = y₀", "f évaluée là où il faut F : C = y₀ − f(x₀)", "constante oubliée : la primitive sans C"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const x0 = h.pick([-1, 0, 1, 2]), y0 = h.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]);
        if (h.int(0, 3) > 0) {
          const deg = h.int(1, 2), cs = Array.from({ length: deg + 1 }, () => Q(h.int(-4, 4)));
          if (cs[deg].n === 0) continue;
          const F0 = polyInt(cs);
          const f0 = polyEvalFr(cs, Q(x0)), F0x = polyEvalFr(F0, Q(x0)), C = Q(y0).sub(F0x), Cf = Q(y0).sub(f0);
          // la bonne constante n'est jamais la seule fractionnaire : les leurres y₀ et y₀ − f(x₀) sont entiers
          if (F0x.n === 0 || F0x.eq(f0) || C.n === 0 || C.d !== 1 || Cf.eq(C) || Cf.n === 0 || Q(y0).eq(C) || Q(y0).eq(Cf)) continue;
          const fm = (c) => `${polyTex(F0)} ${plus(c)}`;
          const rep = (c) => `$${polyTex(F0)} ${c.n === 0 ? "" : plus(c)}$`;
          return {
            enonce: `<p>Soit $f(x) = ${polyTex(cs)}$, définie sur $\\mathbb{R}$.</p>`,
            questions: [{ type: "qcm", q: `Déterminer la primitive $F$ de $f$ sur $\\mathbb{R}$ telle que $F(${x0}) = ${y0}$.`, sujet: "choisir la primitive qui vérifie une condition", options: h.melange([
              { t: `$F(x) = ${fm(C)}$`, ok: true },
              { t: `$F(x) = ${fm(Q(y0))}$`, fb: `Tu as pris $C = ${y0}$, la valeur voulue. $C$ n’est pas $F(${x0})$ : la partie $${polyTex(F0)}$ vaut déjà $${F0x.tex()}$ en $${x0}$.`, erreur: "constante prise égale à la valeur voulue : C = y₀" },
              { t: `$F(x) = ${fm(Cf)}$`, fb: `Tu as retranché $f(${x0}) = ${f0.tex()}$ à $${y0}$. La condition porte sur $F$, pas sur $f$ : $F(${x0}) = ${F0x.tex()} + C$.`, erreur: "f évaluée là où il faut F : C = y₀ − f(x₀)" },
              { t: `$F(x) = ${polyTex(F0)}$`, fb: `Tu as oublié la constante : une primitive est définie à une constante près, et c’est la condition qui la fixe.`, erreur: "constante oubliée : la primitive sans C" },
            ]) }],
            correction: [
              { tex: `F(x) = ${polyTex(F0)} + C`, r: "Les primitives de $f$ sur $\\mathbb{R}$ : une primitive, plus une constante." },
              { tex: `F(${x0}) = ${F0x.tex()} + C = ${y0}`, r: "La condition porte sur $F$." },
              { tex: `C = ${C.tex()}`, r: `Donc $F(x) = ${fm(C)}$.` },
            ],
          };
        }
        // f(x) = k e^{px}
        const k = h.int(1, 6), p = h.pick([-2, -1, 2, 3]);
        const F0x = (k / p) * Math.exp(p * x0), fx0 = k * Math.exp(p * x0);
        const cfe = Q(k, p), ex0 = p * x0 === 1 ? "\\mathrm{e}" : `\\mathrm{e}^{${p * x0}}`, ep = polyTex([Q(0), Q(p)]);
        if (x0 === 0 || Math.abs(F0x - fx0) < 1e-9) continue;
        const Ft = `${cf(cfe)}\\mathrm{e}^{${ep}}`, fT = `${k === 1 ? "" : k}\\mathrm{e}^{${ep}}`;
        const aF = cfe.n < 0 ? cfe.neg() : cfe, aFt = cf(aF);
        // C = y₀ − F₀(x₀) : le signe de F₀(x₀) décide du « + » ou du « − »
        const exacte = `${plus(Q(y0))} ${cfe.n < 0 ? "+" : "-"} ${aFt}${ex0}`;
        const mauvaise = `${plus(Q(y0))} - ${k === 1 ? "" : k}${ex0}`;
        return {
          enonce: `<p>Soit $f(x) = ${fT}$, définie sur $\\mathbb{R}$.</p>`,
          questions: [{ type: "qcm", q: `Déterminer la primitive $F$ de $f$ sur $\\mathbb{R}$ telle que $F(${x0}) = ${y0}$.`, sujet: "choisir la primitive qui vérifie une condition", options: h.melange([
            { t: `$F(x) = ${Ft} ${exacte}$`, ok: true },
            { t: `$F(x) = ${Ft} ${plus(Q(y0))}$`, fb: `Tu as pris $C = ${y0}$, la valeur voulue. $C$ n’est pas $F(${x0})$ : la partie $${Ft}$ vaut déjà $${cf(cfe)}${ex0}$ en $${x0}$.`, erreur: "constante prise égale à la valeur voulue : C = y₀" },
            { t: `$F(x) = ${Ft} ${mauvaise}$`, fb: `Tu as retranché $f(${x0}) = ${k === 1 ? "" : k}${ex0}$ à $${y0}$. La condition porte sur $F$, pas sur $f$.`, erreur: "f évaluée là où il faut F : C = y₀ − f(x₀)" },
            { t: `$F(x) = ${Ft}$`, fb: `Tu as oublié la constante : une primitive est définie à une constante près, et c’est la condition qui la fixe.`, erreur: "constante oubliée : la primitive sans C" },
          ]) }],
          correction: [
            { tex: `F(x) = ${Ft} + C`, r: "Les primitives de $f$ sur $\\mathbb{R}$." },
            { tex: `F(${x0}) = ${cf(cfe)}${ex0} + C = ${y0}`, r: "La condition porte sur $F$." },
            { tex: `C = ${y0} ${cfe.n < 0 ? "+" : "-"} ${aFt}${ex0}`, r: `Donc $F(x) = ${Ft} ${exacte}$.` },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 5 — calculer une intégrale : F(b) − F(a) */
  {
    id: "integrale-calcul",
    titre: "Calculer une intégrale",
    niveau: 2,
    capacites: CAP_INT,
    erreurs: ["bornes inversées : F(a) − F(b)", "F(b) seul : F(a) oublié", "f évaluée aux bornes au lieu de F : f(b) − f(a)", "constante ajoutée au résultat", ER.fac, "F(b) + F(a) au lieu de F(b) − F(a)"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const a = h.int(-2, 2), b = a + h.int(1, 3);
        const L = (t, v) => ({ t, v });
        let f, ftex, Ft, Fa, Fb, fa, fb, ans, Pr, cst = h.int(2, 5);
        const mode = h.pick(["poly", "poly", "exp", "pow", "ln", "expx2"]);
        if (mode === "poly") {
          const deg = h.int(1, 3), cs = Array.from({ length: deg + 1 }, () => Q(h.int(-4, 4)));
          if (cs[deg].n === 0) continue;
          const F0 = polyInt(cs), A = polyEvalFr(F0, Q(a)), B = polyEvalFr(F0, Q(b)), fA = polyEvalFr(cs, Q(a)), fB = polyEvalFr(cs, Q(b));
          const res = B.sub(A);
          if (A.n === 0 || res.n === 0 || fB.sub(fA).eq(res) || A.neg().add(B).eq(B) ) continue;
          ftex = polyTex(cs); Ft = polyTex(F0);
          ans = L(res.tex(), res.v);
          const oth = [L(res.neg().tex(), -res.v), L(B.tex(), B.v), L(fB.sub(fA).tex(), fB.sub(fA).v), L(res.add(Q(cst)).tex(), res.v + cst)];
          Pr = { ans, oth, F: `${Ft}`, A: A.tex(), B: B.tex() };
        } else if (mode === "exp") {
          const k = h.int(1, 4), b1 = h.int(1, 2);
          const fT = `${k === 1 ? "" : k}\\mathrm{e}^{x}`;
          const eb = b1 === 1 ? "\\mathrm{e}" : `\\mathrm{e}^{${b1}}`;
          const kT = k === 1 ? "" : String(k);
          const par = (t) => (k === 1 ? t : `${kT}\\left(${t}\\right)`);
          ans = L(par(`${eb} - 1`), k * (Math.exp(b1) - 1));
          const oth = [L(par(`1 - ${eb}`), k * (1 - Math.exp(b1))), L(`${kT}${eb}`, k * Math.exp(b1)), L(par(`${eb} + 1`), k * (Math.exp(b1) + 1))];
          // f(b) − f(a) = F(b) − F(a) pour eˣ : on remplace ce leurre par une constante ajoutée seulement
          return {
            enonce: `<p>Calculer l’intégrale $I = \\displaystyle\\int_{0}^{${b1}} ${fT}\\,\\mathrm{d}x$.</p>`,
            questions: [{ type: "qcm", q: "Que vaut $I$ ?", sujet: "calculer une intégrale avec une primitive", options: h.melange(sansDoublonT([
              { t: `$${ans.t}$`, ok: true },
              { t: `$${oth[0].t}$`, fb: "Tu as écrit $F(a) - F(b)$ : la borne du haut vient en premier, $F(b) - F(a)$.", erreur: "bornes inversées : F(a) − F(b)" },
              { t: `$${oth[1].t}$`, fb: "Tu as oublié de retrancher $F(a)$, qui vaut ici $" + k + "$ et non $0$.", erreur: "F(b) seul : F(a) oublié" },
              { t: `$${oth[2].t}$`, fb: "Tu as additionné $F(b)$ et $F(a)$ au lieu de les soustraire : c’est $F(b) - F(a)$.", erreur: "F(b) + F(a) au lieu de F(b) − F(a)" },
            ])) }],
            correction: [
              { tex: `F(x) = ${kT}\\mathrm{e}^{x}`, r: "Une primitive de $f$." },
              { tex: `I = F(${b1}) - F(0) = ${kT}${eb} - ${kT}\\mathrm{e}^{0} = ${ans.t}`, r: "$F(b) - F(a)$, avec $\\mathrm{e}^{0} = 1$." },
            ],
          };
        } else if (mode === "pow") {
          // ∫ₐᵇ 2x(x² + c)ⁿ dx = [(x² + c)^{n+1}/(n+1)]ₐᵇ
          const c0 = h.int(1, 3), n = h.pick([2, 3]);
          const fP = (x) => (x * x + c0) ** (n + 1) / (n + 1);
          const A = Q((a * a + c0) ** (n + 1), n + 1), B = Q((b * b + c0) ** (n + 1), n + 1), res = B.sub(A);
          const fA = 2 * a * (a * a + c0) ** n, fB = 2 * b * (b * b + c0) ** n;
          if (A.n === 0 || res.n === 0 || Math.abs(fB - fA - res.v) < 1e-9) continue;
          const base = `x^{2} + ${c0}`;
          const fT = `2x\\left(${base}\\right)^{${n}}`;
          return {
            enonce: `<p>Calculer l’intégrale $I = \\displaystyle\\int_{${a}}^{${b}} ${fT}\\,\\mathrm{d}x$.</p>`,
            questions: [{ type: "qcm", q: "Que vaut $I$ ?", sujet: "calculer une intégrale avec une primitive", options: h.melange(sansDoublonT([
              { t: `$${res.tex()}$`, ok: true },
              { t: `$${res.neg().tex()}$`, fb: "Tu as écrit $F(a) - F(b)$ : la borne du haut vient en premier, $F(b) - F(a)$.", erreur: "bornes inversées : F(a) − F(b)" },
              { t: `$${B.tex()}$`, fb: `Tu as oublié de retrancher $F(${a})$, qui vaut $${A.tex()}$.`, erreur: "F(b) seul : F(a) oublié" },
              { t: `$${Q(fB - fA).tex()}$`, fb: "Tu as évalué $f$ aux bornes : $f(b) - f(a)$. Il faut évaluer la primitive $F$.", erreur: "f évaluée aux bornes au lieu de F : f(b) − f(a)" },
            ])) }],
            correction: [
              { tex: `F(x) = \\dfrac{\\left(${base}\\right)^{${n + 1}}}{${n + 1}}`, r: "$f = u'u^{n}$ avec $u = " + base + "$ : une primitive est $\\dfrac{u^{n+1}}{n+1}$." },
              { tex: `I = F(${b}) - F(${a}) = ${B.tex()} - ${A.n < 0 ? `\\left(${A.tex()}\\right)` : A.tex()} = ${res.tex()}`, r: "$F(b) - F(a)$." },
            ],
          };
        } else if (mode === "ln") {
          // ∫ₐᵇ 2x/(x² + c) dx = ln(b² + c) − ln(a² + c)
          const c0 = h.int(1, 3);
          const A = a * a + c0, B = b * b + c0;
          if (A === B || A === 1) continue;
          const fT = `\\dfrac{2x}{x^{2} + ${c0}}`;
          const res = `\\ln ${B} - \\ln ${A}`;
          return {
            enonce: `<p>Calculer l’intégrale $I = \\displaystyle\\int_{${a}}^{${b}} ${fT}\\,\\mathrm{d}x$.</p>`,
            questions: [{ type: "qcm", q: "Que vaut $I$ ?", sujet: "calculer une intégrale avec une primitive", options: h.melange(sansDoublonT([
              { t: `$${res}$`, ok: true },
              { t: `$\\ln ${A} - \\ln ${B}$`, fb: "Tu as écrit $F(a) - F(b)$ : la borne du haut vient en premier, $F(b) - F(a)$.", erreur: "bornes inversées : F(a) − F(b)" },
              { t: `$\\ln ${B}$`, fb: `Tu as oublié de retrancher $F(${a}) = \\ln ${A}$.`, erreur: "F(b) seul : F(a) oublié" },
              { t: `$${Q(2 * b, B).sub(Q(2 * a, A)).tex()}$`, fb: "Tu as évalué $f$ aux bornes : $f(b) - f(a)$. Il faut évaluer la primitive $F$.", erreur: "f évaluée aux bornes au lieu de F : f(b) − f(a)" },
            ])) }],
            correction: [
              { tex: `F(x) = \\ln\\left(x^{2} + ${c0}\\right)`, r: "$f = \\dfrac{u'}{u}$ avec $u = x^{2} + " + c0 + " > 0$ : une primitive est $\\ln u$." },
              { tex: `I = F(${b}) - F(${a}) = \\ln ${B} - \\ln ${A}`, r: "$F(b) - F(a)$." },
            ],
          };
        } else {
          // ∫ₐᵇ x e^{x²} dx = (e^{b²} − e^{a²})/2
          const a2 = a * a, b2 = b * b;
          if (a2 === b2) continue;
          const eT = (n) => (n === 0 ? "1" : n === 1 ? "\\mathrm{e}" : `\\mathrm{e}^{${n}}`);
          const res = `\\dfrac{${eT(b2)} - ${eT(a2)}}{2}`;
          return {
            enonce: `<p>Calculer l’intégrale $I = \\displaystyle\\int_{${a}}^{${b}} x\\,\\mathrm{e}^{x^{2}}\\,\\mathrm{d}x$.</p>`,
            questions: [{ type: "qcm", q: "Que vaut $I$ ?", sujet: "calculer une intégrale avec une primitive", options: h.melange(sansDoublonT([
              { t: `$${res}$`, ok: true },
              { t: `$\\dfrac{${eT(a2)} - ${eT(b2)}}{2}$`, fb: "Tu as écrit $F(a) - F(b)$ : la borne du haut vient en premier, $F(b) - F(a)$.", erreur: "bornes inversées : F(a) − F(b)" },
              { t: `$${eT(b2)} - ${eT(a2)}$`, fb: "Tu as oublié le facteur $\\dfrac{1}{2}$ : une primitive de $x\\mathrm{e}^{x^{2}}$ est $\\dfrac{\\mathrm{e}^{x^{2}}}{2}$.", erreur: ER.fac },
              { t: `$\\dfrac{${eT(b2)}}{2}$`, fb: `Tu as oublié de retrancher $F(${a})$.`, erreur: "F(b) seul : F(a) oublié" },
            ])) }],
            correction: [
              { tex: `F(x) = \\dfrac{\\mathrm{e}^{x^{2}}}{2}`, r: "$f = \\dfrac{1}{2}u'\\mathrm{e}^{u}$ avec $u = x^{2}$." },
              { tex: `I = F(${b}) - F(${a}) = ${res}`, r: "$F(b) - F(a)$." },
            ],
          };
        }
        const intT = `\\displaystyle\\int_{${a}}^{${b}} \\left(${ftex}\\right)\\mathrm{d}x`;
        const opts = [{ t: `$${Pr.ans.t}$`, ok: true },
          { t: `$${Pr.oth[0].t}$`, fb: "Tu as écrit $F(a) - F(b)$ : la borne du haut vient en premier, $F(b) - F(a)$.", erreur: "bornes inversées : F(a) − F(b)" },
          { t: `$${Pr.oth[1].t}$`, fb: `Tu as oublié de retrancher $F(${a}) = ${Pr.A}$.`, erreur: "F(b) seul : F(a) oublié" },
          { t: `$${Pr.oth[2].t}$`, fb: "Tu as évalué $f$ aux bornes : $f(b) - f(a)$. Il faut évaluer la primitive $F$.", erreur: "f évaluée aux bornes au lieu de F : f(b) − f(a)" }];
        if (new Set(opts.map((o) => o.t)).size !== opts.length) continue;
        return {
          enonce: `<p>Calculer l’intégrale $I = ${intT}$.</p>`,
          questions: [{ type: "qcm", q: "Que vaut $I$ ?", sujet: "calculer une intégrale avec une primitive", options: h.melange(opts) }],
          correction: [
            { tex: `F(x) = ${Pr.F}`, r: "Une primitive de $f$, terme à terme." },
            { tex: `I = F(${b}) - F(${a}) = ${Pr.B} - ${Pr.A.startsWith("-") ? `\\left(${Pr.A}\\right)` : Pr.A} = ${Pr.ans.t}`, r: "$F(b) - F(a)$." },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 6 — les propriétés de l'intégrale */
  {
    id: "proprietes",
    titre: "Les propriétés de l’intégrale",
    niveau: 2,
    capacites: CAP_PRO,
    erreurs: ["Chasles lue comme une addition", "Chasles : orientation des bornes inversée", "coefficient ignoré dans une combinaison linéaire", "coefficient mis sur toute la combinaison", "intégrale d’un produit prise pour le produit des intégrales", "intégrale d’un produit prise pour la somme des intégrales", "positivité appliquée sans vérifier a ≤ b", "ordre appliqué sans vérifier a ≤ b", "positivité lue à l’envers", "ordre jugé inutilisable quand les bornes sont inversées", "bornes inversées prises pour une intégrale nulle", "intégrale d’une fonction positive prise pour nulle", "coefficient de f oublié en déduisant ∫ g", "signe de la soustraction inversé"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const mode = h.pick(["chasles", "lineaire", "signe", "ordre", "deduire", "produit"]);
        const v = () => h.pick([-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
        const Op = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
        if (mode === "chasles") {
          const a = h.int(-3, 0), c = a + h.int(1, 2), b = c + h.int(1, 3), P = v(), R = v();
          if (R === 0 || P === R || P + R === P - R || P - R === R - P) continue;
          const ans = P - R;
          const ops = [Op(String(ans), true), Op(String(P + R), false, `Tu as additionné $${P}$ et $${R}$. $\\int_{${a}}^{${b}}$ est la somme des deux morceaux : on retranche celui qu’on connaît.`, "Chasles lue comme une addition"), Op(String(R - P), false, `Tu as inversé l’ordre : $\\int_{${c}}^{${b}} f = \\int_{${a}}^{${b}} f - \\int_{${a}}^{${c}} f$, pas l’opposé.`, "Chasles : orientation des bornes inversée")];
          if (new Set([ans, P + R, R - P]).size < 3) continue;
          return { enonce: `<p>$f$ est continue sur $[${a} ; ${b}]$. On donne $\\displaystyle\\int_{${a}}^{${b}} f(x)\\,\\mathrm{d}x = ${P}$ et $\\displaystyle\\int_{${a}}^{${c}} f(x)\\,\\mathrm{d}x = ${R}$.</p>`,
            questions: [{ type: "qcm", q: `Que vaut $\\displaystyle\\int_{${c}}^{${b}} f(x)\\,\\mathrm{d}x$ ?`, sujet: "la relation de Chasles", options: h.melange(ops.map((o) => ({ ...o, t: `$${o.t}$` }))) }],
            correction: [{ tex: `\\int_{${a}}^{${b}} f = \\int_{${a}}^{${c}} f + \\int_{${c}}^{${b}} f`, r: "La relation de Chasles." }, { tex: `\\int_{${c}}^{${b}} f = ${P} - ${R < 0 ? `\\left(${R}\\right)` : R} = ${ans}`, r: "On retranche le morceau connu." }] };
        }
        if (mode === "lineaire") {
          const al = h.pick([2, 3, -2, -3]), be = h.pick([-3, -2, -1, 1, 2, 3]), F = v(), G = v();
          if (be === al) continue;
          const ans = al * F + be * G, f1 = F + be * G, f2 = al * (F + be * G);
          if (new Set([ans, f1, f2]).size < 3) continue;
          const lc = `${al === 1 ? "" : al === -1 ? "-" : al}f ${be < 0 ? "-" : "+"} ${Math.abs(be) === 1 ? "" : Math.abs(be)}g`;
          return { enonce: `<p>$f$ et $g$ sont continues sur $[0 ; 1]$. On donne $\\displaystyle\\int_{0}^{1} f(x)\\,\\mathrm{d}x = ${F}$ et $\\displaystyle\\int_{0}^{1} g(x)\\,\\mathrm{d}x = ${G}$.</p>`,
            questions: [{ type: "qcm", q: `Que vaut $\\displaystyle\\int_{0}^{1} \\left(${lc}\\right)(x)\\,\\mathrm{d}x$ ?`, sujet: "la linéarité de l’intégrale", options: h.melange([Op(String(ans), true), Op(String(f1), false, `Tu as ignoré le coefficient $${al}$ : $\\int ${al}f = ${al}\\int f$.`, "coefficient ignoré dans une combinaison linéaire"), Op(String(f2), false, `Tu as mis le coefficient $${al}$ sur toute la combinaison : il ne multiplie que $f$.`, "coefficient mis sur toute la combinaison")].map((o) => ({ ...o, t: `$${o.t}$` }))) }],
            correction: [{ tex: `\\int_{0}^{1} \\left(${lc}\\right) = ${al}\\int_{0}^{1} f ${be < 0 ? "-" : "+"} ${Math.abs(be) === 1 ? "" : Math.abs(be)}\\int_{0}^{1} g`, r: "La linéarité : coefficient par coefficient." }, { tex: `= ${al}\\times${sg(F)} ${be < 0 ? "-" : "+"} ${Math.abs(be) === 1 ? "" : `${Math.abs(be)}\\times`}${sg(G)} = ${ans}`, r: "On remplace par les valeurs données." }] };
        }
        if (mode === "produit") {
          // f = px + r, g = qx : le produit se calcule, et les trois options sont trois nombres de même forme
          const p = 2 * h.pick([-3, -2, -1, 1, 2, 3]), r = h.pick([-4, -3, -2, -1, 1, 2, 3, 4]), q = 2 * h.pick([-3, -2, -1, 1, 2, 3]);
          const F = p / 2 + r, G = q / 2, prod = [Q(0), Q(r * q), Q(p * q)];
          const ans = Q(p * q, 3).add(Q(r * q, 2)), pr = Q(F * G), so = Q(F + G);
          // que des entiers : une fraction, seule de sa forme, désignerait la bonne réponse
          if (ans.d !== 1 || F === 0 || ans.n === 0 || ans.eq(pr) || ans.eq(so) || pr.eq(so) || sommeDeDeux([ans, pr, so])) continue;
          const ops = [Op(`$${ans.tex()}$`, true), Op(`$${pr.tex()}$`, false, "Tu as multiplié les intégrales : l’intégrale d’un produit n’est pas le produit des intégrales.", "intégrale d’un produit prise pour le produit des intégrales"), Op(`$${so.tex()}$`, false, "Tu as ajouté les intégrales : c’est la somme $f + g$ qui s’intègre terme à terme, pas le produit $fg$.", "intégrale d’un produit prise pour la somme des intégrales")];
          return { enonce: `<p>Soit $f(x) = ${polyTex([Q(r), Q(p)])}$ et $g(x) = ${cf(Q(q))}x$. On a déjà calculé $\\displaystyle\\int_{0}^{1} f(x)\\,\\mathrm{d}x = ${F}$ et $\\displaystyle\\int_{0}^{1} g(x)\\,\\mathrm{d}x = ${G}$.</p>`,
            questions: [{ type: "qcm", q: "Que vaut $\\displaystyle\\int_{0}^{1} f(x)\\,g(x)\\,\\mathrm{d}x$ ?", sujet: "l’intégrale d’un produit n’est pas le produit des intégrales", options: h.melange(ops) }],
            correction: [{ tex: `f(x)\\,g(x) = ${polyTex(prod)}`, r: "La linéarité ne donne rien pour un produit : on écrit d’abord la fonction produit, en développant." }, { tex: `\\int_{0}^{1} f(x)\\,g(x)\\,\\mathrm{d}x = \\left[${polyTex(polyInt(prod))}\\right]_{0}^{1} = ${ans.tex()}`, r: "Une primitive, terme à terme, puis $F(b) - F(a)$." }] };
        }
        if (mode === "signe") {
          const a = h.int(-3, 1), b = a + h.int(1, 4), inv = h.int(0, 2) === 0 ? false : true;
          const [lo, hi] = inv ? [b, a] : [a, b];
          const ok = inv ? "négatif ou nul" : "positif ou nul";
          const ko = inv ? "positif ou nul" : "négatif ou nul";
          const ops = inv
            ? [Op(`${ok}`, true), Op(`${ko}`, false, "Tu as appliqué la positivité sans regarder l’ordre des bornes : elle demande $a \\leq b$, et ici les bornes sont dans le désordre.", "positivité appliquée sans vérifier a ≤ b"), Op("nul", false, "Les bornes inversées ne rendent pas l’intégrale nulle : elles en changent le signe.", "bornes inversées prises pour une intégrale nulle")]
            : [Op(`${ok}`, true), Op(`${ko}`, false, "Tu as lu la positivité à l’envers : si $f \\geq 0$ et $a \\leq b$, l’intégrale est positive ou nulle.", "positivité lue à l’envers"), Op("nul", false, "Une fonction positive peut avoir une intégrale non nulle : seule $f = 0$ donne $0$.", "intégrale d’une fonction positive prise pour nulle")];
          return { enonce: `<p>$f$ est continue et positive sur $[${a} ; ${b}]$.</p>`,
            questions: [{ type: "qcm", q: `Quel est le signe de $\\displaystyle\\int_{${lo}}^{${hi}} f(x)\\,\\mathrm{d}x$ ?`, sujet: "la positivité de l’intégrale et les bornes dans le bon sens", options: h.melange(ops.map((o) => ({ ...o, t: o.t }))) }],
            correction: inv ? [{ t: `Les bornes sont dans le désordre : $\\displaystyle\\int_{${b}}^{${a}} f = -\\int_{${a}}^{${b}} f$.` }, { t: `Comme $${a} \\leq ${b}$ et $f \\geq 0$, $\\displaystyle\\int_{${a}}^{${b}} f \\geq 0$ : l’intégrale demandée est négative ou nulle.` }] : [{ t: `$${a} \\leq ${b}$ et $f \\geq 0$ sur $[${a} ; ${b}]$ : l’intégrale est positive ou nulle.` }] };
        }
        if (mode === "ordre") {
          const a = h.int(-2, 1), b = a + h.int(1, 3);
          const ops = [Op("$\\displaystyle\\int_{" + b + "}^{" + a + "} f \\geq \\int_{" + b + "}^{" + a + "} g$", true), Op("$\\displaystyle\\int_{" + b + "}^{" + a + "} f \\leq \\int_{" + b + "}^{" + a + "} g$", false, "Tu as appliqué l’ordre sans regarder les bornes : il demande $a \\leq b$. Ici les bornes sont inversées, ce qui renverse l’inégalité.", "ordre appliqué sans vérifier a ≤ b"), Op("on ne peut pas comparer ces deux intégrales", false, "On peut comparer : $f \\leq g$ sur $[" + a + " ; " + b + "]$ donne $\\displaystyle\\int_{" + a + "}^{" + b + "} f \\leq \\int_{" + a + "}^{" + b + "} g$, puis on inverse les bornes.", "ordre jugé inutilisable quand les bornes sont inversées")];
          return { enonce: `<p>$f$ et $g$ sont continues sur $[${a} ; ${b}]$, et $f(x) \\leq g(x)$ pour tout $x$ de $[${a} ; ${b}]$.</p>`,
            questions: [{ type: "qcm", q: `Comment comparer $\\displaystyle\\int_{${b}}^{${a}} f(x)\\,\\mathrm{d}x$ et $\\displaystyle\\int_{${b}}^{${a}} g(x)\\,\\mathrm{d}x$ ?`, sujet: "comparer deux intégrales par l’ordre des fonctions", options: h.melange(ops) }],
            correction: [{ tex: `\\int_{${a}}^{${b}} f \\leq \\int_{${a}}^{${b}} g`, r: `L’ordre, avec $${a} \\leq ${b}$.` }, { t: "Inverser les bornes change le signe des deux intégrales : l’inégalité se renverse." }] };
        }
        // « en déduire » : ∫ (αf + g) et ∫ f donnés
        const al = h.pick([2, 3, -2, 4]), Fv = v(), S = v();
        const ans = S - al * Fv, w1 = S - Fv, w2 = S + al * Fv;
        if (new Set([ans, w1, w2]).size < 3) continue;
        const lc = `${al}f + g`;
        return { enonce: `<p>$f$ et $g$ sont continues sur $[0 ; 1]$. On donne $\\displaystyle\\int_{0}^{1} \\left(${lc}\\right)(x)\\,\\mathrm{d}x = ${S}$ et $\\displaystyle\\int_{0}^{1} f(x)\\,\\mathrm{d}x = ${Fv}$.</p>`,
          questions: [{ type: "qcm", q: "En déduire $\\displaystyle\\int_{0}^{1} g(x)\\,\\mathrm{d}x$.", sujet: "déduire une intégrale de la linéarité", options: h.melange([Op(String(ans), true), Op(String(w1), false, `Tu as oublié le coefficient $${al}$ de $f$ : $\\int ${al}f = ${al}\\int f = ${al * Fv}$.`, "coefficient de f oublié en déduisant ∫ g"), Op(String(w2), false, "Tu as ajouté $" + al * Fv + "$ au lieu de le retrancher : $\\int g = \\int (" + lc + ") " + (al < 0 ? "+ " + (-al) : "- " + al) + "\\int f$.", "signe de la soustraction inversé")].map((o) => ({ ...o, t: `$${o.t}$` }))) }],
          correction: [{ tex: `\\int_{0}^{1} g = \\int_{0}^{1} \\left(${lc}\\right) ${al < 0 ? `+ ${-al}` : `- ${al}`}\\int_{0}^{1} f`, r: "La linéarité, dans l’autre sens." }, { tex: `= ${S} ${al < 0 ? "+" : "-"} ${Math.abs(al)}\\times${sg(Fv)} = ${ans}`, r: "On remplace par les valeurs données." }] };
      }
      throw new Error(ECHEC);
    },
  },

  /* 7 — l'aire d'un domaine : f change de signe, entre deux courbes, en cm², synthèse */
  {
    id: "aire",
    titre: "L’aire d’un domaine",
    niveau: 3,
    capacites: CAP_AIRE,
    erreurs: ["intégrale signée prise pour l’aire", "valeur absolue de l’intégrale globale, sans découper", "morceau du domaine oublié", "aire entre deux courbes prise pour la somme des aires", "courbe du dessous oubliée", "borne inférieure remplacée par 0", "aire laissée en unités d’aire", "une seule unité de longueur utilisée", "somme des unités à la place du produit", "morceau admis pris avec son signe", "Chasles lue comme une addition"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const mode = h.pick(["signe", "signe", "courbes", "courbes", "cm", "cm", "synthese"]);
        const Op = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
        const ua = (q) => `$${q.tex()}$ u.a.`;
        if (mode === "signe" || mode === "courbes") {
          // f − g = k(x − r)(x − s), une seule racine r dans ]a ; b[ (signe) ou aucune (courbes, deux fois sur trois)
          const a = h.int(-3, 0), b = a + h.int(3, 5), changement = mode === "signe" ? true : h.int(0, 2) === 0;
          const r = changement ? a + h.int(1, b - a - 1) + h.pick([0, 0.5]) : a - 1 - h.int(0, 1) * 1;
          const rr = changement ? Q(Math.round(r * 2), 2) : Q(r), s = changement ? (h.int(0, 1) ? Q(b + h.int(1, 2)) : Q(a - h.int(1, 2))) : Q(b + 1 + h.int(0, 1));
          const k = h.pick([-3, -2, -1, 1, 2, 3]);
          if (changement && (rr.v <= a || rr.v >= b)) continue;
          const kf = Q(k), rb = changement ? rr.tex() : "";
          const fact = (r) => (r.n === 0 ? "x" : `x ${plus(r.neg())}`);
          const dif = polyMul([rr.neg(), Q(1)], [s.neg(), Q(1)]).map((c) => c.mul(kf));      // f − g
          const Dif = polyInt(dif);
          const I = (u, w) => polyEvalFr(Dif, w).sub(polyEvalFr(Dif, u));
          const total = I(Q(a), Q(b));
          let aire, p1, p2;
          if (changement) { p1 = I(Q(a), rr); p2 = I(rr, Q(b)); const ab = (x) => (x.n < 0 ? x.neg() : x); aire = ab(p1).add(ab(p2)); if (p1.n === 0 || p2.n === 0 || aire.eq(ab(total)) || total.n === 0) continue; }
          else { aire = total.n < 0 ? total.neg() : total; if (total.n === 0) continue; }
          let enonce, qtxt, ops, corr, vals = null;
          if (mode === "signe") {
            // f = k(x − r)(x − s) : l'aire entre la courbe, l'axe et x = a, x = b
            enonce = `<p>Soit $f(x) = ${polyTex(dif)}$. On note $\\mathcal{D}$ le domaine limité par la courbe de $f$, l’axe des abscisses et les droites $x = ${a}$ et $x = ${b}$. Le repère est orthonormé.</p>`;
            qtxt = "Quelle est l’aire de $\\mathcal{D}$ ?";
            const ab = (x) => (x.n < 0 ? x.neg() : x);
            // un seul morceau en leurre : avec les deux, la bonne réponse serait la somme de deux options affichées
            const avant = h.int(0, 1) === 1;
            ops = [Op(ua(aire), true), avant ? Op(ua(ab(p2)), false, "Tu as oublié le morceau avant la racine : le domaine a deux parties, chacune compte en positif.", "morceau du domaine oublié") : Op(ua(ab(p1)), false, "Tu as oublié le morceau après la racine : le domaine a deux parties, chacune compte en positif.", "morceau du domaine oublié"), Op(`$${ab(total).tex()}$ u.a.`, false, `Tu as pris la valeur absolue de l’intégrale globale : les deux morceaux se compensent en partie. Il faut découper en $${rr.tex()}$ et compter chaque morceau en positif.`, "valeur absolue de l’intégrale globale, sans découper")];
            vals = [aire, avant ? ab(p2) : ab(p1), ab(total)];
            corr = [{ tex: `\\int_{${a}}^{${rb}} f = ${p1.tex()},\\quad \\int_{${rb}}^{${b}} f = ${p2.tex()}`, r: `$f$ change de signe en $${rb}$ : on découpe.` }, { tex: `\\mathcal{A} = \\left|${p1.tex()}\\right| + \\left|${p2.tex()}\\right| = ${aire.tex()}`, r: "Chaque morceau compte en positif." }];
          } else {
            // courbes : f(x) = g(x) + k(x − r)(x − s) avec g droite
            const m = h.pick([-2, -1, 1, 2]), n0 = h.int(-3, 3);
            const g = [Q(n0), Q(m)], fpol = g.map((c, i) => c.add(dif[i] || Q(0))).concat(dif.slice(g.length));
            const fT = polyTex(fpol), gT = polyTex(g);
            enonce = `<p>Soit $f(x) = ${fT}$ et $g(x) = ${gT}$. On note $\\mathcal{D}$ le domaine limité par les courbes de $f$ et de $g$ et les droites $x = ${a}$ et $x = ${b}$. Le repère est orthonormé.</p>`;
            qtxt = "Quelle est l’aire de $\\mathcal{D}$ ?";
            const ab = (x) => (x.n < 0 ? x.neg() : x);
            const somme = polyEvalFr(polyInt(fpol.map((c, i) => c.add(g[i] || Q(0)))), Q(b)).sub(polyEvalFr(polyInt(fpol.map((c, i) => c.add(g[i] || Q(0)))), Q(a)));
            const sousF = polyEvalFr(polyInt(fpol), Q(b)).sub(polyEvalFr(polyInt(fpol), Q(a))), sousG = polyEvalFr(polyInt(g), Q(b)).sub(polyEvalFr(polyInt(g), Q(a)));
            if (changement) {
              // un seul morceau en leurre (voir plus haut) ; la somme des deux courbes, quand elle est positive, en quatrième
              const avant = h.int(0, 1) === 1;
              ops = [Op(ua(aire), true), avant ? Op(ua(ab(p2)), false, "Tu as oublié le morceau avant le point d’intersection : les courbes se croisent, le domaine a deux parties.", "morceau du domaine oublié") : Op(ua(ab(p1)), false, "Tu as oublié le morceau après le point d’intersection : les courbes se croisent, le domaine a deux parties.", "morceau du domaine oublié"), Op(`$${ab(total).tex()}$ u.a.`, false, "Tu as pris la valeur absolue de l’intégrale globale sans découper : les deux morceaux se compensent en partie.", "valeur absolue de l’intégrale globale, sans découper")];
              vals = [aire, avant ? ab(p2) : ab(p1), ab(total)];
              if (somme.n > 0) { ops.push(Op(`$${somme.tex()}$ u.a.`, false, "Tu as additionné les deux courbes : l’aire entre deux courbes est une différence, pas une somme.", "aire entre deux courbes prise pour la somme des aires")); vals.push(somme); }
              corr = [{ tex: `f(x) - g(x) = ${polyTex(dif)} = ${cf(kf)}\\left(${fact(rr)}\\right)\\left(${fact(s)}\\right)`, r: `Les courbes se croisent en $x = ${rr.tex()}$ dans $[${a} ; ${b}]$.` }, { tex: `\\mathcal{A} = \\left|${p1.tex()}\\right| + \\left|${p2.tex()}\\right| = ${aire.tex()}`, r: "On découpe au point d’intersection, chaque morceau en positif." }];
            } else {
              const dessus = total.n > 0;
              const wrong = (d) => ({ ...d });
              const partiel = (() => { const v = I(Q(0), Q(b)); return v.n < 0 ? v.neg() : v; })();
              if (a === 0 || partiel.eq(aire) || partiel.n === 0) continue;
              ops = [Op(ua(aire), true), Op(`$${partiel.tex()}$ u.a.`, false, `Tu as pris $0$ pour borne inférieure au lieu de $${a}$ : le domaine est limité par la droite $x = ${a}$.`, "borne inférieure remplacée par 0"), Op(`$${somme.tex()}$ u.a.`, false, "Tu as additionné les deux courbes : l’aire entre deux courbes est une différence, pas une somme.", "aire entre deux courbes prise pour la somme des aires"), Op(`$${(dessus ? sousF : sousG).tex()}$ u.a.`, false, "Tu as pris l’aire sous la courbe du dessus seulement : il faut retrancher celle de la courbe du dessous.", "courbe du dessous oubliée")];
              corr = [{ tex: `f(x) - g(x) = ${polyTex(dif)}`, r: `Elle garde le même signe sur $[${a} ; ${b}]$ : ${dessus ? "la courbe de $f$ est au-dessus" : "la courbe de $g$ est au-dessus"}.` }, { tex: `\\mathcal{A} = \\left|\\int_{${a}}^{${b}} \\left(f(x) - g(x)\\right)\\mathrm{d}x\\right| = ${aire.tex()}`, r: "Le dessus moins le dessous." }];
            }
            if (!changement && (sousF.eq(sousG))) continue;
          }
          if (ops.some((o) => /^\$-/.test(o.t))) continue;
          // aucune option n'est la somme de deux autres (sinon on trouve la réponse en additionnant les options)
          if (vals && sommeDeDeux(vals)) continue;          // jamais une aire négative parmi les leurres
          if (new Set(ops.map((o) => o.t)).size !== ops.length) continue;
          return { enonce, questions: [{ type: "qcm", q: qtxt, sujet: mode === "signe" ? "l’aire d’un domaine où f change de signe" : "l’aire entre deux courbes", options: h.melange(ops) }], correction: corr };
        }
        if (mode === "cm") {
          // l'aire en cm² : l'intégrale est donnée, avec les unités du repère
          const I0 = Q(h.int(2, 17), h.pick([1, 2, 3, 4, 5, 6])), i = h.int(2, 4), j = h.int(2, 4);
          if (i + j === i * j || I0.n <= 0) continue;
          const u = i * j, ans = I0.mul(Q(u));
          // deux leurres sur quatre : les quatre ensemble rendaient toujours une option somme de deux autres, donc aucun
          // tirage ; le périmètre dépasse la bonne valeur, qui n'est donc pas toujours la plus grande
          const cm2 = (v) => `$${v.tex()}\\ \\mathrm{cm}^{2}$`;
          const leurres = h.melange([
            [I0, "Tu as laissé l’aire en unités d’aire : l’intégrale donne des unités d’aire, qu’il faut convertir en $\\mathrm{cm}^{2}$.", "aire laissée en unités d’aire"],
            [I0.mul(Q(i)), `Tu as multiplié par une seule unité, ${i} cm. Une unité d’aire est un rectangle de ${i} cm sur ${j} cm.`, "une seule unité de longueur utilisée"],
            [I0.mul(Q(i + j)), `Tu as additionné les deux unités : ${i} + ${j}. L’aire d’un rectangle est le produit de ses côtés.`, "somme des unités à la place du produit"],
            [I0.mul(Q(2 * (i + j))), `Tu as pris le périmètre du rectangle unité, 2 × (${i} + ${j}). Une aire se convertit avec l’aire de ce rectangle, ${i} × ${j}.`, "périmètre du rectangle unité pris pour son aire"],
          ]).slice(0, 2);
          const toutes = [ans, ...leurres.map((x) => x[0])];
          if (new Set(toutes.map((x) => `${x.n}/${x.d}`)).size < 3) continue;
          if (sommeDeDeux(toutes)) continue;
          return { enonce: `<p>Le plan est rapporté à un repère ${i === j ? "orthonormé" : "orthogonal"} $(O ; \\vec{\\imath}, \\vec{\\jmath})$ avec $\\|\\vec{\\imath}\\| = ${i}$ cm et $\\|\\vec{\\jmath}\\| = ${j}$ cm. $\\mathcal{D}$ est le domaine limité par la courbe $(C)$ de $f$, la droite $(\\Delta)$ d’équation $y = g(x)$ et les droites $x = 0$ et $x = 1$. On a établi que $\\displaystyle\\int_{0}^{1} \\left(f(x) - g(x)\\right)\\mathrm{d}x = ${I0.tex()}$, avec $f(x) \\geq g(x)$ sur $[0 ; 1]$.</p>`,
            questions: [{ type: "qcm", q: "Calculer en $\\mathrm{cm}^{2}$ l’aire du domaine $\\mathcal{D}$.", sujet: "convertir une aire en cm²", options: h.melange([Op(cm2(ans), true), ...leurres.map((x) => Op(cm2(x[0]), false, x[1], x[2]))]) }],
            correction: [{ t: `$f(x) \\geq g(x)$ sur $[0 ; 1]$ : l’aire est $\\displaystyle\\int_{0}^{1} \\left(f(x) - g(x)\\right)\\mathrm{d}x = ${I0.tex()}$ unités d’aire.` }, { tex: `1\\ \\text{u.a.} = ${i}\\times${j} = ${u}\\ \\mathrm{cm}^{2}`, r: "L’unité d’aire est celle du rectangle construit sur les deux unités." }, { tex: `\\mathcal{A} = ${I0.tex()}\\times${u} = ${ans.tex()}\\ \\mathrm{cm}^{2}`, r: "On convertit à la toute fin." }] };
        }
        // synthèse (H3) : f ≥ 0 sur [a ; c], f ≤ 0 sur [c ; b] ; ∫ₐᶜ f et ∫ₐᵇ f admis ; l'aire sur [a ; b] en cm²
        const P = Q(h.int(2, 9), h.pick([1, 2, 3])), Sv = Q(h.int(-4, 1), h.pick([1, 2, 3]));
        const a = h.int(-1, 1), c = a + h.int(1, 2), b = c + h.int(1, 2), i = h.int(1, 3), j = h.int(1, 3);
        if (i * j === 1 || Sv.v >= P.v || Sv.v === P.v - 1) continue;
        const u = i * j, rest = Sv.sub(P), aire = P.sub(rest), ans = aire.mul(Q(u));
        const abs = (x) => (x.n < 0 ? x.neg() : x);
        const faux1 = abs(Sv).mul(Q(u)), faux2 = P.add(rest.n < 0 ? rest.neg() : rest).mul(Q(u)), faux3 = P.add(abs(P.add(Sv))).mul(Q(u)), faux4 = aire;
        const tout = [ans, faux1, faux3, faux4];
        if (new Set(tout.map((x) => `${x.n}/${x.d}`)).size < 4 || aire.n <= 0) continue;
        if (sommeDeDeux(tout)) continue;
        return { enonce: `<p>Le plan est rapporté à un repère ${i === j ? "orthonormé" : "orthogonal"} $(O ; \\vec{\\imath}, \\vec{\\jmath})$ avec $\\|\\vec{\\imath}\\| = ${i}$ cm et $\\|\\vec{\\jmath}\\| = ${j}$ cm. $f$ est continue sur $[${a} ; ${b}]$ ; on lit sur sa courbe que $f \\geq 0$ sur $[${a} ; ${c}]$ et $f \\leq 0$ sur $[${c} ; ${b}]$. On a établi que $\\displaystyle\\int_{${a}}^{${c}} f(x)\\,\\mathrm{d}x = ${P.tex()}$ et $\\displaystyle\\int_{${a}}^{${b}} f(x)\\,\\mathrm{d}x = ${Sv.tex()}$.</p>`,
          questions: [{ type: "qcm", q: `Calculer en $\\mathrm{cm}^{2}$ l’aire du domaine limité par la courbe de $f$, l’axe des abscisses et les droites $x = ${a}$ et $x = ${b}$.`, sujet: "une aire en cm² quand f change de signe", options: h.melange([Op(`$${ans.tex()}\\ \\mathrm{cm}^{2}$`, true), Op(`$${faux1.tex()}\\ \\mathrm{cm}^{2}$`, false, "Tu as converti l’intégrale sur tout l’intervalle, qui compte en négatif le morceau où $f \\leq 0$. Une aire se compte en positif : on découpe en $" + c + "$.", "intégrale signée prise pour l’aire"), Op(`$${faux3.tex()}\\ \\mathrm{cm}^{2}$`, false, `Tu as calculé $\\int_{${c}}^{${b}} f$ comme une somme : par Chasles, $\\int_{${c}}^{${b}} f = \\int_{${a}}^{${b}} f - \\int_{${a}}^{${c}} f$, une différence.`, "Chasles lue comme une addition"), Op(`$${faux4.tex()}\\ \\mathrm{cm}^{2}$`, false, "Tu as laissé l’aire en unités d’aire : il reste à convertir avec $\\|\\vec{\\imath}\\| \\times \\|\\vec{\\jmath}\\|$.", "aire laissée en unités d’aire")]) }],
          correction: [{ tex: `\\int_{${c}}^{${b}} f = \\int_{${a}}^{${b}} f - \\int_{${a}}^{${c}} f = ${Sv.tex()} - ${P.tex()} = ${rest.tex()}`, r: "Chasles, pour le morceau où $f \\leq 0$." }, { tex: `\\mathcal{A} = ${P.tex()} + \\left|${rest.tex()}\\right| = ${aire.tex()}\\ \\text{u.a.}`, r: "Chaque morceau compte en positif." }, { tex: `1\\ \\text{u.a.} = ${i}\\times${j} = ${u}\\ \\mathrm{cm}^{2},\\quad \\mathcal{A} = ${ans.tex()}\\ \\mathrm{cm}^{2}`, r: "On convertit à la toute fin." }] };
      }
      throw new Error(ECHEC);
    },
  },

  /* 8 — pour aller plus loin : la valeur moyenne */
  {
    id: "valeur-moyenne",
    titre: "Pour aller plus loin : la valeur moyenne",
    niveau: 1,
    capacites: CAP_INT,
    erreurs: ["intégrale donnée sans diviser par b − a", "moyenne de f(a) et f(b) prise pour la valeur moyenne", "division par b + a au lieu de b − a"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const deg = h.int(2, 3), cs = Array.from({ length: deg + 1 }, () => Q(h.int(-4, 4)));
        if (cs[deg].n === 0) continue;
        const a = h.int(0, 2), b = a + h.int(1, 3), F0 = polyInt(cs);
        const I = polyEvalFr(F0, Q(b)).sub(polyEvalFr(F0, Q(a))), L = b - a;
        const mu = I.div(Q(L)), moy = polyEvalFr(cs, Q(a)).add(polyEvalFr(cs, Q(b))).div(Q(2)), faux3 = I.div(Q(a + b));
        if (a + b === L || I.n === 0 || mu.eq(moy) || mu.eq(I) || faux3.eq(mu) || faux3.eq(moy) || faux3.eq(I) || moy.eq(I)) continue;
        const ops = [{ t: `$${mu.tex()}$`, ok: true }, { t: `$${I.tex()}$`, fb: `Tu as donné l’intégrale. Il faut diviser par la longueur $${b} - ${a} = ${L}$ de l’intervalle.`, erreur: "intégrale donnée sans diviser par b − a" }, { t: `$${moy.tex()}$`, fb: "Tu as pris la moyenne de $f(a)$ et de $f(b)$ : la courbe n’est pas une droite, la moyenne n’est pas au milieu des valeurs aux bornes.", erreur: "moyenne de f(a) et f(b) prise pour la valeur moyenne" }, { t: `$${faux3.tex()}$`, fb: `Tu as divisé par $${b} + ${a}$. La longueur de $[${a} ; ${b}]$ est $b - a = ${L}$.`, erreur: "division par b + a au lieu de b − a" }];
        return { enonce: `<p>Soit $f(x) = ${polyTex(cs)}$, continue sur $[${a} ; ${b}]$. La valeur moyenne de $f$ sur $[${a} ; ${b}]$ est $\\mu = \\dfrac{1}{${b} - ${a}} \\displaystyle\\int_{${a}}^{${b}} f(x)\\,\\mathrm{d}x$.</p>`,
          questions: [{ type: "qcm", q: "Calculer la valeur moyenne de $f$ sur $[" + a + " ; " + b + "]$.", sujet: "pour aller plus loin, hors cadre : la valeur moyenne d’une fonction", options: h.melange(ops) }],
          correction: [{ tex: `F(x) = ${polyTex(F0)}`, r: "Une primitive de $f$." }, { tex: `\\int_{${a}}^{${b}} f = F(${b}) - F(${a}) = ${I.tex()}`, r: "$F(b) - F(a)$." }, { tex: `\\mu = \\dfrac{1}{${L}}\\times ${I.n < 0 ? `\\left(${I.tex()}\\right)` : I.tex()} = ${mu.tex()}`, r: "On divise par la longueur de l’intervalle." }] };
      }
      throw new Error(ECHEC);
    },
  },

  /* 9 — programme SM : x^r, u′u^r et arctan */
  {
    id: "primitive-sm",
    titre: "Puissances réelles et arctan",
    niveau: 2,
    filieres: ["SM"],
    capacites: CAP_SM,
    erreurs: ["division par r au lieu de r + 1", "exposant monté sans diviser par r + 1", "logarithme forcé : ln(1 + x²) pour 1/(1 + x²)", "autre angle usuel pris pour arctan c", "arctan c lu comme c"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const Op = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
        if (h.int(0, 2) > 0) {
          // (a) x^r, ou 2x(x² + 1)^r
          const r = h.pick([Q(1, 3), Q(2, 3), Q(-1, 3), Q(3, 2), Q(5, 2)]), R = r.add(Q(1)), co = Q(1).div(R);
          const et = (e) => (e.d === 1 ? String(e.n) : `${e.n < 0 ? "-" : ""}${Math.abs(e.n)}/${e.d}`);
          const coT = (c) => (c.n === 1 && c.d === 1 ? "" : c.tex());
          const f1 = h.int(0, 1) === 0;
          const base = f1 ? "x" : "(x^{2} + 1)", d = f1 ? "" : "2x";
          const fT = f1 ? `x^{${et(r)}}` : `2x\\left(x^{2} + 1\\right)^{${et(r)}}`;
          const pw = (e) => (f1 ? `x^{${et(e)}}` : `\\left(x^{2} + 1\\right)^{${et(e)}}`);
          const F = `${coT(co)}${pw(R)}`;
          const der = r.mul(R.sub(Q(1)).n === 0 ? Q(1) : Q(1));
          const ops = [Op(`$${F}$`, true),
            Op(`$${coT(Q(1).div(r))}${pw(R)}$`, false, `Tu as divisé par $r = ${r.tex()}$ au lieu de $r + 1 = ${R.tex()}$ : la primitive de $x^{r}$ est $\\dfrac{x^{r+1}}{r+1}$.`, "division par r au lieu de r + 1"),
            Op(`$${pw(R)}$`, false, `Tu as monté l’exposant sans diviser par $r + 1 = ${R.tex()}$ : $\\left(x^{r+1}\\right)' = (r+1)x^{r}$.`, "exposant monté sans diviser par r + 1")];
          if (new Set(ops.map((o) => o.t)).size !== ops.length) continue;
          const Idom = f1 ? "]0 ; +\\infty[" : "\\mathbb{R}";
          return { enonce: `<p>Soit $f$ la fonction définie sur $${Idom}$ par $f(x) = ${fT}$.</p>`,
            questions: [{ type: "qcm", q: `Déterminer une primitive de $f$ sur $${Idom}$.`, sujet: "la primitive de x^r", options: h.melange(ops) }],
            correction: [{ tex: `F(x) = ${F}`, r: f1 ? "Une primitive de $x^{r}$ est $\\dfrac{x^{r+1}}{r+1}$, pour $r \\neq -1$." : "$f = u'u^{r}$ avec $u = x^{2} + 1 > 0$ : une primitive est $\\dfrac{u^{r+1}}{r+1}$." }, { tex: `F'(x) = ${fT} = f(x)`, r: "On vérifie en dérivant." }] };
        }
        // (b) ∫₀^c k/(1 + x²) dx = k arctan c
        const cc = h.pick([0, 1, 2]), k = h.int(1, 4);
        const cT = ["\\dfrac{1}{\\sqrt{3}}", "1", "\\sqrt{3}"][cc], c2 = [Q(1, 3), Q(1), Q(3)][cc], at = [Q(1, 6), Q(1, 4), Q(1, 3)][cc];
        const kT = k === 1 ? "" : String(k), kpi = (q) => { const m = q.mul(Q(k)); return m.d === 1 ? `${m.n === 1 ? "" : m.n}\\pi` : `${m.n === 1 ? "" : m.n}\\dfrac{\\pi}{${m.d}}`.replace(/^\\dfrac/, "\\dfrac"); };
        const piT = (q) => { const m = q.mul(Q(k)); return m.d === 1 ? `${m.n === 1 ? "" : m.n}\\pi` : `\\dfrac{${m.n === 1 ? "" : m.n}\\pi}{${m.d}}`; };
        const ans = piT(at), ln = `${kT}\\ln ${c2.add(Q(1)).tex()}`, autre = [Q(1, 3), Q(1, 2), Q(1, 6)][cc], valc = cc === 0 ? `\\dfrac{${k}}{\\sqrt{3}}` : cc === 1 ? `${k}` : `${kT}\\sqrt{3}`;
        const ops = [Op(`$${ans}$`, true), Op(`$${ln}$`, false, "Tu as forcé la forme $\\dfrac{u'}{u}$ : pour obtenir $\\ln(1 + x^{2})$, il faudrait $2x$ au numérateur. Ici la primitive est $k\\arctan x$.", "logarithme forcé : ln(1 + x²) pour 1/(1 + x²)"), Op(`$${piT(autre)}$`, false, `Tu as pris un autre angle usuel : $\\arctan ${cT}$ est l’angle dont la tangente vaut $${cT}$, et ce n’est pas celui-là.`, "autre angle usuel pris pour arctan c"), Op(`$${valc}$`, false, `Tu as lu $\\arctan ${cT}$ comme $${cT}$ : c’est un angle, celui dont la tangente vaut $${cT}$.`, "arctan c lu comme c")];
        if (new Set(ops.map((o) => o.t)).size !== ops.length) continue;
        return { enonce: `<p>On rappelle que $\\arctan'(x) = \\dfrac{1}{1 + x^{2}}$. Calculer $\\displaystyle\\int_{0}^{${cT}} \\dfrac{${k}}{1 + x^{2}}\\,\\mathrm{d}x$.</p>`,
          questions: [{ type: "qcm", q: "Que vaut cette intégrale ?", sujet: "la primitive de 1/(1 + x²) : arctan", options: h.melange(ops) }],
          correction: [{ tex: `F(x) = ${kT}\\arctan x`, r: "$\\arctan'(x) = \\dfrac{1}{1 + x^{2}}$." }, { tex: `${kT}\\arctan ${cT} - ${kT}\\arctan 0 = ${ans}`, r: `$\\arctan ${cT}$ est l’angle de tangente $${cT}$, et $\\arctan 0 = 0$.` }] };
      }
      throw new Error(ECHEC);
    },
  },
];
