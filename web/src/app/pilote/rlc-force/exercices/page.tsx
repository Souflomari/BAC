/**
 * /pilote/rlc-force/exercices : les exercices générés de la leçon « Le circuit RLC série : régime forcé ».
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
  alternates: { canonical: "/pilote/rlc-force/exercices" },
  title: "Le circuit RLC série en régime forcé : exercices",
  description: "Des exercices générés sur le régime sinusoïdal forcé : fréquence propre, déphasage, impédance, résonance, bande passante et facteur de qualité, puissance, problèmes complets.",
};

export default function ExercicesRlcForcePage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["rlc-force"].flatMap((e) => e.capacites),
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
          nom="rlc-force"
          matiere="Physique-chimie · 2ᵉ Bac"
          titre="Le circuit RLC série en régime forcé"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/rlc-force"
        />
      </div>
    </div>
  );
}
