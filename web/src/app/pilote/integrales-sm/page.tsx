/**
 * /pilote/integrales-sm — la leçon pilote « Fonctions définies par une intégrale », programme SM (format v3) : une borne
 * qui bouge, F′ = f, une borne u(x), l'intégrale au bout du domaine, le changement de variable, puis le bac.
 *
 * Plein écran sous l'en-tête. Elle reprend la feuille de style commune des pilotes et n'y ajoute que ses contrôles.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./integrales-sm.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { IntegralesSmPilote } from "@/components/pilote/IntegralesSmPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/integrales-sm" },
  title: "Fonctions définies par une intégrale — la leçon",
  description:
    "Quand la borne d'une intégrale bouge, l'aire devient une fonction : sa dérivée, ses variations, une borne u(x), une limite au bout, le changement de variable, et le bac SM.",
};

export default function PiloteIntegralesSmPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <IntegralesSmPilote premiere={premiereEtape("integrales-sm")} />
      </main>
    </div>
  );
}
