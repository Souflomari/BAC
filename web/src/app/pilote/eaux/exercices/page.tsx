/**
 * /pilote/eaux/exercices — les exercices générés de la leçon « Des tonnes de poissons morts ».
 * Les mesures sont tirées dans le navigateur ; la page serveur ne fournit que le squelette et le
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
  alternates: { canonical: "/pilote/eaux/exercices" },
  title: "Les eaux polluées et ce qui s’y accumule : exercices",
  description: "Des exercices générés sur la pollution des eaux : comparer des stations, juger par une norme, expliquer par une chaîne, calculer un facteur de bioconcentration.",
};

export default function ExercicesEauxPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>).eaux.flatMap((e) => e.capacites),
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
          nom="eaux"
          matiere="SVT · 2ᵉ Bac"
          titre="Les eaux polluées et ce qui s’y accumule"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/eaux"
        />
      </div>
    </div>
  );
}
