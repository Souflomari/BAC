/**
 * /pilote/lumiere/exercices : les exercices générés de la leçon « Propagation d’une onde lumineuse ».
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
  alternates: { canonical: "/pilote/lumiere/exercices" },
  title: "Propagation d’une onde lumineuse : exercices",
  description:
    "Des exercices générés sur la lumière : diffraction, θ = λ/a, largeur de la tache, λ = c/ν, indice d'un milieu, prisme, documents et sujets du bac.",
};

export default function ExercicesLumierePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["lumiere"].flatMap((e) => e.capacites),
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
          nom="lumiere"
          matiere="Physique · 2ᵉ Bac"
          titre="Propagation d’une onde lumineuse"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/lumiere"
        />
      </div>
    </div>
  );
}
