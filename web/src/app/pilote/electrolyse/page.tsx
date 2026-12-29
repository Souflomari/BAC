/**
 * /pilote/electrolyse : la leçon « L’électrolyse » (format v3 vitrine, fiche C9), suite d’« Les piles » : forcer une pile à
 * reculer, nommer anode et cathode, compter les électrons, quatre sujets du bac, puis une réponse écrite.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./electrolyse.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ElectrolysePilote } from "@/components/pilote/ElectrolysePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/electrolyse" },
  title: "L’électrolyse : la leçon",
  description:
    "Transformation forcée, anode et cathode, demi-équations, loi de Faraday, masse déposée, volume de gaz, purification, recharge, sujets du bac.",
};

export default function PiloteElectrolysePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ElectrolysePilote premiere={premiereEtape("electrolyse")} />
      </main>
    </div>
  );
}
