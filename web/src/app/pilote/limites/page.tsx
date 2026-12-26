/**
 * /pilote/limites — la leçon pilote « Les limites », partie A du chapitre « limites et continuité »
 * (format v3) : ce que « tendre vers » veut dire, les règles, les quatre formes indéterminées et leur
 * levée, l'encadrement, la composée, la continuité en un point.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles. Non liée depuis l'accueil
 * tant que le propriétaire n'a pas décidé.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./limites.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { LimitesPilote } from "@/components/pilote/LimitesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/limites" },
  title: "Les limites — la leçon",
  description:
    "Ce que « tendre vers » veut dire : de l’énigme de la cuve à la continuité en un point, les règles, les quatre formes indéterminées, l’encadrement, et deux extraits du bac 2021.",
};

export default function PiloteLimitesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <LimitesPilote premiere={premiereEtape("limites")} />
      </main>
    </div>
  );
}
