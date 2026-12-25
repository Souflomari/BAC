/**
 * Catalogue d'apprentissage de la leçon `genetique-humaine` (format v3)
 * et de ses 6 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/genetique-humaine-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/genetique-humaine.js` (les libellés `erreur`,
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

const ARBRE = ["svt-svt 3.3.1", "svt-sma 1.3.1"];
const X = ["svt-svt 3.2.1", "svt-sma 1.2.1"];
const CARYO = ["svt-svt 3.1.2", "svt-sma 1.1.2"];
const ANOM = ["svt-svt 3.3.2", "svt-sma 1.3.2"];
const DPN = ["svt-svt 3.3.3", "svt-sma 1.3.3"];

export const GENETIQUE_HUMAINE: CatalogueLecon = {
  lecon: "genetique-humaine",
  matiere: "svt",
  signature:
    "victoria,v-savoir,difficultes,couple-decisif,deux-axes,fille-pere-sain,genotypes-parents,quart,deux-tiers,independance,garrod,dominant-hetero,dominant-homozygote,rappel,echiquier-x,fille-atteinte,dominant-x,dominant-x-fils,y-lie,reciproques,retour-victoria,chromosomes-victoria,gautier,caryotype-lire,nd-1,origine-t21,nd-2,nd-schema,turner,gene-ou-chromosome,translocation,dpn,opinion,bac-doc,bac-q3,bac-2,bac-2-x,bac-2-suite,bac-p1-qcm,bac-p1-vf,bac-redige,fin",
  questions: {
    victoria: { capacites: [], juste: null, options: [{ t: "d’un de ses parents, qui le port", e: "aucune" }, { t: "d’aucun parent : l’allèle est ap", e: "aucune" }, { t: "d’un grand-parent, sans passer p", e: "aucune" }] },
    "v-savoir": { capacites: X, juste: 0, options: [{ t: "de sa mère : son père lui donne", e: "aucune" }, { t: "de son père : il lui donne la pa", e: "gh.hemizygotie-ignoree" }, { t: "de l’un ou de l’autre : cela dép", e: "gh.y-comme-autosome" }] },
    difficultes: { capacites: ARBRE, juste: 0, options: [{ t: "on ne choisit pas les unions : p", e: "aucune" }, { t: "la méiose humaine est différente", e: "gh.homme-echappe-mendel" }, { t: "les gènes de l’Homme sont trop n", e: "gh.trop-de-genes" }] },
    "couple-decisif": { capacites: ARBRE, juste: 0, options: [{ t: "récessif : III₂ a reçu cet allèl", e: "aucune" }, { t: "dominant : il s’exprime chez III", e: "gh.dominance-mal-deduite" }, { t: "récessif : peu de personnes sont", e: "gh.recessif-rare" }] },
    "deux-axes": { capacites: ARBRE, juste: 0, options: [{ t: "rien encore : il faut un autre c", e: "aucune" }, { t: "autosome : deux parents sains on", e: "gh.un-test-deux-axes" }, { t: "X : la maladie saute une générat", e: "gh.saut-generation-sexe" }] },
    "fille-pere-sain": { capacites: ARBRE, juste: 0, options: [{ t: "II₂ et sa fille III₁ : père sain", e: "aucune" }, { t: "II₃ et son fils III₂ : père sain", e: "gh.fille-comme-fils" }, { t: "I₁ et sa fille II₁ : père malade", e: "gh.test-dominant-sur-recessif" }] },
    "genotypes-parents": { capacites: ARBRE, juste: 0, options: [{ t: "N//n et N//n : chacun a transmis", e: "aucune" }, { t: "N//N et N//N : les deux parents", e: "gh.parent-sain-ne-transmet-pas" }, { t: "N//n et N//N : un seul des deux", e: "gh.alleles-un-seul-parent" }] },
    quart: { capacites: ARBRE, juste: 0, options: [{ t: "¼ : il reçoit n de son père et n", e: "aucune" }, { t: "½ : le père donne n une fois sur", e: "gh.alleles-un-seul-parent" }, { t: "¾ : trois enfants sur quatre son", e: "gh.sain-pris-pour-malade" }] },
    "deux-tiers": { capacites: ARBRE, juste: 0, options: [{ t: "⅔ : deux des trois cases saines", e: "aucune" }, { t: "½ : deux cases sur quatre sont N", e: "gh.echiquier-entier" }, { t: "¾ : trois cases sur quatre sont", e: "gh.sain-pris-pour-porteur" }] },
    independance: { capacites: ARBRE, juste: 0, options: [{ t: "¼ : comme pour chaque enfant", e: "aucune" }, { t: "⅔ : deux des trois enfants nés s", e: "gh.frequence-fratrie" }, { t: "presque nul : le couple a déjà e", e: "gh.risque-selon-fratrie" }] },
    garrod: { capacites: [], juste: null, options: [{ t: "plus fréquente", e: "aucune" }, { t: "aussi fréquente", e: "aucune" }, { t: "moins fréquente", e: "aucune" }] },
    "dominant-hetero": { capacites: ARBRE, juste: 0, options: [{ t: "dominant : II₃ porte les deux al", e: "aucune" }, { t: "dominant : les malades sont nomb", e: "gh.dominant-frequent" }, { t: "récessif : un hétérozygote est u", e: "gh.recessif-recite" }] },
    "dominant-homozygote": { capacites: ARBRE, juste: 0, options: [{ t: "D//d : il a reçu d de sa mère et", e: "aucune" }, { t: "D//D : il est malade, donc il a", e: "gh.malade-homozygote" }, { t: "d//d : comme sa mère, qui est d/", e: "gh.genotype-copie-mere" }] },
    rappel: { capacites: ARBRE, juste: 0, options: [{ t: "tous sains, de génotype N//n", e: "aucune" }, { t: "moitié malades n//n, moitié sain", e: "gh.test-cross-applique" }, { t: "tous sains, moitié N//N, moitié", e: "gh.homozygote-deux-gametes" }] },
    "fille-atteinte": { capacites: X, juste: 0, options: [{ t: "possible : son père est hémophil", e: "aucune" }, { t: "impossible : une maladie liée à", e: "gh.maladie-x-garcons" }, { t: "possible : sa mère conductrice s", e: "gh.fille-comme-fils" }] },
    "dominant-x": { capacites: X, juste: 0, options: [{ t: "pas sur X : un père XDY donne XD", e: "aucune" }, { t: "sur X : III₁ est conductrice, sa", e: "gh.conductrice-dominance" }, { t: "rien à dire : II₁ a pu donner so", e: "gh.hemizygotie-ignoree" }] },
    "dominant-x-fils": { capacites: X, juste: 0, options: [{ t: "son seul X vient de sa mère, sai", e: "aucune" }, { t: "il tient son X de son père, mala", e: "gh.hemizygotie-ignoree" }, { t: "sa mère, saine, porte D sur un X", e: "gh.conductrice-dominance" }] },
    "y-lie": { capacites: X, juste: 0, options: [{ t: "tous ses fils, aucune de ses fil", e: "aucune" }, { t: "tous ses enfants, fils et filles", e: "gh.y-comme-autosome" }, { t: "la moitié de ses fils, au hasard", e: "gh.y-comme-x" }] },
    reciproques: { capacites: X, juste: 0, options: [{ t: "filles et fils tous [N] : la mèr", e: "aucune" }, { t: "filles [N] et fils [n] : comme d", e: "gh.reciproques-identiques" }, { t: "filles [n] et fils [N] : le cont", e: "gh.reciproques-identiques" }] },
    "retour-victoria": { capacites: X, juste: 0, options: [{ t: "elle a un second X, avec H : Leo", e: "aucune" }, { t: "h domine chez l’homme : la domin", e: "gh.dominance-selon-sexe" }, { t: "Leopold a reçu h de ses deux par", e: "gh.hemizygotie-ignoree" }] },
    "chromosomes-victoria": { capacites: ARBRE, juste: 0, options: [{ t: "H sur un X, h sur l’autre : chaq", e: "aucune" }, { t: "H et h sur le même X : chaque ov", e: "gh.deux-alleles-meme-chromosome" }, { t: "H sur un X, h sur l’autre : chaq", e: "gh.segregation-oubliee" }] },
    gautier: { capacites: [], juste: null, options: [{ t: "46, comme tout le monde : la mal", e: "aucune" }, { t: "47 : un chromosome en trop", e: "aucune" }, { t: "45 : un chromosome manque", e: "aucune" }] },
    "caryotype-lire": { capacites: CARYO, juste: 0, options: [{ t: "2n + 1 = 47 = 44A + XXY : un hom", e: "aucune" }, { t: "2n + 1 = 47 = 44A + XXY : une fe", e: "gh.deux-x-femme" }, { t: "2n = 46 = 44A + XY : un homme", e: "gh.paires-chromosomes-confondus" }] },
    "nd-1": { capacites: [], juste: null, options: [{ t: "les quatre", e: "aucune" }, { t: "deux", e: "aucune" }, { t: "un seul", e: "aucune" }] },
    "origine-t21": { capacites: ANOM, juste: 0, options: [{ t: "d’une non-disjonction, qui laiss", e: "aucune" }, { t: "d’un échange de fragments entre", e: "gh.crossing-over-nd" }, { t: "de la fécondation, qui ajoute un", e: "gh.fecondation-ajoute" }] },
    "nd-2": { capacites: ANOM, juste: 0, options: [{ t: "deux : un à n + 1, un à n − 1", e: "aucune" }, { t: "quatre : deux à n + 1, deux à n", e: "gh.division-recopiee" }, { t: "deux : tous deux à n + 1", e: "gh.nd-deux-en-trop" }] },
    turner: { capacites: ANOM, juste: 0, options: [{ t: "2n − 1 = 45 = 44A + X : une fill", e: "aucune" }, { t: "2n − 1 = 45 = 44A + X : un garço", e: "gh.turner-garcon" }, { t: "2n + 1 = 47 = 44A + XXX : une fi", e: "gh.nd-autre-gamete" }] },
    "gene-ou-chromosome": { capacites: CARYO, juste: 0, options: [{ t: "46 chromosomes normaux : le chan", e: "aucune" }, { t: "47 chromosomes : toute maladie h", e: "gh.anomalie-nombre-gene" }, { t: "un chromosome raccourci : le gèn", e: "gh.mutation-visible" }] },
    translocation: { capacites: ANOM, juste: 0, options: [{ t: "est en général saine : tous ses", e: "aucune" }, { t: "est malade : ses chromosomes son", e: "gh.translocation-visible" }, { t: "a un chromosome en plus : une tr", e: "gh.structure-nombre" }] },
    dpn: { capacites: DPN, juste: 0, options: [{ t: "une ponction de liquide amniotiq", e: "aucune" }, { t: "une échographie du fœtus, qui pe", e: "gh.echographie-caryotype" }, { t: "une prise de sang des parents, p", e: "gh.anomalie-parents" }] },
    opinion: { capacites: DPN, juste: 0, options: [{ t: "« Je suis favorable au diagnosti", e: "aucune" }, { t: "« Le diagnostic prénatal est un", e: "gh.opinion-reciter" }, { t: "« Je suis favorable au diagnosti", e: "gh.opinion-sans-donnees" }] },
    "bac-doc": { capacites: ARBRE, juste: 0, options: [{ t: "Repérer IV₄, dont le sujet donne", e: "aucune" }, { t: "Compter les hommes et les femmes", e: "gh.effectif-preuve" }, { t: "Faire l’échiquier de III₁ × III₂", e: "gh.calculer-avant-lire" }] },
    "bac-q3": { capacites: ARBRE, juste: 0, options: [{ t: "La femme III₄, saine, fille du p", e: "aucune" }, { t: "Autant d’hommes que de femmes so", e: "gh.effectif-preuve" }, { t: "La femme III₄, saine, fille du p", e: "gh.conductrice-dominance" }] },
    "bac-2": { capacites: ARBRE, juste: 0, options: [{ t: "chaque malade a un parent malade", e: "aucune" }, { t: "I₂, homozygote et saine, a un fi", e: "gh.un-parent-sain-recessif" }, { t: "les malades sont nombreux dans l", e: "gh.dominant-frequent" }] },
    "bac-2-x": { capacites: ARBRE, juste: 0, options: [{ t: "mâles et femelles malades : pas", e: "aucune" }, { t: "mâles et femelles malades : pas", e: "gh.un-test-deux-axes" }, { t: "les mâles malades sont plus nomb", e: "gh.effectif-preuve" }] },
    "bac-2-suite": { capacites: ARBRE, juste: 0, options: [{ t: "II₅ B//b · II₆ b//b", e: "aucune" }, { t: "II₅ B//B · II₆ b//b", e: "trans.phenotype-genotype" }, { t: "II₅ B//b · II₆ B//b", e: "gh.homozygote-pris-porteur" }] },
    "bac-p1-qcm": { capacites: X, juste: 0, options: [{ t: "(2, d)", e: "aucune" }, { t: "(2, b)", e: "gh.conductrice-dominance" }, { t: "(2, c)", e: "gh.hemizygotie-ignoree" }] },
    "bac-p1-vf": { capacites: DPN, juste: 0, options: [{ t: "(b, Vrai) : il détecte les anoma", e: "aucune" }, { t: "(b, Faux) : il ne repère que les", e: "gh.anomalie-nombre-gene" }, { t: "(b, Faux) : il examine les paren", e: "gh.anomalie-parents" }] },
  },
  gabarits: {
    "mode-arbre": {
      capacites: ["svt-svt 3.3.1", "svt-sma 1.3.1", "svt-svt 3.2.1", "svt-sma 1.2.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un enfant malade d’un seul parent sain": "gh.un-parent-sain-recessif",
        "dominant pris pour fréquent": "gh.dominant-frequent",
        "père et fils pris pour tester X": "gh.pere-fils-test-x",
        "conductrice sous dominance": "gh.conductrice-dominance",
        "effectif pris pour preuve": "gh.effectif-preuve",
        "mère saine et fille saine prises pour tester X": "gh.mere-fille-saines-test-x",
        "récessif pris pour rare": "gh.recessif-rare",
        "dominance mal déduite": "gh.dominance-mal-deduite",
        "seuls des hommes malades : Y": "gh.seuls-hommes-y",
        "récessif pris pour autosome": "gh.recessif-autosome",
        "un test pour deux axes": "gh.un-test-deux-axes",
        "récessif pris pour lié au sexe": "gh.recessif-lie-sexe",
        "mère saine prise pour tester X": "gh.mere-saine-test-x",
      },
    },
    "genotypes-arbre": {
      capacites: ["svt-svt 3.3.1", "svt-sma 1.3.1", "svt-svt 3.2.1", "svt-sma 1.2.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "même phénotype, même génotype": "trans.phenotype-genotype",
        "génotype incompatible avec le phénotype": "gh.genotype-incompatible",
        "homme à deux X (hémizygotie ignorée)": "gh.hemizygotie-ignoree",
        "parent sain qui ne transmet pas l’allèle": "gh.parent-sain-ne-transmet-pas",
      },
    },
    "risque-enfant": {
      capacites: ["svt-svt 3.3.1", "svt-sma 1.3.1", "svt-svt 3.2.1", "svt-sma 1.2.1", "svt-pc 2.4.1"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "dominance appliquée à la méiose": "gh.dominance-meiose",
        "gamète à deux chromosomes de la paire": "gh.segregation-oubliee",
        "½ par un seul parent": "gh.alleles-un-seul-parent",
        "fraction sans lien avec l’échiquier": "gh.fraction-sans-lien",
        "père à deux X (hémizygotie ignorée)": "gh.hemizygotie-ignoree",
        "dénominateur : un sexe ou tous les enfants": "gh.fils-parmi-tous",
        "proportions inversées": "gh.proportions-inversees",
        "deux allèles sur un même chromosome": "gh.deux-alleles-meme-chromosome",
      },
    },
    "porteur-conditionnel": {
      capacites: ["svt-svt 3.3.1", "svt-sma 1.3.1"], niveau: 3, optionsQcm: 3,
      erreurs: {
        "échiquier entier lu pour un sain (½)": "gh.echiquier-entier",
        "« sain » pris pour « porteur » (¾)": "gh.sain-pris-pour-porteur",
        "premier terme seul (⅔)": "gh.premier-terme-seul",
        "conjoint homozygote pris pour porteur": "gh.homozygote-pris-porteur",
        "oubli de la pondération (¼)": "gh.oubli-ponderation",
      },
    },
    "formule-caryotype": {
      capacites: ["svt-svt 3.1.2", "svt-sma 1.1.2", "svt-svt 3.3.2", "svt-sma 1.3.2"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "paires comptées pour des chromosomes": "gh.paires-chromosomes-confondus",
        "sexe illisible au caryotype": "gh.sexe-illisible",
        "gonosome mal lu": "gh.gonosome-mal-lu",
        "gonosome compté en autosome": "gh.gonosome-autosome",
        "formule d’un gamète pour celle de la cellule": "gh.formule-gamete-cellule",
        "caryotype normal supposé": "gh.caryotype-normal-suppose",
        "Turner chez un garçon": "gh.turner-garcon",
        "mutation visible au caryotype": "gh.mutation-visible",
        "deux X donc une femme": "gh.deux-x-femme",
      },
    },
    "non-disjonction": {
      capacites: ["svt-svt 3.3.2", "svt-sma 1.3.2"], niveau: 2, optionsQcm: 3,
      erreurs: {
        "un seul gamète anormal": "gh.nd-un-gamete",
        "division I recopiée en division II": "gh.division-recopiee",
        "œuf supposé normal": "gh.oeuf-normal-suppose",
        "l’autre gamète pris pour celui qui féconde": "gh.nd-autre-gamete",
        "division II appliquée à la division I": "gh.division-ii-sur-i",
      },
    },
  },
};
