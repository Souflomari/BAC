/**
 * /pilote/cinetique/exercices : les exercices générés de la leçon « La cinétique chimique ».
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
  alternates: { canonical: "/pilote/cinetique/exercices" },
  title: "La cinétique chimique : exercices",
  description:
    "Des exercices générés sur la cinétique chimique : équation d'oxydoréduction, facteurs cinétiques, suivi par dosage, vitesse volumique, temps de demi-réaction, suivi par conductance, sujet du bac.",
};

export default function ExercicesCinetiquePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>).cinetique.flatMap((e) => e.capacites),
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
          nom="cinetique"
          matiere="Physique-chimie · 2ᵉ Bac"
          titre="La cinétique chimique"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/cinetique"
        />
      </div>
    </div>
  );
}
