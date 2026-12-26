/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le muscle strié squelettique : contraction et régénération de l’ATP » (SVT 2ᵉ Bac, filières SVT et PC),
 * leçon vitrine (ADR 0054), suite de la leçon sur la respiration et la fermentation.
 * Plans d’auteur : docs/refonte/specs/muscle-vitrine.md (l’ordre, les gestes ; le § 0 fait foi) sur docs/refonte/specs/muscle.md
 * (périmètre, conceptions, exercices) ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Dix parties, 48 étapes : l’énigme ; le nerf, c’est toi (le myographe sous le pouce) ; descendre ; glisser ; la machine (la tête de
 * myosine que l’élève fait marcher) ; retour à l’énigme ; refaire l’ATP ; deux types de fibres ; au bac ; le bilan.
 * Couvertes : svt-svt 1.2.1 à 1.2.9 et la partie « muscle » de 1.3.1 ; svt-pc 1.2.1 à 1.2.9 et 1.3.1.
 *
 * Les scènes vivent dans muscle-scenes-{a,b,c,d}.js, les outils et TOUS les nombres dans muscle-outils.js. Aucune valeur affichée
 * n’est tapée à la main : les longueurs de bandes viennent de `sarcomere()`, les courbes de `tension()`, `reserves()`, `recuperation()`.
 *
 * SUJETS CITÉS, mot pour mot, scan ouvert et relu : SVT 2020 N filière SVT (NS 32F, exercice 1) ; SVT 2024 R filière PC (RS 34F,
 * partie I, IV) ; SVT 2026 N filière SVT (NS 32F, exercice 1). Transcriptions : docs/sujets/svt/.
 */
import { monterLecon } from "./noyau";
import { tenir, traceur } from "./gestes";
import { AUTREMENT } from "./muscle-autrement";
import {
  fr, REPOS, CONTRACTE, sarcomere, ATP_GLUCOSE, LEG_SARC, LEG_MYOF, LEG_BILAN, ORDRE, ORDRE_AFFICHE, arretCycle, C_CONTRACTE,
  DLMAX, T_PCR, T_EGAL, T0, DEUX, DOC2_PH, DUREE_TRI, lirePaire, tremble, cadence, regimeEntre, REPOS_MYO, formeDeux, stimulations, apporter, crans, BUT_CRANS, outilsMu,
} from "./muscle-outils.js";
import { scenesA, versDeux, TRI } from "./muscle-scenes-a";
import { scenesB } from "./muscle-scenes-b";
import { scenesC } from "./muscle-scenes-c";
import { scenesD } from "./muscle-scenes-d";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S, esc, RM } = ctx;
const $ = ctx.$;
const O = outilsMu(ctx);
const { ty } = O;

/* ---------- ce que le script calcule ---------- */
// les longueurs de bandes, lues sur le modèle de sarcomère : relâché (c = 0) et contracté (c = C_CONTRACTE)
const G = { A: REPOS.A, I0: REPOS.I, I1: CONTRACTE.I, H0: REPOS.H, H1: CONTRACTE.H, L0: REPOS.L, L1: CONTRACTE.L };
const ACT = (r) => (r.L - r.H) / 2;                                      // de la strie Z au bord de la zone H : la longueur d'un filament d'actine
const CAS = sarcomere(2 / DLMAX), DL2 = G.L0 - CAS.L;                    // le cas neuf de `mesure-h` : deux graduations de moins
const PAS_C = 1 / DLMAX;                                                 // un cran du bouton = une graduation de ΔL
const PAIRE = { nerf: 1.6, fusion: 0.6 };                                // les deux appuis de « Montre-moi »

/* ---------- les états de scène ---------- */
const MA = (o) => ({ f: 0, lab: 1, tit: "Ton avant-bras", sub: "un muscle, son tendon, tes doigts", ...o });
const NE = (o) => ({ ts: [], T: 0, vm: DEUX.v, pred: 0, p0: 0, tit: "Un muscle et son poids", sub: "un appareil trace la force du muscle", ...o });
const MY = (o) => ({ jeu: "secousse", ph: 0, noms: 0, fat: 1, tit: "", sub: "", ...o });
const DE = (o) => ({ z: 0, lf: 0, tit: "Dans le muscle", sub: "", ...o });
const LA = (o) => ({ pos: 1, xm: 1, ph: 0, ca: 0, sans: 0, tit: "Une fibre de muscle, au laboratoire", sub: "un capteur mesure sa tension", ...o });
const SA = (o) => ({ c: 0, cm: C_CONTRACTE, lab: 0, la: 0, labf: 0, rep: 0, pl: 0, cmp: 0, mes: 0, hl: "", dl: 0, rg: 1, mH: 1, dv: 1, tg: "contracté", tit: "", sub: "", ...o });
const CY = (o) => ({ k: 0, ca: 1, atp: 1, hyd: 1, arr: 0, tete: 1, mol: 0, lab: 0, rep: 0, pl: 0, eq: 0, pos: 0, ord: 0, n: 0, cpt: 0, tit: "", sub: "", ...o });
const RE = (o) => ({ jeu: "sprint", a: 0, b: 0, c: 0, r1: 0, r2: 0, tit: "", sub: "", ...o });
const VO = (o) => ({ zones: 0, voie: 0, cur: 0, m15: 0, m75: 0, zone: "", ic: "", tit: "", sub: "", ...o });
const TA = (o) => ({ mode: "chaleur", v: 2, vf: 1, tit: "", sub: "", ...o });
const BI = (o) => ({ vis: 3, nm: 0, rep: 0, ng: 0, tit: "", sub: "", ...o });

const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
// un sujet du bac, mot pour mot, et sa référence
const CITE = (ref, ...L) => `<blockquote class="mu-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote><p class="small">${ref}</p>`;
const S20 = "SVT 2020, session normale, filière SVT, exercice 1", S24 = "SVT 2024, rattrapage, filière Sciences Physiques, première partie, IV", S26 = "SVT 2026, session normale, filière SVT, exercice 1";

/* ---------- ce que l'élève fait de ses mains (gardé sur son appareil) ---------- */
let geste = null;                                                        // le geste monté à cette étape
const vide = () => { S.paire = {}; S.tr = null; S.mach = false; S.trace = null; S.z = 0; S.m = { k: 0, ca: 0, n: 0 }; };
const poserTrace = (v) => { S.trace = v; scenes.nerf.vals = v; };
// les trois tracés de `tetanos` : ses deux bosses, ses appuis rapides, la machine ; à défaut, ceux du modèle
const mesTraces = () => { const D = TRI(), g = S.paire.nerf; return [g ? [T0, T0 + Math.min(g, DUREE_TRI - 0.5)] : D[0], S.tr || D[1], D[2]]; };
const PARI_POING = ["pour serrer", "pour relâcher", "pour les deux"], PARI_RAIDE = ["sa tension retombe à zéro", "sa tension reste en haut", "sa tension monte encore"];
const tuDisais = (cle, L) => (ctx.rep(cle) == null ? "" : ` Au début, tu avais dit : « ${L[ctx.rep(cle)]} ».`);

