/**
 * /pilote/particule-chargee/exercices : les exercices générés de la leçon « La particule chargée ».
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
  alternates: { canonical: "/pilote/particule-chargee/exercices" },
  title: "Particule chargée : exercices",
  description:
    "Des exercices générés sur la particule chargée : force de Lorentz, rayon de la trajectoire, deux ions, lecture d’une trace, et le champ électrique pour les SM.",
};

export default function ExercicesParticuleChargeePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["particule-chargee"].flatMap((e) => e.capacites),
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
          nom="particule-chargee"
          matiere="Physique · 2ᵉ Bac"
          titre="La particule chargée dans un champ uniforme"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/particule-chargee"
        />
      </div>
    </div>
  );
}
