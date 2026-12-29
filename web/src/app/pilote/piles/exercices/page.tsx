/**
 * /pilote/piles/exercices : les exercices générés de la leçon « Les piles ». Les nombres sont tirés dans le navigateur ;
 * la page serveur fournit le squelette et les libellés officiels.
 */

import type { Metadata } from "next";
import "../../exercices.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ExercicesPilote } from "@/components/pilote/ExercicesPilote";
import { CATALOGUE } from "@/components/pilote/exercices/catalogue";
import { libellesLisibles } from "@/lib/referentiel-libelles";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/piles/exercices" },
  title: "Les piles : exercices",
  description:
    "Des exercices générés sur les piles : sens du courant, schéma conventionnel, polarité, équations aux électrodes, masse d’une lame, durée maximale, concentration finale.",
};

export default function ExercicesPilesPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>).piles.flatMap((e) => e.capacites),
  );
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <div id="main-content" tabIndex={-1} className="flex-1">
        <ExercicesPilote
          nom="piles"
          matiere="Physique-chimie · 2ᵉ Bac"
          titre="Les piles"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/piles"
        />
      </div>
    </div>
  );
}
