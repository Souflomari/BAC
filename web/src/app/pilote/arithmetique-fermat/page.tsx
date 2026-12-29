/**
 * /pilote/arithmetique-fermat — la leçon pilote de maths « Nombres premiers et théorème de Fermat » (format v3, Sciences
 * mathématiques) : la seconde des deux leçons d'arithmétique.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./arithmetique-fermat.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ArithmetiqueFermatPilote } from "@/components/pilote/ArithmetiqueFermatPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/arithmetique-fermat" },
  title: "Arithmétique : nombres premiers et Fermat, la leçon",
  description:
    "Nombres premiers, décomposition, PGCD et PPCM, théorème de Fermat prouvé pas à pas, équations sans solution, systèmes de congruences : la leçon, sur des sujets réels du bac SM.",
};

export default function PiloteArithmetiqueFermatPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ArithmetiqueFermatPilote premiere={premiereEtape("arithmetique-fermat")} />
      </main>
    </div>
  );
}
