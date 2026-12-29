/**
 * /pilote/geologie-subduction — la leçon pilote SVT « Ce qui fond sous les volcans » (format v3, SVT et
 * Sciences Physiques) : la subduction, le métamorphisme et le magma.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./geologie-subduction.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { GeologieSubductionPilote } from "@/components/pilote/GeologieSubductionPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/geologie-subduction" },
  title: "Subduction, métamorphisme et magma : la leçon",
  description:
    "La plaque qui plonge : isothermes, pression et température, minéraux index, schiste bleu et éclogite, eau et fusion partielle du manteau, et les réponses attendues au bac SVT et Sciences Physiques, sur des sujets réels.",
};

export default function PiloteGeologieSubductionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <GeologieSubductionPilote premiere={premiereEtape("geologie-subduction")} />
      </main>
    </div>
  );
}
