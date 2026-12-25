/**
 * /pilote/variable-aleatoire — la leçon pilote de maths « Un nombre au hasard » (format v3, toutes les filières) :
 * la variable aléatoire et la loi binomiale, troisième des quatre leçons de probabilités.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./variable-aleatoire.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { VariableAleatoirePilote } from "@/components/pilote/VariableAleatoirePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/variable-aleatoire" },
  title: "Variable aléatoire et loi binomiale : la leçon",
  description:
    "Loi de probabilité, espérance, variance, écart type et loi binomiale, pas à pas, sur des sujets réels du bac.",
};

export default function PiloteVariableAleatoirePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <VariableAleatoirePilote premiere={premiereEtape("variable-aleatoire")} />
      </main>
    </div>
  );
}
