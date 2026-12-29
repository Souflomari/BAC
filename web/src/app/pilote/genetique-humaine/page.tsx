/**
 * /pilote/genetique-humaine : la leçon pilote SVT « La génétique humaine : arbres généalogiques, hérédité liée
 * au sexe, caryotypes » (format v3), suite de /pilote/meiose et /pilote/transmission.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes et n'y ajoute que ses contrôles. Non liée depuis l'accueil : la leçon n'est montrée
 * aux élèves qu'après la relecture du plan (docs/refonte/specs/genetique-humaine.md, §9 « à vérifier »).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./genetique-humaine.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { GenetiqueHumainePilote } from "@/components/pilote/GenetiqueHumainePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/genetique-humaine" },
  title: "La génétique humaine : arbres généalogiques, hérédité liée au sexe, caryotypes : la leçon",
  description:
    "Lire un arbre généalogique : dominance, chromosome, risque pour un enfant ; l’hérédité liée à X ; le caryotype et les anomalies de nombre ; le diagnostic prénatal ; puis deux exercices du bac.",
};

export default function PiloteGenetiqueHumainePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <GenetiqueHumainePilote premiere={premiereEtape("genetique-humaine")} />
      </main>
    </div>
  );
}
