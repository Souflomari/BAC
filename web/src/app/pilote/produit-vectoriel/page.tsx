/**
 * /pilote/produit-vectoriel — la leçon pilote « Le produit vectoriel » (format v3).
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./produit-vectoriel.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ProduitVectorielPilote } from "@/components/pilote/ProduitVectorielPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/produit-vectoriel" },
  title: "Le produit vectoriel — la leçon",
  description:
    "Trois points, un plan : comment trouver un vecteur normal ? Le produit vectoriel, son contrôle, l'aire d'un triangle, la distance d'un point à une droite, avec les sujets du bac de 2017, 2022 et 2023.",
};

export default function PiloteProduitVectorielPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ProduitVectorielPilote premiere={premiereEtape("produit-vectoriel")} />
      </main>
    </div>
  );
}
