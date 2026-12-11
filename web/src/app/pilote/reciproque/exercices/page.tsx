/**
 * /pilote/reciproque/exercices — les exercices générés de la leçon « Fonction réciproque, Rolle et accroissements finis ».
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
  alternates: { canonical: "/pilote/reciproque/exercices" },
  title: "Fonction réciproque, Rolle et accroissements finis — exercices",
  description: "Dix gabarits d’exercices générés : intervalle image, expression et courbe de la réciproque, dérivée en un point, problème de bac ; en SM, Rolle, accroissements finis, suites et encadrements.",
};

export default function ExercicesReciproquePage() {
  const ids = idsCapacites("reciproque");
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
          nom="reciproque"
          matiere="Maths · 2ᵉ Bac"
          titre="Fonction réciproque, Rolle et accroissements finis"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/reciproque"
        />
      </div>
    </div>
  );
}
