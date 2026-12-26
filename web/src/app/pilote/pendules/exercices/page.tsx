/**
 * /pilote/pendules/exercices : les exercices générés de la leçon « Les pendules ».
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
  alternates: { canonical: "/pilote/pendules/exercices" },
  title: "Pendules : exercices",
  description:
    "Des exercices générés sur les pendules de torsion, pesant et simple : équation, période propre, mesures, lecture de courbes, pendule synchrone, systèmes composés.",
};

export default function ExercicesPendulesPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["pendules"].flatMap((e) => e.capacites),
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
          nom="pendules"
          matiere="Physique · 2ᵉ Bac"
          titre="Les pendules"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/pendules"
        />
      </div>
    </div>
  );
}
