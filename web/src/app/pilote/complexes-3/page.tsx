/**
 * /pilote/complexes-3 — la leçon pilote « Nombres complexes : Euler, linéarisation, ensembles de points » (format v3),
 * suite directe de /pilote/complexes-2.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles. Non liée depuis l'accueil
 * tant que le propriétaire n'a pas décidé.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./complexes-3.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { Complexes3Pilote } from "@/components/pilote/Complexes3Pilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/complexes-3" },
  title: "Nombres complexes : Euler, linéarisation, ensembles de points — la leçon",
  description:
    "Un nombre et son miroir : les formules d'Euler, la linéarisation de cos²x, sin²x et cos³x, la médiatrice et le cercle écrits avec des modules, et deux exercices du bac pour tirer cos(π/12) et tan(π/12).",
};

export default function PiloteComplexes3Page() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Complexes3Pilote premiere={premiereEtape("complexes-3")} />
      </main>
    </div>
  );
}
