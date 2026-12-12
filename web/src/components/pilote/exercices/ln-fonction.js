// @ts-nocheck
/**
 * Les exercices de la leçon « La fonction logarithme népérien : étude et limites » (V3), huit gabarits.
 * Format : voir modele.js. Chaque réponse est calculée ici ; le vérificateur (scripts/pilotes-exercices.mjs)
 * rejoue des centaines de tirages et refuse un leurre qui se confond avec la bonne réponse. Chaque leurre
 * mène à un résultat faux (règle B3) et porte le nom de son erreur.
 *
 * Plan d'auteur : docs/refonte/specs/ln-fonction.md §8. Capacités : celles du cadre 2025, SExp 1.2.6, 1.2.7, 1.2.13,
 * 1.2.18 (PC, SVT), 1.2.19, 1.2.22 ; SM 1.3.2, 1.3.3, 1.3.6, 1.3.11, 1.3.16. Le calcul intégral (primitives de u′/u) et
 * les systèmes logarithmiques n'y sont pas : ils restent dans `logarithme.js` (séance 2), masqués de cette page.
 * Niveaux : H1 (gabarits 1, 3a, 4, 8), H2 (2a, 3b, 5, 6, 7), H3 (2b) : classement de l'auteur, à relire ; les
 * poids de tirage des cadres (SExp 50/35/15, SM 40/40/20) ne sont pas portés par ce fichier.
 * Formulations des sujets : « Calculer lim … puis interpréter géométriquement le résultat » (2019 N), « Montrer que
 * pour tout x de ]0,+∞[, … » ; « montrer que (C) admet une branche parabolique de direction asymptotique … ».
 * Le gabarit 8 reprend `log-decimal` de `logarithme.js`, tel quel. Rejets : un leurre égal à la réponse ou à un autre
 * leurre, une valeur k égale à un extremum.
 */
import { frTex } from "./nombre.js";

const CAP_LIM = ["maths-sexp 1.2.19", "maths-sm 1.3.11"];
const CAP_DER = ["maths-sexp 1.2.6", "maths-sexp 1.2.7", "maths-sm 1.3.2", "maths-sm 1.3.3"];
const CAP_ETU = ["maths-sexp 1.2.22", "maths-sm 1.3.16"];
const CAP_INE = ["maths-sexp 1.2.13", "maths-sm 1.3.6"];
const CAP_BRA = ["maths-sexp 1.2.22", "maths-sm 1.3.16"];
const CAP_ETD = ["maths-sexp 1.2.19", "maths-sexp 1.2.22", "maths-sexp 1.2.7", "maths-sm 1.3.11", "maths-sm 1.3.16", "maths-sm 1.3.3"];

const INF = (s) => (s > 0 ? "+\\infty" : "-\\infty");
const AL = (a) => (a === 1 ? "" : a === -1 ? "-" : String(a));
const plusC = (c) => (c === 0 ? "" : c > 0 ? ` + ${c}` : ` - ${-c}`);
const minusX = (k) => (k === 0 ? "x" : k > 0 ? `x - ${k}` : `x + ${-k}`);
/** une question à choix : la bonne option, puis des leurres { t, fb, erreur } filtrés sur le texte */
const qcm = (h, q, sujet, ok, faux) => {
  const vus = new Set([String(ok)]);
  const f = faux.filter((o) => !vus.has(String(o.t)) && (vus.add(String(o.t)), true));
  return { type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...f]) };
};
/** un polynôme x^2 - 2px + c, écrit sans signe en double */
const quad = (p, c) => `x^{2}${p === 0 ? "" : p > 0 ? ` - ${2 * p}x` : ` + ${-2 * p}x`}${c === 0 ? "" : c > 0 ? ` + ${c}` : ` - ${-c}`}`;
const sgnTxt = (p) => (p > 0 ? "x - " + p : "x + " + -p);

