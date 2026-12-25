/**
 * /pilote/ln-fonction — la leçon pilote « La fonction logarithme népérien : étude et limites », seconde séance du
 * logarithme (format v3) : les limites en +∞ et en 0⁺, la tangente en 1 et ln x ≤ x − 1, ln(1 + x)/x, les croissances
 * comparées, la branche parabolique, (ln u)′, une étude complète, deux extraits du bac, le logarithme décimal.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles. Non liée depuis l'accueil
 * tant que le propriétaire n'a pas décidé.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./ln-fonction.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { LnFonctionPilote } from "@/components/pilote/LnFonctionPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/ln-fonction" },
  title: "La fonction logarithme népérien : étude et limites — la leçon",
  description:
    "De l’énigme de la feuille à l’étude complète d’une fonction avec ln : les limites, la tangente en 1, les croissances comparées, la dérivée de ln u, deux extraits du bac et le logarithme décimal.",
};

export default function PiloteLnFonctionPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <LnFonctionPilote premiere={premiereEtape("ln-fonction")} />
      </main>
    </div>
  );
}