/* ---------- les étapes ---------- */
const STEPS = [

/* ===== 0. l'énigme ===== */
{ cle: "poing", beat: 0, scene: "main", set: MA(), seq: [{ p: { f: 1 }, d: 1200, w: 900 }, { p: { f: 0 }, d: 1200, w: 900 }], etats: [{ p: { f: 1 } }], sujet: "à quoi sert l’ATP dans un muscle",
  text: ["Ferme le poing. Rouvre la main. Un muscle de ton avant-bras vient de tirer sur tes doigts, puis de les laisser partir.", { t: "Pour quoi a-t-il besoin d’[[atp|ATP]] ?", fort: true }],
  pari: { label: "Ton pari", tranche: "poing-retour", apres: { html: "On y reviendra, quand tu auras vu ce muscle de l’intérieur." }, ...BET([
    [PARI_POING[0], "Pari noté : pour serrer."], [PARI_POING[1], "Pari noté : pour relâcher."], [PARI_POING[2], "Pari noté : pour les deux.", 1]]) } },
{ cle: "rigidite", beat: 0, scene: "labo", set: LA({ pos: DOC2_PH.a, xm: DOC2_PH.b }), sujet: "ce que fait une fibre contractée à qui l’on retire son ATP",
  text: ["Au laboratoire, une fibre de muscle se contracte : sa tension monte.", "On change alors une seule chose : on lui retire tout son ATP.", { t: "Que fait la fibre ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { sans: 1 }, d: 500 }, { p: { pos: DOC2_PH.b }, d: 2200 }],
    apres: { html: "Sans ATP, la fibre reste contractée. Elle est raide, bloquée. <b>Pourquoi ne se relâche-t-elle pas ?</b> La réponse est au fond du muscle." },
    ...BET([
    [PARI_RAIDE[0], "Tu as pensé que, sans ATP, la fibre lâche tout. Sa tension reste en haut : elle ne se relâche pas."],
    [PARI_RAIDE[1], "Tu avais vu juste : sa tension reste en haut.", 1],
    [PARI_RAIDE[2], "Tu as pensé qu’elle se contracte encore plus. Sa tension ne monte plus : elle reste où elle est."]]) } },

/* ===== 1. le nerf, c'est toi ===== */
{ cle: "nerf", beat: 1, scene: "nerf", set: NE(), ctl: "pouce", defi: "nerf", needLabel: "Fais deux bosses", sujet: "une stimulation, une secousse",
  text: ["Voici un muscle, un poids, et un nerf. Le nerf, c’est toi : chaque appui envoie un message au muscle.", { t: "Fais deux bosses bien séparées.", fort: true }] },
{ cle: "secousse", beat: 1, scene: "myo", set: MY({ jeu: "secousse", ph: 0, tit: "Une secousse, de près", sub: "la tension du muscle au cours du temps" }), sujet: "le temps de latence sur un myogramme",
  text: ["Voici une seule bosse, vue de près. Le trait sous le cadre marque l’appui : la stimulation.", { t: "Où se lit le temps de latence ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ph: 1 }, d: 1300 }], apres: { html: "Une secousse a trois phases : la latence, la contraction (la tension monte), le relâchement (elle redescend)." }, ...VF([
    ["du trait de stimulation au début de la montée", true, "Oui : la latence est le délai entre la stimulation et le début de la réponse du muscle."],
    ["du trait de stimulation au sommet de la courbe", false, "Tu as confondu la latence et la phase de contraction. La latence s’arrête quand la tension commence à monter ; la montée jusqu’au sommet est la contraction.", "La latence se termine-t-elle au sommet de la courbe, ou quand la tension commence à monter ?"],
    ["du début de la montée au retour à zéro", false, "Tu as pris la contraction et le relâchement. La latence vient avant : du trait de stimulation au début de la montée.", "Le muscle réagit-il déjà pendant la latence, ou seulement après ?"]]) } },
{ cle: "predit", beat: 1, scene: "myo", set: MY({ jeu: "deux", tit: "Deux appuis rapprochés", sub: "à toi de tracer la courbe" }), ctl: "trace", needLabel: "Trace d’abord", sujet: "ce que donnent deux stimulations rapprochées",
  text: ["Cette fois, le second appui vient avant que le muscle ait fini de se relâcher.", { t: "Dessine la courbe que tu attends, du cercle rouge jusqu’au bout.", fort: true }, "Personne ne te note : tu vas vérifier avec ton pouce."] },
{ cle: "fusion", beat: 1, scene: "nerf", set: NE({ tit: "À toi de vérifier", sub: "deux appuis, plus rapprochés" }), ctl: "pouce", defi: "fusion", needLabel: "Fais deux bosses", sujet: "deux secousses qui se rejoignent",
  text: ["Vérifie toi-même.", { t: "Fais deux bosses qui se touchent : la courbe ne doit pas retomber à zéro entre les deux.", fort: true }] },
{ cle: "tenir-poids", beat: 1, scene: "nerf", set: NE({ vm: 3.3, tit: "Garde le poids en l’air", sub: "des appuis de plus en plus rapides" }), ctl: "pouce", defi: "poids", needLabel: "Tiens le poids", sujet: "tenir un poids en l’air",
  text: ["Une bosse soulève le poids, puis il retombe. Quand tu portes un sac, lui ne retombe pas.", { t: "Garde le poids en l’air : appuie le plus vite que tu peux.", fort: true }] },
{ cle: "tetanos", beat: 1, scene: "myo", set: MY({ jeu: "tri", noms: 0, tit: "Tes trois tracés", sub: "les stimulations, sous chaque tracé" }), sujet: "pourquoi un tracé ondule",
  text: ["Tes trois tracés : (a) tes bosses séparées, (b) tes appuis rapides, (c) la machine.", { t: "Pourquoi (b) ondule-t-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { noms: 1, sub: "même intensité de stimulation" }, d: 900 }],
    apres: { html: "(b) est un <b>tétanos imparfait</b> : le muscle commence à se relâcher entre deux stimulations. (c) est un <b>tétanos parfait</b> : il n’en a plus le temps, le plateau est lisse. (a) : des <b>secousses isolées</b>." }, ...VF([
    ["le muscle commence à se relâcher entre deux stimulations", true, "Oui : la tension n’a pas le temps de revenir à zéro entre deux stimulations, mais elle redescend un peu."],
    ["le muscle se fatigue à chaque stimulation", false, "Tu as pris l’ondulation pour de la fatigue. Les stimulations sont rapprochées, non épuisantes : (b) ondule parce que le muscle commence à se relâcher entre deux d’entre elles.", "Une fatigue ferait-elle baisser peu à peu la hauteur du tracé ? Est-ce le cas de (b) ?"],
    ["les stimulations de (b) sont plus faibles que celles de (c)", false, "Tu as confondu fréquence et intensité. Les traits de stimulation sont de même hauteur : seule leur cadence change.", "Compare la hauteur des traits de stimulation sous (b) et sous (c)."]]) } },

/* ===== 2. descendre ===== */
{ cle: "descente", beat: 2, scene: "descente", etats: [1, 2, 3, 4].map((z) => ({ p: { z } })), set: DE(), ctl: "descend", geste: { label: "Tiens : tu descends", par: "z", de: 0, vers: 4, vit: 0.62 }, needLabel: "Tiens le bouton", sujet: "du muscle au sarcomère",
  text: ["Comment ce muscle fait-il pour tirer ? Descends dedans.", "Garde le doigt sur le bouton. À chaque étage, tu entres dans un seul des fils."] },
{ cle: "fibre", beat: 2, scene: "descente", set: DE({ z: 2, tit: "Une fibre, de près", sub: "un des fils du faisceau" }), sujet: "ce qu’est une fibre musculaire",
  text: ["Remonte de deux étages, et regarde mieux un de ces fils.", { t: "Qu’est-ce qu’une fibre musculaire ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { lf: 1 }, d: 1000 }], apres: { html: "Chaque fibre contient des [[myofibrille|myofibrilles]], faites d’une suite de [[sarcomere|sarcomères]]." }, ...VF([
    ["une seule cellule, très allongée", true, "Oui : une fibre est une seule cellule, très allongée, qui porte de nombreux noyaux."],
    ["plusieurs cellules collées bout à bout", false, "Tu as pris les noyaux multiples pour des cellules multiples. Une fibre n’a qu’une membrane : c’est une seule cellule.", "Combien de membranes entourent la fibre sur le dessin ?"],
    ["un long filament de protéine, comme l’actine", false, "Tu as confondu fibre et filament. Une fibre est une cellule entière ; les filaments d’actine et de myosine sont à l’intérieur, bien plus fins.", "Une fibre porte des noyaux : un filament de protéine en porte-t-il ?"]]) } },
{ cle: "bande-sombre", beat: 2, scene: "sarcomere", set: SA({ c: 0, la: 1, labf: 1, hl: "A", tit: "Un sarcomère", sub: "entre deux stries Z" }), sujet: "ce qui forme la bande sombre",
  text: ["Voici un sarcomère. Les deux sortes de filaments sont nommées ; la bande sombre est surlignée.", { t: "Pourquoi la bande sombre est-elle sombre ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: "myosine" }, d: 900 }, { p: { hl: "actine" }, d: 1100 }, { p: { hl: "", lab: 1 }, d: 800 }],
    apres: { html: "La bande claire, elle, ne contient que de l’actine ; la zone H, que de la myosine." }, ...VF([
    ["elle contient la myosine, en partie chevauchée par l’actine", true, "Oui : la bande sombre est la zone des filaments de myosine ; l’actine s’y superpose sur les côtés, et la zone H n’a que de la myosine."],
    ["elle ne contient que de l’actine, sans aucune myosine", false, "Tu as inversé la bande claire et la bande sombre. La bande claire n’a que de l’actine ; la bande sombre contient la myosine.", "Quel filament est le plus épais, donc le plus dense : la myosine ou l’actine ?"],
    ["elle ne contient que de la myosine, sans aucune actine", false, "Tu as pris la zone H pour toute la bande sombre. Seule la zone H n’a que de la myosine : sur les côtés de la bande sombre, l’actine chevauche la myosine.", "Observe les côtés de la bande sombre : y vois-tu des filaments fins ?"]]) } },
{ cle: "legendes", beat: 2, scene: "sarcomere", cadreToile: [60, 30, 900, 604], etats: [{ p: { pl: 6 } }], set: SA({ c: 0, lab: 0, la: 0, labf: 0, rep: 1, pl: 0, hl: "", rg: 0, tit: "Un sarcomère à légender", sub: "six repères numérotés" }), ctl: "sarc", need: () => S.sch.sarc >= LEG_SARC.length, needLabel: "Place les légendes", sujet: "les six légendes d’un sarcomère",
  text: ["Au bac, on demande de légender un sarcomère.", "Pour chaque repère, du 1 au 6, choisis sa légende."] },

/* ===== 3. glisser (la figure-clé : le sarcomère) ===== */
{ cle: "bande-constante", beat: 3, scene: "sarcomere", tag: "1954 · deux équipes", sujet: "ce que deviennent les bandes à la contraction",
  set: SA({ c: 0, lab: 1, la: 1, labf: 0, rep: 0, cmp: 0, mes: 0, mH: 0, hl: "", dl: 0, rg: 1, tit: "Un sarcomère au repos", sub: "bande claire (I) · bande sombre (A) · zone H" }),
  text: ["Voici un sarcomère au repos, ses bandes nommées, une règle dessous.", "On le photographie de nouveau, une fois le muscle contracté.", { t: "Que deviennent la bande sombre et la bande claire ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { cmp: 1, tit: "Le sarcomère relâché et contracté", sub: "" }, d: 1600 }, { p: { mes: 1 }, d: 900 }, { p: { hl: "A" }, d: 600 }],
    apres: { html: "La bande sombre garde sa longueur ; la bande claire et la zone H raccourcissent. En 1954, deux équipes font cette même mesure." },
    ...BET([
    ["la sombre garde sa longueur, la claire raccourcit", `Tu avais vu juste : la bande sombre mesure ${fr(G.A)} graduations dans les deux états ; la claire passe de ${fr(G.I0)} à ${fr(G.I1)}. La zone H, elle aussi, raccourcit.`, 1],
    ["la claire garde sa longueur, la sombre raccourcit", `Tu as pensé que la bande où il n’y a que de l’actine restait fixe. Elle passe de ${fr(G.I0)} à ${fr(G.I1)} graduations ; c’est la bande sombre qui garde ses ${fr(G.A)} graduations.`],
    ["toutes deux raccourcissent", `Tu as supposé que tout raccourcit, comme un ressort. La bande sombre garde ${fr(G.A)} graduations ; seules la bande claire et la zone H raccourcissent.`]]) } },
{ cle: "glisser", beat: 3, scene: "sarcomere", sujet: "la mesure qui dit si l’actine raccourcit",
  set: SA({ c: 0, lab: 1, la: 1, cmp: 1, mes: 1, mH: 1, hl: "", tit: "Le sarcomère relâché et contracté", sub: "" }),
  text: ["Une copie dit : « Le muscle raccourcit parce que ses filaments d’actine raccourcissent. »", { t: "Quelle mesure lui donne tort ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: "myosine" }, d: 1000, w: 200 }, { p: { hl: "actine" }, d: 1000, w: 800 }],
    apres: { html: "Aucun filament ne raccourcit : l’actine glisse le long de la myosine. C’est le [[glissement]] des filaments, proposé en 1954 par les deux équipes." }, ...VF([
    [`de la strie Z à la zone H : ${fr(ACT(REPOS))} avant, ${fr(ACT(CONTRACTE))} après`, true, `Oui : c’est la longueur d’un filament d’actine, et elle ne change pas. Avant : (${fr(G.L0)} − ${fr(G.H0)})/2 = ${fr(ACT(REPOS))} ; après : (${fr(G.L1)} − ${fr(G.H1)})/2 = ${fr(ACT(CONTRACTE))}.`],
    [`la bande sombre : ${fr(G.A)} avant, ${fr(G.A)} après`, false, "Tu as mesuré l’autre filament. La bande sombre a la longueur de la myosine : elle dit que la myosine ne raccourcit pas, mais rien sur l’actine.", "Quel filament va d’un bout à l’autre de la bande sombre : l’actine ou la myosine ?"],
    [`la bande claire : ${fr(G.I0)} avant, ${fr(G.I1)} après`, false, "Tu as pris une mesure qui change. La bande claire n’est que la partie de l’actine qui dépasse de la myosine : elle raccourcit quand l’actine s’enfonce. Mesure l’actine entière.", "La bande claire montre-t-elle le filament d’actine en entier, ou seulement un morceau ?"]]) } },
{ cle: "mesure-h", beat: 3, scene: "sarcomere", sujet: "ce que devient la zone H quand le sarcomère raccourcit",
  set: SA({ c: 0, cm: CAS.c, lab: 1, la: 1, cmp: 0, mes: 1, mH: 1, dv: 1, hl: "", dl: 0, tit: "Un sarcomère au repos", sub: "mesuré sur la règle, en graduations" }),
  text: [`Une autre contraction, plus faible : le sarcomère passe de ${fr(G.L0)} à ${fr(CAS.L)} graduations.`, { t: "Combien mesure alors la zone H ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cmp: 1, mes: 0, dl: 1, tit: "Le sarcomère au repos, puis contracté", sub: "ΔL : le raccourcissement du sarcomère" }, d: 1400 }, { p: { mes: 1 }, d: 900 }],
    apres: { html: "La bande claire et la zone H perdent exactement ce que perd le sarcomère. La bande sombre ne perd rien." }, ...VF([
    [`${fr(CAS.H)} graduations`, true, `Oui : le sarcomère perd ${fr(DL2)} graduations, la zone H aussi : ${fr(G.H0)} − ${fr(DL2)} = ${fr(CAS.H)}.`],
    [`${fr(G.H0 - DL2 / 2)} graduations`, false, `Tu n’as compté qu’un côté. Chaque actine avance de ${fr(DL2 / 2)}, mais il y en a une de chaque côté : à deux, elles prennent ${fr(DL2)} graduations à la zone H.`, "Combien d’actines s’avancent vers le centre : une, ou une de chaque côté ?"],
    [`${fr(G.H0 - 2 * DL2)} graduations`, false, `Tu as fait avancer chaque actine de ${fr(DL2)}. Le sarcomère perd ${fr(DL2)} graduations en tout : chaque côté n’avance que de ${fr(DL2 / 2)}.`, `Le sarcomère perd ${fr(DL2)} graduations en tout : de combien avance chaque côté ?`]]) } },
{ cle: "degre", beat: 3, scene: "sarcomere", etats: [{ p: { c: 1 } }], set: SA({ c: 0, lab: 1, la: 1, cmp: 0, mes: 1, hl: "", dl: 0, rg: 1, tit: "Contracte le sarcomère", sub: "chaque cran : une graduation de moins" }), ctl: "degre", need: () => S.dg.fini, needLabel: "Contracte, puis relâche", sujet: "la limite du modèle de sarcomère",
  text: ["Contracte toi-même. Regarde la règle."] },

/* ===== 4. la machine ===== */
{ cle: "v-savoir", beat: 4, scene: "cycle", set: CY({ tete: 0, ca: 0, tit: "Ce qu’on sait déjà", sub: "un filament d’actine, un filament de myosine" }), sujet: "la réaction qui libère l’énergie qu’une cellule utilise",
  text: ["Les filaments glissent : quelque chose les tire. Avant de faire marcher cette machine, un rappel.", { t: "Quelle réaction libère l’énergie qu’une cellule utilise directement ?", fort: true }],
  verifie: { reveal: [{ p: { eq: 1 }, d: 900 }], apres: { html: "Si cette réaction t’a échappé, la leçon sur la respiration et la fermentation la reprend pas à pas." }, ...VF([
    ["l’hydrolyse de l’ATP en ADP + Pi", true, "Oui : l’hydrolyse de l’ATP libère l’énergie que la cellule utilise directement ; la respiration, elle, sert à refaire l’ATP."],
    ["l’oxydation du glucose par la respiration", false, "Tu as pris la source lointaine pour la source directe. L’oxydation du glucose sert à refaire l’ATP ; c’est l’hydrolyse de l’ATP qui libère l’énergie utilisée.", "Le glucose fournit-il l’énergie à la cellule directement, ou par une autre molécule ?"],
    ["la synthèse de l’ATP à partir d’ADP + Pi", false, "Tu as inversé le sens de la réaction. La synthèse de l’ATP demande de l’énergie ; c’est son hydrolyse qui en libère.", "Dans quel sens la réaction libère-t-elle de l’énergie : de l’ATP vers ADP + Pi, ou l’inverse ?"]]) } },
{ cle: "machine", beat: 4, scene: "cycle", etats: [{ p: { ca: 1, k: 2 } }, { p: { ca: 1, k: 2, n: 2 } }], set: CY({ k: 0, ca: 0, atp: 1, tete: 1, cpt: 1, tit: "Une tête de myosine", sub: "en haut l’actine, en bas la myosine" }), ctl: "machine", needLabel: "Fais-la avancer", sujet: "faire marcher la tête de myosine",
  text: ["Voici ce qui tire : une tête de myosine. Tu as deux choses à lui apporter, du Ca²⁺ et de l’ATP.", { t: `Fais avancer l’actine de ${["", "un", "deux", "trois"][BUT_CRANS]} crans.`, fort: true }] },
{ cle: "myofilaments", beat: 4, scene: "cycle", cadreToile: [40, 30, 960, 640], etats: [{ p: { pl: 5 } }], sujet: "la structure moléculaire des deux myofilaments",
  set: CY({ k: 0, ca: 1, lab: 0, rep: 1, pl: 0, mol: 1, tit: "Les deux myofilaments", sub: "cinq repères numérotés" }), ctl: "myof", need: () => S.sch.myof >= LEG_MYOF.length, needLabel: "Place les légendes",
  text: ["Tu viens de la faire marcher. Maintenant, les noms.", "Légende les cinq repères, du 1 au 5."] },
{ cle: "calcium", beat: 4, scene: "cycle", sujet: "ce que devient un muscle dont la troponine ne fixe plus le Ca²⁺",
  set: CY({ k: 0, ca: 0, lab: 1, tete: 1, tit: "Une troponine abîmée", sub: "elle ne peut plus fixer le Ca²⁺" }),
  text: ["Imagine un muscle dont la troponine est abîmée : elle ne fixe plus le Ca²⁺. Le Ca²⁺ arrive, l’ATP est là.", { t: "Que fait ce muscle ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Dans un muscle normal, l’excitation fait sortir le Ca²⁺ du [[reticulum|réticulum sarcoplasmique]]. Il se fixe sur la troponine, la tropomyosine s’écarte, et les sites de l’actine sont libres." }, ...VF([
    ["il ne se contracte pas : les sites restent couverts", true, "Oui : c’est la troponine qui reçoit le Ca²⁺. Sans elle, la tropomyosine reste devant les sites, et aucune tête ne s’accroche."],
    ["il se contracte : le Ca²⁺ relie la tête à l’actine", false, "Tu as pris le Ca²⁺ pour un lien. Il ne touche ni la tête ni l’actine : il se fixe sur la troponine, ce qui écarte la tropomyosine.", "Où le Ca²⁺ se fixe-t-il, dans la machine que tu as fait marcher ?"],
    ["il se contracte : l’ATP suffit à libérer les sites", false, "Tu as donné à l’ATP le travail du Ca²⁺. Dans la machine, un ATP apporté avant le Ca²⁺ ne fait rien bouger. C’est le Ca²⁺, sur la troponine, qui libère les sites.", "Avant l’arrivée du Ca²⁺, qu’est-ce qui couvre les sites ? L’ATP peut-il l’écarter ?"]]) } },
{ cle: "pivot", beat: 4, scene: "sarcomere", sujet: "le sens dans lequel tirent les têtes de l’autre moitié du sarcomère",
  set: SA({ c: 0, lab: 0, la: 1, rg: 0, tit: "Un sarcomère entier", sub: "ta tête de myosine est dans la moitié gauche" }),
  text: ["La tête que tu as fait marcher tirait son actine vers la droite. Elle est dans la moitié gauche du sarcomère.", { t: "Et une tête de la moitié droite, vers où tire-t-elle la sienne ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hl: "actine" }, d: 500 }, { p: { c: C_CONTRACTE }, d: 2200 }], apres: { html: "Les têtes des deux moitiés tirent vers le centre : les deux stries Z se rapprochent." }, ...VF([
    ["vers la gauche, donc vers le centre", true, "Oui : chaque moitié tire vers le centre. C’est ce qui rapproche les deux stries Z."],
    ["vers la droite, comme la première", false, "Tu as gardé le même sens. À droite, ce sens éloigne la strie Z du centre : le sarcomère ne raccourcirait pas. Les têtes de droite tirent vers la gauche.", "Si les deux actines partaient vers la droite, les stries Z se rapprocheraient-elles ?"],
    ["nulle part : c’est la tête qui avance", false, "Tu as pris la myosine pour la partie qui se déplace. Elle est le point d’appui : c’est l’actine, attachée à la strie Z, qui est tirée.", "Dans la machine, qu’est-ce qui avançait d’un cran : la myosine ou l’actine ?"]]) } },
{ cle: "cycle-ordre", beat: 4, scene: "cycle", etats: [{ p: { pl: 4 } }, { p: { k: 2 } }, { p: { k: 4 } }], sujet: "l’ordre des quatre temps du cycle de la tête",
  set: CY({ k: 0, ca: 1, atp: 1, arr: 0, hyd: 1, lab: 0, ord: 1, pl: 0, tit: "Le cycle de la tête de myosine", sub: "quatre temps à ranger" }), ctl: "ordre", need: () => S.sch.ordre >= ORDRE.length, needLabel: "Range les quatre temps",
  text: ["Un cycle, un cran : tu l’as fait tourner. Range ses quatre temps, en partant de la tête redressée."] },
{ cle: "sans-hydrolyse", beat: 4, scene: "cycle", sujet: "ce que devient la tête quand l’hydrolyse de l’ATP est bloquée",
  set: CY({ k: 2, ca: 1, atp: 1, hyd: 0, arr: 0, lab: 0, ord: 0, pl: 0, tit: "Un poison", sub: "l’hydrolyse de l’ATP est bloquée" }),
  text: ["Un poison bloque l’hydrolyse de l’ATP ; l’ATP reste présent.", { t: "Que deviennent les têtes de myosine ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { arr: 1 }, d: 1300 }, { p: { k: arretCycle({ ca: 1, atp: 1, hyd: 0 }, 2) }, d: 2500 }], apres: { html: "Retiens deux temps à part : la <b>fixation</b> de l’ATP décroche la tête, son <b>hydrolyse</b> la redresse." }, ...VF([
    ["elles se décrochent puis ne se réarment plus, la tension tombe", true, "Oui : l’ATP fixé décroche la tête, mais sans hydrolyse elle ne se redresse pas et ne pivote plus."],
    ["elles restent accrochées à l’actine, le muscle se raidit", false, "Tu as confondu fixation et hydrolyse de l’ATP. Les têtes se décrochent dès la fixation de l’ATP, que l’hydrolyse soit possible ou non.", "Qu’est-ce qui décroche la tête : la fixation de l’ATP ou son hydrolyse ?"],
    ["rien ne change, l’ATP fixé suffit pour continuer à tirer", false, "Tu as cru l’hydrolyse inutile. Sans elle la tête reste décrochée et non redressée : elle ne peut plus pivoter.", "Que fait l’hydrolyse pour une tête qui vient de lâcher l’actine ?"]]) } },

/* ===== 5. retour à l'énigme ===== */
{ cle: "retour-rigidite", beat: 5, scene: "cycle", sujet: "pourquoi une fibre sans ATP est raide",
  set: CY({ k: 2, ca: 1, atp: 0, hyd: 1, arr: 0, lab: 0, ord: 0, pos: 0, tit: "La fibre du début", sub: "on lui a retiré tout son ATP" }),
  text: () => [`Revoici la fibre du début, sans ATP.${tuDisais("rigidite", PARI_RAIDE)} Elle est restée raide.`, { t: "Tu peux maintenant dire pourquoi.", fort: true }],
  pari: { label: "Réponds", 
    apres: { html: `Pour lâcher l’actine, chaque tête attend un ATP qui ne vient pas. Après la mort, l’ATP n’est plus refait, et les muscles raidissent de même : c’est la <b>rigidité cadavérique</b>, à expliquer au bac (${S20}, question 4).` }, ...VF([
    ["sans ATP, les têtes restent accrochées, rien ne les décroche", true, "Oui : sans ATP, rien ne décroche la tête de l’actine, et la fibre reste bloquée."],
    ["sans ATP, les têtes se décrochent, la raideur vient des filaments", false, "Tu as cru l’ATP nécessaire à l’accrochage. Il est nécessaire au décrochage : sans ATP, les têtes restent accrochées.", "Qu’est-ce qui décroche la tête de l’actine ?"],
    ["sans ATP, les filaments d’actine raccourcissent et durcissent", false, "Tu as repris l’idée du ressort. Les filaments gardent leur longueur ; c’est le blocage des têtes accrochées qui raidit la fibre.", "Les filaments changent-ils de longueur pendant la contraction ?"]]) } },
{ cle: "relachement", beat: 5, scene: "cycle", sujet: "pourquoi un muscle se relâche quand les stimulations cessent",
  set: CY({ k: 0, ca: 1, atp: 1, hyd: 1, arr: 0, lab: 0, tit: "Les stimulations cessent", sub: "" }),
  text: ["Tu lèves le doigt : le muscle se relâche, et le poids redescend.", { t: "Pourquoi le muscle se relâche-t-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ca: 0 }, d: 1900 }], apres: { html: "Les ions Ca²⁺ retournent dans le réticulum sarcoplasmique : la tropomyosine recouvre les sites." }, ...VF([
    ["le Ca²⁺ retourne dans le réticulum, les sites se recouvrent", true, "Oui : sans Ca²⁺ sur la troponine, la tropomyosine recouvre les sites, et les têtes ne peuvent plus s’accrocher."],
    ["l’ATP est consommé, les têtes lâchent", false, "Tu as cru le relâchement dû à un manque d’ATP. L’ATP est encore là, et sans lui les têtes ne lâcheraient pas ; c’est le retour du Ca²⁺ dans le réticulum qui recouvre les sites.", "Qu’est-ce qui décroche une tête : la présence ou l’absence d’ATP ?"],
    ["les filaments d’actine reprennent leur longueur", false, "Tu as repris l’idée du ressort. Les filaments gardent leur longueur ; le muscle se relâche parce que les sites de l’actine sont recouverts.", "Les filaments ont-ils changé de longueur pendant la contraction ?"]]) } },
{ cle: "poing-retour", beat: 5, scene: "main", set: MA({ f: 1, tit: "Ton poing fermé", sub: "le muscle de l’avant-bras est contracté" }), sujet: "à quoi sert l’ATP quand on serre et quand on relâche",
  text: () => [`Reviens à ton poing.${tuDisais("poing", PARI_POING)}`, { t: "Que réponds-tu maintenant : pour quoi ce muscle a-t-il besoin d’ATP ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { f: 0, tit: "Ta main rouverte", sub: "le muscle de l’avant-bras s’est relâché" }, d: 1600 }], apres: { html: "Serrer : l’hydrolyse de l’ATP redresse les têtes, prêtes à tirer. Relâcher : un ATP se fixe et chaque tête lâche. <b>L’énigme est résolue.</b>" }, ...VF([
    ["pour serrer et pour relâcher", true, "Oui : son hydrolyse réarme les têtes qui tirent, et sa fixation les décroche."],
    ["pour serrer, mais pas pour relâcher", false, "Tu as oublié ce qui décroche les têtes. Sans ATP, elles restent accrochées : la fibre du début ne se relâchait pas.", "Que devenait la fibre du début, une fois son ATP retiré ?"],
    ["pour relâcher, mais pas pour serrer", false, "Tu as oublié ce qui réarme les têtes. Sans hydrolyse de l’ATP, une tête ne se redresse plus : elle ne peut plus tirer.", "Que fait l’hydrolyse de l’ATP pour une tête qui vient de lâcher ?"]]) } },
{ cle: "rappel", beat: 5, scene: "sarcomere", sujet: "ce que deviennent les bandes quand on étire un sarcomère",
  set: SA({ c: 0, cm: -C_CONTRACTE, tg: "étiré", lab: 1, la: 1, cmp: 0, mes: 0, hl: "", dl: 0, rg: 1, tit: "Un sarcomère au repos", sub: "bande claire (I) · bande sombre (A) · zone H" }),
  text: ["Mi-parcours, le bon moment pour une pause.", "On tire sur un muscle au repos : chaque sarcomère s’étire un peu.", { t: "Que deviennent ses bandes ?", fort: true }],
  verifie: { reveal: [{ p: { cmp: 1, tit: "Le sarcomère relâché et étiré", sub: "" }, d: 1600 }, { p: { mes: 1 }, d: 900 }], apres: { html: "Le glissement marche dans les deux sens : en se contractant, les filaments s’enfoncent ; étirés, ils ressortent. Leur longueur ne change jamais." }, ...VF([
    ["la sombre ne change pas, la claire et H s’allongent", true, "Oui : les filaments gardent leur longueur, donc la bande sombre aussi. Ils se recouvrent moins : la bande claire et la zone H s’allongent."],
    ["la sombre s’allonge, la claire et H s’allongent aussi", false, "Tu as repris l’idée du ressort. La bande sombre a la longueur de la myosine, et la myosine ne s’étire pas.", "Quelle bande a la longueur des filaments de myosine ?"],
    ["la sombre s’allonge, la claire et H ne changent pas", false, "Tu as inversé les bandes. C’est la bande sombre qui garde sa longueur ; la claire et la zone H s’allongent.", "Quelle bande contient la myosine, dont la longueur ne change pas ?"]]) } },

/* ===== 6. refaire l'ATP ===== */
{ cle: "chaleur", beat: 6, scene: "table", sujet: "l’origine de la chaleur dégagée par un muscle qui travaille",
  set: TA({ mode: "chaleur", v: 1, vf: 1, tit: "Un muscle au repos et au travail", sub: "la chaleur dégagée" }),
  text: ["Tenir le poids coûte de l’ATP, à chaque cran de chaque tête. Et un muscle qui travaille s’échauffe.", { t: "D’où vient la chaleur ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { v: 2 }, d: 1400 }], apres: { html: "La chaleur accompagne la contraction, qui consomme de l’énergie chimique." }, ...VF([
    ["des réactions chimiques qui fournissent l’énergie", true, "Oui : la contraction consomme de l’énergie chimique, et une partie de cette énergie est libérée sous forme de chaleur."],
    ["du frottement des filaments qui glissent", false, "Tu as attribué la chaleur au mouvement des filaments. Elle vient de l’énergie chimique que la contraction consomme : une part n’est pas convertie en travail.", "Qu’est-ce que la contraction consomme, et que devient cette énergie ?"],
    ["du sang chaud qui arrive dans le muscle", false, "Tu as pensé que la chaleur est apportée. Le muscle la produit lui-même : la contraction consomme de l’énergie chimique.", "Le sang apporte-t-il de la chaleur au muscle, ou de quoi refaire l’ATP ?"]]) } },
{ cle: "consommation", beat: 6, scene: "table", sujet: "pourquoi un muscle au travail consomme plus de O₂ et de glucose",
  set: TA({ mode: "consommation", v: 1, vf: 1, tit: "Un muscle au repos et au travail", sub: "dioxygène et glucose" }),
  text: ["Au travail, le muscle consomme bien plus de dioxygène et de glucose qu’au repos.", { t: "Pourquoi ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { v: 2 }, d: 1400 }], apres: { html: "Mais un sprint démarre en un instant : l’ATP peut-il être refait assez vite ?" }, ...VF([
    ["il oxyde le glucose pour refaire l’ATP qu’il consomme", true, "Oui : la contraction consomme de l’ATP ; le muscle oxyde du glucose, avec du O₂, pour le refaire."],
    ["il stocke le O₂ et le glucose pour plus tard", false, "Tu as pris la consommation pour un stockage. Ce qui est consommé est utilisé, pas mis de côté : le glucose et le O₂ servent à refaire l’ATP.", "Une molécule consommée est-elle encore là après, ou a-t-elle été transformée ?"],
    ["il se sert du glucose pour construire ses filaments", false, "Tu as pris la matière pour de l’énergie. Les filaments ne se reconstruisent pas à chaque contraction : le glucose sert à refaire l’ATP.", "Les filaments changent-ils de longueur ou de nombre à chaque contraction ?"]]) } },
{ cle: "stock-atp", beat: 6, scene: "reserves", sujet: "ce que devient la quantité d’ATP d’un muscle pendant un sprint",
  set: RE({ jeu: "sprint", a: 0, b: 0, tit: "Un effort maximal", sub: "la quantité d’ATP du muscle" }),
  text: ["La réserve d’ATP d’un muscle ne suffit qu’à quelques secondes de sprint.", { t: "Pendant un sprint, que devient la quantité d’ATP du muscle ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { a: 1 }, d: 2600 }], apres: { html: "Quelque chose refait l’ATP aussi vite qu’il est consommé." },
    ...BET([
    ["elle s’effondre en quelques secondes", "Tu as pensé que l’ATP consommé n’est pas refait pendant l’effort. La courbe reste presque plate : l’ATP est refait à mesure."],
    ["elle reste presque constante", "Tu avais vu juste : elle reste presque constante, parce que l’ATP est refait à mesure, pas parce qu’il y en a beaucoup.", 1],
    ["elle augmente", "Tu as pensé que l’effort fait monter l’ATP. Il est consommé, puis refait : sa quantité reste presque constante, elle ne monte pas."]]) } },
{ cle: "protocole", beat: 6, scene: "reserves", sujet: "l’expérience qui éprouve une hypothèse",
  set: RE({ jeu: "iodo", c: 0, tit: "Une hypothèse à éprouver", sub: "l’énergie de la contraction vient de la fermentation lactique" }),
  text: ["Une hypothèse : l’énergie de la contraction vient de la fermentation lactique.", { t: "Quelle expérience peut l’éprouver ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Il faut aussi un <b>témoin</b> : un muscle identique, non empoisonné, stimulé de la même façon. C’est l’expérience de Lundsgaard, en 1930." }, ...VF([
    ["bloquer la fermentation, puis stimuler le muscle", true, "Oui : on supprime la voie dont on teste le rôle, puis on regarde si la contraction se fait encore."],
    ["stimuler le muscle, puis doser l’acide lactique produit", false, "Tu as observé un résultat attendu au lieu d’éprouver l’hypothèse. Doser l’acide lactique ne dit pas si la contraction en dépend ; il faut bloquer la fermentation.", "Cette expérience peut-elle montrer que la contraction a besoin de la fermentation, ou seulement que celle-ci a lieu ?"],
    ["bloquer la fermentation, puis laisser le muscle au repos", false, "Tu as bloqué la fermentation sans rien mesurer de ce que l’hypothèse prédit. Il faut stimuler le muscle pour voir s’il se contracte encore.", "Que prédit l’hypothèse pour un muscle dont la fermentation est bloquée, et que faut-il faire pour le vérifier ?"]]) } },
{ cle: "lundsgaard", beat: 6, scene: "reserves", tag: "1930 · Lundsgaard", sujet: "ce que fait un muscle dont la fermentation est bloquée",
  set: RE({ jeu: "iodo", c: 0, tit: "Un muscle empoisonné", sub: "la glycolyse est bloquée par le mono-iodoacétate" }),
  text: ["Lundsgaard bloque la glycolyse, le début de la fermentation, par un poison. Puis il stimule le muscle.", { t: "Ce muscle peut-il encore se contracter ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { c: 1 }, d: 2600 }], apres: { html: "L’énergie venait de liaisons phosphate. <b>Quelle molécule ?</b>" },
    ...BET([
    ["il ne se contracte plus : sans fermentation, pas d’énergie", "Tu as pensé que la fermentation est la seule source d’énergie du muscle. Le muscle empoisonné se contracte encore."],
    ["il se contracte encore : il a une autre source d’énergie", "Tu avais vu juste : le muscle se contracte encore, donc l’énergie ne venait pas seulement de la fermentation.", 1],
    ["il se contracte encore, mais seulement avec plus de glucose", "Tu as pensé que plus de glucose compenserait. La fermentation étant bloquée, le glucose n’y change rien : le muscle se contracte grâce à une autre source."]]) } },
{ cle: "phosphocreatine", beat: 6, scene: "reserves", sujet: "ce que fait la phosphocréatine",
  set: RE({ jeu: "sprint", a: 1, b: 1, tit: "Un effort maximal", sub: "ATP et phosphocréatine" }),
  text: ["Le muscle a une autre réserve, la phosphocréatine. Pendant ce sprint, elle disparaît.", { t: "À quoi sert-elle ?", fort: true }],
  pari: { label: "Réponds", apres: { tex: [["\\text{PCr} + \\text{ADP} \\rightarrow \\text{Cr} + \\text{ATP}", "PCr + ADP → Cr + ATP"]], html: `La [[phosphocreatine|phosphocréatine]] refait l’ATP en quelques secondes ; sa réserve s’épuise vite (vers ${T_PCR} s, pour aller plus loin).` }, ...VF([
    ["elle donne son phosphate à l’ADP et refait de l’ATP sans O₂", true, "Oui : la phosphocréatine donne son phosphate à l’ADP et refait de l’ATP, sans dioxygène, en quelques secondes."],
    ["elle est hydrolysée et sert elle-même à la contraction", false, "Tu as pris la phosphocréatine pour un carburant direct. Elle ne fait pas contracter : elle donne son phosphate à l’ADP et refait de l’ATP.", "Quelle molécule la tête de myosine hydrolyse-t-elle : l’ATP ou la phosphocréatine ?"],
    ["elle stocke le dioxygène dans le muscle", false, "Tu as confondu la phosphocréatine et la myoglobine. La phosphocréatine est une réserve de phosphate, pas de dioxygène.", "La phosphocréatine fixe-t-elle un gaz, ou donne-t-elle un phosphate ?"]]) } },
{ cle: "rappel-e1", beat: 6, scene: "bilan", sujet: "l’ATP rapporté par la fermentation lactique et par la respiration",
  set: BI({ vis: 3, nm: 3, rep: 0, ng: 0, tit: "Deux voies à partir du glucose", sub: "vues dans la leçon sur la respiration et la fermentation" }),
  text: ["La phosphocréatine s’épuise vite. Deux autres voies refont l’ATP à partir du glucose : tu les as vues dans la leçon sur la respiration et la fermentation.", { t: "Combien d’ATP rapporte chacune, par glucose ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ng: 1 }, d: 900 }], apres: { html: "La respiration rapporte plus d’ATP par glucose. Ce glucose vient du sang, ou de la réserve du muscle : le [[glycogene|glycogène]]." }, ...VF([
    [`${ATP_GLUCOSE.fermentation} ATP en fermentation lactique, ${ATP_GLUCOSE.respiration} en respiration`, true, `Oui : la fermentation lactique rapporte ${ATP_GLUCOSE.fermentation} ATP par glucose, la respiration ${ATP_GLUCOSE.respiration}.`],
    [`${ATP_GLUCOSE.respiration} ATP dans les deux cas, seule la vitesse change`, false, `Tu as confondu rendement et vitesse. Les deux voies ne rapportent pas autant : ${ATP_GLUCOSE.fermentation} ATP pour la fermentation lactique, ${ATP_GLUCOSE.respiration} pour la respiration.`, "Les deux voies dégradent-elles le glucose aussi complètement l’une que l’autre ?"],
    [`${ATP_GLUCOSE.fermentation} ATP en respiration, ${ATP_GLUCOSE.respiration} en fermentation lactique`, false, `Tu as inversé les deux voies. La respiration oxyde complètement le glucose et rapporte le plus : ${ATP_GLUCOSE.respiration} ATP ; la fermentation lactique, ${ATP_GLUCOSE.fermentation}.`, "Quelle voie va jusqu’à l’oxydation complète du glucose ?"]]) } },
{ cle: "trente-secondes", beat: 6, scene: "voies", sujet: "les voies de régénération de l’ATP pendant un effort maximal de 30 s",
  set: VO({ zones: 0, voie: 0, cur: 0, m15: 0, m75: 0, zone: "", ic: "", tit: "La durée d’un effort", sub: "" }),
  text: ["Un effort maximal de 30 s : on donne tout, du début à la fin.", { t: "Sur l’ensemble de cet effort, d’où vient l’ATP refait ?", fort: true }],
  pari: { label: "Parie", reveal: [{ p: { cur: 30 }, d: 900 }, { p: { zones: 1, zone: "moyen" }, d: 900 }, { p: { m75: 1 }, d: 900 }],
    apres: { html: `Les trois voies travaillent ensemble dès le début de l’effort ; leurs parts changent avec le type d’effort. Sur l’ensemble d’un effort maximal de 30 s, les voies anaérobies fournissent la plus grande part de l’ATP. <em>Pour aller plus loin : les deux parts ne s’égalisent que pour un effort maximal d’environ ${T_EGAL}\u00A0s.</em>` },
    ...BET([
    ["surtout des voies anaérobies ; la respiration y participe déjà", "Tu avais vu juste : sur l’ensemble de cet effort, la phosphocréatine et la fermentation lactique fournissent la plus grande part, et la respiration travaille déjà.", 1],
    ["seulement des voies anaérobies ; la respiration n’a pas commencé", "Tu as pensé que les voies se relaient : l’une s’arrête, l’autre commence. Or la respiration travaille dès le début ; sur cet effort, elle fournit seulement la plus petite part."],
    ["surtout de la voie aérobie ; elle domine dès le début", "Tu as pensé que la voie qui rapporte le plus d’ATP par glucose en fournit aussi le plus vite. Sur l’ensemble de cet effort, les voies anaérobies en fournissent la plus grande part."]]) } },
{ cle: "type-effort", beat: 6, scene: "voies", sujet: "la voie qui domine dans un effort bref et intense",
  set: VO({ zones: 1, voie: 0, cur: 0, m15: 0, m75: 0, zone: "", ic: "", tit: "Trois types d’effort", sub: "la durée de l’effort, en échelle logarithmique" }),
  text: ["Un saut en hauteur : l’effort dure un instant.", { t: "Quelle voie régénère surtout l’ATP ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ic: "bref" }, d: 800 }, { p: { voie: 1 }, d: 900 }], apres: { html: "Le type d’effort (bref et intense, ou modéré et prolongé) choisit la voie qui domine." }, ...VF([
    ["la phosphocréatine, car aucune autre voie n’est aussi rapide", true, "Oui : sur un effort bref et intense, la phosphocréatine refait l’ATP la première, sans dioxygène."],
    ["la fermentation lactique, car elle se passe de dioxygène", false, "Tu as oublié la phosphocréatine. La fermentation se passe de dioxygène, mais elle refait l’ATP moins vite : sur un effort bref c’est la phosphocréatine qui domine.", "Quelle voie refait l’ATP le plus vite, et domine donc quand l’effort ne dure qu’un instant ?"],
    ["la respiration, car elle rapporte le plus d’ATP par glucose", false, "Tu as retenu le rendement et non la vitesse. La respiration rapporte le plus d’ATP, mais elle refait l’ATP plus lentement : sur un effort bref, la phosphocréatine domine.", "Sur un effort de quelques secondes, compte-t-il l’ATP rapporté en tout, ou la vitesse à laquelle l’ATP est refait ?"]]) } },
{ cle: "recuperation", beat: 6, scene: "reserves", sujet: "à quoi sert le dioxygène consommé après un effort",
  set: RE({ jeu: "recup", r1: 0, r2: 0, tit: "Après l’effort", sub: "un muscle après l’effort" }),
  text: ["Après un sprint, on respire fort encore un moment.", { t: "À quoi sert ce O₂ ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { r1: 1 }, d: 2200 }, { p: { r2: 1 }, d: 1200 }], apres: { html: "Après l’effort, la respiration reconstitue les réserves." }, ...VF([
    ["à reconstituer les réserves du muscle", true, "Oui : la phosphocréatine consommée pendant l’effort remonte, et elle ne remonte qu’avec du dioxygène."],
    ["à refroidir le muscle échauffé", false, "Tu as pris la respiration pour un moyen de refroidir. Le O₂ consommé après l’effort sert à reconstituer les réserves du muscle.", "À quoi sert le O₂ consommé par une cellule : à la refroidir ou à refaire de l’ATP et ses réserves ?"],
    ["à faire contracter de nouveau le muscle", false, "Tu as lié la consommation de O₂ au mouvement seul. Après l’effort le muscle ne se contracte plus : il consomme encore du O₂ pour reconstituer ses réserves.", "Le muscle se contracte-t-il encore après l’effort ? Qu’a-t-il épuisé pendant l’effort ?"]]) } },
{ cle: "schema-bilan", beat: 6, scene: "bilan", etats: [{ p: { nm: 6 } }], set: BI({ vis: 6, nm: 0, rep: 1, ng: 0, tit: "Le schéma de synthèse, partie muscle", sub: "six repères à légender" }), ctl: "bilan", need: () => S.sch.bilan >= LEG_BILAN.length, needLabel: "Place les légendes", sujet: "le schéma de synthèse de l’énergie du muscle",
  text: ["Au bac, on demande le schéma de synthèse de l’énergie dans la cellule.", "Pour chaque repère, du 1 au 6, choisis sa légende."] },

