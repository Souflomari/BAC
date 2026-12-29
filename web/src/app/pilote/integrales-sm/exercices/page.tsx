/**
 * /pilote/integrales-sm/exercices — les exercices générés de la leçon « Fonctions définies par une intégrale ».
 * Les nombres sont tirés dans le navigateur ; la page serveur ne fournit que le squelette et le
 * libellé officiel des capacités visées.
 */

import type { Metadata } from "next";
import "../../exercices.css";
import "@/components/pilote/exercices-document/exercices-document.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ExercicesPilote } from "@/components/pilote/ExercicesPilote";
import { idsCapacites } from "@/components/pilote/exercices-document/registre";
import { libellesLisibles } from "@/lib/referentiel-libelles";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/integrales-sm/exercices" },
  title: "Fonctions définies par une intégrale — exercices",
  description: "Huit gabarits d’exercices générés, programme SM : dériver une intégrale à borne variable, une ou deux bornes u(x), étudier F sans la calculer, limites, changement de variable, rédaction.",
};

export default function ExercicesIntegralesSmPage() {
  const ids = idsCapacites("integrales-sm");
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
          nom="integrales-sm"
          matiere="Maths · 2ᵉ Bac"
          titre="Fonctions définies par une intégrale"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/integrales-sm"
        />
      </div>
    </div>
  );
}
