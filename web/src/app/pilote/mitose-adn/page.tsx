/**
 * /pilote/mitose-adn — la leçon pilote SVT « L’information génétique : mitose, ADN, réplication » (format v3),
 * précède /pilote/expression-genetique et /pilote/meiose.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes et n'y ajoute que ses contrôles. Non liée depuis l'accueil : la leçon n'est pas
 * montrée aux élèves tant qu'un vrai sujet de SVT n'a pas remplacé le premier exemple du bac
 * (plan, §9.2).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./mitose-adn.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { MitoseAdnPilote } from "@/components/pilote/MitoseAdnPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/mitose-adn" },
  title: "L’information génétique : mitose, ADN, réplication : la leçon",
  description:
    "Comment une cellule se divise sans rien perdre : les phases de la mitose, la quantité d’ADN au fil du cycle, la nature de l’ADN (Griffith, Avery, Hershey et Chase), sa réplication semi-conservative (Meselson et Stahl), puis un exercice type du bac.",
};

export default function PiloteMitoseAdnPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <MitoseAdnPilote premiere={premiereEtape("mitose-adn")} />
      </main>
    </div>
  );
}