/* ===== 7. deux types de fibres ===== */
{ cle: "rouge-pale", beat: 7, scene: "myo", sujet: "lequel, du muscle rouge ou du muscle pâle, se fatigue le premier",
  set: MY({ jeu: "fatigue", fat: 0, tit: "Deux muscles, des stimulations répétées", sub: "même stimulation, même cadence" }),
  text: ["Certains muscles sont rouges, d’autres plus pâles.", "On les stimule de la même façon, par des secousses répétées.", { t: "Lequel se fatigue le premier ?", fort: true }],
  pari: { label: "Ton pari", reveal: [{ p: { fat: 1 }, d: 3400 }], apres: { html: "Rouges : fibres de type I ; pâles : fibres de type II. La couleur vient de la [[myoglobine]]." },
    ...BET([
    ["le muscle rouge", "Tu as pensé que le muscle le plus coloré est le plus fragile. C’est le muscle pâle qui se fatigue le premier : sa tension décroît vite."],
    ["le muscle pâle", "Tu avais vu juste : la tension du muscle pâle décroît vite, celle du muscle rouge se maintient.", 1],
    ["les deux en même temps", "Tu as pensé que deux muscles se fatiguent pareil. Le muscle pâle se fatigue bien plus vite : sa tension décroît vite, celle du rouge se maintient."]]) } },
{ cle: "fibres-tableau", beat: 7, scene: "table", sujet: "la voie qui domine dans chaque type de fibre",
  set: TA({ mode: "fibres", v: 2, vf: 0, tit: "Les deux types de fibres", sub: "plus il y a de « + », plus la valeur est élevée" }),
  text: ["Les muscles rouges et pâles diffèrent par leurs fibres : de type I, de type II.", "La LDH est l’enzyme qui transforme le pyruvate en lactate.", { t: "Quelle voie domine dans chaque type ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Les enzymes du cycle de Krebs sont le signe de la respiration cellulaire ; la LDH, celui de la fermentation lactique." }, ...VF([
    ["type I : respiration ; type II : fermentation lactique", true, "Oui : les fibres de type I sont riches en mitochondries et en enzymes du cycle de Krebs ; les fibres de type II, en LDH."],
    ["type I : fermentation ; type II : respiration", false, "Tu as lu la LDH comme la marque de la respiration. La LDH est une enzyme de la fermentation lactique : elle est élevée dans le type II, qui fermente.", "La LDH intervient dans quelle voie : celle qui forme du lactate, ou le cycle de Krebs ?"],
    ["type I : respiration ; type II : respiration, plus lente", false, "Tu as lu « + » comme une lenteur. Dans le type II, les enzymes du cycle de Krebs n’ont qu’un « + » : la respiration n’y domine pas.", "Que dit la ligne des enzymes du cycle de Krebs pour le type II : beaucoup, ou peu ?"]]) } },
{ cle: "type-ii", beat: 7, scene: "table", sujet: "ce que les fibres de type II disent de l’endurance d’un muscle",
  set: TA({ mode: "fibres", v: 2, vf: 0, tit: "Les deux types de fibres", sub: "plus il y a de « + », plus la valeur est élevée" }),
  text: ["Un muscle est riche en fibres de type II.", { t: "Que dire de ce muscle pour un marathon ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vf: 1 }, d: 1500 }], apres: { html: "Rapides, mais vite fatiguées : faites pour les efforts brefs et intenses." }, ...VF([
    ["il est mal adapté, car la fermentation domine dans ses fibres", true, "Oui : la fermentation domine dans les fibres de type II, qui s’épuisent vite : un effort prolongé leur convient mal."],
    ["il est mal adapté, car ses fibres sont trop faibles", false, "Tu as pris « type II » pour « faible ». Ces fibres se contractent vite ; ce qui limite l’endurance, c’est leur fatigue rapide.", "Une fibre peu endurante est-elle forcément une fibre faible ?"],
    ["il est bien adapté, car ses fibres se contractent vite", false, "Tu as pris la vitesse de contraction pour de l’endurance. Ces fibres se contractent vite, mais la fermentation y domine : elles s’épuisent vite.", "Se contracter vite, est-ce pouvoir tenir longtemps ?"]]) } },

