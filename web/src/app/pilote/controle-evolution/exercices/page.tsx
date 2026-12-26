/**
 * /pilote/controle-evolution/exercices — les exercices générés du pilote (V3).
 * Les nombres sont tirés dans le navigateur ; la page serveur ne fournit que
 * le squelette et le libellé officiel des capacités visées.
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
  alternates: { canonical: "/pilote/controle-evolution/exercices" },
  title: "Contrôler l’évolution d’un système : exercices",
  description: "Des exercices générés sur les anhydrides, la saponification, le savon, la catalyse, le rendement et les montages.",
};

export default function ExercicesControleEvolutionPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["controle-evolution"].flatMap((e) => e.capacites),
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
          nom="controle-evolution"
          matiere="Physique-chimie · 2ᵉ Bac"
          titre="Contrôler l’évolution d’un système"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/controle-evolution"
        />
      </div>
    </div>
  );
}
