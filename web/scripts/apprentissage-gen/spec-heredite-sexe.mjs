import { entete } from "./entete.mjs";
// Les étiquettes des options fausses, dans l'ordre des options de l'auteur : un identifiant de conception
// (registre dans graphe-transversal.ts), « - » pour aucune, « i » pour une inattention.
const UN = ["svt-svt 3.2.1", "svt-sma 1.2.1", "svt-pc 2.4.1"], DEUX = ["svt-svt 3.2.2", "svt-sma 1.2.2", "svt-pc 2.4.2"];
const H = (id) => `hs.${id}`;
const NOUVELLES = [
  "x-comme-autosome", "reciproques-identiques", "x-pere-fils", "y-porte-allele", "mauvais-total", "deux-phenotypes-hybride", "toujours-dominant", "hybride-lignee-pure",
  "rapport-recite", "male-deux-alleles", "recessif-x-males", "hybride-intermediaire", "males-donc-y", "caractere-etendu", "filles-comme-fils", "genotype-phenotype",
  "allele-disparu", "dominance-inversee", "gametes-mere", "gamete-mal-forme", "genes-lies-supposes", "echiquier-avant-mode", "independance-mal-justifiee",
  "classes-egales", "un-seul-parent", "une-f1-lue", "masque-donc-x", "f2-exigee",
].map(H);
export default {
  nom: "HEREDITE_SEXE", matiere: "svt", entete: entete("heredite-sexe", 7, false),
  nouvelles: NOUVELLES,
  caps: { UN, DEUX },
  q: {
    mouche: ["UN", "-", H("allele-disparu"), H("dominance-inversee")],
    gonosomes: ["UN", "-", H("x-pere-fils"), H("x-comme-autosome")],
    "ou-gene": ["UN", "-", H("males-donc-y"), H("x-comme-autosome")],
    "genotype-male": ["UN", "-", H("male-deux-alleles"), H("y-porte-allele")],
    "v-f2": ["UN", "-", H("mauvais-total"), H("gametes-mere")],
    "femelle-blanche": ["UN", "-", H("recessif-x-males"), "-"],
    signature: ["UN", "-", H("caractere-etendu"), "-"],
    "copie-x": ["UN", "-", H("deux-phenotypes-hybride"), H("males-donc-y")],
    rappel: ["UN", "-", H("x-comme-autosome"), H("filles-comme-fils")],
    "rouan-lire": ["UN", "-", H("toujours-dominant"), H("hybride-intermediaire")],
    "ecrire-codo": ["UN", "-", H("toujours-dominant"), H("genotype-phenotype")],
    "male-x": ["UN", "-", H("male-deux-alleles"), H("toujours-dominant")],
    "mele-x": ["UN", "-", H("male-deux-alleles"), H("x-pere-fils")],
    "bac-geste": ["DEUX", "-", H("echiquier-avant-mode"), H("rapport-recite")],
    "bac-couleur": ["UN", "-", H("toujours-dominant"), H("x-comme-autosome")],
    "bac-longueur": ["UN", "-", H("caractere-etendu"), H("dominance-inversee")],
    "bac-indep": ["DEUX", "-", H("independance-mal-justifiee"), H("independance-mal-justifiee")],
    "bac-2a": ["DEUX", "-", H("y-porte-allele"), H("gamete-mal-forme")],
    "bac-2b": ["DEUX", "-", H("x-pere-fils"), H("male-deux-alleles")],
    "bac2-lieu": ["DEUX", "-", "i", H("caractere-etendu")],
    "bac2-gametes": ["DEUX", "-", H("genes-lies-supposes"), H("genes-lies-supposes")],
    "bac2-fin": ["DEUX", H("recessif-x-males"), "-", H("mauvais-total")],
    q1: ["UN", "-", H("deux-phenotypes-hybride"), H("y-porte-allele")],
    q2: ["UN", "-", H("rapport-recite"), "-"],
    q3: ["UN", "-", H("reciproques-identiques"), H("hybride-intermediaire")],
  },
  g: {
    "reciproque-x": { "les croisements réciproques donnent toujours la même F1": H("reciproques-identiques"), "le X pris au parent de son sexe": H("x-pere-fils"), "la première F1 retournée sans refaire les gamètes": "-", "toute la F1 comme un seul parent": H("un-seul-parent") },
    "f2-x": { "part prise sur toute la descendance": H("mauvais-total"), "un gène de l’X traité comme un autosome": H("x-comme-autosome"), "le résultat des mâles donné aux femelles": H("filles-comme-fils"), "un caractère récessif de l’X réservé aux mâles": H("recessif-x-males"), "la moitié des gamètes de la mère oubliée": H("gametes-mere"), "le X du père donné au fils": H("x-pere-fils"), "l’allèle dominant du père oublié": "-", "part prise parmi les mâles seulement": H("mauvais-total"), "le résultat des femelles donné à tous": H("mauvais-total") },
    "x-ou-autosome": { "une seule des deux F1 lue": H("une-f1-lue"), "deux phénotypes en F1, donc un parent hybride": H("deux-phenotypes-hybride"), "vu chez des mâles, donc porté par Y": H("males-donc-y"), "un caractère masqué pris pour un gène de l’X": H("masque-donc-x"), "des fils semblables au père, donc Y": H("males-donc-y"), "la F2 exigée pour conclure": H("f2-exigee") },
    "f2-codominante": { "3 pour 1 appliqué à la codominance": H("rapport-recite"), "trois classes supposées égales": H("classes-egales"), "l’hybride pris pour une lignée pure": H("hybride-lignee-pure"), "l’hybride et la lignée pure échangés": "i", "une minuscule pour un allèle codominant": H("toujours-dominant"), "le génotype écrit comme un phénotype": H("genotype-phenotype") },
    "quel-rapport": { "3 pour 1 lu comme un autre rapport": H("rapport-recite"), "1, 2, 1 lu comme un autre rapport": H("rapport-recite"), "2 pour 1 lu comme un autre rapport": H("rapport-recite"), "1 pour 1 lu comme un autre rapport": H("rapport-recite") },
    "codominant-x": { "deux allèles de l’X chez un mâle": H("male-deux-alleles"), "un allèle codominant pris pour dominant": H("toujours-dominant"), "le X du père donné au fils": H("x-pere-fils") },
    "x-et-autosome": { "le gène de l’X traité comme un autosome": H("x-comme-autosome"), "les deux gènes placés sur l’X": H("caractere-etendu"), "le X du père donné au fils": H("x-pere-fils"), "part prise parmi les mâles seulement": H("mauvais-total") },
  },
};
