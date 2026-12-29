/**
 * /pilote/structures-corps/exercices — les exercices générés de la leçon « Anneaux, corps, espaces vectoriels ».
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
  alternates: { canonical: "/pilote/structures-corps/exercices" },
  title: "Anneaux, corps, espaces vectoriels — exercices",
  description: "Des exercices générés sur les anneaux, les corps et les espaces vectoriels en SM : inverse, diviseur de zéro, sous-espace, base, produit de matrices, deux lois sur ℝ, et une question comme au bac.",
};

export default function ExercicesStructuresCorpsPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["structures-corps"].flatMap((e) => e.capacites),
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
          nom="structures-corps"
          matiere="Maths · 2ᵉ Bac"
          titre="Anneaux, corps, espaces vectoriels"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/structures-corps"
        />
      </div>
    </div>
  );
}
