/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La poussière de la fougère » : cycles de développement et cycles chromosomiques (SVT, 2ᵉ Bac, SM-A),
 * format v3. Plan d'auteur : docs/refonte/specs/cycles-de-developpement.md. Sujets et corrigés, mot pour mot,
 * coquilles comprises : docs/sujets/svt/cycles-de-developpement.md.
 *
 * Sept parties : une poussière à semer, la roue (la figure-clé, réglable), les mots, le dessin, un sujet commenté
 * (Allomyces, 2026), deux sujets guidés et un sujet seul (2025, 2023, 2021), le bilan.
 * Les scènes : cycles-scenes-{a,b}.js ; les cycles, leurs phases, leur type et la géométrie : cycles-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./cycles-autrement";
import { CYCLES, type, formule, nombre, typeDeM, M_TYPE, traceRoue, outilsScene, clamp } from "./cycles-outils";
import { scenesA, REPERES_SYMB, REPERES_ALLO, EN_TROP_SYMB } from "./cycles-scenes-a";
import { scenesB } from "./cycles-scenes-b";

export function monterPilote(root) {
return monterLecon(root, ctx => {
const { scenes, S } = ctx;
const $ = ctx.$;

/* ---------- l'état des contrôles ---------- */
const neuf = () => { S.cySch = { symb: { n: 0, ko: new Set() }, allo: { n: 0, ko: new Set(), trace: false } }; S.cyG = { carte: 0, err: 0, dit: "", fini: false }; };
neuf();

const FIN = [
  ["L’union donne une cellule en 2*n*.", "C’est ton point de départ : l’énoncé dit où elle est."],
  ["Une mitose garde le nombre.", "Suis les mitoses, et recopie la formule."],
  ["Les cellules qui s’unissent sont en *n*.", "Remonte à partir d’elles, de la même façon."],
  ["Entre les deux, une seule place pour la méiose.", "Elle décide du type du cycle."],
];
const O = outilsScene(ctx);
const { ty } = O;
scenesA(ctx, O);
scenesB(ctx, O, FIN);

/* ---------- ce que le script lit dans les outils ---------- */
const AL = CYCLES.allomyces, HX = CYCLES.helix, HO = CYCLES.homme;
const N2 = "2<i>n</i>", N1 = "<i>n</i>";
const html = (s) => s.replace(/^(2?)n = /, (_, d) => `${d}<i>n</i>\u00a0=\u00a0`);
const A2 = html(formule(AL, 1)), A1 = html(formule(AL, 3)), H2 = html(formule(HX, 1)), H1 = html(formule(HX, 2));

/* ---------- les énoncés, mot pour mot ---------- */
const ENONCES = {
  allo: { t: "L’énoncé (SM-A, 2026 normale, 2 points)", d: `<p>Pour mettre en évidence les rôles de la méiose et de la fécondation dans la transmission des caractères héréditaires et la diversité génétique, on propose les données suivantes :</p>
<p>Les <i>Allomyces</i> sont des champignons, de formule chromosomique 2n=16, qui jouent un rôle dans la fertilité du sol. Dans les conditions défavorables, le thalle (I) produit des structures (A) qui libèrent des cellules flagellées (a). Ces cellules germent pour former des thalles (II). Le thalle (II) produit des structures (B₁) et (B₂) qui libèrent respectivement, par mitoses, des cellules flagellées (b₁) et (b₂). L’union des deux cellules (b₁) et (b₂) donne une cellule (c) qui forme, suite à une série de mitose, le thalle (I). Le document 1 représente le cycle de développement d’un Allomyces.</p>
<p>1. À partir des données précédentes, <b>déterminez en justifiant</b> votre réponse, le rôle et la formule chromosomique des deux thalles I et II. <b>(1 pt)</b></p>
<p>2. <b>Réalisez</b> le cycle chromosomique de ce champignon et <b>déduisez</b> son type. <b>(1 pt)</b></p>`, n: "Document redessiné. Les deux cellules viennent de s’unir ; leurs noyaux, pas encore." },
  coelo: { t: "L’énoncé (SM-A, 2025 normale, 2,75 points)", d: `<p>Pour mettre en évidence le rôle de la méiose et de la fécondation dans la diversité génétique et la transmission des caractères héréditaires, on propose les données suivantes :</p>
<p><i>Coelomomyces psorophorae</i> est un champignon parasite dont le cycle de développement fait intervenir deux hôtes : un insecte et un crustacé. Le document 1 représente des étapes du cycle de développement de ce parasite.</p>
<p>Lors de la reproduction sexuée, la fusion de deux cellules (a) et (a'), à l’intérieur ou à l’extérieur du crustacé, donne une cellule (b) qui infecte une larve d’insecte pour s’y développer en un mycélium "B". Ce dernier donne à maturité des structures "C" résistantes à parois épaisses. Après la mort de la larve, les structures "C" vont être libérées.</p>
<p>Dans les conditions appropriées, les structures "C" libèrent des cellules flagellées (d) qui infectent un crustacé où elles se développent en un mycélium "D". Ce dernier donne à maturité des structures "A" responsables de la formation et de la libération des cellules (a) et (a').</p>
<p>1. À partir des données précédentes, <b>dégagez en justifiant</b> votre réponse, la génération que représente chacun des deux mycéliums "B" et "D" dans le cycle de vie du parasite étudié. <b>(1 pt)</b></p>
<p>2. En utilisant les lettres du document 1, <b>schématisez</b> le cycle de développement de ce parasite en <b>précisant</b> l’emplacement de la méiose et de la fécondation. <b>(0.75 pt)</b></p>
<p>3. <b>Réalisez</b> le cycle chromosomique de ce parasite et <b>déduisez</b> son type. <b>(1 pt)</b></p>`, n: "Document redessiné. Il n’a aucune flèche : l’ordre se lit dans le texte." },
  helix: { t: "L’énoncé (SM-A, 2023 rattrapage, 2 points)", d: `<p>Les escargots sont des êtres vivants hermaphrodites qui possèdent à la fois l’appareil reproducteur mâle et femelle. Pour donner une descendance, chaque individu a besoin de s’accoupler avec un autre. Pour étudier le cycle de développement et la transmission de certains caractères héréditaires par reproduction sexuée chez les escargots, on propose les données suivantes :</p>
<p><i>Helix pomatia</i> sont des escargots qui possèdent des gonades (lieu de la formation des gamètes) composées de tubules contenant deux types de cellules germinales : Les cellules de type a (a₁, a₂ et a₃) occupant le centre des tubules et les cellules de type b (b₁, b₂ et b₃) périphériques. Le document 1 représente un schéma d’une observation microscopique d’une coupe transversale au niveau des gonades de cette espèce.</p>
<p>Chaque cellule (a₁) subit deux divisions successives pour donner quatre cellules (a₂) qui se différencient en petites cellules (a₃). Concernant les cellules de type (b), chaque cellule (b₁) accumule des réserves dans son cytoplasme, augmente de taille et se transforme en cellule (b₂). Cette dernière subit deux divisions successives pour donner des cellules (b₃). Chaque cellule (a₃) fusionne avec une cellule (b₃) pour donner un œuf qui s’entoure d’une enveloppe protéique et d’une coquille. Par la suite l’escargot creuse un trou dans le sol pour y pondre 80 à 130 œufs. Au bout de 2 à 3 semaines, les œufs éclosent et donnent des petits escargots à coquille transparente.</p>
<p>Le document 2 représente le cycle de développement de l’escargot <i>Helix pomatia</i>.</p>
<p>1. En vous basant sur les données précédentes et sachant que <i>Helix pomatia</i> se caractérise par 54 chromosomes, <b>donnez,</b> en <b>justifiant</b> votre réponse la formule chromosomique des cellules (a₁), (a₂), (b₁) et (b₂). <b>(1 pt)</b></p>
<p>2. <b>Réalisez</b> le cycle chromosomique de cette espèce et <b>déduisez</b> son type. <b>(1 pt)</b></p>`, n: "Document 1 redessiné. Le document 2 (l’accouplement, la ponte, l’éclosion) n’est pas repris." },
  anti: { t: "L’énoncé (SM-A, 2021 normale, 3 points)", d: `<p>Afin de mettre en évidence le rôle de la méiose et de la fécondation dans le maintien de la stabilité du caryotype, on propose les données suivantes :</p>
<p>L’appareil végétatif chez une algue rouge (<i>Antithamnion plumata</i>) est connu sous forme de trois types de thalles :</p><ul><li>le thalle I porte des organes qui produisent plusieurs cellules (a) haploïdes de petites tailles ;</li><li>le thalle II produit des cellules (b) haploïdes de formes allongées.</li></ul>
<p>Après sa libération dans l’eau, la cellule (a) germe sur la cellule (b) puis les deux cellules s’unissent pour donner la cellule (c). Après plusieurs mitoses cette cellule (c) donne l’organe (d). Ce dernier reste fixé sur le thalle II et produit des cellules (e) qui se libèrent dans l’eau de mer et se développent par des mitoses pour donner un nouvel individu représenté par le thalle III.</p><ul><li>Le thalle III produit les éléments (f). Chacun de ces éléments libère 4 cellules (g). Chacune de ces cellules se développe pour donner le thalle I ou le thalle II.</li></ul>
<p>Le document ci-contre montre les stades de développement de cette algue rouge (<i>Antithamnion plumata</i>).</p>
<p>1- <b>Déterminez</b> le thalle où se déroule la méiose et le thalle où se déroule la fécondation. <b>(0.5pt)</b></p>
<p>2- <b>Donnez</b> le type de chaque thalle I, II et III. <b>Justifiez</b> votre réponse en utilisant les structures <b>(a), (b), (c)</b> et <b>(g)</b>. <b>(1.5pt)</b></p>
<p>3- <b>Représentez</b> schématiquement le cycle chromosomique de cette algue et <b>déduisez</b> son type. <b>(1pt)</b></p>`, n: "Document redessiné." },
  derbesia: { t: "L’énoncé (SM-A, 2019 rattrapage, exercice 1)", d: `<p><i>Derbesia</i> est une algue verte filamenteuse qui pousse sur des rochers près de la ligne de marée basse ou sur d’autres algues de taille plus grande. Le cycle de développement de cette algue est caractérisé par l’alternance du stade sporophyte filamenteux avec un stade gamétophyte vésiculeux nomé <i>Halicystis</i>. […]</p>
<p>Le sporophyte filamenteux se caractérise par des sporanges sous forme de ramifications latérales. Les sporanges libèrent une grande quantité de zoospores, à plusieurs flagelles. Les zoospores formés par la méiose, nagent pendant un certain temps, se déposent et germent pour donner un filament qui forme le gamétophyte vésiculeux d’Halicystis. Les noyaux de ce gamétophyte subissent plusieurs mitoses et donnent des gamètes uninucléés.</p>
<p>[…] Un des gamètes mâles fusionne avec le gamète femelle et un zygote se forme. Le zygote germe pour former un sporophyte filamenteux qui constitue le point de départ d’un nouveau cycle de développement.</p>
<p>1- En vous basant sur vos connaissances et en exploitant les documents 1 et 2:</p>
<p>a- <b>Donnez</b> la formule chromosomique du sporophyte filamenteux et des plantes du stade Halicystis. <b>(0.5 pt)</b></p>
<p>2- <b>Réalisez</b> le cycle chromosomique de <i>Derbesia</i>, et <b>déterminez</b> son type. <b>(0.75 pt)</b></p>`, n: "Le document 1 est ce texte. Le document 2, des dessins en désordre, n’est pas repris : le texte suffit pour ces deux questions." },
};
const enonce = (k, ouvert) => { const e = ENONCES[k]; return ty(`<details class="detail cy-enonce"${ouvert ? " open" : ""}><summary>${e.t}</summary>${e.d}<p class="cy-note">${e.n}</p></details>`); };
const cite = (...L) => `<blockquote class="cy-cite">${L.map((x) => `<p>${x}</p>`).join("")}</blockquote>`;
const volet = (t, d) => `<details class="detail"><summary>${t}</summary>${d}</details>`;
const LISTE = ["le cercle, et la légende des deux traits", "la fécondation : une barre, deux gamètes qui arrivent", "le zygote, juste dessous", "la méiose à sa place : deux barres, quatre branches", `la formule de chaque phase, ${N1} et ${N2}`, "les noms et les lettres du sujet", "le type"];
const liste = () => `<div class="pari-k">Compare avec ta feuille</div><ul class="cy-liste">${LISTE.map((x) => `<li><label><input type="checkbox"> <span>${x}</span></label></li>`).join("")}</ul>`;
const COL = { ink: "var(--color-text-primary)", a: "var(--color-signal)", dim: "var(--color-text-tertiary)", line: "var(--color-border-soft)", bg: "var(--color-surface-base)", cell: "var(--color-surface-raised)" };
const troisCercles = () => `<div class="cy-trois">${["haplophasique", "haplodiplophasique", "diplophasique"].map((t) => `<figure><svg viewBox="0 0 300 260" role="img" aria-label="le cercle ${t}">${traceRoue({ cx: 140, cy: 130, R: 88, k: 0.6, m: M_TYPE[t], ext: t === "diplophasique" ? 1 : 0 }, COL)}</svg><figcaption>${t}</figcaption></figure>`).join("")}</div>`;

/* ---------- le script ---------- */
const BEATS = [
  { name: "Une poussière à semer", court: "Semer" }, { name: "La roue", court: "Roue" }, { name: "Les mots", court: "Mots" }, { name: "Le dessin", court: "Dessin" },
  { name: "Au bac : un exemple", court: "Exemple" }, { name: "Au bac : à toi", court: "À toi" }, { name: "Bilan", court: "Bilan" },
];
const BET = (t) => ({ opts: t.map(([x, fb, v]) => (v ? { t: x, fb, vrai: true } : { t: x, fb })) });
// une question : [texte, juste ?, explication, indice (pour une option fausse)]
const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
// l'état de base de chaque scène : rien ne reste de l'étape d'avant
const T0 = { sol: 0, terre: 0, traj: 0, lame: 0, nch: 0, gam: 0, q: 0, mit: 0, jeune: 0 };
const R0 = { cx: 480, cy: 350, R: 205, m: 0.5, ouv: 1, trait: 1, sym: 1, fec: 1, ext: 0, gest: 5, rouge: "", cas: "", et: 0, ch: 0, chq: "fougere", n3: 0, sens: 0, rep: "symb", rl: 0, pl: 0, des: 0, leg: 0, doc: 0 };
const PLAT = { ouv: 0, trait: 0, sym: 0, fec: 0, ch: 1, cx: 490, cy: 360 };
const REP = { cx: 490, cy: 262, R: 160, rl: 1 };

const STEPS = [
/* ===== 0. une poussière à semer ===== */
{ cle: "semis", beat: 0, scene: "terrain", tag: "Berlin, 1847", set: { ...T0, sol: 1, terre: 1 },
  text: ["Sous les feuilles d’une fougère, il y a une poussière brune.", "Un naturaliste, Leszczyc-Sumiński, la sème et regarde au microscope.", { t: "Que donne un grain, seul, sur un sol humide ?", fort: true }],
  pari: { reveal: [{ p: { lame: 1 }, d: 2600 }], apres: { html: "Pourtant, une fougère naîtra de cette lame." }, ...BET([
    ["Une petite fougère, avec tige et feuilles", "Tu as pensé à une graine. Il pousse autre chose : une petite lame verte, sans tige ni feuilles."],
    ["Une petite plante très différente de la fougère", "C’est ce qu’on voit : une petite lame verte en forme de cœur, sans tige ni feuilles.", 1],
    ["Rien, s’il ne rencontre pas un autre grain", "Tu as pensé à un gamète, qui doit s’unir à un autre. Ce grain germe seul : il donne une petite lame verte."]]) } },
{ cle: "lame", beat: 0, scene: "terrain", set: { ...T0, traj: 1 }, sujet: "les chromosomes de la lame",
  text: [`Dans une cellule de la fougère, les chromosomes vont par paires : ${N2}.`, "Le grain est une seule cellule, née d’une [[meiose|méiose]]. Il se divise par mitoses, qui copient ses chromosomes, et donne la lame.", { t: "Que contiennent les cellules de la lame ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { nch: 1 }, d: 700 }], ...VF([
    [`${N1} chromosomes`, true, `Oui : la mitose garde le nombre. Un corps de nombreuses cellules peut être tout entier en ${N1}.`],
    [`${N2} chromosomes`, false, `Tu as donné à la lame le nombre de la fougère. Elle vient du grain, qui a ${N1} chromosomes, et la mitose garde ce nombre.`, "Combien de chromosomes a le grain, juste après la méiose ?"],
    [`${N1}, puis le double en grandissant`, false, "Tu as fait doubler le nombre en grandissant. Seule une fécondation ajoute un second lot.", "Une mitose copie : le nombre change-t-il ?"]]) } },
{ cle: "gametes-lame", beat: 0, scene: "terrain", set: { ...T0, traj: 1, nch: 1, gam: 1, q: 1 }, sujet: "l’origine des gamètes de la lame",
  text: ["Sur la lame se forment des [[gamete|gamètes]]. Deux d’entre eux s’unissent, et une jeune fougère pousse.", { t: "Comment la lame fabrique-t-elle ses gamètes ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { q: 0, mit: 1 }, d: 500 }, { p: { jeune: 1 }, d: 1300 }],
    apres: { html: volet("L’accueil fait à cette découverte", "<p>Des savants se moquent. Wigand demande comment un observateur sérieux a pu écrire un tel « conte scientifique ». Hofmeister, puis Strasburger, confirment : c’est bien sur la lame que naît la fougère. Leszczyc-Sumiński n’avait pas vu la fécondation elle-même.</p>") }, ...VF([
    [`Par mitose, et ils ont ${N1} chromosomes`, true, `Oui : la lame est en ${N1}, ses gamètes aussi. Le nombre ne change pas.`],
    [`Par méiose, et ils ont ${N1} chromosomes`, false, `Tu as suivi la règle des animaux. Ici la lame est déjà en ${N1} : elle n’a plus de paires à séparer.`, `Reste-t-il des paires d’homologues dans une cellule en ${N1} ?`],
    [`Par mitose, et ils ont ${N2} chromosomes`, false, `Tu as lié mitose et ${N2}. La mitose garde le nombre de départ, et la lame est en ${N1}.`, "Combien de chromosomes ont les cellules de la lame ?"]]) } },

/* ===== 1. la roue ===== */
{ cle: "deux-evenements", beat: 1, scene: "roue", set: { ...R0, ...PLAT, cas: "fougere" }, sujet: "suivre le nombre sur un tour",
  text: ["Voici tout le trajet : cellule-œuf, fougère, grain, lame, gamètes, cellule-œuf.", "Suis le nombre de chromosomes.", { t: "Combien de fois change-t-il ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ouv: 1 }, d: 2400 }, { p: { trait: 1, sym: 1, fec: 1, et: 1 }, d: 1000 }],
    apres: { html: `La boucle se ferme. Un seul trait : ${N1}. Deux traits : ${N2}. À chaque tour, le nombre redevient le même.` }, ...VF([
    ["Deux fois", true, `Oui : ${N2} devient ${N1} à la méiose, ${N1} redevient ${N2} à la fécondation.`],
    ["Une seule fois", false, `Tu as vu un seul passage. S’il était seul, le nombre ne reviendrait jamais à ${N2}.`, `Pars de la cellule-œuf : retrouves-tu ${N2} à la fin ?`],
    ["À chaque étape", false, "Tu as fait changer le nombre quand la forme change. Une cellule-œuf devient fougère par mitoses, sans changer de nombre.", "De la cellule-œuf à la fougère, quelle division travaille ?"]]) } },
{ cle: "homme", beat: 1, scene: "roue", set: { ...R0, trait: 0, sym: 0, m: 0.9, n3: 1, sens: 1, cas: "homme" },
  text: ["Chez toi aussi, il y a une méiose et une fécondation.", "Sur ce cercle vide, la fécondation est à droite, et on tourne comme une montre.", { t: "Où mets-tu la méiose de l’Homme ?", fort: true }],
  pari: { reveal: [{ p: { trait: 1, sym: 1, et: 1 }, d: 1200 }], ...BET([
    ["En 1, juste après la fécondation", `Alors ton corps serait en ${N1}. Il est en ${html(formule(HO, 1))} : la méiose vient en 3, quand se forment les gamètes.`],
    ["En 2, à mi-chemin", `Alors un corps en ${N1} vivrait après la méiose, comme la lame. Chez l’Homme, seuls les gamètes sont en ${N1} : c’est 3.`],
    ["En 3, juste avant la fécondation", `C’est là : ton corps est en ${html(formule(HO, 1))}, et seuls les gamètes ont ${nombre(HO, 2)} chromosomes.`, 1]]) } },
{ cle: "glisser", beat: 1, scene: "roue", set: { ...R0, cas: "glisser" }, ctl: "glisser", need: () => S.cyG.fini, needLabel: "Règle les trois vies",
  text: ["À chaque tour, une méiose et une fécondation. Seule la place de la méiose change.", { t: "Règle la roue pour chaque vie, puis valide.", fort: true }] },
{ cle: "tavelure", beat: 1, scene: "roue", tag: "SM-A, 2018 normale", set: { ...R0, ...PLAT, chq: "venturia", m: 0.1, cas: "venturia" }, sujet: "lire un cycle",
  text: ["Le champignon de la tavelure tache les feuilles du pommier.", "Le sujet dit : « Les cellules œufs obtenues entrent en méiose suivie d’une mitose ». Les [[ascospore|cellules qui en sortent]] germent sur les feuilles, par mitoses.", { t: "Le champignon qui tache la feuille vit…", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { ouv: 1 }, d: 2400 }, { p: { trait: 1, sym: 1, fec: 1, et: 1 }, d: 1000 }],
    apres: { html: `Le corrigé paie 0,5 pt par ligne, pour une formule <b>et</b> sa raison :${cite("Cellule œuf (Zygote) :2n chromosomes : fusion des noyaux d’une cellule de l’anthéridie et d’une cellule de l’ascogone.", "Ascospore : n chromosomes : la cellule mère 2n a subit une méiose.")}« Zygote » est l’autre nom de la [[zygote|cellule-œuf]].` }, ...VF([
    [`en ${N1}`, true, `Oui : la méiose suit tout de suite la fécondation. Seule la cellule-œuf est en ${N2}.`],
    [`en ${N2}`, false, `Tu as mis en ${N2} ce qui est grand. La cellule-œuf fait sa méiose dès le début : tout ce qui pousse ensuite est en ${N1}.`, "La méiose a-t-elle lieu avant ou après la naissance du champignon ?"],
    ["tour à tour dans les deux phases", false, "Tu as suivi la fougère. Ici aucun corps ne pousse à partir de la cellule-œuf avant la méiose.", "La cellule-œuf se divise-t-elle par mitoses avant sa méiose ?"]]) } },
{ cle: "types", beat: 1, scene: "trio", set: { n1: 1, n2: 0, n3: 0, q: 0, r: 0 }, sujet: "nommer le type",
  text: ["<i>Haplo</i> veut dire simple, <i>diplo</i> veut dire double : comme les traits. Le nom du cycle dit dans quelle phase un corps pousse.", `La fougère a un corps en ${N2} et un corps en ${N1} : son cycle est <i>haplodiplophasique</i>.`, { t: "Et celui de la tavelure ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { n2: 1, n3: 1 }, d: 800 }], apres: { html: `L’Homme, avec un corps en ${N2} seulement, a un cycle diplophasique.` }, ...VF([
    ["Haplophasique", true, `Oui : un corps pousse en ${N1}. La phase ${N2} se réduit à la cellule-œuf.`],
    ["Haplodiplophasique", false, `Tu as compté la cellule-œuf comme une vie en ${N2}. Elle existe toujours ; ce qui compte ici, c’est qu’aucun corps ne pousse en ${N2}.`, `Y a-t-il un corps en ${N2} chez la tavelure ?`],
    ["Diplophasique", false, `Tu as inversé. <i>Diplo</i> veut dire double, et le champignon vit en ${N1}.`, "<i>Haplo</i> ou <i>diplo</i> : lequel va avec un seul trait ?"]]) } },

/* ===== 2. les mots ===== */
{ cle: "spore-gamete", beat: 2, scene: "terrain", set: { ...T0, sol: 1 }, sujet: "spore ou gamète",
  text: [`Deux cellules en ${N1}, qui se ressemblent.`, "L’une germe seule : c’est une [[spore]]. L’autre doit s’unir à une autre : c’est un gamète.", { t: "Et la poussière du dos de la fougère ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { terre: 1 }, d: 400 }, { p: { lame: 1 }, d: 1600 }], ...VF([
    ["Des spores, car chaque grain a donné une lame", true, "Oui : le grain a germé seul, sans s’unir à un autre."],
    [`Des gamètes, car elles sont en ${N1}, comme eux`, false, `Tu as jugé sur le nombre. Ici, spore et gamète sont en ${N1} tous les deux ; ce qui les distingue, c’est ce qu’ils font.`, "Le grain a-t-il eu besoin d’un autre grain ?"],
    ["Des graines, car elles donnent une plante", false, "Tu as pensé aux plantes à fleurs. Une graine contient déjà un embryon ; ce grain est une seule cellule.", "Combien de cellules dans un grain de cette poussière ?"]]) } },
{ cle: "meiose-donne", beat: 2, scene: "trio", set: { n1: 1, n2: 1, n3: 1, q: 1, r: 0 }, sujet: "ce que donne la méiose",
  text: ["Reprends les trois vies : la fougère, l’Homme, la tavelure.", `La méiose y donne toujours des cellules en ${N1}.`, { t: "Où donne-t-elle des gamètes ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { q: 0, r: 1 }, d: 800 }], ...VF([
    ["Chez l’Homme", true, "Oui, et là seulement : chez la fougère et la tavelure, la méiose donne des spores, qui germent."],
    ["Chez l’Homme et la fougère", false, "La fougère a bien des gamètes, mais ils viennent de la lame, par mitose. Sa méiose donne des spores.", "Les gamètes de la fougère viennent-ils de la feuille ou de la lame ?"],
    ["Dans les trois vies", false, "Tu as étendu à tous la règle des animaux. Après la méiose de la fougère, la cellule germe : c’est une spore.", "Que fait la cellule qui sort de la méiose de la fougère ?"]]) } },
{ cle: "rappel", beat: 2, scene: "feuille", tag: "Pause", set: { page: "pause", rv: 0 }, sujet: "nommer le type",
  text: ["Fais une pause, puis réponds de mémoire.", "Une algue inventée : sa cellule-œuf donne un corps, qui fait la méiose. Les cellules obtenues germent en un second corps, qui donne les gamètes.", { t: "Quel est son type de cycle ?", fort: true }],
  verifie: { reveal: [{ p: { rv: 1 }, d: 800 }], ...VF([
    ["Haplodiplophasique", true, `Oui : un corps en ${N2}, puis un corps en ${N1}.`],
    ["Diplophasique", false, `Tu as cru les deux corps en ${N2}. Le second vient de cellules nées d’une méiose : il est en ${N1}.`, `Le second corps vient-il de cellules en ${N1} ou en ${N2} ?`],
    ["Haplophasique", false, `Tu as oublié le premier corps. Il vient de la cellule-œuf par mitoses : il est en ${N2}.`, "Que donne la cellule-œuf, avant la méiose ?"]]) } },
{ cle: "generations", beat: 2, scene: "roue", set: { ...R0, des: 1, cas: "generations" }, sujet: "sporogène ou gamétogène",
  text: ["Un corps prend le nom de ce qu’il produit.", "S’il donne des spores, c’est la génération sporogène. S’il donne des gamètes, la génération gamétogène.", { t: "Chez la fougère, quelle est la génération gamétogène ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { et: 1 }, d: 700 }],
    apres: { html: "Pour une plante ou une algue, on dit aussi [[sporophyte]] et [[gametophyte|gamétophyte]]. La lame s’appelle le [[prothalle]]." + volet("Et une plante à fleurs ?", `<p>Le grain de pollen et le sac embryonnaire sont des gamétophytes de quelques cellules. Au bac, le tournesol (2019) et la tulipe (2022) sont donc <i>haplodiplophasiques</i>.</p><p>Un corrigé plus ancien, en 2008, donnait le maïs <i>diplophasique</i>, et acceptait <i>haplodiplophasique</i> sous condition. Suis les corrigés récents.</p>`) }, ...VF([
    ["La petite lame verte", true, "Oui : c’est elle qui produit les gamètes."],
    ["La grande fougère feuillée", false, "Tu as choisi la plante qu’on voit. Elle produit des spores : c’est la génération sporogène.", "Que trouve-t-on sous ses feuilles ?"],
    ["La poussière brune", false, "La poussière, ce sont des spores. Une génération est un corps, et celui qui donne les gamètes est la lame.", "D’où sortent les deux cellules qui s’unissent ?"]]) } },

/* ===== 3. le dessin ===== */
{ cle: "deux-cycles", beat: 3, scene: "vignettes", set: { nom: 0 }, sujet: "quel dessin rendre",
  text: ["Un sujet demande : « Réalisez le cycle chromosomique ». Il s’agit de la fougère.", { t: "Quel dessin rends-tu ?", fort: true }],
  pari: { label: "Réponds", fixe: true, reveal: [{ p: { nom: 1 }, d: 600 }], apres: { html: "Le premier est un [[cycle-dev|cycle de développement]], le deuxième un [[cycle-chrom|cycle chromosomique]]. Le bac peut demander les deux, l’un après l’autre." }, ...VF([
    ["Le dessin 1", false, "C’est le cycle de développement : les organismes et les étapes. On te demande ici les chromosomes.", `Où lis-tu ${N1} et ${N2} ?`],
    ["Le dessin 2", true, `Oui : il montre les phases ${N1} et ${N2}, et les deux événements qui font passer de l’une à l’autre.`],
    ["Le dessin 3", false, "C’est une seule division. Le cycle suit toute une vie, d’une fécondation à la suivante.", "Ce dessin montre-t-il une fécondation ?"]]) } },
{ cle: "symboles", beat: 3, scene: "roue", set: { ...R0, ...REP, rep: "symb", cas: "symb" }, ctl: "schema", need: () => S.cySch.symb.n >= REPERES_SYMB.length, needLabel: "Pose les sept légendes",
  text: ["Voici le cercle des corrigés du bac.", { t: "Pose les sept légendes.", fort: true }] },
{ cle: "deux-meioses", beat: 3, scene: "roue", set: { ...R0, cx: 420, cy: 380, m: 0.9, sym: 0, cas: "deuxm" }, sujet: "combien de méioses dessiner",
  text: ["Passe au cercle de l’Homme. Jusqu’ici, on n’y dessinait qu’une méiose, pour simplifier. Chez lui, elle donne directement les gamètes.", { t: "Combien de symboles de méiose dessines-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { sym: 1, ext: 1, et: 1 }, d: 1300 }], apres: { html: "Chez la femelle, une seule des quatre cellules devient un gamète. On dessine quand même les quatre branches." }, ...VF([
    ["Deux : un par gamète", true, "Oui : deux gamètes arrivent à la fécondation, et chacun sort de sa propre méiose."],
    ["Un : un seul par cycle", false, "C’est vrai pour la fougère : sa méiose donne des spores, et les gamètes viennent plus tard. Ici, chaque gamète sort d’une méiose.", "Combien de gamètes arrivent à la fécondation ?"],
    ["Quatre : un par cellule", false, "Tu as compté les cellules produites. Les quatre branches sont déjà dans le symbole.", "Que montrent les quatre branches de l’éventail ?"]]) } },
{ cle: "tracer", beat: 3, scene: "roue", set: { ...R0, gest: 0, cas: "tracer" }, sujet: "l’ordre des gestes", ctl: "lignes",
  text: [{ t: "Prends une feuille. Trace en même temps que la figure.", fort: true }],
  deriv: [
    ["Un cercle. À droite, la fécondation : une barre, où deux traits arrivent.", { gest: 1 }],
    ["Juste dessous, un petit cercle : le zygote.", { gest: 2 }],
    [`De là, deux traits (${N2}), jusqu’à la méiose : deux barres, quatre branches.`, { gest: 3 }],
    [`D’une seule branche, un seul trait (${N1}), jusqu’à la fécondation.`, { gest: 4 }],
    [`Les noms, les formules ${N1} et ${N2}, et la légende des traits.`, { gest: 5, et: 1, leg: 1 }],
  ].map(([h, p], i) => ({ tex: "", alt: h.replace(/<[^>]+>/g, ""), h: `<b>${i + 1}.</b> ${h}`, p, d: 1100 })),
  pari: { label: "Quel geste décide du type du cycle ?", ...VF([
    ["Placer la méiose", true, "Oui : c’est là que deux traits deviennent un seul."],
    ["Placer la fécondation", false, "Dans nos trois cercles, elle est à droite. Ce qui bouge, c’est la méiose.", "Laquelle as-tu déplacée sur la roue ?"],
    ["Écrire les noms", false, "Les noms suivent les traits. Le type est déjà fixé quand tu les écris.", `Que faut-il savoir avant d’écrire ${N1} ou ${N2} ?`]]) } },
{ cle: "justifier", beat: 3, scene: "feuille", set: { page: "justif", rv: 0 }, sujet: "caractériser un type",
  text: ["Le bac peut demander ce qui caractérise un type de cycle, ou de justifier ton choix. Une phrase suffit.", { t: "Laquelle suffit à justifier un cycle diplophasique ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { rv: 1 }, d: 800 }], apres: { html: `Autre phrase possible : seuls les gamètes sont en ${N1}. En 2020, deux caractéristiques valaient 1 pt. En 2017, justifier le type valait 0,25 pt.` }, ...VF([
    ["La fécondation suit immédiatement la méiose", true, `Oui, c’est la phrase d’un corrigé, en 2020. La méiose, puis tout de suite la fécondation : seuls les gamètes sont en ${N1}.`],
    ["La méiose suit immédiatement la fécondation", false, "Cette phrase veut dire : la fécondation d’abord, la méiose ensuite. C’est l’haplophasique.", "Dans « A suit B », lequel vient en premier ?"],
    [`L’organisme le plus visible est en ${N2}`, false, "C’est vrai aussi de la fougère, qui est haplodiplophasique. La taille ne décide pas ; la place de la méiose, oui.", "Cette phrase serait-elle fausse pour la fougère ?"]]) } },

