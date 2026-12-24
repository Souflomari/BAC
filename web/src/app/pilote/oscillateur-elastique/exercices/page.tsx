/**
 * /pilote/oscillateur-elastique/exercices : les exercices générés de la leçon « L’oscillateur élastique ».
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
  alternates: { canonical: "/pilote/oscillateur-elastique/exercices" },
  title: "Oscillateur élastique : exercices",
  description:
    "Des exercices générés sur le solide au bout d’un ressort : période propre, lecture de x(t), de v(t) et de l’accélération, équation différentielle, amortissement, résonance.",
};

export default function ExercicesOscillateurElastiquePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["oscillateur-elastique"].flatMap((e) => e.capacites),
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
          nom="oscillateur-elastique"
          matiere="Physique · 2ᵉ Bac"
          titre="L’oscillateur élastique : solide et ressort"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/oscillateur-elastique"
        />
      </div>
    </div>
  );
}
