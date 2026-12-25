/* eslint-disable */
// @ts-nocheck
/**
 * « Ce qui fait varier une population » : la leçon SVT (SVT, SM-A), suite de « L'équilibre de Hardy-Weinberg ».
 * Plan : docs/refonte/specs/evolution-populations.md. Scènes : evolution-populations-scenes-{a,b}.js ; nombres et modèles :
 * evolution-populations-outils.js. Les phrases entre « » sont celles des sujets et des corrigés, mot pour mot.
 * L'élève tape sa valeur (`calc`), tire ses gamètes (`tirage`), remet une chaîne en ordre (`ordre`).
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./evolution-populations-autrement";
import { lireNombre, proche } from "./exercices/nombre";
import { P0, PETITE, NGEN, RECESSIF, ILE, MUT, TRI, PING, LUANGWA, ADDO, AILES, SOURIS, fr, outilsEp } from "./evolution-populations-outils.js";
import { scenesA } from "./evolution-populations-scenes-a";
import { scenesB } from "./evolution-populations-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
const { scenes, S, $ } = ctx;
const O = outilsEp(ctx), { ty } = O;

const FIN = [
  ["La mutation crée un allèle nouveau, au hasard.", "Seule, elle est très lente."],
  ["La sélection naturelle est un tri.", "Survivre, se reproduire, transmettre : dans ce milieu-là."],
  ["La dérive génétique est un tirage au sort.", "Forte quand la population est petite."],
  ["La migration apporte des allèles.", "Elle rapproche l’île du continent."],
  ["Même espèce : des petits, et des petits fertiles.", "Se ressembler ne suffit pas."],
];
const MOUCHES = ["Les individus à ailes vestigiales sont incapables de voler pour atteindre la nourriture", "La mort des individus à ailes vestigiales", "Diminution de la capacité de reproduction de ces individus et par conséquent la diminution de la transmission de l’allèle \" ailes vestigiales \"", "Diminution de la fréquence du phénotype \"ailes vestigiales\""];
const CHAINES = {
  clairs: { vide: 2, M: ["sur un tronc noirci, le papillon clair se voit", "les oiseaux en mangent davantage", "les clairs laissent moins de descendants", "l’allèle « clair » est moins transmis", "sa fréquence diminue"] },
  // des mots courts dans les cases : au téléphone, la scène rétrécit ; les mots du corrigé sont dans le panneau
  elephants: { M: ["création du parc", "fin du braconnage", "avec défenses : plus de petits", "sans défenses : plus rares"] },
  mouches: { M: ["n’atteignent pas la nourriture", "meurent", "transmettent moins leur allèle", "leur phénotype devient plus rare"] },
};

/* ---------- les énoncés, mot pour mot ---------- */
const enonce = (t, d, ouvert) => ty(`<details class="detail ep-enonce"${ouvert ? " open" : ""}><summary>${t}</summary>${d}</details>`);
const cite = (...L) => ty(`<blockquote class="ep-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`);
const volet = (t, d) => ty(`<details class="detail"><summary>${t}</summary>${d}</details>`);
const E23 = "<p>« De ce fait les éléphants qui possèdent des défenses se nourrissent mieux et ont plus de chance de se reproduire. »</p><p>« Au début du 20ème siècle, le commerce d’ivoire était à l’origine d’un massacre de grands nombres d’éléphants qui sont tués pour l’ivoire de leurs défenses. Pour protéger cette espèce, la Zambie a pris en 1989 des mesures : interdiction du commerce de l’ivoire, création d’un parc naturel au sud Luangwa et mobilisation de patrouilles anti-braconnage. »</p>";
const E22N = "<p>« Dans une enceinte d’élevage de drosophiles (document 2), on place une source suspendue de nourriture, puis on met une population composée de 20% d’individus aux ailes longues (phénotype sauvage) et 80% d’individus aux ailes vestigiales, c’est-à-dire de très petite taille (phénotype mutant). »</p>";

const T_SMA23 = "SM-A, 2023 rattrapage", T_SMA22 = "SM-A, 2022 rattrapage", T_SVT22 = "SVT, 2022 normale";
const ETUDE = "population d’étude, tracés calculés";
const GE = (jeu, ti, su, o) => ({ jeu, a: 0, b: 0, val: 0, ti, su, ...o });
const TB = (T) => ({ T, rev: 0, nu: 0 });

const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
const GARDE = "Pari noté. Garde-le : la leçon le tranche plus loin.";

