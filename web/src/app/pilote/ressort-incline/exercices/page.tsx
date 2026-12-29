/**
 * /pilote/ressort-incline/exercices : les exercices générés de la leçon « Le ressort vertical ou incliné ».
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
  alternates: { canonical: "/pilote/ressort-incline/exercices" },
  title: "Ressort vertical ou incliné : exercices",
  description:
    "Des exercices générés sur le ressort vertical ou incliné : allongement à l’équilibre, équation, courbes, énergies, saut à l’élastique, mesure d’une raideur.",
};

export default function ExercicesRessortInclinePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["ressort-incline"].flatMap((e) => e.capacites),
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
          nom="ressort-incline"
          matiere="Physique · 2ᵉ Bac"
          titre="Le ressort vertical ou incliné"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/ressort-incline"
        />
      </div>
    </div>
  );
}
