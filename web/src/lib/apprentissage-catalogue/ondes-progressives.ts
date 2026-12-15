/**
 * Catalogue d'apprentissage de la leçon `ondes-progressives` (format v3)
 * et de ses 6 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/ondes-progressives-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/ondes-progressives.js` (les libellés `erreur`,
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

const C_MILIEU = ["pc-pc 1.1.1.1", "pc-sm 1.1.1.1", "pc-svt 1.1.1.1"];
const C_NATURE = ["pc-pc 1.1.1.2", "pc-sm 1.1.1.2", "pc-svt 1.1.1.2"];
const C_CELERITE = ["pc-pc 1.1.1.1", "pc-sm 1.1.1.1", "pc-svt 1.1.1.1", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"];
const C_RETARD = ["pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5"];
const C_RELATION = ["pc-pc 1.1.1.4", "pc-sm 1.1.1.4", "pc-svt 1.1.1.4"];
const C_RELATION_DOC = ["pc-pc 1.1.1.4", "pc-sm 1.1.1.4", "pc-svt 1.1.1.4", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"];
const C_MONTAGE = ["pc-pc 1.1.1.7", "pc-sm 1.1.1.7", "pc-svt 1.1.1.7"];
const C_OSCILLO = ["pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"];
const C_DOC = ["pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"];

export const ONDES_PROGRESSIVES: CatalogueLecon = {
  lecon: "ondes-progressives",
  matiere: "physique",
  signature:
    "sav-test,ruban-pari,ce-qui-voyage,vide-pari,ressort-pari,son,ou-pari,celerite,ample-pari,deux-vitesses,colladon-pari,premier-pari,tau,film-pari,relation,glisse-M,rappel,photo-pari,sens,montage,oscillo,echo-pari,retour,bac,bac-ed,bac2-tau,bac2-l,bac2-num,q1,q2,q3,fin",
  questions: {
    "sav-test": { capacites: [], juste: 0, options: [{ t: "vers la droite", e: "aucune" }, { t: "vers la gauche", e: "ondes.translation-mal-lue" }, { t: "vers le bas", e: "ondes.translation-mal-lue" }] },
    "ruban-pari": { capacites: [], juste: null, options: [{ t: "est revenu à sa place de départ", e: "aucune" }, { t: "est parti vers le bout de la cor", e: "aucune" }, { t: "a avancé un peu avec la bosse", e: "aucune" }] },
    "ce-qui-voyage": { capacites: C_MILIEU, juste: 0, options: [{ t: "une perturbation, et de l’énergi", e: "aucune" }, { t: "de la matière, et de l’énergie", e: "ondes.onde-transporte-matiere" }, { t: "une perturbation, sans énergie", e: "ondes.onde-sans-energie" }] },
    "vide-pari": { capacites: [], juste: null, options: [{ t: "aussi fort", e: "aucune" }, { t: "de plus en plus fort", e: "aucune" }, { t: "de moins en moins fort", e: "aucune" }] },
    "ressort-pari": { capacites: [], juste: null, options: [{ t: "de haut en bas", e: "aucune" }, { t: "d’avant en arrière", e: "aucune" }, { t: "vers le bout, sans revenir", e: "aucune" }] },
    son: { capacites: C_NATURE, juste: 0, options: [{ t: "longitudinale", e: "aucune" }, { t: "transversale", e: "ondes.son-nature" }, { t: "longitudinale dans l’eau, transv", e: "ondes.son-nature" }] },
    "ou-pari": { capacites: [], juste: null, options: [{ t: "à 0,80 m", e: "aucune" }, { t: "à 1,20 m", e: "aucune" }, { t: "à 1,60 m", e: "aucune" }] },
    celerite: { capacites: C_CELERITE, juste: 0, options: [{ t: "4,0 m·s⁻¹", e: "aucune" }, { t: "8,0 m·s⁻¹", e: "ondes.bornes-melees" }, { t: "0,25 m·s⁻¹", e: "ondes.retard-relation-fausse" }] },
    "ample-pari": { capacites: [], juste: null, options: [{ t: "à 0,80 m", e: "aucune" }, { t: "plus loin que 0,80 m", e: "aucune" }, { t: "moins loin que 0,80 m", e: "aucune" }] },
    "deux-vitesses": { capacites: C_MILIEU, juste: 0, options: [{ t: "0,30 m·s⁻¹", e: "aucune" }, { t: "4,0 m·s⁻¹", e: "ondes.celerite-est-vitesse-point" }, { t: "30 m·s⁻¹", e: "ondes.cm-non-convertis" }] },
    "colladon-pari": { capacites: [], juste: null, options: [{ t: "moins vite", e: "aucune" }, { t: "plus vite", e: "aucune" }, { t: "aussi vite", e: "aucune" }] },
    "premier-pari": { capacites: [], juste: null, options: [{ t: "0,30 s", e: "aucune" }, { t: "0,20 s", e: "aucune" }, { t: "0,10 s", e: "aucune" }] },
    tau: { capacites: C_RETARD, juste: 0, options: [{ t: "0,50 s", e: "aucune" }, { t: "2,0 s", e: "ondes.retard-relation-fausse" }, { t: "50 s", e: "ondes.cm-non-convertis" }] },
    "film-pari": { capacites: [], juste: null, options: [{ t: "la même bosse, décalée de 0,30 s", e: "aucune" }, { t: "la même bosse décalée de 0,30 s,", e: "aucune" }, { t: "la même bosse, décalée de 0,30 s", e: "aucune" }] },
    relation: { capacites: C_RELATION, juste: 0, options: [{ t: "yS(t − τ)", e: "aucune" }, { t: "yS(t + τ)", e: "ondes.retard-relation-fausse" }, { t: "yS(t) − τ", e: "ondes.retard-relation-fausse" }] },
    rappel: { capacites: C_RETARD, juste: 0, options: [{ t: "0,60 s", e: "aucune" }, { t: "0,30 s", e: "ondes.celerite-depend-source" }, { t: "9,6 s", e: "ondes.retard-relation-fausse" }] },
    "photo-pari": { capacites: [], juste: null, options: [{ t: "haute près de S, puis descendant", e: "aucune" }, { t: "montante près de S, puis haute j", e: "aucune" }, { t: "haute de S jusqu’au front, sans", e: "aucune" }] },
    sens: { capacites: C_RELATION_DOC, juste: 0, options: [{ t: "monte", e: "aucune" }, { t: "descend", e: "ondes.photo-film-confondus" }, { t: "est immobile", e: "ondes.photo-film-confondus" }] },
    montage: { capacites: C_MONTAGE, juste: 0, options: [{ t: "alignés avec l’émetteur, du même", e: "aucune" }, { t: "alignés avec l’émetteur, un de c", e: "ondes.deux-trajets-un-seul" }, { t: "côte à côte, à la même distance", e: "ondes.capteurs-quelconques" }] },
    oscillo: { capacites: C_OSCILLO, juste: 0, options: [{ t: "3,0 ms", e: "aucune" }, { t: "3,5 ms", e: "ondes.oscillogramme-mauvais-reperes" }, { t: "0,5 ms", e: "ondes.oscillogramme-mauvais-reperes" }] },
    "echo-pari": { capacites: [], juste: null, options: [{ t: "une fois la profondeur", e: "aucune" }, { t: "deux fois la profondeur", e: "aucune" }, { t: "la moitié de la profondeur", e: "aucune" }] },
    bac: { capacites: C_DOC, juste: 0, options: [{ t: "lire l’étalonnage de l’axe du te", e: "aucune" }, { t: "lire Δt sur la double flèche", e: "ondes.oscillogramme-mauvais-reperes" }, { t: "écrire Δt = L/v avec 340 m·s⁻¹", e: "ondes.valeur-plus-loin" }] },
    "bac2-tau": { capacites: C_DOC, juste: 0, options: [{ t: "2,0 ms", e: "aucune" }, { t: "2,5 ms", e: "ondes.oscillogramme-mauvais-reperes" }, { t: "0,5 ms", e: "ondes.oscillogramme-mauvais-reperes" }] },
    "bac2-l": { capacites: C_RETARD, juste: 0, options: [{ t: "τ = (d − 2ℓ)/v", e: "aucune" }, { t: "τ = (2ℓ − d)/v", e: "ondes.retard-mauvais-sens" }, { t: "τ = d/v", e: "ondes.deux-trajets-un-seul" }] },
    "bac2-num": { capacites: C_RETARD, juste: 0, options: [{ t: "1,09 m", e: "aucune" }, { t: "1,77 m", e: "ondes.isolation-fausse" }, { t: "2,17 m", e: "ondes.isolation-fausse" }] },
    q1: { capacites: C_RETARD, juste: 0, options: [{ t: "les deux trajets : L = v·Δt/2 =", e: "aucune" }, { t: "le facteur 2 : L = 2·v·Δt = 1,2", e: "ondes.deux-trajets-un-seul" }, { t: "aucune : L = v·Δt pour un écho", e: "ondes.deux-trajets-un-seul" }] },
    q2: { capacites: C_NATURE, juste: 0, options: [{ t: "aucune : les deux directions coï", e: "aucune" }, { t: "les directions : elles sont perp", e: "ondes.confusion-transversale-longitudinale" }, { t: "l’exemple : le son dans l’air es", e: "ondes.son-nature" }] },
    q3: { capacites: C_RELATION, juste: 0, options: [{ t: "le signe : yB(t) = yA(t − τ)", e: "aucune" }, { t: "la place de τ : yB(t) = yA(t) −", e: "ondes.retard-relation-fausse" }, { t: "aucune : B est en retard, on ajo", e: "ondes.retard-relation-fausse" }] },
  },
  gabarits: {
    "ondes-nature": {
      capacites: ["pc-pc 1.1.1.1", "pc-sm 1.1.1.1", "pc-svt 1.1.1.1", "pc-pc 1.1.1.2", "pc-sm 1.1.1.2", "pc-svt 1.1.1.2", "pc-pc 1.1.1.3", "pc-sm 1.1.1.3", "pc-svt 1.1.1.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "transversale et longitudinale mal classées": "ondes.confusion-transversale-longitudinale",
        "amortissement confondu avec la direction": "ondes.confusion-transversale-longitudinale",
        "une onde mécanique dans le vide": "ondes.onde-sans-milieu",
        "cm non convertis": "ondes.cm-non-convertis",
        "la célérité est la vitesse d’un point": "ondes.celerite-est-vitesse-point",
        "l’onde transporte la matière": "ondes.onde-transporte-matiere",
        "l’onde ne transporte pas d’énergie": "ondes.onde-sans-energie",
        "le son transversal": "ondes.son-nature",
        "la célérité dépend de la source": "ondes.celerite-depend-source",
      },
    },
    "ondes-retard": {
      capacites: ["pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "v/d et d·v au lieu de d/v": "ondes.retard-relation-fausse",
        "distance non proportionnelle à la durée": "ondes.retard-relation-fausse",
        "cm, ms, µs non convertis": "ondes.cm-non-convertis",
        "bornes mêlées : r₂/(t₂ − t₁)": "ondes.bornes-melees",
        "le diamètre pris pour la distance parcourue": "ondes.front-onde-dimension",
      },
    },
    "ondes-relation": {
      capacites: ["pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6", "pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5", "pc-pc 1.1.1.4", "pc-sm 1.1.1.4", "pc-svt 1.1.1.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "retard oublié": "ondes.retard-relation-fausse",
        "τ lu à la fin du mouvement de M, ou v = τ/L": "ondes.retard-relation-fausse",
        "τ en puissance de dix fausse": "ondes.cm-non-convertis",
        "v/d ou d·v au lieu de d/v": "ondes.retard-relation-fausse",
        "y_S(t + τ) et y_S(t) − τ": "ondes.retard-relation-fausse",
      },
    },
    "ondes-photos": {
      capacites: ["pc-pc 1.1.1.3", "pc-sm 1.1.1.3", "pc-svt 1.1.1.3", "pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "montée sans longueur, t/v": "ondes.retard-relation-fausse",
        "photo recopiée du geste": "ondes.photo-film-confondus",
        "(j − i + 1)/N : photos comptées au lieu des intervalles": "inattention",
        "nombre d’images non divisé par la fréquence": "inattention",
        "distance depuis la source au lieu du déplacement": "ondes.bornes-melees",
      },
    },
    "ondes-oscillo": {
      capacites: ["pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6", "pc-pc 1.1.1.7", "pc-sm 1.1.1.7", "pc-svt 1.1.1.7"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "largeur de salve, début et fin, étalonnage pris pour une durée": "ondes.oscillogramme-mauvais-reperes",
        "ms et cm non convertis": "ondes.cm-non-convertis",
        "pente prise pour v": "ondes.retard-relation-fausse",
        "capteurs de part et d’autre de l’émetteur": "ondes.deux-trajets-un-seul",
        "capteurs à la même distance de la source": "ondes.capteurs-quelconques",
        "distance prise depuis l’émetteur": "ondes.capteurs-quelconques",
      },
    },
    "ondes-deux-trajets": {
      capacites: ["pc-pc 1.1.1.5", "pc-sm 1.1.1.5", "pc-svt 1.1.1.5", "pc-pc 1.1.1.6", "pc-sm 1.1.1.6", "pc-svt 1.1.1.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "durées additionnées au lieu d’être soustraites": "ondes.deux-trajets-un-seul",
        "retard pris dans le mauvais sens": "ondes.retard-mauvais-sens",
        "un seul trajet, facteur 2 oublié ou inversé": "ondes.deux-trajets-un-seul",
        "isolation fausse": "ondes.isolation-fausse",
        "largeur de salve, début et fin, étalonnage pris pour une durée": "ondes.oscillogramme-mauvais-reperes",
        "émetteur supposé au milieu des micros": "ondes.deux-trajets-un-seul",
      },
    },
  },
};