/* ===== 4. un exemple commenté : Allomyces, 2026 normale ===== */
{ cle: "bac-geste", beat: 4, scene: "allo", tag: "SM-A, 2026 normale", set: { doc: 1, uni: 0 }, sujet: "la méthode", html: () => enonce("allo", true),
  text: ["Voici le sujet de 2026. Lis l’énoncé, puis le document.", { t: "Par quoi commences-tu ?", fort: true }],
  pari: { label: "Réponds : par quoi commences-tu ?", reveal: [{ p: { uni: 1 }, d: 600 }], apres: { html: `<b>La méthode.</b><ol class="cy-meth"><li>L’union donne une cellule en ${N2}.</li><li>Une mitose garde le nombre.</li><li>Les cellules qui s’unissent sont en ${N1}.</li><li>Entre les deux, une seule place pour la méiose.</li></ol>` }, ...VF([
    [`Par l’union : elle ouvre la phase en ${N2}`, true, "Oui : l’énoncé dit où elle est. De là, tu suis les mitoses."],
    [`Par la méiose : elle fait passer de ${N2} à ${N1}`, false, "C’est ce qu’on cherche, mais l’énoncé ne dit pas où elle est. Pars de ce qu’il dit : l’union.", "L’énoncé dit-il où se fait la méiose ?"],
    ["Par le thalle (I) : l’énoncé commence par lui", false, `L’énoncé ne dit pas si ce [[thalle]] est en ${N1} ou en ${N2}. L’union, elle, donne du ${N2} à coup sûr.`, `Sais-tu déjà si le thalle (I) est en ${N1} ou en ${N2} ?`]]) } },
{ cle: "bac-meiose", beat: 4, scene: "allo", set: { doc: 1, uni: 1 }, sujet: "trouver la méiose", html: () => enonce("allo"),
  text: ["L’énoncé ne dit pas où est la méiose. Pars de (c), et suis les mitoses. Puis remonte depuis (b₁) et (b₂).", { t: `Où ${N2} devient-il ${N1} ?`, fort: true }],
  pari: { label: "Réponds", ...VF([
    ["Dans la structure (A)", true, `Oui, c’est déduit. (c) donne le thalle (I) par mitoses : ${N2}. Les cellules (a) germent, et tout ce qui suit est en ${N1}.`],
    ["Dans (B₁) et (B₂)", false, `Tu as mis la méiose avant les gamètes. L’énoncé dit « par mitoses » : le thalle (II) est déjà en ${N1}.`, "Relis ce que l’énoncé dit des cellules (b₁) et (b₂)."],
    ["Dans la cellule (c)", false, "Tu as suivi la tavelure. Ici (c) se divise par mitoses et donne le thalle (I).", "Que devient la cellule (c) ?"]]) } },
{ cle: "bac-thalles", beat: 4, scene: "allo", set: { doc: 1, uni: 1 }, sujet: "justifier une génération", html: () => ty(cite("<b>Thalle I :</b> génération sporogène diploïde « 2n=16 » car il produit des spores haploïdes par méiose (acceptez toute réponse correcte) … (0.5 pt)")) + enonce("allo"),
  text: ["Question 1. Voici la ligne du corrigé pour le thalle (I).", { t: "Quelle phrase écris-tu pour le thalle (II) ?", fort: true }],
  pari: { label: "Réponds", apres: { html: `Le corrigé :${cite("<b>Thalle II :</b> génération gamétogène haploïde « n=8 » car il produit des gamètes par mitose (acceptez toute réponse correcte) … (0.5 pt)")}Tes mots peuvent changer, pas les trois éléments.` }, ...VF([
    [`gamétogène, ${A1}, car il produit des gamètes par mitose`, true, "Oui : le nom, la formule, et <i>car</i> suivi de ce qu’il produit."],
    [`gamétogène, ${A2}, car il produit des gamètes par méiose`, false, `Tu as suivi la règle des animaux. L’énoncé dit « par mitoses » : le thalle (II) est déjà en ${N1}.`, "Par quelle division (b₁) et (b₂) sont-elles produites ?"],
    [`sporogène, ${A1}, car il produit des spores par mitose`, false, "(b₁) et (b₂) s’unissent : ce sont des gamètes. Une spore germe seule.", "Que font (b₁) et (b₂) après leur libération ?"]]) } },
{ cle: "bac-figure", beat: 4, scene: "roue", set: { ...R0, ...REP, rep: "allo", doc: 1 }, ctl: "schema", html: () => enonce("allo"), need: () => S.cySch.allo.n >= REPERES_ALLO.length, needLabel: "Pose les sept légendes",
  text: ["Question 2. Trace d’abord ton cercle en entier sur une feuille.", { t: "Puis affiche le cercle, pose les sept légendes, et compare.", fort: true }] },
{ cle: "bac-type", beat: 4, scene: "roue", set: { ...R0, ...REP, rep: "allo", pl: 7 }, sujet: "nommer le type", html: () => enonce("allo"),
  text: ["Dernière ligne : le type, avec une phrase pour le justifier.", { t: "Laquelle écris-tu ?", fort: true }],
  pari: { label: "Réponds", ...VF([
    [`Haplodiplophasique : un thalle en\u00a0${N2}, un thalle en\u00a0${N1}`, true, "Oui : 0,25 pour le type. La phrase n’est pas demandée ici ; elle montre que tu ne devines pas."],
    [`Diplophasique : l’énoncé donne la formule ${A2}`, false, `La formule d’une espèce s’écrit en ${N2}. Elle ne dit pas ce qui est vécu en ${N1}.`, `Le thalle (II) est-il en ${N1} ou en ${N2} ?`],
    [`Haplophasique : les spores et les gamètes sont en\u00a0${N1}`, false, `C’est vrai aussi d’autres cycles. Il faut regarder les corps : le thalle (I) est en ${N2}.`, `Y a-t-il un corps en ${N2} ?`]]) } },