const BEATS = [
  { name: "Un atoll sans couleurs", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Rappel" }, { name: "D’où vient un allèle nouveau ?", court: "Allèle" },
  { name: "Des papillons et des oiseaux", court: "Papillons" }, { name: "Vingt individus seulement", court: "Vingt" }, { name: "Peu de survivants", court: "Rescapés" },
  { name: "Des voyageurs", court: "Voyageurs" }, { name: "Une ou deux espèces ?", court: "Espèce" }, { name: "Au bac", court: "Au bac" }, { name: "Bilan", court: "Bilan" },
];

const [L69, L89, L93] = LUANGWA.sans;
const brunes = SOURIS.tot.map((t, i) => t - SOURIS.jaune[i]);

const STEPS = [
/* ===== 0. l'énigme ===== */
{ cle: "enigme", beat: 0, scene: "table", set: TB("enigme"), sujet: "les malades de Pingelap",
  text: ["À Pingelap, un atoll du Pacifique, beaucoup de gens ne voient aucune couleur. La maladie est héréditaire et récessive.", `Vers ${PING.an}, un typhon n’y a laissé qu’une vingtaine de survivants.`, { t: "Pourquoi tant de malades aujourd’hui ?", fort: true }],
  pari: { tranche: "atoll", ...BET([["Le typhon a créé la maladie", GARDE], ["La maladie aidait à survivre", GARDE], ["Le hasard a choisi les survivants", GARDE, 1]]) } },

/* ===== 1. ce qu'il faut savoir ===== */
{ cle: "savoir", beat: 1, scene: "generations", set: GE("plat", "Une très grande population", "population d’étude"), sujet: "f(B) à l’équilibre",
  text: ["Avant de répondre, un rappel de la leçon précédente.", `Une très grande population, des unions au hasard. Ni mutation, ni migration, ni sélection. f(B) = ${fr(P0)}.`, { t: "Que vaut f(B) dix générations plus tard ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { a: 1 }, d: 1800 }], ...VF([
    ["la même valeur : aucun facteur n’agit", true, "Oui : c’est l’équilibre de Hardy-Weinberg. Les fréquences restent les mêmes, de génération en génération."],
    ["une valeur plus haute : B est dominant", false, "Tu as pris « dominant » pour « gagnant ». Dominant dit seulement ce qu’on voit chez un B//b.", "Un B//b transmet-il B plus souvent que b ?"],
    ["une valeur plus proche de 0,5 : B et b s’égalisent", false, "Tu as cru que les deux allèles s’équilibrent à parts égales. Rien ne pousse f(B) vers 0,5.", "Qu’est-ce qui ferait gagner des copies à b ?"]]),
    apres: { html: "Aucune population réelle ne remplit toutes ces conditions. <b>Quatre facteurs font changer f(B) :</b> la [[mutation]], la [[selection-naturelle|sélection naturelle]], la [[derive-genetique|dérive génétique]], la [[migration]]." } } },

/* ===== 2. un allèle nouveau ===== */
{ cle: "velours", beat: 2, scene: "urne", set: { jeu: "boites", tire: -1, col: 0, ori: 0, al: 0, ti: "Le velours des Lederberg", su: "schéma" }, sujet: "l’origine des résistants",
  text: ["1952 : Esther et Joshua Lederberg pressent un velours sur une boîte de colonies de bactéries. Il sert ensuite de tampon pour d’autres boîtes.", "Dans ces copies, un antibiotique tue presque tout. Quelques colonies survivent.", { t: "Où sont-elles, d’une copie à l’autre ?", fort: true }],
  pari: { reveal: [{ p: { col: 1 }, d: 2400 }, { p: { ori: 1 }, d: 700 }], ...BET([
    ["Chaque fois à une autre place", "Ce serait le cas si l’antibiotique créait la résistance. Or les colonies survivent aux mêmes places."],
    ["Aux mêmes places partout", "Bien vu : ce sont chaque fois les mêmes colonies de départ.", 1],
    ["Sur une seule des trois copies", "Le velours porte les mêmes colonies sur chaque boîte. Elles survivent donc sur toutes."]]),
    apres: { html: "Ces colonies résistaient <b>avant</b> l’antibiotique. Leur allèle vient d’une [[mutation]], au hasard. <b>La mutation ne vise pas, mais elle fournit ce que la sélection trie.</b>" } } },
{ cle: "seule", beat: 2, scene: "table", set: TB("seule"), sujet: "la vitesse de la mutation seule",
  text: ["Population d’étude : à chaque génération, un allèle B sur 100 000 devient b. Rien d’autre n’agit.", { t: "Combien de générations pour que f(B) soit divisée par deux ?", fort: true }],
  pari: { fixe: true, reveal: [{ p: { rev: 1 }, d: 900 }], ...BET([
    ["environ 100", "En 100 générations, B perd un millième de sa fréquence. C’est bien plus lent."],
    ["environ 1 000", "En 1 000 générations, B perd un centième de sa fréquence. C’est bien plus lent."],
    ["environ 70 000", "Oui, c’est aussi lent que cela.", 1]]),
    apres: { html: "<b>Seule, la mutation ne change presque rien.</b> Il faut un autre facteur pour qu’un allèle nouveau devienne fréquent." } } },

/* ===== 3. le tri ===== */
{ cle: "phalene", beat: 3, scene: "table", set: TB("phalene"), sujet: "le tri dépend du milieu",
  text: ["Une même espèce de papillon a des individus clairs et des individus sombres. Près de Birmingham, la suie a noirci les troncs : les oiseaux y mangent surtout les clairs.", "Dans le Dorset, loin des usines, les troncs sont restés clairs.", { t: "Lesquels y sont le plus mangés ?", fort: true }],
  pari: { reveal: [{ p: { rev: 1 }, d: 900 }], ...BET([
    ["les clairs", "Sur un tronc clair, un papillon clair se voit mal. C’est l’inverse de Birmingham."],
    ["les deux autant", "Sur un tronc clair, les deux ne se voient pas aussi bien l’un que l’autre."],
    ["les sombres", "Oui : sur un tronc clair, c’est le sombre qu’on voit.", 1]]),
    apres: { html: "<b>Aucune couleur n’est bonne en soi : le milieu décide de ce qui avantage.</b> L’expérience est celle de Kettlewell, sur la [[phalene|phalène du bouleau]]." } } },
{ cle: "chaine", beat: 3, scene: "chaine", set: { jeu: "clairs", n: 5, plein: 0, ti: "Près de Birmingham", su: "la chaîne des papillons clairs" }, sujet: "le maillon « reproduction »",
  text: ["Près de Birmingham, l’allèle « clair » devient plus rare.", { t: "Quel maillon manque à cette chaîne ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { plein: 1 }, d: 800 }], ...VF([
    ["Les clairs laissent moins de descendants", true, "Oui : un papillon mangé ne se reproduit plus. Ses allèles ne passent pas à la génération suivante."],
    ["Les clairs foncent pour se cacher", false, "Tu as cru que l’individu s’adapte. Un papillon garde toute sa vie la couleur de ses allèles.", "Un papillon peut-il choisir sa couleur ?"],
    ["L’allèle « clair » devient « sombre »", false, "Tu as cru que le milieu transforme les allèles. La mutation ne vise pas, et elle est rare.", "Repense au velours : le milieu crée-t-il l’allèle utile ?"]]),
    apres: { html: "Avantage → survie → reproduction → transmission → fréquence : c’est la [[selection-naturelle|sélection naturelle]]. <b>Écris une chaîne par phénotype.</b> Ici, la sélection est négative pour les clairs, et positive pour les sombres." } } },
{ cle: "reproducteurs", beat: 3, scene: "table", set: TB("tri"), ctl: "calc", needLabel: "Calcule d’abord", sujet: "f(b) chez les reproducteurs",
  text: ["Le tri se fait sur les phénotypes. Regardons les allèles.", `Avant le tri, f(b) = ${fr(TRI.avant)}. Les b//b ne se reproduisent pas.`, { t: "Calcule f(b) chez les reproducteurs.", fort: true }] },
{ cle: "recessif", beat: 3, scene: "generations", set: GE("recessif", "Le même tri à chaque génération", ETUDE), sujet: "un allèle récessif défavorable",
  text: ["On recommence à chaque génération : aucun b//b ne se reproduit.", { t: `Au départ, f(b) = ${fr(RECESSIF[0])}. Et dix générations plus tard ?`, fort: true }],
  pari: { fixe: true, reveal: [{ p: { a: 1 }, d: 2600 }, { p: { val: 1 }, d: 500 }], ...BET([
    ["0", "Il en reste, bien cachés : f(b) vaut encore environ 0,08."],
    ["environ 0,08", "Bien vu : b recule, mais il ne disparaît pas.", 1],
    ["environ 0,3", "Le tri agit bien sur les allèles : f(b) descend à environ 0,08."]]),
    apres: { html: "La courbe ralentit. <b>La sélection ne trie pas les porteurs B//b : leur phénotype est normal.</b> Plus b est rare, plus il se cache chez eux." } } },