/* ===== 8. au bac : trois sujets cités mot pour mot ===== */
{ cle: "bac-q1", beat: 8, scene: "table", cadreToile: [30, 30, 940, 300], sujet: "dégager des conditions, et les justifier par un document",
  set: TA({ mode: "bac20", v: 1, vf: 1, tit: "Document 1", sub: "" }),
  text: ["Un vrai sujet, mot pour mot. Dans les trois milieux, les myofibrilles sont d’abord relâchées.", { t: "Quelle copie a tous les points ?", fort: true }],
  html: () => CITE(`${S20}, question 1.`, "NB : - Salyrgan : une substance qui bloque l’hydrolyse de l’ATP.", "- EGTA : un chélateur qui fixe les ions Ca⁺⁺ et inhibe leur action.", "1. En se basant sur le document 1, <b>dégager</b> les conditions nécessaires à la contraction musculaire. <b>Justifier</b> votre réponse. (1.5 pt)"),
  pari: { label: "Réponds", apres: { html: "Le corrigé officiel : 0,25 point pour chaque condition, 0,5 point pour chaque justification. Une condition sans son milieu perd les deux tiers des points." }, ...VF([
    ["le Ca⁺⁺ : sans son action (3), rien. Un ATP hydrolysé : s’il ne l’est pas (2), rien", true, "Oui : deux conditions, et pour chacune le milieu où elle manque."],
    ["le Ca⁺⁺ et la présence d’ATP : quand les deux sont là (1), il y a contraction", false, "Tu as retenu la présence de l’ATP. Le milieu 2 en contient aussi, et rien ne se passe : ce qui manque, c’est son hydrolyse.", "Le milieu 2 contient-il de l’ATP ? Que lui manque-t-il alors ?"],
    ["le Ca⁺⁺ seulement : sans son action (3), il n’y a pas de contraction", false, "Tu as lu un seul des deux milieux bloqués. Le milieu 2 donne la seconde condition : l’hydrolyse de l’ATP.", "Combien de milieux restent sans contraction, et que manque-t-il dans chacun ?"]]) } },
{ cle: "bac-redige", beat: 8, scene: "labo", cadreToile: [0, 30, 1000, 440], set: LA({ ph: 1, ca: 1, bas: 1, tit: "Document 2", sub: "" }), sujet: "expliquer la courbe de tension, phase par phase",
  text: ["Le même sujet montre la courbe de ton énigme, en entier.", { t: "À toi de rédiger. Une phase à la fois : d’abord A, puis C.", fort: true }],
  html: () => CITE(`${S20}, question 3. Le document 3 du sujet est le cycle que tu as rangé.`, "3. En se basant sur les documents 2 et 3, <b>expliquer</b> l’évolution de la tension de la fibre musculaire observée dans le document 2 au cours de la phase de contraction (Phase A) et au cours de la phase de relâchement (Phase C). (2pts)"),
  redige: { sur: 2, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Phase A : le Ca⁺⁺ et l’ATP sont là. Raconte la machine dans l’ordre, du Ca⁺⁺ jusqu’à la tête qui se redresse.", "Phase C : lis les barres du haut. Qu’est-ce qui manque ? Et qu’est-ce qui est revenu ?"],
    lignes: [
      { t: "A : le Ca²⁺ se fixe sur la troponine, et la tropomyosine se déplace.", p: 0.25 },
      { t: "A : les sites de l’actine sont libérés, les têtes s’y accrochent : le complexe acto-myosine se forme.", p: 0.25 },
      { t: "A : l’ADP et le Pi sont libérés.", p: 0.25 },
      { t: "A : les têtes pivotent, les filaments glissent : la fibre se contracte.", p: 0.25 },
      { t: "A : un ATP se fixe, et la tête se sépare de l’actine.", p: 0.25 },
      { t: "A : l’ATP est hydrolysé, la tête se redresse, et le cycle recommence.", p: 0.25 },
      { t: "C : sans Ca²⁺, le complexe acto-myosine ne se forme pas.", p: 0.25 },
      { t: "C : la fibre se relâche, bien que l’ATP soit présent.", p: 0.25 }],
    note: "Le partage des points est celui du corrigé officiel : 0,25 × 6 pour la phase A, 0,25 × 2 pour la phase C." } },
{ cle: "bac-p1", beat: 8, scene: "cycle", sujet: "associer chaque action à son effet dans le muscle",
  set: CY({ k: 0, ca: 0, atp: 1, hyd: 1, arr: 0, lab: 0, tit: "Restitution des connaissances", sub: "relier chaque action à son effet" }),
  text: ["Dans ce sujet, un effet reste seul : cinq lettres pour quatre numéros.", { t: "Quels sont tes quatre couples ?", fort: true }],
  html: () => CITE(`${S24}. Un point, 0,25 par couple.`, "<b>Recopier</b> sur votre feuille de rédaction les couples (1,…) ; (2,…) ; (3,…) ; (4,…) et <b>adresser</b> à chaque numéro de l’ensemble 1 la lettre correspondante dans l’ensemble 2. (1 pt)")
    + `<div class="mu-app"><div><b>Ensemble 1 : Action</b><ol><li>Fixation des ions Ca²⁺ sur la troponine.</li><li>Hydrolyse de l’ATP.</li><li>Fixation de l’ATP sur les têtes de myosine.</li><li>Hydrolyse de la phosphocréatine.</li></ol></div><div><b>Ensemble 2 : Effet dans le muscle</b><ul><li>Libération de l’énergie nécessaire à la rotation des têtes de myosine.</li><li>Régénération rapide de l’ATP dans le muscle.</li><li>Retour des ions Ca²⁺ vers le réticulum sarcoplasmique.</li><li>Libération des sites de fixation des têtes de myosine.</li><li>Séparation des myofilaments de myosine des myofilaments d’actine.</li></ul></div></div>`,
  pari: { label: "Tes couples ?", apres: { html: "L’effet (c) reste seul : le retour du Ca²⁺ dans le réticulum est ce qui permet le relâchement." }, ...VF([
    ["(1, d) ; (2, a) ; (3, e) ; (4, b)", true, "Oui : le Ca²⁺ libère les sites, l’hydrolyse de l’ATP donne l’énergie, sa fixation sépare les filaments, la phosphocréatine refait l’ATP."],
    ["(1, a) ; (2, d) ; (3, e) ; (4, b)", false, "Tu as échangé le Ca²⁺ et l’ATP. Le Ca²⁺ n’apporte pas d’énergie : il libère les sites. L’énergie vient de l’hydrolyse de l’ATP.", "Lequel apporte de l’énergie : le Ca²⁺, ou l’hydrolyse de l’ATP ?"],
    ["(1, d) ; (2, e) ; (3, b) ; (4, a)", false, "Tu as pris la phosphocréatine pour ce qui fait tourner les têtes. Elle refait l’ATP ; c’est l’hydrolyse de l’ATP qui donne l’énergie, et sa fixation qui sépare les filaments.", "Que refait la phosphocréatine ? Et quel temps du cycle sépare la tête de l’actine ?"]]) } },
{ cle: "bac2-q1", beat: 8, scene: "table", cadreToile: [30, 30, 940, 466], sujet: "comparer, puis déduire une voie à partir d’un tableau",
  set: TA({ mode: "bac26", v: 2, vf: 1, tit: "Document 1", sub: "" }),
  text: ["Le sujet de 2026. Trois élèves ont comparé, puis déduit.", { t: "Quelle déduction s’appuie sur la bonne ligne du tableau ?", fort: true }],
  html: () => CITE(`${S26}, question 1.`, "*<b>SDH</b> et <b>MDH</b> : Enzymes du cycle de Krebs. *<b>LDH</b> : Enzyme catalysant la transformation du pyruvate en lactate.", "1. En vous basant sur les données du document 1, <b>comparez</b> les caractéristiques des deux types de fibres, et <b>déduisez</b> la voie métabolique dominante pour chaque type de fibre. (1 pt)"),
  pari: { label: "Réponds", apres: { html: "Une bonne copie compare d’abord, ligne à ligne, puis déduit une voie par type : 0,5 point pour chaque partie, dit le corrigé officiel." }, ...VF([
    ["type I : aérobie, car riche en enzymes de Krebs ; type II : anaérobie, car riche en LDH", true, "Oui : la ligne déduit une voie par type et la justifie par une donnée du tableau."],
    ["type I : aérobie, car riche en mitochondries ; type II : aérobie, car il produit de l’énergie", false, "Le type I est juste. Mais les deux voies produisent de l’énergie : cette ligne ne dit pas laquelle domine dans le type II. Sa richesse en LDH, si.", "Quelle enzyme est élevée dans le type II, et de quelle voie est-elle ?"],
    ["type I : aérobie, car il se contracte lentement ; type II : anaérobie, car il est rapide", false, "Les voies sont justes, mais pas la preuve. La vitesse de contraction ne montre pas une voie ; les enzymes, si.", "Quelle ligne du tableau parle d’une voie : la vitesse, ou les enzymes ?"]]) } },
{ cle: "bac2-q2", beat: 8, scene: "coupes", sujet: "montrer qu’un muscle n’est pas adapté à un effort",
  set: { v: 1, tit: "Document 2", sub: "coupes transversales au niveau du muscle" },
  text: ["Deux gestes dans la même question : comparer, puis montrer.", { t: "Quelle copie fait les deux ?", fort: true }],
  html: () => CITE(`${S26}, question 2.`, "2. En vous basant sur le document 2 et les données précédentes, <b>comparez</b> l’abondance des deux types de fibres musculaires chez le jeune athlète par rapport au marathonien, puis <b>montrez</b> que les muscles du jeune athlète ne sont pas adaptés à la pratique des sports de longue durée. (0.5 pt)"),
  pari: { label: "Réponds", apres: { html: "0,25 point pour la comparaison, 0,25 pour le lien avec la voie dominante et l’effort, dit le corrigé officiel." }, ...VF([
    ["chez l’athlète, le type II domine : voie anaérobie, vite fatiguée ; chez le marathonien, c’est le type I", true, "Oui : la comparaison d’abord, puis le lien entre le type de fibre, sa voie et l’effort."],
    ["chez l’athlète, le type I domine : voie aérobie, lente à démarrer ; chez le marathonien, c’est le type II", false, "Tu as inversé les deux types en lisant la légende. Chez le jeune athlète, c’est le type II qui couvre la plus grande part de la coupe.", "Dans la légende, quelle teinte est le type II ? Sur quelle coupe domine-t-elle ?"],
    ["chez l’athlète, le type II domine : des fibres trop faibles ; chez le marathonien, c’est le type I", false, "Tu as pris « type II » pour « faible ». Ces fibres sont rapides ; c’est leur fatigue rapide qui les rend mal adaptées à un effort long.", "Que dit le document 1 du type II : peu de force, ou peu de résistance à la fatigue ?"]]) } },

