/**
 * /pilote/rlc-libre : la leçon pilote de physique « Le circuit RLC série : oscillations libres » (format v3),
 * troisième chapitre du sous-domaine Électricité, suite directe de /pilote/dipole-rc et de /pilote/dipole-rl.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes et n'y ajoute que ses contrôles. Non liée depuis l'accueil : elle n'est pas montrée
 * aux élèves tant que les valeurs « à vérifier » de son fichier d'outils ne sont pas relues.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./rlc-libre.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { RlcLibrePilote } from "@/components/pilote/RlcLibrePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/rlc-libre" },
  title: "Le circuit RLC série : la leçon",
  description:
    "Pourquoi un condensateur qui se vide dans une bobine se recharge à l’envers : l’échange d’énergie, l’équation différentielle et la période propre, l’amortissement et les trois régimes, l’entretien, puis deux sujets du bac.",
};

export default function PiloteRlcLibrePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <RlcLibrePilote premiere={premiereEtape("rlc-libre")} />
      </main>
    </div>
  );
}
