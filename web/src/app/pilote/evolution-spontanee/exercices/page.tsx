/**
 * /pilote/evolution-spontanee/exercices : les exercices générés de la leçon « Évolution spontanée d’un système
 * chimique ». Les nombres sont tirés dans le navigateur ; la page serveur fournit le squelette et les libellés
 * officiels.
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
  alternates: { canonical: "/pilote/evolution-spontanee/exercices" },
  title: "Évolution spontanée d’un système chimique : exercices",
  description:
    "Des exercices générés sur l’évolution spontanée : quotient de réaction Q_r, mélange de solutions, sens d’évolution d’après K, constante entre deux couples, effet d’un ajout, échelle des quotients et sujets du bac.",
};

export default function ExercicesEvolutionSpontaneePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["evolution-spontanee"].flatMap((e) => e.capacites),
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
          nom="evolution-spontanee"
          matiere="Physique-chimie · 2ᵉ Bac"
          titre="Évolution spontanée d’un système chimique"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/evolution-spontanee"
        />
      </div>
    </div>
  );
}