/* ===== 4. la dérive ===== */
{ cle: "derive", beat: 4, scene: "generations", set: GE("derive", `${PETITE} individus`, ETUDE), sujet: "une petite population sans avantage",
  text: [`Vingt individus seulement. Aucun phénotype n’est avantagé. Ni mutation, ni migration. f(B) = ${fr(P0)}.`, { t: "Que fait f(B) en dix générations ?", fort: true }],
  pari: { reveal: [{ p: { a: 1 }, d: 2200 }, { p: { b: 1 }, d: 2200, w: 500 }], ...BET([
    ["Elle reste à 0,7", "Dans une très grande population, elle bougerait à peine. Ici, elle bouge beaucoup, et sans raison visible."],
    ["Elle monte peu à peu", "Elle peut monter, mais aussi descendre : regarde les cinq tracés."],
    ["Elle varie au hasard", "Oui : cinq populations, cinq histoires.", 1]]),
    apres: { html: "Chaque tracé est une population de vingt individus. Le hasard choisit quels gamètes passent à la génération suivante. C’est la [[derive-genetique|dérive génétique]]." } } },
{ cle: "tirage", beat: 4, scene: "urne", set: { jeu: "gam", tire: -1, col: 0, ori: 0, al: 0, ti: "L’urne des gamètes", su: "" }, ctl: "tirage", needLabel: "Tire tes cinq générations", sujet: "tirer des gamètes au hasard",
  text: ["À toi d’être le hasard. L’urne montre les gamètes possibles. Un gamète tiré est remis dans l’urne.", "Dix gamètes font cinq individus : la génération suivante. L’urne prend alors leur fréquence.", { t: "Tire cinq générations.", fort: true }] },
{ cle: "taille", beat: 4, scene: "generations", set: GE("taille", "Deux tailles de population", ETUDE), sujet: "la dérive et l’effectif",
  text: ["À gauche, les cinq populations de vingt individus.", `À droite, on lance cinq populations de 1 000 individus. Aucun phénotype n’est avantagé.`, { t: "Où seront-elles à la dixième génération ?", fort: true }],
  pari: { reveal: [{ p: { a: 1, b: 1 }, d: 2600 }], ...BET([
    ["toutes à 0,7 exactement", "Presque : elles bougent un peu, elles aussi."],
    ["toutes entre 0,6 et 0,8", "Oui : elles bougent, mais peu.", 1],
    ["aussi dispersées qu’à gauche", "Avec beaucoup de gamètes tirés, les écarts se compensent."]]),
    apres: { html: "<b>Plus la population est petite, plus la dérive est forte.</b> Dans une grande population, elle existe encore, mais elle se voit à peine." } } },
{ cle: "fixation", beat: 4, scene: "generations", tag: T_SMA22, set: GE("fixation", "Cent générations", `${PETITE} individus, tracés calculés`), sujet: "la dérive et la variabilité",
  text: ["Les cinq populations de vingt individus, suivies cent générations : dans chacune, f(B) finit à 0 ou à 1.", { t: "« Dans le cas de dérive génétique, et au cours du temps, le pool génique de la population devient : »", fort: true }],
  pari: { label: "Réponds", fixe: true, ...VF([
    ["de plus en plus petit, ce qui réduit la variabilité génétique", true, "Oui : à 0 ou à 1, un des deux allèles est perdu. Il y a moins d’allèles, donc moins de variété."],
    ["de plus en plus grand, ce qui augmente la variabilité génétique", false, "Tu as cru que le hasard crée des allèles. Un tirage ne crée rien : il peut seulement perdre.", "À 0 ou à 1, combien d’allèles reste-t-il ?"],
    ["de plus en plus petit, ce qui augmente la variabilité génétique", false, "Le début est juste. Mais moins d’allèles différents, c’est moins de variété.", "Avec moins d’allèles, les individus sont-ils plus variés ?"],
    ["de plus en plus grand, ce qui réduit la variabilité génétique", false, "La fin est juste. Mais le pool génique perd des allèles : il n’en gagne pas.", "Que devient le nombre d’allèles différents ?"]]),
    apres: { html: "Un allèle perdu ne revient pas tout seul. Il faut une mutation, ou un migrant qui le rapporte. Le [[pool-genique|pool génique]], c’est l’ensemble des allèles de la population." } } },

/* ===== 5. le goulot, et l'énigme ===== */
{ cle: "rappel", beat: 5, scene: "table", set: TB("moustiques"), sujet: "sélection, et non adaptation de l’individu",
  text: ["Une pause. Chaque année, on répand le même insecticide.", { t: "Pourquoi les moustiques survivent-ils, la troisième année ?", fort: true }],
  verifie: { ...VF([
    ["Des résistants existaient et ont eu plus de petits", true, "Oui : une mutation, au hasard, avant le produit. Puis un tri, génération après génération."],
    ["Les moustiques se sont habitués au produit", false, "Tu as cru que l’individu s’adapte. Ceux de la première année sont morts : ce sont d’autres moustiques.", "Les survivants de la troisième année étaient-ils nés la première ?"],
    ["Le produit a créé l’allèle de résistance", false, "Tu as cru que le milieu crée l’allèle utile. Il ne fait que trier ce qui existe déjà.", "Sur les boîtes des Lederberg, quand la résistance est-elle apparue ?"]]),
    apres: { html: "Ici, un seul sens, et une raison dans le milieu : c’est la sélection. La dérive n’a ni l’un ni l’autre." } } },
{ cle: "goulot", beat: 5, scene: "barres", set: { ap: 0, ti: "Six allèles d’un même gène", su: "fréquences, population d’étude" }, sujet: "la diversité après une catastrophe",
  text: ["Une population de 20 000 individus. Une catastrophe laisse vingt survivants, pris au hasard.", "Bien plus tard, la population compte de nouveau 20 000 individus.", { t: "Que sont devenus ses six allèles ?", fort: true }],
  pari: { reveal: [{ p: { ap: 1 }, d: 1100 }], ...BET([
    ["Les six sont revenus avec l’effectif", "L’effectif est revenu, pas les allèles. Personne ne pouvait les transmettre."],
    ["Les allèles perdus manquent toujours", "Oui : on ne transmet que ce qu’on porte.", 1],
    ["De nouveaux ont remplacé les perdus", "La mutation est bien trop lente pour cela."]]),
    apres: { html: "C’est un [[goulot|goulot d’étranglement]], un cas de dérive génétique. <b>L’effectif revient, la diversité non.</b>" } } },
{ cle: "pingelap", beat: 5, scene: "urne", set: { jeu: "pop", tire: -1, col: 0, ori: 0, al: 0, ti: "Vingt survivants", su: "un seul porteur : l’hypothèse des chercheurs" }, ctl: "calc", etats: [{ p: { al: 1 } }], needLabel: "Calcule d’abord", sujet: "la fréquence d’un allèle porté une fois",
  text: ["Retour à Pingelap. Appelons m l’allèle de la maladie, et M l’allèle normal.", "Supposons qu’un seul des vingt survivants porte m. Il est M//m, donc sain.", { t: "Calcule f(m) chez les survivants.", fort: true }] },
{ cle: "atoll", beat: 5, scene: "generations", set: GE("atoll", "À Pingelap, après le typhon", "une trajectoire possible, calculée pour 20 individus"), sujet: "la réponse à l’énigme",
  text: ["À l’équilibre, f(m) = 1/40 donnerait (1/40)² : 1 malade sur 1 600. Or il y en a entre 5 et 10 sur 100.", "Pendant les premières générations, les habitants étaient encore peu nombreux.", { t: "Qu’a-t-il pu se passer ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { a: 1 }, d: 2600 }, { p: { val: 1 }, d: 600 }], ...VF([
    ["La dérive a fait monter l’allèle", true, "Oui : dans une petite population, un allèle peut monter sans aucun avantage."],
    ["Le typhon l’a fait muter chez d’autres", false, "Tu as cru qu’un événement crée l’allèle. Une mutation est rare, et elle ne dépend pas d’un typhon.", "Un typhon change-t-il l’ADN des gens ?"],
    ["Les malades ont eu plus d’enfants", false, "Tu as cherché un avantage. Voir mal n’aide ni à survivre ni à se reproduire.", "Quel avantage donnerait cette maladie ?"]]),
    apres: { html: `<p><b>Voilà ta réponse à l’énigme : le hasard, deux fois.</b> Il a choisi les survivants, puis il a pu faire monter l’allèle. Le plus souvent, un allèle aussi rare se perd.</p>${volet("Ce qu’on ne sait pas", "<p>Le trajet exact de la fréquence : la courbe est un calcul, pas une mesure. Les chercheurs pensent qu’un seul survivant, le chef de l’île, portait m.</p><p>Ses descendants se sont unis entre eux. Cela aussi augmente le nombre de malades, sans changer f(m).</p>")}` } } },

