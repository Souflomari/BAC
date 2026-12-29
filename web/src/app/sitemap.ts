/**
 * Le plan du site, pour les moteurs de recherche : toutes les pages qu'un élève peut ouvrir.
 * Calculé depuis les mêmes sources que les pages (contenu, programme, épreuves) : une page
 * ajoutée y entre toute seule.
 *
 * Tant que le site est fermé à l'indexation (`robots` dans `layout.tsx`, `robots.ts`), ce plan
 * ne sert à personne ; il est prêt pour le jour où le propriétaire ouvre.
 */
import type { MetadataRoute } from "next";
import { listNotions } from "@/lib/content";
import { listEpreuves } from "@/lib/examens";
import { DEFAULT_SUBJECT_ORDER } from "@/lib/curriculum";
import { SITE_URL } from "@/lib/site";

const PILOTES = ["logarithme", "radioactivite", "expression-genetique", "exponentielle", "meiose", "transmission", "heredite-sexe", "noyaux", "suites", "dipole-rc", "dipole-rl", "rlc-libre", "transformations-non-totales", "complexes", "complexes-2", "complexes-3", "acides-bases", "dosage", "genetique-humaine", "limites", "evolution-spontanee", "cinetique", "lois-de-newton", "chute-verticale", "derivation", "tvi", "equations-differentielles", "ondes-progressives", "ondes-periodiques", "reciproque", "genetique-populations", "modulation", "rlc-force", "ln-fonction", "lumiere", "mitose-adn", "complexes-4", "structures-groupes", "structures-corps", "muscle", "genie-genetique", "primitives", "respiration-fermentation", "integration-parties", "biometrie", "cycles", "mouvement-plan", "particule-chargee", "dechets", "eaux", "plans-spheres", "climat", "geologie-chaines", "geologie-subduction", "geologie-granites", "arithmetique-bezout", "arithmetique-fermat", "denombrement", "oscillateur-elastique", "conditionnelles", "energie-ressort", "ressort-incline", "produit-vectoriel", "variable-aleatoire", "probabilites-sm", "rotation", "esterification", "satellites", "pendules", "energie-pendules", "immunite-soi", "immunite-reponse", "immunite-aides", "atome", "integrales-sm", "integrales-sm-2", "evolution-populations", "piles", "electrolyse", "controle-evolution", "conductivite"];

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/matieres",
    "/commencer",
    "/examens",
    "/confidentialite",
    ...DEFAULT_SUBJECT_ORDER.map((s) => `/matieres/${s}`),
    ...PILOTES.flatMap((p) => [`/pilote/${p}`, `/pilote/${p}/exercices`]),
    ...listNotions().map((n) => `/notions/${n.subject}/${n.slug}`),
    ...listEpreuves().map((e) => `/examens/${e.id}`),
  ];
  return pages.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}` }));
}
