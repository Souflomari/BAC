/**
 * /pilote/genetique-populations/exercices : les exercices générés de la leçon « Génétique des populations ».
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
  alternates: { canonical: "/pilote/genetique-populations/exercices" },
  title: "Génétique des populations : exercices",
  description:
    "Des exercices générés sur la génétique des populations : les fréquences d’un allèle, le test de l’équilibre de Hardy-Weinberg, des malades aux porteurs, les fréquences de génération en génération et les conditions de l’équilibre.",
};

export default function ExercicesGenetiquePopulationsPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["genetique-populations"].flatMap((e) => e.capacites),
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
          nom="genetique-populations"
          matiere="SVT · 2ᵉ Bac"
          titre="Génétique des populations"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/genetique-populations"
        />
      </div>
    </div>
  );
}
