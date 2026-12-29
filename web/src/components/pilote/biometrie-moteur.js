/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La biométrie : étude quantitative de la variation » (SVT 2ᵉ Bac, filière SM-A), format v3.
 * Plan d'auteur : docs/refonte/specs/biometrie.md (il fait foi pour l'ordre, les paris, les leurres et les
 * conceptions erronées) ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Onze parties, 33 étapes : l'énigme de Johannsen (les graines
 * les plus lourdes d'un lot), ce qu'il faut savoir (la moyenne pondérée), deux sortes de variation (par sauts, sans sauts ; Quetelet), représenter un lot
 * (effectif total, bâtons, échelle), le centre (moyenne, mode), l'étalement (écart-type, rappel, intervalle),
 * un lot, deux sommets (la figure-clé : « deux polygones superposés »), sélectionner (le retour de l'énigme,
 * la lignée pure, la sélection efficace), le rendement, deux exemples « de la forme du bac », le bilan.
 * Couvertes : svt-sma 2.1.1 à 2.1.4. Hors de cette leçon : la génétique des populations (leçon à part).
 *
 * Les scènes vivent dans biometrie-scenes-{a,b,c}.js, les outils et TOUS les nombres dans biometrie-outils.js.
 * Aucune valeur affichée n'est tapée à la main : elle sort d'un calcul. Les données sont inventées (« lot
 * d'étude ») ; aucun sujet de biométrie n'étant transcrit, la partie « Au bac » est de la FORME du bac.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./biometrie-autrement";
import * as T from "./biometrie-outils.js";
import { scenesA } from "./biometrie-scenes-a";
import { scenesB } from "./biometrie-scenes-b";
import { scenesC } from "./biometrie-scenes-c";

const { fr, ent, frT, JEU, ST, MOY, SIG, outilsScene } = T;
const NNB = "\u202f";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsScene(ctx);
const ty = ctx.ty;

/* ---------- ce que le script calcule ---------- */
const I = (x) => `<i>${x}</i>`;
const XB = I("x̄");
const xi = `${I("x")}<sub>i</sub>`, fi = `${I("f")}<sub>i</sub>`;
const cg = (x, d = 1) => `${fr(x, d)}${NNB}cg`;
const dxy = (x) => x.toString().replace(".", "{,}");          // un nombre dans une formule KaTeX : 5{,}75
const nx = (x, d = 2) => fr(x, d).replace(",", "{,}");

const D = ST.D, D2 = ST.D2, M = ST.M, G1 = ST.G1, G2 = ST.G2, G3 = ST.G3, EE = ST.E, F = ST.F, F2 = ST.F2, SEM = T.SEM;
const DMIN = Math.min(...T.vals("D")), DMAX = Math.max(...T.vals("D")), D2MIN = Math.min(...T.vals("D2")), D2MAX = Math.max(...T.vals("D2"));
const NM = M.N, V5 = D.mode, V6 = V5 + 1;                        // le mode de D (5) et la valeur voisine (6)
const eD = (x) => JEU.D.f[x];                                    // l'effectif d'une valeur de D
const CLASSE_MOD = M.mode, CLASSE_MOD_TXT = T.classeTxt("M", CLASSE_MOD), EFF_MOD = M.fmax;
const SAV = T.SAVOIR, SAV_MODE = SAV.L.reduce((a, b) => (b[1] > a[1] ? b : a))[0];
const SIG_G1 = SIG.G1, DG1 = T.DEC_G1, DG2 = T.DEC_G2;

/* ---------- les états de la scène `poly` et `table` ---------- */
const P = (o) => ({ jeu: "D", jeu2: "D2", duo: "un", mode: "aucun", poly: 0, pts: [], sup: [], sup2: [], comp: 0, sel: [], moy: [], moy2: [], ecarts: 0, sig: 0, som: 0, ech: 0,
  cote: 0, coteV: V5, gris: 0, leg: 0, etq: "", vide: 0, cloche: 0, deux: 0, axe: 0, ax3: 0, lg: 0, lgA: "", lgB: "", tit: "", sub: "", cur: 0, ghost: 0, ...o });
const TB = (o) => ({ jeu: "D", cols: 2, sum: 0, res: 0, fx: -1, src: "", tit: "", sub: "", ...o });
// les documents 2 et 3 de SM-A 2026 N, exercice 2 : les quatre distributions, l'une sous l'autre
const tabFeve = () => { const L = (n, k, xs) => `<tr><th>${n}</th>${xs.map((x) => `<td>${T.JEU[k].f[x] || 0}</td>`).join("")}</tr>`, B = (xs, R) => `<div class="bi-large"><table class="bi-feve"><tbody><tr><th>NGP</th>${xs.map((x) => `<td>${x}</td>`).join("")}</tr>${R}</tbody></table></div>`, suite = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  return `<details class="detail" open><summary>Les effectifs (documents 2 et 3)</summary>${B(suite(21, 29), L("P₁", "V1", suite(21, 29)) + L("P'₁", "V1s", suite(21, 29)) + L("P'₂", "V2s", suite(21, 29)))}${B(suite(12, 19), L("P₂", "V2", suite(12, 19)))}</details>`; };
const SRC_ETUDE = "lot d’étude, données inventées";
const SRC_BAC = "dans le style du bac, données inventées";
const TI_M = "Le lot de l’énigme", SU_M = `${NM} graines, classes de ${JEU.M.larg}${NNB}cg`;
const MALL = T.vals("M");                                        // les huit classes de M

const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });

