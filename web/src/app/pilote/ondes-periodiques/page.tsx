/**
 * /pilote/ondes-periodiques : la leçon pilote de physique « Les ondes mécaniques progressives périodiques » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./ondes-periodiques.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { OndesPeriodiquesPilote } from "@/components/pilote/OndesPeriodiquesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/ondes-periodiques" },
  title: "Les ondes mécaniques progressives périodiques : la leçon",
  description:
    "La main qui se répète imprime deux rythmes, et la corde les lie. Période, fréquence, longueur d'onde, λ = v·T, diffraction, milieu dispersif, et sujets du bac.",
};

export default function PiloteOndesPeriodiquesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <OndesPeriodiquesPilote premiere={premiereEtape("ondes-periodiques")} />
      </main>
    </div>
  );
}
