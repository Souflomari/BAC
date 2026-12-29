/**
 * /pilote/respiration-fermentation/exercices : les exercices générés de la leçon « Respiration cellulaire et fermentation ».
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
  alternates: { canonical: "/pilote/respiration-fermentation/exercices" },
  title: "Respiration cellulaire et fermentation : exercices",
  description:
    "Des exercices générés sur la respiration et la fermentation : lire des courbes d’ExAO, compter les ATP, localiser les étapes, raisonner sur un inhibiteur, restituer les connaissances.",
};

export default function ExercicesRespirationFermentationPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["respiration-fermentation"].flatMap((e) => e.capacites),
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
          nom="respiration-fermentation"
          matiere="SVT · 2ᵉ Bac"
          titre="Respiration cellulaire et fermentation"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/respiration-fermentation"
        />
      </div>
    </div>
  );
}
