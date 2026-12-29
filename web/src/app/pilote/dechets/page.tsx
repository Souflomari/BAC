/**
 * /pilote/dechets — la leçon pilote SVT « Le gaz du marais » (format v3, filière Sciences Physiques) : les
 * ordures ménagères, première leçon de « Utilisation des matières organiques et inorganiques ».
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./dechets.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { DechetsPilote } from "@/components/pilote/DechetsPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/dechets" },
  title: "Les ordures ménagères : la leçon",
  description:
    "Le tri, le recyclage, le compostage, la méthanisation, l’incinération et le lixiviat, pour le bac Sciences Physiques : lire un document, comparer, expliquer, sur deux sujets réels.",
};

export default function PiloteDechetsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <DechetsPilote premiere={premiereEtape("dechets")} />
      </main>
    </div>
  );
}
