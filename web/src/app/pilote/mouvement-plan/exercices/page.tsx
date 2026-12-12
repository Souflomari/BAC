/**
 * /pilote/mouvement-plan/exercices : les exercices générés de la leçon « Les lois de Newton ».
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
  alternates: { canonical: "/pilote/mouvement-plan/exercices" },
  title: "Les lois de Newton : exercices",
  description:
    "Des exercices générés sur le mouvement plan : composantes, équations horaires, trajectoire, flèche et portée, lecture de graphes, obstacle et impact, idées sur le projectile.",
};

export default function ExercicesMouvementPlanPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["mouvement-plan"].flatMap((e) => e.capacites),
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
          nom="mouvement-plan"
          matiere="Physique · 2ᵉ Bac"
          titre="Mouvement plan : le projectile"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/mouvement-plan"
        />
      </div>
    </div>
  );
}
