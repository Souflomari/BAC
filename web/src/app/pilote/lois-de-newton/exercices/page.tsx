/**
 * /pilote/lois-de-newton/exercices : les exercices générés de la leçon « Les lois de Newton ».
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
  alternates: { canonical: "/pilote/lois-de-newton/exercices" },
  title: "Les lois de Newton : exercices",
  description:
    "Des exercices générés sur les lois de Newton : chronophotographie, virage, référentiel galiléen, plan horizontal et incliné, lecture de pente, sujet du bac.",
};

export default function ExercicesLoisDeNewtonPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["lois-de-newton"].flatMap((e) => e.capacites),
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
          nom="lois-de-newton"
          matiere="Physique · 2ᵉ Bac"
          titre="Les lois de Newton"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/lois-de-newton"
        />
      </div>
    </div>
  );
}
