/**
 * Catalogue d'apprentissage de la leçon `evolution-populations` (format v3)
 * et de ses 9 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/evolution-populations-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/evolution-populations.js` (les libellés `erreur`,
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

const AGIR = ["svt-svt 4.2.1", "svt-sma 2.2.4"];
const EFFET = ["svt-svt 4.2.2", "svt-sma 2.2.5"];
const ESPECE = ["svt-svt 4.3.1", "svt-sma 2.2.6"];

export const EVOLUTION_POPULATIONS: CatalogueLecon = {
  lecon: "evolution-populations",
  matiere: "svt",
  signature:
    "enigme,savoir,velours,seule,phalene,chaine,reproducteurs,recessif,derive,tirage,taille,fixation,rappel,goulot,pingelap,atoll,migration,fondateurs,distinguer,espece,definition,bac-decrire,bac-chaine,bac-addo,seul-decrire,seul-chaine,seul-synthese,bac-redige,fin",
  questions: {
    enigme: { capacites: [], juste: null, options: [{ t: "Le typhon a créé la maladie", e: "aucune" }, { t: "La maladie aidait à survivre", e: "aucune" }, { t: "Le hasard a choisi les survivant", e: "aucune" }] },
    savoir: { capacites: [], juste: 0, options: [{ t: "la même valeur : aucun facteur n", e: "aucune" }, { t: "une valeur plus haute : B est do", e: "gp.dominant-envahit" }, { t: "une valeur plus proche de 0,5 :", e: "gp.equilibre-p-q-egaux" }] },
    velours: { capacites: [], juste: null, options: [{ t: "Chaque fois à une autre place", e: "aucune" }, { t: "Aux mêmes places partout", e: "aucune" }, { t: "Sur une seule des trois copies", e: "aucune" }] },
    seule: { capacites: [], juste: null, options: [{ t: "environ 100", e: "aucune" }, { t: "environ 1 000", e: "aucune" }, { t: "environ 70 000", e: "aucune" }] },
    phalene: { capacites: [], juste: null, options: [{ t: "les clairs", e: "aucune" }, { t: "les deux autant", e: "aucune" }, { t: "les sombres", e: "aucune" }] },
    chaine: { capacites: AGIR, juste: 0, options: [{ t: "Les clairs laissent moins de des", e: "aucune" }, { t: "Les clairs foncent pour se cache", e: "ep.individu-adapte" }, { t: "L’allèle « clair » devient « som", e: "ep.milieu-cree-allele" }] },
    recessif: { capacites: [], juste: null, options: [{ t: "0", e: "aucune" }, { t: "environ 0,08", e: "aucune" }, { t: "environ 0,3", e: "aucune" }] },
    derive: { capacites: [], juste: null, options: [{ t: "Elle reste à 0,7", e: "aucune" }, { t: "Elle monte peu à peu", e: "aucune" }, { t: "Son sens est imprévisible", e: "aucune" }] },
    taille: { capacites: [], juste: null, options: [{ t: "toutes à 0,7 exactement", e: "aucune" }, { t: "toutes entre 0,6 et 0,8", e: "aucune" }, { t: "aussi dispersées qu’à gauche", e: "aucune" }] },
    fixation: { capacites: AGIR, juste: 0, options: [{ t: "de plus en plus petit, ce qui ré", e: "aucune" }, { t: "de plus en plus grand, ce qui au", e: "ep.hasard-cree" }, { t: "de plus en plus petit, ce qui au", e: "aucune" }, { t: "de plus en plus grand, ce qui ré", e: "aucune" }] },
    rappel: { capacites: EFFET, juste: 0, options: [{ t: "Des résistants existaient et ont", e: "aucune" }, { t: "Les moustiques se sont habitués", e: "ep.individu-adapte" }, { t: "Le produit a créé l’allèle de ré", e: "ep.milieu-cree-allele" }] },
    goulot: { capacites: [], juste: null, options: [{ t: "Les six sont revenus avec l’effe", e: "aucune" }, { t: "Les allèles perdus manquent touj", e: "aucune" }, { t: "De nouveaux ont remplacé les per", e: "aucune" }] },
    atoll: { capacites: AGIR, juste: 0, options: [{ t: "La dérive a fait monter l’allèle", e: "aucune" }, { t: "Le typhon l’a fait muter chez d’", e: "ep.milieu-cree-allele" }, { t: "Les malades ont eu plus de petit", e: "ep.derive-selection" }] },
    migration: { capacites: [], juste: null, options: [{ t: "0,2", e: "aucune" }, { t: "0,55", e: "aucune" }, { t: "0,9", e: "aucune" }] },
    fondateurs: { capacites: AGIR, juste: 2, options: [{ t: "migration qui conduit à la forma", e: "ep.fondateur-migration" }, { t: "migration qui conduit à la forma", e: "ep.fondateur-migration" }, { t: "dérive génétique qui conduit à l", e: "aucune" }, { t: "dérive génétique qui conduit à l", e: "ep.taille-inversee" }] },
    distinguer: { capacites: AGIR, juste: 0, options: [{ t: "à droite", e: "aucune" }, { t: "à gauche", e: "ep.derive-selection" }, { t: "dans les deux", e: "aucune" }] },
    espece: { capacites: ESPECE, juste: 0, options: [{ t: "s’il peut avoir des petits", e: "aucune" }, { t: "s’il ressemble à ses parents", e: "ep.espece-ressemblance" }, { t: "s’il vit au même endroit qu’eux", e: "ep.espece-ressemblance" }] },
    definition: { capacites: ESPECE, juste: 0, options: [{ t: "« population » devient « espèce", e: "aucune" }, { t: "« fertile » devient « stérile »", e: "ep.fertile-oublie" }, { t: "« tous » devient « certains »", e: "ep.espece-population" }] },
    "bac-decrire": { capacites: EFFET, juste: 0, options: [{ t: "Il monte de 10 % à 38 % de 1969", e: "aucune" }, { t: "Il monte de 10 % à 38 % de 1969", e: "ep.expliquer-decrire" }, { t: "Il augmente de 10 % à 29 % entre", e: "ep.periode-sautee" }] },
    "bac-chaine": { capacites: EFFET, juste: 0, options: [{ t: "il resterait à peu près stable", e: "aucune" }, { t: "il continuerait de monter", e: "aucune" }, { t: "il redescendrait quand même", e: "ep.sans-avantage" }] },
    "bac-addo": { capacites: EFFET, juste: 0, options: [{ t: "la dérive : très peu d’individus", e: "aucune" }, { t: "la sélection : un pourcentage qu", e: "ep.derive-selection" }, { t: "le parc : un effectif qui remont", e: "ep.cause-facteur" }] },
    "seul-decrire": { capacites: EFFET, juste: 0, options: [{ t: "Elle diminue, de 0,8 au départ à", e: "aucune" }, { t: "Elle diminue de 0,8 à 0,1, car c", e: "ep.expliquer-decrire" }, { t: "Elle diminue vite avant la 10ᵉ g", e: "ep.description-vague" }] },
    "seul-synthese": { capacites: EFFET, juste: 0, options: [{ t: "positive sur HbS, négative sur H", e: "aucune" }, { t: "positive sur HbA, négative sur H", e: "ep.bon-partout" }, { t: "négative sur HbS et sur HbA", e: "aucune" }] },
  },
  gabarits: {
    "quel-facteur": {
      capacites: ["svt-svt 4.2.2", "svt-sma 2.2.5"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "un facteur choisi sans indice": "aucune",
        "la cause donnée à la place du facteur": "ep.cause-facteur",
        "dérive et sélection confondues": "ep.derive-selection",
        "l’effet fondateur pris pour une migration": "ep.fondateur-migration",
        "l’effet de la taille lu à l’envers": "ep.taille-inversee",
        "le sens de la migration ou de la dérive retourné": "ep.sens-retourne",
        "deux populations crues égales après une migration": "aucune",
        "l’allèle utile créé par le besoin ou le milieu": "ep.milieu-cree-allele",
      },
    },
    "chaine-a-completer": {
      capacites: ["svt-svt 4.2.1", "svt-sma 2.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "l’individu qui s’adapte": "ep.individu-adapte",
        "l’allèle utile créé par le besoin ou le milieu": "ep.milieu-cree-allele",
        "la reproduction oubliée dans la chaîne": "ep.reproduction-oubliee",
      },
    },
    "decrire-ou-expliquer": {
      capacites: ["svt-svt 4.2.2", "svt-sma 2.2.5"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "une valeur lue au mauvais endroit": "inattention",
        "une période sautée": "ep.periode-sautee",
        "une explication à la place d’une description": "ep.expliquer-decrire",
        "une description sans valeurs": "ep.description-vague",
      },
    },
    "ile-et-continent": {
      capacites: ["svt-svt 4.2.1", "svt-sma 2.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la part d’origine oubliée": "ep.parts-migration",
        "les parts de la migration échangées": "ep.parts-migration",
        "une migration qui mènerait à la moyenne": "ep.migration-moyenne",
        "le sens de la migration ou de la dérive retourné": "ep.sens-retourne",
      },
    },
    "recessif-cache": {
      capacites: ["svt-svt 4.2.1", "svt-sma 2.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "les individus comptés à la place des allèles": "ep.individus-alleles",
        "un tri des phénotypes cru sans effet sur les allèles": "ep.tri-sans-effet",
        "un allèle récessif cru vite éliminé": "ep.recessif-elimine",
        "les allèles des éliminés encore comptés": "ep.elimines-comptes",
      },
    },
    "lire-des-traces": {
      capacites: ["svt-svt 4.2.1", "svt-sma 2.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "l’effet de la taille lu à l’envers": "ep.taille-inversee",
        "un facteur choisi sans indice": "aucune",
        "dérive et sélection confondues": "ep.derive-selection",
      },
    },
    "goulot": {
      capacites: ["svt-svt 4.2.1", "svt-sma 2.2.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "les individus comptés à la place des allèles": "ep.individus-alleles",
        "la diversité crue revenue avec l’effectif": "ep.diversite-revient",
        "l’allèle utile créé par le besoin ou le milieu": "ep.milieu-cree-allele",
      },
    },
    "type-bac": {
      capacites: ["svt-svt 4.2.2", "svt-sma 2.2.5"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "une explication à la place d’une description": "ep.expliquer-decrire",
        "une valeur lue au mauvais endroit": "inattention",
        "un caractère cru bon partout": "ep.bon-partout",
        "l’individu qui s’adapte": "ep.individu-adapte",
        "dérive et sélection confondues": "ep.derive-selection",
        "une description sans valeurs": "ep.description-vague",
        "l’allèle utile créé par le besoin ou le milieu": "ep.milieu-cree-allele",
        "la cause donnée à la place du facteur": "ep.cause-facteur",
      },
    },
    "espece-ou-population": {
      capacites: ["svt-svt 4.3.1", "svt-sma 2.2.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "la descendance fertile oubliée": "ep.fertile-oublie",
        "l’espèce et la population confondues": "ep.espece-population",
        "l’espèce jugée à la ressemblance ou au lieu": "ep.espece-ressemblance",
      },
    },
  },
};