/* ===== 6. la migration ===== */
{ cle: "migration", beat: 6, scene: "generations", set: GE("ile", "Une île et son continent", ETUDE), sujet: "une migration à sens unique",
  text: [`Sur l’île, f(B) = ${fr(ILE.p0)}. Sur le continent, très peuplé, f(B) = ${fr(ILE.pc)}.`, "À chaque génération, 1 habitant de l’île sur 10 vient du continent. Personne ne repart.", { t: "À la longue, de quelle valeur l’île s’approche-t-elle ?", fort: true }],
  pari: { fixe: true, reveal: [{ p: { a: 1 }, d: 2800 }], ...BET([
    [fr(ILE.p0), "Chaque arrivée apporte surtout des B. L’île ne peut pas rester là."],
    [fr((ILE.p0 + ILE.pc) / 2), "La moyenne se ferait entre deux populations de même taille qui échangent autant. Ici, le continent ne change pas."],
    [fr(ILE.pc), "Oui : le continent ne bouge pas, donc c’est l’île qui le rejoint.", 1]]),
    apres: { html: `<p>À la génération suivante, 9 habitants sur 10 sont de l’île, et 1 sur 10 vient du continent : 0,9 × ${fr(ILE.p0)} + 0,1 × ${fr(ILE.pc)} = ${fr(ILE.L[1])}. Au bac, c’est une « migration unidirectionnelle », dans le « modèle insulaire ».</p>${volet("L’item du bac (SM-A 2022 R, II-3)", "<p>La réponse du corrigé est b : « un changement de la structure génétique de la population \"île\" (de petit effectif) ».</p><p>La suggestion c parle de « fréquences alléliques homogènes » entre les deux. Le corrigé ne la retient pas. Coche ce que la migration fait à coup sûr : elle change l’île.</p>")}` } } },
{ cle: "fondateurs", beat: 6, scene: "table", tag: T_SMA22, set: TB("fondateurs"), sujet: "l’effet fondateur",
  text: ["Huit oiseaux, poussés par une tempête, arrivent sur une île vide. Eux seuls la peupleront.", { t: "« L’effet fondateur est un phénomène de : »", fort: true }],
  pari: { label: "Réponds", fixe: true, ...VF([
    ["migration qui conduit à la formation d’une nouvelle population à partir d’un petit groupe de migrants", false, "Il y a un voyage, c’est vrai. Mais ce qui change les fréquences, c’est le hasard de qui est parti.", "Pourquoi f(b) a-t-elle changé : à cause du voyage, ou du petit nombre ?"],
    ["migration qui conduit à la formation d’une nouvelle population à partir d’un grand groupe de migrants", false, "Un grand groupe emporterait presque les mêmes fréquences que le continent.", "Un grand groupe serait-il très différent du continent ?"],
    ["dérive génétique qui conduit à la formation d’une nouvelle population à partir d’un petit groupe de migrants", true, "Oui : huit oiseaux, c’est un petit tirage. Il ne ressemble pas forcément au continent."],
    ["dérive génétique qui conduit à la formation d’une nouvelle population à partir d’un grand groupe de migrants", false, "Le mot est juste. Mais la dérive est forte quand le groupe est petit.", "Quand la dérive est-elle forte ?"]]),
    apres: { html: "L’[[effet-fondateur|effet fondateur]] et le goulot d’étranglement sont deux cas de dérive. <b>Peu d’individus, donc un tirage au sort.</b>" } } },
{ cle: "distinguer", beat: 6, scene: "generations", set: GE("deux", "Deux groupes de trois îles", ETUDE), sujet: "dérive ou sélection",
  text: ["Dans chaque cadre, trois îles sans échange entre elles. Même départ, même climat.", { t: "Où la dérive suffit-elle à expliquer les tracés ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { val: 1 }, d: 600 }], ...VF([
    ["à droite", true, "Oui : trois îles, trois histoires différentes. Rien de commun ne les pousse."],
    ["à gauche", false, "Trois îles montent ensemble, presque du même pas. Le hasard seul ne le ferait presque jamais.", "Le hasard donnerait-il trois tracés presque pareils ?"],
    ["dans les deux", false, "Tu as vu que f(B) change partout. Compare le sens des tracés, dans chaque cadre.", "Dans quel cadre les trois tracés se ressemblent-ils ?"]]),
    apres: { html: "<p>À gauche, une raison commune fait monter B dans les trois îles : une sélection.</p>" + volet("Quatre questions pour nommer le facteur", "<ol class=\"ep-ol\"><li>Un allèle apparaît ? Mutation.</li><li>Des individus arrivent ? Migration.</li><li>Un phénotype est avantagé, et le milieu dit pourquoi ? Sélection naturelle.</li><li>Très peu d’individus, et aucun avantage ? Dérive génétique.</li></ol>").replace("<details", "<details open") } } },

/* ===== 7. l'espèce ===== */
{ cle: "espece", beat: 7, scene: "table", set: TB("mulet"), sujet: "le critère décisif de l’espèce",
  text: ["Une jument et un âne donnent un mulet. Le cheval et l’âne sont-ils de la même espèce ?", { t: "Que faut-il savoir du mulet pour trancher ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rev: 1 }, d: 800 }], ...VF([
    ["s’il peut avoir des petits", true, "Oui. Et il est presque toujours stérile : le cheval et l’âne sont deux espèces."],
    ["s’il ressemble à ses parents", false, "Se ressembler ne suffit pas : deux espèces voisines peuvent être très semblables.", "Deux animaux semblables sont-ils toujours de la même espèce ?"],
    ["s’il vit au même endroit qu’eux", false, "Vivre ensemble ne suffit pas : des espèces différentes partagent le même pré.", "Une vache et un cheval vivent dans le même pré. Et alors ?"]]),
    apres: { html: "Plusieurs critères aident : la forme (critère morphologique), le milieu de vie (écologique), le fonctionnement du corps (physiologique). <b>Le plus important est l’[[interfecondite|interfécondité]] : avoir des petits, eux-mêmes fertiles.</b>" } } },
{ cle: "definition", beat: 7, scene: "table", tag: T_SMA22, set: TB("item"), sujet: "définir l’espèce",
  text: ["Une proposition du bac : « La population est formée par tous les individus capables de se reproduire entre eux pour donner une descendance fertile. »", "Le corrigé répond : faux.", { t: "Quel changement la rend juste ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rev: 1 }, d: 800 }], ...VF([
    ["« population » devient « espèce »", true, "Oui : c’est la définition de l’espèce. Une population est plus petite : elle vit dans un lieu. Le corrigé dit seulement « Faux » ; la raison est la nôtre."],
    ["« fertile » devient « stérile »", false, "Une descendance stérile, c’est le cas du mulet : deux espèces, et pas une population.", "Les escargots d’une vallée ont-ils des petits stériles ?"],
    ["« tous » devient « certains »", false, "« Certains » ne dit pas lesquels. Il faut nommer le bon groupe.", "« Tous les individus », partout sur Terre : quel groupe est-ce ?"]]),
    apres: { html: "À savoir écrire : <b>une [[espece|espèce]] est l’ensemble des individus qui peuvent se reproduire entre eux et donner une descendance fertile.</b>" } } },

