/**
 * Catalogue d'apprentissage de la leçon `genie-genetique` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/genie-genetique-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/genie-genetique.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-11-24). Aucun de ces fichiers n'est modifié.
 * Le contrôle `web/scripts/apprentissage-catalogue.mjs` vérifie que chaque `cle`, chaque option
 * (nombre, ordre, début du texte, option juste), chaque gabarit et chaque libellé d'erreur existe
 * encore : si la leçon change, ce catalogue échoue au lieu de dériver
 * en silence.
 *
 * Étiquettes : mêmes règles que `logarithme.ts`. Une option fausse reçoit un identifiant de
 * conception (registre dans `graphe-transversal.ts`) seulement quand son texte et son `fb` montrent
 * sans ambiguïté cette erreur de raisonnement ; « inattention » pour un compte, une lecture ou un
 * signe isolé ; « aucune » sinon (on préfère ne rien dire que d'attribuer une idée fausse au
 * hasard), et pour l'option juste. Les paris sans bonne réponse (`juste: null`) ne sont jamais notés.
 * Capacités : celles des gabarits de la leçon qui exercent le même geste ; les paris de découverte
 * (posés avant que la leçon enseigne la règle) n'en portent aucune.
 */
import type { CatalogueLecon } from "../apprentissage";

const C1 = ["svt-svt 2.3.1"];
const C2 = ["svt-svt 2.3.2"];
const C3 = ["svt-svt 2.3.3"];
const C12 = ["svt-svt 2.3.1", "svt-svt 2.3.2"];