/* ===== 5. à toi : 2025 normale, 2023 rattrapage, 2021 normale ===== */
{ cle: "bac2-generations", beat: 5, scene: "coelo", tag: "SM-A, 2025 normale", set: { doc: 1, vrac: 0, sch: 0, fig: 0 }, sujet: "justifier une génération", html: () => enonce("coelo", true),
  text: ["Question 1, avec les choix de la version adaptée de la même épreuve.", { t: "« Dans le cycle du parasite étudié, le [[mycelium|mycélium]] \"D\" représente la génération : »", fort: true }],
  pari: { label: "Réponds : la génération du mycélium \"D\"", fixe: true, apres: { html: `À toi pour "B" : <i>génération … car il produit … qui …</i>${volet("Voir les deux lignes du corrigé", cite("<b>Mycélium \"B\" :</b> génération sporogène car il produit les spores (d) qui germent pour donner la génération gamétogène … (0.5 pt)", "<b>Mycélium \"D\" :</b> génération gamétogène car il produit les gamètes (a) et (a') qui fusionnent pour donner le zygote (b) … (0.5 pt)") + `<p>Ce corrigé n’écrit pas ${N1} et ${N2} ici.</p>`)}` }, ...VF([
    ["gamétogène diploïde qui produit les gamètes", false, `Le rôle est bon, pas la formule. Deux générations alternent, comme chez la fougère : celle qui donne les gamètes est en ${N1}.`, `Chez la fougère, la lame est-elle en ${N1} ou en ${N2} ?`],
    ["gamétogène haploïde qui produit les gamètes", true, `Oui : (a) et (a') fusionnent, ce sont des gamètes. Deux générations alternent, comme chez la fougère : celle qui donne les gamètes est en ${N1}.`],
    ["sporogène diploïde qui produit les spores", false, "(a) et (a') fusionnent : ce sont des gamètes, pas des spores. Revois aussi la formule.", "Que font (a) et (a') ?"],
    ["sporogène haploïde qui produit les spores", false, "Tu as la bonne formule. Mais (a) et (a') fusionnent : ce sont des gamètes.", "Que font (a) et (a') ?"]]) } },
{ cle: "bac2-cycle", beat: 5, scene: "coelo", set: { doc: 0, vrac: 1, sch: 0, fig: 0 }, sujet: "trouver la méiose", html: () => enonce("coelo"),
  text: ["Question 2. Range les lettres en rond sur ta feuille, dans l’ordre de la vie.", "L’énoncé ne dit pas où est la méiose : on la déduit des rôles.", { t: "Où l’écris-tu ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { vrac: 0, sch: 1 }, d: 1000 }], apres: { html: "L’énoncé ne place pas la méiose. Le corrigé la place entre \"C\" et (d) : 0,75 pt pour ce schéma." }, ...VF([
    ["Entre \"C\" et (d)", true, `Oui, comme le corrigé. (d) germe sans s’unir : c’est une spore, et "B", né de (b), est la génération sporogène, en ${N2}.`],
    ["Entre \"D\" et \"A\"", false, `Tu as mis la méiose avant les gamètes. "D" est la génération gamétogène, déjà en ${N1} : ses gamètes viennent d’une mitose.`, "Laquelle germe sans s’unir : (a) ou (d) ?"],
    ["Entre (b) et \"B\"", false, "Tu as suivi la tavelure. Ici (b) devient d’abord un mycélium, \"B\", qui donne les spores.", "Que devient (b) dans la larve ?"]]) } },
{ cle: "bac2-figure", beat: 5, scene: "coelo", set: { doc: 1, vrac: 0, sch: 0, fig: 0 }, sujet: "la figure du parasite", html: () => enonce("coelo"),
  text: ["Question 3. Trace le cycle chromosomique sur ta feuille, avec son type.", { t: "Sur ton dessin, qu’as-tu mis du côté du trait simple ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { doc: 0, fig: 1 }, d: 1000 }], apres: { html: `Type : cycle ${type(CYCLES.coelomomyces)} (0,25 pt), après la figure (0,75 pt).${liste()}${volet("Les trois cercles de la version adaptée", troisCercles())}` }, ...VF([
    ["(d), \"D\", (a) et (a')", true, `Oui : tout ce qui va de la méiose à la fécondation est en ${N1}.`],
    ["\"B\", \"C\" et (d)", false, `Tu as mis en ${N1} ce qui vient de (b) avant la méiose. Le trait simple commence après elle.`, "Quel trait part de la cellule (b) ?"],
    ["(a), (a') et (b)", false, `(b) naît de la fécondation : elle est déjà en ${N2}.`, "(b) est-elle avant ou après la fécondation ?"]]) } },
{ cle: "bac3-cellules", beat: 5, scene: "helix", tag: "SM-A, 2023 rattrapage", set: { doc: 1, fig: 0 }, sujet: "la formule d’une cellule", html: () => enonce("helix", true),
  text: ["L’énoncé dit combien l’escargot a de chromosomes. La cellule (b₁) grossit et devient (b₂).", "(b₂) « subit deux divisions successives pour donner des cellules (b₃) ».", { t: "Quelle est la formule de (b₂), et pourquoi ?", fort: true }],
  pari: { label: "Réponds : la formule de (b₂), et pourquoi", apres: { html: `Le corrigé, 0,25 pt par ligne :<table class="cy-tab"><thead><tr><th>Cellule</th><th>Formule</th><th>Justification</th></tr></thead><tbody><tr><td>(a₁)</td><td>2n = 54</td><td>cellule germinale mère qui va subir la méiose</td></tr><tr><td>(a₂)</td><td>n = 27</td><td>cellule qui résulte de la méiose</td></tr><tr><td>(b₁)</td><td>2n = 54</td><td>cellule germinale mère qui augmente la taille sans subir la méiose</td></tr><tr><td>(b₂)</td><td>2n = 54</td><td>cellule germinale mère qui va subir la méiose</td></tr></tbody></table>« Sans subir la méiose » : comprends « pas encore ».` }, ...VF([
    [`${H2}, car elle va subir la méiose`, true, "Oui : les deux divisions successives sont la méiose, et (b₂) est encore avant."],
    [`${H1}, car elle est déjà un gamète`, false, "Tu as sauté une étape. Le gamète est (b₃), après les deux divisions.", "(b₂) est-elle avant ou après les deux divisions ?"],
    [`${H2}, car elle sort de la méiose`, false, `La formule est juste, pas la raison. Sortie de la méiose, elle serait en ${N1}.`, "Les deux divisions viennent-elles avant (b₂), ou après elle ?"],
    [`${N2}\u00a0=\u00a0${2 * nombre(HX, 1)}, car elle a beaucoup grossi`, false, "Elle a grossi en gardant ses chromosomes. Des réserves dans le cytoplasme ne changent pas leur nombre.", "Que met (b₁) en réserve : des chromosomes ?"]]) } },
{ cle: "bac3-figure", beat: 5, scene: "helix", set: { doc: 1, fig: 0 }, sujet: "la figure de l’escargot", html: () => enonce("helix"),
  text: ["Question 2. Trace le cycle chromosomique de l’escargot sur ta feuille, avec son type.", { t: "Sur ton dessin, où est la méiose ?", fort: true }],
  pari: { label: "Réponds", reveal: [{ p: { doc: 0, fig: 1 }, d: 1000 }], apres: { html: `Type : cycle ${type(HX)} (0,25 pt), après la figure (0,75 pt). Chaque gamète sort de sa propre méiose : deux symboles, même si chaque escargot est mâle et femelle.${liste()}` }, ...VF([
    ["Deux fois, juste avant la fécondation", true, `Oui : un corps en ${H2}, et seuls les gamètes sont en ${H1}.`],
    ["Une fois, juste avant la fécondation", false, "La place est bonne. Mais chaque gamète sort de sa propre méiose : il en faut deux.", "Combien de gamètes arrivent à la fécondation ?"],
    ["Deux fois, juste après la fécondation", false, `Alors l’œuf ferait sa méiose aussitôt, et l’escargot serait en ${N1}. Or ${H2}.`, `Le corps de l’escargot est-il en ${N1} ou en ${N2} ?`]]) } },
{ cle: "seul", beat: 5, scene: "anti", tag: "SM-A, 2021 normale", set: { doc: 1, fig: 0 }, sujet: "le lieu de la méiose", html: () => enonce("anti", true),
  text: ["Un cycle sans aide. Lis l’énoncé, réponds sur ta feuille, puis trace le cercle entier.", { t: "Sur ton dessin, où est la méiose ?", fort: true }],
  pari: { label: "Réponds : où est la méiose ?", reveal: [{ p: { doc: 0, fig: 1 }, d: 1000 }],
    apres: { html: `Le corrigé, question 1 puis 2 :${cite("La méiose : se déroule au niveau du thalle III. (accepter : au niveau de l’élément f) … (0.25 pt)", "La fécondation : se déroule au niveau du thalle II … (0.25 pt)")}${cite("Le thalle I ; gamétophyte mâle : issue du développement de la spore (g) et produit les gamètes mâles (a) … (0.5 pt)", "Le thalle II ; gamétophyte femelle : issue du développement de la spore (g) et produit les gamètes femelles (b). … (0.5 pt)", "Le thalle III ; sporophyte : issue du développement du zygote (c) et produit des spores (g). … (0.5 pt)")}Question 3 : la figure (0,75 pt) et « type du cycle : ${type(CYCLES.antithamnion)} » (0,25 pt).${liste()}<p>Le corrigé ne parle pas des cellules (e). Réponse de la leçon : elles sont en ${N2}, car la méiose vient plus tard.</p>` }, ...VF([
    ["Au thalle III, qui donne les cellules (g)", true, "Oui, c’est la réponse du corrigé. Chaque élément (f) libère « 4 cellules (g) », la marque d’une méiose, et chacune germe."],
    ["À l’organe (d), qui donne les cellules (e)", false, "Tu as pris des cellules qui se dispersent pour des spores de méiose. Il n’y a qu’une méiose par tour, et les « 4 cellules (g) » la placent plus loin.", "Relis comment (c) devient l’organe (d) : par quelle division ?"],
    ["Au thalle I, qui donne les cellules (a)", false, `(a) est un gamète, et le thalle I vient d’une cellule (g). Il est déjà en ${N1} : ses gamètes viennent d’une mitose.`, "D’où vient le thalle I ?"]]) } },
{ cle: "bac-redige", beat: 5, scene: "roue", tag: "SM-A, 2019 rattrapage", set: { ...R0, trait: 0, sym: 0, sens: 1, cas: "derbesia" }, sujet: "les formules et le cycle de Derbesia", html: () => enonce("derbesia", true),
  text: ["Une algue verte, et deux questions du même exercice.", { t: "Rédige les deux réponses, avec le cercle tracé en entier.", fort: true }],
  redige: { sur: 1.25, consigne: "Prends une feuille : écris les deux formules, trace le cercle, nomme le type. Ensuite, on compare.", p: { trait: 1, sym: 1, et: 1 },
    indices: ["Pars de la fusion des deux gamètes : quelle formule a le zygote ? Suis-le jusqu’à la méiose que le texte nomme.", "Le trait est double de la fécondation à la méiose, simple ensuite. Combien de corps poussent, et de quel côté ?"],
    lignes: [
      { t: `J’ai écrit que le sporophyte filamenteux est diploïde, ${N2}.`, p: 0.25 },
      { t: `J’ai écrit que les plantes du stade Halicystis, mâles ou femelles, sont haploïdes, ${N1}.`, p: 0.25 },
      { t: "Sur mon cercle, la fécondation donne le zygote, et le trait double va jusqu’à la méiose en passant par le sporophyte.", p: 0.25 },
      { t: "Après la méiose viennent les spores (les zoospores), puis le trait simple avec le gamétophyte et les gamètes.", p: 0.25 },
      { t: "J’ai écrit le type : haplodiplophasique.", p: 0.25 }],
    note: "Le corrigé donne 0,25 pt par formule, 0,5 pt au cercle entier et 0,25 pt au type. Le partage du cercle en deux lignes est le nôtre. « Diploïde » ou « 2n », les deux se valent ; un cercle tourné autrement est juste aussi." } },