export const EXERCICES = [
  /* 1 — les limites aux bornes du domaine, et l'asymptote verticale */
  {
    id: "lnf-limites-base",
    titre: "Les limites de ln aux bornes",
    niveau: 1,
    capacites: CAP_LIM,
    erreurs: ["lim en 0⁺ de ln lue comme ln 1 = 0", "signe de ln x oublié près de 0", "ln pris pour borné : ralentir, c’est plafonner", "limite de ln(1/x) lue sur x seul", "asymptotes verticale et horizontale confondues"],
    gen(h) {
      const mode = h.pick(["zero", "zero", "dom", "inf", "inv0", "invI"]);
      const a = h.pick([-3, -2, -1, 1, 2, 3]), c = h.pick([-2, -1, 0, 1, 2, 3, 4]), k = h.pick([1, 2, 3]);
      let f, borne, rep, opp, fin, oppLab, finLab, domTxt = "", x0 = null, ligne;
      if (mode === "zero") {
        f = `${AL(a)}\\ln x${plusC(c)}`; borne = "x \\to 0^{+}"; rep = INF(-a); opp = INF(a); fin = String(c); x0 = 0; domTxt = "$]0,+\\infty[$";
        oppLab = "signe de ln x oublié près de 0"; finLab = "lim en 0⁺ de ln lue comme ln 1 = 0";
        ligne = { tex: `\\lim_{x\\to0^{+}}\\ln x=-\\infty`, r: "Près de $0^{+}$, $\\ln x = -\\ln\\frac1x$ et $\\frac1x \\to +\\infty$." };
      } else if (mode === "dom") {
        f = `${AL(a)}\\ln(${minusX(k)})${plusC(c)}`; borne = `x \\to ${k}^{+}`; rep = INF(-a); opp = INF(a); fin = String(c); x0 = k; domTxt = `$]${k},+\\infty[$`;
        oppLab = "signe de ln près de 0 oublié"; finLab = "lim en 0⁺ de ln lue comme ln 1 = 0";
        ligne = { tex: `\\lim_{x\\to${k}^{+}}\\ln(x-${k})=-\\infty`, r: `$X = x - ${k}$ tend vers $0^{+}$, et $\\ln X \\to -\\infty$.` };
      } else if (mode === "inf") {
        f = `${AL(a)}\\ln x${plusC(c)}`; borne = "x \\to +\\infty"; rep = INF(a); opp = INF(-a); fin = String(c);
        oppLab = "limite en +∞ lue comme celle en 0⁺"; finLab = "ln pris pour borné : ralentir, c’est plafonner";
        ligne = { tex: `\\lim_{x\\to+\\infty}\\ln x=+\\infty`, r: "$\\ln(2^n) = n\\ln 2$ dépasse tout nombre." };
      } else if (mode === "inv0") {
        f = `${AL(a)}\\ln\\dfrac1x${plusC(c)}`; borne = "x \\to 0^{+}"; rep = INF(a); opp = INF(-a); fin = String(c); x0 = 0; domTxt = "$]0,+\\infty[$";
        oppLab = "limite de ln(1/x) lue sur x seul"; finLab = "lim en 0⁺ de ln lue comme ln 1 = 0";
        ligne = { tex: `\\lim_{x\\to0^{+}}\\ln\\dfrac1x=+\\infty`, r: "$\\frac1x \\to +\\infty$ quand $x \\to 0^{+}$." };
      } else {
        f = `${AL(a)}\\ln\\dfrac1x${plusC(c)}`; borne = "x \\to +\\infty"; rep = INF(-a); opp = INF(a); fin = String(c);
        oppLab = "limite de ln(1/x) lue sur x seul"; finLab = "lim en 0⁺ de ln lue comme ln 1 = 0";
        ligne = { tex: `\\lim_{x\\to+\\infty}\\ln\\dfrac1x=-\\infty`, r: "$\\frac1x \\to 0^{+}$ quand $x \\to +\\infty$, et $\\ln X \\to -\\infty$ quand $X \\to 0^{+}$." };
      }
      const enonce = `<p>Soit $f$ la fonction définie par $f(x) = ${f}$${domTxt ? ` sur ${domTxt}` : " pour $x > 0$"}.</p>`;
      const questions = [qcm(h, `Que vaut $\\displaystyle\\lim_{${borne}} f(x)$ ?`, "la limite de ln aux bornes de son domaine", `$${rep}$`, [
        { t: `$${opp}$`, fb: mode === "zero" || mode === "dom" ? "Tu as oublié que $\\ln x$ tend vers $-\\infty$ près de $0^{+}$ : le coefficient devant change le signe, pas la direction." : "Tu as lu la limite de $\\ln$ à l’autre borne, ou oublié le signe du coefficient : relis la borne et le sens de $\\ln$.", erreur: oppLab },
        { t: `$${fin}$`, fb: mode === "inf" ? "Tu as pris $\\ln x$ pour une quantité qui se stabilise. Elle ralentit mais tend vers $+\\infty$ : $\\ln(2^n) = n \\ln 2$." : "Tu as remplacé $\\ln$ par sa valeur en 1, $\\ln 1 = 0$. Ici $x$ ne tend pas vers 1.", erreur: finLab },
      ])];
      if (x0 !== null) {
        questions.push(qcm(h, "Quelle conclusion pour la courbe de $f$ ?", "l’asymptote verticale", `la droite d’équation $x = ${x0}$ est asymptote verticale à la courbe`, [
          { t: `la droite d’équation $y = ${c}$ est asymptote horizontale à la courbe`, fb: "Tu as confondu asymptote verticale et horizontale : $f(x)$ tend vers l’infini quand $x$ tend vers un réel, la droite est de la forme $x = a$.", erreur: "asymptotes verticale et horizontale confondues" },
          { t: "la courbe admet une branche parabolique de direction l’axe des abscisses", fb: "Une branche parabolique se lit quand $x$ tend vers $+\\infty$. Ici $x$ tend vers un réel : c’est une asymptote verticale.", erreur: "asymptotes verticale et horizontale confondues" },
        ]));
      }
      return { enonce, questions, correction: [ligne, { tex: `\\lim_{${borne}} f(x) = ${rep}`, r: `On applique le coefficient ${a < 0 ? "négatif" : "positif"} à cette limite.` }, ...(x0 !== null ? [{ t: `La limite est infinie en $x = ${x0}$ : la droite $x = ${x0}$ est asymptote verticale.` }] : [])] };
    },
  },

  /* 2 — les croissances comparées */
  {
    id: "lnf-croissances",
    titre: "Les croissances comparées",
    niveau: 2,
    capacites: CAP_LIM,
    erreurs: ["∞/∞ lu comme 1", "0 × ∞ sans limite", "forme 0/0 évaluée 0", "facteur oublié dans ln(1 + ax)/x", "croissances comparées à l’envers", "+∞ − ∞ lu comme 0", "0/0 : pas de limite", "ln √x lu comme 2 ln x", "carré mal développé", "x = t² oublié", "(ln x)²/x lu (ln x / x)²", "2 au lieu de 2ᵏ dans la majoration"],
    gen(h) {
      const sous = h.pick(["a", "a", "a", "b2", "b3"]);
      if (sous === "a") {
        const m = h.pick(["lnxn", "xnln", "lnmoins", "ln1p", "lnx1", "infinf"]), n = h.int(1, 3), a = h.pick([2, 3, 4, -2, -3]), b = h.int(1, 3);
        const xn = n === 1 ? "x" : `x^{${n}}`;
        let lim, rep, faux, corr;
        if (m === "lnxn") {
          lim = `\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{${xn}}`; rep = "0";
          faux = [{ t: "$+\\infty$", fb: `Tu as fait l’emporter $\\ln x$. En $+\\infty$, toute puissance de $x$ l’emporte sur $\\ln x$ : le quotient tend vers 0.`, erreur: "croissances comparées à l’envers" }, { t: "$1$", fb: "Tu as lu $\\infty/\\infty$ comme 1. C’est une forme indéterminée : ici, $x^{" + n + "}$ l’emporte, et la limite vaut 0.", erreur: "∞/∞ lu comme 1" }];
          corr = [{ tex: `\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{${xn}}=0`, r: "Croissance comparée : toute puissance de $x$ l’emporte sur $\\ln x$." }];
        } else if (m === "xnln") {
          lim = `\\lim_{x\\to0^{+}}${xn}\\ln x`; rep = "0";
          faux = [{ t: "$-\\infty$", fb: "Tu as fait l’emporter $\\ln x$. En $0^{+}$, c’est la puissance de $x$ qui l’emporte : le produit tend vers 0.", erreur: "croissances comparées à l’envers" }, { t: "la limite n’existe pas", fb: "$0 \\times \\infty$ est une forme indéterminée, pas une absence de limite : on la lève avec $x^{n}\\ln x \\to 0$.", erreur: "0 × ∞ sans limite" }];
          corr = [{ tex: `\\lim_{x\\to0^{+}}${xn}\\ln x=0`, r: "Avec $X = 1/x$ : $x^n \\ln x = -\\frac{\\ln X}{X^n}$, qui tend vers 0." }];
        } else if (m === "lnmoins") {
          lim = `\\lim_{x\\to+\\infty}\\left(\\ln x-${AL(Math.abs(a))}x\\right)`; rep = "-\\infty";
          faux = [{ t: "$+\\infty$", fb: `Tu as fait l’emporter $\\ln x$. On factorise : $x\\left(\\frac{\\ln x}{x} - ${Math.abs(a)}\\right)$, la parenthèse tend vers $-${Math.abs(a)}$.`, erreur: "croissances comparées à l’envers" }, { t: "$0$", fb: "Tu as lu $+\\infty - \\infty$ comme 0. C’est une forme indéterminée : on la lève en factorisant $x$.", erreur: "+∞ − ∞ lu comme 0" }];
          corr = [{ tex: `\\ln x-${AL(Math.abs(a))}x=x\\left(\\dfrac{\\ln x}{x}-${Math.abs(a)}\\right)`, r: "On factorise le terme dominant." }, { tex: `\\lim_{x\\to+\\infty}\\left(\\ln x-${AL(Math.abs(a))}x\\right)=-\\infty`, r: "$\\frac{\\ln x}{x} \\to 0$, la parenthèse tend vers $-" + Math.abs(a) + "$, et $x \\to +\\infty$." }];
        } else if (m === "ln1p") {
          lim = `\\lim_{x\\to0}\\dfrac{\\ln(1${a > 0 ? ` + ${a}x` : ` - ${-a}x`})}{x}`; rep = String(a);
          faux = [{ t: "$1$", fb: `Tu as oublié le facteur ${a} : $\\frac{\\ln(1+${a}x)}{x} = ${a} \\times \\frac{\\ln(1+${a}x)}{${a}x}$.`.replace("+-", "-"), erreur: "facteur oublié dans ln(1 + ax)/x" }, { t: `$\\dfrac{1}{${a}}$`.replace("{1}{-", "{-1}{"), fb: `Tu as divisé au lieu de multiplier : on fait apparaître $${a}x$ au dénominateur, donc un facteur ${a} devant.`, erreur: "facteur oublié dans ln(1 + ax)/x" }];
          corr = [{ tex: `\\dfrac{\\ln(1+(${a})x)}{x}=${a}\\times\\dfrac{\\ln(1+(${a})x)}{${a}x}`, r: "On fait apparaître $aX$ au dénominateur." }, { tex: `\\lim_{x\\to0}\\dfrac{\\ln(1+(${a})x)}{x}=${a}\\times1=${a}`, r: "$\\frac{\\ln(1+X)}{X} \\to 1$ quand $X \\to 0$." }];
        } else if (m === "lnx1") {
          lim = "\\lim_{x\\to1}\\dfrac{\\ln x}{x-1}"; rep = "1";
          faux = [{ t: "$0$", fb: "Tu as lu $0/0$ comme 0. C’est le taux d’accroissement de $\\ln$ en 1, qui tend vers $\\ln'(1) = 1$.", erreur: "forme 0/0 évaluée 0" }, { t: "la limite n’existe pas", fb: "Une forme $0/0$ demande un calcul, pas un renoncement : ici, $\\ln'(1) = 1$.", erreur: "0/0 : pas de limite" }];
          corr = [{ tex: "\\lim_{x\\to1}\\dfrac{\\ln x-\\ln 1}{x-1}=\\ln'(1)=1", r: "Taux d’accroissement de $\\ln$ en 1." }];
        } else {
          lim = `\\lim_{x\\to+\\infty}\\left(x-${AL(b)}\\ln x\\right)`; rep = "+\\infty";
          faux = [{ t: "$0$", fb: "Tu as lu $+\\infty - \\infty$ comme 0. C’est une forme indéterminée : on factorise $x$.", erreur: "+∞ − ∞ lu comme 0" }, { t: "$-\\infty$", fb: `Tu as fait l’emporter $-${AL(b)}\\ln x$. Mais $x$ l’emporte sur $\\ln x$ : $x\\left(1 - ${b}\\frac{\\ln x}{x}\\right)$, et la parenthèse tend vers 1.`, erreur: "croissances comparées à l’envers" }];
          corr = [{ tex: `x-${AL(b)}\\ln x=x\\left(1-${b}\\dfrac{\\ln x}{x}\\right)`, r: "On factorise le terme dominant." }, { tex: `\\lim_{x\\to+\\infty}\\left(x-${AL(b)}\\ln x\\right)=+\\infty`, r: "La parenthèse tend vers 1, et $x \\to +\\infty$." }];
        }
        return { enonce: `<p>Calcule la limite suivante, en levant la forme indéterminée.</p><p>$$${lim}$$</p>`, questions: [qcm(h, "Quelle est cette limite ?", "les croissances comparées et les formes indéterminées", `$${rep}$`.replace("$la", "la"), faux)], correction: corr };
      }
      if (sous === "b2") {
        // (ln x)^2 / x avec t = √x (forme 2023 N 1-b et 2019 N 2-c)
        return {
          enonce: "<p>On veut calculer $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{(\\ln x)^{2}}{x}$ en posant $t = \\sqrt{x}$ (donc $x = t^{2}$ et $\\ln x = 2\\ln t$).</p>",
          questions: [
            qcm(h, "Comment s’écrit $\\dfrac{(\\ln x)^{2}}{x}$ en fonction de $t$ ?", "le changement de variable t = √x", "$4\\left(\\dfrac{\\ln t}{t}\\right)^{2}$", [
              { t: "$2\\left(\\dfrac{\\ln t}{t}\\right)^{2}$", fb: "Tu as mal développé le carré : $(2\\ln t)^{2} = 4(\\ln t)^{2}$, pas $2(\\ln t)^{2}$.", erreur: "carré mal développé" },
              { t: "$\\left(\\dfrac{\\ln x}{x}\\right)^{2}$", fb: "Tu as lu $(\\ln x)^{2}/x$ comme $(\\ln x / x)^{2}$. L’égalité est fausse, même si la limite tombe juste : le dénominateur n’est pas au carré.", erreur: "(ln x)²/x lu (ln x / x)²" },
            ]),
            qcm(h, "Que vaut la limite quand $x \\to +\\infty$ ?", "croissance comparée par changement de variable", "$0$", [
              { t: "$+\\infty$", fb: "Tu as fait l’emporter $(\\ln x)^{2}$. Avec $t = \\sqrt{x}$, on écrit $4(\\ln t / t)^{2}$ et $\\ln t / t \\to 0$.", erreur: "croissances comparées à l’envers" },
              { t: "$1$", fb: "Tu as lu $\\infty/\\infty$ comme 1. C’est une forme indéterminée : ici la limite vaut 0.", erreur: "∞/∞ lu comme 1" },
            ]),
          ],
          correction: [{ tex: "\\dfrac{(\\ln x)^{2}}{x}=\\dfrac{(2\\ln t)^{2}}{t^{2}}=4\\left(\\dfrac{\\ln t}{t}\\right)^{2}", r: "$x = t^2$, $\\ln x = 2\\ln t$." }, { tex: "\\lim_{x\\to+\\infty}\\dfrac{(\\ln x)^{2}}{x}=4\\times0^{2}=0", r: "$t \\to +\\infty$ et $\\frac{\\ln t}{t} \\to 0$." }],
        };
      }
      // (ln x)^3 / x^2 par encadrement (forme 2020 N, exercice 3)
      return {
        enonce: "<p>On admet que, pour tout $x \\geqslant 1$, $0 \\leqslant \\ln x \\leqslant 2\\sqrt{x}$. On veut calculer $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{(\\ln x)^{3}}{x^{2}}$.</p>",
        questions: [
          qcm(h, "Pour $x \\geqslant 1$, par quelle expression majore-t-on $\\dfrac{(\\ln x)^{3}}{x^{2}}$ ?", "l’encadrement par la majoration de ln x", "$\\dfrac{8}{\\sqrt{x}}$", [
            { t: "$\\dfrac{2}{\\sqrt{x}}$", fb: "Tu as oublié le cube sur le 2 : $(2\\sqrt{x})^{3} = 8x\\sqrt{x}$, donc la borne est $\\frac{8}{\\sqrt{x}}$.", erreur: "2 au lieu de 2ᵏ dans la majoration" },
            { t: "$8\\sqrt{x}$", fb: "Tu as oublié de diviser par $x^{2}$ : $\\frac{8x\\sqrt{x}}{x^{2}} = \\frac{8}{\\sqrt{x}}$, qui tend vers 0 ; $8\\sqrt{x}$ tend vers $+\\infty$.", erreur: "croissances comparées à l’envers" },
          ]),
          qcm(h, "Que vaut la limite quand $x \\to +\\infty$ ?", "l’encadrement et le théorème des gendarmes", "$0$", [
            { t: "$+\\infty$", fb: "Tu as fait l’emporter $(\\ln x)^{3}$. La majoration $\\frac{8}{\\sqrt{x}} \\to 0$ et la minoration par 0 encadrent le quotient.", erreur: "croissances comparées à l’envers" },
            { t: "$8$", fb: "Tu as gardé le coefficient de la majoration comme limite. La borne $\\frac{8}{\\sqrt{x}}$ tend vers 0, et le quotient est coincé entre 0 et elle.", erreur: "∞/∞ lu comme 1" },
          ]),
        ],
        correction: [{ tex: "0\\leqslant\\dfrac{(\\ln x)^{3}}{x^{2}}\\leqslant\\dfrac{(2\\sqrt{x})^{3}}{x^{2}}=\\dfrac{8}{\\sqrt{x}}", r: "On élève $0 \\leqslant \\ln x \\leqslant 2\\sqrt{x}$ au cube, puis on divise par $x^{2}$." }, { tex: "\\lim_{x\\to+\\infty}\\dfrac{(\\ln x)^{3}}{x^{2}}=0", r: "Théorème des gendarmes : $\\frac{8}{\\sqrt{x}} \\to 0$." }],
      };
    },
  },

  /* 3 — dérivée de ln u, et variations de ln u */
  {
    id: "lnf-derivee-u",
    titre: "La dérivée de ln u",
    niveau: 1,
    capacites: CAP_DER,
    erreurs: ["u′ oublié dans (ln u)′", "division par u oubliée", "(ln 3x)′ lu 3/x", "ln u croissante comme ln", "signe de la dérivée lu à l’envers", "minimum de u pris pour celui de ln u"],
    gen(h) {
      const sous = h.pick(["lin", "quad", "rat", "var", "var"]);
      if (sous === "lin") {
        const al = h.pick([2, 3, 4, 5]), be = h.pick([1, 2, 3, 5]), u = `${al}x + ${be}`;
        return {
          enonce: `<p>Soit $f(x) = \\ln(${u})$ pour $x > 0$.</p>`,
          questions: [qcm(h, "Quelle est la dérivée $f'(x)$ ?", "la dérivée de ln u", `$\\dfrac{${al}}{${u}}$`, [
            { t: `$\\dfrac{1}{${u}}$`, fb: `Tu as oublié $u'$ : la dérivée de $${u}$ est ${al}, et elle multiplie $\\frac1u$.`, erreur: "u′ oublié dans (ln u)′" },
            { t: `$${al}$`, fb: "Tu as dérivé $u$ sans appliquer $\\ln'$ : il reste à diviser par $u$.", erreur: "division par u oubliée" },
            { t: `$\\dfrac{${al}}{x}$`, fb: `Tu as appliqué $\\frac1x$ au lieu de $\\frac1u$ : $(\\ln u)' = \\frac{u'}{u}$ avec $u = ${u}$.`, erreur: "(ln 3x)′ lu 3/x" },
          ])],
          correction: [{ tex: "(\\ln u)'=\\dfrac{u'}{u}", r: `$u = ${u}$ est strictement positive pour $x > 0$.` }, { tex: `f'(x)=\\dfrac{${al}}{${u}}`, r: `$u' = ${al}$.` }],
        };
      }
      if (sous === "quad") {
        const p = h.pick([-3, -2, -1, 1, 2, 3]), q = h.pick([1, 2, 3, 4]), c = p * p + q, u = quad(p, c), du = `2x${p > 0 ? ` - ${2 * p}` : ` + ${-2 * p}`}`;
        return {
          enonce: `<p>Soit $f(x) = \\ln(${u})$. Le trinôme $${u} = (${sgnTxt(p)})^{2} + ${q}$ est strictement positif sur $\\mathbb{R}$.</p>`,
          questions: [qcm(h, "Quelle est la dérivée $f'(x)$ ?", "la dérivée de ln u", `$\\dfrac{${du}}{${u}}$`, [
            { t: `$\\dfrac{1}{${u}}$`, fb: `Tu as oublié $u'$ : la dérivée du trinôme est $${du}$.`, erreur: "u′ oublié dans (ln u)′" },
            { t: `$${du}$`, fb: "Tu as dérivé $u$ sans appliquer $\\ln'$ : il reste à diviser par $u$.", erreur: "division par u oubliée" },
          ])],
          correction: [{ tex: "(\\ln u)'=\\dfrac{u'}{u}", r: "$u > 0$ sur $\\mathbb{R}$." }, { tex: `f'(x)=\\dfrac{${du}}{${u}}`, r: `$u' = ${du}$.` }],
        };
      }
      if (sous === "rat") {
        const a = h.int(1, 3), b = a + h.int(1, 3), d = b - a;
        return {
          enonce: `<p>Soit $f(x) = \\ln\\left(\\dfrac{x+${a}}{x+${b}}\\right)$ pour $x > 0$. On l’écrit $f(x) = \\ln(x+${a}) - \\ln(x+${b})$.</p>`,
          questions: [qcm(h, "Quelle est la dérivée $f'(x)$ ?", "la dérivée de ln d’un quotient", `$\\dfrac{${d}}{(x+${a})(x+${b})}$`, [
            { t: `$\\dfrac{1}{x+${a}} + \\dfrac{1}{x+${b}}$`, fb: "Tu as perdu le signe moins entre les deux logarithmes : $f = \\ln(x+a) - \\ln(x+b)$.", erreur: "inattention" },
            { t: `$\\dfrac{x+${b}}{x+${a}}$`, fb: "Tu as pris $\\frac1u$ avec $u$ le quotient, sans multiplier par $u'$.", erreur: "u′ oublié dans (ln u)′" },
          ])],
          correction: [{ tex: `f'(x)=\\dfrac{1}{x+${a}}-\\dfrac{1}{x+${b}}`, r: "$(\\ln(x+c))' = \\frac{1}{x+c}$." }, { tex: `f'(x)=\\dfrac{(x+${b})-(x+${a})}{(x+${a})(x+${b})}=\\dfrac{${d}}{(x+${a})(x+${b})}`, r: "On réduit au même dénominateur." }],
        };
      }
      // variations de ln u : u = (x - p)^2 + q
      const p = h.pick([-2, -1, 1, 2, 3]), q = h.pick([2, 3, 4, 5]), c = p * p + q, u = quad(p, c), mini = Math.log(q);
      return {
        enonce: `<p>Soit $f(x) = \\ln(${u})$, définie sur $\\mathbb{R}$ car $${u} = (${sgnTxt(p)})^{2} + ${q} > 0$.</p>`,
        questions: [
          qcm(h, "Sur quel intervalle $f$ est-elle décroissante ?", "les variations de ln u par celles de u", `$]-\\infty, ${p}]$`, [
            { t: `$[${p}, +\\infty[$`, fb: `Tu as lu le signe à l’envers : $f'(x)$ a le signe de $2x - ${2 * p}$, négatif pour $x < ${p}$.`.replace("- -", "+ "), erreur: "signe de la dérivée lu à l’envers" },
            { t: "aucun intervalle", fb: "Tu as cru que $\\ln u$ est croissante comme $\\ln$. Elle varie comme $u$, qui décroît avant le sommet.", erreur: "ln u croissante comme ln" },
          ]),
          { type: "nombre", q: "Donne le minimum de $f$ à $0{,}01$ près.", sujet: "le minimum de ln u", reponse: mini, tol: { abs: 0.015 }, indice: "$f$ varie comme $u$ : son minimum est atteint au sommet de la parabole.",
            pieges: [{ v: Math.log(c), fb: `Tu as lu $f(0) = \\ln ${c}$ pour le minimum. Il est atteint en $x = ${p}$, où $u$ vaut ${q}.`, erreur: "minimum de u pris pour celui de ln u" }, { v: q, fb: `${q} est le minimum de $u$, pas de $f$ : il faut encore appliquer $\\ln$.`, erreur: "minimum de u pris pour celui de ln u" }] },
        ],
        correction: [{ tex: `f'(x)=\\dfrac{2x${p > 0 ? ` - ${2 * p}` : ` + ${-2 * p}`}}{${u}}`, r: "$(\\ln u)' = u'/u$." }, { t: `$u > 0$ : $f'(x)$ a le signe de $2x - ${2 * p}$. $f$ décroît sur $]-\\infty, ${p}]$ et croît sur $[${p}, +\\infty[$.`.replace("- -", "+ ") }, { tex: `f(${p})=\\ln ${q}\\approx${frTex(mini, 2)}`, r: `$u(${p}) = ${q}$.` }],
      };
    },
  },

  /* 4 — tangente à ln, position */
  {
    id: "lnf-tangente",
    titre: "Tangente à la courbe de ln",
    niveau: 1,
    capacites: CAP_ETU,
    erreurs: ["tangente sans le point de contact", "ln a pris pour pente", "u(a) pris pour f(a)", "une courbe croissante supposée au-dessus de sa tangente", "la tangente prise pour une sécante qui coupe la courbe"],
    gen(h) {
      const mode = h.pick(["ln", "ln", "u"]);
      const qPos = qcm(h, "Pour tout $x > 0$, la courbe de $\\ln$ est, par rapport à la droite $y = x - 1$, …", "la position de ln et de sa tangente en 1", "au-dessous, avec $\\ln x \\leqslant x - 1$", [
        { t: "au-dessus, avec $\\ln x \\geqslant x - 1$", fb: "Tu as pris une courbe qui monte pour une courbe au-dessus de sa tangente. La pente de $\\ln$ diminue : la courbe reste au-dessous.", erreur: "une courbe croissante supposée au-dessus de sa tangente" },
        { t: "de part et d’autre : elle la traverse en $x = 1$", fb: "Tu as pris la tangente pour une sécante. En $x = 1$, la courbe touche la droite sans la traverser : $x - 1 - \\ln x \\geqslant 0$ partout.", erreur: "la tangente prise pour une sécante qui coupe la courbe" },
      ]);
      if (mode === "ln") {
        const A = h.pick([{ a: "2", inv: "\\dfrac12", ln: "\\ln 2" }, { a: "3", inv: "\\dfrac13", ln: "\\ln 3" }, { a: "e", inv: "\\dfrac1e", ln: "1" }, { a: "\\dfrac12", inv: "2", ln: "-\\ln 2" }]);
        const ok = `y = ${A.inv}(x - ${A.a}) + ${A.ln}`.replace("+ -", "- ");
        const f16 = `y = ${A.inv}x + ${A.ln}`.replace("+ -", "- ");
        const f17 = `y = ${A.ln === "1" ? "" : `${A.ln.startsWith("-") ? `(${A.ln})` : A.ln}`}${A.ln === "1" ? "(" : "("}x - ${A.a}) + ${A.ln}`.replace("+ -", "- ").replace("y = (x", "y = 1\\times(x");
        return {
          enonce: `<p>Soit $f = \\ln$. On cherche l’équation de la tangente à la courbe de $f$ au point d’abscisse $a = ${A.a}$.</p>`,
          questions: [qcm(h, "Quelle est cette équation ?", "l’équation de la tangente à ln", `$${ok}$`, [
            { t: `$${f16}$`, fb: `Tu as oublié le point de contact : $f'(a)\\,x + f(a)$ n’est pas la tangente. Il faut $f'(a)(x - a) + f(a)$.`, erreur: "tangente sans le point de contact" },
            { t: `$${f17}$`, fb: "Tu as pris $\\ln a$ pour la pente. La pente est $f'(a) = \\frac1a$.", erreur: "ln a pris pour pente" },
          ]), qPos],
          correction: [{ tex: `f'(x)=\\dfrac1x,\\quad f'(${A.a})=${A.inv}`, r: "La pente est la dérivée en $a$." }, { tex: ok, r: "$y = f'(a)(x - a) + f(a)$." }, { t: "Pour $a = 1$, c’est $y = x - 1$ : $\\ln x \\leqslant x - 1$ pour tout $x > 0$." }],
        };
      }
      const al = h.pick([2, 3, 4]), a = h.pick([1, 2]), be = al * a - 1, u = `${al}x - ${be}`;
      return {
        enonce: `<p>Soit $f(x) = \\ln(${u})$ pour $x > ${be / al}$. On cherche la tangente au point d’abscisse $a = ${a}$ ; on remarque que $${u}$ vaut 1 en $a$.</p>`,
        questions: [qcm(h, "Quelle est l’équation de cette tangente ?", "l’équation de la tangente à ln u", `$y = ${al}(x - ${a})$`, [
          { t: `$y = ${al}x$`, fb: "Tu as oublié le point de contact : il faut $f'(a)(x - a) + f(a)$.", erreur: "tangente sans le point de contact" },
          { t: `$y = ${al}(x - ${a}) + 1$`, fb: `Tu as pris $u(a) = 1$ pour $f(a)$. Mais $f(a) = \\ln 1 = 0$.`, erreur: "u(a) pris pour f(a)" },
        ]), qPos],
        correction: [{ tex: `f'(x)=\\dfrac{${al}}{${u}},\\quad f'(${a})=${al},\\quad f(${a})=\\ln 1=0`, r: "$(\\ln u)' = u'/u$ et $u(a) = 1$." }, { tex: `y=${al}(x-${a})`, r: "$y = f'(a)(x - a) + f(a)$." }],
      };
    },
  },

  /* 5 — une inégalité par la dérivée première */
  {
    id: "lnf-inegalite",
    titre: "Une inégalité avec ln",
    niveau: 2,
    capacites: CAP_INE,
    erreurs: ["x > 0 étendu à x − 1", "la valeur de g prise pour le signe de g′", "sens de variation lu à l’envers"],
    gen(h) {
      const mode = h.pick(["tan", "quot", "morc", "morc"]);
      if (mode === "tan") {
        return {
          enonce: "<p>Soit $g(x) = x - 1 - \\ln x$ pour $x > 0$. On veut prouver que $\\ln x \\leqslant x - 1$ pour tout $x > 0$.</p>",
          questions: [
            qcm(h, "Quelle est la dérivée $g'(x)$ ?", "la dérivée de x − 1 − ln x", "$\\dfrac{x-1}{x}$", [
              { t: "$1 - x$", fb: "Tu as dérivé $\\ln x$ en $x$. La dérivée de $\\ln x$ est $\\frac1x$ : $g'(x) = 1 - \\frac1x$.", erreur: "inattention" },
              { t: "$\\dfrac{x+1}{x}$", fb: "Tu as perdu le signe moins de $-\\ln x$ : $g'(x) = 1 - \\frac1x$.", erreur: "inattention" },
            ]),
            qcm(h, "Sur $]0, 1[$, $g'(x)$ est…", "le signe de g′", "négatif : $x - 1 < 0$", [
              { t: "positif : $x > 0$", fb: "Tu as étendu $x > 0$ à tout le quotient. Le dénominateur est positif, mais le numérateur $x - 1$ est négatif sur $]0, 1[$.", erreur: "x > 0 étendu à x − 1" },
              { t: "nul : $g(1) = 0$", fb: "Tu as pris la valeur de $g$ pour le signe de $g'$. $g(1) = 0$ est une valeur de $g$, pas de $g'$.", erreur: "la valeur de g prise pour le signe de g′" },
            ]),
          ],
          correction: [{ tex: "g'(x)=1-\\dfrac1x=\\dfrac{x-1}{x}", r: "$\\ln'(x) = \\frac1x$." }, { t: "$g' < 0$ sur $]0, 1[$ et $g' > 0$ sur $]1,+\\infty[$ : $g$ décroît puis croît, son minimum est $g(1) = 0$." }, { tex: "g(x)\\geqslant0\\iff\\ln x\\leqslant x-1", r: "Pour tout $x > 0$." }],
        };
      }
      if (mode === "quot") {
        return {
          enonce: "<p>Soit $h(x) = \\ln x - \\dfrac{x-1}{x}$ pour $x > 0$. On veut prouver que $\\ln x \\geqslant \\dfrac{x-1}{x}$ pour tout $x > 0$ (forme du bac 2021, 6-b).</p>",
          questions: [
            qcm(h, "Quelle est la dérivée $h'(x)$ ?", "la dérivée de ln x − (x − 1)/x", "$\\dfrac{x-1}{x^{2}}$", [
              { t: "$\\dfrac{x+1}{x^{2}}$", fb: "Tu as perdu un signe : $\\left(\\frac{x-1}{x}\\right)' = \\frac{1}{x^{2}}$, et $h'(x) = \\frac1x - \\frac{1}{x^{2}}$.", erreur: "inattention" },
              { t: "$\\dfrac{1}{x} - 1$", fb: "Tu as dérivé $\\frac{x-1}{x}$ comme $x - 1$ puis divisé par rien : c’est $1 - \\frac1x$, de dérivée $\\frac{1}{x^{2}}$.", erreur: "inattention" },
            ]),
            qcm(h, "Que prouve-t-on avec le signe de $h'$ et $h(1) = 0$ ?", "le minimum et l’inégalité", "$h$ a pour minimum $h(1) = 0$ : $h(x) \\geqslant 0$", [
              { t: "$h$ a pour maximum $h(1) = 0$ : $h(x) \\leqslant 0$", fb: "Tu as lu les variations à l’envers : $h'$ est négatif sur $]0, 1[$ puis positif, $h$ décroît puis croît : $h(1)$ est un minimum.", erreur: "sens de variation lu à l’envers" },
              { t: "$h'(x) > 0$ sur $]0,+\\infty[$ : $h$ est croissante", fb: "Tu as étendu $x > 0$ au numérateur $x - 1$. Il est négatif sur $]0, 1[$.", erreur: "x > 0 étendu à x − 1" },
            ]),
          ],
          correction: [{ tex: "h'(x)=\\dfrac1x-\\dfrac{1}{x^{2}}=\\dfrac{x-1}{x^{2}}", r: "$\\left(\\frac{x-1}{x}\\right)' = \\left(1 - \\frac1x\\right)' = \\frac{1}{x^{2}}$." }, { t: "$h' < 0$ sur $]0, 1[$, $h' > 0$ sur $]1,+\\infty[$ : minimum $h(1) = 0$, donc $h(x) \\geqslant 0$." }],
        };
      }
      const c = h.pick([1, 2, 3]), cx = c === 1 ? "x - 1" : `${c}(x - 1)`;
      return {
        enonce: `<p>Soit $k(x) = ${cx} + \\ln x$ pour $x > 0$ (forme du bac 2019, 3-a). On veut prouver que $k(x) \\leqslant 0$ sur $]0, 1]$.</p>`,
        questions: [
          qcm(h, "Quel est le signe de $k'(x) = " + c + " + \\dfrac1x$ ?", "le signe de la dérivée de k", "positif sur $]0,+\\infty[$ : $k$ est strictement croissante", [
            { t: "négatif sur $]0, 1[$ : $x - 1 < 0$", fb: "Tu as lu le signe de $k(x)$ pour celui de $k'$. $k'(x) = " + c + " + \\frac1x$ est une somme de deux nombres positifs.", erreur: "x > 0 étendu à x − 1" },
            { t: "nul en $x = 1$ : $k(1) = 0$", fb: "Tu as pris la valeur de $k$ pour le signe de $k'$. $k(1) = 0$, mais $k'(1) = " + (c + 1) + "$.", erreur: "la valeur de g prise pour le signe de g′" },
          ]),
          qcm(h, "Que conclut-on sur $]0, 1]$ ?", "conclure sur un intervalle par la monotonie", "$k(x) \\leqslant k(1) = 0$", [
            { t: "$k(x) \\geqslant k(1) = 0$", fb: "Tu as inversé l’ordre : $k$ est croissante, donc pour $x \\leqslant 1$, $k(x) \\leqslant k(1)$.", erreur: "sens de variation lu à l’envers" },
            { t: "$k(x) = 0$ pour tout $x \\in\\, ]0, 1]$", fb: "Tu as confondu $k(1) = 0$ et $k = 0$. $k$ est strictement croissante : elle ne s’annule qu’en 1.", erreur: "la valeur de g prise pour le signe de g′" },
          ]),
        ],
        correction: [{ tex: `k'(x)=${c}+\\dfrac1x>0`, r: "$x > 0$." }, { t: "$k$ est strictement croissante sur $]0,+\\infty[$, et $k(1) = 0$." }, { tex: "x\\leqslant1\\Longrightarrow k(x)\\leqslant k(1)=0", r: "$k$ est croissante : elle conserve l’ordre." }],
      };
    },
  },

  /* 6 — branches infinies */
  {
    id: "lnf-branches",
    titre: "Branches infinies avec ln",
    niveau: 2,
    capacites: CAP_BRA,
    erreurs: ["axe des abscisses et axe des ordonnées inversés", "lim f(x)/x prise pour lim f", "asymptote oblique sans limite finie", "asymptotes verticale et horizontale confondues", "branche parabolique pour une limite finie"],
    gen(h) {
      const a = h.pick([1, 2, 3]);
      const F = h.pick([
        { f: "\\ln x", q: "0", t: "ox" }, { f: "(\\ln x)^{2}", q: "0", t: "ox" }, { f: "x\\ln x", q: "+\\infty", t: "oy" }, { f: "x\\ln x - x", q: "+\\infty", t: "oy" },
        { f: "x - \\ln x", q: "1", t: "dir", g: "-\\ln x", gl: "-\\infty" }, { f: "x + \\ln x", q: "1", t: "dir", g: "\\ln x", gl: "+\\infty" },
        { f: `x + ${a} + \\ln\\left(1 + \\dfrac1x\\right)`, q: "1", t: "obl", g: `\\ln\\left(1 + \\dfrac1x\\right)`, gl: "0" },
        { f: "\\dfrac{\\ln x}{x}", q: "0", t: "hor" },
      ]);
      const TXT = {
        ox: "une branche parabolique de direction l’axe des abscisses", oy: "une branche parabolique de direction l’axe des ordonnées",
        dir: "une branche parabolique de direction la droite d’équation $y = x$", obl: `l’asymptote oblique d’équation $y = x + ${a}$`, hor: "l’asymptote horizontale d’équation $y = 0$",
      };
      const ERR = { ox: "axe des abscisses et axe des ordonnées inversés", oy: "axe des abscisses et axe des ordonnées inversés", dir: "asymptote oblique sans limite finie", obl: "asymptote oblique sans limite finie", hor: "branche parabolique pour une limite finie" };
      const faux = {
        ox: [["oy", "axe des abscisses et axe des ordonnées inversés"], ["hor", "lim f(x)/x prise pour lim f"]],
        oy: [["ox", "axe des abscisses et axe des ordonnées inversés"], ["obl", "asymptote oblique sans limite finie"]],
        dir: [["obl", "asymptote oblique sans limite finie"], ["ox", "axe des abscisses et axe des ordonnées inversés"]],
        obl: [["dir", "asymptote oblique sans limite finie"], ["oy", "axe des abscisses et axe des ordonnées inversés"]],
        hor: [["ox", "branche parabolique pour une limite finie"], ["oy", "asymptotes verticale et horizontale confondues"]],
      }[F.t];
      const oblTxt = (k) => (k === "obl" ? `l’asymptote oblique d’équation $y = x + ${a}$` : k === "dir" ? TXT.dir : TXT[k]);
      const questions = [];
      if (F.t === "hor") {
        questions.push(qcm(h, `Que vaut $\\displaystyle\\lim_{x\\to+\\infty} f(x)$ pour $f(x) = ${F.f}$ ?`, "la limite de f en +∞", "$0$", [
          { t: "$+\\infty$", fb: "Tu as fait l’emporter $\\ln x$. En $+\\infty$, $x$ l’emporte sur $\\ln x$ : le quotient tend vers 0.", erreur: "croissances comparées à l’envers" },
          { t: "$1$", fb: "Tu as lu $\\infty/\\infty$ comme 1. C’est une forme indéterminée : la limite vaut 0.", erreur: "∞/∞ lu comme 1" },
        ]));
      } else {
        const qs = { "0": "$0$", "1": "$1$", "+\\infty": "$+\\infty$" };
        const autres = ["0", "1", "+\\infty"].filter((v) => v !== F.q);
        questions.push(qcm(h, `On a $\\displaystyle\\lim_{x\\to+\\infty} f(x) = +\\infty$ pour $f(x) = ${F.f}$. Que vaut $\\displaystyle\\lim_{x\\to+\\infty}\\dfrac{f(x)}{x}$ ?`, "la limite de f(x)/x", qs[F.q], autres.map((v) => ({ t: qs[v], fb: v === "+\\infty" ? "Tu as pris $\\lim f$ pour $\\lim \\frac{f(x)}{x}$ : il faut diviser par $x$ avant de passer à la limite." : "Tu as mal comparé $f(x)$ et $x$ : écris $\\frac{f(x)}{x}$ et simplifie.", erreur: "lim f(x)/x prise pour lim f" }))));
      }
      questions.push(qcm(h, F.t === "obl" ? `On a $\\lim_{x\\to+\\infty}\\dfrac{f(x)}{x} = 1$ et $\\lim_{x\\to+\\infty}\\left(f(x) - (x + ${a})\\right) = 0$. La courbe de $f$ admet, au voisinage de $+\\infty$ …` : F.t === "dir" ? `On a $\\lim_{x\\to+\\infty}\\dfrac{f(x)}{x} = 1$ et $\\lim_{x\\to+\\infty}\\left(f(x) - x\\right) = ${F.gl === "+\\infty" ? "+\\infty" : "-\\infty"}$. La courbe de $f$ admet, au voisinage de $+\\infty$ …` : F.t === "hor" ? "La courbe de $f$ admet, au voisinage de $+\\infty$ …" : `On a $\\lim f(x) = +\\infty$ et $\\lim \\dfrac{f(x)}{x} = ${F.q === "+\\infty" ? "+\\infty" : 0}$. La courbe de $f$ admet, au voisinage de $+\\infty$ …`, "la branche infinie, dite comme au bac", F.t === "obl" ? `${oblTxt("obl")}` : TXT[F.t], faux.map(([k, e]) => ({ t: oblTxt(k), fb: e === "branche parabolique pour une limite finie" ? "Tu as conclu à une branche parabolique alors que $\\lim f$ est un nombre : c’est une asymptote." : e === "asymptote oblique sans limite finie" ? "Une asymptote oblique demande que $f(x) - (ax + b)$ tende vers 0. Si $f(x) - ax$ tend vers l’infini, c’est une branche parabolique." : e === "lim f(x)/x prise pour lim f" ? "Tu as pris $\\lim \\frac{f(x)}{x} = 0$ pour $\\lim f$. Ici $f$ tend vers l’infini : pas d’asymptote horizontale." : "Tu as inversé les axes : $\\frac{f(x)}{x} \\to 0$ donne la direction de l’axe des abscisses, $\\frac{f(x)}{x} \\to +\\infty$ celle des ordonnées.", erreur: e }))));
      return {
        enonce: `<p>Soit $f$ la fonction définie sur $]0,+\\infty[$ par $f(x) = ${F.f}$.</p>`,
        questions,
        correction: F.t === "hor" ? [{ tex: "\\lim_{x\\to+\\infty}\\dfrac{\\ln x}{x}=0", r: "Croissance comparée." }, { t: "La limite est finie : la droite $y = 0$ est asymptote horizontale." }]
          : [{ tex: `\\lim_{x\\to+\\infty}\\dfrac{f(x)}{x}=${F.q}`, r: "On divise par $x$." }, ...(F.t === "dir" || F.t === "obl" ? [{ tex: `\\lim_{x\\to+\\infty}\\left(f(x)-${F.t === "obl" ? `(x+${a})` : "x"}\\right)=${F.gl}`, r: "Le second calcul tranche entre asymptote et branche." }] : []), { t: `Conclusion : ${F.t === "obl" ? oblTxt("obl") : TXT[F.t]}.` }],
      };
    },
  },

  /* 7 — l'étude complète d'une fonction avec ln */
  {
    id: "lnf-etude",
    titre: "Étudier une fonction avec ln",
    niveau: 2,
    capacites: CAP_ETD,
    erreurs: ["conditions d’existence oubliées", "signe de la dérivée lu à l’envers", "ln x < 0 sur ]0, 1[ oublié", "une seule flèche comptée pour toute la courbe", "une valeur oubliée parce qu’elle n’est pas écrite dans le tableau", "ln x < 1 lu x < 1", "dérivée d’un quotient prise comme quotient des dérivées"],
    gen(h) {
      const fam = h.pick(["ax", "ax", "q"]);
      if (fam === "ax") {
        const a = h.pick([1, 2, 3, 4]), m = 1 + Math.log(a);
        const k = h.pick([m + 1, m + 2, m + 0.5, m - 1, m - 0.5, m - 2].map((v) => Math.round(v * 10) / 10)), kt = frTex(k, 1);
        const nbSol = k > m + 1e-9 ? 2 : 0;
        return {
          enonce: `<p>Soit $f(x) = ${a === 1 ? "" : a}x - \\ln x$ sur $]0,+\\infty[$. On donne $\\lim_{x\\to0^{+}} f(x) = +\\infty$ et $\\lim_{x\\to+\\infty} f(x) = +\\infty$. Alors $f'(x) = \\dfrac{${a === 1 ? "" : a}x - 1}{x}$.</p>`,
          questions: [
            qcm(h, "Sur quel intervalle $f$ est-elle décroissante ?", "le signe de f′ et les variations", `$\\left]0, \\dfrac{1}{${a}}\\right]$`.replace("\\dfrac{1}{1}", "1"), [
              { t: `$\\left[\\dfrac{1}{${a}}, +\\infty\\right[$`.replace("\\dfrac{1}{1}", "1"), fb: `Tu as lu le signe à l’envers : $f'(x) < 0$ pour $x < \\frac{1}{${a}}$.`.replace("\\frac{1}{1}", "1"), erreur: "signe de la dérivée lu à l’envers" },
              { t: "$]0,+\\infty[$", fb: "Tu as oublié le zéro de $f'$ : $f'$ change de signe en $\\frac1a$, donc $f$ n’est pas monotone sur tout $]0,+\\infty[$.", erreur: "une seule flèche comptée pour toute la courbe" },
            ]),
            { type: "nombre", q: "Donne le minimum de $f$ à $0{,}01$ près.", sujet: "le minimum d’une fonction avec ln", reponse: m, tol: { abs: 0.015 }, indice: `Le minimum est $f(1/${a}) = 1 - \\ln\\frac{1}{${a}} = 1 + \\ln ${a}$.`.replace("\\ln\\frac{1}{1}", "\\ln 1"),
              pieges: [{ v: Math.log(a), fb: "Tu as oublié le 1 : $a \\times \\frac1a = 1$, puis $-\\ln\\frac1a = +\\ln a$.", erreur: "ln x < 1 lu x < 1" }, { v: 1 - Math.log(a), fb: "Tu as perdu le signe de $-\\ln\\frac1a$ : $\\ln\\frac1a = -\\ln a$, donc $-\\ln\\frac1a = +\\ln a$.", erreur: "ln x < 0 sur ]0, 1[ oublié" }].filter((p) => Math.abs(p.v - m) > 0.02) },
            qcm(h, `Combien de solutions l’équation $f(x) = ${kt}$ a-t-elle sur $]0,+\\infty[$ ?`, "le nombre de solutions d’après le tableau", nbSol === 2 ? "deux solutions" : "aucune solution", [
              nbSol === 2 ? { t: "une solution", fb: "Tu as compté une seule flèche. $f$ décroît puis croît : chaque valeur au-dessus du minimum est prise deux fois.", erreur: "une seule flèche comptée pour toute la courbe" } : { t: "une solution", fb: `Tu as cru qu’une valeur est toujours prise. Ici $${kt}$ est sous le minimum de $f$ : $f(x) \\geqslant \\min f$.`, erreur: "une valeur oubliée parce qu’elle n’est pas écrite dans le tableau" },
              nbSol === 2 ? { t: "aucune solution", fb: `Une valeur n’a pas besoin d’être écrite dans le tableau : $${kt}$ est au-dessus du minimum, donc prise sur chaque flèche.`, erreur: "une valeur oubliée parce qu’elle n’est pas écrite dans le tableau" } : { t: "deux solutions", fb: "Tu as compté une solution par flèche. Mais la valeur est sous le minimum de $f$ : aucune des deux flèches ne l’atteint.", erreur: "une seule flèche comptée pour toute la courbe" },
            ]),
          ],
          correction: [{ tex: `f'(x)=${a === 1 ? "" : a}-\\dfrac1x=\\dfrac{${a === 1 ? "" : a}x-1}{x}`, r: "$\\ln'(x) = \\frac1x$." }, { t: `$f'$ est négative sur $]0, \\frac{1}{${a}}]$ puis positive : minimum $f(\\frac{1}{${a}}) = 1 + \\ln ${a} \\approx ${frTex(m, 2)}$.`.replace("\\frac{1}{1}", "1") }, { t: nbSol === 2 ? `$${kt}$ est au-dessus du minimum : une solution sur chaque flèche, donc deux.` : `$${kt}$ est sous le minimum : aucune solution.` }],
        };
      }
      // f(x) = (ln x)/x
      const K = h.pick([{ k: "0{,}1", v: 0.1, n: 2 }, { k: "0{,}2", v: 0.2, n: 2 }, { k: "0{,}3", v: 0.3, n: 2 }, { k: "0{,}5", v: 0.5, n: 0 }, { k: "1", v: 1, n: 0 }, { k: "-0{,}5", v: -0.5, n: 1 }, { k: "-1", v: -1, n: 1 }]);
      const nsol = (n) => (n === 0 ? "aucune solution" : n === 1 ? "une solution" : "deux solutions");
      const rep = nsol(K.n);
      const lbl = (n) => (n === 0 ? "une valeur oubliée parce qu’elle n’est pas écrite dans le tableau" : "une seule flèche comptée pour toute la courbe");
      const faux = [0, 1, 2].filter((n) => n !== K.n).map((n) => ({ t: nsol(n), fb: n === 2 ? "Tu as compté une solution par flèche. Il faut que la valeur soit dans l’image de chaque flèche." : n === 0 ? "Une valeur n’a pas besoin d’être écrite dans le tableau : il suffit qu’elle soit dans l’image d’une flèche." : "Tu as compté une flèche seulement. Regarde l’image de chaque flèche.", erreur: lbl(n) }));
      return {
        enonce: "<p>Soit $f(x) = \\dfrac{\\ln x}{x}$ sur $]0,+\\infty[$. On donne $f'(x) = \\dfrac{1 - \\ln x}{x^{2}}$, $\\lim_{x\\to0^{+}} f(x) = -\\infty$ et $\\lim_{x\\to+\\infty} f(x) = 0$. Le maximum est $f(e) = \\dfrac1e \\approx 0{,}37$.</p>",
        questions: [
          qcm(h, "Sur quel intervalle $f$ est-elle croissante ?", "le signe de 1 − ln x", "$]0, e]$", [
            { t: "$]0, 1]$", fb: "Tu as lu $\\ln x < 1$ comme $x < 1$. Or $1 = \\ln e$ : $\\ln x < \\ln e$ donne $x < e$.", erreur: "ln x < 1 lu x < 1" },
            { t: "$[e,+\\infty[$", fb: "Tu as lu le signe de $1 - \\ln x$ à l’envers : il est positif pour $x < e$.", erreur: "signe de la dérivée lu à l’envers" },
          ]),
          qcm(h, `Combien de solutions l’équation $f(x) = ${K.k}$ a-t-elle sur $]0,+\\infty[$ ?`, "le nombre de solutions d’après le tableau", rep, faux),
        ],
        correction: [{ t: "$f'(x) > 0$ équivaut à $\\ln x < 1 = \\ln e$, donc à $x < e$ : $f$ croît sur $]0, e]$ de $-\\infty$ à $\\frac1e$, puis décroît sur $[e,+\\infty[$ de $\\frac1e$ à 0." }, { tex: "f(1)=0,\\quad f(x)<0\\ \\text{sur}\\ ]0,1[", r: "$\\ln x < 0$ pour $x < 1$." }, { t: `Pour $f(x) = ${K.k}$ : ${K.n === 2 ? "la valeur est entre 0 et $\\frac1e$, prise sur chaque flèche : deux solutions." : K.n === 1 ? "la valeur est négative : prise une fois sur $]0, 1[$, jamais sur $[e,+\\infty[$ : une solution." : "la valeur est au-dessus du maximum $\\frac1e$ : aucune solution."}` }],
      };
    },
  },

  /* 8 — logarithme décimal (PC, SVT) : repris de la séance 1, tel quel */
  {
    id: "log-decimal",
    titre: "Le logarithme décimal",
    niveau: 1,
    filieres: ["PC", "SVT"],
    capacites: ["maths-sexp 1.2.18"],
    erreurs: ["log(m × 10^k) = k (oublier log m)", "confondre log et ln", "sens d’une inéquation inversé", "10ˣ lu 10x"],
    gen(h) {
      const k = h.int(2, 6), m = h.pick([2, 3, 5]);
      const mode = h.pick(["eq", "le", "ge"]);
      const A = m * 10 ** k, x = Math.log10(A), logm = frTex(Math.log10(m), 3), valA = `${m} \\times 10^{${k}}`;
      if (mode === "eq") {
        return {
          enonce: `<p>Le logarithme décimal est $\\log x = \\dfrac{\\ln x}{\\ln 10}$ ; il vérifie $\\log(10^n) = n$. On donne $\\log ${m} \\approx ${logm}$. On veut résoudre $10^x = ${valA}$.</p>`,
          questions: [{ type: "nombre", q: "Donne la solution $x$ à $0{,}01$ près.", sujet: "résoudre 10^x = a par log", reponse: x, tol: { abs: 0.015 }, indice: "Applique $\\log$ aux deux membres, puis la règle du produit.",
            pieges: [{ v: Math.log(A), fb: "C’est $\\ln$ du nombre, pas $\\log$ : avec la base 10, on divise par $\\ln 10$.", erreur: "confondre log et ln" }, { v: k, fb: `Il manque $\\log ${m}$ : $\\log(${valA}) = \\log ${m} + \\log 10^{${k}}$.`, erreur: "log(m × 10^k) = k (oublier log m)" }, { v: A / 10, fb: "Tu as lu $10^x$ comme $10x$. C’est une puissance : on applique $\\log$ aux deux membres.", erreur: "10ˣ lu 10x" }] }],
          correction: [{ tex: `10^x = ${valA} \\iff x = \\log(${valA})`, r: "$\\log$ est la fonction réciproque de $x \\mapsto 10^x$." }, { tex: `x = \\log ${m} + ${k}`, r: "Le logarithme d’un produit est la somme des logarithmes, et $\\log 10^{" + k + "} = " + k + "$." }, { tex: `x \\approx ${frTex(x, 2)}`, r: `$\\log ${m} = \\frac{\\ln ${m}}{\\ln 10} \\approx ${logm}$.` }],
        };
      }
      const sym = mode === "le" ? "\\leq" : "\\geq", invSym = mode === "le" ? "\\geq" : "\\leq";
      const ensOk = mode === "le" ? `\\left]-\\infty, ${k} + \\log ${m}\\right]` : `\\left[${k} + \\log ${m}, +\\infty\\right[`;
      const ensInv = mode === "le" ? `\\left[${k} + \\log ${m}, +\\infty\\right[` : `\\left]-\\infty, ${k} + \\log ${m}\\right]`;
      const ensK = mode === "le" ? `\\left]-\\infty, ${k}\\right]` : `\\left[${k}, +\\infty\\right[`;
      const opts = h.melange([
        { t: `$S = ${ensOk}$`, ok: true },
        { t: `$S = ${ensInv}$`, fb: `La fonction $\\log$ est strictement croissante : appliquer $\\log$ conserve le sens de l’inégalité ($${sym}$, pas $${invSym}$).`, erreur: "sens d’une inéquation inversé" },
        { t: `$S = ${ensK}$`, fb: `Tu as oublié le facteur $${m}$ : $\\log(${valA}) = \\log ${m} + ${k}$, pas $${k}$.`, erreur: "log(m × 10^k) = k (oublier log m)" },
      ]);
      return {
        enonce: `<p>Le logarithme décimal est $\\log x = \\dfrac{\\ln x}{\\ln 10}$ ; il est strictement croissant sur $]0,+\\infty[$ et vérifie $\\log(10^n) = n$. On donne $\\log ${m} \\approx ${logm}$. On veut résoudre l’inéquation $10^x ${sym} ${valA}$.</p>`,
        questions: [
          { type: "qcm", q: "Quel est l’ensemble des solutions $S$ ?", sujet: "résoudre 10^x ≤ a par log", options: opts },
          { type: "nombre", q: "Donne une valeur approchée de la borne de $S$ à $0{,}01$ près.", sujet: "la borne d’une inéquation en 10^x", reponse: x, tol: { abs: 0.015 }, indice: `Calcule $${k} + \\log ${m}$ avec la valeur donnée dans l’énoncé.`,
            pieges: [{ v: Math.log(A), fb: "C’est $\\ln$ du nombre, pas $\\log$ : utilise $\\log " + m + " + " + k + "$.", erreur: "confondre log et ln" }, { v: k, fb: `Il manque $\\log ${m}$ : la borne est $${k} + \\log ${m}$.`, erreur: "log(m × 10^k) = k (oublier log m)" }] },
        ],
        correction: [{ tex: `10^x ${sym} ${valA} \\iff x ${sym} \\log(${valA})`, r: "$\\log$ est strictement croissante sur $]0,+\\infty[$ : l’ordre est conservé." }, { tex: `\\log(${valA}) = \\log ${m} + \\log 10^{${k}}`, r: "Logarithme d’un produit." }, { tex: `= ${k} + \\log ${m} \\approx ${frTex(x, 2)}`, r: "On remplace $\\log " + m + "$ par la valeur donnée." }, { tex: `S = ${ensOk}`, r: `Avec la borne $\\approx ${frTex(x, 2)}$.` }],
      };
    },
  },
];
