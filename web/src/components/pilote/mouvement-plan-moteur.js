/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Mouvement plan : le projectile dans un champ de pesanteur uniforme », V3
 * (plan : docs/refonte/specs/mouvement-plan.md).
 *
 * Onze parties, 33 étapes : l'énigme (deux balles qui touchent le sol ensemble, la pierre
 * du mât), ce qu'il faut savoir (sautable), une seule force (Δv⃗ vertical, la chute libre), les deux ombres (horizontale : la vitesse se conserve ;
 * verticale : uniformément variée ; le sommet ; la descente), les équations horaires, la trajectoire, la flèche et la
 * portée, le lancer d'une hauteur, le retour à l'énigme, deux sujets du bac (2019 N commenté, 2023 R à compléter), le bilan
 * (quatre copies fautives). Le champ électrique est la leçon suivante (plan §1.5), pas celle-ci.
 *
 * Les scènes vivent dans mouvement-plan-scenes-{a,b,c}.js, les données sourcées et les calculs dans
 * mouvement-plan-outils.js : AUCUN nombre affiché n'est écrit à la main ici. Le déroulé, les paris et les dérivations
 * sont dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur (rendu KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./mouvement-plan-autrement";
import {
  fr, TN, outilsMvt, G, sinD, cosD, tanD, tir,
  ENIG, T_CHUTE, N_ENIG, X_ENIG, TIR, T60, T30, N_MONTEE, N_TIR, AL_COMPL, ECART_Y_MONTEE, ECART_X, TRAJ, V2_SIN,
  XS_FAUX, PORTEE_FAUX_V0T, ANGLES, VITESSES, HAUT, TH, T_IMPACT, X_IMPACT, T_FAUX_SANS_H, T_FAUX_CHUTE, N_HAUT,
  GR, GR_V0, GR_AL, GR_T0, GR_PENTE, GR_FAUX_SOMME, GR_FAUX_VY0, SAV, SAV_VX, SAV_VY, S15, S19, S23, COPIE_Q3, COPIE_Q4,
} from "./mouvement-plan-outils";
import { scenesA } from "./mouvement-plan-scenes-a";
import { scenesB } from "./mouvement-plan-scenes-b";
import { scenesC } from "./mouvement-plan-scenes-c";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const uv = "m·s⁻¹", ua = "m·s⁻²";
  const egal = (x, d) => (Math.abs(x - Number(x.toFixed(d))) < 1e-9 ? "=" : "≈");
  const v0S = fr(TIR.v0, 0), alS = fr(TIR.al, 0), tauS = fr(TIR.tau, 1), al2S = fr(AL_COMPL, 0);
  const eV0 = fr(ENIG.v0, 1), eTau = fr(ENIG.tau, 2), eH = fr(ENIG.h, 2), tChS = fr(T_CHUTE, 2), xEn = fr(X_ENIG, 1);
  const savV = fr(SAV.v0, 0), savA = fr(SAV.al, 0), savX = fr(SAV_VX, 1), savY = fr(SAV_VY, 0), savEg = egal(SAV_VX, 1), savEgY = egal(SAV_VY, 0);
  const vxS = fr(T60.vx, 1), vyS = fr(T60.vy, 1), tSS = fr(T60.tS, 2), tVolS = fr(T60.tVol, 2), yS = fr(T60.yS, 2), xSS = fr(T60.xS, 1);
  const porS = fr(T60.portee, 1), flS = fr(T60.fleche, 2), fl30S = fr(T30.fleche, 2), por30S = fr(T30.portee, 1), ecX = fr(ECART_X, 2), ecY = fr(ECART_Y_MONTEE, 2);
  const a2S = fr(TRAJ.a2, 2), a1S = fr(TRAJ.a1, 2), v2sinS = fr(V2_SIN, 0), sin2S = fr(sinD(TIR.al) ** 2, 2), g5S = fr(G / 2, 1);
  const xsFauxS = fr(XS_FAUX, 1), v0tS = fr(PORTEE_FAUX_V0T, 0);
  const hS = fr(HAUT.h, 1), tImpS = fr(T_IMPACT, 2), xImpS = fr(X_IMPACT, 1), tF1 = fr(T_FAUX_SANS_H, 2), tF2 = fr(T_FAUX_CHUTE, 2);
  const grVx = fr(GR.vx, 1), grVy = fr(GR.vy0, 0), grV0 = fr(GR_V0, 0), grAl = fr(GR_AL, 0), grF1 = fr(GR_FAUX_SOMME, 0), grF2 = fr(GR_FAUX_VY0, 0), grP = fr(GR_PENTE, 0), grT0 = fr(GR_T0, 1);
  const nInt = Math.ceil(T60.tS / TIR.tau - 1e-9);
  // 2019 N
  const s19a = fr(S19.al, 0), s19V = fr(S19.V, 0), s19vx = fr(S19.vx, 2), s19vy = fr(S19.vy0, 2), s19t = fr(S19.tP, 3), s19CP = fr(S19.CP, 1), s19min = fr(S19.vMin, 1);
  const s19xs = fr(S19.xS, 1), s19fl = fr(S19.fleche, 1), s19f1 = fr(S19.fauxV, 1), s19f2 = fr(S19.fauxSin, 1), s19Vn = fr(S19.V, 1), s19cp = fr(S19.cpMin, 0);
  const b19 = S19.bareme.map((b) => fr(b, 1));
  // 2023 R
  const s23V = fr(S23.V0, 0), s23a = fr(S23.al, 0), s23h = fr(S23.h, 0), s23Hf = fr(S23.Hf, 1), s23D = fr(S23.D, 0), s23d = fr(S23.d, 0), s23ts = fr(S23.ts, 2);
  const s23y = fr(S23.yD, 2), s23f1 = fr(S23.fauxCos, 2), s23f2 = fr(S23.fauxSigne, 2), s23xs = fr(S23.xs, 1), s23x1 = fr(S23.fauxXsV0, 1), s23x2 = fr(S23.fauxXsSin, 1), s23fond = fr(S23.fond, 0);
  const b23 = S23.bareme.map((b) => fr(b, b === 0.75 ? 2 : 1));
  const s23t1 = fr(-0.5 * G * (S23.D / S23.c) ** 2, 2), s23t2 = fr(tanD(S23.al) * S23.D, 2);
  // copies
  const cpV0 = 6, cpV1 = cpV0 * COPIE_Q3.k, c2v = 12, c2a = 40, c2x = fr(c2v * cosD(c2a), 1), c4h = fr(COPIE_Q4.h, 1);

  /* ---------- les pièges du bilan (scène `quiz`) ---------- */
  const QUIZ = [
    { titre: "Une copie", tag: "", big: "Axe (O, *j⃗*) vers le haut. *a*_{y} = *g*,", sub: "donc *v*_{y} = *g*·*t* + *v*_{0}·sin α", r1: "*g⃗* pointe vers le bas, l’axe monte : *a*_{y} = −*g*", r2: "*v*_{y} = −*g*·*t* + *v*_{0}·sin α" },
    { titre: "Une copie", tag: "", big: `Tir à *v*_{0} = ${c2v} m·s^{−1}, α = ${c2a}°. Au sommet,`, sub: "la vitesse est nulle : *v*_{x} = *v*_{y} = 0", r1: "seule *v*_{y} s’annule", r2: `*v* = *v*_{x} = *v*_{0}·cos α = ${c2x} m·s^{−1}` },
    { titre: "Une copie", tag: "", big: `On passe de *v*_{0} = ${cpV0} à ${cpV1} m·s^{−1}, même angle :`, sub: "la portée double", r1: "la portée varie comme *v*_{0}²", r2: `elle est multipliée par ${COPIE_Q3.k ** 2}` },
    { titre: "Une copie", tag: "", big: `O au sol, départ en A à *h* = ${c4h} m.`, sub: "*y* = −½·*g*·*x*²/(*v*_{0}·cos α)² + *x*·tan α", r1: "au départ, *y* doit valoir *h*", r2: "il faut ajouter + *h*" },
  ];
  const FIN = [
    ["Le poids ne change que la vitesse verticale.", "à l’horizontale, aucune force : la vitesse se conserve"],
    ["Chute libre : *a⃗*_{G} = *g⃗*, la masse ne joue pas", "Σ*F⃗* = *m*·*g⃗* : *m* se simplifie"],
    ["*v*_{x} = *v*_{0}·cos α, *v*_{y} = −*g*·*t* + *v*_{0}·sin α", "*x* = *v*_{0}·cos α·*t* ; *y* = −½·*g*·*t*² + *v*_{0}·sin α·*t*"],
    ["*y* = −*g*·*x*²/(2·*v*_{0}²·cos²α) + *x*·tan α", "une parabole : on élimine *t* entre *x* et *y*"],
    ["Flèche (*v*_{y} = 0), portée (*y* = 0), symétrie", "portée = *v*_{0}²·sin 2α/*g* : maximale à 45°, en *v*_{0}²"],
    ["O au sol : + *h* dans *y*(*t*)", "les sujets écrivent *V*₀ (ou *V*_{C}) pour *v*₀"],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O);
  scenesC(ctx, O, QUIZ, FIN);

  /* ---------- écritures pour le panneau : *x* italique, *a⃗* vecteur (KaTeX), _{…} indice, ^{…} exposant ---------- */
  const escA = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const subTex = (s) => (/^[A-Za-z0-9]$/.test(s) ? s : /^[A-Za-z]{2,}$/.test(s) ? `\\mathrm{${s}}` : s.replace(/→/g, "\\to "));
  const mathe = (tex, alt) => `<span class="m" data-tex="${escA(tex)}">${alt}</span>`;
  const conv = (p) => {
    const vec = [];
    return p
      .replace(/_(?!\{)([A-Za-z0-9]+)/g, "_{$1}")
      .replace(/(\*?)([A-Za-z])⃗(\*?)/g, (m, a, l, b) => (a || b ? m : `*${l}⃗*`))
      .replace(/\*([A-Za-z])⃗\*(?:_\{([^}]*)\})?/g, (m, l, sub) => { vec.push(mathe(`\\vec{${l}}${sub ? `_{${subTex(sub)}}` : ""}`, `${l}⃗${sub ? `<sub>${sub}</sub>` : ""}`)); return `\u0001${vec.length - 1}\u0002`; })
      .replace(/0⃗/g, () => { vec.push(mathe("\\vec{0}", "0⃗")); return `\u0001${vec.length - 1}\u0002`; })
      .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
      .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
      .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
      .replace(/\u0001(\d+)\u0002/g, (m, k) => vec[Number(k)]);
  };
  const ix = (s) => (typeof s !== "string" ? s : s
    .split(/(<[^>]+>|\[\[[^\]]*\]\])/)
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
  const sv = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}").replace(/⁻³/g, "^{−3}");   // texte de scène : exposants en balisage

  /* états complets de chaque jeu (la scène `mobile` garde les paramètres d'un étape à l'autre : on les pose tous) */
  const TQ = (o) => ({ jeu: "tir", tit: "", sub: "", decor: "champ", v0: TIR.v0, al: TIR.al, h: 0, b2: 0, m2: 0, tau: TIR.tau, n: 0, nmax: 0, pts: 0, par: 0, ox: 0, oy: 0, lien: 0, v0a: 0, vv: 0, vs: "", dv: 0, ds: "", ac: "", cf: 0, cp: 0, fant: 0, fa: TIR.al, cfg: 0, cpg: 0, sm: 0, miroir: 0, comp: 0, ang: 0, rep: 0, gr: 0, chrono: "", lect: "", lache: 0, vlab: "*v⃗*_{0}", ...o });
  const TB = (o) => TQ({ decor: "table", v0: ENIG.v0, al: 0, tau: ENIG.tau, b2: 1, pts: 1, ...o });
  const GQ = (o) => ({ jeu: "vxvy", tit: "", sub: "", pt: 0, tri: 0, lect: "", ...o });
  const subTir = sv(`*v*_{0} = ${v0S} ${uv} · α = ${alS}° · τ = ${tauS} s`);
  const subTable = `τ = ${eTau} s`;

  /* ---------- les 11 parties (33 étapes) ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Une seule force", court: "Une force" },
    { name: "Les deux ombres", court: "Ombres" },
    { name: "Les équations horaires", court: "Équations" },
    { name: "La trajectoire", court: "Courbe" },
    { name: "Flèche et portée", court: "Portée" },
    { name: "Lancé d’une hauteur", court: "Hauteur" },
    { name: "Retour à l’énigme", court: "Retour" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme (2 étapes) ===== */
    { cle: "ensemble-pari", beat: 0, scene: "mobile", set: TB({ tit: "Deux balles", sub: subTable, n: 0, lien: 0 }),
      text: [`À *t* = 0, une balle est lâchée, l’autre lancée à l’horizontale à ${eV0} ${uv}.`, `On néglige l’air. On photographie les balles toutes les ${eTau} s.`],
      pari: {
        label: "La première au sol est…",
        reveal: [{ p: { lien: 1 }, d: 1 }, { p: { n: N_ENIG }, d: 3400 }, { p: { chrono: `au sol à ${tChS} s` }, d: 1 }],
        ...BET([
          ["la balle lâchée", "Tu penses que la vitesse horizontale soutient la balle. Rien ne la porte : seul le poids agit, sur les deux."],
          ["les deux en même temps", "Elles touchent le sol ensemble : la vitesse horizontale ne change pas la chute.", 1],
          ["la balle lancée", "Tu penses que plus de vitesse fait tomber plus vite. Sa vitesse en plus est horizontale : elle ne touche pas à la chute."],
        ]),
        apres: { html: "<p>À chaque éclair, les deux balles sont à la même hauteur. Pourquoi ? C’est l’énigme de la leçon.</p>" },
      } },
    { cle: "galere", beat: 0, scene: "mobile", tag: "Histoire", set: TQ({ decor: "nav", tit: "Sur un navire", sub: "vu du quai" }),
      text: ["Au XVIIᵉ siècle, Gassendi fait faire l’essai sur un navire qui avance à vitesse constante, en ligne droite.", "On lâche une pierre du haut du mât. On néglige l’air."],
      pari: {
        label: "La pierre touche le pont…",
        reveal: [{ p: { lache: 1 }, d: 2800 }],
        ...BET([
          ["un peu derrière le mât", "Tu penses que la vitesse prise avec le navire s’use en tombant."],
          ["au pied du mât", "C’est ce qu’on observe sur un navire qui avance à vitesse constante.", 1],
          ["loin derrière le mât", "Tu penses que, lâchée, la pierre perd d’un coup la vitesse du navire."],
        ]),
        apres: { html: "<p>Elle touche le pied du mât, comme si le navire était à quai. Pourquoi ? On y revient.</p>" },
      } },
    /* ===== 1. Ce qu'il faut savoir (1 étape) ===== */
    { cle: "sav-test", beat: 1, scene: "mobile", set: TQ({ v0: SAV.v0, al: SAV.al, v0a: 1, ang: 1, rep: 1, tit: "Projeter un vecteur", sub: "" }), sujet: "les composantes d’un vecteur vitesse",
      text: ["Pour répondre, il faut savoir projeter un vecteur.", `Un vecteur vitesse *v⃗*_{0} part de O, à l’angle α de l’horizontale. On donne *v*_{0} = ${savV} ${uv} et α = ${savA}°.`],
      verifie: {
        label: ix("*v*_{0x} = ?"),
        reveal: [{ p: { comp: 1 }, d: 900 }],
        ...VF([
          [`${savX} ${uv}`, true, `Oui : *v*_{0x} = *v*_{0}·cos α ${savEg} ${savX} ${uv}.`],
          [`${savY} ${uv}`, false, "Tu as pris le sinus. La composante horizontale est celle du côté de l’angle : elle utilise le cosinus.", "α est l’angle avec l’horizontale : quelle fonction donne le côté de l’angle ?"],
          [`${savV} ${uv}`, false, "Tu as gardé le vecteur entier. Il n’est pas horizontal : sa projection sur l’axe est plus courte que lui.", "Le vecteur est-il horizontal ?"],
        ]),
        apres: {
          tex: [[tx`v_{0x}=v_0\cos\alpha ${savEg === "=" ? "=" : "\\approx"} ${TN(SAV_VX, 1)}\ \mathrm{m\cdot s^{-1}}`, `v_0x = v₀·cos α ${savEg} ${savX} ${uv}`], [tx`v_{0y}=v_0\sin\alpha ${savEgY === "=" ? "=" : "\\approx"} ${TN(SAV_VY, 0)}\ \mathrm{m\cdot s^{-1}}`, `v_0y = v₀·sin α ${savEgY} ${savY} ${uv}`]],
          get html() {
            return ctx.juste("sav-test") ? `<button type="button" class="ctl-btn alt saut" data-aller="dv-pari">Je le sais : passer à la suite →</button>` : `<p class="small">À retenir : <i>v</i><sub>0x</sub> = <i>v</i><sub>0</sub>·cos α.</p>`;
          },
        },
      } },

    /* ===== 2. Une seule force (2 étapes) ===== */
    { cle: "dv-pari", beat: 2, scene: "mobile", set: TB({ tit: "Le changement de vitesse", sub: subTable, b2: 0, n: N_ENIG, gr: 0.1, vv: 1, vs: "24" }), sujet: "Δv⃗ a le sens de la force",
      text: ["Reviens à la balle lancée. On construit Δ*v⃗* = *v⃗*_{4} − *v⃗*_{2}.", "Le quadrillage mesure les positions. Les vitesses ont leur propre échelle, en bas à droite."],
      pari: {
        label: "Δ*v⃗* est…",
        reveal: [{ p: { ds: "2", dv: 0 }, d: 1 }, { p: { dv: 1 }, d: 1100 }, { p: { vs: "2468", ds: "246", dv: 0 }, d: 1 }, { p: { dv: 1 }, d: 1200 }],
        ...BET([
          ["vertical, vers le bas", "Les deux vecteurs ont la même coordonnée horizontale : seule la verticale change, vers le bas.", 1],
          ["tangent à la trajectoire", "Tu penses que la vitesse change dans le sens du mouvement. Les deux vecteurs ont la même coordonnée horizontale : la différence n’y est pas."],
          ["perpendiculaire à la trajectoire", "Tu penses que la force courbe la trajectoire à angle droit. Δ*v⃗* se lit sur la différence des deux vecteurs, pas sur la tangente."],
        ]),
        apres: { html: "<p>Comme le palet de la leçon précédente, poussé de côté : Δ*v⃗* a le sens de la force, ici le poids.</p>" },
      } },
    { cle: "chute-libre", beat: 2, scene: "mobile", set: TB({ tit: "La chute libre", sub: subTable, b2: 0, n: N_ENIG, vv: 1, vs: "24" }), sujet: "en chute libre, a⃗ = g⃗ : la masse ne joue pas",
      text: ["Dans les sujets, on dit d’un corps soumis à son seul poids qu’il est en [[chutelibre|chute libre]].", "Une balle dix fois plus lourde est lancée de même."],
      deriv: [
        { tex: tx`\text{système : la balle}`, alt: "système : la balle", r: "on pose le système" },
        { tex: tx`\text{référentiel terrestre supposé galiléen}`, alt: "référentiel terrestre supposé galiléen", r: "la deuxième loi y vaut" },
        { tex: tx`\text{l'air est négligé : la balle est en chute libre}`, alt: "l’air est négligé : la balle est en chute libre", r: "seul le poids reste" },
        { tex: tx`\sum\vec{F}=\vec{P}`, alt: "ΣF⃗ = P⃗", r: "une seule force" },
      ],
      pari: {
        label: "Pour la balle lourde, *a⃗*_{G} est…",
        reveal: [{ p: { m2: 1 }, d: 1400 }],
        ...VF([
          ["la même", true, "Oui : *m*·*a⃗*_{G} = *m*·*g⃗*, la masse se simplifie."],
          ["dix fois plus grande", false, "Tu penses qu’une masse plus grande accélère davantage. Son poids croît avec elle, mais son inertie aussi.", "Le poids de la balle lourde est-il plus grand ? Et son inertie ?"],
          ["dix fois plus petite", false, "Tu penses qu’une masse plus grande résiste et accélère moins. Le poids grandit dans la même proportion : les deux effets se compensent.", "Le poids d’une balle dix fois plus lourde est-il le même ?"],
        ]),
        apres: { tex: [[tx`m\,\vec{a}_G=m\,\vec{g}\ \Rightarrow\ \vec{a}_G=\vec{g}`, "m·a⃗_G = m·g⃗, donc a⃗_G = g⃗"]], html: "<p>La masse se simplifie. Les deux balles ont les mêmes points.</p>" },
      } },

    /* ===== 3. Les deux ombres (4 étapes) ===== */
    { cle: "ombre-x", beat: 3, scene: "mobile", set: TQ({ tit: "L’ombre sur l’axe horizontal", sub: subTir, v0a: 1, ang: 1, rep: 1, gr: 0.5, nmax: N_MONTEE }), sujet: "à l’horizontale, la vitesse se conserve",
      text: ["Lance la balle vers le haut, à 60° de l’horizontale.", `Toutes les ${tauS} s, marque son ombre sur l’axe horizontal.`],
      pari: {
        label: "Pendant la montée, les écarts entre deux ombres horizontales…",
        reveal: [{ p: { ox: 1 }, d: 2000 }, { p: { lect: `chaque écart : ${ecX} m en ${tauS} s, soit ${vxS} ${sv(uv)}` }, d: 1 }],
        ...BET([
          ["diminuent", "Tu penses que la balle ralentit à l’horizontale. Rien n’y agit : la vitesse horizontale ne change pas."],
          ["restent égaux", "Rien n’agit à l’horizontale : la vitesse n’y change pas.", 1],
          ["augmentent", "Tu prolonges l’élan du lancer : une fois la balle partie, plus rien ne la pousse à l’horizontale."],
        ]),
        apres: { html: "<p><b>À l’horizontale, aucune force : la vitesse s’y conserve.</b> C’est pourquoi la pierre de Gassendi tombe au pied du mât.</p>" },
      } },
    { cle: "ombre-y", beat: 3, scene: "mobile", set: TQ({ tit: "L’ombre sur l’axe vertical", sub: subTir, v0a: 1, ang: 1, rep: 1, gr: 0.5, nmax: N_MONTEE, n: N_MONTEE, ox: 1 }), sujet: "à la verticale, la vitesse change de la même quantité à chaque intervalle",
      text: ["Sur l’axe vertical, le poids agit."],
      pari: {
        label: "Pendant la montée, les écarts entre deux ombres verticales…",
        reveal: [{ p: { oy: 1 }, d: 2000 }, { p: { lect: `chaque écart vertical est plus court de ${ecY} m que le précédent` }, d: 1 }, { p: { pts: 1 }, d: 1500 }],
        ...BET([
          ["diminuent", "À chaque intervalle, la vitesse verticale baisse de la même quantité : les écarts diminuent régulièrement.", 1],
          ["restent égaux", "Tu penses que l’élan porte la balle à vitesse constante tant qu’il dure. Le poids agit sur l’axe vertical : la vitesse y change."],
          ["augmentent", "Tu penses que la force va dans le sens du mouvement. Le poids pointe vers le bas, la balle monte : la vitesse verticale baisse."],
        ]),
        apres: { html: "<p>Sur l’axe vertical, l’accélération vaut −*g*, constante : c’est un [[mruv|mouvement rectiligne uniformément varié]].</p>" },
      } },
    { cle: "sommet-pari", beat: 3, scene: "mobile", set: TQ({ tit: "Au sommet", sub: subTir, rep: 1, nmax: N_MONTEE, n: N_MONTEE, pts: 1, ox: 1, oy: 1, sm: 1 }), sujet: "au sommet, seule v_y est nulle",
      text: ["La balle passe par le point le plus haut."],
      pari: {
        label: "Au sommet, la vitesse de la balle est…",
        reveal: [{ p: { vs: "S", vv: 0 }, d: 1 }, { p: { vv: 1 }, d: 1000 }, { p: { lect: `*v*_{S} = *v*_{0x} = ${vxS} ${sv(uv)}` }, d: 1 }],
        ...BET([
          ["nulle", "Tu penses que la balle s’arrête en haut. Elle cesse de monter, mais elle avance toujours à l’horizontale."],
          ["horizontale, non nulle", "Au sommet, seule la vitesse verticale est nulle : la vitesse reste horizontale.", 1],
          ["verticale, non nulle", "Tu penses que la vitesse garde la direction du lancer. Au sommet la balle ne monte plus : la partie verticale est nulle."],
        ]),
        apres: { html: "<p>Au sommet, seule *v*_{y} s’annule. *v*_{x} n’a jamais changé.</p>" },
      } },
    { cle: "symetrie-pari", beat: 3, scene: "mobile", set: TQ({ tit: "La descente", sub: sv(`τ = ${tauS} s`), rep: 1, nmax: N_MONTEE, n: N_MONTEE, pts: 1, sm: 1 }), sujet: "la descente dure autant que la montée",
      text: [`De O au sommet, il y a un peu moins de ${nInt} intervalles de ${tauS} s.`, "La balle redescend jusqu’au niveau de O."],
      pari: {
        label: "La descente dure…",
        reveal: [{ p: { nmax: 0 }, d: 1 }, { p: { n: N_TIR }, d: 2800 }, { p: { miroir: 1 }, d: 1100 }, { p: { chrono: `montée ${tSS} s · descente ${tSS} s` }, d: 1 }],
        ...BET([
          ["moins que la montée", "Tu penses que la balle retombe plus vite qu’elle ne monte. La descente reprend les mêmes vitesses, dans l’ordre inverse."],
          ["autant que la montée", "La montée et la descente durent autant : la trajectoire est symétrique.", 1],
          ["plus que la montée", "Tu penses que la descente part d’une vitesse nulle et prend donc plus de temps. Elle regagne en descendant la vitesse verticale perdue en montant."],
        ]),
        apres: { html: "<p>La trajectoire est symétrique par rapport à la verticale du sommet.</p>" },
      } },

    /* ===== 4. Les équations horaires (3 étapes) ===== */
    { cle: "vitesse-xy", beat: 4, scene: "mobile", set: TQ({ tit: "Projeter *a⃗*_{G} = *g⃗*", sub: "départ en O à *t* = 0", v0a: 1, ang: 1, rep: 1 }), sujet: "les équations différentielles dv_x/dt = 0 et dv_y/dt = −g",
      text: ["On cherche le mouvement de G dans le repère (O, *i⃗*, *j⃗*).", "Le poids, donc *g⃗*, est vers le bas ; *j⃗* est vers le haut."],
      deriv: [
        { tex: tx`\vec{a}_G=\vec{g}\ \text{et}\ \vec{v}_0\ \text{sont dans le plan vertical }(O,\vec{i},\vec{j})`, alt: "a⃗_G = g⃗ et v⃗₀ sont dans le plan vertical (O, i⃗, j⃗)", r: "la balle n’en sort pas : le mouvement est [[plan|plan]], rien ne crée de vitesse hors de ce plan" },
      ],
      pari: {
        label: "Les équations différentielles :",
        ...VF([
          ["d*v*_{x}/d*t* = 0 ; d*v*_{y}/d*t* = −*g*", true, "Oui : *a⃗*_{G} = −*g*·*j⃗* n’a aucune coordonnée sur Ox, et −*g* sur Oy."],
          ["d*v*_{x}/d*t* = −*g* ; d*v*_{y}/d*t* = −*g*", false, "Tu as mis le poids sur l’horizontale. *g⃗* est vertical : sa coordonnée sur Ox est nulle.", "*g⃗* est-il incliné sur l’horizontale ?"],
          ["d*v*_{x}/d*t* = 0 ; d*v*_{y}/d*t* = *g*", false, "Tu as oublié le signe. *j⃗* est vers le haut, *g⃗* vers le bas : la coordonnée est −*g*.", "*g⃗* et *j⃗* ont-ils le même sens ?"],
        ]),
        apres: {
          tex: [
            [tx`\dfrac{\mathrm{d}v_x}{\mathrm{d}t}=0`, "dv_x/dt = 0"], [tx`\dfrac{\mathrm{d}v_y}{\mathrm{d}t}=-g`, "dv_y/dt = −g"],
            [tx`v_x=v_0\cos\alpha`, "v_x = v₀·cos α"], [tx`v_y=-g\,t+v_0\sin\alpha`, "v_y = −g·t + v₀·sin α"],
          ],
          html: "<p>Ce sont les équations différentielles du mouvement. Les primitives valent <i>v</i><sub>0x</sub> et <i>v</i><sub>0y</sub> à <i>t</i> = 0. Le sujet 2019 N appelle équations différentielles les expressions de <i>v</i><sub>x</sub> = d<i>x</i>/d<i>t</i> et <i>v</i><sub>y</sub> = d<i>y</i>/d<i>t</i>, c’est-à-dire ces équations déjà intégrées une fois.</p>",
        },
      } },
    { cle: "horaires", beat: 4, scene: "mobile", set: TQ({ tit: "Les positions", sub: subTir, v0a: 1, ang: 1, rep: 1 }), sujet: "y(t) = −½·g·t² + v₀·sin α·t",
      text: ["*x* est la fonction dont la dérivée vaut *v*_{x}, *y* celle dont la dérivée vaut *v*_{y}, et *x*(0) = *y*(0) = 0."],
      tex: [[tx`v_x=v_0\cos\alpha`, "v_x = v₀·cos α"], [tx`v_y=-g\,t+v_0\sin\alpha`, "v_y = −g·t + v₀·sin α"]],
      pari: {
        label: ix("*y*(*t*) = ?"),
        ...VF([
          ["−½·*g*·*t*² + *v*_{0}·sin α·*t*", true, "Oui : la primitive de −*g*·*t* est −½·*g*·*t*², celle de *v*_{0}·sin α est *v*_{0}·sin α·*t*."],
          ["−*g*·*t*² + *v*_{0}·sin α·*t*", false, "Tu as oublié le ½ : la dérivée de −*g*·*t*² vaut −2*g*·*t*, et non −*g*·*t*.", "Dérive ta proposition : retrouves-tu −*g*·*t* ?"],
          ["−½·*g*·*t*² + *v*_{0}·cos α·*t*", false, "Tu as pris le cosinus : la vitesse verticale initiale est *v*_{0}·sin α.", "Que vaut *v*_{y} à *t* = 0 ?"],
        ]),
        apres: {
          tex: [[tx`x(t)=v_0\cos\alpha\,t`, "x(t) = v₀·cos α·t"], [tx`x(t)=${TN(T60.vx, 1)}\,t`, `x(t) = ${vxS}·t`], [tx`y(t)=-${TN(G / 2, 1)}\,t^2+${TN(T60.vy, 1)}\,t`, `y(t) = −${g5S}·t² + ${vyS}·t`]],
          html: "<p>L’expression littérale vient avant le nombre.</p>",
        },
      } },
    { cle: "graphes", beat: 4, scene: "droite", set: GQ({ tit: "Un autre tir", sub: "deux graphes" }), sujet: "v₀ = √(v_0x² + v_0y²) sur deux graphes",
      text: ["On a enregistré *v*_{x} et *v*_{y} d’un autre tir, lancé à *t* = 0."],
      pari: {
        label: ix("*v*_{0} = ?"),
        reveal: [{ p: { pt: 1 }, d: 800 }, { p: { tri: 1 }, d: 900 }, { p: { lect: `pente de *v*_{y} : ${grP} ${sv(ua)}` }, d: 1 }],
        ...VF([
          [`${grV0} ${uv}`, true, `Oui : *v*_{0} est la norme du vecteur (${grVx} ; ${grVy}) : √(${grVx}² + ${grVy}²) = ${grV0} ${uv}.`],
          [`${grF1} ${uv}`, false, "Tu as additionné les deux valeurs. Les composantes *v*_{x}·*i⃗* et *v*_{y}·*j⃗* sont perpendiculaires : la norme se calcule avec le théorème de Pythagore.", "Les vecteurs *v*_{x}·*i⃗* et *v*_{y}·*j⃗* ont-ils la même direction ?"],
          [`${grF2} ${uv}`, false, "Tu as pris la vitesse verticale initiale. *v*_{0} est la norme de la vitesse à *t* = 0 : *v*_{x} y compte aussi.", "À *t* = 0, la balle a-t-elle seulement une vitesse verticale ?"],
        ]),
        apres: { html: `<p><i>v</i><sub>0</sub> = √(${grVx}² + ${grVy}²) = ${grV0} ${uv} ; tan α = ${grVy}/${grVx}, donc α ≈ ${grAl}° ; la pente de <i>v</i><sub>y</sub> vaut −<i>g</i>.</p>` },
      } },

    /* ===== 5. La trajectoire (2 étapes) ===== */
    { cle: "eliminer", beat: 5, scene: "mobile", set: TQ({ tit: "Éliminer le temps", sub: sv(`*v*_{0} = ${v0S} ${uv} · α = ${alS}°`), n: N_TIR, pts: 1, rep: 1 }), sujet: "y(x) = −g·x²/(2·v₀²·cos²α) + x·tan α",
      text: ["La trajectoire relie *y* à *x*, sans *t*. Tire *t* de l’équation la plus simple, puis remplace."],
      deriv: [
        { tex: tx`x=v_0\cos\alpha\,t\ ;\ y=-\dfrac{1}{2}\,g\,t^2+v_0\sin\alpha\,t`, alt: "x = v₀·cos α·t ; y = −½·g·t² + v₀·sin α·t", r: "les équations horaires" },
        { tex: tx`t=\dfrac{x}{v_0\cos\alpha}`, alt: "t = x/(v₀·cos α)", r: "on tire *t* de l’équation en *x*, la plus simple" },
      ],
      pari: {
        label: "On remplace *t* dans *y* :",
        reveal: [{ p: { par: 1 }, d: 1800 }],
        ...VF([
          ["*y* = −*g*·*x*²/(2·*v*_{0}²·cos²α) + *x*·tan α", true, "Oui : *t*² = *x*²/(*v*_{0}·cos α)², et *v*_{0}·sin α·*t* = *x*·tan α."],
          ["*y* = −*g*·*x*²/(*v*_{0}²·cos²α) + *x*·tan α", false, "Tu as perdu le ½ de −½·*g*·*t*². Il reste au dénominateur : 2·*v*_{0}²·cos²α.", "Que devient −½·*g*·*t*² quand *t* = *x*/(*v*_{0}·cos α) ?"],
          ["*y* = −*g*·*x*²/(2·*v*_{0}²) + *x*·tan α", false, "Tu as élevé *v*_{0} au carré, pas *v*_{0}·cos α. Le cos² reste.", "*t*² = *x*²/(*v*_{0}·cos α)² : que devient le dénominateur ?"],
        ]),
        apres: {
          tex: [[tx`y=-\dfrac{g\,x^2}{2\,v_0^2\cos^2\alpha}`, "y = −g·x²/(2·v₀²·cos²α)"], [tx`{}+x\tan\alpha`, "+ x·tan α"]],
          html: `<p>Ici, <i>y</i> = −${a2S}·<i>x</i>² + ${a1S}·<i>x</i>. C’est une [[parabole|parabole]]. Les sujets l’écrivent aussi <i>y</i> = −½·<i>g</i>/(<i>v</i><sub>0</sub>·cos α)²·<i>x</i>² + (tan α)·<i>x</i> : c’est la même.</p>`,
        },
      } },
    { cle: "rappel", beat: 5, scene: "mobile", set: TQ({ tit: "Au sommet", sub: subTir, n: N_TIR, par: 1, sm: 1, rep: 1, vs: "S", vv: 1 }), sujet: "a⃗_G = g⃗ en tout point, sommet compris",
      text: ["Mi-parcours : une pause, puis un rappel."],
      verifie: {
        label: "Au sommet, *a⃗*_{G} est…",
        reveal: [{ p: { ac: "S" }, d: 1100 }, { p: { ac: "S135" }, d: 1300 }],
        ...VF([
          ["égale à *g⃗*", true, "Oui : *a⃗*_{G} = *g⃗* en tout point de la trajectoire, sommet compris."],
          ["nulle", false, "Tu penses que, *v*_{y} s’annulant, l’accélération s’annule aussi. *a⃗*_{G} = *g⃗* à chaque instant : *v*_{y} change de signe.", "*a⃗*_{G} = *g⃗* dépend-elle de la position de la balle ?"],
          ["horizontale", false, "Tu associes l’accélération à la vitesse, horizontale au sommet. *a⃗*_{G} = *g⃗* est verticale partout.", "Quelle force agit sur la balle au sommet ?"],
        ]),
      } },

    /* ===== 6. Flèche et portée (4 étapes) ===== */
    { cle: "fleche", beat: 6, scene: "mobile", set: TQ({ tit: "La flèche", sub: sv(`*v*_{0} = ${v0S} ${uv} · α = ${alS}°`), n: N_TIR, par: 1, sm: 1, rep: 1 }), sujet: "v_y² − v_0y² = −2·g·y",
      text: ["La [[fleche|flèche]] est la hauteur du sommet au-dessus du point de départ. Ici O est au départ : c’est *y*_{S}.", "Sur l’axe vertical, on peut éliminer *t* sans le calculer."],
      deriv: [
        { tex: tx`v_y=-g\,t+v_0\sin\alpha`, alt: "v_y = −g·t + v₀·sin α", r: "établie plus haut" },
        { tex: tx`y=-\dfrac{1}{2}\,g\,t^2+v_0\sin\alpha\,t`, alt: "y = −½·g·t² + v₀·sin α·t", r: "établie plus haut" },
      ],
      pari: {
        label: "On élimine *t* entre les lignes 1 et 2 :",
        reveal: [{ p: { cf: 1 }, d: 1300 }],
        ...VF([
          ["*v*_{y}² − (*v*_{0}·sin α)² = −2·*g*·*y*", true, "Oui : c’est la relation *v*² − *v*_{0}² = 2·*a*·Δ*y* du mouvement uniformément varié, avec *a* = −*g*."],
          ["*v*_{y}² − (*v*_{0}·sin α)² = −*g*·*y*", false, "Tu as perdu le 2 : dans *v*² − *v*_{0}² = 2·*a*·Δ*y*, le 2 vient du ½ de *y*(*t*).", "Dans le mouvement uniformément varié, *v*² − *v*_{0}² vaut combien de fois *a*·Δ*y* ?"],
          ["*v*_{y}² − (*v*_{0}·sin α)² = +2·*g*·*y*", false, "Tu as pris le mauvais signe : sur un axe montant, *a*_{y} = −*g*.", "Quand la balle monte, *v*_{y}² grandit-il ou diminue-t-il ?"],
        ]),
        apres: {
          tex: [[tx`y_S=\dfrac{v_0^2\sin^2\alpha}{2\,g}`, "y_S = v₀²·sin²α/(2·g)"]],
          html: `<p>Au sommet, <i>v</i><sub>y</sub> = 0 : (<i>v</i><sub>0</sub>·sin α)² = ${v0S}² × ${sin2S} = ${v2sinS}, donc <i>y</i><sub>S</sub> = ${v2sinS}/${fr(2 * G, 0)} = ${yS} m. Au sommet aussi, <i>t</i><sub>S</sub> = <i>v</i><sub>0</sub>·sin α/<i>g</i> = ${tSS} s.</p>`,
        },
      } },
    { cle: "portee", beat: 6, scene: "mobile", set: TQ({ tit: "La portée", sub: sv(`*v*_{0} = ${v0S} ${uv} · α = ${alS}°`), n: N_TIR, par: 1, sm: 1, rep: 1 }), sujet: "la portée est x à l’instant 2·t_S",
      text: ["La [[portee|portée]] est la distance horizontale entre le départ et le retour au niveau du départ.", `Par symétrie, la balle revient au niveau de O à 2·*t*_{S} = ${tVolS} s.`],
      pari: {
        label: "La portée vaut…",
        reveal: [{ p: { cp: 1 }, d: 1300 }],
        ...VF([
          [`${porS} m`, true, `Oui : la portée est l’abscisse à l’instant 2·*t*_{S} : ${vxS} × ${tVolS} ≈ ${porS} m.`],
          [`${xsFauxS} m`, false, "Tu as pris l’abscisse du sommet, la moitié de la portée. La balle revient au niveau de O à 2·*t*_{S}.", "La portée va jusqu’au retour au niveau du départ : à quel instant ?"],
          [`${v0tS} m`, false, "Tu as pris *v*_{0}·*t* : *v*_{0} n’est pas horizontale. La distance horizontale se calcule avec *v*_{0x}.", "Quelle vitesse fait avancer la balle à l’horizontale ?"],
        ]),
        apres: {
          tex: [[tx`x_P=v_0\cos\alpha\times\dfrac{2\,v_0\sin\alpha}{g}`, "x_P = v₀·cos α × 2·v₀·sin α/g"], [tx`x_P=\dfrac{v_0^2\sin 2\alpha}{g}`, "x_P = v₀²·sin 2α/g"]],
          html: "<p>On prend <i>x</i> à l’instant 2·<i>t</i><sub>S</sub>, puis 2·sin α·cos α = sin 2α : c’est une identité de trigonométrie.</p>",
        },
      } },
    { cle: "angle-pari", beat: 6, scene: "mobile", set: TQ({ tit: "Un autre angle", sub: sv(`*v*_{0} = ${v0S} ${uv}`), fant: 1, fa: TIR.al, cpg: 1, rep: 1 }), sujet: "α et 90° − α donnent la même portée",
      text: [`Même *v*_{0}, on tire à ${al2S}°.`],
      pari: {
        label: `À ${al2S}°, la portée est…`,
        reveal: [{ p: { par: 1 }, d: 1 }, { p: { al: AL_COMPL }, d: 1900 }, { p: { cf: 1, cfg: 1 }, d: 1100 }],
        ...BET([
          ["plus grande", "Tu penses que plus bas va plus loin. À 30° la balle monte moins, mais elle avance plus vite à l’horizontale : le gain compense la perte."],
          ["la même", "À 30° comme à 60°, la balle retombe au même endroit : sin 2α a la même valeur.", 1],
          ["plus petite", "Tu penses que moins haut, c’est moins loin. La balle vole moins longtemps, mais elle avance plus vite à l’horizontale."],
        ]),
        apres: { html: `<p>sin 2α a la même valeur pour α et 90° − α : même portée, pas même flèche (${flS} m contre ${fl30S} m).</p>` },
      } },
    { cle: "tir", beat: 6, scene: "mobile", set: TQ({ tit: "Change α et *v*_{0}", sub: "la portée et la flèche s’écrivent sur la figure", par: 1, rep: 1, v0: VITESSES[0], lect: `portée ${fr(tir({ v0: VITESSES[0], al: TIR.al }).portee, 1)} m · flèche ${fr(tir({ v0: VITESSES[0], al: TIR.al }).fleche, 2)} m` }), ctl: "tir",
      need: () => !!(S.tirA && S.tirV), needLabel: "Bouge les curseurs", sujet: "la portée est maximale à 45° et varie comme v₀²",
      text: ["Cherche l’angle qui va le plus loin. Puis double *v*_{0}."] },

    /* ===== 7. Lancé d'une hauteur (2 étapes) ===== */
    { cle: "origine", beat: 7, scene: "mobile", set: TQ({ tit: "O au sol", sub: sv(`*h* = ${hS} m · *v*_{0} = ${v0S} ${uv} · α = ${alS}°`), h: HAUT.h, v0a: 1, ang: 1, rep: 1 }), sujet: "O au sol : + h dans y(t)",
      text: ["Les sujets placent souvent O au sol, sous le point de départ."],
      pari: {
        label: ix("*y*(*t*) = ?"),
        ...VF([
          ["−½·*g*·*t*² + *v*_{0}·sin α·*t* + *h*", true, "Oui : à *t* = 0, *y* vaut *h*, la hauteur du départ."],
          ["−½·*g*·*t*² + *v*_{0}·sin α·*t*", false, "Tu as oublié la hauteur du départ : en *t* = 0, *y* doit valoir *h*, pas 0.", "Que vaut *y* à *t* = 0 quand O est au sol ?"],
          ["−½·*g*·*t*² + *v*_{0}·sin α·*t* − *h*", false, "Tu as compté *h* vers le bas. Le départ est au-dessus de O : *y*(0) = +*h*.", "Le départ est-il au-dessus ou au-dessous de O ?"],
        ]),
        apres: { tex: [[tx`y(t)=-${TN(G / 2, 1)}\,t^2+${TN(TH.vy, 2)}\,t+${TN(HAUT.h, 1)}`, `y(t) = −${g5S}·t² + ${fr(TH.vy, 2)}·t + ${hS}`]] },
      } },
    { cle: "impact", beat: 7, scene: "mobile", set: TQ({ tit: "L’instant d’impact", sub: sv(`*y*(*t*) = −${g5S}·*t*² + ${fr(TH.vy, 2)}·*t* + ${hS}`), h: HAUT.h, rep: 1 }), sujet: "l’instant d’impact : une équation du second degré",
      text: ["Au sol, *y* = 0."],
      pari: {
        label: "La balle touche le sol à…",
        reveal: [{ p: { par: 1, n: T_IMPACT / TIR.tau, pts: 1 }, d: 2800 }],
        ...VF([
          [`${tImpS} s`, true, `Oui : on garde la racine positive de −${g5S}·*t*² + ${fr(TH.vy, 2)}·*t* + ${hS} = 0.`],
          [`${tF1} s`, false, `Tu as oublié la hauteur du départ : ${tF1} s est la durée du vol sur sol plat.`, "Le départ est-il au niveau du sol ?"],
          [`${tF2} s`, false, "Tu as calculé √(2*h*/*g*), la chute sans vitesse de départ. La balle monte d’abord : sa vitesse verticale initiale compte.", "La balle est-elle lâchée sans vitesse ?"],
        ]),
        apres: { html: `<p>−${g5S}·<i>t</i>² + ${fr(TH.vy, 2)}·<i>t</i> + ${hS} = 0 : on garde la racine positive, <i>t</i> ≈ ${tImpS} s ; <i>x</i> = ${vxS} × ${tImpS} ≈ ${xImpS} m.</p>` },
      } },

    /* ===== 8. Retour à l'énigme (1 étape) ===== */
    { cle: "retour", beat: 8, scene: "mobile", set: TB({ tit: "Les deux balles de l’énigme", sub: subTable, n: 0 }),
      seq: [{ p: { oy: 1, lien: 1 }, d: 1 }, { p: { n: N_ENIG }, d: 3400, w: 300 }, { p: { lect: "mêmes hauteurs à chaque éclair" }, d: 1 }],
      text: ["Les deux balles de la première partie reviennent. Regarde leurs ombres sur un axe vertical.", "Le poids est vertical : il ajoute à la vitesse, à chaque instant, un Δ*v⃗* vertical, le même pour les deux. À l’horizontale, rien n’agit : la vitesse de la balle lancée s’y conserve.", { t: "Le poids ne change que la vitesse verticale.", fort: true }] },

    /* ===== 9. Au bac (7 étapes) ===== */
    { cle: "bac", beat: 9, scene: "mobile", set: TQ({ decor: "19n", v0: S19.V, al: S19.al, par: 0, v0a: 1, ang: 1, vlab: "*V⃗*_{C}", tit: "Sujet 2019 N, Ex. IV, partie II", sub: `α = ${s19a}° · *g* = ${fr(G, 0)} m·s^{−2}` }), sujet: "le premier geste : définir le système et le référentiel",
      text: ["« A un instant choisi comme nouvelle origine des dates (t = 0), le système (S) quitte le tremplin lors du passage de G par le point C avec une vitesse V_C formant un angle α = 18° avec l’horizontale. (S) retombe en une position où le point G se confond avec le point P. On suppose que le système n’est soumis qu’à son poids au cours de cette phase. »"],
      html: () => `<blockquote class="cite"><p>${ix(`Question 1 (${b19[0]} pt) : « En appliquant la deuxième loi de Newton, montrer que les équations différentielles vérifiées par les coordonnées x_G(t) et y_G(t) du centre d’inertie G dans le repère (C, `)}${mathe("\\vec{i_1}", "i₁")}, ${mathe("\\vec{j_1}", "j₁")}${ix(`) s’écrivent ainsi : dx_G/dt = V_C.cosα et dy_G/dt = −g.t + V_C.sinα »`)}</p></blockquote>`,
      pari: {
        label: "Question 1, premier geste ?",
        reveal: [{ p: { par: 1 }, d: 1500 }],
        ...VF([
          ["définir système et référentiel", true, "Oui : sans système ni référentiel, la deuxième loi ne s’applique à rien. Le bilan des forces suit."],
          ["projeter *V⃗*_{C} sur les axes", false, "Tu pars des conditions initiales sans écrire la loi. La question demande de l’appliquer : on la pose d’abord.", "La question 1 dit : « En appliquant la deuxième loi de Newton ». Par quoi commence toute application de cette loi ?"],
          ["dériver les expressions données", false, "Tu pars du résultat à montrer. Il faut l’établir à partir de la deuxième loi, pas le recopier.", "Les expressions données sont ce qu’il faut montrer : on ne part pas d’elles."],
        ]),
        apres: { html: "<p>Le sujet donne le résultat : il faut l’établir.</p>" },
      } },
    { cle: "bac-ed", beat: 9, scene: "mobile", set: TQ({ decor: "19n", v0: S19.V, al: S19.al, par: 1, v0a: 1, ang: 1, vlab: "*V⃗*_{C}", tit: "Sujet 2019 N, Ex. IV, 1 et 2", sub: `rédaction · ${b19[0]} pt et ${b19[1]} pt` }),
      text: ["La rédaction des questions 1 et 2, ligne par ligne.", `Question 2 (${b19[1]} pt) : « Les expressions numériques des équations horaires x_G(t) et y_G(t) du mouvement de G s’écrivent ainsi : x_G(t) = 19,02.t et y_G(t) = −5.t² + 6,18.t (x_G et y_G exprimées en mètre et t en seconde). Vérifier que la vitesse de G au point C est : V_C = 20 m.s^{−1}. »`],
      deriv: [
        { tex: tx`\text{système : }(S)`, alt: "système : (S)", r: "on pose le système" },
        { tex: tx`\text{référentiel terrestre considéré galiléen}`, alt: "référentiel terrestre considéré galiléen", r: "le cadre de la loi" },
        { tex: tx`m\,\vec{a}_G=m\,\vec{g}\ \Rightarrow\ \vec{a}_G=\vec{g}`, alt: "m·a⃗_G = m·g⃗, donc a⃗_G = g⃗", r: "(S) n’est soumis qu’à son poids" },
        { tex: tx`a_x=0\ ;\ a_y=-g`, alt: "a_x = 0 ; a_y = −g", r: "dans (C, i⃗₁, j⃗₁), *g⃗* vers le bas" },
        { tex: tx`\dfrac{\mathrm{d}x_G}{\mathrm{d}t}=V_C\cos\alpha\ ;\ \dfrac{\mathrm{d}y_G}{\mathrm{d}t}=-g\,t+V_C\sin\alpha`, alt: "dx_G/dt = V_C·cos α ; dy_G/dt = −g·t + V_C·sin α", r: "question 1 : les primitives, avec la vitesse à *t* = 0" },
        { tex: tx`V_C\cos\alpha=${TN(S19.vx, 2)}\ ;\ V_C\sin\alpha=${TN(S19.vy0, 2)}`, alt: `V_C·cos α = ${s19vx} ; V_C·sin α = ${s19vy}`, r: "question 2 : on identifie avec les expressions numériques citées" },
        { tex: tx`V_C=\sqrt{${TN(S19.vx, 2)}^2+${TN(S19.vy0, 2)}^2}\approx${TN(S19.V, 1)}\ \mathrm{m\cdot s^{-1}}`, alt: `V_C = √(${s19vx}² + ${s19vy}²) ≈ ${s19Vn} ${uv}`, r: "l’expression littérale avant le nombre" },
      ] },
    { cle: "bac-a", beat: 9, scene: "mobile", set: TQ({ decor: "19n", v0: S19.V, al: S19.al, par: 1, v0a: 1, ang: 1, vlab: "*V⃗*_{C}", tit: "Sujet 2019 N, question 3.1", sub: `*x*_{G} = ${s19vx}·*t* · *y*_{G} = −5·*t*² + ${s19vy}·*t*` }), sujet: "CP = x_G à l’instant où y_G = 0",
      text: ["« On considère qu’un saut est réussi si la condition CP ≥ 30 m est vérifiée. »", `Question 3.1 (${b19[2]} pt) : « Montrer que le saut effectué dans ce cas n’est pas réussi. »`],
      pari: {
        label: "CP = ?",
        ...VF([
          [`${s19CP} m`, true, `Oui : *y*_{G} = 0 donne *t*_{P} = ${s19vy}/5 = ${s19t} s, puis CP = ${s19vx} × ${s19t} ≈ ${s19CP} m.`],
          [`${s19xs} m`, false, "Tu as pris l’abscisse du sommet, la moitié de CP. P est au retour à la hauteur de C.", "P est à la hauteur de C : à quel instant *y*_{G} = 0 ?"],
          [`${s19fl} m`, false, "Tu as calculé la hauteur maximale. CP est une distance horizontale.", "CP se mesure sur quel axe ?"],
        ]),
        apres: { html: `<p><i>t</i><sub>P</sub> = ${s19vy}/5 = ${s19t} s ; CP = ${s19vx} × ${s19t} ≈ ${s19CP} m &lt; ${s19cp} m : le saut n’est pas réussi.</p>` },
      } },
    { cle: "bac-b", beat: 9, scene: "mobile", set: TQ({ decor: "19n", v0: S19.V, al: S19.al, par: 1, v0a: 1, ang: 1, vlab: "*V⃗*_{C}", tit: "Sujet 2019 N, question 3.2", sub: `α = ${s19a}° · CP = ${s19CP} m pour *V*_{C} = ${s19V} m·s^{−1}` }), sujet: "CP = V_C²·sin 2α/g : V_min",
      text: [`Question 3.2 (${b19[3]} pt) : « Déterminer la vitesse minimale V_min avec laquelle doit passer G par le point C pour que le saut soit réussi. »`],
      pari: {
        label: ix("*V*_{min} ≈ ?"),
        ...VF([
          [`${s19min} ${uv}`, true, `Oui : CP = *V*_{C}²·sin 2α/*g* ≥ ${s19cp} m donne *V*_{C} ≥ √(${s19cp}·*g*/sin ${fr(2 * S19.al, 0)}°) ≈ ${s19min} ${uv}.`],
          [`${s19f1} ${uv}`, false, "Tu as supposé la portée proportionnelle à *V*_{C}. Elle varie comme *V*_{C}².", "La portée varie comme *V*_{C}², pas comme *V*_{C}."],
          [`${s19f2} ${uv}`, false, `Tu as pris sin α au lieu de sin 2α. La portée contient sin 2α, avec 2α = ${fr(2 * S19.al, 0)}°.`, "Quel angle figure sous le sinus dans la formule de la portée ?"],
        ]),
        apres: {
          tex: [[tx`\mathrm{CP}=\dfrac{V_C^2\sin 2\alpha}{g}`, "CP = V_C²·sin 2α/g"], [tx`V_{\min}=\sqrt{\dfrac{${S19.cpMin}\,g}{\sin ${2 * S19.al}^\circ}}\approx${TN(S19.vMin, 1)}\ \mathrm{m\cdot s^{-1}}`, `V_min = √(${S19.cpMin}·g/sin ${2 * S19.al}°) ≈ ${s19min} ${uv}`]],
        },
      } },
    { cle: "bac2-ed", beat: 9, scene: "mobile", set: TQ({ decor: "23r", v0: S23.V0, al: S23.al, h: S23.h, v0a: 1, ang: 1, vlab: "*V⃗*_{0}", tit: "Sujet 2023 R, Ex. 4, partie I", sub: `*V*₀ = ${s23V} m·s^{−1} · α = ${s23a}° · *h* = ${s23h} m` }), sujet: "y(t) avec O au sol : + h",
      text: [`Question 1 (${b23[0]} pt) : « En appliquant la deuxième loi de Newton, établir les équations horaires x(t) et y(t) du mouvement de G. »`],
      deriv: [
        { tex: tx`\text{système : le ballon}`, alt: "système : le ballon", r: "on pose le système" },
        { tex: tx`\text{référentiel terrestre considéré galiléen}`, alt: "référentiel terrestre considéré galiléen", r: "le cadre de la loi" },
        { tex: tx`\vec{a}_G=\vec{g}`, alt: "a⃗_G = g⃗", r: "le ballon est en chute libre" },
        { tex: tx`a_x=0\ ;\ a_y=-g`, alt: "a_x = 0 ; a_y = −g", r: "*g⃗* vers le bas, *j⃗* vers le haut" },
        { tex: tx`v_x=V_0\cos\alpha\ ;\ v_y=-g\,t+V_0\sin\alpha`, alt: "v_x = V₀·cos α ; v_y = −g·t + V₀·sin α", r: "les primitives, avec la vitesse à *t* = 0" },
        { tex: tx`x(t)=V_0\cos\alpha\,t`, alt: "x(t) = V₀·cos α·t", r: "*x*(0) = 0 : O est sous le départ" },
      ],
      pari: {
        label: ix("*y*(*t*) = ?"),
        ...VF([
          ["−½·*g*·*t*² + *V*₀·sin α·*t* + *h*", true, "Oui : A est à la hauteur *h* de O, donc *y*(0) = *h*."],
          ["−½·*g*·*t*² + *V*₀·sin α·*t*", false, "Tu as oublié la hauteur du départ : O est au sol, A à la hauteur *h*.", "Que vaut *y* à *t* = 0 quand O est au sol ?"],
          ["−½·*g*·*t*² + *V*₀·cos α·*t* + *h*", false, "Tu as pris le cosinus : la vitesse verticale initiale est *V*₀·sin α.", "Que vaut *v*_{y} à *t* = 0 ?"],
        ]),
        apres: {
          tex: [[tx`y=-\dfrac{1}{2}\dfrac{g}{(V_0\cos\alpha)^2}\,x^2`, "y = −½·g/(V₀·cos α)²·x²"], [tx`{}+(\tan\alpha)\,x+h`, "+ (tan α)·x + h"]],
          html: `<p>Question 2 (${b23[1]} pt) : « Déduire que l’équation de la trajectoire du mouvement de G s’écrit : y = −½ g/(V_0 cosα)² x² + (tanα).x + h. » On remplace <i>t</i> = <i>x</i>/(<i>V</i><sub>0</sub>·cos α) : le + <i>h</i> reste.</p>`,
        },
      } },
    { cle: "bac2-a", beat: 9, scene: "mobile", set: TQ({ decor: "23r", v0: S23.V0, al: S23.al, h: S23.h, v0a: 1, ang: 1, vlab: "*V⃗*_{0}", tit: "Sujet 2023 R, question 3", sub: `*D* = ${s23D} m · *H*_{f} = ${s23Hf} m` }), sujet: "y(D) avec le cos² et le signe",
      text: [`Question 3 (${b23[2]} pt) : « Montrer que le ballon passe au-dessus du filet (on néglige le rayon du ballon devant H_f). »`],
      tex: [[tx`y=-\dfrac{1}{2}\dfrac{g}{(V_0\cos\alpha)^2}\,x^2`, "y = −½·g/(V₀·cos α)²·x²"], [tx`{}+(\tan\alpha)\,x+h`, "+ (tan α)·x + h"]],
      pari: {
        label: ix("*y*(*D*) ≈ ?"),
        ...VF([
          [`${s23y} m`, true, `Oui : on remplace *x* par *D* = ${s23D} m dans l’équation de la trajectoire.`],
          [`${s23f1} m`, false, "Tu as perdu le cos² : le dénominateur est (*V*₀·cos α)², pas *V*₀².", "Quelle vitesse porte le ballon à l’horizontale ?"],
          [`${s23f2} m`, false, "Tu as changé le signe du terme en *x*². Il est négatif : la parabole est tournée vers le bas.", "La trajectoire est-elle tournée vers le haut ou vers le bas ?"],
        ]),
        apres: { html: `<p><i>y</i>(${s23D}) = ${s23t1} + ${s23t2} + ${fr(S23.h, 2)} ≈ ${s23y} m &gt; ${s23Hf} m : le ballon passe au-dessus du filet.</p>` },
      } },
    { cle: "bac2-b", beat: 9, scene: "mobile", set: TQ({ decor: "23r", v0: S23.V0, al: S23.al, h: S23.h, v0a: 1, ang: 1, vlab: "*V⃗*_{0}", tit: "Sujet 2023 R, question 4", sub: `*d* = ${s23d} m · *t*_{s} = ${s23ts} s` }), sujet: "x_s = V₀·cos α·t_s",
      text: [`Question 4 (${b23[3]} pt) : « Le ballon atteindra le sol à l’instant t_s = 1,41 s. Le ballon tombe-t-il entre le filet et la ligne du fond du camp adverse ? Justifier. »`],
      pari: {
        label: "Première ligne de la réponse ?",
        ...VF([
          [`*x*_{s} = *V*₀·cos α·*t*_{s} ≈ ${s23xs} m`, true, "Oui : à l’horizontale, la vitesse reste *V*₀·cos α."],
          [`*x*_{s} = *V*₀·*t*_{s} ≈ ${s23x1} m`, false, "Tu as pris *V*₀ en entier : la vitesse horizontale est *V*₀·cos α.", "Quelle composante de la vitesse fait avancer le ballon à l’horizontale ?"],
          [`*x*_{s} = *V*₀·sin α·*t*_{s} ≈ ${s23x2} m`, false, "Tu as pris le sinus : c’est la composante verticale. L’abscisse utilise *V*₀·cos α.", "*V*₀·sin α est la vitesse sur quel axe ?"],
        ]),
        apres: { html: `<p><i>D</i> + <i>d</i> = ${s23fond} m &lt; ${s23xs} m : le ballon tombe au-delà de la ligne de fond, donc <b>non</b>.</p>` },
      } },
    { cle: "bac-redige", beat: 9, scene: "mobile", set: TQ({ decor: "15n", v0: S15.V0, al: S15.th, v0a: 1, ang: 1, vlab: "*V⃗*_{0}", tit: "Sujet 2015 N, question 4", sub: `OA = ${fr(S15.OA, 1)} m · AB = ${fr(S15.AB, 0)} m · BT = ${fr(S15.BT, 1)} m` }), sujet: "rédiger : la trajectoire passe-t-elle par un point ?",
      text: [`Bac PC 2015, session normale, une question neuve. Une balle de golf part de O ; T est le centre du trou, sur la partie horizontale BC.`,
        `Données : OA = ${fr(S15.OA, 1)} m, AB = ${fr(S15.AB, 0)} m incliné de α = ${S15.al}°, BT = ${fr(S15.BT, 1)} m. On a trouvé la trajectoire : *y* = −${fr(S15.k, 1)}·*x*² + *x*, en mètres.`,
        "« S’assurer que la balle passe au centre T du trou. »"],
      redige: { sur: 0.75, p: { par: 1 }, consigne: "Prends une feuille. Écris ta réponse comme au bac : les calculs d’abord, puis une phrase qui conclut. Ensuite, on compare.",
        indices: ["Une trajectoire passe par un point quand les coordonnées de ce point vérifient son équation. Cherche d’abord celles de T.", "Projette AB sur l’horizontale et sur la verticale, avec α."],
        lignes: [
          { t: `J’ai l’abscisse de T : *x*_{T} = OA + AB·cos~α + BT ≈~${fr(S15.xT, 2)}~m.`, p: 0.25 },
          { t: `J’ai l’ordonnée de T : *y*_{T}~=~AB·sin~α ≈~${fr(S15.yT, 2)}~m.`, p: 0.25 },
          { t: `J’ai remplacé *x* par *x*_{T} : *y*~≈~${fr(S15.y, 2)}~m, égal à *y*_{T}, et j’ai conclu que la balle passe par T.`, p: 0.25 },
        ],
        note: "Le sujet compte 0,75 point pour cette question. Le partage ligne par ligne est le nôtre. Partir de *y*_{T}, résoudre l’équation et retrouver *x*_{T}, la plus grande des deux solutions, convient aussi." } },

    /* ===== 10. Bilan (5 étapes) ===== */
    { cle: "q1", beat: 10, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "le signe de a_y sur un axe montant",
      text: ["Une copie : voici sa phrase. Quelle est son erreur ?"],
      verifie: {
        ...VF([
          ["le signe : il faut *a*_{y} = −*g*", true, "Oui : *g⃗* pointe vers le bas, l’axe monte, la coordonnée est négative."],
          ["la projection : il faut *v*_{0}·cos α", false, "La projection de la copie est juste : la composante verticale de *v⃗*_{0} est bien *v*_{0}·sin α. C’est le signe de *a*_{y} qui est faux.", "Quelle est la composante verticale de la vitesse initiale ?"],
          ["aucune : *a*_{y} vaut *g* sur tout axe", false, "Le signe dépend du sens de l’axe. Sur un axe qui monte, *g⃗* descend : sa coordonnée est −*g*.", "*g⃗* et l’axe ont-ils le même sens ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q2", beat: 10, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "au sommet, seule v_y est nulle",
      text: ["Une copie : voici sa phrase. Quelle est son erreur ?"],
      verifie: {
        ...VF([
          ["seule *v*_{y} est nulle : *v* = *v*_{0}·cos α", true, "Oui : *v*_{x} ne change jamais, la vitesse au sommet vaut *v*_{0}·cos α."],
          ["seule *v*_{x} est nulle : *v* = *v*_{0}·sin α", false, "Tu as permuté les deux axes. À l’horizontale, aucune force : c’est *v*_{y} qui s’annule au sommet.", "Sur quel axe le poids agit-il ?"],
          ["aucune : au sommet, la balle s’arrête", false, "La balle cesse de monter, pas d’avancer : *v*_{x} vaut toujours *v*_{0}·cos α.", "*v*_{x} a-t-elle changé depuis le lancer ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q3", beat: 10, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "la portée varie comme v₀²",
      text: ["Une copie : voici sa phrase. Quelle est son erreur ?"],
      verifie: {
        ...VF([
          ["la portée varie comme *v*_{0}² : elle quadruple", true, "Oui : la portée vaut *v*_{0}²·sin 2α/*g*, le carré de *v*_{0} y entre."],
          ["la portée dépend de α seul : elle ne change pas", false, "La portée dépend aussi de *v*_{0} : elle vaut *v*_{0}²·sin 2α/*g*.", "*v*_{0} figure-t-elle dans la formule de la portée ?"],
          ["aucune : la portée suit *v*_{0}", false, "La portée est proportionnelle à *v*_{0}², pas à *v*_{0}.", "Que devient la portée si *v*_{0} est multipliée par 2 dans la formule de la portée ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q4", beat: 10, scene: "quiz", set: { qi: 3, rv: 0 }, sujet: "O au sol : + h dans l’équation de la trajectoire",
      text: ["Une copie : voici sa phrase. Quelle est son erreur ?"],
      verifie: {
        ...VF([
          ["le + *h* manque : au départ, *y* doit valoir *h*", true, "Oui : O est au sol, le départ est à la hauteur *h* : en *x* = 0, *y* vaut *h*."],
          ["le cos² est en trop : il faut *x*²/*v*_{0}²", false, "Le cos² est juste : la vitesse horizontale est *v*_{0}·cos α, élevée au carré.", "Quelle vitesse porte la balle à l’horizontale ?"],
          ["aucune : *h* ne compte qu’au départ", false, "Au départ, *x* = 0 : l’équation doit donner *y* = *h*, donc *h* y figure.", "Que vaut *y* en *x* = 0 dans la copie ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "fin", beat: 10, scene: "end", seq: [{ p: { n: 6 }, d: 3600, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* Le noyau fond l'état de la scène d'une étape à l'autre (750 ms) : sur un jeu qui change de dessin, ce fondu montrerait
     un état faux (un décor qui bascule, un compteur qui défile). Les scènes `mobile` et `droite` sautent donc directement à
     l'état de départ (d = 1 ms) ; les animations sont dans `seq` et `reveal`. */
  STEPS.forEach((st) => { if ((st.scene === "mobile" || st.scene === "droite") && st.d == null) st.d = 1; });

  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/(\d) %/g, "$1\u202f%").replace(/(\d|<\/sup>) (m·s⁻¹|m·s⁻²|m|s|N|pt|°C)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2")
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
    pctOpts(st.pari); pctOpts(st.verifie);
    if (st.redige) { const R = st.redige; R.lignes.forEach((l) => { l.t = pct(ix(l.t)).replace(/~/g, "\u00a0"); }); R.indices = (R.indices || []).map((x) => pct(ix(x))); R.note = pct(ix(R.note)); }
  });

  /* ---------- fiches de mots ---------- */
  const mots = {
    chutelibre: { t: "chute libre", d: "Un corps en chute libre n’est soumis qu’à son poids : l’air est négligé. Sa trajectoire n’est pas forcément verticale. Les sujets écrivent « en chute libre » ou « on néglige la résistance de l’air »." },
    mruv: { t: "mouvement rectiligne uniformément varié", d: "Un mouvement sur une droite dont l’accélération est constante. La vitesse est une fonction affine du temps, la position une fonction du second degré." },
    plan: { t: "mouvement plan", d: "Un mouvement dont la trajectoire reste dans un plan. Ici, c’est le plan vertical qui contient la vitesse initiale et le poids." },
    portee: { t: "portée", d: "La distance horizontale entre le point de départ et le point où le projectile retrouve le niveau du départ." },
    fleche: { t: "flèche", d: "La hauteur maximale atteinte au-dessus du point de départ. Attention au mot : le sujet de rattrapage 2021 appelle « flèche » le projectile d’un archer, pas cette hauteur." },
    parabole: { t: "parabole", d: "La courbe d’équation <i>y</i> = <i>a</i>·<i>x</i>² + <i>b</i>·<i>x</i> + <i>c</i>. Galilée montre en 1638, dans ses <i>Discours concernant deux sciences nouvelles</i>, qu’un projectile combine un mouvement horizontal uniforme et un mouvement vertical uniformément accéléré : sa trajectoire est une parabole." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(m.d); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["q1", "le signe de a_{y} sur un axe montant"], ["q2", "la vitesse au sommet"], ["q3", "la portée varie comme v_{0}²"], ["q4", "O au sol : + h"]];
    const res = Q.map(([k]) => ctx.juste(k));
    const ligne = `${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
    const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(Q[i][1])}</li>`).join("");
    const bets = [];
    const a = bet("ensemble-pari"); if (a != null) bets.push(a ? "tu savais que la vitesse horizontale ne change pas la chute" : "tu pensais que la vitesse horizontale changeait la chute");
    const b = bet("ombre-x"); if (b != null) bets.push(b ? "tu avais vu que la vitesse horizontale se conserve" : "la vitesse horizontale t’avait surpris");
    const c = bet("sommet-pari"); if (c != null) bets.push(c ? "tu savais qu’au sommet la vitesse est horizontale" : "la vitesse au sommet t’avait surpris");
    const d = bet("symetrie-pari"); if (d != null) bets.push(d ? "tu avais prévu que la descente dure autant que la montée" : "la durée de la descente t’avait surpris");
    const e = bet("angle-pari"); if (e != null) bets.push(e ? "tu savais que 30° et 60° ont la même portée" : "les deux angles complémentaires t’avaient surpris");
    return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/mouvement-plan/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${ix(bets.join(" ; "))}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>La vitesse horizontale et la chute, la masse, le sommet : exercice 7.</li><li>Composantes, signes, mouvement plan, équations différentielles : exercice 1.</li><li>Équations horaires et trajectoire, O au sol, repère descendant : exercice 2.</li><li>Flèche, portée, angles complémentaires, *v*_{0}² : exercice 3.</li><li>Lire *v*_{x}(*t*) et *v*_{y}(*t*), protocole : exercice 4.</li><li>Obstacle, zone d’arrivée, *v*_{0} minimale : exercice 5.</li><li>Plan incliné, point d’arrivée, vitesse en un point : exercice 6.</li></ol></div>')}</details>`;
  }

  /* ---------- les deux curseurs de `tir` ---------- */
  S.tirA = false; S.tirV = false; S.tirVu = new Set();
  /* la phrase ne paraît qu'après un passage par 45° et les deux vitesses essayées au même angle */
  const conclu = () => S.tirVu.size > 0 && VITESSES.some((a) => S.tirVu.has(`45-${a}`)) && ANGLES.some((al) => VITESSES.every((v) => S.tirVu.has(`${al}-${v}`)));
  const CTL = {
    tir: {
      html: () => `<div class="ctl"><div class="nw-cur">
<label><span>α</span><input id="sl-al" type="range" min="0" max="${ANGLES.length - 1}" step="1" value="${ANGLES.indexOf(TIR.al)}" aria-label="Angle alpha, en degrés"><output id="so-al" for="sl-al">${fr(TIR.al, 0)}°</output></label>
<label><span><i>v</i><sub>0</sub></span><input id="sl-v0" type="range" min="0" max="${VITESSES.length - 1}" step="1" value="0" aria-label="Vitesse initiale, en mètres par seconde"><output id="so-v0" for="sl-v0">${fr(VITESSES[0], 0)} m·s⁻¹</output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn alt" id="pas-tir">Essayer d’autres valeurs</button></div>
<p class="say fort" id="tir-fort" hidden>La portée est la plus grande à 45°, et elle varie comme <i>v</i><sub>0</sub>².</p></div>`,
      init() {
        const sc = scenes.mobile, ia = $("#sl-al"), iv = $("#sl-v0"), oa = $("#so-al"), ov = $("#so-v0"), fort = $("#tir-fort");
        if (!ia || !iv) return;
        const maj = () => {
          const al = ANGLES[Number(ia.value)], v0 = VITESSES[Number(iv.value)], m = tir({ v0, al });
          oa.textContent = `${fr(al, 0)}°`; ov.textContent = `${fr(v0, 0)} m·s⁻¹`;
          sc.p.al = al; sc.p.v0 = v0; sc.p.lect = `portée ${fr(m.portee, 1)} m · flèche ${fr(m.fleche, 2)} m`; sc.render();
        };
        ia.addEventListener("input", () => { ctx.stop(); S.tirA = true; maj(); vu(); ctx.majNav(); });
        iv.addEventListener("input", () => { ctx.stop(); S.tirV = true; maj(); vu(); ctx.majNav(); });
        const vu = () => { S.tirVu.add(`${ANGLES[Number(ia.value)]}-${VITESSES[Number(iv.value)]}`); if (fort) fort.hidden = !conclu(); };
        let n = 0;
        const pas = (inp) => () => { inp.value = String((Number(inp.value) + 1) % (Number(inp.max) + 1)); inp.dispatchEvent(new Event("input", { bubbles: true })); };
        $("#pas-tir").addEventListener("click", () => { pas(n++ % 2 ? iv : ia)(); });
        maj(); vu();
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
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, ix(t)])),
    reset() { S.tirA = false; S.tirV = false; S.tirVu = new Set(); },
    plain: (s) => s.replace(/⃗/g, "").replace(/τ/g, " tau ").replace(/→/g, " vers ").replace(/m·s⁻²/g, " mètres par seconde carrée ").replace(/m·s⁻¹/g, " mètres par seconde "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
