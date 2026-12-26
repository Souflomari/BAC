/**
 * /pilote/tvi/exercices — les exercices générés de la leçon « Le théorème des valeurs intermédiaires ».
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
  alternates: { canonical: "/pilote/tvi/exercices" },
  title: "Le théorème des valeurs intermédiaires — exercices",
  description: "Des exercices générés sur l’existence et l’unicité d’une solution, l’image d’un intervalle, le signe et l’encadrement d’une solution.",
};

export default function ExercicesTviPage() {
  const ids = idsCapacites("tvi");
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
          nom="tvi"
          matiere="Maths · 2ᵉ Bac"
          titre="Le théorème des valeurs intermédiaires"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/tvi"
        />
      </div>
    </div>
  );
}
