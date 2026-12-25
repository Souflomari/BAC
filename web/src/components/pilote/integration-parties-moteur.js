/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Intégration par parties et applications » (format v3), seconde leçon du chapitre « calcul intégral ».
 * Plan d'auteur : docs/refonte/specs/integration-parties.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Onze parties : l'énigme (l'aire sous ln de 1
 * à e, par une autre région), ce qu'il faut savoir (dériver un produit, intégrer une dérivée), défaire un produit (deux étages sous une dérivée), la formule (le nom, le choix),
 * enchaîner, le retour à l'énigme, sans primitive (encadrer, la pause et le rappel), faire tourner (la tranche,
 * le volume, Ibn al-Haytham, les cm³), deux extraits du bac (2021 et 2022), puis, pour la filière SM, la double
 * intégration par parties et une inégalité par la positivité (bac SM 2019), et le bilan.
 *
 * Les scènes vivent dans integration-parties-scenes-{a,c}.js, les outils et les nombres dans
 * integration-parties-outils.js ; le déroulé, le panneau, les paris, les fiches et les calculs ligne à ligne
 * dans noyau.js. Aucune valeur calculée n'est tapée à la main : elle sort d'un calcul de
 * integration-parties-outils.js (qui contrôle chaque valeur exacte écrite ici par une quadrature).
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./integration-parties-autrement";
import * as T from "./integration-parties-outils";
import { scenesA } from "./integration-parties-scenes-a";
import { scenesC } from "./integration-parties-scenes-c";

const { fr, ent, M, outilsScene, TN, fracTxt, frac6, CRANS_B, nomB, lecB } = T;
const NNB = "\u00a0";
const PIF = (x) => { const f = frac6(x); return f.includes("/") ? f.replace("/", "π/") : `${f}π`; };

