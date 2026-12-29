/**
 * /pilote/immunite-reponse/exercices — les exercices générés de la leçon « La molécule jamais vue ».
 * Les puits, les lots et les courbes sont tirés dans le navigateur ; la page serveur ne fournit que le squelette et le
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
  alternates: { canonical: "/pilote/immunite-reponse/exercices" },
  title: "La réponse immunitaire spécifique : exercices",
  description: "Des exercices générés sur la réponse immunitaire : lire des puits et des lots de souris, prévoir une lyse, suivre une courbe, vérifier une hypothèse, compléter un schéma.",
};

export default function ExercicesImmuniteReponsePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["immunite-reponse"].flatMap((e) => e.capacites),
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
          nom="immunite-reponse"
          matiere="SVT · 2ᵉ Bac"
          titre="La réponse immunitaire spécifique"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/immunite-reponse"
        />
      </div>
    </div>
  );
}
