/**
 * /pilote/rotation/exercices : les exercices générés de la leçon « La rotation autour d’un axe fixe ».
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
  alternates: { canonical: "/pilote/rotation/exercices" },
  title: "Rotation autour d’un axe : exercices",
  description:
    "Des exercices générés sur la rotation d’un solide : équations horaires, accélération d’un point, moments, moment d’inertie, charge et poulie, treuil.",
};

export default function ExercicesRotationPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["rotation"].flatMap((e) => e.capacites),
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
          nom="rotation"
          matiere="Physique · 2ᵉ Bac"
          titre="La rotation autour d’un axe fixe"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/rotation"
        />
      </div>
    </div>
  );
}
