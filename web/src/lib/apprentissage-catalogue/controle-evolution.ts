/**
 * Catalogue d'apprentissage de la leçon `controle-evolution` (format v3)
 * et de ses 8 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/controle-evolution-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/controle-evolution.js` (les libellés `erreur`,
 * énumérés sur 400 graines par gabarit le 2026-12-26). Aucun de ces fichiers n'est modifié.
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

const LIM = ["pc-pc 2.4.1.5", "pc-sm 2.4.1.5", "pc-svt 2.4.8.5"];
const MONT = ["pc-pc 2.4.2.1", "pc-sm 2.4.2.1", "pc-svt 2.4.9.1"];
const SECU = ["pc-pc 2.4.2.2", "pc-sm 2.4.2.2", "pc-svt 2.4.9.2"];
const PROTO = ["pc-pc 2.4.2.3", "pc-sm 2.4.2.3", "pc-svt 2.4.9.3"];
const EQUA = ["pc-pc 2.4.2.4", "pc-sm 2.4.2.4", "pc-svt 2.4.9.4"];
const TOT = ["pc-pc 2.4.2.5", "pc-sm 2.4.2.5", "pc-svt 2.4.9.5"];
const RDT = ["pc-pc 2.4.2.6", "pc-sm 2.4.2.6", "pc-svt 2.4.9.6"];
const SAVON = ["pc-pc 2.4.2.7", "pc-sm 2.4.2.7", "pc-svt 2.4.9.7"];
const CATA = ["pc-pc 2.4.2.8", "pc-sm 2.4.2.8", "pc-svt 2.4.9.8"];
const GRAS = ["pc-pc 2.4.2.4", "pc-sm 2.4.2.4"];

export const CONTROLE_EVOLUTION: CatalogueLecon = {
  lecon: "controle-evolution",
  matiere: "physique",
  signature:
    "reactif-pari,sav-limite,sav-base,anhydride-nom,anhydride-eq,anhydride-pari,anhydride-totale,rendement,base-pari,sapo-eq,sapo-totale,soude-curseur,triglyceride,savon-masse,tete-queue,micelle-pari,rappel,briquet-pari,cat-double,selectif-pari,reflux-pari,reflux-eau,montage-choix,cristalliser,filtrer,protocole,securite,bac17-demi,bac17-tau,bac17-eq,bac10-r2,bac10-choix,bac25-vf,bac-redige,retour,fin",
  questions: {
    "reactif-pari": { capacites: [], juste: null, options: [{ t: "le catalyseur, pour un plus acti", e: "aucune" }, { t: "l’acide, pour un autre réactif", e: "aucune" }, { t: "la température, pour une plus ha", e: "aucune" }] },
    "sav-limite": { capacites: LIM, juste: 0, options: [{ t: "l’eau formée recoupe l’ester", e: "aucune" }, { t: "l’alcool est entièrement utilisé", e: "ce.manque" }, { t: "l’ester s’évapore à mesure", e: "ce.manque" }] },
    "sav-base": { capacites: EQUA, juste: 0, options: [{ t: "CH₃–CO–O⁻ + H₂O", e: "aucune" }, { t: "CH₃–CO–O⁻ + H₃O⁺", e: "ce.acide-base" }, { t: "CH₃–CO–OH₂⁺ + O²⁻", e: "ce.acide-base" }] },
    "anhydride-nom": { capacites: EQUA, juste: 0, options: [{ t: "l’anhydride propanoïque", e: "aucune" }, { t: "l’anhydride éthanoïque", e: "ce.carbones" }, { t: "l’anhydride hexanoïque", e: "ce.carbones" }] },
    "anhydride-eq": { capacites: EQUA, juste: 0, options: [{ t: "CH₃–CO–O–CH₂–CH₃ + CH₃–CO–OH", e: "aucune" }, { t: "CH₃–CO–O–CH₂–CH₃ + H₂O", e: "ce.eq" }, { t: "2 CH₃–CO–O–CH₂–CH₃ + H₂O", e: "ce.eq" }] },
    "anhydride-pari": { capacites: [], juste: null, options: [{ t: "s’arrête aussi à 0,67 mol", e: "aucune" }, { t: "monte jusqu’à 1,00 mol", e: "aucune" }, { t: "dépasse 1,00 mol d’ester", e: "aucune" }] },
    "anhydride-totale": { capacites: TOT, juste: 0, options: [{ t: "il ne se forme pas d’eau", e: "aucune" }, { t: "l’anhydride sert de catalyseur", e: "ce.cat" }, { t: "la réaction est très rapide", e: "ce.vite" }] },
    "base-pari": { capacites: [], juste: null, options: [{ t: "perd encore un tiers, pas plus", e: "aucune" }, { t: "disparaît entièrement", e: "aucune" }, { t: "ne réagit plus du tout", e: "aucune" }] },
    "sapo-eq": { capacites: EQUA, juste: 0, options: [{ t: "CH₃–CO–O⁻ + CH₃–CH₂–OH", e: "aucune" }, { t: "CH₃–CO–OH + CH₃–CH₂–OH", e: "ce.ion" }, { t: "CH₃–CO–OH + CH₃–CH₂–O⁻", e: "ce.ion" }] },
    "sapo-totale": { capacites: EQUA, juste: 0, options: [{ t: "l’acide éthanoïque", e: "aucune" }, { t: "l’éthanol", e: "aucune" }, { t: "l’ion éthanoate", e: "ce.ion" }] },
    triglyceride: { capacites: GRAS, juste: 0, options: [{ t: "3 mol de HO⁻", e: "aucune" }, { t: "1 mol de HO⁻", e: "ce.tri" }, { t: "6 mol de HO⁻", e: "ce.tri" }] },
    "tete-queue": { capacites: SAVON, juste: 0, options: [{ t: "le groupe –CO–O⁻", e: "aucune" }, { t: "la chaîne CH₃–(CH₂)₁₄–", e: "ce.tete" }, { t: "l’ion tout entier", e: "ce.tete" }] },
    "micelle-pari": { capacites: [], juste: null, options: [{ t: "la tête dans l’huile, la chaîne", e: "aucune" }, { t: "la chaîne dans l’huile, la tête", e: "aucune" }, { t: "tout entier dans l’eau, loin de", e: "aucune" }] },
    rappel: { capacites: EQUA, juste: 1, options: [{ t: "0,10 mol d’ester", e: "ce.sapo-lim" }, { t: "0,05 mol d’ester", e: "aucune" }, { t: "plus du tout d’ester", e: "ce.exces" }] },
    "briquet-pari": { capacites: [], juste: null, options: [{ t: "a diminué", e: "aucune" }, { t: "est la même", e: "aucune" }, { t: "a augmenté", e: "aucune" }] },
    "cat-double": { capacites: CATA, juste: 0, options: [{ t: "la durée seulement", e: "aucune" }, { t: "le palier seulement", e: "ce.cat" }, { t: "la durée et le palier", e: "ce.cat" }] },
    "selectif-pari": { capacites: [], juste: null, options: [{ t: "encore de l’éthène, mais plus vi", e: "aucune" }, { t: "l’autre produit, l’éthanal", e: "aucune" }, { t: "autant de l’un que de l’autre", e: "aucune" }] },
    "reflux-pari": { capacites: [], juste: null, options: [{ t: "boucher le ballon", e: "aucune" }, { t: "refroidir les vapeurs", e: "aucune" }, { t: "chauffer plus fort", e: "aucune" }] },
    "reflux-eau": { capacites: MONT, juste: 0, options: [{ t: "les vapeurs sortent par le haut", e: "aucune" }, { t: "la pression monte dans le ballon", e: "ce.ferme" }, { t: "le mélange cesse de bouillir", e: "ce.reflux" }] },
    "montage-choix": { capacites: MONT, juste: 0, options: [{ t: "B : l’ester arrive d’abord", e: "aucune" }, { t: "B : l’acide arrive d’abord", e: "ce.tech" }, { t: "A : l’ester reste en haut", e: "ce.reflux" }] },
    cristalliser: { capacites: MONT, juste: 0, options: [{ t: "dissoudre à chaud, puis refroidi", e: "aucune" }, { t: "dissoudre à froid, puis chauffer", e: "ce.tech" }, { t: "chauffer à sec, puis refroidir", e: "ce.tech" }] },
    filtrer: { capacites: MONT, juste: 0, options: [{ t: "du temps, et des cristaux plus s", e: "aucune" }, { t: "du temps, et des cristaux plus g", e: "ce.tech" }, { t: "du temps, et un liquide bien pur", e: "ce.tech" }] },
    protocole: { capacites: PROTO, juste: 0, options: [{ t: "il a filtré avant de refroidir", e: "aucune" }, { t: "il a chauffé avant de filtrer", e: "ce.etape" }, { t: "il a refroidi après avoir chauff", e: "ce.etape" }] },
    securite: { capacites: SECU, juste: 0, options: [{ t: "la soude, peu à peu, dans l’eau", e: "aucune" }, { t: "l’eau, peu à peu, dans la soude", e: "ce.secu" }, { t: "les deux, d’un seul coup, ensemb", e: "ce.secu" }] },
    "bac17-eq": { capacites: EQUA, juste: 0, options: [{ t: "→ R–CO–O–CH₂–CH₃ + R–CO–OH", e: "aucune" }, { t: "⇄ R–CO–O–CH₂–CH₃ + R–CO–OH", e: "ce.fleche" }, { t: "→ R–CO–O–CH₂–CH₃ + H₂O", e: "ce.eq" }] },
    "bac10-choix": { capacites: TOT, juste: 0, options: [{ t: "la deuxième : rapide et totale", e: "aucune" }, { t: "la première : lente donc complèt", e: "ce.vite" }, { t: "les deux : même catalyseur utili", e: "ce.cat" }] },
    "bac25-vf": { capacites: CATA, juste: 0, options: [{ t: "vrai : seule la durée change", e: "aucune" }, { t: "faux : trois hauteurs finales", e: "ce.coupe" }, { t: "faux : (3) donnera plus d’ester", e: "ce.cat" }] },
    retour: { capacites: EQUA, juste: 0, options: [{ t: "assez de soude, chauffée à reflu", e: "aucune" }, { t: "de l’eau et de l’acide sulfuriqu", e: "ce.cat" }, { t: "de l’eau, chauffée à reflux", e: "ce.sapo-lim" }] },
  },
  gabarits: {
    "ctl-anhydride": {
      capacites: ["pc-pc 2.4.2.4", "pc-sm 2.4.2.4", "pc-svt 2.4.9.4", "pc-pc 2.4.2.5", "pc-sm 2.4.2.5", "pc-svt 2.4.9.5"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "deux esters pour un alcool": "ce.eq",
        "eau écrite dans les produits": "ce.eq",
        "le carbone du CO oublié": "ce.carbones",
        "les deux moitiés comptées ensemble": "ce.carbones",
        "rapide confondu avec totale": "ce.vite",
        "réaction crue limitée": "ce.fleche",
      },
    },
    "ctl-saponification": {
      capacites: ["pc-pc 2.4.2.4", "pc-sm 2.4.2.4", "pc-svt 2.4.9.4"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "réaction crue limitée": "ce.sapo-lim",
        "quantité de départ prise pour le reste": "aucune",
        "réactif limitant mal choisi": "ce.exces",
        "acide écrit au lieu de l’ion": "ce.ion",
        "charge du mauvais côté": "ce.ion",
        "HO⁻ pris pour un catalyseur": "ce.bilan",
      },
    },
    "ctl-savon": {
      capacites: ["pc-pc 2.4.2.4", "pc-sm 2.4.2.4", "pc-pc 2.4.2.6", "pc-sm 2.4.2.6"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "un seul groupe ester compté": "ce.tri",
        "facteur trois à l’envers": "ce.tri",
        "rapport de masses": "ce.rdt",
      },
    },
    "ctl-rendement": {
      capacites: ["pc-pc 2.4.2.6", "pc-sm 2.4.2.6", "pc-svt 2.4.9.6"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "réactif limitant mal choisi": "ce.exces",
        "rendement sur le réactif en excès": "ce.rdt",
        "millilitres pris pour des grammes": "ce.ml",
        "rapport de masses": "ce.rdt",
      },
    },
    "ctl-tete-chaine": {
      capacites: ["pc-pc 2.4.2.7", "pc-sm 2.4.2.7", "pc-svt 2.4.9.7"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "tête et queue échangées": "ce.tete",
        "ion pris d’un seul bloc": "ce.tete",
      },
    },
    "ctl-catalyseur": {
      capacites: ["pc-pc 2.4.2.8", "pc-sm 2.4.2.8", "pc-svt 2.4.9.8", "pc-pc 2.4.2.5", "pc-sm 2.4.2.5", "pc-svt 2.4.9.5"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "catalyseur qui déplace le palier": "ce.cat",
        "effet sur la durée oublié": "aucune",
        "changement de réactif cru sans effet sur le palier": "ce.reactif",
        "réaction crue limitée": "ce.reactif",
        "catalyseur cru sans choix": "ce.selectif",
        "catalyseur cru consommé": "ce.bilan",
      },
    },
    "ctl-deux-courbes": {
      capacites: ["pc-pc 2.4.2.5", "pc-sm 2.4.2.5", "pc-svt 2.4.9.5", "pc-pc 2.4.2.6", "pc-sm 2.4.2.6", "pc-svt 2.4.9.6", "pc-pc 2.4.2.8", "pc-sm 2.4.2.8", "pc-svt 2.4.9.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "paliers non comparés": "aucune",
        "courbes échangées": "aucune",
        "moitié de la durée au lieu de la moitié du palier": "ce.demi",
        "palier de l’autre courbe": "ce.demi",
        "avancement pris pour le taux": "ce.taux",
        "réaction crue totale": "aucune",
        "courbe coupée prise pour un palier": "ce.coupe",
      },
    },
    "ctl-montage": {
      capacites: ["pc-pc 2.4.2.1", "pc-sm 2.4.2.1", "pc-svt 2.4.9.1", "pc-pc 2.4.2.2", "pc-sm 2.4.2.2", "pc-svt 2.4.9.2", "pc-pc 2.4.2.3", "pc-sm 2.4.2.3", "pc-svt 2.4.9.3"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "technique mal choisie": "ce.tech",
        "raison d’une étape ignorée": "ce.etape",
        "règle de sécurité inversée": "ce.secu",
        "danger mal identifié": "ce.ferme",
      },
    },
  },
};
