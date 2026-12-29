/**
 * /pilote/ondes-progressives : la leçon pilote de physique « Les ondes mécaniques progressives » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./ondes-progressives.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { OndesProgressivesPilote } from "@/components/pilote/OndesProgressivesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/ondes-progressives" },
  title: "Les ondes mécaniques progressives : la leçon",
  description:
    "Ce qui voyage sur une corde, c'est le geste, pas la matière. Onde mécanique, célérité, retard temporel, y_M(t) = y_S(t − τ), oscillogrammes, écho, et sujets du bac.",
};

export default function PiloteOndesProgressivesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <OndesProgressivesPilote premiere={premiereEtape("ondes-progressives")} />
      </main>
    </div>
  );
}
