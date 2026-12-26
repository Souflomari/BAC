/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Génétique des populations : l'équilibre de Hardy-Weinberg » (SVT 2ᵉ Bac, filières SVT et SM-A),
 * format v3, suite de /pilote/transmission et /pilote/genetique-humaine.
 * Plan d'auteur : docs/refonte/specs/genetique-populations.md (il fait foi pour l'ordre, les paris et les
 * leurres) ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Onze parties, 33 étapes : l'énigme (combien de porteurs pour un malade ?), ce qu'il faut savoir, une
 * population, compter les allèles, l'échiquier de la population (la figure-clé), la génération suivante, les
 * conditions, tester l'équilibre, des malades aux porteurs, deux exercices du bac, le bilan.
 * Couvertes : svt-svt 4.1.1 à 4.1.3 ; svt-sma 2.2.1 à 2.2.3. Hors de cette leçon : les facteurs de variation et
 * l'espèce (4.2, 4.3 / 2.2.4 à 2.2.6), la leçon suivante ; le gène lié au sexe (« possiblement exigible »,
 * plan décision 6).
 *
 * Les scènes vivent dans genetique-populations-scenes-{a,b,c}.js, les outils et TOUS les nombres dans
 * genetique-populations-outils.js. Aucune valeur affichée n'est tapée à la main : elle sort d'un calcul.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./genetique-populations-autrement";
import {
  ESC, RAP, UNE, EQ, ENIG, SV26, SM26, ECH, TAB, PHENO, FIN, fr, fl, ent, frk, surN, fLab, outilsGp,
} from "./genetique-populations-outils.js";
import { scenesA } from "./genetique-populations-scenes-a";
import { scenesB } from "./genetique-populations-scenes-b";
import { scenesC } from "./genetique-populations-scenes-c";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsGp(ctx);
const { ty } = O;

/* ---------- ce que le script calcule ---------- */
const P = fl(ESC.p), Q = fl(ESC.q), P2 = fl(ESC.p * ESC.p), PQ = fl(ESC.p * ESC.q), Q2 = fl(ESC.q * ESC.q), DPQ = fl(2 * ESC.p * ESC.q);
const td = (x) => fl(x).replace(",", "{,}");                                   // un décimal dans KaTeX : 0{,}7
const tn = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");            // un entier dans KaTeX : 1\,000
const M = ECH.mendel.cells, IBB = ECH.iBB, IHOMO = ECH.iHomo, IHET = ECH.iHet;
const [Ia, Ib] = IHET;
const SRC = "population d’étude, inventée";
const SRC_SV = "SVT 2026, session normale, exercice II-2";
const SRC_SM = "SM-A 2026, session normale, exercice II-3";
const PAR = ENIG.parMalade;
const PC = (x) => `${Math.round(x * 100)} %`;
// la fraction « a sur b » de `cachette` : un malade porte deux a, un porteur un seul
const F_PORT = surN(ENIG.exaPorteurs, ENIG.exa), F_MAL23 = surN(1, ENIG.exaMalade + 1), F_IND = surN(ENIG.porteurs, ENIG.porteurs + ENIG.malades);
// les trois fréquences de la population de `equilibre-def`, écrites à deux décimales
const trip = (e) => e.f.map((x) => fr(x, 2)).join(" ; ");
const EQa = EQ[0], EQb = EQ[1], EQc = EQ[2];
// la barre de la génération 1
const [B0, B1, B2] = ECH.gen1.barre;
// les options de `une-generation`
const U1 = UNE.L[1][2], U10 = UNE.L[10][2];

/* ---------- les états de scène ---------- */
// `rencontre` : tout à zéro, puis ce que l'étape change
const RC = (o) => ({ cas: "pop", h0: 0, h1: 1, hq: 0, fill: 0, c0: 0, c1: 0, c2: 0, c3: 0, man: 0, phe: 0, ph2: 0, wl: 0, cls: "", ti: "L’échiquier de la population", su: "génération 0 → génération 1", ...o });
// `effectifs` : un tableau, ses colonnes (dans l'ordre), ce qui est visible
const EF = (tab, cols, o) => ({ tab, cols, nc: Math.max(1, cols.length), vis: cols.length, rows: TAB[tab].rows.length, hot: null, hl: 0, ft: 0, ti: "", su: "", src: "", ...o });
// `generations`
const GE = (o) => ({ seg: 0, hl: 0, val: 0, ti: "Une autre population d’étude", su: "fréquence de b//b, génération après génération", ...o });

const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const LB = (s) => s.replace(/ ([?:;!»])/g, " $1");

/* ---------- les étapes ---------- */
const STEPS = [

/* ===== 0. l'énigme ===== */
{ cle: "enigme", beat: 0, scene: "effectifs", sujet: "les porteurs sains d’une maladie récessive rare",
  set: EF("enig", ["n"], { rows: 2, ti: "Une maladie récessive", su: `une naissance sur ${ent(ENIG.N)}`, src: SRC }), d: 1,
  text: [`Dans une population, une naissance sur ${ent(ENIG.N)} est malade : la maladie est récessive.`, "Les porteurs sains, A//a, ne se distinguent pas des A//A.", { t: "Pour un malade, combien de porteurs sains ?", fort: true }],
  pari: { tranche: "cachette", label: "Ton pari", reveal: [{ p: { rows: 3 }, d: 800 }], apres: { html: "<b>Comment compter ce qu’on ne voit pas ?</b>" }, ...BET([
    ["à peu près 1 : porteurs et malades sont aussi rares", "Garde ce pari : la partie « Des malades aux porteurs » le tranche."],
    ["à peu près 2 : chaque malade a deux parents porteurs", "Garde ce pari : la partie « Des malades aux porteurs » le tranche."],
    ["environ 200 : un porteur, c’est fréquent ; un malade, c’est rare", "Garde ce pari : la partie « Des malades aux porteurs » le tranche.", 1]]) } },
/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "v-savoir", beat: 1, scene: "rencontre", sujet: "la fraction de b//b entre deux parents B//b",
  set: RC({ cas: "mendel", h0: 1, h1: 0, ti: "Échiquier de croisement", su: "B//b × B//b" }),
  text: ["Pour compter des allèles cachés, repars d’un croisement : deux escargots B//b ont des petits. B est dominant sur b, récessif.", { t: "Quelle fraction de leurs petits est b//b ?", fort: true }],
  verifie: { reveal: [{ p: { fill: 4 }, d: 2200 }, { p: { wl: 1 }, d: 500 }], apres: { html: `Chaque gamète vaut ½ : ½ × ½ = ${fLab(1, 4)}. Cette leçon applique le même calcul à toute une population.` }, ...VF([
    [`${fLab(1, 4)} : b doit venir des deux parents`, true, `Oui : il faut b du père et b de la mère, soit ½ × ½ = ${fLab(1, 4)}.`],
    [`${fLab(1, 2)} : le père donne b une fois sur deux`, false, "Tu as raisonné sur un seul parent. Un petit reçoit un gamète de chacun : il faut b des deux.", "Combien de parents doivent donner b pour qu’un petit soit b//b ?"],
    [`${fLab(3, 4)} : trois cases sur quatre portent b`, false, "Tu as compté toutes les cases où b apparaît. Un B//b en porte un seul : la seule case b//b est celle où b rencontre b.", "Quelles cases de l’échiquier contiennent deux allèles b ?"]]) } },

