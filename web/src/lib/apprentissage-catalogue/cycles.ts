/**
 * Catalogue d'apprentissage de la leçon `cycles` (format v3)
 * et de ses 10 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/cycles-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/cycles.js` (les libellés `erreur`,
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

const CYC = ["svt-sma 1.1.3"];
const FIG = ["svt-sma 1.1.5"];

export const CYCLES: CatalogueLecon = {
  lecon: "cycles",
  matiere: "svt",
  signature:
    "semis,lame,gametes-lame,deux-evenements,homme,glisser,tavelure,types,spore-gamete,meiose-donne,rappel,generations,deux-cycles,symboles,deux-meioses,tracer,justifier,bac-geste,bac-meiose,bac-thalles,bac-figure,bac-type,bac2-generations,bac2-cycle,bac2-figure,bac3-cellules,bac3-figure,seul,q1,fin",
  questions: {
    semis: { capacites: [], juste: null, options: [{ t: "Une petite fougère, avec tige et", e: "aucune" }, { t: "Une petite plante très différent", e: "aucune" }, { t: "Rien, s’il ne rencontre pas un a", e: "aucune" }] },
    lame: { capacites: CYC, juste: 0, options: [{ t: "n chromosomes", e: "aucune" }, { t: "2n chromosomes", e: "cyc.corps-2n" }, { t: "n, puis le double en grandissant", e: "cyc.croissance-nombre" }] },
    "gametes-lame": { capacites: CYC, juste: 0, options: [{ t: "Par mitose, et ils ont n chromos", e: "aucune" }, { t: "Par méiose, et ils ont n chromos", e: "cyc.gamete-meiose" }, { t: "Par mitose, et ils ont 2n chromo", e: "cyc.corps-2n" }] },
    "deux-evenements": { capacites: CYC, juste: 0, options: [{ t: "Deux fois", e: "aucune" }, { t: "Une seule fois", e: "aucune" }, { t: "À chaque étape", e: "cyc.croissance-nombre" }] },
    homme: { capacites: [], juste: null, options: [{ t: "En 1, juste après la fécondation", e: "aucune" }, { t: "En 2, à mi-chemin", e: "aucune" }, { t: "En 3, juste avant la fécondation", e: "aucune" }] },
    tavelure: { capacites: CYC, juste: 0, options: [{ t: "en n", e: "aucune" }, { t: "en 2n", e: "cyc.corps-2n" }, { t: "tour à tour dans les deux phases", e: "cyc.meme-cercle" }] },
    types: { capacites: CYC, juste: 0, options: [{ t: "Haplophasique", e: "aucune" }, { t: "Haplodiplophasique", e: "cyc.meme-cercle" }, { t: "Diplophasique", e: "cyc.corps-2n" }] },
    "spore-gamete": { capacites: CYC, juste: 0, options: [{ t: "Des spores, car chaque grain a d", e: "aucune" }, { t: "Des gamètes, car elles sont en n", e: "cyc.spore-gamete" }, { t: "Des graines, car elles donnent u", e: "cyc.spore-gamete" }] },
    "meiose-donne": { capacites: CYC, juste: 0, options: [{ t: "Chez l’Homme", e: "aucune" }, { t: "Chez l’Homme et la fougère", e: "cyc.gamete-meiose" }, { t: "Dans les trois vies", e: "cyc.meiose-gametes" }] },
    rappel: { capacites: CYC, juste: 0, options: [{ t: "Haplodiplophasique", e: "aucune" }, { t: "Diplophasique", e: "cyc.corps-2n" }, { t: "Haplophasique", e: "aucune" }] },
    generations: { capacites: CYC, juste: 0, options: [{ t: "La petite lame verte", e: "aucune" }, { t: "La grande fougère feuillée", e: "cyc.type-visible" }, { t: "La poussière brune", e: "cyc.roles-echanges" }] },
    "deux-cycles": { capacites: FIG, juste: 1, options: [{ t: "Le dessin 1", e: "cyc.mauvais-dessin" }, { t: "Le dessin 2", e: "aucune" }, { t: "Le dessin 3", e: "cyc.mauvais-dessin" }] },
    "deux-meioses": { capacites: FIG, juste: 0, options: [{ t: "Deux : un par gamète", e: "aucune" }, { t: "Un : un seul par cycle", e: "cyc.meme-cercle" }, { t: "Quatre : un par cellule", e: "aucune" }] },
    tracer: { capacites: FIG, juste: 0, options: [{ t: "Placer la méiose", e: "aucune" }, { t: "Placer la fécondation", e: "aucune" }, { t: "Écrire les noms", e: "aucune" }] },
    justifier: { capacites: CYC, juste: 0, options: [{ t: "La fécondation suit immédiatemen", e: "aucune" }, { t: "La méiose suit immédiatement la", e: "cyc.suit-inverse" }, { t: "L’organisme le plus visible est", e: "cyc.type-visible" }] },
    "bac-geste": { capacites: CYC, juste: 0, options: [{ t: "Par l’union : elle ouvre la phas", e: "aucune" }, { t: "Par la méiose : elle fait passer", e: "aucune" }, { t: "Par le thalle (I) : l’énoncé com", e: "aucune" }] },
    "bac-meiose": { capacites: CYC, juste: 0, options: [{ t: "Dans la structure (A)", e: "aucune" }, { t: "Dans (B₁) et (B₂)", e: "cyc.gamete-meiose" }, { t: "Dans la cellule (c)", e: "cyc.meme-cercle" }] },
    "bac-thalles": { capacites: CYC, juste: 0, options: [{ t: "gamétogène, n = 8, car il produi", e: "aucune" }, { t: "gamétogène, 2n = 16, car il prod", e: "cyc.gamete-meiose" }, { t: "sporogène, n = 8, car il produit", e: "cyc.spore-gamete" }] },
    "bac-type": { capacites: FIG, juste: 0, options: [{ t: "Haplodiplophasique : un thalle e", e: "aucune" }, { t: "Diplophasique : l’énoncé donne l", e: "cyc.corps-2n" }, { t: "Haplophasique : les spores et le", e: "aucune" }] },
    "bac2-generations": { capacites: CYC, juste: 1, options: [{ t: "gamétogène diploïde qui produit", e: "cyc.corps-2n" }, { t: "gamétogène haploïde qui produit", e: "aucune" }, { t: "sporogène diploïde qui produit l", e: "cyc.roles-echanges" }, { t: "sporogène haploïde qui produit l", e: "cyc.roles-echanges" }] },
    "bac2-cycle": { capacites: CYC, juste: 0, options: [{ t: "Entre \"C\" et (d)", e: "aucune" }, { t: "Entre \"D\" et \"A\"", e: "cyc.gamete-meiose" }, { t: "Entre (b) et \"B\"", e: "cyc.meme-cercle" }] },
    "bac2-figure": { capacites: FIG, juste: 0, options: [{ t: "(d), \"D\", (a) et (a')", e: "aucune" }, { t: "\"B\", \"C\" et (d)", e: "aucune" }, { t: "(a), (a') et (b)", e: "aucune" }] },
    "bac3-cellules": { capacites: CYC, juste: 0, options: [{ t: "2n = 54, car elle va subir la mé", e: "aucune" }, { t: "n = 27, car elle est déjà un gam", e: "cyc.isolee-n" }, { t: "2n = 54, car elle sort de la méi", e: "aucune" }, { t: "2n = 108, car elle a beaucoup gr", e: "cyc.croissance-nombre" }] },
    "bac3-figure": { capacites: FIG, juste: 0, options: [{ t: "Deux fois, juste avant la fécond", e: "aucune" }, { t: "Une fois, juste avant la féconda", e: "cyc.meme-cercle" }, { t: "Deux fois, juste après la fécond", e: "cyc.meme-cercle" }] },
    seul: { capacites: CYC, juste: 0, options: [{ t: "Au thalle III, qui donne les cel", e: "aucune" }, { t: "À l’organe (d), qui donne les ce", e: "cyc.isolee-n" }, { t: "Au thalle I, qui donne les cellu", e: "cyc.gamete-meiose" }] },
    q1: { capacites: CYC, juste: 2, options: [{ t: "haploïdes fusionnent pour donner", e: "cyc.spore-gamete" }, { t: "diploïdes fusionnent pour donner", e: "cyc.spore-gamete" }, { t: "haploïdes germent pour donner de", e: "aucune" }, { t: "diploïdes germent pour donner de", e: "cyc.croissance-nombre" }] },
  },
  gabarits: {
    "type-place": {
      capacites: ["svt-sma 1.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "type lu sur l’organisme le plus visible": "cyc.type-visible",
        "un même cercle pour tous": "cyc.meme-cercle",
        "un corps cru toujours en 2n": "cyc.corps-2n",
      },
    },
    "formules": {
      capacites: ["svt-sma 1.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "cellule isolée crue toujours en n": "cyc.isolee-n",
        "croissance qui change le nombre": "cyc.croissance-nombre",
        "nombre mal réduit par la méiose": "cyc.reduction",
        "un corps cru toujours en 2n": "cyc.corps-2n",
        "gamètes toujours nés d’une méiose": "cyc.gamete-meiose",
      },
    },
    "spore-ou-gamete": {
      capacites: ["svt-sma 1.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "méiose toujours suivie de gamètes": "cyc.meiose-gametes",
        "rôles sporogène et gamétogène échangés": "cyc.roles-echanges",
        "spore prise pour un gamète": "cyc.spore-gamete",
        "gamètes toujours nés d’une méiose": "cyc.gamete-meiose",
      },
    },
    "generation": {
      capacites: ["svt-sma 1.1.3"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "type lu sur l’organisme le plus visible": "cyc.type-visible",
        "un corps cru toujours en 2n": "cyc.corps-2n",
        "rôles sporogène et gamétogène échangés": "cyc.roles-echanges",
        "cellule isolée crue toujours en n": "cyc.isolee-n",
      },
    },
    "ou-meiose": {
      capacites: ["svt-sma 1.1.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "gamètes toujours nés d’une méiose": "cyc.gamete-meiose",
        "un même cercle pour tous": "cyc.meme-cercle",
        "type lu sur l’organisme le plus visible": "cyc.type-visible",
        "croissance qui change le nombre": "cyc.croissance-nombre",
        "ordre des étapes": "inattention",
        "cellule isolée crue toujours en n": "cyc.isolee-n",
        "un corps cru toujours en 2n": "cyc.corps-2n",
      },
    },
    "bonne-figure": {
      capacites: ["svt-sma 1.1.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "traits simple et double échangés": "cyc.traits-echanges",
        "un même cercle pour tous": "cyc.meme-cercle",
        "mauvais dessin rendu": "cyc.mauvais-dessin",
      },
    },
    "completer-cercle": {
      capacites: ["svt-sma 1.1.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un même cercle pour tous": "cyc.meme-cercle",
        "traits simple et double échangés": "cyc.traits-echanges",
        "méiose toujours suivie de gamètes": "cyc.meiose-gametes",
        "cellule isolée crue toujours en n": "cyc.isolee-n",
        "spore prise pour un gamète": "cyc.spore-gamete",
        "un corps cru toujours en 2n": "cyc.corps-2n",
      },
    },
    "justifier-type": {
      capacites: ["svt-sma 1.1.3"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "ordre de « suit » inversé": "cyc.suit-inverse",
        "un même cercle pour tous": "cyc.meme-cercle",
        "type lu sur l’organisme le plus visible": "cyc.type-visible",
      },
    },
    "partie-un": {
      capacites: ["svt-sma 1.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "rôles sporogène et gamétogène échangés": "cyc.roles-echanges",
        "gamètes toujours nés d’une méiose": "cyc.gamete-meiose",
        "un corps cru toujours en 2n": "cyc.corps-2n",
        "ordre de « suit » inversé": "cyc.suit-inverse",
        "un même cercle pour tous": "cyc.meme-cercle",
        "définition incomplète": "cyc.definition-incomplete",
        "cellule isolée crue toujours en n": "cyc.isolee-n",
        "méiose toujours suivie de gamètes": "cyc.meiose-gametes",
      },
    },
    "document-cycle": {
      capacites: ["svt-sma 1.1.3", "svt-sma 1.1.5"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "un même cercle pour tous": "cyc.meme-cercle",
        "croissance qui change le nombre": "cyc.croissance-nombre",
        "cellule isolée crue toujours en n": "cyc.isolee-n",
        "gamètes toujours nés d’une méiose": "cyc.gamete-meiose",
        "un corps cru toujours en 2n": "cyc.corps-2n",
        "rôles sporogène et gamétogène échangés": "cyc.roles-echanges",
        "type lu sur l’organisme le plus visible": "cyc.type-visible",
      },
    },
  },
};