export function monterPilote(root) {
  return monterLecon(root, (ctx) => {
    const { scenes, hooks, S } = ctx;
    const $ = ctx.$;
    const O = outilsScene(ctx);
    const { ty } = O;

    const I = (x) => `<i>${x}</i>`;
    const x_ = I("x"), f_ = I("f"), u_ = I("u"), v_ = I("v");
    const EX = `e<sup>${x_}</sup>`;
    const B_ = (a, b) => `<sub>${a}</sub><sup>${b}</sup>`;
    const nw = (h) => `<span class="nw">${h}</span>`;
    const CR = (f, a, b) => nw(`[${f}]${B_(a, b)}`);
    const INT = (a, b, f) => nw(`∫${B_(a, b)} ${f} d${x_}`);
    const sup = (s) => `<sup>${s}</sup>`;
    const e1 = `e${sup(1)}`, e0 = `e${sup(0)}`;
    const ee = (s) => `e${sup(s)}`;
    const INA = `∫${B_(0, "α")}`;

    // le bilan : trois copies à juger, et la fin
    const COPIES = [
      {
        tag: "Copie 1 sur 3",
        copie: [`∫_{0}^{1} *x* e^{*x*} d*x* = [*x* e^{*x*}]_{0}^{1} + ∫_{0}^{1} e^{*x*} d*x*`, `= e + (e − 1) = 2e − 1`],
        lignes: [`∫_{0}^{1} *x* e^{*x*} d*x* = [*x* e^{*x*}]_{0}^{1} − ∫_{0}^{1} e^{*x*} d*x*`, `= e − (e − 1) = ${ent(T.Q1.val)}`],
      },
      {
        tag: "Copie 2 sur 3",
        copie: [`*f*(*x*) = *x* + 1 sur [0 ; 1]`, `*V* = π (∫_{0}^{1} (*x* + 1) d*x*)^{2}`, `= π × (3/2)^{2} = 9π/4 u.v.`],
        lignes: [`*V* = π ∫_{0}^{1} (*x* + 1)^{2} d*x*`, `= π [(*x* + 1)^{3}/3]_{0}^{1} = 7π/3 u.v. ≈ ${fr(T.Q2.val, 2)}`],
      },
      {
        tag: "Copie 3 sur 3",
        copie: [`*J* = [(*x* + 2)^{2} e^{*x*}]_{−1}^{0} − ∫_{−1}^{0} 2(*x* + 2) e^{*x*} d*x*`, `= (4 − e^{−1}) − 1`, `= 3 − 1/e`],
        lignes: [`∫_{−1}^{0} 2(*x* + 2) e^{*x*} d*x* = 2*I* = ${ent(2 * T.Q3.I)}`, `*J* = 4 − 1/e − 2 = 2 − 1/e ≈ ${fr(T.Q3.J, 2)}`],
      },
    ];
    const FIN = [
      ["Intégrer par parties : le crochet [*uv*] moins ∫*u*′*v*.", "La formule est juste avec tout choix ; un seul la simplifie."],
      ["On dérive ce que la dérivée simplifie (*x*, ln) ; on primitive e^{*x*}.", "ln se dérive bien, il se primitive mal."],
      ["La seconde intégrale est souvent déjà connue : on enchaîne.", "Le 2 de *u*′ reste dans l’intégrale ; on évalue tout le crochet."],
      ["Sans primitive, on encadre : *m*(*b* − *a*) ≤ ∫ ≤ *M*(*b* − *a*).", "La longueur *b* − *a* ne s’oublie pas."],
      ["La tranche est un disque : *V* = π ∫ *f*(*x*)² d*x* en u.v., puis *k*³ cm³.", "Le rayon est au carré ; π reste devant."],
      ["Programme SM : deux intégrations par parties de suite.", "Le signe à la seconde, et le 1/2 en simplifiant (*x*²/2)(1/*x*)."],
    ];
    // le bilan sur téléphone : les six lignes passent dans le panneau (la scène les écrirait en 8 px, rognées)
    const md = (s) => s.replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>").replace(/_\{([^}]+)\}/g, "<sub>$1</sub>");
    const FIN_TEL = `<div class="ip-fin-tel">${FIN.map(([a, b]) => `<p class="ip-res"><b>${md(a)}</b> ${md(b)}</p>`).join("")}</div>`;
    scenesA(ctx, O);
    scenesC(ctx, O, COPIES, FIN);
    const ZL = scenes.miroir.defaults, ZA = scenes.aire.defaults;
    const L0 = (f, o = {}) => ({ ...ZL, f, ...o });
    const A0 = (f, o = {}) => ({ ...ZA, f, ...o });

    const BEATS = [
      { name: "L’énigme", court: "Énigme" },
      { name: "Ce qu’il faut savoir", court: "Savoir" },
      { name: "Défaire un produit", court: "Produit" },
      { name: "La formule", court: "Formule" },
      { name: "Enchaîner", court: "Enchaîner" },
      { name: "Retour à l’énigme", court: "Retour" },
      { name: "Sans primitive", court: "Primitive" },
      { name: "Faire tourner", court: "Tourner" },
      { name: "Au bac", court: "Bac" },
      { name: "Programme SM", court: "SM" },
      { name: "Bilan", court: "Bilan" },
    ];
    const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
    // une question : [texte, juste ?, explication, indice (pour une option fausse)]
    const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
    // un `apres` dont le texte dépend du pari : lu au moment où la réponse est résolue
    const APRES = (tex, fn) => ({ tex, get html() { return fn(ctx.rep ? ctx.rep : () => undefined); } });
    // l'énoncé d'un sujet, cité mot pour mot, et ce que la leçon admet : deux blocs séparés
    const ENONCE = (ls) => `<div class="ip-copie ip-sujet">${ls.map((l) => `<p>${l}</p>`).join("")}</div>`;
    const ADMIS = (t, r) => `<details class="ip-admis"><summary>Admis ici${r ? ` : ${r}` : ""}</summary><p>${t}</p></details>`;
    const SAUT = `<button type="button" class="ctl-btn alt saut" data-aller="q1">Passer à la suite →</button>`;
    const PAS = (e) => (e == null ? 0 : e);

    const STEPS = [

      /* ===== 0. l'énigme : l'aire sous ln ===== */
      {
        cle: "ln-pari", beat: 0, scene: "miroir", set: L0("ln", { lnc: 1, reg: 1, pt: 1, tt: 0, b: T.B0 }), d: 1, sujet: "calculer l’aire sous ln sans primitive",
        text: ["Tu sais calculer une aire quand tu as une primitive. Ta table n’en donne aucune pour ln.", { t: "Sans primitive de ln, son aire…", fort: true }],
        pari: {
          apresScene: true,
          ...BET([
            ["ne se calcule pas : on ne peut que l’estimer, à l’œil, entre deux figures", "Pari noté. Regarde de l’autre côté de la courbe."],
            ["se calcule seulement de façon approchée, en la découpant en rectangles", "Pari noté. Regarde de l’autre côté de la courbe."],
            ["se calcule exactement, en passant par une autre région", "Pari noté. Regarde de l’autre côté de la courbe.", 1],
          ]),
          reveal: [
            { p: { mir: 1 }, d: 900 },
            { p: { diag: 1, refl: 1 }, d: 1600 },
            { p: { lm: 1 }, d: 500, w: 200 },
            { p: { lm: 1, refl: 0 }, d: 1300, w: 500 },
            { p: { rect: 1, lr: 1, ls: 1 }, d: 900, w: 200 },
          ],
          apres: APRES(null, (rep) => {
            const r = rep("ln-pari");
            const base = `Le rectangle vaut e. La région miroir vaut e − 1 : c’est l’aire sous exp de 0 à 1, pliée. La région sous ln est le reste : exactement ${ent(T.RETOUR.val)}.`;
            if (r === 0 || r === 1) return `${base} Le triangle sous la corde (≈ ${fr(T.LN.tri, 2)}) et le rectangle de hauteur 1 (≈ ${fr(T.LN.rectUn, 2)}) l’encadrent, c’est vrai ; mais ici une autre région donne la valeur exacte.`;
            if (r === 2) return `${base} Oui : la région miroir est la région sous exp, pliée, et exp a une primitive.`;
            return base;
          }),
        },
      },
      {
        cle: "ln-curseur", beat: 0, scene: "miroir", set: L0("ln", { lnc: 1, reg: 1, pt: 1, mir: 1, rect: 1, lm: 1, lr: 1, ls: 1, lg: 1, tt: 1, b: T.B0 }), d: 1, ctl: "b",
        need: () => !!(S.bOk || S.bMontre), needLabel: "Essaie les quatre bornes", sujet: "le rectangle moins la région miroir",
        text: ["Change la borne.", `Deux questions restent ouvertes : pourquoi ce partage marche-t-il ? Et quand on ne sait pas retourner la courbe (${x_} ${EX}, ${x_} ln ${x_}), que retrancher ?`, { t: "Sous ln : le rectangle moins la région miroir, quelle que soit la borne.", fort: true }],
      },
      /* ===== 1. ce qu'il faut savoir ===== */
      {
        cle: "sav-test", beat: 1, scene: "savoir", set: { q: 1, qr: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0 }, sujet: "dériver un produit",
        text: ["Avant de répondre, un test sur ce que tu as déjà vu : dériver un produit, intégrer une dérivée.", { t: `Que vaut (${x_} ${EX})′ ?`, fort: true }],
        verifie: {
          ...VF([
            [`${x_} ${EX} + ${EX}`, true, `Oui : (<i>uv</i>)′ = <i>u</i>′<i>v</i> + <i>uv</i>′ avec <i>u</i>(${x_}) = ${x_} et <i>v</i>(${x_}) = ${EX}, soit ${EX} + ${x_} ${EX} = (${x_} + 1)${EX}.`],
            [`${EX}`, false, `Tu as multiplié les deux dérivées : (<i>uv</i>)′ = <i>u</i>′<i>v</i> + <i>uv</i>′ ajoute deux termes, elle ne multiplie pas <i>u</i>′ par <i>v</i>′.`, "La règle multiplie-t-elle les deux dérivées, ou ajoute-t-elle deux termes ?"],
            [`${x_} ${EX}`, false, `Tu as traité ${x_} comme une constante : ${x_} a une dérivée, 1, et c’est elle qui donne le terme ${EX}.`, `${x_} n’est pas une constante : où est sa dérivée ?`],
          ]),
          reveal: [{ p: { qr: 1 }, d: 600 }, ...[1, 2, 3, 4, 5, 6, 7].map((i) => ({ p: { ["r" + i]: 1 }, d: 500, w: i === 1 ? 200 : 150 }))],
          apres: { html: `La règle du produit et celle de l’intégrale d’une dérivée : la leçon les fait travailler ensemble.` },
        },
      },

      /* ===== 2. défaire un produit ===== */
      {
        cle: "dessus", beat: 2, scene: "aire", set: A0("xex", { tt: 0, top: 1, xe: 1, tot: 1 }), d: 1, sujet: "l’aire sous une dérivée : F(b) − F(a)",
        text: [`Comme pour ln, ta table ne donne pas de primitive de ${x_} ${EX}. Pars de ce que tu sais : (${x_} ${EX})′ = (${x_} + 1)${EX}.`, { t: `L’aire sous la courbe de (${x_} ${EX})′, de 0 à 1 ?`, fort: true }],
        pari: {
          ...VF([
            [`e = 1 × ${e1} − 0 × ${e0}`, true, `Oui : ${x_} ${EX} est une primitive de (${x_} + 1)${EX}, donc l’aire est F(1) − F(0) = 1 × ${e1} − 0 × ${e0} = e.`],
            [`e + 1/2 = 1 × (1 + 2e)/2`, false, `Tu as lu la courbe comme sa corde : le trapèze de hauteurs 1 et 2e dépasse la région, car la courbe se creuse sous la corde qui joint ses deux bouts.`, "La courbe se creuse sous la corde qui joint ses deux bouts : le trapèze est-il plus grand ou plus petit que la région ?"],
            [`−e = 0 × ${e0} − 1 × ${e1}`, false, `Tu as retranché dans le mauvais sens : F(b) − F(a), c’est la borne du haut d’abord. Une région au-dessus de l’axe a une aire positive.`, "F(b) − F(a) : quelle borne vient en premier ?"],
          ]),
          reveal: [{ p: { lT: 1 }, d: 600 }],
          apres: { tex: [[`\\Big[xe^x\\Big]_0^1=1\\times e^1-0\\times e^0=e`, `[x eˣ]₀¹ = 1 × e¹ − 0 × e⁰ = e`]] },
        },
      },
      {
        cle: "empiler", beat: 2, scene: "aire", set: A0("xex", { tt: 1, top: 1, xe: 1, tot: 0, reg: 1, band: 1, lT: 1 }), d: 1, sujet: "la bande entre deux courbes, de même hauteur qu’eˣ",
        text: [`(${x_} ${EX})′ = ${EX} + ${x_} ${EX}.`, { t: "L’aire de la bande…", fort: true }],
        pari: {
          apresScene: true,
          ...BET([
            [`vaut (1 + e)/2 ≈ ${fr(T.XEX.trapBande, 2)} : un trapèze de hauteurs 1 et e`, "Pari noté. Regarde la bande descendre."],
            [`vaut √e ≈ ${fr(T.XEX.milBande, 2)} : un rectangle à la hauteur du milieu, e<sup>1/2</sup>`, "Pari noté. Regarde la bande descendre."],
            [`vaut e − 1 ≈ ${fr(T.XEX.bande, 2)} : la région sous e<sup>${x_}</sup>, de même hauteur partout`, "Pari noté. Regarde la bande descendre.", 1],
          ]),
          reveal: [{ p: { mv: 1, ex: 1, lb1: 1 }, d: 1800 }, { p: { mv: 0, ex: 0, lb1: 0, lb2: 1 }, d: 1300, w: 700 }],
          apres: APRES(null, (rep) => {
            const r = rep("empiler");
            const base = `Même hauteur en chaque ${x_}, même aire : la bande vaut l’aire sous ${EX}, e − 1. Le tout vaut e.`;
            if (r === 0) return `${base} La bande ne monte pas en ligne droite : ${EX} se courbe sous sa corde, le trapèze la dépasse.`;
            if (r === 1) return `${base} ${EX} se courbe : la moitié droite gagne plus que la moitié gauche ne perd, le rectangle du milieu reste en dessous.`;
            return base;
          }),
        },
      },
      {
        cle: "dessous", beat: 2, scene: "aire", set: A0("xex", { tt: 1, top: 1, xe: 1, reg: 1, band: 1, lT: 1, lb2: 1 }), d: 1, sujet: "le tout moins la bande",
        text: [{ t: `Quelle est l’aire de l’étage du dessous, ${INT(0, 1, `${x_} ${EX}`)} ?`, fort: true }],
        pari: {
          ...VF([
            [`1`, true, `Oui : le dessous et la bande, ensemble, font le tout. Il reste e − (e − 1) = ${ent(T.XEX.dessous)}.`],
            [`2e − 1`, false, `Tu as additionné au lieu de retrancher : le tout contient déjà la bande, et 2e − 1 ≈ ${fr(T.XEX.plus, 2)} dépasse même le tout, e ≈ ${fr(T.XEX.tout, 2)}.`, "Le dessous et la bande, ensemble, font le tout. Que reste-t-il quand on enlève la bande ?"],
            [`e/2`, false, `Tu as multiplié une primitive de ${x_} par une primitive de ${EX} : une primitive d’un produit n’est pas le produit des primitives. Dérive (${x_}²/2)${EX} : tu ne retrouves pas ${x_} ${EX}.`, `Dérive (${x_}²/2)${EX} : retrouves-tu ${x_} ${EX} ?`],
          ]),
          reveal: [{ p: { lD: 1 }, d: 700 }],
          apres: { tex: [[`\\int_0^1 xe^x\\,dx=\\Big[xe^x\\Big]_0^1-\\int_0^1 e^x\\,dx=e-(e-1)=1`, `∫₀¹ x eˣ dx = [x eˣ]₀¹ − ∫₀¹ eˣ dx = e − (e − 1) = 1`]], html: "<b>L’étage du dessous : le tout, moins la bande.</b>" },
        },
      },

      /* ===== 3. la formule ===== */
      {
        cle: "ipp-nom", beat: 3, scene: "aire", set: A0("xex", { tt: 1, top: 1, xe: 1, reg: 1, band: 1, lT: 1, lb2: 1, lD: 1, lg: 0 }), d: 1, seq: [{ p: { lg: 1 }, d: 1, w: 200 }], sujet: "la formule d’intégration par parties",
        text: [`${u_} et ${v_} sont dérivables sur [<i>a</i> ; <i>b</i>], ${u_}′ et ${v_}′ continues : (${u_}${v_})′ = ${u_}′${v_} + ${u_}${v_}′. On intègre de <i>a</i> à <i>b</i> : ${CR(`${u_}${v_}`, "a", "b")} = ${INT("a", "b", `${u_}′${v_}`)} + ${INT("a", "b", `${u_}${v_}′`)}.`, `Ici ${u_}(${x_}) = ${x_} et ${v_}(${x_}) = ${EX}. C’est [[integration-parties|l’intégration par parties]].`, { t: `On échange ∫ ${u_}${v_}′ contre un crochet et ∫ ${u_}′${v_}.`, fort: true, a: 0 }],
        tex: [
          ["\\int_a^b u(x)\\,v'(x)\\,dx=\\Big[u(x)\\,v(x)\\Big]_a^b", "∫ₐᵇ u(x)v′(x) dx = [u(x)v(x)]ₐᵇ"],
          ["\\qquad-\\int_a^b u'(x)\\,v(x)\\,dx", "− ∫ₐᵇ u′(x)v(x) dx"],
        ],
      },
      {
        cle: "choix-pari", beat: 3, scene: "aire", set: A0("xex2", { tt: 0, xe: 1, reg: 1, lg: 0 }), d: 1, sujet: "le choix de u et de v′ change le chemin, pas le résultat",
        text: [`Pour ${INT(0, 1, `${x_} ${EX}`)}, on a pris ${u_}(${x_}) = ${x_} et ${v_}′(${x_}) = ${EX}. Prends l’autre choix : ${u_}(${x_}) = ${EX}, ${v_}′(${x_}) = ${x_}, donc ${v_}(${x_}) = ${x_}²/2.`, { t: "Avec ce choix, la formule…", fort: true }],
        pari: {
          apresScene: true,
          ...BET([
            ["donne 1, aussi vite", "Pari noté. Regarde ce qui reste à intégrer."],
            ["donne 1, par une intégrale plus difficile", "Pari noté. Regarde ce qui reste à intégrer.", 1],
            ["donne un autre nombre que 1", "Pari noté. Regarde ce qui reste à intégrer."],
          ]),
          reveal: [{ p: { top: 1 }, d: 1100 }, { p: { band: 1, lT: 1, lb2: 1 }, d: 800 }, { p: { lD: 1 }, d: 500 }],
          apres: APRES(
            [[`\\int_0^1 xe^x\\,dx=\\Big[\\tfrac{x^2}{2}e^x\\Big]_0^1-\\int_0^1\\tfrac{x^2}{2}\\,e^x\\,dx`, `∫₀¹ x eˣ dx = [(x²/2)eˣ]₀¹ − ∫₀¹ (x²/2)eˣ dx`]],
            (rep) => {
              const r = rep("choix-pari");
              const base = `La formule reste juste avec les deux choix : l’étage du dessous vaut toujours 1. Mais il reste (${x_}²/2)${EX} à intégrer, plus difficile que ${x_} ${EX}. e/2, c’était un leurre plus haut ; ici, c’est seulement le crochet. On dérive le facteur que la dérivée simplifie (${x_} devient 1) ; on primitive celui qui reste simple (${EX} reste ${EX}).`;
              if (r === 0) return `Le degré est monté : ${x_} est devenu ${x_}²/2. ${base}`;
              if (r === 2) return `La formule est une égalité : elle donne 1 avec tout choix ; c’est le chemin qui change. ${base}`;
              return base;
            }),
        },
      },
      {
        cle: "choix-ln", beat: 3, scene: "aire", set: A0("x2ln", { tt: 0, reg: 1 }), d: 1, sujet: "dériver ln, primitiver le polynôme",
        text: [`Deux faits : (${x_}²)′ = 2${x_} ; ln′(${x_}) = 1/${x_}.`, { t: `Pour ${INT(1, "e", `${x_}² ln ${x_}`)}, quel choix ?`, fort: true }],
        pari: {
          ...VF([
            [`${u_}(${x_}) = ln ${x_} et ${v_}′(${x_}) = ${x_}²`, true, `Oui : ln se dérive en 1/${x_}, qui mange un ${x_} ; ${x_}² se primitive en ${x_}³/3.`],
            [`${u_}(${x_}) = ${x_}² et ${v_}′(${x_}) = ln ${x_}`, false, `Il faudrait une primitive de ln ${x_}, que ta table n’a pas : c’est ce qu’on cherche à l’énigme. Et ${x_}² dérivé donne 2${x_}, qui ne mange rien.`, `${v_}′ = ln ${x_} demande une primitive de ln ${x_}. Ta table en a-t-elle une ? Et que devient ln ${x_} quand on le dérive ?`],
            [`${u_}(${x_}) = ${x_}² ln ${x_} et ${v_}′(${x_}) = 1`, false, `Avec ${v_}′ = 1, il reste à intégrer ${x_} × (${x_}² ln ${x_})′ : plus compliqué que l’intégrale de départ. La formule sert à échanger un produit contre un plus simple.`, `Avec ${v_}′ = 1, il reste à intégrer ${x_} × (${x_}² ln ${x_})′. Est-ce plus simple ?`],
          ]),
          apres: { tex: [[`\\Big[\\tfrac{x^3}{3}\\ln x\\Big]_1^e-\\int_1^e\\tfrac{x^3}{3}\\cdot\\tfrac1x\\,dx=\\dfrac{e^3}{3}-\\dfrac{e^3-1}{9}=\\dfrac{2e^3+1}{9}`, `[(x³/3) ln x]₁^e − ∫₁^e (x³/3)(1/x) dx = e³/3 − (e³ − 1)/9 = (2e³ + 1)/9`]], html: "<b>ln se dérive bien, il se primitive mal : u = ln x.</b>" },
        },
      },

      /* ===== 4. enchaîner ===== */
      {
        cle: "chaine", beat: 4, scene: "aire", set: A0("x2ex", { tt: 0, top: 1, xe: 1, reg: 1, bo: 1 }), d: 1, sujet: "écrire la formule : le crochet, moins l’intégrale qui reste",
        text: [{ t: "Quelle est la première ligne ?", fort: true }],
        pari: {
          ...VF([
            [`${CR(`${x_}² ${EX}`, 0, 1)} − ${INT(0, 1, `2${x_} ${EX}`)}`, true, `Oui : le crochet porte sur ${u_}${v_} = ${x_}² ${EX}, puis on retranche ∫ ${u_}′${v_}, avec ${u_}′(${x_}) = 2${x_}.`],
            [`${CR(`${x_}² ${EX}`, 0, 1)} + ${INT(0, 1, `2${x_} ${EX}`)}`, false, `Tu as additionné : la formule retranche l’intégrale qui reste, elle ne l’ajoute pas. Ici l’addition donnerait e + 2 ≈ ${fr(T.X2EX.signe, 2)}, plus que le tout.`, "La formule : le crochet moins, ou plus, l’intégrale qui reste ?"],
            [`${CR(`2${x_} ${EX}`, 0, 1)} − ${INT(0, 1, `2${EX}`)}`, false, `Tu as mis ${u_}′ dans le crochet : le crochet porte sur ${u_}${v_}, pas sur ${u_}′${v_}.`, `Dans le crochet : ${u_} × ${v_}, ou ${u_}′ × ${v_} ?`],
          ]),
          reveal: [{ p: { bo: 0, band: 1, lb2: 1 }, d: 900 }],
          apres: { tex: [[`\\Big[x^2e^x\\Big]_0^1=e`, `[x² eˣ]₀¹ = e`]] },
        },
      },
      {
        cle: "chaine-fin", beat: 4, scene: "aire", set: A0("x2ex", { tt: 0, top: 1, xe: 1, reg: 1, band: 1, lb2: 1 }), d: 1, sujet: "enchaîner deux intégrations : la seconde est déjà connue",
        text: [`On a écrit : ${INT(0, 1, `${x_}² ${EX}`)} = e − ${INT(0, 1, `2${x_} ${EX}`)}.`, "Cette intégrale-là, tu l’as presque.", { t: `${INT(0, 1, `${x_}² ${EX}`)} = ?`, fort: true }],
        pari: {
          ...VF([
            ["e − 2", true, `Oui : ∫ 2${x_} ${EX} = 2 × ∫ ${x_} ${EX}, et ∫ ${x_} ${EX} est l’étage du dessous, ${ent(T.XEX.dessous)}.`],
            ["e − 1", false, `Tu as perdu le 2 : ∫ 2${x_} ${EX} = 2 × ∫ ${x_} ${EX} = 2 × 1 = 2, et non 1 : on retranche 2, pas 1.`, `∫ 2${x_} ${EX} = 2 × ∫ ${x_} ${EX}, et ∫ ${x_} ${EX}, c’est l’étage du dessous de « Défaire un produit ». As-tu gardé le 2 ?`],
            ["2 − e", false, `Tu as pris la bande, e − 1, pour l’étage du dessous : e − 2(e − 1) = 2 − e est négatif, alors que ${x_}² ${EX} est positif sur [0 ; 1].`, `${x_}² ${EX} ≥ 0 sur [0 ; 1] : son intégrale peut-elle être négative ?`],
          ]),
          reveal: [{ p: { cut: 1, c1: 1, band: 0, lb2: 0 }, d: 1300 }],
          apres: { tex: [[`\\int_0^1 x^2e^x\\,dx=e-2\\times 1=e-2\\approx ${TN(T.X2EX.val, 2)}`, `∫₀¹ x² eˣ dx = e − 2 × 1 = e − 2 ≈ ${fr(T.X2EX.val, 2)}`]], html: `Contrôle par l’ordre : sur [0 ; 1], ${x_}² ≤ ${x_}, donc ${x_}² ${EX} ≤ ${x_} ${EX}, et e − 2 ≤ 1. <b>Deux intégrations de suite : la seconde est souvent déjà faite.</b>` },
        },
      },

      /* ===== 5. retour à l'énigme ===== */
      {
        cle: "retour-ln", beat: 5, scene: "miroir", set: L0("ln", { lnc: 1, reg: 1, tt: 2, lg: 0, b: T.B0 }), d: 1, sujet: "ln x est un produit : ln x × 1",
        text: () => {
          const r = ctx.rep("ln-pari");
          const q = r === 2 ? "Tu avais parié sur une valeur exacte : voici pourquoi ce partage marche." : r === 0 || r === 1 ? "Tu avais parié qu’on ne pouvait que l’estimer ou l’approcher : la région miroir l’a donnée exactement. Voici pourquoi ce partage marche." : "Voici pourquoi ce partage marche.";
          return ["Deux questions restaient : pourquoi ce partage ? et sans miroir ?", q, { t: "ln x tout seul : peut-on l’intégrer par parties ?", fort: true }];
        },
        pari: {
          ...VF([
            [`on peut : ${u_}(${x_}) = ln ${x_}, ${v_}′(${x_}) = 1`, true, `Oui : ln ${x_} = ln ${x_} × 1. On dérive ln ${x_} (il devient 1/${x_}) et on primitive 1 (il devient ${x_}).`],
            [`on peut : ${u_}(${x_}) = 1, ${v_}′(${x_}) = ln ${x_}`, false, `Tu as mis ln ${x_} en ${v_}′ : il faudrait alors une primitive de ln ${x_}, c’est ce qu’on cherche.`, `${v_}′ = ln ${x_} demande une primitive de ln ${x_} : c’est ce que tu cherches.`],
            [`on ne peut pas : ln ${x_} n’est pas un produit`, false, `Tu as lu ln ${x_} comme un seul terme : ln ${x_} = ln ${x_} × 1, un produit dont un facteur vaut 1.`, `ln ${x_} = ln ${x_} × 1 : un produit dont un facteur vaut 1.`],
          ]),
        },
      },
      {
        cle: "retour-calcul", beat: 5, scene: "miroir", set: L0("ln", { lnc: 1, reg: 1, tt: 2, lg: 0, b: T.B0 }), d: 1, sujet: "le crochet et l’intégrale qui reste pour ln",
        text: [`Avec ${u_}(${x_}) = ln ${x_} et ${v_}′(${x_}) = 1, donc ${v_}(${x_}) = ${x_}.`],
        deriv: [
          { tex: `\\int_1^e\\ln x\\,dx=\\Big[x\\ln x\\Big]_1^e-\\int_1^e x\\cdot\\dfrac1x\\,dx`, alt: "∫₁^e ln x dx = [x ln x]₁^e − ∫₁^e x · (1/x) dx", r: `${u_}′(${x_}) = 1/${x_} et ${v_}(${x_}) = ${x_}.` },
        ],
        pari: {
          label: `La ligne 2${NNB}?`,
          ...VF([
            [`= (e × 1 − 1 × 0) − (e − 1)`, true, `Oui : ln e = 1, ln 1 = 0 ; ∫ 1 d${x_} = ${x_}, de 1 à e : e − 1.`],
            [`= (e × 1 − 1 × 1) − (e − 1)`, false, `Tu as lu ln 1 comme 1 : ln 1 = 0, donc le terme du bas du crochet est 1 × 0.`, "Que vaut ln 1 ?"],
            [`= (e × 1 − 1 × 0) − (1 − e)`, false, `Tu as évalué [${x_}]<sub>1</sub><sup>e</sup> dans le mauvais sens : borne du haut moins borne du bas, e − 1.`, `[${x_}]<sub>1</sub><sup>e</sup> : quelle borne vient en premier ?`],
          ]),
          apres: { tex: [[`=(e\\times1-1\\times0)-(e-1)`, "= (e × 1 − 1 × 0) − (e − 1)"], [`=1`, "= 1"]], html: "Le rectangle de l’énigme était le crochet." },
        },
      },
      {
        cle: "retour-rectangle", beat: 5, scene: "miroir", set: L0("ln", { lnc: 1, reg: 1, mir: 1, rect: 1, tt: 3, lg: 2, b: T.B0 }), d: 1, sujet: "le crochet, l’intégrale cherchée et l’intégrale qui reste sur la figure",
        text: [{ t: `Sur la figure, ${INT(1, "e", `${x_} · (1/${x_})`)} mesure…`, fort: true }],
        pari: {
          ...VF([
            ["la région entre la courbe, les deux axes et la droite y = 1", true, `Oui : ${x_} · (1/${x_}) = 1 et ∫ 1 d${x_} = e − 1, qui est l’aire de la région miroir, entre la courbe, les deux axes et la droite y = 1.`],
            ["la région entre la courbe, l’axe des abscisses et la droite x = e", false, `Cette région est celle de ∫ ln ${x_} d${x_}, l’intégrale cherchée (aire 1), pas celle de l’intégrale qui reste.`, "La région sous ln, c’est ce qu’on cherche, l’aire 1. Laquelle vaut e − 1 ?"],
            ["la région entre les deux axes, la droite x = e et la droite y = 1", false, `Cette région est le rectangle de côtés e et 1 : son aire est le crochet [${x_} ln ${x_}], pas l’intégrale qui reste.`, `Le crochet [${x_} ln ${x_}]<sub>1</sub><sup>e</sup> vaut e × 1 : quelle région a pour côtés e et 1 ? Qu’en retranche-t-on ?`],
          ]),
          reveal: [{ p: { lr: 1, lm: 1, ls: 1 }, d: 800 }],
          apres: { html: `La formule n’a pas besoin du miroir : elle a calculé ${INT(0, 1, `${x_} ${EX}`)}, dont tu ne sais pas retourner la courbe. <b>Intégrer par parties : le rectangle, moins l’autre région.</b>` },
        },
      },

      /* ===== 6. sans primitive ===== */
      {
        cle: "encadrer-pari", beat: 6, scene: "aire", set: A0("enc", { tt: 0, reg: 1 }), d: 1, sujet: "encadrer une intégrale sans primitive",
        text: [`En PC et SVT, aucune formule du programme ne donne de primitive de ${f_}. Sur [0 ; 2], ${f_} décroît de ${f_}(0) = ${ent(T.ENC.f0)} à ${f_}(2) = ${ent(T.ENC.f2)}.`, { t: `Sans primitive, K = ${INT(0, 2, `${f_}(${x_})`)}…`, fort: true }],
        pari: {
          apresScene: true,
          ...BET([
            ["ne s’encadre pas non plus", "Pari noté. Regarde."],
            [`vaut ${ent(T.ENC.corde)}, le trapèze sous la corde`, "Pari noté. Regarde."],
            ["se coince entre deux rectangles", "Pari noté. Regarde.", 1],
          ]),
          reveal: [{ p: { rm: 1 }, d: 900 }, { p: { rM: 1 }, d: 900, w: 200 }],
          apres: APRES(
            [["m\\le f(x)\\le M\\ \\text{sur }[a\\,;b]\\quad(a\\le b)", "m ≤ f(x) ≤ M sur [a ; b] (a ≤ b)"], ["\\Longrightarrow\\ m(b-a)\\le\\int_a^b f(x)\\,dx\\le M(b-a)", "⟹ m(b − a) ≤ ∫ₐᵇ f(x) dx ≤ M(b − a)"]],
            (rep) => {
              const r = rep("encadrer-pari");
              const base = `Encadrer : c’est l’ordre appliqué aux constantes <i>m</i> et <i>M</i> : ∫<sub><i>a</i></sub><sup><i>b</i></sup> <i>m</i> d${x_} = <i>m</i>(<i>b</i> − <i>a</i>). On l’appelle [[inegalite-moyenne|l’inégalité de la moyenne]].`;
              if (r === 0) return `Pas de valeur exacte ici, mais deux rectangles qui la coincent. ${base}`;
              if (r === 1) return `Ce serait l’aire sous la corde ; en 1, la courbe passe dessous : ${fracTxt(T.ENC.f1)} contre ${ent(T.ENC.c1)}. ${base}`;
              return base;
            }),
        },
      },
      {
        cle: "moyenne-ineg", beat: 6, scene: "aire", set: A0("enc", { tt: 0, reg: 1, rm: 1, rM: 1, cot: 1 }), d: 1, sujet: "l’inégalité de la moyenne : la longueur de l’intervalle",
        text: [{ t: "L’inégalité de la moyenne donne…", fort: true }],
        pari: {
          ...VF([
            [`${ent(T.ENC.rm)} ≤ K ≤ ${ent(T.ENC.rM)}`, true, `Oui : ${ent(T.ENC.m)} × ${ent(T.ENC.b - T.ENC.a)} ≤ K ≤ ${ent(T.ENC.M)} × ${ent(T.ENC.b - T.ENC.a)}.`],
            [`${ent(T.ENC.m)} ≤ K ≤ ${ent(T.ENC.M)}`, false, `Tu as gardé les hauteurs sans la longueur : ∫ ${ent(T.ENC.m)} d${x_} vaut ${ent(T.ENC.m)}(<i>b</i> − <i>a</i>), pas ${ent(T.ENC.m)}. L’encadrement ${ent(T.ENC.m)} ≤ K ≤ ${ent(T.ENC.M)} est même faux : K ≈ ${fr(T.ENC.K, 2)}.`, `∫₀² 1 d${x_} vaut-il 1 ?`],
            [`${ent(T.ENC.haut0)} ≤ K ≤ ${ent(T.ENC.hautB)}`, false, `Tu as pris les bornes de ${x_} comme encadrement de ${f_}(${x_}) : <i>m</i> et <i>M</i> encadrent ${f_}(${x_}), pas ${x_}. Et ${ent(T.ENC.haut0)} ≤ K ≤ ${ent(T.ENC.hautB)} est faux : K ≈ ${fr(T.ENC.K, 2)}.`, `<i>m</i> et <i>M</i> encadrent ${f_}(${x_}), ou ${x_} ?`],
          ]),
          reveal: [{ p: { aires: 1 }, d: 700 }],
          apres: { html: `K ≈ ${fr(T.ENC.K, 2)} (calcul de la leçon) : entre ${ent(T.ENC.rm)} et ${ent(T.ENC.rM)}.` },
        },
      },
      {
        cle: "rappel", beat: 6, scene: "aire", set: A0("xemx", { tt: 0, reg: 1 }), d: 1, sujet: "écrire la première ligne de l’intégration par parties",
        text: ["Mi-parcours : c’est le bon moment pour une pause, puis un rappel.", { t: `Avec ${u_}(${x_}) = ${x_} et ${v_}′(${x_}) = e<sup>−${x_}</sup>, ${INT(0, 1, `${x_} e<sup>−${x_}</sup>`)} = …`, fort: true }],
        verifie: {
          ...VF([
            [`${CR(`−${x_} e<sup>−${x_}</sup>`, 0, 1)} − ${INT(0, 1, `(−e<sup>−${x_}</sup>)`)}`, true, `Oui : ${v_}(${x_}) = −e<sup>−${x_}</sup>, le crochet porte sur ${u_}${v_}, et on retranche ∫ ${u_}′${v_}.`],
            [`${CR(`−${x_} e<sup>−${x_}</sup>`, 0, 1)} + ${INT(0, 1, `(−e<sup>−${x_}</sup>)`)}`, false, `Tu as additionné : la formule retranche l’intégrale qui reste.`, "Le crochet moins, ou plus, l’intégrale qui reste ?"],
            [`${CR(`${x_} e<sup>−${x_}</sup>`, 0, 1)} − ${INT(0, 1, `e<sup>−${x_}</sup>`)}`, false, `Tu as pris e<sup>−${x_}</sup> pour sa propre primitive : (e<sup>−${x_}</sup>)′ = −e<sup>−${x_}</sup>, donc ${v_}(${x_}) = −e<sup>−${x_}</sup>.`, `Dérive e<sup>−${x_}</sup> : retrouves-tu e<sup>−${x_}</sup> ?`],
          ]),
          apres: { html: `Le crochet moins l’intégrale qui reste ; et ${v_} est une primitive de ${v_}′ : (−e<sup>−${x_}</sup>)′ = e<sup>−${x_}</sup>.` },
        },
      },

      /* ===== 7. faire tourner ===== */
      {
        cle: "coupe-pari", beat: 7, scene: "aire", set: A0("racine", { tt: 0, reg: 1, cont: 1, lc: 1, seg: 1, xt: T.RAC.xt }), d: 1, sujet: "la coupe d’un solide de révolution est un disque",
        text: ["La région tourne d’un tour complet autour de l’axe des abscisses : elle engendre un solide. Coupe-le en x, perpendiculairement à l’axe.", { t: "La coupe est…", fort: true }],
        pari: {
          apresScene: true,
          ...BET([
            [`un disque plein, de rayon ${f_}(${x_})`, "Pari noté. Regarde le segment tourner.", 1],
            [`un cercle de rayon ${f_}(${x_}), sans intérieur`, "Pari noté. Regarde le segment tourner."],
            [`un segment, de longueur ${f_}(${x_})`, "Pari noté. Regarde le segment tourner."],
          ]),
          reveal: [{ p: { rot: 1 }, d: 1800 }, { p: { med: 1 }, d: 700, w: 200 }],
          apres: APRES(null, (rep) => {
            const r = rep("coupe-pari");
            const base = `Tous les points du segment décrivent des cercles, de plus en plus petits vers l’axe : ils remplissent un disque.`;
            if (r === 1) return `Seul le bout du segment décrit le cercle de rayon ${f_}(${x_}) ; ses autres points décrivent des cercles plus petits, qui remplissent le disque.`;
            if (r === 2) return `Le segment tourne avec la région : il balaie une surface. ${base}`;
            return base;
          }),
        },
      },
      {
        cle: "tranche", beat: 7, scene: "aire", set: A0("racine", { tt: 1, reg: 1, cont: 1, lc: 1, seg: 1, rot: 1, med: 1, xt: T.RAC.xt }), d: 1, sujet: "l’aire de la tranche : π f(x)²",
        text: [{ t: "L’aire de la tranche ?", fort: true }],
        pari: {
          ...VF([
            [`π ${f_}(${x_})${sup(2)}`, true, `Oui : le disque de rayon ${f_}(${x_}) a pour aire π × rayon².`],
            [`2π ${f_}(${x_})`, false, `Tu as pris la longueur du cercle : 2π × rayon est son périmètre, pas l’aire du disque.`, `2π<i>r</i> est la longueur du cercle. L’aire du disque ?`],
            [`π ${f_}(${x_})`, false, `Tu as oublié le carré du rayon : l’aire d’un disque de rayon <i>r</i> est π<i>r</i>², et doubler le rayon quadruple l’aire.`, `L’aire d’un disque de rayon <i>r</i> : π<i>r</i> ou π<i>r</i>² ?`],
          ]),
          apres: { html: "Doubler le rayon quadruple la tranche." },
        },
      },
      {
        cle: "volume-nom", beat: 7, scene: "aire", set: A0("racine", { tt: 2, reg: 1, cont: 1, lc: 1, seg: 1, rot: 1, med: 1, xt: 0 }), d: 1, seq: [{ p: { tr: 1, xt: T.RAC.b }, d: 2600, w: 300 }], sujet: "le volume : π ∫ f(x)² dx, en unités de volume",
        text: [`L’aire accumule des hauteurs ${f_}(${x_}) ; le volume, des tranches π ${f_}(${x_})², de <i>a</i> à <i>b</i> (admis).`, { t: `Le [[solide-revolution|solide]] engendré par la rotation de la courbe de ${f_} autour de l’axe des abscisses a pour volume :`, fort: true, a: 0 }, `Repère orthonormé, ${f_} continue sur [<i>a</i> ; <i>b</i>] ; en [[unite-volume|unités de volume]] (u.v.), le cube construit sur l’unité.`],
        tex: [["V=\\pi\\int_a^b f(x)^2\\,dx", "V = π ∫ₐᵇ f(x)² dx"]],
      },
      {
        cle: "haytham", beat: 7, scene: "aire", tag: "vers 1000", set: A0("arche", { tt: 0, reg: 1, mirror: 1, rect: 1 }), d: 1, sujet: "le volume ne suit pas l’aire : le rayon compte au carré",
        text: ["Vers l’an 1000, Ibn al-Haytham fait tourner une arche de parabole autour de sa base.", `L’arche occupe les ${fracTxt(T.ARCHE.rapport)} de son rectangle : ${INT("−1", 1, `(1 − ${x_}²)`)} = ${fracTxt(T.ARCHE.aire)}, et le rectangle vaut ${ent(T.ARCHE.rect)}.`, { t: "Le solide, comparé au cylindre qui l’enveloppe, en occupe…", fort: true }],
        pari: {
          apresScene: true,
          ...BET([
            [`les ${fracTxt(T.ARCHE.rapport)} : comme l’arche dans son rectangle`, "Pari noté. Regarde son calcul."],
            [`plus des ${fracTxt(T.ARCHE.rapport)} : en tournant, tout grossit, le haut davantage`, "Pari noté. Regarde son calcul."],
            [`moins des ${fracTxt(T.ARCHE.rapport)} : les bouts, bas, comptent moins une fois au carré`, "Pari noté. Regarde son calcul.", 1],
          ]),
          reveal: [{ p: { cyl: 1 }, d: 1000 }],
          apres: {
            tex: [
              ["V=\\pi\\int_{-1}^{1}(1-x^2)^2\\,dx=\\pi\\left(2-\\dfrac43+\\dfrac25\\right)=\\dfrac{16\\pi}{15}", "V = π ∫₋₁¹ (1 − x²)² dx = π (2 − 4/3 + 2/5) = 16π/15"],
              ["\\dfrac{16\\pi}{15}\\div 2\\pi=\\dfrac{8}{15}", "16π/15 ÷ 2π = 8/15"],
              ["\\dfrac{8}{15}<\\dfrac{10}{15}=\\dfrac23", "8/15 < 10/15 = 2/3"],
            ],
            html: `Ibn al-Haytham trouve 8/15 du cylindre. Près des bouts, les tranches sont petites, et le carré les rend plus petites encore. Sans le carré, on retrouverait 2/3. <b>Le rayon compte au carré : un volume ne suit pas l’aire.</b>`,
          },
        },
      },
      {
        cle: "volume-calc", beat: 7, scene: "aire", set: A0("racine", { tt: 3, reg: 1, cont: 1, lc: 1, seg: 1, rot: 1, xt: T.RAC.xt }), d: 1, sujet: "calculer V = π ∫ f(x)² dx",
        text: [{ t: "V = ?", fort: true }],
        pari: {
          ...VF([
            [`${ent(T.RAC.k)}π u.v.`, true, `Oui : (√${x_})² = ${x_}, et ∫ de 0 à 4 de ${x_} d${x_} = ${ent(T.RAC.sansPi)}.`],
            [`${PIF(T.RAC.sansCarre / T.PI)} u.v.`, false, `Tu as oublié le carré : π ∫ √${x_} d${x_} = ${PIF(T.RAC.sansCarre / T.PI)} intègre le rayon ${f_}(${x_}), alors que la tranche a pour aire π ${f_}(${x_})².`, `La tranche a pour aire π ${f_}(${x_})². Où est le carré ?`],
            [`${ent(T.RAC.sansPi)} u.v.`, false, `Tu as perdu π : la tranche est un disque d’aire π ${f_}(${x_})², et π reste devant l’intégrale.`, `La tranche a pour aire π ${f_}(${x_})² : où est passé π ?`],
          ]),
          apres: { tex: [[`V=\\pi\\int_0^4(\\sqrt x)^2\\,dx=\\pi\\int_0^4x\\,dx`, "V = π ∫₀⁴ (√x)² dx = π ∫₀⁴ x dx"], [`=\\pi\\Big[\\dfrac{x^2}{2}\\Big]_0^4=${TN(T.RAC.k, 0)}\\pi\\ \\text{u.v.}`, `= π [x²/2]₀⁴ = ${ent(T.RAC.k)}π u.v.`]], html: "Le carré fait disparaître la racine." },
        },
      },
      {
        cle: "cm3", beat: 7, scene: "aire", set: A0("cm", { tt: 0, reg: 1 }), d: 1, sujet: "convertir des unités de volume en cm³ : k³",
        text: [`Le repère est orthonormé, d’unité ${ent(T.CM.k)} cm.`, { t: `${ent(T.RAC.k)}π u.v. vaut…`, fort: true }],
        pari: {
          ...VF([
            [`${ent(T.CM.bonne)}π cm³`, true, `Oui : 1 u.v. est un cube d’arête ${ent(T.CM.k)} cm, soit ${ent(T.CM.k)} × ${ent(T.CM.k)} × ${ent(T.CM.k)} = ${ent(T.CM.uv)} cm³.`],
            [`${ent(T.CM.k2)}π cm³`, false, `Tu as multiplié par ${ent(T.CM.k)}² : c’est le facteur d’une aire. Un volume se mesure avec une dimension de plus.`, `Une u.a. vaut ${ent(T.CM.k)} × ${ent(T.CM.k)} cm². Une u.v. est un cube : combien de cm³ ?`],
            [`${ent(T.CM.k1)}π cm³`, false, `Tu as multiplié par ${ent(T.CM.k)}, le facteur d’une longueur. Un volume se mesure avec trois dimensions.`, `Une u.a. vaut ${ent(T.CM.k)} × ${ent(T.CM.k)} cm². Une u.v. est un cube : combien de cm³ ?`],
          ]),
          apres: { html: `1 u.v. = ${ent(T.CM.k)} × ${ent(T.CM.k)} × ${ent(T.CM.k)} = ${ent(T.CM.uv)} cm³. Avec « unité : 1 cm », 1 u.v. = 1 cm³. On convertit à la fin.` },
        },
      },
      {
        cle: "volume-ln", beat: 7, scene: "aire", set: A0("lnr", { tt: 0, reg: 1, cont: 1 }), d: 1, sujet: "le volume qui retombe sur une intégrale par parties",
        text: [{ t: `Quel est le volume du solide engendré par la rotation de la courbe de ${f_} autour de l’axe des abscisses ?`, fort: true }],
        verifie: {
          ...VF([
            ["π u.v.", true, `Oui : ${f_}(${x_})² = ln ${x_}, et ∫ de 1 à e de ln ${x_} d${x_} = ${ent(T.RETOUR.val)}.`],
            ["πe u.v.", false, `Tu as gardé le crochet seul : l’intégrale qui reste, e − 1, se retranche. [${x_} ln ${x_}] de 1 à e vaut e, mais ce n’est pas toute la formule.`, "Le crochet est-il toute la formule ?"],
            ["π/2 u.v.", false, `Tu as pris (ln ${x_})²/2 pour une primitive de ln ${x_} : sa dérivée est (ln ${x_})/${x_}, pas ln ${x_}.`, `${f_}(${x_})² = ? Cette intégrale, tu l’as déjà calculée par parties.`],
          ]),
          apres: { html: `${f_}(${x_})² = ln ${x_} : l’intégrale de l’énigme, ${INT(1, "e", `ln ${x_}`)} = ${ent(T.RETOUR.val)}. V = π × ${ent(T.RETOUR.val)} = π u.v.` },
        },
      },

      /* ===== 8. au bac ===== */
      {
        cle: "bac", beat: 8, scene: "aire", set: A0("bac21", { tt: 0, reg: 1 }), d: 1, sujet: "premier geste : choisir u et v′ pour x ln x",
        text: ["Bac 2021, session normale (problème, question 5-a). À toi de compléter la copie.", { t: "Quel est le premier geste ?", fort: true }],
        html: () => ENONCE([`5. a) (0,5) En utilisant une intégration par parties, montrer que ${M("\\displaystyle\\int_1^e x\\ln x\\, dx = \\dfrac{1 + e^2}{4}", "∫₁^e x ln x dx = (1 + e²)/4")}`]),
        pari: {
          ...VF([
            [`poser ${u_}(${x_}) = ln ${x_} et ${v_}′(${x_}) = ${x_}`, true, `Oui : ln ${x_} se dérive en 1/${x_}, qui mange le ${x_} ; ${x_} se primitive en ${x_}²/2.`],
            [`poser ${u_}(${x_}) = ${x_} et ${v_}′(${x_}) = ln ${x_}`, false, `Tu as mis ln ${x_} en ${v_}′ : il faudrait une primitive de ln ${x_}, et ${x_} dérivé ne simplifie rien.`, `${v_}′ = ln ${x_} : as-tu une primitive de ln ${x_} dans ta table ?`],
            [`poser ${u_}(${x_}) = 1 et ${v_}′(${x_}) = ${x_} ln ${x_}`, false, `Avec ${v_}′ = ${x_} ln ${x_}, ${v_} serait une primitive de ${x_} ln ${x_}, c’est ce qu’on cherche : la formule ne simplifie rien.`, `Avec ${v_}′ = ${x_} ln ${x_}, il faut déjà connaître une primitive de ${x_} ln ${x_} : c’est la question.`],
          ]),
          apres: { html: "On dérive ln, on primitive x." },
        },
      },
      {
        cle: "bac-calc", beat: 8, scene: "aire", set: A0("bac21", { tt: 0, reg: 1 }), d: 1, sujet: "écrire les lignes de l’intégration par parties pour x ln x",
        text: ["Les lignes 1 et 2 de la copie, chacune avec sa pensée d’expert.", `Barème imprimé du sujet : question 5-a, 0,5 point.`],
        deriv: [
          { tex: `u(x)=\\ln x,\\ u'(x)=\\dfrac1x\\ ;\\quad v'(x)=x,\\ v(x)=\\dfrac{x^2}{2}`, alt: "u(x) = ln x, u′(x) = 1/x ; v′(x) = x, v(x) = x²/2", r: `<i>Pensée</i> : « Un produit ${x_} × ln ${x_}, pas de primitive dans la table : par parties. Lequel dériver ? ln ${x_}, qui devient 1/${x_} et mangera le ${x_}. ${x_} se primitive en ${x_}²/2. » Hypothèses : ${u_} et ${v_} dérivables sur [1 ; e], ${u_}′ et ${v_}′ continues.` },
          { tex: `\\begin{aligned}\\int_1^e x\\ln x\\,dx&=\\Big[\\tfrac{x^2}{2}\\ln x\\Big]_1^e\\\\&\\quad-\\int_1^e\\tfrac{x^2}{2}\\cdot\\tfrac1x\\,dx\\end{aligned}`, alt: "∫₁^e x ln x dx = [(x²/2) ln x]₁^e − ∫₁^e (x²/2)(1/x) dx", r: `<i>Pensée</i> : « J’écris la formule sans rien calculer. »` },
        ],
        pari: {
          label: `La ligne 3${NNB}?`,
          ...VF([
            [`= e²/2 − ${CR(`${x_}²/4`, 1, "e")}`, true, `Oui : le crochet vaut (e²/2) ln e − (1/2) ln 1 = e²/2, et (${x_}²/2)(1/${x_}) = ${x_}/2, de primitive ${x_}²/4.`],
            [`= e²/2 − 1/2 − ${CR(`${x_}²/4`, 1, "e")}`, false, `Tu as lu ln 1 comme 1 : ln 1 = 0, donc le terme du bas du crochet est nul.`, "Que vaut ln 1 ?"],
            [`= e²/2 − ${CR(`${x_}²/2`, 1, "e")}`, false, `Tu as perdu le facteur 1/2 en simplifiant : (${x_}²/2)(1/${x_}) = ${x_}/2, de primitive ${x_}²/4, pas ${x_}²/2.`, `(${x_}²/2) × (1/${x_}) : simplifie, puis cherche une primitive.`],
          ]),
          reveal: [{ p: { val: 1 }, d: 800 }],
          apres: {
            tex: [
              [`=\\dfrac{e^2}{2}-\\Big[\\dfrac{x^2}{4}\\Big]_1^e`, "= e²/2 − [x²/4]₁^e"],
              [`=\\dfrac{e^2}{2}-\\Big(\\dfrac{e^2}{4}-\\dfrac14\\Big)`, "= e²/2 − (e²/4 − 1/4)"],
              [`=\\dfrac{1+e^2}{4}`, "= (1 + e²)/4"],
            ],
            html: `<i>Pensée</i> : « Le crochet d’abord, borne du haut moins borne du bas ; puis je simplifie ce qui reste. » ln e = 1, ln 1 = 0 ; (${x_}²/2)(1/${x_}) = ${x_}/2, de primitive ${x_}²/4. Je retrouve l’énoncé : c’est le contrôle, ≈ ${fr(T.B21.val, 2)}. La question 5-b, en renvoi : « En déduire : ${INT(1, "e", `${f_}(${x_})`)} », avec ${f_}(${x_}) = 2${x_} ln ${x_} − 2${x_}, la fonction du sujet : 2 × (1 + e²)/4 − 2 ${INT(1, "e", x_)} = (3 − e²)/2 ≈ ${fr(T.B21.f, 2)}, par linéarité.`,
          },
        },
      },
      {
        cle: "bac-2", beat: 8, scene: "aire", set: A0("bac22", { tt: 0, reg: 1 }), d: 1, sujet: "écrire la formule avec u′(x) = 2(x + 1) : le 2 suit dans l’intégrale",
        text: ["Bac 2022, session normale (exercice 4, question 1-b). À toi de compléter la copie.", `Ligne 1 écrite : ${u_}(${x_}) = (${x_} + 1)² ; ${v_}′(${x_}) = ${EX}, ${v_}(${x_}) = ${EX}.`, { t: "Quelle est la ligne 2 ?", fort: true }],
        html: () => ENONCE([
          `b) (0,75) À l’aide d’une intégration par parties calculer ${I("J")} = ${M("\\displaystyle\\int_{-1}^0 (x+1)^2 e^x\\, dx", "∫_{−1}^0 (x + 1)² eˣ dx")}`,
        ]) + ADMIS([
          `On considère la fonction ${I("h")} définie sur ${M("\\mathbb{R}", "ℝ")} par ${I("h")}(${x_}) = (${x_}+1)${EX}`,
          `1. a) (0,75) Vérifier que ${M("x \\mapsto xe^x", "x ↦ x eˣ")} est une primitive de la fonction ${I("h")} sur ${M("\\mathbb{R}", "ℝ")} ; puis calculer ${I("I")} = ${M("\\displaystyle\\int_{-1}^0 h(x)\\,dx", "∫_{−1}^0 h(x) dx")}`,
          `La question 1-a est supposée traitée : ${x_} ↦ ${x_} ${EX} est une primitive de ${I("h")}, et ${I("I")} = ${M("[xe^x]_{-1}^0=0-(-e^{-1})=\\dfrac{1}{e}", "[x eˣ]_{−1}^0 = 0 − (−e^{−1}) = 1/e")}.`,
        ].join("</p><p>"), "le début de l’énoncé et 1-a"),
        pari: {
          ...VF([
            [`${I("J")} = ${CR(`(${x_} + 1)² ${EX}`, "−1", 0)} − ${INT("−1", 0, `2(${x_} + 1)${EX}`)}`, true, `Oui : ${u_}′(${x_}) = 2(${x_} + 1), le 2 suit dans l’intégrale, et on retranche.`],
            [`${I("J")} = ${CR(`(${x_} + 1)² ${EX}`, "−1", 0)} − ${INT("−1", 0, `(${x_} + 1)${EX}`)}`, false, `Tu as perdu le 2 de ${u_}′ : la dérivée de (${x_} + 1)² est 2(${x_} + 1), et ce 2 reste dans l’intégrale.`, `Dérive (${x_} + 1)² : que devient le 2 ?`],
            [`${I("J")} = ${CR(`(${x_} + 1)² ${EX}`, "−1", 0)} + ${INT("−1", 0, `2(${x_} + 1)${EX}`)}`, false, `Tu as additionné : la formule retranche l’intégrale qui reste.`, "Le crochet moins, ou plus, l’intégrale qui reste ?"],
          ]),
          apres: { html: `${u_}′(${x_}) = 2(${x_} + 1) : le 2 suit dans l’intégrale.` },
        },
      },
      {
        cle: "bac-2-calc", beat: 8, scene: "aire", set: A0("bac22", { tt: 0, reg: 1 }), d: 1, sujet: "évaluer le crochet : (−1 + 1)² vaut 0",
        text: [`Les lignes 1 et 2 sont écrites : ${I("J")} = ${CR(`(${x_} + 1)² ${EX}`, "−1", 0)} − ${INT("−1", 0, `2(${x_} + 1)${EX}`)}.`, { t: "Quelle est la ligne 3, le crochet ?", fort: true }],
        pari: {
          ...VF([
            [`= 1 × ${e0} − 0 × e${sup("−1")} = 1`, true, `Oui : en 0, (0 + 1)² = 1 et ${e0} = 1 ; en −1, (−1 + 1)² = 0. Borne du haut moins borne du bas.`],
            [`= 1 × ${e0} − 1 × e${sup("−1")} = 1 − e${sup("−1")}`, false, `Tu as lu (−1 + 1)² comme 1 : (−1 + 1)² = 0, donc le terme du bas est nul.`, "(−1 + 1)² = ?"],
            [`= 0 × e${sup("−1")} − 1 × ${e0} = −1`, false, `Tu as évalué dans le mauvais sens : borne du haut moins borne du bas.`, "Quelle borne vient en premier ?"],
          ]),
          apres: { tex: [[`\\Big[(x+1)^2e^x\\Big]_{-1}^{0}=1\\times e^0-0\\times e^{-1}=1`, "[(x + 1)² eˣ]_{−1}^0 = 1 × e⁰ − 0 × e^{−1} = 1"]] },
        },
      },
      {
        cle: "bac-2-fin", beat: 8, scene: "aire", set: A0("bac22", { tt: 0, reg: 1 }), d: 1, sujet: "reconnaître 2I : la question précédente sert",
        text: [`Lignes 1 à 3 écrites : ${I("J")} = 1 − ${INT("−1", 0, `2(${x_} + 1)${EX}`)}. La question 1-a a donné ${I("I")} = 1/e.`, { t: "Quelle est la ligne 4 ?", fort: true }],
        pari: {
          ...VF([
            [`${INT("−1", 0, `2(${x_} + 1)${EX}`)} = 2${I("I")} = 2/e`, true, `Oui : 2(${x_} + 1)${EX} = 2${I("h")}(${x_}), donc l’intégrale vaut 2${I("I")}.`],
            [`${INT("−1", 0, `2(${x_} + 1)${EX}`)} = ${I("I")} = 1/e`, false, `Tu as perdu le 2 : 2${I("h")}(${x_}) a pour intégrale 2${I("I")}, pas ${I("I")}.`, `2(${x_} + 1)${EX} = 2${I("h")}(${x_}). Que vaut ∫ 2${I("h")} ?`],
            [`${INT("−1", 0, `2(${x_} + 1)${EX}`)} = 2${CR(`(${x_} + 1)${EX}`, "−1", 0)} = 2`, false, `Tu as pris ${I("h")} pour sa primitive : le crochet porte sur ${x_} ${EX}, une primitive de ${I("h")}, pas sur ${I("h")}.`, `Le crochet porte-t-il sur ${I("h")}, ou sur une primitive de ${I("h")} ? Relis 1-a.`],
          ]),
          reveal: [{ p: { val: 1 }, d: 800 }],
          apres: { tex: [[`J=1-\\dfrac{2}{e}\\approx ${TN(T.B22.J, 2)}`, `J = 1 − 2/e ≈ ${fr(T.B22.J, 2)}`]], html: "Barème imprimé du sujet : 1-b, 0,75 point." },
        },
      },

      {
        cle: "bac-redige", beat: 8, scene: "aire", set: A0("bac23", { tt: 0, reg: 1 }), d: 1, sujet: "rédiger une intégration par parties avec (1 − ln x)²",
        text: ["Un autre sujet, sans aide : Sciences expérimentales 2023, session normale, problème.", "α est un réel entre 0 et 1, environ 0,3. La question 6-a est traitée : sers-t’en. À toi d’écrire la question 6-b en entier."],
        html: () => ENONCE([
          `6. a) (0,5) Vérifier que la fonction ${M("x \\mapsto 2x-x\\ln x", "x ↦ 2x − x ln x")} est une primitive de la fonction ${M("x \\mapsto 1-\\ln x", "x ↦ 1 − ln x")} sur ${M("[\\alpha,1]", "[α, 1]")}`,
          `b) (1) En utilisant une intégration par parties, montrer que ${M("\\displaystyle\\int_{\\alpha}^{1}(1-\\ln x)^2\\,dx", "∫_α^1 (1 − ln x)² dx")} ${M("=5(1-\\alpha)+\\alpha(4-\\ln\\alpha)\\ln\\alpha", "= 5(1 − α) + α(4 − ln α) ln α")}`,
        ]),
        redige: {
          sur: 1, consigne: "Prends une feuille. Écris tes choix, la formule, puis le calcul jusqu’à l’égalité demandée. Ensuite, on compare.",
          indices: [`Il n’y a qu’un facteur visible. Écris 1 × (1 − ln ${x_})² : lequel des deux facteurs vas-tu dériver${NNB}?`, `La dérivée de (1 − ln ${x_})² contient 1/${x_}, qui se simplifie avec ${v_}(${x_}) = ${x_}. La question 6-a te donne la primitive qu’il faut pour l’intégrale qui reste.`],
          lignes: [
            { t: `J’ai écrit mes choix : ${M("u(x)=(1-\\ln x)^2", "u(x) = (1 − ln x)²")}, ${M("v'(x)=1", "v′(x) = 1")}, donc ${M("u'(x)=-\\dfrac{2(1-\\ln x)}{x}", "u′(x) = −2(1 − ln x)/x")} et ${M("v(x)=x", "v(x) = x")}.`, p: 0.25 },
            { t: `J’ai écrit la formule, simplifiée : ${M("\\Big[x(1-\\ln x)^2\\Big]_{\\alpha}^{1}", "[x(1 − ln x)²] de α à 1")} ${M("+\\,2\\displaystyle\\int_{\\alpha}^{1}(1-\\ln x)\\,dx", "+ 2 ∫_α^1 (1 − ln x) dx")}.`, p: 0.25 },
            { t: `J’ai calculé le crochet : ${M("1-\\alpha(1-\\ln\\alpha)^2", "1 − α(1 − ln α)²")}.`, p: 0.125 },
            { t: `J’ai utilisé 6-a : ${M("2\\Big[2x-x\\ln x\\Big]_{\\alpha}^{1}", "2[2x − x ln x] de α à 1")} ${M("=4-4\\alpha+2\\alpha\\ln\\alpha", "= 4 − 4α + 2α ln α")}.`, p: 0.25 },
            { t: `J’ai développé et regroupé : ${M("5-5\\alpha+4\\alpha\\ln\\alpha-\\alpha(\\ln\\alpha)^2", "5 − 5α + 4α ln α − α(ln α)²")}, c’est l’expression demandée.`, p: 0.125 },
          ],
          note: `Un autre choix juste vaut autant : ${u_}(${x_}) = 1 − ln ${x_} et ${v_}′(${x_}) = 1 − ln ${x_}, avec ${v_}(${x_}) = 2${x_} − ${x_} ln ${x_}. Le crochet vaut alors 2 − α(1 − ln α)(2 − ln α), et il reste à ajouter ${M("\\displaystyle\\int_{\\alpha}^{1}(2-\\ln x)\\,dx", "∫_α^1 (2 − ln x) dx")} = 3 − 3α + α ln α. Le sujet compte 1 point ; le partage ligne par ligne est le nôtre.`,
        },
      },

      /* ===== 9. Programme SM ===== */
      {
        cle: "sm-double", beat: 9, scene: "aire", set: A0("xln2", { tt: 0, reg: 1 }), d: 1, sujet: "deux intégrations par parties de suite",
        text: ["Programme SM : deux intégrations par parties. En PC et SVT, la seconde est en général donnée."],
        html: () => SAUT,
        deriv: [
          { tex: `\\begin{aligned}u(x)&=(\\ln x)^2,\\ u'(x)=\\dfrac{2\\ln x}{x}\\\\ v'(x)&=x,\\ v(x)=\\dfrac{x^2}{2}\\end{aligned}`, alt: "u(x) = (ln x)², u′(x) = 2(ln x)/x ; v′(x) = x, v(x) = x²/2", r: "Ligne 1 : ce qu’on dérive, ce qu’on primitive." },
        ],
        pari: {
          label: `La ligne 2${NNB}?`,
          ...VF([
            [`= ${CR(`(${x_}²/2)(ln ${x_})²`, 1, "e")} − ${INT(1, "e", `${x_} ln ${x_}`)}`, true, `Oui : (${x_}²/2) × (2 ln ${x_} / ${x_}) = ${x_} ln ${x_}, le 2 se simplifie avec le 1/2.`],
            [`= ${CR(`(${x_}²/2)(ln ${x_})²`, 1, "e")} − ${INT(1, "e", `2${x_} ln ${x_}`)}`, false, `Tu as perdu le 1/2 en simplifiant : (${x_}²/2) × (2 ln ${x_} / ${x_}) = ${x_} ln ${x_}, pas 2${x_} ln ${x_}.`, `(2 ln ${x_} / ${x_}) × (${x_}²/2) : simplifie.`],
            [`= ${CR(`(${x_}²/2)(ln ${x_})²`, 1, "e")} + ${INT(1, "e", `${x_} ln ${x_}`)}`, false, `Tu as additionné : la formule retranche l’intégrale qui reste.`, "Le crochet moins, ou plus ?"],
          ]),
          apres: { tex: [[`=\\dfrac{e^2}{2}-\\dfrac{1+e^2}{4}`, "= e²/2 − (1 + e²)/4"], [`=\\dfrac{e^2-1}{4}`, "= (e² − 1)/4"]], html: `La seconde intégration est celle du bac 2021 : ${INT(1, "e", `${x_} ln ${x_}`)} = (1 + e²)/4. Donc ${nw("(e² − 1)/4")} ≈ ${fr(T.SMD.val, 2)}.` },
        },
      },
      {
        cle: "sm-inegalite", beat: 9, scene: "aire", set: A0("vide", { tt: 0 }), d: 1, sujet: "prouver une inégalité par la positivité de l’intégrale",
        text: ["Bac SM 2019, session normale, exercice 4, I-5.", { t: `Quelle est la ligne qui donne α ≤ √3 ?`, fort: true }],
        html: () => ENONCE([
          `5. a) (0,25) Vérifier que : ${M("(\\forall x \\in ]-\\infty,\\alpha])\\ ;\\ f(x) \\le 0", "(∀ x ∈ ]−∞, α]) ; f(x) ≤ 0")}`,
          `b) (0,75) Montrer que : ${M("\\displaystyle\\int_0^\\alpha f(x)\\,dx = \\dfrac{2}{3}\\alpha\\left(\\alpha^2 - 3\\right)", "∫₀^α f(x) dx = (2/3)α(α² − 3)")}, en déduire que : ${M("\\dfrac{3}{2} < \\alpha \\le \\sqrt{3}", "3/2 < α ≤ √3")}`,
        ]) + ADMIS([
          `On considère la fonction ${I("f")} définie sur ${M("\\mathbb{R}", "ℝ")} par : ${I("f")}(${x_}) = 4${x_}${M("\\left(e^{-x}+\\dfrac{1}{2}x-1\\right)", "(e^{−x} + x/2 − 1)")}`,
          `5-a et l’égalité de 5-b sont supposées traitées ; 2-c a donné 3/2 &lt; α &lt; 2.`,
        ].join("</p><p>"), "la fonction f, 5-a et 5-b"),
        pari: {
          ...VF([
            [`${f_} ≤ 0 sur [0, α], donc ${INA} ${f_}(${x_}) d${x_} ≤ 0 : α² − 3 ≤ 0`, true, `Oui : ${f_} ≤ 0 sur [0, α], bornes dans l’ordre, donc l’intégrale est négative ; elle vaut (2/3)α(α² − 3), et α &gt; 0 donne α² − 3 ≤ 0.`],
            [`${INA} ${f_}(${x_}) d${x_} est une aire, donc elle est ≥ 0 : α² − 3 ≥ 0`, false, `Tu as lu l’intégrale comme une aire, donc positive : ${f_} est négative sur [0, α], l’intégrale est négative.`, `${f_} ≤ 0 sur [0, α] : quel est le signe de son intégrale ?`],
            [`${f_}(α) = 0, donc ${INA} ${f_}(${x_}) d${x_} = 0 : α² − 3 = 0`, false, `${f_}(α) = 0 dit la valeur de ${f_} en un point, pas l’intégrale sur tout [0, α].`, `${f_}(α) = 0 dit la valeur de ${f_} en un point. L’intégrale porte sur tout [0, α].`],
          ]),
          apres: { html: "Une intégrale d’une fonction négative, bornes dans l’ordre, est négative : c’est la positivité. Comme α &gt; 0, le signe de (2/3)α(α² − 3) est celui de α² − 3." },
        },
      },

      /* ===== 10. bilan ===== */
      {
        cle: "q1", beat: 10, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "le signe de la formule",
        text: [`Trois copies à juger, pour finir. Une copie : « ${INT(0, 1, `${x_} ${EX}`)} = ${CR(`${x_} ${EX}`, 0, 1)} + ${INT(0, 1, EX)} = e + e − 1 = 2e − 1. »`, { t: "Quelle est son erreur ?", fort: true }],
        verifie: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1500 }],
          ...VF([
            [`le signe : on retranche l’intégrale qui reste`, true, `Oui : la formule retranche l’intégrale qui reste, et ${INT(0, 1, `${x_} ${EX}`)} = e − (e − 1) = ${ent(T.Q1.val)}, pas 2e − 1.`],
            [`aucune : les deux morceaux s’additionnent`, false, `Tu as validé l’addition : le crochet est le tout, et l’intégrale qui reste est une partie du tout, qu’on enlève.`, "Le crochet est le tout. L’intégrale qui reste est-elle ajoutée au tout, ou enlevée ?"],
            [`le choix : il fallait ${u_}(${x_}) = ${EX} et ${v_}′(${x_}) = ${x_}`, false, `Tu as cherché l’erreur dans le choix : le choix de la copie est le bon, c’est le signe de la formule qui est faux.`, "Le choix donne-t-il le bon résultat avec le bon signe ?"],
          ]),
        },
      },
      {
        cle: "q2", beat: 10, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "le carré porte sur f(x), avant d’intégrer",
        text: [`Une copie : « ${f_}(${x_}) = ${x_} + 1 sur [0 ; 1]. V = π (${INT(0, 1, `(${x_} + 1)`)})² = π × (3/2)² = 9π/4 u.v. »`, { t: "Quelle est son erreur ?", fort: true }],
        verifie: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1500 }],
          ...VF([
            [`le carré porte sur ${f_}(${x_}) : V = 7π/3 u.v.`, true, `Oui : V = π ∫ (${x_} + 1)² d${x_} = π [(${x_} + 1)³/3] de 0 à 1 = 7π/3, le carré avant d’intégrer.`],
            [`aucune : on intègre, puis on élève au carré`, false, `Tu as validé l’ordre de la copie : la tranche a pour aire π ${f_}(${x_})², le carré est dans l’intégrale.`, `La tranche a pour aire π ${f_}(${x_})² : où est le carré, dans l’intégrale ou dehors ?`],
            [`il manque un facteur 2 : un tour complet vaut 2π`, false, `Tu as cherché un facteur 2π : l’aire du disque est déjà π × rayon², le tour complet est dans le disque.`, `L’aire d’un disque de rayon <i>r</i> est π<i>r</i>². Où serait le 2 ?`],
          ]),
          apres: { html: `V = π ∫₀¹ (${x_} + 1)² d${x_} = π [(${x_} + 1)³/3]<sub>0</sub><sup>1</sup> = 7π/3 u.v.` },
        },
      },
      {
        cle: "q3", beat: 10, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "le 2 de l’enchaînement : l’intégrale vaut 2I",
        text: [`Une copie : « I = ${INT("−1", 0, `(${x_} + 2)${EX}`)} = 1 (question précédente). J = ${INT("−1", 0, `(${x_} + 2)²${EX}`)} = ${CR(`(${x_} + 2)²${EX}`, "−1", 0)} − ${INT("−1", 0, `2(${x_} + 2)${EX}`)} = (4 − e${sup("−1")}) − 1 = 3 − 1/e. »`, { t: "Quelle est son erreur ?", fort: true }],
        verifie: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1500 }],
          ...VF([
            [`le 2 est perdu : l’intégrale vaut 2I, donc J = 2 − 1/e`, true, `Oui : l’intégrale de 2(${x_} + 2)${EX} vaut 2${I("I")} = ${ent(2 * T.Q3.I)}, et J = 4 − 1/e − 2 = 2 − 1/e.`],
            [`aucune : le 2 de ${u_}′ reste hors de l’intégrale, donc J = 3 − 1/e`, false, `Tu as laissé le 2 hors de l’intégrale : le 2 de ${u_}′ multiplie ${I("I")} quand on intègre, il ne disparaît pas.`, `∫ 2(${x_} + 2)${EX} d${x_} : que vaut-il en fonction de ${I("I")} ?`],
            [`le crochet : il vaut 4, donc J = 3`, false, `Tu as oublié le terme de la borne du bas : en −1, (−1 + 2)² e<sup>−1</sup> = e<sup>−1</sup>, qui se retranche. Le crochet vaut 4 − e<sup>−1</sup>, comme dans la copie.`, `Évalue (${x_} + 2)² ${EX} en −1 : est-ce 0 ?`],
          ]),
          apres: { html: `∫₋₁⁰ 2(${x_} + 2)${EX} d${x_} = 2${I("I")} = ${ent(2 * T.Q3.I)} : J = 2 − 1/e ≈ ${fr(T.Q3.J, 2)}.` },
        },
      },
      {
        cle: "fin", beat: 10, scene: "end", set: { n: 0 }, seq: [{ p: { n: 6 }, d: 3600, w: 300 }],
        text: ["Fin de la leçon « Intégration par parties et applications »."], html: () => FIN_TEL + profileHTML(),
      },
    ];

    // un signe ne se sépare pas de ce qui le suit ; la ligne peut se couper devant =, ≤, ≥, jamais après (une longue chaîne d’égalités tient ainsi à 390 px).
    // Les insécables s’écrivent en \u00a0 : tapés en clair, ils se perdent à la première recopie
    const insec = (s) => (typeof s === "string"
      ? s.replace(/<i>([A-Za-z])<\/i>(?=[′″‴⁻])/g, '<i class="pr">$1</i>')
        .replace(/ (&lt;|&gt;|>) /g, "\u00a0$1\u00a0")
        .replace(/(≠|=|≤|≥|∈|∉) (?=\S)/g, "$1\u00a0")
        .replace(/(\S) ([+−]) (?=\S)/g, "$1\u00a0$2\u00a0")
        .replace(/(\d) (cm³|cm²|cm|u\.v\.|u\.a\.)(?![\wÀ-ÿ])/g, "$1\u00a0$2")
        .replace(/(<i[^>]*>[^<]*<\/i>[′″]\((?:<i>[^<]*<\/i>|[^)<]){1,24}\))/g, '<span class="nw">$1</span>')
        .replace(/\]−/g, "]\u2060−")
      : s);
    const insecT = (v) => (typeof v === "function" ? () => insecT(v()) : Array.isArray(v) ? v.map(insecT) : v && typeof v === "object" && "t" in v ? { ...v, t: insec(v.t) } : insec(v));
    STEPS.forEach((st) => {
      st.text = insecT(st.text);
      const P = st.pari || st.verifie;
      if (P && P.label) P.label = insec(P.label);
      if (P) P.opts.forEach((o) => { o.t = insec(o.t); o.fb = insec(o.fb); if (o.indice) o.indice = insec(o.indice); });
      (st.deriv || []).forEach((x) => { x.r = insec(x.r); });
      if (P && P.apres) {
        const d = Object.getOwnPropertyDescriptor(P.apres, "html");
        if (d && d.get) { const g = d.get; Object.defineProperty(P.apres, "html", { get: () => insec(g()), configurable: true, enumerable: true }); }
        else if (P.apres.html) P.apres.html = insec(P.apres.html);
      }
      if (typeof st.html === "function") { const h = st.html; st.html = () => insec(h()); }
    });

    /* ---------- les mots ---------- */
    const mots = {
      "integration-parties": { t: "intégration par parties", d: `Pour ${u_} et ${v_} dérivables sur [<i>a</i> ; <i>b</i>], de dérivées continues : ∫<sub><i>a</i></sub><sup><i>b</i></sup> ${u_}(${x_})${v_}′(${x_}) d${x_} = [${u_}(${x_})${v_}(${x_})]<sub><i>a</i></sub><sup><i>b</i></sup> − ∫<sub><i>a</i></sub><sup><i>b</i></sup> ${u_}′(${x_})${v_}(${x_}) d${x_}. Elle vient de la dérivée d’un produit, (${u_}${v_})′ = ${u_}′${v_} + ${u_}${v_}′, intégrée de <i>a</i> à <i>b</i> : on échange une intégrale contre un crochet et une autre intégrale, plus simple si le choix est bon.` },
      "inegalite-moyenne": { t: "inégalité de la moyenne", d: `Si <i>m</i> ≤ ${f_}(${x_}) ≤ <i>M</i> sur [<i>a</i> ; <i>b</i>], avec <i>a</i> ≤ <i>b</i>, alors <i>m</i>(<i>b</i> − <i>a</i>) ≤ ∫<sub><i>a</i></sub><sup><i>b</i></sup> ${f_}(${x_}) d${x_} ≤ <i>M</i>(<i>b</i> − <i>a</i>). Elle se tire de l’ordre des intégrales : ∫<sub><i>a</i></sub><sup><i>b</i></sup> <i>m</i> d${x_} = <i>m</i>(<i>b</i> − <i>a</i>).` },
      "solide-revolution": { t: "solide de révolution", d: `Le solide engendré par la rotation de la courbe d’une fonction ${f_} autour de l’axe des abscisses. Chaque coupe perpendiculaire à l’axe, en ${x_}, est un disque de rayon |${f_}(${x_})|, d’aire π ${f_}(${x_})². Son volume est π ∫<sub><i>a</i></sub><sup><i>b</i></sup> ${f_}(${x_})² d${x_}, dans un repère orthonormé.` },
      "unite-volume": { t: "unité de volume", d: `Dans un repère orthonormé, l’unité de volume (u.v.) est le volume du cube construit sur l’unité de longueur. Si l’unité mesure <i>k</i> cm, 1 u.v. = <i>k</i>³ cm³ : une aire se convertit avec <i>k</i>², un volume avec <i>k</i>³.` },
    };
    Object.values(mots).forEach((m) => { m.d = insec(m.d); });

    /* ---------- la fin de leçon ---------- */
    function profileHTML() {
      const Q = [
        ["q1", "le signe de la formule", "exercices 1 et 2"],
        ["q2", "le carré du rayon, avant d’intégrer", "exercices 7 et 8"],
        ["q3", "le 2 de l’enchaînement", "exercice 3"],
      ];
      const res = Q.map(([k]) => ctx.juste(k));
      const { phrase } = ctx.bilan();
      const r = (k) => ctx.rep(k), paris = [];
      if (r("ln-pari") != null) paris.push(r("ln-pari") === 2 ? "tu avais vu qu’une autre région donne l’aire sous ln" : "l’aire sous ln par une autre région t’a surpris");
      if (r("choix-pari") != null) paris.push(r("choix-pari") === 1 ? "tu avais vu que le résultat ne change pas, seul le chemin" : r("choix-pari") === 0 ? "le chemin plus difficile avec l’autre choix t’a surpris" : "le résultat avec l’autre choix t’a surpris");
      if (r("haytham") != null) paris.push(r("haytham") === 2 ? "tu avais vu que le solide occupe moins que les 2/3" : "la part du solide t’a surpris");
      const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
      const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${Q[i][1]} : ${Q[i][2]}</li>`).join("")
        + "<li>· le choix de u et de v′ : exercice 1</li>"
        + "<li>· le calcul, le crochet et le signe : exercice 2</li>"
        + "<li>· l’encadrement d’une intégrale : exercice 5</li>"
        + "<li>· une inégalité par la positivité : exercice 6</li>"
        + "<li>· le volume et les cm³ : exercice 7 ; le volume avec une intégration par parties : exercice 8</li>"
        + "<li>· en SM, deux intégrations par parties de suite : exercice 4</li>";
      return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/integration-parties/exercices">Faire les exercices →</a>`
        + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
    }

    /* ---------- contrôles par étape ---------- */
    const resetS = () => { S.bVus = [1]; S.bOk = false; S.bMontre = false; S.bEssais = 0; S.bDispo = false; };
    resetS();
    let minuteurB = null, boucle = 0;
    const CTL = {
      // b : la borne, à quatre crans ; « Montre-moi » après deux essais ou vingt secondes ; l'étape attend les quatre crans
      b: {
        html: () => `<div class="ctl"><label class="sl"><span>Borne <i>b</i> : <output id="ob"></output></span><input id="rb" type="range" min="0" max="${CRANS_B.length - 1}" step="1" value="1"></label></div><p class="ctl-note" id="bfb"></p><button type="button" class="ctl-btn alt${S.bDispo && !S.bOk && !S.bMontre ? "" : " ip-cache"}" id="bmontre"${S.bMontre || S.bOk ? " disabled hidden" : ""}>Montre-moi</button>`,
        init() {
          const sc = scenes.miroir, rb = $("#rb"), bt = $("#bmontre");
          const dispo = () => { if (S.bOk || S.bMontre) return; S.bDispo = true; const b = $("#bmontre"); if (b) b.classList.remove("ip-cache"); };
          const pose = (i) => { sc.p.b = CRANS_B[i]; sc.render(); };
          const sync = () => {
            if (!$("#ob")) return;
            const i = +rb.value;
            $("#ob").textContent = nomB(CRANS_B[i]);
            if (!S.bVus.includes(i)) S.bVus.push(i);
            if (S.bVus.length >= CRANS_B.length && !S.bOk && !S.bMontre) { S.bOk = true; bt.disabled = true; bt.hidden = true; ctx.majNav(); }
            const reste = CRANS_B.length - S.bVus.length;
            $("#bfb").innerHTML = ty(S.bOk || S.bMontre ? "<b>Sous ln = le rectangle − la région miroir, pour chaque borne.</b>" : `Il reste ${reste} borne${reste > 1 ? "s" : ""} à essayer.`);
          };
          rb.addEventListener("input", () => { ctx.stop(); pose(+rb.value); sync(); });
          rb.addEventListener("change", () => { if (S.bOk || S.bMontre) return; S.bEssais++; if (S.bEssais >= 2) dispo(); });
          bt.addEventListener("click", () => {
            if (S.bOk || S.bMontre) return;
            S.bMontre = true; bt.disabled = true; bt.hidden = true; ctx.majNav(); ctx.stop();
            const mon = ++boucle;
            (async () => {
              for (let i = 0; i < CRANS_B.length; i++) { if (mon !== boucle || !$("#rb")) return; rb.value = i; pose(i); sync(); await ctx.wait(800); }
              sync();
            })();
          });
          pose(+rb.value); sync();
          clearTimeout(minuteurB);
          minuteurB = setTimeout(() => { const st = ctx.etape(); if (st && st.cle === "ln-curseur") dispo(); }, 20000);
        },
      },
    };
    const surSaut = (e) => { const b = e.target.closest && e.target.closest("[data-aller]"); if (!b || !root.contains(b)) return; const i = STEPS.findIndex((s) => s.cle === b.dataset.aller); if (i >= 0) { e.preventDefault(); ctx.aller(i); } };
    root.addEventListener("click", surSaut);

    return {
      BEATS, STEPS, CTL, mots, profileHTML, autrement: AUTREMENT,
      reset() { resetS(); },
      plain: (s) => s.replace(/\+∞/g, " plus l’infini").replace(/−∞/g, " moins l’infini").replace(/≤/g, " inférieur ou égal à ").replace(/≥/g, " supérieur ou égal à ").replace(/≠/g, " différent de ").replace(/⟹/g, " donc ").replace(/∫/g, " intégrale ").replace(/π/g, " pi "),
      demonter() { boucle++; clearTimeout(minuteurB); root.removeEventListener("click", surSaut); },
    };
  });
}