/* ===== 2. une population ===== */
{ cle: "population", beat: 2, scene: "effectifs", sujet: "ce qu’est une population",
  set: EF("vide", [], { ti: "Une population ?" }), d: 1,
  text: ["Tu viens de suivre un croisement. Maintenant, on suit tout un groupe d’escargots.", { t: "Laquelle de ces trois est une population ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Une [[population]] : des individus d’une même espèce, dans un même lieu, qui se croisent entre eux. L’ensemble de leurs allèles forme leur [[pool-genique|pool génique]]." }, ...VF([
    ["Les escargots d’une espèce, dans une vallée, qui s’y croisent librement", true, "Oui : même espèce, même lieu, et ils se croisent entre eux. C’est ce qui en fait un seul groupe de reproduction."],
    ["Les escargots d’une espèce, dans une vallée coupée par un fleuve infranchissable", false, "Tu as oublié que les individus doivent se croiser entre eux. Séparés par un fleuve infranchissable, les deux groupes ne se rencontrent pas.", "Les escargots des deux rives peuvent-ils se rencontrer ?"],
    ["Les escargots de deux espèces voisines, mêlés dans une même vallée", false, "Tu as oublié l’espèce. Deux espèces voisines n’ont pas de descendants féconds : elles ne forment pas une seule population.", "Combien d’espèces y a-t-il dans cette vallée ?"]]) } },
{ cle: "freq-genotypes", beat: 2, scene: "effectifs", sujet: "la fréquence d’un génotype",
  set: EF("esc", ["eff", "freq"], { vis: 1, ti: "Les escargots d’une vallée", su: "un seul gène, deux allèles : B et b", src: SRC }), d: 1,
  text: [`Chaque escargot de cette vallée a été génotypé par des croisements-tests : voici les effectifs.`, { t: "Quelle est la fréquence f(B//b) des hétérozygotes ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vis: 2 }, d: 800 }], ...VF([
    [fl(ESC.f[1]), true, `Oui : ${ent(ESC.n[1])} hétérozygotes sur ${ent(ESC.N)} escargots, soit ${ent(ESC.n[1])} ÷ ${ent(ESC.N)} = ${fl(ESC.f[1])}.`],
    [fr(1 / 3, 2), false, "Tu as cru que trois génotypes se partagent la population à parts égales. Une fréquence se calcule : l’effectif du génotype divisé par le total.", "Les trois génotypes ont-ils le même effectif dans le tableau ?"],
    [ent(ESC.n[1]), false, "Tu as pris l’effectif pour une fréquence. Une fréquence est une part de l’ensemble : divise-le par le nombre total d’escargots.", "Une fréquence peut-elle dépasser 1 ?"]]) } },

/* ===== 3. compter les allèles ===== */
{ cle: "compter-alleles", beat: 3, scene: "effectifs", sujet: "la fréquence d’un allèle, comptée sur 2N",
  set: EF("esc", ["eff", "freq", "exb"], { vis: 2, ti: "Les escargots d’une vallée", su: "un seul gène, deux allèles : B et b", src: SRC }),
  text: ["Chaque escargot porte deux exemplaires du gène : un reçu de chaque parent.", { t: "Quelle est la fréquence de l’allèle b dans la population ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vis: 3 }, d: 800 }], apres: { html: `On l’appelle <i>q</i> : <i>q</i> = ${Q}. Celle de B, <i>p</i> = ${P}, la complète : <i>p</i> + <i>q</i> = 1. [[frequence-allelique|Fréquence d’un allèle]] et [[frequence-genotypique|fréquence d’un génotype]] sont deux choses.` }, ...VF([
    [Q, true, `Oui : ${ent(ESC.b)} exemplaires de b sur ${ent(ESC.D)} exemplaires du gène, soit ${Q}.`],
    [fl(ESC.f[2]), false, "Tu as pris la fréquence du génotype b//b pour celle de l’allèle b. Les hétérozygotes portent aussi un b : compte les exemplaires.", "Les B//b portent-ils un allèle b ?"],
    [fl(ESC.b / ESC.N), false, "Tu as divisé par le nombre d’escargots. Chacun porte deux exemplaires du gène : divise par 2 N.", "Combien d’exemplaires du gène y a-t-il dans tous les escargots ?"]]) } },
{ cle: "p-par-genotypes", beat: 3, scene: "effectifs", sujet: "p à partir des fréquences génotypiques",
  set: EF("esc", ["eff", "freq", "exB"], { vis: 3, ti: "Les escargots d’une vallée", su: "un seul gène, deux allèles : B et b", src: SRC }),
  deriv: [{ tex: `p=\\dfrac{2\\times${ESC.n[0]}+${ESC.n[1]}}{${tn(ESC.D)}}=${td(ESC.p)}`, alt: `p = (2 × ${ESC.n[0]} + ${ESC.n[1]}) / ${ent(ESC.D)} = ${P}`, r: "On compte les exemplaires de B : deux par B//B, un par B//b, sur 2 N." }],
  text: [{ t: "Avec les fréquences seulement, quelle formule donne p ?", fort: true }],
  pari: { label: "Réponds", apres: { tex: [[`p=f(\\mathrm{B//B})+\\tfrac12\\,f(\\mathrm{B//b})=${td(ESC.f[0])}+${td(ESC.f[1] / 2)}=${td(ESC.p)}`, `p = f(B//B) + ½ f(B//b) = ${fl(ESC.f[0])} + ${fl(ESC.f[1] / 2)} = ${P}`]] }, ...VF([
    ["f(B//B) + ½ f(B//b)", true, "Oui : un B//B apporte deux B, un B//b un seul. Les B//b comptent donc pour la moitié."],
    ["f(B//B) + f(B//b)", false, "Tu as compté chaque hétérozygote comme un B//B. Un B//b porte un seul B sur ses deux allèles : il compte pour la moitié.", "Combien d’exemplaires de B porte un B//b ?"],
    ["f(B//B)", false, "Tu as oublié les hétérozygotes. Ils portent aussi un B : leur moitié s’ajoute à celle des B//B.", "Un B//b porte-t-il un allèle B ?"]]) } },

