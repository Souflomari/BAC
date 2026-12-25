/**
 * /pilote/energie-ressort : la leçon pilote de physique « L’énergie de l’oscillateur solide-ressort » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./energie-ressort.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { EnergieRessortPilote } from "@/components/pilote/EnergieRessortPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/energie-ressort" },
  title: "Énergie du ressort : la leçon",
  description:
    "Travail de la force du ressort, énergie potentielle élastique, énergie mécanique, diagrammes d’énergie, frottement, et sujets du bac.",
};

export default function PiloteEnergieRessortPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <EnergieRessortPilote premiere={premiereEtape("energie-ressort")} />
      </main>
    </div>
  );
}
