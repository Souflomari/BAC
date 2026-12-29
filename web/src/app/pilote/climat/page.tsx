/**
 * /pilote/climat — la leçon pilote SVT « Une Terre à −18 °C » (format v3, Sciences Physiques) :
 * l’air, le climat et l’énergie nucléaire.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./climat.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ClimatPilote } from "@/components/pilote/ClimatPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/climat" },
  title: "L’air, le climat et l’énergie nucléaire : la leçon",
  description:
    "Pourquoi la Terre n’est pas gelée : effet de serre, océan et sol gelé, trou d’ozone, pluies acides, énergies et radioactivité, et les réponses attendues au bac Sciences Physiques, sur des sujets réels.",
};

export default function PiloteClimatPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ClimatPilote premiere={premiereEtape("climat")} />
      </main>
    </div>
  );
}
