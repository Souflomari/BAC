/**
 * /pilote/cycles/exercices — les exercices générés de la leçon « La poussière de la fougère ».
 * Les cycles sont tirés dans le navigateur ; la page serveur ne fournit que le squelette et le
 * libellé officiel des capacités visées.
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
  alternates: { canonical: "/pilote/cycles/exercices" },
  title: "Cycles de développement et cycles chromosomiques : exercices",
  description: "Des exercices générés sur les cycles : formules, générations, place de la méiose, figure à compléter, type à justifier.",
};

export default function ExercicesCyclesPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>).cycles.flatMap((e) => e.capacites),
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
          nom="cycles"
          matiere="SVT · 2ᵉ Bac"
          titre="Cycles de développement et cycles chromosomiques"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/cycles"
        />
      </div>
    </div>
  );
}
