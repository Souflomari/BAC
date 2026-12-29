/**
 * /pilote/arithmetique-bezout/exercices — les exercices générés de la leçon « Diviser, Bézout, Gauss ».
 * Les tirages se font dans le navigateur ; la page serveur ne fournit que le squelette et le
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
  alternates: { canonical: "/pilote/arithmetique-bezout/exercices" },
  title: "Arithmétique, Bézout et Gauss : exercices",
  description: "Des exercices générés d’arithmétique : restes, bases, algorithme d’Euclide, inverse modulo n, théorème de Gauss, équation ax + by = c, système de congruences.",
};

export default function ExercicesArithmetiqueBezoutPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["arithmetique-bezout"].flatMap((e) => e.capacites),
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
          nom="arithmetique-bezout"
          matiere="Maths · 2ᵉ Bac"
          titre="Diviser, Bézout, Gauss"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/arithmetique-bezout"
        />
      </div>
    </div>
  );
}
