/**
 * /pilote/tvi — la leçon pilote « Le théorème des valeurs intermédiaires », seconde partie du chapitre
 * « limites et continuité » (format v3) : la continuité sur un intervalle, le théorème, l'unicité par la
 * stricte monotonie, l'image d'un intervalle, le signe et l'encadrement d'une solution, la dichotomie (SM).
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles. Non liée depuis l'accueil
 * tant que le propriétaire n'a pas décidé.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./tvi.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { TviPilote } from "@/components/pilote/TviPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/tvi" },
  title: "Le théorème des valeurs intermédiaires — la leçon",
  description:
    "De l’énigme du randonneur à l’encadrement d’une solution : la continuité sur un intervalle, le théorème des valeurs intermédiaires, l’unicité, l’image d’un intervalle, et deux extraits du bac.",
};

export default function PiloteTviPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <TviPilote premiere={premiereEtape("tvi")} />
      </main>
    </div>
  );
}
