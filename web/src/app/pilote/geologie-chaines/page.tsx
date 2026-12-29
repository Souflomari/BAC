/**
 * /pilote/geologie-chaines — la leçon pilote SVT « Une lave sous-marine à 2 634 m » (format v3, SVT et
 * Sciences Physiques) : lire une chaîne de montagnes.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./geologie-chaines.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { GeologieChainesPilote } from "@/components/pilote/GeologieChainesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/geologie-chaines" },
  title: "Chaînes de montagnes et déformations : la leçon",
  description:
    "Lire une chaîne de montagnes : plis, failles, nappes de charriage, ophiolites, subduction, obduction et collision, et les réponses attendues au bac SVT et Sciences Physiques, sur des sujets réels.",
};

export default function PiloteGeologieChainesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <GeologieChainesPilote premiere={premiereEtape("geologie-chaines")} />
      </main>
    </div>
  );
}
