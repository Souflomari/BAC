/**
 * /pilote/genie-genetique/exercices — les exercices générés du pilote.
 * Les séquences et les tirages sont faits dans le navigateur ; la page serveur ne fournit que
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
  alternates: { canonical: "/pilote/genie-genetique/exercices" },
  title: "Le génie génétique — exercices",
  description: "Des exercices générés sur le génie génétique : bouts collants, choix de l’enzyme, plasmide coupé, tri sur antibiotique, schéma des étapes.",
};

export default function ExercicesGenieGenetiquePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["genie-genetique"].flatMap((e) => e.capacites),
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
          nom="genie-genetique"
          matiere="SVT · 2ᵉ Bac"
          titre="Le génie génétique"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/genie-genetique"
        />
      </div>
    </div>
  );
}
