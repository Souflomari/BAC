/**
 * /pilote/cycles — la leçon pilote SVT « La poussière de la fougère » (format v3, SM-A) : cycles de
 * développement et cycles chromosomiques, suite de /pilote/meiose.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./cycles.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { CyclesPilote } from "@/components/pilote/CyclesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/cycles" },
  title: "Cycles de développement et cycles chromosomiques : la leçon",
  description:
    "De la poussière d’une fougère au cycle chromosomique du bac SM-A : placer la méiose, reconnaître les trois types, tracer et justifier le cycle, sur quatre sujets réels.",
};

export default function PiloteCyclesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <CyclesPilote premiere={premiereEtape("cycles")} />
      </main>
    </div>
  );
}