/* ===== 8. au bac ===== */
{ cle: "bac-decrire", beat: 8, scene: "table", tag: T_SMA23, set: TB("luangwa"), sujet: "décrire un tableau",
  text: ["Premier geste : lis le verbe. « Décrivez l’évolution du nombre d’individus et le pourcentage des femelles sans défense dans cette population. »", { t: "Quelle phrase décrit bien le pourcentage ?", fort: true }], html: () => enonce("L’énoncé (exercice 3, question 1-a)", E23),
  pari: { label: "Réponds", ...VF([
    [`Il monte de ${L69} % à ${L89} % de 1969 à 1989, puis baisse à ${L93} % en 1993`, true, "Oui : le sens, les dates, les valeurs. Et les deux périodes."],
    [`Il monte de ${L69} % à ${L89} % de 1969 à 1989, car les chasseurs visent les défenses`, false, "« Car » : c’est déjà une explication. Elle vient à la question suivante. Et il manque 1993.", "Cette phrase dit-elle ce qu’on voit, ou pourquoi ?"],
    [`Il monte de ${L69} % à ${L93} % entre 1969 et 1993, sans rien d’autre à dire`, false, "Tu as sauté 1989. Entre 1989 et 1993, le pourcentage baisse.", "Lis les trois dates : le sens est-il toujours le même ?"]]),
    apres: { html: `Le corrigé (0,25 pt par ligne) :${cite("« De 1969 à 1989 : le nombre d’éléphants dans la population a diminué de 35000 à 2500 et le pourcentage des femelles sans défenses a augmenté de 10 à 38. »", "« De 1989 à 1993 : le nombre d’éléphants dans la population a augmenté de 2500 à 6000 et le pourcentage des femelles sans défenses a diminué de 38 à 29 »")}` } } },
{ cle: "bac-chaine", beat: 8, scene: "chaine", tag: T_SMA23, set: { jeu: "elephants", n: 2, plein: 0, ti: "Après la création du parc", su: "" }, sujet: "expliquer par une chaîne",
  text: [`Question 1-b : « Expliquez ». Après 1989, la chasse s’arrête. Le pourcentage de femelles sans défenses baisse de ${L89} à ${L93}.`, { t: "Si les défenses n’apportaient aucun avantage, que ferait-il ?", fort: true }], html: () => enonce("L’énoncé (exercice 3, question 1-b)", `${E23}<p>« Expliquez l’évolution du pourcentage des femelles sans défense dans la population après la création du parc puis déduisez le facteur responsable de cette évolution. (1pt) »</p>`),
  pari: { label: "Réponds", reveal: [{ p: { n: 4 }, d: 1800 }], ...VF([
    ["il resterait à peu près stable", true, "Oui : sans tri, la fréquence bouge peu. S’il baisse, c’est que les défenses avantagent."],
    ["il continuerait de monter", false, "Il montait à cause de la chasse. La chasse est finie.", "Qu’est-ce qui le faisait monter avant 1989 ?"],
    ["il redescendrait quand même", false, "Sans avantage, rien ne ramène la fréquence en arrière.", "Quelle force la ferait redescendre ?"]]),
    apres: { html: "<p>Le sujet donne l’avantage : la nourriture et la reproduction. <b>N’oublie jamais le maillon « reproduction ».</b></p><p>Le facteur, chez le corrigé : « la sélection naturelle ».</p>" + volet("La chaîne, dans les mots du corrigé", cite("« Création du parc → arrêt de braconnage des éléphants avec défenses → avantage pour la nutrition et la reproduction sexuée → augmentation du nombre des individus avec défenses et diminution des individus sans défenses »")) } } },
{ cle: "bac-addo", beat: 8, scene: "table", tag: T_SMA23, set: TB("addo"), sujet: "nommer le facteur et le prouver",
  text: ["Une autre population, protégée elle aussi. Mais ici, le pourcentage de femelles sans défenses monte.", { t: "Quel facteur, et quelle donnée le montre ?", fort: true }], html: () => enonce("L’énoncé (exercice 3, donnée 2)", `<p>« En Afrique du Sud, dans la région Addo ; entre 1919 et 1920 la chasse intensive a réduit la population d’éléphants à 11 individus dont la moitié sans défenses. La création d’un parc naturel en 1931 a permis la protection de cette population et l’augmentation du nombre d’éléphants à 400 individus en 2015. »</p><p>« 4. En vous basant sur les données de l’exercice, expliquez l’évolution de la structure génétique de la population du parc Addo. (1.25 pt) »</p>`),
  pari: { label: "Réponds", ...VF([
    ["la dérive : très peu d’individus en 1920", true, "Oui : 11 individus seulement, donc un tirage au sort. Et le caractère qui monte n’est pas avantagé."],
    ["la sélection : un pourcentage qui monte depuis 1920", false, "Un pourcentage qui monte ne nomme aucun facteur. Ici, la chasse est finie, et ce sont les défenses qui avantagent.", "La sélection favoriserait-elle les femelles sans défenses, une fois protégées ?"],
    ["le parc : un effectif qui remonte depuis 1920", false, "Le parc est un événement, pas un facteur de variation. Il y en a quatre à connaître.", "Le parc est-il un des quatre facteurs ?"]]),
    apres: { html: `Le corrigé :${cite("« Taille réduite de la population d’éléphants lors de la création du parc → l’échantillonnage aléatoire des gamètes lors de la reproduction sexuée a permis l’augmentation de l’effectif des individus sans défenses dans la population → augmentation de la fréquence de l’allèle « d » responsable du phénotype « sans défenses » et diminution de la fréquence de l’allèle « D » responsable du phénotype « avec défenses ». (1 pt) »", "« C’est la dérive génétique favorisée par l’effet du goulot d’étranglement. (0.25 pt) »")}` } } },
{ cle: "seul-decrire", beat: 8, scene: "generations", tag: T_SVT22, set: GE("ailes", "Des drosophiles en élevage", "document 3 du sujet"), sujet: "décrire une courbe",
  text: ["À toi seul. « Décrivez l’évolution de la fréquence du phénotype « ailes vestigiales » au fil des générations (document 3). »", { t: "Quelle phrase écris-tu ?", fort: true }], html: () => enonce("L’énoncé (exercice 2, donnée 2)", E22N),
  pari: { label: "Réponds", ...VF([
    ["Elle diminue, de 0,8 au départ à 0,1 à la 50ᵉ génération", true, "Oui : le sens, deux valeurs lues, deux générations."],
    ["Elle diminue de 0,8 à 0,1, car ces mouches ne peuvent pas voler", false, "« Car » : tu expliques déjà. Cela vient à la question suivante.", "Est-ce ce que montre la courbe, ou sa cause ?"],
    ["Elle diminue vite avant la 10ᵉ génération, puis de plus en plus lentement", false, "Le sens est juste, mais il manque les valeurs. Lis-les sur l’axe.", "Quels nombres peux-tu lire sur l’axe ?"]]),
    apres: { html: `Le corrigé (0,25 pt) :${cite("« On observe que la fréquence du phénotype ailes vestigiales diminue au fil des générations. Elle passe de 0,8 (la 1ère génération) à 0,1 (la 50ème génération) »")}` } } },
{ cle: "seul-chaine", beat: 8, scene: "chaine", tag: T_SVT22, set: { jeu: "mouches", n: 0, plein: 0, ti: "Les mouches à ailes courtes", su: "" }, ctl: "ordre", needLabel: "Termine la chaîne", sujet: "remettre une chaîne en ordre",
  text: ["La nourriture pend en hauteur. Des ailes vestigiales sont trop petites pour voler.", { t: "Construis la chaîne du corrigé, maillon par maillon.", fort: true }] },
{ cle: "seul-synthese", beat: 8, scene: "table", tag: "SM-A, 2026 normale", set: TB("palu"), sujet: "deux sélections opposées",
  text: ["La drépanocytose abrège la vie des HbS//HbS : sélection négative sur HbS. Le paludisme est une infection mortelle ; voici qui il touche.", { t: "Quelle sélection le paludisme exerce-t-il ?", fort: true }], html: () => enonce("La question 5 (exercice 3)", "<p>« 5. En vous basant sur les données précédentes, montrez l’effet de la mutation et de la sélection naturelle exercé par la drépanocytose et le paludisme sur la structure génétique des populations de l’Afrique. (1.5 pt) »</p>"),
  pari: { label: "Réponds", ...VF([
    ["positive sur HbS, négative sur HbA", true, "Oui : les porteurs de HbS sont moins infectés, donc avantagés par rapport aux HbA//HbA."],
    ["positive sur HbA, négative sur HbS", false, "C’est l’inverse. Les HbA//HbA sont les plus infectés : 15 %.", "Quel génotype le paludisme touche-t-il le plus ?"],
    ["négative sur HbS et sur HbA", false, "Tu as vu que tous sont touchés. Mais pas autant : compare les taux.", "Avec HbS, le taux d’infection monte-t-il ou baisse-t-il ?"]]),
    apres: { html: `Le corrigé :${cite("« La mutation ponctuelle a augmenté la diversité génétique dans la population par l’apparition d’un nouvel allèle HbS. (0.5pt) »", "« La drépanocytose : exerce une sélection naturelle négative sur les individus portant l’allèle HbS, ce qui diminue la diversité génétique au sein de la population (0.25 pt) »", "« Le paludisme : exerce une sélection naturelle positive sur les individus portant l’allèle HbS et une sélection naturelle négative sur les individus portant l’allèle HbA (0.25 x 2 pt) »", "« L’effet combiné de ces facteurs maintient la diversité génétique au sein des populations de l’Afrique (0.25 pt) »")}<p>Notre explication : les HbA//HbS échappent mieux aux deux maladies. Voilà pourquoi ils étaient plus nombreux que prévu, dans la leçon précédente.</p>` } } },
{ cle: "bac-redige", beat: 8, scene: "table", tag: "SVT, 2022 rattrapage", set: TB("souris"), sujet: "expliquer et déduire, par écrit",
  text: [`Un grenier sombre, des souris brunes et des souris jaune pâle. Les brunes : ${SOURIS.tot[0]} − ${SOURIS.jaune[0]} = ${brunes[0]}, puis ${brunes[1]}.`, { t: "Rédige ta réponse à la question 5.", fort: true }],
  html: () => enonce("L’énoncé (exercice 3, question 5)", "<p>« […] après avoir fermé le grenier sombre de façon à interdire l’accès aux chats de la ferme, il étudia l’évolution des deux phénotypes (jaune pâle et brun) parmi les souris. »</p><p>« En début janvier 1963, il pratiqua une ouverture dans l’un des murs du grenier afin que les chats puissent entrer. »</p><p>« <b>5.</b> En vous basant sur les données de ce tableau, <b>expliquez</b> l’évolution des effectifs des deux phénotypes et <b>déduisez</b> le facteur responsable de cette variation. <b>(1,25 pt)</b> »</p>", true),
  redige: { sur: 1.25, consigne: "Prends une feuille et écris ta réponse. Ensuite, on compare avec le corrigé.",
    indices: ["Que voit un chat dans un grenier sombre ? Écris une chaîne pour chaque couleur.", "Pour « déduisez », écris le nom d’un des quatre facteurs. Les chats sont la cause, pas le facteur."],
    lignes: [
      { t: "J’ai écrit que, dans le grenier sombre, les souris jaunes sont plus visibles pour les chats.", p: 0.25 },
      { t: `J’ai écrit qu’elles sont donc plus mangées, et que leur nombre baisse, de ${SOURIS.jaune[0]} à ${SOURIS.jaune[1]}.`, p: 0.25 },
      { t: "J’ai écrit que les souris brunes sont moins visibles pour les chats.", p: 0.25 },
      { t: "J’ai écrit qu’elles sont donc moins mangées, et qu’elles restent nombreuses.", p: 0.25 },
      { t: "J’ai nommé le facteur : la sélection naturelle.", p: 0.25 }],
    note: "Le corrigé donne 0,5 pt par couleur et 0,25 pt au facteur. Le partage en deux de chaque 0,5 est le nôtre. Il ajoute : sélection favorable pour les brunes, défavorable pour les jaunes. Si tu as aussi écrit que les brunes se reproduisent davantage, c’est juste. Les brunes baissent aussi, de 31 à 22, mais bien moins que les jaunes." } },