/* ===== 4. l'échiquier de la population (la figure-clé) ===== */
{ cle: "gametes-pool", beat: 4, scene: "rencontre", sujet: "les gamètes d’une population",
  set: RC({ h0: 0, h1: 0, hq: 1 }), d: 1,
  text: ["Toute la population produit des gamètes.", { t: `Quelle part de ces gamètes porte b ?`, fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hq: 0, h1: 1 }, d: 900 }], apres: { html: "Le [[pool-genique|pool génique]] fait des gamètes dans les proportions <i>p</i> et <i>q</i>." }, ...VF([
    [`${Q} : chaque escargot partage ses deux allèles`, true, `Oui : les gamètes portent b dans la proportion où b existe dans la population, <i>q</i> = ${Q}.`],
    [`${fl(ESC.f[2])} : seuls les b//b font des gamètes b`, false, "Tu as oublié que les hétérozygotes aussi donnent des gamètes b. Chaque escargot donne un de ses deux allèles à chaque gamète.", "Un B//b peut-il donner un gamète b ?"],
    [`${fl(0.5)} : un gamète sur deux, comme chez un B//b`, false, `Tu as repris l’échiquier d’un seul parent B//b. Ici le pool réunit tous les escargots : la part de b est celle de l’allèle b.`, "Les escargots de la population sont-ils tous des B//b ?"]]) } },
{ cle: "q-carre", beat: 4, scene: "rencontre", sujet: "la fréquence des homozygotes récessifs, q²",
  set: RC({}),
  text: ["Une union revient à tirer deux gamètes au hasard dans le pool, un de chaque parent.", `Chacun porte <i>b</i> avec la fréquence <i>q</i> = ${Q}.`, { t: "Quelle fraction des descendants sera b//b ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ["c" + IBB]: 1 }, d: 1100 }, { p: { wl: 1 }, d: 500 }], apres: { tex: [[`f(\\mathrm{b//b})=q^2=${td(ESC.q)}^2=${td(ESC.q * ESC.q)}`, `f(b//b) = q² = ${Q}² = ${Q2}`]] }, ...VF([
    [`${Q2} : il faut b deux fois, ${Q} × ${Q}`, true, "Juste. Deux tirages indépendants : on multiplie, q × q = q²."],
    [`${Q} : c’est la fréquence de l’allèle b`, false, `Tu as pris la fréquence d’un allèle pour celle d’un génotype. Un b//b reçoit b deux fois : ${Q} × ${Q}.`, "Combien de gamètes b faut-il pour faire un b//b ?"],
    [`${fl(0.25)} : un quart, comme dans l’échiquier`, false, `Tu as repris l’échiquier B//b × B//b, où chaque gamète vaut ½. Ici, la colonne b vaut ${Q}.`, "Que vaut l’en-tête de la colonne b, ici ?"]]) } },
{ cle: "deux-pq", beat: 4, scene: "rencontre", sujet: "les hétérozygotes, 2pq",
  set: RC({ ["c" + IBB]: 1, wl: 1 }),
  text: [`La case b//b est remplie, avec son poids.`, { t: "Quelle fraction des descendants est B//b ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ["c" + Ia]: 1, ["c" + Ib]: 1 }, d: 1800 }], apres: { tex: [[`f(\\mathrm{B//b})=2pq=2\\times${td(ESC.p)}\\times${td(ESC.q)}=${td(2 * ESC.p * ESC.q)}`, `f(B//b) = 2pq = 2 × ${P} × ${Q} = ${DPQ}`]] }, ...VF([
    [`${DPQ} : 2 × ${P} × ${Q}`, true, `Oui : B du père et b de la mère, ou b du père et B de la mère. Deux cases de ${PQ}.`],
    [`${PQ} : ${P} × ${Q}`, false, "Tu as compté une seule case. Les B//b se trouvent dans deux cases, selon le parent qui donne b.", "Dans l’échiquier, combien de cases contiennent un B et un b ?"],
    [`${fl(0.5)} : 2 × ½ × ½`, false, `Tu as repris l’échiquier d’un seul couple B//b. Ici les en-têtes valent ${P} et ${Q}, pas ½.`, "Les en-têtes valent-ils ½ dans l’échiquier de la population ?"]]) } },
{ cle: "somme", beat: 4, scene: "rencontre", sujet: "la somme des quatre cases",
  set: RC({ ["c" + Ia]: 1, ["c" + Ib]: 1, ["c" + IBB]: 1, man: 1, wl: 1 }), ctl: "case", need: () => !!S.fini, needLabel: "Touche la case vide",
  text: ["Trois cases sont remplies. Les quatre cases, tirées du pool, donnent les génotypes de la génération suivante : c’est l’idée de la [[loi-hardy-weinberg|loi de Hardy-Weinberg]].", { t: "Touche la case qui manque.", fort: true }] },

/* ===== 5. la génération suivante ===== */
{ cle: "yule", beat: 5, scene: "rencontre", tag: "1902 · Yule", sujet: "la fréquence d’un allèle d’une génération à l’autre",
  set: RC({ cas: "gen1", h1: 0, hq: 1, phe: 1, su: "génération 1 → génération 2" }), d: 1,
  text: ["En 1902, le statisticien Udny Yule objecte aux mendéliens qu’un allèle dominant devrait devenir de plus en plus fréquent.",
    `Ici, B est dominant ; sa fréquence vaut ${P}. Les descendants de la barre s’unissent à leur tour, au hasard.`,
    { t: "Dans leurs gamètes, que devient la fréquence de B ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { hq: 0, h1: 1 }, d: 900 }], apres: { html: "Punnett soumet l’objection au mathématicien G. H. Hardy. Sa réponse paraît en 1908 : la fréquence ne change pas. Wilhelm Weinberg, médecin allemand, l’établit seul la même année." }, ...BET([
    [`Elle dépasse ${P} : B, dominant, gagne du terrain`, "C’était l’objection de Yule. La dominance règle le phénotype d’un hétérozygote, pas le nombre d’allèles B qu’il transmet."],
    [`Elle reste ${P} : aucun allèle ne se perd en route`, "C’est la réponse de Hardy. L’étape suivante la démontre.", 1],
    [`Elle se rapproche de ${fl(0.5)} : les deux allèles s’équilibrent`, "Rien ne pousse les fréquences vers ½ : l’équilibre de Hardy-Weinberg n’est pas l’égalité de p et q."]]) } },
{ cle: "p-prime", beat: 5, scene: "rencontre", sujet: "la preuve que p ne change pas",
  set: RC({ cas: "gen1", phe: 1, su: "génération 1 → génération 2" }),
  text: ["Les parents ont les fréquences p², 2pq et q².", { t: "Comment s’écrit p', la fréquence de B chez leurs gamètes, avec p et q ?", fort: true }],
  pari: { label: "Réponds", apres: { tex: [["p'=f(\\mathrm{B//B})+\\tfrac12\\,f(\\mathrm{B//b})=p^2+\\tfrac12\\times 2pq", "p' = f(B//B) + ½ f(B//b) = p² + ½ × 2pq"], ["p'=p^2+pq=p\\,(p+q)=p", "p' = p² + pq = p (p + q) = p"]], html: `car <i>p</i> + <i>q</i> = 1 : la preuve du ${P} de l’étape précédente.` }, ...VF([
    ["p' = p² + ½ × 2pq", true, "Oui : les B//B donnent B toujours (p²), les B//b une fois sur deux (½ × 2pq)."],
    ["p' = p² + 2pq", false, "Tu as compté les hétérozygotes comme des B//B. Un B//b donne B une fois sur deux.", "Combien de gamètes B donne un B//b sur deux ?"],
    ["p' = p²", false, "Tu as oublié les hétérozygotes. Ils transmettent aussi B, à la moitié de leurs gamètes.", "Un B//b donne-t-il des gamètes B ?"]]) } },
{ cle: "phenotypes", beat: 5, scene: "rencontre", sujet: "la fréquence d’un phénotype dominant",
  set: RC({ cas: "gen1", h1: 1, phe: 1, su: "génération 1 → génération 2" }),
  text: ["La barre montre la génération 1, en trois génotypes. B est dominant sur b.", { t: "Quelle fraction des descendants est [B] ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ph2: 1 }, d: 800 }], apres: { html: `Une fréquence de phénotype n’est pas une fréquence d’allèle : <i>p</i> = ${P}, mais [B] = <i>p</i>² + 2<i>pq</i> = ${fl(PHENO.B)}.` }, ...VF([
    [`${fl(PHENO.B)} : les B//B et les B//b`, true, "Oui : B est dominant, donc les B//B et les B//b ont le même phénotype [B]."],
    [`${P} : la fréquence de l’allèle B`, false, "Tu as pris la fréquence de l’allèle pour celle du phénotype. [B] regroupe des génotypes entiers, B//B et B//b.", "[B] correspond-il à un allèle, ou à des génotypes ?"],
    [`${fl(B0)} : les B//B seulement`, false, "Tu as oublié les hétérozygotes. Sous la dominance, B//b montre aussi le phénotype [B].", "Un B//b montre-t-il le phénotype [B] ?"]]) } },
{ cle: "une-generation", beat: 5, scene: "generations", sujet: "l’équilibre atteint en une génération",
  set: GE({ su: `${PC(UNE.f0[0])} de B//B, ${PC(UNE.f0[2])} de b//b, aucun B//b` }),
  text: [`Une autre population d’étude : ${PC(UNE.f0[0])} de B//B, ${PC(UNE.f0[2])} de b//b, aucun B//b. Les unions se font au hasard.`, { t: "Que vaut f(b//b) à la génération 1 ? à la génération 10 ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { seg: UNE.nGen }, d: 3000 }, { p: { hl: 1, val: 1 }, d: 700 }], apres: { html: "Une génération d’unions au hasard suffit : les fréquences génotypiques ne bougent plus. C’est l’<b>[[equilibre|équilibre]]</b>." }, ...BET([
    [`${fl(UNE.L[0][2])}, puis ${fl(UNE.L[0][2])} : sans hétérozygotes, rien ne change`, `Sans B//b, mais les unions mélangent les gamètes : q = ${fl(UNE.q)}, donc ${fl(U1)} de b//b dès la génération 1.`],
    [`${fl(U1)} dès la génération 1, puis ${fl(U1)} : q × q à chaque union`, `C’est ce qui se passe : q² = ${fl(UNE.q)}² = ${fl(U1)}, et p ne bouge plus.`, 1],
    ["elle baisse un peu à chaque génération : b, récessif, s’efface", `Rien ne fait baisser q : la fréquence de b//b se fige dès la génération 1, à ${fl(U10)}.`]]) } },

