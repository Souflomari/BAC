/**
 * /pilote/integration-parties/exercices — les exercices générés de la leçon « Intégration par parties et applications ».
 * Les nombres sont tirés dans le navigateur ; la page serveur ne fournit que le squelette et le
 * libellé officiel des capacités visées.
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
  alternates: { canonical: "/pilote/integration-parties/exercices" },
  title: "Intégration par parties et applications — exercices",
  description: "Huit gabarits d’exercices générés : choix de u et de v′, calcul par parties, intégrations enchaînées, encadrement, positivité, volume ; en SM, la double intégration par parties.",
};

export default function ExercicesIntegrationPartiesPage() {
  const ids = idsCapacites("integration-parties");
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
          nom="integration-parties"
          matiere="Maths · 2ᵉ Bac"
          titre="Intégration par parties et applications"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/integration-parties"
        />
      </div>
    </div>
  );
}
