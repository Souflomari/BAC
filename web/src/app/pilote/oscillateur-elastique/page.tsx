/**
 * /pilote/oscillateur-elastique : la leçon pilote de physique « L’oscillateur élastique : solide et ressort » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./oscillateur-elastique.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { OscillateurElastiquePilote } from "@/components/pilote/OscillateurElastiquePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/oscillateur-elastique" },
  title: "Oscillateur élastique : la leçon",
  description:
    "Un solide au bout d’un ressort : force de rappel, équation différentielle, période propre, amortissement, résonance, et sujets du bac.",
};

export default function PiloteOscillateurElastiquePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <OscillateurElastiquePilote premiere={premiereEtape("oscillateur-elastique")} />
      </main>
    </div>
  );
}
