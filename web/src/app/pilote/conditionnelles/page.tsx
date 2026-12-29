/**
 * /pilote/conditionnelles — la leçon pilote de maths « Sachant que… » (format v3, toutes les filières) : les
 * probabilités conditionnelles et l'indépendance, deuxième des quatre leçons de probabilités.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./conditionnelles.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ConditionnellesPilote } from "@/components/pilote/ConditionnellesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/conditionnelles" },
  title: "Probabilités conditionnelles : la leçon",
  description:
    "Probabilité sachant que, arbre pondéré, probabilités totales, événements indépendants ou incompatibles, sur des sujets réels du bac.",
};

export default function PiloteConditionnellesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ConditionnellesPilote premiere={premiereEtape("conditionnelles")} />
      </main>
    </div>
  );
}