/* ===== 9. bilan ===== */
{ cle: "metier", beat: 9, scene: "metier", set: { n: 0 }, seq: [{ p: { n: 1 }, d: 1100, w: 300 }], sujet: "et après le bac",
  text: ["Et après le bac ? Ton pouce envoyait un message au muscle. À l’hôpital, on peut écouter ce message.", "Au CHU Hassan II de Fès, des médecins posent de fines aiguilles dans un muscle et lisent ses signaux électriques : c’est l’électromyogramme. Il aide à savoir si une faiblesse vient du muscle ou du nerf."],
  html: () => '<p class="small">D’après une thèse de médecine de Fès, n° 008/22 (2022), sur les maladies neuromusculaires d’origine génétique.</p>' },
{ cle: "fin", beat: 9, scene: "end", set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3600, w: 300 }], sujet: "le bilan",
  text: ["Tu as commandé un muscle, puis tu as cherché, étage par étage, la tête de myosine qui le fait tirer."], html: () => finHTML() },

];
// le besoin et les états de chaque geste : tout ce que l'élève peut atteindre est déclaré
STEPS.forEach((st) => {
  if (st.ctl === "pouce") {
    const D = st.defi, P = PAIRE[D];
    st.need = () => (D === "poids" ? S.mach : S.paire[D] != null);
    st.etats = D === "poids" ? [{ p: { ts: stimulations(5, 3), T: 3 } }, { p: { ts: stimulations(16, 5), T: 5 } }] : [{ p: { ts: [T0], T: 0.9 } }, { p: { ts: [T0, T0 + P], T: T0 + P + REPOS_MYO, ...(D === "fusion" ? { pred: 1, p0: T0 } : {}) } }];
  }
  if (st.ctl === "trace") st.need = () => !!S.trace;
  if (st.ctl === "descend") { st.need = () => S.z >= st.geste.vers - 1e-6; st.etats = [1, 2, 2.5, 3, 4].map((z) => ({ p: { z } })); }
  if (st.ctl === "machine") { st.need = () => crans(S.m) >= BUT_CRANS; st.etats = [{ p: { k: 2, ca: 1 } }, { p: { k: 3, ca: 1, arr: 1, n: 1 } }, { p: { k: 2, ca: 1, n: BUT_CRANS - 1 } }]; }
});