/* ===== 6. les conditions ===== */
{ cle: "panmixie", beat: 6, scene: "rencontre", sujet: "ce que suppose f(b//b) = q × q",
  set: RC({ fill: 4, wl: 1, cls: "b//b" }), d: 1,
  text: [`On a écrit f(b//b) = q × q, avec <i>q</i> = ${Q} : c’est la case b//b de l’échiquier.`, { t: "Cette écriture suppose…", fort: true }],
  pari: { label: "Réponds", apres: { html: "La [[panmixie]] : les unions se font au hasard, dans tout le pool." }, ...VF([
    ["que les couples se forment sans choix", true, "Oui : les fréquences ne se multiplient que si chaque gamète rencontre n’importe quel autre, sans choix du partenaire."],
    ["que l’allèle B soit dominant sur b", false, "Tu as cherché une condition sur les allèles. La dominance dit quel phénotype s’exprime, pas comment les couples se forment.", "La formule q × q dépend-elle de ce qu’exprime l’allèle B ?"],
    ["que les deux parents soient b//b", false, "Tu as cru qu’un b//b naît seulement de deux parents b//b. Un parent B//b donne aussi des gamètes b : q les compte tous.", "Un parent B//b peut-il donner un gamète b ?"]]) } },
{ cle: "conditions", beat: 6, scene: "effectifs", sujet: "les conditions de l’équilibre",
  set: EF("vide", [], { ti: "Hardy-Weinberg", su: "les conditions de l’équilibre" }), d: 1,
  text: ["Hardy-Weinberg suppose : une très grande population ; des unions au hasard ; ni mutation, ni migration, ni sélection.", { t: "Que veut dire « ni sélection » ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "<b>Les conditions de l’équilibre.</b> Grande population : le hasard ne déplace pas les fréquences. Unions au hasard. Aucun allèle nouveau : pas de mutation. Aucun allèle qui entre ou sort : pas de migration. Aucun génotype favorisé : pas de sélection. Quand l’une manque, c’est la leçon suivante." }, ...VF([
    ["chaque génotype laisse autant de descendants", true, "Oui : aucun génotype ne survit ni ne se reproduit mieux qu’un autre."],
    ["aucun individu ne meurt avant de se reproduire", false, "Tu as confondu absence de sélection et absence de mortalité. Des individus peuvent mourir : il suffit que chaque génotype laisse autant de descendants qu’un autre.", "Un génotype qui meurt autant que les autres est-il désavantagé ?"],
    ["les génotypes restent dans les mêmes proportions dès la génération 0", false, "Tu as décrit un résultat de l’équilibre, pas la sélection. Les proportions des génotypes ne se stabilisent d’ailleurs qu’à partir de la génération 1.", "Une proportion stable de génotypes, est-ce une condition ou un résultat ?"]]) } },
{ cle: "rappel", beat: 6, scene: "effectifs", sujet: "la fréquence d’un allèle, comptée sur 2N",
  set: EF("rap", ["eff"], { ti: "Une autre population d’étude", su: `${ent(RAP.N)} escargots génotypés`, src: SRC }), d: 1,
  text: ["Mi-parcours : c’est le bon moment pour une pause. Avant de repartir, un rappel.", { t: "Quelle est la fréquence p de l’allèle B ?", fort: true }],
  verifie: { apres: { html: `<i>p</i> = (2 × ${RAP.n[0]} + ${RAP.n[1]}) ÷ ${ent(RAP.D)} = ${fl(RAP.p)}.` }, ...VF([
    [fl(RAP.p), true, `Oui : (2 × ${RAP.n[0]} + ${RAP.n[1]}) ÷ ${ent(RAP.D)} = ${fl(RAP.p)}. Les hétérozygotes comptent pour la moitié.`],
    [fl(RAP.f[0]), false, "Tu as pris la fréquence du génotype B//B pour celle de l’allèle B. Les B//b portent aussi un B : compte les exemplaires.", "Les B//b portent-ils un allèle B ?"],
    [fl(RAP.f[0] + RAP.f[1]), false, "Tu as compté chaque hétérozygote comme un B//B entier. Un B//b ne porte qu’un B : il compte pour la moitié.", "Combien d’exemplaires de B porte un B//b ?"]]) } },

/* ===== 7. tester l'équilibre ===== */
{ cle: "tester-geste", beat: 7, scene: "effectifs", sujet: "le premier geste d’un test d’équilibre",
  set: EF("esc", ["obs"], { ti: "Les escargots d’une vallée", su: "effectifs observés", src: SRC }), d: 1,
  text: ["On veut tester si les escargots de la vallée suivent Hardy-Weinberg.", { t: "Quel est le premier geste ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Trois temps : <b>p depuis les observés</b>, puis les effectifs théoriques, puis la comparaison." }, ...VF([
    ["calculer p et q depuis les observés", true, "Oui : on calcule p sur les effectifs, puis ce que Hardy-Weinberg prévoit, puis on compare."],
    ["vérifier que p + q est bien égal à 1", false, "Tu as vérifié une égalité vraie dans toute population à deux allèles : elle ne teste rien.", "Cette égalité peut-elle être fausse pour deux allèles ?"],
    ["supposer f(b//b) = q² et en tirer q", false, "Tu as supposé ce que tu voulais tester. Si l’on suppose f(b//b) = q², le test devient inutile : on calcule q depuis les données.", "Peut-on tester une hypothèse en la supposant vraie ?"]]) } },
{ cle: "theoriques", beat: 7, scene: "effectifs", sujet: "les effectifs théoriques",
  set: EF("esc", ["obs", "theo"], { vis: 1, ti: "Les escargots d’une vallée", su: "observés et théoriques", src: SRC }),
  deriv: [
    { tex: `p=${td(ESC.p)},\\quad q=${td(ESC.q)}`, alt: `p = ${P}, q = ${Q}`, r: "Les fréquences alléliques, calculées sur les effectifs observés." },
    { tex: `N\\,p^2=${tn(ESC.N)}\\times${td(ESC.p)}^2=${ent(ESC.th[0])}`, alt: `N p² = ${ent(ESC.N)} × ${P}² = ${ent(ESC.th[0])}`, r: "L’effectif théorique des B//B : N fois p²." }],
  text: [{ t: "Quel est l’effectif théorique des B//b ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vis: 2 }, d: 800 }], ...VF([
    [ent(ESC.th[1]), true, `Oui : 2 × ${P} × ${Q} × ${ent(ESC.N)} = ${ent(ESC.th[1])} : deux cases pq, donc 2pq N.`],
    [ent(ESC.th[1] / 2), false, "Tu as compté une seule case pq. Les B//b se trouvent dans deux cases : l’effectif théorique est 2pq × N.", "Dans l’échiquier de la population, combien de cases sont B//b ?"],
    [ent(ESC.n[1]), false, "Tu as recopié l’effectif observé. L’effectif théorique se calcule avec p et q : 2pq × N.", "L’effectif théorique se lit-il dans la colonne des observés ?"]]) } },
{ cle: "comparer", beat: 7, scene: "effectifs", sujet: "comparer effectifs observés et théoriques",
  set: EF("esc", ["obs", "theo"], { ti: "Les escargots d’une vallée", su: "observés et théoriques", src: SRC }),
  text: ["Le tableau donne, pour chaque génotype, l’effectif observé et l’effectif que Hardy-Weinberg prévoit.", { t: "Que conclut la copie, avec quelle raison ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hot: [0, 1, 2], hl: 1 }, d: 700 }], apres: { html: `Une rédaction possible : « Les effectifs observés (${ESC.n.map(ent).join(", ")}) diffèrent des effectifs théoriques (${ESC.th.map(ent).join(", ")}) : la population n’est pas en équilibre. » Une condition manquait : laquelle, et comment elle agit, c’est la leçon suivante.` }, ...VF([
    ["Pas d’équilibre : moins d’hétérozygotes que prévu", true, "Juste. Les effectifs observés ne suivent pas p², 2pq, q² : il y a moins d’hétérozygotes que prévu."],
    [`Équilibre : p + q = ${P} + ${Q} = 1`, false, "p + q vaut 1 dans toute population à deux allèles, à l’équilibre ou non. Le test compare observés et théoriques.", "Existe-t-il une population à deux allèles où p + q ne vaudrait pas 1 ?"],
    ["Pas d’équilibre : p et q ne sont pas égaux", false, `La conclusion est juste, la raison ne l’est pas : une population à l’équilibre peut avoir p = ${P}. Le test compare observés et théoriques.`, `Une population où p = ${P} peut-elle être à l’équilibre ?`]]) } },
{ cle: "equilibre-def", beat: 7, scene: "effectifs", sujet: "reconnaître une population à l’équilibre",
  set: EF("eq", ["A", "B", "C"], { rows: 3, ti: "Trois populations d’étude", su: "fréquences de B//B, B//b et b//b", src: SRC }), d: 1,
  text: ["Voici les fréquences génotypiques de trois populations d’étude.", { t: "Laquelle de ces trois populations est à l’équilibre ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rows: 4 }, d: 600 }, { p: { rows: 5 }, d: 600 }], apres: { html: `À l’équilibre, f(B//B) = <i>p</i>², f(B//b) = 2<i>pq</i> et f(b//b) = <i>q</i>². C’est vrai pour la population A seulement. [[equilibre|Équilibre]] ne veut pas dire <i>p</i> = <i>q</i>.` }, ...VF([
    [`A : ${trip(EQa)}`, true, `Oui : p = ${fl(EQa.p)} et p² = ${fl(EQa.p2)}, comme f(B//B) ; 2pq et q² suivent aussi.`],
    [`B : ${trip(EQb)}`, false, `Tu as cru que l’équilibre demande p = q. Ici p = ${fl(EQb.p)}, mais p² = ${fl(EQb.p2)} n’est pas f(B//B) = ${fr(EQb.f[0], 2)}.`, "Calcule p, puis p², pour chacune."],
    [`C : ${trip(EQc)}`, false, `Tu as pris trois génotypes presque à parts égales pour un équilibre. Ici p = ${fl(EQc.p)}, p² = ${fl(EQc.p2)} et f(B//B) = ${fr(EQc.f[0], 2)} : l’écart est net.`, "Calcule p, puis p², pour chacune."]]) } },

