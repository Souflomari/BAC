/**
 * /pilote/ln-fonction/exercices — les exercices générés de la leçon « La fonction logarithme népérien : étude et
 * limites ». Les nombres sont tirés dans le navigateur ; la page serveur ne fournit que le squelette et le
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
  alternates: { canonical: "/pilote/ln-fonction/exercices" },
  title: "La fonction logarithme népérien : étude et limites — exercices",
  description: "Des exercices générés sur les limites de ln, les croissances comparées, la dérivée de ln u, la tangente, les branches infinies et l’étude de fonctions avec ln.",
};

export default function ExercicesLnFonctionPage() {
  const ids = idsCapacites("ln-fonction");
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
          nom="ln-fonction"
          matiere="Maths · 2ᵉ Bac"
          titre="La fonction logarithme népérien : étude et limites"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/ln-fonction"
        />
      </div>
    </div>
  );
}
