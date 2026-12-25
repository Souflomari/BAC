/**
 * /pilote/immunite-soi/exercices — les exercices générés de la leçon « Le rein du jumeau ».
 * Les greffes, les groupes et les mesures sont tirés dans le navigateur ; la page serveur ne fournit que le squelette et le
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
  alternates: { canonical: "/pilote/immunite-soi/exercices" },
  title: "Le soi, le non-soi et la première défense : exercices",
  description: "Des exercices générés sur l’immunité : prévoir une greffe, lire ce que montre une cellule, un groupe sanguin, compter dans une fratrie, comparer deux lots à un témoin.",
};

export default function ExercicesImmuniteSoiPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["immunite-soi"].flatMap((e) => e.capacites),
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
          nom="immunite-soi"
          matiere="SVT · 2ᵉ Bac"
          titre="Le soi, le non-soi et la première défense"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/immunite-soi"
        />
      </div>
    </div>
  );
}
