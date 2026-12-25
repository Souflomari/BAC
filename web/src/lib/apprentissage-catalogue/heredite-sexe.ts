/**
 * Catalogue d'apprentissage de la leçon `heredite-sexe` (format v3)
 * et de ses 7 gabarits d'exercices.
 *
 * DÉRIVÉ PAR LECTURE de `components/pilote/heredite-sexe-moteur.js` (les étapes à options, leur
 * `indice` et leur `fb`) et de `components/pilote/exercices/heredite-sexe.js` (les libellés `erreur`,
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

const UN = ["svt-svt 3.2.1", "svt-sma 1.2.1", "svt-pc 2.4.1"];
const DEUX = ["svt-svt 3.2.2", "svt-sma 1.2.2", "svt-pc 2.4.2"];

export const HEREDITE_SEXE: CatalogueLecon = {
  lecon: "heredite-sexe",
  matiere: "svt",
  signature:
    "mouche,pari-f2,gonosomes,ou-gene,genotype-male,f2-cases,v-f2,femelle-blanche,pari-reciproque,signature,copie-x,rappel,pari-rouan,rouan-lire,ecrire-codo,pari-f2-rouan,male-x,mele-x,bac-geste,bac-couleur,bac-longueur,bac-indep,bac-2a,bac-2b,bac2-lieu,bac2-gametes,bac2-fin,bac-redige,q1,q2,q3,fin",
  questions: {
    mouche: { capacites: UN, juste: 0, options: [{ t: "Le rouge est dominant", e: "aucune" }, { t: "Le blanc a disparu", e: "hs.allele-disparu" }, { t: "Le blanc est dominant", e: "hs.dominance-inversee" }] },
    "pari-f2": { capacites: [], juste: null, options: [{ t: "Un quart d’yeux blancs, chez les", e: "aucune" }, { t: "Des yeux blancs, mais chez des m", e: "aucune" }, { t: "Que des yeux rouges, comme en F₁", e: "aucune" }] },
    gonosomes: { capacites: UN, juste: 0, options: [{ t: "De sa mère", e: "aucune" }, { t: "De son père", e: "hs.x-pere-fils" }, { t: "De l’un ou de l’autre", e: "hs.x-comme-autosome" }] },
    "ou-gene": { capacites: UN, juste: 0, options: [{ t: "Sur le chromosome X", e: "aucune" }, { t: "Sur le chromosome Y", e: "hs.males-donc-y" }, { t: "Sur un autosome", e: "hs.x-comme-autosome" }] },
    "genotype-male": { capacites: UN, juste: 0, options: [{ t: "Xr Y", e: "aucune" }, { t: "Xr Xr", e: "hs.male-deux-alleles" }, { t: "Xr Yr", e: "hs.y-porte-allele" }] },
    "v-f2": { capacites: UN, juste: 0, options: [{ t: "La moitié", e: "aucune" }, { t: "Le quart", e: "hs.mauvais-total" }, { t: "Tous", e: "hs.gametes-mere" }] },
    "femelle-blanche": { capacites: UN, juste: 0, options: [{ t: "La moitié", e: "aucune" }, { t: "Aucune", e: "hs.recessif-x-males" }, { t: "Le quart", e: "aucune" }] },
    "pari-reciproque": { capacites: [], juste: null, options: [{ t: "Que des yeux rouges, comme la pr", e: "aucune" }, { t: "Des filles aux yeux rouges, des", e: "aucune" }, { t: "Des filles aux yeux blancs, des", e: "aucune" }] },
    signature: { capacites: UN, juste: 0, options: [{ t: "Sur un autosome", e: "aucune" }, { t: "Sur le chromosome X", e: "hs.caractere-etendu" }, { t: "Sur le chromosome Y", e: "aucune" }] },
    "copie-x": { capacites: UN, juste: 0, options: [{ t: "F₁ séparée selon le sexe : gène", e: "aucune" }, { t: "F₁ à deux phénotypes : un parent", e: "hs.deux-phenotypes-hybride" }, { t: "Des mâles aux yeux blancs : gène", e: "hs.males-donc-y" }] },
    rappel: { capacites: UN, juste: 0, options: [{ t: "Aucune", e: "aucune" }, { t: "Le quart", e: "hs.x-comme-autosome" }, { t: "La moitié", e: "hs.filles-comme-fils" }] },
    "pari-rouan": { capacites: [], juste: null, options: [{ t: "Tous rouges, ou tous blancs", e: "aucune" }, { t: "Moitié rouges, moitié blancs", e: "aucune" }, { t: "Tous pareils, mais différents de", e: "aucune" }] },
    "rouan-lire": { capacites: UN, juste: 0, options: [{ t: "Aucun des deux ne masque l’autre", e: "aucune" }, { t: "Le rouge domine, mais il est aff", e: "hs.toujours-dominant" }, { t: "Les deux couleurs se sont mélang", e: "hs.hybride-intermediaire" }] },
    "ecrire-codo": { capacites: UN, juste: 0, options: [{ t: "R//B", e: "aucune" }, { t: "R//r", e: "hs.toujours-dominant" }, { t: "RB", e: "hs.genotype-phenotype" }] },
    "pari-f2-rouan": { capacites: [], juste: null, options: [{ t: "Que des rouans, comme leurs pare", e: "aucune" }, { t: "Trois quarts d’une robe, un quar", e: "aucune" }, { t: "Des rouges, des rouans et des bl", e: "aucune" }] },
    "male-x": { capacites: UN, juste: 0, options: [{ t: "[E] ou [F]", e: "aucune" }, { t: "[E], [F] ou [EF]", e: "hs.male-deux-alleles" }, { t: "[E] seulement", e: "hs.toujours-dominant" }] },
    "mele-x": { capacites: UN, juste: 0, options: [{ t: "♀ ½ [E], ½ [EF] ; ♂ ½ [E], ½ [F]", e: "aucune" }, { t: "♀ ½ [E], ½ [EF] ; ♂ ½ [E], ½ [EF", e: "hs.male-deux-alleles" }, { t: "♀ ½ [E], ½ [EF] ; ♂ tous [E]", e: "hs.x-pere-fils" }] },
    "bac-geste": { capacites: DEUX, juste: 0, options: [{ t: "Comparer F₁ et F’₁, sexe par sex", e: "aucune" }, { t: "Dresser l’échiquier de chaque cr", e: "hs.echiquier-avant-mode" }, { t: "Chercher un rapport 9:3:3:1 dans", e: "hs.rapport-recite" }] },
    "bac-couleur": { capacites: UN, juste: 0, options: [{ t: "Gène de l’X, allèles codominants", e: "aucune" }, { t: "Gène de l’X, allèle du noir domi", e: "hs.toujours-dominant" }, { t: "Gène d’un autosome, allèles codo", e: "hs.x-comme-autosome" }] },
    "bac-longueur": { capacites: UN, juste: 0, options: [{ t: "Gène d’un autosome, poils courts", e: "aucune" }, { t: "Gène de l’X, poils courts domina", e: "hs.caractere-etendu" }, { t: "Gène d’un autosome, poils longs", e: "hs.dominance-inversee" }] },
    "bac-indep": { capacites: DEUX, juste: 0, options: [{ t: "Ils sont portés par deux chromos", e: "aucune" }, { t: "Les deux caractères n’ont aucun", e: "hs.independance-mal-justifiee" }, { t: "La F₁ montre deux phénotypes à p", e: "hs.independance-mal-justifiee" }] },
    "bac-2a": { capacites: DEUX, juste: 0, options: [{ t: "½ XJ A/ ; ½ Y A/", e: "aucune" }, { t: "½ XJ A/ ; ½ YJ A/", e: "hs.y-porte-allele" }, { t: "½ XJ Y ; ½ A//A", e: "hs.gamete-mal-forme" }] },
    "bac-2b": { capacites: DEUX, juste: 0, options: [{ t: "XJ Y ; A//a", e: "aucune" }, { t: "XN Y ; A//a", e: "hs.x-pere-fils" }, { t: "XN XJ ; A//a", e: "hs.male-deux-alleles" }] },
    "bac2-lieu": { capacites: DEUX, juste: 0, options: [{ t: "Yeux : sur l’X ; corps : sur un", e: "aucune" }, { t: "Yeux : sur un autosome ; corps :", e: "inattention" }, { t: "Yeux et corps : tous les deux su", e: "hs.caractere-etendu" }] },
    "bac2-gametes": { capacites: DEUX, juste: 0, options: [{ t: "Quatre types, à parts égales", e: "aucune" }, { t: "Deux types, à parts égales", e: "hs.genes-lies-supposes" }, { t: "Quatre types, à parts inégales", e: "hs.genes-lies-supposes" }] },
    "bac2-fin": { capacites: DEUX, juste: 1, options: [{ t: "Aucune", e: "hs.recessif-x-males" }, { t: "1/8", e: "aucune" }, { t: "1/4", e: "hs.mauvais-total" }] },
    q1: { capacites: UN, juste: 0, options: [{ t: "XD Y", e: "aucune" }, { t: "D//d", e: "hs.deux-phenotypes-hybride" }, { t: "XD Yd", e: "hs.y-porte-allele" }] },
    q2: { capacites: UN, juste: 0, options: [{ t: "A dominance, B codominance, C gè", e: "aucune" }, { t: "A gène létal, B codominance, C d", e: "hs.rapport-recite" }, { t: "A dominance, B gène létal, C cod", e: "aucune" }] },
    q3: { capacites: UN, juste: 0, options: [{ t: "(1, V) (2, F) (3, F) (4, V)", e: "aucune" }, { t: "(1, V) (2, V) (3, F) (4, V)", e: "hs.reciproques-identiques" }, { t: "(1, V) (2, F) (3, V) (4, V)", e: "hs.hybride-intermediaire" }] },
  },
  gabarits: {
    "reciproque-x": {
      capacites: ["svt-svt 3.2.1", "svt-sma 1.2.1", "svt-pc 2.4.1"], niveau: 1, optionsQcm: 4,
      erreurs: {
        "les croisements réciproques donnent toujours la même F1": "hs.reciproques-identiques",
        "toute la F1 comme un seul parent": "hs.un-seul-parent",
        "le X pris au parent de son sexe": "hs.x-pere-fils",
        "la première F1 retournée sans refaire les gamètes": "aucune",
      },
    },
    "f2-x": {
      capacites: ["svt-svt 3.2.1", "svt-sma 1.2.1", "svt-pc 2.4.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "part prise sur toute la descendance": "hs.mauvais-total",
        "le X du père donné au fils": "hs.x-pere-fils",
        "la moitié des gamètes de la mère oubliée": "hs.gametes-mere",
        "le résultat des mâles donné aux femelles": "hs.filles-comme-fils",
        "l’allèle dominant du père oublié": "aucune",
        "un gène de l’X traité comme un autosome": "hs.x-comme-autosome",
        "un caractère récessif de l’X réservé aux mâles": "hs.recessif-x-males",
        "part prise parmi les mâles seulement": "hs.mauvais-total",
        "le résultat des femelles donné à tous": "hs.mauvais-total",
      },
    },
    "x-ou-autosome": {
      capacites: ["svt-svt 3.2.1", "svt-sma 1.2.1", "svt-pc 2.4.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "une seule des deux F1 lue": "hs.une-f1-lue",
        "deux phénotypes en F1, donc un parent hybride": "hs.deux-phenotypes-hybride",
        "vu chez des mâles, donc porté par Y": "hs.males-donc-y",
        "la F2 exigée pour conclure": "hs.f2-exigee",
        "un caractère masqué pris pour un gène de l’X": "hs.masque-donc-x",
        "des fils semblables au père, donc Y": "hs.males-donc-y",
      },
    },
    "f2-codominante": {
      capacites: ["svt-svt 3.2.1", "svt-sma 1.2.1", "svt-pc 2.4.1"], niveau: 1, optionsQcm: 3,
      erreurs: {
        "3 pour 1 appliqué à la codominance": "hs.rapport-recite",
        "trois classes supposées égales": "hs.classes-egales",
        "l’hybride et la lignée pure échangés": "inattention",
        "une minuscule pour un allèle codominant": "hs.toujours-dominant",
        "le génotype écrit comme un phénotype": "hs.genotype-phenotype",
        "l’hybride pris pour une lignée pure": "hs.hybride-lignee-pure",
      },
    },
    "quel-rapport": {
      capacites: ["svt-svt 3.2.1", "svt-sma 1.2.1", "svt-pc 2.4.1"], niveau: 2, optionsQcm: 4,
      erreurs: {
        "2 pour 1 lu comme un autre rapport": "hs.rapport-recite",
        "1 pour 1 lu comme un autre rapport": "hs.rapport-recite",
        "3 pour 1 lu comme un autre rapport": "hs.rapport-recite",
        "1, 2, 1 lu comme un autre rapport": "hs.rapport-recite",
      },
    },
    "codominant-x": {
      capacites: ["svt-svt 3.2.1", "svt-sma 1.2.1", "svt-pc 2.4.1"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "deux allèles de l’X chez un mâle": "hs.male-deux-alleles",
        "le X du père donné au fils": "hs.x-pere-fils",
        "un allèle codominant pris pour dominant": "hs.toujours-dominant",
      },
    },
    "x-et-autosome": {
      capacites: ["svt-svt 3.2.2", "svt-sma 1.2.2", "svt-pc 2.4.2"], niveau: 3, optionsQcm: 4,
      erreurs: {
        "part prise parmi les mâles seulement": "hs.mauvais-total",
        "le gène de l’X traité comme un autosome": "hs.x-comme-autosome",
        "le X du père donné au fils": "hs.x-pere-fils",
        "les deux gènes placés sur l’X": "hs.caractere-etendu",
      },
    },
  },
};
