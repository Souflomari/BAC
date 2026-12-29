/**
 * /pilote/lumiere : la leçon pilote de physique « Propagation d’une onde lumineuse » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./lumiere.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { LumierePilote } from "@/components/pilote/LumierePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/lumiere" },
  title: "Propagation d’une onde lumineuse : la leçon",
  description:
    "Un laser, une fente qu'on referme : la tache s'élargit. Diffraction de la lumière, θ = λ/a, longueur d'onde et fréquence, indice d'un milieu, prisme, et sujets du bac.",
};

export default function PiloteLumierePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <LumierePilote premiere={premiereEtape("lumiere")} />
      </main>
    </div>
  );
}
