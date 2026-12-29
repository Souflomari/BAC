/**
 * /pilote/evolution-populations/exercices : les exercices générés de la leçon « Ce qui fait varier une population ».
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
  alternates: { canonical: "/pilote/evolution-populations/exercices" },
  title: "Ce qui fait varier une population : exercices",
  description:
    "Des exercices générés sur les facteurs de variation d’une population : reconnaître le facteur, écrire la chaîne d’une explication, décrire un tableau, suivre une migration, un allèle récessif, un goulot d’étranglement, et définir l’espèce.",
};

export default function ExercicesEvolutionPopulationsPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["evolution-populations"].flatMap((e) => e.capacites),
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
          nom="evolution-populations"
          matiere="SVT · 2ᵉ Bac"
          titre="Ce qui fait varier une population"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/evolution-populations"
        />
      </div>
    </div>
  );
}
