/**
 * /pilote/esterification : la leçon « Estérification et hydrolyse » (format vitrine), sur le noyau commun des pilotes.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./esterification.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { EsterificationPilote } from "@/components/pilote/EsterificationPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/esterification" },
  title: "Estérification et hydrolyse : la leçon",
  description:
    "Estérification et hydrolyse pas à pas : faire passer le temps, tracer sa courbe, puis trouver quels gestes donnent plus d’ester.",
};

export default function PiloteEsterificationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <EsterificationPilote premiere={premiereEtape("esterification")} />
      </main>
    </div>
  );
}
