/**
 * /pilote/reciproque — la leçon pilote « Fonction réciproque, Rolle et accroissements finis », seconde partie du
 * chapitre « dérivation et étude de fonctions » (format v3) : un seul antécédent, l'intervalle J, la courbe et la
 * pente de la réciproque, le bac ; puis, en SM, Rolle, les accroissements finis et leur inégalité.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Elle reprend la feuille de
 * style commune des pilotes (habillage Grille) et n'y ajoute que ses contrôles.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./reciproque.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ReciproquePilote } from "@/components/pilote/ReciproquePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/reciproque" },
  title: "Fonction réciproque, Rolle et accroissements finis — la leçon",
  description:
    "Du réservoir cubique à la pente de la réciproque : intervalle image, symétrie par rapport à y = x, dérivée de f⁻¹, deux extraits du bac ; en SM, Rolle et les accroissements finis.",
};

export default function PiloteReciproquePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ReciproquePilote premiere={premiereEtape("reciproque")} />
      </main>
    </div>
  );
}