/* ===== 8. des malades aux porteurs ===== */
{ cle: "on-ne-voit-pas", beat: 8, scene: "effectifs", sujet: "pourquoi on suppose l’équilibre quand les porteurs ne se voient pas",
  set: EF("enig", ["n"], { rows: 2, ti: "Une maladie récessive", su: `une naissance sur ${ent(ENIG.N)}`, src: SRC }), d: 1,
  text: ["Chez les escargots, chaque génotype était connu : on a calculé p, puis testé.", "Ici, on ne connaît que les malades.", { t: "Que faire pour trouver q ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rows: 3 }, d: 800 }], apres: { html: "<b>Pour tester, il faudrait compter les porteurs. On suppose donc l’équilibre, on l’écrit, et f(a//a) = q².</b> Chez les escargots, le supposer aurait été supposer ce qu’on voulait tester." }, ...VF([
    ["Supposer l’équilibre, et l’écrire", true, "Oui : les porteurs ne se comptent pas, donc on suppose l’équilibre, on le dit, et f(a//a) = q²."],
    ["Tester l’équilibre, comme pour les escargots", false, "Tu as voulu tester sans compter les porteurs. Un A//a ne se distingue pas d’un A//A : on ne peut pas calculer p depuis les observés.", "Peut-on compter les porteurs sains à l’œil ?"],
    [`Prendre q = 1/${ent(ENIG.N)}, la part des malades`, false, "Tu as pris la part des malades pour celle de l’allèle a. Un malade porte deux a : les malades valent q × q.", "Combien d’allèles a faut-il pour être malade ?"]]) } },
{ cle: "racine", beat: 8, scene: "effectifs", sujet: "q à partir de f(a//a)",
  set: EF("mal", ["v"], { rows: 1, ti: "Des malades aux porteurs", su: "l’équilibre est supposé", src: SRC }), d: 1,
  text: ["L’équilibre est écrit : f(a//a) = q².", { t: "Quelle est la fréquence q de l’allèle a ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rows: 2 }, d: 700 }], apres: { tex: [[`q=\\sqrt{f(\\mathrm{a//a})}=\\sqrt{${td(ENIG.f)}}=${td(ENIG.q)}`, `q = √f(a//a) = √${fl(ENIG.f)} = ${fl(ENIG.q)}`]] }, ...VF([
    [fl(ENIG.q), true, `Oui : q² = ${fl(ENIG.f)}, donc q = √${fl(ENIG.f)} = ${fl(ENIG.q)}.`],
    [fl(ENIG.f), false, "Tu as pris la fréquence des malades pour celle de l’allèle. Elle vaut q × q : il faut en prendre la racine carrée.", "f(a//a) vaut q × q : que faut-il faire pour retrouver q ?"],
    [fl(ENIG.f / 2), false, "Tu as divisé par deux, comme pour un hétérozygote. Ici f(a//a) = q × q : le demi n’y a pas sa place.", "f(a//a) est-il une moitié de q, ou un produit ?"]]) } },
{ cle: "porteurs", beat: 8, scene: "effectifs", sujet: "la fréquence des porteurs, 2pq",
  set: EF("mal", ["v"], { rows: 3, ti: "Des malades aux porteurs", su: "l’équilibre est supposé", src: SRC }),
  text: ["Les porteurs sains sont les hétérozygotes A//a.", { t: "Quelle est leur fréquence dans la population ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rows: 4 }, d: 700 }], ...VF([
    [fl(ENIG.dpq), true, `Oui : A//a occupe deux cases de l’échiquier, 2 × ${fl(ENIG.p)} × ${fl(ENIG.q)} = ${fl(ENIG.dpq)}.`],
    [fl(ENIG.f), false, "Tu as pris la fréquence des malades pour celle des porteurs. q² est la case a//a, celle des malades ; les porteurs sont dans les cases A//a.", "Dans l’échiquier, que représente la case a//a ?"],
    [fl(ENIG.p * ENIG.q), false, "Tu as compté une seule case pq. Les porteurs A//a se trouvent dans deux cases : 2pq.", "Combien de cases de l’échiquier sont A//a ?"]]) } },
{ cle: "retour", beat: 8, scene: "effectifs", sujet: "le nombre de porteurs pour un malade",
  set: EF("mal", ["v"], { rows: 4, ti: "Des malades aux porteurs", su: "l’équilibre est supposé", src: SRC }),
  text: () => [{ 0: "Tu avais parié sur à peu près 1 porteur par malade.", 1: "Tu avais parié sur à peu près 2 porteurs par malade.", 2: "Tu avais parié sur environ 200 porteurs par malade." }[ctx.rep("enigme")] || "Rappelle-toi ton pari de l’énigme.", { t: "Pour un malade, combien de porteurs sains ?", fort: true }],
  verifie: { reveal: [{ p: { rows: 5 }, d: 700 }], apres: { tex: [[`\\dfrac{2pq}{q^2}=\\dfrac{${td(ENIG.dpq)}}{${td(ENIG.f)}}=${PAR}`, `2pq / q² = ${fl(ENIG.dpq)} / ${fl(ENIG.f)} = ${PAR}`]] }, ...VF([
    [ent(PAR), true, `Oui : ${fl(ENIG.dpq)} ÷ ${fl(ENIG.f)} = ${ent(PAR)}. Pour un malade, il y a beaucoup de porteurs.`],
    [ent(2), false, "Tu as cru que chaque malade a deux parents porteurs. Cela dit d’où il vient, pas combien de porteurs la population compte.", "Les parents d’un malade sont-ils les seuls porteurs de la population ?"],
    [ent(Math.round((ENIG.p * ENIG.q) / ENIG.f)), false, "Tu as divisé une seule case pq par q². Les porteurs occupent deux cases : 2pq ÷ q².", "Combien de cases de l’échiquier sont A//a ?"]]) } },
{ cle: "cachette", beat: 8, scene: "effectifs", sujet: "où se cachent les allèles récessifs rares",
  set: EF("nais", ["n", "exa"], { vis: 1, rows: 2, ti: `${ent(ENIG.N)} naissances`, su: "", src: SRC }), d: 1,
  text: [`Sur ${ent(ENIG.N)} naissances : ${ent(ENIG.malades)} malade, ${ent(ENIG.porteurs)} porteurs.`, { t: "Quelle part des exemplaires de l’allèle a se trouve chez les porteurs ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vis: 2, rows: 3 }, d: 900 }], apres: { html: "Un allèle récessif rare se cache chez les porteurs. La sélection peut-elle agir sur eux ? C’est la leçon suivante." }, ...VF([
    [F_PORT, true, `Oui : ${ent(ENIG.exaMalade)} exemplaires de a chez le malade, ${ent(ENIG.exaPorteurs)} chez les porteurs : ${ent(ENIG.exaPorteurs)} sur ${ent(ENIG.exa)}, soit ${F_PORT}.`],
    [F_MAL23, false, `Tu as comparé un malade à un seul porteur : deux a contre un. Il y a ${ent(PAR)} porteurs pour un malade : leurs a pèsent bien plus.`, "Combien de porteurs y a-t-il pour un seul malade ?"],
    [F_IND, false, "Tu as compté des individus au lieu des exemplaires de a. Un malade porte deux a : il y en a 2 + un par porteur.", "Combien d’exemplaires de a porte un malade ?"]]) } },

