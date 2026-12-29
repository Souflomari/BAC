/**
 * /pilote/arithmetique-bezout — la leçon pilote de maths « Diviser, Bézout, Gauss » (format v3, Sciences
 * mathématiques) : la première des deux leçons d'arithmétique.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./arithmetique-bezout.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ArithmetiqueBezoutPilote } from "@/components/pilote/ArithmetiqueBezoutPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/arithmetique-bezout" },
  title: "Arithmétique : congruences, Bézout, Gauss, la leçon",
  description:
    "Restes et congruences, algorithme d’Euclide, Bézout, inverse modulo n, théorème de Gauss, équation ax + by = c : la preuve ligne par ligne, sur des sujets réels du bac SM.",
};

export default function PiloteArithmetiqueBezoutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ArithmetiqueBezoutPilote premiere={premiereEtape("arithmetique-bezout")} />
      </main>
    </div>
  );
}