/* ---------- les étapes ---------- */
const STEPS = [

/* ===== 0. l'énigme ===== */
{ cle: "johannsen", beat: 0, scene: "poly", tag: "1903 · Johannsen", set: P({ axe: 1, tit: "Le lot d’étude", sub: `${NM} graines, pesées en cg` }), sujet: "ce que donnent les graines les plus lourdes",
  text: ["En 1903, Johannsen sème les graines les plus lourdes d’un lot de haricots.", `Refais son geste sur un lot d’étude : le lot pèse en moyenne ${fr(T.ENIGME.lot, 1)}${NNB}cg, les graines semées ${fr(T.ENIGME.semees, 1)}${NNB}cg.`, { t: "Que pèseront, en moyenne, les graines de leurs descendants ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { ax3: 1 }, d: 900 }],
    apres: { html: `Trois questions restent ouvertes : <b>comment résumer un lot de ${NM} graines en deux nombres ? pourquoi les descendants ne sont-ils pas aussi lourds que leurs parents ? en recommençant, gagnerait-on encore ?</b>` },
    ...BET([
    ["plus lourdes que le lot, aussi lourdes que les graines semées", `Tu as supposé que toute la masse des parents se transmet. Les descendants pèsent ${cg(T.ENIGME.desc)} : moins que les graines semées (${cg(T.ENIGME.semees)}).`],
    ["plus lourdes que le lot, moins lourdes que les graines semées", `Tu avais vu juste : les descendants pèsent ${cg(T.ENIGME.desc)}, plus que le lot (${cg(T.ENIGME.lot)}) et moins que les graines semées (${cg(T.ENIGME.semees)}).`, 1],
    ["comme le lot : choisir ne change rien", `Tu as supposé que choisir ne change rien. Les descendants pèsent ${cg(T.ENIGME.desc)}, plus que le lot (${cg(T.ENIGME.lot)}) : choisir les plus lourdes a déplacé la moyenne.`]]) } },
/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "v-savoir", beat: 1, scene: "poly", set: P({ vide: 1, tit: "Une moyenne, à la main", sub: "un petit calcul avant de continuer" }), sujet: "la moyenne pondérée",
  text: [`Pour résumer un lot, on part de sa moyenne. Voici un tout petit lot : ${SAV.L[0][1]} plants portent ${SAV.L[0][0]} gousses ; ${SAV.L[1][1]} plant en porte ${SAV.L[1][0]}.`, { t: "Quel est le nombre moyen de gousses par plant ?", fort: true }],
  verifie: { apres: { html: "Chaque valeur compte autant de fois que son effectif : c’est une moyenne pondérée." }, ...VF([
    [`${fr(SAV.moy, 0)} : ${SAV.calc}`, true, `Oui : ${SAV.L.map(([x, e]) => `${e} plant${e > 1 ? "s" : ""} à ${x}`).join(" et ")}, soit ${SAV.S} gousses pour ${SAV.N} plants.`],
    [`${fr(SAV.sans, 0)} : ${SAV.ecartes}`, false, "Tu as fait la moyenne des deux valeurs, comme si chacune ne comptait qu’une fois. Trois plants portent 2 gousses : cette valeur compte trois fois.", "Combien de plants portent chaque valeur ?"],
    [`${SAV_MODE} : la valeur la plus fréquente`, false, "Tu as pris la valeur la plus fréquente pour la moyenne. Elle donne le plus grand effectif ; la moyenne, elle, tient compte de toutes les valeurs.", "La moyenne tient-elle compte de la valeur isolée ?"]]) } },

/* ===== 2. deux sortes de variation ===== */
{ cle: "deux-variables", beat: 2, scene: "poly", set: P({ vide: 1, tit: "Deux façons de varier", sub: "le nombre de graines, la masse d’une graine" }), sujet: "variation par sauts ou sans sauts",
  text: [`Le nombre de graines d’une gousse varie par sauts : ${DMIN}, ${DMIN + 1}, ${DMIN + 2}, des nombres entiers.`, { t: "La masse d’une graine, notée au cg près, varie-t-elle par sauts ou sans sauts ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Par sauts : variation <b>[[variation-discontinue|discontinue]]</b> ; sans sauts : variation <b>[[variation-continue|continue]]</b>. La raison compte autant que le mot." },
    ...VF([
    [`sans sauts : entre ${T.NATURE.voisines[0]} et ${T.NATURE.voisines[1]} cg, d’autres masses existent`, true, "Oui : une masse se mesure, et toute valeur d’un intervalle est possible. Que la balance donne des cg entiers est un arrondi, pas la nature du caractère."],
    [`sans sauts : elle prend ${T.NATURE.valeursLot} valeurs différentes dans ce lot`, false, "La réponse est juste, la raison ne l’est pas. Ce n’est pas le nombre de valeurs observées qui décide : c’est qu’il existe des valeurs entre deux masses voisines.", "Un caractère compté qui prend dix valeurs devient-il continu ?"],
    ["par sauts : elle n’est notée qu’en cg entiers", false, `Tu as pris l’arrondi de la mesure pour la nature du caractère. Une masse notée en cg entiers reste une grandeur mesurée : entre ${T.NATURE.voisines[0]} et ${T.NATURE.voisines[1]} cg, d’autres masses existent.`, "Que se passe-t-il entre deux masses voisines, avant d’arrondir ?"]]) } },
{ cle: "quetelet", beat: 2, scene: "poly", tag: "1835 · Quetelet", set: P({ vide: 1, tit: "Des mesures sur des milliers d’hommes", sub: "d’une même population" }), sujet: "la forme d’une répartition",
  text: ["Vers 1835, Quetelet étudie les mesures de milliers d’hommes d’une même population.", { t: "Comment leurs tailles se répartissent-elles, du plus petit au plus grand ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { cloche: 1 }, d: 1100 }],
    apres: { html: "Une forme en cloche, autour d’un centre, pour des individus d’une même population : la partie 6 montre un lot qui ne suit pas cette forme.<br><b>Pour aller plus loin.</b> Quetelet appelait « l’homme moyen » celui que décrivent les moyennes de toutes ses mesures." },
    ...BET([
    ["la plupart près du centre, de moins en moins vers les extrêmes", "Tu avais vu juste : les mesures se groupent autour d’un centre, en cloche.", 1],
    ["à peu près autant à chaque taille", "Tu as supposé une répartition sans forme. Les tailles se groupent autour d’un centre, et les extrêmes sont rares : la courbe est une cloche."],
    ["deux groupes : les petits et les grands", "Tu as supposé deux groupes. Pour des hommes d’une même population, les tailles se groupent autour d’un seul centre."]]) } },

/* ===== 3. représenter un lot ===== */
{ cle: "effectif-total", beat: 3, scene: "table", set: TB({ jeu: "D", cols: 2, sum: 0, src: SRC_ETUDE, tit: "Le lot D", sub: "nombre de graines par gousse" }), sujet: "l’effectif total",
  text: [`Le lot D donne le nombre de graines de chaque gousse. Une ligne : une valeur ${xi}, et le nombre ${fi} de gousses qui la portent.`, { t: "Combien de gousses ont été étudiées ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { sum: 1 }, d: 700 }], apres: { html: `La somme des effectifs, Σ${fi}, est l’<b>effectif total</b>.` }, ...VF([
    [`${D.N} = ${D.P.map(([, e]) => e).join(" + ")}`, true, "Oui : on additionne les effectifs, c’est-à-dire les nombres de gousses de chaque ligne."],
    [`${D.n} = ${D.P.map(() => 1).join(" + ")}`, false, "Tu as compté les lignes du tableau. Une ligne peut porter plusieurs gousses : l’effectif total additionne les nombres de gousses.", "Une ligne représente-t-elle une seule gousse ?"],
    [`${D.P.reduce((a, [x]) => a + x, 0)} = ${D.P.map(([x]) => x).join(" + ")}`, false, "Tu as additionné les valeurs, des nombres de graines. Pour compter les gousses, il faut additionner leurs effectifs.", "Que compte la colonne de gauche : des gousses ou des graines ?"]]) } },
{ cle: "batons", beat: 3, scene: "poly", set: P({ jeu: "D", mode: "batons", tit: "Le lot D", sub: "un bâton par valeur" }), sujet: "le vide entre deux valeurs",
  text: ["Voici le même lot : un bâton par valeur, de la hauteur de son effectif.", { t: `Entre le bâton ${V5} et le bâton ${V6}, rien. Que dit ce vide ?`, fort: true }],
  pari: { label: "Réponds", apres: { html: "Valeurs isolées : la variation discontinue se représente valeur par valeur." }, ...VF([
    [`aucune gousse ne peut porter ${fr(V5 + 0.5, 1)} graines : les valeurs sont isolées`, true, "Oui : un nombre de graines est compté, il ne prend que des valeurs entières. Le vide est un vrai saut, pas un manque de données."],
    ["aucune gousse de ce lot n’en porte : avec plus de gousses, le vide se comblerait", false, "Tu as pris le vide pour un hasard d’échantillon. Même avec mille gousses, aucune ne porterait une demi-graine.", "Une gousse peut-elle porter une demi-graine ?"],
    [`le caractère ne prend que ${D.n} valeurs ici : ce petit nombre fait les vides`, false, `Tu as pris le nombre de valeurs pour la cause. Il ne décide pas : une masse relevée en peu de valeurs laisse aussi des vides sur le graphe, mais d’autres masses existent entre elles. Ici, aucune valeur n’existe entre ${V5} et ${V6}.`, "Entre deux masses voisines, y a-t-il aussi un vide ?"]]) } },
{ cle: "echelle", beat: 3, scene: "poly", set: P({ jeu: "D", mode: "batons", ech: 1, tit: "Le lot D", sub: "à l’échelle du papier millimétré" }), sujet: "lire l’échelle d’un graphe",
  text: [`Sur le papier millimétré, l’échelle est imposée : ${T.echPhrase("D")}.`, { t: `Le bâton de la valeur ${V5}, qui compte ${eD(V5)} gousses, mesure combien ?`, fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { cote: 1 }, d: 800 }], apres: { html: `Sur le papier : hauteur = effectif ÷ ${T.ECH.D.k}. L’échelle fait partie de la réponse.` }, ...VF([
    [`${fr(T.cm("D", eD(V5)), 0)} cm : ${eD(V5)} ÷ ${T.ECH.D.k}`, true, `Oui : ${T.ECH.D.k} gousses par centimètre, donc ${eD(V5)} gousses font ${fr(T.cm("D", eD(V5)), 0)} cm.`],
    [`${fr(eD(V5) * T.ECH.D.k, 0)} cm : ${eD(V5)} × ${T.ECH.D.k}`, false, "Tu as multiplié par l’échelle au lieu de diviser. Si 1 cm représente 2 gousses, il faut moins de centimètres que de gousses.", "1 cm représente plusieurs gousses : la hauteur est-elle plus grande ou plus petite que l’effectif ?"],
    [`${eD(V5)} cm : ${eD(V5)} × 1`, false, "Tu as pris 1 cm par gousse, sans lire l’échelle. Elle est imposée : ici 1 cm représente 2 gousses.", "Où la légende donne-t-elle ce que représente 1 cm ?"]]) } },

