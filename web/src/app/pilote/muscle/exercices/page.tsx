/**
 * /pilote/muscle/exercices : les exercices générés de la leçon « Le muscle strié squelettique ».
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
  alternates: { canonical: "/pilote/muscle/exercices" },
  title: "Le muscle strié squelettique : exercices",
  description:
    "Des exercices générés sur le muscle strié squelettique : le myogramme, la mesure d’un sarcomère, les conditions de la contraction, le cycle de la tête de myosine, les voies de régénération de l’ATP, les deux types de fibres.",
};

export default function ExercicesMusclePage() {
  const ids = new Set<string>((CATALOGUE as Record<string, { capacites: string[] }[]>)["muscle"].flatMap((e) => e.capacites));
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
          nom="muscle"
          matiere="SVT · 2ᵉ Bac"
          titre="Le muscle strié squelettique"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/muscle"
        />
      </div>
    </div>
  );
}
