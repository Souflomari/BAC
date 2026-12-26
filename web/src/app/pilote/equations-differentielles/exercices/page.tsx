/**
 * /pilote/equations-differentielles/exercices — les exercices générés de la leçon « Équations différentielles ».
 */

import type { Metadata } from "next";
import "../../exercices.css";
import "@/components/pilote/exercices-document/exercices-document.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ExercicesPilote } from "@/components/pilote/ExercicesPilote";
import { idsCapacites } from "@/components/pilote/exercices-document/registre";
import { libellesLisibles } from "@/lib/referentiel-libelles";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/equations-differentielles/exercices" },
  title: "Équations différentielles — exercices",
  description: "Six gabarits d’exercices générés : premier ordre avec palier, condition initiale, oscillateur, équation caractéristique (Δ > 0, Δ = 0, Δ < 0), physique et changement de fonction (SM).",
};

export default function ExercicesEquationsDifferentiellesPage() {
  const ids = idsCapacites("equations-differentielles");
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
          nom="equations-differentielles"
          matiere="Maths · 2ᵉ Bac"
          titre="Équations différentielles"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/equations-differentielles"
        />
      </div>
    </div>
  );
}