/* ===== 4. le centre ===== */
{ cle: "moyenne-D", beat: 4, scene: "table", set: TB({ jeu: "D", cols: 2, sum: 1, src: SRC_ETUDE, tit: "Le lot D", sub: "nombre de graines par gousse" }), sujet: "la moyenne d’un lot",
  text: ["Pour résumer le lot par un nombre, on calcule sa moyenne.", { t: "Quel calcul donne le nombre moyen de graines par gousse ?", fort: true }],
  deriv: [
    { tex: `f_ix_i:\\ ${D.P.slice(0, 2).map(([x, e]) => `${e}\\times ${x}=${e * x}`).join(",\\ ")},\\ \\dots`, alt: `fᵢxᵢ : ${D.P.slice(0, 2).map(([x, e]) => `${e} × ${x} = ${e * x}`).join(", ")}, …`, r: "une colonne de plus : chaque valeur multipliée par son effectif", p: { cols: 3 } },
    { tex: `\\sum f_ix_i=${D.S1}`, alt: `Σ fᵢxᵢ = ${D.S1}`, r: "la somme de cette colonne", p: { sum: 2 } }],
  pari: { label: "Réponds", reveal: [{ p: { cols: 3, sum: 2, res: 1 }, d: 700 }], apres: { html: `${XB} = Σ${fi}${xi} / Σ${fi} : la [[moyenne]] d’un lot. Chaque valeur compte autant de fois que son effectif.` }, ...VF([
    [`${D.S1} / ${D.N} = ${T.xb("D")}`, true, "Oui : la somme des fᵢxᵢ, divisée par l’effectif total."],
    [`${D.S1} / ${D.n} ≈ ${fr(D.S1 / D.n)}`, false, "Tu as divisé par le nombre de valeurs. On divise par l’effectif total, le nombre de gousses du lot.", "Combien de gousses compte le lot : le nombre de lignes, ou la somme des effectifs ?"],
    [`${D.P.reduce((a, [x]) => a + x, 0)} / ${D.n} = ${fr(D.P.reduce((a, [x]) => a + x, 0) / D.n, 0)}`, false, "Tu as additionné les valeurs sans tenir compte des effectifs. La valeur 5 compte six fois, la valeur 3 une seule.", "Les valeurs ont-elles toutes le même nombre de gousses ?"]]) } },
{ cle: "mode-D", beat: 4, scene: "poly", set: P({ jeu: "D", mode: "batons", moy: ["D"], tit: "Le lot D", sub: "bâtons et moyenne" }), sujet: "la valeur la plus fréquente",
  text: ["Revoici les bâtons du lot D, avec sa moyenne.", { t: "Quel nombre de graines par gousse est le plus fréquent ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { som: 1 }, d: 700 }], apres: { html: `La valeur la plus fréquente est le <b>[[mode]]</b> : ${D.mode}. Ce n’est pas la moyenne, ${T.xb("D")}.` }, ...VF([
    [`${D.mode} : ${eD(D.mode)} gousses en portent ${D.mode}`, true, `Oui : le bâton le plus haut est celui de la valeur ${D.mode}.`],
    [`${D.fmax + 0} : le plus grand effectif lu`, false, `Tu as donné l’effectif au lieu de la valeur. ${D.fmax} est le nombre de gousses ; la valeur la plus fréquente est celle qui porte ce nombre.`, "Le bâton le plus haut mesure combien de gousses, et à quelle valeur est-il ?"],
    [`${T.xb("D")} : la valeur moyenne, la plus typique du lot`, false, "Tu as pris la moyenne pour la valeur la plus fréquente. La moyenne est un calcul sur tout le lot ; ici, aucune gousse ne porte 5,75 graines.", "Une gousse peut-elle porter 5,75 graines ?"]]) } },

/* ===== 5. l'étalement ===== */
{ cle: "meme-moyenne", beat: 5, scene: "poly", set: P({ jeu: "D", jeu2: "D2", duo: "deux", mode: "batons", moy: ["D"], moy2: ["D2"], lg: 1, lgA: "lot D", lgB: "lot D2", tit: "Deux lots, même effectif", sub: `${D.N} gousses dans chaque lot` }), sujet: "deux lots de même moyenne",
  text: ["Voici le lot D et un second lot, D2, de même effectif et de même moyenne.", { t: "Qu’est-ce qui distingue ces deux lots ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ecarts: 1 }, d: 900 }], apres: { html: "Même centre, étalements différents : il faut un second nombre." }, ...VF([
    ["D est plus étalé : ses valeurs s’écartent davantage de leur moyenne", true, `Oui : D va de ${DMIN} à ${DMAX} graines, D2 de ${D2MIN} à ${D2MAX}, et ses segments d’écart sont plus longs. Un seul nombre, la moyenne, ne les distingue pas.`],
    [`D est plus fourni : ses gousses montent jusqu’à ${DMAX} graines`, false, "Tu as pris « étalé » pour « fourni ». Les deux lots ont le même effectif et la même moyenne : D ne porte pas plus de graines, il les répartit plus loin du centre.", "Les deux lots ont-ils le même nombre de gousses et la même moyenne ?"],
    ["rien ne les distingue : même effectif, même moyenne", false, "Tu as cru que la position suffit à décrire un lot. À même moyenne, les valeurs peuvent rester près du centre ou s’en écarter beaucoup : les segments d’écart ne sont pas de même longueur.", "Regarde l’éloignement des bâtons par rapport au repère de la moyenne."]]) } },
{ cle: "variance-D", beat: 5, scene: "table", set: TB({ jeu: "D", cols: 3, sum: 2, res: 1, src: SRC_ETUDE, tit: "Le lot D", sub: "nombre de graines par gousse" }), sujet: "la variance et l’écart-type",
  text: [`Pour mesurer l’étalement, pars de l’écart de chaque valeur à la moyenne, ${xi} − ${XB}.`, "On veut un nombre par gousse, exprimé en graines comme les valeurs.", { t: "Quel calcul mesure l’étalement du lot D ?", fort: true }],
  deriv: [
    { tex: `\\sum f_i(x_i-\\bar x)=${D.S1}-${D.N}\\times ${nx(D.xbar)}=${Math.round(D.ecartSomme)}`, alt: `Σ fᵢ(xᵢ − x̄) = ${D.S1} − ${D.N} × ${T.xb("D")} = ${Math.round(D.ecartSomme)}`, r: "les écarts se compensent toujours : on les élève au carré, tous deviennent positifs" },
    { tex: `(x_i-\\bar x)^2:\\ (${D.P[0][0]}-${nx(D.xbar)})^2=${nx((D.P[0][0] - D.xbar) ** 2, 4)}\\ \\dots`, alt: `(xᵢ − x̄)² : (${D.P[0][0]} − ${T.xb("D")})² = ${frT((D.P[0][0] - D.xbar) ** 2)} …`, r: "une colonne de plus", p: { cols: 4 } },
    { tex: `\\sum f_i(x_i-\\bar x)^2=${nx(D.SC, 2)}`, alt: `Σ fᵢ(xᵢ − x̄)² = ${T.sc("D")}`, r: "chaque carré compté autant de fois que son effectif", p: { cols: 5, sum: 3 } }],
  verifie: { reveal: [{ p: { cols: 5, sum: 3, res: 3 }, d: 800 }], apres: { html: `${T.sc("D")} / ${D.N} = ${T.vr("D")} : c’est la [[variance]] ${I("V")}. Sa racine, σ ≈ ${T.sg("D")} graine, est l’[[ecart-type|écart-type]]. Pour le lot D2, σ ≈ ${T.sg("D2")} : D est bien le plus étalé.` }, ...VF([
    [`√(${T.sc("D")} / ${D.N}) ≈ ${T.sg("D")}`, true, "Oui : la moyenne des carrés par gousse, puis sa racine pour revenir en graines."],
    [`${T.sc("D")} / ${D.N} = ${T.vr("D")}`, false, "Tu t’es arrêté à la moyenne des carrés : elle est en graines au carré. Prends sa racine.", "Dans quelle unité est ce nombre ?"],
    [`√(${T.sc("D")} / ${D.n}) ≈ ${fr(Math.sqrt(D.SC / D.n))}`, false, "Tu as divisé par le nombre de valeurs. On divise par l’effectif total, le nombre de gousses du lot.", "Combien de gousses compte le lot ?"]]) } },
{ cle: "rappel", beat: 5, scene: "poly", set: P({ vide: 1, tit: "Deux lots de plants", sub: "nombre de gousses par plant" }), sujet: "ce que dit l’écart-type",
  text: ["Mi-parcours, le bon moment pour une pause.", `Lot A : x̄ = ${T.RAPPEL.A.m}, σ = ${T.RAPPEL.A.s}. Lot B : x̄ = ${T.RAPPEL.B.m}, σ = ${T.RAPPEL.B.s}.`, { t: "Que peut-on dire de ces deux lots de plants ?", fort: true }],
  verifie: { reveal: [{ p: { deux: 1 }, d: 1000 }], apres: { html: "Même centre, largeurs différentes : un σ plus grand dit des valeurs plus dispersées, pas des valeurs plus grandes." }, ...VF([
    ["B est plus étalé ; les deux produisent autant en moyenne", true, "Oui : les deux lots ont la même moyenne, donc autant de gousses par plant en moyenne ; σ plus grand, donc des plants plus dispersés autour d’elle."],
    ["B produit plus ; son écart-type est plus grand", false, "Tu as lu « σ plus grand » comme « plants plus grands ». L’écart-type mesure la dispersion, pas le niveau : les deux lots ont la même moyenne.", "L’écart-type dit-il où se tient le lot, ou combien il s’étale ?"],
    ["A et B sont pareils ; leur moyenne est la même", false, `Tu as cru que la position suffit à décrire un lot. À même moyenne, B s’étale plus que A : leurs écarts-types, ${T.RAPPEL.B.s} et ${T.RAPPEL.A.s}, le disent.`, "Les deux écarts-types sont-ils égaux ?"]]) } },
{ cle: "intervalle", beat: 5, scene: "poly", set: P({ jeu: "D", mode: "batons", moy: ["D"], tit: "Le lot D", sub: `autour de la moyenne ${T.xb("D")}` }), sujet: "l’intervalle x̄ ± σ",
  text: [`Autour de la moyenne, l’intervalle [${XB} − σ ; ${XB} + σ] vaut [${fr(D.lo)} ; ${fr(D.hi)}].`, { t: "Combien de gousses y tombent ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { sig: 1 }, d: 900 }], apres: { html: "La majorité du lot est dans l’intervalle ; plus σ est petit, plus le lot est groupé autour de sa moyenne." }, ...VF([
    [`${D.nDans} : les bâtons ${D.dans.slice(0, -1).join(", ")} et ${D.dans[D.dans.length - 1]}`, true, `Oui : ${D.dans.map(eD).join(" + ")} = ${D.nDans} gousses sur ${D.N}. Les valeurs ${D.dans[0]}, ${D.dans[1]} et ${D.dans[2]} sont toutes entre ${fr(D.lo)} et ${fr(D.hi)}.`],
    [`${D.P.filter(([x]) => x >= Math.floor(D.lo) && x <= Math.round(D.hi)).reduce((a, [, e]) => a + e, 0)} : les bâtons ${Math.floor(D.lo)} à ${Math.round(D.hi)}`, false, `Tu as arrondi les bornes avant de compter. La valeur ${Math.floor(D.lo)} est sous ${fr(D.lo)} : elle est hors de l’intervalle.`, `La valeur ${Math.floor(D.lo)} est-elle entre ${fr(D.lo)} et ${fr(D.hi)} ?`],
    [`${D.dans.slice(0, 2).reduce((a, x) => a + eD(x), 0)} : les bâtons ${D.dans[0]} et ${D.dans[1]}`, false, `Tu as exclu la valeur ${D.dans[2]} parce que la borne est décimale. ${D.dans[2]} est sous ${fr(D.hi)} : elle est dans l’intervalle.`, `La valeur ${D.dans[2]} est-elle sous ${fr(D.hi)} ?`]]) } },

