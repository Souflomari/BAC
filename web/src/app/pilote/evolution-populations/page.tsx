/**
 * /pilote/evolution-populations : la leçon SVT « Ce qui fait varier une population » (format v3), suite de
 * /pilote/genetique-populations. Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite.
 * Plan : docs/refonte/specs/evolution-populations.md.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./evolution-populations.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { EvolutionPopulationsPilote } from "@/components/pilote/EvolutionPopulationsPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/evolution-populations" },
  title: "Ce qui fait varier une population : la leçon",
  description:
    "La mutation, la sélection naturelle, la dérive génétique et la migration : comment chacune change les fréquences des allèles, comment les reconnaître, ce qu’est une espèce ; puis cinq sujets du bac.",
};

export default function PiloteEvolutionPopulationsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <EvolutionPopulationsPilote premiere={premiereEtape("evolution-populations")} />
      </main>
    </div>
  );
}
