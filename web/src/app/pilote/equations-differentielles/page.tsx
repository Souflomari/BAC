/**
 * /pilote/equations-differentielles — la leçon pilote « Équations différentielles » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./equations-differentielles.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { EquationsDifferentiellesPilote } from "@/components/pilote/EquationsDifferentiellesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/equations-differentielles" },
  title: "Équations différentielles — la leçon",
  description:
    "Du champ des pentes au second ordre : y′ = ay + b, condition initiale, oscillateur, équation caractéristique (Δ > 0, Δ = 0, Δ < 0), changement de fonction (SM) et sujet du bac 2022.",
};

export default function PiloteEquationsDifferentiellesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <EquationsDifferentiellesPilote premiere={premiereEtape("equations-differentielles")} />
      </main>
    </div>
  );
}
