/**
 * Catalogue d'apprentissage de la leçon `respiration-fermentation` (format v3)
 * et de ses 5 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/respiration-fermentation-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/respiration-fermentation.js` (les libellés `erreur`,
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

const C111 = ["svt-svt 1.1.1", "svt-pc 1.1.1"];
const C112 = ["svt-svt 1.1.2", "svt-pc 1.1.2"];
const C113 = ["svt-svt 1.1.3", "svt-pc 1.1.3"];
const C114 = ["svt-svt 1.1.4", "svt-pc 1.1.4"];
const C115 = ["svt-svt 1.1.5", "svt-pc 1.1.5"];
const C116 = ["svt-svt 1.1.6", "svt-pc 1.1.6"];
const C117 = ["svt-svt 1.1.7", "svt-pc 1.1.7"];
const C118 = ["svt-svt 1.1.8", "svt-pc 1.1.8"];
const C119 = ["svt-svt 1.1.9", "svt-pc 1.1.9"];

export const RESPIRATION_FERMENTATION: CatalogueLecon = {
  lecon: "respiration-fermentation",
  matiere: "svt",
  signature:
    "pasteur,v-savoir,exao-glucose,exao-pente,exao-sans-o2,mito-levures,radio-c14,mito-isolees,glycolyse-bilan,ultra,krebs-bilan,chute,pompes,ph-espace,mitchell,rappel,pari-fuite,chaleur,pari-cyanure,pari-sans-o2,bilan-34,fermentation-role,alcoolique,lactique,bilan-2,retour-pasteur,rendement-resp,rendement-ferm,ou-energie,synthese,bac-doc,bac-q1,bac-q3,bac-2,bac-2-q3,bac-p1-sens,bac-redige,vers-muscle,fin",
  questions: {
    pasteur: { capacites: [], juste: null, options: [{ t: "plus de levures avec de l’air", e: "aucune" }, { t: "autant dans les deux flacons", e: "aucune" }, { t: "plus de levures sans air", e: "aucune" }] },
    "v-savoir": { capacites: C111, juste: 0, options: [{ t: "dans chaque cellule, qui le cons", e: "aucune" }, { t: "dans les poumons, qui le consomm", e: "rf.respirer-poumons" }, { t: "dans le sang, qui le consomme", e: "rf.transport-consommation" }] },
    "exao-glucose": { capacites: C113, juste: 0, options: [{ t: "un flacon de glucose sans levure", e: "aucune" }, { t: "un second flacon identique, à 20", e: "rf.repetition-temoin" }, { t: "un flacon de levures sans glucos", e: "rf.temoin-autre-variable" }] },
    "exao-sans-o2": { capacites: C114, juste: 0, options: [{ t: "elle dégrade le glucose par une", e: "aucune" }, { t: "elle respire encore, sans dioxyg", e: "rf.co2-respiration" }, { t: "elle utilise l’oxygène du glucos", e: "rf.o2-du-glucose" }] },
    "mito-levures": { capacites: C112, juste: 0, options: [{ t: "elles interviennent dans la resp", e: "aucune" }, { t: "elles interviennent dans la ferm", e: "rf.mito-fermentation" }, { t: "elles fabriquent l’O₂ consommé", e: "rf.mito-fabrique-o2" }] },
    "radio-c14": { capacites: C112, juste: 0, options: [{ t: "dans le hyaloplasme : P y appara", e: "aucune" }, { t: "dans la mitochondrie : P y est à", e: "rf.glycolyse-mitochondrie" }, { t: "dans les deux : P est dans les d", e: "rf.presence-ordre" }] },
    "mito-isolees": { capacites: C113, juste: 0, options: [{ t: "O₂ ne baisse qu’après le pyruvat", e: "aucune" }, { t: "O₂ baisse dès le glucose", e: "rf.glucose-entre-mito" }, { t: "O₂ ne baisse jamais", e: "rf.mito-inerte" }] },
    "glycolyse-bilan": { capacites: C115, juste: 0, options: [{ t: "2 ATP et 2 RH₂", e: "aucune" }, { t: "4 ATP et 2 RH₂", e: "rf.invest-oublie" }, { t: "0 ATP et 1 RH₂", e: "rf.un-pyruvate" }] },
    "krebs-bilan": { capacites: C115, juste: 0, options: [{ t: "6 CO₂, 2 ATP, 10 RH₂", e: "aucune" }, { t: "3 CO₂, 1 ATP, 5 RH₂", e: "rf.un-pyruvate" }, { t: "4 CO₂, 2 ATP, 8 RH₂", e: "rf.decarb-oubliee" }] },
    chute: { capacites: C115, juste: 0, options: [{ t: "des RH₂ vers l’O₂", e: "aucune" }, { t: "de l’O₂ vers les RH₂", e: "rf.o2-donneur" }, { t: "des RH₂ vers l’ATP synthase", e: "rf.electrons-atp" }] },
    pompes: { capacites: C115, juste: 0, options: [{ t: "de la matrice vers l’espace inte", e: "aucune" }, { t: "de l’espace intermembranaire ver", e: "rf.sens-h-inverse" }, { t: "dans les deux sens, autant de ch", e: "rf.membrane-permeable" }] },
    "ph-espace": { capacites: C115, juste: 0, options: [{ t: "il baisse : plus de H⁺, pH plus", e: "aucune" }, { t: "il monte : plus de H⁺, pH plus é", e: "rf.ph-inverse" }, { t: "il ne change pas : les H⁺ n’agis", e: "rf.h-ph-sans-lien" }] },
    mitchell: { capacites: C115, juste: 0, options: [{ t: "de l’ATP, par les sphères pédonc", e: "aucune" }, { t: "rien : sans électrons, pas d’ATP", e: "rf.chaine-fabrique-atp" }, { t: "de l’ATP, en tout point de la me", e: "rf.gradient-sans-synthase" }] },
    rappel: { capacites: C112, juste: 0, options: [{ t: "glycolyse : hyaloplasme ; cycle", e: "aucune" }, { t: "glycolyse : hyaloplasme ; cycle", e: "rf.krebs-hors-matrice" }, { t: "glycolyse : matrice ; cycle de K", e: "rf.glycolyse-mitochondrie" }] },
    "pari-fuite": { capacites: [], juste: null, options: [{ t: "O₂ consommé ; ATP en forte baiss", e: "aucune" }, { t: "O₂ non consommé ; ATP arrêté", e: "aucune" }, { t: "O₂ consommé ; ATP en hausse", e: "aucune" }] },
    chaleur: { capacites: C115, juste: 0, options: [{ t: "dans la chaleur, au passage des", e: "aucune" }, { t: "dans l’eau, formée au bout de la", e: "rf.energie-eau" }, { t: "nulle part, elle est détruite", e: "rf.energie-detruite" }] },
    "pari-cyanure": { capacites: [], juste: null, options: [{ t: "O₂ non consommé ; ATP de la cell", e: "aucune" }, { t: "O₂ non consommé ; ATP de la cell", e: "aucune" }, { t: "O₂ consommé plus vite ; ATP de l", e: "aucune" }] },
    "pari-sans-o2": { capacites: [], juste: null, options: [{ t: "la chaîne s’arrête ; la glycolys", e: "aucune" }, { t: "la chaîne s’arrête ; la glycolys", e: "aucune" }, { t: "la chaîne continue, avec l’oxygè", e: "aucune" }] },
    "bilan-34": { capacites: C115, juste: 0, options: [{ t: "10 × 3 + 2 × 2 = 34 ATP", e: "aucune" }, { t: "12 × 3 = 36 ATP", e: "rf.fad-comme-nad" }, { t: "12 × 1 = 12 ATP", e: "rf.coenzyme-atp" }] },
    "fermentation-role": { capacites: C115, juste: 0, options: [{ t: "à refaire des R pour la glycolys", e: "aucune" }, { t: "à fabriquer des ATP en plus", e: "rf.ferm-atp-plus" }, { t: "à éliminer le pyruvate, un déche", e: "rf.pyruvate-dechet" }] },
    alcoolique: { capacites: C115, juste: 0, options: [{ t: "dans un CO₂ rejeté", e: "aucune" }, { t: "dans un RH₂ réduit", e: "rf.rh2-carbone" }, { t: "dans un acide lactique", e: "rf.alc-lac" }] },
    lactique: { capacites: C115, juste: 0, options: [{ t: "aucun CO₂ : les trois carbones r", e: "aucune" }, { t: "un CO₂ : comme chez la levure", e: "rf.alc-lac" }, { t: "trois CO₂ : le pyruvate est oxyd", e: "rf.ferm-respiration" }] },
    "bilan-2": { capacites: C117, juste: 0, options: [{ t: "2 ATP : ceux de la glycolyse", e: "aucune" }, { t: "0 ATP : sans O₂, plus d’ATP", e: "rf.sans-o2-plus-atp" }, { t: "4 ATP : les 2 RH₂ de la glycolys", e: "rf.coenzyme-atp" }] },
    "retour-pasteur": { capacites: C114, juste: 0, options: [{ t: "avec l’air, le glucose donne 38", e: "aucune" }, { t: "avec l’air, l’O₂ apporte 38 ATP", e: "rf.o2-aliment" }, { t: "sans air, le glucose donne 0 ATP", e: "rf.sans-o2-plus-atp" }] },
    "rendement-resp": { capacites: C118, juste: 0, options: [{ t: "38 × 30,5 / 2 860 × 100 ≈ 40,5 %", e: "aucune" }, { t: "38 / 2 860 × 100 ≈ 1,3 %", e: "rf.rendement-oubli-atp" }, { t: "2 860 / (38 × 30,5) × 100 ≈ 247", e: "rf.rendement-inverse" }] },
    "rendement-ferm": { capacites: C118, juste: 0, options: [{ t: "2 × 30,5 / 2 860 × 100 ≈ 2,1 %", e: "aucune" }, { t: "2 × 30,5 / (38 × 30,5) × 100 ≈ 5", e: "rf.rendement-reference" }, { t: "2 × 30,5 / 2 860 ≈ 0,02 %", e: "rf.pourcentage-oublie" }] },
    "ou-energie": { capacites: C118, juste: 0, options: [{ t: "dans l’éthanol ou le lactate, ri", e: "aucune" }, { t: "en chaleur, comme pour la respir", e: "rf.ferm-chaleur" }, { t: "dans le CO₂ rejeté, riche en éne", e: "rf.co2-riche" }] },
    "bac-doc": { capacites: C115, juste: 0, options: [{ t: "séparer hyaloplasme et mitochond", e: "aucune" }, { t: "compter hyaloplasme et mitochond", e: "rf.glycolyse-pyruvates" }, { t: "écrire le bilan du cours, 38 ATP", e: "rf.reciter-cours" }] },
    "bac-q1": { capacites: C115, juste: 0, options: [{ t: "8 (NADH, H⁺) ; 2 FADH₂ ; 2 ATP", e: "aucune" }, { t: "6 (NADH, H⁺) ; 2 FADH₂ ; 2 ATP", e: "rf.decarb-oubliee" }, { t: "10 (NADH, H⁺) ; 2 FADH₂ ; 4 ATP", e: "rf.glycolyse-pyruvates" }] },
    "bac-q3": { capacites: C113, juste: 0, options: [{ t: "2-DG → hexokinase inhibée → peu", e: "aucune" }, { t: "2-DG → chaîne inhibée → peu de R", e: "rf.cible-confondue" }, { t: "2-DG → hexokinase inhibée → ferm", e: "rf.ferm-aussi-rentable" }] },
    "bac-2": { capacites: C115, juste: 0, options: [{ t: "chez Cox6A, plus d’UCP libère pl", e: "aucune" }, { t: "chez Cox6A, l’UCP fait plus d’AT", e: "rf.decoupleur-atp" }, { t: "chez Cox6A, l’UCP consomme l’O₂", e: "rf.ucp-complexe" }] },
    "bac-2-q3": { capacites: C115, juste: 0, options: [{ t: "complexe IV moins actif → UCP pl", e: "aucune" }, { t: "complexe IV moins actif → UCP pl", e: "rf.decoupleur-atp" }, { t: "complexe IV moins actif → UCP pl", e: "rf.sens-h-inverse" }] },
    "bac-p1-sens": { capacites: C115, juste: 0, options: [{ t: "a : de la matrice vers l’espace", e: "aucune" }, { t: "a : de l’espace intermembranaire", e: "rf.sens-h-inverse" }, { t: "a : de la matrice vers l’espace", e: "rf.turbine-pompe" }] },
  },
  gabarits: {
    "exao": {
      capacites: ["svt-svt 1.1.1", "svt-pc 1.1.1", "svt-svt 1.1.3", "svt-pc 1.1.3", "svt-svt 1.1.4", "svt-pc 1.1.4", "svt-svt 1.1.9", "svt-pc 1.1.9"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "tout le CO₂ attribué à la respiration": "rf.co2-respiration",
        "repère d’injection ignoré": "rf.repere-ignore",
        "lecture d’une valeur au lieu d’un écart": "rf.valeur-pas-ecart",
        "quantité prise pour une vitesse": "rf.valeur-pas-ecart",
        "sans O₂, plus d’ATP": "rf.sans-o2-plus-atp",
        "témoin d’une autre variable": "rf.temoin-autre-variable",
        "répétition prise pour un témoin": "rf.repetition-temoin",
        "glucose supposé entrer dans la mitochondrie": "rf.glucose-entre-mito",
        "O₂ consommé tracé au lieu de l’O₂ restant": "rf.o2-consomme-trace",
        "mitochondrie crue inactive hors de la cellule": "rf.mito-inerte",
        "rôle de l’O₂ inversé (produit au lieu de consommé)": "rf.mito-fabrique-o2",
        "témoin oublié : le milieu consomme l’O₂": "rf.temoin-oublie",
        "fermentation confondue avec la respiration": "rf.ferm-respiration",
        "cyanure supposé accélérer la respiration": "rf.cyanure-accelere",
        "cible du cyanure confondue": "rf.cible-confondue",
      },
    },
    "bilan": {
      capacites: ["svt-svt 1.1.5", "svt-pc 1.1.5", "svt-svt 1.1.7", "svt-pc 1.1.7", "svt-svt 1.1.10", "svt-pc 1.1.10"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "FADH₂ compté comme un NADH,H⁺": "rf.fad-comme-nad",
        "coenzyme compté comme un ATP": "rf.coenzyme-atp",
        "cycle de Krebs pris pour la source de l’ATP": "rf.krebs-source-atp",
        "glycolyse oubliée du total": "inattention",
        "fermentation confondue avec la respiration": "rf.ferm-respiration",
        "sans O₂, plus d’ATP": "rf.sans-o2-plus-atp",
        "la fermentation produit de l’ATP en plus": "rf.ferm-atp-plus",
        "fermentation lactique prise pour alcoolique": "rf.alc-lac",
        "CO₂ de la respiration compté pour la fermentation": "rf.ferm-respiration",
        "investissement de 2 ATP oublié": "rf.invest-oublie",
        "un seul pyruvate compté": "rf.un-pyruvate",
        "un seul glucose compté": "rf.un-pyruvate",
        "décarboxylation oxydative oubliée": "rf.decarb-oubliee",
        "glycolyse comptée dans le bilan des pyruvates": "rf.glycolyse-pyruvates",
      },
    },
    "rendement": {
      capacites: ["svt-svt 1.1.8", "svt-pc 1.1.8"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "30,5 kJ par ATP oublié": "rf.rendement-oubli-atp",
        "rapport du rendement inversé": "rf.rendement-inverse",
        "pourcentage oublié": "rf.pourcentage-oublie",
        "la respiration prise pour référence": "rf.rendement-reference",
        "masse prise pour un nombre de moles": "inattention",
      },
    },
    "localisation": {
      capacites: ["svt-svt 1.1.2", "svt-pc 1.1.2", "svt-svt 1.1.6", "svt-pc 1.1.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "enzyme du cycle placée dans le hyaloplasme": "rf.enzyme-mal-placee",
        "enzyme du cycle placée sur la membrane externe": "rf.enzyme-mal-placee",
        "enzyme du cycle placée dans l’espace intermembranaire": "rf.enzyme-mal-placee",
        "glycolyse placée dans la mitochondrie": "rf.glycolyse-mitochondrie",
        "enzyme de la fermentation placée dans la mitochondrie": "rf.fermentation-mitochondrie",
        "fermentation placée dans la mitochondrie": "rf.fermentation-mitochondrie",
        "chaîne respiratoire placée dans la matrice": "rf.chaine-hors-membrane",
        "chaîne respiratoire placée dans le hyaloplasme": "rf.chaine-hors-membrane",
        "cycle de Krebs placé dans le hyaloplasme": "rf.krebs-hors-matrice",
        "cycle de Krebs placé sur la membrane interne": "rf.krebs-hors-matrice",
        "ATP synthase placée sur la membrane externe": "rf.atp-synthase-mal-placee",
        "phosphorylation oxydative placée dans le hyaloplasme": "rf.atp-synthase-mal-placee",
        "décarboxylation oxydative placée dans le hyaloplasme": "rf.krebs-hors-matrice",
        "étape de la matrice placée sur la membrane externe": "rf.krebs-hors-matrice",
      },
    },
    "inhibiteur": {
      capacites: ["svt-svt 1.1.3", "svt-pc 1.1.3", "svt-svt 1.1.4", "svt-pc 1.1.4", "svt-svt 1.1.5", "svt-pc 1.1.5"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "effet de l’agent ignoré": "inattention",
        "effet de l’inhibiteur inversé": "inattention",
        "cible d’un inhibiteur confondue": "rf.cible-confondue",
        "fermentation supposée aussi rentable": "rf.ferm-aussi-rentable",
        "répétition prise pour un témoin": "rf.repetition-temoin",
        "témoin oublié": "rf.temoin-oublie",
        "effet de l’absence d’O₂ inversé": "inattention",
        "la fermentation produit de l’ATP en plus": "rf.ferm-atp-plus",
        "glycolyse supposée indépendante de la chaîne": "rf.glycolyse-independante",
        "cyanure supposé accélérer la respiration": "rf.cyanure-accelere",
        "ATP supposé réserve : il tiendrait": "rf.atp-reserve",
        "découpleur supposé faire plus d’ATP": "rf.decoupleur-atp",
        "sens des H⁺ inversé": "rf.sens-h-inverse",
        "énergie supposée détruite": "rf.energie-detruite",
        "oxygène supposé fourni par le glucose": "rf.o2-du-glucose",
      },
    },
    "restitution": {
      capacites: ["svt-svt 1.1.2", "svt-pc 1.1.2", "svt-svt 1.1.5", "svt-pc 1.1.5", "svt-svt 1.1.6", "svt-pc 1.1.6"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "ordre des étapes inversé": "rf.ordre-etapes",
        "turbine prise pour une pompe": "rf.turbine-pompe",
        "membranes externe et interne confondues": "rf.membranes-confondues",
        "crête prise pour la matrice": "rf.crete-matrice",
        "sens des H⁺ inversé": "rf.sens-h-inverse",
        "chaîne respiratoire placée dans la matrice": "rf.chaine-hors-membrane",
        "étape placée dans le mauvais compartiment": "rf.localisation-confondue",
        "fermentation confondue avec la respiration": "rf.ferm-respiration",
        "étape définie à la place d’une autre": "rf.localisation-confondue",
        "ATP brut surévalué": "inattention",
        "coenzyme non réduit": "inattention",
        "fermentations alcoolique et lactique confondues": "rf.alc-lac",
        "O₂ pris pour le donneur d’électrons": "rf.o2-donneur",
        "glycolyse placée dans la mitochondrie": "rf.glycolyse-mitochondrie",
        "la fermentation produit de l’ATP en plus": "rf.ferm-atp-plus",
        "cycle de Krebs pris pour la source de l’ATP": "rf.krebs-source-atp",
        "électrons et H⁺ confondus": "rf.electrons-h-confondus",
        "réaction écrite à l’envers": "inattention",
        "fermentation placée dans la mitochondrie": "rf.fermentation-mitochondrie",
      },
    },
  },
};
