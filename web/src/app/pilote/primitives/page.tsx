/**
 * /pilote/primitives — la leçon pilote « Primitives et calcul intégral », première leçon du chapitre « calcul
 * intégral » (format v3) : l'énigme d'Archimède, l'aire qui grandit, les primitives et leurs formules,
 * l'intégrale F(b) − F(a), les propriétés, les aires, deux extraits du bac, puis x^r et arctan (SM).
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles. Non liée depuis l'accueil
 * tant que le propriétaire n'a pas décidé.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./primitives.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { PrimitivesPilote } from "@/components/pilote/PrimitivesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/primitives" },
  title: "Primitives et calcul intégral — la leçon",
  description:
    "De l’énigme d’Archimède à l’aire entre deux courbes : les primitives, leurs formules, l’intégrale F(b) − F(a), les propriétés, et deux extraits du bac.",
};

export default function PilotePrimitivesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <PrimitivesPilote premiere={premiereEtape("primitives")} />
      </main>
    </div>
  );
}
