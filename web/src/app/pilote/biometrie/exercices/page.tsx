/**
 * /pilote/biometrie/exercices : les exercices générés de la leçon « La biométrie ».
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
  alternates: { canonical: "/pilote/biometrie/exercices" },
  title: "La biométrie : exercices",
  description:
    "Des exercices générés sur la biométrie : la nature d’une variation, le polygone de fréquences, la moyenne, l’écart-type, population homogène ou hétérogène, la sélection artificielle.",
};

export default function ExercicesBiometriePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["biometrie"].flatMap((e) => e.capacites),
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
          nom="biometrie"
          matiere="SVT · 2ᵉ Bac"
          titre="La biométrie"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/biometrie"
        />
      </div>
    </div>
  );
}
