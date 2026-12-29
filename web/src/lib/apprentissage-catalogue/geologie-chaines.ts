/**
 * Catalogue d'apprentissage de la leçon `geologie-chaines` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/geologie-chaines-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/geologie-chaines.js` (les libellés `erreur`,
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

const CARACT = ["svt-svt 6.1.1", "svt-pc 4.1.1"];
const PLAQUES = ["svt-svt 6.1.2", "svt-pc 4.1.2"];
const ETAPES = ["svt-svt 6.1.3", "svt-pc 4.1.3"];
const CLASSER = ["svt-svt 6.2.1", "svt-pc 4.2.1"];
const CARTES = ["svt-svt 6.2.2", "svt-pc 4.2.2"];
const NAPPES = ["svt-svt 6.2.3", "svt-pc 4.2.3"];

export const GEOLOGIE_CHAINES: CatalogueLecon = {
  lecon: "geologie-chaines",
  matiere: "svt",
  signature:
    "enigme,sav-ordre,sav-plaques,hall,raccourci,anticlinal,pli-mots,plis-types,failles,doublee,casse-ou-plie,pli-faille,glaris,nappe,klippe,carte-signe,rif,rappel,colonne,ophiolite,sav-croute,plonge,obduction,trois-chaines,indices,etapes,bac17-decrire,bac17-deduire,bac17-comparer,bac17-etapes,bac26-indices,bac26-etapes,bac-probleme,bac-redige,feuille,fin",
  questions: {
    enigme: { capacites: [], juste: null, options: [{ t: "La mer montait autrefois jusque-", e: "aucune" }, { t: "Un morceau de fond d’océan a voy", e: "aucune" }, { t: "Un volcan de montagne l’a faite", e: "aucune" }] },
    "sav-ordre": { capacites: CARTES, juste: 0, options: [{ t: "Celle du bas", e: "aucune" }, { t: "Celle du haut", e: "geo.contact-pris-pour-depot" }, { t: "La plus épaisse", e: "aucune" }] },
    "sav-plaques": { capacites: PLAQUES, juste: 0, options: [{ t: "Elle plonge sous l’autre", e: "aucune" }, { t: "Elle s’arrête contre l’autre", e: "aucune" }, { t: "Elle fond au contact de l’autre", e: "aucune" }] },
    hall: { capacites: [], juste: null, options: [{ t: "Elles glissent et restent à plat", e: "aucune" }, { t: "Elles se plissent toutes ensembl", e: "aucune" }, { t: "Elles s’amincissent au milieu", e: "aucune" }] },
    anticlinal: { capacites: CLASSER, juste: 0, options: [{ t: "Au cœur, la couche la plus ancie", e: "aucune" }, { t: "Au cœur, la couche la plus récen", e: "geo.pli-a-sa-forme" }, { t: "Au-dessus, une bosse dans le pay", e: "geo.pli-a-sa-forme" }] },
    "casse-ou-plie": { capacites: [], juste: null, options: [{ t: "Il casse aussi, c’est la même ro", e: "aucune" }, { t: "Il plie, sans se casser", e: "aucune" }, { t: "Il fond, à cause de la chaleur", e: "aucune" }] },
    glaris: { capacites: [], juste: null, options: [{ t: "Les couches se sont déposées dan", e: "aucune" }, { t: "Deux grands plis se sont couchés", e: "aucune" }, { t: "Un grand paquet de roches a glis", e: "aucune" }] },
    klippe: { capacites: NAPPES, juste: 0, options: [{ t: "Il tenait à la nappe, l’érosion", e: "aucune" }, { t: "Il a glissé seul, bien après la", e: "geo.klippe-fenetre" }, { t: "Il est monté du dessous, par une", e: "geo.klippe-fenetre" }] },
    "carte-signe": { capacites: CARTES, juste: 0, options: [{ t: "Du côté du paquet du dessus", e: "aucune" }, { t: "Du côté du paquet du dessous", e: "geo.paquet-du-dessus" }, { t: "Du côté du relief le plus haut", e: "geo.paquet-du-dessus" }] },
    rappel: { capacites: CARTES, juste: 0, options: [{ t: "Une nappe sur un anticlinal, apr", e: "aucune" }, { t: "Une nappe sur un anticlinal, apr", e: "geo.compression-etirement" }, { t: "Un dépôt normal sur un synclinal", e: "geo.contact-pris-pour-depot" }] },
    ophiolite: { capacites: CARACT, juste: 1, options: [{ t: "La pile A", e: "geo.roche-de-continent" }, { t: "La pile B", e: "aucune" }, { t: "La pile C", e: "geo.roche-de-continent" }] },
    "sav-croute": { capacites: CARACT, juste: 2, options: [{ t: "a. plus épaisse et plus dense", e: "geo.deux-croutes" }, { t: "b. plus épaisse et moins dense", e: "geo.deux-croutes" }, { t: "c. moins épaisse et plus dense", e: "aucune" }, { t: "d. moins épaisse et moins dense", e: "geo.deux-croutes" }] },
    plonge: { capacites: [], juste: null, options: [{ t: "Elle plonge à son tour, comme l’", e: "aucune" }, { t: "Elle résiste, et la chaîne s’épa", e: "aucune" }, { t: "Elle s’arrête, et plus rien ne b", e: "aucune" }] },
    obduction: { capacites: PLAQUES, juste: 1, options: [{ t: "a- Du déplacement d’une lithosph", e: "geo.obduction-subduction" }, { t: "b- Du déplacement d’une lithosph", e: "aucune" }, { t: "c- De l’enfouissement d’une lith", e: "geo.obduction-subduction" }, { t: "d- De l’enfouissement d’une lith", e: "geo.obduction-subduction" }] },
    "bac17-decrire": { capacites: CARTES, juste: 0, options: [{ t: "Elles y étaient, l’érosion les a", e: "aucune" }, { t: "Elles n’ont jamais recouvert cet", e: "aucune" }, { t: "Elles sont enfouies sous Koumac", e: "aucune" }] },
    "bac17-comparer": { capacites: CARACT, juste: 0, options: [{ t: "Les mêmes roches, dans le même o", e: "aucune" }, { t: "À Poya : sédiments, basalte, dol", e: "geo.decrire-sans-comparer" }, { t: "La nappe de Poya se trouve à l’o", e: "geo.decrire-sans-comparer" }] },
    "bac17-etapes": { capacites: ETAPES, juste: 1, options: [{ t: "rapprochement → obduction → bloc", e: "geo.etapes-en-desordre" }, { t: "rapprochement → subduction → blo", e: "aucune" }, { t: "éloignement → subduction → bloca", e: "geo.compression-etirement" }] },
    "bac-probleme": { capacites: CARACT, juste: 1, options: [{ t: "Quelles roches de la lithosphère", e: "geo.probleme-hypothese" }, { t: "Comment expliquer la présence de", e: "aucune" }, { t: "Une obduction a-t-elle porté ces", e: "geo.probleme-hypothese" }] },
  },
  gabarits: {
    "pli-legende": {
      capacites: ["svt-svt 6.2.1", "svt-pc 4.2.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "un pli lu à sa forme, ou à un âge mal compris": "geo.pli-a-sa-forme",
        "un repère du pli pris pour un autre": "geo.reperes-du-pli",
        "la position du plan axial mal lue": "geo.reperes-du-pli",
      },
    },
    "faille-type": {
      capacites: ["svt-svt 6.2.1", "svt-pc 4.2.1", "svt-svt 6.2.4", "svt-pc 4.2.4"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "le bloc qui monte mal repéré": "geo.bloc-du-dessus",
        "faille inverse et faille normale échangées": "geo.bloc-du-dessus",
        "une contrainte prise pour une autre": "geo.compression-etirement",
        "un décalage mal calculé": "geo.decalage",
      },
    },
    "nappe-carte": {
      capacites: ["svt-svt 6.2.2", "svt-pc 4.2.2", "svt-svt 6.2.3", "svt-pc 4.2.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "la distance parcourue par la nappe mal lue": "inattention",
        "klippe et fenêtre échangées": "geo.klippe-fenetre",
        "le paquet du dessus mal repéré": "geo.paquet-du-dessus",
        "un contact du vieux sur le jeune pris pour un dépôt": "geo.contact-pris-pour-depot",
        "le sens du déplacement inversé": "geo.sens-de-la-nappe",
      },
    },
    "ophiolite-pile": {
      capacites: ["svt-svt 6.1.1", "svt-pc 4.1.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "un niveau de l’océan pris pour un autre": "geo.niveaux-de-l-ocean",
        "une roche de continent mise dans l’océan": "geo.roche-de-continent",
        "l’origine de la pile mal déduite": "geo.origine-ophiolite",
      },
    },
    "indices-sens": {
      capacites: ["svt-svt 6.1.1", "svt-pc 4.1.1", "svt-svt 6.1.2", "svt-pc 4.1.2", "svt-svt 6.2.5", "svt-pc 4.2.5"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "un indice donné pour un autre sens": "geo.indice-sans-son-sens",
        "un détail du paysage pris pour un indice": "geo.paysage-pris-pour-indice",
        "une contrainte prise pour une autre": "geo.compression-etirement",
      },
    },
    "etapes": {
      capacites: ["svt-svt 6.1.3", "svt-pc 4.1.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "des étapes dans le désordre": "geo.etapes-en-desordre",
        "un phénomène pris pour un autre": "geo.phenomenes-confondus",
      },
    },
    "quelle-chaine": {
      capacites: ["svt-svt 6.1.1", "svt-pc 4.1.1", "svt-svt 6.1.2", "svt-pc 4.1.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "une chaîne prise pour une autre": "geo.types-de-chaines",
        "une observation commune donnée pour preuve": "geo.observation-commune",
        "une contrainte prise pour une autre": "geo.compression-etirement",
      },
    },
    "partie-un": {
      capacites: ["svt-svt 6.1.1", "svt-pc 4.1.1", "svt-svt 6.1.2", "svt-pc 4.1.2", "svt-svt 6.2.1", "svt-pc 4.2.1", "svt-svt 6.2.3", "svt-pc 4.2.3"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "un item lu trop vite": "aucune",
      },
    },
  },
};
