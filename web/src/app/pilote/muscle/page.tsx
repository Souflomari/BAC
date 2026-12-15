/**
 * /pilote/muscle : la leçon pilote SVT « Le muscle strié squelettique : contraction et régénération de l’ATP »
 * (format v3), suite de la leçon sur la respiration et la fermentation.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes et n'y ajoute que ses contrôles. Non liée depuis l'accueil : la leçon n'est montrée
 * aux élèves qu'après la relecture du plan (docs/refonte/specs/muscle.md, §9 « à vérifier »).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./muscle.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { MusclePilote } from "@/components/pilote/MusclePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/muscle" },
  title: "Le muscle strié squelettique : contraction et régénération de l’ATP : la leçon",
  description:
    "Le myogramme, la fibre et le sarcomère, le glissement des filaments, le cycle de la tête de myosine, la régénération de l’ATP et le type d’effort, les deux types de fibres ; puis des questions dans la forme du bac.",
};

export default function PiloteMusclePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <MusclePilote />
      </main>
    </div>
  );
}
