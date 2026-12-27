/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les ondes mécaniques progressives », V3 (plan : docs/refonte/specs/ondes-progressives.md).
 *
 * Douze parties, 33 étapes : l'énigme du ruban noué sur une
 * corde, ce qu'il faut savoir (la translation d'une courbe, sautable), ce qui voyage (perturbation, énergie, milieu matériel), corde et ressort (transversale, longitudinale), la bosse
 * qui avance (front, célérité, indépendance de la source, deux vitesses, le milieu), le retard (τ = d/v, onde
 * progressive), le film d'un point (y_M(t) = y_S(t − τ), une manipulation, le rappel), la photo de la corde, mesurer (le
 * montage, l'oscillogramme, l'écho), le retour à l'énigme, le bac (2022 N commenté, 2024 R à compléter), le bilan.
 *
 * Les scènes vivent dans ondes-progressives-scenes-{a,b,c}.js, les données sourcées et les calculs dans
 * ondes-progressives-outils.js : AUCUN nombre affiché n'est écrit à la main ici. Le déroulé, les paris et les
 * dérivations sont dans noyau.js.
 *
 * Écriture des textes : *x* italique, _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./ondes-progressives-autrement";
import {
  fr, TN, outilsOnde, V, H, T_MONTEE, DUREE_BOSSE, LONGUEUR_BOSSE, RALENTI, EXAG, X_RUBAN, RUBAN_DEB, RUBAN_FIN,
  OU, V_LUE, V_FAUX_BORNES, V_FAUX_INVERSE, V_RUBAN, V_RUBAN_CM, PREM, TAU_C, FILM, GLISSE, RAPPEL, PHOTO, SENS,
  LONG, V_EAU, V_AIR, FOIS, esp, BANC, SONDE, S18, S22, S24, COPIE_Q1, SAV, debut, CANON,
} from "./ondes-progressives-outils";
import { scenesA, DEF } from "./ondes-progressives-scenes-a";
import { scenesB, DEFB } from "./ondes-progressives-scenes-b";
import { scenesC } from "./ondes-progressives-scenes-c";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S, defs, E } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsOnde(ctx);

  /* les flèches des scènes */
  [["oparw", "s-ink"], ["oparwA", "s-a"]].forEach(([id, c]) => {
    const mk = E("marker", { id, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse" }, defs);
    E("path", { d: "M0 0L10 5L0 10z", class: c }, mk);
  });

  /* ---------- les nombres du texte, tous calculés ---------- */
  const um = "m·s⁻¹";
  const vS = fr(V, 1), hS = fr(H * 100, 1), tmS = fr(T_MONTEE, 2), hh2 = fr(2 * H * 100, 1);
  const o1 = fr(OU.t1, 2), o2 = fr(OU.t2, 2), f1S = fr(OU.f1, 2), f2S = fr(OU.f2, 2), flS = fr(OU.lent, 2);
  const vLue = fr(V_LUE, 1), vF1 = fr(V_FAUX_BORNES, 1), vF2 = fr(V_FAUX_INVERSE, 2), dtS = fr(OU.t2 - OU.t1, 2);
  const vrS = fr(V_RUBAN, 2), vrF = fr(V_RUBAN_CM, 0);
  const aS = fr(PREM.a, 2), bS = fr(PREM.b, 2), taS = fr(PREM.ta, 2), tbS = fr(PREM.tb, 2), tfS = fr(PREM.faux, 2);
  const cCm = fr(TAU_C.cm, 0), cM = fr(TAU_C.d, 2), cT = fr(TAU_C.tau, 2), cFi = fr(TAU_C.fauxInv, 1), cFc = fr(TAU_C.fauxCm, 0);
  const t0S = fr(FILM.t0, 2), tauS = fr(FILM.tau, 2), xMS = fr(FILM.x, 2), mDebS = fr(FILM.mDeb, 2), mFinS = fr(FILM.mFin, 2);
  const sDebS = fr(FILM.sDeb, 2), sFinS = fr(FILM.sFin, 2), gDebS = fr(FILM.gDeb, 2), gFinS = fr(FILM.gFin, 2), sommS = fr(FILM.sommetM, 2), avS = fr(FILM.avant, 2);
  const rdS = fr(RAPPEL.d, 2), rtS = fr(RAPPEL.t, 2), rfV = fr(RAPPEL.fauxV, 2), rfP = fr(RAPPEL.fauxProd, 1);
  const phT = fr(PHOTO.t, 2), phF = fr(PHOTO.front, 2);
  const seT = fr(SENS.t, 2), seTau = fr(SENS.tau, 2), seU = fr(SENS.u, 2), seY = fr(SENS.y * 100, 1), seX = fr(SENS.x, 2);
  const vEau = fr(V_EAU, 0), vAir = fr(V_AIR, 0);
  const bd = fr(BANC.d, 2), bDiv = fr(BANC.div * 1000, 1), bN = String(BANC.n), bTau = fr(BANC.tau * 1000, 1), bF = fr(BANC.fauxFin * 1000, 1), bL = fr(BANC.fauxLarg * 1000, 1), bV = fr(BANC.v, 0);
  const sDt = fr(SONDE.dt * 1000, 0), sV = fr(SONDE.v, 0), sDt2 = fr(SONDE.dt, 3), sL = fr(SONDE.L, 0);
  const s22L = fr(S22.L * 100, 0), s22L2 = fr(S22.L, 2), s22n = String(S22.n), s22d = fr(S22.div * 1000, 1), s22dt = fr(S22.dt * 1000, 1), s22v = fr(S22.v, 0);
  const b22 = S22.bareme.map((b) => fr(b, b === 0.5 ? 1 : 2));
  const s24d = fr(S24.d, 2), s24n = String(S24.n), s24tau = fr(S24.tau * 1000, 1), s24F = fr(S24.fauxFin * 1000, 1), s24Lg = fr(S24.fauxLarg * 1000, 1);
  const s24v = fr(S24.v, 0), s24vt = fr(S24.vtau, 2), s24l = fr(S24.lAff, 2), s24lF1 = fr(S24.fauxSigne, 2), s24lF2 = fr(S24.fauxDemi, 2), s24dv = fr(S24.fauxDv * 1000, 1);
  const b24 = S24.bareme.map((b) => fr(b, b === 1 ? 0 : b === 0.75 ? 2 : 2));
  const cq1v = fr(COPIE_Q1.v, 0), cq1t = fr(COPIE_Q1.dt * 1000, 2), cq1L = fr(COPIE_Q1.faux, 2), cq1J = fr(COPIE_Q1.juste, 2), cq1D = fr(COPIE_Q1.fauxDouble, 1);
  const svA = fr(SAV.a, 0), svB = fr(SAV.apres, 0), svC = fr(SAV.pic, 0);

  const DEF_PROG = "Une onde mécanique progressive est la propagation de proche en proche d’une perturbation dans un milieu matériel, sans transport de matière, avec transport d’énergie.";

  /* ---------- les copies du bilan (scène `quiz`) et la fin (scène `end`) ---------- */
  const QUIZ = [
    { titre: "Une copie", tag: "échographie", lignes: [`Échographie : l’écho revient ${cq1t} ms`, `après l’émission, *v* = ${cq1v} ${um.replace("⁻¹", "^{−1}")},`, `donc *L* = *v*·Δ*t* = ${cq1L} m.`], r1: "la salve fait l’aller et le retour : deux trajets", r2: `*L* = *v*·Δ*t*/2 = ${cq1J} m` },
    { titre: "Une copie", tag: "1. (0,25 pt) Définir une onde mécanique longitudinale.", lignes: ["Une onde mécanique est longitudinale si la", "perturbation se fait dans la même direction", "que celle de la propagation,", "comme le son dans l’air."], r1: "la définition et l’exemple sont justes", r2: "aucune erreur" },
    { titre: "Une copie", tag: "retard et élongation", lignes: ["B reçoit le signal *τ* après A,", "donc *y*_{B}(*t*) = *y*_{A}(*t* + *τ*)."], r1: "B refait le geste de A plus tard : on retranche *τ*", r2: "*y*_{B}(*t*) = *y*_{A}(*t* − *τ*)" },
  ];
  const FIN = [
    ["Une onde mécanique progressive est la propagation", "de proche en proche d’une perturbation dans un", "milieu matériel, sans transport de matière,", "avec transport d’énergie."],
    ["Transversale : la perturbation est perpendiculaire à la propagation ;", "longitudinale : dans la même direction, comme le son."],
    ["La célérité dépend du milieu, pas de la source.", "Ce n’est pas la vitesse d’un point du milieu."],
    ["*τ* = *d*/*v*", "le retard d’un point à la distance *d* de la source"],
    ["*y*_{M}(*t*) = *y*_{S}(*t* − *τ*)", "film de M : celui de S, décalé à droite ; photo : geste retourné"],
    ["Oscillogramme : on compare deux débuts de salve.", "Écho : la salve fait deux trajets, aller et retour."],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O);
  scenesC(ctx, O, QUIZ, FIN);

  /* ---------- écritures pour le panneau : *x* italique, _{…} indice, ^{…} exposant ---------- */
  const conv = (p) => p
    .replace(/\*([^*\s][^*]*)\*\/\*([^*\s][^*]*)\*/g, '<span class="nw"><i>$1</i>/<i>$2</i></span>')   // *d*/*τ* ne se coupe pas
    .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>");
  const ix = (s) => (typeof s !== "string" ? s : s
    .split(/(<[^>]+>|\[\[[^\]]*\]\])/)
    .map((p, i) => (i % 2 ? p : conv(p)))
    .join("")
    .replace(/<\/i>(?= |<\/span> )/g, "</i>\u200a"));   // la lettre italique avale l’espace qui la suit (écrit en *x* ou en <i>x</i>) : une espace très fine en plus
  const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });
  const saut = (cle, vers, oui, non) => ({
    get html() {
      return ctx.juste(cle)
        ? `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">${oui} →</button>`
        : `<p class="small">${non}</p>`;
    },
  });
  const copie = (...l) => `<div class="op-copie">${l.map((x) => `<p>${x}</p>`).join("")}</div>`;
  /** l'énoncé cité, dans un bloc qui se replie : sur l'écran large, il est replié (la question et ses options tiennent sans défilement) ; au téléphone, ouvert (la page défile) */
  const enonce = (...l) => `<details class="op-enonce"${typeof matchMedia === "function" && matchMedia("(max-width: 899px)").matches ? " open" : ""}><summary>L’énoncé du sujet</summary>${copie(...l)}</details>`;
  const mat = (tex, alt) => `<span class="m" data-tex="${String(tex).replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">${alt}</span>`;
  const sv = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}").replace(/⁻³/g, "^{−3}");   // texte de scène : exposants en balisage

  const CO = (o) => ({ ...DEF, ...o });
  const CB = (o) => ({ ...DEFB, ...o });
  const subV = `*v* = ${vS} ${sv(um)}`;

  /* ---------- les 12 parties (33 étapes) ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Ce qui voyage", court: "Onde" },
    { name: "Corde et ressort", court: "Ressort" },
    { name: "La bosse avance", court: "Avance" },
    { name: "Le retard", court: "Retard" },
    { name: "Le film d’un point", court: "Film" },
    { name: "La photo de la corde", court: "Photo" },
    { name: "Mesurer", court: "Mesure" },
    { name: "Retour à l’énigme", court: "Retour" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme (1 étape) ===== */
    { cle: "ruban-pari", beat: 0, scene: "corde", set: CO({ tit: "Une secousse", sub: `corde de ${fr(LONG, 1)} m · ruban à ${fr(X_RUBAN, 2)} m`, rub: [{ x: X_RUBAN, l: "" }] }),
      text: ["La main donne une seule secousse : elle monte, puis redescend.", "La bosse part le long de la corde."],
      pari: {
        label: "Après le passage de la bosse, le ruban…",
        reveal: [{ p: { trace: 1, t: 1.0 }, d: 5000 }],
        ...BET([
          ["est revenu à sa place de départ", "Oui : le ruban monte puis redescend sur place. Sa trace est verticale.", 1],
          ["est parti vers le bout de la corde", "Tu penses que la bosse emporte la corde devant elle. Regarde la trace du ruban : elle est verticale."],
          ["a avancé un peu avec la bosse", "Tu penses que la bosse pousse la corde un peu plus loin. Regarde la trace du ruban : elle est verticale."],
        ]),
        apres: { html: `<p>Le ruban a bougé de haut en bas, puis il est revenu à sa place. Il n’a pas suivi la bosse.</p><p><b>Si le ruban ne voyage pas, qu’est-ce qui voyage, et à quelle vitesse ?</b></p>` },
      } },
    /* ===== 1. Ce qu'il faut savoir (1 étape) ===== */
    { cle: "sav-test", beat: 1, scene: "courbe", set: CB({ jeu: "transl", tit: "Une courbe et sa translatée", sub: "", tr: 0 }), sujet: "le graphe de f(t − 2) est celui de f décalé vers la droite",
      text: ["Avant de répondre, un rappel sur les courbes.", `La bosse dessinée est la courbe de *f*. On trace <span class="nw">*g*(*t*) = *f*(*t* − ${svA})</span>.`],
      verifie: {
        label: ix(`Le graphe de *g* est celui de *f* décalé de ${svA}…`),
        ...VF([
          ["vers la droite", true, `Oui : *g*(${svB}) = *f*(${svC}) : *g* fait en ${svB} ce que *f* faisait en ${svC}.`],
          ["vers la gauche", false, `Tu as lu *t* − ${svA} comme une avance. *g*(*t*) prend la valeur que *f* avait ${svA} plus tôt : le graphe part plus tard.`, `Que vaut *g*(${svB}) ? À quelle valeur de *f* cela correspond-il ?`],
          ["vers le bas", false, `Tu as lu *f*(*t* − ${svA}) comme *f*(*t*) − ${svA}. Le ${svA} est dans la parenthèse : il décale l’axe des *t*, pas les valeurs.`, `Où est le ${svA} : dans la parenthèse ou après ?`],
        ]),
        reveal: [{ p: { tr: 1 }, d: 1300 }],
        apres: {
          get html() {
            return `<p><b>Le graphe de *g* est celui de *f*, décalé de ${svA} vers la droite.</b></p>`
              + (ctx.juste("sav-test") ? `<button type="button" class="ctl-btn alt saut" data-aller="ce-qui-voyage">Je le sais : passer à la suite →</button>` : `<p class="small">À retenir : <i>f</i>(<i>t</i> − ${svA}) décale la courbe vers la droite.</p>`);
          },
        },
      } },

    /* ===== 2. Ce qui voyage (2 étapes) ===== */
    { cle: "ce-qui-voyage", beat: 2, scene: "corde", set: CO({ tit: "De la main au bout de la corde", sub: "", rub: [{ x: X_RUBAN, l: "" }], perle: 1 }), sujet: "ce qui voyage : une perturbation et de l’énergie, pas de matière",
      text: ["La bosse est une [[perturbation|perturbation]] : une déformation passagère de la corde.", "Au bout de la corde, une perle se soulève quand la bosse arrive."],
      pari: {
        label: "De la main au bout, il a voyagé…",
        reveal: [{ p: { t: 1.3 }, d: 5200 }],
        ...VF([
          ["une perturbation, et de l’énergie", true, "Oui : la perturbation arrive au bout et soulève la perle, ce qui demande de l’énergie."],
          ["de la matière, sans énergie", false, "Tu penses que la corde se déplace jusqu’au bout, et qu’un simple glissement ne coûte rien. Le ruban est resté à sa place : la matière ne voyage pas ; et la perle se soulève : il faut de l’énergie.", "Qu’est devenu le ruban de l’énigme ? Qu’a-t-il fallu pour soulever la perle ?"],
          ["une perturbation, sans énergie", false, "Tu penses qu’une déformation ne coûte rien. Pour soulever la perle, il faut de l’énergie, venue de la main.", "Qui a fourni le travail pour soulever la perle ?"],
        ]),
        apres: { html: "<p>Ce qui voyage est la perturbation, et l’énergie qu’il faut pour soulever la perle. La matière de la corde, elle, reste sur place.</p>" },
      } },
    { cle: "vide-pari", beat: 2, scene: "corde", set: CO({ jeu: "cloche", tit: "Un réveil sous cloche", sub: "", air: 1 }),
      text: ["On pompe l’air de la cloche.", "Le marteau du réveil frappe toujours."],
      pari: {
        label: "Pendant le pompage, on l’entend…",
        reveal: [{ p: { air: 0, marteau: 1 }, d: 3600 }],
        ...BET([
          ["aussi fort", "Tu penses que le son ne dépend pas de l’air qui entoure le réveil. Regarde les arcs : ils s’amincissent quand l’air part."],
          ["de plus en plus fort", "Tu penses que l’air freine le son et que, sans lui, il file librement. C’est l’inverse : sans air, plus rien ne le porte."],
          ["de moins en moins fort", "Oui : moins d’air, moins de matière pour transmettre la perturbation, et le son faiblit.", 1],
        ]),
        apres: { html: "<p>Le son a besoin d’un milieu matériel pour passer. Une [[ondemeca|onde mécanique]] est la propagation d’une perturbation dans un milieu matériel : elle ne se propage pas dans le vide.</p>" },
      } },

    /* ===== 3. Corde et ressort (2 étapes) ===== */
    { cle: "ressort-pari", beat: 3, scene: "corde", set: CO({ jeu: "ressort", tit: "Un ressort qu’on pousse", sub: "", pousse: 0, marq: 1 }),
      text: ["On pousse brièvement l’extrémité vers l’avant.", "Une spire est peinte en couleur."],
      pari: {
        label: "La spire peinte va bouger…",
        reveal: [{ p: { pousse: 0.62 }, d: 3400 }, { p: { dir: 1 }, d: 600 }],
        ...BET([
          ["de haut en bas", "Tu transposes la corde au ressort. Ici, la poussée est le long du ressort : la spire va et vient dans cette direction."],
          ["d’avant en arrière", "Oui : la spire avance avec la compression, puis recule. Elle ne quitte pas sa place.", 1],
          ["vers le bout, sans revenir", "Tu penses que la compression pousse les spires devant elle. Chaque spire repart à sa place, comme le ruban."],
        ]),
        apres: { html: "<p>Sur la corde, la perturbation se fait perpendiculairement à la direction de propagation : l’onde est [[transversale|transversale]]. Dans le ressort, la perturbation se fait dans la même direction que la propagation : l’onde est [[longitudinale|longitudinale]].</p>" },
      } },
    { cle: "son", beat: 3, scene: "corde", set: CO({ jeu: "ressort", air: 1, marq: 0, tit: "Devant un haut-parleur", sub: "", pousse: 0 }), sujet: "le son est une onde longitudinale",
      seq: [{ p: { pousse: 0.8 }, d: 2600, w: 300 }],
      text: ["Un haut-parleur émet une impulsion.", "Les couches d’air se serrent, puis s’écartent."],
      pari: {
        label: "Le son est une onde mécanique…",
        reveal: [{ p: { dir: 1 }, d: 600 }],
        ...VF([
          ["longitudinale", true, "Oui : dans l’air, la compression et la dilatation se font dans la direction où le son avance."],
          ["transversale", false, "Tu transposes la corde au son. Sur la corde, les points se déplacent perpendiculairement à la propagation ; pour le son, l’air se comprime et se dilate dans la direction où le son avance.", "Dans quelle direction l’air se comprime-t-il, par rapport à celle où le son avance ?"],
          ["variable selon le milieu", false, "Dans l’air comme dans l’eau, le fluide se comprime dans la direction de propagation : la nature de l’onde ne change pas avec le milieu.", "La nature de l’onde change-t-elle avec le milieu qui la porte ?"],
        ]),
        apres: { html: "<p>Le son est une onde mécanique longitudinale : l’air se comprime et se dilate, la perturbation se fait dans la direction de la propagation.</p>" },
      } },

    /* ===== 4. La bosse avance (5 étapes) ===== */
    { cle: "ou-pari", beat: 4, scene: "corde", set: CO({ tit: "Où sera la bosse ?", sub: `photo à *t* = ${o1} s`, t: OU.t1, front: 1, ral: 0 }),
      text: [`La main a secoué à *t* = 0.`, `Voici la corde à *t* = ${o1} s : la main vient de finir son geste.`, "Le [[front|front]] est le point le plus avancé atteint par la perturbation.", `On photographiera de nouveau la corde à *t* = ${o2} s.`],
      pari: {
        label: `À *t* = ${o2} s, le front sera…`,
        reveal: [{ p: { ral: 1 }, d: 1 }, { p: { t: OU.t2, sub: `photos à *t* = ${o1} s et *t* = ${o2} s` }, d: 1000 }, { p: { photo: [OU.t1], ral: 0 }, d: 1 }],
        ...BET([
          [`à ${f1S} m`, `Tu penses que la bosse s’arrête quand la main s’arrête. La main a fini à ${o1} s, mais la perturbation continue : chaque point la passe au suivant.`],
          [`à ${flS} m`, `Tu penses que la bosse ralentit en s’éloignant. Regarde la seconde photo : en ${dtS} s de plus, elle a encore fait ${fr(OU.f1, 2)} m.`],
          [`à ${f2S} m`, `Oui : en ${dtS} s de plus, elle a parcouru encore ${fr(OU.f2 - OU.f1, 2)} m.`, 1],
        ]),
        apres: { html: "<p>En deux fois plus de temps, deux fois plus loin : la perturbation avance à vitesse constante. Ici, la corde ne déforme pas la bosse.</p>" },
      } },
    { cle: "celerite", beat: 4, scene: "corde", set: CO({ tit: "Mesurer la célérité", sub: `deux photos : *t* = ${o1} s et *t* = ${o2} s`, t: OU.t2, front: 1, photo: [OU.t1], ral: 0 }), sujet: "v = d/Δt, avec les mêmes bornes",
      text: ["La [[celerite|célérité]] *v* est la distance parcourue par la perturbation, divisée par la durée du parcours."],
      pari: {
        label: ix("*v* = ?"),
        reveal: [{ p: { dcote: 1 }, d: 600 }, { p: { vlab: 1 }, d: 400 }],
        ...VF([
          [`${vLue} ${um}`, true, `Oui : *v* = ${fr(OU.f2 - OU.f1, 2)} m / ${dtS} s.`],
          [`${vF1} ${um}`, false, `Tu as divisé ${f2S} m, la distance depuis *t* = 0, par ${dtS} s, la durée entre les photos.`, `${f2S} m, c’est depuis *t* = 0 ; ${dtS} s, c’est entre les photos. Prends les mêmes bornes.`],
          [`${vF2} ${um}`, false, "Tu as divisé la durée par la distance. La célérité est une distance divisée par une durée.", "Une vitesse s’exprime en mètres par seconde : quel quotient donne cette unité ?"],
        ]),
        apres: { tex: [[tx`v=\dfrac{d}{\Delta t}`, "v = d/Δt"]], html: "<p>À la surface de l’eau, le front est un cercle autour de la source : la distance parcourue est l’accroissement de son rayon.</p>" },
      } },
    { cle: "ample-pari", beat: 4, scene: "corde", set: CO({ tit: "Un geste plus ample", sub: "même corde", geste: "bosse2", t: 0, fant: 1, ft: OU.t1, front: 1 }),
      text: [`Même corde. La main fait le même geste, deux fois plus haut.`, `En pointillés, la petite bosse à *t* = ${o1} s.`],
      pari: {
        label: `À *t* = ${o1} s, le front de la grande bosse sera…`,
        reveal: [{ p: { t: OU.t1 }, d: 1000 }],
        ...BET([
          [`à ${f1S} m`, "Oui : le front est au même endroit. Seule la hauteur de la bosse a changé.", 1],
          [`plus loin que ${f1S} m`, "Tu penses qu’un geste plus fort va plus vite. La corde fixe la vitesse, pas la main."],
          [`moins loin que ${f1S} m`, "Tu penses qu’un geste plus ample est plus lent. Là encore, la corde fixe la vitesse."],
        ]),
        apres: { html: "<p><b>La célérité ne dépend pas de la source : ni de <span class=\"nw\">l’[[amplitude|amplitude]]</span> du geste, ni de sa forme.</b></p>" },
      } },
    { cle: "deux-vitesses", beat: 4, scene: "corde", set: CO({ tit: "Deux vitesses", sub: subV, rub: [{ x: X_RUBAN, l: "" }], t: RUBAN_DEB + T_MONTEE / 2, trace: 1 }), sujet: "la vitesse d’un point du milieu n’est pas la célérité",
      text: [`Le ruban monte de ${hS} cm en ${tmS} s.`],
      pari: {
        label: "Sa vitesse en montant :",
        reveal: [{ p: { fl: 1 }, d: 700 }],
        ...VF([
          [`${vrS} ${um}`, true, `Oui : ${fr(H, 3)} m / ${tmS} s.`],
          [`${vS} ${um}`, false, `${vS} ${um} est la vitesse de la bosse le long de la corde. Le ruban, lui, ne fait que ${hS} cm en ${tmS} s.`, `La bosse et le ruban vont-ils à la même vitesse ? Que fait le ruban en ${tmS} s ?`],
          [`${vrF} ${um}`, false, `Tu as gardé les centimètres : ${vrF} cm·s⁻¹ sont ${vrS} ${um}. Convertis la hauteur en mètres.`, "Dans quelle unité faut-il la hauteur pour obtenir des m·s⁻¹ ?"],
        ]),
        apres: { html: "<p>La célérité est la vitesse de la perturbation le long du milieu. Un point du milieu va et vient sur place, à une autre vitesse.</p>" },
      } },
    { cle: "colladon-pari", beat: 4, scene: "corde", set: CO({ jeu: "lac", tit: "Colladon et Sturm, lac Léman", sub: `dans l’air : ${vAir} ${sv(um)}` }),
      text: ["Sur le lac Léman, Colladon et Sturm frappent une cloche sous l’eau et allument de la poudre au même instant.", "Sur une barque éloignée, on mesure l’écart entre l’éclair et le son reçu dans l’eau."],
      pari: {
        label: "Comparé à l’air, dans l’eau du lac, le son va…",
        reveal: [{ p: { eclair: 1 }, d: 400 }, { p: { onde: 1, eclair: 0 }, d: 3600 }],
        ...BET([
          ["moins vite", "Tu penses que l’eau freine l’onde. Ce qui compte, c’est la facilité avec laquelle le milieu se comprime : l’eau se laisse bien moins comprimer que l’air, et elle transmet la perturbation plus vite."],
          ["plus vite", "Oui : dans l’eau, la perturbation passe plus vite, car l’eau se laisse bien moins comprimer que l’air.", 1],
          ["aussi vite", "Tu penses que la célérité est propre à l’onde. Elle dépend du milieu : l’eau et l’air n’ont pas la même."],
        ]),
        apres: { html: `<p>Ils trouvent environ ${vEau} ${um} dans l’eau, plus de ${FOIS} fois la célérité dans l’air. La célérité dépend du milieu : de sa nature et de son état. L’eau, bien moins compressible que l’air, transmet le son plus vite.</p>` },
      } },

    /* ===== 5. Le retard (2 étapes) ===== */
    { cle: "premier-pari", beat: 5, scene: "corde", set: CO({ tit: "Deux rubans", sub: `A à ${aS} m · B à ${bS} m`, rub: [{ x: PREM.a, l: "A" }, { x: PREM.b, l: "B" }] }), sujet: "le retard est proportionnel à la distance à la source",
      text: ["La main secoue à *t* = 0."],
      pari: {
        label: `A démarre à ${taS} s ; B démarre à…`,
        reveal: [{ p: { chrono: 1, t: 0.6 }, d: 3600 }],
        ...BET([
          [`${tbS} s`, `Oui : B est trois fois plus loin que A, il démarre trois fois plus tard.`, 1],
          [`${tfS} s`, `Tu as compté le retard de B depuis A. Le retard se compte depuis la source : B est à ${bS} m de la main.`],
          [`${taS} s`, "Tu penses que B démarre en même temps que A. La perturbation met du temps à passer d’un point au suivant."],
        ]),
        apres: { html: `<p>Chaque point démarre quand la perturbation l’atteint : plus loin, plus tard, en proportion. La perturbation passe de proche en proche. Une [[progressive|onde mécanique progressive]] est la propagation de proche en proche d’une perturbation dans un milieu matériel, sans transport de matière, avec transport d’énergie.</p>` },
      } },
    { cle: "tau", beat: 5, scene: "corde", set: CO({ tit: "Calculer un retard", sub: subV, rub: [{ x: TAU_C.d, l: "C", c: `${cCm} cm` }], regle: 0 }), sujet: "τ = d/v, avec d en mètres",
      text: ["Le [[retard|retard temporel]] *τ* d’un point est la durée que la perturbation met pour l’atteindre."],
      deriv: [
        { tex: tx`d=v\,\tau`, alt: "d = v·τ", r: "la perturbation avance à vitesse constante" },
        { tex: tx`\tau=\dfrac{d}{v}`, alt: "τ = d/v", r: "on isole *τ*" },
      ],
      pari: {
        label: ix("*τ* pour C = ?"),
        reveal: [{ p: { regle: 1 }, d: 1 }, { p: { chrono: 1, t: 0.7 }, d: 3500 }],
        ...VF([
          [`${cT} s`, true, `Oui : *τ* = ${cM} m / ${vS} ${um}.`],
          [`${cFi} s`, false, "Tu as divisé la célérité par la distance. Isole *τ* : *τ* = *d*/*v*, la distance au numérateur.", "Dans *τ* = *d*/*v*, qui est au numérateur ?"],
          [`${cFc} s`, false, `${cCm} cm, c’est ${cM} m. Et ${cFc} s pour ${cM} m, quand la bosse a traversé ${fr(LONG, 0)} m en ${fr(LONG / V, 0)} s ? Vérifie l’ordre de grandeur.`, "La célérité est en m·s⁻¹ : dans quelle unité faut-il *d* ?"],
        ]),
      } },

    /* ===== 6. Le film d'un point (4 étapes) ===== */
    { cle: "film-pari", beat: 6, scene: "corde", set: CO({ tit: "Le film de M", sub: `M à ${xMS} m · *τ* = ${tauS} s`, t0: FILM.t0, rub: [{ x: FILM.x, l: "M" }], film: FILM.x, ys: "grand" }), sujet: "le film de M est celui de la source décalé vers la droite",
      text: ["En bas, le film de la main : son [[elongation|élongation]], sa hauteur au-dessus du repos, au fil du temps.", `Cette fois, la main secoue à *t* = ${t0S} s.`, "On va filmer M de la même façon."],
      pari: {
        label: "Sur ces axes, la courbe de M sera…",
        reveal: [{ p: { ym: 1, t: 1.0 }, d: 5000 }, { p: { dec: 1 }, d: 700 }],
        ...BET([
          [`la même bosse, décalée de ${tauS} s vers la gauche`, `Tu as mis M en avance sur la main : ta courbe fait bouger M dès ${gDebS} s, alors que la main ne secoue qu’à ${t0S} s. M ne peut pas bouger avant elle.`],
          [`la même bosse décalée de ${tauS} s, puis répétée sans fin`, "Tu penses qu’une fois atteint, M continue d’osciller. La main n’a donné qu’une secousse : M n’en refait qu’une."],
          [`la même bosse, décalée de ${tauS} s vers la droite`, `Oui : M refait le geste de la main, plus tard de ${tauS} s. Plus tard, c’est plus à droite.`, 1],
        ]),
        apres: { html: "<p><b>Le film de M est celui de la main, décalé de <i>τ</i> vers la droite.</b></p>" },
      } },
    { cle: "relation", beat: 6, scene: "corde", set: CO({ tit: "La relation", sub: `M à ${xMS} m · *τ* = ${tauS} s`, t0: FILM.t0, rub: [{ x: FILM.x, l: "M" }], film: FILM.x, ys: "grand", ym: 1, dec: 1, t: 1.0 }), sujet: "y_M(t) = y_S(t − τ)",
      text: ["À l’instant *t*, M fait ce que S faisait à un autre instant."],
      pari: {
        label: ix("*y*_{M}(*t*) = ?"),
        reveal: [{ p: { rel: 1 }, d: 600 }],
        ...VF([
          ["*y*_{S}(*t* − *τ*)", true, `Oui : à *t* = ${sommS} s, M est en haut ; la main y était à ${avS} s, soit ${sommS} − ${tauS} s.`],
          ["*y*_{S}(*t* + *τ*)", false, "Tu as pris M en avance sur la main. Le film de M est décalé vers la droite : il refait ce que la main faisait plus tôt.", `À *t* = ${sommS} s, M est en haut : que faisait la main à *t* − *τ* ?`],
          ["*y*_{S}(*t*) − *τ*", false, "Tu as retranché *τ* à l’élongation. Le retard décale l’instant, pas la hauteur : il se place dans la parenthèse.", "*τ* est-il une durée ou une hauteur ?"],
        ]),
        apres: { tex: [[tx`y_M(t)=y_S(t-\tau)`, "y_M(t) = y_S(t − τ)"]], html: `<p>Au bac : « Ce point M reprend le même mouvement que celui de la source S avec un retard temporel <i>τ</i> » (2020 N, I-5).</p>` },
      } },
    { cle: "glisse-M", beat: 6, scene: "corde", set: CO({ tit: "Déplace M", sub: `la main secoue à *t* = ${t0S} s`, t0: FILM.t0, rub: [{ x: FILM.x, l: "M" }], film: FILM.x, ys: "grand", ym: 1, dec: 1, t: FILM.axe, lect: `*d* = ${xMS} m · *τ* = ${tauS} s` }), ctl: "M",
      need: () => S.gm.size >= 3, needLabel: "Essaie trois positions d’abord", sujet: "le décalage suit la distance",
      text: ["Déplace M et relance."] },
    { cle: "rappel", beat: 6, scene: "corde", set: CO({ tit: "Rappel", sub: `ruban à ${rdS} m · même corde, *v* = ${vS} ${sv(um)} · geste deux fois plus ample`, geste: "bosse2", rub: [{ x: RAPPEL.d, l: "R" }] }), sujet: "τ = d/v, et la célérité ne dépend pas de la source",
      text: ["Mi-parcours : une pause, puis un rappel.", "La main secoue à *t* = 0."],
      verifie: {
        label: "Ce ruban commence à bouger à…",
        reveal: [{ p: { chrono: 1, t: 1.0 }, d: 5000 }],
        ...VF([
          [`${rtS} s`, true, `Oui : *τ* = ${rdS} / ${vS} = ${rtS} s, quelle que soit la hauteur du geste.`],
          [`${rfV} s`, false, `Tu penses qu’un geste plus ample envoie l’onde plus vite. La célérité ne dépend pas de la source.`, "La célérité dépend-elle de la hauteur du geste ?"],
          [`${rfP} s`, false, "Tu as multiplié la distance par la célérité. Un retard est une durée : *τ* = *d*/*v*.", "Quelle est l’unité de *d*·*v* ? Est-ce une durée ?"],
        ]),
      } },

    /* ===== 7. La photo de la corde (2 étapes) ===== */
    { cle: "photo-pari", beat: 7, scene: "corde", set: CO({ tit: "Un autre geste", sub: `${subV} · photo à *t* = ${phT} s`, geste: "rampe", ys: "coin", ral: 0 }), sujet: "la photo de la corde est le geste retourné",
      text: ["La main fait ce geste à partir de *t* = 0.", `On photographie la corde entière à *t* = ${phT} s.`, "Sur une photo, l’axe horizontal est une distance."],
      pari: {
        label: "La corde sera…",
        reveal: [{ p: { ral: 1 }, d: 1 }, { p: { t: PHOTO.t }, d: 1250 }, { p: { front: 1, pente: 1, ral: 0 }, d: 600 }],
        ...BET([
          ["haute près de S, puis descendante jusqu’au front", "Oui : près de S, la main est déjà en haut ; vers le front, on lit des instants de plus en plus anciens du geste.", 1],
          ["montante près de S, puis haute jusqu’au front", "Tu as recopié le graphe du geste sur la corde. Sur la photo, l’axe est une distance : le début du geste est au front, à droite."],
          ["haute de S jusqu’au front, sans pente", `Tu penses que la montée arrive partout à la fois. Elle dure ${tmS} s : la perturbation avance de ${fr(PHOTO.pente, 2)} m pendant ce temps.`],
        ]),
        apres: { html: `<p>Le front vient d’être atteint : il refait le début du geste. Près de S, on voit la fin du geste. En allant de S vers le front, on remonte le temps du geste : la photo est le geste retourné.</p><p>L’amplitude, ${hS} cm, est la même sur la photo et sur le film. Au bac, la photo s’appelle « l’aspect » de la corde à l’instant <i>t</i> (2024 N : « l’aspect de la surface de l’eau »).</p>` },
      } },
    { cle: "sens", beat: 7, scene: "corde", set: CO({ tit: "Le mouvement de M", sub: `photo à *t* = ${seT} s · ${subV}`, t: SENS.t, rub: [{ x: SENS.x, l: "M" }], sens: 1, ys: "coin", film: SENS.x, ral: 0 }), sujet: "le sens du mouvement d’un point se lit avec le retard, pas avec la pente de la photo",
      text: ["La main a fait sa secousse à partir de *t* = 0.", `Voici la corde photographiée à *t* = ${seT} s.`],
      pari: {
        label: "À cet instant, M…",
        reveal: [{ p: { ym: 1, pt: 1 }, d: 700 }],
        ...VF([
          ["monte", true, `Oui : *τ* = ${seX}/${vS} = ${seTau} s, donc *y*_{M}(${seT}) = *y*_{S}(${seU}). À ${seU} s, la main montait.`],
          ["descend", false, `Tu as lu la pente de la photo comme un mouvement. L’axe de la photo est une distance : M refait le geste de la main avec ${seTau} s de retard.`, `*τ* = ${seTau} s pour M. Que faisait la main à ${seT} − ${seTau} s ?`],
          ["est immobile", false, "Tu lis la photo comme un état figé. Elle arrête l’image, pas la corde : à cet instant, M est en plein geste.", `Cherche ce que faisait la main ${seTau} s plus tôt.`],
        ]),
        apres: { html: "<p>Le côté avant de la bosse monte, le côté arrière descend : le front refait le début du geste. Au bac, la photo est « l’aspect » de la corde ou « une coupe verticale » de la surface de l’eau à un instant <i>t</i> (2017 N).</p>" },
      } },

    /* ===== 8. Mesurer (3 étapes) ===== */
    { cle: "montage", beat: 8, scene: "courbe", set: CB({ jeu: "oscillo", tit: "Au laboratoire", sub: "" }), sujet: "le schéma : deux micros alignés avec l’émetteur, du même côté",
      text: ["On veut la célérité du son dans l’air par *v* = *d*/*τ*.", "*d* est la distance entre les deux micros ; *τ*, le décalage entre les deux [[salve|salves]] reçues.", "Une salve est un son très bref. M_{1} est relié à la voie A, M_{2} à la voie B."],
      pari: {
        label: "Pour que *v* = *d*/*τ* soit juste, on place les micros…",
        reveal: [{ p: { place: 1 }, d: 1400 }],
        ...VF([
          ["alignés avec l’émetteur, du même côté", true, "Oui : le son passe par M_{1} avant M_{2}, et le trajet en plus est *d*."],
          ["alignés avec l’émetteur, un de chaque côté", false, "Tu as placé l’émetteur entre les micros. Chaque micro a alors son propre trajet : *d*/*τ* ne donne pas *v*.", "Entre M_{1} et M_{2}, le son parcourt-il la distance *d* ?"],
          ["côte à côte, à la même distance de l’émetteur", false, "À la même distance, le son les atteint en même temps : *τ* = 0.", "Quel décalage obtient-on si les deux trajets sont égaux ?"],
        ]),
        apres: { html: "<p>Les deux micros sont alignés avec l’émetteur, du même côté : le son passe par M_{1} avant M_{2}, et le trajet en plus est <i>d</i>. On mesure <i>d</i> au mètre, et <i>τ</i> sur l’oscilloscope. C’est ce schéma qu’un sujet demande de proposer.</p>" },
      } },
    { cle: "oscillo", beat: 8, scene: "courbe", set: CB({ jeu: "oscillo", tit: "Lire un oscillogramme", sub: `${bDiv} ms par division`, place: 1, sal: 1 }), sujet: "τ se lit entre deux débuts de salve",
      text: ["Voici l’écran de l’oscilloscope : la salve (A) vient de M_{1}, la salve (B) de M_{2}."],
      pari: {
        label: ix("*τ* = ?"),
        reveal: [{ p: { rep: 1, cote: 1 }, d: 700 }],
        ...VF([
          [`${bTau} ms`, true, `Oui : ${bN} divisions de ${bDiv} ms séparent les deux débuts.`],
          [`${bF} ms`, false, "Tu as pris le début de A et la fin de B : la salve B finit une division après son début. Compare deux débuts.", "Où commence la salve B, et où finit-elle ?"],
          [`${bL} ms`, false, "Tu as lu la largeur d’une salve, une division. Le décalage compte les divisions entre les deux débuts.", "Combien de divisions séparent le début de A du début de B ?"],
        ]),
        apres: { html: `<p><i>τ</i> = ${bN} × ${bDiv} = ${bTau} ms. Les micros sont à <i>d</i> = ${bd} m : <i>v</i> = <span class="nw"><i>d</i>/<i>τ</i></span> = <span class="nw">${bd} / (${bTau} × 10⁻³)</span> = ${bV} ${um}.</p><p>On compare deux débuts, jamais un début et une fin. Au bac, l’échelle s’appelle la « sensibilité horizontale » : ici ${bDiv} ms par division.</p>` },
      } },
    { cle: "echo-pari", beat: 8, scene: "corde", set: CO({ jeu: "sonde", tit: "Un sondeur", sub: `Δ*t* = ${sDt} ms · *v* = ${sV} ${sv(um)}` }), sujet: "l’écho compte deux trajets",
      text: ["La sonde émet une salve vers le fond.", `Elle reçoit l’écho ${sDt} ms plus tard.`],
      pari: {
        label: `Pendant ces ${sDt} ms, la salve parcourt…`,
        reveal: [{ p: { ts: 1 }, d: 3500 }, { p: { aller: 1, retour: 1 }, d: 600 }],
        ...BET([
          ["une fois la profondeur", "Tu comptes un seul trajet. La salve descend jusqu’au fond, puis remonte : l’écho a fait l’aller et le retour."],
          ["deux fois la profondeur", "Oui : elle descend jusqu’au fond, puis remonte.", 1],
          ["la moitié de la profondeur", "Tu as inversé le facteur 2. La distance parcourue est le double de la profondeur, pas la moitié."],
        ]),
        apres: { tex: [[tx`2L=v\,\Delta t`, "2L = v·Δt"], [tx`L=\dfrac{${TN(SONDE.v)}\times${TN(SONDE.dt, 3)}}{2}`, `L = ${sV} × ${sDt2} / 2`], [tx`L=${TN(SONDE.L)}\ \mathrm{m}`, `L = ${sL} m`]] },
      } },

    /* ===== 9. Retour à l'énigme (1 étape) ===== */
    { cle: "retour", beat: 9, scene: "corde", set: CO({ tit: "Retour à l’énigme", sub: `ruban à ${fr(X_RUBAN, 2)} m · *τ* = ${fr(X_RUBAN / V, 2)} s`, rub: [{ x: X_RUBAN, l: "M" }], film: X_RUBAN, ys: "grand", ysp: 1, ym: 1, trace: 1, t: 0 }),
      seq: [{ p: { t: 1.0 }, d: 5000, w: 300 }, { p: { dec: 1 }, d: 700 }],
      text: ["La même course revient.", `Le film du ruban est celui de la main, décalé de ${tauS} s ; sa trace est restée verticale, à ${fr(X_RUBAN, 2)} m.`,
        { t: "Une onde transporte un geste et de l’énergie, pas de matière : chaque point refait le geste de la source, plus tard de *τ* = *d*/*v*.", fort: true }] },

    /* ===== 10. Au bac (6 étapes) ===== */
    { cle: "bac", beat: 10, scene: "courbe", set: CB({ jeu: "bac22n", tit: "Sujet 2022 N, Ex. 2, partie 1", sub: `*L* = ${s22L} cm`, etal: 1 }), sujet: "l’étalonnage de l’axe du temps n’est pas une durée",
      text: ["Voici l’énoncé et les questions, cités tels quels : l’énoncé se déplie et se replie."],
      html: () => enonce(
        `Pour déterminer la célérité des ondes sonores dans l’air, on réalise le montage expérimental représenté sur le schéma de la figure 1. Ce montage est constitué d’un émetteur ${mat("E", "E")} et d’un récepteur ${mat("R", "R")} d’ondes sonores distants de ${mat("L = 85\\ \\text{cm}", "L = 85 cm")}. Une onde sonore émise par ${mat("E", "E")}, se propageant dans l’air, est reçue par ${mat("R", "R")}.`,
        `On visualise à l’aide d’un système d’acquisition informatisé, à la fois, le signal (a) émis et le signal (b) reçu (figure 2).`,
        `1. Recopier le numéro de la question et répondre par vrai ou faux.<br>1.1. (0,25) L’onde sonore est une onde transversale.<br>1.2. (0,25) L’onde sonore ne se propage pas dans le vide.`,
        `2. (0,25) Déterminer la durée ${mat("\\Delta t", "Δt")} mise par le signal pour arriver au récepteur ${mat("R", "R")}.`,
        `3. (0,5) Calculer la célérité ${mat("v", "v")} des ondes sonores dans l’air.`,
      ),
      pari: {
        label: "Pour la question 2, le premier geste est…",
        ...VF([
          ["lire l’étalonnage de l’axe du temps", true, "Oui : la double flèche donne la durée d’une division, c’est l’échelle de l’écran."],
          ["lire Δ*t* sur la double flèche", false, "Tu as pris l’étalonnage pour la durée cherchée. La double flèche couvre une seule division : elle donne l’échelle, pas le trajet.", "La double flèche couvre une seule division : donne-t-elle le trajet du signal ?"],
          [`écrire Δ*t* = *L*/*v* avec ${vAir} ${um}`, false, "Tu utilises une valeur que le sujet ne donne pas. *v* est demandée à la question 3 : elle n’est pas donnée.", "*v* est demandée à la question 3 : est-elle donnée ?"],
        ]),
        apres: { html: "<p>La double flèche couvre une division : c’est un étalonnage, pas une durée à lire.</p>" },
      } },
    { cle: "bac-ed", beat: 10, scene: "courbe", set: CB({ jeu: "bac22n", tit: "Sujet 2022 N, Ex. 2, partie 1", sub: `*L* = ${s22L} cm`, etal: 1 }),
      text: ["Voici la rédaction attendue, ligne à ligne.", `Barème imprimé du sujet : ${b22.join(" + ")} point.`],
      deriv: [
        { tex: tx`\text{1.1 : faux}`, alt: "1.1 : faux", r: "le son est une onde longitudinale" },
        { tex: tx`\text{1.2 : vrai}`, alt: "1.2 : vrai", r: "une onde mécanique a besoin d’un milieu matériel" },
        { tex: tx`1\ \text{div}=${TN(S22.div * 1000, 1)}\ \text{ms}`, alt: `1 div = ${s22d} ms`, r: "la double flèche est un étalonnage, pas une durée" },
        { tex: tx`\Delta t=${s22n}\times${TN(S22.div * 1000, 1)}\ \text{ms}`, alt: `Δt = ${s22n} × ${s22d} ms`, r: `${s22n} divisions entre les deux débuts` },
        { tex: tx`v=\dfrac{L}{\Delta t}`, alt: "v = L/Δt", r: "l’expression littérale d’abord ; Δt = " + s22dt + " ms" },
        { tex: tx`v=\dfrac{${TN(S22.L, 2)}}{${TN(S22.dt * 1000, 1)}\times10^{-3}}`, alt: `v = ${s22L2} / (${s22dt} × 10⁻³)`, r: "L en mètres, Δt en secondes" },
        { tex: tx`v=${TN(S22.v)}\ \mathrm{m\cdot s^{-1}}`, alt: `v = ${s22v} m·s⁻¹`, r: "résultat avec son unité" },
      ] },
    { cle: "bac2-tau", beat: 10, scene: "courbe", set: CB({ jeu: "bac24r", tit: "Sujet 2024 R, Ex. 2", sub: `*d* = ${s24d} m · ${bDiv} ms par division`, fig1: 1, fig2: 1 }), sujet: "τ se lit entre deux débuts de salve",
      text: ["Sujet de la session de rattrapage 2024. Voici l’énoncé et la question 3 : l’énoncé se déplie et se replie."],
      html: () => enonce(
        `On réalise l’expérience suivante avec deux microphones M1 et M2 distants de ${mat("d = 2{,}85\\ \\text{m}", "d = 2,85 m")} et reliés aux voies A et B d’un oscilloscope à mémoire. Entre ces deux microphones, un émetteur produit des salves de son. L’émetteur est à la distance ${mat("\\ell", "ℓ")} du microphone M1. L’émetteur, M1 et M2 sont alignés. (Figure 1).`,
        `Les oscillogrammes obtenus sur les deux voies A et B de l’oscilloscope sont représentés sur la figure 2. La sensibilité horizontale de l’oscilloscope est réglée à ${mat("0{,}5\\ \\text{ms}", "0,5 ms")} par division.`,
        `<b>Donnée :</b> La célérité du son dans l’air est ${mat("v = 340\\ \\text{m.s}^{-1}", "v = 340 m.s⁻¹")}.`,
        `3. (0,5 pt) Déterminer le retard temporel ${mat("\\tau", "τ")} avec lequel le son arrive en M2 par rapport à M1.`,
      ),
      pari: {
        label: ix("*τ* = ?"),
        reveal: [{ p: { rep: 1 }, d: 700 }],
        ...VF([
          [`${s24tau} ms`, true, `Oui : ${s24n} divisions de ${bDiv} ms séparent les deux débuts.`],
          [`${s24F} ms`, false, "Tu as pris le début de A et la fin de B. Compare deux débuts.", "Où commence la salve B, et où finit-elle ?"],
          [`${s24Lg} ms`, false, "Tu as lu la largeur d’une salve, une division. Le retard compte les divisions entre les deux débuts.", "Combien de divisions séparent le début de A du début de B ?"],
        ]),
        apres: { html: `<p>Le retard se lit entre les deux débuts : ${s24n} divisions de ${bDiv} ms.</p>` },
      } },
    { cle: "bac2-l", beat: 10, scene: "courbe", set: CB({ jeu: "bac24r", tit: "Sujet 2024 R, Ex. 2", sub: `*d* = ${s24d} m · *v* = ${s24v} ${sv(um)} · *τ* = ${s24tau} ms`, fig1: 1, fig2: 1, rep: 1 }), sujet: "τ = (d − 2ℓ)/v : deux trajets",
      text: ["La question 4 demande la valeur de ℓ. Il faut d’abord écrire *τ* en fonction de ℓ."],
      deriv: [
        { tex: tx`t_1=\dfrac{\ell}{v}`, alt: "t₁ = ℓ/v", r: "le son atteint M_{1} au bout de *t*_{1} : trajet émetteur → M_{1}" },
        { tex: tx`t_2=\dfrac{d-\ell}{v}`, alt: "t₂ = (d − ℓ)/v", r: "il atteint M_{2} au bout de *t*_{2} : trajet émetteur → M_{2}" },
      ],
      pari: {
        label: "*τ*, retard de M_{2} sur M_{1} :",
        ...VF([
          ["*τ* = (*d* − 2ℓ)/*v*", true, "Oui : *τ* = *t*_{2} − *t*_{1}, la différence de deux trajets."],
          ["*τ* = (2ℓ − *d*)/*v*", false, "Tu as pris le retard de M_{1} sur M_{2}. (A) est à gauche de (B) : M_{1} reçoit le son en premier.", "*τ* est positif ici : lequel des deux trajets est le plus long ?"],
          ["*τ* = *d*/*v*", false, "C’est le montage où les deux micros sont du même côté. Ici l’émetteur est entre eux : compare les deux trajets.", "*τ* compare deux arrivées : *t*_{2} − *t*_{1}."],
        ]),
        apres: { tex: [[tx`\tau=\dfrac{d-2\ell}{v}`, "τ = (d − 2ℓ)/v"]], html: "<p>ℓ se tire de cette relation à la question suivante.</p>" },
      } },
    { cle: "bac2-num", beat: 10, scene: "courbe", set: CB({ jeu: "bac24r", tit: "Sujet 2024 R, Ex. 2", sub: `*d* = ${s24d} m · *v* = ${s24v} ${sv(um)} · *τ* = ${s24tau} ms`, fig1: 1, fig2: 1, rep: 1 }), sujet: "isoler ℓ : (d − v·τ)/2",
      text: ["On isole ℓ dans l’expression précédente, puis on calcule."],
      html: () => copie(`4. (0,75 pt) Déterminer la valeur de ${mat("\\ell", "ℓ")}.`),
      pari: {
        label: "ℓ = ?",
        ...VF([
          [`${s24l} m`, true, `Oui : ℓ = (${s24d} − ${s24vt}) / 2.`],
          [`${s24lF1} m`, false, "Tu as ajouté *v*·*τ* à *d* au lieu de le retrancher. De 2ℓ = *d* − *v*·*τ*, on tire (*d* − *v*·*τ*)/2.", "Dans τ = (d − 2ℓ)/v, que devient 2ℓ quand on isole ?"],
          [`${s24lF2} m`, false, "Tu as oublié de diviser par 2 : on trouve 2ℓ, pas ℓ.", "*d* − *v*·*τ* vaut 2ℓ : que reste-t-il à faire ?"],
        ]),
        apres: { tex: [[tx`2\ell=d-v\,\tau`, "2ℓ = d − v·τ"], [tx`\ell=\dfrac{${TN(S24.d, 2)}-${TN(S24.vtau, 2)}}{2}`, `ℓ = (${s24d} − ${s24vt}) / 2`], [tx`\ell\approx${TN(S24.lAff, 2)}\ \mathrm{m}`, `ℓ ≈ ${s24l} m`]],
          html: `<p>ℓ ≈ ${s24l} m. Contrôle : 0 &lt; ℓ &lt; <i>d</i>/2, et M<sub>1</sub>, plus proche, reçoit le son en premier. L’expression littérale avant le nombre.</p>` },
      } },
    { cle: "bac-redige", beat: 10, scene: "courbe", set: CB({ jeu: "bac18n", tit: "Sujet 2018 N, Ex. II", sub: "" }), sujet: "rédiger : τ, différence de deux durées sur la même distance",
      text: ["Bac PC 2018, session normale, exercice II, question 3. Une question neuve, à rédiger sur ta feuille."],
      html: () => enonce(
        "Les ondes mécaniques se propagent seulement dans un milieu matériel, et leur célérité (vitesse de propagation) croît avec la densité du milieu où elles se propagent.",
        `Pour déterminer la valeur approximative de la célérité ${mat("V_p", "V_p")} d’une onde ultrasonore dans le pétrole liquide, on réalise l’expérience suivante : Dans une cuve contenant du pétrole, on fixe à l’une de ses extrémités deux émetteurs ${mat("E_1", "E₁")} et ${mat("E_2", "E₂")} qui sont reliés à un générateur GBF. À l’instant ${mat("t_0 = 0", "t₀ = 0")}, les deux émetteurs émettent chacun une onde ultrasonore, une se propage dans l’air et l’autre dans le pétrole. À l’autre extrémité de la cuve, on place deux récepteurs ${mat("R_1", "R₁")} et ${mat("R_2", "R₂")}, l’un dans l’air et l’autre dans le pétrole. Les récepteurs sont à une distance ${mat("L", "L")} des émetteurs. […]`,
        `<b>Données :</b> les deux ondes parcourent la même distance <span class="nw">${mat("L = 1{,}84\\ \\text{m}", "L = 1,84 m")} ;</span> la célérité des ultrasons dans l’air : <span class="nw">${mat("V_{air} = 340\\ \\text{m.s}^{-1}", "V_air = 340 m.s⁻¹")} ;</span> […]`,
        `2. […] déterminer la valeur du retard temporel ${mat("\\tau", "τ")} entre les deux ondes reçues.`,
      ) + copie(`3. (${fr(S18.bareme, 2)} pt) Montrer que l’expression de ${mat("\\tau", "τ")} s’écrit sous la forme : <span class="nw">${mat("\\tau = L\\left(\\dfrac{1}{V_{air}} - \\dfrac{1}{V_p}\\right)", "τ = L(1/V_air − 1/V_p)")}.</span>`),
      redige: {
        sur: S18.bareme, p: { rep: 1 }, consigne: "Prends une feuille. Écris ta démonstration comme au bac : une ligne par idée. Ensuite, on compare.",
        indices: ["Les deux ondes partent ensemble et parcourent la même distance. Écris la durée de chaque trajet.", ix("La durée d’un trajet est la distance divisée par la célérité. Cherche ensuite quelle onde arrive la dernière : *τ* est positif.")],
        lignes: [
          { t: ix("J’ai écrit les deux durées : <span class=\"nw\">*t*_{air} = *L*/*V*_{air}</span> et <span class=\"nw\">*t*_{p} = *L*/*V*_{p}</span>."), p: 0.25 },
          { t: ix("J’ai dit quelle onde arrive la dernière : celle de l’air. D’après l’énoncé, la célérité y est plus petite que dans le pétrole. Donc <span class=\"nw\">*τ* = *t*_{air} − *t*_{p}</span>."), p: 0.25 },
          { t: ix("J’ai remplacé, puis mis *L* en facteur, jusqu’à l’expression du sujet."), p: 0.25 },
        ],
        note: `Le sujet compte ${fr(S18.bareme, 2)} point pour cette question. Le partage ligne par ligne est le nôtre.`,
      } },

    /* ===== 11. Bilan (4 étapes) ===== */
    { cle: "q1", beat: 11, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "l’écho : deux trajets",
      text: ["Lis la copie, puis réponds."],
      verifie: {
        label: "Quelle erreur la copie contient-elle, s’il y en a une ?",
        ...VF([
          [`les deux trajets : *L* = *v*·Δ*t*/2 = ${cq1J} m`, true, `Oui : entre l’émission et l’écho, l’onde fait l’aller et le retour, donc <span class="nw">*L* = *v*·Δ*t*/2 = ${cq1J} m</span>.`],
          [`le facteur 2 : *L* = 2·*v*·Δ*t* = ${cq1D} m`, false, "Tu as multiplié par 2 au lieu de diviser. La distance parcourue est le double de la profondeur.", "La distance parcourue est-elle le double ou la moitié de la profondeur ?"],
          ["aucune : *L* = *v*·Δ*t* pour un écho", false, "Pour un écho, *v*·Δ*t* est la distance de l’aller et du retour, pas la profondeur.", "Combien de trajets la salve fait-elle entre l’émission et l’écho ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q2", beat: 11, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "la définition d’une onde longitudinale",
      text: ["Lis la copie, puis réponds."],
      verifie: {
        label: "Quelle erreur la copie contient-elle, s’il y en a une ?",
        ...VF([
          ["aucune : les deux directions coïncident", true, "Oui : dans une onde longitudinale, par définition, les deux directions coïncident ; le son en est un exemple."],
          ["les directions : elles sont perpendiculaires", false, "Perpendiculaires, c’est la définition d’une onde transversale. La copie dit bien « la même direction ».", "Dans une onde longitudinale, que dit-on de la direction de la perturbation ?"],
          ["l’exemple : le son dans l’air est transversal", false, "Le son est une onde longitudinale : l’air se comprime et se dilate dans la direction de propagation.", "Dans quelle direction l’air se comprime-t-il ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q3", beat: 11, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "y_B(t) = y_A(t − τ)",
      text: ["Lis la copie, puis réponds."],
      verifie: {
        label: "Quelle erreur la copie contient-elle, s’il y en a une ?",
        ...VF([
          ["le signe : *y*_{B}(*t*) = *y*_{A}(*t* − *τ*)", true, "Oui : B refait le geste de A plus tard, donc *y*_{B}(*t*) = *y*_{A}(*t* − *τ*)."],
          ["la place de *τ* : *y*_{B}(*t*) = *y*_{A}(*t*) − *τ*", false, "Tu as retranché *τ* à l’élongation. *τ* est une durée : il se place dans la parenthèse, avec *t*.", "*τ* est-il une durée ou une hauteur ?"],
          ["aucune : B est en retard, on ajoute *τ*", false, "Tu as lu « retard » comme « on ajoute ». B refait ce que A faisait plus tôt : on retranche *τ* à l’instant.", "À *t*, que faisait A, un temps *τ* plus tôt ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "fin", beat: 11, scene: "end", seq: [{ p: { n: 6 }, d: 3600, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* Le noyau fond l'état de la scène d'une étape à l'autre (750 ms) : sur un jeu qui change de dessin, ce fondu montrerait un
     état faux (une corde qui se transforme en ressort). Les scènes `corde` et `courbe` sautent donc directement à l'état de
     départ (d = 1 ms) ; les animations sont dans `seq` et `reveal`. */
  STEPS.forEach((st) => { if ((st.scene === "corde" || st.scene === "courbe") && st.d == null) st.d = 1; });

  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/(\d) %/g, "$1\u00a0%").replace(/(\d|<\/sup>) (m·s⁻¹|m\.s⁻¹|kg|min|ms|cm|N|m|s|pt|divisions|div)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2")
      .split(/(<[^>]+>)/).map((x, i) => (i % 2 ? x : esp(x))).join("")   // espace fine devant « = » et « − », hors balises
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
  });

  /* ---------- fiches de mots ---------- */
  const mots = {
    perturbation: { t: "perturbation", d: "Une déformation passagère du milieu : la bosse sur la corde, la compression d’un ressort. Elle part de la source et se transmet de proche en proche." },
    ondemeca: { t: "onde mécanique", d: "La propagation d’une perturbation dans un milieu matériel. Elle a besoin d’un milieu : elle ne se propage pas dans le vide." },
    transversale: { t: "onde transversale", d: "Une onde est transversale si la perturbation se fait perpendiculairement à la direction de la propagation." },
    longitudinale: { t: "onde longitudinale", d: "Une onde est longitudinale si la perturbation se fait dans la même direction que celle de la propagation." },
    front: { t: "front", d: "Sur une corde, le point le plus avancé atteint par la perturbation. À la surface de l’eau, l’ensemble des points atteints au même instant : un cercle centré sur la source." },
    celerite: { t: "célérité", d: `La célérité <i>v</i> d’une onde est la distance parcourue par la perturbation divisée par la durée du parcours. Elle dépend du milieu. En ${CANON.annee}, l’Académie des sciences mesure la célérité du son avec des tirs de canon : ${fr(CANON.v, 0)} m·s⁻¹ à ${fr(CANON.theta, 0)} °C, sans vent.` },
    amplitude: { t: "amplitude", d: `La valeur maximale de l’élongation : la hauteur de la bosse, ${hS} cm pour le geste de la main, ${hh2} cm pour le geste deux fois plus haut.` },
    progressive: { t: "onde progressive", d: DEF_PROG },
    retard: { t: "retard temporel", d: "Le retard temporel <i>τ</i> d’un point est la durée que la perturbation met pour l’atteindre depuis la source : <i>τ</i> = <i>d</i>/<i>v</i>." },
    elongation: { t: "élongation", d: "La hauteur d’un point au-dessus de sa position de repos." },
    salve: { t: "salve", d: "Un son très bref." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(m.d); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["q1", "les deux trajets de l’écho"], ["q2", "la définition d’une onde longitudinale"], ["q3", "le signe de y_{M}(t) = y_{S}(t − τ)"]];
    const res = Q.map(([k]) => ctx.juste(k));
    const ligne = `${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
    const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(Q[i][1])}</li>`).join("");
    const bets = [];
    const a = bet("ruban-pari"); if (a != null) bets.push(a ? "tu savais que le ruban revient à sa place" : "tu pensais que la bosse emportait la corde");
    const b = bet("ou-pari"); if (b != null) bets.push(b ? "tu avais vu que la perturbation avance à vitesse constante" : "la vitesse constante de la bosse t’avait surpris");
    const c = bet("film-pari"); if (c != null) bets.push(c ? "tu avais prévu que le film de M est décalé vers la droite" : "le sens du décalage du film t’avait surpris");
    const d = bet("photo-pari"); if (d != null) bets.push(d ? "tu avais vu que la photo est le geste retourné" : "la photo retournée t’avait surpris");
    const e = bet("echo-pari"); if (e != null) bets.push(e ? "tu savais que l’écho fait deux trajets" : "les deux trajets de l’écho t’avaient surpris");
    return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/ondes-progressives/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${ix(bets.join(" ; "))}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Matière, énergie, milieu, transversale et longitudinale : exercice 1.</li><li>*τ* = *d*/*v*, conversions, front : exercice 2.</li><li>*y*_{M}(*t*) = *y*_{S}(*t* − *τ*), sens du mouvement, film de M : exercice 3.</li><li>Photos d’une corde : exercice 4.</li><li>Oscillogramme, montage : exercice 5.</li><li>Écho, deux micros, deux milieux : exercice 6.</li></ol></div>')}</details>`;
  }

  /* ---------- le curseur de M, à `glisse-M` ---------- */
  S.gm = new Set();
  const iM0 = GLISSE.xs.indexOf(FILM.x);
  const CTL = {
    M: {
      html: () => `<div class="ctl"><div class="op-cur">
<label><span><i>d</i></span><input id="sl-M" type="range" min="0" max="${GLISSE.xs.length - 1}" step="1" value="${S.gmi != null ? S.gmi : iM0}" aria-label="Position de M, en mètres"><output id="so-M" for="sl-M">${fr(GLISSE.xs[S.gmi != null ? S.gmi : iM0], 2)} m</output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn alt" id="pas-M">Position suivante</button><button type="button" class="ctl-btn" id="rel-M">Relancer</button></div>
<p class="say fort" id="op-conclu"${S.gm.size >= 3 ? "" : " hidden"}>Plus loin, le film glisse plus à droite ; sa forme ne change pas.</p></div>`,
      init() {
        const sc = scenes.corde, inp = $("#sl-M"), out = $("#so-M");
        if (!inp) return;
        const poser = () => {
          const i = Number(inp.value), x = GLISSE.xs[i];
          S.gmi = i;
          out.textContent = `${fr(x, 2)} m`;
          sc.p.rub = [{ x, l: "M" }]; sc.p.film = x; sc.p.t = FILM.axe; sc.p.dec = 1; sc.p.ym = 1;
          sc.p.lect = `*d* = ${fr(x, 2)} m · *τ* = ${fr(x / V, 2)} s`;
          sc.render();
        };
        inp.addEventListener("input", () => {
          ctx.stop(); S.gm.add(Number(inp.value)); poser();
          if (S.gm.size >= 3) { const c = $("#op-conclu"); if (c) c.hidden = false; }
          ctx.majNav();
        });
        $("#pas-M").addEventListener("click", () => { inp.value = String((Number(inp.value) + 1) % GLISSE.xs.length); inp.dispatchEvent(new Event("input", { bubbles: true })); });
        $("#rel-M").addEventListener("click", () => {
          ctx.stop(); sc.p.t = 0; sc.p.dec = 0; sc.render();
          ctx.tween(sc, { t: FILM.axe, dec: 1 }, FILM.axe * RALENTI * 1000);
        });
        poser();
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
    autrement: AUTREMENT,
    BEATS, STEPS, CTL, mots,
    reset() { S.gm = new Set(); S.gmi = null; },
    plain: (s) => s.replace(/τ/g, " tau ").replace(/→/g, " vers ").replace(/m·s⁻¹/g, " mètres par seconde ").replace(/m\.s⁻¹/g, " mètres par seconde ").replace(/ℓ/g, " ell "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