/* ===== 6. un lot, deux sommets (la figure-clé) ===== */
{ cle: "histo-M", beat: 6, scene: "poly", set: P({ jeu: "M", mode: "histo", tit: TI_M, sub: SU_M }), sujet: "le polygone de fréquences d’une variation continue",
  text: [`Reviens aux ${NM} graines du lot de l’énigme : pesées, puis rangées en classes de ${JEU.M.larg}${NNB}cg.`, "Le [[polygone-de-frequences|polygone de fréquences]] relie un point par classe, à la hauteur de son effectif.", { t: `À quelle masse places-tu le point de la classe ${CLASSE_MOD_TXT} ?`, fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { pts: [T.PT_DEPART] }, d: 600 }],
    apres: { html: `La classe la plus peuplée, ${CLASSE_MOD_TXT} avec ${EFF_MOD} graines, est la [[classe-modale|classe modale]].` }, ...VF([
    [`en ${T.PT_DEPART}${NNB}cg`, true, "Oui : la classe est représentée par la masse qui est en son milieu."],
    [`en ${T.classe("M", CLASSE_MOD)[0]}${NNB}cg`, false, "Tu as placé le point sur la borne gauche. Le point représente toute la classe : il va en son milieu.", "Quelle masse représente le mieux les graines de la classe entière ?"],
    [`en ${T.classe("M", CLASSE_MOD)[1]}${NNB}cg`, false, "Tu as placé le point sur la borne droite, qui ouvre déjà la classe suivante. Le point va au milieu de la classe.", "Quelle masse représente le mieux les graines de la classe entière ?"]]) } },
{ cle: "polygone-M", beat: 6, scene: "poly", sujet: "poser les points du polygone",
  set: P({ jeu: "M", mode: "histo", pts: [T.PT_DEPART], poly: 0, tit: TI_M, sub: SU_M }),
  get seq() { return S.bp >= T.PT_AUTRES.length ? [{ p: { pts: MALL, poly: 1, cur: 0, moy: ["M"] }, d: 10 }] : [{ p: { pts: [T.PT_DEPART, ...T.PT_AUTRES.slice(0, S.bp)], cur: T.PT_AUTRES[S.bp] }, d: 10 }]; },
  text: ["À toi de poser les autres points : un par classe, à la hauteur de son effectif.", { t: "Place le point de chaque classe, de gauche à droite.", fort: true }],
  ctl: "points", need: () => S.bp >= T.PT_AUTRES.length, needLabel: "Pose les sept points" },
{ cle: "sommets", beat: 6, scene: "poly", sujet: "la forme du polygone d’un lot",
  set: P({ jeu: "M", mode: "histo", pts: MALL, poly: 1, moy: ["M"], tit: TI_M, sub: SU_M }),
  text: ["Regarde la forme du polygone de ce lot.", { t: "Que dit cette forme sur le lot ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { som: 1 }, d: 700 }],
    apres: { html: "Deux sommets : courbe <b>bimodale</b>, [[population-heterogene|population hétérogène]] ; un seul sommet : courbe <b>unimodale</b>, population <b>homogène</b>." }, ...VF([
    ["deux groupes mêlés : chaque groupe a son sommet", true, "Oui : le polygone a deux bosses, comme si deux groupes de graines s’étaient mêlés, chacun autour de sa valeur la plus fréquente."],
    ["un seul groupe, très étalé : l’écart-type est grand", false, "Tu as lu un grand σ à la place de deux sommets. Un seul groupe, même très étalé, a une seule bosse ; ici le polygone redescend entre deux hauteurs.", "Un lot très étalé a-t-il forcément un creux au milieu ?"],
    ["un seul groupe coupé en deux : le milieu crée deux sommets", false, "Tu as cru que le milieu crée deux sommets. Les classes sont de simples tranches de masse : elles ne coupent pas un groupe, elles le comptent.", "Les classes créent-elles des graines, ou les rangent-elles ?"]]) } },
{ cle: "deux-lignees", beat: 6, scene: "poly", sujet: "un lot formé de deux lignées pures",
  set: P({ jeu: "M", mode: "histo", pts: MALL, poly: 1, moy: ["M"], leg: 1, tit: TI_M, sub: SU_M }),
  seq: [{ p: { comp: 1 }, d: 1000 }, { p: { moy: ["ML", "MG"] }, d: 300, w: 200 }],
  text: ["Ce lot d’étude a été formé en mêlant deux [[lignee-pure|lignées pures (races pures)]], une légère et une lourde.", `On le sait par la façon dont il a été formé. Les moyennes des deux lignées : ${fr(MOY.ML, 1)} et ${fr(MOY.MG, 1)}${NNB}cg.`] },
{ cle: "semences", beat: 6, scene: "poly", sujet: "la moyenne des graines semées",
  set: P({ jeu: "M", mode: "histo", pts: MALL, poly: 1, comp: 1, moy: ["ML", "MG"], sel: [...T.SEM_CLASSES_X], leg: 1, tit: TI_M, sub: SU_M }),
  text: [`On sème les ${SEM.N} graines des deux classes les plus lourdes, ${T.SEM_CLASSES_X.join(" et ")}${NNB}cg.`, { t: `Quel calcul redonne le ${fr(SEM.xbar, 1)}${NNB}cg de l’énigme ?`, fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { moy: ["ML", "MG", "SEM"] }, d: 700 }], apres: { html: `Chaque classe compte avec son centre et son effectif : ${fr(SEM.S1, 0)} / ${SEM.N} ≈ ${fr(SEM.xbar, 1)}${NNB}cg. Les ${SEM.N} graines semées sont toutes de la lignée lourde.` }, ...VF([
    [T.calcSem(), true, `Oui : le centre de chaque classe, pondéré par son effectif, puis divisé par les ${SEM.N} graines. C’est le même calcul que la moyenne du lot.`],
    [T.calcSemOublie(), false, "Tu as fait la moyenne des deux centres, comme si chaque classe ne comptait qu’une fois. Elles n’ont pas le même effectif.", "Les deux classes ont-elles le même nombre de graines ?"],
    [T.calcSemBornes(), false, "Tu as pris les bornes hautes des classes au lieu de leurs centres. Le centre représente la classe ; la borne la dépasse.", "Quelle valeur représente une classe : son milieu, ou sa borne ?"]]) } },

