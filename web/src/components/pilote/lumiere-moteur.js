/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Propagation d'une onde lumineuse », V3 (plan : docs/refonte/specs/lumiere.md).
 *
 * Douze parties, 34 étapes, les mêmes dans les trois filières : l'énigme de la fente
 * qu'on referme, ce qu'il faut savoir (tan θ ≈ θ), la lumière est une onde (diffraction, longueur d'onde plus courte, vide), la longueur d'onde de la
 * lumière (λ = c/ν, le spectre visible), l'éventail derrière la fente (θ = λ/a, l'écran qui recule, L = 2λD/a, la
 * manipulation de a), un obstacle (le fil), mesurer (le montage, la droite L = f(1/a), le rappel), un milieu transparent
 * (n = c/v, le rythme qui ne change pas, λ = λ₀/n, la dispersion), le prisme (le violet le plus dévié, Newton, l'indice
 * pour une fréquence donnée), le retour à l'énigme, le bac (2021 N commenté, 2025 R complété), le bilan.
 *
 * Les scènes vivent dans lumiere-scenes-{a,b,c}.js, les données sourcées et les calculs dans lumiere-outils.js : AUCUN
 * nombre affiché n'est écrit à la main ici. Le déroulé, les paris et les dérivations sont dans noyau.js.
 *
 * Écriture des textes : *x* italique, _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./lumiere-autrement";
