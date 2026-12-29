/**
 * /pilote/derivation/exercices — les exercices générés de la leçon « Dérivation et étude de fonctions ».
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
  alternates: { canonical: "/pilote/derivation/exercices" },
  title: "Dérivation et étude de fonctions — exercices",
  description: "Sept gabarits d’exercices générés : tangente, dérivées et composée, variations, signe sur courbe, concavité et inflexion, branches infinies et optimisation.",
};

export default function ExercicesDerivationPage() {
  const ids = idsCapacites("derivation");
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
          nom="derivation"
          matiere="Maths · 2ᵉ Bac"
          titre="Dérivation et étude de fonctions"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/derivation"
        />
      </div>
    </div>
  );
}
