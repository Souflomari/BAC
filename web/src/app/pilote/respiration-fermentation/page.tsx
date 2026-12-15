/**
 * /pilote/respiration-fermentation : la leçon pilote SVT « Respiration cellulaire et fermentation » (format v3),
 * filières SVT et PC (mêmes capacités).
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes et n'y ajoute que ses contrôles. Non liée depuis l'accueil : la leçon n'est montrée
 * aux élèves qu'après la relecture du plan (docs/refonte/specs/respiration-fermentation.md, §9 « à vérifier » : la partie 10, le rendement, attend la valeur de 2 860 kJ).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./respiration-fermentation.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { RespirationFermentationPilote } from "@/components/pilote/RespirationFermentationPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/respiration-fermentation" },
  title: "Respiration cellulaire et fermentation : la leçon",
  description:
    "Pourquoi la levure se multiplie avec de l’air : la glycolyse, la mitochondrie, la chaîne respiratoire et le gradient de protons, la fermentation, le bilan en ATP ; puis deux exercices du bac.",
};

export default function PiloteRespirationFermentationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <RespirationFermentationPilote />
      </main>
    </div>
  );
}
