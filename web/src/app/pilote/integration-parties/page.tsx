/**
 * /pilote/integration-parties — la leçon pilote « Intégration par parties et applications », seconde leçon du
 * chapitre « calcul intégral » (format v3) : l'aire sous ln par une autre région, la formule, le choix, l'enchaînement,
 * l'encadrement d'une intégrale sans primitive, le volume d'un solide de révolution, le bac ; puis, en SM, la double
 * intégration par parties et une inégalité par la positivité.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Elle reprend la feuille de
 * style commune des pilotes (habillage Grille) et n'y ajoute que ses contrôles.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./integration-parties.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { IntegrationPartiesPilote } from "@/components/pilote/IntegrationPartiesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/integration-parties" },
  title: "Intégration par parties et applications — la leçon",
  description:
    "Du rectangle et de la région miroir à la formule : l'intégration par parties, l'encadrement sans primitive, le volume d'un solide de révolution, deux extraits du bac ; en SM, la double intégration par parties.",
};

export default function PiloteIntegrationPartiesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <IntegrationPartiesPilote premiere={premiereEtape("integration-parties")} />
      </main>
    </div>
  );
}
