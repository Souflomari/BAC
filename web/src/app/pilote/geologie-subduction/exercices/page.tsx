/**
 * /pilote/geologie-subduction/exercices — les exercices générés de la leçon « Ce qui fond sous les volcans ».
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
  alternates: { canonical: "/pilote/geologie-subduction/exercices" },
  title: "Subduction, métamorphisme et magma : exercices",
  description: "Des exercices générés sur la subduction : isothermes, domaines des minéraux, trajet d’une roche, test d’une hypothèse, eau et fusion partielle du manteau.",
};

export default function ExercicesGeologieSubductionPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["geologie-subduction"].flatMap((e) => e.capacites),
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
          nom="geologie-subduction"
          matiere="SVT · 2ᵉ Bac"
          titre="Subduction, métamorphisme et magma"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/geologie-subduction"
        />
      </div>
    </div>
  );
}
