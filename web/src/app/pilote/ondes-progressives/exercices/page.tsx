/**
 * /pilote/ondes-progressives/exercices : les exercices générés de la leçon « Les ondes mécaniques progressives ».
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
  alternates: { canonical: "/pilote/ondes-progressives/exercices" },
  title: "Les ondes mécaniques progressives : exercices",
  description:
    "Des exercices générés sur les ondes progressives : nature d'une onde, retard temporel, y_M(t) = y_S(t − τ), photos d'une corde, oscillogrammes, écho.",
};

export default function ExercicesOndesProgressivesPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["ondes-progressives"].flatMap((e) => e.capacites),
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
          nom="ondes-progressives"
          matiere="Physique · 2ᵉ Bac"
          titre="Les ondes mécaniques progressives"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/ondes-progressives"
        />
      </div>
    </div>
  );
}
