/**
 * /pilote/heredite-sexe : la leçon pilote SVT « Hérédité liée au sexe et codominance » (format v3), suite de
 * /pilote/heredite-sexe, avant /pilote/genetique-humaine.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied de page : la
 * leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune des pilotes et n'y ajoute que
 * ses contrôles. À faire confirmer par un enseignant : l'écriture R//B, [RB] de la codominance d'un autosome.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./heredite-sexe.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { HerediteSexePilote } from "@/components/pilote/HerediteSexePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/heredite-sexe" },
  title: "Hérédité liée au sexe et codominance : la leçon",
  description:
    "Les mouches de Morgan, les croisements réciproques, les bovins rouans : gène porté par X, allèles codominants, puis deux exercices du bac.",
};

export default function PiloteHerediteSexePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <HerediteSexePilote premiere={premiereEtape("heredite-sexe")} />
      </main>
    </div>
  );
}