/* ===== 9. bilan ===== */
{ cle: "fin", beat: 9, scene: "end", set: { n: 0 }, seq: [{ p: { n: 5 }, d: 2800, w: 300 }],
  text: ["À Pingelap, l’allèle m n’avantageait personne. Chez vingt survivants, le hasard peut suffire à le rendre fréquent."], html: () => finHTML() },
];
STEPS.forEach((st) => { if (st.scene !== "end" && st.d == null) st.d = 1; if (st.ctl === "calc") st.need = () => !!(S.epCalc[st.cle] && S.epCalc[st.cle].ok); if (st.ctl === "tirage") st.need = () => S.epTir.length > 5 || S.epTirFait; if (st.ctl === "ordre") st.need = () => S.epOrd.pose.length >= MOUCHES.length; });

/* ---------- les mots ---------- */
const mots = {
  mutation: { t: "mutation", d: "Un changement de la séquence d’ADN d’un gène. Elle crée un allèle nouveau, au hasard. Elle n’arrive pas parce qu’on en a besoin." },
  "selection-naturelle": { t: "sélection naturelle", d: "Un tri fait par le milieu. Les individus qu’il avantage laissent plus de descendants, et leurs allèles deviennent plus fréquents. Au bac : positive (favorable) ou négative (défavorable)." },
  "derive-genetique": { t: "dérive génétique", d: "Une variation au hasard des fréquences des allèles, d’une génération à la suivante. Elle est forte quand la population est petite. Au bac : « l’échantillonnage aléatoire des gamètes »." },
  migration: { t: "migration", d: "Des individus arrivent d’une autre population, ou partent. Ils emportent leurs allèles avec eux." },
  goulot: { t: "goulot d’étranglement", d: "L’effectif s’effondre, puis remonte. Les rares survivants n’ont gardé qu’une partie des allèles. C’est un cas de dérive génétique." },
  "effet-fondateur": { t: "effet fondateur", d: "Quelques individus fondent une nouvelle population. Leurs allèles sont un petit tirage de ceux du départ. C’est un cas de dérive génétique." },
  "pool-genique": { t: "pool génique", d: "L’ensemble des allèles de tous les individus d’une population." },
  espece: { t: "espèce", d: "L’ensemble des individus qui peuvent se reproduire entre eux et donner une descendance fertile. Une espèce peut compter beaucoup de populations." },
  interfecondite: { t: "interfécondité", d: "Pouvoir se reproduire ensemble et avoir des petits fertiles. Ce critère a des limites : on ne peut pas l’utiliser pour des fossiles, ni pour des bactéries, qui se divisent." },
  phalene: { t: "phalène du bouleau", d: "Dans les années 1950, Bernard Kettlewell relâche des papillons clairs et sombres dans deux régions d’Angleterre, puis recapture les survivants. Sa méthode a été critiquée. De 2001 à 2007, Michael Majerus a repris l’étude à Cambridge, avec une autre méthode : les oiseaux y mangent davantage les papillons sombres, plus visibles." },
};