/* ===== 6. bilan ===== */
{ cle: "q1", beat: 6, scene: "feuille", tag: "SM-A, 2023 normale", set: { page: "spore", rv: 0 }, sujet: "spore ou gamète",
  text: ["Une question de Partie I, à 0,5 pt.", { t: "« Lors du cycle de développement, les spores : »", fort: true }],
  pari: { label: "Réponds", fixe: true, reveal: [{ p: { rv: 1 }, d: 700 }], ...VF([
    ["haploïdes fusionnent pour donner des structures diploïdes", false, "Tu as décrit des gamètes. Une spore germe seule.", "Qui fusionne, la spore ou le gamète ?"],
    ["diploïdes fusionnent pour donner des structures diploïdes", false, `Une spore ne fusionne pas. Et deux cellules en ${N2} donneraient 4<i>n</i>.`, "Qui fusionne, la spore ou le gamète ?"],
    ["haploïdes germent pour donner des structures haploïdes", true, "Oui : une spore germe seule, par mitoses, et le nombre est gardé."],
    ["diploïdes germent pour donner des structures haploïdes", false, "La germination se fait par mitoses : le nombre est gardé.", "La mitose change-t-elle le nombre ?"]]) } },
{ cle: "fin", beat: 6, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
  text: ["Une vie de fougère, c’est deux corps. La poussière menait à celui qu’on ne remarque pas.", { t: "Méiose, fécondation, méiose, fécondation : à chaque tour, l’espèce garde son nombre de chromosomes.", fort: true }], html: () => finHTML() },
];

