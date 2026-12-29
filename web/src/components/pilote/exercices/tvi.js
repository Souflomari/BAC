// @ts-nocheck
/**
 * Les exercices de la leçon « Le théorème des valeurs intermédiaires » (V3), six gabarits.
 * Format : voir modele.js. Chaque réponse est calculée ici ; le vérificateur (scripts/pilotes-exercices.mjs)
 * rejoue des centaines de tirages et refuse un leurre qui se confond avec la bonne réponse. Chaque leurre
 * mène à un résultat faux (règle B3) et porte le nom de son erreur.
 *
 * Plan d'auteur : docs/refonte/specs/tvi.md §8. Capacités : celles du cadre 2025, SExp 1.2.2 à 1.2.4 ;
 * SM 1.2.2 à 1.2.5, et 1.2.7 pour l'existence seulement. La continuité sur un intervalle (prérequis implicite
 * en SExp, SM 1.2.2) n'a pas de capacité SExp : elle est déclarée par le gabarit 1 en SM. Formulations des
 * sujets : « Montrer que l'équation f(x) = 0 admet une solution unique dans l'intervalle … », « Montrer qu'il
 * existe un unique réel α ∈ … tel que f(α) = α » ; pour l'image, « Déterminer f(I) ». La forme « J qu'on
 * déterminera » n'est jamais posée : elle n'apparaît que dans un renvoi de correction.
 * Niveaux : H1 (gabarits 1, 3a, 6a), H2 (2, 3b, 3c, 4, 5a, 6b, 6c), H3 (5b) ; poids de tirage : lecture de
 * l'auteur, à relire, non portée par ce fichier. Gabarit 6 : forme d'entraînement, aucun sujet transcrit
 * (LIMCONT-39 et -40). Non fait : la variante « x_n » du gabarit 5(b), réservée à SM, qui demande un champ
 * `filieres` par variante (le format n'en a qu'un par gabarit).
 * Rejets : un leurre égal à la réponse ou à un autre leurre, une valeur testée qui annule la fonction à 10⁻³
 * près, une solution proche du milieu de l'intervalle.
 */
import { frTex } from "./nombre.js";

const pgcd = (x, y) => (y ? pgcd(y, x % y) : Math.abs(x));
const CAP_EX = ["maths-sexp 1.2.3", "maths-sm 1.2.2", "maths-sm 1.2.4"];
const CAP_UN = ["maths-sexp 1.2.4", "maths-sm 1.2.4", "maths-sm 1.2.7"];
const CAP_IM = ["maths-sexp 1.2.2", "maths-sm 1.2.3"];
const CAP_SG = ["maths-sexp 1.2.3", "maths-sexp 1.2.4", "maths-sm 1.2.4"];
const CAP_AU = ["maths-sexp 1.2.2", "maths-sexp 1.2.3", "maths-sexp 1.2.4", "maths-sm 1.2.3", "maths-sm 1.2.4", "maths-sm 1.2.7"];
const CAP_DI = ["maths-sm 1.2.5"];
/** un entier, un décimal exact ou une fraction simplifiée, pour KaTeX */
const nb = (x) => {
  if (Number.isInteger(x)) return String(x);
  for (const d of [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]) {
    const n = Math.round(x * d);
    if (Math.abs(x * d - n) < 1e-9) { const g = pgcd(Math.abs(n), d), N = n / g, D = d / g; return D === 1 ? String(N) : N < 0 ? `-\\dfrac{${-N}}{${D}}` : `\\dfrac{${N}}{${D}}`; }
  }
  return frTex(x, 3);
};
/** un polynôme à partir de ses coefficients, du plus haut degré au terme constant */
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
const INF = "+\\infty", MINF = "-\\infty";
/** une borne d'intervalle : −∞ s'écrit entre accolades, pour que KaTeX n'y voie pas une soustraction */
const bn = (v) => (v === Infinity ? INF : v === -Infinity ? "{-\\infty}" : v < 0 ? `{${nb(v)}}` : nb(v));
/** un intervalle ouvert ]p ; q[, avec +∞ et −∞ */
const ouv = (p, q) => `]${bn(p)} ; ${bn(q)}[`;
/** une borne négative à gauche d'un crochet ouvert : entre accolades, pour que KaTeX n'y voie pas une soustraction */
const br = (x) => (x < 0 ? `{${x}}` : `${x}`);
const sansDoublon = (opts) => {
  const vus = new Set(opts.filter((o) => o.ok).map((o) => String(o.t)));
  return opts.filter((o) => (o.ok ? true : vus.has(String(o.t)) ? false : (vus.add(String(o.t)), true)));
};
const mn = (v) => String(v).replace("-", "−");
const sgn = (x) => (x > 0 ? 1 : -1);
/** la racine de fn dans [a ; b] par dichotomie */
const racine = (fn, a, b) => {
  let lo = a, hi = b;
  const flo = fn(lo);
  for (let i = 0; i < 70; i++) { const m = (lo + hi) / 2; if ((fn(m) < 0) === (flo < 0)) lo = m; else hi = m; }
  return (lo + hi) / 2;
};
const px = (p) => (p === 1 ? "x" : `${p}x`);
/** une valeur exacte : un entier tel quel, sinon trois décimales */
const vl = (x) => (Number.isInteger(x) ? String(x) : frTex(x, 3));
/** un décimal exact pour KaTeX, à la virgule, sans zéro final : 2{,}25 ; 0{,}75 ; 1 */
const dc = (x) => frTex(x, 3).replace(/(\{,\}\d*?)0+$/, "$1").replace(/\{,\}$/, "");
/** une valeur arrondie à trois chiffres significatifs, avec = si elle est exacte, \approx sinon */
const sig3 = (x) => { const d = Math.max(0, 2 - Math.floor(Math.log10(x) + 1e-12)), r = Number(x.toFixed(d)); return `${Math.abs(r - x) < 1e-12 * Math.abs(x) ? "=" : "\\approx"} ${frTex(x, d)}`; };
const ESSAIS = 400;
const ECHEC = "tirage impossible";

