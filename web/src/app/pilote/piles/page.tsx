/**
 * /pilote/piles : la leçon pilote de chimie « Les piles » (format v3), quatrième leçon de chimie (fiche C8), suite
 * d’« Évolution spontanée d’un système chimique » : construire la pile, trouver ses bornes, écrire ses équations, compter
 * les électrons, la durée de fonctionnement, puis quatre sujets du bac (2024, 2021, 2017 et 2012, filière PC).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./piles.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { PilesPilote } from "@/components/pilote/PilesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/piles" },
  title: "Les piles : la leçon",
  description:
    "Pile zinc-cuivre, pont salin, sens des électrons et du courant, anode et cathode, schéma conventionnel, équations aux électrodes, quantité d’électricité, durée de fonctionnement, sujets du bac.",
};

export default function PilotePilesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <PilesPilote premiere={premiereEtape("piles")} />
      </main>
    </div>
  );
}
