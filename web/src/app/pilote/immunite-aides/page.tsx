/**
 * /pilote/immunite-aides — la leçon pilote SVT « La seconde dose » (format v3, filière SVT) : les
 * dérèglements de la défense, et les moyens de l’aider.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./immunite-aides.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ImmuniteAidesPilote } from "@/components/pilote/ImmuniteAidesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/immunite-aides" },
  title: "Allergie, SIDA, vaccins et sérums : la leçon",
  description:
    "Quand la défense se trompe ou s’éteint, et comment on l’aide : allergie, IgE et histamine, VIH et SIDA, vaccination, sérothérapie, greffe de moelle osseuse, et les réponses attendues au bac SVT.",
};

export default function PiloteImmuniteAidesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ImmuniteAidesPilote premiere={premiereEtape("immunite-aides")} />
      </main>
    </div>
  );
}
