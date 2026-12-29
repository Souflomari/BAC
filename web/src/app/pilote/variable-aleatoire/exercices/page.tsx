/**
 * /pilote/variable-aleatoire/exercices — les exercices générés de la leçon « Un nombre au hasard ».
 * Les tirages se font dans le navigateur ; la page serveur ne fournit que le squelette et le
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
  alternates: { canonical: "/pilote/variable-aleatoire/exercices" },
  title: "Variable aléatoire et loi binomiale : exercices",
  description: "Des exercices générés sur la variable aléatoire : loi de probabilité, espérance, variance, loi binomiale, et des sujets de type bac.",
};

export default function ExercicesVariableAleatoirePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["variable-aleatoire"].flatMap((e) => e.capacites),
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
          nom="variable-aleatoire"
          matiere="Maths · 2ᵉ Bac"
          titre="Variable aléatoire et loi binomiale"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/variable-aleatoire"
        />
      </div>
    </div>
  );
}
