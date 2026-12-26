/**
 * /pilote/chute-verticale/exercices — les exercices générés du pilote (V3).
 * Les nombres sont tirés dans le navigateur ; la page serveur ne fournit que
 * le squelette et le libellé officiel des capacités visées.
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
  alternates: { canonical: "/pilote/chute-verticale/exercices" },
  title: "La chute verticale — exercices",
  description: "Des exercices générés sur la chute verticale : chute libre, vitesse limite, équation différentielle, méthode d’Euler.",
};

export default function ExercicesChuteVerticalePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["chute-verticale"].flatMap((e) => e.capacites),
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
          nom="chute-verticale"
          matiere="Physique-chimie · 2ᵉ Bac"
          titre="La chute verticale"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/chute-verticale"
        />
      </div>
    </div>
  );
}
