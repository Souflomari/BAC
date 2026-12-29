/** /pilote/chute-verticale : la leçon « La chute verticale » (leçon vitrine), sans et avec frottement. */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./chute-verticale.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ChuteVerticalePilote } from "@/components/pilote/ChuteVerticalePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/chute-verticale" },
  title: "La chute verticale — la leçon",
  description:
    "Pourquoi la pluie ne tombe-t-elle pas à 600 km/h ? Chute libre, frottement fluide, vitesse limite, poussée d’Archimède, méthode d’Euler et sujets du bac.",
};

export default function PiloteChuteVerticalePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ChuteVerticalePilote premiere={premiereEtape("chute-verticale")} />
      </main>
    </div>
  );
}
