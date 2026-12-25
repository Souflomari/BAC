/**
 * /pilote/mouvement-plan : la leçon pilote de physique « Mouvement plan : le projectile » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./mouvement-plan.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { MouvementPlanPilote } from "@/components/pilote/MouvementPlanPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/mouvement-plan" },
  title: "Mouvement plan : la leçon",
  description:
    "Le poids ne change que la vitesse verticale. Chute libre, équations horaires, trajectoire, flèche et portée, lancer d’une hauteur, et sujets du bac.",
};

export default function PiloteMouvementPlanPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <MouvementPlanPilote premiere={premiereEtape("mouvement-plan")} />
      </main>
    </div>
  );
}
