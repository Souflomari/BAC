/**
 * /pilote/complexes-4 — la leçon pilote « Nombres complexes : compléments SM » (format v3),
 * suite de /pilote/complexes-3, réservée aux filières SM.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles. Non liée depuis l'accueil
 * tant que le propriétaire n'a pas décidé.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./complexes-4.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { Complexes4Pilote } from "@/components/pilote/Complexes4Pilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/complexes-4" },
  title: "Nombres complexes : compléments SM — la leçon",
  description:
    "Les solutions de zⁿ = a, cos 3x développé, l'angle moitié et les formules de transformation, la composée de deux rotations, l'angle droit et la cocyclicité de quatre points, avec deux exercices du bac SM.",
};

export default function PiloteComplexes4Page() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Complexes4Pilote premiere={premiereEtape("complexes-4")} />
      </main>
    </div>
  );
}
