/**
 * /pilote/rlc-force : la leçon pilote de physique « Le circuit RLC série : le régime sinusoïdal forcé » (format v3),
 * quatrième chapitre du sous-domaine Électricité, suite directe de /pilote/rlc-libre. Filières SM-A et SM-B seulement.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes et n'y ajoute que ses contrôles. Non liée depuis l'accueil : elle n'est pas montrée
 * aux élèves tant que le plan n'est pas relu (voir docs/refonte/specs/rlc-force.md §9.3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./rlc-force.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { RlcForcePilote } from "@/components/pilote/RlcForcePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/rlc-force" },
  title: "Le circuit RLC série en régime forcé : la leçon",
  description:
    "Pourquoi un circuit branché sur un GBF oscille au rythme du GBF et répond le plus fort à sa fréquence propre : valeurs efficaces, déphasage, impédance, résonance d’intensité, bande passante, facteur de qualité, puissance, puis un exercice type bac.",
};

export default function PiloteRlcForcePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <RlcForcePilote premiere={premiereEtape("rlc-force")} />
      </main>
    </div>
  );
}
