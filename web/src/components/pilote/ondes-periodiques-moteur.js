/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les ondes mécaniques progressives périodiques », V3 (plan : docs/refonte/specs/ondes-periodiques.md).
 *
 * Treize parties, 34 étapes en SVT et 32 en PC et SM (deux étapes réservées à la SVT, `phase-pari` et `phase-q`, que le
 * moteur retire quand la filière choisie n'est pas SVT) : l'énigme de
 * la main qui bat plus vite, ce qu'il faut savoir (τ = d/v sur une autre corde), la main qui se répète (période, onde sinusoïdale, fréquence, le rythme d'un point), la photo
 * et le film (longueur d'onde, λ = v·T, le curseur de N, une autre corde), deux points de la corde (le retard en périodes, l'état de
 * vibration en SVT), une étape pour aller plus loin (figer l'onde), la cuve vue de dessus, la paroi percée
 * (diffraction), le montage à ultrasons et un document, le retour à l'énigme, le milieu dispersif, le bac (2020 N
 * commenté, 2022 R à compléter), le bilan.
 *
 * Les scènes vivent dans ondes-periodiques-scenes-{a,b,c}.js, les données sourcées et les calculs dans
 * ondes-periodiques-outils.js : AUCUN nombre affiché n'est écrit à la main ici. Le déroulé, les paris et les
 * dérivations sont dans noyau.js.
 *
 * Écriture des textes : *x* italique, _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./ondes-periodiques-autrement";