/* ---------- les mots ---------- */
const mots = {
  spore: { t: "spore", d: `Au bac : « Cellule généralement haploïde capable de se développer pour donner un individu qui produit des gamètes. » (corrigé 2021, rattrapage) Elle germe seule. En 2022, un document écrit ce mot avant la méiose : dessine la spore après.` },
  gamete: { t: "gamète", d: "Au bac : « cellules sexuelles haploïdes mâles ou femelles qui donnent un zygote diploïde après fusion lors de la reproduction sexuée » (corrigé 2023, normale)." },
  gametophyte: { t: "gamétophyte", d: "Au bac : « végétal issu d’une spore destiné à produire les gamètes. » (corrigé 2021, rattrapage) C’est l’autre nom de la génération gamétogène, pour une plante ou une algue." },
  sporophyte: { t: "sporophyte", d: "Le végétal issu de la cellule-œuf, qui produit les spores. C’est l’autre nom de la génération sporogène, pour une plante ou une algue." },
  "cycle-dev": { t: "cycle de développement", d: "Au bac : « Ensemble d’évènements qui se succèdent au cours du développement de l’être vivant depuis la formation de l’œuf d’une génération jusqu’à la formation de l’œuf de la génération suivante » (corrigé 2023, normale)." },
  "cycle-chrom": { t: "cycle chromosomique", d: `Le dessin du nombre de chromosomes sur un tour : la phase en ${N2}, la phase en ${N1}, et les deux événements qui font passer de l’une à l’autre.` },
  haplophase: { t: "haplophase", d: `La phase en ${N1}, de la méiose à la fécondation. Chez un être d’une seule cellule, on regarde si des mitoses ont lieu dans cette phase.` },
  diplophase: { t: "diplophase", d: `La phase en ${N2}, de la fécondation à la méiose. Chez un être d’une seule cellule, on regarde si des mitoses ont lieu dans cette phase.` },
  zygote: { t: "zygote", d: `La cellule-œuf : la première cellule en ${N2}, née de l’union de deux gamètes.` },
  prothalle: { t: "prothalle", d: "Le nom de la petite lame verte de la fougère : son gamétophyte." },
  thalle: { t: "thalle", d: "Un corps sans racine, ni tige, ni feuilles, comme celui d’une algue ou d’un champignon." },
  mycelium: { t: "mycélium", d: "Le corps d’un champignon : un réseau de filaments." },
  ascospore: { t: "ascospore", d: "Une spore née dans un petit sac, l’asque. C’est ainsi que le sujet de 2018 nomme les cellules qui infectent le pommier." },
  haploide: { t: "haploïde", d: `En ${N1} : un seul chromosome de chaque paire. Une cellule peut l’être, un corps entier aussi.` },
  diploide: { t: "diploïde", d: `En ${N2} : les chromosomes vont par paires.` },
  meiose: { t: "méiose", d: `Deux divisions qui se suivent : une cellule en ${N2} donne quatre cellules en ${N1}. Chez l’animal, elles donnent des gamètes ; chez d’autres êtres vivants, des spores.` },
};