/* ---------- les calculs à taper ---------- */
const CALC = {
  reproducteurs: { nom: "f(b)", ex: "0,45", val: TRI.q, abs: 0.006, montre: `${TRI.b}/${TRI.D}`, p: {},
    bon: `Il reste ${TRI.n[0] + TRI.n[1]} reproducteurs, donc ${TRI.D} allèles. Les ${TRI.b} B//b portent un b chacun : ${TRI.b} ÷ ${TRI.D} ≈ <b>${fr(TRI.q, 2)}</b>. <b>Le tri se fait sur le phénotype ; il se lit sur les allèles.</b>`,
    pieges: [[0, "Les b//b ne sont pas les seuls à porter b. Qui d’autre en porte ?"], [0.3, "C’est la valeur d’avant le tri. Les allèles des b//b ne comptent plus."], [0.21, `Tu as divisé par ${2 * 100} allèles. Les b//b ne sont plus là : combien d’allèles reste-t-il ?`], [TRI.b / 91, "Tu as divisé par le nombre d’individus. Chaque individu porte deux allèles."], [0.42, "C’est la fréquence des B//b avant le tri. On cherche celle de l’allèle b."], [60 / TRI.D, "Tu as compté aussi les b des b//b. Ils ne se reproduisent pas."], [1 - TRI.q, "C’est f(B). On cherche f(b)."], [0.2, "La méthode semble bonne. Garde deux décimales."]],
    sinon: "Compte les b chez les reproducteurs, puis tous leurs allèles : deux par individu. Divise." },
  pingelap: { nom: "f(m)", ex: "0,1875 ou 3/16", val: PING.q, abs: 0.0002, montre: "1/40", p: { al: 1 },
    bon: `Vingt individus portent ${2 * PING.n} allèles. Un seul est m : <b>1/40 = ${fr(PING.q)}</b>.`,
    pieges: [[1 / 20, "Vingt individus portent combien d’allèles ? Et le porteur, M//m, combien de m a-t-il ?"], [1 / 400, "Tu as calculé un carré. On cherche d’abord la fréquence de l’allèle."], [1 / 1600, "C’est la fréquence attendue des malades, m//m. On cherche celle de l’allèle."], [39 / 40, "C’est f(M). On cherche f(m)."], [0.03, "La méthode est bonne. Garde trois décimales, ou écris une fraction."], [0.02, "La méthode est bonne. Garde trois décimales, ou écris une fraction."], [2.5, "Tu as écrit un pourcentage. Une fréquence est entre 0 et 1."]],
    sinon: "Compte les allèles m, puis tous les allèles des vingt survivants. Divise." },
};

/* ---------- l'état des contrôles ---------- */
const neuf = () => { S.epCalc = {}; S.epTir = [P0]; S.epTirFait = false; S.epOrd = { pose: [], ko: [] }; };
neuf();
let jeton = 0, minuteur = 0;
const calme = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const versSuivant = () => { const n = $("#next"); if (n) n.focus({ preventScroll: true }); };
const FAUX = ["Les ailes des drosophiles raccourcissent à force de ne pas servir", "Les mouches naissent ainsi. Leurs ailes ne changent pas pendant leur vie."];
const ORDRE = [2, 4, 0, 3, 1], AIDE = ["Pars de ce que le milieu demande aux mouches.", "Elles n’atteignent pas la nourriture. Que leur arrive-t-il ?", "Une mouche morte ne se reproduit plus. Écris-le.", "Finis par ce que montre la courbe."];