/* ===== 9. au bac ===== */
{ cle: "bac-geste", beat: 9, scene: "effectifs", sujet: "le premier geste d’un calcul de fréquences au bac",
  set: EF("sv26", ["v"], { rows: 1, ti: "Épidermolyse bulleuse", su: "Donnée 5 du sujet", src: SRC_SV }), d: 1,
  text: ["« Les épidermolyses bulleuses touchent environ une personne parmi 20000 dans le monde. Sachant que cette population obéit à la loi de Hardy-Weinberg (population équilibrée) : NB : Utiliser cinq (5) chiffres après la virgule. »",
    "Question 7.a (1 pt) : « Calculez la fréquence de l’allèle anormal (muté) et celle de l’allèle normal (sauvage). »", { t: "Quel est le premier geste ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rows: 2 }, d: 700 }], apres: { html: "Le corrigé écrit : « Le génotype d’un individu homozygote atteint est : (mm) » puis « f(mm) = 1/20000 = q² », puis il calcule q. La fréquence de l’allèle anormal vaut 0,5 pt." }, ...VF([
    ["Poser f(m//m) = q², l’équilibre étant donné", true, "Oui : l’énoncé donne l’équilibre, donc la fréquence des malades m//m vaut q². C’est la première ligne de la copie."],
    [`Prendre q = 1/${ent(SV26.n)}, la part des malades`, false, "Tu as pris la fréquence des malades pour celle de l’allèle. Un malade porte deux m : f(m//m) = q × q.", "Combien d’allèles m porte un malade ?"],
    ["Compter les allèles m chez les sains et les malades", false, "Tu as voulu compter ce qu’on ne voit pas : un sain porteur ne se distingue pas d’un sain homozygote. L’énoncé donne l’équilibre : on s’en sert.", "Peut-on distinguer un M//m d’un M//M ?"]]) } },
{ cle: "bac-q", beat: 9, scene: "effectifs", sujet: "q et p avec la précision demandée",
  set: EF("sv26", ["v"], { rows: 2, ti: "Épidermolyse bulleuse", su: "Donnée 5 du sujet", src: SRC_SV }),
  deriv: [
    { tex: `q^2=\\dfrac{1}{${tn(SV26.n)}}=${frk(SV26.f, SV26.k).replace(",", "{,}")}`, alt: `q² = 1/${ent(SV26.n)} = ${frk(SV26.f, SV26.k)}`, r: "La fréquence des malades est q².", p: { rows: 2 } },
    { tex: `q=\\sqrt{${frk(SV26.f, SV26.k).replace(",", "{,}")}}=${frk(SV26.q, SV26.k).replace(",", "{,}")}`, alt: `q = √${frk(SV26.f, SV26.k)} = ${frk(SV26.q, SV26.k)}`, r: "Racine carrée, à cinq chiffres après la virgule, comme l’énoncé le demande.", p: { rows: 3 } }],
  text: ["Il reste la fréquence de l’allèle normal.", { t: "Quelle est la valeur de p, avec la précision demandée ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rows: 4 }, d: 700 }], apres: { tex: [[`p=1-q=1-${frk(SV26.q, SV26.k).replace(",", "{,}")}=${frk(SV26.p, SV26.k).replace(",", "{,}")}`, `p = 1 − q = 1 − ${frk(SV26.q, SV26.k)} = ${frk(SV26.p, SV26.k)}`]] }, ...VF([
    [frk(SV26.p, SV26.k), true, `Oui : p = 1 − q = 1 − ${frk(SV26.q, SV26.k)} = ${frk(SV26.p, SV26.k)}, avec cinq chiffres après la virgule.`],
    [frk(SV26.p1q2, SV26.k), false, "Tu as retranché q² au lieu de q. On a p + q = 1, donc p = 1 − q.", "Qui vaut 1 : p + q, ou p + q² ?"],
    [frk(SV26.p4, 4), false, "Tu as arrondi à quatre chiffres. L’énoncé demande cinq chiffres après la virgule.", "Combien de chiffres après la virgule l’énoncé demande-t-il ?"]]) } },
{ cle: "bac-2pq", beat: 9, scene: "effectifs", sujet: "la fréquence des porteurs sains au bac",
  set: EF("sv26", ["v"], { rows: 4, ti: "Épidermolyse bulleuse", su: "Donnée 5 du sujet", src: SRC_SV }),
  text: ["Question 7.b (0,5 pt) : « Calculez la fréquence des individus sains porteurs de l’allèle responsable de la maladie dans la population. »", { t: "Quelle est cette fréquence ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rows: 5 }, d: 700 }], apres: { html: `Le corrigé écrit : « f(Mm) = 2pq = 2 × ${frk(SV26.q, SV26.k)} × ${frk(SV26.p, SV26.k)} = ${frk(SV26.dpq, SV26.k)} » (0,5 pt).` }, ...VF([
    [frk(SV26.dpq, SV26.k), true, `Oui : les porteurs sains sont les hétérozygotes, dans deux cases : 2 × ${frk(SV26.p, SV26.k)} × ${frk(SV26.q, SV26.k)} = ${frk(SV26.dpq, SV26.k)}.`],
    [frk(SV26.pq, SV26.k), false, "Tu as compté une seule case pq. Les hétérozygotes occupent deux cases de l’échiquier : 2pq.", "Combien de cases de l’échiquier sont M//m ?"],
    [frk(SV26.q2, SV26.k), false, `Tu as pris p pour 1 : 2q = ${frk(SV26.q2, SV26.k)} n’est pas 2pq = ${frk(SV26.dpq, SV26.k)}. À cinq chiffres, p = ${frk(SV26.p, SV26.k)} compte. Calcule 2 × p × q.`, "Combien vaut p : exactement 1, ou un peu moins ?"]]) } },
{ cle: "bac2-p", beat: 9, scene: "effectifs", sujet: "la fréquence d’un allèle au bac, sur 2N",
  set: EF("sm26", ["obs", "theo"], { vis: 1, ti: "Drépanocytose, 5 000 enfants", su: "effectifs observés", src: SRC_SM }), d: 1,
  text: ["SM-A, question 3 (1,75 pt) : « En vous référant à la loi de Hardy-Weinberg, calculez l’effectif théorique de chaque génotype dans cette population, puis vérifiez son état d’équilibre. »", { t: "Premier calcul : quelle est la fréquence de l’allèle HbA ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ft: 1 }, d: 700 }], apres: { tex: [[`p=f(\\mathrm{HbA})=\\dfrac{2\\times${tn(SM26.n[0])}+${tn(SM26.n[1])}}{${tn(SM26.D)}}=${td(SM26.p)}`, `p = f(HbA) = (2 × ${ent(SM26.n[0])} + ${ent(SM26.n[1])}) / ${ent(SM26.D)} = ${fl(SM26.p)}`]] }, ...VF([
    [fl(SM26.p), true, `Oui : ${ent(SM26.a)} exemplaires de HbA sur ${ent(SM26.D)} exemplaires du gène, soit ${fl(SM26.p)}.`],
    [fl(SM26.pIndividus), false, "Tu as pris la fréquence du génotype HbA//HbA pour celle de l’allèle. Les HbA//HbS portent aussi un HbA : compte les exemplaires, sur 2 N.", "Les HbA//HbS portent-ils un allèle HbA ?"],
    [fl(SM26.pHeteroEntier), false, "Tu as compté chaque hétérozygote comme deux HbA. Il n’en porte qu’un : les exemplaires de HbA valent 2 × HbA//HbA + HbA//HbS.", "Combien d’exemplaires de HbA porte un HbA//HbS ?"]]) } },
{ cle: "bac2-theo", beat: 9, scene: "effectifs", sujet: "un effectif théorique, N × 2pq",
  set: EF("sm26", ["obs", "theo"], { vis: 1, ft: 1, ti: "Drépanocytose, 5 000 enfants", su: "effectifs observés", src: SRC_SM }),
  text: [`La fréquence de HbA est <i>p</i> = ${fl(SM26.p)}, celle de HbS <i>q</i> = ${fl(SM26.q)}.`, { t: "Quel est l’effectif théorique des hétérozygotes HbA//HbS ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vis: 2 }, d: 800 }], apres: { html: `Le corrigé donne ${ent(SM26.th[0])}, ${ent(SM26.th[1])} et ${ent(SM26.th[2])} individus.` }, ...VF([
    [ent(SM26.th[1]), true, `Oui : 2 × ${fl(SM26.p)} × ${fl(SM26.q)} × ${ent(SM26.N)} = ${ent(SM26.th[1])}.`],
    [ent(SM26.n[1]), false, "Tu as recopié l’effectif observé. L’effectif théorique se calcule : 2pq × N.", "L’effectif théorique se lit-il dans la colonne des observés ?"],
    [ent(SM26.qN), false, "Tu as calculé q × N. Les hétérozygotes occupent deux cases de l’échiquier : 2pq × N.", "Combien de cases de l’échiquier sont HbA//HbS ?"]]) } },
{ cle: "bac2-conclure", beat: 9, scene: "effectifs", sujet: "conclure sur l’équilibre au bac",
  set: EF("sm26", ["obs", "theo"], { vis: 2, ft: 1, ti: "Drépanocytose, 5 000 enfants", su: "observés et théoriques", src: SRC_SM }),
  text: ["Dernière ligne de la copie : vérifier l’état d’équilibre. Le sujet précise : « La population est considérée en équilibre lorsque les différences entre les effectifs théoriques et les effectifs observés ne sont pas significatives (très faibles). »", { t: "Que conclut la copie, avec quelle raison ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { hot: [0, 1, 2], hl: 1 }, d: 700 }], apres: { html: `Observés ${SM26.n.map(ent).join(", ")}, théoriques ${SM26.th.map(ent).join(", ")} : le corrigé conclut que les effectifs théoriques sont très différents des observés, donc la population n’est pas en équilibre. Pourquoi plus d’hétérozygotes qu’attendu, en Afrique équatoriale ? La leçon suivante.` }, ...VF([
    ["Pas d’équilibre : plus d’hétérozygotes que prévu", true, "Oui : les effectifs théoriques et observés diffèrent nettement, surtout pour les hétérozygotes et les HbS//HbS."],
    ["Équilibre : les écarts entre observés et théoriques sont faibles", false, "Tu as lu les écarts comme faibles. Le sujet demande des différences très faibles pour parler d’équilibre : ici, les effectifs observés et théoriques sont très différents.", "Compare l’effectif observé et l’effectif théorique des hétérozygotes : l’écart est-il très faible ?"],
    ["Pas d’équilibre : moins d’hétérozygotes que prévu", false, "La conclusion est juste, mais tu as lu l’écart à l’envers. Compare l’effectif observé des hétérozygotes à l’effectif théorique : lequel est le plus grand ?", "Quel effectif est le plus grand pour les HbA//HbS : l’observé, ou le théorique ?"]]) } },
{ cle: "bac-redige", beat: 9, scene: "effectifs", cadreToile: [20, 148, 960, 380], tag: "SM-A, 2023 normale", sujet: "calculer trois effectifs théoriques et conclure",
  set: EF("leo23", ["obs", "theo"], { vis: 1, ti: "", su: "", src: "" }),
  html: () => ty(`<details class="detail" open><summary>L’énoncé (questions 3.b et 4)</summary><p>Chez des léopards d’Afrique du Sud, un allèle mutant récessif « f » donne un pelage rougeâtre. L’allèle dominant « C » donne la couleur claire : C//C et C//f sont clairs, f//f est rougeâtre.</p><p>Le document 4 est le tableau de la scène. À la question 3.a, on a trouvé <i>p</i> = 0,742 pour C et <i>q</i> = 0,258 pour f.</p><p>« <b>3. En vous basant sur les données du document 4, calculez :</b> […] <b>b.</b> l’effectif théorique des individus pour chaque génotype en considérant que cette population est en équilibre selon la loi de Hardy-Weinberg. <b>(0.75 pt)</b> »</p><p>« <b>4.</b> En admettant qu’une population est dite en équilibre selon la loi de H-W lorsque les effectifs observés sont proches des effectifs théoriques, <b>déduisez</b> l’état d’équilibre de la population étudiée. <b>(0.5 pt)</b> »</p></details>`),
  text: ["Deux questions qui se suivent, dans un sujet de SM-A.", { t: "Rédige les trois calculs, puis ta conclusion.", fort: true }],
  redige: { sur: 1.25, consigne: "Prends une feuille : écris les trois calculs, puis une phrase qui conclut. Ensuite, on compare.", p: { vis: 2 },
    indices: ["Pour chaque génotype : d’abord sa fréquence à l’équilibre, avec p et q. Puis l’effectif total de la population.", "Pour conclure, mets chaque effectif calculé en face de l’effectif observé, et reprends les mots de la question 4."],
    lignes: [
      { t: "C//C : j’ai écrit <i>p</i>² × 217 = 0,551 × 217 ≈ 120 individus.", p: 0.25 },
      { t: "C//f : j’ai écrit 2<i>pq</i> × 217 = 0,383 × 217 ≈ 83 individus.", p: 0.25 },
      { t: "f//f : j’ai écrit <i>q</i>² × 217 = 0,066 (ou 0,067) × 217 ≈ 14 individus.", p: 0.25 },
      { t: "J’ai comparé les effectifs observés aux théoriques, et j’ai écrit qu’ils sont très éloignés, ou très différents.", p: 0.25 },
      { t: "J’ai conclu : la population n’est pas en équilibre selon la loi de Hardy-Weinberg.", p: 0.25 }],
    note: "Les 0,25 pt par calcul sont ceux du corrigé. Il donne 0,5 pt à la déduction entière : le partage en deux est le nôtre. Selon ton arrondi, 119 ou 120 convient, et 14 ou 15 aussi." } },

