/**
 * /pilote/satellites : la leçon pilote de physique « Satellites et planètes » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./satellites.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { SatellitesPilote } from "@/components/pilote/SatellitesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/satellites" },
  title: "Satellites et planètes : la leçon",
  description:
    "Pourquoi un satellite tourne sans moteur : la force de gravitation, sa vitesse, les trois lois de Kepler, le satellite géostationnaire, et des sujets du bac.",
};

export default function PiloteSatellitesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <SatellitesPilote premiere={premiereEtape("satellites")} />
      </main>
    </div>
  );
}