/* ===== 7. sélectionner ===== */
{ cle: "descendance", beat: 7, scene: "poly", sujet: "pourquoi les descendants pèsent moins que les graines semées",
  set: P({ jeu: "M", mode: "histo", pts: MALL, poly: 1, comp: 1, moy: ["MG", "SEM"], sel: [...T.SEM_CLASSES_X], leg: 1, tit: TI_M, sub: SU_M }),
  seq: [{ p: { sup: ["G1"], moy: ["MG", "G1", "SEM"] }, d: 900 }],
  text: [`On a semé ces ${SEM.N} graines ; leurs descendants forment le polygone en couleur.`, { t: `Pourquoi leur moyenne est-elle ${fr(MOY.G1, 1)}${NNB}cg, et non ${fr(SEM.xbar, 1)}${NNB}cg ?`, fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { gris: 1, moy: ["MG", "G1", "SEM"] }, d: 1100 }],
    apres: { html: `Les descendants se centrent sur la moyenne de leur lignée (${fr(MOY.G1, 1)}${NNB}cg contre ${fr(MOY.MG, 1)}). L’écart d’une graine à la moyenne de sa lignée est une [[fluctuation]] : il ne s’hérite pas.` }, ...VF([
    ["ils reviennent à la moyenne de leur lignée : l’excès de leurs parents ne s’hérite pas", true, `Oui : les graines semées étaient de la lignée lourde, de moyenne ${fr(MOY.MG, 1)}${NNB}cg. Leur excès sur cette moyenne ne s’est pas transmis.`],
    ["la saison suivante a été moins bonne : un accident de culture", false, `Tu as cherché un accident de culture. Les descendants retombent à la moyenne de leur lignée, ${fr(MOY.MG, 1)}${NNB}cg : un retour aussi net n’est pas un hasard.`, "Compare le centre des descendants à celui de la lignée lourde."],
    ["ils gardent la moitié de l’excès de leurs parents : l’acquis s’hérite à moitié", false, `Tu as cru que l’acquis s’hérite à moitié. Les descendants ne gardent rien de l’excès : leur moyenne est celle de la lignée, ${fr(MOY.MG, 1)}${NNB}cg.`, "Où se place le centre des descendants par rapport à celui de leur lignée ?"]]) } },
{ cle: "pari-lignee", beat: 7, scene: "poly", sujet: "la sélection dans une lignée pure",
  set: P({ jeu: "M", mode: "histo", pts: MALL, poly: 1, gris: 1, sup: ["G1"], moy: ["G1"], sel: [JEU.G1.P[JEU.G1.P.length - 1][0]], leg: 1, tit: TI_M, sub: SU_M }),
  text: ["Ces descendants appartiennent tous à la lignée lourde : une [[lignee-pure|lignée pure]], le haricot s’autoféconde.", `On recommence : on sème leurs graines les plus lourdes, celles de ${fr(JEU.G1.P[JEU.G1.P.length - 1][0], 0)}${NNB}cg.`, { t: "Que deviendra la masse moyenne de leurs descendants ?", fort: true }],
  pari: { label: "Je parie", reveal: [{ p: { sup: ["G1", "G2"] }, d: 900 }, { p: { moy: ["G1", "G2"] }, d: 500 }],
    apres: { html: `Descendants : ${fr(MOY.G2, 1)}${NNB}cg, génération précédente : ${fr(MOY.G1, 1)}${NNB}cg. Les polygones se superposent : choisir n’a rien changé.` },
    ...BET([
    [`proche de ${fr(JEU.G1.P[JEU.G1.P.length - 1][0], 0)}${NNB}cg, la masse des graines semées`, "Tu as supposé que toute la masse des parents se transmet. Ici leurs descendants reviennent à la moyenne de la génération précédente."],
    [`nettement au-dessus de ${fr(MOY.G1, 1)}${NNB}cg : choisir les lourdes a déjà marché`, "Tu as reconduit le premier résultat. Dans le lot mélangé, on triait deux lignées ; ici il n’y en a qu’une."],
    [`proche de ${fr(MOY.G1, 1)}${NNB}cg, la moyenne de la génération précédente`, "Oui. Dans une lignée pure, choisir les graines les plus lourdes ne déplace pas la moyenne : leurs descendants reviennent à celle de la génération précédente.", 1]]) } },
{ cle: "legeres", beat: 7, scene: "poly", sujet: "les graines légères d’une lignée pure",
  set: P({ jeu: "M", mode: "histo", pts: MALL, poly: 1, gris: 1, sup: ["G1"], moy: ["G1"], sel: [JEU.G1.P[0][0]], leg: 1, tit: TI_M, sub: SU_M }),
  text: [`On recommence avec les graines les plus légères de cette lignée : celles de ${fr(JEU.G1.P[0][0], 0)}${NNB}cg.`, { t: "Que pèseront, en moyenne, leurs descendants ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { sup: ["G1", "G3"], moy: ["G1", "G3"] }, d: 900 }],
    apres: { html: "Johannsen a observé la même chose sur ses lignées pures : choisir les plus lourdes ou les plus légères ne change pas la moyenne de la descendance." }, ...VF([
    [`proche de ${fr(MOY.G1, 1)}${NNB}cg : comme la génération précédente`, true, `Oui : leurs descendants pèsent ${fr(MOY.G3, 1)}${NNB}cg, comme les autres. Choisir les plus légères ne déplace pas non plus la moyenne.`],
    [`proche de ${fr(JEU.G1.P[0][0], 0)}${NNB}cg : des graines légères donnent des graines légères`, false, `Tu as cru qu’une graine légère donne des graines légères. Leurs descendants pèsent ${fr(MOY.G3, 1)}${NNB}cg, comme ceux des graines lourdes.`, "Les descendants des graines légères sont-ils plus légers que les autres ?"],
    [`entre ${fr(JEU.G1.P[0][0], 0)} et ${fr(MOY.G1, 1)}${NNB}cg : les descendants sont un peu plus légers`, false, `Tu as cru que l’acquis s’hérite à moitié. Les descendants des graines légères ne sont pas plus légers : ils pèsent ${fr(MOY.G3, 1)}${NNB}cg.`, "Le polygone des descendants des graines légères se décale-t-il vers la gauche ?"]]) } },
{ cle: "fluctuation", beat: 7, scene: "poly", sujet: "les fluctuations d’une lignée pure",
  set: P({ jeu: "M", mode: "histo", pts: MALL, poly: 1, gris: 1, sup: ["G1", "G2", "G3"], leg: 1, tit: TI_M, sub: SU_M }),
  text: ["Trois générations d’une même lignée : leurs polygones se superposent.", { t: "Pourquoi la sélection est-elle sans effet ici ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { etq: "même génotype · écarts dus au milieu" }, d: 600 }],
    apres: { html: "Question 3 : en recommençant, on ne gagne plus rien. Dans une lignée pure, les écarts entre graines sont des [[fluctuation|fluctuations]] : elles ne s’héritent pas." }, ...VF([
    ["ses graines ont le même génotype : leurs écarts viennent du milieu", true, "Oui : une lignée pure a un seul génotype. Les différences de masse sont dues au milieu, et ce que fait le milieu ne se transmet pas."],
    ["la sélection n’a pas duré assez : il faut plus de générations", false, "Tu as cru qu’il suffirait d’attendre. À chaque génération, les descendants reviennent à la même moyenne : les trois polygones se superposent.", "Les polygones se déplacent-ils d’une génération à l’autre ?"],
    ["ses graines sont toutes identiques : il n’y a rien à choisir", false, "Tu as cru qu’une lignée pure a des individus tous identiques. Ses graines ont des masses différentes, dues au milieu : il y a des extrêmes, mais les choisir ne sert à rien.", "Toutes les graines de la lignée ont-elles la même masse ?"]]) } },
{ cle: "efficace", beat: 7, scene: "poly", sujet: "ce qui signe une sélection efficace",
  set: P({ jeu: "M", jeu2: "G1", duo: "deux", mode: "aucun", poly: 1, sup: ["G1"], sup2: ["G2"], lgA: `efficace : ${T.sgn(DG1)}${NNB}cg`, lgB: `inefficace : ${T.sgn(DG2)}${NNB}cg`, tit: "Deux sélections", sub: "à gauche un mélange, à droite une lignée pure" }),
  text: ["À gauche, le lot de départ et ses descendants ; à droite, deux générations d’une lignée pure.", { t: "Sur un graphe, qu’est-ce qui signe une sélection efficace ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { lg: 1 }, d: 700 }],
    apres: { html: `Règle de la leçon : on compare le décalage au σ des descendants (≈ ${fr(SIG_G1, 1)}${NNB}cg ici). ${T.sgn(DG1)}${NNB}cg, plus d’un σ : le décalage compte et la [[selection-artificielle|sélection]] est efficace ; ${T.sgn(DG2)}${NNB}cg, ${T.pctSigma(DG2, "G1")}${NNB}% de σ : il ne compte pas, la sélection est inefficace.` }, ...VF([
    ["le polygone des descendants est décalé par rapport à celui de départ", true, "Oui : une sélection efficace déplace la moyenne de la descendance, donc tout son polygone."],
    ["le polygone des descendants est plus haut que celui de départ", false, "Tu as regardé la hauteur du polygone. Un polygone plus haut dit un effectif plus grand ou un lot plus serré, pas un déplacement de la moyenne.", "Un polygone plus haut change-t-il la masse moyenne ?"],
    ["les descendants sont aussi lourds que les graines semées", false, `Tu as exigé trop. À gauche la sélection est efficace, et pourtant les descendants (${fr(MOY.G1, 1)}${NNB}cg) restent sous les graines semées (${fr(SEM.xbar, 1)}${NNB}cg).`, "À gauche, les descendants atteignent-ils la masse des graines semées ?"]]) } },

/* ===== 8. le rendement ===== */
{ cle: "rendement", beat: 8, scene: "poly", d: 1, sujet: "sélectionner pour améliorer le rendement",
  set: P({ jeu: "M", vide: 1, tit: "Le rendement", sub: "un choix à faire" }),
  text: ["Un agriculteur veut des plants qui portent plus de gousses.", { t: "Que doit-il faire ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "La [[selection-artificielle|sélection artificielle]] améliore le rendement quand elle porte sur un mélange de lignées : elle isole la plus productive, qui est ensuite cultivée seule." }, ...VF([
    ["isoler dans un mélange la lignée pure la plus productive, puis la semer", true, "Oui : le mélange contient des lignées pures de rendements différents. En isoler la meilleure puis la cultiver donne un rendement plus haut, et stable."],
    ["resélectionner chaque année les plus beaux plants de sa lignée pure", false, "Tu as cru que sélectionner améliore toujours. Dans une lignée pure, choisir les plus beaux plants ne change pas la moyenne de la descendance.", "Que donne la sélection au sein d’une lignée pure ?"],
    ["bien nourrir ses plants pour que leurs graines soient plus productives", false, "Tu as cru que ce que le milieu apporte s’hérite. Un plant bien nourri produit plus, mais ses graines ne gardent pas cet avantage.", "Une différence due au milieu se transmet-elle aux graines ?"]]) } },

/* ===== 9. au bac ===== */
{ cle: "bac-geste", beat: 9, scene: "table", sujet: "nommer la variation avant de calculer ou de tracer",
  set: TB({ jeu: "E", cols: 2, sum: 0, src: SRC_BAC, tit: "Le tableau de l’exercice", sub: "nombre de gousses par plant" }),
  html: () => ty(`<div class="bi-enonce"><p>Le tableau donne le nombre de gousses par plant de ${EE.N} plants d’une même variété. Représente graphiquement cette variation, puis caractérise-la par ses paramètres.</p><p class="bi-source">Exercice dans le style du bac (ce n’est pas un sujet réel) ; données inventées ; barème indicatif.</p></div>`),
  text: ["Voici un exercice dans le style du bac : l’énoncé, puis le tableau.", { t: "Quel est ton premier geste ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Ligne de copie : « Le caractère étudié est un nombre de gousses ; il ne prend que des valeurs entières : la variation est discontinue. » (forme indicative)" }, ...VF([
    ["nommer la variation : on compte des gousses, elle est discontinue", true, "Oui : le caractère est compté, la variation est discontinue. C’est ce qui commande le graphe et les paramètres."],
    [`calculer ${XB} et σ : des nombres d’abord, le graphe s’en déduit`, false, "Tu as calculé avant de nommer la variation. Les paramètres se calculent sur les valeurs, et le graphe dépend du type de variable : on commence par l’identifier.", "Le type de variation change-t-il ce qu’on calcule et ce qu’on trace ?"],
    ["tracer le graphe : la question commence par « représente »", false, "Tu as tracé avant d’avoir identifié la variable. Les points vont sur les valeurs ou aux centres de classes selon la nature du caractère.", "Où places-tu les points : sur les valeurs, ou aux centres de classes ?"]]) } },
{ cle: "bac-tableau", beat: 9, scene: "table", sujet: "x̄ et σ dans un tableau d’exercice",
  set: TB({ jeu: "E", cols: 2, sum: 1, src: SRC_BAC, tit: "Le tableau de l’exercice", sub: "nombre de gousses par plant" }),
  text: ["Complète les calculs du tableau, colonne après colonne.", { t: "Quel est l’écart-type ?", fort: true }],
  deriv: [
    { tex: `\\sum f_ix_i=${EE.S1}`, alt: `Σ fᵢxᵢ = ${EE.S1}`, r: "la colonne fᵢxᵢ, puis sa somme", p: { cols: 3, sum: 2 } },
    { tex: `\\bar x=\\dfrac{${EE.S1}}{${EE.N}}=${nx(EE.xbar)}`, alt: `x̄ = ${EE.S1} / ${EE.N} = ${T.xb("E")}`, r: "la moyenne du lot", p: { res: 1 } },
    { tex: `\\sum f_i(x_i-\\bar x)^2=${nx(EE.SC)}`, alt: `Σ fᵢ(xᵢ − x̄)² = ${T.sc("E")}`, r: "les deux colonnes de carrés, puis leur somme", p: { cols: 5, sum: 3 } }],
  pari: { label: "Réponds", reveal: [{ p: { cols: 5, sum: 3, res: 3 }, d: 800 }], apres: { html: `${I("V")} = ${T.sc("E")} / ${EE.N} = ${T.vr("E")} ; σ = √${I("V")} ≈ ${T.sg("E")} gousse. Intervalle [${XB} − σ ; ${XB} + σ] = [${fr(EE.lo)} ; ${fr(EE.hi)}] : ${EE.nDans} plants sur ${EE.N} (${T.pct(EE.nDans, EE.N)}${NNB}%).` }, ...VF([
    [`√(${T.sc("E")} / ${EE.N}) ≈ ${T.sg("E")}`, true, "Oui : la variance est la somme divisée par l’effectif total ; l’écart-type est sa racine."],
    [`${T.sc("E")} / ${EE.N} = ${T.vr("E")}`, false, "Tu as donné la variance. Elle est en gousses au carré : l’écart-type est sa racine.", "Dans quelle unité est le résultat que tu proposes ?"],
    [`√(${T.sc("E")} / ${EE.n}) ≈ ${fr(Math.sqrt(EE.SC / EE.n))}`, false, "Tu as divisé par le nombre de valeurs. On divise par l’effectif total, le nombre de plants.", "Combien de plants compte le lot ?"]]) } },
{ cle: "bac-conclure", beat: 9, scene: "poly", sujet: "conclure sur la population",
  set: P({ jeu: "E", mode: "aucun", poly: 0, tit: "Le polygone de fréquences", sub: "nombre de gousses par plant" }),
  seq: [{ p: { poly: 1 }, d: 1100 }],
  text: ["Voici le polygone de fréquences de ces plants.", { t: "Que peut-on conclure sur la population ?", fort: true }],
  pari: { label: "Réponds", apres: { html: "Ligne de copie, selon la convention de la leçon : « La courbe est unimodale : la population est homogène. » (forme indicative)" }, ...VF([
    ["un seul sommet : la population est homogène", true, "Oui : dans la leçon, une courbe unimodale est le signe d’une population homogène."],
    ["des écarts entre plants : la population est hétérogène", false, "Tu as pris « les plants diffèrent » pour « population hétérogène ». Tout lot varie : c’est le nombre de sommets qui compte.", "Une population homogène a-t-elle des plants tous identiques ?"],
    ["un seul sommet : c’est une lignée pure, c’est prouvé", false, "Un seul sommet n’est pas la preuve d’une lignée pure : seule la façon dont le lot est formé le dit, et l’énoncé n’en parle pas.", "La forme d’une courbe suffit-elle à prouver comment le lot est formé ?"]]) } },
{ cle: "bac-2-moyenne", beat: 9, scene: "table", sujet: "la moyenne d’un second lot",
  set: TB({ jeu: "F", cols: 3, sum: 2, src: SRC_BAC, tit: "À toi : un second lot", sub: "nombre de gousses par plant" }),
  text: ["À toi : un second lot de plants. On reprend quatre lignes de la copie.", { t: "Quelle est la moyenne ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { res: 1 }, d: 700 }], apres: { html: `${XB} = ${F.S1} / ${F.N} = ${T.xb("F")} gousses par plant.` }, ...VF([
    [`${F.S1} / ${F.N} = ${T.xb("F")}`, true, "Oui : la somme des fᵢxᵢ divisée par l’effectif total."],
    [`${F.S1} / ${F.n} ≈ ${fr(F.S1 / F.n)}`, false, "Tu as divisé par le nombre de valeurs. On divise par l’effectif total, le nombre de plants.", "Combien de plants compte le lot ?"],
    [`(${F.P[0][0]} + ${F.P[F.n - 1][0]}) / 2 = ${fr((F.P[0][0] + F.P[F.n - 1][0]) / 2, 0)}`, false, "Tu as pris le milieu des extrêmes pour la moyenne. La moyenne tient compte de tous les plants, pas de deux valeurs.", "La moyenne dépend-elle des effectifs ?"]]) } },
{ cle: "bac-2-sigma", beat: 9, scene: "table", sujet: "l’écart-type d’un second lot",
  set: TB({ jeu: "F", cols: 5, sum: 3, res: 1, src: SRC_BAC, tit: "À toi : un second lot", sub: "nombre de gousses par plant" }),
  text: [`Le tableau donne Σ${fi}(${xi} − ${XB})² = ${T.sc("F")}.`, { t: "Quel est l’écart-type ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { res: 3 }, d: 800 }], apres: { html: `${I("V")} = ${T.sc("F")} / ${F.N} = ${T.vr("F")} ; σ = √${I("V")} ≈ ${T.sg("F")} gousse.` }, ...VF([
    [`√(${T.sc("F")} / ${F.N}) ≈ ${T.sg("F")}`, true, "Oui : la variance sur l’effectif total, puis sa racine."],
    [`${T.sc("F")} / ${F.N} = ${T.vr("F")}`, false, "Tu as donné la variance, en gousses au carré. L’écart-type est sa racine.", "Dans quelle unité est ce résultat ?"],
    [`√(${T.sc("F")} / ${F.n}) ≈ ${fr(Math.sqrt(F.SC / F.n))}`, false, "Tu as divisé par le nombre de valeurs. On divise par l’effectif total, le nombre de plants.", "Combien de plants compte le lot ?"]]) } },
{ cle: "bac-2-polygone", beat: 9, scene: "poly", sujet: "placer un point à l’échelle imposée",
  set: P({ jeu: "F", mode: "aucun", poly: 0, ech: 1, coteV: T.ST.F.mode, tit: "Le polygone du second lot", sub: "à l’échelle du papier millimétré" }),
  text: [`Trace le polygone de ce lot à l’échelle imposée : ${T.echPhrase("F")}.`, { t: `Le point de la valeur ${F.mode}, qui compte ${F.fmax} plants, se place à quelle hauteur ?`, fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { poly: 1, cote: 1 }, d: 1100 }], apres: { html: "Le polygone relie les points (valeur ; effectif), placés à l’échelle imposée." }, ...VF([
    [`${frT(T.cm("F", F.fmax), 1)} cm : ${F.fmax} ÷ ${T.ECH.F.k}`, true, `Oui : ${T.ECH.F.k} plants par centimètre, donc ${F.fmax} plants font ${frT(T.cm("F", F.fmax), 1)} cm.`],
    [`${frT(F.fmax * T.ECH.F.k, 1)} cm : ${F.fmax} × ${T.ECH.F.k}`, false, "Tu as multiplié par l’échelle au lieu de diviser. Si 1 cm représente 2 plants, il faut moins de centimètres que de plants.", "1 cm représente plusieurs plants : la hauteur est-elle plus grande ou plus petite que l’effectif ?"],
    [`${F.fmax} cm : ${F.fmax} × 1`, false, "Tu as pris 1 cm par plant, sans lire l’échelle. Elle est imposée : ici 1 cm représente 2 plants.", "Où la légende donne-t-elle ce que représente 1 cm ?"]]) } },
{ cle: "bac-2-selection", beat: 9, scene: "poly", sujet: "juger une sélection sur un second lot",
  set: P({ jeu: "F", mode: "aucun", poly: 1, sel: [F.P[F.n - 2][0], F.P[F.n - 1][0]], moy: ["F"], tit: "Le second lot", sub: "nombre de gousses par plant" }),
  text: [`On sème les graines des plants de ${F.P[F.n - 2][0]} et ${F.P[F.n - 1][0]} gousses. Leurs descendants portent en moyenne ${T.xb("F2")} gousses par plant.`, { t: "Cette sélection est-elle efficace ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { sup: ["F2"], moy: ["F", "F2"] }, d: 1000 }],
    apres: { html: `Décalage : ${T.sgn(F2.xbar - F.xbar, 2)} gousse, soit ${T.pctSigma(F2.xbar - F.xbar, "F2")}${NNB}% du σ des descendants (≈ ${T.sg("F2")}). Les deux polygones se superposent : la règle de l’étape sur la sélection efficace s’applique.` }, ...VF([
    ["inefficace : le décalage est très petit devant σ", true, "Oui : les moyennes diffèrent à peine, et les polygones se superposent. Selon la règle de la leçon, un décalage petit devant σ ne compte pas."],
    ["efficace : la moyenne des descendants est plus grande", false, "Tu as pris toute hausse pour une sélection efficace. Une hausse très petite devant σ n’est pas un décalage du polygone.", "De combien la moyenne augmente-t-elle, comparée à σ ?"],
    ["efficace : les plants choisis avaient plus de gousses", false, "Tu as jugé sur les plants choisis, pas sur leurs descendants. La sélection se juge sur la descendance.", "Les plants choisis sont-ils les descendants ?"]]) } },
{ cle: "bac-p1", beat: 9, scene: "poly", sujet: "une proposition exacte sur la race pure",
  set: P({ vide: 1, tit: "Partie I : restitution des connaissances", sub: "dans le style du bac, forme QCM" }),
  text: ["Dans le style de la Partie I du bac, forme QCM (barème indicatif). Choisis la proposition exacte.", { t: "Dans une race pure (lignée pure) :", fort: true }],
  pari: { label: "Réponds", apres: { html: "Une lignée pure n’a pas des individus identiques : leurs écarts sont des fluctuations dues au milieu, qui ne s’héritent pas. Les formes « définir » et vrai / faux sont à l’entraînement." }, ...VF([
    ["choisir les individus extrêmes ne déplace pas la moyenne de la descendance", true, "Oui : dans une lignée pure, les écarts viennent du milieu, donc la descendance revient à la moyenne de la lignée."],
    ["choisir les individus extrêmes déplace toujours la moyenne de la descendance", false, "Tu as cru que sélectionner améliore toujours. Dans une lignée pure, cela ne déplace pas la moyenne.", "Que montrent les polygones superposés d’une lignée pure ?"],
    ["tous les individus ont le même phénotype : il n’y a pas d’extrêmes", false, "Tu as cru qu’une lignée pure a des individus tous identiques. Ils ont le même génotype, mais des phénotypes différents, dus au milieu.", "Les graines d’une lignée pure ont-elles toutes la même masse ?"]]) } },
{ cle: "bac-redige", beat: 9, scene: "poly", cadreToile: [20, 195, 960, 445], tag: "SM-A, 2026 normale", sujet: "montrer l’effet d’une sélection dans deux populations",
  set: P({ jeu: "V1", jeu2: "V2", duo: "deux", poly: 1, sup: ["V1s"], sup2: ["V2s"], lg: 1, lgA: "P₁ et P'₁", lgB: "P₂ et P'₂", tit: "Deux sélections chez la fève", sub: "" }),
  html: () => ty(`<details class="detail" open><summary>L’énoncé (exercice 2, question 5)</summary><p>Un sujet réel. NGP : nombre de gousses par plant.</p><p>« Afin d’améliorer la productivité des plantes de fève, un agriculteur a effectué une sélection artificielle dans chacune des deux populations (P₁) et (P₂). […] (P'₁) issue des graines de plantes de la population (P₁) dont le NGP dépasse 25. (P'₂) issue des graines de plantes de la population (P₂) dont le NGP dépasse 18. »</p><p>« <b>5. Montrez</b> l’efficacité de la sélection artificielle dans l’amélioration de la productivité de la fève dans chacune des populations (P₁) et (P₂). <b>(1 pt)</b> »</p></details>${tabFeve()}`),
  text: ["Deux populations de fève, avant et après une sélection.", { t: "Rédige ta réponse, une population à la fois.", fort: true }],
  redige: { sur: 1, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Un seul paramètre suffit, et il se lit sans calcul : la valeur la plus fréquente.", "Compare toujours les descendants à la population dont ils viennent, puis dis ce que devient la productivité."],
    lignes: [
      { t: `Pour P₁, j’ai comparé les modes : ${T.ST.V1s.mode} gousses chez P'₁, comme chez P₁.`, p: 0.25 },
      { t: "J’ai conclu pour P₁ : la productivité n’est pas améliorée, la sélection est inefficace.", p: 0.25 },
      { t: `Pour P₂, j’ai comparé les modes : ${T.ST.V2s.mode} gousses chez P'₂, contre ${T.ST.V2.mode} chez P₂.`, p: 0.25 },
      { t: "J’ai conclu pour P₂ : la productivité est améliorée, la sélection est efficace.", p: 0.25 }],
    note: `Le corrigé donne 0,5 pt par population ; le partage est le nôtre. Il compare les modes. Comparer les moyennes convient aussi : ${T.xb("V1")} puis ${T.xb("V1s")} pour P₁, un écart très petit devant σ ; ${T.xb("V2")} puis ${T.xb("V2s")} pour P₂.` } },

/* ===== 10. bilan ===== */
{ cle: "fin", beat: 10, scene: "end", set: { n: 0 }, seq: [{ p: { n: 5 }, d: 3600, w: 300 }],
  text: ["Fin de la leçon « La biométrie »."], html: () => finHTML() },
];

