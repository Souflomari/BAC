/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les lois de Newton », V3 (plan : docs/refonte/specs/lois-de-newton.md).
 *
 * Douze parties, 40 étapes : l'énigme du palet (qui glisse seul), ce qu'il faut savoir (une étape de rappel), le cadre (un bus qui
 * freine), ce que fait une force (chronophotographie : la vitesse change dans le sens de la force), le virage (a⃗ ≠ 0⃗ à vitesse
 * constante), la deuxième loi (la masse, un banc, les dimensions, un rappel), la troisième loi, la méthode (plan
 * horizontal, force coupée), le plan incliné (composantes, équation, R, x(t), pente de x = f(t²)), retour à l'énigme,
 * deux sujets du bac (2024 R commenté, 2022 R à compléter), le bilan (quatre copies d’élèves).
 *
 * Les scènes vivent dans lois-de-newton-scenes-{a,b,c}.js, les données sourcées et les calculs dans
 * lois-de-newton-outils.js : AUCUN nombre affiché n'est écrit à la main ici. Le déroulé, les paris et les dérivations
 * sont dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur (rendu KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./lois-de-newton-autrement";
import {
  fr, sciH, TN, outilsNewton, G, sinD, cosD,
  TAU, V0, A_COTE, A_FREIN, ECART_0, M3M5, V4, V4_FAUX_TAU, V4_FAUX_CM, INC_POUSSE, DEC_FREIN, DV, A_LUE, A_FAUX_DV, A_FAUX_TAU,
  X_COEF, AX_FREIN, N_TABLE, N_FREIN,
  R_VIRAGE, V_VIRAGE, V_VIRAGE_2, AN_20, AN_10, AN_FAUX_V, AT_FREIN, NORME_A, A_SCAL_V, S_AVANT_ARC, S_MILIEU_ARC,
  F_BANC, M_BANC, A_BANC, A_BANC_2M, F_CURSEUR, M_CURSEUR,
  CAISSE, A_CAISSE, A_CAISSE_FAUX_SOMME, A_CAISSE_FAUX_G, RN_CAISSE, COUPE, T_ARRET_COUPE, D_ARRET_COUPE, N_COUPE,
  PLAN, PX_PLAN, GSIN, F_SUR_M, A_PLAN, RN_PLAN, R_PLAN, R_FAUX_SOMME, MG_PLAN, X_COEF_PLAN, D_HORAIRE, T_HORAIRE, V_HORAIRE,
  T_FAUX_T2, T_FAUX_DEMI, XT2, XT2_PENTE, XT2_A, XT2_FAUX, S24, S22, S11, SAV, COPIE_Q2, COPIE_Q4,
} from "./lois-de-newton-outils";
import { jeuPlan } from "./lois-de-newton-scenes-b";
import { scenesA } from "./lois-de-newton-scenes-a";
import { scenesC } from "./lois-de-newton-scenes-c";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsNewton(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const uv = "m·s⁻¹", ua = "m·s⁻²";
  const tauMs = fr(TAU * 1000, 0), v0S = fr(V0, 2), ecS = fr(ECART_0, 1), m35S = fr(M3M5, 1), v4S = fr(V4, 2);
  const v4a = fr(V4_FAUX_TAU, 1), v4b = fr(V4_FAUX_CM, 0), incS = fr(INC_POUSSE, 2), decS = fr(DEC_FREIN, 2);
  const dvS = fr(DV, 2), aS = fr(A_LUE, 1), aFdv = fr(A_FAUX_DV, 2), aFt = fr(A_FAUX_TAU, 1);
  const xcS = fr(X_COEF, 2), axS = fr(AX_FREIN, 2), v0xS = fr(V0, 2), ncS = fr(-X_COEF, 2);
  const rS = fr(R_VIRAGE, 0), vVS = fr(V_VIRAGE, 0), vV2S = fr(V_VIRAGE_2, 0), an20 = fr(AN_20, 0), an10 = fr(AN_10, 1), anF = fr(AN_FAUX_V, 1);
  const atS = fr(AT_FREIN, 1), nAS = fr(NORME_A, 1), avS = fr(A_SCAL_V, 0);
  const fbS = fr(F_BANC, 2), mbS = fr(M_BANC, 2), mb2S = fr(2 * M_BANC, 1), abS = fr(A_BANC, 1), ab2S = fr(A_BANC_2M, 2);
  const mcS = fr(CAISSE.m, 1), FcS = fr(CAISSE.F, 1), fcS = fr(CAISSE.f, 1), acS = fr(A_CAISSE, 1), acF1 = fr(A_CAISSE_FAUX_SOMME, 1), acF2 = fr(A_CAISSE_FAUX_G, 2), rnS = fr(RN_CAISSE, 0);
  const v0cS = fr(COUPE.v0, 1), tcS = fr(COUPE.tau, 2), acoS = fr(COUPE.a, 1), taS = fr(T_ARRET_COUPE, 1), daS = fr(D_ARRET_COUPE, 1);
  const alS = fr(PLAN.al, 0), mpS = fr(PLAN.m, 2), fpS = fr(PLAN.f, 1), gsS = fr(GSIN, 1), fmS = fr(F_SUR_M, 1), apS = fr(A_PLAN, 1), pxS = fr(PX_PLAN, 1);
  const rnpS = fr(RN_PLAN, 1), rpS = fr(R_PLAN, 1), rpF1 = fr(R_FAUX_SOMME, 1), mgS = fr(MG_PLAN, 1), xcpS = fr(X_COEF_PLAN, 1);
  const dhS = fr(D_HORAIRE, 1), thS = fr(T_HORAIRE, 1), vhS = fr(V_HORAIRE, 1), th2 = fr(T_FAUX_T2, 1), thd = fr(T_FAUX_DEMI, 1);
  const t2S = fr(XT2.t2, 1), x2S = fr(XT2.x, 1), pt2S = fr(XT2_PENTE, 2), a2S = fr(XT2_A, 1), a2F = fr(XT2_FAUX, 2);
  // 2024 R
  const a24 = fr(S24.a, 2), a24r = fr(S24.a, 1), a24b = fr(S24.fauxV, 1), a24c = fr(S24.fauxDv, 1), v24 = fr(S24.v0, 2), vl24 = fr(S24.vLu, 2), tl24 = fr(S24.tLu, 1);
  const g24 = fr(S24.gsin, 2), f24 = fr(S24.f, 2), vB24 = fr(S24.vB, 2), tAB24 = fr(S24.tAB, 1), m24 = fr(S24.m, 3), al24 = fr(S24.al, 0);
  const aMin = fr(S24.aMin, 2), aMax = fr(S24.aMax, 2);
  const b24 = S24.bareme.map((b) => fr(b, b === 0.75 ? 2 : 1));
  // 2022 R
  const al22 = fr(S22.al, 1), g22 = fr(S22.gsin, 3), a1S = fr(S22.a1, 0), F22 = fr(S22.F, 1), tA22 = fr(S22.tA, 0), VA22 = fr(S22.VA, 0);
  const a2x = fr(S22.a2, 1), a2xF = fr(S22.fauxA2, 1), tB22 = fr(S22.tB, 1), AB22 = fr(S22.AB, 1), a2x3 = fr(S22.a2, 3), pente22 = fr(S22.pente, 0), demi22 = fr(S22.fauxDemi, 1);
  const b22 = S22.bareme.map((b) => fr(b, b === 0.75 ? 2 : 1));
  // copies
  const cq2 = fr(COPIE_Q2.pente, 2), cq2a = fr(COPIE_Q2.a, 1), cq2f = fr(COPIE_Q2.fauxA, 2);
  const cq4a = fr(COPIE_Q4.a, 1), cq4t = fr(COPIE_Q4.t, 1), cq4x = fr(COPIE_Q4.x, 1), cq4f = fr(COPIE_Q4.fauxX, 0), cq4v = fr(COPIE_Q4.fauxAt, 1);

  /* ---------- les pièges du bilan (scène `quiz`) ---------- */
  const QUIZ = [
    { titre: "Une copie", tag: "projection sur un axe montant", big: "Axe (O, *i⃗*) vers le haut de la pente.", sub: "*P*_{x} = *m*·*g*·sin *α*", r1: "*P⃗* descend, l’axe monte : le signe change", r2: "*P*_{x} = −*m*·*g*·sin *α*" },
    { titre: "Une copie", tag: "pente de x = f(t²)", big: `*x* = f(*t*²) est une droite de pente ${cq2} m·s^{−2}`, sub: `donc *a* = ${cq2} m·s^{−2}`, r1: "*x* = ½·*a*·*t*² : la pente vaut *a*/2", r2: `*a* = ${cq2a} m·s^{−2}` },
    { titre: "Une copie", tag: "réaction du plan", big: "Sur le plan incliné,", sub: "*R*_{N} = *m*·*g*", r1: "*R*_{N} compense la composante perpendiculaire", r2: "*R*_{N} = *m*·*g*·cos *α*" },
    { titre: "Une copie", tag: "x(t) depuis le repos", big: `Parti du repos, *a* = ${cq4a} m·s^{−2}.`, sub: `*x* = *a*·*t*², donc *x*(${cq4t} s) = ${cq4f} m`, r1: "*x* = ½·*a*·*t*²", r2: `*x*(${cq4t} s) = ${cq4x} m` },
  ];
  const FIN = [
    ["Une force ne fait pas avancer : elle change la vitesse.", "sans force horizontale, la vitesse se conserve (inertie)"],
    ["*a⃗* = d*v⃗*/d*t* en m·s^{−2} ; *a*_{x} = d²*x*/d*t*²", "virage : *a*_{T} = d*v*/d*t*, *a*_{N} = *v*²/ρ vers le centre"],
    ["*a⃗*·*v⃗* > 0 : accéléré ; *a⃗*·*v⃗* < 0 : retardé", "seule la composante tangente compte"],
    ["Σ*F⃗*_{ext} = *m*·*a⃗*_{G}, dans un référentiel galiléen", "G : centre d’inertie ; *m* mesure l’inertie"],
    ["*F⃗*_{A→B} = −*F⃗*_{B→A}", "deux forces, deux corps : elles ne s’annulent pas"],
    ["Méthode : système, référentiel, bilan, loi, projection", "*m*·*g*·sin *α* le long du plan ; *R⃗* = *R⃗*_{N} + *f⃗*"],
  ];

  scenesA(ctx, O, jeuPlan);
  scenesC(ctx, O, QUIZ, FIN);

  /* ---------- écritures pour le panneau : *x* italique, *a⃗* vecteur (KaTeX), _{…} indice, ^{…} exposant ---------- */
  const escA = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const subTex = (s) => (/^[A-Za-z0-9]$/.test(s) ? s : /^[A-Za-z]{2,}$/.test(s) ? `\\mathrm{${s}}` : s.replace(/→/g, "\\to "));
  const mathe = (tex, alt) => `<span class="m" data-tex="${escA(tex)}">${alt}</span>`;
  const conv = (p) => {
    const vec = [];
    /* un texte brut (« Δv⃗/Δt », « a_N », sujets et paris) passe aussi par KaTeX et <sub> : la flèche combinante seule n'a pas de glyphe */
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
  const copie = (...l) => `<div class="nw-copie">${l.map((x) => `<p>${x}</p>`).join("")}</div>`;
  const sv = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}").replace(/⁻³/g, "^{−3}");   // texte de scène : exposants en balisage

  /* états complets de chaque jeu (la scène `mobile` garde les paramètres d'un jeu à l'autre : on les pose tous) */
  const TB = (o) => ({ jeu: "table", tit: "", sub: "", v0x: V0, v0y: 0, ax: 0, ay: 0, ts: 0, n: 0, lanc: 1, F: 0, v0a: 0, vv: 0, vs: "", dv: 0, ds: "", ac: 0, ai: 4, cote: 0, rep: 0, lect: "", ...o });
  const PI = (o) => ({ jeu: "piste", tit: "", sub: "", v: V_VIRAGE, aT: 0, s: S_AVANT_ARC, base: 0, acc: 0, comp: 0, cen: 0, sf: 0, lect: "", cpt: 1, ctxt: "", ...o });
  const PL = (o) => ({ jeu: "plan", tit: "", sub: "", al: 0, sm: -1, x: 0.5, m: 1, fv: 0, Fv: 0, P: 0, RN: 0, f: 0, F: 0, R: 0, comp: 0, rep: 0, sens: "desc", xo: 0.85, ch: 0, cn: 0, wag: 0, bt: 0, vue: "bus", dist: "", lect: "", sujet: "", nom: "", ...o });
  const RA = (o) => ({ jeu: "rampes", tit: "", sub: "", b2: 30, bt: 0, hh: 1, fin: 0, ...o });
  const PA = (o) => ({ jeu: "paire", tit: "", sub: "", dispo: "h", fab: 0, fba: 0, sol: 0, ...o });
  const DR = (o) => ({ jeu: "banc", tit: "", sub: "", line: 1, pt: 0, tri: 0, Fv: F_BANC, mv: M_BANC, ga: 0, lp: 1, lect: "", ...o });
  const subTau = `τ = ${tauMs} ms`;

  /* ---------- les 12 parties (40 étapes) ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Le cadre", court: "Cadre" },
    { name: "Ce que fait une force", court: "Force" },
    { name: "Le virage", court: "Virage" },
    { name: "La deuxième loi", court: "2ᵉ loi" },
    { name: "La troisième loi", court: "3ᵉ loi" },
    { name: "La méthode", court: "Méthode" },
    { name: "Le plan incliné", court: "Plan" },
    { name: "Retour à l’énigme", court: "Retour" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme (2 étapes) ===== */
    { cle: "glisse-pari", beat: 0, scene: "mobile", set: TB({ tit: "Le palet lâché", sub: `table à coussin d’air · ${subTau}`, lanc: 0, n: 0, sm: 1, x: 0.4, sens: "mont", xo: 0.1, nom: "chariot" }),
      seq: [{ p: { lanc: 1 }, d: 1500, w: 300 }],
      text: ["Les frottements sont négligeables.", `Après le lâcher, on marque la position du palet toutes les ${tauMs} ms.`],
      pari: {
        label: "Après le lâcher, les écarts entre deux points…",
        reveal: [{ p: { n: N_TABLE }, d: 2600 }, { p: { lect: `écart entre deux points : ${ecS} cm` }, d: 1 }],
        ...BET([
          ["diminuent peu à peu", "Tu penses que l’élan reçu s’épuise. Regarde : sans frottement, rien ne le consomme."],
          ["restent égaux", "Oui : plus rien ne pousse le palet, et il continue à la même vitesse.", 1],
          ["tombent aussitôt à zéro", "Tu penses qu’il faut une poussée pour avancer. Le lanceur est parti, le palet continue."],
        ]),
        apres: { html: "<p>Chaque écart mesure la même distance : la vitesse du palet ne change pas.</p>" },
      } },
    { cle: "galilee", beat: 0, scene: "mobile", set: RA({ tit: "Deux plans face à face", sub: "", b2: 30, bt: 0 }),
      seq: [{ p: { bt: 1 }, d: 1500, w: 300 }, { p: { bt: 0, b2: 15 }, d: 1 }, { p: { bt: 1 }, d: 1900, w: 200 }],
      text: ["Galilée raisonne sur une bille qui roule sans frottement.", "Dans ce cas idéal, elle remonte à sa hauteur de départ, quelle que soit la pente du second plan."],
      pari: {
        label: "Si le second plan est horizontal, la bille…",
        reveal: [{ p: { bt: 0 }, d: 1 }, { p: { b2: 0 }, d: 800 }, { p: { bt: 1 }, d: 2300 }, { p: { fin: 1 }, d: 400 }],
        ...BET([
          ["finit par s’arrêter", "Tu penses que l’élan s’épuise. Dans le cas idéal, rien ne le consomme."],
          ["roule sans jamais s’arrêter", "Oui : plus le second plan est plat, plus la bille va loin pour retrouver sa hauteur. À 0°, elle ne la retrouve jamais.", 1],
          ["s’arrête au bas du plan", "Tu penses que c’est la pente qui entretient le mouvement. Sur un plan horizontal, rien ne change la vitesse."],
        ]),
        apres: { html: "<p>Avec une vraie bille, elle remonte presque à cette hauteur : le frottement en prend un peu. Sans frottement, un mouvement horizontal se conserve : c’est le [[inertie|principe d’inertie]].</p><p><b>Si rien n’est nécessaire pour avancer, à quoi sert une force ?</b></p>" },
      } },
    /* ===== 1. Ce qu'il faut savoir (1 étape) ===== */
    { cle: "sav-test", beat: 1, scene: "mobile", set: PL({ al: 0, sm: 1, x: 0.4, rep: 1, sens: "mont", xo: 0.1, nom: "chariot", n: 0, b2: 30, fin: 0, tit: "Un chariot sur un rail", sub: "" }), sujet: "la vitesse est la dérivée de la position",
      text: [`Pour répondre, il faut savoir décrire un mouvement. La position du chariot est *x*(*t*) = ${SAV.a}*t*² + ${SAV.b}*t* (*x* en m, *t* en s). La vitesse est la dérivée de la position.`],
      verifie: {
        label: ix("*v*(*t*) = ?"),
        ...VF([
          [`${2 * SAV.a}*t* + ${SAV.b}`, true, `Oui : la dérivée de ${SAV.a}*t*² est ${2 * SAV.a}*t* et celle de ${SAV.b}*t* est ${SAV.b}.`],
          [`${SAV.a}*t* + ${SAV.b}`, false, `Tu as dérivé ${SAV.a}*t*² en ${SAV.a}*t*. La dérivée de *t*² est 2*t* : celle de ${SAV.a}*t*² est ${2 * SAV.a}*t*.`, "Quelle est la dérivée de *t*² ?"],
          [`${SAV.a}*t*² + ${SAV.b}`, false, `Tu as dérivé ${SAV.b}*t* mais pas ${SAV.a}*t*². Chaque terme se dérive : celle de ${SAV.a}*t*² est ${2 * SAV.a}*t*.`, `Que devient ${SAV.a}*t*² quand on le dérive ?`],
        ]),
        apres: {
          get html() {
            return `<p><b>*v*(*t*) = ${2 * SAV.a}*t* + ${SAV.b}</b> : la vitesse est la dérivée de la position.</p>`
              + (ctx.juste("sav-test") === false ? "<p class=\"small\">Rappel : la dérivée de *t*² est 2*t*, celle de *t* est 1.</p>" : "");
          },
        },
      } },

    /* ===== 2. Le cadre (1 étape) ===== */
    { cle: "referentiel", beat: 2, scene: "mobile", set: PL({ n: 9, b2: 0, fin: 1, wag: 1, vue: "bus", bt: 0, tit: "Dans un bus qui freine", sub: "vu de l’intérieur du bus" }),
      seq: [{ p: { bt: 1 }, d: 1900, w: 300 }],
      text: ["Le plancher est lisse : la bille roule librement.", "Dans le bus, on la voit partir vers l’avant.", "On regarde la même scène depuis le trottoir."],
      pari: {
        label: "Vue du sol, la bille…",
        reveal: [{ p: { vue: "sol", bt: 0, sub: "vu du trottoir" }, d: 1 }, { p: { bt: 1 }, d: 2100 }],
        ...BET([
          ["garde sa vitesse", "Oui : aucune force horizontale n’agit sur elle, elle continue comme le palet.", 1],
          ["est poussée vers l’avant", "Tu cherches la force qui la pousse. Aucune force horizontale n’agit : vue du sol, elle garde sa vitesse."],
          ["s’arrête avec le bus", "Tu penses que le bus entraîne la bille. Le plancher est lisse : rien ne la retient, elle continue."],
        ]),
        apres: { html: "<p>Aucune force horizontale n’agit : vue du sol, la bille continue, comme le palet. Dans le bus, elle accélère sans force : la loi d’inertie n’y tient pas. Un référentiel où elle tient est [[galileen|galiléen]]. Pour un mouvement sur Terre, on choisit le référentiel terrestre, galiléen en bonne approximation.</p>" },
      } },

    /* ===== 3. Ce que fait une force (6 étapes) ===== */
    { cle: "vitesse", beat: 3, scene: "mobile", set: TB({ tit: "Le vecteur vitesse", sub: subTau, n: N_TABLE, cote: 1 }), sujet: "v₄ = M₃M₅/2τ",
      text: ["*v⃗*_{4} se construit avec les deux points qui encadrent M_{4}."],
      pari: {
        label: ix("*v*_{4} = ?"),
        reveal: [{ p: { vs: "4", vv: 0 }, d: 1 }, { p: { vv: 1 }, d: 900 }, { p: { lect: `*v*_{4} = ${v4S} ${sv(uv)}` }, d: 1 }],
        ...VF([
          [`${v4S} ${uv}`, true, `Oui : *v*_{4} = M_{3}M_{5}/2τ = ${fr(M3M5 / 100, 3)} m / ${fr(2 * TAU, 2)} s.`],
          [`${v4a} ${uv}`, false, "Tu as divisé par τ : de M_{3} à M_{5}, le palet met deux intervalles.", "Combien de temps le palet met-il pour aller de M_{3} à M_{5} ?"],
          [`${v4b} ${uv}`, false, "Tu as gardé la distance en centimètres. Convertis-la en mètres avant de diviser.", "Dans quelle unité faut-il la distance pour obtenir des m·s⁻¹ ?"],
        ]),
        apres: { tex: [[tx`\vec{v}=\dfrac{\mathrm{d}\overrightarrow{OG}}{\mathrm{d}t}`, "v⃗ = dOG⃗/dt"]], html: "<p>Le vecteur vitesse est tangent à la trajectoire, dans le sens du mouvement. G est le [[centreinertie|centre d’inertie]].</p>" },
      } },
    { cle: "pousse-pari", beat: 3, scene: "mobile", set: TB({ tit: "Une force dans le sens du mouvement", sub: subTau, ax: A_COTE, ts: 2, n: 2, F: 1 }),
      text: ["À partir de M_{2}, une force constante agit, toujours la même."],
      pari: {
        label: "Après M_{2}, les écarts…",
        reveal: [{ p: { n: 8 }, d: 2000 }, { p: { lect: `dès M₃M₄, chaque écart dépasse le précédent de ${incS} cm` }, d: 1 }, { p: { vs: "35", vv: 0 }, d: 1 }, { p: { vv: 1 }, d: 800 }, { p: { ds: "3", dv: 0 }, d: 1 }, { p: { dv: 1 }, d: 1000 }],
        ...BET([
          ["restent égaux, mais plus grands", "Tu penses qu’une force constante fixe une vitesse. Tant qu’elle agit, la vitesse change à chaque intervalle."],
          ["augmentent régulièrement", "Oui : la vitesse augmente de la même quantité à chaque intervalle.", 1],
          ["augmentent, puis redeviennent égaux", "Tu penses que la vitesse finit par se stabiliser. Tant que la force agit, elle continue de changer."],
        ]),
        apres: { tex: [[tx`\Delta\vec{v}=\vec{v}_5-\vec{v}_3`, "Δv⃗ = v⃗₅ − v⃗₃"]], html: "<p>Entre M_{3} et M_{5}, la vitesse a changé de Δ*v⃗*.</p>" },
      } },
    { cle: "cote-pari", beat: 3, scene: "mobile", set: TB({ tit: "Une force de côté", sub: subTau, ay: A_COTE, n: 1, F: 1 }),
      text: ["On lance le palet vers la droite. La force constante agit maintenant de côté.", "Entre deux instants, la vitesse change de Δ*v⃗*."],
      pari: {
        label: "Δ*v⃗* est dirigé…",
        reveal: [{ p: { n: 8 }, d: 1600 }, { p: { vs: "1357", vv: 0 }, d: 1 }, { p: { vv: 1 }, d: 800 }, { p: { ds: "135", dv: 0 }, d: 1 }, { p: { dv: 1 }, d: 900 }],
        ...BET([
          ["dans le sens du lancer", "C’était vrai quand la force poussait dans le sens du mouvement. Ici elle agit de côté : regarde où pointent les Δ*v⃗*."],
          ["dans le sens de la force", "Oui : la vitesse dans le sens du lancer ne change pas, seule la partie dans le sens de la force grandit.", 1],
          ["en biais, entre les deux", `Dans le sens du lancer, la vitesse reste ${v0S} ${uv} : rien ne l’augmente. Tout le changement suit la force.`],
        ]),
        apres: { html: "<p><b>Le changement de vitesse a le sens de la force, pas celui du mouvement.</b></p>" },
      } },
    { cle: "delta", beat: 3, scene: "mobile", set: TB({ tit: "Mesurer le changement", sub: subTau, ay: A_COTE, n: 8, vs: "35", vv: 1, ds: "3", dv: 1, lect: `‖Δ*v⃗*‖ = ${dvS} ${sv(uv)}` }), sujet: "a⃗ ≈ Δv⃗/Δt",
      text: ["Entre M_{3} et M_{5}, l’accélération moyenne vaut Δ*v⃗*/Δ*t*."],
      pari: {
        label: ix("*a* = ?"),
        reveal: [{ p: { ac: 1, ai: 4 }, d: 900 }, { p: { lect: `*a* = ${aS} ${sv(ua)}` }, d: 1 }],
        ...VF([
          [`${aS} ${ua}`, true, `Oui : *a* = Δ*v*/Δ*t* = ${dvS} ${uv} / ${fr(2 * TAU, 2)} s.`],
          [`${dvS} ${ua}`, false, "Tu as donné le changement de vitesse, pas l’accélération : divise Δ*v* par la durée Δ*t*.", "Quelle est l’unité d’une accélération ? Que manque-t-il à Δ*v* pour l’avoir ?"],
          [`${aFt} ${ua}`, false, "Tu as divisé par τ. Entre M_{3} et M_{5}, il s’écoule deux intervalles.", "Combien d’intervalles τ séparent M_{3} de M_{5} ?"],
        ]),
        apres: { tex: [[tx`\vec{a}\approx\dfrac{\Delta\vec{v}}{\Delta t}`, "a⃗ ≈ Δv⃗/Δt"]] },
      } },
    { cle: "frein", beat: 3, scene: "mobile", set: TB({ tit: "Une force opposée", sub: subTau, ax: -A_FREIN, n: 0, F: 1, v0a: 1 }),
      text: ["Une autre force constante agit dès M_{0}, opposée au mouvement."],
      pari: {
        label: "Après M_{0}, les écarts…",
        reveal: [{ p: { n: N_FREIN }, d: 2600 }, { p: { lect: `chaque écart est plus court de ${decS} cm` }, d: 1 }, { p: { vs: "13", vv: 0 }, d: 1 }, { p: { vv: 1 }, d: 700 }, { p: { ds: "1", dv: 0 }, d: 1 }, { p: { dv: 1 }, d: 900 }, { p: { ac: 1, ai: 2 }, d: 800 }],
        ...BET([
          ["diminuent régulièrement", "Oui : la vitesse baisse de la même quantité à chaque intervalle.", 1],
          ["restent égaux, puis tombent à zéro", "Tu penses que la vitesse reste la même jusqu’à l’arrêt. Une force opposée la fait baisser dès M_{0}."],
          ["restent égaux un moment, puis diminuent", "Tu penses que le palet garde un élan avant de ralentir. La force agit dès M_{0} : la vitesse baisse tout de suite."],
        ]),
        apres: { html: "<p>Force opposée au mouvement : Δ*v⃗* opposé à *v⃗*, la vitesse baisse de la même quantité à chaque intervalle.</p>" },
      } },
    { cle: "accel", beat: 3, scene: "mobile", set: TB({ tit: "Les coordonnées de *a⃗*", sub: "", ax: -A_FREIN, n: N_FREIN, rep: 1 }), sujet: "a_x = d²x/dt²",
      text: [`Le palet freiné, dans le repère (O, *i⃗*). Ici, *x*(*t*) = ${xcS} *t*² + ${v0S} *t* (SI).`],
      deriv: [
        { tex: tx`\vec{a}=\dfrac{\mathrm{d}\vec{v}}{\mathrm{d}t}`, alt: "a⃗ = dv⃗/dt", r: "la limite de Δ*v⃗*/Δ*t* quand Δ*t* devient de plus en plus petit" },
        { tex: tx`v_x=\dfrac{\mathrm{d}x}{\mathrm{d}t}\ ;\ a_x=\dfrac{\mathrm{d}v_x}{\mathrm{d}t}`, alt: "v_x = dx/dt ; a_x = dv_x/dt", r: "les coordonnées, dans un repère fixe" },
        { tex: tx`a_x=\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}\ ;\ [a]=\mathrm{m\cdot s^{-2}}`, alt: "a_x = d²x/dt² ; [a] = m·s⁻²", r: "des m·s⁻¹ par seconde" },
      ],
      pari: {
        label: ix("*a*_{x} = ?"),
        reveal: [{ p: { lect: `*a*_{x} = ${axS} ${sv(ua)}` }, d: 1 }],
        ...VF([
          [`${axS} ${ua}`, true, `Oui : *a*_{x} = d²*x*/d*t*² = 2 × (${xcS}) = ${axS} ${ua}.`],
          [`${xcS} ${ua}`, false, `Tu as pris le coefficient de *t*². Dérive deux fois : ${xcS} *t*² donne 2 × (${xcS}).`, "Que donne la dérivée seconde de *t*² ?"],
          [`${v0S} ${ua}`, false, "Tu as pris la vitesse initiale, le coefficient de *t*. Il disparaît à la seconde dérivée.", `Que devient ${v0S} *t* quand on le dérive deux fois ?`],
        ]),
      } },

    /* ===== 4. Le virage (3 étapes) ===== */
    { cle: "virage-pari", beat: 4, scene: "mobile", set: PI({ tit: "À vitesse constante dans le virage", sub: `R = ${rS} m · v = ${vVS} ${uv}`, s: S_AVANT_ARC }),
      text: ["La moto prend le virage. La valeur de sa vitesse ne change pas."],
      pari: {
        label: "Dans le virage, *a⃗*…",
        reveal: [{ p: { s: S_MILIEU_ARC }, d: 2000 }, { p: { base: 1, cen: 1 }, d: 500 }, { p: { acc: 1 }, d: 900 }, { p: { lect: `*a*_{N} = ${an20} ${sv(ua)}` }, d: 1 }],
        ...BET([
          ["est nulle", "Tu relies l’accélération à la valeur de la vitesse. La direction de *v⃗* change : *a⃗* = d*v⃗*/d*t* n’est pas nul."],
          ["est dirigée vers le centre", "Oui : *v⃗* tourne vers l’intérieur du virage, donc Δ*v⃗* et *a⃗* pointent vers le centre.", 1],
          ["est dirigée vers l’extérieur", "Tu penses à la sensation d’être poussé vers l’extérieur. La vitesse tourne vers l’intérieur : *a⃗* pointe vers le centre."],
        ]),
        apres: {
          tex: [[tx`a_T=\dfrac{\mathrm{d}v}{\mathrm{d}t}`, "a_T = dv/dt"], [tx`a_N=\dfrac{v^2}{\rho}`, "a_N = v²/ρ"]],
          html: "<p>Dans la [[freinet|base de Freinet]], *u⃗* est tangent et *n⃗* pointe vers le centre : *a⃗* = *a*_{T} *u⃗* + *a*_{N} *n⃗*. Ici la valeur de la vitesse est constante : *a*_{T} = 0. Le rayon de courbure ρ est celui du virage : ici ρ = *R*.</p>",
        },
      } },
    { cle: "an-calc", beat: 4, scene: "mobile", set: PI({ tit: "*a*_{N} et la vitesse", sub: `R = ${rS} m`, v: V_VIRAGE_2, s: S_MILIEU_ARC, base: 1, cen: 1 }), sujet: "a_N = v²/ρ",
      text: [`À ${vVS} ${uv}, *a*_{N} valait ${an20} ${ua}.`],
      pari: {
        label: ix(`À ${vV2S} ${uv}, *a*_{N} = ?`),
        reveal: [{ p: { acc: 1 }, d: 900 }, { p: { lect: `*a*_{N} = ${an10} ${sv(ua)}` }, d: 1 }],
        ...VF([
          [`${an10} ${ua}`, true, `Oui : *a*_{N} = *v*²/ρ = ${vV2S}² / ${rS} = ${an10} ${ua}.`],
          [`${anF} ${ua}`, false, "Tu as pris *a*_{N} proportionnelle à *v*. Elle dépend de *v*² : la moitié de la vitesse, le quart de *a*_{N}.", "Si *v* est divisée par 2, par combien *v*² est-elle divisée ?"],
          [`${an20} ${ua}`, false, "Tu as gardé la valeur de l’étape précédente : la vitesse a changé, *a*_{N} aussi.", "*a*_{N} dépend-elle de la vitesse ?"],
        ]),
        apres: { html: "<p>Les sujets de ce chapitre n’ont pas posé de virage ; la base de Freinet revient au bac avec les satellites, au chapitre suivant.</p>" },
      } },
    { cle: "nature", beat: 4, scene: "mobile", set: PI({ tit: "Le signe de *a⃗*·*v⃗*", sub: "", aT: AT_FREIN, s: S_MILIEU_ARC, base: 1, ctxt: `*a*_{T} = ${atS} ${sv(ua)}  ·  *a*_{N} = ${an20} ${sv(ua)}` }), sujet: "le signe de a⃗·v⃗",
      text: ["Le mouvement est accéléré si *a⃗*·*v⃗* > 0, retardé si *a⃗*·*v⃗* < 0."],
      pari: {
        label: "*a⃗*·*v⃗* est…",
        reveal: [{ p: { acc: 1, comp: 1 }, d: 900 }, { p: { lect: `‖*a⃗*‖ = ${nAS} ${sv(ua)} ; *a⃗*·*v⃗* = ${avS} m²·s^{−3}` }, d: 1 }],
        ...VF([
          ["négatif", true, `Oui : *a⃗*·*v⃗* = *a*_{T} × *v* = ${atS} × ${vVS} = ${avS} m²·s⁻³.`],
          ["positif", false, "Tu as pensé que la plus grande composante, *a*_{N}, décide du signe. Elle est perpendiculaire à *v⃗* : elle ne compte pas dans le produit.", "Que vaut le produit scalaire de deux vecteurs perpendiculaires ?"],
          ["nul", false, "Tu as pris *a⃗* perpendiculaire à *v⃗*, comme à vitesse constante. Ici la moto freine : *a*_{T} n’est pas nulle.", "La moto freine-t-elle ? Que vaut alors *a*_{T} ?"],
        ]),
        apres: { html: "<p>*n⃗* est perpendiculaire à *v⃗* : seule *a*_{T} compte dans *a⃗*·*v⃗*. Le mouvement est retardé.</p>" },
      } },

    /* ===== 5. La deuxième loi (4 étapes) ===== */
    { cle: "masse-pari", beat: 5, scene: "droite", set: DR({ jeu: "banc", tit: "Un mobile sur un banc sans frottement", sub: `*F* = ${fbS} N · *m* = {m} kg`, Fv: F_BANC, mv: M_BANC }), sujet: "à force égale, masse double, accélération moitié",
      text: ["On double la masse ; la force ne change pas."],
      pari: {
        label: "La nouvelle pente…",
        reveal: [{ p: { ga: A_BANC }, d: 1 }, { p: { mv: 2 * M_BANC }, d: 1000 }],
        ...BET([
          ["est multipliée par deux", "Tu penses qu’une masse plus grande accélère davantage. Elle résiste plus au changement : à force égale, la vitesse change moins vite."],
          ["est divisée par deux", "Oui : à force égale, une masse double change de vitesse deux fois moins vite.", 1],
          ["reste la même", "Tu penses que la masse n’agit pas. Avec la même force, un mobile plus massif change de vitesse moins vite."],
        ]),
        apres: { tex: [[tx`\sum\vec{F}_{\mathrm{ext}}=m\,\vec{a}_G=m\,\dfrac{\Delta\vec{V}_G}{\Delta t}`, "ΣF⃗ext = m·a⃗_G = m·ΔV⃗_G/Δt"]], html: "<p>*m* mesure l’inertie : la résistance à changer de vitesse.</p>" },
      } },
    { cle: "banc", beat: 5, scene: "droite", set: DR({ jeu: "banc", tit: "Change *F* et *m*", sub: "la pente de *v*(*t*) donne *a*", Fv: F_BANC, mv: M_BANC }), ctl: "Fm",
      need: () => !!(S.fmF && S.fmM), needLabel: "Bouge les deux curseurs d’abord", sujet: "ΣF = m·a : la pente de v(t)",
      text: ["La loi vaut pour le centre d’inertie, dans un référentiel galiléen.", { t: "À force double, accélération double ; à masse double, accélération moitié.", fort: true }] },
    { cle: "dimension", beat: 5, scene: "mobile", set: PL({ al: 0, sm: 1, x: 0.3, nom: "mobile", tit: "Les équations aux dimensions", sub: "" }), sujet: "[F] = M·L·T⁻²",
      text: ["Une équation aux dimensions écrit une grandeur avec les dimensions de base."],
      deriv: [
        { tex: tx`\mathrm{L}\ \text{longueur}\ ;\ \mathrm{T}\ \text{temps}\ ;\ \mathrm{M}\ \text{masse}`, alt: "L longueur ; T temps ; M masse", r: "les trois dimensions de base" },
        { tex: tx`[a]=\dfrac{[v]}{[t]}=\mathrm{L\cdot T^{-2}}`, alt: "[a] = [v]/[t] = L·T⁻²", r: "des m·s⁻¹ divisés par des s" },
        { tex: tx`\sum F=m\,a`, alt: "ΣF = m·a", r: "la deuxième loi, que tu viens de vérifier" },
      ],
      pari: {
        label: "[*F*] = ?",
        ...VF([
          ["M·L·T⁻²", true, "Oui : [*F*] = [*m*] [*a*] = M·L·T⁻². C’est la dimension du newton."],
          ["M·L·T⁻¹", false, "Tu as pris la dimension d’une quantité de mouvement. Une accélération est en L·T⁻² : [*F*] = M·L·T⁻².", "Quelle est la dimension de l’accélération ? Combien de T⁻¹ ?"],
          ["L·T⁻¹", false, "Tu as pris la dimension d’une vitesse, sans la masse : *F* = *m*·*a*, avec *a* en L·T⁻².", "Une vitesse est en L·T⁻¹ : et une accélération ? Que faut-il multiplier par *a* pour avoir *F* ?"],
        ]),
        apres: { tex: [[tx`\left[\dfrac{v^2}{\rho}\right]=\dfrac{(\mathrm{L\cdot T^{-1}})^2}{\mathrm{L}}=\mathrm{L\cdot T^{-2}}`, "[v²/ρ] = L·T⁻²"]], html: "<p>*a*_{N} est bien une accélération. Une relation est homogène si ses deux membres ont la même [[dimension|dimension]].</p>" },
      } },
    { cle: "rappel", beat: 5, scene: "mobile", set: PI({ tit: "Dans le virage", sub: `R = ${rS} m · v = ${vVS} ${uv}`, s: S_MILIEU_ARC, cen: 1 }), sujet: "ΣF⃗ a le sens de a⃗",
      text: ["Mi-parcours : une pause, puis un rappel."],
      verifie: {
        label: "Dans le virage à vitesse constante, Σ*F⃗* est…",
        reveal: [{ p: { sf: 1 }, d: 900 }],
        ...VF([
          ["dirigée vers le centre", true, "Oui : Σ*F⃗* = *m*·*a⃗* a le sens de *a⃗*, qui pointe vers le centre."],
          ["dirigée vers l’extérieur", false, "Tu penses à la sensation d’être poussé vers l’extérieur. Σ*F⃗* a le sens de *a⃗*, qui pointe vers le centre.", "Dans Σ*F⃗* = *m*·*a⃗*, quel est le sens de Σ*F⃗* par rapport à celui de *a⃗* ?"],
          ["dirigée dans le sens du mouvement", false, "Tu penses qu’il faut une force dans le sens du mouvement pour avancer. À vitesse constante, la force sert à tourner, pas à avancer.", "La valeur de la vitesse change-t-elle dans ce virage ?"],
        ]),
      } },

    /* ===== 6. La troisième loi (2 étapes) ===== */
    { cle: "cheval", beat: 6, scene: "mobile", tag: "Newton, 1687", set: PA({ dispo: "h", tit: "Newton, 1687", sub: "" }),
      text: ["Dans ses *Principia*, Newton prend un exemple : un cheval tire une pierre attachée à une corde."],
      pari: {
        label: "La pierre tire le cheval…",
        reveal: [{ p: { fba: 1 }, d: 800 }, { p: { sol: 1 }, d: 800 }],
        ...BET([
          ["pas du tout", "Tu penses que la corde ne fait que transmettre. Une corde tendue tire aux deux bouts : le cheval sent la pierre."],
          ["aussi fort", "Oui : les deux forces ont la même intensité, la même droite d’action et des sens opposés.", 1],
          ["moins fort", "Tu penses que sinon rien n’avancerait. Ces deux forces agissent sur deux corps différents : ce qui fait avancer le cheval est ailleurs."],
        ]),
        apres: {
          tex: [[tx`\vec{F}_{B\to A}=-\vec{F}_{A\to B}`, "F⃗_{B→A} = −F⃗_{A→B}"]],
          html: "<p>Newton : « le cheval sera également tiré en arrière vers la pierre ». Les deux forces agissent sur deux corps différents : elles ne s’annulent pas. Le cheval avance parce que le sol le pousse vers l’avant. Ce sont des [[reciproques|actions réciproques]].</p>",
        },
      } },
    { cle: "livre", beat: 6, scene: "mobile", set: PA({ dispo: "v", tit: "Une paire, ou un équilibre ?", sub: "" }), sujet: "la réciproque agit sur l’autre corps",
      text: ["*R⃗* : l’action de la table. Le livre est immobile : *P⃗* + *R⃗* = 0⃗."],
      pari: {
        label: "La force réciproque de *R⃗* est…",
        reveal: [{ p: { fab: 1 }, d: 900 }],
        ...VF([
          ["l’action du livre sur la table", true, "Oui : la réciproque de *R⃗* agit sur l’autre corps, la table."],
          ["le poids *P⃗*, action de la Terre sur le livre", false, "Tu as pris la force qui compense *R⃗*. *P⃗* et *R⃗* agissent sur le même corps : une réciproque agit sur l’autre.", "Sur quel corps agissent *P⃗* et *R⃗* ? Sur quel corps agit une réciproque ?"],
          ["l’action du livre sur la Terre", false, "Cette force est la réciproque de *P⃗*, pas de *R⃗*. La réciproque de *R⃗* vient de l’interaction entre le livre et la table.", "*R⃗* vient de la table : avec quel corps l’interaction a-t-elle lieu ?"],
        ]),
        apres: { html: "<p>*P⃗* et *R⃗* agissent toutes deux sur le livre, et se compensent seulement parce qu’il est immobile. Une paire réciproque agit sur deux corps.</p>" },
      } },

    /* ===== 7. La méthode (2 étapes) ===== */
    { cle: "horizontal", beat: 7, scene: "mobile", set: PL({ al: 0, sm: 1, x: 0.5, m: CAISSE.m, fv: CAISSE.f, Fv: CAISSE.F, P: 1, RN: 1, f: 1, F: 1, rep: 1, sens: "mont", xo: 0.07, nom: "caisse", tit: "Sur un plan horizontal", sub: `*m* = ${mcS} kg · *F* = ${FcS} N · *f* = ${fcS} N · *g* = ${fr(G, 0)} ${sv(ua)}` }), sujet: "la projection de la deuxième loi sur Ox",
      text: ["Une caisse est tirée sur le sol avec frottement."],
      deriv: [
        { tex: tx`\text{système : la caisse}`, alt: "système : la caisse", r: "on pose le système" },
        { tex: tx`\text{référentiel terrestre supposé galiléen}`, alt: "référentiel terrestre supposé galiléen", r: "la loi ne vaut que dans un référentiel galiléen" },
        { tex: tx`\vec{P}+\vec{R}_N+\vec{f}+\vec{F}=m\,\vec{a}_G`, alt: "P⃗ + R⃗_N + f⃗ + F⃗ = m·a⃗_G", r: "le bilan des forces" },
        { tex: tx`\text{sur }Oy\ :\ R_N-m\,g=0`, alt: "sur Oy : R_N − m·g = 0", r: "l’accélération sur Oy est nulle : la caisse reste sur le plan" },
      ],
      pari: {
        label: "Sur Ox : *a*_{x} = ?",
        ...VF([
          [`${acS} ${ua}`, true, `Oui : *a*_{x} = (*F* − *f*)/*m* = (${FcS} − ${fcS})/${mcS}.`],
          [`${acF1} ${ua}`, false, "Tu as ajouté le frottement. Il s’oppose au mouvement : sa coordonnée sur Ox est −*f*.", "*f⃗* s’oppose au mouvement : quel signe sur Ox ?"],
          [`${acF2} ${ua}`, false, "Tu as divisé par *m*·*g* au lieu de *m*. Dans Σ*F⃗* = *m*·*a⃗*, on divise par la masse.", "Par quoi divise-t-on la résultante des forces pour avoir *a⃗* ?"],
        ]),
        apres: {
          tex: [[tx`F-f=m\,a_x`, "F − f = m·a_x"], [tx`\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}=\dfrac{F-f}{m}`, "d²x/dt² = (F − f)/m"]],
          html: `<p>C’est l’équation différentielle du mouvement. Sur Oy, *R*_{N} = *m*·*g* = ${rnS} N : *R⃗*_{N} n’entre pas dans l’équation sur Ox.</p>`,
        },
      } },
    { cle: "coupe-pari", beat: 7, scene: "mobile", set: PL({ al: 0, sm: 1, m: CAISSE.m, fv: CAISSE.f, Fv: CAISSE.F, P: 1, RN: 1, f: 1, F: 1, sens: "mont", nom: "caisse", ch: 1, cn: 0, tit: "La force coupée", sub: `*m* = ${mcS} kg · *f* = ${fcS} N · τ = ${tcS} s` }),
      seq: [{ p: { F: 0 }, d: 600, w: 500 }],
      text: [`La caisse est lancée à ${v0cS} ${uv}. À *t* = 0, la force *F⃗* disparaît.`, `On marque sa position toutes les ${tcS} s.`],
      pari: {
        label: "Sans *F⃗*, la caisse…",
        reveal: [{ p: { cn: N_COUPE }, d: 3400 }, { p: { lect: `*a*_{x} = ${acoS} ${sv(ua)}` }, d: 1 }],
        ...BET([
          ["s’arrête aussitôt", "Tu penses que le mouvement s’arrête avec la force. La vitesse change progressivement : *f⃗* la fait baisser, elle ne l’annule pas d’un coup."],
          ["ralentit régulièrement", "Oui : *f⃗* reste, et la vitesse baisse de la même quantité à chaque intervalle.", 1],
          ["garde sa vitesse un moment", "Tu penses que la caisse garde un élan. *f⃗* agit déjà : la vitesse baisse dès l’instant où *F⃗* disparaît."],
        ]),
        apres: { tex: [[tx`a_x=-\dfrac{f}{m}`, "a_x = −f/m"]], html: `<p>Il reste *P⃗*, *R⃗*_{N} et *f⃗* : *a*_{x} = ${acoS} ${ua}. La caisse s’arrête après ${taS} s et ${daS} m.</p>` },
      } },

    /* ===== 8. Le plan incliné (7 étapes) ===== */
    { cle: "composante", beat: 8, scene: "mobile", set: PL({ al: PLAN.al, sm: -1, x: 0.5, m: PLAN.m, P: 1, rep: 1, sens: "desc", xo: 0.98, tit: "Le poids sur un plan incliné", sub: "α = {al}°" }), sujet: "P_x = m·g·sin α",
      text: ["Un solide est posé sur un plan incliné d’un angle α. Seul le poids *P⃗* est dessiné.", "On cherche sa coordonnée le long du plan, sur l’axe Ox."],
      pari: {
        label: "La coordonnée de *P⃗* sur Ox vaut…",
        reveal: [{ p: { comp: 1 }, d: 700 }, { p: { al: 0 }, d: 1300 }, { p: { al: 90 }, d: 1700 }, { p: { al: PLAN.al }, d: 1300 }],
        ...VF([
          ["*m*·*g*·sin *α*", true, "Oui : à α = 0° le poids ne tire pas le long du plan, à 90° il tire tout. C’est sin α."],
          ["*m*·*g*·cos *α*", false, "Tu as pris la composante perpendiculaire au plan. Le long du plan, c’est *m*·*g*·sin *α*.", "À α = 0, le poids ne tire pas le long du plan : quelle fonction s’annule en 0 ?"],
          ["*m*·*g*", false, "Tu as pris le poids entier, comme si le plan était vertical. Il faut sa projection sur Ox.", `À ${alS}°, tout le poids tire-t-il le long du plan ?`],
        ]),
        apres: { tex: [[tx`P_x=m\,g\sin\alpha`, "P_x = m·g·sin α"], [tx`P_y=-m\,g\cos\alpha`, "P_y = −m·g·cos α"]] },
      } },
    { cle: "plan-ed", beat: 8, scene: "mobile", set: PL({ al: PLAN.al, sm: -1, x: 0.45, m: PLAN.m, fv: PLAN.f, P: 1, RN: 1, f: 1, rep: 1, sens: "desc", xo: 0.97, tit: "L’équation du mouvement", sub: `*m* = ${mpS} kg · α = ${alS}° · *f* = ${fpS} N · *g* = ${fr(G, 0)} ${sv(ua)}` }), sujet: "la projection sur Ox : m·g·sin α − f = m·a_x",
      text: ["Le solide descend, freiné par un frottement constant.", "Écris la deuxième loi, puis projette-la sur Ox."],
      deriv: [
        { tex: tx`\text{système : le solide}`, alt: "système : le solide", r: "on pose le système" },
        { tex: tx`\text{référentiel terrestre supposé galiléen}`, alt: "référentiel terrestre supposé galiléen", r: "la loi ne vaut que dans un référentiel galiléen" },
        { tex: tx`\vec{P}+\vec{R}_N+\vec{f}=m\,\vec{a}_G`, alt: "P⃗ + R⃗_N + f⃗ = m·a⃗_G", r: "le bilan des forces" },
      ],
      pari: {
        label: "Sur Ox :",
        ...VF([
          ["*m*·*g*·sin *α* − *f* = *m*·*a*_{x}", true, "Oui : *R⃗*_{N} est perpendiculaire à Ox, *f⃗* remonte la pente."],
          ["*m*·*g*·sin *α* + *f* = *m*·*a*_{x}", false, "Tu as compté le frottement dans le sens de la descente. Il s’oppose au mouvement : sa coordonnée est −*f*.", "Sur Ox orienté vers le bas, *f⃗* remonte : quel signe ?"],
          ["*m*·*g*·cos *α* + *f* = *m*·*a*_{x}", false, "*m*·*g*·cos *α* est la composante perpendiculaire au plan : le long du plan, c’est *m*·*g*·sin *α*. Et *f⃗* remonte la pente : sa coordonnée est −*f*.", "À α = 0, le poids ne tire pas le long du plan : quelle fonction s’annule en 0 ?"],
        ]),
        apres: {
          tex: [[tx`\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}=`, "d²x/dt² ="], [tx`g\sin\alpha-\dfrac{f}{m}`, "g·sin α − f/m"]],
          html: `<p>Même équation pour la vitesse : d*v*_{G}/d*t* = *g*·sin *α* − *f*/*m*. Ici *a*_{x} = ${gsS} − ${fmS} = ${apS} ${ua}, constante : le mouvement est rectiligne uniformément varié.</p>`,
        },
      } },
    { cle: "normale", beat: 8, scene: "mobile", set: PL({ al: PLAN.al, sm: -1, x: 0.5, m: PLAN.m, fv: PLAN.f, P: 1, RN: 1, f: 1, tit: "La réaction du plan", sub: `*m* = ${mpS} kg · α = ${alS}° · *f* = ${fpS} N · *g* = ${fr(G, 0)} ${sv(ua)}` }), sujet: "R_N = m·g·cos α",
      text: ["Sur Oy, *a*_{y} = 0 : le solide reste sur le plan."],
      pari: {
        label: ix("*R*_{N} = ?"),
        ...VF([
          [`${rnpS} N`, true, `Oui : sur Oy, *R*_{N} − *m*·*g*·cos *α* = 0, donc *R*_{N} = ${mpS} × ${fr(G, 0)} × cos ${alS}° = ${rnpS} N.`],
          [`${mgS} N`, false, "Tu as pris *R*_{N} égale au poids. C’est vrai sur un plan horizontal ; ici *R*_{N} compense seulement la composante perpendiculaire.", `À ${alS}°, le poids est-il perpendiculaire au plan ?`],
          [`${pxS} N`, false, "Tu as pris la composante le long du plan, en sin α. *R*_{N} compense la composante perpendiculaire, en cos α.", "Quelle composante du poids est perpendiculaire au plan ?"],
        ]),
        apres: { tex: [[tx`R_N=m\,g\cos\alpha`, "R_N = m·g·cos α"]], html: `<p>*R*_{N} = ${rnpS} N, et non ${mgS} N.</p>` },
      } },
    { cle: "reaction", beat: 8, scene: "mobile", set: PL({ al: PLAN.al, sm: -1, x: 0.5, m: PLAN.m, fv: PLAN.f, RN: 1, f: 1, tit: "L’action du plan", sub: `*R*_{N} = ${rnpS} N · *f* = ${fpS} N` }), sujet: "R = √(R_N² + f²)",
      text: ["*R⃗*, l’action du plan, est la somme *R⃗* = *R⃗*_{N} + *f⃗*.", "Les sujets demandent son intensité *R*."],
      pari: {
        label: ix("*R* = ?"),
        reveal: [{ p: { R: 1 }, d: 900 }],
        ...VF([
          [`${rpS} N`, true, `Oui : *R*_{N} et *f* sont perpendiculaires, donc *R* = √(${rnpS}² + ${fpS}²) = ${rpS} N.`],
          [`${rpF1} N`, false, "Tu as additionné les deux intensités. *R*_{N} et *f* sont perpendiculaires : on additionne des vecteurs, avec le théorème de Pythagore.", "*R⃗*_{N} et *f⃗* ont-elles la même direction ?"],
          [`${mgS} N`, false, `Tu as pris l’action du plan égale au poids *m*·*g*. Ici le solide accélère (*a* = ${apS} ${ua}) : *P⃗* + *R⃗* = *m*·*a⃗* ≠ 0⃗, donc *R⃗* ne compense pas le poids.`, "Le solide est-il en mouvement uniforme ?"],
        ]),
        apres: { tex: [[tx`R=\sqrt{R_N^2+f^2}`, "R = √(R_N² + f²)"]], html: `<p>*R* = ${rpS} N : on additionne des vecteurs, pas des nombres.</p>` },
      } },
    { cle: "horaire-x", beat: 8, scene: "mobile", set: PL({ al: PLAN.al, sm: -1, x: 0.72, rep: 1, sens: "desc", xo: 0.72, tit: "Où et quand", sub: `*a*_{x} = ${apS} ${sv(ua)}` }), sujet: "x(t) depuis le repos",
      text: ["Le solide part du repos en O, à *t* = 0.", "*x* est la fonction dont la dérivée vaut *v*_{G}, et *x*(0) = 0."],
      deriv: [
        { tex: tx`v_G(t)=b\,t+c\ ;\ b=a_x=${TN(A_PLAN, 1)}\ \mathrm{m\cdot s^{-2}}\ ;\ c=v_0=0`, alt: `v_G(t) = b·t + c, avec b = a_x = ${apS} ${ua} et c = v₀ = 0`, r: "la fonction dont la dérivée vaut l’accélération ; c’est la forme que demande le sujet 2017 N, question 1.2" },
      ],
      pari: {
        label: ix("*x*(*t*) = ?"),
        ...VF([
          [`${xcpS}·*t*²`, true, `Oui : la dérivée de ${xcpS}·*t*² est ${apS}·*t* = *v*_{G}, et *x*(0) = 0.`],
          [`${apS}·*t*²`, false, `Tu as oublié le ½ : la dérivée de ${apS}·*t*² vaut ${fr(2 * A_PLAN, 1)}·*t*, pas ${apS}·*t*.`, `Dérive ta proposition : retrouves-tu *v*_{G} = ${apS}·*t* ?`],
          [`${apS}·*t*`, false, `Tu as écrit la vitesse *v*_{G} = ${apS}·*t*, pas la position : la dérivée de ${apS}·*t* est constante, ${apS}.`, `Quelle fonction a pour dérivée ${apS}·*t* ?`],
        ]),
        apres: { tex: [[tx`x=${TN(X_COEF_PLAN, 1)}\,t^2`, `x = ${xcpS}·t²`]] },
      } },
    { cle: "horaire", beat: 8, scene: "mobile", set: PL({ al: PLAN.al, sm: -1, x: 0.15, dist: `${dhS} m`, tit: "Quand ?", sub: `*x* = ${xcpS}·*t*²` }), sujet: "t à partir de x = ½·a·t²",
      text: [`Combien de temps pour parcourir ${dhS} m ?`],
      pari: {
        label: "Durée ?",
        ...VF([
          [`${thS} s`, true, `Oui : *t*² = ${dhS}/${xcpS} = ${th2} s², donc *t* = ${thS} s.`],
          [`${th2} s`, false, "Tu as donné *t*², pas *t* : prends la racine carrée.", "*t*² est-il une durée ?"],
          [`${thd} s`, false, `Tu as résolu *a*·*t*² = ${dhS}. Le coefficient de *t*² est *a*/2 = ${xcpS}, pas *a* = ${apS}.`, `Quel est le coefficient de *t*² dans *x* = ${xcpS}·*t*² ?`],
        ]),
        apres: { html: `<p>${xcpS}·*t*² = ${dhS}, *t*² = ${th2} s², *t* = ${thS} s ; *v* = ${apS} × ${thS} = ${vhS} ${uv}.</p>` },
      } },
    { cle: "pente-t2", beat: 8, scene: "droite", set: DR({ jeu: "xt2", tit: "Un autre solide", sub: "*x* en fonction de *t*²", line: 1, pt: 0, tri: 0 }), sujet: "la pente de x = f(t²) vaut a/2",
      text: ["Un autre solide part du repos en O. On a tracé *x* en fonction de *t*²."],
      pari: {
        label: ix("*a*_{x} = ?"),
        reveal: [{ p: { pt: 1 }, d: 700 }, { p: { tri: 1 }, d: 800 }, { p: { lect: `pente = ${pt2S} ${sv(ua)}` }, d: 1 }],
        ...VF([
          [`${a2S} ${ua}`, true, `Oui : *x* = ½·*a*_{x}·*t*², la pente vaut *a*_{x}/2 = ${pt2S} ${ua}.`],
          [`${pt2S} ${ua}`, false, "C’est la pente. Mais *x* = ½·*a*_{x}·*t*² : la pente vaut *a*_{x}/2.", `Plus haut, *x* = ${xcpS}·*t*² pour *a*_{x} = ${apS} : quel lien entre le coefficient de *t*² et *a*_{x} ?`],
          [`${a2F} ${ua}`, false, "Tu as divisé la pente par 2 ; il fallait la doubler.", `Dans *x* = ½·*a*_{x}·*t*², que vaut le coefficient de *t*² ?`],
        ]),
        apres: { html: "<p><b>Sur *x* = f(*t*²), la pente vaut *a*/2 : double-la.</b></p>" },
      } },

    /* ===== 9. Retour à l'énigme (1 étape) ===== */
    { cle: "retour", beat: 9, scene: "mobile", set: TB({ tit: "Le palet de l’énigme", sub: `${subTau} · aucune force horizontale`, n: 0 }),
      seq: [{ p: { n: N_TABLE }, d: 2600, w: 300 }, { p: { lect: "*a⃗* = 0⃗" }, d: 1 }],
      text: ["Le palet du début revient, sans force horizontale : ses écarts restent égaux, donc *a⃗* = 0⃗.", "Une force ajoute à la vitesse, à chaque instant, un Δ*v⃗* dans son sens à elle. Sans force horizontale, rien ne change, et le palet continue.", { t: "Une force ne fait pas avancer : elle change la vitesse.", fort: true }] },

    /* ===== 10. Au bac (6 étapes) ===== */
    { cle: "bac", beat: 10, scene: "mobile", set: PL({ al: S24.al, sm: 1, x: 0.22, m: S24.m, sujet: "24r", sens: "desc", nom: "(S)", tit: "Sujet 2024 R, Ex. 5, partie 1", sub: `α = ${al24}° · *m* = ${fr(S24.m * 1000, 0)} g · *g* = ${fr(G, 0)} ${sv(ua)}` }), sujet: "le premier geste : définir le système et le référentiel",
      text: [`Question 1-1 (${b24[0]} pt) : « En appliquant la deuxième loi de Newton, montrer que l’expression de l’accélération *a*_{x1} du mouvement de *G* s’écrit : »`],
      tex: [[tx`a_{x1}=g.\sin\alpha-\dfrac{f}{m}`, "a_x1 = g.sinα − f/m"]],
      pari: {
        label: "Premier geste ?",
        reveal: [{ p: { P: 1, RN: 1, f: 1, fv: S24.f }, d: 900 }],
        ...VF([
          ["définir le système et le référentiel", true, "Oui : sans système ni référentiel, la deuxième loi ne s’applique à rien. Le bilan des forces suit."],
          ["lire la pente de la figure 2", false, "Tu commences par la figure. Elle sert à la question 1-2-1 ; la question 1-1 se traite avec la deuxième loi.", "1-1 demande de montrer l’expression : la figure sert à 1-2-1."],
          ["écrire *a*_{x1} = *g*·sin *α* − *f*/*m*", false, "Tu pars du résultat à montrer. Il faut l’établir à partir de la deuxième loi, pas le recopier.", "Le résultat est donné : il faut l’établir, pas s’en servir."],
        ]),
      } },
    { cle: "bac-ed", beat: 10, scene: "mobile", set: PL({ al: S24.al, sm: 1, x: 0.45, m: S24.m, fv: S24.f, P: 1, RN: 1, f: 1, rep: 1, sens: "desc", xo: 0.97, sujet: "24r", nom: "(S)", tit: "Sujet 2024 R, Ex. 5, 1-1", sub: `rédaction · ${b24[0]} pt` }),
      text: ["La rédaction de 1-1, ligne par ligne."],
      deriv: [
        { tex: tx`\text{système : le solide }(S)`, alt: "système : le solide (S)", r: "on pose le système" },
        { tex: tx`\text{référentiel terrestre supposé galiléen}`, alt: "référentiel terrestre supposé galiléen", r: "on commence par poser le cadre" },
        { tex: tx`\vec{P}+\vec{R}_N+\vec{f}=m\,\vec{a}_G`, alt: "P⃗ + R⃗_N + f⃗ = m·a⃗_G", r: "le frottement : même direction que le mouvement, sens opposé, intensité constante f" },
        { tex: tx`\text{sur }(A,\vec{i}_1)\ :\ m\,g\sin\alpha+0-f=m\,a_{x1}`, alt: "sur (A, i⃗₁) : m·g·sin α + 0 − f = m·a_x1", r: "l’axe est orienté vers B ; la composante normale est perpendiculaire à l’axe" },
        { tex: tx`a_{x1}=g\sin\alpha-\dfrac{f}{m}`, alt: "a_x1 = g·sin α − f/m", r: "on divise par m : c’est l’expression demandée" },
      ] },
    { cle: "bac-a", beat: 10, scene: "droite", set: DR({ jeu: "bac24", tit: "Sujet 2024 R, figure 2", sub: `*V*_{x} en fonction de *t* · *g* = ${fr(G, 0)} ${sv(ua)}`, line: 1, pt: 0, tri: 0 }), sujet: "lire a_x1 sur v(t) quand v₀ ≠ 0",
      text: [`Question 1-2-1 (${b24[1]} pt) : « Déterminer graphiquement la valeur de l’accélération *a*_{x1} de *G*. »`],
      pari: {
        label: ix("*a*_{x1} ≈ ?"),
        reveal: [{ p: { pt: 1 }, d: 700 }, { p: { tri: 1 }, d: 800 }],
        ...VF([
          [`≈ ${a24r} ${ua}`, true, `Oui : une lecture entre ${fr(S24.vLuMin, 2)} et ${fr(S24.vLuMax, 2)} ${uv} à ${tl24} s donne ${fr(S24.aMin, 2)} à ${fr(S24.aMax, 2)} ${ua} : c’est juste.`],
          [`≈ ${a24b} ${ua}`, false, `Tu as divisé *V* par la durée en partant de l’origine. La droite ne part pas de 0 : à *t* = 0, *V*_{x} vaut déjà ${v24} ${uv}.`, "À t = 0, la droite passe-t-elle par l’origine ?"],
          [`≈ ${a24c} ${ua}`, false, "Tu as pris la variation de *V*_{x} sans diviser par la durée. *a* est une variation de *V*_{x} par seconde.", "Quelle est l’unité de *a* ? Que manque-t-il à Δ*V* ?"],
        ]),
        apres: {
          tex: [
            [tx`a_{x1}\approx\dfrac{${TN(S24.vLu, 2)}-${TN(S24.v0, 2)}}{${TN(S24.tLu, 1)}-0}=${TN(S24.a, 2)}\ \mathrm{m\cdot s^{-2}}`, `a_x1 ≈ (${vl24} − ${v24})/(${tl24} − 0) = ${a24} ${ua}`],
            [tx`f=m\,(g\sin\alpha-a_{x1})`, "f = m·(g·sin α − a_x1)"],
            [tx`=${TN(S24.m, 3)}\times(${TN(S24.gsin, 2)}-${TN(S24.a, 2)})=${TN(S24.f, 2)}\ \mathrm{N}`, `= ${m24} × (${g24} − ${a24}) = ${f24} N`],
            [tx`V_B=V_A+a_{x1}\,t_{AB}`, "V_B = V_A + a_x1·t_AB"],
            [tx`=${TN(S24.v0, 2)}+${TN(S24.a, 2)}\times${TN(S24.tAB, 1)}=${TN(S24.vB, 2)}\ \mathrm{m\cdot s^{-1}}`, `= ${v24} + ${a24} × ${tAB24} = ${vB24} ${uv}`],
          ],
          html: `<p>Les deux questions suivantes se rédigent avec ce résultat : 1-2-2 (${b24[2]} pt), « Déduire l’intensité *f*. », puis 1-3 (${b24[3]} pt), la vitesse en B. L’expression littérale vient avant le nombre.</p>`,
        },
      } },
    { cle: "bac2-ed", beat: 10, scene: "mobile", set: PL({ al: S22.al, sm: 1, x: 0.45, m: S22.m, fv: S22.f, Fv: S22.F, P: 1, RN: 1, f: 1, F: 1, rep: 1, sens: "mont", xo: 0.04, sujet: "22r", nom: "(S)", tit: "Sujet 2022 R, Ex. 4, partie 1", sub: `α = ${al22}° · *m* = ${fr(S22.m, 0)} kg · *f* = ${fr(S22.f, 0)} N · *g* = ${fr(G, 0)} ${sv(ua)}` }), sujet: "R⃗_N est perpendiculaire à l’axe : absent de la projection",
      text: [`Question 1.1 (${b22[0]} pt) : « Montrer que l’équation différentielle du mouvement s’écrit ainsi : »`],
      tex: [[tx`\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}=`, "d²x/dt² ="], [tx`\dfrac{F-f}{m}-g\sin\alpha`, "(F − f)/m − g·sin α"]],
      deriv: [
        { tex: tx`\text{système : le solide }(S)`, alt: "système : le solide (S)", r: "on pose le système" },
        { tex: tx`\text{référentiel terrestre supposé galiléen}`, alt: "référentiel terrestre supposé galiléen", r: "le cadre de la loi" },
        { tex: tx`\vec{P}+\vec{R}_N+\vec{f}+\vec{F}=m\,\vec{a}_G`, alt: "P⃗ + R⃗_N + f⃗ + F⃗ = m·a⃗_G", r: "le bilan des forces" },
      ],
      pari: {
        label: "Dans l’équation de 1.1, *R⃗*_{N} n’apparaît pas, car…",
        ...VF([
          ["*R⃗*_{N} est perpendiculaire à (O, *i⃗*)", true, "Oui : sa coordonnée sur (O, *i⃗*) est nulle, elle n’entre pas dans la projection."],
          ["*R⃗*_{N} compense le poids *P⃗*", false, "Tu penses que *R⃗*_{N} est toujours égale au poids. Sur un plan incliné, elle compense seulement la composante perpendiculaire de *P⃗*.", "*R⃗*_{N} est-elle opposée à *P⃗*, ou perpendiculaire au plan ?"],
          ["*R⃗*_{N} compense la force *F⃗*", false, "Tu penses que *R⃗*_{N} équilibre la force motrice. *F⃗* agit le long du plan, *R⃗*_{N} perpendiculairement : elles ne se compensent pas.", "*F⃗* et *R⃗*_{N} ont-elles la même direction ?"],
        ]),
        apres: {
          tex: [[tx`\text{sur }(O,\vec{i})\ :\ F-f-m\,g\sin\alpha+0=m\,\dfrac{\mathrm{d}^2x}{\mathrm{d}t^2}`, "sur (O, i⃗) : F − f − m·g·sin α + 0 = m·d²x/dt²"]],
          html: "<p>*P⃗* descend, l’axe monte : *P*_{x} est négative. On divise par *m* pour retrouver l’équation de 1.1.</p>",
        },
      } },
    { cle: "bac2-a", beat: 10, scene: "droite", set: DR({ jeu: "bac22", tit: "Sujet 2022 R, figure 2", sub: `*x* en fonction de *t*² · *g* = ${fr(G, 0)} ${sv(ua)}`, line: 1, pt: 0, tri: 0 }), sujet: "a lue sur x = f(t²)",
      text: [`Question 1.2.1 (${b22[1]} pt) : « En exploitant la courbe de la figure 2, déterminer l’accélération *a*_{1x} du centre d’inertie *G*. »`],
      pari: {
        label: ix("*a*_{1x} = ?"),
        reveal: [{ p: { pt: 1 }, d: 800 }],
        ...VF([
          [`${a1S} ${ua}`, true, `Oui : *x* = ½·*a*_{1x}·*t*², la pente vaut *a*_{1x}/2 = ${pente22}, donc *a*_{1x} = ${a1S} ${ua}.`],
          [`${pente22} ${ua}`, false, "C’est la pente. Mais *x* = ½·*a*·*t*² : la pente de *x* en fonction de *t*² vaut *a*/2.", "Quel lien entre la pente de x = f(t²) et a ?"],
          [`${demi22} ${ua}`, false, "Tu as divisé la pente par 2 ; il fallait la doubler.", "Dans x = ½·a·t², que vaut le coefficient de t² ?"],
        ]),
        apres: {
          tex: [
            [tx`F=m\,(a_{1x}+g\sin\alpha)+f`, "F = m·(a_1x + g·sin α) + f"],
            [tx`=${TN(S22.m, 0)}\times(${TN(S22.a1, 0)}+${TN(S22.gsin, 3)})+${TN(S22.f, 0)}=${TN(S22.F, 1)}\ \mathrm{N}`, `= ${fr(S22.m, 0)} × (${a1S} + ${g22}) + ${fr(S22.f, 0)} = ${F22} N`],
            [tx`t_A^2=\dfrac{2\,OA}{a_{1x}}=${TN(S22.tA ** 2, 0)}\ \mathrm{s^2}`, `t_A² = 2·OA/a_1x = ${fr(S22.tA ** 2, 0)} s²`],
            [tx`V_A=a_{1x}\,t_A=${TN(S22.VA, 0)}\ \mathrm{m\cdot s^{-1}}`, `V_A = a_1x·t_A = ${VA22} ${uv}`],
          ],
          html: `<p>1.2.2 (${b22[2]} pt) et 1.2.3 (${b22[3]} pt) se rédigent avec ce résultat : la force, puis la vitesse en A.</p>`,
        },
      } },
    { cle: "bac2-b", beat: 10, scene: "mobile", set: PL({ al: S22.al, sm: 1, x: 0.04 + (S22.OA + S22.AB / 2) * (0.84 / (S22.OA + S22.AB)), m: S22.m, fv: S22.f, P: 1, RN: 1, f: 1, F: 0, rep: 1, sens: "mont", xo: 0.04, sujet: "22r", nom: "(S)", tit: "Sujet 2022 R, Ex. 4, 2.1", sub: `α = ${al22}° · *m* = ${fr(S22.m, 0)} kg · *f* = ${fr(S22.f, 0)} N · *g* = ${fr(G, 0)} ${sv(ua)}` }), sujet: "a_2x sans la force motrice",
      text: ["On élimine la force motrice *F⃗* quand *G* passe en A : sur la portion AB, elle n’agit plus.", `Question 2.1 (${b22[4]} pt) : « Déterminer l’accélération *a*_{2x} de *G* sur la portion AB. »`],
      pari: {
        label: ix("*a*_{2x} = ?"),
        ...VF([
          [`${a2x} ${ua}`, true, `Oui : *f⃗* et *P⃗* freinent la montée : *a*_{2x} = −(*f*/*m* + *g*·sin *α*) = ${a2x} ${ua}.`],
          [`${a2xF} ${ua}`, false, "Tu as oublié le frottement : *f⃗* agit toujours sur AB, seule *F⃗* a disparu.", "*f⃗* agit toujours sur AB."],
          [`0 ${ua}`, false, "Tu penses que, sans force motrice, plus rien n’agit. *P⃗* et *f⃗* restent : refais le bilan.", "*F⃗* partie, *P⃗* et *f⃗* restent : refais le bilan."],
        ]),
        apres: {
          tex: [
            [tx`a_{2x}=-\left(\dfrac{f}{m}+g\sin\alpha\right)`, "a_2x = −(f/m + g·sin α)"],
            [tx`=-(${TN(S22.f / S22.m, 1)}+${TN(S22.gsin, 3)})=${TN(S22.a2, 1)}\ \mathrm{m\cdot s^{-2}}`, `= −(${fr(S22.f / S22.m, 1)} + ${g22}) = ${a2x} ${ua}`],
            [tx`v^2-V_A^2=2\,a_{2x}\,x`, "v² − V_A² = 2·a_2x·x"],
          ],
          html: `<p>2.2 (${b22[5]} pt) : « Sachant que la vitesse de *G* s’annule au point B, trouver la distance AB. » Par le temps : *t*_{B} = *V*_{A}/${fr(-S22.a2, 1)} = ${tB22} s, AB = ½ × ${VA22} × ${tB22} = ${AB22} m.</p><p>Sans la durée, on élimine *t* entre *v* = *a*_{2x}·*t* + *V*_{A} et *x* = ½·*a*_{2x}·*t*² + *V*_{A}·*t*. En B, *v* = 0 : AB = *V*_{A}²/(2 × ${fr(-S22.a2, 1)}) = ${AB22} m. Cette relation est étudiée au chapitre suivant.</p>`,
        },
      } },
    { cle: "bac-redige", beat: 10, scene: "mobile", set: PL({ al: 0, sm: 1, x: 0.4, m: S11.m, fv: S11.f, f: 0, sens: "mont", sujet: "11n", nom: "(S)", tit: "Sujet 2011 N, 2-2", sub: `*m* = ${fr(S11.m, 0)} kg · BC = *L* = ${fr(S11.L, 0)} m` }), sujet: "rédiger le calcul d’une force de frottement sans la durée",
      text: [`Bac PC 2011, session normale, une question neuve. Un skieur, solide (S) de centre d’inertie G, *m* = ${fr(S11.m, 0)} kg, glisse à l’horizontale de B à C ; le frottement *f⃗* est constant et BC = *L* = ${fr(S11.L, 0)} m. On a trouvé *v*_{B} ≈ ${fr(S11.vB, 0)} ${uv}.`,
        `« Trouver l’expression de l’intensité f de la force de frottement en fonction de m, L, v_{B} et v_{C} vitesse de G au point C, puis calculer f. On donne : v_{C} = ${fr(S11.vC, 0)} m.s^{−1}. »`],
      redige: { sur: 1, consigne: "Prends une feuille. Écris ta réponse comme au bac : l’expression littérale d’abord, puis la valeur. Ensuite, on compare.",
        indices: ["Le poids et la réaction normale sont verticaux. Que donne la deuxième loi sur l’axe horizontal ?", "La durée n’est pas donnée : élimine *t* entre *v*(*t*) et *x*(*t*) pour relier *v*_{B}, *v*_{C}, *a* et *L*."],
        lignes: [
          { t: "J’ai projeté la deuxième loi sur l’axe du mouvement : −*f*~=~*m*·*a*.", p: 0.25 },
          { t: "J’ai écrit la relation sans la durée : *v*_{C}²~−~*v*_{B}²~=~2·*a*·*L*.", p: 0.25 },
          { t: "J’ai l’expression littérale : *f*~=~*m*·(*v*_{B}²~−~*v*_{C}²)/(2·*L*).", p: 0.25 },
          { t: `J’ai la valeur avec son unité : *f*~≈~${fr(S11.f, 0)}~N.`, p: 0.25 },
        ],
        note: "Le sujet compte 1 point pour cette question. Le partage ligne par ligne est le nôtre. Le théorème de l’énergie cinétique entre B et C convient aussi : il vaut les deux premières lignes." } },

    /* ===== 11. Bilan (5 étapes) ===== */
    { cle: "q1", beat: 11, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "le signe de P_x sur un axe montant",
      text: ["Une copie : voici sa phrase.", { t: "Que penses-tu de cette copie ?", fort: true }],
      verifie: {
        ...VF([
          ["le signe : *P*_{x} = −*m*·*g*·sin *α*", true, "Oui : *P⃗* descend, l’axe monte, la coordonnée est négative."],
          ["la fonction : *P*_{x} = *m*·*g*·cos *α*", false, "Le long du plan, c’est bien sin α : la fonction est juste. C’est le signe qui change sur un axe montant.", "À α = 0, le poids tire-t-il le long du plan ?"],
          ["aucune erreur : *P*_{x} vaut toujours *m*·*g*·sin *α*", false, "Le signe dépend du sens de l’axe. Sur un axe qui monte, *P⃗* descend : sa coordonnée est négative.", "*P⃗* et l’axe ont-ils le même sens ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q2", beat: 11, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "la pente de x = f(t²)",
      text: ["Une copie : voici sa phrase.", { t: "Que penses-tu de cette copie ?", fort: true }],
      verifie: {
        ...VF([
          [`la pente vaut *a*/2 : *a* = ${cq2a} ${ua}`, true, `Oui : *x* = ½·*a*·*t*², donc *a* = 2 × ${cq2} = ${cq2a} ${ua}.`],
          [`la pente vaut 2*a* : *a* = ${cq2f} ${ua}`, false, "Tu as divisé la pente par 2 ; il fallait la doubler. La pente de *x* en fonction de *t*² est *a*/2.", "Dans x = ½·a·t², quel est le coefficient de t² ?"],
          ["aucune erreur : la pente est l’accélération", false, "La pente vaut *a*/2, pas *a* : *x* = ½·*a*·*t*² donne un coefficient ½.", "Quel est le coefficient de t² dans x = ½·a·t² ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q3", beat: 11, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "R_N sur un plan incliné",
      text: ["Une copie : voici sa phrase.", { t: "Que penses-tu de cette copie ?", fort: true }],
      verifie: {
        ...VF([
          ["il faut *R*_{N} = *m*·*g*·cos *α*", true, "Oui : sur Oy, *R*_{N} compense la composante perpendiculaire, *m*·*g*·cos *α*."],
          ["il faut *R*_{N} = *m*·*g*·sin *α*", false, "sin α est la composante le long du plan. *R*_{N} compense la composante perpendiculaire, en cos α.", "Quelle composante du poids est perpendiculaire au plan ?"],
          ["aucune erreur : *R*_{N} compense le poids", false, "*R*_{N} compense le poids seulement sur un plan horizontal. Sur un plan incliné, elle compense la composante perpendiculaire.", "À α ≠ 0, le poids est-il perpendiculaire au plan ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q4", beat: 11, scene: "quiz", set: { qi: 3, rv: 0 }, sujet: "x = ½·a·t² depuis le repos",
      text: ["Une copie : voici sa phrase.", { t: "Que penses-tu de cette copie ?", fort: true }],
      verifie: {
        ...VF([
          [`il faut *x* = ½·*a*·*t*² : ${cq4x} m`, true, `Oui : *x* = ½ × ${cq4a} × ${cq4t}² = ${cq4x} m.`],
          [`il faut *x* = *a*·*t* : ${cq4v} m`, false, "*a*·*t* est la vitesse, pas la position. La position s’obtient en dérivant à l’envers : ½·*a*·*t*².", "Quelle est l’unité de a·t ?"],
          ["aucune erreur : *x* = *a*·*t*² depuis le repos", false, "Il manque le ½ : la dérivée de *a*·*t*² vaut 2*a*·*t*, pas *a*·*t*.", "Dérive a·t² : retrouves-tu la vitesse a·t ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "fin", beat: 11, scene: "end", seq: [{ p: { n: 6 }, d: 3600, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* Le noyau fond l'état de la scène d'une étape à l'autre (750 ms) : sur un jeu qui change de dessin, ce fondu montrerait
     un état faux (un plan qui bascule, un compteur qui défile). Les scènes `mobile` et `droite` sautent donc directement à
     l'état de départ (d = 1 ms) ; les animations sont dans `seq` et `reveal`. */
  {
    STEPS.forEach((st) => { if ((st.scene === "mobile" || st.scene === "droite") && st.d == null) st.d = 1; });
  }

  // espace insécable avant % et entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/(\d) %/g, "$1 %").replace(/(\d|<\/sup>) (m·s⁻¹|m·s⁻²|m²·s⁻³|kg|mol|min|°C|ms|N|m|s|g|pt)(?=[\s.,;:)<]|$)/g, "$1 $2")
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
    inertie: { t: "principe d’inertie", d: "Dans un référentiel galiléen, le centre d’inertie G d’un solide isolé (aucune force n’agit) ou pseudo-isolé (les forces se compensent) est au repos ou en mouvement rectiligne uniforme. Newton l’écrit ainsi (traduction de la leçon) : « Tout corps persévère dans son état de repos ou de mouvement uniforme en ligne droite, à moins que des forces ne le contraignent à changer cet état. »" },
    galileen: { t: "référentiel galiléen", d: "Référentiel dans lequel le principe d’inertie est vérifié. Un référentiel qui accélère par rapport à un référentiel galiléen n’est pas galiléen : la deuxième loi de Newton ne s’y applique pas sous sa forme simple." },
    centreinertie: { t: "centre d’inertie", d: "Le point G d’un solide dont le mouvement résume celui du solide : c’est lui que décrit la deuxième loi de Newton." },
    freinet: { t: "base de Freinet", d: "La base (<i>u⃗</i> ; <i>n⃗</i>) liée au mobile : <i>u⃗</i> tangent à la trajectoire dans le sens du mouvement, <i>n⃗</i> perpendiculaire, vers le centre de courbure. Le cadre et les sujets écrivent « Freinet » ; le mathématicien qui a donné son nom à cette base s’appelait Frenet." },
    dimension: { t: "équation aux dimensions", d: "L’écriture d’une grandeur avec les dimensions de base : [L] longueur, [T] temps, [M] masse. Une relation est homogène si ses deux membres ont la même dimension." },
    reciproques: { t: "actions réciproques", d: "Si un corps A exerce une force sur un corps B, alors B exerce sur A une force de même droite d’action, de même intensité et de sens opposé : <i>F⃗</i><sub>B→A</sub> = −<i>F⃗</i><sub>A→B</sub>. Ces deux forces agissent sur deux corps différents." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(m.d); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["q1", "le signe de P_{x} sur un axe montant"], ["q2", "la pente de x = f(t²)"], ["q3", "R_{N} sur un plan incliné"], ["q4", "le ½ de x = ½·a·t²"]];
    const res = Q.map(([k]) => ctx.juste(k));
    const ligne = `${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
    const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(Q[i][1])}</li>`).join("");
    const bets = [];
    const a = bet("glisse-pari"); if (a != null) bets.push(a ? "tu savais que, sans force horizontale, le palet continue" : "tu pensais que le palet finirait par ralentir");
    const b = bet("cote-pari"); if (b != null) bets.push(b ? "tu avais vu que Δv⃗ suit la force" : "le sens de Δv⃗ t’avait surpris");
    const c = bet("virage-pari"); if (c != null) bets.push(c ? "tu avais prévu que a⃗ pointe vers le centre" : "l’accélération dans le virage t’avait surpris");
    const d = bet("masse-pari"); if (d != null) bets.push(d ? "tu savais que la masse double divise l’accélération par deux" : "le rôle de la masse t’avait surpris");
    const e = bet("cheval"); if (e != null) bets.push(e ? "tu savais que les deux forces réciproques ont la même intensité, des sens opposés" : "les forces réciproques t’avaient surpris");
    return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/lois-de-newton/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${ix(bets.join(" ; "))}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>*v⃗* et *a⃗* sur une chronophotographie, *a*_{x} = d²*x*/d*t*², nature du mouvement : exercice 1.</li><li>Le virage, *a*_{N} = *v*²/ρ : exercice 2.</li><li>Sans force, référentiel galiléen, troisième loi, dimensions : exercice 3.</li><li>Plan horizontal, force coupée, distance sans durée : exercice 4.</li><li>Plan incliné, *R*_{N}, *R*, *x*(*t*) : exercice 5.</li><li>Lire une pente, protocole : exercice 6.</li><li>Un sujet complet : exercice 7.</li></ol></div>')}</details>`;
  }

  /* ---------- les deux curseurs du banc, à `banc` ---------- */
  S.fmF = false; S.fmM = false;
  const frv = (x) => fr(x, x < 1 ? 2 : 1);
  const CTL = {
    Fm: {
      html: () => `<div class="ctl"><div class="nw-cur">
<label><span><i>F</i></span><input id="sl-F" type="range" min="0" max="${F_CURSEUR.length - 1}" step="1" value="${F_CURSEUR.indexOf(F_BANC)}" aria-label="Force F, en newtons"><output id="so-F" for="sl-F">${fr(F_BANC, 2)} N</output></label>
<label><span><i>m</i></span><input id="sl-m" type="range" min="0" max="${M_CURSEUR.length - 1}" step="1" value="${M_CURSEUR.indexOf(M_BANC)}" aria-label="Masse m, en kilogrammes"><output id="so-m" for="sl-m">${fr(M_BANC, 2)} kg</output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn alt" id="pas-Fm">Essayer d’autres valeurs</button></div></div>`,
      init() {
        const sc = scenes.droite, iF = $("#sl-F"), im = $("#sl-m"), oF = $("#so-F"), om = $("#so-m");
        if (!iF || !im) return;
        const maj = () => {
          const F = F_CURSEUR[Number(iF.value)], m = M_CURSEUR[Number(im.value)];
          oF.textContent = `${fr(F, 2)} N`; om.textContent = `${fr(m, 2)} kg`;
          sc.p.Fv = F; sc.p.mv = m; sc.render();
        };
        iF.addEventListener("input", () => { ctx.stop(); S.fmF = true; maj(); ctx.majNav(); });
        im.addEventListener("input", () => { ctx.stop(); S.fmM = true; maj(); ctx.majNav(); });
        const pas = (inp) => () => { inp.value = String((Number(inp.value) + 1) % (Number(inp.max) + 1)); inp.dispatchEvent(new Event("input", { bubbles: true })); };
        $("#pas-Fm").addEventListener("click", () => { pas(iF)(); pas(im)(); });
        sc.p.Fv = F_CURSEUR[Number(iF.value)]; sc.p.mv = M_CURSEUR[Number(im.value)]; sc.render();
      },
    },
  };

  return {
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, ix(t)])),
    reset() { S.fmF = false; S.fmM = false; },
    plain: (s) => s.replace(/⃗/g, "").replace(/τ/g, " tau ").replace(/→/g, " vers ").replace(/m·s⁻²/g, " mètres par seconde carrée ").replace(/m·s⁻¹/g, " mètres par seconde "),
    demonter() {},
  };
});
}
