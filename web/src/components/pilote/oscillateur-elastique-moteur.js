/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'oscillateur élastique : solide et ressort horizontal », V3 (plan : docs/refonte/specs/oscillateur-elastique.md).
 *
 * Dix parties, 37 étapes : l'énigme (peser un astronaute avec un ressort), ce qu'il faut savoir, lâcher le solide, l'équation,
 * les réglages, la vitesse et l'accélération, le frottement, la résonance, trois sujets du bac (SVT 2019 R, PC 2023 R, SM 2022 R),
 * le retour à l'énigme et le bilan. Toutes les filières ; aucune étape hors du programme SVT.
 *
 * Les scènes vivent dans oscillateur-elastique-scenes-{a,b}.js, les données sourcées et les calculs dans
 * oscillateur-elastique-outils.js : AUCUN nombre affiché n'est écrit à la main ici. Le déroulé est dans noyau.js.
 *
 * Écriture des textes : *x* italique, *a⃗* vecteur (rendu KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./oscillateur-elastique-autrement";
import {
  fr, outilsMvt, periode, SAV, SAV_T, SAV_CM, SAV_DIV, M, K, T0, X1, X2, TR, XL, FA, T4M, CIB, REG, reussi, RAP, RAP_T, RAP_INV,
  RAP_2PI, LV, LV_X, LV_F, RD, RD_T, RD_K, RD_SC, RD_G, TAU_F, EXC, RES, S19, P23, P25, S22, AST, AST_T, AST_M, AST_H,
} from "./oscillateur-elastique-outils";
import { scenesA } from "./oscillateur-elastique-scenes-a";
import { scenesB } from "./oscillateur-elastique-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const uk = "N·m⁻¹", uv = "m·s⁻¹";
  const cm = (x, d = 1) => fr(100 * x, d), g = (x) => fr(1000 * x, 0);
  const milliers = (x) => fr(x, 0).replace(/(\d)(?=(\d{3})+$)/g, "$1\u202f");
  const pts = (b) => fr(b, (b * 4) % 2 ? 2 : b % 1 ? 1 : 0);
  const dates = (...f) => f.map((x) => x.toFixed(5)).join(";");
  const T = fr(T0, 1), mg = g(M);

  const FIN = [
    ["*F⃗* pointe toujours vers O : *F*_{x} = −*K*·*x*", "la force ramène vers le milieu, l’élan emporte au-delà"],
    ["*ẍ* + (*K*/*m*)·*x* = 0", "l’équation : bilan des forces, projection, *a*_{x} = *ẍ*"],
    ["*x* = *X*_{m}·cos(2π*t*/*T*_{0} + φ)", "φ demande la position et le sens du départ"],
    ["*T*_{0} = 2π·√(*m*/*K*)", "lourd : plus lent ; raide : plus vite ; *X*_{m} n’y est pas"],
    ["*v*_{x} est la pente de *x* ; *a*_{x} est opposée à *x*", "*V*_{max} = 2π*X*_{m}/*T*_{0}, au passage en O"],
    ["Le frottement réduit l’amplitude", "solide : enveloppe droite ; fluide : enveloppe courbe"],
    ["Résonance : le moteur a une période voisine de *T*_{0}", "beaucoup de frottement : une bosse basse et large"],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O, FIN);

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
  const R = (o) => ({ jeu: "ressort", dispo: "un", tit: "", sub: "", av: 0, tps: "0", X: X1, T: T0, phi: 0, tau: 0, Xb: X1, Tb: T0, n1: "", n2: "", r1: 0, r2: 0, g1: 1, g2: 1, siege: 0, F: 0, Fa: 0, v: 0, P: 0, R: 0, eau: 0, chrono: 0, axe: 1, gx: 0, plein: 0, q2: "v", c2: 0, tmax: 2, ym: 7, yp: 2, ab: 0, per: 0, cr: 0, ...o });
  const C = (jeu, o) => ({ jeu, tit: "", sub: "", tr: 0, tF: 0, nf: 0, rv: 0, rw: 0, ...o });
  const montage = `*m* = ${mg} g · *K* = ${fr(K, 0)} ${uk}`;
  const subM = sv(montage);
  const svt = "Sujet SVT · rattrapage 2019", pcs = "Sujet PC · à ton programme", sms = "Sujet SM · à ton programme";
  const solu = tx`x=X_m\cos\!\left(\dfrac{2\pi}{T_0}t+\varphi\right)`, soluA = "x = X_m·cos(2πt/T₀ + φ)";

  /* ---------- les 10 parties (37 étapes) ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Lâcher le solide", court: "Lâcher" },
    { name: "L’équation", court: "Équation" },
    { name: "Des réglages", court: "Réglages" },
    { name: "La vitesse et l’accélération", court: "Vitesse" },
    { name: "Le frottement", court: "Frotter" },
    { name: "Un moteur au bout du ressort", court: "Moteur" },
    { name: "Au bac", court: "Au bac" },
    { name: "Retour et bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme ===== */
    { cle: "station-pari", beat: 0, scene: "mobile", set: R({ dispo: "deux", siege: 1, X: X1, Xb: X2, n1: "essai 1", n2: "essai 2", tit: "Peser un astronaute", sub: "le même astronaute, le même ressort" }),
      text: ["En orbite, une balance affiche zéro. En 1973, dans la station Skylab, on pesait les astronautes sur un siège tenu par un ressort. On chronométrait ses allers-retours.", "Imagine deux essais. Au premier, on écarte peu le siège. Au second, on l’écarte deux fois plus. Un aller-retour complet s’appelle une oscillation."],
      pari: {
        label: "La durée d’une oscillation du second essai sera…", tranche: "amplitude-pari",
        ...BET([
          ["plus grande", "Pari noté. Ton idée : plus de chemin demande plus de temps. Tu le vérifieras bientôt sur deux ressorts."],
          ["la même", "Pari noté. Ton idée : le chemin et la vitesse se compensent. Tu le vérifieras bientôt sur deux ressorts.", 1],
          ["plus petite", "Pari noté. Ton idée : un ressort plus étiré tire plus fort, donc ramène plus vite. Tu le vérifieras bientôt sur deux ressorts."],
        ]),
        apres: { html: "<p>Reste la vraie question : comment une durée peut-elle donner une masse ? On y répond à la fin de la leçon.</p>" },
      } },
    /* ===== 1. Ce qu'il faut savoir ===== */
    { cle: "sav-ressort", beat: 1, scene: "mobile", set: R({ X: 100 * SAV.dl, tit: "Un ressort étiré", sub: sv(`*K* = ${fr(SAV.K, 0)} ${uk} · allongement : ${cm(SAV.dl)} cm`) }), sujet: "la tension d’un ressort, T = K·Δℓ",
      text: ["Commence par le ressort seul : étiré, il tire sur ce qu’on lui accroche.", `Celui-ci a une [[raideur|raideur]] *K* = ${fr(SAV.K, 0)} ${uk}. On l’allonge de ${cm(SAV.dl)} cm.`],
      verifie: {
        label: "La valeur de sa tension est…",
        reveal: [{ p: { F: 1 }, d: 800 }],
        ...VF([
          [`${fr(SAV_T, 1)} N`, true, `Oui : *K*·Δℓ = ${fr(SAV.K, 0)} × ${fr(SAV.dl, 3)} = ${fr(SAV_T, 1)} N.`],
          [`${fr(SAV_CM, 0)} N`, false, "Tu as laissé l’allongement en centimètres. *K* est en newtons par mètre.", "Dans *K*, quelle est l’unité de longueur ?"],
          [`${fr(SAV_DIV, 1)} N`, false, "Tu as divisé la raideur par l’allongement. Plus on étire, plus le ressort tire : il faut multiplier.", "Si on étire deux fois plus, la tension doit-elle grandir ou diminuer ?"],
        ]),
        apres: { tex: [[tx`T=K\,\Delta\ell`, "T = K·Δℓ"]], html: `<p>*K* en ${uk}, Δℓ en mètres. Un ressort comprimé pousse, avec la même formule.</p>` },
      } },

    /* ===== 2. Lâcher le solide ===== */
    { cle: "sens-rappel", beat: 2, scene: "mobile", set: R({ tit: "Le solide est tenu", sub: subM }), sujet: "le sens de la force du ressort",
      text: ["Un solide est accroché à un ressort horizontal. En O, le ressort n’est ni étiré ni comprimé.", "On écarte le solide vers la droite et on le tient immobile."],
      pari: {
        label: "La force du ressort sur le solide est…",
        reveal: [{ p: { F: 1, Fa: 1 }, d: 800 }, { p: { X: -X1 }, d: 1600, w: 900 }],
        ...VF([
          ["dirigée vers la gauche", true, "Oui : le ressort étiré tire le solide vers O."],
          ["dirigée vers la droite", false, "Tu as suivi le geste de la main. Le ressort, lui, est étiré : il tire de l’autre côté.", "Un élastique étiré tire-t-il vers toi ou vers son point d’attache ?"],
          ["nulle à cet instant", false, "Le solide est immobile parce que ta main le retient. Le ressort étiré tire quand même.", "Si tu lâches le solide, reste-t-il sur place ?"],
        ]),
        apres: { html: "<p>La main déplace le solide à gauche de O. Le ressort est comprimé : il pousse vers la droite. Des deux côtés, la force pointe vers O. On l’appelle [[rappel|force de rappel]].</p>" },
      } },
    { cle: "milieu-pari", beat: 2, scene: "mobile", set: R({ F: 1, tps: dates(0, T0 / 4, T0 / 2, T0), tit: "On lâche", sub: subM }), seq: [{ p: { av: 1 }, d: 1300, w: 500 }],
      text: [`On lâche le solide à ${fr(X1, 1)} cm de O, sans le pousser. Aucun frottement.`, { t: "Le voici en O. La force y est nulle.", a: 1 }],
      pari: {
        label: "Juste après, le solide…",
        reveal: [{ p: { v: 1 }, d: 600 }, { p: { av: 2 }, d: 1300, w: 500 }, { p: { av: 3 }, d: 2600, w: 300 }],
        ...BET([
          ["s’arrête en O", "Tu penses que sans force, il n’y a plus de mouvement. Il lui reste sa vitesse : il continue."],
          ["dépasse O", "Il n’y a plus de force, mais il garde sa vitesse.", 1],
          ["repart vers la droite", "Tu penses que la force change de sens avant O. Elle s’annule en O, et le solide va encore vers la gauche."],
        ]),
        apres: { html: "<p>À gauche, la force le freine, puis le ramène. Il repasse en O et revient à son départ.</p><p class=\"say fort\">La force ramène vers le milieu, l’élan emporte au-delà.</p>" },
      } },
    { cle: "raideur-pari", beat: 2, scene: "mobile", set: R({ dispo: "deux", Tb: TR, n1: "ressort souple", n2: "ressort raide", r2: 1, tps: dates(0, T0), tit: "Deux ressorts", sub: "même solide, même écart" }),
      text: ["Deux solides identiques, écartés pareil. Le ressort du bas est plus raide.", "On les lâche en même temps."],
      pari: {
        label: "Avec le ressort raide, le solide oscille…",
        reveal: [{ p: { av: 1 }, d: 3600, w: 300 }],
        ...BET([
          ["plus lentement", "Tu penses qu’un ressort dur gêne le mouvement. Il tire plus fort : il ramène le solide plus vite."],
          ["plus vite", "À écart égal, il est ramené plus fort.", 1],
          ["au même rythme", "Tu penses que seul le solide compte. À écart égal, le ressort raide tire plus fort."],
        ]),
        apres: { html: "<p>Compte sur la figure : pendant une oscillation en haut, il y en a deux en bas.</p>" },
      } },
    { cle: "lire-courbe", beat: 2, scene: "mobile", set: R({ dispo: "courbe", X: XL, gx: 1, tps: dates(0, 2), tit: "Un nouvel essai", sub: "la position *x* du solide, au cours du temps" }), seq: [{ p: { av: 1 }, d: 4600, w: 500 }], sujet: "lire l’amplitude Xₘ sur la courbe",
      text: ["Nouvel essai, autre écart de départ. La courbe donne la position *x* du solide à chaque instant.", "L’[[amplitude|amplitude]] *X*_{m} est le plus grand écart depuis O."],
      pari: {
        label: ix("Sur la courbe, *X*_{m} = ?"),
        reveal: [{ p: { cr: 1 }, d: 700 }],
        ...VF([
          [`${fr(XL, 1)} cm`, true, "Oui : de l’axe jusqu’à une crête."],
          [`${fr(2 * XL, 1)} cm`, false, "Tu as mesuré d’un creux à une crête. L’amplitude part de O.", "D’où part la mesure : du creux, ou de l’axe ?"],
          [`${fr(XL / 2, 1)} cm`, false, "Tu as compté 1 cm d’un nombre écrit au suivant. L’écart est de 2 cm.", "Entre 0 et 2, combien y a-t-il d’intervalles ?"],
        ]),
        apres: { html: "<p>La courbe monte et descend autour de zéro, toujours entre −*X*_{m} et +*X*_{m}.</p>" },
      } },
    { cle: "lire-periode", beat: 2, scene: "mobile", set: R({ dispo: "courbe", X: XL, gx: 1, plein: 1, av: 1, tps: dates(0, 2), tit: "La même courbe", sub: "un trait vertical tous les 0,25 s" }), sujet: "lire la période T₀ sur la courbe",
      text: ["La [[periode|période propre]] *T*_{0} est la durée d’une oscillation : un aller-retour complet.", "Lis-la sur la courbe."],
      pari: {
        label: ix("*T*_{0} = ?"),
        reveal: [{ p: { per: 1 }, d: 800 }],
        ...VF([
          [`${T} s`, true, "Oui : la courbe reprend la même hauteur, dans le même sens."],
          [`${fr(T0 / 2, 1)} s`, false, "Tu as pris deux passages par zéro qui se suivent. Entre les deux, le solide n’a fait qu’une demi-oscillation.", "Au second passage, la courbe va-t-elle dans le même sens ?"],
          [`${fr(2 * T0, 1)} s`, false, "Tu as pris toute la largeur du graphique. Il montre plusieurs oscillations.", "Combien de crêtes vois-tu ?"],
        ]),
        apres: { html: "<p>D’une crête à la suivante, ou entre deux passages par zéro <b>dans le même sens</b>.</p>" },
      } },
    { cle: "amplitude-pari", beat: 2, scene: "mobile", set: R({ dispo: "deux", X: X1, Xb: X2, n1: `lâché de ${fr(X1, 0)} cm`, n2: `lâché de ${fr(X2, 0)} cm`, tps: dates(0, T0 / 4, T0), tit: "Deux écarts", sub: "solides identiques, ressorts identiques" }),
      text: [`Deux montages identiques. On écarte un solide de ${fr(X1, 0)} cm, l’autre de ${fr(X2, 0)} cm.`, "On les lâche en même temps."],
      pari: {
        label: "Le solide du bas arrive en O…",
        reveal: [{ p: { av: 1 }, d: 1250, w: 400 }, { p: { av: 2 }, d: 3750, w: 500 }],
        ...BET([
          ["après l’autre", "Tu penses que deux fois plus de chemin prend plus de temps. Il va aussi deux fois plus vite."],
          ["en même temps", "Deux fois plus de chemin, deux fois plus de vitesse.", 1],
          ["avant l’autre", "Tu penses qu’une force plus grande le fait arriver plus tôt. Elle doit aussi lui faire faire plus de chemin."],
        ]),
        apres: { html: "<p>Les deux oscillent au même rythme. Dans la station aussi, la durée serait la même aux deux essais. L’équation va le confirmer.</p>" },
      } },

    /* ===== 3. L'équation ===== */
    { cle: "bilan", beat: 3, scene: "mobile", set: R({ F: 1, P: 1, R: 1, tit: "Le bilan des forces", sub: "système : le solide" }), sujet: "les forces qui comptent le long de l’axe",
      text: ["Système : le solide. Référentiel terrestre, supposé galiléen. Aucun frottement.", "Trois forces : le poids *P⃗*, la réaction du support *R⃗*, la force du ressort *F⃗*."],
      pari: {
        label: ix("Le long de l’axe *x*, il reste…"),
        reveal: [{ p: { Fa: 1 }, d: 400 }],
        ...VF([
          ["*F⃗* seule", true, "Oui : *P⃗* et *R⃗* sont verticales. Leur projection sur l’axe est nulle."],
          ["*F⃗* et *R⃗*", false, "Tu as gardé *R⃗*. Sans frottement, elle est perpendiculaire au support.", "Quel angle fait *R⃗* avec l’axe ?"],
          ["*F⃗* et *P⃗*", false, "Tu as gardé *P⃗*. Le poids est vertical, l’axe est horizontal.", "Quel angle fait *P⃗* avec l’axe ?"],
        ]),
        apres: { tex: [[tx`\vec{P}+\vec{R}+\vec{F}=m\,\vec{a}_G`, "P⃗ + R⃗ + F⃗ = m·a⃗_G"]], html: "<p>C’est la deuxième loi de Newton. On va la projeter sur l’axe.</p>" },
      } },
    { cle: "signe", beat: 3, scene: "mobile", set: R({ F: 1, tit: "La projection sur l’axe", sub: "l’axe va vers la droite" }), sujet: "la projection de la force sur l’axe",
      text: ["On compte *x* depuis O. Ici, *x* est positif.", "Regarde le sens de *F⃗* et le sens de l’axe."],
      pari: {
        label: ix("À tout instant, la projection de *F⃗* est…"),
        reveal: [{ p: { X: -X1 }, d: 1700, w: 200 }],
        ...VF([
          ["*F*_{x} = −*K*·*x*", true, "Oui : la force et l’écart sont toujours de sens opposés."],
          ["*F*_{x} = *K*·*x*", false, "Avec ce signe, un écart à droite donnerait une force à droite. Le solide s’éloignerait de O.", "Ici *x* > 0. De quel signe doit être *F*_{x} ?"],
          ["*F*_{x} = *K*·*X*_{m}", false, "Tu as pris l’écart le plus grand, mais la force change pendant le mouvement. Et le signe est à revoir : elle pointe vers O.", "Que doit valoir la force quand le solide est en O ?"],
        ]),
        apres: { html: "<p>*x* > 0 donne *F*_{x} &lt; 0. *x* &lt; 0 donne *F*_{x} > 0. Le signe moins veut dire « vers O ».</p>" },
      } },
    { cle: "ed", beat: 3, scene: "mobile", set: R({ F: 1, tps: dates(0, T0), tit: "La deuxième loi, projetée", sub: subM }), sujet: "l’équation différentielle du mouvement",
      text: ["On projette la deuxième loi sur l’axe."],
      deriv: [
        { tex: tx`-K\,x=m\,a_x`, alt: "−K·x = m·aₓ", r: "*P⃗* et *R⃗* sont verticales" },
        { tex: tx`a_x=\ddot{x}`, alt: "aₓ = ẍ", r: "l’accélération est la dérivée seconde de la position" },
      ],
      pari: {
        label: "On obtient :",
        reveal: [{ p: { av: 1 }, d: 3000, w: 200 }],
        ...VF([
          ["*ẍ* + (*K*/*m*)·*x* = 0", true, "Oui : on passe tout du même côté et on divise par *m*."],
          ["*ẍ* − (*K*/*m*)·*x* = 0", false, "Tu as perdu un signe en changeant de côté. Avec ce signe, le solide s’éloignerait sans revenir.", "Ajoute *K*·*x* des deux côtés de la première ligne. Que reste-t-il à gauche ?"],
          ["*ẍ* + (*m*/*K*)·*x* = 0", false, "Tu as retourné la fraction. *ẍ* est multipliée par *m* : on divise tout par *m*.", "Quel facteur est devant *ẍ* ?"],
        ]),
        apres: { html: "<p>C’est l’[[ed|équation différentielle]] du mouvement. Elle dit : plus tu es loin de O, plus tu es ramené fort.</p>" },
      } },
    { cle: "verif", beat: 3, scene: "mobile", set: R({ dispo: "courbe", X: XL, gx: 1, tps: dates(0, 2), tit: "Une courbe en cosinus", sub: "le solide lâché de son écart maximal" }), seq: [{ p: { av: 1 }, d: 3600, w: 300 }], sujet: "vérifier que le cosinus est solution",
      text: ["La courbe ressemble à un cosinus. On essaie donc cette forme. L’angle φ règle le départ : on y reviendra."],
      deriv: [
        { tex: solu, alt: soluA, r: "la forme qu’on essaie" },
        { tex: tx`\begin{aligned}(\cos u)'&=-u'\sin u\\(\sin u)'&=u'\cos u\end{aligned}`, alt: "(cos u)′ = −u′·sin u ; (sin u)′ = u′·cos u", r: "avec *u* = 2π*t*/*T*_{0} + φ. On dérive deux fois" },
      ],
      pari: {
        label: ix("Après deux dérivations, *ẍ* = ?"),
        ...VF([
          ["−(2π/*T*_{0})²·*x*", true, "Oui : chaque dérivation sort un facteur 2π/*T*_{0}, et le cosinus revient avec un signe moins."],
          ["(2π/*T*_{0})²·*x*", false, "Tu as perdu le signe moins de la première dérivation.", "La dérivée de cos est-elle sin ou −sin ?"],
          ["−(2π/*T*_{0})·*x*", false, "Tu as compté une seule fois le facteur 2π/*T*_{0}. On dérive deux fois.", "Combien de fois sort-on le facteur *u*′ ?"],
        ]),
        apres: { html: "<p>*ẍ* est donc proportionnelle à *x*, avec un signe moins : la forme de notre équation. Le mouvement est dit <b>rectiligne sinusoïdal</b>.</p>" },
      } },
    { cle: "t0", beat: 3, scene: "mobile", set: R({ dispo: "courbe", X: XL, gx: 1, plein: 1, av: 1, tps: dates(0, 2), tit: "Deux écritures de *ẍ*", sub: "l’équation et le cosinus" }), sujet: "l’expression de la période propre T₀",
      text: ["On a deux expressions de *ẍ*. Elles doivent être égales à tout instant."],
      deriv: [
        { tex: tx`\ddot{x}=-\dfrac{K}{m}\,x`, alt: "ẍ = −(K/m)·x", r: "l’équation différentielle" },
        { tex: tx`\ddot{x}=-\left(\dfrac{2\pi}{T_0}\right)^{2}x`, alt: "ẍ = −(2π/T₀)²·x", r: "le cosinus dérivé deux fois" },
        { tex: tx`\left(\dfrac{2\pi}{T_0}\right)^{2}=\dfrac{K}{m}`, alt: "(2π/T₀)² = K/m", r: "les deux facteurs sont égaux" },
      ],
      pari: {
        label: ix("On isole : *T*_{0} = ?"),
        ...VF([
          ["2π·√(*m*/*K*)", true, "Oui : 2π/*T*_{0} = √(*K*/*m*), puis on retourne la fraction."],
          ["2π·√(*K*/*m*)", false, "Tu as oublié de retourner la fraction. *T*_{0} est au dénominateur dans la dernière ligne.", "Un ressort plus raide donne-t-il une période plus grande ou plus petite ?"],
          ["√(*K*/*m*)/(2π)", false, "C’est l’inverse : le nombre d’oscillations par seconde. On cherche la durée d’une seule.", "Multiplie par *T*_{0} les deux côtés de 2π/*T*_{0} = √(*K*/*m*)."],
        ]),
        apres: {
          tex: [[tx`T_0=2\pi\sqrt{\dfrac{m}{K}}\ ;\ f_0=\dfrac{1}{T_0}`, "T₀ = 2π√(m/K) ; f₀ = 1/T₀"]],
          html: "<p>*X*_{m} n’est pas dans la formule : la période ne dépend pas de l’amplitude. *f*_{0}, en hertz, est la fréquence propre.</p><p class=\"small\">Tu as vu le circuit LC ? Même équation : *L* joue le rôle de *m*, et 1/*C* celui de *K*.</p>",
        },
      } },

    /* ===== 4. Des réglages ===== */
    { cle: "masse", beat: 4, scene: "mobile", set: R({ dispo: "deux", Tb: T4M, g1: 0.9, g2: 1.5, n1: "masse *m*", n2: "masse 4*m*", tps: dates(0, T4M), tit: "Quatre fois plus lourd", sub: "même ressort, même écart" }), sujet: "l’effet de la masse sur T₀",
      text: ["On garde le ressort. Le solide du bas est quatre fois plus lourd."],
      pari: {
        label: "Sa période est…",
        reveal: [{ p: { av: 1 }, d: 4400, w: 300 }],
        ...VF([
          ["deux fois plus grande", true, "Oui : √4 = 2."],
          ["quatre fois plus grande", false, "Tu as oublié la racine. *T*_{0} suit √*m*, pas *m*.", "Que devient √(*m*/*K*) quand *m* est multipliée par 4 ?"],
          ["la même que l’autre", false, "C’est vrai pour un pendule simple, une bille au bout d’un fil. Ici, *m* est dans la formule.", "Relis *T*_{0} = 2π·√(*m*/*K*). Que vois-tu sous la racine ?"],
        ]),
        apres: { html: "<p>Un aller-retour en bas dure autant que deux allers-retours en haut. Une masse change la durée : garde cette idée pour l’astronaute.</p>" },
      } },
    { cle: "trois-reglages", beat: 4, scene: "mobile", set: R({ dispo: "courbe", gx: 1, plein: 1, tps: "0;4", tmax: 4, ym: 8, tit: "Trois réglages", sub: "à toi de jouer" }), ctl: "reglages",
      need: () => !!S.oeCib, needLabel: `Obtiens T₀ = ${fr(CIB.T, 1)}\u00a0s`, sujet: "ce qui change T₀ : m et K, pas Xₘ",
      text: [`Trouve une masse qui donne *T*_{0} = ${fr(CIB.T, 1)} s, avec *K* = ${fr(CIB.K, 0)} ${uk}.`, "Essaie aussi de changer l’amplitude."] },
    { cle: "rappel", beat: 4, scene: "mobile", set: R({ tit: "Une pause", sub: "sans revenir en arrière" }), sujet: "calculer T₀",
      text: ["De mémoire, sans relire la leçon.", `Un solide de ${fr(RAP.m, 2)} kg est accroché à un ressort de ${fr(RAP.K, 0)} ${uk}.`],
      verifie: {
        label: ix("*T*_{0} = ?"),
        ...VF([
          [`${fr(RAP_T, 1)} s`, true, `Oui : 2π·√(${fr(RAP.m, 2)}/${fr(RAP.K, 0)}) = ${fr(RAP_T, 2)} s.`],
          [`${fr(RAP_INV, 0)} s`, false, "Tu as retourné la fraction. Avec ce ressort, une demi-minute par oscillation serait bien trop lent.", "Plus lourd, plus lent : où va la masse, en haut ou en bas ?"],
          [`${fr(RAP_2PI, 2)} s`, false, "Tu as oublié 2π.", "Quel facteur est devant la racine ?"],
        ]),
      } },

    /* ===== 5. La vitesse et l'accélération ===== */
    { cle: "v-t", beat: 5, scene: "mobile", set: R({ dispo: "courbe", X: XL, gx: 1, tps: dates(0, 2), tit: "Position, puis vitesse", sub: "la même courbe, à dériver" }), seq: [{ p: { av: 1 }, d: 3000, w: 200 }], sujet: "l’expression de vₓ(t)",
      text: ["La vitesse est la dérivée de la position : *v*_{x} = d*x*/d*t*."],
      deriv: [
        { tex: solu, alt: soluA, r: "la position" },
        { tex: tx`(\cos u)'=-u'\sin u`, alt: "(cos u)′ = −u′·sin u", r: "avec *u* = 2π*t*/*T*_{0} + φ" },
      ],
      pari: {
        label: ix("*v*_{x} = ?"),
        ...VF([
          ["−(2π/*T*_{0})·*X*_{m}·sin(2π*t*/*T*_{0} + φ)", true, "Oui : un signe moins, et le facteur 2π/*T*_{0}."],
          ["(2π/*T*_{0})·*X*_{m}·sin(2π*t*/*T*_{0} + φ)", false, "Tu as oublié le signe moins de la dérivée du cosinus.", "Lâché à droite, le solide part vers la gauche : de quel signe est sa vitesse ?"],
          ["−(*T*_{0}/2π)·*X*_{m}·sin(2π*t*/*T*_{0} + φ)", false, "Tu as retourné le facteur. La dérivée de 2π*t*/*T*_{0} est 2π/*T*_{0}.", "Une vitesse est une longueur divisée par une durée. Est-ce le cas ici ?"],
        ]),
        apres: { tex: [[tx`V_{max}=\dfrac{2\pi}{T_0}X_m`, "V_max = 2πXₘ/T₀"]], html: "<p>Un sinus ne dépasse jamais 1. La plus grande valeur de la vitesse est donc le facteur devant.</p>" },
      } },
    { cle: "phase", beat: 5, scene: "mobile", set: R({ dispo: "courbe", X: XL, phi: -Math.PI / 3, gx: 1, v: 1, tps: dates(0, 2), tit: "Un autre départ", sub: "le solide est lancé, pas lâché" }), sujet: "φ : la position et le sens du départ",
      text: ["Cette fois, on lance le solide. À *t* = 0, il est à *x* = *X*_{m}/2 et il va vers la droite.", "On cherche φ, entre −π et π."],
      deriv: [
        { tex: tx`X_m\cos\varphi=\dfrac{X_m}{2}\ \Rightarrow\ \cos\varphi=\dfrac12`, alt: "X_m·cos φ = X_m/2, donc cos φ = 1/2", r: "la position à *t* = 0" },
        { tex: tx`v_x(0)=-\dfrac{2\pi}{T_0}X_m\sin\varphi`, alt: "vₓ(0) = −(2π/T₀)·X_m·sin φ", r: "la vitesse à *t* = 0" },
      ],
      pari: {
        label: "φ = ?",
        reveal: [{ p: { v: 0 }, d: 300 }, { p: { av: 1 }, d: 3800 }],
        ...VF([
          ["−π/3", true, "Oui : *v*_{x}(0) > 0 demande sin φ < 0."],
          ["+π/3", false, "Le cosinus est bon, mais avec cet angle le solide partirait vers la gauche.", "Avec φ = π/3, de quel signe est −sin φ ?"],
          ["+π/6", false, "cos(π/6) vaut √3/2, pas 1/2. Et le signe est à revoir : le solide part vers la droite.", "Quel angle a un cosinus de 1/2 ?"],
        ]),
        apres: { html: "<p>Ici, cos φ laisse deux angles. Le sens du départ choisit le bon.</p><p class=\"say fort\">Pour φ, il faut la position et le sens.</p>" },
      } },
    { cle: "vitesse-courbe", beat: 5, scene: "mobile", set: R({ dispo: "courbe", X: XL, gx: 1, plein: 1, ab: 1, tps: dates(T0, 1.25 * T0), tit: "Lire la vitesse", sub: "A : une crête · B : un passage par O" }), sujet: "le signe de vₓ, lu sur la courbe de x(t)",
      text: ["Retour au solide lâché. Le graphique montre toujours la position.", "Regarde la courbe au point B."],
      pari: {
        label: ix("En B, la vitesse *v*_{x} est…"),
        reveal: [{ p: { v: 1, av: 1 }, d: 1600 }, { p: { c2: 1 }, d: 1000, w: 400 }],
        ...VF([
          ["négative", true, "Oui : la courbe descend, *x* diminue."],
          ["nulle", false, "Tu as lu la hauteur du point. *x* est nulle en B, mais la vitesse est la pente.", "En B, la courbe est-elle plate ?"],
          ["positive", false, "La courbe descend en B : *x* diminue, le solide va vers la gauche.", "Juste après B, *x* est-elle positive ou négative ?"],
        ]),
        apres: { html: "<p>*v*_{x} est la pente de *x*(*t*). En A, la courbe est plate : vitesse nulle. En B, elle est la plus raide : le solide y va le plus vite, ici vers la gauche.</p>" },
      } },
    { cle: "accel-courbe", beat: 5, scene: "mobile", set: R({ dispo: "courbe", X: XL, gx: 1, plein: 1, ab: 1, q2: "a", tps: dates(T0, 1.25 * T0), tit: "Lire l’accélération", sub: "A : une crête · B : un passage par O" }), sujet: "le signe de aₓ à une extrémité",
      text: ["Au point A, le solide est tout à droite. Il s’arrête un instant avant de revenir."],
      pari: {
        label: ix("En A, l’accélération *a*_{x} est…"),
        reveal: [{ p: { F: 1, Fa: 1 }, d: 800 }, { p: { c2: 1 }, d: 1000, w: 300 }],
        ...VF([
          ["négative", true, "Oui : la force tire vers la gauche, l’accélération aussi."],
          ["nulle", false, "Tu penses : vitesse nulle, donc accélération nulle. Mais le ressort est étiré au maximum, il tire fort.", "En A, quelle force agit le long de l’axe ?"],
          ["positive", false, "Tu lui as donné le signe de *x*. L’équation dit *ẍ* = −(*K*/*m*)·*x*.", "Quand *x* est positive, quel est le signe de −(*K*/*m*)·*x* ?"],
        ]),
        apres: { html: `<p>*a*_{x} est toujours du signe opposé à *x*. En A, *F*_{x} = −*K*·*X*_{m} = −${fr(K, 0)} × ${fr(XL / 100, 3)} = ${fr(FA, 2)} N.</p>` },
      } },
    { cle: "lire-v", beat: 5, scene: "courbe", set: C("lirev", { tit: "Un autre solide", sub: "cette fois, on donne sa vitesse" }), sujet: "trouver Xₘ à partir de la courbe de vₓ(t)",
      text: ["Lis bien le nom de l’axe vertical. C’est la vitesse, pas la position."],
      pari: {
        label: ix("L’amplitude *X*_{m} vaut…"),
        reveal: [{ p: { rv: 1 }, d: 700 }],
        ...VF([
          [`${cm(LV_X)} cm`, true, `Oui : *V*_{max} = ${fr(LV.V, 2)} ${uv}, *T*_{0} = ${fr(LV.T, 1)} s, et *X*_{m} = *V*_{max}·*T*_{0}/(2π).`],
          [`${cm(LV.V)} cm`, false, "Tu as lu la hauteur de la courbe comme une longueur. C’est une vitesse, en mètres par seconde.", "Quelle formule relie *V*_{max} et *X*_{m} ?"],
          [`${cm(LV_F)} cm`, false, "Tu as multiplié par 2π/*T*_{0} au lieu de diviser.", "Dans *V*_{max} = 2π*X*_{m}/*T*_{0}, comment isoler *X*_{m} ?"],
        ]),
        apres: { tex: [[tx`X_m=\dfrac{V_{max}\,T_0}{2\pi}`, "Xₘ = V_max·T₀/(2π)"]] },
      } },
    { cle: "raideur", beat: 5, scene: "mobile", set: R({ tps: dates(0, RD_T * 3), T: RD_T, tit: "Mesurer une raideur", sub: `*m* = ${g(RD.m)} g · ${RD.n} oscillations en ${fr(RD.dt, 0)} s` }), seq: [{ p: { av: 1 }, d: 1000 * RD_T * 3, w: 300 }], sujet: "trouver K à partir de T₀",
      text: ["On chronomètre plusieurs oscillations d’affilée : la mesure est plus précise.", `Le solide a une masse de ${g(RD.m)} g. Il fait ${RD.n} oscillations en ${fr(RD.dt, 0)} s.`],
      deriv: [
        { tex: tx`T_0=\dfrac{${fr(RD.dt, 0)}}{${RD.n}}=${fr(RD_T, 2).replace(",", "{,}")}\ \mathrm{s}`, alt: `T₀ = ${fr(RD.dt, 0)}/${RD.n} = ${fr(RD_T, 2)} s`, r: "la durée d’une seule oscillation" },
        { tex: tx`T_0^{\,2}=4\pi^2\,\dfrac{m}{K}`, alt: "T₀² = 4π²·m/K", r: "on élève la formule au carré" },
      ],
      pari: {
        label: ix("*K* = ?"),
        ...VF([
          [`${fr(RD_K, 0)} ${uk}`, true, `Oui : *K* = 4π²·*m*/*T*_{0}² = 4π² × ${fr(RD.m, 2)}/${fr(RD_T, 2)}².`],
          [`${fr(RD_SC, 1)} ${uk}`, false, "Tu as oublié les carrés : 2π·*m*/*T*_{0}. Pour sortir *K* de la racine, il faut tout élever au carré.", "Dans la deuxième ligne, quelles lettres sont au carré ?"],
          [`${milliers(RD_G)} ${uk}`, false, "Tu as laissé la masse en grammes.", "Dans quelle unité faut-il mettre *m* ?"],
        ]),
        apres: { tex: [[tx`K=\dfrac{4\pi^2\,m}{T_0^{\,2}}`, "K = 4π²·m/T₀²"]] },
      } },

    /* ===== 6. Le frottement ===== */
    { cle: "amorti-pari", beat: 6, scene: "mobile", set: R({ dispo: "eau", eau: 1, X: XL, tau: TAU_F, gx: 1, tps: "0;4", tmax: 4, tit: "Une plaque dans l’eau", sub: "l’eau freine la plaque, et le solide avec elle" }),
      text: ["Jusqu’ici, aucun frottement. On fixe maintenant une petite plaque sous le solide. Elle traîne dans l’eau.", "On lâche le solide."],
      pari: {
        label: "D’une oscillation à la suivante…",
        reveal: [{ p: { av: 1 }, d: 5400, w: 300 }],
        ...BET([
          ["l’amplitude diminue, la durée reste la même", "Les crêtes baissent, mais elles restent régulières.", 1],
          ["l’amplitude et la durée diminuent ensemble", "Tu penses que moins de chemin veut dire moins de temps. Regarde les crêtes : elles restent aussi espacées."],
          ["la durée diminue, l’amplitude reste la même", "Tu as inversé les deux. L’eau freine le solide : il va de moins en moins loin."],
        ]),
        apres: { html: "<p>Le frottement amortit les oscillations : leur amplitude diminue. La durée de chacune s’appelle la [[pseudo|pseudo-période]] *T*. Quand l’amortissement est faible, *T* est voisine de *T*_{0}.</p>" },
      } },
    { cle: "regimes", beat: 6, scene: "courbe", set: C("regimes", { tit: "Trois montages", sub: "le frottement n’est pas le même" }), sujet: "les régimes d’amortissement",
      text: ["Trois solides lâchés de la même façon. Un seul des trois montages freine très fort."],
      pari: {
        label: "Avec le plus fort frottement, le solide…",
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          ["revient sans osciller", true, "Oui : il est trop freiné pour dépasser O."],
          ["oscille en décroissant", false, "C’est un frottement faible : le solide dépasse encore O plusieurs fois.", "Si on freinait encore plus, que deviendraient ces oscillations ?"],
          ["garde son amplitude", false, "Garder son amplitude, c’est n’avoir aucun frottement. Le frottement freine, il n’entretient pas.", "Un frottement peut-il laisser les crêtes à la même hauteur ?"],
        ]),
        apres: { html: "<p>Aucun frottement : régime périodique. Frottement faible : régime [[pseudo|pseudo-périodique]]. Frottement fort : régime [[aperio|apériodique]], sans oscillation.</p>" },
      } },
    { cle: "types", beat: 6, scene: "courbe", set: C("types", { tit: "Deux façons de freiner", sub: "la hauteur de chaque crête, en cm" }), sujet: "frottement solide ou fluide : la forme de l’enveloppe",
      text: ["Sur une table sèche, le frottement garde la même valeur. Dans l’eau, il est plus fort quand le solide va plus vite.", "Regarde de combien baisse chaque crête."],
      pari: {
        label: "La table sèche a donné…",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          ["la courbe I", true, "Oui : le même frottement enlève la même hauteur à chaque fois."],
          ["la courbe II", false, "En II, les crêtes baissent beaucoup, puis de moins en moins. Ce frottement-là change avec la vitesse.", "Un frottement toujours égal enlève-t-il des hauteurs égales ou inégales ?"],
          ["les deux : l’amplitude diminue", false, "Elle diminue dans les deux cas. C’est la façon de diminuer qui les distingue. Compare les baisses, crête après crête.", "Calcule la baisse entre deux crêtes, dans chaque courbe."],
        ]),
        apres: { html: "<p>Relie les crêtes : c’est l’<b>enveloppe</b>. Une droite : frottement solide. Une courbe qui s’aplatit : frottement fluide. Au bac, c’est cette forme qu’on regarde.</p>" },
      } },

    /* ===== 7. Un moteur au bout du ressort ===== */
    { cle: "excitateur", beat: 7, scene: "courbe", set: C("excitateur", { tit: "Un moteur entraîne le solide", sub: "un trait vertical toutes les secondes" }), sujet: "la période d’un système entraîné",
      text: [`Laissé seul, un solide fait une oscillation en ${fr(EXC.T0, 1)} s.`, `Un moteur tire maintenant l’autre bout du ressort. Il fait un tour en ${fr(EXC.Te, 1)} s. On attend que le mouvement s’installe.`],
      pari: {
        label: "Une oscillation du solide dure…",
        reveal: [{ p: { tr: 1 }, d: 2600 }],
        ...VF([
          ["autant qu’un tour de moteur", true, `Oui : ${fr(EXC.Te, 1)} s. Le solide finit par suivre le moteur.`],
          ["autant que s’il était seul", false, "C’est sa période quand on le laisse seul. Ici, le moteur tire sans arrêt.", "Qui tire sur le ressort, et à quel rythme ?"],
          ["une durée entre les deux", false, "Tu as fait un compromis entre les deux rythmes. Ils ne se mélangent pas : l’un des deux finit par gagner.", "Lequel des deux ne s’arrête jamais ?"],
        ]),
        apres: { html: "<p>Le moteur est l’<b>excitateur</b> : il impose sa période. Le solide et son ressort forment le <b>résonateur</b>. Les oscillations sont dites forcées. Sans moteur, elles sont libres.</p>" },
      } },
    { cle: "resonance-pari", beat: 7, scene: "courbe", set: C("resonance", { tit: "Changer la vitesse du moteur", sub: "peu de frottement" }),
      text: [`Même montage : seul, le solide fait une oscillation en ${fr(RES.T0, 1)} s.`, "On change la durée d’un tour du moteur. À chaque fois, on mesure l’amplitude du solide."],
      pari: {
        label: "L’amplitude est la plus grande pour un tour en…",
        reveal: [{ p: { tr: 1 }, d: 2800 }, { p: { rv: 1, nf: 1 }, d: 600 }],
        ...BET([
          [`${fr(RES.bas, 1)} s`, "Tu penses qu’un moteur rapide secoue plus. Le solide n’a pas le temps de suivre : il bouge à peine."],
          [`${fr(RES.T0, 1)} s`, "Le moteur pousse au rythme propre du solide. Chaque tour ajoute à l’élan.", 1],
          [`${fr(RES.haut, 1)} s`, "Tu penses qu’un moteur lent laisse le temps d’aller loin. Le solide suit alors le moteur, sans plus."],
        ]),
        apres: { html: "<p>C’est la <b>résonance</b> : l’amplitude devient très grande quand la période de l’excitateur est voisine de *T*_{0}. Pense à une balançoire : on la pousse à son rythme.</p>" },
      } },
    { cle: "resonance-amorti", beat: 7, scene: "courbe", set: C("resonance", { tr: 1, rv: 1, nf: 1, tit: "Et avec beaucoup de frottement ?", sub: "même solide, même ressort" }), sujet: "l’effet de l’amortissement sur la résonance",
      text: ["On recommence tout, avec une grande plaque dans l’eau. L’amortissement est fort."],
      pari: {
        label: "La bosse de la courbe devient…",
        reveal: [{ p: { tF: 1 }, d: 2600 }],
        ...VF([
          ["plus basse et plus large", true, "Oui : le frottement limite l’amplitude, et le pic s’étale."],
          ["plus haute et plus étroite", false, "Tu as inversé l’effet. Le frottement freine : il ne peut pas agrandir le mouvement.", "Le frottement aide-t-il le solide à aller loin ?"],
          ["aussi haute et plus large", false, "La bosse s’étale, mais elle baisse aussi : le frottement limite l’amplitude.", "Que fait un frottement à l’amplitude ?"],
        ]),
        apres: { html: "<p>Peu d’amortissement : résonance <b>aiguë</b>. Beaucoup : résonance <b>floue</b>.</p>" },
      } },

    /* ===== 8. Au bac ===== */
    { cle: "svt19-geste", beat: 8, scene: "mobile", tag: svt, set: R({ axe: 0, tit: "SVT 2019 R, exercice 3, partie 2", sub: "*m* = 0,24 kg · π² = 10" }), sujet: "le premier geste d’une question de mécanique",
      text: ["« On écarte (S) de sa position d’équilibre d’une distance *X*_{m} et on l’abandonne sans vitesse initiale. »", `Question 1.1 (${pts(S19.bareme[0])} pt) : « En appliquant la deuxième loi de Newton, établir l’équation différentielle vérifiée par l’abscisse *x*. »`],
      pari: {
        label: "Ton premier geste :",
        reveal: [{ p: { F: 1, P: 1, R: 1 }, d: 900 }],
        ...VF([
          ["choisir le système et ses forces", true, "Oui : la deuxième loi porte sur un système, et sur les forces qu’il reçoit."],
          ["écrire *x*(*t*) avec un cosinus", false, "Le cosinus est la solution. On la vérifie quand on a l’équation, pas avant.", "Quelle loi l’énoncé demande-t-il d’appliquer ?"],
          ["lire les valeurs sur la figure", false, "La figure sert plus loin. Ici, on demande une équation avec des lettres.", "Une équation différentielle contient-elle des valeurs lues ?"],
        ]),
        apres: {
          tex: [
            [tx`\vec{P}+\vec{R}+\vec{F}=m\,\vec{a}_G`, "P⃗ + R⃗ + F⃗ = m·a⃗_G"],
            [tx`-K\,x=m\,\ddot{x}`, "−K·x = m·ẍ"],
            [tx`\ddot{x}+\dfrac{K}{m}\,x=0`, "ẍ + (K/m)·x = 0"],
          ],
          html: "<p>Sur ta copie, dans l’ordre : 1. le système et le référentiel ; 2. les trois forces et la deuxième loi ; 3. la projection sur l’axe, où *P⃗* et *R⃗* disparaissent ; 4. l’équation.</p>",
        },
      } },
    { cle: "svt19-a", beat: 8, scene: "courbe", tag: svt, set: C("svt19", { tit: "SVT 2019 R, figure (3)", sub: "l’accélération de G, au cours du temps" }), sujet: "l’expression de ẍ(t)",
      text: ["« La solution de cette équation différentielle s’écrit : *x*(*t*) = *X*_{m}.cos(2π/*T*_{0}.*t*) »", `Question 1.2.1 (${pts(S19.bareme[1])} pt) : « Trouver en fonction des paramètres utiles, l’expression de l’accélération *ẍ*(*t*). »`],
      pari: {
        label: ix("*ẍ*(*t*) = ?"),
        ...VF([
          ["−(4π²/*T*_{0}²)·*X*_{m}·cos(2π*t*/*T*_{0})", true, "Oui : deux dérivations, donc le facteur au carré et un signe moins."],
          ["−(2π/*T*_{0})·*X*_{m}·sin(2π*t*/*T*_{0})", false, "Tu t’es arrêté après une dérivation : c’est la vitesse.", "Combien de dérivations entre *x* et *ẍ* ?"],
          ["(4π²/*T*_{0}²)·*X*_{m}·cos(2π*t*/*T*_{0})", false, "Le signe manque. Sur la figure, *ẍ* est négative à *t* = 0, alors que *x* est positive.", "Regarde la figure à *t* = 0 : de quel signe est *ẍ* ?"],
        ]),
      } },
    { cle: "svt19-b", beat: 8, scene: "courbe", tag: svt, set: C("svt19", { tit: "SVT 2019 R, figure (3)", sub: "*m* = 0,24 kg · π² = 10" }), sujet: "lire T₀ et Xₘ sur la courbe de ẍ(t)",
      text: [`Question 1.2.2 (${pts(S19.bareme[2])} pt) : « En exploitant la courbe de la figure (3), déterminer les valeurs de *T*_{0} et de *X*_{m}. »`, "Lis d’abord la période, puis la hauteur des crêtes."],
      deriv: [{ tex: tx`\ddot{x}_{max}=\dfrac{4\pi^2}{T_0^{\,2}}\,X_m`, alt: "ẍ_max = (4π²/T₀²)·X_m", r: "la plus grande valeur du cosinus est 1" }],
      pari: {
        label: ix("*X*_{m} = ?"),
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          [`${cm(S19.X, 0)} cm`, true, `Oui : *T*_{0} = ${fr(S19.T, 0)} s, et *X*_{m} = ${fr(S19.a, 1)} × ${fr(S19.T, 0)}²/(4 × 10) = ${fr(S19.X, 2)} m.`],
          [`${cm(S19.fAmax, 0)} cm`, false, "Tu as lu la hauteur de la courbe comme une longueur. C’est une accélération.", "Que porte l’axe vertical ?"],
          [`${cm(S19.fUn, 0)} cm`, false, "Tu as divisé une seule fois par 2π/*T*_{0}. Pour l’accélération, le facteur est au carré.", "Dans la ligne du dessus, *T*_{0} est-elle au carré ?"],
        ]),
        apres: { html: `<p>Question 1.2.3 (${pts(S19.bareme[3])} pt) : « Déduire la valeur de la raideur *K*. »</p><p>*K* = 4π²·*m*/*T*_{0}² = 40 × ${fr(S19.m, 2)}/${fr(S19.T ** 2, 0)} = ${fr(S19.K, 1)} ${uk}.</p>` },
      } },
    { cle: "svt19-c", beat: 8, scene: "courbe", tag: svt, set: C("svt19", { tit: "SVT 2019 R, figure (3)", sub: "c’est *ẍ* qu’on lit, pas *x*" }), sujet: "les instants où la vitesse est maximale",
      text: [`Question 2 (${pts(S19.bareme[4])} pt) : « Déterminer dans l’intervalle [0;3s] les instants où la vitesse de G est maximale. Calculer la valeur de cette vitesse. »`],
      pari: {
        label: "Sur cette courbe, ce sont les instants où…",
        reveal: [{ p: { rw: 1 }, d: 800 }],
        ...VF([
          ["*ẍ* est nulle", true, "Oui : la vitesse est maximale en O, où *x* = 0, donc *ẍ* = 0."],
          ["*ẍ* est maximale", false, "Là, le solide est tout au bout, du côté négatif. Il s’arrête un instant.", "Où est le solide quand il va le plus vite ?"],
          ["*ẍ* est minimale", false, "Là, le solide est tout au bout, du côté positif. Il s’arrête un instant.", "Où est le solide quand il va le plus vite ?"],
        ]),
        apres: { html: `<p>${S19.t.map((t) => fr(t, 1) + " s").join(", ")}. La valeur : *V* = 2π·*X*_{m}/*T*_{0} ≈ ${fr(S19.V, 2)} ${uv}.</p><p class="small">Si l’on compte le signe de *v*_{x}, elle n’est la plus grande qu’à ${fr(S19.t[1], 1)} s, quand le solide va dans le sens de l’axe. Écris ce que tu choisis.</p>` },
      } },
    { cle: "pc23", beat: 8, scene: "courbe", tag: pcs, set: C("pc23", { tit: "PC 2023 R, figure 3", sub: "l’abscisse de G, au cours du temps" }), sujet: "lire φ sur la courbe de x(t)",
      text: ["« On écarte (S) de sa position d’équilibre dans le sens positif et on l’envoie à l’instant t₀ = 0 avec une vitesse initiale dans le sens négatif. »", `Question 2 (${pts(P23.bareme[1])} pt) : « En vous aidant du graphe de la figure3, déterminer les valeurs de : *X*_{m}, *T*_{0} et φ. »`],
      pari: {
        label: "φ = ?",
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          ["+π/3", true, `Oui : *x*(0) = ${fr(P23.x0, 0)} cm et *X*_{m} = ${fr(P23.X, 0)} cm, donc cos φ = 1/2. La courbe descend : sin φ > 0.`],
          ["−π/3", false, "Le cosinus est bon. Mais avec cet angle, la courbe monterait au départ.", "Au départ, la courbe monte-t-elle ou descend-elle ?"],
          ["+π/6", false, "Le signe est bon. Mais cos(π/6) n’est pas 1/2.", "Quel angle a pour cosinus *x*(0)/*X*_{m} ?"],
        ]),
        apres: { html: `<p>*T*_{0} = ${fr(P23.T, 1)} s. À toi, sur ta copie, la question 3 (${pts(P23.bareme[2])} pt) : « Vérifier que la constante de raideur k a pour valeur k = 50 N.m⁻¹ (on prend π² = 10 ). » Avec *m* = ${g(P23.m)} g.</p><details class="detail"><summary>Voir le calcul</summary><p>k = 4π²·*m*/*T*_{0}² = 40 × ${fr(P23.m, 1)}/${fr(P23.T, 1)}² = ${fr(P23.K, 0)} N.m⁻¹.</p></details>` },
      } },
    { cle: "sm22", beat: 8, scene: "courbe", tag: sms, set: C("sm22", { tit: "SM 2022 R, figure 5", sub: "une plaque liée au solide (S) crée des frottements" }), sujet: "libres, forcées, pseudo-périodiques : juger des affirmations",
      text: [`Question 2-3 (${pts(S22.bareme[2])} pt) : « Donner le nombre d’affirmations justes parmi les affirmations suivantes : »`, `« a- La pseudo-période des oscillations est T = ${fr(S22.Tfaux, 1)} s. <br>b- Les oscillations observées sont des oscillations forcées. <br>c- Les oscillations observées sont des oscillations libres. <br>d- Les oscillations observées sont des oscillations apériodiques. »`],
      pari: {
        label: "Une affirmation juste est…",
        reveal: [{ p: { rv: 1 }, d: 800 }],
        ...VF([
          ["c : elles sont libres", true, "Oui : on lâche le solide, et rien ne l’entretient."],
          ["b : elles sont forcées", false, "Forcées voudrait dire qu’un excitateur entretient le mouvement. Ici, on lâche le solide et on regarde.", "Y a-t-il un moteur dans ce montage ?"],
          ["d : elles sont apériodiques", false, "Apériodique veut dire : sans oscillation. Ici, le solide repasse plusieurs fois par O.", "Combien de fois la courbe coupe-t-elle l’axe ?"],
        ]),
        apres: { html: `<p>a est fausse aussi : on lit ${fr(S22.T, 1)} s entre deux crêtes. La réponse du sujet est donc 1.</p><p class="small">Question 2-2 : l’amortissement est fluide, car l’enveloppe des crêtes est une courbe, pas une droite.</p>` },
      } },
    { cle: "bac-redige", beat: 8, scene: "courbe", tag: pcs, set: C("pc25", { tit: "PC 2025 N, figure 3", sub: "" }), sujet: "rédiger la question 2-1 (sujet 2025)",
      text: ["Un dernier sujet, sans aide. « On écarte (S) de sa position d’équilibre dans le sens positif d’une distance *X*_{m} et on le lâche sans vitesse initiale à un instant choisi comme origine des dates (*t* = 0). »", `La position s’écrit *x*(*t*) = *X*_{m}·cos(2π*t*/*T*_{0} + φ). Question 2-1 (${pts(P25.bareme)} pt) : « Déterminer les valeurs de : *T*_{0}, *X*_{m} et φ. »`],
      etats: [{ p: { rv: 1 } }],   // ce que « comparer » révèle, pour le cadrage
      redige: {
        sur: P25.bareme, p: { rv: 1 }, consigne: "Prends une feuille. Justifie chaque valeur par une lecture ou une formule. Ensuite, on compare.",
        indices: ["Lis le nom de l’axe vertical : l’amplitude *X*_{m} ne se lit pas directement. Quelle vitesse, elle, se lit ?", "Relie *V*_{max} à *X*_{m} et *T*_{0}. Pour φ, écris *x*(0) avec la formule, puis avec l’énoncé."],
        lignes: [
          { t: `J’ai lu la période : une oscillation dure deux divisions de 1 s, donc *T*_{0} = ${fr(P25.T, 0)} s.`, p: 0.25 },
          { t: "J’ai écrit <span class=\"nw\">*V*_{max} = 2π·*X*_{m}/*T*_{0}</span>, donc <span class=\"nw\">*X*_{m} = *V*_{max}·*T*_{0}/(2π)</span>.", p: 0.125 },
          { t: `J’ai la valeur : <span class="nw">*X*_{m} = ${fr(P25.V * 100, 1)}·10^{−2} × ${fr(P25.T, 0)}/(2π)</span> <span class="nw">≈ ${fr(P25.X * 100, 1)}·10^{−2} m</span>.`, p: 0.125 },
          { t: "J’ai justifié φ : à *t* = 0, *x* = *X*_{m}, donc cos φ = 1 et φ = 0.", p: 0.25 },
        ],
        note: `${fr(P25.X * 100, 1)} cm : c’est la même réponse. Le sujet compte ${pts(P25.bareme)} point pour cette question. Le partage ligne par ligne est le nôtre.`,
      } },

    /* ===== 9. Retour et bilan ===== */
    { cle: "retour", beat: 9, scene: "mobile", set: R({ siege: 1, X: X2, T: AST_T, tps: dates(0, AST_T), tit: "Peser sans balance", sub: "on connaît *K*, on chronomètre *T*_{0}" }), sujet: "la masse à partir de la période",
      text: ["Retour dans la station. On connaît la raideur *K* du ressort. On mesure la durée *T*_{0} d’une oscillation."],
      deriv: [
        { tex: tx`T_0=2\pi\sqrt{\dfrac{m}{K}}`, alt: "T₀ = 2π√(m/K)", r: "la période propre" },
        { tex: tx`T_0^{\,2}=4\pi^2\,\dfrac{m}{K}`, alt: "T₀² = 4π²·m/K", r: "on élève au carré" },
      ],
      pari: {
        label: "La masse qui oscille est…",
        reveal: [{ p: { chrono: 1 }, d: 300 }, { p: { av: 1 }, d: 1000 * AST_T }],
        ...VF([
          ["*K*·*T*_{0}²/(4π²)", true, "Oui : une durée, une raideur, et on a la masse."],
          ["4π²·*T*_{0}²/*K*", false, "Avec cette formule, un ressort plus raide donnerait une masse plus petite, pour la même durée.", "Dans la deuxième ligne, comment faire passer *K* de l’autre côté ?"],
          ["4π²·*K*/*T*_{0}²", false, "Avec cette formule, une oscillation plus lente donnerait une masse plus petite.", "Multiplie la deuxième ligne par *K*, puis divise par 4π²."],
        ]),
        apres: { html: `<p>Avec des valeurs inventées : *K* = ${fr(AST.K, 0)} ${uk}, ${AST.n} oscillations en ${fr(AST.dt, 0)} s. On trouve ${fr(AST_M, 0)} kg. Le siège a une masse de ${fr(AST.siege, 0)} kg : l’astronaute, ${fr(AST_H, 0)} kg.</p><p>On n’a jamais eu besoin de l’amplitude.</p><p class="say fort">Le ressort mesure la masse par le temps.</p>` },
      } },
    { cle: "fin", beat: 9, scene: "end", seq: [{ p: { n: 7 }, d: 3800, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* la scène `mobile` saute à l'état de départ (d = 1 ms) : un fondu montrerait un décor à moitié changé ; les animations sont dans `reveal` */
  STEPS.forEach((st) => { if (st.scene === "mobile" && st.d == null) st.d = 1; });

  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/(\d) %/g, "$1\u202f%").replace(/(\d|<\/sup>) (m·s⁻¹|m·s⁻²|N·m⁻¹|cm|mm|mT|kg|Hz|g|m|s|N|T|V|u|pt|°C)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2")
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
    raideur: { t: "raideur", d: "Ce que le ressort tire pour chaque mètre d’allongement. Elle se note *K* et se mesure en newtons par mètre (N·m⁻¹). Ressort dur : grande raideur." },
    rappel: { t: "force de rappel", d: "Une force qui ramène toujours vers la position d’équilibre, d’où qu’on parte." },
    amplitude: { t: "amplitude", d: "Le plus grand écart depuis la position d’équilibre O. Elle est toujours positive. Un aller-retour complet couvre quatre amplitudes." },
    periode: { t: "période propre", d: "La durée d’une oscillation complète, sans frottement et sans moteur. Elle se note *T*_{0} et se mesure en secondes." },
    ed: { t: "équation différentielle", d: "Une équation où l’inconnue est une fonction, ici *x*(*t*), et où l’on trouve aussi ses dérivées, ici *ẍ*." },
    pseudo: { t: "pseudo-période", d: "La durée entre deux crêtes qui se suivent, quand l’amplitude diminue. « Pseudo », car le mouvement ne se répète pas tout à fait : chaque crête est plus basse." },
    aperio: { t: "apériodique", d: "Sans période : le solide revient vers O sans osciller, parce que le frottement est trop fort." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(ix(m.d)); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["ed", "établir l’équation différentielle"], ["t0", "l’expression de *T*_{0}"], ["phase", "trouver φ avec la position et le sens"], ["svt19-b", "exploiter une courbe d’accélération"], ["types", "frottement solide ou fluide"]];
    const rows = Q.map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(t)}</li>`; }).join("");
    const bets = [["amplitude-pari", "tu avais prévu que l’amplitude ne change pas le rythme", "l’amplitude sans effet sur le rythme t’avait surpris"], ["raideur-pari", "tu savais qu’un ressort raide va plus vite", "le ressort raide, plus rapide, t’avait surpris"], ["amorti-pari", "tu avais vu que le frottement baisse les crêtes sans raccourcir la durée", "la durée inchangée t’avait surpris"], ["resonance-pari", "tu avais trouvé le rythme de la résonance", "le rythme de la résonance t’avait surpris"]]
      .map(([k, o, n]) => { const b = bet(k); return b == null ? null : b ? o : n; }).filter(Boolean);
    return `<p class="res">${pct(`${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`)}</p><a class="lien-exos" href="/pilote/oscillateur-elastique/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(" ; ")}.</p>` : ""}${ix('<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Calculer *T*_{0} ou *K* : exercice 1.</li><li>Ce qui change la période : exercice 2.</li><li>Lire *X*_{m}, *T*_{0} et φ sur *x*(*t*) : exercice 3.</li><li>Établir l’équation : exercice 4.</li><li>Lire une courbe de vitesse ou d’accélération : exercice 5.</li><li>Exploiter des mesures : exercice 6.</li><li>Amortissement : exercice 7.</li><li>Excitateur et résonance : exercice 8.</li></ol></div>')}</details>`;
  }

  /* ---------- la manipulation : m, K et X_m ---------- */
  S.oeCib = false; S.oeAmp = false;                                    // cible atteinte ; amplitude changée après la cible
  const CTL = {
    reglages: {
      html: () => `<div class="ctl"><p class="oe-res" id="oe-res" aria-live="polite"></p>
<p class="small" id="oe-etat" aria-live="polite"></p>
<div class="nw-cur">
<label><span><i>m</i></span><input id="oe-m" type="range" min="0" max="${REG.m.length - 1}" step="1" value="4" aria-label="Masse, en kilogrammes"><output id="oe-mo" for="oe-m"></output></label>
<label><span><i>K</i></span><input id="oe-k" type="range" min="0" max="${REG.K.length - 1}" step="1" value="${REG.K.indexOf(CIB.K)}" aria-label="Raideur, en newtons par mètre"><output id="oe-ko" for="oe-k"></output></label>
<label><span><i>X</i><sub>m</sub></span><input id="oe-x" type="range" min="0" max="${REG.X.length - 1}" step="1" value="1" aria-label="Amplitude, en centimètres"><output id="oe-xo" for="oe-x"></output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn" id="oe-plus">Ajoute 50 g</button><button type="button" class="ctl-btn alt" id="oe-go">Lâcher le solide</button></div>
<p class="say fort" id="oe-fort" hidden>L’amplitude change la hauteur de la courbe, jamais son rythme.</p></div>`,
      init() {
        const sc = scenes.mobile, im = $("#oe-m"), ik = $("#oe-k"), xi = $("#oe-x"), go = $("#oe-go"), et = $("#oe-etat"), fort = $("#oe-fort");
        if (!im || !ik || !xi) return;
        const maj = () => {
          const m = REG.m[Number(im.value)], k = REG.K[Number(ik.value)], x = REG.X[Number(xi.value)], t = periode(m, k);
          $("#oe-mo").textContent = `${fr(m, 2)} kg`; $("#oe-ko").textContent = `${fr(k, 0)} ${uk}`; $("#oe-xo").textContent = `${fr(x, 0)} cm`;
          $("#oe-res").innerHTML = `<i>T</i><sub>0</sub> = ${fr(t, 1)} s · <i>f</i><sub>0</sub> = ${fr(1 / t, 1)} Hz`;
          Object.assign(sc.p, { T: t, X: x, g1: 0.75 + 0.45 * m, av: 0 }); sc.render();
          if (reussi(m, k)) S.oeCib = true;
          et.textContent = reussi(m, k) ? "C’est réglé. Change maintenant l’amplitude : que fait la période ?" : k !== CIB.K ? `Remets K à ${fr(CIB.K, 0)} ${uk} : on ne joue que sur la masse.` : t < CIB.T ? "Trop rapide." : "Trop lent.";
          fort.hidden = !S.oeAmp; $("#oe-plus").disabled = Number(im.value) >= REG.m.length - 1; ctx.majNav();
        };
        const geste = () => { ctx.stop(); maj(); };
        for (const i of [im, ik, xi]) i.addEventListener("input", geste);
        xi.addEventListener("input", () => { if (S.oeCib) { S.oeAmp = true; fort.hidden = false; } });
        $("#oe-plus").addEventListener("click", () => { im.value = String(Math.min(Number(im.value) + 1, REG.m.length - 1)); geste(); });
        go.addEventListener("click", () => { ctx.stop(); sc.p.av = 0; sc.render(); ctx.tween(sc, { av: 1 }, 4000); });
        maj();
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
    reset() { S.oeCib = false; S.oeAmp = false; },
    plain: (s) => s.replace(/⃗/g, "").replace(/ẍ/g, "x seconde").replace(/→/g, " vers ").replace(/m·s⁻²/g, " mètres par seconde carrée ").replace(/m·s⁻¹/g, " mètres par seconde ").replace(/N·m⁻¹/g, " newtons par mètre "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
