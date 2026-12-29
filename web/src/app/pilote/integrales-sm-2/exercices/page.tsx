/**
 * /pilote/integrales-sm-2/exercices — les exercices générés de la leçon « Sommes de Riemann et suites d’intégrales ».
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
  alternates: { canonical: "/pilote/integrales-sm-2/exercices" },
  title: "Sommes de Riemann et suites d’intégrales — exercices",
  description: "Neuf gabarits d’exercices générés, programme SM : rectangles, reconnaître une somme de Riemann, segment [a ; b], suites d’intégrales, encadrer, valeur approchée, volume autour de (Oy), rédaction.",
};

export default function ExercicesIntegralesSm2Page() {
  const ids = idsCapacites("integrales-sm-2");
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
          nom="integrales-sm-2"
          matiere="Maths · 2ᵉ Bac"
          titre="Sommes de Riemann et suites d’intégrales"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/integrales-sm-2"
        />
      </div>
    </div>
  );
}
