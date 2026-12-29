/**
 * /pilote/primitives/exercices — les exercices générés de la leçon « Primitives et calcul intégral ».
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
  alternates: { canonical: "/pilote/primitives/exercices" },
  title: "Primitives et calcul intégral — exercices",
  description: "Des exercices générés sur les primitives, la vérification d’une primitive, le calcul d’une intégrale, les propriétés et l’aire entre deux courbes.",
};

export default function ExercicesPrimitivesPage() {
  const ids = idsCapacites("primitives");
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
          nom="primitives"
          matiere="Maths · 2ᵉ Bac"
          titre="Primitives et calcul intégral"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/primitives"
        />
      </div>
    </div>
  );
}
