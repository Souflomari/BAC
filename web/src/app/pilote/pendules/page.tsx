/**
 * /pilote/pendules : la leçon pilote de physique « Les pendules » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./pendules.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { PendulesPilote } from "@/components/pilote/PendulesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/pendules" },
  title: "Pendules de torsion, pesant et simple : la leçon",
  description:
    "Équation différentielle et période propre du pendule de torsion, du pendule pesant et du pendule simple, pendule synchrone, systèmes composés, et sujets du bac.",
};

export default function PilotePendulesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <PendulesPilote premiere={premiereEtape("pendules")} />
      </main>
    </div>
  );
}
