/**
 * /pilote/plans-spheres — la leçon pilote « Plans et sphères » (format v3).
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./plans-spheres.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { PlansSpheresPilote } from "@/components/pilote/PlansSpheresPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/plans-spheres" },
  title: "Plans et sphères — la leçon",
  description:
    "Une orange coupée : quel est le rayon de la tranche ? Produit scalaire, vecteur normal, équation d'un plan, distance d'un point à un plan, sphère, et le cercle où un plan coupe une sphère, avec cinq sujets du bac.",
};

export default function PilotePlansSpheresPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <PlansSpheresPilote premiere={premiereEtape("plans-spheres")} />
      </main>
    </div>
  );
}
