/**
 * /pilote/structures-groupes/exercices — les exercices générés de la leçon « Lois et groupes ».
 * Les nombres sont tirés dans le navigateur ; la page serveur ne fournit que le squelette et le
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
  alternates: { canonical: "/pilote/structures-groupes/exercices" },
  title: "Lois et groupes — exercices",
  description: "Des exercices générés sur les lois et les groupes en SM : loi interne, neutre, symétrique, groupe, sous-groupe, homomorphisme, et une loi comme au bac.",
};

export default function ExercicesStructuresGroupesPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["structures-groupes"].flatMap((e) => e.capacites),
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
          nom="structures-groupes"
          matiere="Maths · 2ᵉ Bac"
          titre="Lois et groupes"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/structures-groupes"
        />
      </div>
    </div>
  );
}
