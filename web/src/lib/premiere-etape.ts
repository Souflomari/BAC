/**
 * premiere-etape.ts — le texte de l'étape 1 d'une leçon, servi avec la page (côté serveur seulement : le fichier porte les
 * 56 leçons). Écrit par `scripts/premieres-etapes.mjs`, qui vérifie aussi que le moteur écrit toujours la même chose.
 */
import type { PremiereEtape } from "@/components/pilote/PiloteCoquille";
import PREMIERES from "./premieres-etapes.json";

export function premiereEtape(lecon: string): PremiereEtape | undefined {
  return (PREMIERES as Record<string, PremiereEtape>)[lecon];
}
