/**
 * /pilote/probabilites-sm — la leçon pilote de maths « Compléments pour les SM » (probabilités, format v3, SM-A et SM-B) :
 * la fonction de répartition et le paramètre n, dernière des quatre leçons de probabilités.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./probabilites-sm.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ProbabilitesSmPilote } from "@/components/pilote/ProbabilitesSmPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/probabilites-sm" },
  title: "Probabilités, compléments SM : la leçon",
  description:
    "Fonction de répartition, tirages avec un paramètre n et fréquence, pas à pas, sur quatre sujets réels du bac SM.",
};

export default function PiloteProbabilitesSmPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ProbabilitesSmPilote premiere={premiereEtape("probabilites-sm")} />
      </main>
    </div>
  );
}