/* ---------- les parties ---------- */
const BEATS = [
  { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Deux sortes de variation", court: "Variation" },
  { name: "Représenter un lot", court: "Graphe" }, { name: "Le centre", court: "Moyenne" }, { name: "L’étalement", court: "Étalement" },
  { name: "Un lot, deux sommets", court: "Sommets" }, { name: "Sélectionner", court: "Sélection" }, { name: "Le rendement", court: "Rendement" },
  { name: "Au bac", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];

/* ---------- les mots ---------- */
const mots = {
  "variation-discontinue": { t: "variation discontinue", d: `Une variation par sauts : le caractère ne prend que des valeurs isolées, comptées (le nombre de graines d’une gousse : ${DMIN}, ${DMIN + 1}, ${DMIN + 2}, des nombres entiers). Elle se représente valeur par valeur.` },
  "variation-continue": { t: "variation continue", d: `Une variation sans sauts : le caractère est mesuré et peut prendre toutes les valeurs d’un intervalle (la masse d’une graine : entre ${T.NATURE.voisines[0]} et ${T.NATURE.voisines[1]} cg, d’autres masses existent). Les valeurs se rangent en classes. Ce qui compte est la nature du caractère, pas le nombre de valeurs observées ni l’arrondi de la mesure.` },
  mode: { t: "mode", d: `La valeur la plus fréquente d’un lot ; pour une variable continue, la classe la plus peuplée est la classe modale. Le mode n’est pas la moyenne : ils diffèrent en général, comme dans le lot D (${D.mode} contre ${T.xb("D")}).` },
  "classe-modale": { t: "classe modale", d: "La classe la plus peuplée d’une variation continue : celle dont l’effectif est le plus grand." },
  moyenne: { t: "moyenne", d: `${XB} = Σ${fi}${xi} / Σ${fi} : chaque valeur compte autant de fois que son effectif. Pour une variable continue, ${xi} est le centre de la classe. La médiane est un autre paramètre de position : elle n’est pas utilisée dans cette leçon.` },
  variance: { t: "variance", d: `${I("V")} = Σ${fi}(${xi} − ${XB})² / Σ${fi} : la moyenne des carrés des écarts à la moyenne. Elle s’exprime dans le carré de l’unité du caractère.` },
  "ecart-type": { t: "écart-type", d: `σ = √${I("V")} : l’écart-type, dans l’unité du caractère. Plus σ est petit, plus le lot est groupé autour de sa moyenne ; plus il est grand, plus le lot s’étale.` },
  "polygone-de-frequences": { t: "polygone de fréquences", d: "Une ligne brisée qui relie un point par valeur (ou par classe, au centre de la classe) à la hauteur de son effectif. Dans cette leçon, l’ordonnée est l’effectif, ou fréquence absolue." },
  "population-heterogene": { t: "population hétérogène", d: "Une population formée de groupes différents : sa courbe a plusieurs sommets (bimodale). Une population homogène a un seul sommet (unimodale). Nuance : un mélange de groupes très proches peut n’avoir qu’un sommet ; un sommet unique ne prouve donc pas, à lui seul, que le lot est pur." },
  fluctuation: { t: "fluctuation", d: "Une différence entre individus due au milieu seulement : elle ne s’hérite pas. Elle s’observe dans toute population, lignée pure comprise." },
  "lignee-pure": { t: "lignée pure (race pure)", d: "Des individus homozygotes pour le caractère étudié, issus par autofécondation d’un même ancêtre homozygote : ils ont tous le même génotype. Le programme dit « race pure », les textes d’étude « lignée pure » : deux mots pour la même chose. Le phénotype d’un individu s’écarte pourtant de la moyenne de sa lignée, à cause du milieu." },
  "selection-artificielle": { t: "sélection artificielle", d: "Choisir les individus que l’on fait se reproduire. Elle est efficace quand elle déplace la moyenne de la descendance (dans un mélange de lignées), inefficace dans une lignée pure." },
};

/* ---------- la fin : une ligne de résultat, les paris, les exercices ---------- */
function finHTML() {
  const P3 = [
    ["deux-variables", "le nombre de valeurs pris pour la nature de la variation", "l’exercice « La nature d’une variation »"],
    ["histo-M", "le point d’une classe posé sur une borne", "l’exercice « Représenter une variation »"],
    ["moyenne-D", "la division par le nombre de valeurs", "l’exercice « Les paramètres de position »"],
    ["variance-D", "la variance prise pour l’écart-type", "l’exercice « Les paramètres de dispersion »"],
    ["sommets", "deux sommets lus comme un grand écart-type", "l’exercice « La forme d’une courbe »"],
    ["efficace", "toute hausse prise pour une sélection efficace", "l’exercice « La sélection artificielle »"],
  ];
  const res = P3.map(([k]) => ctx.juste(k));
  const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${P3[i][1]}</li>`).join("");
  const { phrase } = ctx.bilan();
  const r = (k) => ctx.rep(k), paris = [];
  if (r("johannsen") != null) paris.push(r("johannsen") === 1 ? "tu avais vu que les descendants pèsent plus que le lot et moins que les graines semées" : "le poids des descendants t’a surpris");
  if (r("quetelet") != null) paris.push(r("quetelet") === 0 ? "tu avais vu la cloche" : "la forme en cloche t’a surpris");
  if (r("pari-lignee") != null) paris.push(r("pari-lignee") === 2 ? "tu avais vu que choisir ne change rien dans une lignée pure" : "l’échec de la sélection dans une lignée pure t’a surpris");
  const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
  const plan = res.map((ok, i) => (ok === false ? `Le piège « ${P3[i][1]} » : ${P3[i][2]}.` : null)).filter(Boolean).map((x) => `<li>${x}</li>`).join("");
  const exos = P3.map(([, piege, ex]) => `${piege} : ${ex}`);
  return ty(`<p class="bi-res">${ligne}</p><a class="lien-exos" href="/pilote/biometrie/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>`
    + (plan ? `<p><b>À reprendre :</b></p><ul>${plan}</ul>` : "<p>Aucun piège rencontré : bravo.</p>")
    + `<p><b>Les pièges, un exercice chacun :</b></p><ul>${exos.map((x) => `<li>${x}</li>`).join("")}</ul></details>`);
}

/* ---------- scènes (après les états : elles lisent les jeux) ---------- */
scenesA(ctx, O);
scenesB(ctx, O);
scenesC(ctx, O);

/* ---------- contrôles par étape ---------- */
S.bp = 0; S.rot = 0;                           // les points du polygone déjà posés (hors le premier)
const resetS = () => { S.bp = 0; S.rot = 0; };
let minuteur = null;
const BTN = (t, i) => `<button type="button" class="ctl-btn alt" data-bp="${i}">${t}</button>`;
const CTL = {
  // points : l'élève pose le point de chaque classe, une à une, à la masse qu'il choisit ; hors du milieu, un fantôme montre le milieu
  points: { html: () => `<div class="ctl" id="bpz"></div><p class="ctl-note" id="bpq" aria-live="polite"></p><div class="bi-fin-ctl" id="bpa" aria-live="polite"></div>`,
    init() {
      const sc = scenes.poly, autres = T.PT_AUTRES, fin = () => S.bp >= autres.length;
      const poses = () => [T.PT_DEPART, ...autres.slice(0, S.bp)];
      const rendre = (msg) => {
        const z = $("#bpz"), q = $("#bpq"), a = $("#bpa");
        if (!z) return;
        if (fin()) {
          z.innerHTML = "";
          q.innerHTML = ty("Les huit points sont posés : le polygone est tracé.");
          a.innerHTML = ty(`${XB} = Σ${fi}${xi} / Σ${fi}, avec ${xi} au <b>centre</b> de chaque classe : ${fr(M.S1, 0)} / ${M.N} = ${fr(M.xbar, 1)}${NNB}cg, la moyenne du lot de l’énigme.`);
          return;
        }
        const x = autres[S.bp], [a0, b0] = T.classe("M", x), vals = [a0, x, b0];
        for (let r = (S.bp + S.rot) % 3; r > 0; r--) vals.push(vals.shift());   // l'ordre tourne : à chaque point, et après un essai manqué
        z.innerHTML = vals.map((v) => BTN(`${fr(v, 0)}${NNB}cg`, v)).join("");
        z.setAttribute("role", "group"); z.setAttribute("aria-label", `Classe ${T.classeTxt("M", x)} : à quelle masse poser le point ?`);
        z.querySelectorAll("[data-bp]").forEach((b) => b.addEventListener("click", () => {
          const v = +b.dataset.bp;
          if (v === x) {
            S.bp++; sc.p.pts = poses(); sc.p.ghost = 0;
            if (fin()) { sc.p.cur = 0; sc.render(); ctx.tween(sc, { poly: 1 }, 900).then(() => { sc.p.moy = ["M"]; sc.render(); }); } else { sc.p.cur = autres[S.bp]; sc.render(); }
            rendre(); ctx.majNav();
          } else {
            sc.p.ghost = x; sc.render(); clearTimeout(minuteur); minuteur = setTimeout(() => { sc.p.ghost = 0; sc.render(); }, 1600);
            S.rot++; rendre("Le point d’une classe va au milieu de la classe : regarde le cercle creux.");
          }
        }));
        q.innerHTML = ty(msg || `Classe ${T.classeTxt("M", x)} : à quelle masse poses-tu son point ? (${S.bp + 1} sur ${autres.length})`);
      };
      rendre();
    } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { resetS(); },
  plain: (s) => s.replace(/→/g, " donne ").replace(/↔/g, " pour "),
  demonter() { clearTimeout(minuteur); } };
});
}
