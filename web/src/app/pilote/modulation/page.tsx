/**
 * /pilote/modulation : la leçon pilote de physique « Ondes électromagnétiques et modulation d'amplitude » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./modulation.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ModulationPilote } from "@/components/pilote/ModulationPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/modulation" },
  title: "Ondes électromagnétiques et modulation d'amplitude : la leçon",
  description:
    "Un poste réglé sur 540 kHz fait entendre une voix. La porteuse transporte, l'amplitude porte le message : multiplieur, enveloppe, spectre, circuit bouchon, détecteur d'enveloppe, et sujets du bac.",
};

export default function PiloteModulationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ModulationPilote premiere={premiereEtape("modulation")} />
      </main>
    </div>
  );
}