/* ---------- les parties ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Le nerf, c’est toi", court: "Nerf" }, { name: "Descendre", court: "Descendre" }, { name: "Glisser", court: "Glisser" },
  { name: "La machine", court: "Machine" }, { name: "Retour à l’énigme", court: "Retour" }, { name: "Refaire l’ATP", court: "ATP" }, { name: "Deux types de fibres", court: "Fibres" },
  { name: "Au bac", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];

/* ---------- les mots ---------- */
const mots = {
  myogramme: { t: "myogramme", d: "L’enregistrement de la tension d’un muscle au cours du temps, quand on le stimule." },
  atp: { t: "ATP", d: "Une petite molécule présente dans toutes les cellules vivantes. Tu l’as rencontrée dans la leçon sur la respiration." },
  secousse: { t: "secousse musculaire", d: "La réponse d’un muscle à une seule stimulation : une latence, une contraction, un relâchement." },
  myographe: { t: "myographe", d: "L’appareil qui stimule un muscle et enregistre sa tension. La courbe qu’il trace est un myogramme." },
  reticulum: { t: "réticulum sarcoplasmique", d: "Un réseau de la cellule musculaire qui stocke les ions Ca²⁺ et les libère quand le muscle est excité." },
  myofibrille: { t: "myofibrille", d: "Un cylindre très fin, qui parcourt la fibre dans sa longueur. Elle est faite d’une suite de sarcomères, d’où l’aspect strié de la fibre." },
  sarcomere: { t: "sarcomère", d: "L’unité de la myofibrille, entre deux stries Z. Il contient les filaments d’actine et de myosine." },
  glissement: { t: "glissement des filaments", d: "Les filaments d’actine glissent le long des filaments de myosine, sans changer de longueur : le sarcomère raccourcit. L’idée a été proposée en 1954 par deux équipes, A. Huxley et Niedergerke d’une part, H. Huxley et Hanson d’autre part." },
  phosphocreatine: { t: "phosphocréatine", d: "Une réserve du muscle : elle donne un phosphate à l’ADP et refait ainsi de l’ATP, sans dioxygène." },
  glycogene: { t: "glycogène", d: "La réserve de glucose du muscle et du foie : une très longue molécule faite de glucoses attachés. Au repos, la cellule en fabrique ; pendant l’effort, elle le découpe pour récupérer du glucose. Chaque sens a son enzyme : si l’une manque, la réserve ne se fait pas, ou ne sert plus." },
  myoglobine: { t: "myoglobine", d: "Une protéine du muscle qui fixe le dioxygène, et qui donne au muscle sa couleur rouge. Pour aller plus loin : les fibres de type I en sont riches." },
};

/* ---------- la fin : une ligne de résultat, les paris, les exercices, le détail replié ---------- */
const FIN = [
  ["les filaments glissent, ils ne raccourcissent pas", "A garde sa longueur ; I et H raccourcissent"],
  ["le Ca²⁺ libère les sites, l’ATP décroche, son hydrolyse réarme", "sans ATP, les têtes restent accrochées"],
  ["secousse, tétanos imparfait, tétanos parfait", "la fusion vient de la fréquence"],
  ["trois voies refont l’ATP, ensemble", "le type d’effort choisit celle qui domine"],
  ["type I : aérobie ; type II : anaérobie", "la proportion des deux dit l’effort adapté"],
];
function finHTML() {
  const P = [
    ["bande-constante", "les filaments pris pour des ressorts", "l’exercice « Mesurer un sarcomère »"],
    ["sans-hydrolyse", "la fixation et l’hydrolyse de l’ATP confondues", "l’exercice « Les conditions de la contraction »"],
    ["calcium", "le rôle du Ca²⁺ et celui de l’ATP confondus", "l’exercice « Le mécanisme de la contraction »"],
    ["tetanos", "l’ondulation prise pour de la fatigue", "l’exercice « Lire un myogramme »"],
    ["chaleur", "la chaleur prise pour un frottement", "l’exercice « Chaleur et consommation d’un muscle »"],
    ["trente-secondes", "les voies prises pour un relais", "l’exercice « Les voies de régénération de l’ATP »"],
    ["type-ii", "les fibres de type II prises pour des fibres faibles", "l’exercice « Les deux types de fibres »"],
  ];
  // un pari n'a pas de propriété `ok` (il n'est jamais noté) : ctx.juste y rendrait toujours faux ; on compare le choix à la bonne prévision
  const PREVU = { "bande-constante": 0, "trente-secondes": 0 };
  const res = P.map(([k]) => (k in PREVU ? (ctx.rep(k) == null ? null : ctx.rep(k) === PREVU[k]) : ctx.juste(k)));
  const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${P[i][1]}</li>`).join("");
  const { phrase } = ctx.bilan();
  const r = (k) => ctx.rep(k), paris = [];
  if (r("rigidite") != null) paris.push(r("rigidite") === 1 ? "tu avais vu la fibre sans ATP rester raide" : "la fibre qui reste raide sans ATP t’a surpris");
  if (r("bande-constante") != null) paris.push(r("bande-constante") === 0 ? "tu avais vu que la bande sombre garde sa longueur" : "la bande sombre qui garde sa longueur t’a surpris");
  if (r("poing") != null) paris.push(r("poing") === 2 ? "tu avais dit dès le début que l’ATP sert à serrer et à relâcher" : "au début, tu ne donnais à l’ATP qu’un seul rôle");
  if (r("stock-atp") != null) paris.push(r("stock-atp") === 1 ? "tu avais vu l’ATP rester presque constant" : "l’ATP presque constant t’a surpris");
  const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
  const plan = res.map((ok, i) => (ok === false ? `Le piège « ${P[i][1]} » : ${P[i][2]}.` : null)).filter(Boolean).map((x) => `<li>${x}</li>`).join("");
  const exos = P.map(([, piege, ex]) => `${piege} : ${ex}`);
  const suite = ["ce que tu as fait ici couvre les capacités du programme sur le muscle strié squelettique"];
  return ty(`<p class="mu-res">${ligne}</p><a class="lien-exos" href="/pilote/muscle/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    + `${plan ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${plan}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Piège par piège</div><ol>${exos.map((x) => `<li>${x}</li>`).join("")}</ol></div>`
    + `<div class="next"><div class="pari-k">La suite</div><ol>${suite.map((x) => `<li>${x}</li>`).join("")}</ol></div></details>`);
}

/* ---------- scènes ---------- */
scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O, FIN);
scenesD(ctx, O);
// les trois tracés de `tetanos` sont ceux de l’élève
Object.defineProperty(scenes.myo, "mien", { get: mesTraces });

