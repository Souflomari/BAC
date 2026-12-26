/**
 * /pilote/eaux — la leçon pilote SVT « Des tonnes de poissons morts » (format v3, Sciences Physiques) : les
 * eaux polluées et ce qui s'y accumule.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./eaux.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { EauxPilote } from "@/components/pilote/EauxPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/eaux" },
  title: "Les eaux polluées et ce qui s’y accumule : la leçon",
  description:
    "Pourquoi des poissons meurent dans une rivière sans poison : DBO₅, DCO, eutrophisation, nitrates, bioaccumulation, et les réponses attendues au bac Sciences Physiques, sur des sujets réels.",
};

export default function PiloteEauxPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <EauxPilote premiere={premiereEtape("eaux")} />
      </main>
    </div>
  );
}