import {
  fr, ent, TN, outilsOnde, V, T1, T2, T3, RALENTI, H, NF,
  SAV, SERRE, MOTIF, FREQ, HERITAGE, PHOTO, CRETE, GLISSE_N, RETARD, PHASE, PHASEQ, STROBO, RAPPEL, CUVE, PAROI, GLISSE_A, MEME,
  DIFF, US, DOC, DISP, S19, S20, S22, COPIE_Q1,
} from "./ondes-periodiques-outils";
import { scenesA, DEF } from "./ondes-periodiques-scenes-a";
import { scenesC, DEFC } from "./ondes-periodiques-scenes-c";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S, defs, E } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsOnde(ctx);

  /* la filière : SVT voit les deux étapes de l'état de vibration ; PC et SM ne les voient pas. Hors navigateur (les
     contrôles qui lisent le script), toutes les étapes sont là. Une filière non choisie est lue comme PC ou SM. */
  const enNavigateur = typeof Element !== "undefined" && root instanceof Element;
  const SVT = !enNavigateur || (() => {
    try { return (new URLSearchParams(location.search).get("filiere") || localStorage.getItem("bac-filiere") || "") === "svt"; } catch { return false; }
  })();

  /* les flèches des scènes */
  [["oparw", "s-ink"], ["oparwA", "s-a"]].forEach(([id, c]) => {
    const mk = E("marker", { id, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse" }, defs);
    E("path", { d: "M0 0L10 5L0 10z", class: c }, mk);
  });

  /* ---------- les nombres du texte, tous calculés ---------- */
  const um = "m·s⁻¹";
  const vS = fr(V, 1);
  /* a s'écrit avec les décimales de λ (0,50 cm) quand il est inférieur à 1 */
  const fa = (a) => fr(a, a < 1 ? 2 : 1);
  const T1S = fr(T1, 2), N1S = fr(SERRE.N1, 1), N2S = fr(SERRE.N2, 1), N2E = ent(SERRE.N2), lam1S = fr(SERRE.lam1, 1), lam2S = fr(SERRE.lam2, 1), faux4S = fr(SERRE.fauxPlus, 1);
  const svV = fr(SAV.v, 1), svD = fr(SAV.d, 2), svT = fr(SAV.tau, 2), svF1 = fr(SAV.fauxDiv, 1), svF2 = fr(SAV.fauxProd, 1);
  const moT = fr(MOTIF.T, 2), moB = fr(MOTIF.bosse, 2), moR = fr(MOTIF.repos, 2);
  const frMs = String(FREQ.Tms), frN = fr(FREQ.N, 1), frF1 = fr(FREQ.fauxMs, 4), frF2 = fr(FREQ.fauxSec, 2), frT = fr(FREQ.Tms / 1000, 2);
  const heX = fr(HERITAGE.x, 2), heTau = fr(HERITAGE.tau, 2);
  const phT = fr(PHOTO.t, 2), phLam = fr(PHOTO.lam, 1), phFr = fr(PHOTO.fauxFront, 1), phDm = fr(PHOTO.fauxDemi, 1);
  const crA = fr(CRETE.avance, 1), crD = fr(CRETE.fauxDemi, 1), crDur = fr(CRETE.t1 - CRETE.t0, 2);
  const reX = fr(RETARD.x, 1), reLam = fr(RETARD.lam, 1), reEnT = fr(RETARD.enT, 1), reTau = fr(RETARD.tau, 2), reF1 = fr(RETARD.fauxSec, 2), reF2 = ent(RETARD.fauxDivT);
  const pA = fr(PHASE.a, 1), pB = fr(PHASE.b, 1), pLam = fr(PHASE.lam, 1), pdS = fr(PHASEQ.d, 1), pdL = fr(PHASEQ.dLam, 1);
  const stN = fr(STROBO.N, 1), stNe = fr(STROBO.ne, 1);
  const raV = fr(RAPPEL.v, 1), raN = fr(RAPPEL.N, 1), raLam = fr(RAPPEL.lam, 1), raF1 = fr(RAPPEL.fauxSource, 1), raF2 = ent(RAPPEL.fauxProd);
  const cuCote = fr(CUVE.cote, 1), cuN = ent(CUVE.n), cuLF = fr(CUVE.lamFig, 2), cuLam = fr(CUVE.lam, 1), cuE = ent(CUVE.ech), cuF2 = fr(CUVE.fauxNcr, 1), cuNcr = ent(CUVE.ncretes);
  const paA = fr(PAROI.a, 1), paL = fr(PAROI.lam, 2), paR = ent(PAROI.rapport);
  const meA = fr(MEME.a, 1), meL1 = fr(MEME.lamAvant, 2), meL2 = fr(MEME.lamApres, 1), meR1 = ent(MEME.rAvant), meR2 = ent(MEME.rApres);
  const diA = fr(DIFF.a, 2), diL = fr(DIFF.lam, 1);
  const usN = fr(US.N / 1000, 0), usV = ent(US.v), usLam = fr(US.lam * 1000, 1), usA = fr(US.a * 1000, 0);
  const dcLam = fr(DOC.lam * 1000, 1), dcAs = DOC.as.map((a) => fr(a * 1000, 0));
  const dsF1 = ent(DISP.f1), dsF2 = ent(DISP.f2), dsL1 = fr(DISP.lam1 * 100, 1), dsL2 = fr(DISP.lam2 * 100, 1), dsV1 = fr(DISP.v1, 2), dsV2 = fr(DISP.v2, 2), dsEc = ent(((DISP.v2 - DISP.v1) / DISP.v1) * 100);
  const s20v = fr(S20.v, 2), s20d = ent(S20.d * 100), s20c = ent(S20.cote * 100), s20l = fr(S20.lam * 100, 1), s20N = ent(S20.N), s20tau = fr(S20.tau, 1), s20T = fr(S20.T, 3), s20nT = ent(S20.enT);
  const s20cote = fr(S20.cote * 100, 0);
  const b20 = S20.bareme.map((b) => fr(b, b === 0.5 ? 1 : 2));
  const s22L = fr(S22.L * 100, 1), s22T = ent(S22.T), s22N = ent(S22.N), s22tau = ent(S22.tau), s22v = fr(S22.v, 1), s22lam = ent(S22.lam * 100), s22lam2 = fr(S22.lam, 3);
  const s22F1 = ent(S22.fauxN1), s22F2 = ent(S22.fauxN2), s22Fv = fr(S22.fauxV, 2), s22Fi = fr(S22.fauxVInv, 1), s22Fl = fr(S22.fauxLamL, 1), s22Fm = fr(S22.fauxLamMs, 1);
  const s22L2 = fr(S22.L, 3), s22t2 = fr(S22.tau * 1e-3, 3), s22Lmm = ent(S22.L * 1000);
  const cq1c = fr(COPIE_Q1.cote, 1), cq1n = ent(COPIE_Q1.ncretes), cq1F = fr(COPIE_Q1.lamFaux, 2), cq1J = fr(COPIE_Q1.lamJuste, 2), cq1i = ent(COPIE_Q1.n);

  /* ---------- les copies du bilan (scène `quiz`) et la fin (scène `end`) ---------- */
  const QUIZ = [
    { titre: "Une copie", tag: "la longueur d’onde", lignes: [`Sur la photo, de la 1ʳᵉ à la ${cq1n}ᵉ crête, ${cq1c} cm,`, `donc *λ* = ${cq1c}/${cq1n} = ${cq1F} cm.`], r1: `${cq1i} intervalles entre ${cq1n} crêtes, pas ${cq1n}`, r2: `*λ* = ${cq1c}/${cq1i} = ${cq1J} cm` },
    { titre: "Une copie", tag: "Sujet 2024 R, Ex. 2, Q2-b", lignes: ["« b- Dans un même milieu, la diffraction", "modifie la longueur d’onde. »", "Copie : « Vrai : l’onde ressort plus serrée de la fente. »"], r1: "la diffraction ne change ni *N*, ni *λ*, ni *v*", r2: "la bonne réponse : faux" },
    { titre: "Une copie", tag: "milieu dispersif", lignes: ["Un milieu est dispersif si la célérité", "d’une onde y dépend de sa fréquence."], r1: "la copie est juste : *v* dépend de *N*", r2: "aucune erreur" },
  ];
  const FIN = [
    ["La période *T* est la durée du motif de la source ; *N* = 1/*T*.", "Onde périodique, onde sinusoïdale."],
    ["La longueur d’onde *λ* : la périodicité dans l’espace,", "à côté de la périodicité dans le temps."],
    ["*λ* = *v*·*T* = *v*/*N*", "pendant une période, l’onde avance d’une longueur d’onde."],
    ["Diffraction : l’ouverture est inférieure ou égale à *λ*.", "L’onde diffractée garde *N*, *λ* et *v* ;", "derrière une ouverture étroite, ses crêtes sont des arcs."],
    ["Milieu dispersif : *v* dépend de *N*."],
    ...(SVT ? [["En phase si *d* = *k*·*λ* ; en opposition de phase", "si *d* = (2*k* + 1)·*λ*/2."]] : []),
  ];

  scenesA(ctx, O);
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
    .replace(/<\/i>(?= )/g, "</i> "));   // la lettre italique avale l’espace qui la suit : une espace très fine en plus
  const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });
  const fine = (h) => h.split(/(<[^>]+>)/).map((q, i) => (i % 2 ? q : q.replace(/ ([:;?!])/g, "\u202F$1"))).join("");   // l'espace avant « : » est insécable : le deux-points ne passe pas seul à la ligne
  const copie = (...l) => fine(`<div class="op-copie">${l.map((x) => `<p>${x}</p>`).join("")}</div>`);
  const copieS = (...l) => copie(...l).replace('class="op-copie"', 'class="op-copie serre"');   // le même, plus serré
  const mat = (tex, alt) => `<span class="m" data-tex="${String(tex).replace(/&/g, "&amp;").replace(/"/g, "&quot;")}">${alt}</span>`;
  const sv = (s) => s.replace(/⁻¹/g, "^{−1}").replace(/⁻²/g, "^{−2}").replace(/⁻³/g, "^{−3}");   // texte de scène : exposants en balisage
  const mot = (cle, t) => `<span class="nw"><button type="button" class="mot" data-mot="${cle}" aria-expanded="false">${t}</button></span>`;   // une fiche appelée depuis un bloc de HTML

  const CO = (o) => ({ ...DEF, ...o });
  const CB = (o) => ({ jeu: "trois", tit: "", sub: "", ...DEFC, ...o });
  const CU = (o) => CO({ jeu: "cuve", ...o });
  const corde = (o) => CO({ geste: "sinus", ...o });

  /* ---------- les 13 parties ---------- */
  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "La main qui se répète", court: "Rythme" },
    { name: "La photo et le film", court: "Photo" },
    { name: "Deux points de la corde", court: "Points" },
    { name: "Figer l’onde (pour aller plus loin)", court: "Figer" },
    { name: "Vue de dessus", court: "Cuve" },
    { name: "Une paroi percée", court: "Paroi" },
    { name: "Le montage", court: "Montage" },
    { name: "Retour à l’énigme", court: "Retour" },
    { name: "Deux rythmes, un milieu imaginé", court: "Milieu" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const TOUTES = [

    /* ===== 0. L'énigme (1 étape) ===== */
    { cle: "serre-pari", beat: 0, scene: "corde", set: corde({ tit: "Une main qui bat", sub: `${ent(SERRE.N1)} battements par seconde`, T: SERRE.T1, t: SERRE.t, cretes: 1, lam: 1 }),
      text: ["La main bat sans arrêt, toujours du même geste.", "Une [[crete|crête]] est un sommet de la corde.", `La main bat maintenant ${N2E} fois par seconde, même corde.`],
      pari: {
        label: "Deux crêtes voisines seront à…",
        reveal: [{ p: { b2: 1, T2: SERRE.T2, t2: 0 }, d: 1 }, { p: { t2: SERRE.t }, d: 5000 }, { p: { cretes2: 1, lam2: 1 }, d: 500 }],
        ...BET([
          [`${lam1S} m`, "Tu penses que l’écart des crêtes ne dépend pas de la main. Regarde la seconde photo : il a changé avec son rythme."],
          [`${lam2S} m`, "Oui : la main bat deux fois plus vite, et l’écart des crêtes est divisé par deux.", 1],
          [`${faux4S} m`, "Tu penses que plus vite veut dire plus loin. Regarde la seconde photo : les crêtes se sont resserrées."],
        ]),
        apres: { html: "<p>La main bat deux fois plus vite, les crêtes sont deux fois plus serrées. Le rythme dans le temps commande l’écart dans l’espace.</p><p><b>Pourquoi ? C’est la question de la leçon.</b></p>" },
      } },
    /* ===== 1. Ce qu'il faut savoir (1 étape) ===== */
    { cle: "sav-test", beat: 1, scene: "corde", set: corde({ geste: "bosse", dy: 24, tit: "Une autre corde", sub: `v = ${svV} ${sv(um)}`, v: SAV.v, rub: [{ x: SAV.d, l: "M" }] }), sujet: "*τ* = *d*/*v* : le retard d’un point",
      text: ["Avant de répondre, reprends une seule secousse. La main la donne à *t* = 0.", `Un ruban M est noué à ${svD} m de la main.`],
      verifie: {
        label: "Le ruban démarre à…",
        reveal: [{ p: { t: 0.9, chrono: 1 }, d: 4500 }],
        ...VF([
          [`${svT} s`, true, `Oui : *τ* = *d*/*v* = ${svD} / ${svV} = ${svT} s.`],
          [`${svF1} s`, false, "Tu as divisé la célérité par la distance. Un retard est une durée : la distance est au numérateur.", "*τ* = *d*/*v*, la distance sur la célérité."],
          [`${svF2} s`, false, "Tu as multiplié la distance par la célérité. Un retard est une durée : on divise la distance par la célérité.", "*τ* = *d*/*v*, la distance sur la célérité."],
        ]),
        apres: { html: "<p>Le retard d’un point est la durée que la perturbation met pour l’atteindre : <i>τ</i> = <span class=\"nw\"><i>d</i>/<i>v</i></span>.</p>" },
      } },

    /* ===== 2. La main qui se répète (4 étapes) ===== */
    { cle: "motif", beat: 2, scene: "corde", set: corde({ geste: "train", T: MOTIF.T, str: 0, fv: 1, film: 1, tit: "Un geste répété", sub: "" }), sujet: "la période : la durée du motif de la source",
      text: ["La main refait la même bosse, à intervalles égaux."],
      verifie: {
        label: "Au bout de combien de temps la main recommence-t-elle la même bosse ?",
        reveal: [{ p: { deb: 1 }, d: 700 }],
        ...VF([
          [`${moT} s`, true, "Oui : c’est la durée entre le début d’une bosse et le début de la suivante."],
          [`${moB} s`, false, "Tu as pris la durée de la bosse. Il faut comparer deux instants où la main commence la même bosse.", "Compare deux instants où la main commence la même bosse."],
          [`${moR} s`, false, "Tu as pris le repos entre deux bosses. Compte du début d’une bosse au début de la suivante.", "Compare deux instants où la main commence la même bosse."],
        ]),
        apres: { html: "<p>Cette durée est la [[periode|période]] <i>T</i> : la plus petite durée au bout de laquelle le mouvement de la source se répète identique à lui-même. Une onde dont la source se comporte ainsi est une [[ondeper|onde progressive périodique]].</p>" },
      } },
    { cle: "sinus", beat: 2, scene: "courbe", set: CB({ jeu: "trois", tit: "Trois mains", sub: "" }), sujet: "périodique ne veut pas dire sinusoïdal",
      text: ["Trois mains, trois gestes."],
      verifie: {
        label: "Quelles mains donnent une onde progressive périodique ?",
        reveal: [{ p: { ok: 1 }, d: 700 }],
        ...VF([
          ["(a) et (b)", true, "Oui : (a) et (b) se répètent à intervalles égaux, pas (c)."],
          ["(b) seulement", false, "Tu as pris périodique pour sinusoïdal. La bosse répétée de (a) revient à intervalles égaux : son onde est périodique.", "Cherche, pour chaque main, une durée au bout de laquelle tout recommence à l’identique."],
          ["(a), (b) et (c)", false, "Tu as pris toute répétition pour périodique. Dans (c), aucune durée ne ramène le même geste.", "Cherche, pour chaque main, une durée au bout de laquelle tout recommence à l’identique."],
        ]),
        apres: { html: "<p>(a) et (b) se répètent à intervalles égaux : leurs ondes sont périodiques. (c) n’a aucune durée qui la répète. Seule (b) a une élongation fonction sinusoïdale du temps : elle donne une onde progressive [[sinus|sinusoïdale]].</p>" },
      } },
    { cle: "frequence", beat: 2, scene: "corde", set: corde({ T: T1, str: 0, fv: 1, film: 1, msFilm: 1, tit: "La fréquence", sub: `T = ${frMs} ms` }), sujet: "*N* = 1/*T*, avec *T* en secondes",
      text: ["La [[frequence|fréquence]] *N* est le nombre de périodes par seconde : *N* = 1/*T*, en hertz (Hz)."],
      verifie: {
        label: ix("*N* = ?"),
        ...VF([
          [`${frN} Hz`, true, `Oui : ${frT} s donne <span class="nw">1/${frT} = ${frN} Hz</span>.`],
          [`${frF1} Hz`, false, `Tu as pris l’inverse de ${frMs} sans convertir les millisecondes. Écris *T* en secondes d’abord.`, "Convertis d’abord *T* en secondes, puis prends l’inverse."],
          [`${frF2} Hz`, false, "Tu as recopié la période en secondes comme une fréquence. La fréquence est l’inverse de la période.", "Convertis d’abord *T* en secondes, puis prends l’inverse."],
        ]),
        apres: { tex: [[tx`N=\dfrac{1}{T}=\dfrac{1}{${TN(FREQ.Tms / 1000, 2)}\ \mathrm{s}}=${TN(FREQ.N, 1)}\ \mathrm{Hz}`, `N = 1/T = 1/${frT} = ${frN} Hz`]], html: "<p>Au bac, la fréquence s’écrit <i>N</i> (2020 N, 2022 R).</p>" },
      } },
    { cle: "heritage-pari", beat: 2, scene: "corde", set: corde({ T: T1, t: 0, dy: 24, tit: "Le rythme d’un point", sub: `M à ${heX} m · T = ${T1S} s`, rub: [{ x: HERITAGE.x, l: "M" }], film: HERITAGE.x, fv: 1 }), sujet: "chaque point bat au rythme de la source",
      text: ["La main bat sans arrêt.", "L’onde finit par atteindre M."],
      pari: {
        label: "Une fois atteint, M battra avec une période…",
        reveal: [{ p: { ym: 1, t: 1.2, fm: 1.2 }, d: 6000 }, { p: { tfl: 1 }, d: 500 }],
        ...BET([
          ["égale à celle de la main", "Oui : M refait le geste de la main, décalé de *τ*. Un cycle dure la même durée.", 1],
          ["plus longue que celle de la main", "Tu penses que l’onde s’essouffle en avançant. M refait le geste de la main, seulement plus tard : un cycle dure la même durée."],
          ["plus courte que celle de la main", "Tu penses que la période change avec la distance. M refait le geste de la main décalé de *τ* : un cycle dure la même durée."],
        ]),
        apres: { html: "<p><b>Chaque point bat au rythme de la source : même période <i>T</i>, même fréquence <i>N</i>.</b> Le retard décale le film, il ne l’étire pas.</p>" },
      } },

    /* ===== 3. La photo et le film (4 étapes) ===== */
    { cle: "photo-periodique", beat: 3, scene: "corde", set: corde({ ral: 0, T: PHOTO.T, t: PHOTO.t, regle: PHOTO.pas, tit: "La photo", sub: `photo à t = ${phT} s` }), sujet: "la longueur d’onde : d’une crête à la suivante",
      text: ["Sur la photo, la forme de la corde se répète."],
      verifie: {
        label: "Le motif se répète tous les…",
        reveal: [{ p: { cretes: 1, lam: 1, lamNom: 1 }, d: 600 }],
        ...VF([
          [`${phLam} m`, true, "Oui : le motif se répète d’une crête à la suivante."],
          [`${phFr} m`, false, "Tu as pris la distance déjà parcourue par l’onde. Le motif se répète d’une crête à la suivante.", "Cherche deux points de la corde qui sont dans le même état."],
          [`${phDm} m`, false, "Tu as mesuré d’une crête à un creux, une demi-longueur. Mesure d’une crête à la crête suivante.", "Compare deux points qui sont dans le même état, par exemple deux sommets."],
        ]),
        apres: { html: "<p>La [[lambda|longueur d’onde]] <i>λ</i> est la plus petite distance entre deux points qui vibrent de la même façon à chaque instant : ici, d’une crête à la suivante. C’est la périodicité spatiale, à côté de <i>T</i>, la périodicité temporelle.</p>" },
      } },
    { cle: "crete-pari", beat: 3, scene: "corde", set: corde({ ral: 0, T: CRETE.T, t: CRETE.t0, regle: 0.5, cretes: 1, tp: CRETE.t0, cp: 1, tit: "Une période plus tard", sub: `T = ${T1S} s` }), sujet: "pendant une période, l’onde avance d’une longueur d’onde",
      text: [`On laisse la corde courir pendant une période, ${crDur} s.`, "Chaque point déjà atteint refait alors son mouvement."],
      pari: {
        label: `Pendant ces ${crDur} s, la crête peinte avance de…`,
        reveal: [{ p: { ral: 1, suivi: 1, t: CRETE.t1, trace: 1, rub: [{ x: CRETE.xMk, l: "" }] }, d: 2500 }, { p: { ral: 0, lam: 1, lamNom: 1 }, d: 400 }],   // la cote de λ ne se pose qu'une fois la course finie : pendant la course, elle suivrait la crête puis sauterait en arrière
        ...BET([
          ["0 m", "Tu confonds le point et la crête. Chaque point reste à sa place et refait son va-et-vient ; la crête passe d’un point à l’autre : elle avance."],
          [`${crD} m`, "Après une période, chaque point déjà atteint a repris son état : là où il y avait une crête, il y en a de nouveau une. Une demi-longueur d’onde mènerait la crête peinte sur un creux."],
          [`${crA} m`, "Oui : là où l’onde était déjà, la photo est la même après une période, et la crête peinte est à la place de la suivante.", 1],
        ]),
        apres: { html: "<p><b>Pendant une période, l’onde avance d’une longueur d’onde.</b></p>" },
      } },
    { cle: "lambda-vt", beat: 3, scene: "corde", set: corde({ ral: 0, T: CRETE.T, t: CRETE.t1, regle: 0.5, cretes: 1, lam: 1, lamNom: 1, tp: CRETE.t0, cp: 1, suivi: 1, tit: "La relation", sub: `T = ${T1S} s` }), sujet: "*λ* = *v*·*T*",
      text: ["On cherche une relation entre la longueur d’onde, la célérité et la période."],
      deriv: [{ tex: tx`d=\lambda\ \text{pendant la durée }T`, alt: "d = λ pendant la durée T", r: "en une période *T*, la crête arrive à la place de la suivante" }],
      pari: {
        label: "Pendant une durée *T*, à la célérité *v*, la crête parcourt…",
        reveal: [{ p: { vt: 1 }, d: 500 }],
        ...VF([
          ["*v*/*T*", false, "Tu as divisé la célérité par la durée. Une distance parcourue, c’est une célérité multipliée par une durée.", "Retourne *τ* = *d*/*v* de la leçon précédente : *d* = *v*·*τ*."],
          ["*v*·*T*", true, "Oui : la crête parcourt *v*·*T*, et ce chemin vaut *λ*. Donc *λ* = *v*·*T*."],
          ["*T*/*v*", false, "Tu as inversé la relation de la leçon précédente : *T*/*v* n’est pas une distance. Une distance, c’est une célérité multipliée par une durée.", "Vérifie les unités : (m·s⁻¹) × s donne des mètres."],
        ]),
        apres: { tex: [[tx`\lambda=v\,T=\dfrac{v}{N}`, "λ = v·T = v/N"]], html: `<p><b>*λ* est aussi la distance parcourue par l’onde pendant une période.</b> Cette corde a la célérité de la leçon précédente : ${vS} × ${T1S} = ${phLam} m, la longueur d’onde lue sur la photo.</p>` },
      } },
    { cle: "glisse-N", beat: 3, scene: "corde", set: corde({ T: T1, t: GLISSE_N.t, regle: 0.5, cretes: 1, lam: 1, lamNom: 1, tit: "Change le rythme", sub: "même corde", lect: `N = ${fr(GLISSE_N.Ns[0], 1)} Hz` }), ctl: "N",
      need: () => S.gn.size >= 3, needLabel: "Essaie trois positions d’abord", sujet: "*λ* suit *N* : *λ* = *v*/*N*",
      text: ["Change le rythme de la main et relance."] },

    { cle: "rappel", beat: 3, scene: "corde", set: corde({ T: 1 / RAPPEL.N, v: RAPPEL.v, Lc: RAPPEL.lon, t: 0, regle: 1, tit: "Une autre corde", sub: `N = ${raN} Hz · v = ${raV} ${sv(um)}` }), sujet: "*λ* = *v*/*N* : la source donne *N*, le milieu donne *v*",
      text: ["Une autre corde, où l’onde va plus vite."],
      verifie: {
        label: "Deux crêtes voisines sont à…",
        reveal: [{ p: { t: 1.0 }, d: 5000 }, { p: { cretes: 1, lam: 1, lamNom: 1 }, d: 500 }],
        ...VF([
          [`${raLam} m`, true, `Oui : *λ* = *v*/*N* = ${raV} / ${raN} = ${raLam} m.`],
          [`${raF1} m`, false, "Tu as gardé la longueur d’onde de la première corde. La source bat au même rythme, mais la célérité n’est plus la même : *λ* change.", "Même rythme, mais la célérité a changé : écris *λ* = *v*·*T*."],
          [`${raF2} m`, false, "Tu as multiplié la célérité par la fréquence. Une longueur d’onde, c’est la célérité divisée par la fréquence.", "Vérifie les unités : (m·s⁻¹) × Hz ne donne pas des mètres."],
        ]),
      } },

    /* ===== 4. Deux points de la corde (3 étapes en SVT, 1 sinon) ===== */
    { cle: "retard-T", beat: 4, scene: "corde", set: corde({ ral: 0, T: RETARD.T, t: RETARD.t, regle: 0.5, cretes: 1, lam: 1, lamNom: 1, rub: [{ x: RETARD.x, l: "M" }], film: RETARD.x, tit: "Le retard compté en périodes", sub: `λ = ${reLam} m · M à ${reX} m` }), sujet: "*τ* = (*d*/*λ*)·*T* : le retard en périodes",
      text: ["Au bac : « Exprimer le retard temporel *τ* du mouvement de M par rapport au mouvement de S, en fonction de la période *T* de l’onde. » (2019 N, Q4)"],
      verifie: {
        label: ix("*τ* = ?"),
        reveal: [{ p: { fv: 1 }, d: 1 }, { p: { ral: 1, ym: 1, fm: 1.5 }, d: 1800 }, { p: { ral: 0, dec: 1 }, d: 600 }],
        ...VF([
          [`${reEnT} *T*`, true, `Oui : M est à ${reEnT} longueur d’onde de S, donc en retard de ${reEnT} période.`],
          [`${reF1} *T*`, false, "Tu as pris le retard en secondes pour un nombre de périodes. Le nombre de périodes est la distance divisée par la longueur d’onde.", "Combien de longueurs d’onde entre S et M ?"],
          [`${reF2} *T*`, false, "Tu as divisé la distance par la période. Le nombre de périodes est une distance sur une distance : *d*/*λ*.", "Combien de longueurs d’onde entre S et M ?"],
        ]),
        apres: { tex: [[tx`\tau=\dfrac{d}{v}=\dfrac{d}{\lambda}\,T`, "τ = d/v = (d/λ)·T"]], html: `<p>${reX}/${reLam} = ${reEnT} : <i>τ</i> = ${reEnT} <i>T</i> = ${reTau} s.</p>` },
      } },
    { cle: "phase-pari", beat: 4, scene: "corde", svt: true, set: corde({ T: PHASE.T, t: PHASE.t1, dy: 44, tit: "Deux rubans", sub: `λ = ${pLam} m · A à ${pA} m · B à ${pB} m`, rub: [{ x: PHASE.a, l: "A" }, { x: PHASE.b, l: "B" }], cache: 1 }), sujet: "deux points à *λ*/2 vibrent en opposition de phase",
      text: ["A et B sont à une demi-longueur d’onde l’un de l’autre.", "L’onde les a atteints tous les deux."],
      pari: {
        label: "Quand A est en haut, B est…",
        reveal: [{ p: { cache: 0 }, d: 1 }, { p: { t: PHASE.t2 }, d: 1250 }],
        ...BET([
          ["en haut aussi", "Tu penses que deux points de la corde vibrent toujours ensemble. À une demi-longueur d’onde, l’un est en haut quand l’autre est en bas."],
          ["en bas", "Oui : à une demi-longueur d’onde, B est à l’extrême opposé de A.", 1],
          ["au repos", "Tu as pris le quart de longueur d’onde pour la demie. À une demi-longueur d’onde, B est à l’extrême opposé de A, pas au repos."],
        ]),
        apres: { html: "<p>À <i>λ</i>/2 l’un de l’autre, deux points bougent toujours en sens contraires : c’est l’[[opposition|opposition de phase]]. À <i>λ</i>, ils bougent toujours ensemble : ils sont [[enphase|en phase]].</p>" },
      } },
    { cle: "phase-q", beat: 4, scene: "corde", svt: true, set: corde({ T: PHASE.T, t: PHASEQ.t, dy: 44, tit: "L’état de vibration", sub: `λ = ${pLam} m · d = ${pdS} m`, rub: [{ x: PHASEQ.xA, l: "A" }, { x: PHASEQ.xA + PHASEQ.d, l: "B" }] }), sujet: "en phase si *d* = *k**λ*, en opposition si *d* = (2*k* + 1)*λ*/2",
      text: [`Deux points de la corde sont à ${pdS} m l’un de l’autre.`],
      verifie: {
        label: "Les deux points vibrent…",
        reveal: [{ p: { t: PHASEQ.t2 }, d: (PHASEQ.t2 - PHASEQ.t) * RALENTI * 1000 }],
        ...VF([
          ["en opposition de phase", true, `Oui : ${pdS} m font ${pdL} longueur d’onde, soit un nombre entier de *λ* plus une moitié.`],
          ["en phase", false, "Tu as pris un entier plus une demie pour une concordance. En phase, *d* est un nombre entier de *λ*.", `*d*/*λ* = ${pdL} : un nombre entier de *λ*, plus une moitié.`],
          ["sans relation simple", false, "Tu penses qu’il n’y a de cas simple que pour *λ* et *λ*/2. *d* = (2*k* + 1)*λ*/2 donne aussi l’opposition.", `*d*/*λ* = ${pdL} : un nombre entier de *λ*, plus une moitié.`],
        ]),
        apres: { tex: [[tx`d=(2k+1)\,\dfrac{\lambda}{2},\quad k=${PHASEQ.k}`, `d = (2k + 1)·λ/2, k = ${PHASEQ.k}`]], html: "<p>En phase si <i>d</i> = <i>k</i><i>λ</i> ; en opposition de phase si <i>d</i> = (2<i>k</i> + 1)<i>λ</i>/2.</p>" },
      } },

    /* ===== 5. Figer l'onde (pour aller plus loin) (1 étape) ===== */
    { cle: "strobo-pari", beat: 5, scene: "corde", set: corde({ T: T1, t: 1.0, flou: 1, tit: "Pour aller plus loin · Figer l’onde", sub: "", lect: `main : ${stN} Hz` }), sujet: "un stroboscope fige l’onde quand les éclairs sont à la fréquence de la main",
      text: ["Un [[stroboscope|stroboscope]] éclaire la corde par des éclairs très brefs.", `On le règle sur ${stNe} éclairs par seconde.`],
      pari: {
        label: "Sous les éclairs, la corde paraîtra…",
        reveal: [{ p: { flou: 0, ne: STROBO.ne, t: 1.0 }, d: 1 }, { p: { t: 2.2 }, d: 6000 }],
        ...BET([
          ["immobile", "Oui : à chaque éclair, la corde est revue dans le même état.", 1],
          ["avancer au ralenti", "Tu penses que les éclairs ralentissent le mouvement. Entre deux éclairs, chaque point a fait une période entière : on le revoit au même endroit."],
          ["avancer comme sans éclairs", "Tu penses que les éclairs ne changent pas ce qu’on voit. Ils ne montrent la corde qu’à des instants précis, séparés d’une période."],
        ]),
        apres: { html: "<p>Entre deux éclairs, chaque point a fait exactement une période : on le revoit au même endroit. C’est une méthode pour obtenir une image figée de l’onde, et y mesurer <i>λ</i>.</p>" },
      } },

    /* ===== 6. Vue de dessus (1 étape) ===== */
    { cle: "cuve", beat: 6, scene: "corde", set: CU({ cm: "mesure", P: 70, lamF: CUVE.lamFig, ncr: CUVE.ncretes, cote: 1, echelle: `échelle 1/${cuE} : 1 cm sur la figure représente ${cuE} cm`, tit: "Vue de dessus", sub: "" }), sujet: "mesurer *λ* sur plusieurs intervalles, puis appliquer l’échelle",
      text: ["Une cuve à ondes, vue de dessus : les cercles sont les crêtes."],
      verifie: {
        label: ix("*λ* = ?"),
        reveal: [{ p: { cnt: 1 }, d: 700 }],
        ...VF([
          [`${cuLam} cm`, true, `Oui : ${cuCote}/${cuN} = ${cuLF} cm sur la figure, deux fois plus en vrai.`],
          [`${cuLF} cm`, false, `Tu as oublié l’échelle : 1 cm de la figure représente ${cuE} cm. Multiplie par ${cuE}.`, `Combien d’intervalles entre la première et la dernière crête ? Et que vaut 1 cm de la figure ?`],
          [`${cuF2} cm`, false, `Tu as divisé par le nombre de crêtes, ${cuNcr}. Compte les intervalles : il y en a une de moins que de crêtes.`, `Combien d’intervalles entre la première et la dernière crête ? Et que vaut 1 cm de la figure ?`],
        ]),
        apres: { html: `<p>Sur la figure, ${cuCote}/${cuN} = ${cuLF} cm ; en vrai, deux fois plus : <span class="nw"><i>λ</i> = ${cuLam} cm</span>. Mesure plusieurs <i>λ</i> d’un coup, compte les intervalles, puis applique l’échelle.</p>` },
      } },

    /* ===== 7. Une paroi percée (4 étapes) ===== */
    { cle: "fente-large-pari", beat: 7, scene: "corde", set: CU({ cm: "paroi", P: 80, aC: PAROI.a, lamC: PAROI.lam, tc: 0, tit: "Une large ouverture", sub: `a = ${paA} cm · λ = ${paL} cm` }), sujet: "une ouverture large devant *λ* laisse passer l’onde presque tout droit",
      text: ["Des crêtes droites arrivent sur une paroi percée d’une ouverture de largeur *a*."],
      pari: {
        label: "Derrière l’ouverture, l’onde…",
        reveal: [{ p: { tc: 8 }, d: 5000 }],
        ...BET([
          ["s’étale en éventail", "Tu penses qu’une ouverture étale toujours l’onde. Compare la largeur de l’ouverture à la longueur d’onde, tracées à la même échelle."],
          ["se resserre en faisceau", "Tu penses qu’une ouverture resserre l’onde en un jet, comme un jet d’eau. L’onde ne se concentre pas : elle garde la largeur de l’ouverture, ou s’étale."],
          ["continue presque tout droit", "Oui : l’ouverture est large devant la longueur d’onde, l’onde la traverse presque tout droit.", 1],
        ]),
        apres: { html: `<p>${paR} longueurs d’onde tiennent dans l’ouverture : l’onde la traverse presque tout droit.</p>` },
      } },
    { cle: "glisse-a", beat: 7, scene: "corde", set: CU({ cm: "paroi", P: 80, aC: GLISSE_A.as[0], lamC: GLISSE_A.lam, tc: 8, tit: "Rétrécis l’ouverture", sub: `λ = ${paL} cm · a = ${fr(GLISSE_A.as[0], 1)} cm, soit ${ent(GLISSE_A.as[0] / GLISSE_A.lam)} λ` }), ctl: "a",
      need: () => S.ga.has(3), needLabel: "Va jusqu’à a = λ d’abord", sujet: "la diffraction : l’ouverture inférieure ou égale à la longueur d’onde",
      text: ["Rétrécis l’ouverture et relance."] },
    { cle: "meme-fente-pari", beat: 7, scene: "corde", set: CU({ cm: "paroi", P: 50, aC: MEME.a, lamC: MEME.lamApres, ref: MEME.lamAvant, avant: 1, tc: 0, tit: "La même ouverture", sub: `a = ${meA} cm · λ : ${meL1} cm, puis ${meL2} cm` }), sujet: "la condition compare *a* et *λ* : on la fait basculer en changeant *λ*",
      text: [`L’ouverture reste à ${meA} cm.`, `On change seulement le vibreur : les crêtes passent de ${meL1} cm à ${meL2} cm d’écart.`, "À gauche, l’ancien réglage."],
      pari: {
        label: `Avec les crêtes de ${meL2} cm, derrière l’ouverture, l’onde sera…`,
        reveal: [{ p: { tc: 3.2 }, d: 2500 }, { p: { lg: `a = ${meR1}λ`, ld: `a = ${meR2 === "1" ? "" : meR2}λ` }, d: 1 }],
        ...BET([
          ["aussi étalée", `Tu fais décider l’ouverture seule. Elle n’a pas bougé, mais elle valait ${ent(MEME.rAvant)} *λ*, elle n’en vaut plus que ${ent(MEME.rApres)}.`],
          ["plus étalée", "Oui : la même ouverture, large pour la première onde, est étroite pour la seconde.", 1],
          ["moins étalée", "Tu penses qu’une onde longue passe mal. Elle passe, et s’ouvre en éventail jusque derrière les bords."],
        ]),
        apres: { html: "<p>La condition compare deux longueurs : <i>a</i> et <i>λ</i>. On la fait basculer en ne touchant qu’à l’une.</p>" },
      } },
    { cle: "diffractee-pari", beat: 7, scene: "corde", set: CU({ cm: "paroi", P: 100, aC: DIFF.a, lamC: DIFF.lam, tc: 0, tcf: 3.2, rl: 0, regs: 1, tit: "Derrière la paroi", sub: `a = ${diA} cm · λ = ${diL} cm` }), sujet: "l’onde diffractée garde la même fréquence, la même longueur d’onde et la même célérité",
      text: ["L’onde va s’étaler.", `Avant la paroi, deux crêtes voisines sont à ${diL} cm.`],
      pari: {
        label: "Derrière la paroi, deux crêtes voisines seront…",
        reveal: [{ p: { tc: 3.2 }, d: 3500 }, { p: { mes: 1 }, d: 500 }],
        ...BET([
          [`à ${diL} cm`, "Oui : la paroi ne change ni le rythme ni la célérité, donc pas *λ*.", 1],
          [`à moins de ${diL} cm`, "Tu penses que l’onde se comprime en passant l’ouverture. La longueur d’onde est fixée par *v* et *N*, qui ne changent pas : *λ* = *v*/*N*."],
          [`à plus de ${diL} cm`, "Tu penses que l’eau accélère dans l’ouverture. La célérité vient de l’eau, la même des deux côtés, et le rythme du vibreur : *λ* = *v*/*N* ne change pas."],
        ]),
        apres: { html: "<p>L’onde diffractée a la même fréquence, la même longueur d’onde et la même célérité que l’onde incidente. Derrière une ouverture étroite, elle est circulaire : ses crêtes sont des arcs centrés sur l’ouverture. La paroi ne bat pas : le rythme vient toujours de la source.</p>" },
      } },

    /* ===== 8. Le montage (2 étapes) ===== */
    { cle: "montage-us", beat: 8, scene: "corde", set: CO({ jeu: "ultrasons", tit: "Des ultrasons", sub: `N = ${usN} kHz · v = ${usV} ${sv(um)}`, place: 0, bal: 0 }), sujet: "le récepteur se place sur un arc derrière la fente",
      text: [`*λ* = *v*/*N* = ${usLam} mm.`, "On veut montrer comment l’onde s’étale derrière la fente."],
      verifie: {
        label: "On place le récepteur…",
        reveal: [{ p: { place: 1 }, d: 900 }, { p: { bal: 1 }, d: 4000 }],
        ...VF([
          ["sur un arc derrière la fente", true, "Oui : sur un arc, on compare toutes les directions derrière la fente."],
          ["sur l’axe derrière la fente", false, "Tu penses qu’une seule direction suffit. Pour voir l’étalement, il faut comparer plusieurs directions.", "L’étalement se voit derrière l’ouverture, en comparant plusieurs directions."],
          ["contre la fente, face à l’émetteur", false, "Tu as placé le récepteur avant l’ouverture, face à l’émetteur. Il mesurerait l’onde incidente, pas l’onde diffractée.", "L’étalement se voit derrière l’ouverture, en comparant plusieurs directions."],
        ]),
        apres: { html: "<p>R parcourt un arc derrière la fente : l’amplitude reçue décroît quand R s’écarte de l’axe, sans s’annuler. L’onde s’étale de tous côtés.</p>" },
      } },
    { cle: "doc-diffraction", beat: 8, scene: "courbe", set: CB({ jeu: "profil", tit: "Lire un document", sub: `λ = ${dcLam} mm · fentes de ${dcAs[0]}, ${dcAs[1]} et ${dcAs[2]} mm`, noms: 0 }), sujet: "plus la fente est étroite devant *λ*, plus l’onde s’étale",
      text: ["Trois profils d’amplitude selon l’angle, pour trois fentes, dans un ordre mêlé."],
      verifie: {
        label: "Le profil le plus large vient de la fente de…",
        reveal: [{ p: { noms: 1 }, d: 700 }],
        ...VF([
          [`${dcAs[0]} mm`, true, "Oui : la fente la plus étroite devant *λ* étale le plus l’onde."],
          [`${dcAs[2]} mm`, false, "Tu penses qu’une grande ouverture laisse passer un faisceau plus large, comme un jet d’eau. Pour une onde, c’est l’inverse : plus l’ouverture est étroite devant *λ*, plus l’onde s’étale.", `Pour une même onde, compare chaque fente à *λ* = ${dcLam} mm : laquelle est la plus petite devant *λ* ?`],
          [`${dcAs[1]} mm`, false, "Tu penses que l’étalement culmine quand *a* est le plus proche de *λ*. Plus la fente est étroite, plus l’étalement est large.", `Pour une même onde, compare chaque fente à *λ* = ${dcLam} mm : laquelle est la plus petite devant *λ* ?`],
        ]),
        apres: { html: `<p>La fente de ${dcAs[0]} mm, plus étroite que <i>λ</i>, donne le profil le plus large, sans minimum. Plus la fente s’élargit, moins l’onde s’étale ; les fentes de ${dcAs[1]} et ${dcAs[2]} mm montrent un maximum sur l’axe et des minimums de part et d’autre : les valeurs que le TP du cadre met en évidence.</p>` },
      } },

    /* ===== 9. Retour à l'énigme (1 étape) ===== */
    { cle: "retour", beat: 9, scene: "corde", set: corde({ T: T1, t: CRETE.t0, cretes: 1, tp: CRETE.t0, cp: 1, b2: 1, T2: T2, t2: CRETE.t0, cretes2: 1, tp2: CRETE.t0, cp2: 1, tit: "Retour à l’énigme", sub: "" }),
      seq: [{ p: { t: CRETE.t0 + T1, suivi: 1 }, d: T1 * RALENTI * 1000, w: 300 }, { p: { t2: CRETE.t0 + T2, suivi2: 1 }, d: T2 * RALENTI * 1000 }],
      text: ["Les deux courses de l’énigme reviennent, une crête peinte dans chacune.",
        { t: `La main bat à ${N1S} Hz, puis à ${N2S} Hz : en une période, la crête avance de ${lam1S} m, puis de ${lam2S} m.`, a: 2 },
        { t: "Pendant une période, l’onde avance d’une longueur d’onde : *λ* = *v*·*T*. Le rythme vient de la source, la célérité vient du milieu.", a: 2, fort: true }] },

    /* ===== 10. Deux rythmes, une eau (1 étape) ===== */
    { cle: "dispersif", beat: 10, scene: "corde", set: CU({ cm: "bandes", P: 100, lam1C: DISP.lam1 * 100, lam2C: DISP.lam2 * 100, b1: `${dsF1} Hz`, b2: `${dsF2} Hz`, tit: "Un milieu imaginé", sub: `valeurs d’exemple · ${dsF1} Hz : λ = ${dsL1} cm · ${dsF2} Hz : λ = ${dsL2} cm` }), sujet: "un milieu dispersif : la célérité dépend de la fréquence",
      text: ["Un milieu imaginé, avec des valeurs d’exemple : même cuve, deux réglages du vibreur."],
      verifie: {
        label: "On en conclut que…",
        ...VF([
          ["*v* dépend de la fréquence", true, "Oui : deux fréquences, deux célérités."],
          ["la mesure est fausse", false, "Tu penses que *v* ne dépend que du milieu. C’est vrai pour une fréquence donnée ; ici, deux fréquences, deux célérités.", "Calcule la célérité *v* = *λ*·*N* pour chaque réglage."],
          ["*v* est à peu près la même", false, `Tu as rapproché deux célérités qui ne le sont pas : ${dsV1} et ${dsV2} ${um}, soit ${dsEc} % d’écart, bien plus qu’une erreur de mesure à la règle.`, "Calcule la célérité *v* = *λ*·*N* pour chaque réglage."],
        ]),
        apres: { tex: [[tx`v=\lambda\,N`, "v = λ·N"]], html: `<p>Dans cet exemple construit, ${dsV1} ${um} à ${dsF1} Hz, ${dsV2} ${um} à ${dsF2} Hz. Un milieu où la célérité dépend de la fréquence est [[dispersif|dispersif]]. Au bac : « Un milieu est dispersif si la célérité de l’onde dépend de sa période *T*. » (2024 N, Q1, B)</p>` },
      } },

    /* ===== 11. Au bac (6 étapes) ===== */
    { cle: "bac", beat: 11, scene: "corde", set: CU({ cm: "bac", P: 100, tit: "Sujet 2020 N, Ex. II", sub: `v = ${s20v} ${sv(um)}` }), sujet: "la cote couvre deux intervalles : on la divise avant de parler de *λ*",
      text: ["Voici l’énoncé et les questions, cités tels quels."],
      html: () => copieS(
        `II - La pointe S d’un vibreur crée une onde progressive sinusoïdale de fréquence <i>N</i> à la surface libre de l’eau d’une cuve à ondes. L’onde, ainsi créée, se propage sans amortissement ni réflexion avec une célérité ${mat(`v = ${TN(S20.v, 2)}\\ \\text{m.s}^{-1}`, `v = ${s20v} m.s⁻¹`)}.`,
        `La figure ci-contre reproduit l’aspect de la surface de l’eau à un instant ${mat("t_1", "t₁")}. Les lignes circulaires représentent les crêtes.`,
        `1. (${b20[1]}) En exploitant la figure ci-contre, déterminer la longueur d’onde ${mat("\\lambda", "λ")}.`,
      ).replace(/<\/div>$/, `<details class="detail"><summary>Questions 2 et 3 du sujet</summary><p>2. (${b20[2]}) Trouver la fréquence <i>N</i> de l’onde.<br>3. (${b20[3]}) On considère un point M de la surface de l’eau situé à une distance ${mat(`d = ${TN(S20.d * 100, 0)}\\ \\text{cm}`, `d = ${s20d} cm`)} de la source S. Calculer le retard temporel ${mat("\\tau", "τ")} du mouvement de M par rapport à celui de la source S.</p></details></div>`),
      pari: {
        label: "Pour la question 1, le premier geste est…",
        reveal: [{ p: { rep: 1 }, d: 700 }],
        ...VF([
          ["compter les intervalles", true, "Oui : la cote couvre un nombre d’intervalles qu’il faut compter avant de la diviser."],
          ["prendre la cote pour *λ*", false, "Tu as pris la cote pour *λ*. La cote va de la crête 2 à la crête 4 : elle couvre deux intervalles.", "Combien de longueurs d’onde la cote couvre-t-elle ?"],
          ["écrire *λ* = *v*/*N*", false, "Tu te sers de *N*, que la question 2 demande de trouver. Pour la question 1, il faut d’abord lire *λ* sur la figure.", "*N* est demandé à la question 2 : est-il donné ?"],
        ]),
        apres: { html: `<p>La cote de ${s20cote} cm part de la crête 2 et finit à la crête 4 : elle couvre deux intervalles.</p>` },
      } },
    { cle: "bac-ed", beat: 11, scene: "corde", set: CU({ cm: "bac", P: 100, rep: 1, tit: "Sujet 2020 N, Ex. II", sub: `v = ${s20v} ${sv(um)}` }),
      text: ["Voici la rédaction attendue, ligne à ligne.", `Barème imprimé du sujet 2020 N, partie II : ${b20.slice(1).join(" + ")} point.`],
      deriv: [
        { tex: tx`2\lambda=${s20c}\ \text{cm}\ \Rightarrow\ \lambda=${TN(S20.lam * 100, 1)}\ \text{cm}`, alt: `II-1 : 2λ = ${s20c} cm, λ = ${s20l} cm`, r: "la cote couvre deux intervalles" },
        { tex: tx`\lambda=\dfrac{v}{N}`, alt: "λ = v/N", r: "l’expression littérale d’abord" },
        { tex: tx`N=\dfrac{v}{\lambda}=\dfrac{${TN(S20.v, 2)}}{${TN(S20.lam * 100, 1)}\times10^{-2}}=${TN(S20.N, 0)}\ \mathrm{Hz}`, alt: `II-2 : N = ${s20v} / (${s20l} × 10⁻²) = ${s20N} Hz`, r: "*v* en m·s⁻¹, *λ* en mètres" },
        { tex: tx`\tau=\dfrac{d}{v}=\dfrac{${TN(S20.d, 2)}}{${TN(S20.v, 2)}}=${TN(S20.tau, 1)}\ \mathrm{s}`, alt: `II-3 : τ = ${fr(S20.d, 2)} / ${s20v} = ${s20tau} s`, r: "*d* en mètres" },
        { tex: tx`\tau=${TN(S20.enT, 0)}\,T`, alt: `τ = ${s20nT} T`, r: `la période est *T* = 1/*N* = ${s20T} s` },
      ] },
    { cle: "bac2-n", beat: 11, scene: "courbe", set: CB({ jeu: "bac22r", tit: "Sujet 2022 R, Ex. 2", sub: `L = ${s22L} cm` }), sujet: "*T* se lit d’un maximum au maximum suivant",
      text: ["Sujet de la session de rattrapage 2022. Voici l’énoncé et la question 1."],
      html: () => copie(
        `On crée, à un instant choisi comme origine des dates ${mat("t = 0", "t = 0")}, en un point S de la surface de l’eau une onde mécanique progressive sinusoïdale de fréquence <i>N</i>. La courbe de la figure ci-contre représente les variations en fonction du temps de l’élongation ${mat("y_M", "y_M")} d’un point M du milieu de propagation situé à la distance ${mat(`L = ${TN(S22.L * 100, 1)}\\ \\text{cm}`, `L = ${s22L} cm`)} du point S.`,
        `1. (${fr(S22.bareme[0], 1)}) La fréquence de l’onde est :`,
      ),
      verifie: {
        label: ix("*N* = ?"),
        reveal: [{ p: { rep: 1 }, d: 700 }],
        ...VF([
          [`${s22N} Hz`, true, `Oui : *T* = ${S22.max2} − ${S22.max1} = ${s22T} ms, d’un maximum au suivant.`],
          [`${s22F1} Hz`, false, "Tu as pris la durée d’un maximum au minimum, une demi-période, pour *T*. *T* va d’un maximum au maximum suivant.", "Cherche deux points de la courbe dans le même état."],
          [`${s22F2} Hz`, false, "Tu as pris deux périodes pour une. Une période va d’un maximum au maximum suivant.", "Compte les maximums consécutifs avant de lire la durée."],
        ]),
        apres: { html: `<p>La période se lit d’un maximum au suivant : ${S22.max1} ms, puis ${S22.max2} ms. <i>T</i> = ${s22T} ms, donc <i>N</i> = 1/(${s22T} × 10⁻³) = ${s22N} Hz.</p>` },
      } },
    { cle: "bac2-v", beat: 11, scene: "courbe", set: CB({ jeu: "bac22r", tit: "Sujet 2022 R, Ex. 2", sub: `L = ${s22Lmm} mm`, rep: 1 }), sujet: "*v* = *L*/*τ*, avec *L* en mètres",
      text: ["Les questions 2 et 3, citées."],
      html: () => copie(
        `2. (${fr(S22.bareme[1], 1)}) Le point M reprend le même mouvement de S avec un retard temporel ${mat("\\tau", "τ")} de valeur :`,
        `3. (${fr(S22.bareme[2], 1)}) La célérité de l’onde à la surface de l’eau est :`,
      ),
      deriv: [
        { p: { tau: 1 }, d: 600, tex: tx`\tau=${TN(S22.tau, 0)}\ \text{ms}`, alt: `τ = ${s22tau} ms`, r: `M est immobile jusqu’à ${s22tau} ms : c’est le début de son mouvement` },
        { tex: tx`v=\dfrac{L}{\tau}`, alt: "v = L/τ", r: "la relation de la leçon précédente" },
      ],
      pari: {
        label: ix("*v* = ?"),
        ...VF([
          [`${s22v} ${um}`, true, `Oui : *v* = ${s22L2} / ${s22t2} = ${s22v} ${um}.`],
          [`${s22Fv} ${um}`, false, `Tu as écrit ${fr(S22.fauxM, 4)} m pour ${s22L} cm = ${s22Lmm} mm. Il faut ${s22L2} m : convertis avec soin.`, `Combien de mètres font ${s22L} cm = ${s22Lmm} mm ?`],
          [`${s22Fi} ${um}`, false, "Tu as divisé *τ* par *L*. Une célérité est une distance divisée par une durée.", "Une célérité s’exprime en m·s⁻¹ : quelle grandeur est au numérateur ?"],
        ]),
        apres: { html: `<p><i>v</i> = ${s22L2} / ${s22t2} = ${s22v} ${um} (Q3, A).</p>` },
      } },
    { cle: "bac2-l", beat: 11, scene: "courbe", set: CB({ jeu: "bac22r", tit: "Sujet 2022 R, Ex. 2", sub: `v = ${s22v} ${sv(um)} · T = ${s22T} ms`, rep: 1, tau: 1 }), sujet: "*λ* = *v*·*T*, avec *T* en secondes",
      text: ["La question 4 demande la longueur d’onde."],
      html: () => copie(`4. (${fr(S22.bareme[3], 1)}) La longueur d’onde ${mat("\\lambda", "λ")} est :`),
      verifie: {
        label: ix("*λ* = ?"),
        ...VF([
          [`${s22lam} cm`, true, `Oui : *λ* = *v*·*T* = ${s22v} × ${fr(S22.T * 1e-3, 3)} = ${s22lam2} m.`],
          [`${s22Fl} cm`, false, "Tu as pris la distance SM pour *λ*. *λ* est la distance parcourue pendant une période : *v*·*T*.", "Quelle distance l’onde parcourt-elle pendant une période ?"],
          [`${s22Fm} m`, false, `Tu as écrit ${s22T} ms comme ${fr(S22.T * 1e-2, 1)} s. ${s22T} ms font ${fr(S22.T * 1e-3, 3)} s : *λ* = ${s22v} × ${fr(S22.T * 1e-3, 3)}.`, `Combien de secondes font ${s22T} ms ?`],
        ]),
        apres: { tex: [[tx`\lambda=v\,T=${TN(S22.v, 1)}\times${TN(S22.T * 1e-3, 3)}=${TN(S22.lam, 3)}\ \mathrm{m}`, `λ = v·T = ${s22v} × ${fr(S22.T * 1e-3, 3)} = ${s22lam2} m`]], html: `<p><i>λ</i> = ${s22lam} cm (Q4, A).</p>` },
      } },
    { cle: "bac-redige", beat: 11, scene: "courbe", set: CB({ jeu: "bac19n", tit: "Sujet 2019 N, Ex. II", sub: "la surface de l’eau, en coupe, à l’instant *t*_{1}" }), sujet: "rédiger : *λ* lue sur la coupe, puis la célérité",
      text: ["Bac PC 2019, session normale, exercice II, partie 1, questions 2 et 3. Deux questions neuves, à rédiger sur ta feuille."],
      html: () => copieS(
        `[…] on crée en un point ${mat("S", "S")} de la surface libre de l’eau une onde progressive sinusoïdale de fréquence <span class="nw">${mat(`N = ${S19.N}\\ \\text{Hz}`, `N = ${S19.N} Hz`)}.</span> […] La figure ci-contre représente une coupe, dans un plan vertical, d’une partie de la surface de l’eau à l’instant de date <span class="nw">${mat("t_1", "t₁")}.</span>`,
        `2. (${fr(S19.bareme[0], 2)} pt) Déterminer la longueur d’onde ${mat("\\lambda", "λ")} de l’onde étudiée.`,
        `3. (${fr(S19.bareme[1], 1)} pt) Déduire la célérité ${mat("V", "V")} de l’onde à la surface de l’eau.`,
      ),
      redige: {
        sur: S19.sur, p: { rep: 1 }, consigne: "Prends une feuille. Justifie ta lecture, puis écris l’expression littérale avant la valeur. Ensuite, on compare.",
        indices: ["Regarde ce que la cote joint sur la figure, et rappelle-toi ce que mesure une longueur d’onde.", "Relie la célérité, la longueur d’onde et la fréquence. Pense à l’unité de la longueur."],
        lignes: [
          { t: ix(`J’ai justifié ma lecture : la cote joint deux crêtes voisines, donc <span class="nw">*λ* = ${fr(S19.lam * 100, 1)} cm</span>.`), p: 0.25 },
          { t: ix("J’ai l’expression littérale : <span class=\"nw\">*V* = *λ*·*N*</span>, ou <span class=\"nw\">*V* = *λ*/*T*</span> avec <span class=\"nw\">*T* = 1/*N*</span>."), p: 0.25 },
          { t: ix(`J’ai la valeur avec son unité, *λ* en mètres : <span class="nw">*V* = ${fr(S19.lam * 100, 1)} × 10^{−2} × ${S19.N}</span> <span class="nw">= ${fr(S19.v, 2)} m·s^{−1}</span>.`), p: 0.25 },
        ],
        note: `Une valeur juste en cm·s<sup>−1</sup>, avec son unité, compte aussi. Le sujet compte ${fr(S19.bareme[0], 2)} point, puis ${fr(S19.bareme[1], 1)} point ; le partage ligne par ligne est le nôtre.`,
      } },

    /* ===== 12. Bilan (4 étapes) ===== */
    { cle: "q1", beat: 12, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "*λ* se lit sur plusieurs intervalles : un de moins que de crêtes",
      text: ["Lis la copie, puis réponds."],
      verifie: {
        label: "Quelle erreur la copie contient-elle, s’il y en a une ?",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          [`le nombre d’intervalles : ${cq1i}, donc *λ* = ${cq1J} cm`, true, `Oui : entre ${cq1n} crêtes, il y a ${cq1i} intervalles, donc <span class="nw">*λ* = ${cq1c}/${cq1i} = ${cq1J} cm</span>.`],
          [`la cote : il faut prendre *λ* = ${cq1c} cm`, false, "Tu as pris la cote pour *λ*. La cote couvre plusieurs intervalles : *λ* est un seul intervalle.", "La cote couvre-t-elle une longueur d’onde ou plusieurs ?"],
          ["aucune : on divise par le nombre de crêtes", false, "On divise par le nombre d’intervalles, pas par le nombre de crêtes : il y a une crête de plus que d’intervalles.", "Combien d’intervalles entre la première et la dernière crête ?"],
        ]),
      } },
    { cle: "q2", beat: 12, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "la diffraction ne change pas la longueur d’onde",
      text: ["Lis la copie, puis réponds."],
      verifie: {
        label: "Quelle erreur la copie contient-elle, s’il y en a une ?",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          ["la réponse : faux, *λ* ne change pas", true, "Oui : la diffraction ne modifie ni la fréquence, ni la longueur d’onde, ni la célérité."],
          ["aucune : la fente comprime l’onde", false, "La fente ne comprime pas l’onde. La longueur d’onde est fixée par *v* et *N*, qui ne changent pas.", "Qu’est-ce qui fixe la longueur d’onde : la fente ou la source et le milieu ?"],
          ["la raison : la fente accélère l’onde", false, "La fente n’accélère pas l’onde. La célérité vient du milieu, le même des deux côtés.", "De quoi dépend la célérité ?"],
        ]),
      } },
    { cle: "q3", beat: 12, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "un milieu dispersif : *v* dépend de *N*",
      text: ["Lis la copie, puis réponds."],
      verifie: {
        label: "Quelle erreur la copie contient-elle, s’il y en a une ?",
        reveal: [{ p: { rv: 1 }, d: 900 }],
        ...VF([
          ["aucune : *v* dépend de *N*", true, "Oui : un milieu est dispersif si la célérité de l’onde y dépend de sa fréquence."],
          ["la définition : dispersif veut dire qui atténue", false, "Tu confonds dispersif et amortissant. Dispersif parle de la célérité, pas de l’amplitude.", "Un milieu dispersif change-t-il l’amplitude ou la célérité ?"],
          ["la grandeur : c’est *N* qui change en chemin", false, "La fréquence est fixée par la source : elle ne change pas en chemin. C’est la célérité qui dépend de la fréquence.", "Qui fixe la fréquence : la source ou le milieu ?"],
        ]),
      } },
    { cle: "fin", beat: 12, scene: "end", seq: [{ p: { n: FIN.length }, d: 3600, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* PC et SM : pas d'état de vibration (cadre SVT, 1.1.1.6). Les étapes ne sont ni affichées ni proposées. */
  const STEPS = SVT ? TOUTES : TOUTES.filter((s) => !s.svt);

  /* Le noyau fond l'état de la scène d'une étape à l'autre (750 ms) : sur un jeu qui change de dessin, ce fondu montrerait un
     état faux (une corde qui se transforme en cuve). Les scènes `corde` et `courbe` sautent donc directement à l'état de
     départ (d = 1 ms) ; les animations sont dans `seq` et `reveal`. */
  STEPS.forEach((st) => { if ((st.scene === "corde" || st.scene === "courbe") && st.d == null) st.d = 1; });

  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? s.replace(/<\/i>(\u200a?) = /g, "</i>$1\u00A0=\u00A0").replace(/(\d) %/g, "$1 %").replace(/(\d|<\/sup>) (m·s⁻¹|m\.s⁻¹|kHz|Hz|kg|min|ms|cm|mm|N|m|s|pt|divisions|div)(?=[\s.,;:)<]|$)/g, "$1 $2")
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
    crete: { t: "crête", d: "Un sommet de la corde, ou de la surface de l’eau : le point le plus haut du motif de l’onde." },
    periode: { t: "période", d: "La période <i>T</i> d’une source est la plus petite durée au bout de laquelle son mouvement se répète identique à lui-même. Elle s’exprime en secondes." },
    ondeper: { t: "onde progressive périodique", d: "Une onde progressive dont la source répète le même mouvement à intervalles de temps égaux." },
    sinus: { t: "onde progressive sinusoïdale", d: "Une onde périodique dont la source a une élongation fonction sinusoïdale du temps. Toute onde sinusoïdale est périodique ; une onde périodique n’est pas toujours sinusoïdale." },
    frequence: { t: "fréquence", d: "La fréquence <i>N</i> est le nombre de périodes par seconde : <i>N</i> = 1/<i>T</i>. Elle s’exprime en hertz (Hz)." },
    lambda: { t: "longueur d’onde", d: "La longueur d’onde <i>λ</i> est la distance parcourue par l’onde pendant une période. C’est aussi la plus petite distance entre deux points qui vibrent de la même façon à chaque instant." },
    stroboscope: { t: "stroboscope", d: "Une source de lumière qui émet des éclairs très brefs, à une fréquence réglable. Le mot vient du grec « tourbillon » et « regarder » : il date des disques à fentes que Plateau, en Belgique, et Stampfer, en Autriche, construisent presque en même temps, au XIXᵉ siècle, pour découper un mouvement en instants." },
    opposition: { t: "opposition de phase", d: "Deux points vibrent en opposition de phase quand ils bougent toujours en sens contraires : leur distance est (2<i>k</i> + 1)<i>λ</i>/2." },
    enphase: { t: "en phase", d: "Deux points vibrent en phase quand ils font toujours le même mouvement au même instant : leur distance est un nombre entier de longueurs d’onde, <i>k</i><i>λ</i>." },
    diffraction: { t: "diffraction", d: "Le phénomène que subit une onde qui rencontre une ouverture ou un obstacle de dimension inférieure ou égale à sa longueur d’onde : elle s’étale derrière lui. Grimaldi observe la diffraction de la lumière et forge le mot, dans un livre publié au XVIIᵉ siècle." },
    dispersif: { t: "milieu dispersif", d: "Un milieu est dispersif si la célérité de l’onde qui s’y propage dépend de sa fréquence." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(m.d); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = P.filter((s) => bet(s.cle) != null);
    const Q = [["q1", "le nombre d’intervalles d’une cote"], ["q2", "la diffraction ne change pas la longueur d’onde"], ["q3", "la définition d’un milieu dispersif"]];
    const res = Q.map(([k]) => ctx.juste(k));
    const ligne = `${phrase} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`;
    const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${ix(Q[i][1])}</li>`).join("");
    const bets = [];
    const a = bet("serre-pari"); if (a != null) bets.push(a ? "tu avais vu que les crêtes se resserrent quand la main bat plus vite" : "le resserrement des crêtes t’avait surpris");
    const b = bet("heritage-pari"); if (b != null) bets.push(b ? "tu savais que chaque point bat au rythme de la source" : "le rythme identique du point t’avait surpris");
    const c = bet("crete-pari"); if (c != null) bets.push(c ? "tu avais prévu que la crête avance d’une longueur d’onde en une période" : "l’avance d’une longueur d’onde en une période t’avait surpris");
    const d = bet("meme-fente-pari"); if (d != null) bets.push(d ? "tu avais vu que la même ouverture étale plus une onde plus longue" : "l’effet de la longueur d’onde sur la même ouverture t’avait surpris");
    const e = bet("diffractee-pari"); if (e != null) bets.push(e ? "tu savais que la diffraction ne change pas la longueur d’onde" : "la longueur d’onde inchangée derrière la paroi t’avait surpris");
    return `<p class="res">${pct(ligne)}</p><a class="lien-exos" href="/pilote/ondes-periodiques/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${ix(bets.join(" ; "))}.</p>` : ""}${ix(`<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Période, fréquence, onde sinusoïdale, diffraction, milieu dispersif : exercice 1.</li><li>*λ* = *v*·*T* = *v*/*N*, conversions, même source dans deux milieux : exercice 2.</li><li>Photo d’une corde ou de la cuve, cote, échelle, retard en périodes : exercice 3.</li><li>Film d’un point, période, célérité : exercice 4.</li><li>Diffraction, document, montage : exercice 5.</li><li>Milieu dispersif : exercice 6.</li>${SVT ? "<li>État de vibration de deux points : exercice 7.</li>" : ""}<li value="8">Un problème sur la diffraction : exercice 8.</li></ol></div>`)}</details>`;
  }

  /* ---------- les curseurs : N (glisse-N), puis a (glisse-a) ---------- */
  S.gn = new Set(); S.ga = new Set();
  const curseur = (id, nom, libelle, nbPos, valeurTexte, idx0) => `<div class="ctl"><div class="op-cur">
<label><span><i>${nom}</i></span><input id="sl-${id}" type="range" min="0" max="${nbPos - 1}" step="1" value="${idx0}" aria-label="${libelle}"><output id="so-${id}" for="sl-${id}">${valeurTexte}</output></label></div>
<div class="ctl-btns"><button type="button" class="ctl-btn alt" id="pas-${id}">Position suivante</button><button type="button" class="ctl-btn" id="rel-${id}">Relancer</button></div>`;
  const CTL = {
    N: {
      html: () => `${curseur("N", "N", "Fréquence de la main, en hertz", GLISSE_N.Ns.length, `${fr(GLISSE_N.Ns[S.gni != null ? S.gni : 0], 1)} Hz`, S.gni != null ? S.gni : 0)}
<p class="say fort" id="op-conclu"${S.gn.size >= 3 ? "" : " hidden"}>${ix("Quand *N* double, *λ* est divisé par deux : *λ* = *v*/*N*, et *v* ne bouge pas.")}</p></div>`,
      init() {
        const sc = scenes.corde, inp = $("#sl-N"), out = $("#so-N");
        if (!inp) return;
        const poser = (anim) => {
          const i = Number(inp.value), N = GLISSE_N.Ns[i];
          S.gni = i; S.gn.add(i);
          out.textContent = `${fr(N, 1)} Hz`;
          sc.p.T = 1 / N; sc.p.lect = `N = ${fr(N, 1)} Hz`; sc.p.t = anim ? 0 : GLISSE_N.t; sc.render();
          if (anim) ctx.tween(sc, { t: GLISSE_N.t }, GLISSE_N.t * RALENTI * 1000);
          if (S.gn.size >= 3) { const c = $("#op-conclu"); if (c) c.hidden = false; }
          ctx.majNav();
        };
        inp.addEventListener("input", () => { ctx.stop(); poser(true); });
        $("#pas-N").addEventListener("click", () => { inp.value = String((Number(inp.value) + 1) % GLISSE_N.Ns.length); inp.dispatchEvent(new Event("input", { bubbles: true })); });
        $("#rel-N").addEventListener("click", () => { ctx.stop(); poser(true); });
        poser(false);
      },
    },
    a: {
      html: () => `${curseur("a", "a", "Largeur de l’ouverture, en centimètres", GLISSE_A.as.length, `${fa(GLISSE_A.as[S.gai != null ? S.gai : 0])} cm`, S.gai != null ? S.gai : 0)}
<p class="say fort" id="op-conclu"${S.ga.has(3) ? "" : " hidden"}>${ix("L’étalement grandit à mesure que *a* se rapproche de *λ* : l’onde contourne les bords, c’est la")} ${mot("diffraction", "diffraction")}. ${ix("Le cadre retient comme condition : dimension de l’ouverture inférieure ou égale à la longueur d’onde.")}</p></div>`,
      init() {
        const sc = scenes.corde, inp = $("#sl-a"), out = $("#so-a");
        if (!inp) return;
        const poser = (anim) => {
          const i = Number(inp.value), a = GLISSE_A.as[i];
          S.gai = i; S.ga.add(i);
          out.textContent = `${fa(a)} cm`;
          sc.p.aC = a; sc.p.sub = `λ = ${paL} cm · a = ${fa(a)} cm, soit ${ent(a / GLISSE_A.lam)} λ`; sc.p.tc = anim ? 0 : 8; sc.render();
          if (anim) ctx.tween(sc, { tc: 8 }, 5000);
          if (S.ga.has(3)) { const c = $("#op-conclu"); if (c) c.hidden = false; }
          ctx.majNav();
        };
        inp.addEventListener("input", () => { ctx.stop(); poser(true); });
        $("#pas-a").addEventListener("click", () => { inp.value = String((Number(inp.value) + 1) % GLISSE_A.as.length); inp.dispatchEvent(new Event("input", { bubbles: true })); });
        $("#rel-a").addEventListener("click", () => { ctx.stop(); poser(true); });
        poser(false);
      },
    },
  };

  return {
    autrement: AUTREMENT,
    BEATS, STEPS, CTL, mots,
    reset() { S.gn = new Set(); S.ga = new Set(); S.gni = null; S.gai = null; },
    plain: (s) => s.replace(/τ/g, " tau ").replace(/λ/g, " lambda ").replace(/→/g, " vers ").replace(/m·s⁻¹/g, " mètres par seconde ").replace(/m\.s⁻¹/g, " mètres par seconde "),
    demonter() {},
  };
});
}