/* ---------- contrôles par étape ---------- */
S.sch = { sarc: 0, myof: 0, bilan: 0, ordre: 0 }; S.ko = { sarc: new Set(), myof: new Set(), bilan: new Set(), ordre: new Set() };
S.dg = { c: 0, max: 0, fini: false }; vide();
const resetS = () => { S.sch = { sarc: 0, myof: 0, bilan: 0, ordre: 0 }; S.ko = { sarc: new Set(), myof: new Set(), bilan: new Set(), ordre: new Set() }; S.dg = { c: 0, max: 0, fini: false }; vide(); poserTrace(null); };
// les manipulations « légender » et « ranger » : un repère à la fois, l'élève choisit sa légende ; une légende fausse reçoit un indice et se grise
function repere(id, scene, LEG, { ordre = false, fini, prop = "pl" }) {
  const items = () => (ordre ? ORDRE_AFFICHE.map((i) => LEG[i]) : [...LEG].sort((a, b) => a.t.localeCompare(b.t, "fr")));
  return {
    html: () => `<div class="ctl mu-ctl"><div class="mu-chips" role="group" aria-label="${ordre ? "Les quatre temps" : "Les légendes"}">${items().map((l) => `<button type="button" class="ctl-btn mu-chip" data-leg="${esc(l.t)}">${ty(l.t)}</button>`).join("")}</div></div><p class="ctl-note" id="${id}-fb" aria-live="polite"></p>`,
    init() {
      const sc = scenes[scene];
      const sync = (msg) => {
        const n = S.sch[id], f = n >= LEG.length;
        sc.p[prop] = n; sc.render();
        root.querySelectorAll("[data-leg]").forEach((b) => { const t = b.dataset.leg, place = LEG.findIndex((l) => l.t === t) < n; b.disabled = f || place || S.ko[id].has(t); b.classList.toggle("mu-place", place); });
        $(`#${id}-fb`).innerHTML = ty((msg ? msg + "<br>" : "") + (f ? fini : `${ordre ? "Temps" : "Repère"} ${n + 1} sur ${LEG.length} : ${ordre ? (n ? "lequel vient ensuite ?" : "lequel vient en premier ?") : "quelle légende ?"}`));
      };
      root.querySelectorAll("[data-leg]").forEach((b) => b.addEventListener("click", () => {
        const n = S.sch[id]; if (n >= LEG.length) return;
        const t = b.dataset.leg, R = LEG[n];
        if (t === R.t) { S.sch[id] = n + 1; S.ko[id] = new Set(); sync(`<b>${n + 1}. ${R.t}</b> : juste.`); if (S.sch[id] >= LEG.length && id === "ordre") rejouer(); ctx.majNav(); ctx.memoriser(); ctx.voir($(`#${id}-fb`)); }
        else { S.ko[id].add(t); sync(`Pas « ${t} » pour ${ordre ? "le temps" : "le repère"} ${n + 1}. Indice : ${R.i}`); ctx.voir($(`#${id}-fb`)); }
      }));
      sync("");
    },
  };
}
// le cycle rejoué dans l'ordre, une fois les quatre temps rangés (k de 0 à 4, l'ATP qui arrive entre le pivot et la fixation)
async function rejouer() {
  const sc = scenes.cycle, vivant = () => ctx.etape() && ctx.etape().cle === "cycle-ordre";
  const pas = [[{ k: 2 }, 2200], [{ arr: 1 }, 1100], [{ k: 3 }, 1700], [{ k: 4 }, 1700]];
  sc.p.k = 0; sc.p.arr = 0; sc.render();
  for (const [p, d] of pas) { if (!vivant()) return; await ctx.tween(sc, p, d); }
}
// reprendre la scène où l'étape l'a laissée, sans perdre ce que l'élève tient
const prendre = (sc, garde) => { const g = {}; garde.forEach((k) => { g[k] = sc.p[k]; }); ctx.stop(); Object.assign(sc.p, ctx.etape().pre, g); };
const suivant = () => { const n = $("#next"); if (n && !n.disabled) n.focus({ preventScroll: true }); };
const bosse = (c, h, l) => (u) => h * Math.exp(-(((u - c) / l) ** 2));
const FORMES = [["Deux bosses égales", (u) => bosse(0.18, 0.53, 0.09)(u) + bosse(0.6, 0.53, 0.1)(u)], ["La seconde plus haute", (u) => Math.max(bosse(0.18, 0.53, 0.11)(u), bosse(0.46, 0.76, 0.13)(u))], ["La seconde plus basse", (u) => Math.max(bosse(0.18, 0.53, 0.11)(u), bosse(0.46, 0.3, 0.12)(u))]];
const CTL = {
  sarc: repere("sarc", "sarcomere", LEG_SARC, { fini: "Les six repères sont légendés : c’est le schéma demandé au bac." }),
  myof: repere("myof", "cycle", LEG_MYOF, { fini: "Le filament fin : actine, tropomyosine, troponine. Le filament épais : des molécules de myosine, dont les têtes dépassent." }),
  bilan: repere("bilan", "bilan", LEG_BILAN, { prop: "nm", fini: "La partie muscle du schéma de synthèse est légendée." }),
  ordre: repere("ordre", "cycle", ORDRE, { ordre: true, fini: "C’est le schéma du mécanisme demandé au bac : un tour, un cran. Une tête accrochée à l’actine forme le <b>complexe acto-myosine</b>. L’ADP et le Pi la quittent quand elle pivote." }),
  // pouce : chaque appui est une stimulation ; le tracé défile tant que le muscle n'est pas revenu au repos
  pouce: {
    html: (st) => `<div class="ctl-btns tenir"><button type="button" class="ctl-btn alt" id="montre">Montre-moi</button><button type="button" class="ctl-btn" id="tenir"><span>Appuie</span></button></div><p class="ctl-note" id="tfb" aria-live="polite"></p>`,
    init(st) {
      const sc = scenes.nerf, b = $("#tenir"), mo = $("#montre"), fb = $("#tfb"), D = st.defi;
      let raf = 0, t = 0, T = 0, ts = [], bas = false, tBas = 0, prochain = 0, auto = null, der = "", court = false;
      const poids = D === "poids", dit = (h) => { if (h !== der) { der = h; fb.innerHTML = ctx.html(h); } };
      // ce que l'élève a déjà fait : le tracé revient, avec sa phrase
      const montrer = () => { sc.p.ts = ts.slice(); sc.p.T = T; const e = { ts: sc.p.ts, T, pred: sc.p.pred, p0: sc.p.p0 }; Object.assign(st.base, e); Object.assign(st.pre, e); sc.render(); };
      const FORME = { juste: "Ton dessin l’avait vu : la seconde bosse part de plus haut, et monte plus haut.", "haute-zero": "Tu avais vu la seconde bosse plus haute. Mais elle ne repart pas de zéro.", egales: "Tu avais dessiné deux bosses égales. La seconde monte plus haut.", "egales-zero": "Tu avais dessiné deux bosses égales. La seconde part de plus haut, et monte plus haut.", basse: "Tu avais dessiné une seconde bosse plus basse. Elle monte plus haut.", une: "Ton dessin ressemble à une seule bosse. Il y en a deux, et la seconde monte plus haut." };
      const gagne = () => (D === "nerf" ? "Deux bosses, deux [[secousse|secousses musculaires]]. L’appareil est un [[myographe]], et sa courbe, un [[myogramme]]."
        : D === "fusion" ? `${S.trace ? FORME[formeDeux(S.trace)] || "Compare avec ton dessin : la seconde bosse monte plus haut." : "La seconde bosse part de plus haut, et monte plus haut."} Les secousses s’additionnent.`
        : "Plus rien ne tremble : le poids tient, et la courbe est lisse.");
      const libelle = () => { b.firstElementChild.textContent = !poids ? "Appuie" : S.mach ? (bas ? "Relâche" : "Appuie encore") : S.tr ? "Garde le doigt posé" : "Appuie, vite"; };
      const attendu = () => (poids ? (S.tr ? court ? "Garde le doigt posé plus longtemps : la machine accélère encore." : "Il tremble encore. Garde maintenant le doigt posé : une machine appuie pour toi, de plus en plus vite." : "") : "");
      const appui = () => { if (!raf) { if (!(D === "nerf" && !st.need() && ts.length)) { ts = []; T = T0; } sc.p.pred = 0; } ts.push(T);   // premier défi : la courbe continue après une pause, pour l’élève qui attend
      if (!raf) { t = performance.now(); raf = requestAnimationFrame(pas); } };
      const seul = (i) => i < 0 || i + 1 >= ts.length || ts[i + 1] - ts[i] >= 1.3;                 // l'appui i et le suivant ne se mêlent pas
      const juger = () => {
        if (poids) {
          if (!S.tr) { const q = tremble(ts); if (q) { S.tr = q.map((x) => Math.round(x * 1000) / 1000); dit(attendu()); libelle(); ctx.memoriser(); } }
          else if (!S.mach && bas && T - tBas > 2 && regimeEntre(ts, T - 0.7, T) === "parfait") { S.mach = true; dit(gagne()); libelle(); ctx.memoriser(); ctx.majNav(); }
          return;
        }
        const n = ts.length, i = n - 2; if (i < 0 || S.paire[D] != null && sc.p.pred > 0.99) return;
        const g = ts[i + 1] - ts[i], bon = D === "nerf" ? "isolées" : "touche";
        if (lirePaire(g) === bon && T - ts[n - 1] > 1.25 && (D === "nerf" || seul(i - 1))) {
          const neuf = S.paire[D] == null; S.paire[D] = Math.round(g * 1000) / 1000;
          if (D === "fusion" && S.trace) { sc.p.p0 = ts[i]; sc.p.pred = 1; }
          dit(gagne()); if (neuf) { ctx.memoriser(); ctx.majNav(); }
        }
      };
      // un essai fini sans réussir : une phrase dit quoi changer
      const conseil = () => {
        if (st.need() || (poids && S.tr && !bas)) { if (poids && S.tr && !S.mach) dit(attendu()); return; }
        const n = ts.length, g = n > 1 ? ts[n - 1] - ts[n - 2] : 0;
        if (poids) dit(n < 5 ? "Le poids est retombé. Tapote sans t’arrêter, pendant trois secondes." : "Le poids est retombé. Continue plus longtemps, sans t’arrêter.");
        else if (n < 2) dit("Une bosse. Il en faut deux : appuie une seconde fois.");
        else if (n > 2 && D === "fusion" && !seul(n - 3)) dit("Trop d’appuis : deux suffisent.");
        else if (D === "nerf") dit("Tes bosses se mêlent. Attends que le poids soit redescendu avant le second appui.");
        else dit(lirePaire(g) === "une" ? "Trop serré : les deux bosses n’en font qu’une. Attends un peu plus." : lirePaire(g) === "loin" ? "Les deux bosses se touchent à peine. Appuie un peu plus tôt." : "La courbe est retombée à zéro. Appuie un peu plus tôt.");
      };
      const pas = (now) => {
        const dt = Math.min(64, Math.max(0, now - t)) / 1000; t = now; T += dt;
        if (auto) { while (auto.ts.length && auto.ts[0] <= T) { ts.push(auto.ts.shift()); } if (auto.tient && T >= auto.tient[0] && !bas) { bas = true; tBas = T; prochain = T; } if (auto.tient && T >= auto.tient[1]) { bas = false; auto.tient = null; } }
        // le doigt reste posé : la machine prend le relais (seulement une fois que le pouce a donné tout ce qu'il pouvait)
        if (poids && S.tr && bas && T - tBas > 0.3) { if (prochain < T - 0.3) prochain = T; while (prochain <= T) { ts.push(prochain); prochain += 1 / cadence(prochain - tBas); } }
        if (ts.length > 400) ts = ts.filter((x) => T - x < 9);
        juger();
        const repos = !bas && !(auto && auto.ts.length) && T - ts[ts.length - 1] > REPOS_MYO;
        if (repos) { cancelAnimationFrame(raf); raf = 0; if (auto) { auto = null; mo.removeAttribute("aria-disabled"); } montrer(); libelle(); conseil(); return; }
        sc.p.ts = ts; sc.p.T = T; sc.render();
        raf = requestAnimationFrame(pas);
      };
      const poser = () => { if (auto) return; if (!raf) prendre(sc, ["ts", "T"]); bas = true; appui(); tBas = T; prochain = T + 0.3; b.classList.add("tenu"); if (!st.need() && !raf) dit(attendu()); libelle(); };
      const lever = () => { if (auto || !bas) return; bas = false; court = !!(poids && S.tr && !S.mach && T - tBas > 0.3); b.classList.remove("tenu"); libelle(); };
      const EV = [["pointerdown", (e) => { if (e.button) return; e.preventDefault(); b.focus({ preventScroll: true }); try { b.setPointerCapture(e.pointerId); } catch { /* pointeur déjà parti */ } poser(); }], ["pointerup", lever], ["pointercancel", lever], ["blur", lever], ["contextmenu", (e) => e.preventDefault()],
        ["keydown", (e) => { if (e.key !== " " && e.key !== "Enter") return; e.preventDefault(); e.stopPropagation(); if (!e.repeat) poser(); }], ["keyup", (e) => { if (e.key !== " " && e.key !== "Enter") return; e.preventDefault(); e.stopPropagation(); lever(); }],
        ["click", (e) => { if (e.detail === 0 && !bas) { poser(); lever(); } }]];      // un clic sans pointeur ni touche : un lecteur d'écran
      EV.forEach(([n, f]) => b.addEventListener(n, f));
      // la même chose sans le geste : un muscle stimulé tout seul
      mo.addEventListener("click", () => {
        if (auto) return; cancelAnimationFrame(raf); raf = 0; bas = false; prendre(sc, ["ts", "T"]); sc.p.pred = 0; ts = []; T = T0;
        const vite = stimulations(5.5, 3.2), A = poids ? { ts: S.tr ? [] : vite, tient: S.tr ? [T0, 4.6] : [3.3, 7.8] } : { ts: [T0, T0 + PAIRE[D]] };
        if (poids && S.tr) ts.push(T0);
        if (RM && RM.matches) { if (poids) { S.tr = S.tr || tremble(vite); ts = stimulations(16, 5); T = 5; S.mach = true; } else { ts = A.ts; T = T0 + PAIRE[D] + REPOS_MYO; S.paire[D] = PAIRE[D]; if (D === "fusion" && S.trace) { sc.p.p0 = T0; sc.p.pred = 1; } } montrer(); dit(gagne()); libelle(); ctx.memoriser(); ctx.majNav(); return; }
        auto = A; mo.setAttribute("aria-disabled", "true"); t = performance.now(); raf = requestAnimationFrame(pas);
      });
      if (st.need()) {
        if (poids) { ts = stimulations(16, 5); T = 5; } else { ts = [T0, T0 + S.paire[D]]; T = ts[1] + REPOS_MYO; if (D === "fusion" && S.trace) { sc.p.p0 = T0; sc.p.pred = 1; } }
        montrer(); dit(gagne());
      } else { sc.p.pred = 0; montrer(); dit(attendu()); }
      libelle();
      geste = { stop() { cancelAnimationFrame(raf); raf = 0; auto = null; EV.forEach(([n, f]) => b.removeEventListener(n, f)); } };
    },
  },
  // tracer au doigt la courbe attendue ; des formes toutes prêtes pour qui ne trace pas
  trace: {
    html: () => `<p class="ctl-note" id="trfb" aria-live="polite">Ou choisis une forme :</p><div class="ctl-btns formes">${FORMES.map(([n], i) => `<button type="button" class="ctl-btn alt" data-f="${i}">${n}</button>`).join("")}<button type="button" class="ctl-btn alt efface" id="efface" hidden disabled>Effacer</button></div>`,
    init(st) {
      const sc = scenes.myo, z = sc.zone, fb = $("#trfb"), ef = $("#efface"), fs = [...root.querySelectorAll("[data-f]")], FAIT = "C’est ta courbe. Tu peux la retracer, ou passer à la suite.";
      const ranger = () => fs.forEach((b) => { b.hidden = b.disabled = !!S.trace; });
      z.style.pointerEvents = "all";
      const Tr = traceur({
        zone: z, depart: 0, vers: (e) => versDeux(ctx.svgPt(e)),
        surTrace(v, c) { ctx.stop(); fb.textContent = ""; Object.assign(sc.p, st.pre); sc.vals = v; ef.hidden = ef.disabled = c < 0.05; if (c < 0.97) S.trace = null; sc.render(); },
        surFin(v, c) {
          const der = v.reduce((a, x, i) => (x != null ? i : a), 0), deb = v.findIndex((x, i) => i > 0 && x != null);
          if (deb > v.length * 0.12 || der < 2) { Tr.effacer(); poserTrace(null); sc.vals = Tr.vals; sc.render(); ef.hidden = ef.disabled = true; ranger(); fb.textContent = "Pars du cercle rouge, en bas à gauche. Ou choisis une forme :"; ctx.majNav(); return; }
          if (c > 0.55 && der >= v.length * 0.8) {
            for (let i = 1; i < deb; i++) v[i] = (v[deb] * i) / deb;
            for (let i = 0, d = 0; i < v.length; i++) { if (v[i] == null) v[i] = d; d = v[i]; }
            poserTrace([...v]); sc.vals = v; sc.render(); fb.textContent = FAIT; ctx.memoriser();
          } else fb.textContent = "Va jusqu’au bout, à droite. Ou choisis une forme :";
          const f = fs.includes(document.activeElement); ranger(); ctx.majNav(); if (f && S.trace) suivant();
        },
      });
      if (S.trace) { S.trace.forEach((x, i) => { Tr.vals[i] = x; }); ef.hidden = ef.disabled = false; fb.textContent = FAIT; }
      sc.vals = Tr.vals; sc.render(); ranger();
      ef.addEventListener("click", () => { Tr.effacer(); poserTrace(null); sc.vals = Tr.vals; sc.render(); fb.textContent = "Ou choisis une forme :"; ctx.memoriser(); ranger(); ctx.majNav(); fs[0].focus(); });
      fs.forEach((b) => b.addEventListener("click", () => Tr.poser(FORMES[+b.dataset.f][1])));
      geste = { stop() { Tr.demonter(); z.style.pointerEvents = ""; } };
    },
  },
  // descend : tant que le doigt tient, on descend dans le muscle
  descend: {
    html: (st) => `<div class="ctl-btns tenir"><button type="button" class="ctl-btn" id="tenir"><span>${st.geste.label}</span></button><button type="button" class="ctl-btn alt" id="refais" hidden disabled>Recommencer</button></div><p class="ctl-note" id="tfb" aria-live="polite"></p>`,
    init(st) {
      const sc = scenes.descente, g = st.geste, b = $("#tenir"), rf = $("#refais"), fb = $("#tfb"), fini = () => S.z >= g.vers - 1e-6;
      const OU = ["Tu es devant le muscle.", "Tu es dans un faisceau.", "Tu es dans une fibre.", "Tu es dans une myofibrille."];
      const garder = () => { Object.assign(st.base, { z: S.z }); Object.assign(st.pre, { z: S.z }); sc.p.z = S.z; sc.render(); };
      const sync = (tenu) => {
        b.disabled = fini() && !tenu; b.firstElementChild.textContent = fini() ? (tenu ? "Relâche" : "C’est fait") : g.label; rf.hidden = rf.disabled = !fini() || !!tenu;
        fb.innerHTML = ctx.html(fini() ? "Te voilà entre deux traits épais : un [[sarcomere|sarcomère]]. C’est ici que le muscle raccourcit." : S.z > 0 ? `${OU[Math.min(3, Math.round(S.z))]} Continue.` : ""); ctx.majNav();
      };
      garder();
      geste = tenir(b, {
        RM, bref: 1500, debut() { fb.textContent = ""; prendre(sc, ["z"]); }, image(dt) { S.z = Math.min(g.vers, S.z + (g.vit * dt) / 1000); garder(); return !fini(); },
        fin() { sync(true); ctx.memoriser(); }, lache() { const z0 = S.z; if (z0 > 3.02 && !fini()) { S.z = g.vers; garder(); sc.p.z = z0; sc.render(); ctx.tween(sc, { z: g.vers }, 260 + 1100 * (g.vers - z0)); ctx.memoriser(); } sync();   // entre la myofibrille et le sarcomère, la descente se termine seule
        if (b.disabled) { ctx.voir(fb); suivant(); } },
      });
      rf.addEventListener("click", () => { prendre(sc, []); S.z = g.de; garder(); sync(); b.focus(); ctx.memoriser(); });
      sync();
    },
  },
  // machine : l'élève apporte le Ca²⁺ et l'ATP ; un ordre impossible ne fait rien, et la leçon dit pourquoi
  machine: {
    html: () => `<div class="ctl-btns mu-app2"><button type="button" class="ctl-btn" data-q="ca">Du Ca²⁺</button><button type="button" class="ctl-btn" data-q="atp">Un ATP</button></div><p class="ctl-note" id="mfb" aria-live="polite"></p>`,
    init(st) {
      const sc = scenes.cycle, fb = $("#mfb"); let occ = false, mort = false;
      const DIT = {
        "atp-inutile": "L’ATP est là, mais rien ne bouge : un long fil couvre les endroits où la tête s’accroche.",
        accroche: "Le Ca²⁺ a écarté le long fil. La tête s’est accrochée, puis elle a tiré : un cran. Elle reste accrochée.",
        cycle: "Avec un ATP, la tête a lâché, s’est redressée, s’est accrochée plus loin et a tiré.",
      };
      const etat = () => ({ k: S.m.k, ca: S.m.ca, n: S.m.n, arr: 0 });
      const poser = () => { Object.assign(st.base, etat()); Object.assign(st.pre, etat()); };
      const phrase = (d) => { fb.innerHTML = ty(DIT[d] + (d === "cycle" && crans(S.m) >= BUT_CRANS ? " <b>Trois crans.</b> Regarde-la : elle est encore accrochée." : "")); };
      // le Ca²⁺ ne s'apporte qu'une fois ; le foyer passe à l'ATP s'il était là
      const bca = $('[data-q="ca"]');
      const sync = () => { const ici = document.activeElement === bca; bca.disabled = !!S.m.ca; if (ici && bca.disabled) $('[data-q="atp"]').focus({ preventScroll: true }); };
      poser(); Object.assign(sc.p, etat()); sc.render(); sync(); if (S.m.ca) phrase(S.m.n ? "cycle" : "accroche");
      root.querySelectorAll("[data-q]").forEach((b) => b.addEventListener("click", async () => {
        if (occ) return; if (crans(S.m) >= BUT_CRANS) { fb.innerHTML = ty("Trois crans : c’est fait. La tête attend, accrochée."); return; } const r = apporter(S.m, b.dataset.q);
        if (!r.fait) { phrase(r.dit); return; }
        occ = true; fb.textContent = ""; prendre(sc, []); const n0 = S.m.n; S.m = r.m; poser(); ctx.memoriser();
        const film = r.fait === "accroche" ? [[{ ca: 1 }, 1300], [{ k: 1 }, 700], [{ k: 2 }, 1100]] : [[{ arr: 1 }, 700], [{ k: 3 }, 800], [{ k: 4 }, 800], null, [{ k: 1 }, 600], [{ k: 2 }, 1000]];
        for (const f of film) { if (mort) return; if (!f) { Object.assign(sc.p, { k: 0, arr: 0, n: n0 + 1 }); sc.render(); } else await ctx.tween(sc, f[0], f[1]); }
        if (mort) return; Object.assign(sc.p, etat()); sc.render(); occ = false; sync(); phrase(r.dit); ctx.majNav(); if (crans(S.m) >= BUT_CRANS) ctx.voir(fb);
      }));
      geste = { stop() { mort = true; } };
    },
  },
  // degre : l'élève contracte le sarcomère, cran par cran, jusqu'à ce que H vaille 0, puis le relâche
  degre: { html: () => `<div class="ctl mu-ctl"><button type="button" class="ctl-btn" id="mu-dc">Contracter</button><button type="button" class="ctl-btn alt" id="mu-dr">Relâcher</button></div><p class="ctl-note" id="mu-dfb" aria-live="polite"></p>`,
    init() {
      const sc = scenes.sarcomere;
      const sync = () => {
        const c = S.dg.c; sc.p.c = c; sc.render();
        if (c >= 1 - 1e-9) S.dg.max = 1;
        if (S.dg.max >= 1 && c <= 1e-9) S.dg.fini = true;
        // une fois la limite du modèle atteinte, il ne reste qu'à relâcher ; ensuite les deux sens sont libres
        $("#mu-dc").disabled = c >= 1 - 1e-9 || (S.dg.max >= 1 && !S.dg.fini); $("#mu-dr").disabled = c <= 1e-9;
        $("#mu-dfb").textContent = ty(S.dg.fini ? "A ne bouge jamais. Dans ce modèle, on s’arrête quand H vaut 0." : S.dg.max >= 1 ? "La zone H vaut 0 : dans ce modèle, on ne peut pas aller plus loin. Relâche." : "Contracte jusqu’à la limite du modèle.");
        ctx.majNav(); ctx.memoriser();
      };
      $("#mu-dc").addEventListener("click", () => { S.dg.c = Math.min(1, Math.round((S.dg.c + PAS_C) * 1000) / 1000); sync(); });
      $("#mu-dr").addEventListener("click", () => { S.dg.c = Math.max(0, Math.round((S.dg.c - PAS_C) * 1000) / 1000); sync(); });
      sync();
    } },
};

