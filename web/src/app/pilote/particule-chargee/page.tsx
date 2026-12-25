/**
 * /pilote/particule-chargee : la leçon pilote de physique « La particule chargée dans un champ uniforme » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./particule-chargee.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ParticuleChargeePilote } from "@/components/pilote/ParticuleChargeePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/particule-chargee" },
  title: "Particule chargée : la leçon",
  description:
    "Entre deux plaques ou dans un champ magnétique : force de Lorentz, trajectoire, rayon du cercle, déflexion sur un écran, et sujets du bac.",
};

export default function PiloteParticuleChargeePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ParticuleChargeePilote premiere={premiereEtape("particule-chargee")} />
      </main>
    </div>
  );
}
