/**
 * /pilote/complexes-2 — la leçon pilote « Nombres complexes, deuxième partie » : tourner et agrandir (format v3),
 * suite directe de /pilote/complexes.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles. Non liée depuis l'accueil
 * tant que le propriétaire n'a pas décidé.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./complexes-2.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { Complexes2Pilote } from "@/components/pilote/Complexes2Pilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/complexes-2" },
  title: "Nombres complexes : tourner et agrandir — la leçon",
  description:
    "Multiplier un complexe, c'est le tourner et l'agrandir : argument, forme trigonométrique et exponentielle, puissances, rotation et homothétie, angle et alignement par un quotient, et deux exercices du bac.",
};

export default function PiloteComplexes2Page() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <Complexes2Pilote premiere={premiereEtape("complexes-2")} />
      </main>
    </div>
  );
}
