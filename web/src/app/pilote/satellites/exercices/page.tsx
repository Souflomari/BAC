/**
 * /pilote/satellites/exercices : les exercices générés de la leçon « Satellites et planètes ».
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
  alternates: { canonical: "/pilote/satellites/exercices" },
  title: "Satellites et planètes : exercices",
  description:
    "Des exercices générés sur les satellites et les planètes : la force, la vitesse, les lois de Kepler, la masse d’une planète, un graphe à lire.",
};

export default function ExercicesSatellitesPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["satellites"].flatMap((e) => e.capacites),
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
          nom="satellites"
          matiere="Physique · 2ᵉ Bac"
          titre="Satellites et planètes"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/satellites"
        />
      </div>
    </div>
  );
}
