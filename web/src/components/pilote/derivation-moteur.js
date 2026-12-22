/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Dérivation et étude de fonctions », partie A du chapitre « dérivation et étude de fonctions »
 * (format v3). Plan d'auteur : docs/refonte/specs/derivation.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Dix parties : ce qu'il faut savoir, l'énigme (la bille sur la rampe, sécante qui pivote vers la
 * tangente), nombre dérivé et tangente (point anguleux, demi-tangente verticale), règles et composée,
 * signe de f′ et variations (pause et rappel à l'étape 16, réunion, signe par tableau et courbe),
 * concavité et extremum (inflexion, boîte optimale), branches infinies (et Fermat vers 1636), retour à
 * l'énigme, deux extraits du bac (2021 N et 2020 N), bilan.
 *
 * La partie B (fonction réciproque, puis Rolle et accroissements finis en SM) est annoncée à la fin.
 * Les scènes vivent dans derivation-scenes-{a,c}.js, les nombres dans derivation-outils.js ; le lecteur
 * commun est noyau.js. Aucune valeur calculée n'est tapée à la main ici.
 */
import { monterLecon } from "./noyau";
import * as T from "./derivation-outils";
import { scenesA } from "./derivation-scenes-a";
import { scenesC } from "./derivation-scenes-c";

const { fr, ent, M, outilsScene, fracTxt, fracTex } = T;
const NNB = "\u00a0";

export function monterPilote(root) {
  return monterLecon(root, (ctx) => {
    const { scenes, hooks, S } = ctx;
    const $ = ctx.$;
    const O = outilsScene(ctx);
    const { ty } = O;

    const PIEGES = [
      {
        tag: "vers 1636 : Fermat cherche un maximum",
        big: `*x*(${T.FERMAT.a} − *x*) ≈ (*x* + *e*)(${T.FERMAT.a} − *x* − *e*)`,
        lignes: [
          `différence : *e*(${T.FERMAT.a} − 2*x* − *e*)`,
          `divisée par *e* : ${T.FERMAT.a} − 2*x* − *e*`,
          `puis *e* = 0 : ${T.FERMAT.a} − 2*x* = 0, donc *x* = ${T.FERMAT.x}`,
          `c’est la condition *f*′(*x*) = ${T.FERMAT.a} − 2*x* = 0`,
        ],
      },
      {
        tag: "Copie 1 sur 3",
        big: `*f*(*x*) = (*x*^{2} + 1)^{${T.Q1.n}}, donc *f*′(*x*) = ${T.Q1.n}(*x*^{2} + 1)^{2}`,
        lignes: [
          `avec *u*(*x*) = *x*^{2} + 1, on a *u*′(*x*) = ${T.Q1.k}*x*`,
          `*f*′(*x*) = ${T.Q1.n} × ${T.Q1.k}*x* × (*x*^{2} + 1)^{2} = ${T.Q1.coef}*x*(*x*^{2} + 1)^{2}`,
        ],
      },
      {
        tag: "Copie 2 sur 3",
        big: `*f*′(${T.Q2.a}) = 0, donc *f* admet un extremum en ${T.Q2.a}`,
        lignes: [
          "contre-exemple : *g*(*x*) = *x*^{3} a *g*′(0) = 0 sans extremum",
          `il faut vérifier que *f*′ change de signe en ${T.Q2.a}`,
        ],
      },
      {
        tag: "Copie 3 sur 3",
        big: `lim_{*x*→+∞} *f*(*x*)/*x* = ${T.Q3.a}, donc *y* = ${T.Q3.a}*x* est asymptote`,
        lignes: [
          `il faut calculer lim_{*x*→+∞} (*f*(*x*) − ${T.Q3.a}*x*)`,
          "limite finie → asymptote oblique ; limite infinie → branche parabolique",
        ],
      },
    ];
    scenesA(ctx, O);
    scenesC(ctx, O, PIEGES);

    const BEATS = [
      { name: "Ce qu’il faut savoir", court: "Savoir" },
      { name: "L’énigme", court: "Énigme" },
      { name: "Nombre dérivé et tangente", court: "Tangente" },
      { name: "Règles et composée", court: "Règles" },
      { name: "Signe de f′ et variations", court: "Signe f′" },
      { name: "Concavité et extremum", court: "Concavité" },
      { name: "Branches infinies", court: "Branches" },
      { name: "Retour à l’énigme", court: "Retour" },
      { name: "Au bac", court: "Au bac" },
      { name: "Bilan", court: "Bilan" },
    ];
    const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
    const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
    const PARI_NOTE = "Pari noté. Regarde l’expérience.";
    const Z = (f, o = {}) => ({ f, cb: 0, gry: 1, sec: 0, h: 1, tan: 0, pt: 0, asy: 0, bd: 0, ecart: 0, lect: 0, cur: 0, note: 0, ...o });
    const I = (x) => `<i>${x}</i>`;
    const x_ = I("x");
    const fx_ = `<i>f</i>(${x_})`;
    const CF = "(<i>C</i><sub>f</sub>)";
    const E2 = "e<sup>x−2</sup>";
    const E2i = `e<sup>${x_}−2</sup>`;
    const ENONCE = (ls) => `<div class="lg-copie lg-sujet">${ls.map((l) => `<p>${l}</p>`).join("")}</div>`;
    const H_DEF = `8. On considère la fonction h définie sur ℝ par ${M("h(x)=\\begin{cases}x^3+3x&;\\ x\\le 0\\\\2x\\ln x-2x&;\\ x>0\\end{cases}", "h(x) = x³ + 3x ; x ≤ 0 et h(x) = 2x ln x − 2x ; x > 0")}`;
    const ADMIS_H = "La question 3 a) du même sujet établit lim (h(x) − h(0))/x = −∞ quand x → 0⁺ (leçon logarithme).";
    const ADMIS = (t) => `<div class="lg-admis"><p><b>Admis ici.</b> ${t}</p></div>`;

    const STEPS = [
      /* ===== 0. ce qu'il faut savoir ===== */
      {
        cle: "sav-test", beat: 0, scene: "savoir", set: { q: 1, qr: 0, r1: 0, r2: 0, r3: 0 }, sujet: "les dérivées usuelles",
        text: ["Avant l’énigme, un seul test sur la dérivation de 1ʳᵉ Bac.", { t: "Quelle est la dérivée de <i>x</i>³ ?", fort: true }],
        verifie: {
          ...VF([
            ["3x²", true, `Oui : pour <i>x</i>ⁿ, on descend l’exposant et on l’abaisse d’une unité : 3${x_}².`],
            ["x²", false, `Tu as abaissé l’exposant sans multiplier par 3. La dérivée de ${x_}ⁿ est <i>n</i>${x_}ⁿ⁻¹.`, `Quel facteur vient devant ${x_}² quand on dérive ${x_}³ ?`],
            ["3x³", false, `Tu as multiplié par 3 sans abaisser l’exposant. L’exposant 3 devient 3 − 1 = 2.`, `De combien diminue l’exposant quand on dérive ${x_}ⁿ ?`],
          ]),
          reveal: [{ p: { qr: 1 }, d: 600 }, { p: { r1: 1 }, d: 600, w: 200 }, { p: { r2: 1 }, d: 600, w: 250 }, { p: { r3: 1 }, d: 600, w: 250 }],
          apres: { html: "Ces dérivées usuelles et la formule de la pente servent dans toute la leçon." },
        },
      },

      /* ===== 1. l'énigme : la bille sur la rampe ===== */
      {
        cle: "bille", beat: 1, scene: "der", set: Z("bille", { gry: 0 }), d: 1, sujet: "la vitesse moyenne",
        text: [`Une bille roule sur une rampe. Au bout de <i>t</i> secondes, elle a parcouru <i>d</i>(<i>t</i>) = <i>t</i>² mètres.`, { t: `Entre <i>t</i> = ${T.BILLE.t0} s et <i>t</i> = ${T.BILLE.t1} s, sa vitesse moyenne vaut…`, fort: true }],
        pari: {
          ...VF([
            [`${ent(T.V_MOY)} m/s`, true, `Oui : elle parcourt ${ent(T.D1)} − ${ent(T.D0)} = ${ent(T.V_MOY)} m en ${T.BILLE.t1} − ${T.BILLE.t0} = 1 s, donc ${ent(T.V_MOY)} m/s.`],
            [`${ent(T.D0)} m/s`, false, `Tu as pris la distance <i>d</i>(${T.BILLE.t0}) = ${ent(T.D0)} m. Une vitesse moyenne divise la distance parcourue par la durée écoulée.`, `Quelle distance la bille parcourt-elle entre <i>t</i> = ${T.BILLE.t0} s et <i>t</i> = ${T.BILLE.t1} s ?`],
            [`${ent(T.D1)} m/s`, false, `Tu as pris <i>d</i>(${T.BILLE.t1}) = ${ent(T.D1)} m sans retrancher <i>d</i>(${T.BILLE.t0}) = ${ent(T.D0)} m. La variation vaut ${ent(T.D1)} − ${ent(T.D0)}.`, `Quelle était déjà la position de la bille à <i>t</i> = ${T.BILLE.t0} s ?`],
          ]),
          reveal: [{ p: { gry: 1 }, d: 600 }, { p: { cb: 1 }, d: 1200 }, { p: { pt: 1, sec: 1, h: 1 }, d: 600 }],
          apres: { tex: [[`v_m=\\dfrac{d(${T.BILLE.t1})-d(${T.BILLE.t0})}{${T.BILLE.t1}-${T.BILLE.t0}}=\\dfrac{${ent(T.D1)}-${ent(T.D0)}}{1}=${ent(T.V_MOY)}\\text{ m/s}`, `v_m = (${ent(T.D1)} − ${ent(T.D0)}) / 1 = ${ent(T.V_MOY)} m/s`]], html: "Sur le graphique, cette vitesse moyenne est la pente de la sécante." },
        },
      },
      {
        cle: "bille-pari", beat: 1, scene: "der", set: Z("bille", { cb: 1, pt: 1, sec: 1, h: 1 }), sujet: "la limite d’une vitesse moyenne",
        text: [`On mesure maintenant la vitesse moyenne entre ${T.BILLE.t0} s et ${T.BILLE.t0} + <i>h</i> s, avec une durée <i>h</i> de plus en plus petite.`, { t: `Quand la durée <i>h</i> tend vers 0, cette vitesse moyenne…`, fort: true }],
        pari: {
          ...BET([
            ["tend vers un nombre non nul", PARI_NOTE, 1],
            ["tend vers zéro", PARI_NOTE],
            ["n’a plus de sens à un instant", PARI_NOTE],
          ]),
          reveal: [{ p: { h: 0.01 }, d: 2400 }, { p: { lect: 1 }, d: 600 }],
          apres: { html: "La sécante pivote vers une droite fixe et sa pente se resserre autour d’un nombre précis." },
        },
      },
      {
        cle: "bille-curseur", beat: 1, scene: "der", set: Z("bille", { cb: 1, pt: 1, sec: 1, h: T.CRANS_H[0], cur: 1 }), d: 1, ctl: "h",
        need: () => !!(S.hOk || S.hMontre), needLabel: "Fais glisser la durée h d’abord", sujet: "sécante et tangente",
        text: [`Fais glisser la durée <i>h</i>, de ${ent(T.CRANS_H[0])} s jusqu’à ${fr(T.H_FIN, 3)} s.`, { t: `Deux questions restent ouvertes : comment prouver sans tableau que la limite vaut ${ent(T.V_INST)}, et comment trouver la vitesse à tout instant <i>t</i> ?`, fort: true }],
      },

      /* ===== 2. nombre dérivé et tangente ===== */
      {
        cle: "taux-def", beat: 2, scene: "der", set: Z("bille", { cb: 1, pt: 1, sec: 0, tan: 0 }), seq: [{ p: { tan: 1 }, d: 900, w: 300 }], sujet: "nombre dérivé et tangente",
        text: [`Le quotient (<i>f</i>(<i>a</i> + <i>h</i>) − <i>f</i>(<i>a</i>))/<i>h</i> est le [[taux-accroissement|taux d’accroissement]] de <i>f</i> entre <i>a</i> et <i>a</i> + <i>h</i>.`, `Quand il a une limite finie <i>L</i> lorsque <i>h</i> tend vers 0, <i>f</i> est [[derivable|dérivable]] en <i>a</i> et <i>f</i>′(<i>a</i>) = <i>L</i>.`, { t: "Le nombre dérivé f′(a) est la pente de la tangente au point d’abscisse a.", fort: true }],
        tex: [[`f'(a)=\\lim_{h\\to 0}\\dfrac{f(a+h)-f(a)}{h}=\\lim_{x\\to a}\\dfrac{f(x)-f(a)}{x-a}`, "f′(a) = lim (f(a+h) − f(a))/h = lim (f(x) − f(a))/(x − a)"]],
      },
      {
        cle: "tangente-eq", beat: 2, scene: "der", set: Z("tang", { cb: 1, pt: 1 }), d: 1, sujet: "équation de la tangente",
        text: [`La tangente passe par (<i>a</i> ; <i>f</i>(<i>a</i>)) et a pour pente <i>f</i>′(<i>a</i>) : son équation est <i>y</i> = <i>f</i>′(<i>a</i>)(${x_} − <i>a</i>) + <i>f</i>(<i>a</i>).`, { t: `Pour <i>f</i>(${T.TANG.a}) = ${ent(T.TANG.fa)} et <i>f</i>′(${T.TANG.a}) = ${ent(T.TANG.fpa)}, quelle est l’équation de la tangente en ${T.TANG.a} ?`, fort: true }],
        pari: {
          ...VF([
            [T.eqDroite(T.TANG.fpa, T.TANG.b), true, `Oui : <i>y</i> = ${ent(T.TANG.fpa)}(${x_} − ${T.TANG.a}) + ${ent(T.TANG.fa)} = ${ent(T.TANG.fpa)}${x_} − ${ent(T.TANG.fpa * T.TANG.a)} + ${ent(T.TANG.fa)} = ${T.eqDroite(T.TANG.fpa, T.TANG.b).slice(4)}.`],
            [T.eqDroite(T.TANG.fa, T.TANG.bSwap), false, `Tu as échangé <i>f</i>(${T.TANG.a}) et <i>f</i>′(${T.TANG.a}). La pente est <i>f</i>′(${T.TANG.a}) = ${ent(T.TANG.fpa)}, pas <i>f</i>(${T.TANG.a}).`, `Dans y = f′(a)(x − a) + f(a), quel nombre multiplie (x − ${T.TANG.a}) ?`],
            [T.eqDroite(T.TANG.fpa, T.TANG.bNoA), false, `Tu as écrit <i>f</i>′(${T.TANG.a})${x_} + <i>f</i>(${T.TANG.a}) en oubliant le facteur (${x_} − ${T.TANG.a}). Vérifie en ${x_} = ${T.TANG.a} : on doit retrouver ${ent(T.TANG.fa)}.`, `En remplaçant x par ${T.TANG.a}, ta droite passe-t-elle par (${T.TANG.a} ; ${ent(T.TANG.fa)}) ?`],
          ]),
          reveal: [{ p: { tan: 1 }, d: 900 }],
          apres: { tex: [[`T_{${T.TANG.a}}:\\ y=${ent(T.TANG.fpa)}(x-${T.TANG.a})+${ent(T.TANG.fa)}=${ent(T.TANG.fpa)}x-${ent(-T.TANG.b)}`, `T_${T.TANG.a} : y = ${ent(T.TANG.fpa)}(x − ${T.TANG.a}) + ${ent(T.TANG.fa)} = ${T.eqDroite(T.TANG.fpa, T.TANG.b).slice(4)}`]] },
        },
      },
      {
        cle: "anguleux", beat: 2, scene: "der", set: Z("abs", { pt: 1 }), d: 1, sujet: "continuité et dérivabilité",
        text: [`La fonction ${fx_} = |${x_} − ${T.ABS.a}| est continue au point ${T.ABS.a}, avec <i>f</i>(${T.ABS.a}) = 0.`, { t: `Au point d’abscisse ${T.ABS.a}, sa courbe admet…`, fort: true }],
        pari: {
          ...BET([
            ["deux demi-tangentes de pentes différentes", `Oui : pour ${x_} &gt; ${T.ABS.a}, la pente vaut +1 ; pour ${x_} &lt; ${T.ABS.a}, elle vaut −1. La courbe fait un point anguleux.`, 1],
            ["une tangente horizontale en ce point", `Le point (${T.ABS.a} ; 0) est bien un minimum, mais sans tangente unique : à gauche la pente vaut −1, à droite +1.`],
            ["une tangente de pente 1 en ce point", `Tu as oublié que |${x_} − ${T.ABS.a}| = −(${x_} − ${T.ABS.a}) pour ${x_} &lt; ${T.ABS.a} : à gauche, la pente vaut −1.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { tan: 1, note: 1 }, d: 700 }],
          apres: { tex: [[`f'_g(${T.ABS.a})=${ent(T.ABS.fg)}\\neq f'_d(${T.ABS.a})=${ent(T.ABS.fd)}`, `f′_g(${T.ABS.a}) = ${ent(T.ABS.fg)} ≠ f′_d(${T.ABS.a}) = ${ent(T.ABS.fd)}`]], html: "<b>Dérivable entraîne continue, mais continue n’entraîne pas dérivable.</b>" },
        },
      },
      {
        cle: "verticale", beat: 2, scene: "der", set: Z("rac"), d: 1, sujet: "demi-tangente verticale",
        text: [`Pour ${fx_} = √${x_}, définie sur [0, +∞[, on calcule le taux d’accroissement à droite en 0.`],
        deriv: [
          { tex: "\\dfrac{f(x)-f(0)}{x-0}=\\dfrac{\\sqrt{x}}{x}=\\dfrac{1}{\\sqrt{x}}", alt: "(f(x) − f(0))/x = √x / x = 1/√x", r: "Pour x > 0, on simplifie par √x." },
          { tex: "\\lim_{x\\to 0^{+}}\\dfrac{1}{\\sqrt{x}}=+\\infty", alt: "lim_{x→0⁺} 1/√x = +∞", r: "Le taux ne tend pas vers un nombre fini : f n’est pas dérivable en 0." },
        ],
        pari: {
          label: `Qu’en déduit-on en 0 pour la courbe de √x${NNB}?`,
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 700 }],
          ...VF([
            ["une demi-tangente verticale en 0", true, "Oui : une pente qui tend vers +∞ en un point où <i>f</i> est définie donne une demi-tangente verticale dirigée vers le haut."],
            ["une asymptote verticale x = 0", false, "Tu as confondu demi-tangente verticale et asymptote : ici <i>f</i>(0) = 0 existe, c’est le taux qui tend vers +∞, pas <i>f</i>(<i>x</i>).", "Est-ce f(x) qui tend vers +∞ en 0, ou seulement la pente (f(x) − f(0))/x ?"],
            ["une demi-tangente horizontale en 0", false, "Une tangente horizontale correspond à une pente nulle (0), pas infinie.", "Quelle direction a une droite dont la pente devient très grande ?"],
          ]),
        },
      },

      /* ===== 3. règles et composée ===== */
      {
        cle: "produit", beat: 3, scene: "der", set: Z("prod"), d: 1, sujet: "dérivée d’un produit",
        text: [`Pour un produit, (<i>uv</i>)′ = <i>u</i>′<i>v</i> + <i>uv</i>′. Ici <i>u</i>(${x_}) = 2${x_} + 1 et <i>v</i>(${x_}) = ${x_}² − 3.`, { t: `Que vaut <i>f</i>′(${T.PROD.a}) ?`, fort: true }],
        pari: {
          ...VF([
            [ent(T.PROD.rep), true, `Oui : <i>u</i>′(${T.PROD.a})<i>v</i>(${T.PROD.a}) + <i>u</i>(${T.PROD.a})<i>v</i>′(${T.PROD.a}) = ${ent(T.PROD.up(T.PROD.a))} × ${ent(T.PROD.v(T.PROD.a))} + ${ent(T.PROD.u(T.PROD.a))} × ${ent(T.PROD.vp(T.PROD.a))} = ${ent(T.PROD.rep)}.`],
            [ent(T.PROD.uvp), false, `Tu as calculé <i>u</i>′<i>v</i>′ = ${ent(T.PROD.up(T.PROD.a))} × ${ent(T.PROD.vp(T.PROD.a))} = ${ent(T.PROD.uvp)}. La dérivée d’un produit n’est pas le produit des dérivées.`, `Calcule les deux termes de u′(${T.PROD.a})v(${T.PROD.a}) + u(${T.PROD.a})v′(${T.PROD.a}).`],
            [ent(T.PROD.moins), false, `Tu as mis un signe moins entre les deux termes. Dans un produit, les deux contributions s’additionnent.`, `Dans (uv)′, quel signe sépare u′v et uv′ ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 700 }],
          apres: { tex: [[`f'(x)=2(x^2-3)+(2x+1)(2x)=6x^2+2x-6`, "f′(x) = 2(x² − 3) + (2x + 1)(2x) = 6x² + 2x − 6"], [`f'(${T.PROD.a})=${ent(T.PROD.rep)}`, `f′(${T.PROD.a}) = ${ent(T.PROD.rep)}`]] },
        },
      },
      {
        cle: "quotient", beat: 3, scene: "der", set: Z("quot"), d: 1, sujet: "dérivée d’un quotient",
        text: [`Pour un quotient, (<i>u</i>/<i>v</i>)′ = (<i>u</i>′<i>v</i> − <i>uv</i>′)/<i>v</i>² là où <i>v</i> ≠ 0. Ici <i>u</i>(${x_}) = ${x_} + 1 et <i>v</i>(${x_}) = ${x_} − 2.`, { t: `Que vaut <i>f</i>′(${x_}) ?`, fort: true }],
        pari: {
          ...VF([
            [`${ent(T.QUOT.num)} / (x − 2)²`, true, `Oui : 1 × (${x_} − 2) − (${x_} + 1) × 1 = ${ent(T.QUOT.num)}, divisé par (${x_} − 2)².`],
            ["(2x − 1) / (x − 2)²", false, `Tu as additionné <i>u</i>′<i>v</i> + <i>uv</i>′ au lieu de soustraire. Au numérateur d’un quotient, c’est un signe moins.`, `Développe 1 × (x − 2) − (x + 1) × 1 avec le signe moins.`],
            [`${ent(T.QUOT.numInv)} / (x − 2)²`, false, `Tu as inversé l’ordre en écrivant <i>uv</i>′ − <i>u</i>′<i>v</i>. On commence toujours par <i>u</i>′<i>v</i>.`, `Dans (u/v)′, quel produit vient en premier : u′v ou uv′ ?`],
          ]),
          reveal: [{ p: { asy: 1 }, d: 600 }, { p: { cb: 1 }, d: 1100 }],
          apres: { tex: [[`f'(x)=\\dfrac{1(x-2)-(x+1)\\cdot 1}{(x-2)^2}=\\dfrac{${T.QUOT.num}}{(x-2)^2}`, `f′(x) = ${ent(T.QUOT.num)} / (x − 2)²`]] },
        },
      },
      {
        cle: "composee-puiss", beat: 3, scene: "der", set: Z("comp1"), d: 1, sujet: "dérivée d’une composée uⁿ",
        text: [`Pour une composée, (<i>u</i> ∘ <i>v</i>)′(${x_}) = <i>v</i>′(${x_}) · <i>u</i>′(<i>v</i>(${x_})). En particulier, (<i>u</i>ⁿ)′ = <i>n</i> <i>u</i>′ <i>u</i>ⁿ⁻¹.`, { t: `Pour <i>g</i>(${x_}) = (3${x_} − 1)⁴, que vaut <i>g</i>′(${x_}) ?`, fort: true }],
        pari: {
          ...VF([
            [`${ent(T.COMP1.coef)}(3x − 1)³`, true, `Oui : avec <i>u</i>(${x_}) = 3${x_} − 1, <i>u</i>′(${x_}) = 3, donc 4 × 3 × (3${x_} − 1)³ = ${ent(T.COMP1.coef)}(3${x_} − 1)³.`],
            [`${ent(T.COMP1.n)}(3x − 1)³`, false, `Tu as oublié de multiplier par <i>u</i>′(${x_}) = 3. Le facteur intérieur ne s’oublie jamais.`, `Que vaut la dérivée u′(x) de l’intérieur 3x − 1 ?`],
            [`${ent(T.COMP1.coef)}(3x − 1)⁴`, false, `Tu as bien multiplié par 3, mais l’exposant 4 doit baisser à 3.`, `Dans (uⁿ)′ = n u′ uⁿ⁻¹, que devient l’exposant 4 ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { tex: [[`g'(x)=${T.COMP1.n}\\times ${T.COMP1.k}(3x-1)^3=${T.COMP1.coef}(3x-1)^3`, `g′(x) = ${T.COMP1.coef}(3x − 1)³`]] },
        },
      },
      {
        cle: "composee-racine", beat: 3, scene: "der", set: Z("comp2"), d: 1, sujet: "dérivée de √u",
        text: [`Avec la même règle, là où <i>u</i> &gt; 0, (√<i>u</i>)′ = <i>u</i>′/(2√<i>u</i>). Ici <i>u</i>(${x_}) = ${x_}² + ${T.COMP2.c} &gt; 0 sur ℝ.`, { t: `Que vaut <i>k</i>′(${T.COMP2.a}) ?`, fort: true }],
        pari: {
          ...VF([
            [fracTxt(T.COMP2.rep), true, `Oui : <i>u</i>(${T.COMP2.a}) = ${ent(T.COMP2.u)}, √<i>u</i>(${T.COMP2.a}) = ${ent(T.COMP2.sq)}, <i>u</i>′(${T.COMP2.a}) = ${ent(T.COMP2.up)}, donc ${ent(T.COMP2.up)}/(2 × ${ent(T.COMP2.sq)}) = ${fracTxt(T.COMP2.rep)}.`],
            [fracTxt(T.COMP2.sansUp), false, `Tu as oublié le facteur <i>u</i>′(${T.COMP2.a}) = ${ent(T.COMP2.up)} au numérateur : tu as écrit 1/(2√${ent(T.COMP2.u)}).`, `Que vaut u′(1) pour u(x) = x² + ${T.COMP2.c} ?`],
            [fracTxt(T.COMP2.sans2), false, `Tu as oublié le facteur 2 au dénominateur de <i>u</i>′/(2√<i>u</i>).`, `Au dénominateur de (√u)′, y a-t-il √u ou 2√u ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { tex: [[`k'(x)=\\dfrac{2x}{2\\sqrt{x^2+${T.COMP2.c}}}=\\dfrac{x}{\\sqrt{x^2+${T.COMP2.c}}},\\quad k'(${T.COMP2.a})=${fracTex(T.COMP2.rep)}`, `k′(x) = x / √(x² + ${T.COMP2.c}), k′(${T.COMP2.a}) = ${fracTxt(T.COMP2.rep)}`]] },
        },
      },
      {
        cle: "domaine-deriv", beat: 3, scene: "der", set: Z("domd", { cb: 1, pt: 1 }), d: 1, sujet: "domaine de dérivabilité",
        text: [`Avant d’écrire <i>f</i>′(${x_}), on justifie sur quel intervalle <i>f</i> est dérivable.`, { t: `Sur quel intervalle <i>f</i>(${x_}) = √(${x_} − ${T.DOMD.a}) est-elle dérivable ?`, fort: true }],
        verifie: {
          ...VF([
            [`]${T.DOMD.a}, +∞[`, true, `Oui : ${x_} − ${T.DOMD.a} est dérivable et strictement positif sur ]${T.DOMD.a}, +∞[. En ${T.DOMD.a}, la racine n’est pas dérivable.`],
            [`[${T.DOMD.a}, +∞[`, false, `Tu as donné le domaine de définition. En ${T.DOMD.a}, le taux (<i>f</i>(${x_}) − <i>f</i>(${T.DOMD.a}))/(${x_} − ${T.DOMD.a}) = 1/√(${x_} − ${T.DOMD.a}) tend vers +∞ : <i>f</i> n’est pas dérivable à droite en ${T.DOMD.a} (demi-tangente verticale).`, `Que devient le taux d’accroissement (f(x) − f(${T.DOMD.a}))/(x − ${T.DOMD.a}) quand x tend vers ${T.DOMD.a} par la droite ?`],
            ["]0, +∞[", false, `Tu as recopié le domaine de √${x_} sans tenir compte du décalage ${x_} − ${T.DOMD.a} &gt; 0.`, `Pour quelles valeurs de x a-t-on x − ${T.DOMD.a} > 0 ?`],
          ]),
          reveal: [{ p: { tan: 1 }, d: 800 }],
          apres: { html: `Au bac, on écrit toujours la phrase de justification avant le calcul de <i>f</i>′.` },
        },
      },

      /* ===== 4. signe de f' et variations ===== */
      {
        cle: "signe-monotonie", beat: 4, scene: "der", set: Z("cub"), d: 1, sujet: "signe de f′ et monotonie",
        text: [`Sur un intervalle <i>I</i>, le signe de <i>f</i>′ commande les variations de <i>f</i>. Pour ${fx_} = ${x_}³ − 3${x_}, on a <i>f</i>′(${x_}) = 3(${x_} − 1)(${x_} + 1).`, { t: "Sur quel intervalle <i>f</i> est-elle strictement décroissante ?", fort: true }],
        pari: {
          ...VF([
            [`[${ent(T.CUB.r1)}, ${ent(T.CUB.r2)}]`, true, `Oui : 3${x_}² − 3 est négatif entre ses racines ${ent(T.CUB.r1)} et ${ent(T.CUB.r2)}, donc <i>f</i> décroît sur [${ent(T.CUB.r1)}, ${ent(T.CUB.r2)}].`],
            [`]−∞, ${ent(T.CUB.r1)}]`, false, `Tu as inversé le signe du trinôme : le coefficient 3 est positif, donc <i>f</i>′(${x_}) &gt; 0 à l’extérieur des racines.`, `Pour x = −2, quel est le signe de 3(x − 1)(x + 1) ?`],
            [`[${ent(T.CUB.r2)}, +∞[`, false, `Pour ${x_} &gt; ${ent(T.CUB.r2)}, les deux facteurs sont positifs : <i>f</i>′(${x_}) &gt; 0, donc <i>f</i> y est croissante.`, `Pour x = 2, quel est le signe de 3(x − 1)(x + 1) ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { html: `<i>f</i>′ change de signe en ${ent(T.CUB.r1)} (maximum local ${ent(T.CUB.max)}) et en ${ent(T.CUB.r2)} (minimum local ${ent(T.CUB.min)}).` },
        },
      },
      {
        cle: "extremum-pari", beat: 4, scene: "der", set: Z("x3", { pt: 1, tan: 1 }), d: 1, sujet: "f′(a) = 0 et extremum",
        text: [`Pour <i>g</i>(${x_}) = ${x_}³, la dérivée vaut <i>g</i>′(${x_}) = 3${x_}², donc <i>g</i>′(0) = 0.`, { t: "Au point d’abscisse 0, la fonction <i>g</i> admet…", fort: true }],
        pari: {
          ...BET([
            ["aucun extremum, elle continue de croître", `Regarde la courbe : 3${x_}² reste positif des deux côtés de 0, la courbe traverse sa tangente horizontale sans redescendre.`, 1],
            ["un minimum local, car la dérivée est positive", `Un minimum demande que <i>g</i>′ passe de négative à positive. Ici 3${x_}² est positive avant 0 et encore après 0.`],
            ["un maximum local, car la pente s’annule", `Une tangente horizontale signale un candidat, jamais une preuve : 3${x_}² ne devient pas négative après 0.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1400 }],
          apres: { html: "<b>f′(a) = 0 ne suffit pas : un extremum exige un changement de signe de f′.</b>" },
        },
      },
      {
        cle: "rappel", beat: 4, scene: "der", set: Z("rap"), d: 1, sujet: "rappel de mi-parcours",
        text: ["Mi-parcours : c’est le bon moment pour une pause, puis un rappel sur la dérivée d’une composée.", { t: `Quelle est la dérivée de <i>h</i>(${x_}) = (${T.RAP.k}${x_} + ${T.RAP.c})³ ?`, fort: true }],
        verifie: {
          ...VF([
            [`${ent(T.RAP.coef)}(${T.RAP.k}x + ${T.RAP.c})²`, true, `Oui : <i>h</i>′(${x_}) = ${T.RAP.n} × ${T.RAP.k} × (${T.RAP.k}${x_} + ${T.RAP.c})² = ${ent(T.RAP.coef)}(${T.RAP.k}${x_} + ${T.RAP.c})².`],
            [`${ent(T.RAP.n)}(${T.RAP.k}x + ${T.RAP.c})²`, false, `Tu as oublié le facteur intérieur <i>u</i>′(${x_}) = ${T.RAP.k}.`, `Quelle est la dérivée de ${T.RAP.k}x + ${T.RAP.c} ?`],
            [`${ent(T.RAP.coef)}(${T.RAP.k}x + ${T.RAP.c})³`, false, `L’exposant 3 doit diminuer d’une unité pour devenir 2.`, `Dans (u³)′, quel est l’exposant final ?`],
          ]),
          apres: { tex: [[`h'(x)=${T.RAP.n}\\times ${T.RAP.k}(${T.RAP.k}x+${T.RAP.c})^2=${T.RAP.coef}(${T.RAP.k}x+${T.RAP.c})^2`, `h′(x) = ${T.RAP.coef}(${T.RAP.k}x + ${T.RAP.c})²`]] },
        },
      },
      {
        cle: "reunion", beat: 4, scene: "der", set: Z("inv"), d: 1, sujet: "monotonie sur un intervalle",
        text: [`Pour <i>h</i>(${x_}) = −1/${x_}, on a <i>h</i>′(${x_}) = 1/${x_}² &gt; 0 pour tout ${x_} ≠ 0.`, { t: "Que peut-on conclure sur les variations de <i>h</i> ?", fort: true }],
        pari: {
          ...VF([
            [`croissante sur chaque intervalle séparément, car h′ > 0, mais pas sur leur réunion`, true, `Oui : <i>h</i> croît sur ]−∞, 0[ et sur ]0, +∞[. Mais <i>h</i>(${ent(T.INV.a)}) = ${ent(T.INV.fa)} et <i>h</i>(${ent(T.INV.b)}) = ${ent(T.INV.fb)}, avec ${ent(T.INV.a)} &lt; ${ent(T.INV.b)} : la rupture en 0 empêche toute croissance sur la réunion.`],
            ["croissante sur ℝ* tout entier, car h′ > 0 en tout point de ℝ*", false, `Si <i>h</i> croissait sur ℝ*, ${ent(T.INV.a)} &lt; ${ent(T.INV.b)} entraînerait <i>h</i>(${ent(T.INV.a)}) &lt; <i>h</i>(${ent(T.INV.b)}), or <i>h</i>(${ent(T.INV.a)}) = ${ent(T.INV.fa)} et <i>h</i>(${ent(T.INV.b)}) = ${ent(T.INV.fb)}.`, `Compare h(${ent(T.INV.a)}) et h(${ent(T.INV.b)}) : est-ce compatible avec une fonction croissante sur ℝ* ?`],
            [`croissante sur ]−∞, 0[ et sur ]0, +∞[, donc sur leur réunion ℝ*`, false, `Tu as étendu la croissance à la réunion : <i>h</i> croît sur chaque intervalle, mais <i>h</i>(${ent(T.INV.a)}) = ${ent(T.INV.fa)} et <i>h</i>(${ent(T.INV.b)}) = ${ent(T.INV.fb)}, donc ${ent(T.INV.a)} &lt; ${ent(T.INV.b)} ne donne pas <i>h</i>(${ent(T.INV.a)}) &lt; <i>h</i>(${ent(T.INV.b)}).`, `Peut-on comparer h(${ent(T.INV.a)}) et h(${ent(T.INV.b)}) avec le théorème de monotonie, alors que 0 est exclu ?`],
          ]),
          reveal: [{ p: { asy: 1 }, d: 400 }, { p: { cb: 1 }, d: 1100 }, { p: { pt: 1 }, d: 600 }],
          apres: { html: "<b>Le théorème de monotonie s’applique sur un intervalle, jamais sur une réunion d’intervalles.</b>" },
        },
      },
      {
        cle: "signe-tableau", beat: 4, scene: "der", set: Z("min0"), d: 1, sujet: "signe d’après le tableau de variations",
        text: [`Pour ${fx_} = ${x_}² − 4${x_} + 5, le tableau de variations montre que <i>f</i> décroît sur ]−∞, ${T.MIN0.x0}] jusqu’à <i>f</i>(${T.MIN0.x0}) = ${ent(T.MIN0.val)}, puis croît sur [${T.MIN0.x0}, +∞[.`, { t: "Que peut-on en déduire sur le signe de <i>f</i> ?", fort: true }],
        pari: {
          ...VF([
            [`f(x) reste supérieur ou égal à ${ent(T.MIN0.val)} sur ℝ`, true, `Oui : le minimum absolu de <i>f</i> sur ℝ vaut ${ent(T.MIN0.val)} &gt; 0, donc ${fx_} ≥ ${ent(T.MIN0.val)} &gt; 0 pour tout ${x_}.`],
            [`f(x) change de signe au point x = ${T.MIN0.x0}`, false, `En ${x_} = ${T.MIN0.x0}, c’est <i>f</i>′ qui change de signe, pas <i>f</i> : la valeur <i>f</i>(${T.MIN0.x0}) = ${ent(T.MIN0.val)} reste positive.`, `Que vaut f(${T.MIN0.x0}) : est-ce nul ou strictement positif ?`],
            [`f(x) reste négatif sur l’intervalle ]−∞, ${T.MIN0.x0}]`, false, `Tu as confondu décroissance et signe négatif. Une fonction peut décroître tout en restant au-dessus de ${ent(T.MIN0.val)}.`, `Si f décroît jusqu’à ${ent(T.MIN0.val)}, ses valeurs avant ${T.MIN0.x0} sont-elles plus grandes ou plus petites que ${ent(T.MIN0.val)} ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { html: "Un minimum strictement positif prouve <i>f</i>(<i>x</i>) &gt; 0 partout : c’est la méthode du bac pour prouver une inégalité." },
        },
      },
      {
        cle: "graphique-ineq", beat: 4, scene: "der", set: Z("ineq", { cb: 1, pt: 1 }), d: 1, sujet: "résolution graphique d’inéquation",
        text: [`Les courbes de ${fx_} = ${x_}² − 2${x_} et de la droite <i>g</i>(${x_}) = ${x_} se coupent en ${ent(T.INEQ.r1)} et en ${ent(T.INEQ.r2)}.`, { t: `Résous graphiquement l’inéquation ${fx_} ≤ <i>g</i>(${x_}) : quel est l’ensemble des solutions ?`, fort: true }],
        pari: {
          ...VF([
            [`[${ent(T.INEQ.r1)}, ${ent(T.INEQ.r2)}]`, true, `Oui : entre ${ent(T.INEQ.r1)} et ${ent(T.INEQ.r2)}, la courbe ${CF} passe sous la droite (D).`],
            [`[${ent(T.INEQ.r1)}, ${ent(T.INEQ.z2)}]`, false, `Tu as lu la zone où ${CF} est sous l’axe des abscisses (${fx_} ≤ 0), au lieu de comparer à la droite (D).`, `Regarde la droite en tirets (D), pas l’axe horizontal : où la courbe est-elle en dessous de (D) ?`],
            [`]−∞, ${ent(T.INEQ.r1)}] ∪ [${ent(T.INEQ.r2)}, +∞[`, false, `Tu as lu la zone où ${CF} est au-dessus de (D), c’est-à-dire ${fx_} ≥ <i>g</i>(${x_}).`, `Pour f(x) ≤ g(x), la courbe de f doit-elle être au-dessus ou en dessous de la droite (D) ?`],
          ]),
          reveal: [{ p: { bd: 1 }, d: 900 }],
          apres: { html: `On lit <i>f</i>(<i>x</i>) ≤ <i>g</i>(<i>x</i>) là où ${CF} est en dessous de (D) ; et <i>f</i>(<i>x</i>) ≤ 0 là où ${CF} est sous l’axe des abscisses.` },
        },
      },

      /* ===== 5. concavité et extremum ===== */
      {
        cle: "concavite", beat: 5, scene: "der", set: Z("cub2"), d: 1, sujet: "dérivée seconde et concavité",
        text: [`La [[derivee-seconde|dérivée seconde]] <i>f</i>″ est la dérivée de <i>f</i>′ : si <i>f</i>″ &gt; 0, la courbe est [[convexe]] ; si <i>f</i>″ &lt; 0, elle est [[concave]].`, `Pour ${fx_} = ${x_}³ − 3${x_}, on a <i>f</i>′(${x_}) = 3${x_}² − 3.`, { t: "Sur quel intervalle la courbe est-elle convexe ?", fort: true }],
        pari: {
          ...VF([
            ["]0, +∞[", true, `Oui : <i>f</i>″(${x_}) = 6${x_} est strictement positive pour ${x_} &gt; 0, donc la courbe est convexe sur ]0, +∞[.`],
            ["]−∞, 0[", false, `Pour ${x_} &lt; 0, <i>f</i>″(${x_}) = 6${x_} est négative : la courbe est concave (tournée vers le bas), pas convexe.`, `Pour x < 0, quel est le signe de f″(x) = 6x ?`],
            [`]${ent(T.CUB.r1)}, ${ent(T.CUB.r2)}[`, false, `Tu as pris l’intervalle où <i>f</i>′ est négative (les racines ${ent(T.CUB.r1)} et ${ent(T.CUB.r2)} de <i>f</i>′), au lieu du signe de <i>f</i>″(${x_}) = 6${x_}.`, `Calcule d’abord f″(x) en dérivant f′(x) = 3x² − 3.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 900 }],
          apres: { tex: [[`f''(x)=6x`, "f″(x) = 6x"]], html: `En ${x_} = 0, <i>f</i>″ change de signe : la courbe traverse sa tangente, (0 ; 0) est un [[inflexion|point d’inflexion]].` },
        },
      },
      {
        cle: "inflexion-piege", beat: 5, scene: "der", set: Z("x4"), d: 1, sujet: "point d’inflexion",
        text: [`Pour <i>k</i>(${x_}) = ${x_}⁴, on a <i>k</i>′(${x_}) = 4${x_}³ et <i>k</i>″(${x_}) = 12${x_}², donc <i>k</i>″(0) = 0.`, { t: "Que vaut la concavité de <i>k</i> autour de 0 ?", fort: true }],
        pari: {
          ...VF([
            ["convexe des deux côtés : pas d’inflexion en 0", true, `Oui : 12${x_}² reste positif de part et d’autre de 0, donc la concavité ne bascule pas.`],
            ["la concavité bascule : point d’inflexion en 0", false, `<i>k</i>″(0) = 0 ne suffit pas : il faut un changement de signe de <i>k</i>″. Ici 12${x_}² est positif des deux côtés.`, `12x² change-t-il de signe en traversant 0 ?`],
            ["concave des deux côtés : pas d’inflexion en 0", false, `Un carré multiplié par 12 est positif, jamais négatif : la courbe est convexe des deux côtés.`, `Pour x = −1 et x = 1, quel est le signe de 12x² ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { html: "Un point d’inflexion exige que <i>f</i>″ change de signe <b>en un point du domaine</b> (pour 1/(<i>x</i> − 1), <i>f</i>″ change de signe en 1 ∉ <i>D</i><sub>f</sub> : pas d’inflexion)." },
        },
      },
      {
        cle: "optimisation", beat: 5, scene: "der", set: Z("boite"), d: 1, sujet: "problème d’optimisation",
        text: [`On découpe un carré de côté ${x_} aux quatre coins d’un carton carré de ${T.BOITE.L} cm pour plier une boîte sans couvercle.`, `Son volume vaut <i>V</i>(${x_}) = 4${x_}³ − ${4 * T.BOITE.L}${x_}² + ${T.BOITE.L ** 2}${x_} sur [0, ${T.BOITE.bordX}].`, { t: "Pour quel côté <i>x</i> le volume est-il maximal ?", fort: true }],
        pari: {
          ...VF([
            [`${ent(T.BOITE.maxX)} cm`, true, `Oui : <i>V</i>′(${x_}) = 12(${x_} − ${T.BOITE.maxX})(${x_} − ${T.BOITE.bordX}) passe de + à − en ${T.BOITE.maxX} cm, donnant ${ent(T.BOITE.maxV)} cm³.`],
            [`${ent(T.BOITE.bordX)} cm`, false, `En ${T.BOITE.bordX} cm, <i>V</i>′ s’annule aussi, mais la boîte est entièrement découpée : <i>V</i>(${T.BOITE.bordX}) = 0 est un minimum.`, `Que vaut le volume V(${T.BOITE.bordX}) quand on découpe ${T.BOITE.bordX} cm sur un carton de ${T.BOITE.L} cm ?`],
            [`${ent(T.BOITE.milX)} cm`, false, `Tu as pris le milieu de [0, ${T.BOITE.bordX}] sans dériver : <i>V</i>(${T.BOITE.milX}) = ${ent(T.BOITE.milV)} cm³, moins que <i>V</i>(${T.BOITE.maxX}) = ${ent(T.BOITE.maxV)} cm³.`, `Calcule V′(x) = 12x² − ${8 * T.BOITE.L}x + ${T.BOITE.L ** 2} et cherche sa racine dans ]0, ${T.BOITE.bordX}[.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { pt: 1, tan: 1 }, d: 600 }],
          apres: { tex: [[`V'(x)=12(x-${T.BOITE.maxX})(x-${T.BOITE.bordX}),\\quad V(${T.BOITE.maxX})=${ent(T.BOITE.maxV)}\\text{ cm}^3`, `V′(x) = 12(x − ${T.BOITE.maxX})(x − ${T.BOITE.bordX}), V(${T.BOITE.maxX}) = ${ent(T.BOITE.maxV)} cm³`]] },
        },
      },

      /* ===== 6. branches infinies ===== */
      {
        cle: "branche-axes", beat: 6, scene: "der", set: Z("br1"), d: 1, sujet: "branches paraboliques",
        text: [`Quand <i>f</i>(${x_}) → +∞ en +∞, on calcule lim <i>f</i>(${x_})/${x_}. Pour ${fx_} = √${x_}, on a √${x_}/${x_} = 1/√${x_} → 0.`, { t: "Quelle est l’interprétation géométrique en +∞ ?", fort: true }],
        pari: {
          ...VF([
            ["branche parabolique de direction asymptotique (Ox)", true, "Oui : <i>f</i>(<i>x</i>) grandit bien moins vite que <i>x</i>, la courbe s’aplatit vers la direction de l’axe des abscisses (Ox)."],
            ["branche parabolique de direction asymptotique (Oy)", false, "La direction (Oy) correspond à lim <i>f</i>(<i>x</i>)/<i>x</i> = ±∞ (comme <i>x</i>²), pas à 0.", "Pour √x, la courbe monte-t-elle plus vite ou moins vite que la droite y = x ?"],
            ["asymptote horizontale d’équation y = 0", false, "Tu as confondu lim <i>f</i>(<i>x</i>)/<i>x</i> = 0 avec lim <i>f</i>(<i>x</i>) = 0. Ici √<i>x</i> tend vers +∞, pas vers 0.", "Quelle est la limite de √x lui-même en +∞ : 0 ou +∞ ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }, { p: { note: 1 }, d: 600 }],
          apres: { html: "lim <i>f</i>(<i>x</i>)/<i>x</i> = 0 → direction asymptotique (Ox) ; lim <i>f</i>(<i>x</i>)/<i>x</i> = ±∞ → direction asymptotique (Oy)." },
        },
      },
      {
        cle: "oblique-pari", beat: 6, scene: "der", set: Z("br2", { asy: 1 }), d: 1, sujet: "asymptote oblique ou branche parabolique",
        text: [`Pour ${fx_} = ${x_} + √${x_}, quand ${x_} → +∞, on a ${fx_} → +∞ et ${fx_}/${x_} = 1 + 1/√${x_} → 1.`, { t: `Au voisinage de +∞, la courbe de <i>f</i> par rapport à la droite <i>y</i> = ${x_}…`, fort: true }],
        pari: {
          ...BET([
            ["garde la pente 1 mais s’en écarte sans fin", `Les segments verticaux le montrent : <i>f</i>(<i>x</i>) − <i>x</i> = √<i>x</i> vaut ${T.BR2.xs.map((x, i) => `${ent(T.BR2.ecarts[i])} en <i>x</i> = ${x}`).join(", ")} et grandit sans borne.`, 1],
            ["se rapproche de y = x qui est asymptote oblique", `Un rapport <i>f</i>(<i>x</i>)/<i>x</i> → 1 ne suffit jamais : l’écart <i>f</i>(<i>x</i>) − <i>x</i> = √<i>x</i> tend vers +∞, la courbe ne rejoint pas la droite.`],
            ["finit par couper y = x puis passer en dessous", `Pour tout <i>x</i> &gt; 0, √<i>x</i> est positif : l’écart <i>f</i>(<i>x</i>) − <i>x</i> grandit sans jamais changer de signe.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1300 }, { p: { ecart: 1 }, d: 900 }],
          apres: { tex: [[`\\lim_{x\\to+\\infty}(f(x)-x)=\\lim_{x\\to+\\infty}\\sqrt{x}=+\\infty`, "lim (f(x) − x) = lim √x = +∞"]], html: "Branche parabolique de direction asymptotique la droite <i>y</i> = <i>x</i> : <b>toujours faire le second calcul lim (f(x) − ax)</b>." },
        },
      },
      {
        cle: "oblique-calc", beat: 6, scene: "der", set: Z("rat"), d: 1, sujet: "position relative courbe et asymptote",
        text: [`Pour ${fx_} = ${x_} + 1/(${x_} − ${T.RAT.pole}), l’écart ${fx_} − ${x_} = 1/(${x_} − ${T.RAT.pole}) tend vers 0 en ±∞ : (Δ) : <i>y</i> = ${x_} est [[asymptote-oblique|asymptote oblique]].`, { t: "Sur quel intervalle la courbe est-elle au-dessus de (Δ) ?", fort: true }],
        pari: {
          ...VF([
            [`]${T.RAT.pole}, +∞[`, true, `Oui : <i>f</i>(<i>x</i>) − <i>x</i> = 1/(<i>x</i> − ${T.RAT.pole}) est positif pour <i>x</i> &gt; ${T.RAT.pole}, donc ${CF} est au-dessus de (Δ).`],
            [`]−∞, ${T.RAT.pole}[`, false, `Pour <i>x</i> &lt; ${T.RAT.pole}, <i>x</i> − ${T.RAT.pole} est négatif : l’écart est négatif, la courbe est en dessous de (Δ).`, `Pour x < ${T.RAT.pole}, quel est le signe de 1/(x − ${T.RAT.pole}) ?`],
            ["]0, +∞[", false, `Tu as testé <i>x</i> &gt; 0 au lieu de <i>x</i> − ${T.RAT.pole} &gt; 0 : le dénominateur change de signe en ${T.RAT.pole}.`, `Pour quelle valeur de x le dénominateur x − ${T.RAT.pole} change-t-il de signe ?`],
          ]),
          reveal: [{ p: { asy: 1 }, d: 600 }, { p: { cb: 1 }, d: 1200 }, { p: { note: 1 }, d: 600 }],
          apres: { html: `Le signe de <i>f</i>(<i>x</i>) − (<i>ax</i> + <i>b</i>) donne toujours la position relative de la courbe et de son asymptote oblique.` },
        },
      },
      {
        cle: "fermat", beat: 6, scene: "quiz", tag: "1636", set: { qi: 0, rv: 0 }, sujet: "méthode d’adégalité de Fermat",
        text: [`Vers 1636, avant le mot « dérivée », Fermat cherche le maximum de ${x_}(<i>a</i> − ${x_}) : il compare en ${x_} et en ${x_} + <i>e</i>, divise par <i>e</i>, puis pose <i>e</i> = 0.`, { t: `Pour <i>a</i> = ${T.FERMAT.a} (exemple de la leçon), où tombe son calcul ?`, fort: true }],
        pari: {
          ...BET([
            [`en x = ${T.FERMAT.x}, là où la tangente est horizontale`, `Oui : le quotient vaut ${T.FERMAT.a} − 2<i>x</i> − <i>e</i>, qui donne ${T.FERMAT.a} − 2<i>x</i> = 0 quand <i>e</i> = 0, soit <i>x</i> = ${T.FERMAT.x}.`, 1],
            [`en x = ${2 * T.FERMAT.a}, là où la tangente est horizontale`, `En posant <i>e</i> = 0, il reste ${T.FERMAT.a} − 2<i>x</i> = 0, donc 2<i>x</i> = ${T.FERMAT.a} et <i>x</i> = ${T.FERMAT.x} : tu as multiplié par 2 au lieu de diviser.`],
            [`en aucun x : poser e = 0 donne 0 = 0 sans condition`, `Poser <i>e</i> = 0 avant de diviser donne bien 0 = 0, mais Fermat divise d’abord par <i>e</i> : il reste ${T.FERMAT.a} − 2<i>x</i> − <i>e</i>, puis <i>e</i> = 0 donne <i>x</i> = ${T.FERMAT.x}.`],
          ]),
          reveal: [{ p: { rv: 4 }, d: 3600 }],
          apres: { html: "Une génération avant Newton et Leibniz, Fermat retrouvait déjà la condition <i>f</i>′(<i>x</i>) = 0." },
        },
      },

      /* ===== 7. retour à l'énigme ===== */
      {
        cle: "retour-bille", beat: 7, scene: "der", set: Z("bille", { cb: 1, pt: 1, tan: 1 }), d: 1, sujet: "démonstration de la vitesse instantanée",
        text: () => {
          const r = ctx.rep("bille-pari");
          const mem = r === 0 ? "Tu avais parié que la vitesse moyenne tend vers un nombre non nul." : r === 1 ? "Tu avais parié que la vitesse moyenne tend vers zéro." : r === 2 ? "Tu avais parié qu’elle n’avait plus de sens à un instant." : "Reprenons la bille de l’énigme : d(t) = t².";
          return [mem, `Le calcul algébrique démontre ce que le tableau montrait en <i>t</i> = ${T.BILLE.t0} s.`];
        },
        deriv: [
          { tex: `d(${T.BILLE.t0}+h)-d(${T.BILLE.t0})=(${T.BILLE.t0}+h)^2-${ent(T.D0)}=${ent(T.V_INST)}h+h^2`, alt: `d(2+h) − d(2) = 4h + h²`, r: "On développe (2 + h)²." },
          { tex: `\\dfrac{d(${T.BILLE.t0}+h)-d(${T.BILLE.t0})}{h}=\\dfrac{${ent(T.V_INST)}h+h^2}{h}=${ent(T.V_INST)}+h`, alt: "(d(2+h) − d(2))/h = 4 + h", r: `Pour h ≠ 0, on simplifie par h ; quand h → 0, on obtient ${ent(T.V_INST)} m/s.` },
        ],
        pari: {
          label: `Et à un instant t quelconque, que vaut la vitesse instantanée d′(t)${NNB}?`,
          ...VF([
            ["2t", true, `Oui : la dérivée de <i>t</i>² est 2<i>t</i>, ce qui redonne bien 2 × ${T.BILLE.t0} = ${ent(T.V_INST)} m/s à <i>t</i> = ${T.BILLE.t0} s.`],
            ["t²", false, "<i>t</i>² est la position <i>d</i>(<i>t</i>), pas sa vitesse. La vitesse instantanée est la dérivée <i>d</i>′(<i>t</i>).", "Quelle est la dérivée de la fonction t ↦ t² ?"],
            [ent(T.V_INST), false, `${ent(T.V_INST)} m/s est la vitesse à <i>t</i> = ${T.BILLE.t0} s seulement. La bille accélère : sa dérivée dépend de <i>t</i>.`, "La dérivée de t² est-elle une constante ou une fonction de t ?"],
          ]),
          apres: { tex: [[`d'(${T.BILLE.t0})=${ent(T.V_INST)}\\text{ m/s},\\quad d'(t)=2t`, `d′(${T.BILLE.t0}) = ${ent(T.V_INST)} m/s, d′(t) = 2t`]], html: `<b>La vitesse instantanée est la dérivée de la position : le tableau montrait ${ent(T.V_INST)}, le calcul le démontre.</b>` },
        },
      },

      /* ===== 8. au bac ===== */
      {
        cle: "bac", beat: 8, scene: "der", set: Z("bac21h"), d: 1, sujet: "premier geste : dérivabilité à gauche",
        text: ["Bac Sciences expérimentales 2021, session normale (problème, 9 points).", { t: "Pour la question 8 b), quel est le premier geste ?", fort: true }],
        html: () => ENONCE([
          H_DEF,
          "b) (0,5) Etudier la dérivabilité de la fonction h à gauche au point 0 puis interpréter géométriquement le résultat.",
          "c) (0,25) La fonction h est-elle dérivable au point 0 ? justifier.",
        ]) + ADMIS(ADMIS_H),
        pari: {
          ...VF([
            ["calculer la limite à gauche de (h(x) − h(0))/x avec x³ + 3x", true, "Oui : au point de raccord 0, on revient toujours à la limite du taux d’accroissement avec la branche <i>x</i> ≤ 0."],
            ["dériver x³ + 3x en 3x² + 3, puis évaluer en 0", false, "Ici le résultat 3 serait juste, car <i>h</i>(0) vient de la même formule <i>x</i>³ + 3<i>x</i> ; mais au point de raccord, on attend au bac la limite du taux d’accroissement.", "Au point de raccord 0, utilise-t-on une formule de dérivée ou la limite du taux ?"],
            ["calculer la limite à gauche de (h(x) − h(0))/x avec 2x ln x − 2x", false, "Tu as pris la formule de <i>x</i> &gt; 0. À gauche de 0 (<i>x</i> &lt; 0), <i>h</i>(<i>x</i>) vaut <i>x</i>³ + 3<i>x</i>.", "Quelle branche définit h(x) quand x ≤ 0 ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }],
          apres: { html: "On calcule <i>h</i>(0) = 0, puis le taux d’accroissement pour <i>x</i> &lt; 0." },
        },
      },
      {
        cle: "bac-calc", beat: 8, scene: "der", set: Z("bac21h"), sujet: "interprétation et dérivabilité en un point",
        text: ["On déroule le calcul à gauche en 0, puis on répond aux deux questions."],
        deriv: [
          { tex: "h(0)=0^3+3\\times 0=0", alt: "h(0) = 0", r: "Branche x ≤ 0." },
          { tex: "\\lim_{x\\to 0^{-}}\\dfrac{h(x)-h(0)}{x-0}=\\lim_{x\\to 0^{-}}(x^2+3)=3", alt: "lim_{0⁻} (h(x) − h(0))/x = 3", r: "Limite finie : h est dérivable à gauche en 0 et <i>h</i>′<sub>g</sub>(0) = 3." },
        ],
        html: () => ENONCE([H_DEF, "b) (0,5) Etudier la dérivabilité de la fonction h à gauche au point 0 puis interpréter géométriquement le résultat.", "c) (0,25) La fonction h est-elle dérivable au point 0 ? justifier."]) + ADMIS(ADMIS_H),
        pari: {
          label: `Quelle est la conclusion exacte pour 8 b) et 8 c)${NNB}?`,
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { pt: 1, tan: 1 }, d: 700 }],
          ...VF([
            ["demi-tangente à gauche de pente 3 ; non dérivable en 0 car la limite à droite est −∞", true, "Oui : à gauche la demi-tangente a pour pente 3, mais à droite le taux tend vers −∞ (non dérivable à droite, donc pas en 0). Barème imprimé : 0,5 + 0,25 pt."],
            ["tangente complète de pente 3 ; dérivable en 0 car la dérivée à gauche est finie", false, "Être dérivable à gauche ne suffit pas : il faut aussi la dérivabilité à droite avec le même nombre dérivé.", "La fonction h est-elle dérivable à droite en 0 d’après la question 3 a) ?"],
            ["demi-tangente à gauche de pente 3 ; non dérivable en 0 car h n’est pas continue en 0", false, "Tu as confondu non dérivable et non continue : <i>h</i> est continue en 0, puisque <i>h</i>(0) = 0 et que 2<i>x</i> ln <i>x</i> − 2<i>x</i> tend vers 0 quand <i>x</i> tend vers 0 par la droite. Elle n’est pas dérivable en 0 parce que le taux tend vers −∞ à droite.", "La fonction h est-elle continue en 0 ? Que valent h(0) et la limite de h(x) quand x tend vers 0 par la droite ?"],
          ]),
        },
      },
      {
        cle: "bac-2", beat: 8, scene: "der", set: Z("bac20f"), d: 1, sujet: "variations quand f′ ne change pas de signe",
        text: ["Bac Sciences expérimentales 2020, session normale (problème, 7 points). À toi de compléter la copie."],
        html: () => ENONCE([
          `On considère la fonction numérique f définie sur ℝ par ${M("f(x)=-x+\\dfrac{5}{2}-\\dfrac{1}{2}e^{x-2}(e^{x-2}-4)", "f(x) = −x + 5/2 − (1/2)e^{x−2}(e^{x−2} − 4)")}`,
          `4. a) (0,5) Montrer que pour tout x de ℝ, ${M("f'(x)=-(e^{x-2}-1)^2", "f′(x) = −(e^{x−2} − 1)²")}`,
          "b) (0,25) Dresser le tableau de variations de la fonction f",
          "5. (0,75) Calculer f″(x) pour tout x de ℝ puis montrer que A(2, 2) est un point d’inflexion de (C)",
        ]) + ADMIS("La fonction exponentielle est vue dans sa propre leçon : (e<sup>x−2</sup>)′ = e<sup>x−2</sup>, (e<sup>2(x−2)</sup>)′ = 2e<sup>2(x−2)</sup>, e<sup>x−2</sup> > 0 sur ℝ et e⁰ = 1."),
        deriv: [
          { tex: "f(x)=-x+\\dfrac{5}{2}-\\dfrac{1}{2}e^{2(x-2)}+2e^{x-2}", alt: "f(x) = −x + 5/2 − (1/2)e^{2(x−2)} + 2e^{x−2}", r: "On développe pour dériver terme à terme." },
          { tex: "f'(x)=-1-e^{2(x-2)}+2e^{x-2}=-\\left(e^{x-2}-1\\right)^2", alt: "f′(x) = −(e^{x−2} − 1)²", r: "On reconnaît −(a − 1)²." },
        ],
        pari: {
          label: `Comment conclure sur les variations de f (question 4 b)${NNB}?`,
          ...VF([
            ["f′(x) ≤ 0 et s’annule seulement en 2 : f est strictement décroissante sur ℝ", true, "Oui : un carré précédé d’un signe moins est négatif ou nul, nul seulement en 2 (e⁰ = 1), donc <i>f</i> décroît strictement sur ℝ."],
            ["f′(2) = 0 et change de signe en 2 : f admet un extremum au point 2", false, `Tu as cru que <i>f</i>′(2) = 0 crée un extremum. Ici −(${E2i} − 1)² reste négatif des deux côtés de 2.`, `Le signe de −(${E2} − 1)² change-t-il de part et d’autre de 2 ?`],
            ["f′(x) ≥ 0 car un carré est positif : f est strictement croissante sur ℝ", false, `Tu as oublié le signe moins devant le carré : −(${E2i} − 1)² ≤ 0.`, "Quel signe se trouve devant la parenthèse au carré ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1200 }],
          apres: { html: "Barème imprimé : 4 a) 0,5 pt ; 4 b) 0,25 pt." },
        },
      },
      {
        cle: "bac-2-inflexion", beat: 8, scene: "der", set: Z("bac20f"), sujet: "dérivée seconde et point d’inflexion au bac",
        text: [`On a établi <i>f</i>′(${x_}) = −(${E2i} − 1)². On dérive avec <span class="nw">(<i>u</i>²)′ = 2<i>u</i>′<i>u</i></span> pour la question 5.`],
        html: () => ENONCE(["5. (0,75) Calculer f″(x) pour tout x de ℝ puis montrer que A(2, 2) est un point d’inflexion de (C)"]),
        pari: {
          label: `Quelle est la ligne exacte pour f″(x) et le point A(2, 2)${NNB}?`,
          reveal: [{ p: { cb: 1 }, d: 1200 }, { p: { pt: 1, tan: 1 }, d: 700 }],
          ...VF([
            [`f″(x) = −2${E2}(${E2} − 1), qui change de signe en 2`, true, `Oui : <i>u</i>′ = ${E2i}, donc <i>f</i>″(${x_}) = −2${E2i}(${E2i} − 1), positive avant 2 et négative après 2, avec <i>f</i>(2) = ${ent(T.BAC20.y0)}. Barème imprimé : 0,75 pt.`],
            [`f″(x) = −2(${E2} − 1), qui change de signe en 2`, false, `Tu as oublié le facteur <i>u</i>′(${x_}) = ${E2i} de la dérivée de <i>u</i>².`, `Dans (u²)′ = 2u′u, que vaut u′(x) pour u(x) = ${E2} − 1 ?`],
            [`f″(x) = 2${E2}(${E2} − 1), qui change de signe en 2`, false, `Tu as perdu le signe moins devant (${E2i} − 1)² : <i>f</i>″ changerait de signe dans l’autre sens, et la convexité serait inversée.`, `Reprends le signe moins devant le carré dans f′(x), puis dérive.`],
          ]),
          apres: { tex: [[`f''(x)=-2e^{x-2}(e^{x-2}-1),\\quad f(2)=${ent(T.BAC20.y0)}`, `f″(x) = −2e^{x−2}(e^{x−2} − 1), f(2) = ${ent(T.BAC20.y0)}`]] },
        },
      },

      /* ===== 9. bilan ===== */
      {
        cle: "q1", beat: 9, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "facteur intérieur d’une composée",
        text: ["Trois copies d’élèves, pour finir. La première : une composée.", { t: "Que penses-tu de cette copie ?", fort: true }],
        pari: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1400 }],
          ...VF([
            [`il manque u′(x) = ${T.Q1.k}x : la dérivée est ${T.Q1.coef}x(x² + 1)²`, true, `Oui : (<i>u</i>³)′ = 3<i>u</i>′<i>u</i>² avec <i>u</i>′(${x_}) = ${T.Q1.k}${x_}, ce qui donne ${T.Q1.coef}${x_}(${x_}² + 1)².`],
            [`aucune erreur : la formule donne bien ${T.Q1.n}(x² + 1)²`, false, `La règle (<i>u</i>ⁿ)′ contient toujours le facteur <i>u</i>′(${x_}) = ${T.Q1.k}${x_}.`, "Quelle est la dérivée de l’intérieur u(x) = x² + 1 ?"],
            [`l’exposant reste ${T.Q1.n} : la dérivée est ${T.Q1.n}(x² + 1)³`, false, `L’exposant baisse bien de ${T.Q1.n} à 2 ; l’erreur est l’oubli du facteur <i>u</i>′(${x_}).`, "Dans (u³)′ = 3u′u², quel facteur manque dans la copie ?"],
          ]),
        },
      },
      {
        cle: "q2", beat: 9, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "condition d’extremum",
        text: ["Deuxième copie : un extremum.", { t: "Que penses-tu de cette copie ?", fort: true }],
        pari: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1400 }],
          ...VF([
            [`f′(${T.Q2.a}) = 0 ne suffit pas : f′ doit changer de signe`, true, `Oui : <i>f</i>′(${T.Q2.a}) = 0 signale une tangente horizontale, mais seul un changement de signe de <i>f</i>′ prouve un extremum.`],
            ["aucune erreur : une pente nulle donne un extremum", false, "Pour <i>x</i>³ en 0, la pente est nulle et pourtant il n’y a aucun extremum.", "Pense à g(x) = x³ en 0 : a-t-elle un extremum ?"],
            [`il faut aussi vérifier que f″(${T.Q2.a}) = 0 pour conclure`, false, `Tu confonds extremum et point d’inflexion : pour un extremum, c’est le changement de signe de <i>f</i>′ qui tranche.`, "Quelle dérivée doit changer de signe pour un extremum : f′ ou f″ ?"],
          ]),
        },
      },
      {
        cle: "q3", beat: 9, scene: "quiz", set: { qi: 3, rv: 0 }, sujet: "second calcul pour l’asymptote oblique",
        text: ["Troisième copie : une branche infinie.", { t: "Que penses-tu de cette copie ?", fort: true }],
        pari: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1400 }],
          ...VF([
            [`second calcul requis : lim (f(x) − ${T.Q3.a}x) manque`, true, `Oui : si lim (<i>f</i>(<i>x</i>) − ${T.Q3.a}<i>x</i>) est finie, c’est une asymptote oblique ; si elle est infinie, c’est une branche parabolique.`],
            ["aucune erreur : une limite finie non nulle suffit", false, `Pour 2<i>x</i> + √<i>x</i>, le rapport tend aussi vers ${T.Q3.a}, mais l’écart √<i>x</i> tend vers +∞ : pas d’asymptote oblique.`, "Pour f(x) = 2x + √x, la droite y = 2x est-elle asymptote oblique ?"],
            [`la limite vaut ${T.Q3.a} : c’est une asymptote horizontale`, false, `Tu as confondu lim <i>f</i>(<i>x</i>)/<i>x</i> = ${T.Q3.a} avec lim <i>f</i>(<i>x</i>) = ${T.Q3.a}.`, "A-t-on calculé la limite de f(x) ou celle de f(x)/x ?"],
          ]),
        },
      },
      {
        cle: "fin", beat: 9, scene: "end", set: { n: 0 }, seq: [{ p: { n: 6 }, d: 3200, w: 300 }],
        text: ["Fin de la leçon « Dérivation et étude de fonctions »."], html: () => profileHTML(),
      },
    ];

    const insec = (s) => (typeof s === "string"
      ? s.replace(/ (&lt;|&gt;|>) /g, "\u00a0$1\u00a0")
        .replace(/(≠|=|≤|≥|∈|∉) (?=\S)/g, "$1\u00a0")
        .replace(/(\S) ([+−×·]) (?=\S)/g, "$1\u00a0$2\u00a0")
        .replace(/(\d) (m\/s²?|m|s|kg|N|J|W|cm)(?![\wÀ-ÿ])/g, "$1\u00a0$2")
        .replace(/\]−/g, "]\u2060−")
        .replace(/\((\d+), (\d+)\)/g, "($1,\u00a0$2)")
        .replace(/(<i>[^<]*<\/i>[′″]\((?:<i>[^<]*<\/i>|[^)<]){1,16}\))/g, '<span class="nw">$1</span>')
        .replace(/(^|[\s(])([A-Za-z][′″]\([A-Za-z0-9+−]{1,8}\))/g, '$1<span class="nw">$2</span>')
      : s);
    const insecT = (v) => (typeof v === "function" ? () => insecT(v()) : Array.isArray(v) ? v.map(insecT) : v && typeof v === "object" && "t" in v ? { ...v, t: insec(v.t) } : insec(v));
    STEPS.forEach((st) => {
      st.text = insecT(st.text);
      const P = st.pari || st.verifie;
      if (P && P.label) P.label = insec(P.label);
      if (P) P.opts.forEach((o) => { o.t = insec(o.t); o.fb = insec(o.fb); if (o.indice) o.indice = insec(o.indice); });
      (st.deriv || []).forEach((x) => { x.r = insec(x.r); });
      if (P && P.apres && P.apres.html) P.apres.html = insec(P.apres.html);
      if (typeof st.html === "function") { const h = st.html; st.html = () => insec(h()); }
    });

    /* ---------- les mots ---------- */
    const mots = {
      "taux-accroissement": { t: "taux d’accroissement", d: "Entre <i>a</i> et <i>a</i> + <i>h</i> (<i>h</i> ≠ 0), le quotient (<i>f</i>(<i>a</i> + <i>h</i>) − <i>f</i>(<i>a</i>))/<i>h</i> : c’est la pente de la sécante joignant les deux points de la courbe." },
      derivable: { t: "dérivable en a", d: "<i>f</i> est dérivable en <i>a</i> quand le taux d’accroissement a une limite finie lorsque <i>h</i> → 0. Cette limite, notée <i>f</i>′(<i>a</i>), est la pente de la tangente au point d’abscisse <i>a</i>." },
      "derivee-seconde": { t: "dérivée seconde", d: "La dérivée de <i>f</i>′, notée <i>f</i>″. Son signe indique comment évolue la pente de la tangente : elle augmente si <i>f</i>″ &gt; 0, elle diminue si <i>f</i>″ &lt; 0." },
      convexe: { t: "courbe convexe", d: "Sur un intervalle où <i>f</i>″ &gt; 0, la courbe se situe au-dessus de chacune de ses tangentes (tournée vers le haut)." },
      concave: { t: "courbe concave", d: "Sur un intervalle où <i>f</i>″ &lt; 0, la courbe se situe en dessous de chacune de ses tangentes (tournée vers le bas)." },
      inflexion: { t: "point d’inflexion", d: "Point (<i>a</i> ; <i>f</i>(<i>a</i>)) du domaine où <i>f</i>″ change de signe : la courbe bascule de convexe à concave (ou l’inverse) et traverse sa tangente." },
      "asymptote-oblique": { t: "asymptote oblique", d: "La droite (Δ) : <i>y</i> = <i>ax</i> + <i>b</i> est asymptote oblique à (<i>C</i><sub>f</sub>) en +∞ (ou −∞) lorsque lim (<i>f</i>(<i>x</i>) − (<i>ax</i> + <i>b</i>)) = 0." },
    };
    Object.values(mots).forEach((m) => { m.d = insec(m.d); });

    /* ---------- la fin de leçon ---------- */
    function profileHTML() {
      const Q = [
        ["q1", "dérivée d’une composée", "exercice 3"],
        ["q2", "f′(a) = 0 et extremum", "exercices 4 et 6"],
        ["q3", "asymptote oblique et second calcul", "exercice 7"],
      ];
      const res = Q.map(([k]) => ctx.juste(k));
      const Vs = STEPS.filter((s) => s.verifie), vok = Vs.filter((s) => ctx.juste(s.k) === true).length;
      const r = (k) => ctx.rep(k), paris = [];
      if (r("bille-pari") != null) paris.push(r("bille-pari") === 0 ? "tu avais prévu la vitesse instantanée" : "la limite de la vitesse moyenne t’a surpris");
      if (r("extremum-pari") != null) paris.push(r("extremum-pari") === 0 ? "tu savais que f′(0) = 0 ne suffit pas" : "le contre-exemple x³ t’a surpris");
      if (r("oblique-pari") != null) paris.push(r("oblique-pari") === 0 ? "tu avais prévu l’écart sans fin sur x + √x" : "le second calcul de branche infinie t’a surpris");
      const ligne = `« Vérifie » réussies du premier coup : ${vok} sur ${Vs.length}.${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
      const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${Q[i][1]} : ${Q[i][2]}</li>`).join("")
        + "<li>· nombre dérivé, tangente et non-dérivabilité : exercice 1</li>"
        + "<li>· dérivées d’un produit et d’un quotient : exercice 2</li>"
        + "<li>· signe de f′ et tableau de variations : exercice 4</li>"
        + "<li>· signe et inéquation sur une courbe : exercice 5</li>"
        + "<li>· concavité et point d’inflexion : exercice 6</li>"
        + "<li>· branches infinies et optimisation : exercice 7</li>";
      const suite = [
        "la fonction réciproque : bijection, intervalle image J = f(I), symétrie par rapport à y = x",
        "la dérivée de la réciproque : (f⁻¹)′(b) = 1 / f′(f⁻¹(b))",
        "en SM seulement : théorème de Rolle, théorème et inégalité des accroissements finis",
      ];
      return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/derivation/exercices">Faire les exercices →</a>`
        + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
        + `<div class="next"><div class="pari-k">La prochaine leçon : fonction réciproque, puis Rolle et accroissements finis (SM)</div><ol>${suite.map((x) => `<li>${x}</li>`).join("")}</ol></div>`
        + `<p class="small">Ses exercices viendront avec elle.</p></details>`);
    }

    /* ---------- contrôles par étape ---------- */
    S.hOk = false; S.hMontre = false; S.hLance = false; S.hEssais = 0; S.hDispo = false;
    const resetS = () => { S.hOk = false; S.hMontre = false; S.hLance = false; S.hEssais = 0; S.hDispo = false; };
    let minuteur = null;
    let boucle = 0;
    const CTL = {
      h: {
        html: () => `<div class="ctl"><label class="sl"><span>Durée <i>h</i> = <output id="oh"></output> s</span><input id="rh" type="range" min="0" max="${T.CRANS_H.length - 1}" step="1" value="0"></label></div><p class="ctl-note" id="hfb"></p><button type="button" class="ctl-btn alt${S.hDispo && !S.hOk && !S.hMontre ? "" : " lg-cache"}" id="montre"${S.hMontre || S.hOk ? " disabled hidden" : ""}>Montre-moi</button>`,
        init() {
          const sc = scenes.der, rh = $("#rh"), bt = $("#montre");
          const idx = () => T.CRANS_H.reduce((m, v, i) => (Math.abs(v - sc.p.h) < Math.abs(T.CRANS_H[m] - sc.p.h) ? i : m), 0);
          const dispo = () => { if (S.hOk || S.hMontre || S.hLance) return; S.hDispo = true; const b = $("#montre"); if (b) b.classList.remove("lg-cache"); };
          const pose = (i) => { sc.p.h = T.CRANS_H[i]; sc.p.cur = 1; sc.p.sec = 1; sc.render(); };
          const sync = () => {
            if (!$("#oh")) return;
            const i = idx(), h = T.CRANS_H[i];
            rh.value = i;
            $("#oh").textContent = h >= 1 ? ent(h) : fr(h, String(h).split(".")[1].length);
            if (h <= T.H_FIN + 1e-9 && !S.hOk && !S.hMontre && !S.hLance) { S.hOk = true; bt.disabled = true; bt.hidden = true; ctx.majNav(); }
            $("#hfb").innerHTML = ty(h <= T.H_FIN + 1e-9
              ? `À <i>h</i> = ${fr(T.H_FIN, 3)} s, la sécante se confond presque avec la tangente et la pente vaut ${fr(T.TAUX_BILLE(T.H_FIN), 3)} m/s.`
              : "Fais glisser la durée h vers la droite. Que devient la pente de la sécante ?");
          };
          rh.addEventListener("input", () => { ctx.stop(); pose(+rh.value); sync(); });
          rh.addEventListener("change", () => { if (S.hOk || S.hMontre || S.hLance) return; S.hEssais++; if (S.hEssais >= 2) dispo(); });
          bt.addEventListener("click", () => {
            if (S.hOk || S.hMontre || S.hLance) return;
            S.hLance = true; bt.disabled = true; bt.hidden = true; ctx.stop();
            const mon = ++boucle;
            (async () => {
              for (let i = idx(); i < T.CRANS_H.length; i++) {
                if (mon !== boucle || !$("#rh")) return;
                pose(i); sync(); await ctx.wait(550);
              }
              sync();
              if (mon === boucle && $("#rh")) { S.hMontre = true; ctx.majNav(); }
            })();
          });
          pose(idx()); sync();
          hooks.frame = sync;
          clearTimeout(minuteur);
          minuteur = setTimeout(() => { const st = ctx.etape(); if (st && st.cle === "bille-curseur") dispo(); }, 20000);
        },
      },
    };

    return {
      BEATS, STEPS, CTL, mots, profileHTML,
      reset() { resetS(); },
      plain: (s) => s.replace(/\+∞/g, " plus l’infini").replace(/−∞/g, " moins l’infini").replace(/≤/g, " inférieur ou égal à ").replace(/≥/g, " supérieur ou égal à ").replace(/≠/g, " différent de "),
      demonter() { boucle++; clearTimeout(minuteur); },
    };
  });
}
