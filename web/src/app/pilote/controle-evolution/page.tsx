/**
 * /pilote/controle-evolution : la leçon « Contrôler l’évolution d’un système » (format vitrine), sur le noyau commun des pilotes.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./controle-evolution.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ControleEvolutionPilote } from "@/components/pilote/ControleEvolutionPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/controle-evolution" },
  title: "Contrôler l’évolution d’un système : la leçon",
  description:
    "Anhydride d’acide, saponification, catalyse et montages, pas à pas : comment accélérer une réaction, et comment la mener au bout.",
};

export default function PiloteControleEvolutionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ControleEvolutionPilote premiere={premiereEtape("controle-evolution")} />
      </main>
    </div>
  );
}
