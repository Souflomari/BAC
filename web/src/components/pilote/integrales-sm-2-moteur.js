/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Sommes de Riemann et suites d'intégrales » (format v3), programme SM, seconde de deux leçons.
 * Plan d'auteur : docs/refonte/specs/integrales-sm-2.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Huit parties : l'énigme (une somme de plus en plus longue), ce qu'il faut savoir, deux escaliers, lire une somme, des
 * suites d'intégrales, l'autre axe, le bac (2022 à 2025, une question à rédiger), le bilan.
 *
 * Les scènes vivent dans integrales-sm-2-scenes-{a,c}.js, les nombres dans integrales-sm-2-outils.js (contrôlés au
 * chargement) ; le déroulé, le panneau, les paris et les fiches dans noyau.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./integrales-sm-2-autrement";
import * as T from "./integrales-sm-2-outils";
import { scenesA, P_AIRE } from "./integrales-sm-2-scenes-a";
import { scenesC } from "./integrales-sm-2-scenes-c";
import { lireNombre, proche } from "./exercices/nombre";

const { fr, ent, M, outilsScene } = T;
const D = String.raw;

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const O = outilsScene(ctx);

  const COPIES = [
    { tag: "Copie 1 sur 2", copie: ["*v*_{*n*} = √(1/*n*) + √(2/*n*) + … + √(*n*/*n*)", "√*x* est continue sur [0 ; 1]", "donc *v*_{*n*} tend vers ∫₀¹ √*x* d*x* = 2/3"], lignes: ["c’est (1/*n*) *v*_{*n*} qui tend vers 2/3", "*v*_{*n*} tend vers +∞"] },
    { tag: "Copie 2 sur 2", copie: ["*x*_{*n*} = 1/*n*² + 2/*n*² + … + *n*/*n*²", "*k*/*n*² ≤ 1/*n* : chaque terme tend vers 0", "donc *x*_{*n*} tend vers 0"], lignes: ["*k*/*n*² = (1/*n*) × (*k*/*n*)", "*x*_{*n*} tend vers ∫₀¹ *x* d*x* = 1/2"] },
  ];
  const FIN = [
    ["Les termes tendent vers 0 : la somme, on ne sait pas", "il y en a de plus en plus"],
    ["Sors 1/*n*, écris *k*/*n*, nomme *f* et le segment", "puis dis que *f* est continue : la limite est une intégrale"],
    ["Une suite d’intégrales se compare sous le signe ∫", "ou tranche par tranche, puis on ajoute"],
    ["Autour de l’axe des ordonnées, le rayon est *x*", "on l’écrit avec *y*, et les bornes sont des hauteurs"],
  ];
  scenesA(ctx, O);
  scenesC(ctx, O, COPIES, FIN);

  /* ---------- écritures pour le panneau : *x* italique, _{…} indice, ^{…} exposant ; un signe reste avec ce qui le suit ---------- */
  const conv = (p) => p
    .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/<i>([A-Za-z])<\/i>(?=[′⁻])/g, '<i class="pr">$1</i>')
    .replace(/ ([<>]) (?=\S)/g, "\u00a0$1\u00a0")
    .replace(/(≠|=|≤|≥|∈|≈) (?=\S)/g, "$1\u00a0")
    .replace(/(\S) ([+−×]) (?=\S)/g, "$1\u00a0$2\u00a0")
    .replace(/(\d) (cm²|cm|u\.a\.)/g, "$1\u00a0$2");
  const ix = (s) => (typeof s !== "string" ? s : s.split(/(<[^<>]+>|\[\[[^\]]*\]\])/).map((p, i) => (i % 2 ? p : conv(p))).join(""));
  const BET = (t) => ({ opts: t.map(([x, fb, vrai]) => ({ t: ix(x), fb: ix(fb), vrai: !!vrai })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), ...(indice ? { indice: ix(indice) } : {}) })) });
  const A = (f, o) => ({ ...P_AIRE, f, ...o });
  /** une intégrale en ligne : bornes et fonction en TeX, puis le texte de repli */
  const I = (a, b, f, alt) => M(D`\int_{${a}}^{${b}}${f}`, alt);
  const ENONCE = (ls) => `<div class="rs-sujet">${ls.map((l) => `<p>${l}</p>`).join("")}</div>`;
  const COPIE = (ls) => `<ol class="rs-copie">${ls.map((l) => `<li>${ix(l)}</li>`).join("")}</ol>`;
  const SAUT = `<button type="button" class="ctl-btn alt saut" data-aller="rectangles">Passer à la suite →</button>`;
  const CURS = (cle, nom, min, max, pas, val) => `<div class="ctl"><label class="sl"><span>${nom}</span><input type="range" data-curseur="${cle}" min="${min}" max="${max}" step="${pas}" value="${val}"></label></div>`;

  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Deux escaliers", court: "Escaliers" },
    { name: "Lire une somme", court: "Lire" },
    { name: "Des suites d’intégrales", court: "Suites" },
    { name: "L’autre axe", court: "Volume" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const NOTE = "Pari noté. On tranche dans la partie « Lire une somme ».";
  const INT = (f, alt) => I(0, 1, f, alt);
  const RIEM = D`\frac1n\sum_{k=1}^{n}f\Big(\frac kn\Big)`, RIEMT = "(1/n) Σ f(k/n), k de 1 à n";
  const UN = D`u_n=\sum_{k=1}^{n}\frac{n}{n^2+k^2}`, UNT = "uₙ = Σ n/(n² + k²), k de 1 à n";
  const STEPS = [
    /* ===== 0. l'énigme ===== */
    { cle: "enigme", beat: 0, scene: "aire", set: A("bar", { g1: 1, x1: 1, n: 4 }), sujet: "la limite d’une somme de plus en plus longue",
      text: [`Pour *n* = 4, on ajoute quatre nombres : ${M(D`\frac{4}{16+1}+\frac{4}{16+4}+\frac{4}{16+9}+\frac{4}{16+16}`, "4/(16 + 1) + 4/(16 + 4) + 4/(16 + 9) + 4/(16 + 16)")}.`, `Pour *n* quelconque, il y a *n* termes : ${M(D`u_n=\frac{n}{n^2+1^2}+\frac{n}{n^2+2^2}+\dots+\frac{n}{n^2+n^2}`, "uₙ = n/(n² + 1²) + n/(n² + 2²) + … + n/(n² + n²)")}.`, { t: "Quand *n* tend vers +∞, chaque terme tend vers 0. Et la somme *u*_{*n*} ?", fort: true }],
      html: () => CURS("n", "<i>n</i>", 4, 20, 1, 4),
      pari: { tranche: "lire-u", ...BET([["elle tend vers 0", NOTE], ["elle tend vers +∞", NOTE], ["elle tend vers un nombre non nul", NOTE, 1]]) } },

    /* ===== 1. ce qu'il faut savoir ===== */
    { cle: "savoir-somme", beat: 1, scene: "aire", set: A("rien", { k: "som", t: "Le signe Σ", s: "*k* change, et on ajoute", x1: 1 }), ctl: "calc", sujet: "lire le signe Σ",
      text: ["Avant de répondre à l’énigme, trois rappels : ils serviront tout de suite.", `Le signe Σ dit : « fais varier *k*, et ajoute ». On lit ${M(D`\sum_{k=1}^{4}k^2`, "Σ k², k de 1 à 4")} : somme des *k*², pour *k* de 1 à 4.`, { t: "Calcule cette somme.", fort: true }], saut: true },
    { cle: "savoir-gendarmes", beat: 1, scene: "aire", set: A("rien", { k: "gen", t: "Le théorème des gendarmes", x1: 1, x2: 1 }), ctl: "calc", sujet: "trouver une limite par encadrement",
      text: ["Deuxième rappel : si une suite est coincée entre deux suites de même limite, elle a cette limite.", "Pour tout *n* ≥ 1, on sait que 0 ≤ *a*_{*n*} − 3 ≤ 5/*n*.", { t: "Quelle est la limite de *a*_{*n*} ?", fort: true }], saut: true },
    { cle: "savoir-arctan", beat: 1, scene: "aire", set: A("inv2", { c1: 1, r1: 1, t: "Une aire connue" }), ctl: "calc", sujet: "calculer une intégrale avec arctan",
      text: ["Troisième rappel : une primitive de 1/(1 + *x*²) est arctan *x*.", { t: `Calcule ${INT(D`\frac{dx}{1+x^2}`, "∫₀¹ dx/(1 + x²)")}, au centième.`, fort: true }], saut: true },

    /* ===== 2. deux escaliers ===== */
    { cle: "rectangles", beat: 2, scene: "aire", set: A("esc", { c1: 1, r1: 1, g1: 1, x1: 1 }), sujet: "comparer des rectangles à une aire",
      text: ["Laissons l’énigme un moment. Voici la région sous *x*², coupée en quatre bandes.", "Dans chaque bande, on dresse un rectangle. Sa hauteur est celle de la courbe <b>au bord droit</b> de la bande.", { t: "L’aire des quatre rectangles, comparée à celle de la région ?", fort: true }],
      pari: { ...BET([["elle est plus petite", "Ce serait vrai avec le bord gauche. *x*² monte : à droite, la hauteur est la plus grande."], ["elle est égale", "Chaque rectangle a un coin qui dépasse de la courbe."], ["elle est plus grande", "Bien vu : *x*² est croissante, le bord droit est le plus haut.", 1]]),
        reveal: [{ p: { g2: 1 }, d: 1200 }],
        apres: { html: "L’escalier de droite passe au-dessus de la courbe. Si la fonction décroît, c’est l’inverse." } } },
    { cle: "terme", beat: 2, scene: "aire", set: A("esc", { c1: 1, g1: 1, g5: 1, x1: 1, s: "la courbe de *x*², un seul rectangle" }), ctl: "calc", sujet: "calculer l’aire d’un rectangle",
      text: ["On garde le troisième rectangle. Sa hauteur est celle de *f*(*x*) = *x*² au bord droit.", { t: "Calcule son aire (une fraction, ou au centième).", fort: true }] },
    { cle: "gauche", beat: 2, scene: "aire", set: A("esc", { c1: 1, r1: 1, g2: 1, x1: 1 }), sujet: "compter les bords gauches",
      text: ["Même chose avec la hauteur <b>au bord gauche</b> de chaque bande.", `L’aire totale s’écrit encore ${M(D`\frac14\sum f\Big(\frac k4\Big)`, "(1/4) Σ f(k/4)")}.`, { t: "Quelles valeurs prend *k* ?", fort: true }],
      pari: { fixe: true, ...VF([
        ["de 0 à 3", true, "Oui : les bords gauches sont 0, 1/4, 2/4 et 3/4."],
        ["de 0 à 4", false, "Tu as pris tous les bords. Cela ferait cinq rectangles.", "Combien y a-t-il de bandes ? Combien de valeurs de *k* as-tu ?"],
        ["de 1 à 4", false, "Tu as gardé les bords droits.", "Où est le bord gauche de la première bande ?"]]),
        reveal: [{ p: { g4: 1 }, d: 1200 }],
        apres: { tex: [[D`\frac14\sum_{k=0}^{3}f\Big(\frac k4\Big)\le\int_0^1x^2dx\le\frac14\sum_{k=1}^{4}f\Big(\frac k4\Big)`, "(1/4) Σ f(k/4), k de 0 à 3 ≤ ∫₀¹ x² dx ≤ (1/4) Σ f(k/4), k de 1 à 4"]], html: "La région est coincée entre deux escaliers. Le premier rectangle de gauche est plat : sa hauteur est 0." } } },
    { cle: "ecart", beat: 2, scene: "aire", set: A("esc", { c1: 1, g2: 1, g3: 1, g4: 1, x1: 1, s: "entre les deux escaliers, les écarts" }), sujet: "suivre l’écart entre les deux escaliers",
      text: ["Entre les deux escaliers, il reste des petits rectangles : les écarts.", "On passe de 4 bandes à 100 bandes.", { t: "L’aire totale des écarts…", fort: true }],
      pari: { ...BET([["ne change pas", "Il y a plus de morceaux, c’est vrai. Mais chacun rétrécit en largeur et en hauteur."], ["est divisée par 25", "Bien vu : les écarts s’empilent dans une seule colonne, et sa largeur est divisée par 25.", 1], ["est divisée par 625", "Un écart rétrécit dans les deux sens. Mais il y en a 25 fois plus."]]),
        reveal: [{ p: { g2: 0.35, g4: 0.35, col: 1 }, d: 2200 }, { p: { x1: 0, x2: 1, x3: 1, n: 10 }, d: 1600 }],
        apres: { html: ix("Les écarts glissent dans la dernière bande : une colonne de hauteur *f*(1) − *f*(0), qui s’amincit. Fais varier *n*.") + CURS("n", "<i>n</i>", 4, 100, 1, 10) } } },
    { cle: "ecart-nombre", beat: 2, scene: "aire", set: A("rien", { k: "ecn", t: "Une autre fonction", x1: 1, x2: 1, x3: 1 }), ctl: "calc", sujet: "calculer l’écart entre deux escaliers",
      text: ["À toi. Une fonction *f* est continue et croissante sur [0 ; 1], avec *f*(0) = 2 et *f*(1) = 5.", "On coupe [0 ; 1] en 100 bandes.", { t: "Calcule l’écart entre l’escalier de droite et celui de gauche.", fort: true }] },
    { cle: "gendarmes", beat: 2, scene: "aire", set: A("esc", { c1: 1, r1: 1, g2: 1, g4: 1, n: 10, x2: 1 }), sujet: "prouver que la somme tend vers l’intégrale",
      text: [`*f* est continue et croissante. On note *I* = ${INT("f(x)\\,dx", "∫₀¹ f(x) dx")} et *r*_{*n*} l’aire de l’escalier de droite.`, "Ces trois lignes sont vraies.", { t: "Laquelle prouve que *r*_{*n*} tend vers *I* ?", fort: true }],
      pari: { ...VF([
        [M(D`0\le r_n-I\le\dfrac{f(1)-f(0)}{n}`, "0 ≤ rₙ − I ≤ (f(1) − f(0))/n"), true, "Oui : les deux gendarmes, 0 et le majorant, ont la même limite, 0."],
        [M(D`0\le r_n-I\le f(1)-f(0)`, "0 ≤ rₙ − I ≤ f(1) − f(0)"), false, "Ce majorant est un nombre fixe. *r*_{*n*} pourrait rester loin de *I*.", "Que devient ce majorant quand *n* tend vers +∞ ?"],
        [M(D`0\le r_n-I\le n\,(f(1)-f(0))`, "0 ≤ rₙ − I ≤ n(f(1) − f(0))"), false, "Ce majorant tend vers +∞ : il ne coince rien.", "Que devient ce majorant quand *n* tend vers +∞ ?"]]),
        reveal: [{ p: { n: 40 }, d: 2000 }],
        apres: { html: ix("*I* est entre les deux escaliers : *r*_{*n*} − *I* est donc plus petit que leur écart. L’escalier de gauche tend aussi vers *I*.") } } },
    { cle: "theoreme", beat: 2, scene: "aire", set: A("esc", { c1: 1, r1: 1, g2: 1, n: 20, x2: 1, t: "Une somme de Riemann" }), sujet: "le théorème des sommes de Riemann",
      text: ["Quand on ajoute ainsi les aires de *n* rectangles, on calcule une [[riemann|somme de Riemann]].", "Voici le théorème. Si *f* est <b>continue</b> sur [0 ; 1], alors :"],
      tex: [[D`\frac1n\sum_{k=1}^{n}f\Big(\frac kn\Big)\ \to\ \int_0^1f(x)\,dx`, "(1/n) Σ f(k/n), k de 1 à n, tend vers ∫₀¹ f(x) dx"]],
      html: () => ix("<p>Même limite pour *k* de 0 à *n* − 1.</p><p>On l’a prouvé pour *f* croissante. Si *f* décroît, les inégalités se retournent. Pour *f* seulement continue, on l’admet. Au bac, tu cites le théorème.</p>") },

    /* ===== 3. lire une somme ===== */
    { cle: "hauteur", beat: 3, scene: "aire", set: A("rect", { g1: 1, x1: 1, c2: 1, x3: 1 }), ctl: "calc", sujet: "lire un terme comme un rectangle",
      text: [`Retour à l’énigme, avec *n* = 4. Pour *k* = 3, le terme vaut ${M(D`\frac{4}{16+9}=\frac4{25}`, "4/(16 + 9) = 4/25")}.`, "On veut y voir l’aire d’un rectangle de largeur 1/4.", { t: "Calcule sa hauteur.", fort: true }] },
    { cle: "lire-u", beat: 3, scene: "aire", set: A("rect", { g1: 1, x1: 1, c2: 1, x4: 1 }), sujet: "sortir 1/n et faire apparaître k/n",
      text: [`Cas général : ${M(D`\frac{n}{n^2+k^2}`, "n/(n² + k²)")} est l’aire d’un rectangle de largeur 1/*n*.`, "Mets *n*² en facteur en bas. Contrôle avec *n* = 4 et *k* = 3 : tu dois trouver 0,64.", { t: "Quelle est sa hauteur ?", fort: true }],
      pari: { ...VF([
        [M(D`\dfrac{1}{1+\left(\frac kn\right)^2}`, "1/(1 + (k/n)²)"), true, "Oui : la hauteur est *f*(*k*/*n*), avec *f*(*x*) = 1/(1 + *x*²)."],
        [M(D`\dfrac{1}{1+k^2}`, "1/(1 + k²)"), false, "Tu as laissé *k* seul. En sortant *n*², *k*² devient *k*²/*n*².", "Remplace *k* par 3 : trouves-tu 0,64 ?"],
        [M(D`\dfrac{1}{1+\frac{k^2}{n}}`, "1/(1 + k²/n)"), false, "Tu as divisé *k*² par *n*, et non par *n*².", "Remplace *n* par 4 et *k* par 3 : trouves-tu 0,64 ?"]]),
        reveal: [{ p: { f: "inv2", c1: 1, g1: 1, x1: 1, c2: 0, x4: 0, n: 4 }, d: 600 }, { p: { n: 20 }, d: 1800 }, { p: { r1: 1, x1: 0, x2: 1 }, d: 800 }],
        apres: { html: `<p>${ix(`*f* est continue sur [0 ; 1], donc *u*_{*n*} tend vers ${INT("f(x)\\,dx", "∫₀¹ f(x) dx")} = <b>π/4</b>. L’énigme est tranchée. C’est une question du bac, rattrapage 2024, 0,5 point :`)}</p>` + ENONCE([`Pour tout entier ${M(D`n \geq 1`, "n ≥ 1")}, on pose : ${M(D`u_n = \displaystyle\sum_{k=1}^{k=n} \frac{n}{n^2+k^2}`, "uₙ = Σ n/(n² + k²), k de 1 à n")}`, `Montrer que la suite ${M(D`(u_n)_{n\geq 1}`, "(uₙ), n ≥ 1")} est convergente puis déterminer sa limite.`]) } } },
    { cle: "lire-autre", beat: 3, scene: "aire", set: A("rien", { k: "aut", t: "Une autre somme", s: "*n* termes à ajouter", x1: 1 }), ctl: "calc", sujet: "reconnaître une somme de Riemann",
      text: [`Même méthode : ${M(D`t_n=\sum_{k=1}^{n}\frac{k}{n^2+k^2}`, "tₙ = Σ k/(n² + k²), k de 1 à n")}.`, "Sors 1/*n*, écris tout avec *k*/*n*, puis nomme *f*.", { t: "Calcule la limite de *t*_{*n*}, au centième.", fort: true }] },
    { cle: "sans-facteur", beat: 3, scene: "aire", set: A("inv2", { c1: 1, g2: 1, n: 8, t: "Des hauteurs, sans largeur", x1: 1 }), sujet: "voir ce qui arrive sans le facteur 1/n",
      text: [`Maintenant, sans rien devant : ${M(D`s_n=\sum_{k=1}^{n}\frac{1}{1+\left(\frac kn\right)^2}`, "sₙ = Σ 1/(1 + (k/n)²), k de 1 à n")}.`, "On ajoute des hauteurs, pas des aires.", { t: "Que fait *s*_{*n*} quand *n* grandit ?", fort: true }],
      pari: { ...BET([["elle tend vers π/4", "Ce serait vrai avec 1/*n* devant. Ici, les rectangles n’ont plus de largeur."], ["elle tend vers +∞", "Bien vu : *n* termes, tous au moins égaux à 1/2. La somme vaut au moins *n*/2.", 1], ["elle tend vers 0", "Les termes ne deviennent même pas petits : chacun vaut au moins 1/2."]]),
        reveal: [{ p: { n: 30 }, d: 2000 }],
        apres: { html: ix("*s*_{*n*} = *n* × *u*_{*n*}. <b>Cherche 1/*n* avant tout.</b> Sans lui, ce n’est pas une somme de Riemann.") } } },
    { cle: "indices", beat: 3, scene: "aire", set: A("rien", { k: "ind", t: "Un facteur un peu différent", x1: 1, x2: 1 }), sujet: "traiter 1/(n + 1) devant la somme",
      text: [`*f* est continue et positive sur [0 ; 1], et ${M(D`\frac1n\sum_{k=1}^{n}f\Big(\frac kn\Big)`, RIEMT)} tend vers 2.`, `Un sujet écrit plutôt ${M(D`\frac1{n+1}\sum_{k=1}^{n}f\Big(\frac kn\Big)`, "1/(n + 1) × Σ f(k/n), k de 1 à n")}.`, { t: "Quelle est la limite de cette nouvelle suite ?", fort: true }],
      pari: { ...VF([
        ["le même nombre, 2", true, "Oui : on passe de l’une à l’autre en multipliant par *n*/(*n* + 1), qui tend vers 1."],
        ["un nombre plus petit que 2", false, "Pour chaque *n*, la nouvelle somme est plus petite. Mais l’écart tend vers 0.", "Par quel nombre faut-il multiplier 1/*n* pour avoir 1/(*n* + 1) ? Quelle est sa limite ?"],
        ["le nombre 0", false, "1/(*n* + 1) tend vers 0, mais la somme a *n* termes.", "1/*n* aussi tend vers 0. La première suite tend-elle vers 0 ?"]]),
        apres: { tex: [[D`\frac1{n+1}\sum_{k=1}^{n}f\Big(\frac kn\Big)=\frac n{n+1}\times\frac1n\sum_{k=1}^{n}f\Big(\frac kn\Big)`, "1/(n + 1) × Σ f(k/n) = n/(n + 1) × (1/n) Σ f(k/n)"]] } } },
    { cle: "intervalle", beat: 3, scene: "aire", set: A("rac", { c1: 1, n: 8 }), sujet: "trouver le segment d’une somme",
      text: [`Voici ${M(D`\frac2n\sum_{k=1}^{n}\sqrt{1+\frac{2k}n}`, "(2/n) Σ √(1 + 2k/n), k de 1 à n")}. On choisit la fonction √*x*.`, "Les bords droits des bandes sont les nombres 1 + 2*k*/*n*. On ajoute le premier bord gauche, avec *k* = 0.", { t: "Quel segment parcourent-ils ?", fort: true }],
      pari: { ...VF([
        ["[1 ; 3]", true, "Oui : *k* = 0 donne 1, et *k* = *n* donne 1 + 2 = 3."],
        ["[0 ; 2]", false, "Tu as lu 2*k*/*n*, et oublié le 1 qui est devant.", "Remplace *k* par 0 dans 1 + 2*k*/*n*."],
        ["[1 ; 2]", false, "Le départ est bon. Mais le dernier bord n’est pas 1 + 1.", "Remplace *k* par *n* dans 1 + 2*k*/*n*."]]),
        reveal: [{ p: { g1: 1, x1: 1 }, d: 1200 }, { p: { r1: 1, n: 20 }, d: 1200 }],
        apres: { tex: [[D`\frac{b-a}{n}\sum_{k=1}^{n}f\Big(a+k\,\frac{b-a}{n}\Big)\ \to\ \int_a^bf(x)\,dx`, "((b − a)/n) Σ f(a + k(b − a)/n), k de 1 à n, tend vers ∫ₐᵇ f(x) dx"]], html: ix(`C’est vrai si *f* est continue sur [*a* ; *b*], et aussi pour *k* de 0 à *n* − 1. Ici *a* = 1 et *b* = 3 : la limite est ${I(1, 3, "\\sqrt x\\,dx", "∫₁³ √x dx")}. Avec la fonction √(1 + *x*) sur [0 ; 2], tu trouves le même nombre.`) } } },
    { cle: "pas", beat: 3, scene: "aire", set: A("rien", { k: "pas", t: "Attention à ce qui est devant", x1: 1, x2: 1 }), ctl: "calc", sujet: "accorder le facteur et le pas",
      text: [`Voici ${M(D`\frac1n\sum_{k=1}^{n}\Big(\frac{3k}n\Big)^2`, "(1/n) Σ (3k/n)², k de 1 à n")}.`, "Les nombres 3*k*/*n* avancent de 3/*n* en 3/*n*. Devant, il n’y a que 1/*n*.", { t: "Calcule la limite.", fort: true }] },
    { cle: "rappel", beat: 3, scene: "aire", set: A("rien", { k: "rap", t: "On fait le point", s: "*n* termes à ajouter", x1: 1 }), sujet: "trouver seul la limite d’une somme",
      text: [`On fait le point avec ${M(D`z_n=\sum_{k=1}^{n}\frac1{n+k}`, "zₙ = Σ 1/(n + k), k de 1 à n")}.`, { t: "Quelle est la limite de *z*_{*n*} ?", fort: true }],
      verifie: { label: "Vérifie", ...VF([
        ["ln 2", true, "Oui : 1/(*n* + *k*) = (1/*n*) × 1/(1 + *k*/*n*), et *f*(*x*) = 1/(1 + *x*) est continue sur [0 ; 1]."],
        ["1 − ln 2", false, "Tu as lu *f*(*x*) = *x*/(1 + *x*). Mais il n’y a pas de *k* en haut.", "Mets *n* en facteur en bas. Que reste-t-il en haut ?"],
        ["π/4", false, "Tu as lu *f*(*x*) = 1/(1 + *x*²). Ici, *k* n’est pas au carré.", "Mets *n* en facteur en bas. *k*/*n* est-il au carré ?"]]),
        apres: { tex: [[D`z_n\to\int_0^1\frac{dx}{1+x}=\big[\ln(1+x)\big]_0^1=\ln2`, "zₙ tend vers ∫₀¹ dx/(1 + x) = [ln(1 + x)] de 0 à 1 = ln 2"]] } } },

    /* ===== 4. des suites d'intégrales ===== */
    { cle: "suite", beat: 4, scene: "aire", set: A("pui", { c1: 1, r1: 1, p1: 1, x1: 1, n: 1 }), sujet: "la limite d’une suite d’intégrales",
      text: [`Autre situation : *n* est dans la fonction. ${M(D`I_n=\int_0^1\frac{x^n}{1+x}\,dx`, "Iₙ = ∫₀¹ xⁿ/(1 + x) dx")}, pour *n* ≥ 1.`, "En *x* = 1, la hauteur vaut toujours 1/2.", { t: "Quand *n* grandit, vers quoi tend l’aire *I*_{*n*} ?", fort: true }],
      pari: { ...BET([["vers 0", "Bien vu : la courbe s’écrase partout, sauf au bout.", 1], ["vers 1/2", "1/2 est la hauteur en un seul point. Un point n’a pas de largeur : il ne donne pas d’aire."], ["vers un nombre entre les deux", "Prends *x* = 1/2 : *x*^{*n*} y est divisé par 2 à chaque rang. La courbe s’écrase."]]),
        reveal: [{ p: { n: 20 }, d: 3200 }],
        apres: { html: "La figure le montre. Reste à le prouver, sans calculer l’intégrale." } } },
    { cle: "suite-sens", beat: 4, scene: "aire", set: A("pui", { c1: 1, r1: 1, p1: 1, n: 1, x2: 1 }), sujet: "le sens de variation d’une suite d’intégrales",
      text: ["On cherche le sens de variation de (*I*_{*n*}).", "Une seule de ces lignes est juste, pour tout *x* de [0 ; 1].", { t: "Laquelle ?", fort: true }],
      pari: { ...VF([
        ["*x*^{*n*+1} ≤ *x*^{*n*}, donc *I*_{*n*+1} ≤ *I*_{*n*}", true, "Oui : *x*^{*n*} ≥ 0, et multiplier par *x* ≤ 1 diminue. L’ordre des fonctions passe aux intégrales."],
        ["*x*^{*n*+1} ≥ *x*^{*n*}, donc *I*_{*n*+1} ≥ *I*_{*n*}", false, "Tu as comparé les exposants. Mais (1/2)³ est plus petit que (1/2)².", "Compare (1/2)² et (1/2)³."],
        ["*x*^{*n*+1} ≤ *x*^{*n*}, donc *I*_{*n*+1} ≥ *I*_{*n*}", false, "Le début est juste. Mais une fonction plus petite a une intégrale plus petite, de 0 à 1.", "Si une courbe est en dessous d’une autre, laquelle a la plus grande aire ?"]]),
        reveal: [{ p: { c2: 1, x3: 1 }, d: 1200 }],
        apres: { html: ix("On divise par 1 + *x* > 0, l’ordre ne change pas. <b>On compare les fonctions sous le signe ∫, sur le même segment.</b> La suite est décroissante et minorée par 0 : elle converge.") } } },
    { cle: "suite-borne", beat: 4, scene: "aire", set: A("maj", { c1: 1, r1: 1, n: 3 }), sujet: "majorer une suite d’intégrales",
      text: ["Elle converge, mais vers quoi ? On sait que *I*_{*n*} ≥ 0. Il manque un gendarme au-dessus.", { t: `Sur [0 ; 1], par quoi remplacer ${M(D`\frac{x^n}{1+x}`, "xⁿ/(1 + x)")} pour conclure ?`, fort: true }],
      pari: { ...VF([
        ["par *x*^{*n*}", true, "Oui : 1 + *x* ≥ 1. Et l’intégrale de *x*^{*n*} vaut 1/(*n* + 1), qui tend vers 0."],
        ["par *x*", false, "C’est bien un majorant. Mais son intégrale vaut 1/2 pour tout *n* : elle ne tend pas vers 0.", "Calcule l’intégrale de ce majorant. Que devient-elle quand *n* grandit ?"],
        ["par *x*^{*n*}/2", false, "C’est un minorant : 1 + *x* ≤ 2. Il ne retient pas la suite par le haut.", "Cherches-tu un gendarme au-dessus ou au-dessous ?"]]),
        reveal: [{ p: { c2: 1, r2: 1, x1: 1 }, d: 1200 }],
        apres: { tex: [[D`0\le I_n\le\int_0^1x^n\,dx=\frac1{n+1}`, "0 ≤ Iₙ ≤ ∫₀¹ xⁿ dx = 1/(n + 1)"]], html: ix("Donc *I*_{*n*} tend vers 0, par le théorème des gendarmes.") } } },
    { cle: "tranche", beat: 4, scene: "aire", set: A("tran", { c1: 1, r1: 1, x1: 1 }), sujet: "encadrer une intégrale de k à k + 1",
      text: [`Parfois, *n* est dans les bornes. On regarde une tranche : ${M(D`J_k=\int_k^{k+1}f(t)\,dt`, "Jₖ = ∫ de k à k + 1 de f(t) dt")}.`, "*f* est continue, positive et <b>décroissante</b>. La tranche a pour largeur 1.", { t: "Quel encadrement est juste ?", fort: true }],
      pari: { ...VF([
        ["*f*(*k* + 1) ≤ *J*_{*k*} ≤ *f*(*k*)", true, "Oui : sur la tranche, *f*(*k* + 1) ≤ *f*(*t*) ≤ *f*(*k*). On intègre, et la largeur est 1."],
        ["*f*(*k*) ≤ *J*_{*k*} ≤ *f*(*k* + 1)", false, "Ce serait juste pour une fonction croissante.", "Quel bord de la tranche est le plus haut ?"],
        ["0 ≤ *J*_{*k*} ≤ *f*(*k* + 1)", false, "*f*(*k* + 1) est la hauteur la plus basse : elle ne peut pas majorer.", "Quel bord de la tranche est le plus bas ?"]]),
        reveal: [{ p: { g1: 1, g2: 1, x2: 1, x3: 1 }, d: 1200 }],
        apres: { html: ix("Un rectangle au-dessus, un rectangle au-dessous. En retranchant : 0 ≤ *f*(*k*) − *J*_{*k*} ≤ *f*(*k*) − *f*(*k* + 1).") } } },
    { cle: "simplifie", beat: 4, scene: "aire", set: A("simp", { c1: 1, p1: 1, g1: 1 }), ctl: "calc", sujet: "ajouter des écarts qui se simplifient",
      text: ["On ajoute ensuite les écarts *f*(*k*) − *f*(*k* + 1). Ici, *f* vaut 6, puis 3, puis 2, puis 1,5.", { t: `Calcule ${M(D`\sum_{k=0}^{2}\big(f(k)-f(k+1)\big)`, "Σ (f(k) − f(k + 1)), k de 0 à 2")}.`, fort: true }] },
    { cle: "approcher", beat: 4, scene: "aire", set: A("app", { c1: 1, c2: 1, c3: 1, r1: 1, x1: 1, x2: 1, x3: 1 }), ctl: "calc", sujet: "trouver une valeur approchée avec une intégrale",
      text: [`Une intégrale donne aussi une valeur approchée. Pour *t* ≥ 0, ${M(D`1-t\le\frac1{1+t}\le1-t+t^2`, "1 − t ≤ 1/(1 + t) ≤ 1 − t + t²")}.`, "On intègre les trois membres de 0 à 0,2. Au milieu, on trouve ln 1,2.", { t: "Calcule le nombre de gauche, au centième.", fort: true }] },

    /* ===== 5. l'autre axe ===== */
    { cle: "volume-oy", beat: 5, scene: "aire", set: A("vol", { c1: 1, r1: 1, g1: 1, x1: 1 }), sujet: "le rayon d’une tranche autour de l’axe des ordonnées",
      text: ["Autour de l’axe des abscisses, on coupait en *x* : un disque de rayon *f*(*x*). Changeons d’axe.", "La région entre la courbe et l’axe des ordonnées tourne autour de <b>cet axe</b>. On coupe à la hauteur *y* : la tranche est un disque.", { t: "Quel est son rayon ?", fort: true }],
      pari: { ...BET([["*y*", "*y* est la hauteur de la tranche. Le rayon se mesure depuis l’axe, à l’horizontale."], ["*y*²", "Tu as calculé *f*(*y*). Ici, on connaît la hauteur, et on cherche *x*."], ["√*y*", "Bien vu : le rayon est *x*, et *y* = *x*² donne *x* = √*y*.", 1]]),
        reveal: [{ p: { g3: 1, x2: 1 }, d: 900 }, { p: { c2: 1, r2: 1, g2: 1 }, d: 1200 }],
        apres: { tex: [[D`V=\pi\int_c^d x^2\,dy`, "V = π ∫ de c à d de x² dy"]], html: ix("Dans un repère orthonormé, on empile des disques très minces : encore une somme qui devient une intégrale. On écrit *x* avec *y*, et les bornes *c* et *d* sont des hauteurs.") } } },
    { cle: "volume-calcul", beat: 5, scene: "aire", set: A("vol", { c1: 1, c2: 1, r1: 1, r2: 1, g2: 1 }), ctl: "calc", sujet: "calculer un volume autour de l’axe des ordonnées",
      text: ["À toi de finir. La courbe est *y* = *x*², pour *x* de 0 à 2.", { t: "Calcule *V*/π, en unités de volume.", fort: true }] },

    /* ===== 6. au bac ===== */
    { cle: "bac-geste", beat: 6, scene: "aire", set: A("bar", { g1: 1, x1: 1, n: 8, t: "" }), tag: "Sujet SM 2024", sujet: "choisir la méthode pour une somme",
      text: ["Rattrapage 2024, exercice 2. Tu connais déjà *u*_{*n*} : c’est l’énigme, dessinée ici.", "On veut maintenant la limite de *w*_{*n*}.", { t: "Quel est le bon premier geste ?", fort: true }],
      html: () => ENONCE([`Pour tout entier ${M(D`n \geq 1`, "n ≥ 1")}, on pose : ${M(D`w_n = \displaystyle\sum_{k=1}^{k=n} \left( e^{\frac{n}{n^2+k^2}} - 1 \right)`, "wₙ = Σ (e^{n/(n² + k²)} − 1), k de 1 à n")}`]),
      pari: { ...VF([
        ["comparer *w*_{*n*} à *u*_{*n*}", true, "Oui : quand *x* est petit, e^{*x*} − 1 est proche de *x*. Les deux sommes se ressemblent."],
        ["sortir 1/*n* de *w*_{*n*}", false, "*n* est enfermé dans l’exponentielle : aucun 1/*n* ne sort.", "Peux-tu mettre 1/*n* en facteur dans une exponentielle ?"],
        ["calculer la limite des termes", false, "Chaque terme tend vers 0. L’énigme a montré que cela ne dit rien de la somme.", "Dans l’énigme, les termes tendaient vers 0. Et la somme ?"]]),
        apres: { html: ix("Le sujet prépare cette comparaison. Question 3-b : 0 ≤ e^{*x*} − 1 − *x* ≤ (e/2)*x*², pour *x* dans [0,1]. On l’obtient en intégrant un encadrement, comme à l’étape de ln 1,2.") } } },
    { cle: "bac-copie", beat: 6, scene: "aire", set: A("rien", { k: "copie", t: "Bac 2024, rattrapage", s: "le résultat de la question 3-b", x1: 1, x2: 1 }), tag: "Sujet SM 2024", sujet: "vérifier la condition d’un résultat",
      text: ["Question 4-a, 0,25 point. On applique 3-b à *x* = *n*/(*n*² + *k*²), puis on ajoute.", { t: "Quelle ligne faut-il écrire avant ?", fort: true }],
      html: () => ENONCE([`Montrer que pour tout entier ${M(D`n \geq 1`, "n ≥ 1")}, on a : ${M(D`0 \leq w_n - u_n \leq \dfrac{e}{2} \displaystyle\sum_{k=1}^{k=n} \left( \frac{n}{n^2+k^2} \right)^2`, "0 ≤ wₙ − uₙ ≤ (e/2) Σ (n/(n² + k²))², k de 1 à n")}`]),
      pari: { ...VF([
        ["0 ≤ *n*/(*n*² + *k*²) ≤ 1", true, "Oui : il est positif, et *n*/(*n*² + *k*²) ≤ *n*/*n*² = 1/*n* ≤ 1."],
        ["0 ≤ *k*/*n* ≤ 1", false, "C’est vrai, mais 3-b s’applique à *x* = *n*/(*n*² + *k*²), pas à *k*/*n*.", "Pour quels *x* la question 3-b est-elle vraie ? Et qui est *x* ici ?"],
        ["0 ≤ *u*_{*n*} ≤ 1", false, "C’est vrai, mais *u*_{*n*} est la somme. On applique 3-b à un seul terme à la fois.", "Relis l’énoncé : à quel nombre applique-t-on 3-b ?"]]),
        apres: { html: "<b>La copie.</b>" + COPIE(["Pour *k* de 1 à *n*, *x* = *n*/(*n*² + *k*²) est dans [0,1].", "D’après 3-b, 0 ≤ e^{*x*} − 1 − *x* ≤ (e/2)*x*².", "On ajoute ces *n* lignes : au milieu, on trouve *w*_{*n*} − *u*_{*n*}."]) } } },
    { cle: "bac-tranche", beat: 6, scene: "aire", set: A("phi", { c1: 1, r1: 1, x1: 1 }), tag: "Sujet SM 2024", sujet: "minorer une intégrale sur une bande",
      text: [`Question 4-c, 0,25 point. On note ${M(D`\varphi(x)=(1+x^2)^{-2}`, "φ(x) = (1 + x²)^{−2}")}. Question 4-b : φ est strictement décroissante sur [0,1].`, { t: "Sur la bande, quelle ligne donne le résultat ?", fort: true }],
      html: () => ENONCE([`En déduire que pour tout entier ${M(D`n \geq 1`, "n ≥ 1")} et pour tout entier ${M(D`k \in \{1, 2, \ldots, n\}`, "k ∈ {1, 2, …, n}")}, on a :`, M(D`\frac{1}{n}\left(1+\left(\frac{k}{n}\right)^2\right)^{-2} \leq \int_{\frac{k-1}{n}}^{\frac{k}{n}} \left(1+x^2\right)^{-2} dx`, "(1/n)(1 + (k/n)²)⁻² ≤ ∫ de (k − 1)/n à k/n de (1 + x²)⁻² dx")]),
      pari: { ...VF([
        ["φ(*x*) ≥ φ(*k*/*n*)", true, "Oui : le bord droit est le plus bas. On intègre, et la largeur de la bande est 1/*n*."],
        ["φ(*x*) ≤ φ(*k*/*n*)", false, "φ décroît : au bord droit, elle est la plus petite.", "Quel bord de la bande est le plus bas ?"],
        ["φ(*x*) ≥ φ((*k* − 1)/*n*)", false, "Au bord gauche, φ est la plus grande. L’inégalité est à l’envers.", "Quel bord de la bande est le plus haut ?"]]),
        reveal: [{ p: { g1: 1, x2: 1 }, d: 1000 }] } },
    { cle: "bac-majorer", beat: 6, scene: "aire", set: A("phi", { c1: 1, r1: 1, x1: 1, g1: 1, x2: 1 }), tag: "Sujet SM 2024", sujet: "enchaîner les résultats d’un exercice",
      text: [`Question 5-a, 0,5 point. On remarque que ${M(D`\Big(\frac n{n^2+k^2}\Big)^2=\frac1n\times\frac1n\,\varphi\Big(\frac kn\Big)`, "(n/(n² + k²))² = (1/n) × (1/n)φ(k/n)")}.`, "On part de 4-a, et on ajoute les *n* lignes de 4-c. Question 2 : l’intégrale de φ de 0 à 1 est au plus 1.", { t: "Quel majorant de la somme des carrés donne le résultat ?", fort: true }],
      html: () => ENONCE([`Montrer que pour tout entier ${M(D`n \geq 1`, "n ≥ 1")}, on a : ${M(D`0 \leq w_n - u_n \leq \dfrac{e}{2n}`, "0 ≤ wₙ − uₙ ≤ e/(2n)")}`]),
      pari: { ...VF([
        ["par 1/*n*", true, "Oui : la somme des (1/*n*)φ(*k*/*n*) est au plus 1, et il reste un facteur 1/*n*."],
        ["par 1", false, "C’est vrai, mais trop grand : on ne trouverait que e/2. Il reste un facteur 1/*n* devant tous les termes.", "Dans l’égalité du texte, combien de fois vois-tu 1/*n* ? Lequel sert de largeur ?"],
        ["par 1/*n*²", false, "Tu as sorti les deux 1/*n*. L’un des deux est la largeur des rectangles : il reste dans la somme.", "La ligne 4-c a besoin d’un facteur 1/*n*. Combien en reste-t-il ?"]]),
        apres: { html: ix("<p>Donc 0 ≤ *w*_{*n*} − *u*_{*n*} ≤ (e/2) × (1/*n*). Par les gendarmes, *w*_{*n*} − *u*_{*n*} tend vers 0. Et *u*_{*n*} tend vers π/4, donc *w*_{*n*} = *u*_{*n*} + (*w*_{*n*} − *u*_{*n*}) tend vers <b>π/4</b>. C’est la question 5-b, 0,5 point.</p>") } } },
    { cle: "pas-beta", beat: 6, scene: "aire", set: A("rien", { k: "beta", t: "Bac 2024, session normale", x1: 1, x2: 1 }), tag: "Sujet SM 2024", sujet: "trouver l’intégrale d’une somme de pas β/n",
      text: ["Exercice 2, question 2-a, 0,5 point. *F*^{−1} est une fonction continue sur [0 ; β], avec β > 0.", { t: "Quelle est la limite de *S*_{*n*} ?", fort: true }],
      html: () => ENONCE([`Pour tout ${M(D`n \in \mathbb{N}^{*}`, "n ∈ ℕ*")}, on pose : ${M(D`S_n = \dfrac{1}{n}\displaystyle\sum_{k=1}^{k=n} F^{-1}\!\left(\dfrac{k}{n}\beta\right)`, "Sₙ = (1/n) Σ F⁻¹((k/n)β), k de 1 à n")}`]),
      pari: { ...VF([
        [M(D`\dfrac1\beta\displaystyle\int_0^{\beta}F^{-1}(t)\,dt`, "(1/β) ∫ de 0 à β de F⁻¹(t) dt"), true, "Oui : le pas est β/*n*, et 1/*n* = (1/β) × (β/*n*)."],
        [M(D`\displaystyle\int_0^{\beta}F^{-1}(t)\,dt`, "∫ de 0 à β de F⁻¹(t) dt"), false, "Le segment est bon. Mais il faudrait β/*n* devant la somme.", "Les nombres *k*β/*n* avancent de combien ? Compare avec le facteur de devant."],
        [M(D`\beta\displaystyle\int_0^{\beta}F^{-1}(t)\,dt`, "β ∫ de 0 à β de F⁻¹(t) dt"), false, "Tu as corrigé dans le mauvais sens : tu as multiplié par β.", "Écris 1/*n* avec β/*n*. Multiplies-tu ou divises-tu par β ?"]]),
        apres: { html: "<p>Le sujet donnait la réponse : il restait à la justifier.</p>" + ENONCE([`Montrer que la suite ${M(D`(S_n)_{n \in \mathbb{N}^{*}}`, "(Sₙ), n ∈ ℕ*")} est convergente de limite ${M(D`\ell = \dfrac{1}{\beta}\displaystyle\int_0^{\beta} F^{-1}(t)\,dt`, "ℓ = (1/β) ∫ de 0 à β de F⁻¹(t) dt")}`]) } } },
    { cle: "seul-somme", beat: 6, scene: "aire", set: A("rien", { k: "s23", t: "Bac 2023, session normale", x1: 1, x2: 1 }), tag: "Sujet SM 2023", sujet: "nommer la fonction d’une somme",
      text: ["Exercice 2. La question 2-a encadre *S*_{*n*} par deux sommes. On écrit chacune (1/*n*) Σ *f*(*k*/*n*), avec la même fonction *f*.", { t: "Quelle est cette fonction *f* ?", fort: true }],
      html: () => ENONCE(["Vérifier que : " + M(D`\forall n \in \mathbb{N}^{*}\ ;`, "∀ n ∈ ℕ* ;") + " " + M(D`\dfrac{1}{n}\displaystyle\sum_{k=0}^{n-1}\sqrt{1 + e^{\frac{2k}{n}}} \le S_n`, "(1/n) Σ √(1 + e^{2k/n}), k de 0 à n − 1 ≤ Sₙ") + " " + M(D`\le \dfrac{1}{n}\displaystyle\sum_{k=1}^{n}\sqrt{1 + e^{\frac{2k}{n}}}`, "≤ (1/n) Σ √(1 + e^{2k/n}), k de 1 à n")]),
      pari: { ...VF([
        [M(D`f(x)=\sqrt{1+e^{2x}}`, "f(x) = √(1 + e^{2x})"), true, "Oui : 2*k*/*n* = 2 × (*k*/*n*), donc on remplace *k*/*n* par *x*."],
        [M(D`f(x)=\sqrt{1+e^{x}}`, "f(x) = √(1 + eˣ)"), false, "En *k*/*n*, tu aurais e^{*k*/*n*}. Il manque le 2. Cette fonction irait avec le segment [0 ; 2] et le pas 2/*n*.", "Calcule *f*(*k*/*n*) avec ta réponse, et compare."],
        [M(D`f(x)=\sqrt{1+e^{2x/n}}`, "f(x) = √(1 + e^{2x/n})"), false, "Ta fonction change avec *n*. Or *f* doit être la même pour toute la suite.", "Calcule *f*(*k*/*n*) avec ta réponse, et compare."]]) } },
    { cle: "seul-justifier", beat: 6, scene: "aire", set: A("rien", { k: "s23", t: "Bac 2023, session normale", x1: 1, x2: 1 }), tag: "Sujet SM 2023", sujet: "justifier la limite d’une somme de Riemann",
      text: ["Question 2-b, 0,5 point. Il manque la ligne 1 de la copie.", { t: "Laquelle donne le droit d’écrire la suite ?", fort: true }],
      html: () => ENONCE([`En déduire que : ${M(D`\displaystyle\lim_{n \to +\infty} S_n = \int_0^1 \sqrt{1 + e^{2x}}\ dx`, "lim Sₙ = ∫₀¹ √(1 + e^{2x}) dx")}`]) + COPIE(["…", `Donc les deux sommes tendent vers ${INT("f(x)\\,dx", "∫₀¹ f(x) dx")}`, "Donc *S*_{*n*} aussi, d’après le théorème des gendarmes."]),
      pari: { ...VF([
        ["*f* est continue sur [0 ; 1]", true, "Oui : c’est l’hypothèse du théorème sur les sommes de Riemann."],
        ["*f* est positive sur [0 ; 1]", false, "C’est vrai ici, mais le théorème ne le demande pas.", "Retrouve l’énoncé du théorème. Quelle hypothèse porte sur *f* ?"],
        ["*S*_{*n*} est une somme de Riemann", false, "*S*_{*n*} est entre deux sommes de Riemann. Elle n’en est pas une.", "Relis l’encadrement : où est *S*_{*n*} ? Quelle hypothèse porte sur *f* ?"]]) } },
    { cle: "seul-telescope", beat: 6, scene: "aire", set: A("b22", { c1: 1, r1: 1, r2: 1, p1: 1 }), tag: "Sujet SM 2022", sujet: "majorer une somme de tranches",
      text: ["Exercice 1, question E-1-b, 0,5 point. *f* est positive, décroissante, et *f*(0) = 1/2.", { t: "Que vaut la somme des *f*(*k*) − *f*(*k* + 1), pour *k* de 0 à *n* − 1 ?", fort: true }],
      html: () => ENONCE([`On pose : pour tout ${M("k", "k")} de ${M(D`\mathbb{N}`, "ℕ")}, ${M(D`\Delta_k = f(k) - \displaystyle\int_k^{k+1} f(t)\,dt`, "Δₖ = f(k) − ∫ de k à k + 1 de f(t) dt")} et pour tout ${M("n", "n")} de ${M(D`\mathbb{N}^{*}`, "ℕ*")}, ${M(D`S_n = \displaystyle\sum_{k=0}^{k=n-1} \Delta_k`, "Sₙ = Σ Δₖ, k de 0 à n − 1")}`, `En déduire que : ${M(D`\left(\forall n \in \mathbb{N}^{*}\right)\ ;\quad 0 \le S_n \le \dfrac{1}{2}`, "(∀ n ∈ ℕ*) ; 0 ≤ Sₙ ≤ 1/2")}`]) + ix("<p>On a trouvé en 1-a : 0 ≤ Δ_{*k*} ≤ *f*(*k*) − *f*(*k* + 1).</p>"),
      pari: { ...VF([
        ["*f*(0) − *f*(*n*)", true, "Oui : tout se simplifie, sauf le premier et le dernier."],
        ["*f*(0) − *f*(*n* − 1)", false, "Tu t’es arrêté un cran trop tôt. Le dernier terme est *f*(*n* − 1) − *f*(*n*).", "Écris la somme en entier pour *n* = 3."],
        ["*f*(1) − *f*(*n*)", false, "Tu as commencé à 1. Mais *k* part de 0.", "Écris la somme en entier pour *n* = 3."]]),
        reveal: [{ p: { g1: 1 }, d: 700 }, { p: { col: 1, r1: 0.25, r2: 0.25, x2: 1 }, d: 1800 }],
        apres: { html: ix("Donc 0 ≤ *S*_{*n*} ≤ *f*(0) − *f*(*n*). Et *f*(*n*) ≥ 0, donc *S*_{*n*} ≤ *f*(0) = 1/2.") } } },
    { cle: "seul-limite-l", beat: 6, scene: "aire", set: A("b22", { c1: 1, r1: 1, r2: 1, p1: 1 }), tag: "Sujet SM 2022", sujet: "encadrer la limite d’une suite croissante",
      text: ["Question E-2-c, 0,25 point. On a trouvé que (*S*_{*n*}) est croissante et converge.", `On a trouvé aussi ${INT("f(t)\\,dt", "∫₀¹ f(t) dt")} = 2 ln 2 − 1.`, { t: "Quel nombre faut-il calculer pour l’inégalité de gauche ?", fort: true }],
      html: () => ENONCE([`Montrer que la limite ${M(D`\ell`, "ℓ")} de la suite ${M(D`(S_n)_{n \in \mathbb{N}^{*}}`, "(Sₙ), n ∈ ℕ*")} vérifie : ${M(D`\dfrac{3}{2} - 2\ln 2 \le \ell \le \dfrac{1}{2}`, "3/2 − 2 ln 2 ≤ ℓ ≤ 1/2")}`]),
      pari: { ...VF([
        ["le premier terme, *S*_{1}", true, "Oui : la suite est croissante, donc sa limite est supérieure ou égale à *S*_{1}."],
        ["le deuxième écart, Δ_{1}", false, "Δ_{1} est ce qu’on ajoute pour passer de *S*_{1} à *S*_{2}. Seul, il ne minore pas de près.", "Une suite croissante reste au-dessus de quel terme ?"],
        ["la limite de *f* en +∞", false, "Elle dit ce que deviennent les hauteurs, pas la somme.", "Une suite croissante reste au-dessus de quel terme ?"]]),
        reveal: [{ p: { r1: 0.2, x1: 1 }, d: 1000 }],
        apres: { tex: [[D`S_1=\Delta_0=f(0)-\int_0^1f(t)\,dt`, "S₁ = Δ₀ = f(0) − ∫₀¹ f(t) dt"], [D`S_1=\frac12-(2\ln2-1)=\frac32-2\ln2`, "S₁ = 1/2 − (2 ln 2 − 1) = 3/2 − 2 ln 2"]], html: ix("À droite, *S*_{*n*} ≤ 1/2 pour tout *n*, donc ℓ ≤ 1/2.") } } },
    { cle: "bac-redige", beat: 6, scene: "aire", set: A("b25", { c1: 1 }), tag: "Sujet SM 2025", sujet: "rédiger la limite d’une somme de Riemann",
      text: ["Bac 2025, session normale, exercice 1, partie III. À toi d’écrire, sur papier.", "Les résultats des questions précédentes te sont donnés."],
      html: () => `<div class="rs-donnees"><p>${M(D`f(x)=\dfrac{e^x}{e^{2x}+e}`, "f(x) = eˣ/(e²ˣ + e)")} est continue sur ${M(D`\mathbb{R}`, "ℝ")}.</p><p>On a trouvé : ${M("f(1-x)=f(x)", "f(1 − x) = f(x)")}</p><p>${M(D`\displaystyle\int_0^{1} f(x)\,dx = 2\displaystyle\int_0^{\frac{1}{2}} f(x)\,dx`, "∫₀¹ f(x) dx = 2∫₀^{1/2} f(x) dx")}</p><p>${M(D`\displaystyle\int_0^{\frac{1}{2}} f(x)\,dx`, "∫₀^{1/2} f(x) dx")} ${M(D`= \dfrac{1}{\sqrt{e}}\left(\arctan\left(\sqrt{e}\right) - \dfrac{\pi}{4}\right)`, "= (1/√e)(arctan(√e) − π/4)")}</p><p>Question 1-a : ${M(D`(\forall n \in \mathbb{N}^{*})\ ;`, "(∀ n ∈ ℕ*) ;")} ${M(D`S_n = \dfrac{1}{n+1}\displaystyle\sum_{k=1}^{k=n} \dfrac{k}{n}\,f\!\left(\dfrac{k}{n}\right)`, "Sₙ = 1/(n + 1) × Σ (k/n) f(k/n), k de 1 à n")}</p></div>` + ENONCE([
        `1. b) (0,5) Montrer que : ${M(D`\displaystyle\int_0^{1} x\,f(x)\,dx = \int_0^{\frac{1}{2}} f(x)\,dx`, "∫₀¹ x f(x) dx = ∫₀^{1/2} f(x) dx")} (On pourra effectuer le changement de variables : ${M("t = 1 - x", "t = 1 − x")})`,
        `2. (0,5) Montrer que la suite ${M(D`(S_n)_{n \in \mathbb{N}}`, "(Sₙ), n ∈ ℕ")} est convergente et déterminer sa limite.`]),
      redige: {
        sur: 1, consigne: "Prends une feuille. Écris la question 1-b, puis la question 2. Ensuite, on compare.",
        indices: [ix("Question 1-b : après le changement de variable, développe le produit. L’intégrale de départ réapparaît."), ix("Question 2 : tout ce qui contient *k*/*n* fait partie de la fonction. Et le facteur de devant n’est pas tout à fait 1/*n*.")],
        lignes: [
          { t: ix(`1-b. J’ai posé *t* = 1 − *x* et utilisé *f*(1 − *t*) = *f*(*t*) : ${INT("xf(x)\\,dx", "∫₀¹ x f(x) dx")} = ${INT("(1-t)f(t)\\,dt", "∫₀¹ (1 − t) f(t) dt")}.`), p: 0.25 },
          { t: ix(`1-b. J’ai noté *J* l’intégrale de départ, écrit *J* = ${INT("f(t)\\,dt", "∫₀¹ f(t) dt")} − *J*, et conclu avec ${INT("f(t)\\,dt", "∫₀¹ f(t) dt")} = 2${I(0, D`\frac12`, "f(t)\\,dt", "∫₀^{1/2} f(t) dt")}.`), p: 0.25 },
          { t: ix(`2. J’ai écrit ${M(D`S_n=\frac{n}{n+1}\times\frac1n\sum_{k=1}^{n}g\big(\frac kn\big)`, "Sₙ = n/(n + 1) × (1/n) Σ g(k/n)")}, avec *g*(*x*) = *x* *f*(*x*) <b>continue sur [0 ; 1]</b>.`), p: 0.25 },
          { t: ix(`2. J’ai écrit que *n*/(*n* + 1) tend vers 1 et la somme vers *J*. Donc (*S*_{*n*}) converge vers ${M(D`\frac{1}{\sqrt e}\big(\arctan(\sqrt e)-\frac\pi4\big)`, "(1/√e)(arctan(√e) − π/4)")}.`), p: 0.25 },
        ],
        note: ix("Encadrer *S*_{*n*} entre deux suites de même limite vaut autant. Le sujet donne 0,5 et 0,5 point ; le partage ligne par ligne est le nôtre. Le sujet écrit (*S*_{*n*}) avec *n* dans ℕ : la suite commence en fait à *n* = 1."),
      } },

    /* ===== 7. bilan ===== */
    { cle: "q1", beat: 7, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "une somme sans le facteur 1/n",
      text: ["Deux copies à juger, pour finir. La conclusion de celle-ci est fausse.", { t: "Que fait vraiment *v*_{*n*} ?", fort: true }],
      verifie: { label: "Réponds", ...VF([
        ["elle tend vers +∞", true, "Oui : il n’y a pas de 1/*n* devant. *v*_{*n*} est *n* fois une suite qui tend vers 2/3."],
        ["elle tend vers 1", false, "1 est la hauteur du dernier terme. Il y en a *n* − 1 autres à compter.", "Que faudrait-il devant la somme pour avoir des aires ?"],
        ["elle n’a pas de limite", false, "Calcule : *v*_{1} = 1, *v*_{4} ≈ 3,1 et *v*_{9} ≈ 6,4. La suite va bien quelque part.", "Calcule *v*_{1}, puis *v*_{4}. Vois-tu une tendance ?"]]),
        reveal: [{ p: { rv: 2 }, d: 1200 }] } },
    { cle: "q2", beat: 7, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "la limite d’une somme, pas des termes",
      text: ["Seconde copie. Sa conclusion est fausse aussi.", { t: "Quelle est la limite de *x*_{*n*} ?", fort: true }],
      verifie: { label: "Réponds", ...VF([
        ["1/2", true, "Oui : *k*/*n*² = (1/*n*) × (*k*/*n*), et l’intégrale de *x*, de 0 à 1, vaut 1/2."],
        ["1", false, "Tu as pris la hauteur au bout, *f*(1). Il faut l’aire sous la droite *y* = *x*.", "Dessine *y* = *x* de 0 à 1. Quelle est l’aire du triangle ?"],
        ["1/3", false, "Tu as intégré *x*². Sors 1/*n* de *k*/*n*² : que reste-t-il ?", "Écris *k*/*n*² = (1/*n*) × … Que mets-tu à droite ?"]]),
        reveal: [{ p: { rv: 2 }, d: 1200 }] } },
    { cle: "fin", beat: 7, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2800, w: 300 }],
      text: ["Le volume autour de l’axe des ordonnées est au programme. Dans les sujets SM que nous avons lus, le seul volume tournait autour de l’axe des abscisses."],
      html: () => `<div class="rs-fin-tel">${FIN.map(([a, b]) => `<p><b>${ix(a)}</b><br>${ix(b)}</p>`).join("")}</div>${profileHTML()}` },
  ];
  /* Quand la figure change, tout l’état de l’étape se pose dès la première image. En glissant, les étiquettes qu’un calcul ou
     une révélation avait allumées s’éteignaient sur la figure neuve, avec son contenu : la réponse se lisait une demi-seconde
     avant la question. Seul `pas` glisse encore : le noyau range les textes une fois la scène à sa hauteur, comme ailleurs. */
  const FIG = { aire: ["f", "k", "t"], quiz: ["qi"] };
  STEPS.forEach((st, i) => {
    const cles = FIG[st.scene];
    if (cles) {
      let calcule = [];
      st.set = { ...st.set, pas: i };
      Object.defineProperty(st, "efface", { set(v) { calcule = v; }, get: () => (cles.some((c) => scenes[st.scene].p[c] !== st.base[c]) ? Object.keys(st.base).filter((c) => c !== "pas") : calcule) });
    }
    st.text = st.text.map((t) => (typeof t === "string" ? ix(t) : { ...t, t: ix(t.t) }));
    if (st.ctl === "calc") { st.needLabel = "Calcule d’abord"; st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok); }
  });

  const mots = {
    riemann: { t: "somme de Riemann", d: "Une somme de *n* aires de rectangles, posés sur un segment coupé en *n* parts égales : la largeur, fois la hauteur de la courbe au bord de chaque part. Bernhard Riemann a défini l’intégrale à partir de sommes de ce genre, en 1854." },
  };
  Object.values(mots).forEach((m) => { m.d = ix(m.d); });

  /* ---------- les calculs que l'élève tape : la valeur, le calcul montré ensuite, les erreurs reconnues à leur résultat ---------- */
  S.calc = {};
  const CALC = {
    "savoir-somme": { nom: "La somme", ex: "12", val: 30, rel: 0.001, p: { x2: 1 },
      bon: "1² + 2² + 3² + 4² = 1 + 4 + 9 + 16 = <b>30</b>. Quatre valeurs de *k*, quatre termes.",
      pieges: [[16, "C’est le dernier terme. Il faut ajouter les quatre."], [10, "Tu as ajouté les *k*, sans les mettre au carré."], [100, "Tu as ajouté d’abord, puis mis au carré. Mets chaque *k* au carré, puis ajoute."], [14, "Tu t’es arrêté à *k* = 3. Il reste *k* = 4."]],
      sinon: "Ce n’est pas la bonne valeur. Écris les quatre termes, pour *k* = 1, 2, 3 et 4, puis ajoute." },
    "savoir-gendarmes": { nom: "La limite", ex: "12", val: 3, rel: 0.001, p: {},
      bon: "5/*n* tend vers 0. Donc *a*_{*n*} − 3 est coincé entre 0 et un nombre qui tend vers 0 : *a*_{*n*} tend vers <b>3</b>.",
      pieges: [[0, "C’est la limite de *a*_{*n*} − 3. On demande celle de *a*_{*n*}."], [5, "5/*n* ne tend pas vers 5. Que devient-il quand *n* grandit ?"], [8, "Tu as pris le majorant pour *n* = 1. Que devient 5/*n* quand *n* grandit ?"]],
      sinon: "Ce n’est pas la bonne valeur. Vers quoi tend 5/*n* ? Et donc *a*_{*n*} − 3 ?" },
    "savoir-arctan": { env: true, d: 2, nom: M(D`\int_0^1\frac{dx}{1+x^2}`, "∫₀¹ dx/(1 + x²)"), ex: "1,25", val: Math.PI / 4, rel: 0.008, p: {},
      bon: `arctan 1 − arctan 0 = π/4 ≈ <b>0,79</b>.`,
      pieges: [[45, "Ta calculatrice est en degrés. En analyse, on compte en radians."], [Math.LN2, "C’est l’intégrale de 1/(1 + *x*). Ici, *x* est au carré."], [0.5, "C’est la hauteur en *x* = 1, pas l’aire."], [0.8, "La méthode est bonne. Garde deux décimales.", 1]],
      sinon: "Ce n’est pas la bonne valeur. Calcule arctan 1 − arctan 0, en radians." },
    terme: { env: true, d: 2, nom: "L’aire", ex: "1,25", val: T.TERME.v, rel: 0.006, p: {},
      bon: "Largeur 1/4, hauteur *f*(3/4) = 9/16 : l’aire vaut 9/64 ≈ <b>0,14</b>. Pour les quatre rectangles, on écrit (1/4) Σ *f*(*k*/4), avec *k* de 1 à 4.",
      pieges: [[T.TERME.sansLargeur, "C’est la hauteur. Multiplie-la par la largeur de la bande."], [T.TERME.enK, "Tu as lu la hauteur en 3. Le bord droit est en 3/4."], [T.TERME.gauche, "Tu as lu la hauteur en 2/4, au bord gauche."], [0.06, "Tu as lu la hauteur en 2/4, au bord gauche."], [3 / 16, "Tu as oublié de mettre 3/4 au carré."], [0.19, "Tu as oublié de mettre 3/4 au carré."], [0.1, "La méthode est peut-être bonne. Garde deux décimales.", 1]],
      sinon: "Ce n’est pas la bonne valeur. Largeur de la bande, fois hauteur de la courbe au bord droit." },
    "ecart-nombre": { nom: "L’écart", ex: "0,5", val: 0.03, rel: 0.002, p: {},
      bon: "Une colonne de largeur 1/100 et de hauteur 5 − 2 = 3 : l’écart vaut <b>0,03</b>. En général, sur [0 ; 1], il vaut (*f*(1) − *f*(0))/*n*.",
      pieges: [[0.01, "C’est la largeur de la colonne. Sa hauteur n’est pas 1 ici."], [3, "C’est la hauteur de la colonne. Il manque sa largeur."], [0.05, "Tu as pris la hauteur *f*(1). La colonne va de *f*(0) à *f*(1)."], [0.07, "Tu as ajouté *f*(0) et *f*(1). La colonne va de l’un à l’autre."], [0.0003, "Tu as divisé deux fois par 100."]],
      sinon: "Ce n’est pas la bonne valeur. Range les écarts dans une colonne : quelle largeur, quelle hauteur ?" },
    hauteur: { nom: "La hauteur", ex: "1,25", val: 0.64, rel: 0.002, p: { x3: 0, x4: 1 },
      bon: 'La hauteur est l’aire divisée par la largeur : <span class="nw">4/25 ÷ 1/4</span> = 16/25 = <b>0,64</b>.',
      pieges: [[0.16, "C’est l’aire, 4/25. Divise-la par la largeur."], [0.04, "Tu as multiplié par 1/4. L’aire est largeur × hauteur : il faut diviser."], [0.6, "La méthode est bonne. Garde deux décimales.", 1]],
      sinon: "Ce n’est pas la bonne valeur. Largeur × hauteur = 4/25, avec une largeur de 1/4." },
    "lire-autre": { env: true, d: 2, nom: "La limite", ex: "1,25", val: T.AUTRE.v, rel: 0.012, p: {},
      bon: `*k*/(*n*² + *k*²) = (1/*n*) × (*k*/*n*)/(1 + (*k*/*n*)²), donc *f*(*x*) = *x*/(1 + *x*²), continue sur [0 ; 1]. La limite est ${M(D`\Big[\tfrac12\ln(1+x^2)\Big]_0^1=\tfrac12\ln2`, "[(1/2) ln(1 + x²)] de 0 à 1 = (1/2) ln 2")} ≈ <b>0,35</b>.`,
      pieges: [[T.AUTRE.sansK, "Tu as lu *f*(*x*) = 1/(1 + *x*²). Le *k* du haut doit devenir *k*/*n*, donc *x*."], [0.3, "La méthode est bonne. Garde deux décimales.", 1], [0.34, "La méthode est bonne. Arrondis au centième : le chiffre suivant est 6.", 1], [0.21, "Tu as lu *f*(*x*) = *x*²/(1 + *x*²). En haut, il y a *k*, pas *k*²."], [T.AUTRE.carre, "Tu as lu *f*(*x*) = *x*²/(1 + *x*²). En haut, il y a *k*, pas *k*²."], [Math.LN2, "La fonction est bonne. Dans la primitive, il manque un facteur 1/2."], [0.5, "C’est la hauteur en *x* = 1, pas l’aire."], [0, "Chaque terme tend vers 0, mais il y en a *n*."]],
      sinon: "Ce n’est pas la bonne valeur. Divise en haut et en bas par *n*², puis cherche ce que devient *k*." },
    pas: { nom: "La limite", ex: "12", val: 3, rel: 0.003, p: {},
      bon: `*x*² est continue sur [0 ; 3], et le pas est 3/*n*. On écrit 1/*n* = (1/3) × (3/*n*) : la limite est (1/3)${I(0, 3, "x^2dx", "∫₀³ x² dx")} <span class="nw">= 9/3 = <b>3</b></span>. Autre lecture : *f*(*x*) = 9*x*² sur [0 ; 1].`,
      pieges: [[9, "C’est l’intégrale de *x*² de 0 à 3. Mais devant la somme, il y a 1/*n*, pas 3/*n*."], [1 / 3, "Tu as oublié le 3 dans 3*k*/*n*."], [27, "Tu as multiplié par 3. Pour passer de 3/*n* à 1/*n*, on divise."], [1, "Le 3 est au carré dans (3*k*/*n*)²."]],
      sinon: "Ce n’est pas la bonne valeur. Écris (3*k*/*n*)² = 9(*k*/*n*)², ou accorde 1/*n* avec le pas 3/*n*." },
    simplifie: { nom: "La somme", ex: "1,25", val: 4.5, rel: 0.002, p: { col: 1, x1: 1 },
      bon: "(6 − 3) + (3 − 2) + (2 − 1,5) = 6 − 1,5 = <b>4,5</b>. Tout se simplifie, sauf le premier et le dernier : il reste *f*(0) − *f*(3).",
      pieges: [[4, "Tu t’es arrêté à *k* = 1. Il reste *f*(2) − *f*(3)."], [1.5, "Tu as commencé à *k* = 1. Il manque *f*(0) − *f*(1)."], [12.5, "Tu as ajouté les hauteurs. On ajoute leurs écarts."], [6, "Il manque ce qu’on retire à la fin : *f*(3) n’est pas nul."]],
      sinon: "Ce n’est pas la bonne valeur. Écris les trois écarts, pour *k* = 0, 1 et 2, puis ajoute." },
    approcher: { nom: "À gauche", ex: "1,25", val: T.APP.v, rel: 0.002, p: {},
      bon: `Une primitive de 1 − *t* est *t* − *t*²/2 : on trouve 0,2 − 0,02 = <b>0,18</b>. À droite : 0,2 − 0,02 + 0,008/3 ≈ ${fr(T.APP.haut, 4)}, arrondi au-dessus. Donc 0,18 ≤ ln 1,2 ≤ ${fr(T.APP.haut, 4)} : une valeur approchée, avec son erreur.`,
      pieges: [[0.8, "Tu as remplacé *t* par 0,2, sans intégrer. C’est une hauteur."], [0.98, "Tu as intégré −*t*, mais pas le 1."], [0.2, "Si tu as arrondi, garde deux décimales. Sinon, tu as oublié d’intégrer −*t*."], [0.16, "Il manque la division par 2 : une primitive de *t* est *t*²/2."], [0.22, "Attention au signe : on intègre 1 − *t*."]],
      sinon: "Ce n’est pas la bonne valeur. Cherche une primitive de 1 − *t*, puis prends-la entre 0 et 0,2." },
    "volume-calcul": { nom: "<i>V</i>/π", ex: "12", val: 8, rel: 0.002, p: {},
      bon: `*x*² = *y*, et *y* va de 0 à 4 : *V* = π${I(0, 4, "y\\,dy", "∫₀⁴ y dy")} = 8π, donc *V*/π = <b>8</b>.`,
      pieges: [[2, "Tu as gardé les bornes de *x*. La hauteur *y* va de 0 à 4."], [16 / 3, "Tu as oublié le carré du rayon : (√*y*)² = *y*."], [32 / 5, "Tu as empilé (*x*²)² selon *x* : c’est la formule de l’axe des abscisses."], [8 * Math.PI, "C’est *V*. La méthode est bonne : donne *V*/π.", 1], [8 / 3, "C’est l’aire sous la courbe. On cherche un volume, et on empile selon *y* : remplace *x*² par *y*, avec des hauteurs pour bornes."]],
      sinon: "Ce n’est pas la bonne valeur. *V*/π est l’intégrale de *x*², écrit avec *y*, entre deux hauteurs." },
  };
  const mef = (s) => ctx.html(ix(s));
  const montre = (K) => (K.d ? fr(K.val, K.d) : T.TN(K.val, 2).replace("{,}", ",").replace(/(,\d*?)0+$/, "$1").replace(/,$/, ""));
  const CTL = {
    calc: {
      html: (st) => { const K = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${K.nom} ${K.unite || K.env ? "≈" : "="}</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${K.ex}">${K.unite ? `<span class="unite">${K.unite}</span>` : ""}</label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><div class="ctl-note" id="cfb" aria-live="polite"></div>${st.saut ? SAUT : ""}`; },
      init(st) {
        const K = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 }), inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
        const dire = (h) => { fb.innerHTML = h; ctx.renderMath(fb); };
        const fini = () => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); Object.assign(sc.p, K.p); sc.render(); ctx.majNav(); };
        if (c.ok) { inp.value = c.val || montre(K); dire(mef(K.bon)); fini();
          // revue, l’étape se pose sur l’état de départ juste après : le résultat déjà trouvé revient sur la figure
          queueMicrotask(() => { if (ctx.etape() === st) { Object.assign(sc.p, st.base, K.p); sc.render(); } }); }
        inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
        const tester = () => {
          const v = lireNombre(inp.value.replace(/^[^=≈]*[=≈]/, "").replace(/\s*cm\s*(²|2|\^2)?\s*$/i, "").replace(/\.\s*$/, "").trim()), rel = K.rel;
          if (!Number.isFinite(v)) { dire(`Écris un nombre décimal, par exemple ${K.ex}.`); return; }
          if (proche(v, K.val, { rel })) { c.ok = true; c.val = inp.value; ctx.memoriser(); dire(`Oui. ${mef(K.bon)}`); fini(); $("#next").focus(); }
          else {
            const p = K.pieges.find(([x]) => proche(v, x, { rel: Math.max(rel, 0.01) }));
            if (p && p[2]) dire(mef(p[1]));
            else { c.essais++; ctx.memoriser(); dire(`<b>Pas tout à fait.</b> ${mef(p ? p[1] : K.sinon)}`); }
          }
          ctx.voir(fb);
        };
        ok.addEventListener("click", tester);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
        voir.addEventListener("click", () => { c.ok = c.vu = true; inp.value = montre(K); ctx.memoriser(); dire(mef(K.bon)); fini(); ctx.voir(fb); $("#next").focus(); });
      },
    },
  };

  /* ---------- fin de séance ---------- */
  const seul = (k) => { const c = S.calc[k]; return c && c.ok ? !c.vu && !c.essais : null; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const L = [
      [() => seul("terme"), "les rectangles : exercice 1"],
      [() => seul("lire-autre"), "reconnaître une somme de Riemann : exercices 2 et 3"],
      [() => seul("pas"), "un autre segment, un autre pas : exercice 4"],
      [() => ctx.juste("suite-borne"), "une suite d’intégrales : exercice 5"],
      [() => ctx.juste("tranche"), "encadrer sur une tranche : exercice 6"],
      [() => seul("approcher"), "une valeur approchée : exercice 7"],
      [() => seul("volume-calcul"), "un volume autour de l’axe des ordonnées : exercice 8"],
      [() => ctx.juste("seul-justifier"), "rédiger : exercice 9"],
    ];
    const cal = Object.keys(CALC).map(seul).filter((x) => x != null), nc = cal.filter(Boolean).length;
    const calculs = cal.length ? ` Calculs réussis du premier coup : ${nc} sur ${cal.length}.` : "";
    const rows = L.map(([f, t]) => { const ok = f(); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${t}</li>`; }).join("");
    return `<p class="res">${phrase}${calculs}</p><a class="lien-exos" href="/pilote/integrales-sm-2/exercices">Faire les exercices →</a><details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`;
  }

  /* un bouton « Passer à la suite », et le curseur proposé après la réponse (le nombre de termes) */
  const surSaut = (e) => { const b = e.target.closest && e.target.closest("[data-aller]"); if (!b || !root.contains(b)) return; const i = STEPS.findIndex((s) => s.cle === b.dataset.aller); if (i >= 0) { e.preventDefault(); ctx.aller(i); } };
  const surCurseur = (e) => { const r = e.target; if (!r || !r.dataset || !r.dataset.curseur) return; ctx.stop(); scenes.aire.p[r.dataset.curseur] = +r.value; scenes.aire.render(); };
  root.addEventListener("click", surSaut);
  root.addEventListener("input", surCurseur);

  return {
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, ix(t)])),
    etat: () => ({ calc: S.calc }),
    retablir(o) { S.calc = (o && o.calc) || {}; },
    reset() { S.calc = {}; },
    plain: (s) => s.replace(/\+∞/g, " plus l’infini").replace(/≤/g, " inférieur ou égal à ").replace(/≥/g, " supérieur ou égal à ").replace(/∫/g, " intégrale ").replace(/≈/g, " environ égal à ").replace(/π/g, " pi ").replace(/Σ/g, " somme de "),
    demonter() { root.removeEventListener("click", surSaut); root.removeEventListener("input", surCurseur); },
  };
});
}
