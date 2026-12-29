/**
 * /pilote/modulation/exercices : les exercices générés de la leçon « Ondes électromagnétiques et modulation d'amplitude ».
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
  alternates: { canonical: "/pilote/modulation/exercices" },
  title: "Ondes électromagnétiques et modulation d'amplitude : exercices",
  description:
    "Des exercices générés sur la modulation d'amplitude : onde électromagnétique, expression de la tension modulée, oscillogrammes, spectre, circuit bouchon, détecteur d'enveloppe, étages d'un récepteur.",
};

export default function ExercicesModulationPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["modulation"].flatMap((e) => e.capacites),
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
          nom="modulation"
          matiere="Physique · 2ᵉ Bac"
          titre="Ondes électromagnétiques et modulation d’amplitude"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/modulation"
        />
      </div>
    </div>
  );
}