export const GENIE_GENETIQUE: CatalogueLecon = {
  lecon: "genie-genetique",
  matiere: "svt",
  signature:
    "galle,v-savoir,adn-t,modification,insuline,plasmide,defense,site,palindrome,coupure,bouts-collants,sortir-gene,autre-enzyme,meme-enzyme,appariement,ligase,transfert,selection,rappel,code-commun,trois-insulines,pas-humaine,desarme,plante-entiere,bt,cible,manger,v-etapes,schema,bac-doc,bac-enzyme,bac-2,bac-2-prot,bac-2-concl,bac-p1-vf,bac-redige,fin",
  questions: {
    galle: { capacites: [], juste: null, options: [{ t: "un produit de la bactérie, resté", e: "aucune" }, { t: "un segment d’ADN de la bactérie,", e: "aucune" }, { t: "une bactérie cachée entre les ce", e: "aucune" }] },
    "v-savoir": { capacites: [], juste: 0, options: [{ t: "3′-TACGG-5′", e: "aucune" }, { t: "5′-TACGG-3′", e: "gg.brin-sens" }, { t: "3′-UACGG-5′", e: "gg.u-dans-adn" }] },
    "adn-t": { capacites: C1, juste: 0, options: [{ t: "des gènes, lus par la cellule :", e: "aucune" }, { t: "des gènes de division de bactéri", e: "gg.cellule-devient-bacterie" }, { t: "des hormones de croissance de la", e: "gg.proteine-pour-gene" }] },
    modification: { capacites: C1, juste: 0, options: [{ t: "son ADN porte un gène venu d’un", e: "aucune" }, { t: "son ADN porte un gène de plus, v", e: "gg.gene-non-lu" }, { t: "un de ses gènes a été remplacé p", e: "gg.gene-remplace" }] },
    insuline: { capacites: [], juste: null, options: [{ t: "de cellules humaines cultivées", e: "aucune" }, { t: "d’une fabrication chimique", e: "aucune" }, { t: "du pancréas d’autres animaux", e: "aucune" }] },
    plasmide: { capacites: C1, juste: 0, options: [{ t: "la bactérie copie le plasmide av", e: "aucune" }, { t: "le plasmide fabrique lui-même la", e: "gg.plasmide-mal-compris" }, { t: "pour stocker le gène : il ira en", e: "gg.plasmide-mal-compris" }] },
    defense: { capacites: [], juste: null, options: [{ t: "à digérer l’ADN de leur nourritu", e: "aucune" }, { t: "à couper l’ADN des virus qui les", e: "aucune" }, { t: "à couper leur propre chromosome", e: "aucune" }] },
    palindrome: { capacites: C1, juste: 0, options: [{ t: "5′-GAATTC-3′", e: "aucune" }, { t: "5′-CTTAAG-3′", e: "gg.brin-sens" }, { t: "5′-AATTCG-3′", e: "inattention" }] },
    coupure: { capacites: [], juste: null, options: [{ t: "face à face, au début du site", e: "aucune" }, { t: "décalées, à deux bouts opposés d", e: "aucune" }, { t: "face à face, au milieu du site", e: "aucune" }] },
    "bouts-collants": { capacites: C1, juste: 0, options: [{ t: "ils s’apparient : en face de cha", e: "aucune" }, { t: "ils ne s’apparient pas : ils por", e: "gg.bouts-meme-sequence" }, { t: "ils ne s’apparient pas : seul un", e: "aucune" }] },
    "sortir-gene": { capacites: C1, juste: 0, options: [{ t: "EcoRI : ses deux sites encadrent", e: "aucune" }, { t: "BamHI : un seul site, donc la pa", e: "gg.couper-dans-codante" }, { t: "les deux : plus de coupures, un", e: "gg.couper-plus" }] },
    "autre-enzyme": { capacites: [], juste: null, options: [{ t: "un bout refermé : les deux ont q", e: "aucune" }, { t: "un bout non refermé : toutes les", e: "aucune" }, { t: "un bout refermé : une partie des", e: "aucune" }] },
    "meme-enzyme": { capacites: C1, juste: 0, options: [{ t: "un seul morceau : l’anneau s’ouv", e: "aucune" }, { t: "deux morceaux : une coupure fait", e: "gg.circulaire-lineaire" }, { t: "plusieurs morceaux : EcoRI coupe", e: "gg.enzyme-partout" }] },
    appariement: { capacites: C1, juste: 0, options: [{ t: "des liaisons : à chaque jonction", e: "aucune" }, { t: "rien : l’appariement des bases s", e: "gg.appariement-suffit" }, { t: "des bases : la coupure en a enle", e: "gg.coupure-retire" }] },
    ligase: { capacites: C1, juste: 0, options: [{ t: "une enzyme qui relie deux nucléo", e: "aucune" }, { t: "l’enzyme de restriction, qui agi", e: "gg.coupure-collage-confondus" }, { t: "une enzyme qui renforce les liai", e: "gg.ligase-appariement" }] },
    transfert: { capacites: C1, juste: 0, options: [{ t: "un plasmide de plus, à côté de s", e: "aucune" }, { t: "un plasmide qui se fond dans son", e: "gg.plasmide-mal-compris" }, { t: "un plasmide dont le gène prend l", e: "gg.gene-remplace" }] },
    selection: { capacites: [], juste: null, options: [{ t: "toutes : l’antibiotique les rend", e: "aucune" }, { t: "celles qui ont le plasmide : il", e: "aucune" }, { t: "aucune : l’antibiotique tue les", e: "aucune" }] },
    rappel: { capacites: C1, juste: 0, options: [{ t: "deux bouts AATT, qui s’apparient", e: "aucune" }, { t: "deux bouts AATT : la même séquen", e: "gg.bouts-meme-sequence" }, { t: "deux bouts droits, sans base lib", e: "gg.coupure-droite" }] },
    "code-commun": { capacites: C1, juste: 0, options: [{ t: "une insuline humaine : avec la m", e: "aucune" }, { t: "une autre protéine : la bactérie", e: "gg.code-propre" }, { t: "une insuline différente : elle u", e: "gg.code-propre" }] },
    "trois-insulines": { capacites: C2, juste: 0, options: [{ t: "celle de la bactérie", e: "aucune" }, { t: "celle de bœuf", e: "gg.lecture-inversee" }, { t: "celle de porc", e: "gg.donnees-non-exploitees" }] },
    "pas-humaine": { capacites: C1, juste: 0, options: [{ t: "une protéine humaine de plus : t", e: "aucune" }, { t: "elle devient en partie humaine :", e: "gg.bacterie-humaine" }, { t: "elle perd ses propres protéines", e: "gg.gene-remplace" }] },
    desarme: { capacites: C1, juste: 0, options: [{ t: "remplacer les gènes de la galle", e: "aucune" }, { t: "garder les gènes de la galle et", e: "aucune" }, { t: "renoncer à cette bactérie : elle", e: "gg.agro-maladie" }] },
    "plante-entiere": { capacites: C1, juste: 0, options: [{ t: "toutes : avant chaque mitose, l’", e: "aucune" }, { t: "celles de la tige : là où la bac", e: "aucune" }, { t: "la cellule de départ seulement :", e: "gg.non-herite" }] },
    bt: { capacites: C1, juste: 0, options: [{ t: "un gène qui fait fabriquer une p", e: "aucune" }, { t: "la bactérie Bt entière, qui vit", e: "gg.cellule-devient-bacterie" }, { t: "un insecticide pulvérisé, qui en", e: "gg.proteine-pour-gene" }] },
    cible: { capacites: C2, juste: 0, options: [{ t: "elle n’agit que sur les animaux", e: "aucune" }, { t: "elle agit sur tout animal qui en", e: "gg.toxine-tout-animal" }, { t: "elle n’agit que sur les petits a", e: "gg.donnees-non-exploitees" }] },
    manger: { capacites: [], juste: 0, options: [{ t: "la digestion découpe l’ADN mangé", e: "aucune" }, { t: "les gènes mangés entrent dans no", e: "gg.manger-ogm" }, { t: "les gènes mangés entrent dans le", e: "gg.manger-ogm" }] },
    "v-etapes": { capacites: C3, juste: 0, options: [{ t: "isoler le gène → ouvrir le plasm", e: "aucune" }, { t: "isoler le gène → ouvrir le plasm", e: "gg.tri-avant-entree" }, { t: "isoler le gène → relier gène et", e: "gg.ligase-avant-coupure" }] },
    "bac-doc": { capacites: C1, juste: 0, options: [{ t: "Repérer les sites qui encadrent", e: "aucune" }, { t: "Écrire l’ARNm de la partie codan", e: "gg.reflexe-arnm" }, { t: "Choisir l’enzyme qui coupe le pl", e: "gg.couper-plus" }] },
    "bac-enzyme": { capacites: C1, juste: 0, options: [{ t: "Le plasmide a un site EcoRI : on", e: "aucune" }, { t: "Le plasmide porte un site BamHI", e: "gg.deux-enzymes" }, { t: "On coupe le gène avec EcoRI et o", e: "gg.coupure-collage-confondus" }] },
    "bac-2": { capacites: C12, juste: 0, options: [{ t: "Les lots 1 et 2 poussent, pas le", e: "aucune" }, { t: "Le lot 1 pousse, pas les lots 2", e: "gg.pousse-produit" }, { t: "Les lots 1, 2 et 3 poussent tous", e: "gg.donnees-non-exploitees" }] },
    "bac-2-prot": { capacites: C12, juste: 0, options: [{ t: "Le plasmide du lot 1 porte le gè", e: "aucune" }, { t: "Un plasmide suffit : toute bacté", e: "gg.plasmide-suffit" }, { t: "La bactérie du lot 1 est devenue", e: "gg.bacterie-humaine" }] },
    "bac-2-concl": { capacites: C12, juste: 0, options: [{ t: "Elle a reçu un gène étranger, l’", e: "aucune" }, { t: "Elle a reçu un plasmide, comme c", e: "gg.modification-lots-confondus" }, { t: "Elle a réagi à l’antibiotique, q", e: "gg.antibiotique-provoque" }] },
    "bac-p1-vf": { capacites: C1, juste: 0, options: [{ t: "(d, Vrai) : un anneau d’ADN, à p", e: "aucune" }, { t: "(d, Faux) : le plasmide fait par", e: "gg.plasmide-chromosome" }, { t: "(d, Faux) : le plasmide est une", e: "gg.plasmide-arn" }] },
  },
  gabarits: {
    "bouts-collants": {
      capacites: ["svt-svt 2.3.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "site lu de 3′ vers 5′": "gg.brin-sens",
        "site entier pris pour le bout collant": "inattention",
        "un morceau par coupure": "gg.morceau-par-coupure",
        "coupure droite": "gg.coupure-droite",
        "même séquence crue non appariable": "gg.bouts-meme-sequence",
      },
    },
    "choisir-enzyme": {
      capacites: ["svt-svt 2.3.1"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "l’enzyme qui coupe dans la partie codante": "gg.couper-dans-codante",
        "celle qui coupe le plus": "gg.couper-plus",
        "deux enzymes différentes": "gg.deux-enzymes",
        "site du plasmide dans le gène de résistance": "gg.site-dans-resistance",
      },
    },
    "plasmide-coupe": {
      capacites: ["svt-svt 2.3.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "circulaire traité comme linéaire": "gg.circulaire-lineaire",
        "un seul bout compté par coupure": "inattention",
        "un site compté pour deux coupures": "gg.site-deux-coupures",
        "une coupure retire le gène": "gg.coupure-retire",
        "morceau mal lu sur l’anneau": "inattention",
      },
    },
    "selection": {
      capacites: ["svt-svt 2.3.1", "svt-svt 2.3.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "l’antibiotique rend résistant": "gg.antibiotique-resistance",
        "lots que l’antibiotique arrête retenus": "inattention",
        "tous ceux qui poussent produisent": "gg.pousse-produit",
        "gène sans résistance supposé pousser": "gg.gene-sans-resistance",
      },
    },
    "etapes-schema": {
      capacites: ["svt-svt 2.3.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "ligase avant la coupure": "gg.ligase-avant-coupure",
        "tri avant l’entrée du plasmide": "gg.tri-avant-entree",
        "ADN du noyau pris pour le plasmide Ti": "gg.adn-noyau-adn-t",
        "plasmide pris pour le chromosome": "gg.plasmide-chromosome",
        "ADN du noyau pris pour la bactérie entière": "gg.adn-noyau-adn-t",
        "ADN-T pris pour la bactérie entière": "gg.adn-t-bacterie",
        "plasmide Ti pris pour l’ADN du noyau": "gg.adn-noyau-adn-t",
        "ADN du noyau pris pour l’ADN-T": "gg.adn-noyau-adn-t",
      },
    },
    "modification": {
      capacites: ["svt-svt 2.3.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "le receveur devenu donneur": "gg.bacterie-humaine",
        "le gène étranger remplace un gène": "gg.gene-remplace",
        "gène partagé sans être copié": "gg.non-herite",
        "changement non héritable": "gg.non-herite",
        "un gène de plus oublié": "gg.gene-sans-resistance",
      },
    },
    "importance": {
      capacites: ["svt-svt 2.3.2"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "toxicité généralisée à tout animal": "gg.toxine-tout-animal",
        "données non exploitées": "gg.donnees-non-exploitees",
        "conclure sans les données": "gg.conclusion-sans-donnees",
        "lecture inversée du tableau": "gg.lecture-inversee",
      },
    },
    "definitions": {
      capacites: ["svt-svt 2.3.1"], niveau: 1, optionsQcm: 2,
      erreurs: {
        "modification sans changement d’ADN": "gg.modification-sans-adn",
        "ligase confondue avec enzyme de restriction": "gg.coupure-collage-confondus",
        "énoncé exact refusé": "inattention",
        "plasmide dans le chromosome": "gg.plasmide-chromosome",
        "enzyme qui coupe n’importe où": "gg.enzyme-partout",
        "plasmide d’ARN": "gg.plasmide-arn",
        "ADN recombiné pris pour ADN copié": "gg.recombine-copie",
      },
    },
  },
};
