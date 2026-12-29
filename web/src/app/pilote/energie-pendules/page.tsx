/**
 * /pilote/energie-pendules : la leçon pilote de physique « L’énergie des pendules » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./energie-pendules.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { EnergiePendulesPilote } from "@/components/pilote/EnergiePendulesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/energie-pendules" },
  title: "Énergie des pendules de torsion et pesant : la leçon",
  description:
    "Énergie potentielle de torsion, énergie mécanique du pendule pesant et du pendule simple, diagrammes d’énergie, travail du couple de torsion, et sujets du bac.",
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
        <EnergiePendulesPilote premiere={premiereEtape("energie-pendules")} />
      </main>
    </div>
  );
}