/* ===== 10. bilan ===== */
{ cle: "fin", beat: 10, scene: "end", set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3600, w: 300 }],
  text: ["Fin de la leçon « Génétique des populations »."], html: () => finHTML() },
];

/* ---------- les parties ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Une population", court: "Groupe" },
  { name: "Compter les allèles", court: "Allèles" }, { name: "L’échiquier de la population", court: "Échiquier" }, { name: "La génération suivante", court: "Suivante" },
  { name: "Les conditions", court: "Critères" }, { name: "Tester l’équilibre", court: "Test" }, { name: "Des malades aux porteurs", court: "Porteurs" },
  { name: "Au bac", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];

/* ---------- les mots ---------- */
const mots = {
  population: { t: "population", d: "Un ensemble d’individus de la même espèce, qui vivent dans un même lieu et se croisent entre eux." },
  "pool-genique": { t: "pool génique", d: "L’ensemble des allèles de tous les individus d’une population. Les gamètes que la population produit y puisent leurs allèles." },
  "frequence-allelique": { t: "fréquence d’un allèle", d: "La part d’un allèle parmi tous les exemplaires du gène dans la population. Chaque individu en porte deux : on divise par 2 N, pas par N. On la note p ou q." },
  "frequence-genotypique": { t: "fréquence d’un génotype", d: "La part d’un génotype parmi les individus de la population : l’effectif de ce génotype divisé par N." },
  "loi-hardy-weinberg": { t: "loi de Hardy-Weinberg", d: "Dans une population qui remplit certaines conditions, les fréquences des génotypes valent p², 2pq et q², où p et q sont les fréquences des deux allèles." },
  panmixie: { t: "panmixie", d: "Des unions au hasard dans tout le pool : chaque gamète peut rencontrer n’importe quel autre, sans choix du partenaire." },
  equilibre: { t: "équilibre de Hardy-Weinberg", d: "Une population est à l’équilibre quand ses fréquences génotypiques sont p², 2pq et q² : ses effectifs observés ne diffèrent pas des effectifs théoriques." },
};

