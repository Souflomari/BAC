/**
 * Catalogue d'apprentissage de la leçon `genetique-populations` (format v3)
 * et de ses 5 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/genetique-populations-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/genetique-populations.js` (les libellés `erreur`,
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

const POP = ["svt-svt 4.1.1", "svt-sma 2.2.1"];
const HW = ["svt-svt 4.1.2", "svt-sma 2.2.2"];
const GEN = ["svt-svt 4.1.3", "svt-sma 2.2.3"];

export const GENETIQUE_POPULATIONS: CatalogueLecon = {
  lecon: "genetique-populations",
  matiere: "svt",
  signature:
    "enigme,v-savoir,population,freq-genotypes,compter-alleles,p-par-genotypes,gametes-pool,q-carre,deux-pq,somme,yule,p-prime,phenotypes,une-generation,panmixie,conditions,rappel,tester-geste,theoriques,comparer,equilibre-def,on-ne-voit-pas,racine,porteurs,retour,cachette,bac-geste,bac-q,bac-2pq,bac2-p,bac2-theo,bac2-conclure,bac-redige,fin",
  questions: {
    enigme: { capacites: [], juste: null, options: [{ t: "à peu près 1 : porteurs et malad", e: "aucune" }, { t: "à peu près 2 : chaque malade a d", e: "aucune" }, { t: "environ 200 : un porteur, c’est", e: "aucune" }] },
    "v-savoir": { capacites: [], juste: 0, options: [{ t: "¼ : b doit venir des deux parent", e: "aucune" }, { t: "½ : le père donne b une fois sur", e: "gh.alleles-un-seul-parent" }, { t: "¾ : trois cases sur quatre porte", e: "gh.sain-pris-pour-malade" }] },
    population: { capacites: POP, juste: 0, options: [{ t: "Les escargots d’une espèce, dans", e: "aucune" }, { t: "Les escargots d’une espèce, dans", e: "gp.population-criteres" }, { t: "Les escargots de deux espèces vo", e: "gp.population-criteres" }] },
    "freq-genotypes": { capacites: POP, juste: 0, options: [{ t: "0,24", e: "aucune" }, { t: "0,33", e: "gp.un-tiers-genotype" }, { t: "240", e: "gp.effectif-frequence" }] },
    "compter-alleles": { capacites: POP, juste: 0, options: [{ t: "0,3", e: "aucune" }, { t: "0,18", e: "gp.allele-genotype" }, { t: "0,6", e: "gp.diviser-par-n" }] },
    "p-par-genotypes": { capacites: POP, juste: 0, options: [{ t: "f(B//B) + ½ f(B//b)", e: "aucune" }, { t: "f(B//B) + f(B//b)", e: "gp.heterozygote-entier" }, { t: "f(B//B)", e: "gp.homozygotes-seuls" }] },
    "gametes-pool": { capacites: HW, juste: 0, options: [{ t: "0,3 : chaque escargot partage se", e: "aucune" }, { t: "0,18 : seuls les b//b font des g", e: "gp.homozygotes-seuls" }, { t: "0,5 : un gamète sur deux, comme", e: "gp.mendel-population" }] },
    "q-carre": { capacites: HW, juste: 0, options: [{ t: "0,09 : il faut b deux fois, 0,3", e: "aucune" }, { t: "0,3 : c’est la fréquence de l’al", e: "gp.allele-genotype" }, { t: "0,25 : un quart, comme dans l’éc", e: "gp.mendel-population" }] },
    "deux-pq": { capacites: HW, juste: 0, options: [{ t: "0,42 : 2 × 0,7 × 0,3", e: "aucune" }, { t: "0,21 : 0,7 × 0,3", e: "gp.une-case-pq" }, { t: "0,5 : 2 × ½ × ½", e: "gp.mendel-population" }] },
    yule: { capacites: [], juste: null, options: [{ t: "Elle dépasse 0,7 : B, dominant,", e: "aucune" }, { t: "Elle reste 0,7 : aucun allèle ne", e: "aucune" }, { t: "Elle se rapproche de 0,5 : les d", e: "aucune" }] },
    "p-prime": { capacites: HW, juste: 0, options: [{ t: "p' = p² + ½ × 2pq", e: "aucune" }, { t: "p' = p² + 2pq", e: "gp.heterozygote-entier" }, { t: "p' = p²", e: "gp.homozygotes-seuls" }] },
    phenotypes: { capacites: GEN, juste: 0, options: [{ t: "0,91 : les B//B et les B//b", e: "aucune" }, { t: "0,7 : la fréquence de l’allèle B", e: "gp.phenotype-allele" }, { t: "0,49 : les B//B seulement", e: "gp.homozygotes-seuls" }] },
    "une-generation": { capacites: [], juste: null, options: [{ t: "0,2, puis 0,2 : sans hétérozygot", e: "aucune" }, { t: "0,04 dès la génération 1, puis 0", e: "aucune" }, { t: "elle baisse un peu à chaque géné", e: "aucune" }] },
    panmixie: { capacites: HW, juste: 0, options: [{ t: "que les couples se forment sans", e: "aucune" }, { t: "que l’allèle B soit dominant sur", e: "gp.panmixie-ignoree" }, { t: "que les deux parents soient b//b", e: "gp.homozygotes-seuls" }] },
    conditions: { capacites: POP, juste: 0, options: [{ t: "chaque génotype laisse autant de", e: "aucune" }, { t: "aucun individu ne meurt avant de", e: "gp.conditions-confondues" }, { t: "les génotypes restent dans les m", e: "gp.conditions-confondues" }] },
    rappel: { capacites: POP, juste: 0, options: [{ t: "0,6", e: "aucune" }, { t: "0,36", e: "gp.allele-genotype" }, { t: "0,84", e: "gp.heterozygote-entier" }] },
    "tester-geste": { capacites: HW, juste: 0, options: [{ t: "calculer p et q depuis les obser", e: "aucune" }, { t: "vérifier que p + q est bien égal", e: "gp.identite-test" }, { t: "supposer f(b//b) = q² et en tire", e: "gp.supposer-pour-tester" }] },
    theoriques: { capacites: HW, juste: 0, options: [{ t: "420", e: "aucune" }, { t: "210", e: "gp.une-case-pq" }, { t: "240", e: "gp.observe-recopie" }] },
    comparer: { capacites: HW, juste: 0, options: [{ t: "Pas d’équilibre : moins d’hétéro", e: "aucune" }, { t: "Équilibre : p + q = 0,7 + 0,3 =", e: "gp.identite-test" }, { t: "Pas d’équilibre : p et q ne sont", e: "gp.equilibre-p-q-egaux" }] },
    "equilibre-def": { capacites: HW, juste: 0, options: [{ t: "A : 0,81 ; 0,18 ; 0,01", e: "aucune" }, { t: "B : 0,40 ; 0,20 ; 0,40", e: "gp.equilibre-p-q-egaux" }, { t: "C : 0,33 ; 0,34 ; 0,33", e: "gp.un-tiers-genotype" }] },
    "on-ne-voit-pas": { capacites: HW, juste: 0, options: [{ t: "Supposer l’équilibre, et l’écrir", e: "aucune" }, { t: "Tester l’équilibre, comme pour l", e: "gp.tester-sans-porteurs" }, { t: "Prendre q = 1/10 000, la part de", e: "gp.allele-genotype" }] },
    racine: { capacites: HW, juste: 0, options: [{ t: "0,01", e: "aucune" }, { t: "0,0001", e: "gp.allele-genotype" }, { t: "0,00005", e: "gp.q-moitie" }] },
    porteurs: { capacites: HW, juste: 0, options: [{ t: "0,0198", e: "aucune" }, { t: "0,0001", e: "gp.q2-porteurs" }, { t: "0,0099", e: "gp.une-case-pq" }] },
    retour: { capacites: HW, juste: 0, options: [{ t: "198", e: "aucune" }, { t: "2", e: "gp.porteurs-parents" }, { t: "99", e: "gp.une-case-pq" }] },
    cachette: { capacites: HW, juste: 0, options: [{ t: "99 sur 100", e: "aucune" }, { t: "1 sur 3", e: "gp.recessif-chez-malades" }, { t: "198 sur 199", e: "gp.recessif-chez-malades" }] },
    "bac-geste": { capacites: HW, juste: 0, options: [{ t: "Poser f(m//m) = q², l’équilibre", e: "aucune" }, { t: "Prendre q = 1/20 000, la part de", e: "gp.allele-genotype" }, { t: "Compter les allèles m chez les s", e: "gp.tester-sans-porteurs" }] },
    "bac-q": { capacites: HW, juste: 0, options: [{ t: "0,99293", e: "aucune" }, { t: "0,99995", e: "gp.p-un-moins-q2" }, { t: "0,9929", e: "gp.arrondi-trop-tot" }] },
    "bac-2pq": { capacites: HW, juste: 0, options: [{ t: "0,01404", e: "aucune" }, { t: "0,00702", e: "gp.une-case-pq" }, { t: "0,01414", e: "gp.p-egal-un" }] },
    "bac2-p": { capacites: POP, juste: 0, options: [{ t: "0,81", e: "aucune" }, { t: "0,64", e: "gp.allele-genotype" }, { t: "0,98", e: "gp.heterozygote-entier" }] },
    "bac2-theo": { capacites: HW, juste: 0, options: [{ t: "1 539", e: "aucune" }, { t: "1 700", e: "gp.observe-recopie" }, { t: "950", e: "gp.qn-effectif" }] },
    "bac2-conclure": { capacites: HW, juste: 0, options: [{ t: "Pas d’équilibre : plus d’hétéroz", e: "aucune" }, { t: "Équilibre : les écarts entre obs", e: "gp.ecart-faible" }, { t: "Pas d’équilibre : moins d’hétéro", e: "gp.sens-ecart-inverse" }] },
  },
  gabarits: {
    "frequences-alleliques": {
      capacites: ["svt-svt 4.1.1", "svt-sma 2.2.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "génotype pris pour allèle": "gp.allele-genotype",
        "hétérozygote compté pour un exemplaire entier": "gp.heterozygote-entier",
        "homozygotes seuls": "gp.homozygotes-seuls",
        "division par N au lieu de 2N": "gp.diviser-par-n",
        "effectif pris pour une fréquence": "gp.effectif-frequence",
        "un tiers par génotype": "gp.un-tiers-genotype",
      },
    },
    "test-equilibre": {
      capacites: ["svt-svt 4.1.2", "svt-sma 2.2.2"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "homozygotes seuls": "gp.homozygotes-seuls",
        "hétérozygote compté pour un exemplaire entier": "gp.heterozygote-entier",
        "supposer l’équilibre pour le tester": "gp.supposer-pour-tester",
        "une seule case pq": "gp.une-case-pq",
        "q × N pris pour un effectif de génotype": "gp.qn-effectif",
        "effectif observé recopié": "gp.observe-recopie",
        "p + q = 1 pris pour un test": "gp.identite-test",
        "équilibre pris pour p = q": "gp.equilibre-p-q-egaux",
        "sens de l’écart lu à l’envers": "gp.sens-ecart-inverse",
        "petit écart pris pour une rupture": "gp.ecart-surinterprete",
        "p × N pris pour un effectif de génotype": "gp.qn-effectif",
      },
    },
    "malades-porteurs": {
      capacites: ["svt-svt 4.1.2", "svt-sma 2.2.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "fréquence des malades prise pour q": "gp.allele-genotype",
        "1 − q² au lieu de 1 − q": "gp.p-un-moins-q2",
        "un chiffre de moins que demandé": "gp.arrondi-trop-tot",
        "q² pris pour les porteurs": "gp.q2-porteurs",
        "une seule case pq": "gp.une-case-pq",
        "2q au lieu de 2pq": "gp.p-egal-un",
        "fréquence des malades divisée par deux": "gp.q-moitie",
        "porteurs sans le facteur 2": "gp.une-case-pq",
      },
    },
    "generations": {
      capacites: ["svt-svt 4.1.3", "svt-sma 2.2.3"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "la génération suivante garde les fréquences génotypiques": "gp.genotypes-inchanges",
        "équilibre atteint lentement": "gp.equilibre-lent",
        "¼ de Mendel appliqué à une population": "gp.mendel-population",
        "fréquence d’un allèle prise pour celle d’un génotype": "gp.allele-genotype",
        "équilibre pris pour p = q": "gp.equilibre-p-q-egaux",
        "le plus fréquent qui monte": "gp.dominant-envahit",
        "hétérozygote compté pour un exemplaire entier": "gp.heterozygote-entier",
        "fréquence d’un génotype prise pour celle d’un allèle": "gp.allele-genotype",
        "génotypes de la génération précédente": "gp.genotypes-inchanges",
        "une seule case pq": "gp.une-case-pq",
        "½ de Mendel appliqué à une population": "gp.mendel-population",
        "le dominant qui monte": "gp.dominant-envahit",
        "fréquence du phénotype prise pour celle de l’allèle": "gp.phenotype-allele",
        "[B] pris pour p": "gp.phenotype-allele",
        "[B] pris pour p²": "gp.phenotype-allele",
      },
    },
    "conditions": {
      capacites: ["svt-svt 4.1.1", "svt-sma 2.2.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "pool génique d’un seul individu": "gp.pool-population",
        "pool génique pris pour la population": "gp.pool-population",
        "migration mal définie": "gp.conditions-confondues",
        "équilibre pris pour p = q": "gp.equilibre-p-q-egaux",
        "formule toujours vraie prise pour un test": "gp.identite-test",
        "lieu oublié": "gp.population-criteres",
        "une population prise pour un lieu": "gp.population-criteres",
        "mutation mal définie": "gp.conditions-confondues",
        "conditions confondues": "gp.conditions-confondues",
        "condition inventée": "gp.panmixie-ignoree",
      },
    },
  },
};
