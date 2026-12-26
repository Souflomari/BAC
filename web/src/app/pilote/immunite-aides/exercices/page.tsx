/**
 * /pilote/immunite-aides/exercices — les exercices générés de la leçon « La seconde dose ».
 * Les tableaux, les cas et les courbes sont tirés dans le navigateur ; la page serveur ne fournit que le squelette et le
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
  alternates: { canonical: "/pilote/immunite-aides/exercices" },
  title: "Allergie, SIDA, vaccins et sérums : exercices",
  description: "Des exercices générés sur l’allergie, le VIH, les vaccins et les sérums : lire deux courbes, comparer deux lots, bloquer une étape, choisir une aide, compléter un schéma.",
};

export default function ExercicesImmuniteAidesPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["immunite-aides"].flatMap((e) => e.capacites),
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
          nom="immunite-aides"
          matiere="SVT · 2ᵉ Bac"
          titre="Allergie, SIDA, vaccins et sérums"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/immunite-aides"
        />
      </div>
    </div>
  );
}