/* ---------- la fin : une ligne de résultat, les paris, les exercices, le détail replié ---------- */
function finHTML() {
  const P = [
    ["compter-alleles", "un génotype pris pour un allèle", "l’exercice « Les fréquences d’une population »"],
    ["comparer", "une égalité vraie prise pour un test d’équilibre", "l’exercice « Tester l’équilibre de Hardy-Weinberg »"],
    ["porteurs", "q² pris pour la fréquence des porteurs", "l’exercice « Des malades aux porteurs »"],
    ["phenotypes", "un phénotype dominant pris pour un allèle, ou un équilibre lent", "l’exercice « Les fréquences de génération en génération »"],
    ["conditions", "les conditions de l’équilibre confondues entre elles", "l’exercice « Les conditions de l’équilibre »"],
  ];
  const res = P.map(([k]) => ctx.juste(k));
  const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${P[i][1]}</li>`).join("");
  const { phrase } = ctx.bilan();
  const r = (k) => ctx.rep(k), paris = [];
  if (r("enigme") != null) paris.push(r("enigme") === 2 ? "tu avais vu que les porteurs sont bien plus nombreux que les malades" : "le nombre de porteurs t’a surpris");
  if (r("yule") != null) paris.push(r("yule") === 1 ? "tu avais vu que la fréquence de B ne change pas" : "la fréquence de B qui ne change pas t’a surpris");
  if (r("une-generation") != null) paris.push(r("une-generation") === 1 ? "tu avais vu f(b//b) se figer dès la génération 1" : "f(b//b) figée dès la génération 1 t’a surpris");
  const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
  const plan = res.map((ok, i) => (ok === false ? `Le piège « ${P[i][1]} » : ${P[i][2]}.` : null)).filter(Boolean).map((x) => `<li>${x}</li>`).join("");
  const exos = P.map(([, piege, ex]) => `${piege} : ${ex}`);
  const suite = ["les facteurs qui font varier une population, mutation, sélection, dérive, migration, et l’espèce, dans la leçon suivante", "ce que tu as fait ici couvre les capacités du programme sur les fréquences, la loi de Hardy-Weinberg et ses calculs"];
  return ty(`<p class="gp-res">${ligne}</p><a class="lien-exos" href="/pilote/genetique-populations/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    + `${plan ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${plan}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Piège par piège</div><ol>${exos.map((x) => `<li>${x}</li>`).join("")}</ol></div>`
    + `<div class="next"><div class="pari-k">La suite</div><ol>${suite.map((x) => `<li>${x}</li>`).join("")}</ol></div></details>`);
}

/* ---------- scènes ---------- */
scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O);

/* ---------- contrôles par étape ---------- */
S.cases = new Set(); S.fini = false;
const resetS = () => { S.cases = new Set(); S.fini = false; };
let jeton = 0;
const CTL = {
  // case : l'élève touche la case qui manque (bouton, ou un toucher sur la case) ; la case se remplit, puis la barre
  case: { html: () => `<div class="ctl"><button type="button" class="ctl-btn" data-case="${IHOMO}">Remplir la case vide</button></div><p class="ctl-note" id="casefb" aria-live="polite"></p>`,
    init() {
      const sc = scenes.rencontre, c = ECH.pop.cells[IHOMO], tot = ECH.gen1.barre;
      sc.manual = new Set(S.cases);
      // le texte suit l'animation : rien n'est écrit avant que la case ne soit née, ni la somme avant que la barre ne soit pleine
      const sync = (etat) => {
        root.querySelectorAll("[data-case]").forEach((b) => { const fait = S.cases.has(+b.dataset.case); b.disabled = fait; b.classList.toggle("fait", fait); });
        const somme = `Les quatre cases : <i>p</i><sup>2</sup> + 2<i>pq</i> + <i>q</i><sup>2</sup> = ${fl(tot[0])} + ${fl(tot[1])} + ${fl(tot[2])} = ${fl(tot[0] + tot[1] + tot[2])}, soit (<i>p</i> + <i>q</i>)<sup>2</sup> = 1, comme pour toute répartition.`;
        const el = $("#casefb");
        if (!el) return;
        el.innerHTML = ty(etat === 0 ? "Touche la case vide, ou le bouton." : etat === 1 ? "Les deux gamètes se rencontrent." : etat === 2 ? `Case remplie : ${c.geno}, ${c.wl}.` : `Case remplie : ${c.geno}, ${c.wl}. ${somme}`);
      };
      const remplir = () => {
        if (S.cases.has(IHOMO)) return;
        S.cases.add(IHOMO); S.fini = true; sync(1); ctx.stop();
        const mon = ++jeton, ici = () => mon === jeton && ctx.etape() && ctx.etape().cle === "somme";
        ctx.tween(sc, { ["c" + IHOMO]: 1 }, 1700).then(() => { sc.manual.add(IHOMO); if (!ici()) { sc.render(); return null; } sc.render(); sync(2); return ctx.tween(sc, { phe: 1 }, 900); }).then(() => { if (ici()) sync(3); });
        ctx.majNav();
      };
      root.querySelectorAll("[data-case]").forEach((b) => b.addEventListener("click", remplir));
      sc.onCell = (i) => { if (i === IHOMO && ctx.etape() && ctx.etape().cle === "somme") remplir(); };
      if (S.cases.size) { sc.p.phe = 1; sc.manual.add(IHOMO); sc.render(); }
      if (S.cases.size) S.fini = true;
      sync(S.cases.size ? 3 : 0);
    } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { resetS(); },
  plain: (s) => s.replace(/\/\//g, " barre ").replace(/→/g, " donne ").replace(/²/g, " au carré "),
  demonter() { jeton++; } };
});
}