export const EXERCICES = [
  /* 1 — le théorème s'applique-t-il ? : continuité, valeur visée, existence */
  {
    id: "tvi-existence",
    titre: "Le théorème s’applique-t-il ?",
    niveau: 1,
    capacites: CAP_EX,
    erreurs: ["des signes contraires jugés suffisants, continuité oubliée", "quotient jugé continu sans regarder son domaine", "k hors de [f(a) ; f(b)] accepté", "images et antécédents confondus", "théorème lu comme exigeant f(a) < f(b)", "unicité conclue du théorème", "une valeur intérieure jugée nécessaire", "stricte monotonie exigée pour l’existence", "valeur visée jugée hors de [f(a) ; f(b)]", "continuité jugée en défaut"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const a = h.int(-3, 2), saut = h.int(0, 3) === 0, w = saut ? h.pick([2, 3]) : h.pick([1, 2, 3]), b = a + w;
        let f, fTex, dom = "", c = null;
        if (saut) {
          c = h.int(a + 1, b - 1);
          const al = h.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), be = h.int(-5, 5);
          if (al * c + be === 0) continue;
          f = (x) => (al * x + be) / (x - c);
          fTex = `\\dfrac{${poly([al, be])}}{x${c === 0 ? "" : c > 0 ? `-${c}` : `+${-c}`}}`;
          dom = `\\mathbb{R} \\setminus \\{${c}\\}`;
        } else if (h.int(0, 2) === 0) {
          c = h.pick([b + 1, b + 2, a - 1, a - 2]);
          const al = h.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), be = h.int(-5, 5);
          if (al * c + be === 0) continue;
          f = (x) => (al * x + be) / (x - c);
          fTex = `\\dfrac{${poly([al, be])}}{x${c === 0 ? "" : c > 0 ? `-${c}` : `+${-c}`}}`;
          dom = `\\mathbb{R} \\setminus \\{${c}\\}`;
        } else {
          const deg = h.pick([2, 3]), cs = [h.pick([-5, -4, -3, -2, -1, 1, 2, 3, 4, 5]), ...Array.from({ length: deg }, () => h.int(-5, 5))];
          f = (x) => horner(cs, x);
          fTex = poly(cs);
          dom = "\\mathbb{R}";
        }
        const fa = f(a), fb = f(b);
        if (Math.abs(fa - fb) < 1e-9 || Math.abs(fa) > 60 || Math.abs(fb) > 60) continue;
        const lo = Math.min(fa, fb), hi = Math.max(fa, fb);
        const mode = saut ? "entre" : h.pick(["entre", "entre", "hors"]);
        let k;
        if (mode === "entre") {
          const ks = []; for (let t = Math.floor(lo) + 1; t < hi - 1e-9; t++) if (Math.abs(t - fa) > 1e-9 && Math.abs(t - fb) > 1e-9) ks.push(t);
          if (!ks.length) continue; k = h.pick(ks);
        } else k = h.pick([Math.floor(lo) - h.int(1, 3), Math.ceil(hi) + h.int(1, 3)]);
        if (Math.abs(k - fa) < 1e-9 || Math.abs(k - fb) < 1e-9) continue;
        const kEntreAB = k > a && k < b;
        const kTxt = nb(k), faT = nb(fa), fbT = nb(fb), I = `[${a} ; ${b}]`;
        const q = `On donne $f(${a}) = ${faT}$ et $f(${b}) = ${fbT}$. Que permet de conclure le théorème des valeurs intermédiaires pour l’équation $f(x) = ${kTxt}$ dans $${I}$ ?`;
        const mono = { t: `on ne peut pas conclure avec le théorème : $f$ n’est pas strictement monotone sur $${I}$`, fb: "Tu as exigé la stricte monotonie pour l’existence. Elle sert à l’unicité ; le théorème n’en a pas besoin.", erreur: "stricte monotonie exigée pour l’existence" };
        const horsSaut = { t: `on ne peut pas conclure avec le théorème : $${kTxt}$ n’est pas entre $f(${a})$ et $f(${b})$`, fb: `Tu as mal placé $${kTxt}$ : il est bien entre $f(${a}) = ${faT}$ et $f(${b}) = ${fbT}$. Ce qui manque est la continuité.`, erreur: "valeur visée jugée hors de [f(a) ; f(b)]" };
        const horsCont = { t: `on ne peut pas conclure avec le théorème : $f$ n’est pas continue sur $${I}$`, fb: `Tu as cherché un défaut de continuité : $f$ est continue sur $${I}$. C’est $${kTxt}$ qui n’est pas entre $f(${a}) = ${faT}$ et $f(${b}) = ${fbT}$.`, erreur: "continuité jugée en défaut" };
        let opts, corr;
        if (saut) {
          opts = sansDoublon([
            { t: `on ne peut pas conclure avec le théorème : $f$ n’est pas définie en $${c}$, dans $${I}$`, ok: true },
            { t: `le théorème donne au moins une solution : $f$ est continue et $${kTxt}$ est entre $f(${a})$ et $f(${b})$`, fb: `Tu as admis la continuité sans regarder le domaine. $f$ n’est pas définie en $${c}$, qui est dans $${I}$ : le théorème ne s’applique pas, même avec des valeurs qui encadrent $${kTxt}$.`, erreur: "des signes contraires jugés suffisants, continuité oubliée" },
            { t: `le théorème donne au moins une solution : un quotient de polynômes est continu sur $${I}$`, fb: `Tu as dit le quotient continu sans regarder où il est défini : le dénominateur s’annule en $${c}$, qui est dans $${I}$.`, erreur: "quotient jugé continu sans regarder son domaine" },
            horsSaut,
          ]);
          corr = [{ t: `$f$ est définie sur $${dom}$ : elle ne l’est pas en $${c}$, et $${c} \\in ${I}$.` }, { t: "Le théorème demande une fonction continue sur tout l’intervalle : on ne peut pas conclure avec lui." }];
        } else if (mode === "entre") {
          opts = sansDoublon([
            { t: `le théorème donne au moins une solution : $f$ est continue sur $${I}$ et $${kTxt}$ est entre $f(${a})$ et $f(${b})$`, ok: true },
            { t: `le théorème donne une seule solution : $f$ est continue sur $${I}$ et $${kTxt}$ est entre $f(${a})$ et $f(${b})$`, fb: "Tu as lu l’existence comme l’unicité. Le théorème donne au moins une solution ; pour une seule, il faut aussi la stricte monotonie.", erreur: "unicité conclue du théorème" },
            kEntreAB || fa > fb
              ? (fa > fb ? { t: `le théorème ne s’applique pas : $f$ est continue sur $${I}$, mais il faudrait $f(${a}) < f(${b})$`, fb: `Tu as supposé $f(a) < f(b)$. Le théorème vaut dans un ordre ou dans l’autre : $${kTxt}$ est entre $f(${a}) = ${faT}$ et $f(${b}) = ${fbT}$.`, erreur: "théorème lu comme exigeant f(a) < f(b)" } : mono)
              : { t: `le théorème ne s’applique pas : $f$ est continue sur $${I}$, mais $${kTxt}$ n’est pas entre $${a}$ et $${b}$`, fb: `Tu as comparé $${kTxt}$ aux abscisses $${a}$ et $${b}$. Une valeur de $f$ se compare à $f(${a}) = ${faT}$ et $f(${b}) = ${fbT}$.`, erreur: "images et antécédents confondus" },
            { t: `le théorème ne donne aucune solution : $f$ est continue sur $${I}$, mais $${kTxt}$ n’est ni $f(${a})$ ni $f(${b})$`, fb: `Tu as cru qu’il faut connaître $f$ en un point précis. Le théorème donne l’existence dès que $${kTxt}$ est entre $f(${a})$ et $f(${b})$.`, erreur: "une valeur intérieure jugée nécessaire" },
          ]);
          corr = [{ t: `$f$ est continue sur $${I}$ et $${kTxt}$ est entre $${faT}$ et $${fbT}$.` }, { t: `D’après le théorème des valeurs intermédiaires, l’équation $f(x) = ${kTxt}$ admet au moins une solution dans $${I}$ ; il ne dit pas combien.` }];
        } else {
          opts = sansDoublon([
            { t: `on ne peut pas conclure avec le théorème : $${kTxt}$ n’est pas entre $f(${a})$ et $f(${b})$`, ok: true },
            { t: `le théorème donne au moins une solution : $f$ est continue sur $${I}$ et $f(${a}) \\neq f(${b})$`, fb: `Tu as oublié la valeur visée : $${kTxt}$ n’est pas entre $f(${a}) = ${faT}$ et $f(${b}) = ${fbT}$, le théorème ne la garantit pas.`, erreur: "k hors de [f(a) ; f(b)] accepté" },
            { t: `le théorème donne une seule solution : $f$ est continue sur $${I}$ et $f(${a}) \\neq f(${b})$`, fb: "Tu as lu l’existence comme l’unicité, et oublié que la valeur visée doit être entre $f(a)$ et $f(b)$.", erreur: "unicité conclue du théorème" },
            ...(kEntreAB ? [{ t: `le théorème donne au moins une solution : $f$ est continue sur $${I}$ et $${kTxt}$ est entre $${a}$ et $${b}$`, fb: `Tu as comparé $${kTxt}$ aux abscisses $${a}$ et $${b}$. Une valeur de $f$ se compare à $f(${a}) = ${faT}$ et $f(${b}) = ${fbT}$.`, erreur: "images et antécédents confondus" }] : []),
            horsCont,
          ]);
          corr = [{ t: `$${kTxt}$ n’est pas entre $${faT}$ et $${fbT}$ : le théorème ne garantit rien pour cette valeur.` }, { t: "Cela ne veut pas dire qu’il n’y a pas de solution : on ne peut pas conclure avec lui." }];
        }
        if (opts.length < 3) continue;
        return {
          enonce: `<p>Soit $f$ la fonction définie sur $${dom}$ par $f(x) = ${fTex}$.</p>`,
          questions: [{ type: "qcm", q, sujet: "les hypothèses du théorème des valeurs intermédiaires", options: h.melange(opts) }],
          correction: corr,
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 2 — l'unicité : trois lignes (une borne, la monotonie, la conclusion) */
  {
    id: "tvi-unicite",
    titre: "Une équation sur un intervalle ouvert",
    niveau: 2,
    capacites: CAP_UN,
    erreurs: ["signe perdu en une borne", "valeurs des bornes échangées", "unicité sans monotonie", "continuité prise pour de la monotonie", "dérivée mal calculée", "f(a) ≠ f(b) pris pour 0 entre f(a) et f(b)", "conclusion arrêtée au segment", "milieu pris pour la solution", "monotonie lue sur tout l’ensemble de définition", "f′ jugée jamais nulle"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        if (h.int(0, 2) > 0) {
          // (a) f(x) = x³ + px + q, racine dans ]m ; m + 1[
          const p = h.int(1, 5), q = h.pick([-9, -8, -7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
          const f = (x) => x ** 3 + p * x + q, al = racine(f, -4, 4), m = Math.floor(al);
          if (m === 0 || Math.abs(al - m) < 0.05 || Math.abs(al - m - 1) < 0.05 || Math.abs(al - m - 0.5) < 0.05) continue;
          const f0 = f(m), f1 = f(m + 1), f0q = m ** 3 + p * m - q, f1q = (m + 1) ** 3 + p * (m + 1) - q;
          if (!(f0 * f1 < 0) || Math.abs(f0) < 1e-3 || Math.abs(f1) < 1e-3 || [f0q, f1q].some((v) => Math.abs(v) < 1e-9) || f0q === f0 || f1q === f1) continue;
          const I = `]${br(m)} ; ${m + 1}[`, mil = m + 0.5;
          const sg = (v) => (v < 0 ? "<" : ">");
          const val = (u, v) => `f(${m}) = ${u}$ et $f(${m + 1}) = ${v}`;
          return {
            enonce: `<p>Soit $f(x) = ${poly([1, 0, p, q])}$, définie sur $\\mathbb{R}$. Montrer que l’équation $f(x) = 0$ admet une solution unique dans l’intervalle $${I}$. On rédige en trois lignes.</p>`,
            questions: [
              { type: "qcm", q: `Ligne 1 : que valent $f(${m})$ et $f(${m + 1})$ ?`, sujet: "calculer la fonction aux deux bornes", options: h.melange(sansDoublon([
                { t: `$${val(f0, f1)}$`, ok: true },
                { t: `$${val(f0q, f1q)}$`, fb: `Tu as changé le signe du terme constant : $f(x)$ se termine par $${q < 0 ? "-" : "+"} ${Math.abs(q)}$, il ne faut pas l’inverser.`, erreur: "signe perdu en une borne" },
                { t: `$${val(f(m + 1), f(m))}$`, fb: `Tu as échangé les deux valeurs : $f(${m}) = ${f0}$ d’abord, puis $f(${m + 1}) = ${f1}$.`, erreur: "valeurs des bornes échangées" },
              ])) },
              { type: "qcm", q: "Ligne 2 : comment justifier que $f$ est strictement monotone sur $\\mathbb{R}$ ?", sujet: "la stricte monotonie d’un polynôme", options: h.melange(sansDoublon([
                { t: `$f'(x) = 3x^{2} + ${p} > 0$ sur $\\mathbb{R}$, donc $f$ est strictement monotone sur $\\mathbb{R}$`, ok: true },
                { t: `$f$ est continue sur $\\mathbb{R}$, donc $f$ est strictement monotone sur $\\mathbb{R}$`, fb: "Tu as pris la continuité pour de la monotonie. Une fonction continue peut monter puis descendre : la monotonie se lit sur le signe de $f'$.", erreur: "continuité prise pour de la monotonie" },
                { t: `$f'(x) = x^{2} + ${p} > 0$ sur $\\mathbb{R}$, donc $f$ est strictement monotone sur $\\mathbb{R}$`, fb: `Tu as mal dérivé : la dérivée de $x^{3}$ est $3x^{2}$, pas $x^{2}$.`, erreur: "dérivée mal calculée" },
              ])) },
              { type: "qcm", q: "Ligne 3 : la conclusion ?", sujet: "conclure sur l’intervalle demandé", options: h.melange(sansDoublon([
                { t: `$f$ est continue et strictement monotone : une solution unique dans $${I}$`, ok: true },
                { t: `$f$ est continue : le théorème donne une solution unique dans $${I}$`, fb: "Tu as oublié la stricte monotonie : sans elle, le théorème ne donne que l’existence. Avec elle, la solution est unique.", erreur: "unicité sans monotonie" },
                { t: `$f$ est continue et strictement monotone : une solution unique dans $[${m} ; ${m + 1}]$, qui peut être $${m}$ ou $${m + 1}$`, fb: `Ta conclusion vaut pour $[${m} ; ${m + 1}]$ ; la question demande $${I}$. Ajoute : $f(${m}) \\neq 0$ et $f(${m + 1}) \\neq 0$, donc la solution n’est pas une borne.`, erreur: "conclusion arrêtée au segment" },
                { t: `$f$ est continue et strictement monotone : la solution unique est $\\alpha = ${nb(mil)}$, le milieu de $${I}$`, fb: "Tu as pris le milieu pour la solution. Le théorème donne l’existence, pas la place : le milieu n’annule pas $f$.", erreur: "milieu pris pour la solution" },
              ])) },
            ],
            correction: [
              { tex: `f(${m}) = ${f0}, \\quad f(${m + 1}) = ${f1}`, r: "Les deux valeurs aux bornes sont de signes contraires." },
              { tex: `f'(x) = 3x^{2} + ${p} > 0`, r: "$f$ est strictement croissante sur $\\mathbb{R}$, donc sur l’intervalle." },
              { t: `$f$ est continue et strictement croissante sur $[${m} ; ${m + 1}]$, et $0$ est entre $f(${m})$ et $f(${m + 1})$ : l’équation $f(x) = 0$ a une solution unique dans $${I}$ (ni $${m}$ ni $${m + 1}$, car $f(${m}) \\neq 0$ et $f(${m + 1}) \\neq 0$).` },
            ],
          };
        }
        // (b) un tableau de variations : f croît sur ]−∞ ; s] puis décroît ; l'intervalle est dans la partie croissante
        const s = h.int(2, 4), m = s - h.pick([2, 3]) - 0, top = h.int(2, 8), f0 = -h.int(1, 6), f1 = h.int(1, top - 1);
        if (m + 1 > s - 0 || m + 1 >= s) continue;
        const I = `]${br(m)} ; ${m + 1}[`;
        const tab = `\\begin{array}{c|ccccc} x & -\\infty & & ${s} & & +\\infty \\\\ \\hline f'(x) & & + & 0 & - & \\\\ \\hline f(x) & & \\nearrow & ${top} & \\searrow & \\end{array}`;
        return {
          enonce: `<p>$f$ est continue sur $\\mathbb{R}$. On donne son tableau de variations. Ligne 1 de la rédaction (donnée) : $f(${m}) = ${f0}$ et $f(${m + 1}) = ${f1}$.</p><p>$$${tab}$$</p><p>Montrer que l’équation $f(x) = 0$ admet une solution unique dans l’intervalle $${I}$.</p>`,
          questions: [
            { type: "qcm", q: "Ligne 2 : la monotonie sur l’intervalle ?", sujet: "lire la stricte monotonie sur un intervalle précis", options: h.melange(sansDoublon([
              { t: `$f$ est strictement croissante sur $]{-\\infty} ; ${s}]$ (tableau), donc sur $[${m} ; ${m + 1}]$`, ok: true },
              { t: `$f$ est strictement croissante sur $\\mathbb{R}$ (tableau), donc sur $[${m} ; ${m + 1}]$`, fb: `Tu as lu la monotonie sur tout l’ensemble de définition. Après $${s}$, $f$ décroît : elle n’est pas croissante sur $\\mathbb{R}$.`, erreur: "monotonie lue sur tout l’ensemble de définition" },
              { t: `$f'$ ne s’annule pas sur $\\mathbb{R}$ (tableau), donc $f$ est strictement croissante sur $[${m} ; ${m + 1}]$`, fb: `Tu as affirmé que $f'$ ne s’annule jamais : $f'(${s}) = 0$. Ce zéro est hors de $[${m} ; ${m + 1}]$, et c’est le signe de $f'$ sur l’intervalle qui compte.`, erreur: "f′ jugée jamais nulle" },
            ])) },
            { type: "qcm", q: "Ligne 3 : quelle phrase donne à la fois l’existence et l’unicité ?", sujet: "réunir les hypothèses de l’unicité", options: h.melange(sansDoublon([
              { t: `$f$ est continue et strictement croissante sur $[${m} ; ${m + 1}]$, et $0$ est entre $f(${m})$ et $f(${m + 1})$`, ok: true },
              { t: `$f$ est continue et strictement croissante sur $[${m} ; ${m + 1}]$, et $f(${m}) \\neq f(${m + 1})$`, fb: "Deux valeurs différentes ne suffisent pas : il faut que $0$ soit entre elles.", erreur: "f(a) ≠ f(b) pris pour 0 entre f(a) et f(b)" },
              { t: `$f$ est continue sur $[${m} ; ${m + 1}]$, et $0$ est entre $f(${m})$ et $f(${m + 1})$`, fb: "Cela donne au moins une solution. Pour l’unicité, il manque la stricte monotonie de la ligne 2.", erreur: "unicité sans monotonie" },
              { t: `$f$ est continue sur $[${m} ; ${m + 1}]$, et $f(${m}) \\neq f(${m + 1})$`, fb: "Il manque deux choses : $0$ entre les deux valeurs, et la stricte monotonie.", erreur: "f(a) ≠ f(b) pris pour 0 entre f(a) et f(b)" },
            ])) },
          ],
          correction: [
            { t: `$f$ est continue et strictement croissante sur $[${m} ; ${m + 1}] \\subset ]{-\\infty} ; ${s}]$.` },
            { t: `$f(${m}) = ${f0} < 0 < ${f1} = f(${m + 1})$ : d’après le théorème des valeurs intermédiaires, l’équation $f(x) = 0$ a une solution unique dans $${I}$.` },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 3 — l'image d'un intervalle : segment monotone, segment sans monotonie, intervalle ouvert */
  {
    id: "image-intervalle",
    titre: "L’image d’un intervalle",
    niveau: 1,
    capacites: CAP_IM,
    erreurs: ["ordre des bornes recopié", "extremum intérieur oublié", "maximum lu à la mauvaise borne", "signe du sommet perdu dans la parenthèse", "bornes de l’image exclues", "images et antécédents confondus", "limite prise pour une valeur atteinte"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["a", "a", "b", "c"]);
        if (kind === "a") {
          const a = h.int(-3, 2), b = a + h.pick([2, 3, 4]), fa = h.int(-6, 6), fb = h.int(-6, 6);
          if (fa === fb || Math.abs(fa - fb) < 2) continue;
          const lo = Math.min(fa, fb), hi = Math.max(fa, fb), dec = fa > fb, I = `[${a} ; ${b}]`;
          return {
            enonce: `<p>$f$ est continue et strictement ${dec ? "décroissante" : "croissante"} sur $${I}$, avec $f(${a}) = ${fa}$ et $f(${b}) = ${fb}$.</p>`,
            questions: [{ type: "qcm", q: `Déterminer $f(${I})$.`, sujet: "l’image d’un segment par une fonction monotone", options: h.melange(sansDoublon([
              { t: `$[${lo} ; ${hi}]$`, ok: true },
              dec ? { t: `$[${fa} ; ${fb}]$`, fb: `Tu as recopié $f(${a})$ puis $f(${b})$. Un intervalle s’écrit du plus petit au plus grand : $f$ décroît, donc $f(${b})$ d’abord.`, erreur: "ordre des bornes recopié" } : { t: `$[${a} ; ${b}]$`, fb: `Tu as repris l’intervalle de départ. $f(${I})$ est un ensemble de valeurs de $f$, entre $f(${a}) = ${fa}$ et $f(${b}) = ${fb}$.`, erreur: "images et antécédents confondus" },
              { t: `$]${br(lo)} ; ${hi}[$`, fb: `Tu as exclu les bornes. $f(${a})$ et $f(${b})$ sont des valeurs prises : les crochets se ferment.`, erreur: "bornes de l’image exclues" },
              dec ? { t: `$[${a} ; ${b}]$`, fb: `Tu as repris l’intervalle de départ. $f(${I})$ est un ensemble de valeurs de $f$, entre $f(${b}) = ${fb}$ et $f(${a}) = ${fa}$.`, erreur: "images et antécédents confondus" } : { t: `$[${lo} ; ${hi}[$`, fb: `Tu as exclu la borne de droite. $f(${b}) = ${fb}$ est une valeur prise : le crochet se ferme.`, erreur: "bornes de l’image exclues" },
            ])) }],
            correction: [{ tex: `f(${I}) = [${dec ? `f(${b}) ; f(${a})` : `f(${a}) ; f(${b})`}] = [${lo} ; ${hi}]`, r: `$f$ est continue et strictement ${dec ? "décroissante" : "croissante"} : l’image est l’intervalle des valeurs entre $f(${a})$ et $f(${b})$.` }],
          };
        }
        if (kind === "b") {
          const a = h.int(-5, -1), b = h.int(2, 5), s = h.pick([0, 1, -1, 0.5, -0.5]), t = h.int(-4, 4);
          if (!(a < s && s < b)) continue;
          const q = (x) => (x - s) ** 2 + t, qa = q(a), qb = q(b);
          if (Math.abs(qa - qb) < 1e-9) continue;
          const Mx = Math.max(qa, qb), mn_ = Math.min(qa, qb), I = `[${a} ; ${b}]`, qTex = s === 0 ? `x^{2} ${t < 0 ? "-" : "+"} ${Math.abs(t)}`.replace(/ [+-] 0$/, "") : `(x ${s < 0 ? "+" : "-"} ${nb(Math.abs(s))})^{2} ${t < 0 ? "-" : "+"} ${Math.abs(t)}`.replace(/ [+-] 0$/, "");
          const ps = [{ v: [t, Mx], ok: true }, { v: [mn_, Mx], erreur: "extremum intérieur oublié", fb: `Tu as pris les valeurs aux bornes. Entre les deux, $q$ passe par son minimum $q(${nb(s)}) = ${t}$, et $${nb(s)}$ est dans $${I}$.` }, { v: [t, mn_], erreur: "maximum lu à la mauvaise borne", fb: `Tu as pris $q(${qa > qb ? b : a}) = ${dc(mn_)}$, la plus petite des deux valeurs aux bornes, pour le maximum. Mais $q(${qa > qb ? a : b}) = ${dc(Mx)}$ est plus grand.` }];
          // la parenthèse (x − s)² lue (x + s)² : le maximum se lit sur une autre fonction, plus large ou plus étroite selon le tirage
          const q2 = (x) => (x + s) ** 2 + t, Mx2 = Math.max(q2(a), q2(b));
          if (s !== 0 && Math.abs(Mx2 - Mx) > 1e-9 && Mx2 !== mn_ && Mx2 > t) ps.push({ v: [t, Mx2], erreur: "signe du sommet perdu dans la parenthèse", fb: `Tu as lu la parenthèse avec l’autre signe : le sommet est en $x = ${nb(s)}$, et les valeurs aux bornes sont $q(${a}) = ${dc(qa)}$ et $q(${b}) = ${dc(qb)}$.` });
          const dist = new Set(ps.map((o) => o.v.join("|")));
          if (dist.size < ps.length) continue;
          return {
            enonce: `<p>Soit $q(x) = ${qTex}$ sur $${I}$.</p>`,
            questions: [{ type: "qcm", q: `Déterminer $q(${I})$.`, sujet: "l’image d’un segment sans monotonie", options: h.melange(ps.map((o) => ({ t: `$[${dc(o.v[0])} ; ${dc(o.v[1])}]$`, ok: !!o.ok, ...(o.ok ? {} : { fb: o.fb, erreur: o.erreur }) }))) }],
            correction: [{ t: `$q$ décroît sur $[${a} ; ${nb(s)}]$ puis croît sur $[${nb(s)} ; ${b}]$ : son minimum est $q(${nb(s)}) = ${t}$.` }, { tex: `q(${a}) = ${dc(qa)}, \\quad q(${b}) = ${dc(qb)}`, r: `Le maximum est la plus grande des deux valeurs aux bornes : $${dc(Mx)}$.` }, { tex: `q(${I}) = [${t} ; ${dc(Mx)}]`, r: "L’image d’un segment par une fonction continue est un segment $[m ; M]$." }],
          };
        }
        // (c) un intervalle ouvert, deux limites
        const a0 = h.pick([0, 1, -1, 2]), l = h.int(-3, 3), inf = h.pick([Infinity, -Infinity]), cote = h.pick([0, 1]);
        const L1 = cote === 0 ? inf : l, L2 = cote === 0 ? l : inf;
        const lo = Math.min(L1, L2), hi = Math.max(L1, L2), I = `]${br(a0)} ; +\\infty[`;
        const reponse = ouv(lo, hi);
        const ferme = lo === l ? `[${nb(l)} ; ${bn(hi)}[` : `]${bn(lo)} ; ${nb(l)}]`;
        if (a0 === l) continue;
        const bornesDep = ouv(Math.min(a0, l), Math.max(a0, l));
        if (new Set([reponse, ferme, bornesDep]).size < 3) continue;
        return {
          enonce: `<p>$f$ est continue et strictement ${L1 < L2 ? "croissante" : "décroissante"} sur $${I}$, avec $\\displaystyle\\lim_{x \\to ${a0}^{+}} f(x) = ${bn(L1)}$ et $\\displaystyle\\lim_{x \\to +\\infty} f(x) = ${bn(L2)}$.</p>`,
          questions: [{ type: "qcm", q: `Déterminer $f(${I})$.`, sujet: "l’image d’un intervalle ouvert par les limites", options: h.melange(sansDoublon([
            { t: `$${reponse}$`, ok: true },
            { t: `$${ferme}$`, fb: `Tu as fermé le crochet en $${nb(l)}$. C’est une limite, pas une valeur prise : $f$ s’en approche sans l’atteindre.`, erreur: "limite prise pour une valeur atteinte" },
            { t: `$${bornesDep}$`, fb: `Tu as pris $${nb(a0)}$, une borne de l’intervalle de départ, pour une valeur de $f$. L’image se lit sur les limites de $f$ aux bornes.`, erreur: "images et antécédents confondus" },
          ])) }],
          correction: [{ tex: `f(${I}) = ${reponse}`, r: `Aux bornes ouvertes, les limites $${bn(L1)}$ et $${bn(L2)}$ : elles ne sont pas atteintes.` }, { t: "Tu le reverras avec la fonction réciproque : « définie sur un intervalle $J$ qu’on déterminera » demande cette image." }],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 4 — encadrer la solution, puis le signe de part et d'autre */
  {
    id: "encadrer-signe",
    titre: "Encadrer la solution, en lire le signe",
    niveau: 2,
    capacites: CAP_SG,
    erreurs: ["encadrement par les valeurs de g", "moitié de même signe", "signe lu sans le sens de variation", "annulation en α étendue à x < α", "valeur approchée prise pour la solution"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const p = h.int(1, 5), q = h.pick([-9, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 9]), neg = h.int(0, 1) === 1;
        const f0 = (x) => x ** 3 + p * x + q, g = (x) => (neg ? -f0(x) : f0(x));
        const al = racine(f0, -6, 6), d = Math.floor(al * 10), lo = d / 10, hi = (d + 1) / 10;
        if (Math.abs(g(lo)) < 5e-3 || Math.abs(g(hi)) < 5e-3 || g(lo) * g(hi) >= 0) continue;
        if (Math.min(g(lo), g(hi)) < al && Math.max(g(lo), g(hi)) > al) continue;   // sinon « g(lo) < α < g(hi) » serait vrai
        const gTex = neg ? `-x^{3} - ${px(p)} ${q < 0 ? "+" : "-"} ${Math.abs(q)}` : `x^{3} + ${px(p)} ${q < 0 ? "-" : "+"} ${Math.abs(q)}`;
        const lT = frTex(lo, 1), hT = frTex(hi, 1), gl = frTex(g(lo), 3), gh = frTex(g(hi), 3), l2 = frTex(lo - 0.1, 1);
        const sens = neg ? "décroissante" : "croissante";
        const posGauche = neg; // g > 0 à gauche de α si g décroît
        return {
          enonce: `<p>Soit $g(x) = ${gTex}$ ; $g$ est continue et strictement ${sens} sur $\\mathbb{R}$. On note $\\alpha$ l’unique solution de $g(x) = 0$. On donne $g(${lT}) = ${gl}$ et $g(${hT}) = ${gh}$.</p>`,
          questions: [
            { type: "qcm", q: "Que peut-on affirmer sur $\\alpha$ ?", sujet: "encadrer la solution entre deux décimales", options: h.melange(sansDoublon([
              { t: `$${lT} < \\alpha < ${hT}$`, ok: true },
              { t: `$${frTex(Math.min(g(lo), g(hi)), 3)} < \\alpha < ${frTex(Math.max(g(lo), g(hi)), 3)}$`, fb: "Tu as encadré $\\alpha$ par des valeurs de $g$. $\\alpha$ est une abscisse : on l’encadre par des abscisses.", erreur: "encadrement par les valeurs de g" },
              { t: `$${l2} < \\alpha < ${lT}$`, fb: `Tu as pris l’intervalle voisin : sur $[${l2} ; ${lT}]$, $g$ a le même signe aux deux bouts. Le signe change entre $${lT}$ et $${hT}$.`, erreur: "moitié de même signe" },
            ])) },
            { type: "qcm", q: "Pour $x < \\alpha$, le signe de $g(x)$ est…", sujet: "le signe de part et d’autre de la solution", options: h.melange(sansDoublon([
              { t: posGauche ? "strictement positif" : "strictement négatif", ok: true },
              { t: posGauche ? "strictement négatif" : "strictement positif", fb: `Tu as pris le signe d’une fonction ${posGauche ? "croissante" : "décroissante"}. $g$ est ${sens} : à gauche de $\\alpha$, elle est ${posGauche ? "au-dessus" : "en dessous"} de $g(\\alpha) = 0$.`, erreur: "signe lu sans le sens de variation" },
              { t: "nul", fb: "Tu as prolongé $g(\\alpha) = 0$ à tout $x < \\alpha$. $g$ est strictement monotone : elle ne s’annule qu’en $\\alpha$, et pour $x \\neq \\alpha$ elle est strictement positive ou strictement négative.", erreur: "annulation en α étendue à x < α" },
            ])) },
            { type: "qcm", q: "L’ensemble des solutions de $g(x) > 0$ est…", sujet: "résoudre une inéquation avec la solution α", options: h.melange(sansDoublon([
              { t: posGauche ? `$]{-\\infty} ; \\alpha[$` : `$]\\alpha ; +\\infty[$`, ok: true },
              { t: posGauche ? `$]\\alpha ; +\\infty[$` : `$]{-\\infty} ; \\alpha[$`, fb: `Tu as inversé le sens. $g$ est ${sens} : $g(x) > 0$ pour les $x$ ${posGauche ? "à gauche" : "à droite"} de $\\alpha$.`, erreur: "signe lu sans le sens de variation" },
              { t: posGauche ? `$]{-\\infty} ; ${hT}[$` : `$]{${hT}} ; +\\infty[$`, fb: `Tu as pris une valeur approchée pour la solution exacte : $\\alpha$ n’est pas égal à $${hT}$, il est seulement entre $${lT}$ et $${hT}$.`, erreur: "valeur approchée prise pour la solution" },
            ])) },
          ],
          correction: [
            { t: `$g(${lT})$ et $g(${hT})$ sont de signes contraires, $g$ est continue et strictement ${sens} : $${lT} < \\alpha < ${hT}$.` },
            { t: `$g$ ${posGauche ? "décroît" : "croît"} : $g(x) ${posGauche ? ">" : "<"} g(\\alpha) = 0$ pour $x < \\alpha$, et $g(x) ${posGauche ? "<" : ">"} 0$ pour $x > \\alpha$.` },
            { tex: posGauche ? "g(x) > 0 \\iff x < \\alpha" : "g(x) > 0 \\iff x > \\alpha", r: "Une inéquation résolue sans connaître $\\alpha$ exactement." },
          ],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 5 — f(x) = x par φ = f − x ; f(x) = λ sur un intervalle ouvert */
  {
    id: "equation-auxiliaire",
    titre: "Une équation, un intervalle",
    niveau: 2,
    capacites: CAP_AU,
    erreurs: ["valeurs de f recopiées pour celles de φ", "f(x) = x traité comme f(x) = k", "x ajouté au lieu d’être retranché dans φ", "unicité sans monotonie", "conclusion arrêtée au segment", "au moins une, sans savoir combien", "continuité jugée suffisante, valeur visée non comparée", "théorème réservé aux segments", "limite prise pour une valeur atteinte"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        if (h.int(0, 2) > 0) {
          // (a) f(x) = x sur [a ; b], φ = f − x strictement décroissante
          const famille = h.pick(["inv", "par"]);
          const a = h.int(0, 1), b = a + 1;
          let f, fTex;
          if (famille === "inv") { const c = h.int(2, 9), d = h.int(1, 3); f = (x) => c / (x + d); fTex = `\\dfrac{${c}}{x+${d}}`; }
          else { const c = h.int(1, 6), e = h.int(1, 3); f = (x) => c - e * x * x; fTex = `${c} - ${e === 1 ? "" : e}x^{2}`; }
          const pa = f(a) - a, pb = f(b) - b;
          if (!(pa > 1e-3 && pb < -1e-3)) continue;
          const al = racine((x) => f(x) - x, a, b);
          if (Math.abs(al - 0.5) < 0.04) continue;
          const I = `[${a} ; ${b}]`, fa = nb(f(a)), fb = nb(f(b)), A = nb(pa), B = nb(pb);
          if (fb === B) continue;
          return {
            enonce: `<p>Soit $f(x) = ${fTex}$, continue sur $${I}$. Montrer qu’il existe un unique réel $\\alpha \\in ]${a} ; ${b}[$ tel que $f(\\alpha) = \\alpha$. On pose $\\varphi(x) = f(x) - x$, continue et strictement décroissante sur $${I}$.</p>`,
            questions: [
              { type: "qcm", q: "On applique le théorème des valeurs intermédiaires…", sujet: "ramener f(x) = x à une fonction qui change de signe", options: h.melange(sansDoublon([
                { t: `à $\\varphi$ : $\\varphi(${a}) = ${A}$ et $\\varphi(${b}) = ${B}$`, ok: true },
                { t: `à $\\varphi$ : $\\varphi(${a}) = ${fa}$ et $\\varphi(${b}) = ${fb}$`, fb: `Tu as recopié les valeurs de $f$ pour celles de $\\varphi$. $\\varphi(${b}) = f(${b}) - ${b} = ${B}$, pas $f(${b})$.`, erreur: "valeurs de f recopiées pour celles de φ" },
                { t: `à $f$, avec $k = x$ : $f(${a}) = ${fa}$ et $f(${b}) = ${fb}$`, fb: "Dans le théorème, $k$ est un nombre fixé. Ici $x$ change : on ramène tout d’un côté, $\\varphi(x) = f(x) - x$.", erreur: "f(x) = x traité comme f(x) = k" },
                { t: `à $\\varphi$ : $\\varphi(${a}) = ${nb(f(a) + a)}$ et $\\varphi(${b}) = ${nb(f(b) + b)}$`, fb: `Tu as ajouté $x$ au lieu de le retrancher : $\\varphi(${b}) = f(${b}) - ${b}$, pas $f(${b}) + ${b}$.`, erreur: "x ajouté au lieu d’être retranché dans φ" },
              ])) },
              { type: "qcm", q: "La conclusion ?", sujet: "conclure à l’existence et à l’unicité", options: h.melange(sansDoublon([
                { t: `$\\varphi$ est continue et strictement décroissante sur $${I}$, donc une unique $\\alpha \\in ]${a} ; ${b}[$`, ok: true },
                { t: `$\\varphi$ est continue sur $${I}$ : le théorème donne une unique $\\alpha \\in ]${a} ; ${b}[$`, fb: "Tu as conclu à l’unicité sans la stricte monotonie. Le théorème donne l’existence ; l’unicité demande que $\\varphi$ soit strictement monotone.", erreur: "unicité sans monotonie" },
                { t: `$\\varphi$ est continue et strictement décroissante sur $${I}$, donc une unique $\\alpha \\in ${I}$, qui peut être $${a}$ ou $${b}$`, fb: `Ta conclusion vaut pour $${I}$ ; la question demande $]${a} ; ${b}[$. Ajoute : $\\varphi(${a}) \\neq 0$ et $\\varphi(${b}) \\neq 0$.`, erreur: "conclusion arrêtée au segment" },
              ])) },
            ],
            correction: [
              { tex: `\\varphi(${a}) = ${fa} - ${a} = ${A} > 0, \\quad \\varphi(${b}) = ${fb} - ${b} = ${B} < 0`, r: "Les valeurs de $\\varphi$ aux bornes sont de signes contraires." },
              { t: `$\\varphi$ est continue et strictement décroissante : $\\varphi(x) = 0$, c’est-à-dire $f(x) = x$, a une solution unique dans $]${a} ; ${b}[$.` },
            ],
          };
        }
        // (b) f(x) = λ sur un intervalle ouvert, par les limites
        const a0 = h.pick([0, 1, -1]), l = h.int(-3, 3), inf = h.pick([Infinity, -Infinity]), cote = h.pick([0, 1]);
        const L1 = cote === 0 ? inf : l, L2 = cote === 0 ? l : inf;
        const lo = Math.min(L1, L2), hi = Math.max(L1, L2), I = `]${br(a0)} ; +\\infty[`, croit = L1 < L2;
        const surLimite = h.int(0, 3) === 0;
        let lam;
        if (surLimite) lam = l;
        else { const bas = lo === -Infinity ? l - 6 : l, haut = hi === Infinity ? l + 6 : l; lam = h.int(Math.floor(bas) + 1, Math.ceil(haut) - 1); if (!(lam > lo && lam < hi)) continue; }
        const dans = lam > lo && lam < hi, imag = ouv(lo, hi);
        const lT = nb(lam);
        const opts = dans ? sansDoublon([
          { t: `une solution unique : $${lT} \\in ${imag}$, et $f$ est continue et strictement ${croit ? "croissante" : "décroissante"}`, ok: true },
          { t: `au moins une solution : $f$ est continue et $${lT} \\in ${imag}$, sans savoir combien`, fb: "Tu as oublié la stricte monotonie : une valeur de l’image est prise exactement une fois quand $f$ est strictement monotone.", erreur: "au moins une, sans savoir combien" },
          { t: `le théorème ne s’applique pas : $f$ est continue, mais $${I}$ n’est pas un segment $[a ; b]$`, fb: `Tu as réservé le théorème aux segments. L’image $${imag}$ est connue par les limites : elle dit que $f$ prend la valeur $${lT}$, et la monotonie dit qu’une seule fois.`, erreur: "théorème réservé aux segments" },
        ]) : sansDoublon([
          { t: `aucune solution : $${lT}$ est une limite de $f$, pas une valeur prise`, ok: true },
          { t: `une solution unique : $${lT}$ est une limite de $f$, et $f$ est strictement ${croit ? "croissante" : "décroissante"}`, fb: "Tu as pris une limite pour une valeur atteinte. $f$ s’approche de cette valeur sans jamais la prendre : l’image est un intervalle ouvert.", erreur: "limite prise pour une valeur atteinte" },
          { t: `au moins une solution : $f$ est continue sur $${I}$`, fb: `Tu as oublié de comparer $${lT}$ à l’image $${imag}$. $${lT}$ n’en fait pas partie.`, erreur: "continuité jugée suffisante, valeur visée non comparée" },
        ]);
        if (opts.length < 3) continue;
        return {
          enonce: `<p>$f$ est continue et strictement ${croit ? "croissante" : "décroissante"} sur $${I}$, avec $\\displaystyle\\lim_{x \\to ${a0}^{+}} f(x) = ${bn(L1)}$ et $\\displaystyle\\lim_{x \\to +\\infty} f(x) = ${bn(L2)}$.</p>`,
          questions: [{ type: "qcm", q: `L’équation $f(x) = ${lT}$ admet, dans $${I}$…`, sujet: "une équation f(x) = λ avec λ lu dans l’image", options: h.melange(opts) }],
          correction: [{ tex: `f(${I}) = ${imag}`, r: "L’image d’un intervalle ouvert se lit sur les limites aux bornes." }, { t: dans ? `$${lT}$ est dans l’image et $f$ est strictement monotone : l’équation $f(x) = ${lT}$ a une solution unique.` : `$${lT}$ est une limite, hors de l’image : l’équation n’a pas de solution.` }],
        };
      }
      throw new Error(ECHEC);
    },
  },

  /* 6 — la dichotomie (SM) : la moitié à garder, le nombre de coupes, l'intervalle obtenu */
  {
    id: "dichotomie",
    titre: "La dichotomie",
    niveau: 2,
    filieres: ["SM"],
    capacites: CAP_DI,
    erreurs: ["moitié de même signe", "milieu pris pour la solution", "largeur de départ comptée 1", "une coupe par décimale"],
    gen(h) {
      for (let essai = 0; essai < ESSAIS; essai++) {
        const kind = h.pick(["a", "b", "c"]);
        const p = h.int(1, 4), q = h.pick([-7, -6, -5, -4, -3, -2, -1]);
        const f = (x) => x ** 3 + p * x + q, gTex = `x^{3} + ${px(p)} ${q < 0 ? "-" : "+"} ${Math.abs(q)}`;
        const a = h.int(0, 1), b = a + h.pick([1, 2]);
        if (!(f(a) * f(b) < 0)) continue;
        if (kind === "a") {
          const m = (a + b) / 2, fm = f(m);
          if (Math.abs(fm) < 1e-2) continue;
          const garde = fm * f(a) < 0 ? [a, m] : [m, b], autre = fm * f(a) < 0 ? [m, b] : [a, m], mT = dc(m);
          const I = (u) => `[${dc(u[0])} ; ${dc(u[1])}]`;
          return {
            enonce: `<p>Soit $g(x) = ${gTex}$, continue et strictement croissante sur $\\mathbb{R}$. On cherche une valeur approchée de l’unique solution $\\alpha$ de $g(x) = 0$ dans $[${a} ; ${b}]$ : $g(${a}) = ${f(a)}$, $g(${b}) = ${f(b)}$, et on calcule $g(${mT}) = ${vl(fm)}$.</p>`,
            questions: [{ type: "qcm", q: "On coupe $[" + a + " ; " + b + "]$ en deux. Que fait-on ?", sujet: "garder la moitié où le signe change", options: h.melange(sansDoublon([
              { t: `on garde $${I(garde)}$`, ok: true },
              { t: `on garde $${I(autre)}$`, fb: `Tu as gardé la moitié où le signe ne change pas : $g$ a le même signe aux deux bouts de $${I(autre)}$.`, erreur: "moitié de même signe" },
              { t: `on s’arrête : $\\alpha \\approx ${mT}$`, fb: `Tu as pris le milieu pour $\\alpha$. $${mT}$ est le milieu, pas la solution : $g(${mT}) \\neq 0$.`, erreur: "milieu pris pour la solution" },
            ])) }],
            correction: [{ t: `$g(${a}) = ${f(a)}$ et $g(${mT}) = ${vl(fm)}$ ${fm * f(a) < 0 ? "sont de signes contraires" : "ont le même signe, alors que $g(" + mT + ")$ et $g(" + b + ")$ sont de signes contraires"} : on garde $${I(garde)}$.` }, { t: "On recommence sur cette moitié, jusqu’à la précision voulue." }],
          };
        }
        if (kind === "b") {
          const w = h.pick([2, 3]), k = h.int(1, 3), eps = 10 ** -k;
          const n = Math.ceil(Math.log2(w / eps) - 1e-12), n1 = Math.ceil(Math.log2(1 / eps) - 1e-12);
          if (new Set([n, n1, k]).size < 3) continue;
          const A0 = h.int(0, 2), B0 = A0 + w;
          return {
            enonce: `<p>On applique la dichotomie à une fonction continue et strictement monotone sur $[${A0} ; ${B0}]$, dont le signe change sur cet intervalle. On veut un intervalle de largeur au plus égale à $10^{-${k}}$ qui contient la solution.</p>`,
            questions: [{ type: "nombre", q: "Combien de coupes en deux faut-il, au minimum ?", sujet: "compter les coupes pour une précision donnée", reponse: n, tol: { abs: 0.25 }, indice: `La largeur après $n$ coupes est $${w}/2^{n}$ : cherche le plus petit $n$ tel que $${w}/2^{n} \\leq 10^{-${k}}$.`, pieges: [
              { v: n1, fb: `Tu as compté la largeur de départ 1. Elle vaut $${B0} - ${A0} = ${w}$.`, erreur: "largeur de départ comptée 1" },
              { v: k, fb: "Tu as compté une coupe par décimale. Une coupe divise la largeur par 2, pas par 10.", erreur: "une coupe par décimale" },
            ] }],
            correction: [{ tex: `\\dfrac{${w}}{2^{${n - 1}}} ${sig3(w / 2 ** (n - 1))} > 10^{-${k}}, \\quad \\dfrac{${w}}{2^{${n}}} ${sig3(w / 2 ** n)} \\leq 10^{-${k}}`, r: `Après $n$ coupes, la largeur est $${w}/2^{n}$ : il faut $n = ${n}$.` }],
          };
        }
        // (c) l'intervalle après n coupes
        const n = h.pick([2, 3]);
        let u = a, v = b, dernierM = null, gardeGauche = false, mauvais = false;
        for (let i = 0; i < n; i++) { const m = (u + v) / 2, fm = f(m); if (Math.abs(fm) < 1e-2) { mauvais = true; break; } gardeGauche = fm * f(u) < 0; if (gardeGauche) v = m; else u = m; dernierM = m; }
        if (mauvais) continue;
        const I = (x, y) => `[${dc(x)} ; ${dc(y)}]`, larg = (b - a) / 2 ** n;
        // l'autre moitié : celle qu'on a écartée à la dernière coupe, voisine de l'intervalle gardé
        const ecart = gardeGauche ? [v, v + larg] : [u - larg, u];
        return {
          enonce: `<p>Soit $g(x) = ${gTex}$, continue et strictement croissante sur $\\mathbb{R}$ ; $g(${a}) = ${f(a)}$ et $g(${b}) = ${f(b)}$. On note $\\alpha$ l’unique solution de $g(x) = 0$ dans $[${a} ; ${b}]$. On applique ${n} fois la dichotomie à partir de $[${a} ; ${b}]$, en gardant à chaque fois la moitié où le signe change.</p>`,
          questions: [{ type: "qcm", q: `Après ${n} coupes, que peut-on affirmer ?`, sujet: "ce qu’on sait après plusieurs coupes", options: h.melange(sansDoublon([
            { t: `$\\alpha \\in ${I(u, v)}$`, ok: true },
            { t: `$\\alpha = ${dc(dernierM)}$`, fb: `Tu as pris le dernier milieu pour $\\alpha$. $g(${dc(dernierM)}) \\neq 0$ : le milieu n’est qu’une borne de l’encadrement.`, erreur: "milieu pris pour la solution" },
            { t: `$\\alpha \\in ${I(ecart[0], ecart[1])}$`, fb: "Tu as gardé la moitié où le signe ne change pas. Il faut garder celle où $g$ change de signe.", erreur: "moitié de même signe" },
          ])) }],
          correction: [{ t: `Après ${n} coupes, la largeur est $${b - a}/2^{${n}} = ${dc(larg)}$.` }, { tex: `\\alpha \\in ${I(u, v)}`, r: "À chaque coupe, on garde la moitié où le signe de $g$ change." }],
        };
      }
      throw new Error(ECHEC);
    },
  },
];
