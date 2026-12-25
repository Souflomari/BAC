/**
 * /pilote/genetique-populations : la leçon pilote SVT « Génétique des populations : l'équilibre de Hardy-Weinberg »
 * (format v3), suite de /pilote/transmission et /pilote/genetique-humaine.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes et n'y ajoute que ses contrôles. Non liée depuis l'accueil : la leçon n'est montrée
 * aux élèves qu'après la relecture du plan (docs/refonte/specs/genetique-populations.md, §9 « à vérifier »).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./genetique-populations.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { GenetiquePopulationsPilote } from "@/components/pilote/GenetiquePopulationsPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/genetique-populations" },
  title: "Génétique des populations : l’équilibre de Hardy-Weinberg : la leçon",
  description:
    "Compter les allèles d’une population, écrire son échiquier avec p et q, voir que la fréquence d’un allèle ne bouge pas, tester l’équilibre, passer des malades aux porteurs ; puis deux exercices du bac.",
};

export default function PiloteGenetiquePopulationsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <GenetiquePopulationsPilote premiere={premiereEtape("genetique-populations")} />
      </main>
    </div>
  );
}