/* ---------- la fin ---------- */
const PIEGES = [
  [["spore-gamete", "q1", "bac-thalles", "bac2-generations"], "spore ou gamète", "l’exercice 3"],
  [["meiose-donne", "bac-meiose", "bac2-cycle"], "ce que donne la méiose", "l’exercice 5"],
  [["justifier", "generations"], "la plante la plus visible", "l’exercice 8"],
  [["lame", "tavelure", "rappel"], `un corps entier en ${N1}`, "l’exercice 2"],
  [["deux-cycles", "tracer"], "le bon dessin", "l’exercice 6"],
  [["deux-evenements", "bac3-cellules"], "ce qui change le nombre", "l’exercice 2"],
  [["gametes-lame"], "l’origine des gamètes", "l’exercice 5"],
  [["types", "deux-meioses", "bac-type", "bac3-figure", "bac2-figure", "bac-geste"], "un même cercle pour tous", "l’exercice 7"],
  [["seul"], "les cellules qui se dispersent", "l’exercice 10"],
];
function finHTML() {
  const { phrase } = ctx.bilan(), paris = [];
  if (ctx.rep("semis") != null) paris.push(ctx.rep("semis") === 1 ? "tu avais vu que la poussière ne donne pas une fougère" : "la petite lame verte t’a surpris");
  if (ctx.rep("homme") != null) paris.push(ctx.rep("homme") === 2 ? "tu avais placé la méiose de l’Homme" : "la place de la méiose de l’Homme t’a surpris");
  const rate = PIEGES.filter(([k]) => k.some((c) => ctx.juste(c) === false)).map(([, p, e]) => `<li>Le piège « ${p} » : ${e}.</li>`).join("");
  return ty(`<p class="cy-res">${phrase}</p>${paris.length ? `<div class="pari-k">Tes paris</div><ul class="cy-paris">${paris.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}`
    + `<p class="cy-res">Dans les exercices, des cycles inconnus t’attendent, à dessiner.</p><a class="lien-exos" href="/pilote/cycles/exercices">Faire les exercices →</a>`
    + `<details class="detail"><summary>Voir le détail</summary>${rate ? `<div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${rate}</ol></div>` : ""}`
    + `<div class="next"><div class="pari-k">Les cinq gestes</div><ol><li>Le cercle, et la fécondation à droite.</li><li>Le zygote, juste dessous.</li><li>Deux traits jusqu’à la méiose.</li><li>Un seul trait, d’une seule branche.</li><li>Les noms, les formules, la légende.</li></ol></div></details>`);
}

/* ---------- contrôles par étape ---------- */
const CARTES = [
  { t: `En ${N1}, seulement les gamètes.`, ty: "diplophasique", lu: `Un corps en ${N2}. Puis la méiose, les gamètes, et tout de suite la fécondation.`, ko: `Ici, un corps pousse encore en ${N1} après la méiose. Rapproche-la de la fécondation qui suit.` },
  { t: `En ${N2}, seulement la cellule-œuf.`, ty: "haplophasique", lu: `Tout de suite la méiose. Puis un corps en ${N1}.`, ko: `Ici, un corps pousse en ${N2} avant la méiose. Colle-la à la cellule-œuf.` },
  { t: `Un corps en ${N2}, puis un corps en ${N1}.`, ty: "haplodiplophasique", lu: `De la fécondation à la méiose, un corps en ${N2}. De la méiose à la fécondation, un corps en ${N1}.`, ko: "Ici, une seule des deux phases a un corps. Écarte la méiose de la fécondation." },
];
const accroche = (v) => (v <= 0.15 ? 0.1 : v >= 0.85 ? 0.9 : v);
const heure = (m) => { const h = Math.round(3 + 12 * m) % 12; return `méiose à ${h || 12} heures`; };
const CTL = {
  // les trois vies : on règle la place de la méiose, puis on valide ; la lecture ne paraît qu'après
  glisser: { html: (st) => { if (S.vu[st.k] === false) Object.assign(S.cyG, { carte: 0, err: 0, dit: "" }); return ty(`<div class="cy-carte" id="cycarte"></div><p class="ctl-note" id="cynote" aria-live="polite"></p><div class="ctl cy-regle"><button type="button" class="ctl-btn alt" id="cymontre" hidden disabled>Montre-moi</button><button type="button" class="cy-pas" id="cymoins" aria-label="Reculer la méiose">−</button><label class="cy-cur"><span>Place de la méiose</span><input type="range" id="cym" min="0.1" max="0.9" step="0.05" value="0.5"></label><button type="button" class="cy-pas" id="cyplus" aria-label="Avancer la méiose">+</button><button type="button" class="ctl-btn" id="cyval">Valider</button></div>`); },
    init() {
      const sc = scenes.roue, r = $("#cym"), G = S.cyG;
      const dire = (m) => r.setAttribute("aria-valuetext", heure(m));
      const poser = (v) => { const m = accroche(clamp(Math.round(v * 20) / 20, 0.1, 0.9)); ctx.stop(); sc.p.cas = "glisser"; sc.p.m = m; sc.render(); r.value = String(m); dire(m); };
      const voir = () => { const fini = G.carte >= 3; $("#cycarte").innerHTML = ty(fini ? "<b>Les trois vies sont réglées.</b>" : `<span class="cy-num">Vie ${G.carte + 1} sur 3</span><b>${CARTES[G.carte].t}</b>`);
        const b = $("#cymontre"), on = !fini && G.err >= 2; b.hidden = !on; b.disabled = !on; $("#cyval").disabled = fini; $("#cynote").innerHTML = ty(G.dit + (fini ? "<br>Le cercle ne mesure pas le temps : il montre ce qui est vécu." : "")); };
      const reussi = (aide) => { const c = CARTES[G.carte]; G.carte++; G.err = 0; if (G.carte >= 3) G.fini = true; G.dit = `${aide ? "" : "Oui. "}${c.lu}`; voir(); ctx.majNav(); };
      r.addEventListener("input", () => poser(+r.value));
      $("#cymoins").addEventListener("click", () => poser(sc.p.m <= 0.1501 ? 0.1 : sc.p.m >= 0.8999 ? 0.8 : sc.p.m <= 0.2001 ? 0.1 : sc.p.m - 0.05));
      $("#cyplus").addEventListener("click", () => poser(sc.p.m <= 0.1001 ? 0.2 : sc.p.m + 0.05));
      $("#cyval").addEventListener("click", () => { if (G.carte >= 3) return; if (typeDeM(sc.p.m) === CARTES[G.carte].ty) reussi(false); else { G.err++; G.dit = CARTES[G.carte].ko; voir(); } });
      $("#cymontre").addEventListener("click", () => { if (G.carte >= 3) return; const m = M_TYPE[CARTES[G.carte].ty]; ctx.stop(); r.value = String(m); dire(m); ctx.tween(sc, { m }, 900); reussi(true); });
      dire(+r.value); voir();
    } },
  // un cercle à légender : un repère à la fois ; une légende fausse se grise et reçoit un indice
  schema: { html: (st) => { const k = st.cle === "symboles" ? "symb" : "allo", R = k === "symb" ? REPERES_SYMB : REPERES_ALLO; const L = [...R.map((x) => x.t), ...(k === "symb" ? Object.keys(EN_TROP_SYMB) : [])].sort((a, b) => a.localeCompare(b, "fr"));
      return `${k === "allo" && !S.cySch.allo.trace ? '<div class="ctl" id="cytrace"><button type="button" class="ctl-btn">J’ai tracé mon cercle</button></div>' : ""}<p class="ctl-note" id="cysch" aria-live="polite"></p><div class="ctl" id="cyleg"><div class="cy-chips" role="group" aria-label="Les légendes">${L.map((t) => `<button type="button" class="cy-chip ctl-btn" data-leg="${t}">${t.replace(/\((2?)n\)/, "($1<i>n</i>)")}</button>`).join("")}</div></div><div id="cyfin"></div>`; },
    init(st) {
      const k = st.cle === "symboles" ? "symb" : "allo", R = k === "symb" ? REPERES_SYMB : REPERES_ALLO, Z = S.cySch[k], sc = scenes.roue;
      const suite = k === "symb" ? `<p class="cy-suite">Au centre, deux noms de plus : ceux des corrigés de 2021 et de 2022. D’autres corrigés écrivent « phase haploïde » et « phase diploïde ».</p>`
        : `<p class="cy-suite">Tu peux tourner ton cercle : un corrigé dit « Accepter toute représentation correcte ». Prends quand même une habitude : la fécondation à droite.</p>${liste()}<p class="cy-suite">Cette liste est la nôtre. Le corrigé donne 0,75 pour la figure entière.</p>`;
      const sync = (msg) => { const n = Z.n, fini = n >= R.length, att = k === "allo" && !Z.trace; sc.render(); $("#cyleg").style.display = $("#cysch").style.display = att ? "none" : "";
        root.querySelectorAll("[data-leg]").forEach((b) => { const t = b.dataset.leg, place = R.findIndex((x) => x.t === t), pose = place >= 0 && place < n; b.disabled = att || fini || pose || Z.ko.has(t); b.classList.toggle("cy-place", pose); });
        $("#cysch").innerHTML = ty((msg ? msg + "<br>" : "") + (fini ? "<b>Les sept légendes sont posées.</b>" : `<b>Repère ${n + 1} : quelle légende ?</b>`)); $("#cyfin").innerHTML = fini ? ty(suite) : ""; };
      root.querySelectorAll("[data-leg]").forEach((b) => b.addEventListener("click", () => {
        const n = Z.n; if (n >= R.length) return; const t = b.dataset.leg;
        if (t === R[n].t) { Z.n = n + 1; Z.ko = new Set(); sync(`${n + 1}. ${t} : juste.`); ctx.majNav(); }
        else { Z.ko.add(t); sync(`Pas « ${t} » ici. ${(k === "symb" && EN_TROP_SYMB[t]) || R[n].i}`); }
        // la légende posée se grise : le clavier continue sur la suivante
        const s = root.querySelector("[data-leg]:not([disabled])"); if (s) s.focus({ preventScroll: true });
      }));
      const tr = $("#cytrace"); if (tr) tr.querySelector("button").addEventListener("click", () => { Z.trace = true; tr.remove(); sync(""); const s = root.querySelector("[data-leg]"); if (s) s.focus({ preventScroll: true }); });
      sync("");
    } },
  // les gestes, ligne à ligne, dans la police de l'interface
  lignes: { html: () => "", init(st) { root.querySelectorAll("#body .deriv li").forEach((li) => { const x = st.deriv[+li.dataset.l], m = li.querySelector(".m"); if (m && x && x.h) { m.innerHTML = ty(x.h); m.dataset.done = "1"; m.classList.add("cy-ligne"); } }); } },
};

return { BEATS, STEPS, CTL, mots, autrement: AUTREMENT, reset() { neuf(); },
  plain: (s) => s.replace(/\b2n\b/g, "2 n").replace(/₁/g, " 1").replace(/₂/g, " 2").replace(/₃/g, " 3") };
});
}
