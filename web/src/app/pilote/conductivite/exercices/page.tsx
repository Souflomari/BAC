/**
 * /pilote/conductivite/exercices — les exercices générés de la leçon « La conductivité d’une solution ».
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
  alternates: { canonical: "/pilote/conductivite/exercices" },
  title: "La conductivité d’une solution — exercices",
  description: "Six gabarits d’exercices générés : calculer σ, passer par la conductance G, de σ à τ, de σ à pK_A, suivre une réaction (PC et SM), corriger une copie.",
};

export default function ExercicesConductivitePage() {
  const ids = idsCapacites("conductivite");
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
          nom="conductivite"
          matiere="Chimie · 2ᵉ Bac"
          titre="La conductivité d’une solution"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/conductivite"
        />
      </div>
    </div>
  );
}