import {
  fr, ent, sc, TN, TS, nm, mm, cm, outilsLum, C, SAV, ENIGME, ONDE, BLEU, LAMNU, SPECTRE, THETA, ECRAN, LFORM, GLISSE_A, CHEVEU, DROITE,
  RAPPEL, INDICE, EAU, MILIEU, DISP, INDICE_NU, S21, S23, S25, COPIE_Q1, LAM, largeur,
} from "./lumiere-outils";
import { scenesA, DEF } from "./lumiere-scenes-a";
import { scenesC } from "./lumiere-scenes-c";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S, defs, E } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsLum(ctx);

  /* les flèches des scènes */
  [["lmarw", "s-ink"], ["lmarwA", "s-a"]].forEach(([id, c]) => {
    const mk = E("marker", { id, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse" }, defs);
    E("path", { d: "M0 0L10 5L0 10z", class: c }, mk);
  });

  /* ---------- les nombres du texte, tous calculés ---------- */
  const um = "m·s⁻¹";
  const lettres = (n) => ["zéro", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"][Math.round(n)];
  const mmS = (x, d = 2) => fr(mm(x), d), cmS = (x, d = 1) => fr(cm(x), d), nmS = (x) => fr(nm(x), 0), mS = (x, d = 2) => fr(x, d);
  const sci = (x, d = 1) => sc(x, d);                       // 6,0·10^{−3}
  const e8 = (x, d = 2) => `${fr(x / 1e8, d)}·10^{8}`;        // 2,25·10^{8}
  const svD = fr(SAV.D, 1), svTh = fr(SAV.theta, 3), svDist = cmS(SAV.dist), svDist3 = fr(SAV.dist, 3), svFD = fr(cm(SAV.fauxDeg), 3), svFV = ent(SAV.fauxDiv);
  const enA1 = mmS(ENIGME.a1), enA2 = mmS(ENIGME.a2), enD = mS(ENIGME.D), enL1 = cmS(ENIGME.L1, 1), enL2 = cmS(ENIGME.L2), enR = lettres(ENIGME.rapport), enT1 = sci(ENIGME.th1), enT2 = sci(ENIGME.th2);
  const lamS = nmS(LAM), lamBS = nmS(BLEU.lam), blL = cmS(BLEU.L), onR = ent(ONDE.rapport);
  const cS = fr(C / 1e8, 2), nuS = sci(LAMNU.nu), nuF1 = sci(LAMNU.fauxProd), nuF2 = sci(LAMNU.fauxNm);
  const spB = nmS(SPECTRE.bas), spH = nmS(SPECTRE.haut), spT = nmS(SPECTRE.test);
  const thA = mmS(THETA.a), thV = sci(THETA.theta), thF1 = sci(THETA.fauxMetres), thF2 = sci(THETA.fauxDeg);
  const ecD1 = mS(ECRAN.D1), ecD2 = mS(ECRAN.D2), ecL1 = cmS(ECRAN.L1), ecL2 = cmS(ECRAN.L2);
  const lfL = cmS(LFORM.L), lfLd = fr(LFORM.L / 2 / LFORM.D, 4);
  const gaL = GLISSE_A.Ls.map((L) => cmS(L)), gaA = GLISSE_A.as.map((a) => mmS(a, 3)), gaP = fr(GLISSE_A.produit, 3);
  const chD = mmS(CHEVEU.d, 3), chL = cmS(CHEVEU.L), chF1 = cmS(CHEVEU.fauxMoins), chF2 = mmS(CHEVEU.fauxOmbre, 3);
  const drP = sci(DROITE.pente), drLam = sci(DROITE.lamLue), drF1 = sci(DROITE.fauxPenteD), drF2 = sci(DROITE.fauxPente);
  const raA = mmS(RAPPEL.a, 3), raD = mS(RAPPEL.D), raL = cmS(RAPPEL.L), raF1 = cmS(RAPPEL.fauxDemi), raF2 = sci(RAPPEL.fauxInv);
  const inV = e8(INDICE.v), inN = fr(INDICE.n, 2), inF1 = fr(INDICE.fauxInv, 2), inF2 = sci(INDICE.fauxDiff);
  const eaN = fr(EAU.n, 2), eaV2 = fr(EAU.v2, 2);
  const miL0 = nmS(MILIEU.lam0), miL = nmS(MILIEU.lam), miF1 = nmS(MILIEU.fauxN);
  const dsNR = fr(DISP.nR, 2), dsNV = fr(DISP.nV, 2), dsVR = fr(DISP.vR / 1e8, 2), dsVV = fr(DISP.vV / 1e8, 2), dsNM = fr(DISP.nM, 2);
  const inuNu = sci(INDICE_NU.nu), inuL = nmS(INDICE_NU.lam), inuV = e8(INDICE_NU.v, 1), inuN = fr(INDICE_NU.n, 1), inuF1 = fr(INDICE_NU.fauxInv, 2);
  const b21 = S21.bareme.map((b) => fr(b, b === 0.5 ? 1 : 2)), b25 = S25.bareme.map((b) => fr(b, 1));
  const s25L = cmS(S25.L), s25Lp = cmS(S25.Lp), s25n = fr(S25.n, 2), s25v = e8(S25.v, 2), s25F1 = e8(S25.fauxNC, 2), s25F2 = e8(S25.fauxC, 2);
  const cq = COPIE_Q1, cqF = sci(cq.faux), cqJ = sci(cq.juste), cqI = sci(cq.inv);
  const hD = (x) => fr(x, 0);

  /* ---------- les copies du bilan (scène `quiz`) et la fin (scène `end`) ---------- */
  const QUIZ = [
    { titre: "Une copie", tag: "l’écart angulaire", lignes: [`*θ* = *λ*/*a* = ${hD(cq.lam)}/${fr(cq.a, 2)} = ${cqF} rad.`], r1: "*λ* et *a* doivent être en mètres", r2: `*θ* = ${cqJ} rad` },
    { titre: "Une copie", tag: "Sujet 2025 R, Ex. 2, Q1-D", lignes: ["« La fréquence d’une lumière monochromatique", "ne dépend pas du milieu de propagation. »", "Copie : « Vraie : *ν* reste celle de la source ;", "*λ* change avec *v*. »"], r1: "la copie est juste : *ν* ne change pas", r2: "aucune erreur" },
    { titre: "Une copie", tag: "la largeur de la tache", lignes: ["tan *θ* = *L*/*D* ≈ *θ* = *λ*/*a*,", "donc *λ* = *a*·*L*/*D*."], r1: "*θ* va de l’axe au bord : tan *θ* = *L*/(2*D*)", r2: "*λ* = *a*·*L*/(2*D*)" },
  ];
  const FIN = [
    ["La lumière se diffracte : elle a un aspect ondulatoire.", "*θ* = *λ*/*a* (en radians, de l’axe au bord) et *L* = 2*λD*/*a* ;", "un fil diffracte comme une fente de même largeur."],
    ["La lumière se propage dans le vide, à *c* ; *λ* = *c*/*ν*."],
    ["Monochromatique : une seule radiation ; polychromatique : plusieurs.", `Le visible va de ${spB} nm à ${spH} nm dans le vide, du violet au rouge.`],
    ["*n* = *c*/*v*, et *n* ≥ 1."],
    ["La fréquence ne change pas d’un milieu à l’autre ; *λ* = *λ*_{0}/*n*."],
    ["Les milieux transparents sont plus ou moins dispersifs :", "le prisme sépare les radiations (le violet est le plus dévié)."],
  ];

  scenesA(ctx, O);
  scenesC(ctx, O, QUIZ, FIN);

  /* ---------- écritures pour le panneau : *x* italique, _{…} indice, ^{…} exposant ---------- */
  const conv = (p) => p
    .replace(/\*([^*\s][^*]*)\*\/\*([^*\s][^*]*)\*/g, '<span class="nw"><i>$1</i>/<i>$2</i></span>')   // *d*/*τ* ne se coupe pas
    .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    // ν (nu) : dans la police du panneau, en italique, il se confond avec v ; on le pose dans la police des formules (.nu)
    .replace(/<i>ν<\/i>/g, "\u0001").replace(/ν/g, "\u0001").replace(/\u0001/g, '<i class="nu">ν</i>')
    // v (célérité) en italique ressemble à ν dans Source Serif : lui aussi prend la police des formules, où les deux se distinguent
    .replace(/<i>v<\/i>/g, '<i class="nu">v</i>');
  const ix = (s) => (typeof s !== "string" ? s : s
    .replace(/<i>v<\/i>/g, '<i class="nu">v</i>')
    .split(/(<[^>]+>|\[\[[^\]]*\]\])/)
    .map((p, i) => (i % 2 ? p : conv(p)))
    .join("")
    .replace(/<\/i>(?= )/g, "</i> "));   // la lettre italique avale l’espace qui la suit : une espace très fine en plus
  const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });
  const copie = (...l) => `<div class="op-copie">${l.map((x) => `<p>${x}</p>`).join("")}</div>`;
  const copieS = (...l) => copie(...l).replace('class="op-copie"', 'class="op-copie serre"');   // le même, plus serré
  const mat = (tex, alt) => `<span class="m" data-tex="${String(tex).replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">${alt}</span>`;
  const sv = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}").replace(/⁻³/g, "^{−3}");   // texte de scène : exposants en balisage

  const B = (o) => ({ ...DEF, jeu: "banc", ...o });
  const M = (o) => ({ ...DEF, jeu: "milieu", ...o });
  const P = (o) => ({ ...DEF, jeu: "prisme", ...o });
  const K = (o) => ({ ...DEF, jeu: "cloche", ...o });

  /* ---------- les 12 parties ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Nature de la lumière", court: "Nature" },
    { name: "La longueur d’onde de la lumière", court: "λ" },
    { name: "L’éventail derrière la fente", court: "Éventail" },
    { name: "Un obstacle", court: "Obstacle" },
    { name: "Mesurer", court: "Mesure" },
    { name: "Dans un milieu transparent", court: "Milieu" },
    { name: "Le prisme", court: "Prisme" },
    { name: "Retour à l’énigme", court: "Retour" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const TOUTES = [

    /* ===== 0. L'énigme (1 étape) ===== */
    { cle: "fente-pari", beat: 0, scene: "corde", set: B({ a: ENIGME.a1, D: ENIGME.D, ray: 1, Lc: 1, note: 1, tit: "Une fente qu’on referme", sub: `laser · écran à ${enD} m` }), sujet: "la tache s’élargit quand la fente se referme",
      text: [`Un laser éclaire une fente de ${enA1} mm : sur l’écran, une tache de ${enL1} cm.`, `On referme la fente à ${enA2} mm, ${enR} fois moins.`],
      pari: {
        label: "La tache sera…",
        reveal: [{ p: { Lv: 0 }, d: 1 }, { p: { a: ENIGME.a2 }, d: 2200 }, { p: { Lv: 1, note: 2 }, d: 400 }],
        ...BET([
          [`${enR} fois plus étroite`, "Tu prends la tache pour l’ombre de la fente. Regarde l’éventail : la lumière s’ouvre derrière la fente."],
          ["aussi large", "Tu penses que la fente ne fait que couper le faisceau. Regarde l’éventail : il s’ouvre derrière la fente."],
          [`${enR} fois plus large`, "Oui : la fente plus fine étale davantage la lumière.", 1],
        ]),
        apres: { html: `<p>La fente est ${enR} fois plus fine, la tache ${enR} fois plus large. Pourquoi, et pourquoi exactement ${enR} ? <b>C’est la question de la leçon.</b></p>` },
      } },
    /* ===== 1. Ce qu'il faut savoir (1 étape) ===== */
    { cle: "sav-test", beat: 1, scene: "corde", set: B({ tri: 1, sg: 0, tit: "Un petit angle", sub: `θ = ${svTh} rad · D = ${svD} m` }), sujet: "tan θ ≈ θ : la distance à l’axe vaut D·θ, θ en radians",
      text: ["Pour relier un angle à une largeur sur l’écran, un rappel. Pour un petit angle en radians, tan *θ* ≈ *θ*.", "Le rayon touche l’écran à une distance de l’axe égale à *D*·tan *θ*."],
      verifie: {
        label: "Distance à l’axe = ?",
        reveal: [{ p: { sg: 1 }, d: 900 }],
        ...VF([
          [`${svDist} cm`, true, `Oui : *D*·*θ* = ${svD} × ${svTh} = ${svDist3} m.`],
          [`${svFD} cm`, false, `Tu as lu ${svTh} comme des degrés : la calculatrice était en mode degrés. Ici, *θ* est en radians.`, "Multiplie *D* par *θ* ; vérifie le mode de la calculatrice."],
          [`${svFV} m`, false, "Tu as divisé *D* par *θ*. La distance à l’axe est *D* multiplié par *θ*.", "Multiplie *D* par *θ* ; vérifie le mode de la calculatrice."],
        ]),
        apres: { html: `<p><i>D</i>·<i>θ</i> = ${svD} × ${svTh} = ${svDist3} m. Calculatrice en radians.</p>` },
      } },

    /* ===== 2. Une onde, mais laquelle (3 étapes) ===== */
    { cle: "onde", beat: 2, scene: "corde", set: B({ a: ENIGME.a2, D: ENIGME.D, ray: 1, Lc: 1, note: 2, vign: 0, tit: "Une onde ?", sub: `a = ${enA2} mm` }), sujet: "la tache de l’énigme est de la diffraction : la lumière a un aspect ondulatoire",
      text: [`Reviens à la fente de l’énigme, refermée à ${enA2} mm.`],
      verifie: {
        label: "Ce qu’on voit sur l’écran, c’est…",
        reveal: [{ p: { vign: 1 }, d: 700 }],
        ...VF([
          ["de la diffraction, comme dans la cuve", true, "Oui : la lumière s’étale derrière la fente comme l’onde de la cuve."],
          ["l’ombre floue de la fente", false, "Tu prends la tache pour une ombre. Une ombre rétrécirait avec la fente.", "Une ombre rétrécirait avec la fente. Or la tache a grandi."],
          ["un faisceau trop large pour diffracter", false, `Tu fais de la condition de la cuve une limite stricte. Mais la lumière a une longueur d’onde de quelques centaines de nanomètres ; une fente de quelques centaines de *λ* l’étale déjà, et un écran à deux mètres rend visible un angle de quelques millièmes de radian.`, "Combien de *λ* fait la fente ? La tache a-t-elle grandi ?"],
        ]),
        apres: { html: `<p>La lumière se [[diffraction|diffracte]] : elle a un aspect ondulatoire. Le laser de l’énigme émet une lumière de [[lambda-lum|longueur d’onde]] <i>λ</i> = ${lamS} nm ; la fente de ${enA2} mm en vaut environ ${onR}. Ici, l’écran lointain rend déjà visible l’étalement, pour une fente de quelques centaines de <i>λ</i>.</p>` },
      } },
    { cle: "bleu-pari", beat: 2, scene: "corde", set: B({ a: BLEU.a, D: BLEU.D, lam: LAM, ray: 1, Lc: 1, note: 2, gl: LAM, ga: BLEU.a, gD: BLEU.D, gtxt: `éventail à ${lamS} nm`, tit: "Une autre lumière", sub: `a = ${enA2} mm · D = ${enD} m` }), sujet: "θ dépend de λ : une lumière de plus courte longueur d’onde s’étale moins",
      text: ["Même fente, même écran.", `On prend un laser bleu, <i>λ</i> = ${lamBS} nm.`],
      pari: {
        label: "La tache sera…",
        reveal: [{ p: { fant: 1, Lc: 0 }, d: 1 }, { p: { lam: BLEU.lam }, d: 1800 }, { p: { Lc: 1 }, d: 400 }],
        ...BET([
          ["plus étroite", "Oui : la lumière de plus courte longueur d’onde s’étale moins.", 1],
          ["aussi large", "Tu penses que seule la fente compte. Dans la cuve, la même ouverture étalait davantage l’onde la plus longue."],
          ["plus large", "Tu penses qu’une longueur d’onde courte passe mieux. Dans la cuve, c’est l’onde la plus longue que la même ouverture étalait le plus."],
        ]),
        apres: { html: "<p>Une lumière de plus courte longueur d’onde s’étale moins derrière la même fente, comme l’onde plus courte dans la cuve. La diffraction est d’autant plus marquée que <i>a</i> s’approche de <i>λ</i> : ici <i>λ</i> diminue, la fente est plus large devant la longueur d’onde, l’étalement diminue.</p>" },
      } },
    { cle: "vide", beat: 2, scene: "corde", set: K({ tit: "Le réveil sous cloche", sub: "" }), sujet: "la lumière se propage dans le vide : ce n’est pas une onde mécanique",
      text: ["Tu as vu le marteau frapper dans le vide."],
      verifie: {
        label: "La lumière est donc…",
        ...VF([
          ["une onde qui n’a pas besoin de milieu", true, "Oui : la lumière a traversé le vide, et la tache de l’énigme est de la diffraction."],
          ["une onde mécanique, comme le son", false, "Une onde mécanique a besoin d’un milieu : le son s’est tu dans le vide, la lumière a continué de passer.", "Le son s’est tu dans le vide. La lumière ?"],
          ["pas une onde du tout", false, "La tache de l’énigme est de la diffraction : c’est bien une onde. Elle n’a simplement pas besoin de matière pour avancer.", "Le son s’est tu dans le vide. La lumière ?"],
        ]),
        apres: { html: `<p>La lumière se propage dans le vide : ce n’est pas une onde mécanique. Dans le vide, sa [[c|célérité]] est <i>c</i> = ${cS}·10<sup>8</sup> ${um}, quelle que soit la radiation ; dans l’air, presque la même. On la dit [[em|électromagnétique]].</p>` },
      } },

    /* ===== 3. La longueur d'onde de la lumière (2 étapes) ===== */
    { cle: "lambda-nu", beat: 3, scene: "corde", set: B({ ray: 0, a: ENIGME.a2, tit: "λ = c/ν", sub: `λ = ${lamS} nm` }), sujet: "λ = c/ν : la fréquence de la lumière, convertie en mètres",
      text: ["Pour la lumière, la fréquence, notée *N* pour les ondes mécaniques, se note *ν* (nu)."],
      deriv: [
        { tex: tx`\lambda=v\,T=\dfrac{v}{N}`, alt: "λ = v·T = v/N", r: "la leçon précédente" },
        { tex: tx`\lambda=\dfrac{c}{\nu}`, alt: "λ = c/ν", r: "pour la lumière, *N* devient *ν* ; dans le vide, *v* = *c*" },
      ],
      verifie: {
        label: ix("*ν* = ?"),
        ...VF([
          [`${nuS} Hz`, true, `Oui : *ν* = *c*/*λ* = ${cS}·10^{8} / ${fr(LAM * 1e7, 2)}·10^{−7} = ${nuS} Hz.`],
          [`${nuF1} Hz`, false, "Tu as multiplié *c* par *λ*. La fréquence est *c* divisé par *λ*.", "Convertis *λ* en mètres, puis divise *c* par *λ*."],
          [`${nuF2} Hz`, false, "Tu as gardé *λ* en nanomètres. Écris *λ* en mètres avant de diviser.", "Convertis *λ* en mètres, puis divise *c* par *λ*."],
        ]),
        apres: { tex: [[tx`\nu=\dfrac{c}{\lambda}=\dfrac{${TS(C, 2)}}{${TS(LAM, 2)}}=${TS(LAMNU.nu, 1)}\ \mathrm{Hz}`, `ν = c/λ = ${nuS} Hz`]], html: "<p>Un laser émet une seule radiation, de fréquence <i>ν</i> bien définie : sa lumière est [[mono|monochromatique]].</p>" },
      } },
    { cle: "spectre", beat: 3, scene: "corde", set: P({ axe: 1, axeR: 0, tit: "Le spectre visible", sub: "" }), sujet: "le visible : de 400 nm à 800 nm dans le vide, du violet au rouge",
      text: [],
      deriv: [
        { tex: tx`\text{visible : }${spB}\ \mathrm{nm}\ \text{(violet) à }${spH}\ \mathrm{nm}\ \text{(rouge)}`, alt: `visible : ${spB} nm (violet) à ${spH} nm (rouge)`, r: "le [[spectre|spectre visible]] : chaque radiation a sa longueur d’onde dans le vide, *λ*_{0}" },
      ],
      verifie: {
        label: `Une radiation de *λ*_{0} = ${spT} nm est…`,
        reveal: [{ p: { axeR: 1 }, d: 900 }],
        ...VF([
          ["infrarouge", true, `Oui : ${spT} nm est au-delà de ${spH} nm.`],
          ["ultraviolet", false, "Tu as lu « ultra » comme « au-delà » en longueur d’onde. L’ultraviolet est en deçà du violet : *λ*_{0} plus petite.", `Compare ${spT} nm à la borne du rouge.`],
          ["visible", false, "Tu as pris toute longueur d’onde de quelques centaines de nanomètres pour du visible. Le visible a ses bornes.", `Compare ${spT} nm à la borne du rouge.`],
        ]),
        apres: { tex: [[tx`\begin{aligned}\lambda_0<${spB}\ \mathrm{nm}&:\ \text{ultraviolet}\\ \lambda_0>${spH}\ \mathrm{nm}&:\ \text{infrarouge}\end{aligned}`, `λ₀ < ${spB} nm : ultraviolet ; λ₀ > ${spH} nm : infrarouge`]], html: `<p>${spT} nm est au-delà de ${spH} nm : infrarouge, invisible. La couleur d’une radiation se repère par <i>λ</i><sub>0</sub>, dans le vide.</p>` },
      } },

    /* ===== 4. L'éventail derrière la fente (5 étapes) ===== */
    { cle: "theta", beat: 4, scene: "corde", set: B({ a: THETA.a, lam: THETA.lam, D: ENIGME.D, ray: 1, Lc: 0, th: 0, note: 2, tit: "L’écart angulaire", sub: `a = ${thA} mm · λ = ${lamS} nm` }), sujet: "θ = λ/a, en radians : a et λ dans la même unité",
      text: [],
      deriv: [
        { tex: tx`\text{(1)}\ \theta=\text{angle de l’axe au bord}`, alt: "(1) θ = angle de l’axe au bord", r: "l’[[theta|écart angulaire]] : l’angle entre l’axe et le bord de la tache centrale, d’après la figure" },
        { tex: tx`\text{(2)}\ \theta=\dfrac{\lambda}{a}`, alt: "(2) θ = λ/a", r: "*θ* en radians ; *λ* et *a* dans la même unité" },
      ],
      verifie: {
        label: ix("*θ* = ?"),
        reveal: [{ p: { th: 1 }, d: 900 }],
        ...VF([
          [`${thV} rad`, true, "Oui : *λ* et *a* en mètres, *θ* sort en radians."],
          [`${thF1} rad`, false, `Tu as divisé ${lamS} par ${thA} : les nanomètres et les millimètres n’ont pas été convertis.`, "Écris *λ* et *a* en mètres : *θ* sort directement en radians, sans conversion."],
          [`${thF2} rad`, false, `Tu as pris ${thV} pour des degrés et tu l’as converti. *θ* = *λ*/*a* est déjà en radians.`, "Écris *λ* et *a* en mètres : *θ* sort directement en radians, sans conversion."],
        ]),
        apres: { tex: [[tx`\theta=\dfrac{\lambda}{a}=\dfrac{${TS(LAM, 2)}}{${TS(THETA.a, 1)}}=${TS(THETA.theta, 1)}\ \mathrm{rad}`, `θ = λ/a = ${thV} rad`]], html: "<p><i>a</i> au dénominateur : la fente plus fine de l’énigme donne un angle plus grand. <i>λ</i> au numérateur : la lumière bleue donne un angle plus petit.</p>" },
      } },
    { cle: "ecran-pari", beat: 4, scene: "corde", set: B({ a: ECRAN.a, lam: ECRAN.lam, D: ECRAN.D1, ray: 1, Lc: 1, th: 0, regle: 1, face: 1, note: 2, tit: "L’écran recule", sub: `a = ${thA} mm · λ = ${lamS} nm` }), sujet: "θ ne dépend pas de D : reculer l’écran agrandit la tache, pas l’angle",
      text: [`On recule l’écran de ${ecD1} m à ${ecD2} m.`],
      pari: {
        label: `Quand l’écran est à ${ecD2} m, l’angle *θ*…`,
        reveal: [{ p: { Lv: 0 }, d: 1 }, { p: { D: ECRAN.D2 }, d: 2500 }, { p: { Lv: 1 }, d: 400 }, { p: { th: 1 }, d: 500 }],
        ...BET([
          ["double", "Tu regardes la tache, qui double en effet. L’angle, lui, est fixé à la fente : *θ* = *λ*/*a*, et ni *λ* ni *a* n’ont bougé."],
          ["est divisé par deux", "Tu penses que la tache garde sa largeur : vue deux fois plus loin, elle serait sous un angle deux fois plus petit. Mais la tache n’est pas un objet posé à la fente : c’est l’éventail coupé par l’écran. Plus loin, il est plus large."],
          ["ne change pas", "Oui : l’éventail est le même, l’écran l’intercepte plus loin.", 1],
        ]),
        apres: { html: "<p><b>*θ* ne dépend que de *λ* et de *a*. Reculer l’écran agrandit la tache, pas l’angle : *L* est proportionnelle à *D*.</b></p>" },
      } },
    { cle: "L-formule", beat: 4, scene: "corde", set: B({ a: LFORM.a, lam: LFORM.lam, D: LFORM.D, ray: 1, Lc: 1, th: 1, tri: 2, moitie: 0, note: 2, tit: "La largeur de la tache", sub: `a = ${thA} mm · λ = ${lamS} nm · D = ${ecD2} m` }), sujet: "tan θ = (L/2)/D : la demi-largeur, pas L",
      text: [],
      deriv: [{ tex: tx`\text{(2)}\ \text{petit angle en radians : }\tan\theta\approx\theta=\dfrac{\lambda}{a}`, alt: "(2) petit angle en radians : tan θ ≈ θ = λ/a", r: "ce que dit ce qu’il faut savoir ; *θ* = *λ*/*a*" }],
      verifie: {
        label: "Ligne (1), dans le triangle : tan *θ* = …",
        reveal: [{ p: { moitie: 1 }, d: 600 }],
        ...VF([
          ["(*L*/2)/*D*", true, "Oui : *θ* va de l’axe au bord ; le côté opposé est la demi-largeur *L*/2, le côté adjacent *D*."],
          ["*L*/*D*", false, "Tu as pris la tache entière. *θ* s’arrête au bord, sur l’axe d’un côté : le côté opposé ne mesure que la moitié de *L*.", "Où commence et où finit le côté opposé à *θ* ?"],
          ["*D*/(*L*/2)", false, "Tu as inversé : la tangente est le côté opposé divisé par le côté adjacent, et le côté adjacent est *D*.", "Lequel des deux côtés touche l’angle *θ* ?"],
        ]),
        apres: { tex: [[tx`L=\dfrac{2\lambda D}{a}`, "L = 2λD/a"]], html: `<p>(<i>L</i>/2)/<i>D</i> = <i>λ</i>/<i>a</i>, d’où <i>L</i> = 2<i>λD</i>/<i>a</i>. 2 × ${fr(LAM * 1e7, 2)}·10<sup>−7</sup> × ${ecD2} / ${fr(LFORM.a * 1e4, 1)}·10<sup>−4</sup> = ${sci(LFORM.L)} m = ${lfL} cm, la tache de l’énigme. Au bac, cette expression s’établit : 2021 N 3.1, 2025 R 2-2.</p>` },
      } },
    { cle: "glisse-a", beat: 4, scene: "corde", set: B({ a: GLISSE_A.as[0], lam: GLISSE_A.lam, D: GLISSE_A.D, ray: 1, Lc: 1, note: 2, tit: "Change la fente", sub: `λ = ${lamS} nm · D = ${ecD2} m` }), ctl: "a",
      need: () => S.ga.size >= 3, needLabel: "Essaie trois positions d’abord", sujet: "L est inversement proportionnelle à a",
      text: ["Change la fente et lis la tache."] },
    { cle: "produit", beat: 4, scene: "corde", set: B({ tab: 1, tabP: 0, tit: "Ce qui ne change pas", sub: `λ = ${lamS} nm · D = ${ecD2} m` }), sujet: "a·L reste constant : L inversement proportionnelle à a",
      text: ["Voici les cinq lectures."],
      verifie: {
        label: "Quand *a* change, reste constant…",
        reveal: [{ p: { tabP: 1 }, d: 700 }],
        ...VF([
          ["le produit *a*·*L*", true, `Oui : *a*·*L* vaut ${gaP} mm·cm à chaque ligne.`],
          ["le rapport *L*/*a*", false, "Tu penses que la tache suit la fente. Quand la fente se resserre, la tache s’élargit : le rapport ne reste pas constant.", `Compare les lignes ${gaA[0]} mm et ${gaA[2]} mm : *a* est divisée par deux ; que devient *L* ?`],
          ["la différence *L* − *a*", false, "Une différence ne reste pas constante quand une grandeur double et l’autre est divisée par deux.", `Compare les lignes ${gaA[0]} mm et ${gaA[2]} mm : *a* est divisée par deux ; que devient *L* ?`],
        ]),
        apres: { html: "<p><i>L</i> est inversement proportionnelle à <i>a</i>, comme <i>θ</i> = <i>λ</i>/<i>a</i> le disait.</p>" },
      } },

    /* ===== 5. Un obstacle (1 étape) ===== */
    { cle: "cheveu-pari", beat: 5, scene: "corde", set: B({ obj: "fil", a: CHEVEU.d, lam: CHEVEU.lam, D: CHEVEU.D, ray: 0, Lc: 0, face: 1, taches: 0, fant: 1, gl: CHEVEU.lam, ga: CHEVEU.aRef, gD: CHEVEU.D, gtxt: `fente de ${chD} mm`, note: 2, tit: "Un cheveu", sub: `d = ${chD} mm · λ = ${lamS} nm · D = ${ecD2} m` }), sujet: "un fil diffracte comme une fente de même largeur",
      text: [`Une fente de ${chD} mm donne <i>L</i> = ${chL} cm. On met à sa place un cheveu de ${chD} mm.`],
      pari: {
        label: "Le cheveu donne une tache centrale de…",
        reveal: [{ p: { ray: 1, taches: 1, Lc: 1 }, d: 1800 }],
        ...BET([
          [`${chL} cm`, "Oui : un fil diffracte comme une fente de même largeur.", 1],
          [`${chF1} cm`, "Tu penses qu’un obstacle diffracte moins qu’une ouverture. La figure est la même : *θ* = *λ*/*d*."],
          [`${chF2} mm`, "Tu penses qu’un obstacle ne fait qu’une ombre. La lumière contourne aussi le cheveu."],
        ]),
        apres: { html: `<p>Un fil de diamètre <i>d</i> donne la même figure qu’une fente de largeur <i>a</i> = <i>d</i> : <i>θ</i> = <i>λ</i>/<i>d</i>. C’est ainsi qu’on mesure un cheveu à la règle (2021 N 3.3, 2012 R Q4). [[arago|Pour aller plus loin : le point d’Arago]].</p>` },
      } },

    /* ===== 6. Mesurer (3 étapes) ===== */
    { cle: "montage", beat: 6, scene: "corde", set: B({ a: ENIGME.a2, D: ENIGME.D, ray: 0, Lc: 0, face: 1, taches: 0, ori: "h", note: 0, tit: "Le montage", sub: "au laboratoire · fente horizontale" }), sujet: "la lumière s’étale perpendiculairement à la fente",
      text: ["On regarde l’écran de face."],
      verifie: {
        label: "Les taches s’alignent…",
        reveal: [{ p: { taches: 1 }, d: 900 }],
        ...VF([
          ["verticalement", true, "Oui : la lumière s’étale dans la direction où la fente est étroite."],
          ["horizontalement, comme la fente", false, "Tu fais suivre la tache à la fente. La lumière s’étale perpendiculairement à la fente, dans la direction où elle est étroite.", "Dans quelle direction la fente est-elle étroite ? C’est dans cette direction que la lumière s’étale."],
          ["en anneaux autour de l’axe", false, "Les anneaux sont ceux d’un trou rond. Une fente est étroite dans une seule direction : la lumière ne s’étale que dans celle-là.", "Dans quelle direction la fente est-elle étroite ? C’est dans cette direction que la lumière s’étale."],
        ]),
        apres: { html: "<p>La lumière s’étale dans la direction où la fente est étroite : perpendiculairement à la fente. Fente horizontale, taches alignées verticalement (2021 N). Attention au [[laser|laser]].</p>" },
      } },
    { cle: "droite", beat: 6, scene: "droite", set: { jeu: "verif", tit: "Les mesures du TP", sub: `D = ${ecD2} m`, pente: 1 }, sujet: "la pente de L = f(1/a) vaut 2λD",
      text: ["Cinq fentes, cinq largeurs de tache."],
      verifie: {
        label: "Avec cette pente, *λ* = ?",
        ...VF([
          [`${drLam} m`, true, `Oui : la pente est 2*λD*, donc *λ* = ${drP} / (2 × ${ecD2}) = ${drLam} m.`],
          [`${drF1} m`, false, "Tu as pris la pente pour *λ*·*D* : la tache entière vaut deux fois la demi-largeur, il reste un facteur 2.", "Écris *L* en fonction de 1/*a* ; la pente est ce qui multiplie 1/*a*."],
          [`${drF2} m`, false, "Tu as pris la pente pour *λ*. La pente est ce qui multiplie 1/*a* dans *L*.", "Écris *L* en fonction de 1/*a* ; la pente est ce qui multiplie 1/*a*."],
        ]),
        apres: { html: `<p><i>L</i> = 2<i>λD</i>/<i>a</i> = (2<i>λD</i>)·(1/<i>a</i>) : la pente vaut 2<i>λD</i>, d’où <i>λ</i> = ${drP} / (2 × ${ecD2}) = ${drLam} m. Les points sont alignés sur une droite par l’origine : <i>L</i>, donc <i>θ</i> = <i>L</i>/(2<i>D</i>), est proportionnel à 1/<i>a</i> ; <i>θ</i> = <i>λ</i>/<i>a</i> est vérifiée.</p>` },
      } },
    { cle: "rappel", beat: 6, scene: "corde", set: B({ a: RAPPEL.a, lam: RAPPEL.lam, D: RAPPEL.D, ray: 0, Lc: 0, note: 1, tit: "Rappel", sub: `a = ${raA} mm · λ = ${lamS} nm · D = ${raD} m` }), sujet: "L = 2λD/a : la tache entière",
      text: ["Mi-parcours : une pause, puis un rappel."],
      verifie: {
        label: ix("*L* = ?"),
        reveal: [{ p: { ray: 1, Lc: 1, note: 2 }, d: 1200 }],
        ...VF([
          [`${raL} cm`, true, `Oui : *L* = 2*λD*/*a* = 2 × ${fr(LAM * 1e7, 2)}·10^{−7} × ${raD} / ${fr(RAPPEL.a * 1e5, 1)}·10^{−5} = ${raL} cm.`],
          [`${raF1} cm`, false, "Tu as donné la demi-largeur. *L* est la largeur de la tache entière : le double.", "*θ* va de l’axe au bord de la tache : quelle largeur donne 2*D*·*θ* ?"],
          [`${raF2} m`, false, "Tu as inversé le rapport : *a*/*λ* au lieu de *λ*/*a*.", "*θ* = *λ*/*a*, avec *a* au dénominateur."],
        ]),
      } },

    /* ===== 7. Dans un milieu transparent (4 étapes) ===== */
    { cle: "indice", beat: 7, scene: "corde", set: M({ T: 0.5, x0: 2.0, v2: EAU.v2, t: 1.5, milieu: "eau", tit: "Dans l’eau", sub: `v = ${sv(inV)} ${sv(um)}` }), sujet: "n = c/v, au moins 1",
      text: ["Dans un milieu transparent, la lumière va moins vite que dans le vide.", "L’[[indice|indice de réfraction]] du milieu est *n* = *c*/*v*."],
      verifie: {
        label: ix("*n* = ?"),
        ...VF([
          [inN, true, `Oui : ${cS}·10^{8} / ${fr(INDICE.v / 1e8, 2)}·10^{8} = ${inN}.`],
          [inF1, false, "Tu as divisé *v* par *c*. Comme *v* < *c*, l’indice d’un milieu matériel est plus grand que 1.", "Un indice est un rapport, sans unité, et il est plus grand que 1."],
          [inF2, false, "Tu as retranché *v* à *c*. Un indice est un rapport, sans unité.", "Un indice est un rapport, sans unité, et il est plus grand que 1."],
        ]),
        apres: { html: `<p>${cS}·10<sup>8</sup> / ${fr(INDICE.v / 1e8, 2)}·10<sup>8</sup> = ${inN}. Comme <i>v</i> &lt; <i>c</i>, <i>n</i> &gt; 1 dans tout milieu matériel ; <i>n</i> = 1 dans le vide. Au bac, « la vitesse de la lumière est plus grande dans les fibres optiques en verre que dans le vide » est fausse (2025 R, Q1, B).</p>` },
      } },
    { cle: "nu-pari", beat: 7, scene: "corde", set: M({ T: 0.5, x0: 2.0, v2: EAU.v2, t: 1.5, milieu: "eau", film: 1, fB: 0, tfl: 0, tit: "Le rythme dans l’eau", sub: `n = ${eaN}` }), sujet: "la fréquence ne change pas quand la lumière change de milieu",
      text: ["Dans l’eau, la lumière va moins vite que dans l’air.", "On filme l’onde en un point A dans l’air et en un point B dans l’eau."],
      pari: {
        label: "Comparée à l’onde en A, l’onde en B oscille…",
        reveal: [{ p: { fB: 1.5 }, d: 2000 }, { p: { tfl: 1 }, d: 500 }],
        ...BET([
          ["plus lentement", "Tu penses que le rythme ralentit avec la célérité. Le rythme vient de la source : l’onde en B oscille à la cadence de l’onde qui arrive."],
          ["au même rythme", "Oui : en passant dans l’eau, l’onde ralentit, mais sa fréquence ne change pas.", 1],
          ["plus vite", "Tu vois les crêtes plus serrées dans l’eau et tu en déduis que B oscille plus vite. Elles sont serrées parce que l’onde avance moins vite ; en B, l’onde oscille au rythme de la source."],
        ]),
        apres: { html: "<p><b>La fréquence d’une radiation ne change pas quand elle passe d’un milieu transparent à un autre.</b></p>" },
      } },
    { cle: "lambda-milieu", beat: 7, scene: "corde", set: M({ T: 0.25, x0: 2.0, v2: EAU.v2, t: 1.5, milieu: "eau", masque: 1, lamA: 1, lamAt: `*λ*_{0} = ${miL0} nm`, lamBt: `*λ* = ${miL} nm`, tit: "La longueur d’onde dans l’eau", sub: `λ₀ = ${miL0} nm · n = ${eaN}` }), sujet: "λ = λ₀/n : la fréquence ne change pas, la célérité diminue",
      text: [],
      deriv: [
        { tex: tx`\lambda=\dfrac{v}{\nu}`, alt: "λ = v/ν", r: "la leçon précédente, avec la fréquence *ν* pour la lumière" },
        { tex: tx`v=\dfrac{c}{n}\quad\text{et}\quad\nu\ \text{inchangée}`, alt: "v = c/n et ν inchangée", r: "l’indice, et le rythme qui ne change pas" },
      ],
      verifie: {
        label: "Dans l’eau, *λ* = ?",
        reveal: [{ p: { masque: 0, lamB: 1 }, d: 1 }],
        ...VF([
          [`${miL} nm`, true, `Oui : *λ* = *λ*_{0}/*n* = ${miL0}/${eaN} = ${miL} nm.`],
          [`${miF1} nm`, false, "Tu as multiplié par *n*. La célérité diminue, la fréquence reste : *λ* diminue.", "La fréquence *ν* ne change pas, la célérité *v* diminue : *λ* = *v*/*ν* augmente-t-elle ou diminue-t-elle ?"],
          [`${miL0} nm`, false, "Tu as gardé la longueur d’onde du vide. La fréquence ne change pas, mais la célérité diminue : *λ* aussi.", "La fréquence *ν* ne change pas, la célérité *v* diminue : *λ* = *v*/*ν* augmente-t-elle ou diminue-t-elle ?"],
        ]),
        apres: { tex: [[tx`\lambda=\dfrac{\lambda_0}{n}`, "λ = λ₀/n"]], html: `<p>${miL0}/${eaN} = ${miL} nm. La radiation reste la même : elle est caractérisée par sa fréquence (2023 R, Q1, C). Sa couleur se repère par <i>λ</i><sub>0</sub>, dans le vide.</p>` },
      } },
    { cle: "dispersion", beat: 7, scene: "corde", set: M({ T: 0.5, T2: 0.36, x0: 2.0, v2: 1 / DISP.nR, v22: 1 / DISP.nV, t: 1.5, milieu: "verre", tr2: 1, nom1: "rouge", nom2: "violet", vl: 0, vt1: `*v* = ${sv(e8(DISP.vR))} ${sv(um)}`, vt2: `*v* = ${sv(e8(DISP.vV))} ${sv(um)}`, tit: "Deux radiations, un verre", sub: `rouge : n = ${dsNR} · violet : n = ${dsNV}` }), sujet: "un milieu dispersif : la célérité dépend de la fréquence",
      text: ["Le même verre, deux radiations."],
      verifie: {
        label: "Dans ce verre, va le moins vite…",
        reveal: [{ p: { vl: 1 }, d: 600 }],
        ...VF([
          ["le violet", true, `Oui : *v* = *c*/*n*, et le violet a le plus grand indice.`],
          ["le rouge", false, "Tu penses que le plus grand indice va le plus vite. *v* = *c*/*n* : plus *n* est grand, plus *v* est petit.", "Calcule *v* = *c*/*n* pour chaque radiation."],
          [`aucune : les deux vont à *c*/${dsNM}`, false, "Les deux indices sont différents : les deux célérités le sont aussi.", "Calcule *v* = *c*/*n* pour chaque radiation."],
        ]),
        apres: { html: `<p><i>v</i><sub>violet</sub> = ${dsVV}·10<sup>8</sup> &lt; <i>v</i><sub>rouge</sub> = ${dsVR}·10<sup>8</sup> ${um} : la célérité dépend de la fréquence, le verre est [[dispersif|dispersif]]. Les milieux transparents le sont plus ou moins ; le vide ne l’est pas, toutes les radiations y vont à <i>c</i>.</p>` },
      } },

    /* ===== 8. Le prisme (3 étapes) ===== */
    { cle: "prisme-pari", beat: 8, scene: "corde", set: P({ ray: 0, ecr: 0, tit: "Le prisme", sub: "la lumière du Soleil" }), sujet: "le prisme sépare les radiations : le violet est le plus dévié",
      text: ["On envoie un faisceau de lumière blanche."],
      pari: {
        label: "La radiation la plus déviée sera…",
        reveal: [{ p: { ray: 1 }, d: 1500 }, { p: { ecr: 1 }, d: 600 }],
        ...BET([
          ["le rouge", "Tu associes grande longueur d’onde et grande déviation. Regarde : c’est le violet, le plus lent dans ce verre, qui est le plus dévié."],
          ["aucune : toutes autant", "Le verre n’a pas le même indice pour toutes les radiations : elles ne sortent pas dans la même direction."],
          ["le violet", "Oui : le violet est le plus dévié.", 1],
        ]),
        apres: { html: "<p>On le constate : le violet, qui va le moins vite dans ce verre, est le plus dévié ; le rouge l’est le moins. Le prisme met en évidence la dispersion de la lumière.</p>" },
      } },
    { cle: "newton-pari", beat: 8, scene: "corde", set: P({ ray: 1, ecr: 0, p2: 1, tit: "Un second prisme", sub: "Newton, lettre de 1672" }), sujet: "le prisme ne crée pas les couleurs : il sépare celles de la lumière blanche",
      text: ["Newton laisse passer une seule couleur du spectre, ici le rouge, par le trou d’une planche, et l’envoie sur un second prisme."],
      pari: {
        label: "Du second prisme sort…",
        reveal: [{ p: { ecr: 1 }, d: 2200 }],
        ...BET([
          ["un nouveau spectre", "Tu penses que le prisme crée les couleurs. Le rouge seul qui entre n’a que le rouge à donner."],
          ["du rouge seul, dévié", "Oui : le rouge est dévié, reste rouge, ne s’étale pas.", 1],
          ["de la lumière blanche", "Tu penses que le second prisme recompose le blanc. Il n’y a qu’une seule radiation à l’entrée."],
        ]),
        apres: { html: "<p>Newton : la lumière ainsi séparée « a ensuite gardé obstinément sa couleur » (lettre de 1672, traduite). Le prisme ne crée pas les couleurs : il sépare celles que contient la lumière blanche. Une lumière faite de plusieurs radiations est [[poly|polychromatique]] ; une seule, monochromatique.</p>" },
      } },
    { cle: "indice-nu", beat: 8, scene: "corde", set: M({ T: 0.25, x0: 2.0, v2: 1 / INDICE_NU.n, t: 1.5, milieu: "verre", lamB: 1, lamBt: `*λ* = ${inuL} nm`, tit: "Une fréquence donnée", sub: `ν = ${sv(inuNu)} Hz · dans le verre : λ = ${inuL} nm` }), sujet: "v = λ·ν dans le milieu, puis n = c/v",
      text: ["Détermine l’indice du verre pour cette radiation."],
      verifie: {
        label: ix("*n* = ?"),
        ...VF([
          [inuN, true, `Oui : *v* = *λ*·*ν* = ${inuV} ${um}, puis *n* = *c*/*v* = ${inuN}.`],
          [inuF1, false, "Tu as divisé *v* par *c*. Un indice est *c*/*v*, plus grand que 1.", "Calcule d’abord *v* dans le verre : *v* = *λ*·*ν*."],
          [inuV, false, "Tu as donné la célérité à la place de l’indice. L’indice est le rapport *c*/*v*, sans unité.", "Calcule d’abord *v* dans le verre : *v* = *λ*·*ν*."],
        ]),
        apres: { tex: [[tx`\begin{aligned}v&=\lambda\,\nu\\&=${TS(INDICE_NU.lam, 2)}\times${TS(INDICE_NU.nu, 1)}\\&=${TS(INDICE_NU.v, 1)}\ \mathrm{m\cdot s^{-1}}\end{aligned}`, `v = λ·ν = ${fr(INDICE_NU.v / 1e8, 1)}·10⁸ m·s⁻¹`], [tx`n=\dfrac{c}{v}=${TN(INDICE_NU.n, 1)}`, `n = c/v = ${inuN}`]], html: "<p>Pour cette fréquence, <i>n</i> vaut ce nombre. Pour une autre, <i>n</i> serait un peu différent.</p>" },
      } },

    /* ===== 9. Retour à l'énigme (1 étape) ===== */
    { cle: "retour", beat: 9, scene: "corde", set: B({ dbl: 1, a: ENIGME.a1, a2: ENIGME.a2, lam: LAM, D: ENIGME.D, ray: 1, Lc: 0, th: 1, note: 2, tit: "Retour à l’énigme", sub: `λ = ${lamS} nm · D = ${enD} m` }),
      text: [`Les deux réglages de l’énigme reviennent : la fente de ${enA1} mm, puis celle de ${enA2} mm.`,
        { t: `*θ* = ${enT1} rad, puis ${enT2} rad.`, a: 0 },
        { t: `La lumière est une onde : derrière une fente de largeur *a*, elle s’ouvre d’un angle *θ* = *λ*/*a*. ${enR[0].toUpperCase()}${enR.slice(1)} fois plus fine, la fente donne un angle ${enR} fois plus grand.`, a: 0, fort: true }] },

    /* ===== 10. Au bac (6 étapes) ===== */
    { cle: "bac", beat: 10, scene: "droite", set: { jeu: "bac21n", tit: "Sujet 2021 N, Ex. II", sub: `a = ${mmS(S21.a)} mm`, pente: 0 }, sujet: "L = (2λ/a)·D : la pente de L = f(D) vaut 2λ/a",
      text: ["Voici l’énoncé et les questions, cités tels quels."],
      html: () => copieS(
        `3) On éclaire, avec une radiation laser ayant une longueur d’onde ${mat("\\lambda", "λ")}, une fente fine horizontale de largeur ${mat(`a = ${TN(mm(S21.a), 2)}\\ \\text{mm}`, `a = ${mmS(S21.a)} mm`)}. On observe sur un écran, placé à une distance ${mat("D", "D")} de la fente, un ensemble de taches de direction verticale. La tache centrale a une largeur ${mat("L", "L")} (figure 2).`,
        `On change la distance ${mat("D", "D")} et on mesure à chaque fois la largeur ${mat("L", "L")}. La courbe de la figure 3 donne les variations de ${mat("L", "L")} en fonction de ${mat("D", "D")} : ${mat("L = f(D)", "L = f(D)")}.`,
        `3.1. (${b21[4]}) Établir l’expression de ${mat("L", "L")} en fonction de ${mat("\\lambda", "λ")}, ${mat("a", "a")} et ${mat("D", "D")} (${mat("\\theta", "θ")} étant petit, on prend ${mat("\\tan\\theta\\approx\\theta", "tan θ ≈ θ")}).`,
        `3.2. (${b21[5]}) En exploitant la courbe ${mat("L = f(D)", "L = f(D)")}, montrer que ${mat("\\lambda = 600\\ \\text{nm}", "λ = 600 nm")}.`,
      ),
      pari: {
        label: "Pour 3.2, le premier geste est…",
        ...VF([
          ["égaler la pente à 2*λ*/*a*", true, "Oui : *L* = (2*λ*/*a*)·*D*, la droite passe par l’origine et sa pente vaut 2*λ*/*a*."],
          ["égaler la pente à *λ*/*a*", false, "Tu as oublié le facteur 2 : *L* est la tache entière, pas la demi-largeur.", "Écris *L* en fonction de *D* avec le résultat de 3.1 : la pente est ce qui multiplie *D*."],
          ["égaler la pente à 2*a*/*λ*", false, "Tu as inversé *λ* et *a*. Dans 3.1, *λ* est au numérateur.", "Écris *L* en fonction de *D* avec le résultat de 3.1 : la pente est ce qui multiplie *D*."],
        ]),
        apres: { html: "<p><i>L</i> = (2<i>λ</i>/<i>a</i>)·<i>D</i> : la droite passe par l’origine, sa pente vaut 2<i>λ</i>/<i>a</i>.</p>" },
      } },
    { cle: "bac-ed", beat: 10, scene: "droite", set: { jeu: "bac21n", tit: "Sujet 2021 N, Ex. II", sub: `a = ${mmS(S21.a)} mm`, pente: 0 },
      text: ["Voici la rédaction des questions 3.1 et 3.2, ligne à ligne.", `Barème imprimé du sujet : ${b21[4]} + ${b21[5]} point. Sur la droite du sujet, on lit <i>L</i> = 2,4 cm pour <i>D</i> = 120 cm.`],
      deriv: [
        { tex: tx`\text{3.1)}\ \tan\theta=\dfrac{L/2}{D}\approx\theta`, alt: "3.1) tan θ = (L/2)/D ≈ θ", r: "*θ* va de l’axe au bord de la tache : la demi-largeur" },
        { tex: tx`\theta=\dfrac{\lambda}{a}`, alt: "θ = λ/a", r: "la diffraction par une fente de largeur *a*" },
        { tex: tx`\dfrac{L}{2D}=\dfrac{\lambda}{a}\ \Rightarrow\ L=\dfrac{2\lambda D}{a}`, alt: "L/(2D) = λ/a, donc L = 2λD/a", r: "les deux expressions de *θ* sont égales" },
        { tex: tx`\text{3.2)}\ p=\dfrac{2\lambda}{a}\ \Rightarrow\ \lambda=\dfrac{p\,a}{2}`, alt: "3.2) p = 2λ/a, donc λ = p·a/2", r: "*L* = *p*·*D* : une droite qui passe par l’origine, de pente *p*" },
        { tex: tx`p=\dfrac{2{,}4\ \mathrm{cm}}{120\ \mathrm{cm}}=2{,}0\times10^{-2}`, alt: "p = 2,4 cm / 120 cm = 2,0·10⁻²", r: "un point de la droite suffit ; cm sur cm : pas d’unité" },
        { tex: tx`\begin{aligned}\lambda&=\dfrac{2{,}0\times10^{-2}\times${TS(S21.a, 1)}}{2}\\&=6{,}0\times10^{-7}\ \mathrm{m}=600\ \mathrm{nm}\end{aligned}`, alt: `λ = 2,0·10⁻² × ${sci(S21.a, 1)} / 2 = 6,0·10⁻⁷ m = 600 nm`, r: `*a* = ${mmS(S21.a)} mm = ${sci(S21.a, 1)} m` },
      ] },
    { cle: "bac2-L", beat: 10, scene: "corde", set: B({ sym: 1, a: ENIGME.a2, lam: LAM, D: ENIGME.D, ray: 1, Lc: 1, th: 1, note: 0, tit: "Sujet 2025 R, Ex. 2", sub: `L = ${s25L} cm` }), sujet: "tan θ = L/(2D) : la demi-largeur de la tache",
      text: ["Sujet de la session de rattrapage 2025. Voici l’énoncé, avec les premières réponses."],
      html: () => copieS(
        `2-1. (${b25[1]}) Nommer le phénomène observé : la diffraction. L’aspect de la lumière mis en évidence : ondulatoire.`,
        `2-2. (${b25[2]}) Montrer que l’expression de la largeur ${mat("L", "L")} est : ${mat("L = \\dfrac{2.\\lambda_a.D}{a}", "L = 2.λ_a.D/a")}, sachant que l’écart angulaire ${mat("\\theta", "θ")} est suffisamment petit pour prendre ${mat("\\tan\\theta \\approx \\theta", "tan θ ≈ θ")}, avec ${mat("\\theta", "θ")} en radian.`,
      ),
      verifie: {
        label: "Première ligne de 2-2 : tan *θ* = …",
        ...VF([
          ["*L*/(2*D*)", true, "Oui : *θ* va de l’axe au bord de la tache, le côté opposé est la demi-largeur *L*/2."],
          ["*L*/*D*", false, "Tu as pris la tache entière. Le côté opposé à *θ* est la demi-largeur *L*/2.", "Où commence et où finit le côté opposé à *θ* sur la figure ?"],
          ["2*D*/*L*", false, "Tu as inversé : la tangente est le côté opposé divisé par le côté adjacent.", "Lequel des deux côtés touche l’angle *θ* ?"],
        ]),
        apres: { tex: [[tx`\tan\theta=\dfrac{L/2}{D}\approx\theta=\dfrac{\lambda_a}{a}\ \Rightarrow\ L=\dfrac{2\lambda_aD}{a}`, "tan θ = (L/2)/D ≈ θ = λ_a/a, d’où L = 2λ_aD/a"]] },
      } },
    { cle: "bac2-n", beat: 10, scene: "corde", set: B({ a: ENIGME.a2, lam: S25.Lp / S25.L * LAM, D: ENIGME.D, ray: 1, Lc: 1, th: 0, note: 0, fant: 1, gl: LAM, ga: ENIGME.a2, gD: ENIGME.D, gtxt: `dans l’air : L = ${s25L} cm`, Lnom: "*L*′", tit: "Sujet 2025 R, Ex. 2", sub: `L = ${s25L} cm · L′ = ${s25Lp} cm` }), sujet: "dans le liquide, λ = λ_a/n_L : la fréquence ne change pas",
      text: ["La question 3 du même sujet."],
      html: () => copie(
        `3- On réalise l’expérience précédente dans un liquide d’indice ${mat("n_L", "n_L")} en gardant la même distance <span class="nw">${mat("D", "D")}.</span> On remarque que la largeur de la tâche centrale prend la valeur ${mat(`L' = ${TN(S25.Lp * 100, 1)}\\ \\text{cm}`, `L′ = ${s25Lp} cm`)}.`,
        `3-1. (${b25[3]}) Vérifier que ${mat("n_L \\simeq 1{,}33", "n_L ≃ 1,33")}.`,
      ),
      verifie: {
        label: "Dans le liquide, la longueur d’onde devient…",
        ...VF([
          ["*λ*_{a}/*n*_{L}", true, "Oui : la fréquence ne change pas, la célérité est divisée par *n*_{L}, donc *λ* aussi."],
          ["*n*_{L}·*λ*_{a}", false, "Tu as multiplié par l’indice. La célérité diminue, la fréquence reste : la longueur d’onde diminue.", "La fréquence *ν* ne change pas, la célérité *v* diminue : *λ* = *v*/*ν* augmente-t-elle ou diminue-t-elle ?"],
          ["*λ*_{a}, inchangée", false, "Tu as gardé la longueur d’onde de l’air. Seule la fréquence ne change pas ; la célérité, donc *λ*, change.", "La fréquence *ν* ne change pas, la célérité *v* diminue : *λ* = *v*/*ν* augmente-t-elle ou diminue-t-elle ?"],
        ]),
        apres: { html: `<p><i>λ</i><sub>L</sub> = <i>λ</i><sub>a</sub>/<i>n</i><sub>L</sub>, donc <i>L</i>′ = 2<i>λ</i><sub>a</sub><i>D</i>/(<i>n</i><sub>L</sub><i>a</i>) et <i>L</i>/<i>L</i>′ = <i>n</i><sub>L</sub> = ${s25L}/${s25Lp} = ${s25n}.</p>` },
      } },
    { cle: "bac2-v", beat: 10, scene: "corde", set: B({ a: ENIGME.a2, lam: S25.Lp / S25.L * LAM, D: ENIGME.D, ray: 1, Lc: 1, th: 0, note: 0, Lnom: "*L*′", tit: "Sujet 2025 R, Ex. 2", sub: `*n*_{L} = ${s25n}` }), sujet: "v_L = c/n_L",
      text: ["La question 3-2."],
      html: () => copie(`3-2. (${b25[4]}) Déduire ${mat("v_L", "v_L")} la vitesse de propagation de la lumière du laser dans ce liquide.`),
      verifie: {
        label: ix("*v*_{L} = ?"),
        ...VF([
          [`${s25v} ${um}`, true, `Oui : *v*_{L} = *c*/*n*_{L} = ${cS}·10^{8} / ${s25n} = ${s25v} ${um}.`],
          [`${s25F1} ${um}`, false, "Tu as multiplié *c* par l’indice. Dans un milieu matériel, la lumière va moins vite que dans le vide.", "L’indice est *n* = *c*/*v* : isole *v*."],
          [`${s25F2} ${um}`, false, "Tu as gardé la célérité du vide. Dans le liquide, la lumière va moins vite.", "L’indice est *n* = *c*/*v* : isole *v*."],
        ]),
        apres: { html: `<p><i>v</i><sub>L</sub> = <i>c</i>/<i>n</i><sub>L</sub> = ${cS}·10<sup>8</sup>/${s25n} = ${s25v} ${um}.</p>` },
      } },
    { cle: "bac-redige", beat: 10, scene: "corde", set: B({ a: S23.a, lam: S23.lamJ, D: S23.D, ray: 1, Lc: 1, th: 0, note: 0, gl: S23.lamJ, ga: S23.a, gD: S23.D, gtxt: `jaune : *L*_{j} = ${cmS(S23.LJ)} cm`, Lnom: "*L*_{j}", tit: "Sujet 2023 R, Ex. 2", sub: `*λ*_{0j} = ${nmS(S23.lamJ)} nm · *D* = ${fr(S23.D, 1)} m` }), sujet: "rédiger : même fente, même distance, L proportionnelle à λ",
      text: ["Bac PC 2023, session de rattrapage, exercice 2, question 3. Une question neuve, à rédiger sur ta feuille."],
      html: () => copieS(
        `Une source lumineuse émet, dans l’air, une radiation jaune, de longueur d’onde <span class="nw">${mat(`\\lambda_{0j} = ${TN(nm(S23.lamJ), 0)}\\ \\text{nm}`, `λ₀ⱼ = ${nmS(S23.lamJ)} nm`)},</span> vers une fente horizontale de largeur <span class="nw">${mat("a", "a")}.</span> On observe, sur un écran situé à la distance ${mat(`D = ${TN(S23.D, 1)}\\ \\text{m}`, `D = ${fr(S23.D, 1)} m`)} de la fente, des taches lumineuses réparties sur une ligne verticale. La tache centrale a la largeur ${mat(`L_j = ${TN(cm(S23.LJ), 1)}\\ \\text{cm}`, `L_j = ${cmS(S23.LJ)} cm`)} […].`,
        `2. Sachant que l’écart angulaire ${mat("\\theta", "θ")} est petit pour prendre <span class="nw">${mat("\\tan\\theta \\approx \\theta", "tan θ ≈ θ")},</span> […]`,
        `3. (${fr(S23.bareme, 2)} pt) Dans l’expérience de diffraction décrite précédemment, la source de radiation jaune est remplacée par une source de radiation rouge ayant une longueur d’onde <span class="nw">${mat("\\lambda_{0R}", "λ₀R")}.</span> Montrer que l’expression de ${mat("\\lambda_{0R}", "λ₀R")} s’écrit : ${mat("\\lambda_{0R} = \\dfrac{L_R.\\lambda_{0j}}{L_j}", "λ₀R = L_R.λ₀ⱼ/L_j")} avec ${mat("L_R", "L_R")} la largeur de la tache centrale obtenue dans ce cas. Calculer ${mat("\\lambda_{0R}", "λ₀R")} sachant que <span class="nw">${mat(`L_R = ${TN(cm(S23.LR), 1)}\\ \\text{cm}`, `L_R = ${cmS(S23.LR)} cm`)}.</span>`,
      ),
      redige: {
        sur: S23.bareme, p: { lam: S23.lamR, fant: 1, Lnom: "*L*_{R}", sub: `*λ*_{0R} ≈ ${nmS(S23.lamR)} nm · *D* = ${fr(S23.D, 1)} m` }, consigne: "Prends une feuille. Écris la démonstration d’abord, puis la valeur avec son unité. Ensuite, on compare.",
        indices: ["Le montage est le même pour les deux radiations. Cherche ce qui change et ce qui ne change pas.", "Écris la largeur de la tache centrale deux fois, pour le jaune et pour le rouge, puis fais le rapport."],
        lignes: [
          { t: ix("J’ai écrit la largeur de la tache pour le jaune : <span class=\"nw\">*L*_{j} = 2*λ*_{0j}*D*/*a*</span>."), p: 0.125 },
          { t: ix("J’ai écrit la même relation pour le rouge, avec les mêmes *a* et *D* : <span class=\"nw\">*L*_{R} = 2*λ*_{0R}*D*/*a*</span>."), p: 0.125 },
          { t: ix("J’ai fait le rapport : <span class=\"nw\">*L*_{R}/*L*_{j} = *λ*_{0R}/*λ*_{0j}</span>, d’où l’expression du sujet."), p: 0.25 },
          { t: ix(`J’ai la valeur avec son unité : <span class="nw">*λ*_{0R} = ${cmS(S23.LR)} × ${nmS(S23.lamJ)}/${cmS(S23.LJ)}</span> ≈ <span class="nw">${nmS(S23.lamR)} nm</span>.`), p: 0.25 },
        ],
        note: ix(`Isoler <span class="nw">2*D*/*a*</span> dans la première relation, puis remplacer dans la seconde, est juste aussi. Le sujet compte ${fr(S23.bareme, 2)} point ; le partage ligne par ligne est le nôtre.`),
      } },

    /* ===== 11. Bilan (4 étapes) ===== */
    { cle: "q1", beat: 11, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "θ = λ/a : λ et a en mètres",
      text: ["Lis la copie, puis réponds."],
      verifie: {
        label: "Quelle erreur la copie contient-elle, s’il y en a une ?",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          [`les unités : en mètres, *θ* = ${cqJ} rad`, true, `Oui : en mètres, *θ* = ${cqJ} rad.`],
          ["aucune : *λ*/*a* est la bonne formule", false, "La formule est la bonne, mais les nanomètres et les millimètres n’ont pas été convertis : le résultat est faux de six ordres de grandeur.", "*θ* sort en radians quand *λ* et *a* sont en mètres."],
          [`la formule : *θ* = *a*/*λ* = ${cqI} rad`, false, "Tu as inversé le rapport. *θ* = *λ*/*a* : *λ* au numérateur.", "*θ* sort en radians quand *λ* et *a* sont en mètres."],
        ]),
      } },
    { cle: "q2", beat: 11, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "la fréquence d’une lumière monochromatique ne dépend pas du milieu",
      text: ["Lis la copie, puis réponds."],
      verifie: {
        label: "Quelle erreur la copie contient-elle, s’il y en a une ?",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          ["aucune : *ν* ne change pas", true, "Oui : la fréquence est celle de la source, et *λ* change avec la célérité."],
          ["la fréquence : *ν* diminue avec *v*", false, "La fréquence ne diminue pas avec la célérité : elle vient de la source.", "Qui fixe la fréquence : la source ou le milieu ?"],
          ["la longueur d’onde : *λ* ne change pas", false, "*λ* = *v*/*ν* change avec la célérité quand *ν* reste la même.", "Qui fixe la fréquence : la source ou le milieu ?"],
        ]),
      } },
    { cle: "q3", beat: 11, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "tan θ = L/(2D), donc λ = a·L/(2D)",
      text: ["Lis la copie, puis réponds."],
      verifie: {
        label: "Quelle erreur la copie contient-elle, s’il y en a une ?",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          ["le côté opposé : *λ* = *a*·*L*/(2*D*)", true, "Oui : *θ* va de l’axe au bord, le côté opposé est *L*/2."],
          ["aucune : *λ* = *a*·*L*/*D* est exact", false, "La copie a pris la tache entière : le côté opposé à *θ* est la demi-largeur *L*/2.", "Où finit le côté opposé à *θ* : au centre ou au bord de la tache ?"],
          ["la formule : *θ* = *a*/*λ*, donc *λ* = 2*a*·*D*/*L*", false, "Tu as inversé *λ* et *a* : *θ* = *λ*/*a*.", "Où finit le côté opposé à *θ* : au centre ou au bord de la tache ?"],
        ]),
      } },
    { cle: "fin", beat: 11, scene: "end", seq: [{ p: { n: FIN.length }, d: 3600, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  const STEPS = TOUTES;

  /* Le noyau fond l'état de la scène d'une étape à l'autre (750 ms) : sur un jeu qui change de dessin, ce fondu montrerait un
     état faux. Les scènes `corde` et `droite` sautent donc directement à l'état de départ (d = 1 ms) ; les animations sont
     dans `seq` et `reveal`. */
  STEPS.forEach((st) => { if ((st.scene === "corde" || st.scene === "droite") && st.d == null) st.d = 1; });

  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/<\/i>( ?) = /g, "</i>$1 = ").replace(/(\d) %/g, "$1 %").replace(/(\d|<\/sup>) (m·s⁻¹|m\.s⁻¹|kHz|Hz|kg|min|ms|cm|mm|nm|rad|N|m|s|pt|divisions|div)(?=[\s.,;:)<]|$)/g, "$1 $2")
    : s);
  const pctP = (p) => (typeof p === "string" ? pct(ix(p)) : p && typeof p === "object" ? { ...p, t: pct(ix(p.t)) } : p);
  const pctOpts = (P) => {
    if (!P) return;
    if (P.opts) P.opts.forEach((o) => { o.t = pct(o.t); o.fb = pct(o.fb); o.indice = pct(o.indice); });
    if (P.label) P.label = `<span>${pct(ix(P.label))}</span>`;
    if (P.apres) {
      const d = Object.getOwnPropertyDescriptor(P.apres, "html");
      if (d && !d.get && typeof P.apres.html === "string") P.apres.html = pct(ix(P.apres.html));
    }
  };
  STEPS.forEach((st) => {
    if (typeof st.text === "function") {
      const f = st.text;
      st.text = () => { const v = f(); return (Array.isArray(v) ? v : [v]).filter((x) => x != null && x !== "").map(pctP); };
    } else st.text = (Array.isArray(st.text) ? st.text : [st.text]).filter((x) => x != null && x !== "").map(pctP);
    if (st.deriv) st.deriv.forEach((x) => { x.r = pct(ix(x.r)); });
    pctOpts(st.pari); pctOpts(st.verifie);
  });

  /* ---------- fiches de mots ---------- */
  const mots = {
    diffraction: { t: "diffraction", d: "Le phénomène que subit une onde qui rencontre une ouverture ou un obstacle : elle s’étale derrière lui, d’autant plus que sa dimension est proche de la longueur d’onde. Grimaldi observe la diffraction de la lumière et forge le mot, dans un livre publié en 1665." },
    "lambda-lum": { t: "longueur d’onde de la lumière", d: "La longueur d’onde <i>λ</i> d’une lumière se mesure en nanomètres : 1 nm = 10<sup>−9</sup> m. Pour la lumière visible, elle vaut quelques centaines de nanomètres." },
    c: { t: "célérité de la lumière", d: `Dans le vide, la lumière se propage à <i>c</i> = ${cS}·10<sup>8</sup> m·s⁻¹, quelle que soit la radiation. Fizeau la mesure dans l’air avec une roue dentée en 1848-1849, sur environ 8,6 km jusqu’à Montmartre ; il trouve environ 313 000 km/s, à peu près 4,5 % trop.` },
    mono: { t: "lumière monochromatique", d: "Une lumière monochromatique est faite d’une seule radiation : elle est caractérisée par sa fréquence." },
    spectre: { t: "spectre visible", d: `Le visible : les radiations que l’œil perçoit. La leçon retient de ${spB} nm (violet) à ${spH} nm (rouge) dans le vide.` },
    theta: { t: "écart angulaire", d: "L’écart angulaire <i>θ</i> est l’angle entre l’axe et le bord de la tache centrale de diffraction. Il s’exprime en radians." },
    indice: { t: "indice de réfraction", d: "L’indice de réfraction d’un milieu transparent est <i>n</i> = <i>c</i>/<i>v</i> : un nombre sans unité, supérieur ou égal à 1." },
    dispersif: { t: "milieu dispersif", d: "Un milieu est dispersif si la célérité des ondes qui s’y propagent dépend de leur fréquence. Un milieu transparent l’est plus ou moins ; le vide ne l’est pas." },
    poly: { t: "lumière polychromatique", d: "Une lumière polychromatique est faite de plusieurs radiations, comme la lumière blanche ; une lumière monochromatique n’en contient qu’une." },
    em: { t: "onde électromagnétique", d: "La lumière fait partie des ondes électromagnétiques : elles n’ont pas besoin de milieu matériel. Programme PC et SM (utile pour tous) : le mécanisme est étudié dans un autre chapitre." },
    arago: { t: "le point d’Arago", d: "Poisson tire de la théorie de Fresnel une prédiction pour le centre de l’ombre d’un disque. Arago fait l’expérience : un point brillant. Poisson voulait réfuter Fresnel ; il lui a donné sa meilleure preuve. Diffraction près de l’objet : hors du programme." },
    laser: { t: "laser et sécurité", d: "Un faisceau laser peut blesser l’œil : on ne le dirige jamais vers un œil, ni vers une surface brillante qui le renverrait. Le cadre demande de prévoir les dangers possibles en situation expérimentale." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(m.d).replace(/<i>v<\/i>/g, '<i class="nu">v</i>'); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["q1", "θ = λ/a avec λ et a en mètres"], ["q2", "la fréquence ne change pas d’un milieu à l’autre"], ["q3", "la demi-largeur de la tache dans tan θ"]];
    const res = Q.map(([k]) => ctx.juste(k));
    const ligne = `${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
    const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(Q[i][1])}</li>`).join("");
    const bets = [];
    const a = bet("fente-pari"); if (a != null) bets.push(a ? "tu avais vu que la tache s’élargit quand la fente se referme" : "l’élargissement de la tache t’avait surpris");
    const b = bet("bleu-pari"); if (b != null) bets.push(b ? "tu savais qu’une lumière plus courte s’étale moins" : "l’effet de la longueur d’onde sur la tache t’avait surpris");
    const c = bet("ecran-pari"); if (c != null) bets.push(c ? "tu avais vu que l’angle ne change pas quand l’écran recule" : "l’angle inchangé quand l’écran recule t’avait surpris");
    const d = bet("cheveu-pari"); if (d != null) bets.push(d ? "tu savais qu’un fil diffracte comme une fente" : "la figure du cheveu t’avait surpris");
    const e = bet("nu-pari"); if (e != null) bets.push(e ? "tu savais que la fréquence ne change pas d’un milieu à l’autre" : "le rythme inchangé dans l’eau t’avait surpris");
    const f = bet("prisme-pari"); if (f != null) bets.push(f ? "tu avais prévu que le violet est le plus dévié" : "la radiation la plus déviée t’avait surpris");
    const g = bet("newton-pari"); if (g != null) bets.push(g ? "tu avais vu que le second prisme ne crée aucune couleur" : "le rouge resté rouge t’avait surpris");
    return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/lumiere/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${ix(bets.join(" ; "))}.</p>` : ""}${ix(`<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Aspect ondulatoire, monochromatique, spectre visible, fréquence inchangée, dispersion : exercice 1.</li><li>*λ* = *c*/*ν*, *n* = *c*/*v*, *λ* = *λ*_{0}/*n* : exercice 2.</li><li>*θ* = *λ*/*a*, unités, changer de laser ou reculer l’écran : exercice 3.</li><li>La largeur de la tache, le fil, la direction des taches : exercice 4.</li><li>Un document : la droite de *L*, la pente : exercice 5.</li><li>Le montage : exercice 6.</li><li>Un problème dans un milieu transparent : exercice 7.</li></ol></div>`)}</details>`;
  }

  /* ---------- le curseur : a (glisse-a) ---------- */
  S.ga = new Set();
  const curseur = (id, nom, libelle, nbPos, valeurTexte, idx0) => `<div class="ctl"><div class="op-cur">
<label><span><i>${nom}</i></span><input id="sl-${id}" type="range" min="0" max="${nbPos - 1}" step="1" value="${idx0}" aria-label="${libelle}"><output id="so-${id}" for="sl-${id}">${valeurTexte}</output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn alt" id="pas-${id}">Position suivante</button></div></div>`;
  const CTL = {
    a: {
      html: () => curseur("a", "a", "Largeur de la fente, en millimètres", GLISSE_A.as.length, `${mmS(GLISSE_A.as[S.gai != null ? S.gai : 0], 3)} mm`, S.gai != null ? S.gai : 0),
      init() {
        const sc2 = scenes.corde, inp = $("#sl-a"), out = $("#so-a");
        if (!inp) return;
        const poser = () => {
          const i = Number(inp.value), a = GLISSE_A.as[i];
          S.gai = i; S.ga.add(i);
          out.textContent = `${mmS(a, 3)} mm`;
          sc2.p.a = a; sc2.render();
          ctx.majNav();
        };
        inp.addEventListener("input", () => { ctx.stop(); poser(); });
        $("#pas-a").addEventListener("click", () => { inp.value = String((Number(inp.value) + 1) % GLISSE_A.as.length); inp.dispatchEvent(new Event("input", { bubbles: true })); });
        poser();
      },
    },
  };

  return {
    autrement: AUTREMENT,
    BEATS, STEPS, CTL, mots,
    reset() { S.ga = new Set(); S.gai = null; },
    plain: (s) => s.replace(/θ/g, " thêta ").replace(/λ/g, " lambda ").replace(/ν/g, " nu ").replace(/→/g, " vers ").replace(/m·s⁻¹/g, " mètres par seconde ").replace(/m\.s⁻¹/g, " mètres par seconde "),
    demonter() {},
  };
});
}
