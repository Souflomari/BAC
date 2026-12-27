/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La cinétique chimique », V3 (plan : docs/refonte/specs/cinetique.md).
 *
 * Treize parties, 36 étapes (30 pour un élève de SVT, qui passe les chocs efficaces et le suivi par conductance) :
 * l'énigme de l'horloge à diiode (la même goutte prend de plus en plus de
 * temps), ce qu'il faut savoir (sautable), la réaction, lente ou rapide et les facteurs, les chocs efficaces (PC, SM), suivre la transformation
 * (prélever, tremper, doser, tracer x(t)), la vitesse, le temps de demi-réaction, plus chaud, suivre sans prélever
 * (PC, SM), retour à l'énigme, deux sujets du bac (2024 commenté, 2021 à compléter), le bilan.
 *
 * Les scènes vivent dans cinetique-scenes-{a,b,c}.js, les données sourcées et calculs dans cinetique-outils.js :
 * AUCUN nombre affiché n'est écrit à la main ici. Le déroulé, les paris et les dérivations sont dans noyau.js.
 * La courbe x(t) de la leçon est un MODÈLE (x = x_max (1 − e^(−t/τ))), dit comme tel à l'écran.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./cinetique-autrement";
import {
  fr, sciH, sciF, TN, TS, outilsCin,
  T_FROID, T_CHAUD, T_PROMENADE, N_TICS,
  V_ML, V_L, N_H2O2, N_I, XMAX, T_FIN, T_DEMI, T_DEMI_CHAUD, T_MOITIE_AXE, T_MOITIE_FENETRE, T_TRIPLE, X_DEMI, TAU, TAU_CHAUD,
  NI_DEMI, NI_FIN, NI_FAUX_ZERO, NI_FAUX_COEF, NI_ZERO_A, xt, T1, TG0, TG1, T_TG1_PALIER, V0, V1, V1_SANS_V, V1_CORDE, RAPPORT_V,
  T_Q2, Q2, DUREE, T_PRELEV, V_PRELEV, C_THIO, VE_DOS, N_I2_PREL, FACTEUR_PREL, X4_MOL, N_I2_FAUX_1, N_I2_FAUX_2, X4_MMOL,
  T_PARI, S10, S21, S24,
} from "./cinetique-outils";
import { scenesA } from "./cinetique-scenes-a";
import { scenesB } from "./cinetique-scenes-b";
import { scenesC } from "./cinetique-scenes-c";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsCin(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const vS = fr(V_ML, 0), v2S = fr(2 * V_ML, 0), vLS = fr(V_L, 3), xmS = fr(XMAX, 1), nIS = fr(N_I, 0), nHS = fr(N_H2O2, 1);
  const degF = fr(T_FROID, 0), degC = fr(T_CHAUD, 0), nTics = fr(N_TICS, 0), tProm = fr(T_PROMENADE, 0);
  const tFin = fr(T_FIN, 0), tF2 = fr(T_MOITIE_FENETRE, 0);
  const td = fr(T_DEMI, 0), xd = fr(X_DEMI, 1), xAxe = fr(xt(T_MOITIE_AXE), 1), tAxe = fr(T_MOITIE_AXE, 0), tTri = fr(T_TRIPLE, 0), tCh = fr(T_DEMI_CHAUD, 0);
  const rapCh = fr(TAU / TAU_CHAUD, 0);
  const niD = fr(NI_DEMI, 0), niZ = fr(NI_FAUX_ZERO, 0), niC = fr(NI_FAUX_COEF, 0), niF = fr(NI_FIN, 0), niA = fr(NI_ZERO_A, 0);
  const dA = fr(DUREE.A, 0), dB = fr(DUREE.B, 0), dC = fr(DUREE.C, 0), dD = fr(DUREE.D, 0);
  const tP = fr(T_PRELEV, 0), vP = fr(V_PRELEV, 1), cT = sciH(C_THIO, 1), veS = fr(VE_DOS, 1), nI2 = sciH(N_I2_PREL, 1), nI2a = sciH(N_I2_FAUX_1, 1), nI2b = sciH(N_I2_FAUX_2, 1);
  const x4 = sciH(X4_MOL, 1), f20 = fr(FACTEUR_PREL, 0), x4m = fr(X4_MMOL, 2);
  const t8 = fr(T_PARI, 0), t1S = fr(T1, 0), pente0 = fr(TG0.m, 2), v0S = fr(V0, 1), b1 = fr(TG1.b, 2), tPal = fr(T_TG1_PALIER, 0);
  const pente1 = sciH(TG1.m, 1), v1S = fr(V1, 2), v1c = fr(V1_CORDE, 2), rapV = fr(RAPPORT_V, 1);
  const tQ2 = fr(T_Q2, 0), pQ2 = sciH(Q2.pente, 1), vQ2 = fr(Q2.v, 2);
  // sujets
  const g0S = fr(S10.G0, 1), gfS = fr(S10.Gf, 2), gdS = fr(S10.Gdemi, 2), gfausS = fr(S10.faux0, 2), aS = fr(-S10.a, 2), bS = sciH(S10.b, 1);
  const gdSi = sciH(S10.Gdemi * 1e-3, 2);
  const xfS10 = sciH(S10.xf, 1), xdS10 = sciH(S10.xf / 2, 1);
  const n0S = sciH(S21.n0, 1), v0S21 = fr(S21.V0, 0), xfS21 = sciH(S21.xf, 1), xfFaux1 = sciH(S21.fauxConc, 1), xfFaux2 = sciH(S21.fauxIons, 1);
  const sdS = fr(S21.sdemi, 2), sfS = fr(S21.sf, 2), s0S = fr(S21.s0, 2), s0hS = fr(S21.faux0, 3), svS = fr(S21.fauxVar, 2), kS = fr(S21.k, 0);
  const x24 = fr(S24.xf, 2), x24d = fr(S24.xf / 2, 2), td24 = fr(S24.tdemi, 0), v24 = sciH(S24.v + 1e-12, 1), v24a = sciH(S24.sansV, 1), v24b = sciH(S24.fauxXt, 1);
  const p0S = fr(S24.p0, 2), p1S = fr(S24.p1, 2), t124 = fr(S24.t1, 0), pt24 = sciH(S24.pente, 1), car24 = fr(S24.fauxCarreau, 0), win24 = fr(S24.fauxFenetre, 0), cadre24 = fr(S24.cadre, 0), carre24 = fr(S24.carre, 0);
  const pct2 = fr(100 * (S24.x(2 * S24.tdemi) / S24.xf), 0), x2t24 = fr(S24.x(2 * S24.tdemi), 2), t2d24 = fr(2 * S24.tdemi, 0);
  const bar24 = S24.bareme.map((b) => fr(b, b % 0.25 === 0 && b % 0.5 !== 0 ? 2 : b % 1 === 0 ? 0 : b === 0.5 ? 1 : 2));
  const bar24Tot = fr(S24.bareme.reduce((a, b) => a + b, 0), 2);
  const bar21 = [fr(S21.bareme[0], 2), fr(S21.bareme[1], 2), fr(S21.bareme[2], 1), fr(S21.bareme[3], 1)];

  /* ---------- les pièges du bilan (scène `quiz`) ---------- */
  const QUIZ = [
    {
      titre: "Une copie", tag: "durée et moitié de la durée",
      big: `La réaction dure ${tFin} min, donc *t*_{1/2} = ${tF2} min.`, sub: "",
      r1: "*t*_{1/2} se lit à *x*_{f}/2, pas à la moitié de la durée", r2: "*x*(*t*_{1/2}) = *x*_{f}/2",
    },
    {
      titre: "Une copie", tag: "vitesse volumique",
      big: `*v*(${tQ2} min) = pente de la tangente`, sub: `${pQ2.replace(/<sup>/g, "^{").replace(/<\/sup>/g, "}")} mmol·min^{−1} · *V* = ${vS} mL`,
      r1: "il manque la division par *V*", r2: `*v* = ${vQ2} mmol·L^{−1}·min^{−1}`,
    },
  ];
  const FIN = [
    ["Lente ou rapide se juge à nos moyens d’observation.", "rapide : achevée dès le mélange ; lente : on peut la suivre"],
    ["Plus chaud ou plus concentré : plus vite ; ici, I⁻ compte même en excès.", "PC, SM : plus de chocs, et plus de chocs efficaces"],
    ["Suivre : prélever, tremper, doser ; *x* = *n*(I_{2}).", "l’équivalence du dosage donne *n*(I_{2})"],
    ["*v* = (1/*V*)·d*x*/d*t* : la pente de la tangente, divisée par *V*.", "elle baisse quand le réactif limitant s’épuise"],
    ["*t*_{1/2} se lit à *x*_{f}/2, pas à la moitié de la durée.", "*x*(*t*_{1/2}) = *x*_{f}/2, sur n’importe quelle espèce"],
    ["Totale : chauffer ne change pas *x*_{f} = *x*_{max}.", "la valeur finale est fixée par le réactif limitant"],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O);
  scenesC(ctx, O, QUIZ, FIN);

  /* ---------- écritures pour le panneau ---------- */
  const SUBS = [
    [/t_\{1\/2\}/g, "<i>t</i><sub>1/2</sub>"], [/x_max/g, "<i>x</i><sub>max</sub>"], [/x_f/g, "<i>x</i><sub>f</sub>"],
    [/V_E/g, "<i>V</i><sub>E</sub>"], [/V_0/g, "<i>V</i><sub>0</sub>"], [/n_0/g, "<i>n</i><sub>0</sub>"], [/t_1(?![\d/])/g, "<i>t</i><sub>1</sub>"],
    [/G_0/g, "<i>G</i><sub>0</sub>"], [/G_f/g, "<i>G</i><sub>f</sub>"], [/σ_0/g, "σ<sub>0</sub>"], [/σ_f/g, "σ<sub>f</sub>"],
  ];
  const SOLO = /(^|[^\p{L}\p{N}_<>\/&;])(x|v|V|t|n|G)(?![\p{L}\p{N}_’'<]|-\p{L})/gu;
  const conv = (p) => SUBS.reduce((s, [re, r]) => s.replace(re, r), p).replace(SOLO, (m, pre, l) => `${pre}<i>${l}</i>`);
  const ix = (s) => (typeof s !== "string" ? s : s
    .replace(/10\^\(([^)]+)\)/g, (m, a) => `10<sup>${a}</sup>`)
    .split(/(<sub>.*?<\/sub>|<sup>.*?<\/sup>|<i>.*?<\/i>|<b>.*?<\/b>|<[^>]+>|\[\[[^\]]*\]\])/)
    .map((p, i) => (i % 2 ? p : conv(p)))
    .join(""));

  const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });
  const saut = (cle, vers, oui, non) => ({
    get html() {
      return ctx.juste(cle)
        ? `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">${oui} →</button>`
        : `<p class="small">${non}</p>`;
    },
  });
  const passer = (vers) => `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">Passer à la suite →</button>`;
  const dxdt = "d<i>x</i>/d<i>t</i>";
  const mth = (tex, alt) => `<span class="m" data-tex="${ctx.esc(tex)}">${alt}</span>`;   // une formule dans une phrase citée
  const copie = (...l) => `<div class="ci-copie">${l.map((x) => `<p>${x}</p>`).join("")}</div>`;

  /* états complets de chaque scène */
  const SO = (o) => ({ jeu: "horloge", sub: "", bl: 1, fin: 0, vign: 0, d: 0, tic: 0, cp: 0, ...o });
  const DO = (o) => ({ jeu: "suivi", ch: "trempe", eq: 0, sub: "", ...o });
  const TB = (o) => ({ jeu: "cin", det: 0, cache: 1, lig: 1, rv: 0, sub: "", ...o });
  const BC = (o) => ({ jeu: "redox", cas: "i2", n: 0, q: 1, seul: 0, sub: "", ...o });
  const CO = (o) => ({ jeu: "xt", tit: "", sub: "", grille: 1, curve: 0, pts: 0, np: 0, prol: 0, v8: 0, xmax: 0, tg0: 0, tg1: 0, ct: 0, cto: 0, nh: 0, ni: 0, demi: 0, gh: 0, demi2: 0, vdef: 0, gf: 0, xf: 0, dm: 0, ...o });
  const CX = { pts: 1, np: 7, curve: 1 };   // ce que les parties suivantes gardent de la figure-clé
  const barres = [];
  for (let k = 2; k <= 7; k++) barres.push({ p: { bl: k }, d: 500 });

  function rappelHorloge() {
    const j = S.first.horloge;
    if (j == null) return "";
    return [
      "Tu avais parié que la durée resterait la même : elle s’est allongée à chaque goutte.",
      "Tu avais parié juste : la durée s’est allongée à chaque goutte.",
      "Tu avais parié que la durée raccourcirait : elle s’est allongée à chaque goutte.",
    ][j];
  }

  /* ---------- les 13 parties (35 étapes) ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "La réaction", court: "Réaction" },
    { name: "Lente ou rapide", court: "Facteurs" },
    { name: "Les chocs efficaces (PC, SM)", court: "Chocs" },
    { name: "Suivre la transformation", court: "Suivre" },
    { name: "La vitesse", court: "Vitesse" },
    { name: "Le temps de demi-réaction", court: "t½" },
    { name: "Plus chaud", court: "Chaud" },
    { name: "Suivre sans prélever (PC, SM)", court: "Mesure" },
    { name: "Retour à l’énigme", court: "Retour" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme (1 étape) ===== */
    { cle: "horloge", beat: 0, scene: "solution", tag: "années 1860 · Harcourt et Esson", set: SO({ jeu: "horloge", bl: 1 }),
      text: ["Harcourt et Esson mélangent de l’eau oxygénée, des ions iodure et un acide. Le diiode qui se forme bleuit l’empois.", "Une goutte de thiosulfate détruit aussitôt une quantité fixe de diiode : le bleu disparaît, puis revient. Ils ajoutent chaque fois la même goutte."],
      pari: {
        label: "La durée avant le bleu suivant, comparée à la première\u202f:",
        reveal: [...barres, { p: { fin: 1 }, d: 500 }],
        ...BET([
          ["la même", "Si la réaction gardait son rythme, oui. Elle ne le garde pas : chaque goutte attend plus longtemps que la précédente."],
          ["plus longue", "C’est ce qu’ils ont noté : la durée entre deux bleus s’allonge sans cesse.", 1],
          ["plus courte", "La réaction n’accélère pas : chaque goutte attend plus longtemps que la précédente."],
        ]),
        apres: { html: "<p><b>La même goutte prend de plus en plus de temps. Pourquoi ?</b></p>" },
      } },
    /* ===== 1. Ce qu'il faut savoir (1 étape) ===== */
    { cle: "sav-test", beat: 1, scene: "bac", set: BC({ jeu: "redox", cas: "i2", n: 0 }), sujet: "la demi-équation d’un couple oxydant/réducteur",
      text: ["Pour comprendre l’horloge, il faut écrire sa réaction. D’abord, un rappel.", "Un oxydant capte des électrons."],
      verifie: {
        label: ix("La demi-équation du couple I₂/I⁻ ?"),
        ...VF([
          ["I₂ + 2e⁻ ⇄ 2I⁻", true, "Oui : I₂ capte deux électrons et donne deux ions I⁻. On conserve les éléments, puis les charges."],
          ["I₂ + e⁻ ⇄ 2I⁻", false, "Tu n’as compté qu’un électron : les charges ne s’équilibrent pas, −1 d’un côté, −2 de l’autre. Il en faut deux.", "Les deux ions I⁻ portent une charge totale de −2 : combien d’électrons faut-il à gauche ?"],
          ["I₂ ⇄ 2I⁻ + 2e⁻", false, "Tu as mis les électrons du côté du réducteur. L’oxydant les capte : ils sont à gauche, avec I₂.", "Les électrons sont-ils du côté de l’oxydant ou du côté du réducteur ?"],
        ]),
        reveal: [{ p: { n: 1 }, d: 600 }],
        apres: saut("sav-test", "demi-h2o2", "Je le sais : passer à la suite", "À retenir : l’oxydant et les électrons sont du même côté."),
      } },

    /* ===== 2. La réaction (2 étapes) ===== */
    { cle: "demi-h2o2", beat: 2, scene: "bac", set: BC({ jeu: "redox", cas: "h2o2", n: 0 }), sujet: "la demi-équation du couple H₂O₂/H₂O",
      text: ["La réaction de l’horloge fait intervenir l’eau oxygénée H₂O₂, du couple H₂O₂/H₂O.", "Le milieu est acide : pour équilibrer, tu disposes de H₃O⁺ et de H₂O."],
      verifie: {
        label: ix("La demi-équation du couple H₂O₂/H₂O ?"),
        ...VF([
          ["H₂O₂ + 2H₃O⁺ + 2e⁻ ⇄ 4H₂O", true, "Oui : on conserve les éléments O et H, puis les charges."],
          ["H₂O₂ + 2H₃O⁺ + 2e⁻ ⇄ 2H₂O", false, "Tu es passé de H⁺ à H₃O⁺ sans ajouter l’eau qui va avec : chaque H₃O⁺ apporte un H₂O. Il y en a quatre à droite.", "Compte les atomes d’oxygène de chaque côté : sont-ils égaux ?"],
          ["H₂O₂ + 2H₃O⁺ ⇄ 4H₂O + 2e⁻", false, "Tu as placé les électrons du mauvais côté : H₂O₂ les capte, ils sont à gauche, avec l’oxydant.", "Les électrons sont-ils du côté de l’oxydant ou du côté du réducteur ?"],
        ]),
        reveal: [{ p: { n: 1 }, d: 800 }],
        apres: {
          tex: [[tx`\mathrm{H_2O_2}+2\,\mathrm{H_3O^+}+2\,e^-\rightleftarrows 4\,\mathrm{H_2O}`, "H₂O₂ + 2H₃O⁺ + 2e⁻ ⇄ 4H₂O"]],
          html: "<p>Les sujets écrivent aussi H⁺ : H₂O₂ + 2H⁺ + 2e⁻ ⇄ 2H₂O est juste aussi.</p>",
        },
      } },
    { cle: "bilan", beat: 2, scene: "bac", set: BC({ jeu: "redox", cas: "bilan", n: 0 }), sujet: "l’équation bilan à partir de deux demi-équations",
      text: ["Dans le bécher, voici la première ligne : ce qui arrive à H₂O₂."],
      deriv: [
        { tex: tx`\mathrm{H_2O_2}+2\,\mathrm{H_3O^+}+2\,e^-\longrightarrow 4\,\mathrm{H_2O}`, alt: "H₂O₂ + 2H₃O⁺ + 2e⁻ → 4H₂O", r: "dans le bécher, H₂O₂ capte les électrons : c’est l’oxydant ; la flèche dit ce qui se passe, le couple garde ⇄" },
      ],
      pari: {
        label: ix("La deuxième ligne, côté iodure :"),
        reveal: [{ p: { n: 1 }, d: 700 }],
        ...VF([
          ["2I⁻ → I₂ + 2e⁻", true, "Oui : I⁻ cède ses électrons, ils sont à droite ; I₂ se forme."],
          ["I₂ + 2e⁻ → 2I⁻", false, "Tu as recopié la demi-équation de départ dans son sens d’écriture. Dans le bécher, I⁻ cède ses électrons : I₂ se forme.", "Dans l’horloge, le diiode se forme : de quel côté est I₂ ?"],
          ["2I⁻ + 2e⁻ → I₂", false, "Tu as mis les électrons du mauvais côté : I⁻ les cède, ils partent à droite.", "I⁻ cède-t-il ou capte-t-il des électrons pour former I₂ ?"],
        ]),
        apres: {
          tex: [[tx`\mathrm{H_2O_2}+2\,\mathrm{I^-}+2\,\mathrm{H_3O^+}`, "H₂O₂ + 2I⁻ + 2H₃O⁺"], [tx`\longrightarrow \mathrm{I_2}+4\,\mathrm{H_2O}`, "→ I₂ + 4H₂O"]],
          html: "<p>Les électrons s’annulent : ils n’apparaissent pas dans l’équation.</p>",
        },
      } },

    /* ===== 3. Lente ou rapide (3 étapes) ===== */
    { cle: "deux-vitesses", beat: 3, scene: "solution", set: SO({ jeu: "horloge", bl: 1 }), sujet: "transformation rapide : achevée dès le mélange",
      text: ["Deux oxydoréductions ont lieu dans le même bécher.", "La première forme le diiode : c’est le bilan. La seconde le détruit : I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻.", "On dit que la destruction du diiode est rapide."],
      verifie: {
        label: ix("La destruction du diiode est dite rapide parce que…"),
        ...VF([
          ["elle paraît achevée dès le mélange", true, "Oui : la goutte efface le bleu dès qu’elle tombe, sans qu’on puisse suivre la réaction."],
          ["on peut suivre son évolution pendant des minutes", false, "Tu as inversé le critère : une réaction qu’on peut suivre pendant des minutes est lente, pas rapide.", "Une réaction rapide se laisse-t-elle suivre dans le temps ?"],
          ["ce n’est pas une oxydoréduction", false, "C’est bien une oxydoréduction : la famille de la réaction ne fixe pas sa vitesse.", "Le nom d’une famille de réactions dit-il à quelle vitesse elle va ?"],
        ]),
        apres: { html: "<p>La goutte efface le bleu dès qu’elle tombe ; le bleu met des minutes à revenir : la formation est lente. Une transformation est [[rapide|rapide]] si elle paraît achevée dès le mélange, [[lente|lente]] si on peut suivre son évolution avec nos moyens usuels.</p>" },
      } },
    { cle: "facteurs", beat: 3, scene: "solution", set: SO({ jeu: "quatre", d: 0 }), sujet: "isoler un facteur cinétique",
      text: ["Trois béchers, la même goutte : on mesure la durée avant le premier bleu.", "Tu veux voir l’effet de la température, sans celui de la concentration."],
      verifie: {
        label: ix("Pour voir l’effet de la température seule, compare…"),
        ...VF([
          ["B et C", true, `Oui : B et C ont la même concentration, le double de celle de A ; seule la température change, de ${degF} °C à ${degC} °C.`],
          ["A et C", false, "A et C diffèrent par la température et par la concentration : tu ne sais pas lequel des deux agit. Il faut ne changer qu’un facteur.", "Dans A et C, combien de grandeurs changent ?"],
          ["A et B", false, "A et B ont la même température : c’est la concentration qui change, pas la température.", "Quelle grandeur reste la même entre A et B ?"],
        ]),
        apres: { html: `<p>De A à B, plus concentré : ${dA} s → ${dB} s. De B à C, plus chaud : ${dB} s → ${dC} s.</p><p><b>Plus chaud ou plus concentré : la transformation va plus vite.</b> C’est un [[facteur|facteur cinétique]].</p>` },
      } },
    { cle: "exces-pari", beat: 3, scene: "solution", set: SO({ jeu: "quatre", d: 1 }),
      text: [`Le bécher D paraît : ${degF} °C et autant de H₂O₂ que dans A, mais deux fois plus d’ions I⁻. Sa durée est masquée.`, "Dans A, I⁻ est déjà en large excès."],
      pari: {
        label: "Le premier bleu paraît dans D…",
        reveal: [{ p: { d: 2 }, d: 900 }],
        ...BET([
          ["au même instant que dans A", "Tu as pensé qu’un réactif en excès ne compte pas. Même en excès, I⁻ fait partie des entités qui se rencontrent : D va plus vite que A."],
          ["plus tôt que dans A", `Oui : plus d’ions iodure, plus de rencontres, une transformation plus rapide : la durée passe de ${dA} à ${dD} s.`, 1],
          ["plus tard que dans A", "Tu as inversé le sens : plus d’ions I⁻ accélèrent la transformation, ils ne la ralentissent pas."],
        ]),
        apres: { html: `<p><b>Ici, I⁻ compte même en excès : sa concentration est un facteur cinétique.</b> Plus d’iodure, plus vite : la durée passe de ${dA} à ${dD} s.</p>` },
      } },

    /* ===== 4. Les chocs efficaces (PC, SM : 2 étapes) ===== */
    { cle: "chocs", beat: 4, scene: "solution", set: SO({ jeu: "chocs", tic: 0, cp: 0 }),
      text: ["Filières PC et SM. En SVT, ce n’est pas à ton programme.", "Une réaction se fait par chocs entre entités. Un choc ne fait réagir que s’il a assez d’énergie : c’est un [[chocefficace|choc efficace]]."],
      html: () => passer("trempe"),
      pari: {
        label: `En ${nTics} tics, à ${degC} °C, les chocs efficaces sont…`,
        reveal: [{ p: { tic: N_TICS, cp: 1 }, d: 4200 }],
        ...BET([
          ["aussi nombreux", `Tu as pensé que seul le nombre d’entités compte. À ${degC} °C, elles ont aussi plus d’énergie : une plus grande part des chocs est efficace.`],
          ["plus nombreux", "Oui : un peu plus de chocs, et surtout une plus grande part de chocs assez énergétiques.", 1],
          ["moins nombreux", "Tu as pensé que, trop rapides, les entités ne réagiraient plus. Plus d’énergie, c’est plus de chocs efficaces, pas moins."],
        ]),
        apres: { html: `<p><b>À ${degC} °C, un peu plus de chocs, et surtout une plus grande part assez énergétique.</b></p>` },
      } },
    { cle: "chocs-chaud", beat: 4, scene: "solution", set: SO({ jeu: "chocs", tic: N_TICS, cp: 1 }), sujet: "concentration et chocs efficaces",
      text: ["Les compteurs de l’étape précédente restent à l’écran.", `Revenons à ${degF} °C, avec deux fois plus d’entités par litre.`],
      verifie: {
        label: `À ${degF} °C, deux fois plus d’entités par litre : …`,
        ...VF([
          ["plus de chocs, la même part efficace", true, "Oui : les entités se rencontrent plus souvent, mais chaque choc n’a pas plus d’énergie."],
          ["autant de chocs, une plus grande part efficace", false, "Tu as donné à la concentration le rôle de la température. Plus d’entités par litre ne change pas l’énergie de chaque choc.", "Plus d’entités par litre change-t-il le nombre de rencontres ?"],
          ["plus de chocs, une plus grande part efficace", false, "Plus de rencontres, oui. Mais la part efficace dépend de l’énergie des chocs, que la concentration ne change pas.", "Qu’est-ce qui rend un choc efficace : le nombre d’entités ou leur énergie ?"],
        ]),
        apres: { html: "<p>Température et concentration agissent par deux chemins différents.</p>" },
      } },

    /* ===== 5. Suivre la transformation (4 étapes) ===== */
    { cle: "trempe", beat: 5, scene: "dosage", set: DO({ ch: "trempe", sub: `le mélange de la leçon · *V* = ${vS} mL · ${degF} °C` }), sujet: "le rôle de la trempe",
      text: [`À t = ${tP} min, la pipette prélève ${vP} mL du mélange et les verse dans l’eau glacée.`, "On dosera ensuite le diiode du prélèvement."],
      verifie: {
        label: "Pourquoi verser le prélèvement dans l’eau glacée ?",
        ...VF([
          ["pour ralentir la réaction pendant le dosage", true, "Oui : le froid et la dilution baissent la vitesse, assez pour que n(I₂) ne bouge pas pendant le dosage."],
          ["pour détruire l’eau oxygénée encore présente", false, "Le froid ne détruit pas les réactifs : il ralentit seulement la réaction.", "Le froid change-t-il la nature des espèces, ou seulement leur vitesse ?"],
          ["pour arrêter la réaction de façon définitive", false, "Une réaction lente n’est pas arrêtée : elle continue, mais assez lentement pour qu’on puisse doser.", "Une transformation très lente est-elle pour autant terminée ?"],
        ]),
        apres: { html: "<p>Froid et dilution : les deux facteurs baissent ensemble ; la réaction devient assez lente, elle ne s’arrête pas. C’est la [[trempe|trempe]].</p>" },
      } },
    { cle: "tableau", beat: 5, scene: "table", set: TB({ det: 0, cache: 1, lig: 2, rv: 0 }), sujet: "le lien entre x et n(I₂)",
      text: ["Voici le tableau d’avancement du mélange."],
      deriv: [
        { tex: tx`n(\mathrm{H_2O_2})=${TN(N_H2O2, 1)}-x`, alt: `n(H₂O₂) = ${nHS} − x`, r: "un H₂O₂ consommé par unité d’avancement", p: { det: 1 } },
        { tex: tx`n(\mathrm{I^-})=${TN(N_I, 0)}-2x`, alt: `n(I⁻) = ${nIS} − 2x`, r: "coefficient 2 : deux I⁻ consommés par unité d’avancement", p: { det: 2 } },
      ],
      pari: {
        label: ix("On saura mesurer n(I₂) dans le mélange. Quand x augmente de 1 mmol, n(I₂) augmente de…"),
        reveal: [{ p: { cache: 0, lig: 3, rv: 1, det: 2 }, d: 800 }],
        ...VF([
          ["1 mmol", true, "Oui : le coefficient de I₂ est 1. Donc x = n(I₂) : mesurer I₂, c’est mesurer x."],
          ["2 mmol", false, "Tu as repris le coefficient 2 de I⁻. Celui de I₂ est 1 : n(I₂) = x.", "Quel est le coefficient de I₂ dans l’équation ?"],
          ["0,5 mmol", false, "Tu as partagé par le coefficient 2 de I⁻. Il faut deux I⁻ pour un I₂, mais x compte les I₂ formés un par un : n(I₂) = x.", "Quel est le coefficient de I₂ dans l’équation ?"],
        ]),
        apres: { html: `<p>H₂O₂ est le réactif limitant : x_max = ${xmS} mmol. I⁻ ne s’annulerait qu’à ${niA} mmol.</p>` },
      } },
    { cle: "equivalence", beat: 5, scene: "dosage", set: DO({ ch: "burette", sub: `thiosulfate : ${sciF(C_THIO, 1)} mol·L^{−1}` }), sujet: "n(I₂) à l’équivalence du dosage au thiosulfate",
      text: [`Pour doser le diiode du prélèvement, on verse du thiosulfate à ${cT} mol·L⁻¹.`, `Le bleu de l’empois disparaît pour V_E = ${veS} mL.`],
      deriv: [
        { tex: tx`\mathrm{I_2}+2\,\mathrm{S_2O_3^{2-}}\longrightarrow 2\,\mathrm{I^-}+\mathrm{S_4O_6^{2-}}`, alt: "I₂ + 2S₂O₃²⁻ → 2I⁻ + S₄O₆²⁻", r: "la réaction du dosage, rapide" },
        { tex: tx`n(\mathrm{S_2O_3^{2-}})_{\text{versé}}=2\,n(\mathrm{I_2})`, alt: "n(S₂O₃²⁻) versé = 2·n(I₂)", r: "à l’équivalence, les proportions de l’équation" },
      ],
      pari: {
        label: "n(I₂) dans le prélèvement ?",
        reveal: [{ p: { eq: 1 }, d: 800 }],
        ...VF([
          [`${nI2} mol`, true, `Oui : n(I₂) = C·V_E / 2 = ${cT} × ${veS} × 10⁻³ / 2 = ${nI2} mol.`],
          [`${nI2a} mol`, false, "Tu as oublié le facteur ½ : il faut deux S₂O₃²⁻ pour un I₂. Divise C·V_E par 2.", "Combien d’ions S₂O₃²⁻ réagissent avec une molécule I₂ ?"],
          [`${nI2b} mol`, false, "Tu as multiplié par 2 au lieu de diviser : n(I₂) est la moitié de n(S₂O₃²⁻) versé.", "n(I₂) est-il le double ou la moitié de n(S₂O₃²⁻) versé ?"],
        ]),
        apres: { html: `<p>Le prélèvement est le vingtième du mélange : x(${tP} min) = ${f20} × ${nI2} = ${x4} mol. C’est le point de l’[[equivalence|équivalence]].</p>` },
      } },
    { cle: "points", beat: 5, scene: "courbe", set: CO({ tit: "*x*(*t*) du mélange", sub: "un point par prélèvement", pts: 1, prol: 1, v8: 1 }), sujet: "x(t) s’infléchit vers x_max",
      text: [`Chaque prélèvement, trempé puis dosé, donne un point. Le point à ${tP} min vient de ton dosage.`],
      pari: {
        label: `Le point à ${t8} min sera…`,
        reveal: [{ p: { np: 7 }, d: 2400 }, { p: { xmax: 1 }, d: 500 }],
        ...BET([
          ["sur le prolongement", "Ce serait vrai si la réaction gardait son rythme. L’horloge a montré le contraire : la même goutte prenait de plus en plus de temps."],
          ["sous le prolongement", "Oui : la réaction ralentit, comme les gouttes de l’horloge.", 1],
          ["au-dessus du prolongement", "Il faudrait que la réaction accélère. L’horloge a montré l’inverse : chaque goutte attendait plus longtemps."],
        ]),
        apres: { html: `<p>Au-delà de ${tP} min, chaque point tombe sous le prolongement : la courbe s’infléchit et s’approche de x_max.</p>` },
      } },

    /* ===== 6. La vitesse (5 étapes) ===== */
    { cle: "rappel", beat: 6, scene: "courbe", set: CO({ tit: "*x*(*t*) du mélange", sub: "mi-parcours", pts: 1, np: 7, xmax: 1, curve: 1 }), sujet: "une réaction de dosage est rapide",
      text: ["Mi-parcours : une pause, puis un rappel sur ce qui précède."],
      verifie: {
        label: "Pour doser le diiode, la réaction avec le thiosulfate doit être…",
        ...VF([
          ["plus rapide que la réaction suivie", true, "Oui : chaque goutte doit réagir aussitôt, pour que l’équivalence se lise à la goutte près."],
          ["aussi lente que la réaction suivie", false, "Tu as supposé que les deux réactions vont à la même vitesse. Le dosage demande une réaction rapide, bien plus rapide que celle qu’on suit.", "Si la réaction du dosage était lente, verrait-on une équivalence nette ?"],
          ["plus lente que la réaction suivie", false, "Plus lente, la réaction du dosage n’aurait pas fini de consommer le diiode au moment où on lit : n(I₂) serait mal mesuré.", "À la goutte près, le diiode a-t-il fini de réagir si le dosage est lent ?"],
        ]),
        apres: { html: "<p>Une réaction de dosage doit être rapide : chaque goutte réagit aussitôt, l’équivalence se lit à la goutte près.</p>" },
      } },
    { cle: "v-def", beat: 6, scene: "courbe", set: CO({ tit: "*x*(*t*) du mélange", sub: `*V* = ${vS} mL`, ...CX, xmax: 1 }), sujet: "la vitesse volumique ne dépend pas du volume",
      text: [`Un second bécher de ${v2S} mL a les mêmes concentrations, à la même température : à chaque instant, x y est double.`],
      deriv: [
        { tex: tx`v=\dfrac{1}{V}\,\dfrac{\mathrm{d}x}{\mathrm{d}t}`, alt: "v = (1/V)·dx/dt", r: "la [[vitesse|vitesse volumique]] de réaction, définition du programme" },
        { tex: tx`v\ \text{en}\ \mathrm{mmol\cdot L^{-1}\cdot min^{-1}}`, alt: "v en mmol·L⁻¹·min⁻¹", r: "x en mmol, comme l’axe ; V en litres ; t en minutes" },
      ],
      pari: {
        label: `La vitesse volumique du bécher de ${v2S} mL…`,
        reveal: [{ p: { vdef: 1 }, d: 600 }],
        ...VF([
          ["est la même", true, `Oui : ${dxdt} double et V double, le rapport ne change pas.`],
          ["est deux fois plus grande", false, `Tu as oublié la division par V : ${dxdt} double, mais 1/V est divisé par deux.`, "Dans v = (1/V)·dx/dt, que devient 1/V quand V double ?"],
          ["est deux fois plus petite", false, `Tu as divisé par le V doublé en oubliant que ${dxdt} double aussi : les deux effets se compensent.`, "Quand V double, que devient dx/dt ?"],
        ]),
        apres: { html: `<p>${dxdt} double, V double : v ne dépend que des concentrations et de la température.</p>` },
      } },
    { cle: "tangente-0", beat: 6, scene: "courbe", set: CO({ tit: "*x*(*t*) du mélange", sub: `*V* = ${vS} mL`, ...CX, xmax: 1 }), sujet: "la vitesse est une pente, pas une hauteur",
      text: ["Tu veux la vitesse volumique de réaction à t = 0, sur la courbe x(t)."],
      verifie: {
        label: "La vitesse volumique à t = 0 se calcule avec…",
        ...VF([
          ["la pente de la tangente en t = 0, divisée par V", true, `Oui : ${dxdt} est la pente de la tangente à la courbe, et v = (1/V)·${dxdt}.`],
          ["l’ordonnée x en t = 0, divisée par V", false, "L’ordonnée en t = 0 vaut x = 0, pas dx/dt : la vitesse est une pente, pas une hauteur.", "La vitesse est-elle une hauteur de la courbe ou sa pente ?"],
          [`la pente de la droite de 0 à ${tFin} min, divisée par V`, false, `La droite de 0 à ${tFin} min donne une vitesse moyenne. À un instant, c’est la tangente qui donne dx/dt.`, "Une vitesse moyenne est-elle la vitesse à un instant ?"],
        ]),
        reveal: [{ p: { tg0: 1 }, d: 900 }],
        apres: { html: `<p>Pente de la tangente : ${pente0} mmol·min⁻¹ ; v(0) = ${v0S} mmol·L⁻¹·min⁻¹.</p>` },
      } },
    { cle: "tangente-t1", beat: 6, scene: "courbe", set: CO({ tit: "*x*(*t*) du mélange", sub: `*V* = ${vS} mL`, ...CX, xmax: 1, tg1: 1 }), sujet: "v à un instant : pente de la tangente divisée par V",
      text: [`Calcule la vitesse volumique à t_1 = ${t1S} min. Lis deux points de la tangente.`],
      verifie: {
        label: `v(${t1S} min) = ?`,
        ...VF([
          [`${v1S} mmol·L⁻¹·min⁻¹`, true, `Oui : la tangente passe par (0 ; ${b1} mmol) et (${tPal} min ; ${xmS} mmol), pente ${pente1} mmol·min⁻¹, divisée par ${vLS} L.`],
          [`${pente1} mmol·L⁻¹·min⁻¹`, false, "C’est la pente dx/dt : il manque la division par V.", "v = (1/V)·dx/dt : que vaut V en litres ?"],
          [`${v1c} mmol·L⁻¹·min⁻¹`, false, `Tu as divisé x(${t1S} min) par ${t1S} min : c’est la vitesse moyenne depuis le début, pas la pente en t_1.`, "La vitesse à un instant est la pente de la tangente en cet instant, pas de la droite qui part de l’origine."],
        ]),
        apres: {
          tex: [[tx`v(t_1)=\dfrac{1}{V}\left(\dfrac{\mathrm{d}x}{\mathrm{d}t}\right)_{t_1}`, "v(t₁) = (1/V)·(dx/dt) en t₁"]],
          html: `<p>Plus tard, la pente est plus faible : v(${t1S} min) est ${rapV} fois plus petite que v(0).</p>`,
        },
      } },
    { cle: "ralentit", beat: 6, scene: "courbe", set: CO({ tit: "*x*(*t*) du mélange", sub: `*V* = ${vS} mL`, ...CX, xmax: 1, cto: 1, ct: 0 }), sujet: "pourquoi la vitesse baisse",
      text: ["Promène l’instant : regarde la pente."],
      ctl: "t", need: () => (S.ctMax || 0) >= T_PROMENADE, needLabel: `Promène l’instant au-delà de ${tProm} min`,
      pari: {
        label: "La pente diminue, parce que…",
        reveal: [{ p: { nh: 1 }, d: 900 }],
        ...VF([
          ["l’eau oxygénée s’épuise", true, "Oui : H₂O₂, le réactif limitant, est consommé ; sa concentration baisse et la transformation ralentit."],
          ["le diiode formé gêne la réaction", false, "Le diiode formé ne gêne pas la réaction : elle ralentit parce qu’un réactif est consommé.", "Le ralentissement vient-il de ce qui apparaît, ou de ce qui disparaît ?"],
          ["le mélange se refroidit en réagissant", false, "Rien dans l’énoncé ne refroidit le mélange : la température est restée la même. Ce qui a baissé, c’est une concentration.", "La température du mélange a-t-elle changé ?"],
        ]),
        apres: { html: "<p>n(H₂O₂) = 2,0 − x baisse : moins de H₂O₂ par litre. Filières PC et SM : moins de chocs efficaces par seconde.</p>".replace("2,0", nHS) },
      } },

    /* ===== 7. Le temps de demi-réaction (2 étapes) ===== */
    { cle: "demi", beat: 7, scene: "courbe", set: CO({ tit: "À mi-chemin", sub: "*x*(*t*) du mélange", ...CX, xmax: 1 }), sujet: "t_{1/2} se lit à x_f/2",
      text: [`La transformation paraît finie vers ${tFin} min. Elle est totale : sa valeur finale x_f est x_max.`],
      verifie: {
        label: "x atteint la moitié de sa valeur finale vers…",
        ...VF([
          [`${td} min`, true, `Oui : x_f/2 = ${xd} mmol est atteint vers ${td} min.`],
          [`${tAxe} min`, false, `À ${tAxe} min, x vaut ${xAxe} mmol : la moitié de l’axe, pas la moitié de x_f.`, "Que vaut x_f ? Prends-en la moitié, puis cherche le point de la courbe à cette hauteur."],
          [`${tF2} min`, false, "C’est la moitié de la durée. Mais la première moitié de x se forme vite, la seconde lentement.", `Trace la droite x = ${xd} mmol : où coupe-t-elle la courbe ?`],
        ]),
        reveal: [{ p: { demi: 1 }, d: 1500 }],
        apres: { html: "<p>Cette durée a un nom : le [[demireaction|temps de demi-réaction]] t_{1/2}, la durée au bout de laquelle x atteint la moitié de sa valeur finale, x(t_{1/2}) = x_f/2. Bien avant la moitié de la durée : c’est le retour de l’horloge.</p>" },
      } },
    { cle: "demi-n", beat: 7, scene: "courbe", set: CO({ tit: "À mi-chemin", sub: "*x*(*t*) du mélange", ...CX, xmax: 1, demi: 1, ni: 0 }), sujet: "t_{1/2} est un instant de la transformation, pas d’une espèce",
      text: [`On suit maintenant les ions iodure. n(I⁻) part de ${nIS} mmol.`],
      verifie: {
        label: "À t_{1/2}, n(I⁻) vaut…",
        ...VF([
          [`${niD} mmol`, true, `Oui : n(I⁻) = ${nIS} − 2x, et x = ${xd} mmol à t_{1/2}.`],
          [`${niZ} mmol`, false, "Tu as pris la moitié de n_0(I⁻). I⁻ est en excès : sa quantité ne tombe pas à la moitié, elle baisse de 2x.", "Combien de I⁻ sont consommés quand x = 1,0 mmol ?".replace("1,0", xd)],
          [`${niC} mmol`, false, "Tu as oublié le coefficient 2 de I⁻ : chaque unité d’avancement en consomme deux.", "Quel est le coefficient de I⁻ dans l’équation ?"],
        ]),
        reveal: [{ p: { ni: 1 }, d: 1400 }],
        apres: { html: `<p>n(I⁻) = ${nIS} − 2x ; à t_{1/2}, x = ${xd} mmol. t_{1/2} ne dépend pas de l’espèce suivie : c’est un instant de la transformation.</p>` },
      } },

    /* ===== 8. Plus chaud (2 étapes) ===== */
    { cle: "chaud-pari", beat: 8, scene: "courbe", set: CO({ tit: "Plus chaud", sub: `mêmes quantités · ${degC} °C`, ...CX, xmax: 1, demi: 0, ni: 0 }),
      text: [`Même mélange, mêmes quantités de réactifs, mais à ${degC} °C.`],
      pari: {
        label: `À ${degC} °C, le palier est…`,
        reveal: [{ p: { gh: 1 }, d: 1800 }],
        ...BET([
          ["plus haut", "Tu as pensé que chauffer forme plus de diiode. La quantité maximale dépend du réactif limitant, pas de la vitesse."],
          ["à la même hauteur", "Oui : le réactif limitant est le même, donc x_max aussi.", 1],
          ["plus bas", "Tu as pensé que la réaction n’est plus la même à chaud. Même réaction, même réactif limitant : même x_max."],
        ]),
        apres: { html: "<p><b>Pour une transformation totale, chauffer change la vitesse, pas la valeur finale <i>x</i><sub>f</sub> = <i>x</i><sub>max</sub>, fixée par le réactif limitant.</b></p><p>Une question voisine au bac : 2025 N, 2-3, en fin d’année (sous-domaine 4).</p>" },
      } },
    { cle: "chaud-demi", beat: 8, scene: "courbe", set: CO({ tit: "Plus chaud", sub: "courbes de la leçon (modèle)", ...CX, xmax: 1, gh: 1, demi: 0.5, demi2: 0 }), sujet: "t_{1/2} diminue quand la température monte",
      text: [`Lis t_{1/2} sur la courbe à ${degC} °C.`],
      verifie: {
        label: `À ${degC} °C, t_{1/2} vaut…`,
        ...VF([
          [`environ ${tCh} min`, true, `Oui : la courbe à ${degC} °C coupe la droite x_f/2 vers ${tCh} min.`],
          [`environ ${td} min`, false, "Le palier ne change pas, mais t_{1/2} change : la courbe monte plus vite, elle atteint x_f/2 plus tôt.", "Plus chaud, plus vite : la courbe atteint-elle x_f/2 plus tôt ou plus tard ?"],
          [`environ ${tTri} min`, false, "Tu as appliqué le facteur dans le mauvais sens : plus chaud, la transformation va plus vite, t_{1/2} diminue.", "Plus chaud, t_{1/2} augmente-t-il ou diminue-t-il ?"],
        ]),
        reveal: [{ p: { demi2: 1 }, d: 1200 }],
        apres: { html: `<p>Plus chaud : t_{1/2} ${rapCh} fois plus court dans le modèle de la leçon. Plus d’ions iodure : t_{1/2} plus court aussi (bécher D).</p>` },
      } },

    /* ===== 9. Suivre sans prélever (PC, SM : 2 étapes) ===== */
    { cle: "methode", beat: 9, scene: "dosage", set: DO({ ch: "melange" }), sujet: "suivre sans prélever : la conductance",
      text: ["Filières PC et SM. En SVT, ce n’est pas à ton programme.", "On veut suivre la réaction en continu, sans prélèvement."],
      html: () => passer("retour-horloge"),
      verifie: {
        label: "On peut mesurer en continu…",
        ...VF([
          ["la conductance du mélange", true, "Oui : les ions I⁻ et H₃O⁺ disparaissent, aucun ion ne se forme : la conductance baisse avec x."],
          ["le volume de gaz dégagé", false, "Aucun gaz ne se forme dans cette réaction : il n’y a rien à recueillir.", "L’équation contient-elle un gaz parmi ses produits ?"],
          ["la pression dans le récipient", false, "Sans gaz formé, la pression ne varie pas : elle ne peut pas suivre x.", "Que devient la pression si aucun gaz n’apparaît ?"],
        ]),
        apres: { html: "<p>Si un gaz se formait, la pression ou le volume conviendraient (bac 2011 N : la pression).</p>" },
      } },
    { cle: "sigma", beat: 9, scene: "courbe", set: CO({ jeu: "g10", tit: "Bac PC 2010, session normale", sub: "saponification d’un ester", gf: 0 }), sujet: "t_{1/2} se lit à mi-chemin entre G_0 et G_f",
      text: ["Une autre réaction, suivie par conductance : la saponification d’un ester, au sujet 2010."],
      deriv: [
        { tex: tx`G=-${TN(-S10.a, 2)}\,x+${TS(S10.b, 1)}`, alt: `G = −${aS}·x + ${bS}`, r: "question 3 du sujet, G en S et x en mol" },
        { tex: tx`\begin{aligned}x_f&=n_B=C_B\,V\\&=${TN(S10.CB, 0)}\times${TS(S10.V, 0)}=${TS(S10.xf, 1)}\ \mathrm{mol}\end{aligned}`, alt: `x_f = n_B = C_B·V = ${xfS10} mol`, r: "n(E) = n(B), et la transformation est totale (donnée ajoutée)" },
      ],
      html: () => "<p class=\"small\"><b>Donnée ajoutée, pas du sujet :</b> on admet que la transformation est totale.</p>",
      pari: {
        label: "À t_{1/2}, G vaut…",
        reveal: [{ p: { gf: 1 }, d: 900 }],
        ...VF([
          [`${gdS} mS`, true, `Oui : à t_{1/2}, x = x_f/2, donc G = −${aS} × ${xdS10} mol + ${bS} S = ${gdSi} S = ${gdS} mS.`],
          [`${gfausS} mS`, false, "Tu as pris G_0/2. G ne tombe pas à zéro : t_{1/2} se lit à mi-chemin entre G_0 et G_f.", "À t_{1/2}, que vaut x : x_f/2 ou x_f ?"],
          [`${gfS} mS`, false, "Tu as mis x_f dans la formule. À t_{1/2}, x vaut seulement x_f/2.", "Que vaut x à t_{1/2} ?"],
        ]),
        apres: { html: "<p>t_{1/2} se lit à mi-chemin entre G_0 et G_f, pas à G_0/2 : G ne tombe pas à zéro.</p>" },
      } },

    /* ===== 10. Retour à l'énigme (1 étape) ===== */
    { cle: "retour-horloge", beat: 10, scene: "solution", tag: "années 1860 · Harcourt et Esson", set: SO({ jeu: "horloge", bl: 7, fin: 1, vign: 0 }), seq: [{ p: { vign: 1 }, d: 1500, w: 400 }],
      text: () => [
        rappelHorloge(),
        "Chaque goutte détruit la même quantité de diiode : chaque bleu marque le même Δx, de plus en plus tard.",
        "Quand il reste trop peu d’eau oxygénée pour une goutte entière, le bleu ne revient plus : x a atteint x_max.",
        { t: "La même goutte prend plus de temps parce qu’il reste moins d’eau oxygénée.", fort: true },
      ] },

    /* ===== 11. Au bac (7 étapes : 2024 commenté, puis 2021 à l'élève) ===== */
    { cle: "bac", beat: 11, scene: "courbe", set: CO({ jeu: "s24", xf: 0, dm: 0 }), sujet: "premier geste : lire x_f sur le palier",
      text: [`Bac PC 2024, session normale, exercice 1, partie 1 (${bar24Tot} pt) : vitamine C d’un jus d’orange, V = ${vS} mL.`, `La droite (T) est la tangente à la courbe en t = t_1 = ${t124} h.`, `Question 2 (${bar24[1]} pt) : « Déterminer graphiquement t_{1/2} le temps de demi-réaction. »`],
      verifie: {
        label: "Pour la question 2, premier geste ?",
        ...VF([
          ["lire x_f sur le palier", true, "Oui : x_f se lit sur le palier, puis on cherche l’instant où x vaut x_f/2."],
          ["lire x au point marqué de (T)", false, `Le point marqué est celui de la tangente, en t_1 = ${t124} h : ce n’est pas la valeur finale.`, "Le point marqué de (T) est-il sur le palier ?"],
          ["relever le milieu de l’axe des temps", false, "Le milieu de l’axe des temps n’a aucun rapport avec x_f/2 : t_{1/2} se lit sur la courbe, à la moitié de x_f.", "Quelle grandeur faut-il connaître d’abord pour trouver sa moitié ?"],
        ]),
        reveal: [{ p: { xf: 1 }, d: 800 }],
        apres: { html: `<p>x_f ≈ ${x24} mmol, lu sur le palier (1 division = 0,1 mmol).</p>`.replace("0,1 mmol", `${fr(0.1, 1)} mmol`) },
      } },
    { cle: "bac-vf", beat: 11, scene: "courbe", set: CO({ jeu: "s24", xf: 0, dm: 0 }), sujet: "t_{1/2} : la transformation n’est pas terminée à 2 t_{1/2}",
      text: [`Question 1 (${bar24[0]} pt), vrai ou faux :`, "a- La concentration initiale des réactifs est un facteur cinétique.", "b- L’évolution d’un système chimique est toujours considérée comme terminée au bout d’une durée égale à deux fois le temps de demi-réaction.", "c- Plus les chocs entre les espèces réactives sont nombreux et efficaces, plus la réaction chimique est rapide."],
      verifie: {
        label: "Pour l’affirmation b-, le bon raisonnement est…",
        ...VF([
          ["x ralentit : à 2 t_{1/2}, il n’a pas encore atteint x_f", true, `Oui : la vitesse diminue, donc la seconde moitié de x se forme plus lentement que la première. Sur la figure 1, à 2 t_{1/2} = ${t2d24} h, x ≈ ${x2t24} mmol, soit ${pct2} % de x_f : l’affirmation b est fausse, la transformation n’est pas terminée.`],
          ["x vaut x_f/2 à t_{1/2} : il vaut donc x_f à 2 t_{1/2}", false, `Tu as doublé x en même temps que la durée. La vitesse diminue : sur la figure 1, à 2 t_{1/2}, x ne vaut que ${pct2} % de x_f, pas 100 %.`, "Que vaut x à 2 t_{1/2} par rapport à x_f ?"],
          ["la seconde moitié de x dure t_{1/2}, comme la première", false, `Après t_{1/2}, il reste x_f/2 à former, et la vitesse diminue : sur cette courbe, il en reste encore ${fr(100 - Number(pct2), 0)} % de x_f après 2 t_{1/2}. La transformation n’est pas terminée.`, "Après t_{1/2}, la transformation est-elle déjà terminée ?"],
        ]),
        apres: { html: copie("a : vrai.", "b : faux.", "c : vrai (PC, SM ; hors programme en SVT).") },
      } },
    { cle: "bac-demi", beat: 11, scene: "courbe", set: CO({ jeu: "s24", xf: 1, dm: 0 }), sujet: "lire t_{1/2} : un carreau n’est pas une unité",
      text: ["Question 2 : « Déterminer graphiquement t_{1/2} le temps de demi-réaction. »", `Tu as lu x_f ≈ ${x24} mmol sur le palier.`],
      verifie: {
        label: "t_{1/2} = ?",
        fixe: true,
        ...VF([
          [`${car24} h`, false, `Tu as lu ${fr(S24.tdemi / S24.carre, 0)} carreaux, mais un carreau vaut ${carre24} h, pas 1 h : une division fait 10 carreaux.`, "Combien d’heures vaut une division de l’axe des temps, et combien de carreaux contient-elle ?"],
          [`${td24} h`, true, `Oui : x = ${x24d} mmol à ${td24} h, soit ${fr(S24.tdemi / S24.carre, 0)} carreaux de ${carre24} h.`],
          [`${win24} h`, false, `${win24} h est la moitié de l’axe des temps, pas l’instant où x = x_f/2.`, "Tu cherches l’abscisse où x vaut x_f/2 : où est cette hauteur ?"],
        ]),
        reveal: [{ p: { dm: 1 }, d: 1300 }],
        apres: { html: copie(`x_f ≈ ${x24} mmol`, `x_f/2 = ${x24d} mmol`, `atteint à t_{1/2} ≈ ${td24} h`) },
      } },
    { cle: "bac-v", beat: 11, scene: "courbe", set: CO({ jeu: "s24", xf: 0, dm: 0 }), sujet: "v à un instant : pente de (T) divisée par V",
      text: [`Question 3 (${bar24[2]} pt) : « Déterminer, en unité mmol.L⁻¹.h⁻¹, la vitesse volumique de la réaction à l’instant t_1. »`, `V = ${vS} mL.`],
      deriv: [
        { tex: tx`v=\dfrac{1}{V}\,\dfrac{\mathrm{d}x}{\mathrm{d}t}`, alt: "v = (1/V)·dx/dt", r: "définition de la vitesse volumique" },
        { tex: tx`\left(\dfrac{\mathrm{d}x}{\mathrm{d}t}\right)_{t_1}=\text{pente de }(T)`, alt: "(dx/dt) en t₁ = pente de (T)", r: "(T) est la tangente à la courbe en t_1" },
        { tex: tx`(0\ ;\ ${TN(S24.p0, 2)}\ \text{mmol})\ \text{et}\ (${TN(S24.t1, 0)}\ \text{h}\ ;\ ${TN(S24.p1, 2)}\ \text{mmol})`, alt: `(0 ; ${p0S} mmol) et (${t124} h ; ${p1S} mmol)`, r: "deux points de (T), lus sur la figure" },
      ],
      pari: {
        label: "v(t_1) = ?",
        ...VF([
          [`${v24} mmol.L⁻¹.h⁻¹`, true, `Oui : pente = (${p1S} − ${p0S}) / ${t124} = ${pt24} mmol.h⁻¹ ; v = ${pt24} / ${vLS} = ${v24} mmol.L⁻¹.h⁻¹.`],
          [`${v24a} mmol.L⁻¹.h⁻¹`, false, "C’est la pente dx/dt : il manque la division par V.", "v = (1/V)·dx/dt : que vaut V en litres ?"],
          [`${v24b} mmol.L⁻¹.h⁻¹`, false, `Tu as divisé x(t_1) par t_1 : c’est une vitesse moyenne depuis le début, pas la pente de (T).`, "La vitesse à t_1 est-elle la pente de (T) ou le rapport x/t ?"],
        ]),
        apres: { html: copie(`v = (1/V)·(${dxdt})(t_1)`, `pente de (T) : (${p1S} − ${p0S}) / ${t124} = ${pt24} mmol.h⁻¹`, `v = ${v24} mmol.L⁻¹.h⁻¹`) + "<p class=\"small\">L’expression littérale vient avant le nombre.</p>" },
      } },
    { cle: "bac-2a", beat: 11, scene: "bac", set: BC({ jeu: "s21", q: 1, n: 0 }), sujet: "x_f est la quantité du réactif limitant",
      text: [`Bac PC 2021, session normale, exercice I, partie 1 : de l’éthanoate d’éthyle en excès réagit avec de l’hydroxyde de sodium. Données : n_0(HO⁻) = ${sciH(S21.n0, 0).replace(/ /g, "\u00a0")}\u00a0mol, V_0 = ${v0S21} mL.`, `Question 1 (${bar21[0]} pt) : « Dresser le tableau d’avancement de cette réaction et déterminer la valeur de l’avancement final x_f sachant que cette réaction est totale. »`],
      verifie: {
        label: "x_f = ?",
        ...VF([
          [`${xfS21} mol`, true, `Oui : HO⁻ est limitant, il disparaît : x_f = n_0(HO⁻) = ${xfS21} mol.`],
          [`${xfFaux1} mol`, false, "Tu as divisé n_0 par V_0 : c’est une concentration, en mol·L⁻¹, pas un avancement.", "Un avancement s’exprime-t-il en mol ou en mol·L⁻¹ ?"],
          [`${xfFaux2} mol`, false, "Tu as compté les deux ions de la solution, Na⁺ et HO⁻ : Na⁺ est spectateur, seul HO⁻ réagit avec l’ester.", "Quel ion de la solution d’hydroxyde de sodium réagit avec l’ester ?"],
        ]),
        reveal: [{ p: { n: 1 }, d: 900 }],
      } },
    { cle: "bac-2b", beat: 11, scene: "bac", set: BC({ jeu: "s21", q: 2, n: 1 }), sujet: "la définition de t_{1/2}",
      text: [`Question 2.1 (${bar21[1]} pt) : « Définir le temps de demi-réaction t_{1/2}. »`],
      verifie: {
        label: "La définition à écrire :",
        ...VF([
          ["la durée au bout de laquelle x atteint x_f/2", true, "Oui : t_{1/2} est l’instant où x vaut la moitié de sa valeur finale."],
          ["la durée totale de la transformation, divisée par 2", false, "La première moitié de x se forme vite, la seconde lentement : t_{1/2} n’est pas la moitié de la durée.", "À la moitié de la durée, x vaut-il déjà la moitié de x_f ?"],
          ["la durée où chaque réactif est divisé par 2", false, "Un réactif en excès ne perd pas la moitié de sa quantité quand x vaut x_f/2. On compare x à x_f.", "t_{1/2} se définit-il avec un réactif ou avec l’avancement x ?"],
        ]),
        reveal: [{ p: { n: 2 }, d: 900 }],
      } },
    { cle: "bac-2c", beat: 11, scene: "bac", set: BC({ jeu: "s21", q: 3, n: 2 }), sujet: "σ(t_{1/2}) se lit à mi-chemin entre σ_0 et σ_f",
      text: [`Filières PC et SM. Question 2.2 (${bar21[2]} pt) : « À l’aide de l’expression σ = f(x) et de la courbe de la figure 1, déterminer la valeur de t_{1/2}. »`, `Ici x_f = ${xfS21} mol, et σ = ${s0S} − ${kS} x.`],
      html: () => passer("q1"),
      verifie: {
        label: "σ(t_{1/2}) = ?",
        ...VF([
          [`${sdS} S.m⁻¹`, true, `Oui : on calcule σ(t_{1/2}) = ${s0S} − ${kS} × ${sciH(S21.xf / 2, 1)} = ${sdS} S.m⁻¹.`],
          [`${s0hS} S.m⁻¹`, false, "Tu as pris σ_0/2. σ ne tombe pas à zéro : t_{1/2} se lit à mi-chemin entre σ_0 et σ_f.", "À t_{1/2}, que vaut x : x_f/2 ou x_f ?"],
          [`${svS} S.m⁻¹`, false, `Tu as calculé ${kS}·x seulement : c’est la variation de σ, pas σ.`, `σ vaut-il la variation ${kS}·x, ou σ_0 moins cette variation ?`],
        ]),
        reveal: [{ p: { n: 3 }, d: 900 }],
        apres: { html: `<p>Puis on lit t_{1/2} sur la courbe, à σ = ${sdS} S.m⁻¹.</p>` },
      } },
    { cle: "bac-redige", beat: 11, scene: "bac", cadreToile: [30, 34, 956, 214], set: BC({ jeu: "s21", q: 3, n: 0, seul: 1 }), sujet: "rédiger la question 2.3",
      text: ["Filières PC et SM. La question 2.3 du même sujet, sans aide.", `On garde σ = ${s0S} − ${kS} x.`],
      html: () => `<div class="ci-copie"><p>${ctx.html(ix(`2.3 (${bar21[3]} pt) : « Montrer que la vitesse volumique de la réaction à un instant t s’écrit sous la forme : `))}<span class="nw">${mth(tx`v=-\dfrac{1}{${kS}\,V_0}\cdot\dfrac{d\sigma}{dt}`, `v = −1/(${kS} V₀) · dσ/dt`)}. »</span></p></div>`,
      redige: {
        sur: S21.bareme[3], consigne: "Prends une feuille. Écris la démonstration ligne par ligne, comme au bac. Ensuite, on compare.",
        indices: ["Pars de la définition de la vitesse volumique. Quelle dérivée contient-elle ?", `σ dépend de x, et x dépend de t. Dérive σ = ${s0S} − ${kS} x par rapport au temps.`],
        lignes: [
          { t: `J’ai écrit la définition : <span class="nw">v = (1/V_0) · ${dxdt}</span>.`, p: 0.125 },
          { t: `J’ai isolé x : <span class="nw">x = (${s0S} − σ)/${kS}</span>. Ou j’ai dérivé σ : <span class="nw">dσ/d<i>t</i> = −${kS} · ${dxdt}</span>.`, p: 0.125 },
          { t: `J’ai obtenu <span class="nw">${dxdt} = −(1/${kS}) · dσ/d<i>t</i></span>, car ${s0S} est une constante.`, p: 0.125 },
          { t: `J’ai remplacé dans v et j’ai conclu : <span class="nw">v = −1/(${kS} V_0) · dσ/d<i>t</i></span>.`, p: 0.125 },
        ],
        note: `Le sujet compte ${bar21[3]} point pour cette question. Le partage ligne par ligne est le nôtre.`,
      } },

    /* ===== 12. Bilan (3 étapes) ===== */
    { cle: "q1", beat: 12, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "t_{1/2} se lit à x_f/2",
      text: ["Une copie : voici sa phrase.", { t: "Que penses-tu de cette copie ?", fort: true }],
      verifie: {
        ...VF([
          ["t_{1/2} se lit à x_f/2, pas à la moitié de la durée", true, "Oui : la première moitié de x se forme vite, la seconde lentement."],
          ["aucune erreur : t_{1/2} est la moitié de la durée", false, "La moitié de la durée n’est pas l’instant où x vaut x_f/2 : sur la courbe de la leçon, x y vaut déjà bien plus que la moitié.", "À la moitié de la durée, x a-t-il déjà dépassé x_f/2 ?"],
          ["t_{1/2} se lit quand chaque réactif a perdu la moitié de sa quantité", false, "Un réactif en excès n’a pas perdu la moitié de sa quantité à t_{1/2}. On compare x à x_f.", "t_{1/2} se définit-il avec la quantité d’un réactif ou avec x ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q2", beat: 12, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "v = (1/V)·dx/dt",
      text: ["Une copie : voici son calcul.", { t: "Que penses-tu de cette copie ?", fort: true }],
      verifie: {
        ...VF([
          ["il manque la division par V", true, `Oui : v = (1/V)·${dxdt}, donc v = ${vQ2} mmol·L⁻¹·min⁻¹.`],
          [`il fallait prendre x(${tQ2} min), pas la pente`, false, "La vitesse est une pente, pas une hauteur : la pente de la tangente est bien ce qu’il faut.", "La vitesse à un instant est-elle une hauteur de la courbe ou une pente ?"],
          ["aucune erreur : v est la pente de x(t)", false, "v est la pente de x(t) divisée par V : sans cette division, l’unité n’est plus mmol·L⁻¹·min⁻¹.", "Dans v = (1/V)·dx/dt, que fait-on après avoir lu la pente ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "fin", beat: 12, scene: "end", seq: [{ p: { n: 6 }, d: 3600, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* Le noyau fond l'état de la scène d'une étape à l'autre (750 ms) : quand le dessin change de jeu, de cas ou de
     montage, ce fondu montrerait un état faux (des lignes qui se résorbent, un bécher qui se vide). On saute alors
     directement à l'état de départ (d = 1 ms), comme le dessin lui-même change d'un coup. */
  {
    const fin = {};
    STEPS.forEach((st) => {
      const prev = fin[st.scene];
      const base = { ...(prev || {}), ...(st.set || {}) };
      if (prev && st.d == null && (prev.jeu !== base.jeu || prev.cas !== base.cas || prev.ch !== base.ch)) st.d = 1;
      const f = { ...base };
      (st.seq || []).forEach((x) => Object.assign(f, x.p));
      (st.deriv || []).forEach((x) => x.p && Object.assign(f, x.p));
      if (st.pari && st.pari.reveal) st.pari.reveal.forEach((x) => Object.assign(f, x.p));
      if (st.verifie && st.verifie.reveal) st.verifie.reveal.forEach((x) => Object.assign(f, x.p));
      fin[st.scene] = f;
    });
  }

  // espace insécable avant % et entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/(\d) %/g, "$1 %").replace(/(\d|<\/sup>) (mmol·L⁻¹·min⁻¹|mmol\.L⁻¹\.h⁻¹|mmol·min⁻¹|mmol\.h⁻¹|mol·L⁻¹|S\.m⁻¹|mmol|mol|mL|min|°C|mS|h|s|L|g|pt)(?=[\s.,;:)<]|$)/g, "$1 $2")
    : s);
  const pctP = (p) => (typeof p === "string" ? pct(ix(p)) : p && typeof p === "object" ? { ...p, t: pct(ix(p.t)) } : p);
  const pctOpts = (P) => {
    if (!P) return;
    if (P.opts) P.opts.forEach((o) => { o.t = pct(o.t); o.fb = pct(o.fb); o.indice = pct(o.indice); });
    if (P.label) P.label = `<span>${pct(ix(P.label))}</span>`;
    if (P.apres) {
      const d = Object.getOwnPropertyDescriptor(P.apres, "html");
      if (d && !d.get && typeof P.apres.html === "string") P.apres.html = pct(ix(P.apres.html));
      else if (d && d.get) { const f = d.get; Object.defineProperty(P.apres, "html", { get: () => pct(ix(f())), enumerable: true, configurable: true }); }
    }
  };
  STEPS.forEach((st) => {
    if (typeof st.text === "function") {
      const f = st.text;
      st.text = () => { const v = f(); return (Array.isArray(v) ? v : [v]).filter((x) => x != null && x !== "").map(pctP); };
    } else st.text = (Array.isArray(st.text) ? st.text : [st.text]).filter((x) => x != null && x !== "").map(pctP);
    if (st.deriv) st.deriv.forEach((x) => { x.r = pct(ix(x.r)); });
    if (st.redige) { const R = st.redige; R.consigne = pct(ix(R.consigne)); R.note = pct(ix(R.note)); R.indices = R.indices.map((x) => pct(ix(x))); R.lignes.forEach((l) => { l.t = pct(ix(l.t)); }); }
    pctOpts(st.pari); pctOpts(st.verifie);
  });

  /* ---------- fiches de mots ---------- */
  const mots = {
    lente: { t: "transformation lente", d: "Transformation dont on peut suivre l’évolution avec nos moyens usuels : chronomètre, prélèvements, mesures répétées." },
    rapide: { t: "transformation rapide", d: "Transformation qui paraît achevée dès le mélange des réactifs : on n’en voit pas l’évolution." },
    facteur: { t: "facteur cinétique", d: "Grandeur qui change la vitesse d’une transformation. Dans cette leçon : la température et la concentration des réactifs." },
    chocefficace: { t: "choc efficace", d: "Choc entre entités qui les fait réagir : il a assez d’énergie. La plupart des chocs ne sont pas efficaces." },
    trempe: { t: "trempe", d: "Refroidissement et dilution brusques d’un prélèvement : la réaction devient assez lente pour que la quantité à doser ne change plus pendant le dosage." },
    equivalence: { t: "équivalence", d: "Instant d’un dosage où les réactifs ont été introduits dans les proportions de l’équation. Ici, le bleu de l’empois disparaît : tout le diiode du prélèvement a réagi." },
    vitesse: { t: "vitesse volumique de réaction", d: "v = (1/V)·dx/dt, avec x l’avancement et V le volume de la solution. Unité : quantité de matière par unité de temps et de volume, par exemple mmol·L<sup>−1</sup>·min<sup>−1</sup>." },
    demireaction: { t: "temps de demi-réaction", d: "Durée t<sub>1/2</sub> au bout de laquelle l’avancement x atteint la moitié de sa valeur finale : x(t<sub>1/2</sub>) = x<sub>f</sub>/2. Pour une transformation totale, x<sub>f</sub> = x<sub>max</sub>." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(m.d); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["q1", "t_{1/2} à x_f/2"], ["q2", "la division par V"]];
    const res = Q.map(([k]) => ctx.juste(k));
    const ligne = `${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
    const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(Q[i][1])}</li>`).join("");
    const bets = [];
    const a = bet("horloge"); if (a != null) bets.push(a ? "tu avais prévu que le bleu revient de plus en plus tard" : "tu attendais un rythme régulier ou plus rapide");
    const b = bet("exces-pari"); if (b != null) bets.push(b ? "tu savais qu’un réactif en excès compte" : "l’excès t’avait piégé");
    const c = bet("chocs"); if (c != null) bets.push(c ? "tu avais prévu plus de chocs efficaces à chaud" : "les chocs efficaces à chaud t’avaient surpris");
    const d = bet("points"); if (d != null) bets.push(d ? "tu avais prévu que la courbe s’infléchit" : "tu attendais une courbe qui garde son rythme");
    const e = bet("chaud-pari"); if (e != null) bets.push(e ? "tu savais que x_max ne change pas à chaud" : "x_max à chaud t’avait trompé");
    return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/cinetique/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${ix(bets.join(" ; "))}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Équations d’oxydoréduction : exercice 1.</li><li>Facteurs, excès : exercice 2.</li><li>Trempe, équivalence, x = n(I₂) : exercice 3.</li><li>v, tangente, 1/V : exercice 4.</li><li>t_{1/2}, moitié de la durée, excès : exercice 5.</li><li>σ et conductivité (PC, SM) : exercice 6.</li><li>Un sujet complet : exercice 7.</li><li>Chocs efficaces (PC, SM) : exercice 8.</li></ol></div>')}</details>`;
  }

  /* ---------- le curseur de l'instant, à `ralentit` ---------- */
  S.ctMax = 0;
  const CTL = {
    t: {
      html: () => `<div class="ctl"><div class="ci-cur"><label><span><i>t</i></span><input id="sl-t" type="range" min="0" max="${T_FIN}" step="0.5" value="0" aria-label="Instant t, en minutes"><output id="so-t" for="sl-t">0,0 min</output></label></div><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="ci-parcours">Parcourir pour moi</button></div></div>`,
      init() {
        const sc = scenes.courbe, inp = $("#sl-t"), out = $("#so-t"), bt = $("#ci-parcours");
        if (!inp || !out) return;
        const lire = (t) => { out.textContent = `${fr(t, 1)} min`; };
        const pose = (t) => {
          if (!inp.isConnected) return;
          sc.p.ct = t; sc.p.cto = 1; sc.render(); lire(t);
          if (t > S.ctMax) { S.ctMax = t; ctx.majNav(); }
        };
        inp.value = sc.p.ct; lire(sc.p.ct);
        inp.addEventListener("input", () => { ctx.stop(); pose(Number(inp.value)); });
        bt.addEventListener("click", () => {
          ctx.stop();
          const t0 = performance.now(), d = ctx.RM.matches ? 0 : 2600;
          const pas = (now) => {
            const k = d ? Math.max(0, Math.min(1, (now - t0) / d)) : 1;
            const t = T_FIN * k;
            inp.value = t; pose(t);
            if (k < 1 && inp.isConnected) requestAnimationFrame(pas);
          };
          requestAnimationFrame(pas);
        });
      },
    },
  };

  const surSaut = (e) => {
    const b = e.target.closest && e.target.closest("[data-aller]");
    if (!b || !root.contains(b)) return;
    const i = STEPS.findIndex((s) => s.cle === b.dataset.aller);
    if (i >= 0) { e.preventDefault(); ctx.aller(i); }
  };
  root.addEventListener("click", surSaut);

  return {
    BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
    reset() { S.ctMax = 0; },
    plain: (s) => s.replace(/ ?%/g, " pour cent").replace(/τ/g, " tau ").replace(/⇄/g, " double flèche ").replace(/→/g, " flèche ").replace(/mmol·L⁻¹·min⁻¹/g, " millimole par litre et par minute "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
