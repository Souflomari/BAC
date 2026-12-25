/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Équations différentielles » (format v3). Plan d'auteur :
 * docs/refonte/specs/equations-differentielles.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Dix parties : énigme (tasse de café, champ des pentes, Newton 1701), savoir, y′ = ay,
 * y′ = ay + b et condition initiale (et pont RC), pause/rappel et oscillateur y″ + ω²y = 0,
 * équation caractéristique y″ + ay′ + by = 0 (Δ > 0, Δ = 0, Δ < 0), se ramener au cours (SM),
 * retour à l'énigme, bac (2022 N + variation indicative), bilan.
 *
 * Tous les nombres calculés viennent de equations-differentielles-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./equations-differentielles-autrement";
import * as T from "./equations-differentielles-outils";
import { scenesA } from "./equations-differentielles-scenes-a";
import { scenesC, acquisHTML } from "./equations-differentielles-scenes-c";

const { fr, ent, M, outilsScene, fracTxt } = T;
const NNB = "\u00a0";

export function monterPilote(root) {
  return monterLecon(root, (ctx) => {
    const { scenes, hooks, S } = ctx;
    const $ = ctx.$;
    const O = outilsScene(ctx);
    const { ty } = O;

    // un exposant « e^{−x} » : le coefficient 1 ne s'écrit pas
    const ex = (r) => (r === 1 ? "x" : r === -1 ? "−x" : `${ent(r)}x`);
    const exI = (r) => (r === 1 ? "*x*" : r === -1 ? "−*x*" : `${ent(r)}*x*`);
    const exH = (r) => (r === 1 ? "<i>x</i>" : r === -1 ? "−<i>x</i>" : `${ent(r)}<i>x</i>`);     // le même, dans un texte HTML
    const Q2 = T.Q2, Q3 = T.Q3;
    const PIEGES = [
      {
        tag: "1701 : Newton et le refroidissement",
        big: "*T*′(*t*) = ?",
        lignes: [
          "*T*′(*t*) = −*k*(*T*(*t*) − *T*_{a})",
          "plus l’écart *T* − *T*_{a} est grand, plus ça refroidit vite",
          "quand *T* = *T*_{a}, l’écart est nul et *T*′ = 0",
        ],
      },
      {
        tag: "Copie 1 sur 3",
        big: `*y*′ = ${ent(T.Q1.a)}*y* + ${ent(T.Q1.b)}, donc *y*(*x*) = *C**e*^{${ent(T.Q1.a)}*x*} + ${ent(T.Q1.b)}`,
        big2: [`*y*′ = ${ent(T.Q1.a)}*y* + ${ent(T.Q1.b)},`, `donc *y*(*x*) = *C**e*^{${ent(T.Q1.a)}*x*} + ${ent(T.Q1.b)}`],
        lignes: [
          `le palier vaut −*b*/*a* = −${ent(T.Q1.b)}/(${ent(T.Q1.a)}) = ${ent(T.Q1.palier)}`,
          `solution générale : *y*(*x*) = *C**e*^{${ent(T.Q1.a)}*x*} + ${ent(T.Q1.palier)}`,
        ],
      },
      {
        tag: "Copie 2 sur 3",
        big: `*y*″ + ${Q2.a}*y*′ + ${Q2.b}*y* = 0 (*r*_{0} = ${ent(Q2.r0)}), donc *y*(*x*) = *C**e*^{${exI(Q2.r0)}}`,
        big2: [`*y*″ + ${Q2.a}*y*′ + ${Q2.b}*y* = 0 (*r*_{0} = ${ent(Q2.r0)}),`, `donc *y*(*x*) = *C**e*^{${exI(Q2.r0)}}`],
        lignes: [
          "ordre 2 : deux constantes indépendantes sont nécessaires",
          `racine double : *y*(*x*) = (*Ax* + *B*)*e*^{${exI(Q2.r0)}}`,
        ],
      },
      {
        tag: "Copie 3 sur 3",
        big: `*r* = ${ent(Q3.alpha)} ± ${Q3.beta}*i*, donc *y*(*x*) = *A* cos ${Q3.beta}*x* + *B* sin ${Q3.beta}*x*`,
        big2: [`*r* = ${ent(Q3.alpha)} ± ${Q3.beta}*i*,`, `donc *y*(*x*) = *A* cos ${Q3.beta}*x* + *B* sin ${Q3.beta}*x*`],
        lignes: [
          `la partie réelle α = ${ent(Q3.alpha)} porte le facteur *e*^{${exI(Q3.alpha)}}`,
          `solutions réelles : *y*(*x*) = *e*^{${exI(Q3.alpha)}}(*A* cos ${Q3.beta}*x* + *B* sin ${Q3.beta}*x*)`,
        ],
      },
    ];
    scenesA(ctx, O);
    scenesC(ctx, O, PIEGES);

    const BEATS = [
      { name: "L’énigme et le champ", court: "Énigme" },
      { name: "Ce qu’il faut savoir", court: "Savoir" },
      { name: "L’équation y′ = ay", court: "y′ = ay" },
      { name: "Le palier : y′ = ay + b", court: "ay + b" },
      { name: "Rappel et oscillateur", court: "Oscill." },
      { name: "L’équation caractéristique", court: "2ⁿᵈ ordre" },
      { name: "Se ramener au cours (SM)", court: "Ramener" },
      { name: "Retour à l’énigme", court: "Retour" },
      { name: "Au bac", court: "Au bac" },
      { name: "Bilan", court: "Bilan" },
    ];
    const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
    const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
    const PARI_NOTE = "Pari noté. Regarde l’expérience.";
    const Z = (f, o = {}) => ({ f, cb: 0, gry: 1, field: 0, y0: 0, cur: 0, pt: 0, asy: 0, note: 0, ...o });
    const I = (x) => `<i>${x}</i>`;
    const x_ = I("x");
    // un coefficient 1 ne s'écrit pas : « 1 » → « », un nombre sinon
    const co = (n) => (n === 1 ? "" : String(n));
    const sgT = (v) => (v < 0 ? "-" : "+"), sgA = (v) => (v < 0 ? "−" : "+");
    const ENONCE = (ls) => `<div class="lg-copie lg-sujet">${ls.map((l) => `<p>${l}</p>`).join("")}</div>`;

    const STEPS = [

      /* ===== 0. énigme et champ des pentes ===== */
      {
        cle: "cafe", beat: 0, scene: "ed", set: Z("cafe", { gry: 0 }), d: 1, sujet: "rythme moyen de refroidissement",
        text: [`Un café est posé à ${ent(T.CAFE.t0)} °C dans une pièce à ${ent(T.CAFE.ta)} °C. Au bout de 5 minutes, il est à ${fr(T.T5, 1)} °C (modèle idéalisé : tasse très exposée, valeurs arrondies).`, { t: "Sur ces 5 premières minutes, il a baissé en moyenne de…", fort: true }],
        pari: {
          ...VF([
            [`${fr(T.VIT_0_5, 1)} °C/min`, true, `Oui : une baisse de ${ent(T.CAFE.t0)} − ${fr(T.T5, 1)} = ${fr(T.CHUTE_5, 1)} °C en 5 minutes, soit ${fr(T.VIT_0_5, 1)} °C/min.`],
            [`${fr(T.VIT_FAUX_T5, 1)} °C/min`, false, `Tu as divisé ${fr(T.T5, 1)} par 5 au lieu de diviser la baisse ${ent(T.CAFE.t0)} − ${fr(T.T5, 1)}.`, `De combien de degrés la température a-t-elle baissé en 5 minutes ?`],
            [`${fr(T.CHUTE_5, 1)} °C/min`, false, `${fr(T.CHUTE_5, 1)} °C est la baisse totale sur 5 minutes : il faut diviser par 5 minutes.`, `Divise la baisse de ${fr(T.CHUTE_5, 1)} °C par la durée de 5 minutes.`],
          ]),
          reveal: [{ p: { gry: 1 }, d: 600 }, { p: { pt: 2 }, d: 700 }],
          apres: { html: `Entre 5 et 10 minutes, la température passe de ${fr(T.T5, 1)} à ${fr(T.T10, 1)} °C.` },
        },
      },
      {
        cle: "cafe-pari", beat: 0, scene: "ed", set: Z("cafe", { pt: 2 }), sujet: "modèle de refroidissement",
        text: ["Le café continue de refroidir dans la pièce.", { t: "Au fil du temps, la température du café…", fort: true }],
        pari: {
          apresScene: true,
          ...BET([
            [`ralentit de plus en plus, vers ${ent(T.CAFE.ta)} °C sans l’atteindre`, PARI_NOTE, 1],
            [`baisse à rythme constant jusqu’à ${ent(T.CAFE.ta)} °C, puis s’arrête`, PARI_NOTE],
            ["continue de refroidir sans arrêt jusqu’à 0 °C", PARI_NOTE],
          ]),
          reveal: [{ p: { pt: 4 }, d: 700 }, { p: { cb: 1 }, d: 1400 }, { p: { asy: 1 }, d: 700 }],
          apres: { html: `La courbe se couche vers ${ent(T.CAFE.ta)} °C sans franchir ce palier : le rythme tombe de ${fr(T.VIT_0_5, 1)} °C/min (entre 0 et 5 min) à ${fr(T.VIT_5_10, 1)} °C/min (entre 5 et 10 min).` },
        },
      },
      {
        cle: "champ-curseur", beat: 0, scene: "ed", set: Z("champ", { field: 1, cur: 1, y0: T.CRANS_Y0[0], asy: 1 }), ctl: "y0",
        need: () => !!(S.y0Ok || S.y0Montre), needLabel: "Fais glisser y(0)", sujet: "le champ des pentes",
        text: ["Une équation peut lier une fonction <i>y</i> à sa dérivée : <i>y</i>′ = −0,5<i>y</i> + 2. Voici son [[champ-pentes|champ des pentes]] : chaque tiret donne la pente que reçoit une courbe en passant par ce point.", { t: `Fais glisser le départ <i>y</i>(0) de ${ent(T.CRANS_Y0[0])} jusqu’à ${ent(T.Y0_FIN)}.`, fort: true }],
      },
      {
        cle: "newton", beat: 0, scene: "quiz", tag: "1701", set: { qi: 0, rv: 0 }, sujet: "loi de refroidissement de Newton",
        text: ["En 1701, Isaac Newton publie sa loi du refroidissement pour un corps chaud dans une pièce à température <i>T</i><sub>a</sub>.", { t: "D’après cette loi, la vitesse de refroidissement <i>T</i>′(<i>t</i>) est…", fort: true }],
        pari: {
          label: "Réponds",
          ...BET([
            ["proportionnelle à l’écart T − T<sub>a</sub>", "Oui : plus l’écart avec la pièce est grand, plus ça refroidit vite ; à <i>T</i> = <i>T</i><sub>a</sub>, le refroidissement s’arrête.", 1],
            ["proportionnelle à la température T seule", "Si elle ne dépendait que de <i>T</i>, le café refroidirait jusqu’à 0 °C quelle que soit la pièce."],
            ["constante, indépendante de T", "Un rythme constant ferait chuter la température en ligne droite, ce que nos relevés ont démenti."],
          ]),
          reveal: [{ p: { rv: 3 }, d: 2800 }],
          apres: { html: "Une relation qui relie une fonction <i>y</i> à sa dérivée <i>y</i>′ est une [[eq-diff|équation différentielle]]." },
        },
      },
      /* ===== 1. savoir ===== */
      {
        cle: "sav-test", beat: 1, scene: "savoir", set: { q: 1, qr: 0, r1: 0, r2: 0, r3: 0 }, sujet: "dérivée de e^{ax}",
        text: ["Dans une telle équation, il faut savoir dériver. Un test sur l’exponentielle.", { t: "Quelle est la dérivée de e<sup>3<i>x</i></sup> ?", fort: true }],
        verifie: {
          ...VF([
            ["3e<sup>3x</sup>", true, "Oui : la dérivée de e<sup><i>ax</i></sup> est <i>a</i> e<sup><i>ax</i></sup>, donc 3e<sup>3<i>x</i></sup>."],
            ["e<sup>3x</sup>", false, "Tu as oublié le facteur intérieur 3 devant l’exponentielle : (e<sup><i>u</i></sup>)′ = <i>u</i>′ e<sup><i>u</i></sup>.", "Quelle est la dérivée de l’exposant 3x ?"],
            ["3xe<sup>3x</sup>", false, "On multiplie par la dérivée de 3<i>x</i> (qui vaut 3), pas par 3<i>x</i> lui-même.", "Que vaut la dérivée de 3x : 3 ou 3x ?"],
          ]),
          reveal: [{ p: { qr: 1 }, d: 600 }, { p: { r1: 1 }, d: 900, w: 200 }, { p: { r2: 1 }, d: 600, w: 250 }, { p: { r3: 1 }, d: 600, w: 250 }],
          apres: { html: "Exponentielle, cosinus, sinus et second degré suffisent pour toute la leçon." },
        },
      },

      /* ===== 2. y' = ay ===== */
      {
        cle: "eq-def", beat: 2, scene: "ed", set: Z("ay"), d: 1, sujet: "nature des solutions d’une ED",
        text: [`On considère l’équation différentielle <i>y</i>′ = 2<i>y</i> sur ℝ : on cherche les fonctions dérivables telles que <i>y</i>′(${x_}) = 2<i>y</i>(${x_}) pour tout ${x_}.`, { t: "Que désigne l’ensemble des solutions de cette équation ?", fort: true }],
        pari: {
          ...VF([
            ["une famille infinie de fonctions sur ℝ", true, "Oui : <i>y</i>(<i>x</i>) = <i>C</i>e<sup>2<i>x</i></sup> vérifie <i>y</i>′ = 2<i>y</i> pour tout réel <i>C</i>."],
            ["un seul nombre réel qui annule l’équation", false, "L’inconnue <i>y</i> est une fonction sur ℝ, jamais un nombre isolé.", "Dans y′(x) = 2y(x), y est-il un nombre ou une fonction ?"],
            ["une seule fonction, la fonction e<sup>2x</sup>", false, "e<sup>2<i>x</i></sup> est solution, mais 5e<sup>2<i>x</i></sup> et −e<sup>2<i>x</i></sup> le sont aussi : il y a une infinité de solutions.", "La fonction 5e<sup>2x</sup> vérifie-t-elle aussi y′ = 2y ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { note: 1 }, d: 500 }],
          apres: { html: "<b>Les équations du programme (<i>y</i>′ = <i>ay</i> + <i>b</i>, <i>y</i>″ + <i>ay</i>′ + <i>by</i> = 0) ont toujours une famille infinie de solutions.</b>" },
        },
      },
      {
        cle: "famille-ay", beat: 2, scene: "ed", set: Z("ay3"), d: 1, sujet: "solutions de y′ = ay",
        text: ["On teste des fonctions candidates pour <i>y</i>′ = 3<i>y</i> : la dérivée de la fonction doit valoir trois fois la fonction, pour tout <i>x</i>.", { t: "Laquelle de ces fonctions vérifie <i>y</i>′ = 3<i>y</i> sur ℝ ?", fort: true }],
        pari: {
          ...VF([
            ["y(x) = 5e<sup>3x</sup>", true, "Oui : <i>y</i>′(<i>x</i>) = 15e<sup>3<i>x</i></sup> = 3 × 5e<sup>3<i>x</i></sup> = 3<i>y</i>(<i>x</i>)."],
            ["y(x) = 3e<sup>5x</sup>", false, "La dérivée de 3e<sup>5<i>x</i></sup> vaut 15e<sup>5<i>x</i></sup> = 5<i>y</i>, pas 3<i>y</i> : le facteur de la dérivée est celui de l’exposant.", "Que vaut la dérivée de 3e<sup>5x</sup> : 5y ou 3y ?"],
            ["y(x) = 5e<sup>3x</sup> + 3", false, "La dérivée de 5e<sup>3<i>x</i></sup> + 3 vaut 15e<sup>3<i>x</i></sup>, mais 3<i>y</i> = 15e<sup>3<i>x</i></sup> + 9 : la constante ajoutée casse l’égalité.", "Calcule y′ et 3y pour y = 5e<sup>3x</sup> + 3, puis compare."],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { note: 1 }, d: 500 }],
          apres: { tex: [["y'=ay \\iff y(x)=Ce^{ax},\\quad C\\in\\mathbb{R}", "y′ = ay ⇔ y(x) = C e^{ax}, C ∈ ℝ"]] },
        },
      },
      {
        cle: "unicite", beat: 2, scene: "ed", set: Z("ay3", { cb: 1 }), sujet: "preuve que Ce^{ax} donne toutes les solutions",
        text: ["Vérifier que <i>C</i>e<sup><i>ax</i></sup> marche ne suffit pas : prouvons qu’il n’existe aucune autre solution."],
        deriv: [
          { tex: "z(x)=y(x)e^{-ax}", alt: "z(x) = y(x) e^{−ax}", r: "On introduit une fonction auxiliaire qui défait e<sup>ax</sup>." },
          { tex: "z'(x)=e^{-ax}\\bigl(y'(x)-a\\,y(x)\\bigr)=0", alt: "z′(x) = e^{−ax}(y′(x) − a y(x)) = 0", r: "Dérivée d’un produit, et y′ = ay par hypothèse." },
        ],
        pari: {
          label: `Que déduit-on de z′(x) = 0 pour tout x ∈ ℝ${NNB}?`,
          ...VF([
            ["z est constante sur ℝ", true, "Oui : sur l’intervalle ℝ, dérivée nulle entraîne fonction constante : <i>z</i>(<i>x</i>) = <i>C</i>, donc <i>y</i>(<i>x</i>)e<sup>−<i>ax</i></sup> = <i>C</i>."],
            ["z est nulle sur ℝ", false, "Une fonction de dérivée nulle peut valoir n’importe quelle constante <i>C</i>, pas seulement 0.", "Une fonction constante de dérivée nulle vaut-elle forcément 0 ?"],
            ["y′ est nulle sur ℝ", false, "C’est <i>z</i>′ qui est nulle, pas <i>y</i>′ : <i>y</i>′ = <i>ay</i> n’est nulle que pour <i>y</i> = 0.", "Quelle fonction a sa dérivée nulle : y ou z ?"],
          ]),
          apres: { html: "Donc <i>y</i>(<i>x</i>) = <i>C</i>e<sup><i>ax</i></sup> : l’équivalence est démontrée dans les deux sens, aucune solution ne manque." },
        },
      },
      {
        cle: "signe-a", beat: 2, scene: "ed", set: Z("aym"), d: 1, sujet: "comportement selon le signe de a",
        text: [`Soit <i>y</i> une solution non nulle de <i>y</i>′ = −2<i>y</i> sur ℝ, donc <i>y</i>(${x_}) = <i>C</i>e<sup>−2${x_}</sup> avec <i>C</i> ≠ 0.`, { t: `Que devient <i>y</i>(${x_}) quand ${x_} tend vers +∞ ?`, fort: true }],
        pari: {
          ...VF([
            ["elle tend vers 0 sans l’atteindre", true, "Oui : comme −2 &lt; 0, −2<i>x</i> → −∞ donc e<sup>−2<i>x</i></sup> → 0, et <i>y</i>(<i>x</i>) → 0."],
            ["elle tend vers +∞ ou −∞ selon le signe de C", false, "Ce serait le cas si <i>a</i> &gt; 0 (croissance exponentielle). Ici <i>a</i> = −2 &lt; 0.", "Vers quoi tend e<sup>−2x</sup> quand x → +∞ ?"],
            ["elle reste constante égale à −2", false, "−2 est le taux dans l’exposant, pas la valeur de la fonction.", "e<sup>−2x</sup> est-elle constante quand x grandit ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { note: 1 }, d: 500 }],
          apres: { html: "<i>a</i> &lt; 0 : <i>y</i>(<i>x</i>) tend vers 0, |<i>y</i>| décroît (radioactivité) ; <i>a</i> &gt; 0 et <i>C</i> ≠ 0 : |<i>y</i>(<i>x</i>)| tend vers +∞." },
        },
      },

      /* ===== 3. y' = ay + b et condition initiale ===== */
      {
        cle: "palier-pari", beat: 3, scene: "ed", set: Z("ayb"), d: 1, sujet: "palier d’une équation y′ = ay + b",
        text: [`On ajoute un terme constant : <i>y</i>′ = ${ent(T.AYB.a)}<i>y</i> + ${ent(T.AYB.b)}. Une fonction constante <i>y</i>(<i>x</i>) = <i>k</i> a une dérivée nulle (<i>y</i>′ = 0).`, { t: `Quelle constante <i>k</i> est solution de <i>y</i>′ = ${ent(T.AYB.a)}<i>y</i> + ${ent(T.AYB.b)} ?`, fort: true }],
        pari: {
          label: "Réponds",
          ...BET([
            [`k = ${ent(T.AYB.palier)}`, `Oui : 0 = ${ent(T.AYB.a)}<i>k</i> + ${ent(T.AYB.b)} donne <i>k</i> = ${ent(T.AYB.palier)}. C’est la ligne où les pentes du champ sont horizontales.`, 1],
            [`k = ${ent(T.AYB.b)}`, `Avec <i>k</i> = ${ent(T.AYB.b)}, ${ent(T.AYB.a)} × ${ent(T.AYB.b)} + ${ent(T.AYB.b)} = ${ent(T.AYB.a * T.AYB.b + T.AYB.b)} ≠ 0. Le palier vaut −<i>b</i>/<i>a</i> = ${ent(T.AYB.palier)}, pas <i>b</i>.`],
            [`k = ${ent(T.AYB.palierFauxSgn)}`, `Attention au signe moins : −<i>b</i>/<i>a</i> = −${ent(T.AYB.b)}/(${ent(T.AYB.a)}) = +${ent(T.AYB.palier)}.`],
          ]),
          reveal: [{ p: { field: 1 }, d: 600 }, { p: { asy: 1 }, d: 700 }, { p: { cb: 1 }, d: 1200 }],
          apres: { tex: [["y'=ay+b\\ (a\\neq 0)", "y′ = ay + b (a ≠ 0)"], ["\\iff y(x)=Ce^{ax}-\\dfrac{b}{a},\\ C\\in\\mathbb{R}", "⇔ y(x) = Ce^{ax} − b/a, C ∈ ℝ"]], html: "<b>Le palier est −b/a, jamais b seul.</b>" },
        },
      },
      {
        cle: "forme-ayb", beat: 3, scene: "ed", set: Z("ayb2"), d: 1, sujet: "appliquer la formule y′ = ay + b",
        text: [`Applique la formule <i>y</i>(${x_}) = <i>C</i>e<sup><i>a</i>${x_}</sup> − <i>b</i>/<i>a</i> à l’équation <i>y</i>′ = ${T.AYB2.a}<i>y</i> − ${-T.AYB2.b}.`, { t: "Quelle est la forme générale des solutions ?", fort: true }],
        pari: {
          ...VF([
            [`Ce<sup>${T.AYB2.a}x</sup> + ${ent(T.AYB2.palier)}`, true, `Oui : <i>a</i> = ${T.AYB2.a} et <i>b</i> = ${ent(T.AYB2.b)}, donc −<i>b</i>/<i>a</i> = −(${ent(T.AYB2.b)})/${T.AYB2.a} = +${ent(T.AYB2.palier)}.`],
            [`Ce<sup>${T.AYB2.a}x</sup> − ${-T.AYB2.b}`, false, `Tu as recopié <i>b</i> = ${ent(T.AYB2.b)} au lieu de calculer −<i>b</i>/<i>a</i>.`, `Calcule −b/a avec a = ${T.AYB2.a} et b = ${ent(T.AYB2.b)}.`],
            [`Ce<sup>${T.AYB2.a}x</sup> − ${ent(T.AYB2.palier)}`, false, `Tu as calculé +<i>b</i>/<i>a</i> au lieu de −<i>b</i>/<i>a</i> : vérifie 2 × 3 − 6 = 0.`, `Pour y = k constante, résous 0 = ${T.AYB2.a}k − ${-T.AYB2.b}.`],
          ]),
          reveal: [{ p: { asy: 1 }, d: 600 }, { p: { cb: 1 }, d: 1100 }],
          apres: { html: `Ici <i>a</i> &gt; 0 : la droite <i>y</i> = ${ent(T.AYB2.palier)} est la solution constante, et les autres courbes s’en éloignent.` },
        },
      },
      {
        cle: "ci-zero", beat: 3, scene: "ed", set: Z("ayb1", { field: 1, asy: 1, pt: 1 }), d: 1, sujet: "condition initiale en 0",
        text: [`Reprends <i>y</i>′ = ${ent(T.AYB.a)}<i>y</i> + ${ent(T.AYB.b)}, de solutions générales <i>y</i>(${x_}) = <i>C</i>e<sup>${ent(T.AYB.a)}${x_}</sup> + ${ent(T.AYB.palier)}. On impose la [[condition-initiale|condition initiale]] <i>y</i>(0) = ${ent(T.AYB.y0)}.`, { t: "Que vaut la constante <i>C</i> ?", fort: true }],
        pari: {
          ...VF([
            [`C = ${ent(T.AYB.c)}`, true, `Oui : <i>y</i>(0) = <i>C</i>e⁰ + ${ent(T.AYB.palier)} = <i>C</i> + ${ent(T.AYB.palier)} = ${ent(T.AYB.y0)}, donc <i>C</i> = ${ent(T.AYB.c)}.`],
            [`C = ${ent(T.AYB.y0)}`, false, `Tu as posé <i>C</i> = <i>y</i>(0) en oubliant le palier +${ent(T.AYB.palier)} : avec <i>C</i> = ${ent(T.AYB.y0)}, <i>y</i>(0) vaudrait ${ent(T.AYB.cSomme)}.`, `Remplace x par 0 dans Ce<sup>${ent(T.AYB.a)}x</sup> + ${ent(T.AYB.palier)} : que vaut y(0) en fonction de C ?`],
            [`C = ${ent(T.AYB.cSomme)}`, false, `Tu as ajouté ${ent(T.AYB.palier)} au lieu de le retrancher : <i>C</i> + ${ent(T.AYB.palier)} = ${ent(T.AYB.y0)}.`, `Résous C + ${ent(T.AYB.palier)} = ${ent(T.AYB.y0)}.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }],
          apres: { tex: [[`y(x)=e^{-3x}+${ent(T.AYB.palier)}`, `y(x) = e^{−3x} + ${ent(T.AYB.palier)}`]] },
        },
      },
      {
        cle: "ci-x0", beat: 3, scene: "ed", set: Z("cix0", { pt: 1 }), d: 1, sujet: "condition initiale en x₀ ≠ 0",
        text: [`La condition initiale n’est pas toujours en 0. Pour <i>y</i>′ = ${T.CIX0.a}<i>y</i>, donc <i>y</i>(${x_}) = <i>C</i>e<sup>${T.CIX0.a}${x_}</sup>, on impose <i>y</i>(${T.CIX0.x0}) = ${T.CIX0.y0}.`, { t: `Quelle est l’expression de <i>y</i>(${x_}) ?`, fort: true }],
        pari: {
          ...VF([
            [`${T.CIX0.y0}e<sup>${T.CIX0.a}(x − ${T.CIX0.x0})</sup>`, true, `Oui : <i>C</i>e<sup>${T.CIX0.a * T.CIX0.x0}</sup> = ${T.CIX0.y0} donne <i>C</i> = ${T.CIX0.y0}e<sup>−${T.CIX0.a * T.CIX0.x0}</sup>, donc <i>y</i>(<i>x</i>) = ${T.CIX0.y0}e<sup>${T.CIX0.a}(<i>x</i> − ${T.CIX0.x0})</sup>.`],
            [`${T.CIX0.y0}e<sup>${T.CIX0.a}x − ${T.CIX0.x0}</sup>`, false, `En <i>x</i> = ${T.CIX0.x0}, ton exposant vaut ${T.CIX0.a * T.CIX0.x0} − ${T.CIX0.x0} = ${T.CIX0.a * T.CIX0.x0 - T.CIX0.x0} ≠ 0 : le facteur ${T.CIX0.a} multiplie toute la parenthèse.`, `Remplace x par ${T.CIX0.x0} dans ton exposant : vaut-il 0 ?`],
            [`${T.CIX0.y0}e<sup>${T.CIX0.a}x</sup>`, false, `Tu as posé <i>C</i> = ${T.CIX0.y0} comme si la condition était donnée en <i>x</i> = 0.`, `En x = ${T.CIX0.x0}, que vaut ${T.CIX0.y0}e<sup>${T.CIX0.a} × ${T.CIX0.x0}</sup> ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }],
        },
      },
      {
        cle: "physique-rc", beat: 3, scene: "ed", set: Z("rc"), d: 1, sujet: "reconnaître y′ = ay + b en physique",
        text: [`En physique, la charge d’un condensateur vérifie <i>RC</i><sub>0</sub> <i>u</i><sub>C</sub>′ + <i>u</i><sub>C</sub> = <i>E</i>, avec <i>E</i> = ${T.RC_E} V la tension du générateur et <i>C</i><sub>0</sub> la capacité du condensateur (l’indice 0 la distingue de la constante <i>C</i> des solutions). En divisant par <i>RC</i><sub>0</sub>, on obtient <i>u</i><sub>C</sub>′ = −(1/<i>RC</i><sub>0</sub>)<i>u</i><sub>C</sub> + <i>E</i>/(<i>RC</i><sub>0</sub>).`, { t: "Que vaut le palier −<i>b</i>/<i>a</i> de cette équation ?", fort: true }],
        pari: {
          ...VF([
            ["E", true, "Oui : −(<i>E</i>/(<i>RC</i><sub>0</sub>)) / (−1/(<i>RC</i><sub>0</sub>)) = <i>E</i> : la tension tend vers <i>E</i>."],
            ["E / (RC<sub>0</sub>)", false, "Tu as recopié le terme <i>b</i> sans diviser par −<i>a</i> = 1/(<i>RC</i><sub>0</sub>).", "Divise −b = −E/(RC<sub>0</sub>) par a = −1/(RC<sub>0</sub>)."],
            ["−E", false, "Attention au signe moins : <i>a</i> est négatif et <i>b</i> positif, donc −<i>b</i>/<i>a</i> est positif.", "Quel est le signe de −b/a quand a < 0 et b > 0 ?"],
          ]),
          reveal: [{ p: { asy: 1 }, d: 600 }, { p: { cb: 1 }, d: 1100 }],
          apres: { html: "Avec <i>u</i><sub>C</sub>(0) = 0, on retrouve directement <i>u</i><sub>C</sub>(<i>t</i>) = <i>E</i>(1 − e<sup>−<i>t</i>/τ</sup>), τ = <i>RC</i><sub>0</sub>." },
        },
      },

      /* ===== 4. rappel et oscillateur ===== */
      {
        cle: "rappel", beat: 4, scene: "ed", set: Z("rap", { pt: 1 }), d: 1, sujet: "rappel de mi-parcours",
        text: [`Mi-parcours : c’est le bon moment pour une pause, puis un rappel sur le premier ordre.`, { t: `Quelle fonction vérifie <i>y</i>′ = ${ent(T.RAP.a)}<i>y</i> + ${ent(T.RAP.b)} et <i>y</i>(0) = ${ent(T.RAP.y0)} ?`, fort: true }],
        verifie: {
          ...VF([
            [`${ent(T.RAP.c)}e<sup>${ent(T.RAP.a)}x</sup> + ${ent(T.RAP.palier)}`, true, `Oui : le palier vaut −${ent(T.RAP.b)}/(${ent(T.RAP.a)}) = ${ent(T.RAP.palier)}, et <i>C</i> + ${ent(T.RAP.palier)} = ${ent(T.RAP.y0)} donne <i>C</i> = ${ent(T.RAP.c)}.`],
            [`${ent(T.RAP.y0)}e<sup>${ent(T.RAP.a)}x</sup> + ${ent(T.RAP.palier)}`, false, `Tu as posé <i>C</i> = ${ent(T.RAP.y0)} en oubliant le palier +${ent(T.RAP.palier)} dans <i>y</i>(0) = <i>C</i> + ${ent(T.RAP.palier)}.`, `Calcule y(0) pour Ce<sup>${ent(T.RAP.a)}x</sup> + ${ent(T.RAP.palier)} et résous y(0) = ${ent(T.RAP.y0)}.`],
            [`${ent(T.RAP.a)}e<sup>${ent(T.RAP.a)}x</sup> + ${ent(T.RAP.b)}`, false, `Tu as recopié <i>b</i> = ${ent(T.RAP.b)} au lieu du palier −<i>b</i>/<i>a</i> = ${ent(T.RAP.palier)}.`, `Que vaut le palier −b/a pour y′ = ${ent(T.RAP.a)}y + ${ent(T.RAP.b)} ?`],
          ]),
          reveal: [{ p: { asy: 1 }, d: 600 }, { p: { cb: 1 }, d: 1100 }],
          apres: { tex: [[`y(x)=${ent(T.RAP.c)}e^{${ent(T.RAP.a)}x}+${ent(T.RAP.palier)}`, `y(x) = ${ent(T.RAP.c)}e^{${ent(T.RAP.a)}x} + ${ent(T.RAP.palier)}`]] },
        },
      },
      {
        cle: "osc-pari", beat: 4, scene: "ed", set: Z("osc", { pt: 1 }), d: 1, sujet: "effet du signe moins dans y″ = −ω²y",
        text: [`On passe à la dérivée seconde : <i>y</i>″ = −${T.OSC.om ** 2}<i>y</i>. Quand <i>y</i> &gt; 0, <i>y</i>″ &lt; 0 ; quand <i>y</i> &lt; 0, <i>y</i>″ &gt; 0.`, { t: `En partant de (0 ; ${T.OSC.A}) avec une tangente horizontale, la courbe…`, fort: true }],
        pari: {
          ...BET([
            ["oscille de part et d’autre de 0", "Oui : rappelée sans cesse vers l’axe, elle le traverse par élan puis repart dans l’autre sens.", 1],
            ["tend vers 0 sans jamais le franchir", "Elle arrive sur l’axe avec une vitesse non nulle : rien ne la freine, elle traverse l’axe."],
            ["grandit vers +∞ sans s’arrêter", `C’est <i>y</i>″ = +${T.OSC.om ** 2}<i>y</i> qui s’échappe vers +∞ ; ici le signe moins la rabat vers l’axe.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1400 }, { p: { note: 1 }, d: 500 }],
        },
      },
      {
        cle: "osc-omega", beat: 4, scene: "ed", set: Z("osc9"), d: 1, sujet: "solutions de y″ + ω²y = 0",
        text: [`Les solutions sur ℝ de <i>y</i>″ + ω²<i>y</i> = 0 (ω &gt; 0) sont <i>y</i>(${x_}) = <i>A</i> cos(ω${x_}) + <i>B</i> sin(ω${x_}) (<i>A</i>, <i>B</i> ∈ ℝ).`, { t: `Quelles sont les solutions de <i>y</i>″ + ${T.OSC9.om2}<i>y</i> = 0 ?`, fort: true }],
        pari: {
          ...VF([
            [`A cos(${T.OSC9.om}x) + B sin(${T.OSC9.om}x)`, true, `Oui : ω² = ${T.OSC9.om2} donne ω = √${T.OSC9.om2} = ${T.OSC9.om}, d’où <i>A</i> cos(${T.OSC9.om}<i>x</i>) + <i>B</i> sin(${T.OSC9.om}<i>x</i>).`],
            [`A cos(${T.OSC9.om2}x) + B sin(${T.OSC9.om2}x)`, false, `Tu as pris ω² = ${T.OSC9.om2} pour ω : deux dérivations sortent ${T.OSC9.om2}² = ${T.OSC9.om2 ** 2}, pas ${T.OSC9.om2}.`, `Si ω² = ${T.OSC9.om2}, que vaut ω > 0 ?`],
            [`Ae<sup>${T.OSC9.om2}x</sup> + Be<sup>−${T.OSC9.om2}x</sup>`, false, `Tu as pris ω² = ${T.OSC9.om2} pour ω et le signe + pour un signe − : ces fonctions résolvent <i>y</i>″ − ${T.OSC9.om2 ** 2}<i>y</i> = 0, pas <i>y</i>″ + ${T.OSC9.om2}<i>y</i> = 0.`, `La dérivée seconde de e<sup>${T.OSC9.om2}x</sup> vaut ${T.OSC9.om2 ** 2}e<sup>${T.OSC9.om2}x</sup> : annule-t-elle y″ + ${T.OSC9.om2}y ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { note: 1 }, d: 500 }],
          apres: { html: `Chaque solution est périodique de période <i>T</i> = 2π/ω = 2π/${T.OSC9.om}.` },
        },
      },
      {
        cle: "osc-ci", beat: 4, scene: "ed", set: Z("osc16", { pt: 1 }), d: 1, sujet: "deux conditions initiales de l’oscillateur",
        text: [`Une équation d’ordre 2 a deux constantes : on donne <i>y</i>(0) et <i>y</i>′(0). Pour <i>y</i>″ + ${T.OSC16.om2}<i>y</i> = 0 (ω = ${T.OSC16.om}), on impose <i>y</i>(0) = ${T.OSC16.y0} et <i>y</i>′(0) = ${T.OSC16.yp0}.`, { t: "Que valent les constantes <i>A</i> et <i>B</i> ?", fort: true }],
        pari: {
          ...VF([
            [`A = ${T.OSC16.A} et B = ${T.OSC16.B}`, true, `Oui : <i>A</i> = <i>y</i>(0) = ${T.OSC16.A}, et <i>y</i>′(0) = ${T.OSC16.om}<i>B</i> = ${T.OSC16.yp0} donne <i>B</i> = ${T.OSC16.yp0}/${T.OSC16.om} = ${T.OSC16.B}.`],
            [`A = ${T.OSC16.A} et B = ${T.OSC16.yp0}`, false, `Tu as oublié de diviser <i>y</i>′(0) par ω = ${T.OSC16.om} : (sin ${T.OSC16.om}<i>x</i>)′ sort un facteur ${T.OSC16.om}.`, `Que vaut la dérivée de B sin(${T.OSC16.om}x) en x = 0 ?`],
            [`A = ${T.OSC16.yp0} et B = ${T.OSC16.A}`, false, `Tu as échangé les rôles de <i>y</i>(0) et <i>y</i>′(0) : en 0, cos 0 = 1 et sin 0 = 0, donc <i>y</i>(0) = <i>A</i>.`, `En x = 0, que vaut A cos(0) + B sin(0) ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }],
          apres: { tex: [[`y(x)=${T.OSC16.A}\\cos(${T.OSC16.om}x)+${T.OSC16.B}\\sin(${T.OSC16.om}x)`, `y(x) = ${T.OSC16.A} cos(${T.OSC16.om}x) + ${T.OSC16.B} sin(${T.OSC16.om}x)`]] },
        },
      },

      /* ===== 5. équation caractéristique ===== */
      {
        cle: "carac-eq", beat: 5, scene: "ed", set: Z("dpos"), d: 1, sujet: "équation caractéristique",
        text: [`Pour <i>y</i>″ − 3<i>y</i>′ + 2<i>y</i> = 0, on cherche <i>y</i>(${x_}) = e<sup><i>r</i>${x_}</sup> : alors <i>y</i>′ = <i>r</i>e<sup><i>r</i>${x_}</sup> et <i>y</i>″ = <i>r</i>²e<sup><i>r</i>${x_}</sup>.`, { t: "Comme e<sup><i>rx</i></sup> ≠ 0, quelle équation porte sur <i>r</i> ?", fort: true }],
        pari: {
          ...VF([
            ["r² − 3r + 2 = 0", true, "Oui : c’est l’[[eq-carac|équation caractéristique]], une équation algébrique du second degré en <i>r</i>."],
            ["r² + 3r + 2 = 0", false, "Tu as perdu le signe moins du terme −3<i>y</i>′.", "Quel est le coefficient devant y′ dans y″ − 3y′ + 2y = 0 ?"],
            ["2r − 3 = 0", false, "Tu as confondu l’ordre des dérivées avec une dérivée de polynôme : <i>y</i>″ donne <i>r</i>², <i>y</i>′ donne <i>r</i>, <i>y</i> donne 1.", "Que donnent y″, y′ et y lorsqu’on remplace y par e<sup>rx</sup> ?"],
          ]),
          apres: { html: "Ses racines sont <i>r</i>₁ = 1 et <i>r</i>₂ = 2 (Δ = 9 − 8 = 1 &gt; 0) : solutions générales <i>Ae</i><sup><i>x</i></sup> + <i>Be</i><sup>2<i>x</i></sup>." },
        },
      },
      {
        cle: "delta-pos", beat: 5, scene: "ed", set: Z("dpos", { pt: 1 }), d: 1, sujet: "cas Δ > 0 avec conditions initiales",
        text: [`Pour <i>y</i>(${x_}) = <i>A</i>e<sup>${T.DPOS.r1 === 1 ? "" : T.DPOS.r1}${x_}</sup> + <i>B</i>e<sup>${T.DPOS.r2 === 1 ? "" : T.DPOS.r2}${x_}</sup>, on impose <i>y</i>(0) = ${T.DPOS.y0} et <i>y</i>′(0) = ${T.DPOS.yp0}. En 0, <i>A</i> + <i>B</i> = ${T.DPOS.y0} et ${co(T.DPOS.r1)}<i>A</i> + ${co(T.DPOS.r2)}<i>B</i> = ${T.DPOS.yp0}.`, { t: "Que valent les constantes <i>A</i> et <i>B</i> ?", fort: true }],
        pari: {
          ...VF([
            [`A = ${ent(T.DPOS.A)} et B = ${ent(T.DPOS.B)}`, true, `Oui : en soustrayant, <i>B</i> = ${ent(T.DPOS.B)}, puis <i>A</i> = ${T.DPOS.y0} − (${ent(T.DPOS.B)}) = ${ent(T.DPOS.A)}.`],
            [`A = ${T.DPOS.y0} et B = 0`, false, `Avec <i>A</i> = ${T.DPOS.y0} et <i>B</i> = 0, on a <i>y</i>(0) = ${T.DPOS.y0} mais <i>y</i>′(0) = ${T.DPOS.r1 * T.DPOS.y0} ≠ ${T.DPOS.yp0}.`, `Vérifie ${co(T.DPOS.r1)}A + ${co(T.DPOS.r2)}B = ${T.DPOS.yp0} avec A = ${T.DPOS.y0} et B = 0.`],
            [`A = ${ent(T.DPOS.B)} et B = ${ent(T.DPOS.A)}`, false, `Tu as échangé <i>A</i> et <i>B</i> : ${ent(T.DPOS.B)} + ${T.DPOS.r2} × ${ent(T.DPOS.A)} = ${ent(T.DPOS.B + T.DPOS.r2 * T.DPOS.A)} ≠ ${T.DPOS.yp0}.`, `Remplace dans ${co(T.DPOS.r1)}A + ${co(T.DPOS.r2)}B = ${T.DPOS.yp0} pour vérifier.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }],
          apres: { tex: [[`y(x)=${T.DPOS.A}e^{x}-e^{2x}`, `y(x) = ${T.DPOS.A}e^x − e^{2x}`]] },
        },
      },
      {
        cle: "delta-nul-pari", beat: 5, scene: "ed", set: Z("dnul", { pt: 1 }), d: 1, sujet: "racine double Δ = 0",
        text: [`Pour <i>y</i>″ + ${T.DNUL.a}<i>y</i>′ + ${T.DNUL.b}<i>y</i> = 0, l’équation caractéristique (<i>r</i> + ${-T.DNUL.r0})² = 0 a une seule racine double : <i>r</i><sub>0</sub> = ${ent(T.DNUL.r0)}.`, { t: `Dans la famille <i>y</i>(<i>x</i>) = <i>C</i>e<sup>${ent(T.DNUL.r0)}<i>x</i></sup>, combien de solutions vérifient <i>y</i>(0) = ${T.DNUL.y0} et <i>y</i>′(0) = ${ent(T.DNUL.yp0)} ?`, fort: true }],
        pari: {
          label: "Réponds",
          ...BET([
            ["aucune solution dans cette famille", `Exact : <i>y</i>(0) = ${T.DNUL.y0} fixe <i>C</i> = ${T.DNUL.y0}, ce qui impose <i>y</i>′(0) = ${ent(T.DNUL.r0 * T.DNUL.y0)} ≠ ${ent(T.DNUL.yp0)}. On vérifie que <i>x</i>e<sup>${ent(T.DNUL.r0)}<i>x</i></sup> est une seconde solution, d’où (<i>Ax</i> + <i>B</i>)e<sup>${ent(T.DNUL.r0)}<i>x</i></sup>.`, 1],
            [`une unique solution (pour C = ${T.DNUL.y0})`, `Avec <i>C</i> = ${T.DNUL.y0}, <i>y</i>(<i>x</i>) = e<sup>${ent(T.DNUL.r0)}<i>x</i></sup> vérifie <i>y</i>(0) = ${T.DNUL.y0}, mais <i>y</i>′(0) = ${ent(T.DNUL.r0 * T.DNUL.y0)} ≠ ${ent(T.DNUL.yp0)} : une constante ne suffit pas.`],
            [`une infinité de solutions (en écrivant Ae<sup>${ent(T.DNUL.r0)}x</sup> + Be<sup>${ent(T.DNUL.r0)}x</sup>)`, `<i>Ae</i><sup>${ent(T.DNUL.r0)}<i>x</i></sup> + <i>Be</i><sup>${ent(T.DNUL.r0)}<i>x</i></sup> = (<i>A</i> + <i>B</i>)e<sup>${ent(T.DNUL.r0)}<i>x</i></sup> ne fait toujours qu’une constante. C’est le facteur <i>x</i> qui en apporte une deuxième.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1300 }, { p: { note: 1 }, d: 600 }],
          apres: { tex: [["\\Delta=0 \\implies y(x)=(Ax+B)e^{r_0 x},\\quad A,B\\in\\mathbb{R}", "Δ = 0 ⇒ y(x) = (Ax + B)e^{r₀ x}"]] },
        },
      },
      {
        cle: "delta-nul-ci", beat: 5, scene: "ed", set: Z("dnul", { pt: 1 }), d: 1, sujet: "constantes dans le cas Δ = 0",
        text: [`Pour <i>y</i>(${x_}) = (<i>A</i>${x_} + <i>B</i>)e<sup>${ent(T.DNUL.r0)}${x_}</sup>, on a <i>y</i>(0) = <i>B</i> = ${T.DNUL.y0} et, en dérivant le produit, <i>y</i>′(0) = <i>A</i> − ${-T.DNUL.r0}<i>B</i> = ${ent(T.DNUL.yp0)}.`, { t: "Que vaut la constante <i>A</i> ?", fort: true }],
        pari: {
          ...VF([
            [`A = ${ent(T.DNUL.A)}`, true, `Oui : <i>A</i> − ${-T.DNUL.r0} × ${T.DNUL.B} = ${ent(T.DNUL.yp0)} donne <i>A</i> = ${ent(T.DNUL.yp0)} + ${-T.DNUL.r0 * T.DNUL.B} = ${ent(T.DNUL.A)}.`],
            [`A = ${ent(T.DNUL.yp0)}`, false, `Tu as pris <i>A</i> = <i>y</i>′(0) en oubliant le terme −${-T.DNUL.r0}<i>B</i> issu de la dérivée de e<sup>${ent(T.DNUL.r0)}<i>x</i></sup>.`, `Résous A − ${-T.DNUL.r0} × ${T.DNUL.B} = ${ent(T.DNUL.yp0)}.`],
            [`A = ${ent(T.DNUL.A_Sgn)}`, false, `Erreur de signe en passant −${-T.DNUL.r0 * T.DNUL.B} de l’autre côté : ${ent(T.DNUL.yp0)} + ${-T.DNUL.r0 * T.DNUL.B} = +${ent(T.DNUL.A)}.`, `Pour isoler A dans A − ${-T.DNUL.r0 * T.DNUL.B} = ${ent(T.DNUL.yp0)}, ajoute ${-T.DNUL.r0 * T.DNUL.B} aux deux membres.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }],
          apres: { tex: [[`y(x)=(${T.DNUL.A}x+${T.DNUL.B})e^{${T.DNUL.r0}x}`, `y(x) = (${T.DNUL.A}x + ${T.DNUL.B})e^{${ent(T.DNUL.r0)}x}`]] },
        },
      },
      {
        cle: "delta-neg", beat: 5, scene: "ed", set: Z("dneg0"), d: 1, sujet: "cas Δ < 0 : racines complexes",
        text: [`Pour <i>y</i>″ + ${T.DNEG.a}<i>y</i>′ + ${T.DNEG.b}<i>y</i> = 0, le discriminant vaut Δ = ${T.DNEG.a ** 2} − ${4 * T.DNEG.b} = ${ent(T.DNEG.a ** 2 - 4 * T.DNEG.b)} &lt; 0 : les racines complexes sont <i>r</i> = ${ent(T.DNEG.alpha)} ± ${T.DNEG.beta}<i>i</i> (α = ${ent(T.DNEG.alpha)}, β = ${T.DNEG.beta}).`, { t: "Quelle est la forme des solutions réelles ?", fort: true }],
        pari: {
          ...VF([
            [`e<sup>${ent(T.DNEG.alpha)}x</sup>(A cos ${T.DNEG.beta}x + B sin ${T.DNEG.beta}x)`, true, `Oui : la partie réelle α = ${ent(T.DNEG.alpha)} va dans l’exponentielle (amortissement) et β = ${T.DNEG.beta} dans cos et sin.`],
            [`e<sup>${ent(-T.DNEG.alpha)}x</sup>(A cos ${T.DNEG.beta}x + B sin ${T.DNEG.beta}x)`, false, `Tu as repris la partie réelle avec le signe contraire : α = −<i>a</i>/2 = −${T.DNEG.a}/2 = ${ent(T.DNEG.alpha)}, donc le facteur est e<sup>${ent(T.DNEG.alpha)}<i>x</i></sup>, pas e<sup>${ent(-T.DNEG.alpha)}<i>x</i></sup>.`, `Quelle est la partie réelle α de ${ent(T.DNEG.alpha)} ± ${T.DNEG.beta}i : ${ent(T.DNEG.alpha)} ou ${ent(-T.DNEG.alpha)} ?`],
            [`e<sup>${T.DNEG.beta}x</sup>(A cos ${-T.DNEG.alpha}x + B sin ${-T.DNEG.alpha}x)`, false, `Tu as échangé α = ${ent(T.DNEG.alpha)} et β = ${T.DNEG.beta} : α va dans l’exponentielle, β dans cos et sin.`, `Quelle est la partie réelle α et quelle est la partie imaginaire β de ${ent(T.DNEG.alpha)} ± ${T.DNEG.beta}i ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1300 }, { p: { note: 1 }, d: 600 }],
          apres: { tex: [["r=\\alpha\\pm i\\beta \\implies y(x)=e^{\\alpha x}\\bigl(A\\cos\\beta x+B\\sin\\beta x\\bigr)", "r = α ± iβ ⇒ y(x) = e^{αx}(A cos βx + B sin βx)"]] },
        },
      },
      {
        cle: "delta-neg-ci", beat: 5, scene: "ed", set: Z("dneg", { pt: 1 }), d: 1, sujet: "conditions initiales avec amortissement",
        text: [`Avec <i>y</i>(${x_}) = e<sup>${ent(T.DNEG.alpha)}${x_}</sup>(<i>A</i> cos ${T.DNEG.beta}${x_} + <i>B</i> sin ${T.DNEG.beta}${x_}), on impose <i>y</i>(0) = ${T.DNEG.y0} et <i>y</i>′(0) = ${ent(T.DNEG.yp0)}. Alors <i>A</i> = ${T.DNEG.A} et, par dérivée du produit, <i>y</i>′(0) = ${ent(T.DNEG.alpha)}<i>A</i> + ${T.DNEG.beta}<i>B</i>.`, { t: "Que vaut la constante <i>B</i> ?", fort: true }],
        pari: {
          ...VF([
            [`B = ${ent(T.DNEG.B)}`, true, `Oui : ${ent(T.DNEG.alpha)} × ${T.DNEG.A} + ${T.DNEG.beta}<i>B</i> = ${ent(T.DNEG.yp0)} donne ${T.DNEG.beta}<i>B</i> = ${T.DNEG.beta * T.DNEG.B}, soit <i>B</i> = ${ent(T.DNEG.B)}.`],
            [`B = ${fracTxt(T.DNEG.B_SansAlpha)}`, false, `Tu as appliqué <i>B</i> = <i>y</i>′(0)/β de l’oscillateur pur, en oubliant le terme α<i>A</i> = ${ent(T.DNEG.alpha * T.DNEG.A)} de la dérivée de e<sup>${ent(T.DNEG.alpha)}<i>x</i></sup>.`, `Remplace A = ${T.DNEG.A} dans ${ent(T.DNEG.alpha)}A + ${T.DNEG.beta}B = ${ent(T.DNEG.yp0)}.`],
            [`B = ${fracTxt(T.DNEG.B_Sgn)}`, false, `Erreur de signe sur α<i>A</i> : ${ent(T.DNEG.alpha * T.DNEG.A)} passe en +${-T.DNEG.alpha * T.DNEG.A} de l’autre côté, donc ${T.DNEG.beta}<i>B</i> = ${ent(T.DNEG.yp0)} + ${-T.DNEG.alpha * T.DNEG.A} = ${T.DNEG.beta * T.DNEG.B}.`, `Dans ${ent(T.DNEG.alpha * T.DNEG.A)} + ${T.DNEG.beta}B = ${ent(T.DNEG.yp0)}, ajoute ${-T.DNEG.alpha * T.DNEG.A} aux deux membres.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }],
          apres: { html: "Règle générale en 0 : <i>A</i> = <i>y</i>(0) et <i>y</i>′(0) = α<i>A</i> + β<i>B</i>." },
        },
      },

      /* ===== 6. se ramener au cours (SM) ===== */
      {
        cle: "sm-ramener", beat: 6, scene: "ed", set: Z("sm1"), d: 1, sujet: "se ramener à y′ = ay (SM)",
        text: ["Filière SM. En PC et SVT, ce n’est pas à ton programme.", `On résout <i>y</i>′ − ${T.SM1.a}<i>y</i> = ${T.SM1.c}${x_} en posant <i>z</i>(${x_}) = <i>y</i>(${x_}) + ${co(T.SM1.p)}${x_} + ${T.SM1.q} : on obtient <i>z</i>′ = ${T.SM1.a}<i>z</i>, donc <i>z</i>(${x_}) = <i>C</i>e<sup>${T.SM1.a}${x_}</sup>.`, { t: `Quelles sont alors les solutions <i>y</i>(${x_}) ?`, fort: true }],
        html: () => `<button type="button" class="lg-saut" data-aller="retour-cafe">Passer à la suite →</button>`,
        pari: {
          ...VF([
            [`Ce<sup>${T.SM1.a}x</sup> − ${co(T.SM1.p)}x − ${T.SM1.q}`, true, `Oui : <i>y</i>(<i>x</i>) = <i>z</i>(<i>x</i>) − (${co(T.SM1.p)}<i>x</i> + ${T.SM1.q}) = <i>C</i>e<sup>${T.SM1.a}<i>x</i></sup> − ${co(T.SM1.p)}<i>x</i> − ${T.SM1.q} (<i>C</i> ∈ ℝ).`],
            [`Ce<sup>${T.SM1.a}x</sup> + ${co(T.SM1.p)}x + ${T.SM1.q}`, false, `Tu as gardé le signe + en isolant <i>y</i> dans <i>z</i> = <i>y</i> + ${co(T.SM1.p)}<i>x</i> + ${T.SM1.q}.`, `Isole y(x) à partir de z(x) = y(x) + ${co(T.SM1.p)}x + ${T.SM1.q}.`],
            [`Ce<sup>${T.SM1.a}x</sup> − ${co(T.SM1.p)}x + ${T.SM1.q}`, false, `Tu as mal distribué le signe moins : −(${co(T.SM1.p)}<i>x</i> + ${T.SM1.q}) = −${co(T.SM1.p)}<i>x</i> − ${T.SM1.q}, pas −${co(T.SM1.p)}<i>x</i> + ${T.SM1.q}.`, `Développe −(${co(T.SM1.p)}x + ${T.SM1.q}).`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }],
        },
      },
      {
        cle: "sm-changement", beat: 6, scene: "ed", set: Z("sm2"), d: 1, sujet: "second membre constant au 2nd ordre (SM)",
        text: ["Filière SM. En PC et SVT, ce n’est pas à ton programme.", `Pour <i>y</i>″ − 3<i>y</i>′ + 2<i>y</i> = ${T.SM2.rhs}, une constante <i>k</i> vérifie 2<i>k</i> = ${T.SM2.rhs}, soit <i>k</i> = ${T.SM2.k} ; puis <i>z</i> = <i>y</i> − ${T.SM2.k} vérifie <i>z</i>″ − 3<i>z</i>′ + 2<i>z</i> = 0.`, { t: `Quelles sont les solutions <i>y</i>(${x_}) ?`, fort: true }],
        html: () => `<button type="button" class="lg-saut" data-aller="retour-cafe">Passer à la suite →</button>`,
        pari: {
          ...VF([
            [`Ae<sup>x</sup> + Be<sup>2x</sup> + ${T.SM2.k}`, true, `Oui : <i>z</i>(<i>x</i>) = <i>Ae</i><sup><i>x</i></sup> + <i>Be</i><sup>2<i>x</i></sup>, donc <i>y</i>(<i>x</i>) = <i>z</i>(<i>x</i>) + ${T.SM2.k}.`],
            [`Ae<sup>x</sup> + Be<sup>2x</sup> + ${T.SM2.rhs}`, false, `Tu as recopié le second membre ${T.SM2.rhs} au lieu de la constante solution <i>k</i> = ${T.SM2.k}.`, `Quelle constante k vérifie 2k = ${T.SM2.rhs} ?`],
            [`Ae<sup>x</sup> + Be<sup>2x</sup>`, false, `Tu as donné <i>z</i> au lieu de <i>y</i> : de <i>z</i> = <i>y</i> − ${T.SM2.k}, on tire <i>y</i> = <i>z</i> + ${T.SM2.k}.`, `Isole y dans z = y − ${T.SM2.k}.`],
          ]),
          reveal: [{ p: { asy: 1 }, d: 600 }, { p: { cb: 1 }, d: 1100 }],
        },
      },

      /* ===== 7. retour à l'énigme ===== */
      {
        cle: "retour-cafe", beat: 7, scene: "ed", set: Z("cafe", { cb: 1, asy: 1, pt: 4 }), d: 1, sujet: "fermeture de l’énigme du café",
        text: () => {
          const r = ctx.rep("cafe-pari");
          const mem = r === 0 ? "Tu avais parié que le refroidissement ralentit vers 20 °C sans l’atteindre." : r === 1 ? "Tu avais parié sur une chute à rythme constant jusqu’à 20 °C." : r === 2 ? "Tu avais parié que le café descendrait jusqu’à 0 °C." : "Reprenons la tasse de café de l’énigme.";
          return [mem, `La loi de Newton donne <i>T</i>′(<i>t</i>) = −0,1(<i>T</i>(<i>t</i>) − ${ent(T.CAFE.ta)}), avec <i>T</i>(0) = ${ent(T.CAFE.t0)} °C (<i>t</i> en minutes, <i>k</i> = 0,1 min⁻¹).`];
        },
        deriv: [
          { tex: `T'(t)=-0{,}1\\,T(t)+${ent(T.CAFE_B)}`, alt: `T′(t) = −0,1 T(t) + ${ent(T.CAFE_B)}`, r: "On développe pour lire a = −0,1 et b = 2." },
          { tex: `T(t)=Ce^{-0{,}1t}+${ent(T.CAFE.ta)}`, alt: `T(t) = C e^{−0,1t} + ${ent(T.CAFE.ta)}`, r: `Palier −b/a = −2/(−0,1) = ${ent(T.CAFE.ta)} °C.` },
        ],
        pari: {
          label: `Avec T(0) = ${ent(T.CAFE.t0)} °C, quelle est l’expression de T(t)${NNB}?`,
          ...VF([
            [`${ent(T.CAFE_C)}e<sup>−0,1t</sup> + ${ent(T.CAFE.ta)}`, true, `Oui : <i>C</i> + ${ent(T.CAFE.ta)} = ${ent(T.CAFE.t0)} donne <i>C</i> = ${ent(T.CAFE_C)}. On retrouve <i>T</i>(5) ≈ ${fr(T.T5, 1)} °C, <i>T</i>(10) ≈ ${fr(T.T10, 1)} °C et <i>T</i>(20) ≈ ${fr(T.T20, 1)} °C.`],
            [`${ent(T.CAFE.t0)}e<sup>−0,1t</sup> + ${ent(T.CAFE.ta)}`, false, `Avec <i>C</i> = ${ent(T.CAFE.t0)}, <i>T</i>(0) vaudrait ${ent(T.CAFE.t0 + T.CAFE.ta)} °C. Résous <i>C</i> + ${ent(T.CAFE.ta)} = ${ent(T.CAFE.t0)}.`, `Que vaut C + ${ent(T.CAFE.ta)} quand T(0) = ${ent(T.CAFE.t0)} ?`],
            [`${ent(T.CAFE.t0 + T.CAFE.ta)}e<sup>−0,1t</sup> + ${ent(T.CAFE.ta)}`, false, `Tu as additionné ${ent(T.CAFE.t0)} et ${ent(T.CAFE.ta)} au lieu de retrancher ${ent(T.CAFE.ta)} dans <i>C</i> + ${ent(T.CAFE.ta)} = ${ent(T.CAFE.t0)}.`, `Pour isoler C dans C + ${ent(T.CAFE.ta)} = ${ent(T.CAFE.t0)}, retranche ${ent(T.CAFE.ta)}.`],
          ]),
          apres: { html: "<b>La loi différentielle donne la famille ; la condition initiale fixe la courbe et prédit chaque mesure.</b>" },
        },
      },

      /* ===== 8. au bac ===== */
      {
        cle: "bac", beat: 8, scene: "ed", set: Z("bac22"), d: 1, sujet: "premier geste au bac (2nd ordre)",
        text: ["Bac Sciences expérimentales 2022, session normale (exercice 4, 2,5 points).", { t: "Pour la question 2 a), quel est le premier geste ?", fort: true }],
        html: () => ENONCE([
          `On considère la fonction h définie sur ℝ par ${M("h(x)=(x+1)e^x", "h(x) = (x + 1)e^x")}`,
          `2. a) (0,5) Résoudre l’équation différentielle ${M("(E):y''-2y'+y=0", "(E) : y″ − 2y′ + y = 0")}`,
          "b) (0,5) Montrer que la fonction h est la solution de (E) qui vérifie les conditions h(0) = 1 et h′(0) = 2",
        ]),
        pari: {
          ...VF([
            ["écrire l’équation caractéristique r² − 2r + 1 = 0", true, "Oui : on identifie <i>a</i> = −2 et <i>b</i> = 1, puis on résout le trinôme <i>r</i>² − 2<i>r</i> + 1 = 0."],
            ["écrire l’équation caractéristique r² + 2r + 1 = 0", false, "Les coefficients de (E) sont <i>a</i> = −2 et <i>b</i> = 1 : l’équation caractéristique est <i>r</i>² − 2<i>r</i> + 1 = 0, le signe de <i>a</i> se conserve.", "Quel est le coefficient de y′ dans (E) ?"],
            ["chercher une solution constante y = k", false, "Une constante vérifie <i>y</i>′ = <i>y</i>″ = 0, donc <i>k</i> = 0 : on ne trouve que la solution nulle, pas toutes les solutions de (E).", "Que donne y = k dans y″ − 2y′ + y = 0 ?"],
          ]),
          apres: { html: "(<i>r</i> − 1)² = 0 : discriminant nul, racine double <i>r</i><sub>0</sub> = 1." },
        },
      },
      {
        cle: "bac-calc", beat: 8, scene: "ed", set: Z("bac22"), sujet: "racine double et conditions au bac",
        text: ["On déroule la rédaction des questions 2 a) et 2 b)."],
        deriv: [
          { tex: "r^2-2r+1=(r-1)^2=0", alt: "r² − 2r + 1 = (r − 1)² = 0", r: "Racine double r<sub>0</sub> = 1 (question 2 a, 0,5 pt)." },
          { tex: "\\implies y(x)=(Ax+B)e^x", alt: "⇒ y(x) = (Ax + B)e^x", r: "Cas Δ = 0 : forme générale." },
        ],
        html: () => ENONCE(["2. b) (0,5) Montrer que la fonction h est la solution de (E) qui vérifie les conditions h(0) = 1 et h′(0) = 2"]),
        pari: {
          label: `En dérivant y(x) = (Ax + B)e<sup>x</sup>, quel système traduisent y(0) = 1 et y′(0) = 2${NNB}?`,
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { pt: 1 }, d: 600 }],
          ...VF([
            ["B = 1 et A + B = 2", true, `Oui : <i>y</i>′(<i>x</i>) = (<i>Ax</i> + <i>A</i> + <i>B</i>)e<sup><i>x</i></sup> donne <i>y</i>′(0) = <i>A</i> + <i>B</i>. On obtient <i>B</i> = ${T.BAC22.B} et <i>A</i> = ${T.BAC22.A}, soit <i>h</i>(<i>x</i>) = (<i>x</i> + 1)e<sup><i>x</i></sup>. Barème imprimé : 0,5 + 0,5 pt.`],
            ["B = 1 et A = 2", false, "En dérivant le produit (<i>Ax</i> + <i>B</i>)e<sup><i>x</i></sup>, le terme (<i>Ax</i> + <i>B</i>)e<sup><i>x</i></sup> en 0 ajoute +<i>B</i> à <i>A</i>.", "Applique (uv)′ = u′v + uv′ à (Ax + B)e<sup>x</sup> en x = 0."],
            ["B = 2 et A + B = 1", false, "Tu as échangé les valeurs des deux conditions : <i>y</i>(0) = (<i>A</i> × 0 + <i>B</i>)e⁰ = <i>B</i> doit valoir 1, et <i>y</i>′(0) = <i>A</i> + <i>B</i> doit valoir 2.", "Quelle valeur est imposée à y(0), et laquelle à y′(0) ?"],
          ]),
          apres: { tex: [["B=1\\text{ et }A=1 \\implies h(x)=(x+1)e^x", "B = 1 et A = 1 ⇒ h(x) = (x + 1)e^x"]] },
        },
      },
      {
        cle: "bac-2", beat: 8, scene: "ed", set: Z("bac2"), d: 1, sujet: "exercice type bac (Δ < 0)",
        text: ["Variation type bac (barème indicatif, cas Δ &lt; 0). À toi de compléter la résolution."],
        html: () => ENONCE([
          `1. (0,5 indicatif) Résoudre l’équation différentielle ${M(`(E'):y''${sgT(T.BAC2.a)}${Math.abs(T.BAC2.a)}y'+${T.BAC2.b}y=0`, `(E′) : y″ ${sgA(T.BAC2.a)} ${Math.abs(T.BAC2.a)}y′ + ${T.BAC2.b}y = 0`)}`,
          `2. (0,5 indicatif) Déterminer la solution g qui vérifie g(0) = ${T.BAC2.y0} et g′(0) = ${T.BAC2.yp0}.`,
        ]),
        pari: {
          label: `Quelles sont les solutions générales de (E′)${NNB}?`,
          ...VF([
            [`e<sup>${ex(T.BAC2.alpha)}</sup>(A cos ${T.BAC2.beta}x + B sin ${T.BAC2.beta}x)`, true, `Oui : Δ = ${T.BAC2.a ** 2} − ${4 * T.BAC2.b} = ${ent(T.BAC2.delta)}, racines <i>r</i> = (${-T.BAC2.a} ± ${T.BAC2.rd}<i>i</i>)/2 = ${T.BAC2.alpha} ± ${T.BAC2.beta}<i>i</i>, d’où α = ${T.BAC2.alpha} et β = ${T.BAC2.beta}.`],
            [`e<sup>${ex(-T.BAC2.alpha)}</sup>(A cos ${T.BAC2.beta}x + B sin ${T.BAC2.beta}x)`, false, `Attention au signe : pour <i>r</i>² ${sgA(T.BAC2.a)} ${Math.abs(T.BAC2.a)}<i>r</i> + ${T.BAC2.b} = 0, α = −<i>a</i>/2 = +${-T.BAC2.a}/2 = +${T.BAC2.alpha}, pas −${T.BAC2.alpha}.`, `Que vaut −(${ent(T.BAC2.a)})/2 pour les racines de r² ${sgA(T.BAC2.a)} ${Math.abs(T.BAC2.a)}r + ${T.BAC2.b} = 0 ?`],
            [`A cos ${T.BAC2.beta}x + B sin ${T.BAC2.beta}x`, false, `Tu as oublié le facteur e<sup>α<i>x</i></sup> = e<sup>${T.BAC2.alpha}<i>x</i></sup> venu du terme ${ent(T.BAC2.a)}<i>y</i>′.`, `La partie réelle α = ${T.BAC2.alpha} est-elle nulle ?`],
          ]),
          apres: { html: `Racines complexes ${T.BAC2.alpha} ± ${T.BAC2.beta}<i>i</i> : <i>y</i>(<i>x</i>) = e<sup>${T.BAC2.alpha}<i>x</i></sup>(<i>A</i> cos ${T.BAC2.beta}<i>x</i> + <i>B</i> sin ${T.BAC2.beta}<i>x</i>), <i>A</i>, <i>B</i> ∈ ℝ.` },
        },
      },
      {
        cle: "bac-2-ci", beat: 8, scene: "ed", set: Z("bac2", { pt: 1 }), sujet: "constantes sur Δ < 0",
        text: [`On a <i>g</i>(${x_}) = e<sup>${T.BAC2.alpha}${x_}</sup>(<i>A</i> cos ${T.BAC2.beta}${x_} + <i>B</i> sin ${T.BAC2.beta}${x_}). Pour <i>g</i>(0) = ${T.BAC2.y0} et <i>g</i>′(0) = ${T.BAC2.yp0}, on utilise <i>A</i> = <i>g</i>(0) et <i>g</i>′(0) = ${T.BAC2.alpha}<i>A</i> + ${T.BAC2.beta}<i>B</i>.`],
        html: () => ENONCE([`2. (0,5 indicatif) Déterminer la solution g qui vérifie g(0) = ${T.BAC2.y0} et g′(0) = ${T.BAC2.yp0}.`]),
        pari: {
          label: `Que valent A et B${NNB}?`,
          reveal: [{ p: { cb: 1 }, d: 1200 }],
          ...VF([
            [`A = ${T.BAC2.A} et B = ${T.BAC2.B}`, true, `Oui : <i>A</i> = ${T.BAC2.A} et ${T.BAC2.alpha} × ${T.BAC2.A} + ${T.BAC2.beta}<i>B</i> = ${T.BAC2.yp0} donne ${T.BAC2.beta}<i>B</i> = ${T.BAC2.beta * T.BAC2.B}, soit <i>B</i> = ${T.BAC2.B} : <i>g</i>(<i>x</i>) = e<sup>${T.BAC2.alpha}<i>x</i></sup>(${co(T.BAC2.A)} cos ${T.BAC2.beta}<i>x</i> + ${co(T.BAC2.B)} sin ${T.BAC2.beta}<i>x</i>).`],
            [`A = ${T.BAC2.A} et B = ${fracTxt(T.BAC2.B_SansAlpha)}`, false, `Tu as divisé <i>g</i>′(0) = ${T.BAC2.yp0} par ${T.BAC2.beta} sans retrancher ${T.BAC2.alpha}<i>A</i> = ${T.BAC2.alpha * T.BAC2.A}.`, `Dans ${T.BAC2.alpha}A + ${T.BAC2.beta}B = ${T.BAC2.yp0} avec A = ${T.BAC2.A}, retranche d’abord ${T.BAC2.alpha * T.BAC2.A}.`],
            [`A = ${T.BAC2.A} et B = ${fracTxt(T.BAC2.B_Sgn)}`, false, `Tu as ajouté ${T.BAC2.alpha * T.BAC2.A} à ${T.BAC2.yp0} au lieu de le retrancher : ${T.BAC2.beta}<i>B</i> = ${T.BAC2.yp0} − ${T.BAC2.alpha * T.BAC2.A} = ${T.BAC2.beta * T.BAC2.B}.`, `Isole ${T.BAC2.beta}B dans ${T.BAC2.alpha * T.BAC2.A} + ${T.BAC2.beta}B = ${T.BAC2.yp0}.`],
          ]),
          apres: { tex: [[`g(x)=e^{${T.BAC2.alpha}x}(${co(T.BAC2.A)}\\cos ${T.BAC2.beta}x+${co(T.BAC2.B)}\\sin ${T.BAC2.beta}x)`, `g(x) = e^{${T.BAC2.alpha}x}(${co(T.BAC2.A)} cos ${T.BAC2.beta}x + ${co(T.BAC2.B)} sin ${T.BAC2.beta}x)`]] },
        },
      },
      {
        cle: "bac-redige", beat: 8, scene: "ed", set: Z("bille", { cb: 1 }), d: 1, sujet: "rédiger « vérifier que cette fonction est solution »",
        text: ["Une autre épreuve, sans aide : Physique et chimie, Sciences physiques 2012, session normale, exercice de mécanique.", "Une bille tombe, sans vitesse initiale, dans un liquide visqueux ; <i>v</i><sub>G</sub> est sa vitesse. On a trouvé à la question 1 l’équation du mouvement, où <i>A</i> > 0 et <i>B</i> sont des constantes."],
        tex: [["\\dfrac{dv_G}{dt}+A.v_G=B", "dv_G/dt + A.v_G = B"]],
        html: () => ENONCE([
          `2- (0,75) Vérifier que l’expression ${M("v_G(t)=\\dfrac{B}{A}\\,.\\,\\left(1-e^{-\\frac{t}{\\tau}}\\right)", "v_G(t) = (B/A).(1 − e^{−t/τ})")} est solution de l’équation différentielle, où ${M("\\tau=\\dfrac{1}{A}", "τ = 1/A")} est le temps caractéristique du mouvement.`,
        ]),
        redige: {
          sur: 0.75, p: { asy: 1 }, consigne: "Prends une feuille et rédige la vérification. Ensuite, on compare.",
          indices: ["Vérifier, ce n’est pas résoudre : calcule la dérivée de <i>v</i><sub>G</sub>, puis remplace dans le membre de gauche.", `La dérivée de e<sup>−<i>t</i>/τ</sup> contient un facteur ${M("{-\\frac{1}{\\tau}}", "−1/τ")} : attention aux deux signes −. Remplace ensuite 1/τ par <i>A</i>.`],
          lignes: [
            { t: `J’ai dérivé : ${M("\\dfrac{dv_G}{dt}=\\dfrac{B}{A}\\times\\dfrac{1}{\\tau}\\,e^{-\\frac{t}{\\tau}}", "dv_G/dt = (B/A) × (1/τ) e^{−t/τ}")}.`, p: 0.25 },
            { t: `J’ai remplacé 1/τ par <i>A</i> : ${M("{\\dfrac{dv_G}{dt}=B\\,e^{-\\frac{t}{\\tau}}.}", "dv_G/dt = B e^{−t/τ}.")}`, p: 0.125 },
            { t: `J’ai calculé l’autre terme : ${M("{A.v_G=B-B\\,e^{-\\frac{t}{\\tau}}.}", "A.v_G = B − B e^{−t/τ}.")}`, p: 0.25 },
            { t: `J’ai additionné et conclu : ${M("\\dfrac{dv_G}{dt}+A.v_G=B", "dv_G/dt + A.v_G = B")} à tout instant, donc l’expression est solution.`, p: 0.125 },
          ],
          note: `Tu as résolu ${I("y")}′ = −${I("A")}${I("y")} + ${I("B")}, puis trouvé la constante avec <i>v</i><sub>G</sub>(0) = 0 ? C’est juste aussi : compte tous les points. Le sujet compte 0,75 point ; le partage ligne par ligne est le nôtre.`,
        },
      },

      /* ===== 9. bilan ===== */
      {
        cle: "q1", beat: 9, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "palier −b/a",
        text: ["Trois copies d’élèves, pour finir. La première : un premier ordre avec second membre.", { t: "Que penses-tu de cette copie ?", fort: true }],
        pari: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1400 }],
          ...VF([
            [`le palier vaut +${ent(T.Q1.palier)} : la solution est Ce<sup>${ent(T.Q1.a)}x</sup> + ${ent(T.Q1.palier)}`, true, `Oui : on ne recopie jamais <i>b</i> = ${ent(T.Q1.b)} ; le palier vaut −${ent(T.Q1.b)}/(${ent(T.Q1.a)}) = +${ent(T.Q1.palier)}.`],
            [`aucune erreur : la solution reste Ce<sup>${ent(T.Q1.a)}x</sup> + ${ent(T.Q1.b)}`, false, `Si <i>y</i> = ${ent(T.Q1.b)}, alors ${ent(T.Q1.a)} × ${ent(T.Q1.b)} + ${ent(T.Q1.b)} = ${ent(T.Q1.a * T.Q1.b + T.Q1.b)} ≠ 0 : ${ent(T.Q1.b)} n’est pas solution.`, `Remplace y = ${ent(T.Q1.b)} dans y′ = ${ent(T.Q1.a)}y + ${ent(T.Q1.b)} : l’égalité tient-elle ?`],
            [`le palier vaut −${ent(T.Q1.palier)} : la solution est Ce<sup>${ent(T.Q1.a)}x</sup> − ${ent(T.Q1.palier)}`, false, `Attention au signe moins : −<i>b</i>/<i>a</i> = −${ent(T.Q1.b)}/(${ent(T.Q1.a)}) = +${ent(T.Q1.palier)}.`, `Quel est le signe de −${ent(T.Q1.b)}/(${ent(T.Q1.a)}) ?`],
          ]),
        },
      },
      {
        cle: "q2", beat: 9, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "racine double au 2nd ordre",
        text: ["Deuxième copie : une équation du second ordre à racine double.", { t: "Que penses-tu de cette copie ?", fort: true }],
        pari: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1400 }],
          ...VF([
            [`il manque le facteur x : (Ax + B)e<sup>${ex(T.Q2.r0)}</sup>`, true, "Oui : une équation d’ordre 2 demande deux constantes, apportées par le facteur <i>x</i> quand Δ = 0."],
            [`aucune erreur : la solution reste Ce<sup>${ex(T.Q2.r0)}</sup>`, false, `<i>C</i>e<sup>${exH(T.Q2.r0)}</sup> n’a qu’une constante et manque toutes les solutions en <i>x</i>e<sup>${exH(T.Q2.r0)}</sup>.`, "Combien de constantes libres a une équation du second ordre ?"],
            [`il manque la racine +${-T.Q2.r0} : Ae<sup>${ex(-T.Q2.r0)}</sup> + Be<sup>${ex(T.Q2.r0)}</sup>`, false, `<i>r</i>² + ${T.Q2.a}<i>r</i> + ${T.Q2.b} = (<i>r</i> + ${-T.Q2.r0})² a une seule racine double ${ent(T.Q2.r0)}, pas +${-T.Q2.r0}.`, `${-T.Q2.r0} est-il racine de r² + ${T.Q2.a}r + ${T.Q2.b} = 0 ?`],
          ]),
        },
      },
      {
        cle: "q3", beat: 9, scene: "quiz", set: { qi: 3, rv: 0 }, sujet: "facteur e^{αx} pour Δ < 0",
        text: ["Troisième copie : des racines complexes conjuguées.", { t: "Que penses-tu de cette copie ?", fort: true }],
        pari: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1400 }],
          ...VF([
            [`il manque e<sup>${ex(T.Q3.alpha)}</sup> : e<sup>${ex(T.Q3.alpha)}</sup>(A cos ${T.Q3.beta}x + B sin ${T.Q3.beta}x)`, true, `Oui : la partie réelle α = ${ent(T.Q3.alpha)} porte le facteur e<sup>${exH(T.Q3.alpha)}</sup> devant <i>A</i> cos ${T.Q3.beta}<i>x</i> + <i>B</i> sin ${T.Q3.beta}<i>x</i>.`],
            [`aucune erreur : la solution reste A cos ${T.Q3.beta}x + B sin ${T.Q3.beta}x`, false, `Sans e<sup>${exH(T.Q3.alpha)}</sup>, on résout <i>y</i>″ + ${T.Q3.beta ** 2}<i>y</i> = 0 (α = 0), pas une équation avec α = ${ent(T.Q3.alpha)}.`, `Où passe la partie réelle α = ${ent(T.Q3.alpha)} de ${ent(T.Q3.alpha)} ± ${T.Q3.beta}i ?`],
            [`il faut garder e<sup>(${ent(T.Q3.alpha)}+${T.Q3.beta}i)x</sup> sans cos ni sin`, false, `e<sup>(${ent(T.Q3.alpha)} + ${T.Q3.beta}<i>i</i>)<i>x</i></sup> prend des valeurs complexes : les solutions réelles s’écrivent avec cos et sin.`, `La fonction e<sup>(${ent(T.Q3.alpha)}+${T.Q3.beta}i)x</sup> est-elle à valeurs réelles ?`],
          ]),
        },
      },
      {
        cle: "fin", beat: 9, scene: "end", set: { n: 0 }, seq: [{ p: { n: 6 }, d: 3200, w: 300 }],
        text: ["Fin de la leçon « Équations différentielles »."], html: () => profileHTML(),
      },
    ];

    // espaces insécables autour des signes (= + − × ± ≠ ≈ ∈ ⇒ ⟺ < >), avant « °C », et entre ′ et ( : une formule courte ne se coupe pas en fin de ligne
    const insec = (s) => (typeof s === "string" ? s.replace(/ (&lt;|&gt;|>|=|\+|−|×|±|≠|≈|∈|⇒|⟺) /g, "\u00a0$1\u00a0").replace(/ °C/g, "\u00a0°C").replace(/′\(/g, "′\u2060(") : s);
    const insecT = (v) => (typeof v === "function" ? () => insecT(v()) : Array.isArray(v) ? v.map(insecT) : v && typeof v === "object" && "t" in v ? { ...v, t: insec(v.t) } : insec(v));
    // les variables des options et des libellés en italique, comme dans l'énoncé et les rétroactions : une suite de lettres
    // faite de variables seules (x, y, A, B, C, k, r, t, T, E, R, i) et de e (l'exponentielle, qui reste romain) est un
    // calcul ; « et » est un mot ; un mot, un nom d'unité (°C) et ce qui est déjà dans une balise <i> ne bougent pas.
    const MOT_VAR = new Set(["et", "ex"]);
    const iv = (str) => {
      if (typeof str !== "string") return str;
      let prof = 0;
      return str.split(/(<[^>]+>|&[a-z]+;)/).map((seg) => {
        if (seg[0] === "<") { if (/^<i[ >]/.test(seg)) prof++; else if (seg === "</i>") prof--; return seg; }
        if (seg[0] === "&" || prof > 0) return seg;
        return seg.replace(/(°?)([A-Za-zÀ-ÿ]+)/g, (m, deg, run) => {
          if (deg || MOT_VAR.has(run) || !/^[ABCERTkrtxyzie]+$/.test(run)) return m;
          return [...run].map((c) => (c === "e" ? c : `<i>${c}</i>`)).join("");
        });
      }).join("").replace(/<\/i><i>/g, "");
    };
    STEPS.forEach((st) => {
      st.text = insecT(st.text);
      const P = st.pari || st.verifie;
      if (P && P.label) P.label = iv(P.label);
      if (P) P.opts.forEach((o) => { o.t = insec(iv(o.t)); o.fb = insec(o.fb); if (o.indice) o.indice = insec(o.indice); });
      (st.deriv || []).forEach((x) => { x.r = insec(x.r); });
      if (P && P.apres && P.apres.html) P.apres.html = insec(P.apres.html);
      if (typeof st.html === "function") { const h = st.html; st.html = () => insec(h()); }
    });

    const mots = {
      "champ-pentes": { t: "champ des pentes", d: "En chaque point (<i>x</i> ; <i>y</i>), on trace un petit segment de pente <i>y</i>′ donnée par l’équation différentielle : toute courbe solution reste tangente à ces segments." },
      "eq-diff": { t: "équation différentielle", d: "Équation dont l’inconnue est une fonction <i>y</i> et qui relie <i>y</i> à ses dérivées <i>y</i>′, <i>y</i>″…" },
      "condition-initiale": { t: "condition initiale", d: "Valeur imposée en un point (par exemple <i>y</i>(0) = <i>y</i><sub>0</sub>, et <i>y</i>′(0) = <i>v</i><sub>0</sub> au 2ⁿᵈ ordre) qui sélectionne une unique courbe dans la famille des solutions." },
      "eq-carac": { t: "équation caractéristique", d: "Pour <i>y</i>″ + <i>ay</i>′ + <i>by</i> = 0, le trinôme <i>r</i>² + <i>ar</i> + <i>b</i> = 0 obtenu en testant <i>y</i>(<i>x</i>) = e<sup><i>rx</i></sup>." },
    };
    Object.values(mots).forEach((m) => { m.d = insec(m.d); });

    function profileHTML() {
      const Q = [
        ["q1", "palier −b/a de y′ = ay + b", "exercice 2"],
        ["q2", "racine double (Ax + B)e<sup>r<sub>0</sub>x</sup>", "exercice 4"],
        ["q3", "facteur e<sup>αx</sup> pour Δ < 0", "exercice 4"],
      ];
      const res = Q.map(([k]) => ctx.juste(k));
      // les questions notées : celles qui ont une option juste, qu'elles soient déclarées `verifie` ou `pari` (comme ctx.juste)
      const { phrase } = ctx.bilan();
      const r = (k) => ctx.rep(k), paris = [];
      if (r("cafe-pari") != null) paris.push(r("cafe-pari") === 0 ? "tu avais prévu le refroidissement vers 20 °C" : "le refroidissement exponentiel t’a surpris");
      if (r("palier-pari") != null) paris.push(r("palier-pari") === 0 ? "tu avais trouvé le palier −b/a" : "le palier −b/a t’a surpris");
      if (r("delta-nul-pari") != null) paris.push(r("delta-nul-pari") === 0 ? "tu savais qu’une seule constante ne suffit pas" : "le facteur x de la racine double t’a surpris");
      const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
      const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${Q[i][1]} : ${Q[i][2]}</li>`).join("")
        + "<li>· équation y′ = ay et condition initiale : exercice 1</li>"
        + "<li>· oscillateur y″ + ω²y = 0 : exercice 3</li>"
        + "<li>· pont avec la physique (RC, RL, refroidissement) : exercice 5</li>"
        + "<li>· changement de fonction (filière SM seulement) : exercice 6</li>";
      const tel = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches;
      return ty(`${tel ? acquisHTML() : ""}<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/equations-differentielles/exercices">Faire les exercices →</a>`
        + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
    }

    S.y0Ok = false; S.y0Montre = false; S.y0Essais = 0; S.y0Dispo = false;
    const resetS = () => { S.y0Ok = false; S.y0Montre = false; S.y0Essais = 0; S.y0Dispo = false; };
    let minuteur = null;
    let boucle = 0;
    const CTL = {
      y0: {
        html: () => `<div class="ctl"><label class="sl"><span>Départ <i>y</i>(0) = <output id="oy0"></output></span><input id="ry0" type="range" min="0" max="${T.CRANS_Y0.length - 1}" step="1" value="0"></label></div><p class="ctl-note" id="y0fb"></p><button type="button" class="ctl-btn alt${S.y0Dispo && !S.y0Ok && !S.y0Montre ? "" : " lg-cache"}" id="montre"${S.y0Montre || S.y0Ok ? " disabled hidden" : ""}>Montre-moi</button>`,
        init() {
          const sc = scenes.ed, ry = $("#ry0"), bt = $("#montre");
          const idx = () => T.CRANS_Y0.reduce((m, v, i) => (Math.abs(v - sc.p.y0) < Math.abs(T.CRANS_Y0[m] - sc.p.y0) ? i : m), 0);
          const dispo = () => { if (S.y0Ok || S.y0Montre) return; S.y0Dispo = true; const b = $("#montre"); if (b) b.classList.remove("lg-cache"); };
          const pose = (i) => { sc.p.y0 = T.CRANS_Y0[i]; sc.p.cur = 1; sc.p.field = 1; sc.render(); };
          const sync = () => {
            if (!$("#oy0")) return;
            const i = idx(), y0 = T.CRANS_Y0[i];
            ry.value = i;
            $("#oy0").textContent = ent(y0);
            if (y0 >= T.Y0_FIN && !S.y0Ok && !S.y0Montre) { S.y0Ok = true; bt.disabled = true; bt.hidden = true; ctx.majNav(); }
            $("#y0fb").innerHTML = ty(y0 >= T.Y0_FIN
              ? `Quel que soit le départ, la courbe suit les pentes vers le palier <i>y</i> = ${ent(T.CHAMP.palier)} sans jamais le traverser.`
              : "Fais glisser le point de départ y(0) vers la droite. Que fait la courbe quand y(0) atteint 4, puis le dépasse ?");
          };
          ry.addEventListener("input", () => { ctx.stop(); pose(+ry.value); sync(); });
          ry.addEventListener("change", () => { if (S.y0Ok || S.y0Montre) return; S.y0Essais++; if (S.y0Essais >= 2) dispo(); });
          bt.addEventListener("click", () => {
            if (S.y0Ok || S.y0Montre) return;
            S.y0Montre = true; bt.disabled = true; bt.hidden = true; ctx.majNav(); ctx.stop();
            const mon = ++boucle;
            (async () => {
              for (let i = idx(); i < T.CRANS_Y0.length; i++) {
                if (mon !== boucle || !$("#ry0")) return;
                pose(i); sync(); await ctx.wait(550);
              }
              sync();
            })();
          });
          pose(idx()); sync();
          hooks.frame = sync;
          clearTimeout(minuteur);
          minuteur = setTimeout(() => { const st = ctx.etape(); if (st && st.cle === "champ-curseur") dispo(); }, 20000);
        },
      },
    };

    // « Passer à la suite » (PC et SVT) : saute aux étapes communes
    const surClic = (e) => {
      const b = e.target.closest && e.target.closest("[data-aller]");
      if (!b || !root.contains(b)) return;
      const i = STEPS.findIndex((s) => s.cle === b.dataset.aller);
      if (i >= 0) ctx.aller(i);
    };
    root.addEventListener("click", surClic);

    return {
      BEATS, STEPS, CTL, mots, profileHTML, autrement: AUTREMENT,
      reset() { resetS(); },
      plain: (s) => s.replace(/\+∞/g, " plus l’infini").replace(/−∞/g, " moins l’infini").replace(/≤/g, " inférieur ou égal à ").replace(/≥/g, " supérieur ou égal à ").replace(/≠/g, " différent de "),
      demonter() { boucle++; clearTimeout(minuteur); root.removeEventListener("click", surClic); },
    };
  });
}