const borne = (v, a, b) => (Number.isFinite(v) && v >= a && v <= b ? v : null);
return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { resetS(); },
  etat: () => ({ paire: S.paire, tr: S.tr, mach: S.mach, trace: S.trace && S.trace.map((x) => Math.round(x * 1000) / 1000), z: S.z, m: S.m, sch: S.sch, dg: S.dg }),
  retablir(o) {
    vide(); const P = o.paire || {};
    ["nerf", "fusion"].forEach((d) => { const g = borne(P[d], 0.05, 60); if (g != null && lirePaire(g) === (d === "nerf" ? "isolées" : "touche")) S.paire[d] = g; });
    S.tr = Array.isArray(o.tr) && o.tr.length > 4 && o.tr.every((x) => Number.isFinite(x)) ? o.tr : null; S.mach = !!(o.mach && S.tr);
    poserTrace(Array.isArray(o.trace) && o.trace.length > 9 && o.trace.every((x) => Number.isFinite(x)) ? o.trace.map((x) => ctx.clamp(x, 0, 1)) : null);
    S.z = borne(o.z, 0, 4) ?? 0;
    const m = o.m || {}; if (m.ca && m.k === 2 && borne(m.n, 0, 999) != null) S.m = { k: 2, ca: 1, n: Math.round(m.n) };
    const L = { sarc: LEG_SARC, myof: LEG_MYOF, bilan: LEG_BILAN, ordre: ORDRE }; Object.keys(L).forEach((k) => { S.sch[k] = Math.round(borne((o.sch || {})[k], 0, L[k].length) ?? 0); });
    const d = o.dg || {}; S.dg = { c: borne(d.c, 0, 1) ?? 0, max: d.max >= 1 ? 1 : 0, fini: !!d.fini };
  },
  plain: (s) => s.replace(/→/g, " puis ").replace(/ΔL/g, "delta L").replace(/Ca²⁺|Ca⁺⁺/g, "calcium"),
  quitter() { if (geste) { geste.stop(); geste = null; } },
  demonter() { if (geste) { geste.stop(); geste = null; } } };
});
}