const CTL = {
  calc: {
    html: (st) => { const K = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${K.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${K.ex}"></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`; },
    init(st) {
      const K = CALC[st.cle], c = S.epCalc[st.cle] || (S.epCalc[st.cle] = { ok: false, vu: false, val: "", essais: 0 }), inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
      const fini = () => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); if (Object.keys(K.p).length) ctx.tween(sc, K.p, 900); ctx.majNav(); };
      if (c.ok) { inp.value = c.val || K.montre; fb.innerHTML = ty(K.bon); fini(); }
      inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
      const tester = () => {
        const brut = inp.value.replace(/^[^=]*=/, "").replace(/\.\s*$/, "").trim(), pc = /%\s*$/.test(brut), v = lireNombre(brut.replace(/%\s*$/, "")) / (pc ? 100 : 1);
        if (!Number.isFinite(v)) { fb.innerHTML = ty(`Écris un nombre, par exemple ${K.ex}.`); return; }
        if (proche(v, K.val, { abs: K.abs })) { c.ok = true; c.val = inp.value; ctx.memoriser(); fb.innerHTML = ty(`Oui. ${K.bon}`); fini(); versSuivant(); }
        else { c.essais++; ctx.memoriser(); const p = pc && proche(v * 100, K.val, { abs: K.abs }) ? [0, "Le nombre est bon, mais ce n’est pas un pourcentage. Enlève le signe %."] : K.pieges.find(([x]) => proche(v, x, { abs: K.abs })); fb.innerHTML = ty(`<b>Pas tout à fait.</b> ${p ? p[1] : K.sinon}`); }
        ctx.voir(fb);
      };
      ok.addEventListener("click", tester);
      inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
      voir.addEventListener("click", () => { c.ok = c.vu = true; inp.value = K.montre; ctx.memoriser(); fb.innerHTML = ty(K.bon); fini(); ctx.voir(fb); versSuivant(); });
    },
  },
  // l'élève est le hasard : dix gamètes par génération, tirés avec remise ; l'urne prend la nouvelle fréquence
  tirage: {
    html: () => `<div class="ctl"><button type="button" class="ctl-btn" id="eptire">Tirer dix gamètes</button><button type="button" class="ep-refaire" id="eprefaire" hidden>Recommencer le tirage</button></div><p class="ctl-note" id="epdit" aria-live="polite"></p>`,
    init() {
      const sc = scenes.urne, b = $("#eptire"), dit = $("#epdit"), H = S.epTir;
      const bilan = () => { const v = H[H.length - 1]; return `<b>Ta population est à f(B) = ${fr(v)}.</b> ${v === P0 ? "Elle est revenue à son départ, par hasard." : v === 0 || v === 1 ? "Un des deux allèles est perdu, par hasard." : "Rien ne la poussait dans ce sens."} Un autre élève aura une autre courbe. Le corrigé de 2023 appelle ce tirage « l’échantillonnage aléatoire des gamètes ».`; };
      const pose = () => { sc.h = H.slice(); sc.p.tire = -1; sc.render(); const fini = H.length > 5; b.disabled = fini; b.hidden = fini; re.hidden = !fini; if (fini) S.epTirFait = true; }, re = $("#eprefaire");
      re.addEventListener("click", () => { H.length = 1; ctx.memoriser(); pose(); dit.innerHTML = ty("L’urne est revenue à 7 gamètes B, 3 gamètes b."); b.focus({ preventScroll: true }); });
      pose(); dit.innerHTML = ty(H.length > 5 ? bilan() : H.length > 1 ? `Génération ${H.length - 1} : f(B) = ${fr(H[H.length - 1])}. Tire la suivante.` : "L’urne : 7 gamètes B, 3 gamètes b.");
      b.addEventListener("click", () => {
        if (H.length > 5) return; b.disabled = true; const mon = ++jeton, nB = Math.round(H[H.length - 1] * 10), tir = Array.from({ length: 10 }, () => Math.floor(Math.random() * 10));
        const finir = () => { const k = tir.filter((i) => i < nB).length; H.push(k / 10); ctx.memoriser(); pose(); dit.innerHTML = ty(H.length > 5 ? bilan() : `Génération ${H.length - 1} : ${k} B sur 10, donc f(B) = ${fr(k / 10)}. ${k === 0 || k === 10 ? "Un des deux allèles est perdu." : "L’urne a changé."} Tire la suivante.`); ctx.majNav(); if (H.length > 5) versSuivant(); else b.focus({ preventScroll: true }); };
        if (calme()) return finir();
        let i = 0; const pas = () => { if (mon !== jeton) return; if (i >= 10) return finir(); sc.p.tire = tir[i]; sc.render(); dit.textContent = "Tirés : " + tir.slice(0, i + 1).map((x) => (x < nB ? "B" : "b")).join(" "); i++; minuteur = setTimeout(pas, 170); };
        pas();
      });
    },
  },
  ordre: {
    html: () => `<p class="ctl-note" id="epdit" aria-live="polite"></p><div class="ctl ep-pile" id="epchx" role="group" aria-label="Les maillons à choisir"></div><div class="ep-suite" id="epfin"></div>`,
    init(st) {
      const Z = S.epOrd, sc = scenes[st.scene], T = [...MOUCHES, FAUX[0]], N = MOUCHES.length;
      const sync = (msg, rate) => {
        const fini = Z.pose.length >= N, dit = $("#epdit"), pile = $("#epchx"); pile.before(dit);
        dit.innerHTML = ty(msg || (fini ? "<b>Ta chaîne est complète.</b>" : Z.pose.length ? "Et ensuite ?" : "Choisis le premier maillon."));
        pile.innerHTML = fini ? "" : ORDRE.filter((i) => !Z.pose.includes(i)).map((i) => `<button type="button" class="ctl-btn ep-choix" data-m="${i}"${Z.ko.includes(i) ? " disabled" : ""}>${ty(T[i])}</button>`).join("");
        $("#epfin").innerHTML = fini ? ty(`<p>Dans les mots du corrigé :</p><ol class="ep-ol">${MOUCHES.map((m) => `<li>${m}</li>`).join("")}</ol><p>Chaque maillon vaut 0,25 pt. Le dernier 0,25 est pour le facteur :</p>${cite("« Le facteur responsable de la variation de la fréquence phénotypique des individus à ailes vestigiales est la sélection naturelle (sélection négative envers les individus à ailes vestigiales) »")}`) : "";
        const t = rate == null ? null : pile.querySelector(`[data-m="${rate}"]`); if (t) t.after(dit);
        pile.querySelectorAll("[data-m]").forEach((b) => b.addEventListener("click", () => clic(+b.dataset.m)));
      };
      const clic = (i) => {
        const n = Z.pose.length;
        if (i === n) { Z.pose.push(i); Z.ko = Z.ko.filter((j) => j >= N); ctx.memoriser(); st.base.n = Z.pose.length; ctx.stop(); ctx.tween(sc, { n: Z.pose.length }, 700); sync(Z.pose.length < N ? "Oui. Et ensuite ?" : ""); ctx.majNav(); }
        else { Z.ko.push(i); sync(i >= N ? FAUX[1] : `Pas maintenant. ${AIDE[n]}`, i); }
        if (Z.pose.length >= N) versSuivant(); else { const s = root.querySelector("[data-m]:not([disabled])"); if (s) s.focus({ preventScroll: true }); }
      };
      st.base.n = Z.pose.length; sc.p.n = Z.pose.length; sc.render(); sync("");
    },
  },
};

/* ---------- la fin ---------- */
function finHTML() {
  const P = [
    [["chaine", "rappel"], "l’individu qui s’adapte, ou le milieu qui crée l’allèle utile", "« Compléter la chaîne »", "le milieu trie, il ne crée pas l’allèle utile"],
    [["fondateurs", "distinguer", "bac-addo"], "la dérive prise pour la sélection ou la migration", "« Quel facteur ? »", "reconnaître la dérive"],
    [["fixation"], "ce que la dérive fait aux allèles", "« Après un goulot »", "ce que la dérive fait aux allèles"],
    [["espece", "definition"], "l’espèce et la population confondues", "« Espèce ou population »", "distinguer l’espèce et la population"],
    [["bac-decrire", "seul-decrire"], "décrire et expliquer confondus", "« Décrire ou expliquer »", "décrire d’abord, expliquer ensuite"],
  ];
  const { phrase } = ctx.bilan(), etat = P.map(([K]) => { const r = K.map((k) => ctx.juste(k)).filter((x) => x != null); return r.length ? r.every(Boolean) : null; });
  const rate = P.filter((_, i) => etat[i] === false).map(([, p, e]) => `<li>${p} : l’exercice ${e}.</li>`).join("");
  const r = ctx.rep("enigme"), ligne = r == null ? "" : r === 2 ? " À l’énigme, tu avais parié sur le hasard : c’était cela." : " À l’énigme, le rôle du hasard t’a surpris.";
  return ty(`<p class="ep-res">${phrase}${ligne}</p><a class="lien-exos" href="/pilote/evolution-populations/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${P.map(([, , , p], i) => `<li class="${etat[i] === true ? "ok" : etat[i] === false ? "ko" : ""}">${etat[i] === true ? "✓" : etat[i] === false ? "✗" : "·"} ${p}</li>`).join("")}</ul>`
    + `${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}</details>`);
}

scenesA(ctx, O);
scenesB(ctx, O, { FIN, CHAINES });

const arret = () => { jeton++; clearTimeout(minuteur); };
return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
  etat: () => ({ calc: S.epCalc, tir: S.epTir, ord: S.epOrd }),
  retablir(o) { S.epCalc = (o && o.calc) || {}; S.epTir = o && Array.isArray(o.tir) && o.tir.length ? o.tir : [P0]; S.epOrd = (o && o.ord) || { pose: [], ko: [] }; },
  reset() { arret(); neuf(); scenes.urne.h = [P0]; },
  quitter: arret,
  plain: (s) => s.replace(/\/\//g, " barre ").replace(/→/g, " donne ").replace(/f\((\w)\)/g, "fréquence de $1"),
  demonter: arret };
});
}
