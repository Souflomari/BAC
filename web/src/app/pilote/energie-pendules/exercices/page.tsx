/**
 * /pilote/energie-pendules/exercices : les exercices générés de la leçon « L’énergie des pendules ».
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
  alternates: { canonical: "/pilote/energie-pendules/exercices" },
  title: "Énergie des pendules : exercices",
  description:
    "Des exercices générés sur l’énergie des pendules : fil de torsion, pendule pesant, vitesse, diagrammes d’énergie, crêtes qui baissent, démonstration.",
};

export default function ExercicesEnergiePendulesPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["energie-pendules"].flatMap((e) => e.capacites),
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
          nom="energie-pendules"
          matiere="Physique · 2ᵉ Bac"
          titre="L’énergie des pendules"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/energie-pendules"
        />
      </div>
    </div>
  );
}
