/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Satellites et planètes », V3 (plan : docs/refonte/specs/satellites.md).
 *
 * Neuf parties, 38 étapes : l'énigme (un stylo flotte dans la station ; le canon de Newton), ce qu'il faut savoir, la
 * force, le mouvement, Kepler, le satellite immobile dans le ciel, le retour à l'énigme, trois sujets du bac (PC 2025 N,
 * 2012 R, 2022 N), le bilan. Programme SM et PC.
 *
 * Quand le bac dit « calculer » ou « déterminer la valeur », l'élève tape son nombre (`ctl: "calc"`, patron repris de
 * radioactivite-moteur.js) : une erreur connue est nommée à son résultat.
 *
 * Les scènes vivent dans satellites-scenes-{a,b}.js, les données sourcées et les calculs dans satellites-outils.js : AUCUN
 * nombre affiché n'est écrit à la main ici. Le déroulé est dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur (rendu KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { lireNombre, proche } from "./exercices/nombre.js";
import { AUTREMENT } from "./satellites-autrement";
import {
  fr, TN, TS, sciF, outilsMvt, MT, RT, GMT, SAV, SAV_AN, SAV_F1, SAV_F2, G0, V_RAS, CHUTE, H_ST, ST, G_SOL, G_PART, G_FH, G_F1,
  V_ST3, T_ST, T_FH, T_F2PI, T_OBS, PENTE, PENTE_M, RAP_T, UN, N25, R12, N22, GU, lireGrandeur,
} from "./satellites-outils";
import { scenesA } from "./satellites-scenes-a";
import { scenesB } from "./satellites-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const uv = "m·s⁻¹", ua = "m·s⁻²";
  const milliers = (x) => fr(x, 0).replace(/(\d)(?=(\d{3})+$)/g, "$1\u202f");
  const km = (x) => milliers(x / 1e3), RTk = km(RT), HSk = km(H_ST), RSk = km(ST.r);
  const GMs = sciF(GMT, 2), rS = sciF(ST.r, 2), vS = sciF(V_ST3, 2);
  const pt = (b) => fr(b, b * 4 % 2 ? 2 : b % 1 ? 1 : 0);
  const b25 = N25.bareme.map(pt);
  const PI2 = 2 * Math.PI;

  /* ---------- les pièges du bilan (scène `quiz`) ---------- */
  const QUIZ = [
    { titre: "Une copie", tag: "montrer que le mouvement est uniforme", big: "« *F⃗* est dirigée vers le centre,", sub: "la trajectoire est un cercle, donc *v* est constante »", r1: "sur *u⃗* : 0 = *m*·d*v*/d*t*", r2: "c’est cette ligne qui prouve *v* constante" },
    { titre: "Une copie", tag: "deux satellites de la Terre", big: "« *T*_{1}²/*h*_{1}³ = *T*_{2}²/*h*_{2}³,", sub: "d’après la troisième loi de Kepler »", r1: "*T*_{1}²/(*R*_{T} + *h*_{1})³ = *T*_{2}²/(*R*_{T} + *h*_{2})³", r2: "*r* part du centre de la Terre, pas du sol" },
  ];
  const FIN = [
    ["*F⃗* = −*G*·*M*·*m*/*r*²·*e⃗*, vers l’astre", "*r* part du centre : *r* = *R* + *h*"],
    ["Un satellite tombe sans cesse", "tout ce qui est à bord tombe avec lui : tout flotte"],
    ["*F⃗* est perpendiculaire à *v⃗*", "sur *u⃗* : 0 = *m*·d*v*/d*t*, le mouvement est uniforme"],
    ["*v* = √(*G*·*M*/*r*)", "sans la masse du satellite ; plus haut, plus lent"],
    ["*T*²/*r*³ = 4π²/(*G*·*M*)", "la même valeur autour d’un même astre central"],
    ["Ellipse, foyer, aires égales", "plus près du Soleil, la planète va plus vite"],
    ["Avant de calculer : *T* en s, *r* en m", "*T* et *r* donnent la masse de l’astre central"],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O, QUIZ, FIN);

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
  const sv = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}").replace(/⁻³/g, "^{−3}");   // texte de scène : exposants en balisage

  /* l'état complet du jeu : la scène garde ses paramètres d'une étape à l'autre, on les pose donc tous */
  const C = (decor, o) => ({ jeu: "orbite", decor, tit: "", sub: "", lect: "", rv: 0, c2: 0, c3: 0, c4: 0, A: 110, r1: 225, nA: "Terre", nS: "satellite", nR: "*R*_{T}", nh: "*h*", th: 45, tr: 0, nt: 1, ev: 0, f: 0, va: 0, fr: 0, co: 0, cr: 0, mo: 0, ast: 0, s2: "", r2: 240, ge: 0, ...o });
  const pasEchelle = "échelle non respectée";

  /* ---------- les 9 parties (38 étapes) ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "La force", court: "Force" },
    { name: "Le mouvement", court: "Mouvement" },
    { name: "Les lois de Kepler", court: "Kepler" },
    { name: "Immobile dans le ciel", court: "Immobile" },
    { name: "Retour à l’énigme", court: "Retour" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme (2 étapes) ===== */
    { cle: "station-pari", beat: 0, scene: "mobile", set: C("station", { tit: "La station spatiale", sub: pasEchelle }),
      text: [`La station spatiale tourne autour de la Terre, à environ ${HSk} km d’altitude. À bord, un astronaute lâche un stylo : il flotte.`],
      pari: {
        label: "Là-haut, la Terre attire le stylo…",
        tranche: "inverse-carre",
        ...BET([
          ["plus du tout", "Pari noté : tu penses que flotter veut dire ne plus être attiré. On calculera."],
          ["dix fois moins qu’au sol", "Pari noté : tu penses que l’attraction baisse vite avec l’altitude. On calculera."],
          ["presque autant qu’au sol", "Pari noté : il faudra alors expliquer pourquoi il flotte. On calculera.", 1],
        ]),
      } },
    { cle: "canon-pari", beat: 0, scene: "mobile", set: C("canon", { tit: "Le canon de Newton", sub: pasEchelle }),
      text: ["Newton imagine un canon en haut d’une montagne très haute. Il tire à l’horizontale. Le premier boulet retombe.", "Il tire ensuite de plus en plus vite. On néglige l’air."],
      pari: {
        label: "Un boulet assez rapide…",
        reveal: [{ p: { c2: 1 }, d: 1500 }, { p: { c3: 1 }, d: 2000 }, { p: { c4: 1 }, d: 3600 }],
        ...BET([
          ["finit toujours par toucher le sol", "Tu penses qu’un objet lancé retombe toujours sur le sol. Mais la Terre est ronde : le sol se dérobe sous lui."],
          ["revient derrière le canon", "Il a fait le tour de la Terre sans la toucher. C’est un satellite.", 1],
          ["s’éloigne tout droit de la Terre", "Tu penses qu’un objet rapide échappe à l’attraction. La Terre l’attire encore : sa trajectoire se courbe."],
        ]),
        apres: { html: "<p>Ce boulet ne touche jamais le sol. Personne ne le pousse, pourtant. Alors, qu’est-ce qui le garde en l’air ?</p>" },
      } },

    /* ===== 1. Ce qu'il faut savoir (1 étape) ===== */
    { cle: "sav-freinet", beat: 1, scene: "mobile", set: C("virage", { tit: "Un virage", sub: "à vitesse constante" }), sujet: "l’accélération normale v²/ρ",
      text: ["Le boulet tourne en rond. Avant de l’expliquer, un rappel sur les virages.", `Une voiture prend un virage de rayon ${fr(SAV.r, 0)} m, à la vitesse constante de ${fr(SAV.v, 0)} ${uv}.`],
      verifie: {
        label: "Son accélération normale vaut…",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          [`${fr(SAV_AN, 1)} ${ua}`, true, `Oui : *a*_{N} = *v*²/ρ = ${fr(SAV.v, 0)}²/${fr(SAV.r, 0)} = ${fr(SAV_AN, 1)} ${ua}.`],
          [`${fr(SAV_F1, 2)} ${ua}`, false, "Tu as divisé *v* par ρ. La vitesse est au carré dans *a*_{N}.", "Quelle est l’unité de *v*/ρ ? Est-ce celle d’une accélération ?"],
          [`${fr(SAV_F2, 1)} ${ua}`, false, "Tu as divisé ρ par *v*. Ce rapport est une durée, en secondes.", "Si le virage est plus serré, l’accélération est-elle plus grande ou plus petite ?"],
        ]),
        apres: {
          tex: [[tx`a_N=\dfrac{v^2}{\rho}\ ;\ a_T=\dfrac{\mathrm{d}v}{\mathrm{d}t}`, "a_N = v²/ρ ; a_T = dv/dt"]],
          get html() { return ctx.juste("sav-freinet") ? `<button type="button" class="ctl-btn alt saut" data-aller="seconde">Je le sais : passer à la suite →</button>` : `<p>*a⃗* pointe vers le centre du virage.</p>`; },
        },
      } },

    /* ===== 2. La force (6 étapes) ===== */
    { cle: "seconde", beat: 2, scene: "mobile", set: C("seconde", { tit: "La première seconde", sub: pasEchelle }), ctl: "calc", sujet: "la chute en une seconde, ½·g·t²",
      text: [`Un boulet part à l’horizontale, au ras du sol, à ${fr(V_RAS / 1e3, 1)} km·s⁻¹. On néglige l’air.`, `Une vitesse horizontale ne change rien à la chute : il tombe de ½·*g*·*t*², avec *g* = ${fr(G0, 1)} ${ua}.`, "De combien tombe-t-il pendant la première seconde ?"] },
    { cle: "referentiel", beat: 2, scene: "mobile", set: C("reperes", { tit: "D’où regarder ?", sub: pasEchelle }), sujet: "choisir le référentiel",
      text: ["Trois référentiels possibles. Le [[terrestre|terrestre]] est lié au sol. Le [[geocentrique|géocentrique]] est lié au centre de la Terre, avec des axes vers trois étoiles lointaines.", "L’[[heliocentrique|héliocentrique]] est lié au centre du Soleil, avec les mêmes directions."],
      pari: {
        label: "Pour étudier la station, on choisit…",
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          ["le référentiel géocentrique", true, "Oui : la station tourne autour du centre de la Terre."],
          ["le référentiel terrestre", false, "Le sol tourne avec la Terre, en un jour. Vue du sol, la trajectoire de la station n’est plus un simple cercle.", "Le sol est-il immobile par rapport aux étoiles ?"],
          ["le référentiel héliocentrique", false, "Vue du Soleil, la station fait en plus le tour du Soleil avec la Terre. C’est trop compliqué.", "Autour de quel point la station fait-elle un cercle ?"],
        ]),
        apres: { html: "<p>Pour une planète, on prend l’héliocentrique. Dans une copie, on ajoute : « supposé galiléen ».</p>" },
      } },
    { cle: "gravitation", beat: 2, scene: "mobile", set: C("orbite", { ev: 1, tit: "La Terre attire le satellite", sub: "*e⃗* : vecteur unitaire" }), sujet: "la loi de gravitation sous sa forme vectorielle",
      text: ["Deux corps s’attirent. Entre la Terre (masse *M*_{T}) et un satellite (masse *m*), la force a pour valeur *F* = *G*·*M*_{T}·*m*/*r*². La distance *r* sépare leurs centres.", "Le vecteur unitaire *e⃗* va de la Terre vers le satellite."],
      pari: {
        label: ix("La force de la Terre sur le satellite s’écrit *F⃗* = …"),
        reveal: [{ p: { f: 1 }, d: 1000 }],
        ...VF([
          ["−*G*·*M*_{T}·*m*/*r*²·*e⃗*", true, "Oui : *F⃗* va vers la Terre, donc à l’opposé de *e⃗*."],
          ["*G*·*M*_{T}·*m*/*r*²·*e⃗*", false, "Cette force s’éloigne de la Terre. Or la Terre attire.", "*F⃗* et *e⃗* ont-ils le même sens ?"],
          ["*G*·*M*_{T}·*m*/*r*²", false, "C’est la valeur de la force, un nombre. À gauche, il y a un vecteur.", "Que faut-il des deux côtés du signe égal ?"],
        ]),
        apres: { html: "<p>*G* = 6,67 × 10^{−11} N·m²·kg^{−2} : la constante de gravitation universelle, la même partout.</p>".replace("6,67", fr(GU * 1e11, 2)) },
      } },
    { cle: "rayon", beat: 2, scene: "mobile", set: C("orbite", { nS: "station", co: 1, nh: `${HSk} km`, nR: `${RTk} km`, A: 125, tit: "La distance *r*", sub: pasEchelle }), sujet: "r = R + h, depuis le centre",
      text: [`La station est à ${HSk} km du sol. Le rayon de la Terre est *R*_{T} = ${RTk} km.`],
      pari: {
        label: ix("Dans *F* = *G*·*M*_{T}·*m*/*r*², *r* vaut…"),
        reveal: [{ p: { cr: 1 }, d: 700 }],
        ...VF([
          [`${RSk} km`, true, "Oui : *r* = *R*_{T} + *h*, du centre de la Terre à la station."],
          [`${HSk} km`, false, "C’est l’altitude *h*, comptée depuis le sol. *r* se compte depuis le centre.", "D’où part *r* : du sol, ou du centre de la Terre ?"],
          [`${km(RT - H_ST)} km`, false, "Tu as soustrait l’altitude. La station est au-dessus du sol, donc plus loin du centre que le sol.", "La station est-elle plus près du centre que le sol, ou plus loin ?"],
        ]),
      } },
    { cle: "inverse-carre", beat: 2, scene: "mobile", set: C("orbite", { nS: "station", A: 125, tit: "La pesanteur là-haut", sub: `au sol : *g* = ${sv(`${fr(G_SOL, 1)} ${ua}`)}` }), ctl: "calc", etats: [{ p: { f: 1 } }], sujet: "g = G·M/r² à l’altitude h",
      deriv: [
        { tex: tx`m\,g=\dfrac{G\,M_T\,m}{r^2}`, alt: "m·g = G·M_T·m/r²", r: "le poids est la force de gravitation" },
        { tex: tx`g=\dfrac{G\,M_T}{r^2}`, alt: "g = G·M_T/r²", r: "la masse *m* se simplifie" },
      ],
      text: ["Tu as parié sur l’attraction dans la station. Calcule-la.", `*G*·*M*_{T} = ${GMs} (SI) et *r* = ${rS} m.`] },
    { cle: "flotte-pari", beat: 2, scene: "mobile", set: C("station", { tit: "Pourquoi le stylo flotte", sub: sv(`dans la station, *g* = ${fr(ST.g, 1)} ${ua}`) }),
      text: ["La Terre attire donc le stylo, presque aussi fort qu’au sol. Et pourtant, il flotte."],
      pari: {
        label: "Il flotte dans la cabine, parce que…",
        reveal: [{ p: { rv: 1 }, d: 1200 }],
        ...BET([
          ["une force vers l’extérieur l’équilibre", "Tu imagines une seconde force. Une seule agit sur le stylo : l’attraction de la Terre. Si elle était équilibrée, il irait tout droit."],
          ["la cabine tombe avec lui", "Le stylo et la cabine ont la même accélération. L’un ne rattrape jamais l’autre.", 1],
          ["il est trop léger pour tomber", "Tu relies la chute à la masse. Mais *g* = *G*·*M*_{T}/*r*² ne contient pas la masse de l’objet : un camion flotterait aussi."],
        ]),
        apres: { html: "<p>Imagine un ascenseur dont le câble casse : dedans, tout flotte aussi.</p>" },
      } },

    /* ===== 3. Le mouvement (8 étapes) ===== */
    { cle: "centripete", beat: 3, scene: "mobile", set: C("orbite", { fr: 1, tit: "La base de Freinet", sub: "*u⃗* : tangent · *n⃗* : vers le centre" }), sujet: "la force est centripète : F⃗ = F·n⃗",
      text: ["*u⃗* suit le mouvement. *n⃗* pointe vers le centre de la Terre. *F* est la valeur de la force, un nombre positif."],
      pari: {
        label: ix("*F⃗* s’écrit…"),
        reveal: [{ p: { f: 1 }, d: 1000 }],
        ...VF([
          ["*F*·*n⃗*", true, "Oui : *F⃗* pointe vers le centre, comme *n⃗*. On dit qu’elle est centripète."],
          ["−*F*·*n⃗*", false, "Le signe moins allait avec *e⃗*, qui s’éloigne de la Terre. *n⃗*, lui, pointe déjà vers elle.", "Dans quel sens *n⃗* pointe-t-il ? Et la force ?"],
          ["*F*·*u⃗*", false, "Tu mets la force dans le sens du mouvement. La Terre attire vers son centre.", "Où est la Terre, vue du satellite ?"],
          ["−*F*·*u⃗*", false, "Tu mets la force à l’arrière, comme un frein. La Terre attire vers son centre.", "Où est la Terre, vue du satellite ?"],
        ]),
      } },
    { cle: "moteur-pari", beat: 3, scene: "mobile", set: C("orbite", { mo: 1, tit: "On coupe le moteur", sub: "le satellite est sur son cercle, à la bonne vitesse" }),
      text: ["Un satellite vient d’arriver sur son cercle, à la bonne vitesse. On éteint son moteur."],
      pari: {
        label: "Ensuite, le satellite…",
        reveal: [{ p: { mo: 0 }, d: 400 }, { p: { tr: 1 }, d: 4200 }, { p: { f: 1, va: 1 }, d: 700 }],
        ...BET([
          ["ralentit, puis tombe", "Tu penses qu’il faut pousser pour garder une vitesse. Là-haut, rien ne le freine : sa vitesse reste la même."],
          ["quitte le cercle, tout droit", "Tu penses que le moteur le fait tourner. C’est la Terre qui courbe sa trajectoire, et elle l’attire toujours."],
          ["garde la même vitesse", "Aucune force n’agit le long du mouvement : ni pour l’accélérer, ni pour le freiner.", 1],
        ]),
        apres: { html: "<p>*F⃗* est perpendiculaire à *v⃗*. Elle change la direction de *v⃗*, pas sa valeur.</p>" },
      } },
    { cle: "uniforme", beat: 3, scene: "mobile", set: C("orbite", { fr: 1, f: 1, tit: "La deuxième loi, sur *u⃗*", sub: "référentiel géocentrique supposé galiléen" }), sujet: "montrer que le mouvement est uniforme",
      text: ["Il faut maintenant le démontrer. Le système est le satellite. Une seule force : *F⃗*."],
      deriv: [
        { tex: tx`\vec{F}=m\,\vec{a}`, alt: "F⃗ = m·a⃗", r: "deuxième loi de Newton" },
        { tex: tx`\text{sur }\vec{u}:\quad 0=m\,\dfrac{\mathrm{d}v}{\mathrm{d}t}`, alt: "sur u⃗ : 0 = m·dv/dt", r: "*F⃗* est portée par *n⃗* : rien sur *u⃗*" },
      ],
      pari: {
        label: "On en déduit que…",
        ...VF([
          ["la valeur *v* est constante", true, "Oui : sa dérivée est nulle."],
          ["le vecteur *v⃗* est constant", false, "La valeur de *v⃗* ne change pas, mais sa direction tourne sans cesse.", "Entre deux points du cercle, *v⃗* a-t-il la même direction ?"],
          ["l’accélération est nulle", false, "Seule l’accélération sur *u⃗* est nulle. Il reste celle sur *n⃗*.", "Une voiture dans un virage a-t-elle une accélération ?"],
        ]),
        apres: { html: "<p>Le mouvement est circulaire <b>uniforme</b>.</p>" },
      } },
    { cle: "masse-pari", beat: 3, scene: "mobile", set: C("orbite", { nS: "100 kg", s2: "lourd", th: 30, tit: "Deux satellites", sub: "sur la même orbite" }),
      text: ["Deux satellites sont sur la même orbite. L’un a une masse de 100 kg, l’autre de 1000 kg.", "La Terre attire le second dix fois plus fort."],
      pari: {
        label: "Le plus lourd va…",
        reveal: [{ p: { tr: 1 }, d: 4200 }],
        ...BET([
          ["plus vite", "Tu suis la force, dix fois plus grande. Mais la masse à faire tourner est aussi dix fois plus grande."],
          ["à la même vitesse", "Force dix fois plus grande, masse dix fois plus grande : l’accélération est la même.", 1],
          ["plus lentement", "Tu penses qu’un objet lourd traîne. Il est aussi attiré dix fois plus fort : l’accélération est la même."],
        ]),
      } },
    { cle: "vitesse", beat: 3, scene: "mobile", set: C("orbite", { fr: 1, f: 1, tit: "La deuxième loi, sur *n⃗*", sub: "vers le centre" }), sujet: "v = √(G·M_T/r)",
      text: ["Quelle est cette vitesse ? On projette maintenant sur *n⃗*."],
      deriv: [
        { tex: tx`\dfrac{G\,M_T\,m}{r^2}=m\,\dfrac{v^2}{r}`, alt: "G·M_T·m/r² = m·v²/r", r: "ρ = *r* : la trajectoire est un cercle" },
      ],
      pari: {
        label: ix("*v* = ?"),
        ...VF([
          ["√(*G*·*M*_{T}/*r*)", true, "Oui : *m* se simplifie, *r* une fois, puis on prend la racine."],
          ["*G*·*M*_{T}/*r*", false, "C’est *v*². Il reste à prendre la racine.", "À gauche du signe égal, que cherches-tu : *v* ou *v*² ?"],
          ["*G*·*M*_{T}/*r*²", false, "C’est l’accélération *v*²/*r*, pas la vitesse.", "Multiplie les deux côtés par *r* : que reste-t-il ?"],
        ]),
        apres: { tex: [[tx`v=\sqrt{\dfrac{G\,M_T}{r}}`, "v = √(G·M_T/r)"]], html: "<p>La masse du satellite n’y est pas : tes deux satellites restaient côte à côte.</p>" },
      } },
    { cle: "altitude-pari", beat: 3, scene: "mobile", set: C("orbite", { A: 80, r1: 150, r2: 235, s2: "haut", nS: "", th: 20, nt: 1, tit: "Deux altitudes", sub: pasEchelle }),
      text: ["Deux satellites tournent maintenant à deux altitudes. Ils partent ensemble."],
      pari: {
        label: "Le plus haut va…",
        reveal: [{ p: { tr: 1 }, d: 4600 }, { p: { va: 1 }, d: 700 }],
        ...BET([
          ["plus lentement", "*r* est au dénominateur : plus *r* est grand, plus *v* est petite.", 1],
          ["à la même vitesse", "Tu penses que tous les satellites vont à la même vitesse. *v* = √(*G*·*M*_{T}/*r*) dépend de *r*."],
          ["plus vite", "Tu penses qu’un cercle plus grand demande plus de vitesse. Plus loin, la Terre attire moins : il faut moins de vitesse pour tourner."],
        ]),
        apres: { html: "<p>Il a un chemin plus long, et il va moins vite : deux raisons de mettre plus de temps.</p>" },
      } },
    { cle: "periode", beat: 3, scene: "mobile", set: C("orbite", { nS: "station", A: 125, va: 1, tit: "Un tour de la station", sub: sv(`*r* = ${RSk} km · *v* = ${vS} ${uv}`) }), ctl: "calc", etats: [{ p: { f: 1 } }], sujet: "la période T = 2π·r/v",
      text: [`La station va à ${vS} ${uv}, sur un cercle de rayon ${RSk} km.`, "La [[periode|période]] *T* est la durée d’un tour. Combien de minutes ?"] },
    { cle: "rappel", beat: 3, scene: "mobile", set: C("orbite", { nA: "Mars", nS: "masse *m*", A: 95, r1: 190, th: -40, tit: "Un rappel", sub: "sans regarder la leçon" }), sujet: "v = √(G·M/r), avec la masse de l’astre central",
      text: ["Mi-parcours : une pause, puis un rappel.", "Un satellite de masse *m* tourne autour de Mars, sur un cercle de rayon *r*."],
      verifie: {
        label: ix("*v* = ?"),
        reveal: [{ p: { f: 1, va: 1 }, d: 900 }],
        ...VF([
          ["√(*G*·*M*_{Mars}/*r*)", true, "Oui : c’est la masse de l’astre qui attire, celui du centre."],
          ["√(*G*·*M*_{T}/*r*)", false, "*M*_{T} est la masse de la Terre. Ici, c’est Mars qui attire.", "Quel astre attire ce satellite ?"],
          ["√(*G*·*m*/*r*)", false, "*m* est la masse du satellite. Elle se simplifie dans la deuxième loi.", "Dans *G*·*M*·*m*/*r*² = *m*·*v*²/*r*, quelle masse disparaît ?"],
        ]),
      } },

    /* ===== 4. Les lois de Kepler (7 étapes) ===== */
    { cle: "kepler3", beat: 4, scene: "mobile", set: C("orbite", { va: 1, th: -40, tit: "De *v* à *T*", sub: "un tour : 2π·*r*" }), sujet: "établir T²/r³ = 4π²/(G·M)",
      text: ["On relie la période *T* et le rayon *r*. *M* est la masse de l’astre au centre."],
      deriv: [
        { tex: tx`v=\dfrac{2\pi r}{T}\quad\text{et}\quad v^2=\dfrac{G\,M}{r}`, alt: "v = 2π·r/T et v² = G·M/r", r: "la même vitesse, écrite de deux façons" },
        { tex: tx`\dfrac{4\pi^2r^2}{T^2}=\dfrac{G\,M}{r}`, alt: "4π²·r²/T² = G·M/r", r: "on met la première au carré" },
      ],
      pari: {
        label: ix("*T*²/*r*³ = ?"),
        ...VF([
          ["4π²/(*G*·*M*)", true, "Oui : 4π²·*r*³ = *G*·*M*·*T*². Il reste à diviser par *G*·*M*·*r*³."],
          ["*G*·*M*/(4π²)", false, "C’est *r*³/*T*², le rapport retourné.", "Dans la dernière ligne, *T*² est-il en haut ou en bas ?"],
          ["*G*·*M*/(2π)", false, "Deux étourderies : le rapport est retourné, et 2π a perdu son carré.", "Que devient 2π quand on met *v* au carré ?"],
        ]),
        apres: { html: "<p>Kepler a publié cette loi en 1619, à partir d’observations. Newton l’a démontrée plus tard. C’est la <b>troisième loi de Kepler</b>.</p>" },
      } },
    { cle: "constante", beat: 4, scene: "mobile", set: C("systemes", { tit: "Deux astres au centre", sub: pasEchelle }), sujet: "T²/r³ dépend de l’astre central",
      text: ["La station et la Lune tournent autour de la Terre. Mars tourne autour du Soleil.", "On calcule *T*²/*r*³ pour chacun des trois."],
      pari: {
        label: ix("*T*²/*r*³ a la même valeur pour…"),
        ...VF([
          ["la Lune et la station, mais pas Mars", true, "Oui : la Lune et la station ont le même astre au centre, la Terre."],
          ["la Lune, la station et Mars", false, "*T*²/*r*³ = 4π²/(*G*·*M*). *M* est la masse de l’astre central : ce n’est pas le même pour Mars.", "Quelle masse y a-t-il dans 4π²/(*G*·*M*) ?"],
          ["aucun : chacun a sa propre valeur", false, "La masse de la Lune n’entre pas dans le rapport, celle de la station non plus. Seul compte l’astre central.", "Quelle masse y a-t-il dans 4π²/(*G*·*M*) ?"],
        ]),
      } },
    { cle: "ellipse", beat: 4, scene: "mobile", set: C("ellipse", { tit: "La trajectoire d’une planète", sub: "ellipse très exagérée" }), sujet: "la première loi de Kepler",
      text: ["En réalité, les planètes ne décrivent pas des cercles parfaits, mais des [[ellipse|ellipses]]. Leurs ellipses sont presque des cercles."],
      pari: {
        label: "Le Soleil est…",
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          ["à l’un des foyers", true, "Oui : c’est la première loi de Kepler."],
          ["au centre de l’ellipse", false, "C’est vrai pour un cercle. Dans une ellipse, le Soleil est décalé.", "Une ellipse a deux points remarquables. Comment s’appellent-ils ?"],
          ["sur l’ellipse", false, "Sur l’ellipse, il y a la planète. Le Soleil est à l’intérieur.", "Qui parcourt l’ellipse ?"],
        ]),
        apres: { html: "<p>Pour un cercle, les deux foyers se confondent avec le centre.</p>" },
      } },
    { cle: "aires-pari", beat: 4, scene: "mobile", set: C("aires", { tit: "Près et loin du Soleil", sub: "la même planète, à deux moments" }),
      text: ["Voici une planète à deux moments : une fois près du Soleil, une fois loin de lui. On la suit pendant la même durée."],
      pari: {
        label: "Près du Soleil, la planète va…",
        reveal: [{ p: { rv: 1 }, d: 2600 }],
        ...BET([
          ["plus vite", "Pendant la même durée, elle parcourt un arc plus long.", 1],
          ["à la même vitesse", "Tu penses au cercle, où la vitesse est constante. Sur une ellipse, la distance au Soleil change, et la vitesse aussi."],
          ["plus lentement", "Tu penses que le Soleil la retient. Près de lui, elle parcourt un arc plus long pendant la même durée."],
        ]),
        apres: { html: "<p>Deuxième loi de Kepler : le segment Soleil-planète balaie des aires égales pendant des durées égales. Sur un cercle, la vitesse est donc constante.</p>" },
      } },
    { cle: "comparer", beat: 4, scene: "mobile", set: C("orbite", { A: 26, r1: 57, r2: 228, s2: "orbite", nS: "", th: 60, tit: "Deux satellites du même astre", sub: "*r*_{2} = 4·*r*_{1}" }), sujet: "appliquer T₁²/r₁³ = T₂²/r₂³",
      text: ["Deux satellites tournent autour de la Terre. Le second est quatre fois plus loin du centre : *r*_{2} = 4·*r*_{1}."],
      pari: {
        label: ix("*T*_{2} vaut…"),
        ...VF([
          [`${fr(RAP_T[0], 0)}·*T*_{1}`, true, "Oui : *T*² est multiplié par 4³ = 64, donc *T* par √64 = 8."],
          [`${fr(RAP_T[1], 0)}·*T*_{1}`, false, "Tu as pris *T* proportionnelle à *r*. C’est *T*² qui est proportionnel à *r*³.", "Par combien *r*³ est-il multiplié ?"],
          [`${fr(RAP_T[2], 1)}·*T*_{1}`, false, "Tu as échangé les exposants : le cube porte sur *r*, le carré sur *T*.", "Quelle grandeur est au cube : *T* ou *r* ?"],
        ]),
        apres: { tex: [[tx`\dfrac{T_1^2}{r_1^3}=\dfrac{T_2^2}{r_2^3}`, "T₁²/r₁³ = T₂²/r₂³"]] },
      } },
    { cle: "droite", beat: 4, scene: "droite", set: { line: 0 }, seq: [{ p: { line: 1 }, d: 1400, w: 300 }], ctl: "calc", sujet: "la masse de l’astre central, depuis T²/r³",
      text: ["On porte *T*² en fonction de *r*³ pour cinq satellites de la Terre. Les points sont alignés avec l’origine : la troisième loi est vérifiée.", `La pente de la droite vaut ${sciF(PENTE, 1)} s²·m^{−3}. Calcule la masse de la Terre, avec *G* = ${sciF(GU, 2)} (SI).`] },
    { cle: "unites", beat: 4, scene: "mobile", set: C("orbite", { A: 125, th: -45, co: 1, nh: `${km(UN.h)} km`, nR: `${RTk} km`, tit: "Avant de calculer", sub: "*T* = 1 h 41 min · échelle non respectée" }), sujet: "T en secondes, r = R + h en mètres",
      text: [`Un satellite est à ${km(UN.h)} km d’altitude. Il fait un tour en 1 h 41 min.`],
      pari: {
        label: ix("Dans *T*²/*r*³ = 4π²/(*G*·*M*), on met…"),
        ...VF([
          [`${milliers(UN.T)} s et ${sciF(UN.r, 2)} m`, true, "Oui : *T* en secondes, et *r* = *R*_{T} + *h* en mètres."],
          [`${milliers(UN.T)} s et ${sciF(UN.h, 2)} m`, false, "*T* est bien converti. Mais tu as pris l’altitude pour *r* : ajoute le rayon de la Terre.", "*r* part-il du sol ou du centre ?"],
          [`${fr(UN.T / 60, 0)} min et ${km(UN.h)} km`, false, "*G* est donnée en m, kg et s. Il faut des secondes et des mètres, et *r* part du centre.", "Dans quelles unités *G* est-elle donnée ?"],
        ]),
      } },

    /* ===== 5. Immobile dans le ciel (2 étapes) ===== */
    { cle: "immobile-pari", beat: 5, scene: "mobile", set: C("geo", { tit: "Une antenne sur un toit, à l’équateur", sub: `vue du pôle Nord · ${pasEchelle}` }),
      text: ["Une antenne de télévision est fixée sur un toit. Elle vise toujours le même satellite, sans jamais bouger."],
      pari: {
        label: "Dans le référentiel géocentrique, ce satellite…",
        reveal: [{ p: { tr: 1 }, d: 5000 }],
        ...BET([
          ["est immobile", "Tu le vois comme depuis le toit. Mais le toit tourne avec la Terre, et le satellite aussi."],
          ["fait un tour par jour", "La Terre fait un tour par jour. Le satellite tourne avec elle : vu du toit, il reste au même endroit du ciel.", 1],
          ["fait plusieurs tours par jour", "Tu penses qu’un satellite va toujours plus vite que le sol. Celui-ci passerait alors devant l’antenne et s’en irait."],
        ]),
        apres: { html: "<p>Immobile <b>vu du sol</b> : on le dit [[geostationnaire|géostationnaire]]. Il tourne dans le plan de l’équateur, dans le sens de la Terre.</p>" },
      } },
    { cle: "altitude-unique", beat: 5, scene: "mobile", set: C("geo", { ge: 1, th: 20, tit: "Deux satellites géostationnaires", sub: `vue du pôle Nord · ${pasEchelle}` }), sujet: "une période fixe une seule altitude",
      text: ["Deux pays lancent chacun un satellite géostationnaire. L’un a une masse de 500 kg, l’autre de 5000 kg."],
      pari: {
        label: "Ces deux satellites sont…",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          ["à la même altitude, tous les deux", true, "Oui : *T* est la même, donc *r* aussi."],
          ["à deux altitudes, au choix de chacun", false, "Avec *T* fixée, *T*²/*r*³ = 4π²/(*G*·*M*_{T}) ne laisse qu’une valeur pour *r*.", "Combien de valeurs de *r* donnent la même période ?"],
          ["à deux altitudes, le plus lourd plus bas", false, "La masse du satellite n’est pas dans *T*²/*r*³ = 4π²/(*G*·*M*_{T}).", "Quelle masse y a-t-il dans la troisième loi ?"],
        ]),
        apres: { html: "<p>Une période, une seule altitude. Tu la calculeras dans la partie « Au bac ».</p>" },
      } },

    /* ===== 6. Retour à l'énigme (1 étape) ===== */
    { cle: "retour", beat: 6, scene: "mobile", set: C("orbite", { nS: "station", s2: "outil", A: 125, th: 40, tit: "Un outil lâché dehors", sub: pasEchelle }), sujet: "tout ce qui est sur la même orbite tourne ensemble",
      text: ["Un astronaute sort de la station. Il lâche un outil, sans le pousser. La Terre l’attire toujours."],
      pari: {
        label: "L’outil…",
        reveal: [{ p: { tr: 1 }, d: 4600 }],
        ...VF([
          ["reste près de la station", true, "Oui : même rayon, même vitesse."],
          ["tombe droit vers la Terre", false, "Il avait déjà la vitesse de la station quand on l’a lâché. Il la garde.", "Quelle était la vitesse de l’outil juste avant d’être lâché ?"],
          ["s’éloigne vers l’espace", false, "La Terre l’attire toujours : sa trajectoire se courbe comme celle de la station.", "Quelle force agit sur l’outil ?"],
        ]),
        apres: { html: `<p>Le stylo, l’outil, la station : tous tombent ensemble, sans cesse, et manquent la Terre. À ${HSk} km, *g* vaut encore ${fr(G_PART, 0)} % de sa valeur au sol.</p>` },
      } },

    /* ===== 7. Au bac (8 étapes) ===== */
    { cle: "bac25-geste", beat: 7, scene: "mobile", set: C("orbite", { A: 72, r1: 225, th: -45, fr: 1, co: 1, nS: "G_{S}", tit: "Sujet PC 2025 N, exercice 4", sub: "partie 1 · d’après la figure 1" }), sujet: "commencer par le bilan : système, référentiel, force",
      text: ["« Dans le référentiel géocentrique considéré galiléen, (S) décrit une orbite circulaire autour de la Terre avec une période de révolution T. (S) se trouve à une altitude h de la surface de la Terre (figure 1). »", `Question 2-1 (${b25[1]} pt) : « Montrer que le mouvement circulaire du centre d’inertie G_{S} autour de la Terre est uniforme. »`],
      pari: {
        label: "Premier geste :",
        ...VF([
          ["nommer le système, puis les forces", true, "Oui : avec le référentiel, c’est le bilan. Sans lui, pas de deuxième loi de Newton."],
          ["écrire que *T*²/*r*³ est une constante", false, "Cette loi se démontre plus loin, à la question 2-3. Elle ne montre pas que *v* est constante.", "Juste avant, le sujet écrit : « En appliquant la deuxième loi de Newton ». De quoi a-t-elle besoin ?"],
          ["calculer la vitesse avec *T* et l’altitude", false, "Diviser le tour par *T* suppose déjà le mouvement uniforme : c’est ce qu’il faut montrer.", "Peut-on utiliser ce qu’on doit démontrer ?"],
        ]),
      } },
    { cle: "bac25-force", beat: 7, scene: "mobile", set: C("orbite", { A: 72, r1: 225, th: -45, fr: 1, co: 1, nS: "G_{S}", tit: "PC 2025 N, question 1", sub: `${b25[0]} pt · d’après la figure 1` }), sujet: "F⃗ dans la base de Freinet, avec R_T + h",
      text: ["« Ecrire l’expression vectorielle de la force d’attraction gravitationnelle F⃗ exercée par la Terre sur (S) dans la base de Freinet (u⃗ ; n⃗) (figure 1). »"],
      pari: {
        label: ix("*F⃗* = ?"),
        reveal: [{ p: { f: 1 }, d: 1000 }],
        ...VF([
          ["*G*·*m*_{T}·*m*_{S}/(*R*_{T} + *h*)²·*n⃗*", true, "Oui : *n⃗* pointe vers O, et la distance part de O."],
          ["−*G*·*m*_{T}·*m*_{S}/(*R*_{T} + *h*)²·*n⃗*", false, "Sur la figure, *n⃗* pointe vers la Terre, comme la force. Pas de signe moins.", "Sur la figure, vers où pointe *n⃗* ?"],
          ["*G*·*m*_{T}·*m*_{S}/*h*²·*n⃗*", false, "La distance se compte depuis O, le centre de la Terre : *R*_{T} + *h*.", "Quelle distance sépare O de G_{S} ?"],
          ["−*G*·*m*_{T}·*m*_{S}/*h*²·*n⃗*", false, "Deux points à revoir : *n⃗* pointe déjà vers la Terre, et la distance se compte depuis O.", "Vers où pointe *n⃗* ? Quelle distance sépare O de G_{S} ?"],
        ]),
      } },
    { cle: "bac25-copie", beat: 7, scene: "mobile", set: C("orbite", { A: 72, r1: 225, th: -45, fr: 1, f: 1, co: 1, nS: "G_{S}", tit: "PC 2025 N, questions 2-1 à 2-3", sub: `${b25[1]} pt, ${b25[2]} pt et ${b25[3]} pt` }), sujet: "rédiger de la deuxième loi à T²/(R_T + h)³",
      text: ["La copie, ligne par ligne. La dernière est pour toi."],
      deriv: [
        { tex: tx`\vec{F}=m_S\,\vec{a}`, alt: "F⃗ = m_S·a⃗", r: "système (S), référentiel géocentrique galiléen" },
        { tex: tx`0=m_S\,\dfrac{\mathrm{d}v}{\mathrm{d}t}\ \Rightarrow\ v=\text{cte}`, alt: "0 = m_S·dv/dt, donc v = cte", r: "sur *u⃗* : le mouvement est uniforme (2-1)" },
        { tex: tx`\dfrac{G\,m_T\,m_S}{(R_T+h)^2}=\dfrac{m_S\,v_S^2}{R_T+h}`, alt: "G·m_T·m_S/(R_T+h)² = m_S·v_S²/(R_T+h)", r: "sur *n⃗*" },
        { tex: tx`v_S=\sqrt{\dfrac{G\,m_T}{R_T+h}}`, alt: "v_S = √(G·m_T/(R_T+h))", r: "question 2-2" },
        { tex: tx`T=\dfrac{2\pi(R_T+h)}{v_S}`, alt: "T = 2π·(R_T+h)/v_S", r: "un tour, à vitesse constante (2-3)" },
      ],
      pari: {
        label: ix("On remplace *v*_{S} : *T*² = ?"),
        ...VF([
          ["4π²·(*R*_{T} + *h*)³/(*G*·*m*_{T})", true, "Oui : *T*²/(*R*_{T} + *h*)³ = 4π²/(*G*·*m*_{T}) = *k*, une constante."],
          ["4π²·(*R*_{T} + *h*)²/(*G*·*m*_{T})", false, "Le carré donne (*R*_{T} + *h*)². Mais 1/*v*_{S}² en apporte encore un.", "1/*v*_{S}² = ? Où se retrouve (*R*_{T} + *h*) ?"],
          ["2π·(*R*_{T} + *h*)²/(*G*·*m*_{T})", false, "2π doit aussi être au carré. Et 1/*v*_{S}² apporte un facteur (*R*_{T} + *h*) de plus.", "(2π)² = ? Et 1/*v*_{S}² = ?"],
        ]),
      } },
    { cle: "bac25-masse", beat: 7, scene: "mobile", set: C("orbite", { A: 72, r1: 225, th: -45, co: 1, nS: "G_{S}", tit: "PC 2025 N, question 3", sub: `${b25[4]} pt` }), ctl: "calc", etats: [{ p: { cr: 1 } }], sujet: "la masse de la Terre, depuis T et h",
      text: [`« Calculer alors la valeur de la masse m_{T}. » (${b25[4]} pt)`, `Données : G = ${sciF(GU, 2)} (SI) ; R_{T} = ${RTk} km ; T = 1 h 52 min ; h = ${km(N25.h)} km.`] },
    { cle: "bac12-r", beat: 7, scene: "mobile", set: C("orbite", { A: 46, r1: 210, ast: 1, nA: "Soleil", nS: "Jupiter", th: 50, tit: "Sujet PC 2012 R, Mécanique", sub: "Jupiter autour du Soleil" }), sujet: "isoler r dans la troisième loi",
      text: ["Jupiter tourne autour du Soleil, sur un cercle de rayon *r*. On a montré que *T*_{J}²/*r*³ = 4π²/(*G*·*M*_{S}).", "Question 1-3 (0,75 pt) : « S’assurer que r ≈ 7,8.10^{11} m. »"],
      pari: {
        label: ix("On isole *r* :"),
        ...VF([
          ["*r* = ∛(*G*·*M*_{S}·*T*_{J}²/(4π²))", true, "Oui : *r*³ = *G*·*M*_{S}·*T*_{J}²/(4π²), puis la racine cubique."],
          ["*r* = √(*G*·*M*_{S}·*T*_{J}²/(4π²))", false, "Tu as pris la racine carrée. *r* est au cube.", "Quelle opération défait un cube ?"],
          ["*r* = √(4π²/(*G*·*M*_{S}·*T*_{J}²))", false, "Le rapport est retourné, et *r* est au cube, pas au carré.", "Si *T*_{J} augmente, *r* augmente-t-il ou diminue-t-il ?"],
        ]),
        apres: { html: `<p>Avec *M*_{S} = ${sciF(R12.MS, 0)} kg et *T*_{J} = ${sciF(R12.TJ, 2)} s : *r* ≈ ${sciF(R12.r, 2)} m, la valeur annoncée. Sur la calculatrice, ∛*x* se tape aussi *x*^(1/3).</p>` },
      } },
    { cle: "bac12-v", beat: 7, scene: "mobile", set: C("orbite", { A: 46, r1: 210, ast: 1, nA: "Soleil", nS: "Jupiter", th: 50, va: 1, tit: "PC 2012 R, question 1-4", sub: "1 pt" }), ctl: "calc", etats: [{ p: { f: 1 } }], sujet: "la vitesse de Jupiter",
      text: ["« Déterminer la valeur de la vitesse V de révolution de Jupiter autour du soleil. »", `On garde r = ${sciF(R12.rLu, 1)} m et T_{J} = ${sciF(R12.TJ, 2)} s.`] },
    { cle: "bac12-mj", beat: 7, scene: "mobile", set: C("orbite", { A: 80, r1: 205, ast: 1, nA: "Jupiter", nS: "Io", th: -45, tit: "PC 2012 R, question 2", sub: "Io autour de Jupiter · 1 pt" }), ctl: "calc", etats: [{ p: { f: 1 } }], sujet: "la masse de Jupiter, depuis Io",
      text: [`Io, une lune de Jupiter, est « en mouvement circulaire uniforme à une distance r’ = 4,2.10^{8} m du centre de Jupiter. La période de ce mouvement est T_{I} = 1,77 jours. »`, "« En étudiant le mouvement de Io dans un repère d’origine confondu avec le centre de Jupiter et supposé galiléen, déterminer la masse M_{J} de Jupiter. »", `On donne G = ${sciF(GU, 2)} (SI).`] },
    { cle: "bac-redige", beat: 7, scene: "mobile", set: C("orbite", { A: 84, r1: 160, r2: 245, s2: "orbite", nS: "", co: 1, nh: "*h*_{1}", th: 45, tit: "Sujet PC 2022 N, exercice 4", sub: `partie 2, question 2 · ${pasEchelle}` }), sujet: "rédiger le calcul d’une altitude avec la troisième loi",
      text: [`Un satellite S est à l’altitude *h*_{1} = ${km(N22.h1)} km. On a trouvé *T*_{1} ≈ ${fr(N22.T1h, 2)} h. On donne *R*_{T} = ${RTk} km.`,
        "« Le satellite S est placé sur une autre orbite circulaire située à une altitude h_{2} de la surface de la Terre. Il a alors un mouvement circulaire uniforme de période de révolution T_{2} = 24 h.",
        "En utilisant la troisième loi de Kepler, déterminer l’altitude h_{2}. »"],
      redige: { sur: 0.75, consigne: "Prends une feuille. L’expression littérale d’abord, le nombre ensuite. Après, on compare.",
        indices: ["Écris la troisième loi pour les deux orbites. De quel point part chaque rayon ?", "Isole d’abord le rayon de la seconde orbite. Ce n’est pas encore l’altitude."],
        lignes: [
          { t: "J’ai écrit que *T*²/*r*³ est la même pour les deux orbites, avec *r* = *R*_{T} + *h* : *T*_{1}²/(*R*_{T} + *h*_{1})³ =~*T*_{2}²/(*R*_{T} + *h*_{2})³.", p: 0.25 },
          { t: "J’ai l’expression littérale : *h*_{2} = (*R*_{T} + *h*_{1})·∛(*T*_{2}²/*T*_{1}²) −~*R*_{T}.", p: 0.25 },
          { t: `J’ai la valeur, avec son unité : *h*_{2} ≈~${sciF(N22.h2 / 1e3, 1).replace(/ /g, "~")}~km.`, p: 0.25 },
        ],
        note: `Le sujet compte 0,75 point pour cette question. Le partage ligne par ligne est le nôtre. Calculer d’abord *r*_{2} ≈ ${sciF(N22.r2 / 1e3, 1)} km, puis enlever *R*_{T}, vaut les lignes 2 et 3. Partir de *T*_{2}² = 4π²·*r*_{2}³/(*G*·*M*_{T}) donne la même altitude. Garder les heures est permis ici : seul le rapport *T*_{2}/*T*_{1} compte.` } },

    /* ===== 8. Bilan (3 étapes) ===== */
    { cle: "q1", beat: 8, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "montrer que le mouvement est uniforme",
      text: ["Une copie devait montrer que le mouvement du satellite est uniforme. Voici sa phrase. Que lui manque-t-il ?"],
      verifie: {
        ...VF([
          ["la projection de la deuxième loi sur *u⃗*", true, "Oui : c’est elle qui donne d*v*/d*t* = 0."],
          ["la valeur de *v*, calculée avec les données", false, "Un nombre ne prouve pas que la vitesse reste la même. Il faut une ligne de raisonnement.", "Quelle ligne contient d*v*/d*t* ?"],
          ["rien : un cercle est toujours uniforme", false, "On peut freiner sur un cercle : une voiture le fait dans un virage. Il faut montrer que *v* ne change pas.", "Une voiture peut-elle freiner dans un virage ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "q2", beat: 8, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "r = R + h dans la troisième loi",
      text: ["Une copie compare deux satellites de la Terre, aux altitudes *h*_{1} et *h*_{2}. Où est l’erreur ?"],
      verifie: {
        ...VF([
          ["la distance : il faut partir du centre", true, "Oui : *r* = *R*_{T} + *h*."],
          ["les exposants : il faut *T*³ et *h*²", false, "Le carré est bien sur *T*, le cube sur la distance. Regarde plutôt la distance choisie.", "La troisième loi s’écrit *T*²/*r*³. Que désigne *r* ?"],
          ["aucune : les deux astres centraux sont les mêmes", false, "L’astre central est bien le même. Mais *h* n’est pas la distance au centre.", "D’où part *h* ? D’où part *r* ?"],
        ]),
        reveal: [{ p: { rv: 1 }, d: 900 }],
      } },
    { cle: "fin", beat: 8, scene: "end", seq: [{ p: { n: 7 }, d: 3800, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* la scène `mobile` saute à l'état de départ (d = 1 ms) : un fondu montrerait un décor à moitié changé ; les animations sont dans `reveal` */
  STEPS.forEach((st) => { if (st.scene === "mobile" && st.d == null) st.d = 1; });
  STEPS.forEach((st) => { if (st.ctl === "calc") { st.needLabel = "Calcule d’abord"; st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok); } });

  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/(\d) %/g, "$1\u202f%").replace(/(\d|<\/sup>) (km·s⁻¹|m·s⁻¹|m·s⁻²|km|kg|min|jours?|m|s|h|N|pt)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2")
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
    terrestre: { t: "référentiel terrestre", d: "Il est lié au sol. Il tourne donc avec la Terre." },
    geocentrique: { t: "référentiel géocentrique", d: "Son origine est le centre de la Terre. Ses trois axes visent trois étoiles lointaines : il ne tourne pas avec la Terre." },
    heliocentrique: { t: "référentiel héliocentrique", d: "Son origine est le centre du Soleil. Ses trois axes visent trois étoiles lointaines." },
    periode: { t: "période de révolution", d: "La durée d’un tour complet autour de l’astre central. On la note *T*. Au bac, elle est donnée en secondes, en heures ou en jours : on la convertit en secondes." },
    ellipse: { t: "ellipse", d: "Un cercle aplati. Plante deux clous, passe autour une boucle de ficelle, tends-la avec un crayon et fais le tour : tu traces une ellipse. Les deux clous sont ses foyers." },
    geostationnaire: { t: "géostationnaire", d: "Un satellite qui reste au-dessus du même point de l’équateur. Sa période est celle de la rotation de la Terre sur elle-même. Au bac, on prend la valeur que donne le sujet." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(ix(m.d)); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const K = STEPS.filter((s) => s.ctl === "calc"), kf = K.filter((s) => S.calc[s.cle] && S.calc[s.cle].ok), ks = kf.filter((s) => !S.calc[s.cle].vu);
    const Q = [["q1", "montrer que le mouvement est uniforme"], ["q2", "*r* = *R* + *h* dans la troisième loi"]];
    const rows = Q.map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(t)}</li>`; }).join("");
    const bets = [["station-pari", "tu avais prévu que la Terre attire encore presque autant", "la valeur de l’attraction dans la station t’avait surpris"], ["canon-pari", "tu avais prévu le tour complet du boulet", "le tour complet du boulet t’avait surpris"], ["moteur-pari", "tu savais qu’un satellite n’a pas besoin de moteur", "tu pensais qu’il fallait un moteur"], ["altitude-pari", "tu avais prévu que le plus haut va moins vite", "la lenteur du satellite le plus haut t’avait surpris"]]
      .map(([k, o, n]) => { const b = bet(k); return b == null ? null : b ? o : n; }).filter(Boolean);
    return `<p class="res">${pct(`${phrase} ${kf.length ? `Calculs trouvés seul : ${ks.length} sur ${kf.length}. ` : ""}Tes paris : ${pv.length} faits.`)}</p><a class="lien-exos" href="/pilote/satellites/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(" ; ")}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>*r* = *R* + *h*, la force et *g* : exercice 1.</li><li>La vitesse et la période : exercice 2.</li><li>Deux orbites du même astre : exercice 3.</li><li>La masse d’une planète, les unités : exercice 4.</li><li>La démonstration, ligne par ligne : exercice 5.</li><li>Un graphe à lire : exercice 6.</li><li>Le satellite qui paraît immobile : exercice 7.</li><li>Les idées, sans calcul : exercice 8.</li></ol></div>')}</details>`;
  }

  /* ---------- les calculs à faire soi-même : la valeur, ce qui s'affiche une fois trouvée, les erreurs reconnues à leur résultat ---------- */
  S.calc = {};
  const B = (s) => `<b>${s}</b>`;
  const CALC = {
    seconde: { nom: "chute", unite: "m", ex: "3,2", val: CHUTE, p: { rv: 1 }, d: 2600,
      bon: `½ × ${fr(G0, 1)} × 1² = ${B(`${fr(CHUTE, 1)} m`)}. Pendant ce temps, il avance de ${fr(V_RAS / 1e3, 1)} km. La Terre est ronde : là-bas, le sol est plus bas, de ${fr(CHUTE, 1)} m aussi. La hauteur du boulet n’a pas changé. ${B("Un satellite tombe sans cesse, et manque la Terre.")}`,
      pieges: [[G0, "Tu as oublié le ½ de ½·*g*·*t*²."], [0, "Une vitesse horizontale n’empêche pas de tomber. Le boulet tombe comme s’il était lâché."], [V_RAS, "C’est la distance parcourue à l’horizontale. On cherche la chute, vers le bas."], [V_RAS / 1e3, "C’est la distance parcourue à l’horizontale, en km. On cherche la chute, vers le bas."]],
      sinon: "Calcule ½·*g*·*t*², avec *t* = 1 s." },
    "inverse-carre": { nom: "*g*", unite: ua, ex: "3,2", val: ST.g, p: { f: 1 },
      bon: `*g* = ${GMs}/(${rS})² ≈ ${B(`${fr(ST.g, 1)} ${ua}`)}. Au sol, c’est ${fr(G_SOL, 1)} ${ua}. Là-haut, il en reste ${fr(G_PART, 0)} % : presque autant. C’est la réponse à ton premier pari.`,
      pieges: [[G_FH, "Tu as pris *r* = 400 km, l’altitude. *r* se compte depuis le centre de la Terre."], [G_F1, "Tu as oublié le carré de *r*."], [G_SOL, "C’est la valeur au sol. Prends le *r* de la station."], [GMT / (ST.r / 1e3) ** 2, "Tu as mis *r* en kilomètres. Il faut des mètres."]],
      sinon: "Divise *G*·*M*_{T} par *r*². N’oublie pas les parenthèses autour de *r* sur ta calculatrice." },
    periode: { nom: "*T*", unite: "min", ex: "32", val: T_ST, p: { f: 1 },
      bon: `*T* = 2π·*r*/*v* = 2π × ${rS}/(${vS}) ≈ ${milliers(T_ST * 60)} s, soit ${B(`${fr(T_ST, 0)} min`)}. La durée observée est de ${fr(T_OBS, 1)} min.`,
      pieges: [[T_FH, "Tu as pris l’altitude pour rayon. Le cercle a pour rayon *r*, depuis le centre."], [T_F2PI, "Tu as divisé *r* par *v*. Un tour mesure 2π·*r*."], [T_ST / 2, "Tu as pris π·*r* : c’est un demi-tour. Un tour mesure 2π·*r*."], [T_ST * 60, "C’est la bonne durée, mais en secondes. Convertis en minutes."], [T_ST / 60, "C’est la bonne durée, mais en heures. Convertis en minutes."], [T_ST / 1000, "Tu as laissé *r* en kilomètres. *v* est en mètres par seconde."], [T_ST * 60 / 1000, "Tu as laissé *r* en kilomètres. *v* est en mètres par seconde."]],
      sinon: "Longueur d’un tour : 2π·*r*, en mètres. Divise-la par *v*, puis passe des secondes aux minutes." },
    droite: { nom: "*M*_{T}", unite: "kg", ex: "3,2 × 10^22", val: PENTE_M, p: { line: 1 },
      bon: `La pente vaut 4π²/(*G*·*M*_{T}). Donc *M*_{T} = 4π²/(*G* × pente) ≈ ${B(`${sciF(PENTE_M, 1)} kg`)}. On pèse la Terre en chronométrant ce qui tourne autour.`,
      pieges: [[1 / (GU * PENTE), "Tu as oublié 4π²."], [PI2 / (GU * PENTE), "Tu as pris 2π. Il est au carré : 4π²."], [4 * Math.PI / (GU * PENTE), "Tu as pris 4π. Il faut 4π², c’est-à-dire 4 × π × π."], [PENTE / GU, "La pente est au dénominateur : *M*_{T} = 4π²/(*G* × pente)."], [4 * Math.PI ** 2 * GU / PENTE, "*G* aussi est au dénominateur."], [4 * Math.PI ** 2 * PENTE / GU, "La pente est au dénominateur, pas au numérateur."]],
      sinon: "La pente est *T*²/*r*³ = 4π²/(*G*·*M*_{T}). Isole *M*_{T}, puis calcule." },
    "bac25-masse": { nom: "*m*_{T}", unite: "kg", ex: "3,2 × 10^22", val: N25.m, p: { cr: 1 },
      bon: `*m*_{T} = 4π²·(*R*_{T} + *h*)³/(*G*·*T*²), avec *R*_{T} + *h* = ${sciF(N25.r, 3)} m et *T* = ${milliers(N25.T)} s. On trouve ${B(`${sciF(N25.m, 1)} kg`)}.`,
      pieges: [[N25.fH, "Tu as pris *h* seul. La distance part du centre : *R*_{T} + *h*."], [N25.f2pi, "Tu as pris 2π. Il est au carré : 4π²."], [N25.f4, "Tu as oublié 4π²."], [N25.fMin, "Tu as laissé *T* en minutes. Il faut des secondes."], [N25.m / 1e9, "Tu as laissé les distances en kilomètres. Il faut des mètres."], [N25.m * (6720 / (1.52 * 3600)) ** 2, "1 h 52 min ne fait pas 1,52 h : c’est 112 min."]],
      sinon: "Pars de *T*²/(*R*_{T} + *h*)³ = 4π²/(*G*·*m*_{T}). Isole *m*_{T}, puis mets tout en mètres et en secondes." },
    "bac12-v": { nom: "*V*", unite: uv, ex: "3,2 × 10^3", val: R12.V, p: { f: 1 },
      bon: `*V* = 2π·*r*/*T*_{J} = 2π × ${sciF(R12.rLu, 1)}/(${sciF(R12.TJ, 2)}) ≈ ${B(`${sciF(R12.V, 1)} ${uv}`)}. Avec √(*G*·*M*_{S}/*r*), on trouve la même valeur.`,
      pieges: [[R12.V / PI2, "Tu as divisé *r* par *T*_{J}. Un tour mesure 2π·*r*."], [R12.V / 2, "Tu as pris un demi-tour, π·*r*. Un tour mesure 2π·*r*."], [R12.VMS, "C’est *V*². Il reste à prendre la racine."], [R12.V / 1e3, "C’est la bonne vitesse, mais en km·s⁻¹. Donne-la en m·s⁻¹."]],
      sinon: "Le mouvement est uniforme : divise la longueur d’un tour par la période." },
    "bac12-mj": { nom: "*M*_{J}", unite: "kg", ex: "3,2 × 10^22", val: R12.MJ, p: { f: 1 },
      bon: `Autour de Jupiter, *T*_{I}²/*r*’³ = 4π²/(*G*·*M*_{J}). Avec *T*_{I} = 1,77 × 86 400 ≈ ${sciF(R12.TI, 2)} s : *M*_{J} = 4π²·*r*’³/(*G*·*T*_{I}²) ≈ ${B(`${sciF(R12.MJ, 1)} kg`)}. L’astre central est maintenant Jupiter.`,
      pieges: [[R12.fJours, "Tu as laissé *T*_{I} en jours. Un jour fait 86 400 s."], [R12.fHeures, "Tu as mis *T*_{I} en heures. Il faut des secondes."], [R12.f4, "Tu as oublié 4π²."], [R12.MJ / PI2, "Tu as pris 2π. Il est au carré : 4π²."], [R12.fR, "Tu as pris la distance de Jupiter au Soleil. Io tourne autour de Jupiter, à la distance *r*’."], [R12.MS, "C’est la masse du Soleil. Io tourne autour de Jupiter."]],
      sinon: `Écris la troisième loi pour Io, avec Jupiter au centre. Prends *G* = ${sciF(GU, 2)} (SI) et *T*_{I} en secondes.` },
  };
  Object.values(CALC).forEach((c) => { c.nom = ix(c.nom); c.bon = pct(ix(c.bon)); c.sinon = pct(ix(c.sinon)); c.pieges.forEach((p) => { p[1] = pct(ix(p[1])); }); });

  const CTL = {
    calc: {
      html: (st) => { const c = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${c.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${c.ex}"><span class="unite">${c.unite}</span></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><div class="ctl-note" id="cfb" aria-live="polite"></div>`; },
      init(st) {
        const K = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 });
        const inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
        if (!inp) return;
        const ecrire = (h) => { fb.innerHTML = ctx.html(h); ctx.renderMath(fb); };
        const fini = (anime) => {
          inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop();
          if (anime && K.d && !ctx.RM.matches) ctx.tween(sc, K.p, K.d); else { Object.assign(sc.p, K.p); sc.render(); }
          ctx.majNav();
        };
        if (c.ok) { inp.value = c.val; ecrire(K.bon); fini(false); }
        inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
        const tester = () => {
          const lu = lireGrandeur(inp.value, K.unite, lireNombre), v = lu.v, rel = K.rel || 0.03;
          if (!Number.isFinite(v)) { fb.textContent = `Écris un nombre, par exemple ${K.ex}.`; ctx.voir(fb); return; }
          if (!lu.incompatible && proche(v, K.val, { rel })) { c.ok = true; c.val = inp.value; ctx.memoriser(); ecrire(`Oui. ${K.bon}`); fini(true); $("#next").focus(); }
          else { c.essais++; ctx.memoriser(); // le piège le plus proche, pas le premier trouvé : deux erreurs donnent parfois des valeurs voisines
            const p = K.pieges.filter(([x]) => (x === 0 ? v === 0 : proche(v, x, { rel }))).sort(([a], [b]) => Math.abs(v - a) - Math.abs(v - b))[0];
            ecrire(`<b>Pas tout à fait.</b> ${lu.autre ? `Tu as écrit « ${lu.autre} ». On attend une valeur en ${K.unite}.` : p ? p[1] : K.sinon}`); }
          ctx.voir(fb);
        };
        ok.addEventListener("click", tester);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
        voir.addEventListener("click", () => { c.ok = c.vu = true; ctx.memoriser(); ecrire(K.bon); fini(true); ctx.voir(fb); $("#next").focus(); });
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
    // ce que l'élève a calculé : gardé avec ses réponses, sur son appareil
    etat: () => ({ calc: S.calc }),
    retablir(o) { S.calc = (o && o.calc) || {}; },
    reset() { S.calc = {}; },
    plain: (s) => s.replace(/⃗/g, "").replace(/√/g, " racine carrée de ").replace(/∛/g, " racine cubique de ").replace(/m·s⁻²/g, " mètres par seconde carrée ").replace(/km·s⁻¹/g, " kilomètres par seconde ").replace(/m·s⁻¹/g, " mètres par seconde "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
