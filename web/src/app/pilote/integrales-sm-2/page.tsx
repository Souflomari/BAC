/**
 * /pilote/integrales-sm-2 — la leçon pilote « Sommes de Riemann et suites d’intégrales », programme SM (format v3) : deux
 * escaliers, lire une somme, suites d'intégrales, volume autour de (Oy), puis le bac.
 *
 * Plein écran sous l'en-tête. Elle reprend la feuille de style commune des pilotes et n'y ajoute que ses contrôles.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./integrales-sm-2.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { IntegralesSm2Pilote } from "@/components/pilote/IntegralesSm2Pilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/integrales-sm-2" },
  title: "Sommes de Riemann et suites d’intégrales — la leçon",
  description:
    "Une somme de n petits termes devient une aire : reconnaître une somme de Riemann, trouver sa limite, étudier une suite d'intégrales, un volume autour de (Oy), et le bac SM.",
};

export default function PiloteIntegralesSm2Page() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <IntegralesSm2Pilote premiere={premiereEtape("integrales-sm-2")} />
      </main>
    </div>
  );
}
