/**
 * /pilote/geologie-granites/exercices — les exercices générés de la leçon « Deux granites, deux histoires ».
 * Les données sont tirées dans le navigateur ; la page serveur ne fournit que le squelette et le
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
  alternates: { canonical: "/pilote/geologie-granites/exercices" },
  title: "Métamorphisme de collision et granites : exercices",
  description: "Des exercices générés sur les granites : série métamorphique, domaines des minéraux, types de métamorphisme, fusion du gneiss, auréole et schéma de synthèse.",
};

export default function ExercicesGeologieGranitesPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["geologie-granites"].flatMap((e) => e.capacites),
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
          nom="geologie-granites"
          matiere="SVT · 2ᵉ Bac"
          titre="Métamorphisme de collision et granites"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/geologie-granites"
        />
      </div>
    </div>
  );
}
