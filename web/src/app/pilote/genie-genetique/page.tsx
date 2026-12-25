/**
 * /pilote/genie-genetique — la leçon pilote SVT « Le génie génétique » (format v3), suite de
 * /pilote/expression-genetique : de la galle d’Agrobacterium au transfert d’un gène à une bactérie
 * (couper, coller, trier), puis le retour à la galle, le schéma des étapes et le bac.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Elle reprend la feuille de
 * style commune des pilotes (habillage Grille) et n'y ajoute que ses contrôles.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./genie-genetique.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { GenieGenetiquePilote } from "@/components/pilote/GenieGenetiquePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/genie-genetique" },
  title: "Le génie génétique — la leçon",
  description:
    "Du transfert naturel de gènes d’Agrobacterium au transfert d’un gène humain à une bactérie : couper avec une enzyme de restriction, coller avec une ligase, trier sur antibiotique, puis le schéma des étapes et le bac.",
};

export default function PiloteGenieGenetiquePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <GenieGenetiquePilote premiere={premiereEtape("genie-genetique")} />
      </main>
    </div>
  );
}
