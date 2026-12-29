/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Compléments pour les SM » (probabilités, maths, 2ᵉ Bac, SM-A et SM-B), format v3 : la fonction de répartition, et compter
 * avec un paramètre n. Leçon 4 sur 4 des probabilités, après « Un nombre au hasard ». Plan : docs/refonte/specs/probabilites-sm.md.
 * Les sujets cités, mot pour mot : docs/sujets/_incoming/maths-probabilites-espace-2010-2025.md (SM, rattrapages 2010, 2017, 2018, 2019).
 *
 * Six parties : une énigme (dix boules, trois numéros) ; ce qu'il faut savoir ; jusqu'à x (l'escalier) ; une lettre à la place d'un
 * nombre ; le bac ; le bilan, où l'énigme se tranche avec l'escalier et avec le comptage.
 * Quand le sujet dit « calculer », l'élève tape sa valeur (`CALC`). Les scènes : probabilites-sm-scenes-{a,b}.js.
 */
import { lireNombre, proche } from "./exercices/nombre";
import { monterLecon } from "./noyau";
import { AUTREMENT, AUTREMENT_CALC } from "./probabilites-sm-autrement";
import { ecr, LOIS, outilsPs, rep } from "./probabilites-sm-outils";
import { scenesA } from "./probabilites-sm-scenes-a";
import { scenesB } from "./probabilites-sm-scenes-b";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;
const O = outilsPs(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O);

/* ---------- les formules ---------- */
// une formule courte ne se coupe pas en fin de ligne ; une longue le peut
const M = (tex, alt) => { const m = `<span class="m" data-tex="${tex}">${alt}</span>`; return alt.length <= 16 ? `<span class="ps-n">${m}</span>` : m; };
const D = (tex, alt) => `<div class="formula"><span class="m" data-display="1" data-tex="${tex}">${alt}</span></div>`;
const F = ([a, b]) => M(`\\dfrac{${a}}{${b}}`, `${a}/${b}`);
const X = M("X", "X"), Y = M("Y", "Y"), XN = M("X_n", "Xₙ"), N = "<i>n</i>", K = "<i>k</i>";
const C = (n, k) => `C_{${n}}^{${k}}`;
const tab = (v, f, nom = "X") => [`\\begin{array}{c|${"c".repeat(v.length)}}x_i&${v.join("&")}\\\\[2pt]\\hline p(${nom}=x_i)&${f.join("&")}\\end{array}`, v.map((k, i) => `p(${nom}=${k}) = ${f[i]}`).join(", ")];
/** une fonction par morceaux : [hauteur, condition] */
const morceaux = (L) => [`F(x)=\\begin{cases}${L.map(([h, c]) => `${h}&\\text{si }${c}`).join("\\\\[3pt]")}\\end{cases}`, `F(x) = ${L.map(([h, c]) => `${h} si ${c}`).join(" ; ").replace(/\\t?frac\{(\d+)\}\{(\d+)\}/g, "$1/$2").replace(/\\leq?/g, "≤").replace(/\\geq?/g, "≥")}`];

/* ---------- la mémoire des gestes ---------- */
const POSE = [0, 1, 2, 3, 4, 5];
/** la place de chaque boule : le bloc 1-2-3 en b, les autres dans l'ordre q */
const AUTRES = [[3, 4, 5], [4, 5, 3], [5, 3, 4], [4, 3, 5], [3, 5, 4], [5, 4, 3]];
const place = (b, q) => { const L = [b, b + 1, b + 2, 0, 0, 0]; const vides = POSE.filter((i) => i < b || i > b + 2); AUTRES[q].forEach((k, i) => { L[k] = vides[i]; }); return L; };
const neuf = () => { S.calc = {}; S.ps = { g: 0, r: 0, ko: [], b: 0, q: 0 }; };
neuf();

/* ---------- le script ---------- */
const BEATS = [
  { name: "Trois numéros", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Jusqu’à x", court: "Jusqu’à x" },
  { name: "Une lettre à la place d’un nombre", court: "Avec n" }, { name: "Au bac : à toi", court: "Bac" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
// l'état de base de chaque scène : rien ne reste de l'étape d'avant
const C0 = { vue: "deux", x: -9, cur: 0, t: -9, fr: 1, pts: 0, nu: 0, j: 1, lq: [], lab: 1, mj: 0, mt: "", mo: 0, demi: 0, su: "" };
const CX = { ...C0, L: "X", ti: "En haut, la loi de X", su: "En bas, ce que l’on a ramassé" };
const FX = { ...CX, x: 9, t: 9, pts: 1, su: "En bas, l’escalier de F" };
const FL = { ...C0, L: "Li", vue: "esc", t: 9, pts: 1, lq: [1, 2, 3], ti: "La fonction de répartition de X", su: "Sa loi n’est pas donnée" };
const P0 = { de: POSE, vers: POSE, m: 1, bl: 0, cases: [], dans: [], co: 0, hk: -1, kk: 0, gr: "ordre", six: 0, l: [], n: 0, su: "" };
const T0 = { R: [], wo: 0, hl: [], f: [], n: 0, k: "", ko: 0, su: "" };
const U0 = { s: [], so: 0, l: [], n: 0, res: 1, su: "" };
const RN = { ...P0, j: "n", cases: ["1", "2", "3", "4", "5", "…", "*n*"], hk: 4, ti: "Les *n* places, dans l’ordre des tirages" };
const RK = { ...RN, cases: ["1", "2", "3", "…", "*k*", "…", "*n*"], hk: 4 };
const cite = (...L) => `<blockquote class="ps-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const enonce = (...t) => ty(`<p class="ps-src">Le sujet :</p>${cite(...t)}`);
const SM = (a) => `Sciences mathématiques, ${a} rattrapage`;
const E10 = "Une urne contient 10 boules blanches et deux boules rouges. On extrait les boules de l’urne l’une après l’autre et sans remise jusqu’à l’obtention pour la première fois d’une boule blanche, puis on arrête l’expérience. Soit X la variable aléatoire égale au nombre de boule tirée .";
const E18 = [`On lance 10 fois de suite une pièce de monnaie parfaitement équilibrée.`, `On désigne par ${X} la variable aléatoire égale à la fréquence d’apparition de la face « pile ». ( le nombre de fois d’apparition de la face « pile » divisé par 10)`];
const E19 = [`Une urne contient ${M("n", "n")} boules numérotées de ${M("1", "1")} à ${M("n", "n")} (${M("n\\in\\mathbb N^*", "n ∈ ℕ*")}, ${M("n\\ge3", "n ≥ 3")}). On retire, sans remise, l’une après l’autre toutes les boules de cette urne. Toutes les boules sont indiscernables au toucher.`];
const E17 = [`Un sac contient ${M("2n", "2n")} boules ( ${M("n", "n")} dans ${M("\\mathbb N^*", "ℕ*")} ) , dont ${M("n", "n")} sont blanches et ${M("n", "n")} sont noires. Toutes les boules sont indiscernables au toucher.`, "Un jeu consiste à tirer une boule du sac à noter sa couleur et à la remettre dans le sac, puis à tirer du même sac une nouvelle boule et à noter aussi sa couleur.",
  "La règle du jeu indique que :", "- Si les deux boules tirées sont blanches, on gagne 20 points .", "- Si les deux boules tirées sont noires, on perd 20 points .", "- Si les deux boules tirées sont de couleurs différentes, le gain est nul .",
  "(0,75) 1- Calculer la probabilité de gagner 20 points , la probabilité de perdre 20 points et la probabilité de réaliser un gain nul.", "[…] 3- Au cours d’un seul jeu ,on considère la variable aléatoire X qui prend uniquement les valeurs -20 si on perd , 0 si le gain est nul et +20 si on gagne.",
  "(0,5) a) Déterminer la loi de probabilité de la variable aléatoire X", "(0,25) b) Calculer l’espérance mathématique de la variable aléatoire X"];
const TX = (v) => ["*X* = *x*_{i}", ...v], PX = "*p*(*X* = *x*_{i})";
const calc = (cle, o) => ({ cle, ctl: "calc", needLabel: "Calcule d’abord", need: () => !!(S.calc[cle] && S.calc[cle].ok), ...o, etats: [{ p: CALC[cle].p }] });

/* ---------- les nombres que l'élève tape : la valeur, ce que la scène montre ensuite, les erreurs reconnues à leur résultat ---------- */
const CALC = {
  saut: { nom: "Marche", ex: "2/7", val: 3 / 10, p: { x: 3, t: 3, cur: 0, mj: 2, mt: "3/10", mo: 1 },
    bon: "La colonne de 2 vient de s’ajouter : F passe de 7/10 à 1.",
    pieges: [[1, "1, c’est la hauteur à l’arrivée. On demande de combien F monte."], [7 / 10, "7/10, c’est la hauteur au départ. On demande de combien F monte."], [6 / 10, "C’est la marche d’avant, en 1. Quelle colonne s’ajoute en 2 ?"], [13 / 10, "Cela dépasse 1. Quelle colonne s’ajoute en 2 ?"]],
    sinon: "Regarde les colonnes du haut : laquelle s’ajoute quand x arrive à 2 ?",
    apres: () => `${D("p(X=a)=\\text{hauteur de la marche en }a", "p(X=a) = hauteur de la marche en a")}<p>Avant la première valeur, F vaut 0. À partir de la dernière, F vaut 1.</p>` },
  lire: { nom: M("p(X=3)", "p(X=3)"), ex: "0,1", val: 0.5, exact: 1, p: { mj: 1, mt: "0,5", mo: 1 },
    bon: "La marche en 3 va de 0,2 à 0,7.",
    pieges: [[0.7, "0,7, c’est F(3) : la valeur 1 y est comptée aussi. Mesure la marche."], [0.3, "C’est la marche en 4. Place-toi en 3."], [0.2, "C’est la marche en 1. Place-toi en 3."], [1.2, "Une probabilité ne dépasse pas 1. De quelle hauteur à quelle hauteur monte-t-on en 3 ?"], [0.9, "Tu as ajouté les deux hauteurs. De quelle hauteur à quelle hauteur monte-t-on en 3 ?"]],
    sinon: "En 3, de quelle hauteur à quelle hauteur monte-t-on ?",
    apres: () => `${D(...tab([1, 3, 4], ["0{,}2", "0{,}5", "0{,}3"]))}<p>Trois marches, trois probabilités : l’escalier donne toute la loi. Contrôle : leur somme fait 1.</p>` },
  bloc: { nom: "Nombre d’ordres", ex: "30", val: 24, exact: 1, p: { l: ["quatre objets : le bloc, 4, 5 et 6", "4! = 24"], n: 2 },
    bon: "Quatre objets à ranger, le bloc et trois boules : 4 × 3 × 2 × 1.",
    pieges: [[4, "4, ce sont les places du bloc. Les boules 4, 5 et 6 changent aussi d’ordre."], [6, "6, ce sont les ordres de 4, 5 et 6. Le bloc change aussi de place."], [144, "Tu laisses 1, 2 et 3 changer d’ordre dans le bloc. Leur ordre est imposé."], [36, "Tu laisses 1, 2 et 3 changer d’ordre, et le bloc ne bouge pas."], [10, "Pour chaque place du bloc, on recommence tous les ordres des autres : on multiplie."], [720, "720, ce sont tous les ordres possibles."]],
    sinon: "Le bloc se déplace comme un seul objet. Combien d’objets ranges-tu en tout ?" },
  ordre: { nom: "Nombre d’ordres", ex: "30", val: 120, exact: 1, p: { six: 6, l: ["un ordre sur six convient : 720 ÷ 6"], n: 1 },
    bon: "Aux mêmes trois places, 1, 2 et 3 se rangent de six façons. Une seule convient : 720 ÷ 6.",
    pieges: [[24, "24, c’est quand elles se suivent. Ici, d’autres boules peuvent être entre elles."], [240, "Tu as divisé par 3. Combien d’ordres pour les trois boules 1, 2 et 3 ?"], [360, "Tu as divisé par 2. C’est l’ordre de deux boules, pas de trois."], [20, "20, ce sont les choix de trois places. Les autres boules se rangent aussi."], [6, "6, ce sont les ordres des boules 1, 2 et 3. Combien de tirages, sur les 720 ?"], [720, "720, ce sont tous les ordres possibles."]],
    sinon: "Garde les trois places de 1, 2 et 3. De combien de façons peuvent-elles s’y ranger ?" },
  rang: { nom: "Nombre de choix", ex: "15", val: 6, exact: 1, p: { six: 6, l: ["la 5e place, et deux places parmi les 4 d’avant"], n: 1 },
    bon: `La cinquième place est prise. Les deux autres sont parmi les quatre d’avant : ${M(`${C(4, 2)}=6`, "C(4,2) = 6")}.`,
    pieges: [[10, "10, ce sont tous les choix parmi les cinq premières places. La cinquième doit être prise."], [4, "4, ce sont les choix sans la cinquième place : les trois boules sont déjà sorties avant."], [1, "La cinquième place est prise, oui. Il reste deux places à choisir."], [6 / 20, "6/20, c’est la probabilité. On demande le nombre de choix."], [12, "Tu as compté chaque paire deux fois. « Places 1 et 2 » ou « places 2 et 1 », c’est pareil."], [20, "20, ce sont tous les choix. Ici, la dernière des trois sort au tirage 5."]],
    sinon: "Une des trois places est la cinquième. Où sont les deux autres ?" },
  "bac-carres": { nom: M("E(X^2)", "E(X²)"), ex: "35/12", val: 104 / 66, p: { wo: 1, k: "(55 + 40 + 9)/66 = 104/66 = 52/33", ko: 1 },
    bon: "1² × 55/66 + 2² × 10/66 + 3² × 1/66 = 104/66 = 52/33.",
    pieges: [[78 / 66, "C’est E(X). Les valeurs ne sont pas au carré."], [169 / 121, "C’est le carré de E(X). On veut la moyenne des carrés."], [14 * 78 / 66, "Les carrés se multiplient chacun par leur probabilité, puis on ajoute."], [104, "Il manque le dénominateur."], [3228 / 4356, "Tu as mis les probabilités au carré. Ce sont les valeurs que l’on met au carré."], [3126 / 4356, "Tu as ajouté les carrés des probabilités. Ce sont les valeurs que l’on met au carré."], [14 / 3, "C’est la moyenne de 1, 4 et 9, sans leurs probabilités."]],
    sinon: "Ajoute une ligne au tableau : les carrés des valeurs. Multiplie chacun par sa probabilité." },
  "bac-f": { nom: "Hauteur sur [2 ; 3[", ex: "7/12", val: 65 / 66, p: { x: 4, t: 4, su: "La dernière marche, 1/66, se voit à peine" },
    bon: "55/66 + 10/66 = 65/66 : les colonnes de 1 et de 2 sont dépassées.",
    pieges: [[1, "1, c’est la hauteur à partir de 3. En 2, une colonne manque encore."], [10 / 66, "C’est la marche en 2. À quelle hauteur arrive-t-on ?"], [1 / 66, "C’est ce qui reste à monter."], [55 / 66, "C’est la hauteur du palier d’avant, sur [1 ; 2[."]],
    sinon: "Ajoute toutes les colonnes que l’on a dépassées quand x est entre 2 et 3.",
    apres: () => `${D(...morceaux([["0", "x<1"], ["\\tfrac{55}{66}", "1\\le x<2"], ["\\tfrac{65}{66}", "2\\le x<3"], ["1", "x\\ge 3"]]))}<p>Compare avec ta feuille, ligne par ligne.</p>` },
  "freq-moitie": { nom: "Probabilité", ex: "35/128", val: 63 / 256, p: { k: "252/1024 = 63/256", ko: 1 },
    bon: `X = 1/2, c’est 5 « pile » sur 10 : ${M(`\\dfrac{${C(10, 5)}}{2^{10}}=\\dfrac{252}{1024}=\\dfrac{63}{256}`, "C(10,5)/2¹⁰ = 252/1024 = 63/256")}.`,
    pieges: [[1 / 2, "1/2, c’est la valeur de X. On demande sa probabilité."], [1 / 1024, "C’est un seul chemin. Les cinq « pile » peuvent tomber à d’autres rangs."], [1 / 32, "Tu as oublié deux choses : les cinq « face », et les rangs des « pile »."], [252, "252, c’est le nombre de chemins. Divise par le nombre total de chemins."], [252 / 32, "Une probabilité ne dépasse pas 1. Il y a dix lancers, pas cinq."], [1 / 11, "Les onze valeurs de X n’ont pas la même chance."]],
    sinon: "Traduis en nombre de « pile », puis utilise la loi binomiale. Combien de chemins, sur combien ?" },
  "freq-neuf": { nom: "Probabilité", ex: "35/128", val: 11 / 1024, p: { k: "(10 + 1)/1024 = 11/1024", ko: 1 },
    bon: "9 ou 10 « pile » : 10 chemins, plus 1, sur 1024.",
    pieges: [[10 / 1024, "Tu as gardé 9 « pile » seulement. « Supérieur ou égal » garde aussi 10."], [1 / 1024, "Tu as gardé 10 « pile » seulement. 9 convient aussi."], [2 / 1024, "Un chemin pour 10 « pile », oui. Mais combien pour 9 ?"], [11, "11, c’est le nombre de chemins. Divise par le nombre total de chemins."], [2 / 11, "Les onze valeurs de X n’ont pas la même chance."], [9 / 10, "9/10, c’est une valeur de X. On demande une probabilité."]],
    sinon: "Quels nombres de « pile » donnent X ≥ 9/10 ? Compte les chemins de chacun." },
  "seul-ordre": { nom: "Probabilité", ex: "4/9", val: 1 / 6, p: { co: 1, l: ["à ces trois places : six ordres,", "un seul convient"], n: 2 },
    bon: "À trois places données, il y a six ordres, de même chance. Un seul convient, quel que soit <i>n</i>.",
    pieges: [[1 / 3, "Trois boules, mais plus de trois ordres. Écris-les."], [1 / 2, "C’est pour deux boules. Ici, il y en a trois."], [1 / 30, "C’est la question 1, avec 6 boules. Ici, elles n’ont pas à se suivre."], [6, "6, c’est le nombre d’ordres. On demande une probabilité."], [1 / 27, "Une boule sortie ne revient pas : les trois numéros sont différents."]],
    sinon: "La réponse ne dépend pas de <i>n</i>. Garde trois places : combien d’ordres pour 1, 2 et 3 ?",
    apres: () => `<p>Reviens à la question 1. Avec ${N} = 3, la réponse fausse (${N}−3)! donne 0!/3! = 1/6, comme la bonne, car 0! = 1 : le hasard d’un cas trop petit. Avec ${N} = 4, on voit l’erreur. <b>Teste ta formule sur un petit ${N}, mais pas sur le plus petit.</b></p>` },
  "enigme-fin": { nom: M("F(8)", "F(8)"), ex: "13/40", val: 56 / 120, p: { t: 11, demi: 1 },
    bon: `Trois places parmi les huit premières : ${M(`\\dfrac{${C(8, 3)}}{${C(10, 3)}}=\\dfrac{56}{120}=\\dfrac{7}{15}`, "C(8,3)/C(10,3) = 56/120 = 7/15")}. C’est moins d’une chance sur deux.`,
    pieges: [[21 / 120, "C’est p(X = 8) : la dernière des trois sort juste au tirage 8. F(8) compte aussi les tirages plus rapides."], [35 / 120, "C’est F(7). Le tirage 8 compte aussi."], [84 / 120, "C’est F(9)."], [8 / 10, "C’est la chance d’une seule boule. Les trois doivent sortir."], [512 / 1000, "Tu as fait (8/10)³ : c’est pour trois places qui peuvent se répéter."], [56, "56, c’est le nombre de choix. Divise par 120."], [1 / 120, "C’est F(3) : les trois numéros sortent tout de suite."]],
    sinon: "Les trois numéros sont sortis en huit tirages au plus. Parmi combien de places choisis-tu les leurs ?",
    apres: () => `${D(`F(9)=\\dfrac{${C(9, 3)}}{120}=\\dfrac{84}{120}=\\dfrac{7}{10}`, "F(9) = C(9,3)/120 = 84/120 = 7/10")}<p>L’escalier passe la ligne 1/2 au tirage 9. <b>Il faut neuf tirages</b>, sur dix boules.</p>` },
};

const STEPS = [
/* ===== 0. trois numéros ===== */
{ cle: "enigme", beat: 0, scene: "places", set: { ...P0, j: "dix", ti: "Dix boules dans un sac", su: "On les tire une à une, sans les remettre" },
  text: ["Tu attends trois boules : 1, 2 et 3.", "On compte les tirages.", { t: "Combien de tirages faut-il pour avoir plus d’une chance sur deux de les tenir toutes les trois ?", fort: true }],
  pari: { tranche: "enigme-fin", fixe: true, apres: { html: "Il faut deux outils : ajouter des probabilités jusqu’à un nombre donné, et compter des places." }, ...BET([
    ["5 tirages", "Garde ton idée : on va la calculer."],
    ["7 tirages", "Garde ton idée : on va la calculer."],
    ["9 tirages", "Garde ton idée : on va la calculer.", 1]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "savoir", beat: 1, scene: "courbe", sujet: "« au plus » dans une loi", set: { ...C0, L: "Z", vue: "loi", ti: "Z : les buts d’une équipe en un match", su: "La loi de Z, avec des nombres inventés" },
  text: ['D’abord, un rappel de la leçon <a href="/pilote/variable-aleatoire">Un nombre au hasard</a>.', { t: "Quelle est la probabilité de marquer au plus 1 but ?", fort: true }],
  pari: { reveal: [{ p: { x: 1.5 }, d: 900 }], apres: { html: `« Au plus 1 » s’écrit ${M("p(Z\\leq 1)", "p(Z ≤ 1)")}.` }, ...VF([
    [F([4, 10]), true, "Oui : zéro but ou un but, soit 1/10 + 3/10."],
    [F([3, 10]), false, "C’est exactement 1 but. Zéro but convient aussi.", "La valeur 0 convient-elle ?"],
    [F([9, 10]), false, "C’est <b>au moins</b> 1 but.", "Avec 3 buts, a-t-on « au plus 1 » ?"]]) } },

/* ===== 2. jusqu'à x ===== */
{ cle: "au-plus", beat: 2, scene: "courbe", set: { ...CX, x: 0, t: 0, cur: 1 },
  text: ["On avance de gauche à droite. On ramasse chaque colonne que l’on atteint.", "Le total se lit en bas : c’est la hauteur du point. En 0, il vaut 1/10.", { t: "On va de 0 à 1. Que fait le total ?", fort: true }],
  pari: { apresScene: true, reveal: [{ p: { x: 1, t: 1 }, d: 3200 }], apres: { html: "Entre 0 et 1, il n’y a aucune colonne : rien ne s’ajoute. En 1, toute la colonne arrive d’un coup." }, ...BET([
    ["Il monte peu à peu", "Pari noté. Regarde le trait avancer."],
    ["Il reste égal, puis saute", "Pari noté. Regarde le trait avancer.", 1],
    ["Il retombe à 0, puis saute", "Pari noté. Regarde le trait avancer."]]) } },
{ cle: "glisser", beat: 2, scene: "courbe", ctl: "glisser", etats: [{ p: { x: 1.9, t: 1.9 } }], need: () => S.ps.g >= 1.9, needLabel: "Avance jusqu’à 1,9", set: { ...CX, x: -1, t: -1, cur: 1 },
  text: ["À toi d’avancer, depuis −1.", { t: "Où le total change-t-il ?", fort: true }] },
calc("saut", { beat: 2, scene: "courbe", sujet: "la hauteur d’une marche", set: { ...CX, x: 1.9, t: 1.9, cur: 1, lq: [2], mj: 2, su: "En bas, F(x)" },
  text: ["On est juste avant 2. F vaut 7/10.", { t: "En 2, de combien F va-t-elle monter ?", fort: true }] }),
{ cle: "cote", d: 1, beat: 2, scene: "courbe", sujet: "le bon point au saut", set: { ...C0, L: "Y", x: 2.4, cur: 1, t: 9, nu: 1, j: 1, fr: 0, ti: "En haut, la loi de Y", su: "En bas, l’escalier de F" },
  text: [`Une autre variable, ${Y}. Sa fonction de répartition est ${M("F(x)=p(Y\\leq x)", "F(x) = p(Y ≤ x)")}.`, "En 3, l’escalier saute. Deux points sont possibles.", { t: "Lequel est sur la courbe de F ?", fort: true }],
  pari: { reveal: [{ p: { x: 3 }, d: 1100 }, { p: { nu: 0, pts: 1 }, d: 600 }], apres: { html: "On dessine un point plein en haut, un cercle vide en bas. Un énoncé peut définir F avec le signe &lt; : alors la valeur 3 ne compte pas encore en 3, et le point plein est en bas. Suis toujours la définition de l’énoncé." }, ...VF([
    ["Le point du haut", true, "Oui : Y ≤ 3 contient la valeur 3. Sa colonne est ramassée."],
    ["Le point du bas", false, "C’est la hauteur juste avant 3. En 3, la colonne compte.", "Quand x vaut 3, la valeur 3 est-elle dans Y ≤ 3 ?"],
    ["Les deux points", false, "F(3) est un seul nombre : une fonction n’a qu’une valeur en un point.", "Combien de valeurs une fonction a-t-elle en 3 ?"]]) } },
{ cle: "crochets", beat: 2, scene: "courbe", sujet: "le palier et ses bords", set: { ...FX },
  text: [`Retour à ${X}. On écrit F ligne par ligne.`, `Première ligne : <span class="ps-n">F(x) = 0</span> si <span class="ps-n">x &lt; 0</span>.`, { t: `Pour quels ${M("x", "x")} a-t-on <span class="ps-n">F(x) = 1/10</span> ?`, fort: true }],
  pari: { apres: { html: "On peut aussi écrire : sur [0 ; 1[." }, ...VF([
    [M("0\\le x<1", "0 ≤ x < 1"), true, "Oui : le point plein est en 0, le cercle vide en 1."],
    [M("0<x\\le1", "0 < x ≤ 1"), false, "En 1, la colonne de 1 est déjà ramassée. Et en 0, F vaut déjà 1/10.", "À quel bout du palier est le point plein ?"],
    [M("0\\le x\\le1", "0 ≤ x ≤ 1"), false, "En 1, la colonne de 1 est déjà ramassée : F a sauté.", "Que vaut F en 1 exactement ?"]]) } },
{ cle: "crochets-2", beat: 2, scene: "courbe", sujet: "la ligne suivante de F", set: { ...FX },
  text: ["La ligne d’après, maintenant.", { t: "Laquelle est juste ?", fort: true }],
  pari: { apres: { tex: [morceaux([["0", "x<0"], ["\\tfrac{1}{10}", "0\\le x<1"], ["\\tfrac{7}{10}", "1\\le x<2"], ["1", "x\\ge 2"]])], html: "Une ligne par palier. La première vaut 0, la dernière vaut 1." }, ...VF([
    [M("F(x)=\\tfrac{7}{10}\\text{ si }1\\le x<2", "F(x) = 7/10 si 1 ≤ x < 2"), true, "Oui : 1/10 + 6/10, et la colonne de 2 n’est pas encore là."],
    [M("F(x)=\\tfrac{6}{10}\\text{ si }1\\le x<2", "F(x) = 6/10 si 1 ≤ x < 2"), false, "6/10 est la marche en 1. La hauteur garde aussi la colonne de 0.", "Quelles colonnes a-t-on ramassées en 1 ?"],
    [M("F(x)=\\tfrac{7}{10}\\text{ si }1\\le x\\le2", "F(x) = 7/10 si 1 ≤ x ≤ 2"), false, "En 2, la dernière colonne est ramassée : F vaut 1.", "Que vaut F en 2 exactement ?"]]) } },
{ cle: "representer", d: 1, beat: 2, scene: "courbe", ctl: "paliers", etats: [{ p: { x: 3, t: 3 } }], need: () => S.ps.r >= PAL.length, needLabel: "Termine l’escalier", set: { ...C0, L: "R", x: -2, t: -2, pts: 1, ti: "En haut, une nouvelle loi", su: "En bas, l’escalier de F à construire" },
  text: ["À toi de représenter F, palier par palier.", { t: "Fais d’abord l’escalier entier sur ta feuille.", fort: true }] },
calc("lire", { beat: 2, scene: "courbe", sujet: "de l’escalier à la loi", set: { ...FL, mj: 1 },
  text: ["Cette fois, on te donne F. On cherche la loi.", { t: `Que vaut ${M("p(X=3)", "p(X=3)")} ?`, fort: true }] }),
{ cle: "difference", beat: 2, scene: "courbe", sujet: "une probabilité entre deux valeurs", set: { ...FL, mj: 1, mt: "0,5" },
  text: [`Le même escalier. On cherche ${M("p(1<X\\leq 4)", "p(1 < X ≤ 4)")} avec F seulement.`, { t: "Quel calcul ?", fort: true }],
  pari: { apres: { tex: [["p(a<X\\leq b)=F(b)-F(a)", "p(a < X ≤ b) = F(b) − F(a)"]], html: `Regarde toujours le premier signe. Avec <span class="ps-n">1 ≤ X ≤ 4</span>, la valeur 1 compterait aussi.` }, ...VF([
    ["F(4) − F(1)", true, "Oui : on retire tout ce qui est au plus égal à 1. Il reste 3 et 4."],
    ["F(4) − F(3)", false, "Il ne reste que la valeur 4. La valeur 3 convient aussi.", "Quelles valeurs de X sont plus grandes que 1 ?"],
    ["F(3) − F(1)", false, "Il ne reste que la valeur 3. La valeur 4 convient aussi.", "La valeur 4 est-elle dans X ≤ 4 ?"]]) } },
{ cle: "rappel", beat: 2, scene: "courbe", sujet: "lire F en un saut", set: { ...C0, L: "W", vue: "esc", t: 9, pts: 1, lq: [1, 2, 3], ti: "Une autre fonction de répartition" },
  text: ["Pause. Sans regarder en arrière.", { t: "Que vaut F(2) ?", fort: true }],
  verifie: { ...VF([
    ["0,8", true, "Oui : le point plein est en haut."],
    ["0,3", false, "C’est la hauteur juste avant 2. Le cercle y est vide.", "En 2, quel point est plein ?"],
    ["0,5", false, "C’est la marche, donc p(X = 2). F(2) est une hauteur.", "On demande la marche, ou la hauteur ?"]]) } },

/* ===== 3. une lettre à la place d'un nombre ===== */
{ cle: "n-boules", beat: 3, scene: "urne", sujet: "tirer dans une urne à n boules", set: { ...U0, u: "n2", ti: "Une urne avec *n* boules blanches", su: "*n* est au moins égal à 2" },
  text: ["On tire deux boules, l’une après l’autre, sans remise.", { t: "Quelle est la probabilité d’avoir deux blanches ?", fort: true }],
  pari: { reveal: [{ p: { l: ["1er tirage : *n* blanches sur *n* + 2 boules", "2e tirage : *n* − 1 blanches sur *n* + 1 boules"], n: 2 }, d: 900 }], apres: { html: `Contrôle avec ${N} = 3 : 6/20 = 3/10. « Un nombre au hasard » donnait aussi 3/10 : le même compte, avec d’autres couleurs. Tu peux toujours tester une formule ainsi.` }, ...VF([
    [M("\\dfrac{n(n-1)}{(n+2)(n+1)}", "n(n−1) / ((n+2)(n+1))"), true, "Oui : une boule de moins en haut, et une de moins en bas."],
    [M("\\dfrac{n(n-1)}{(n+2)(n+2)}", "n(n−1) / ((n+2)(n+2))"), false, "La boule sortie manque aussi dans le total.", "Combien de boules en tout au second tirage ?"],
    [M("\\dfrac{n\\times n}{(n+2)(n+2)}", "n × n / ((n+2)(n+2))"), false, "C’est avec remise.", "La première boule est-elle remise ?"]]) } },
calc("bloc", { beat: 3, scene: "places", sujet: "des boules qui se suivent", geste: "bloc", set: { ...P0, j: "six", bl: 1, ti: "Six boules, tirées une à une", su: "720 ordres de sortie en tout" },
  text: ["On veut 1, 2 et 3 à la suite, dans cet ordre.", "Déplace le bloc, puis mélange les autres.", { t: "Combien d’ordres conviennent, sur les 720 ?", fort: true }] }),
calc("ordre", { d: 1, beat: 3, scene: "places", sujet: "des boules dans l’ordre, sans se suivre", set: { ...P0, j: "six", de: [1, 3, 4, 0, 5, 2], vers: [1, 3, 4, 0, 5, 2], gr: "ordre", ti: "Six boules, tirées une à une", su: "720 ordres de sortie en tout" },
  text: ["Maintenant, 1 sort avant 2, et 2 avant 3. Elles n’ont pas à se suivre.", "Le tirage dessiné convient.", { t: "Combien d’ordres conviennent, sur les 720 ?", fort: true }] }),
calc("rang", { d: 1, beat: 3, scene: "places", sujet: "le rang de la dernière boule attendue", set: { ...P0, j: "vide", gr: "rang", ti: "Six places de tirage", su: "Trois sont pour les boules 1, 2 et 3" },
  text: ["Les trois places se choisissent parmi six : 20 choix, de même chance.", { t: "Dans combien de choix la dernière des trois sort-elle au 5ᵉ tirage ?", fort: true }] }),

/* ===== 4. au bac ===== */
calc("bac-carres", { beat: 4, scene: "table", tag: SM(2010), sujet: "la moyenne des carrés", set: { ...T0, R: [TX(["1", "2", "3"]), [PX, "55/66", "10/66", "1/66"], ["?carré", "?1", "?4", "?9"]], ti: "La loi de X", su: "Trouvée à la question 1" }, html: () => enonce(E10),
  text: [`Question 2 b) : « Calculer ${M("E(X^2)", "E(X²)")} ,et en déduire la valeur de la variance ${M("V(X)", "V(X)")} de la variable aléatoire X . »`, { t: "Commence par la moyenne des carrés. Que trouves-tu ?", fort: true }] }),
{ cle: "bac-variance", beat: 4, scene: "table", tag: SM(2010), sujet: "la variance", set: { ...T0, f: ["*E*(*X*) = 13/11, à la question 2 a)", "*E*(*X*^{2}) = 52/33"], n: 2, ti: "Ce que l’on sait de X" },
  text: ["Il reste la variance.", { t: "Quelle ligne la donne ?", fort: true }],
  pari: { reveal: [{ p: { k: "572/363 − 507/363 = 65/363", ko: 1 }, d: 700 }], apres: { html: "Une variance n’est jamais négative : c’est un contrôle gratuit." }, ...VF([
    [M("\\frac{52}{33}-\\left(\\frac{13}{11}\\right)^2", "52/33 − (13/11)²"), true, "Oui : la moyenne des carrés, moins le carré de la moyenne."],
    [M("\\frac{52}{33}-\\frac{13}{11}", "52/33 − 13/11"), false, "Il manque un carré sur l’espérance.", "Relis la formule de la variance : où sont les carrés ?"],
    [M("\\left(\\frac{13}{11}\\right)^2-\\frac{52}{33}", "(13/11)² − 52/33"), false, "Cela donne un nombre négatif.", "Quel est le signe de ce résultat ?"]]) } },
calc("bac-f", { beat: 4, scene: "courbe", sujet: "une fonction de répartition à écrire", set: { ...C0, L: "B10", x: 0, t: 0, lq: [1, 2], ti: "En haut, la loi de X" },
  text: ["Le sujet s’arrête là. On ajoute une question : écrire F.", "Écris-la sur ta feuille, ligne par ligne.", { t: "Quelle hauteur as-tu sur [2 ; 3[ ?", fort: true }] }),
{ cle: "freq-valeurs", beat: 4, scene: "table", tag: SM(2018), sujet: "les valeurs d’une fréquence", set: { ...T0, f: ["10 lancers d’une pièce équilibrée", "X : la fréquence de « pile »"], n: 2, ti: "L’expérience" }, html: () => enonce(...E18),
  text: [`Question 1 a) : « Déterminer les valeurs prise par ${X} ».`, { t: "Que réponds-tu ?", fort: true }],
  pari: { apres: { html: "Les dix lancers sont identiques et indépendants : le nombre de « pile » suit la loi binomiale de paramètres 10 et 1/2. X n’est pas ce nombre : X est ce nombre divisé par 10." }, ...VF([
    ["0 ; 1/10 ; 2/10 ; … ; 9/10 ; 1", true, "Oui : de 0 à 10 « pile », divisés par 10."],
    ["0 ; 1 ; 2 ; … ; 9 ; 10", false, "C’est le nombre de « pile ». X est ce nombre divisé par 10.", "Avec 3 « pile », que vaut X ?"],
    ["1/10 ; 2/10 ; … ; 9/10 ; 1", false, "Il peut n’y avoir aucun « pile ».", "Quelle est la plus petite valeur de X ?"]]) } },
calc("freq-moitie", { beat: 4, scene: "table", tag: SM(2018), sujet: "une fréquence à traduire", set: { ...T0, f: ["10 lancers d’une pièce équilibrée", "X : la fréquence de « pile »"], n: 2, ti: "L’expérience" },
  text: [`Question 1 b) : « Déterminer la probabilité de l’événement ${M("\\left[X=\\frac12\\right]", "[X = 1/2]")} ».`, { t: "Que trouves-tu ?", fort: true }] }),
calc("freq-neuf", { beat: 4, scene: "table", tag: SM(2018), sujet: "« supérieur ou égal » avec une fréquence", set: { ...T0, f: ["10 lancers d’une pièce équilibrée", "X : la fréquence de « pile »"], n: 2, ti: "L’expérience" },
  text: [`Question 2 : « Quelle est la probabilité de l’évènement : ${X} supérieur ou égale à ${M("\\frac{9}{10}", "9/10")} ? »`, { t: "Que trouves-tu ?", fort: true }] }),
{ cle: "seul-suite", beat: 4, scene: "places", tag: SM(2019), sujet: "trois boules à la suite, parmi n", set: { ...RN }, html: () => enonce(...E19),
  text: ["Question 1 : « Quelle est la probabilité pour que les boules 1, 2 et 3 sortent consécutivement et dans cet ordre ? »", `Il y a [[factorielle|${N}!]] ordres en tout.`, { t: "Combien conviennent ?", fort: true }],
  pari: { reveal: [{ p: { dans: ["", "1", "2", "3", "", "", ""] }, d: 1 }, { p: { co: 1, l: ["le bloc, et les *n* − 3 autres boules"], n: 1 }, d: 900 }], apres: { tex: [["p=\\dfrac{(n-2)!}{n!}=\\dfrac{1}{n(n-1)}", "p = (n−2)!/n! = 1/(n(n−1))"]], html: `Contrôle avec ${N} = 6 : 24 ordres sur 720. C’est bien 1/30.` }, ...VF([
    [M("(n-2)!", "(n−2)!"), true, `Oui : le bloc et les ${N} − 3 autres boules, donc ${N} − 2 objets à ranger.`],
    [M("(n-3)!", "(n−3)!"), false, "Ce sont les ordres des autres boules. Le bloc change aussi de place.", "Le bloc est-il toujours au début ?"],
    [M("3!\\,(n-2)!", "3! (n−2)!"), false, "Tu laisses 1, 2 et 3 changer d’ordre dans le bloc.", "Dans quel ordre 1, 2 et 3 doivent-elles sortir ?"]]) } },
calc("seul-ordre", { d: 1, beat: 4, scene: "places", tag: SM(2019), sujet: "trois boules dans l’ordre, parmi n", set: { ...RN, dans: ["", "1", "", "2", "3", "", ""] },
  text: ["Question 2 : « Calculer la probabilité que les boules 1, 2 et 3 sortent dans cet ordre (consécutivement ou pas) ? »", { t: "Que trouves-tu ?", fort: true }] }),
{ cle: "seul-valeurs", beat: 4, scene: "places", tag: SM(2019), sujet: "les valeurs de Xₙ", set: { ...RN },
  text: [`Question 3 : « On considère la variable aléatoire ${XN} égale au nombre de tirages nécessaire pour obtenir les boules 1, 2 et 3. Déterminer la loi de probabilité de ${XN} . »`, { t: "Commence par ses valeurs. Lesquelles ?", fort: true }],
  pari: { ...VF([
    [`Les entiers de 3 à ${N}`, true, "Oui : trois tirages au plus tôt, et tous les tirages au pire."],
    [`Les entiers de 1 à ${N}`, false, "En deux tirages, on n’a que deux boules. Il en faut trois.", "Peut-on finir en un seul tirage ?"],
    ["Les entiers de 0 à 3", false, `C’est le nombre de boules obtenues. ${XN} compte les tirages.`, `Que compte ${XN} : des boules, ou des tirages ?`]]) } },
{ cle: "seul-traduire", beat: 4, scene: "places", tag: SM(2019), sujet: "traduire Xₙ = k", set: { ...RK, kk: 1 },
  text: [`${K} est un entier de 3 à ${N}.`, { t: `Que veut dire ${M("X_n=k", "Xₙ = k")} ?`, fort: true }],
  pari: { reveal: [{ p: { dans: ["", "3", "1", "", "2", "", ""] }, d: 1 }, { p: { co: 1, l: ["une des trois en *k*, les deux autres avant"], n: 1 }, d: 900 }], ...VF([
    [`La dernière des trois sort au tirage ${K}`, true, "Oui : deux sont déjà sorties, et la troisième arrive juste à ce tirage."],
    [`La dernière des trois sort au tirage ${K} ou avant`, false, `On a pu finir plus tôt. C’est ${M("X_n\\leq k", "Xₙ ≤ k")}, donc F(${K}).`, `Au tirage ${K} − 1, pouvait-on avoir déjà fini ?`],
    [`La dernière des trois sort avant le tirage ${K}`, false, `Alors on avait déjà fini, et ${XN} est plus petit que ${K}.`, `Que se passe-t-il au tirage ${K} ?`]]) } },
{ cle: "seul-rang", beat: 4, scene: "places", tag: SM(2019), sujet: "la loi de Xₙ", set: { ...RK, kk: 1 },
  text: [`Les boules 1, 2 et 3 prennent trois places parmi ${N} : ${M(C("n", 3), "C(n,3)")} choix, de même chance.`, { t: `Combien de choix donnent ${M("X_n=k", "Xₙ = k")} ?`, fort: true }],
  pari: { reveal: [{ p: { dans: ["", "●", "●", "", "●", "", ""] }, d: 1 }, { p: { co: 1, l: ["*k*, et deux places parmi les *k* − 1 d’avant"], n: 1 }, d: 900 }], apres: { tex: [[`p(X_n=k)=\\dfrac{${C("k-1", 2)}}{${C("n", 3)}}=\\dfrac{3(k-1)(k-2)}{n(n-1)(n-2)}`, "p(Xₙ=k) = C(k−1,2)/C(n,3) = 3(k−1)(k−2)/(n(n−1)(n−2))"]], html: `Contrôle avec ${N} = 6 et ${K} = 5 : 6 choix sur 20, comme tout à l’heure.` }, ...VF([
    [M(C("k-1", 2), "C(k−1,2)"), true, `Oui : la place ${K} est prise, et les deux autres sont avant.`],
    [M(C("k", 3), "C(k,3)"), false, `Aucune des trois places n’est forcément ${K}. C’est ${M("X_n\\leq k", "Xₙ ≤ k")}.`, `La place ${K} doit-elle être prise ?`],
    [M(C("k-1", 3), "C(k−1,3)"), false, `Les trois places sont avant ${K} : on aurait fini plus tôt.`, `La place ${K} doit-elle être prise ?`]]) } },
{ cle: "bac-redige", beat: 4, scene: "urne", tag: SM(2017), sujet: "rédiger une loi avec un paramètre", set: { ...U0, u: "s17", ti: "Le sac du sujet", su: "Deux tirages, avec remise" }, d: 1,
  text: ["Une question neuve, à rédiger seul : c’est l’exercice 2 du sujet."],
  html: () => enonce(...E17),
  etats: [{ p: { l: ["deux blanches : 1/4 ; deux noires : 1/4", "deux couleurs différentes : 1/2"], n: 2 } }],
  redige: { sur: 1.5, p: { l: ["deux blanches : 1/4 ; deux noires : 1/4", "deux couleurs différentes : 1/2"], n: 2 },
    consigne: "Prends une feuille. Rédige les trois questions, comme au bac. Ensuite, on compare.",
    indices: ["Combien de boules en tout, et combien de blanches ? La première est-elle remise ?", "Pour deux couleurs différentes, pense aux deux ordres, ou à l’événement contraire."],
    lignes: [
      { t: `J’ai calculé la probabilité de gagner 20 points :<span class="ps-l">${M("\\dfrac{n}{2n}\\times\\dfrac{n}{2n}=\\dfrac14", "n/(2n) × n/(2n) = 1/4")}</span>`, p: 0.25 },
      { t: `J’ai calculé la probabilité de perdre 20 points, de la même façon : ${F([1, 4])}.`, p: 0.25 },
      { t: `J’ai calculé la probabilité d’un gain nul :<span class="ps-l">${M("2\\times\\dfrac{n}{2n}\\times\\dfrac{n}{2n}=\\dfrac12", "2 × n/(2n) × n/(2n) = 1/2")}</span>`, p: 0.25 },
      { t: `J’ai donné la loi de X, dans un tableau ou en trois égalités :<span class="ps-l">${M("p(X=-20)=\\dfrac14", "p(X=−20) = 1/4")}</span><span class="ps-l">${M("p(X=0)=\\dfrac12", "p(X=0) = 1/2")}</span><span class="ps-l">${M("p(X=20)=\\dfrac14", "p(X=20) = 1/4")}</span>`, p: 0.5 },
      { t: `J’ai calculé l’espérance :<span class="ps-l">${M("-\\dfrac{20}{4}+0+\\dfrac{20}{4}=0", "−20/4 + 0 + 20/4 = 0")}</span>`, p: 0.25 }],
    note: `Pour le gain nul, 1 − 1/4 − 1/4 est juste aussi. Dire que ${N} se simplifie, ou que chaque couleur a une chance sur deux, est juste aussi. Le sujet compte 0,75 point pour la question 1, 0,5 pour 3 a et 0,25 pour 3 b. Le partage à l’intérieur de la question 1 est le nôtre.` } },

/* ===== 5. bilan ===== */
calc("enigme-fin", { beat: 5, scene: "courbe", sujet: "l’énigme des dix boules", set: { ...C0, L: "T10", vue: "esc", x: 2, t: 2, lq: [6, 7], ti: "Les tirages pour avoir 1, 2 et 3", su: "La fonction de répartition de X" },
  text: ["Retour au sac de dix boules. X est le nombre de tirages pour avoir 1, 2 et 3.", `Leurs trois places se choisissent parmi dix : ${M(`${C(10, 3)}=120`, "C(10,3) = 120")} choix.`, { t: "Que vaut F(8) ?", fort: true }] }),
{ cle: "fin", beat: 5, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["La fonction de répartition est au programme. Nous ne l’avons trouvée dans aucun des 7 exercices de probabilités SM que nous avons lus, de 2010 à 2019.", { t: "Sache la faire, sans la craindre.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  "fonction-de-repartition": { t: "fonction de répartition", d: `La fonction F qui donne, pour chaque nombre x, la probabilité que X soit au plus égale à x : ${M("F(x)=p(X\\leq x)", "F(x) = p(X ≤ x)")}. Pour une variable qui prend quelques valeurs, son dessin est un escalier. Certains livres prennent le signe &lt; : suis l’énoncé.` },
  "continue-a-droite": { t: "Pour aller plus loin", d: "Avec le signe ≤, chaque palier contient son bout gauche : on dit que F est continue à droite. F ne descend jamais, elle part de 0 et arrive à 1." },
  factorielle: { t: "factorielle", d: `Le nombre de façons de ranger ${N} objets : ${M("n!=n\\times(n-1)\\times\\dots\\times 1", "n! = n × (n−1) × … × 1")}. Par exemple, 4! = 24.` },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["savoir", "cote", "crochets", "crochets-2", "saut", "rappel", "bac-f"], "la fonction de répartition mal écrite", "l’exercice 1"],
  [["lire", "difference"], "la marche et la hauteur confondues", "l’exercice 2"],
  [["n-boules", "bloc", "ordre", "seul-suite", "seul-ordre"], "un comptage avec <i>n</i>", "l’exercice 3"],
  [["rang", "seul-valeurs", "seul-traduire", "seul-rang", "enigme-fin"], "le rang de la dernière boule", "l’exercice 4"],
  [["freq-valeurs", "freq-moitie", "freq-neuf"], "une fréquence prise pour un nombre de succès", "l’exercice 5"],
];
/** un nombre tapé : juste du premier coup, manqué, ou pas encore fait (null) */
const seul = (k) => { const c = S.calc[k]; return c && c.ok ? !c.vu && !c.essais : null; };
const bilan = (k) => (CALC[k] ? seul(k) : ctx.juste(k));
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [], faits = Object.keys(CALC).map(seul).filter((x) => x != null);
  if (ctx.rep("enigme") != null) paris.push(ctx.rep("enigme") === 2 ? "tu avais vu juste pour les dix boules, avant tout calcul" : "les dix boules t’ont surpris : neuf tirages, c’est beaucoup");
  if (ctx.rep("au-plus") != null) paris.push(ctx.rep("au-plus") === 1 ? "tu avais prévu la forme de l’escalier" : "la forme de l’escalier t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => bilan(c) === false)).map(([, x, e]) => `<li>Un piège, ${x} : ${e}.</li>`).join("");
  return ty(`<p class="ps-res">${phrase}${faits.length ? ` Nombres trouvés du premier coup : <b>${faits.filter(Boolean).length} sur ${faits.length}</b>.` : ""}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="ps-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="ps-res">Dans les exercices, les nombres changent à chaque fois.</p><a class="lien-exos" href="/pilote/probabilites-sm/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Avant cette leçon</div><p>Pour compter : <a href="/pilote/denombrement">Compter un tirage</a>. Pour les arbres : <a href="/pilote/conditionnelles">Sachant que…</a> Pour la loi et la moyenne : <a href="/pilote/variable-aleatoire">Un nombre au hasard</a>.</p></div></details>`);
}

/* ---------- contrôles par étape ---------- */
/** l'escalier à construire : la question, les choix, le bon, jusqu'où tracer ensuite, le retour de chaque erreur */
const PAL = [
  { q: "Avant −1, à quelle hauteur est F ?", o: ["0", "1/4", "1"], bon: 0, t: -1.05, fx: { 1: "Avant −1, on n’a encore ramassé aucune colonne.", 2: "1, c’est à la fin, quand tout est ramassé." }, oui: "F part de 0." },
  { q: "En −1, F saute de 0 à 1/4. Où est le point plein ?", o: ["En bas", "En haut"], bon: 1, t: -1, fx: { 0: "La valeur −1 est dans X ≤ −1. Sa colonne compte déjà." }, oui: "Point plein à 1/4." },
  { q: "Où finit le palier qui commence en −1 ?", o: ["En 0", "En 1", "En 2"], bon: 0, t: -0.02, fx: { 1: "Une colonne arrive avant 1.", 2: "Une colonne arrive avant 2." }, oui: "La colonne suivante est en 0." },
  { q: "À quelle hauteur F arrive-t-elle en 0 ?", o: ["2/4", "3/4", "1"], bon: 1, t: 0, fx: { 0: "2/4, c’est la marche. On partait déjà de 1/4.", 2: "Il reste une colonne à ramasser, en 2." }, oui: "1/4 + 2/4 = 3/4." },
  { q: "Où finit ce palier ?", o: ["En 1", "En 2", "En 3"], bon: 1, t: 1.98, fx: { 0: "X ne prend pas la valeur 1 : aucune marche ici.", 2: "Une colonne arrive avant 3." }, oui: "Aucune colonne entre 0 et 2." },
  { q: "Et à partir de 2 ?", o: ["1/4", "3/4", "1"], bon: 2, t: 3, fx: { 0: "1/4, c’est la marche. Quelle hauteur atteint-on ?", 1: "La colonne de 2 s’ajoute." }, oui: "Tout est ramassé : F reste à 1." },
];
/** la réponse tapée est-elle la valeur arrondie, ou coupée, aux décimales écrites (deux au moins) ? Une fraction fausse n’est jamais un arrondi */
const arrondi = (brut, v, pc, val) => { const d = (/[.,](\d+)$/.exec(brut.replace(/\s*%$/, "")) || ["", ""])[1].length + (pc ? 2 : 0), k = 10 ** d; return !brut.includes("/") && d >= 2 && [Math.round(val * k), Math.floor(val * k)].some((n) => n > 0 && Math.abs(n / k - v) < 1e-9); };
const virg = (v) => String(Math.round(v * 10) / 10).replace(".", ",").replace("-", "−");
const mef = (s) => ctx.html(s);
/** l’étape entière, posée d’un coup : un geste annule l’entrée du noyau, la figure de l’étape d’avant resterait sinon (retour en arrière) */
const poserTout = (sc, st, p) => { ctx.stop(); Object.assign(sc.p, st.base, p); sc.render(); };
const CTL = {
  // l'élève avance le long de l'axe : le total se lit dessous, l'escalier se trace derrière lui
  glisser: {
    html: () => ty(`<div class="ctl"><label class="ps-cur"><span><i>x</i></span><input id="psx" type="range" min="-1" max="1.9" step="0.1" value="${S.ps.g ? 1.9 : -1}" aria-label="La valeur de x"></label><div class="ctl-btns"><button type="button" class="ctl-btn alt" id="psauto">Avancer pour moi</button></div></div><p class="ctl-note" id="psdit" aria-live="polite"></p><div class="apres" id="psfin"></div>`),
    init(st) {
      const sc = scenes.courbe, sl = $("#psx"), au = $("#psauto");
      const dire = (v) => { const [a, b] = rep(LOIS.X, v); $("#psdit").innerHTML = ty(`x = ${virg(v)} : le total vaut <b>${a ? ecr([a, b]) : "0"}</b>.`); sl.setAttribute("aria-valuetext", `x = ${virg(v)}, total ${a ? `${a} sur ${b}` : "0"}`); };
      const fin = () => {
        S.ps.g = 1.9; au.hidden = true; ctx.majNav(); const z = $("#psfin"); if (z.innerHTML) return;
        z.innerHTML = mef(`<p>De −1 à 1,9, il change en 0 et en 1 seulement. Ce total a un nom : la [[fonction-de-repartition|fonction de répartition]] de X.</p>${D("F(x)=p(X\\leq x)", "F(x) = p(X ≤ x)")}<p>x est l’endroit où tu regardes. X est le nombre tiré au hasard. Ainsi, F(0,5) = 1/10, mais <span class="ps-n">p(X = 0,5) = 0</span>. [[continue-a-droite|Pour aller plus loin]]</p>`); ctx.renderMath(z);
      };
      let marche = 0; // l’avance automatique en cours : un geste de l’élève l’arrête
      const mettre = (v) => { marche++; poserTout(sc, st, { x: v, t: v }); dire(v); };
      sl.addEventListener("input", () => { const v = +sl.value; mettre(v); if (v >= 1.9) { fin(); ctx.memoriser(); } });
      au.addEventListener("click", () => {
        const v0 = +sl.value, moi = ++marche; let dit = v0; poserTout(sc, st, { x: v0, t: v0 });
        // le curseur et le total suivent le trait ; la conclusion attend l’arrivée
        const suivre = () => { if (moi !== marche || !sl.isConnected || sc.p.x >= 1.9) return; const v = Math.floor(sc.p.x * 10 + 1e-6) / 10; if (v !== dit) { dit = v; sl.value = v; dire(v); } requestAnimationFrame(suivre); };
        ctx.tween(sc, { x: 1.9, t: 1.9 }, 3200).then(() => { if (moi !== marche || !sl.isConnected || sc.p.x < 1.9) return; sl.value = 1.9; dire(1.9); fin(); ctx.memoriser(); }); suivre();
      });
      if (S.ps.g) { mettre(1.9); fin(); } else dire(-1);
    } },
  // un palier à la fois : un choix faux se grise et reçoit son retour ; l'escalier avance quand c'est juste
  paliers: {
    html: () => ty(`<p class="ctl-note" id="psmsg" aria-live="polite"></p><div class="ctl"><div class="ps-listes" role="group" aria-label="Les choix" id="psch"></div></div><div class="apres" id="psfin"></div>`),
    init(st) {
      const sc = scenes.courbe, Q = S.ps;
      const sync = (msg) => {
        const fini = Q.r >= PAL.length, P = PAL[Q.r];
        $("#psmsg").innerHTML = ty((msg ? `${msg}<br>` : "") + (fini ? "<b>L’escalier est entier.</b>" : `<b>${P.q}</b>`));
        $("#psch").innerHTML = fini ? "" : P.o.map((t, i) => `<button type="button" class="ctl-btn ps-liste" data-v="${i}"${Q.ko.includes(i) ? " disabled" : ""}>${ty(t)}</button>`).join("");
        if (fini) $("#psfin").innerHTML = ty("<p>Compare avec ta feuille : trois marches, un point plein en haut de chacune, et un trait qui continue des deux côtés.</p>");
      };
      const poser = () => { const t = Q.r ? PAL[Q.r - 1].t : -2; return { x: t, t }; };
      $("#psch").addEventListener("click", (e) => {
        const b = e.target.closest("[data-v]"); if (!b || b.disabled || Q.r >= PAL.length) return; const v = +b.dataset.v, P = PAL[Q.r], avant = poser();
        if (v === P.bon) { Q.r++; Q.ko = []; poserTout(sc, st, avant); ctx.tween(sc, poser(), 900); sync(`Oui. ${P.oui}`); ctx.majNav(); }
        else { Q.ko.push(v); sync(P.fx[v]); }
        ctx.memoriser(); const s = root.querySelector("#psch [data-v]:not([disabled])"); if (s) s.focus({ preventScroll: true }); else if (Q.r >= PAL.length) { $("#next").focus({ preventScroll: true }); ctx.voir($("#psmsg"), $("#psfin")); }
      });
      if (Q.r) poserTout(sc, st, poser()); sync("");
    } },
  // un calcul à faire : l'élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode
  calc: {
    html: (st) => {
      const Q = CALC[st.cle];
      return ty(`${st.geste ? `<div class="ps-gestes" role="group" aria-label="Déplacer les boules"><button type="button" class="ps-geste" id="psg">← Le bloc</button><button type="button" class="ps-geste" id="psd">Le bloc →</button><button type="button" class="ps-geste" id="psm">Mélanger les autres</button></div>` : ""}`
        + `<div class="ctl"><label class="saisie"><span>${Q.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${Q.ex}"></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p><div class="apres" id="cap"></div>`);
    },
    init(st) {
      const Q = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 }), sc = scenes[st.scene];
      const inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb");
      const ecrire = (h) => { fb.innerHTML = mef(h); ctx.renderMath(fb); };
      const montre = st.cle === "lire" ? "0,5" : Q.exact ? String(Q.val) : { saut: "3/10", "bac-carres": "52/33", "bac-f": "65/66", "freq-moitie": "63/256", "freq-neuf": "11/1024", "seul-ordre": "1/6", "enigme-fin": "7/15" }[st.cle];
      const fini = (anime) => {
        inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; const L = st.geste ? place(S.ps.b, S.ps.q) : null, geste = L ? { de: L, vers: L, m: 1 } : {};
        if (anime) { poserTout(sc, st, geste); ctx.tween(sc, Q.p, 1100); } else poserTout(sc, st, { ...geste, ...Q.p });
        if (Q.apres) { const z = $("#cap"); z.innerHTML = mef(Q.apres()); ctx.renderMath(z); }
        ctx.majNav();
        if (anime) { $("#next").focus({ preventScroll: true }); ctx.voir(fb, Q.apres ? $("#cap") : fb); }
      };
      if (st.geste) {
        // un bouton qui s’éteint rend le foyer à l’autre
        const G = S.ps, bords = () => { const g = $("#psg"), d = $("#psd"), la = document.activeElement; g.disabled = G.b === 0; d.disabled = G.b === 3; if (la === g && g.disabled) d.focus({ preventScroll: true }); if (la === d && d.disabled) g.focus({ preventScroll: true }); };
        const bouge = (b, k) => { if (b < 0 || b > 3) return; const de = place(G.b, G.q); G.b = b; G.q = k; poserTout(sc, st, { de, vers: place(b, k), m: 0 }); ctx.tween(sc, { m: 1 }, 700); bords(); };
        $("#psg").addEventListener("click", () => bouge(G.b - 1, G.q)); $("#psd").addEventListener("click", () => bouge(G.b + 1, G.q)); $("#psm").addEventListener("click", () => bouge(G.b, (G.q + 1) % 6));
        const L = place(G.b, G.q); if (G.b || G.q) poserTout(sc, st, { de: L, vers: L, m: 1 }); bords();
      }
      if (c.ok) { inp.value = c.val || montre; ecrire(Q.bon); fini(false); }
      inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
      const tester = () => {
        // « F(8) = 7/15. » : on retire ce qui précède « = » et le point final ; « 30 % » vaut 0,3
        const brut = inp.value.replace(/^.*=/, "").replace(/\.\s*$/, "").trim(), pc = /%$/.test(brut), v0 = lireNombre(brut.replace(/\s*%$/, "")), v = pc ? v0 / 100 : v0, tol = Q.exact ? { abs: 1e-9 } : { rel: 0.002 };
        if (!Number.isFinite(v)) { ecrire(`Écris un nombre ou une fraction, par exemple ${Q.ex}.`); return; }
        if (proche(v, Q.val, tol)) { c.ok = true; c.val = inp.value; ctx.memoriser(); ecrire(`Oui. ${Q.bon}`); fini(true); return; }
        const p = Q.pieges.find(([x]) => proche(v, x, tol));
        if (!p && !Q.exact && arrondi(brut, v, pc, Q.val)) ecrire("Presque : c’est un arrondi. Écris la fraction exacte.");
        else {
          c.essais++; ctx.memoriser();
          ecrire(`<b>Pas tout à fait.</b> ${p ? p[1] : Q.sinon}`);
          if (c.essais >= 2 && AUTREMENT_CALC[st.cle]) { const b = document.createElement("button"); b.type = "button"; b.className = "autrement"; b.textContent = "Explique-moi autrement"; b.addEventListener("click", () => { const d = document.createElement("span"); d.className = "fb-autrement"; d.tabIndex = -1; d.innerHTML = `<b>Autrement dit.</b> ${mef(AUTREMENT_CALC[st.cle])}`; b.replaceWith(d); ctx.renderMath(d); ctx.voir(d); d.focus({ preventScroll: true }); }); fb.append(b); }
        }
        ctx.voir(fb);
      };
      ok.addEventListener("click", tester);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
      voir.addEventListener("click", () => { c.ok = c.vu = true; inp.value = montre; ctx.memoriser(); ecrire(Q.bon); fini(true); });
    } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
  // ce que l'élève a tapé et construit : gardé avec ses réponses, sur son appareil
  etat: () => ({ calc: S.calc, ps: S.ps }),
  retablir(o) { neuf(); if (o && o.calc) S.calc = o.calc; if (o && o.ps) S.ps = { ...S.ps, ...o.ps }; },
  reset: neuf,
  plain: (s) => s.replace(/(\d+)\/(\d+)/g, "$1 sur $2").replace(/≥/g, " supérieur ou égal à ").replace(/≤/g, " inférieur ou égal à ").replace(/×/g, " fois ").replace(/ₙ/g, " indice n") };
});
}
