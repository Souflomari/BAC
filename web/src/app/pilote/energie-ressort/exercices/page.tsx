/**
 * /pilote/energie-ressort/exercices : les exercices générés de la leçon « L’énergie de l’oscillateur solide-ressort ».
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
  alternates: { canonical: "/pilote/energie-ressort/exercices" },
  title: "Énergie du ressort : exercices",
  description:
    "Des exercices générés sur l’énergie d’un solide au bout d’un ressort : énergie potentielle élastique, travail de la force de rappel, vitesse, diagrammes d’énergie, frottement.",
};

export default function ExercicesEnergieRessortPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["energie-ressort"].flatMap((e) => e.capacites),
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
          nom="energie-ressort"
          matiere="Physique · 2ᵉ Bac"
          titre="L’énergie de l’oscillateur solide-ressort : solide et ressort"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/energie-ressort"
        />
      </div>
    </div>
  );
}
