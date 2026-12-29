/**
 * /pilote/lois-de-newton : la leçon pilote de physique « Les lois de Newton » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./lois-de-newton.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { LoisDeNewtonPilote } from "@/components/pilote/LoisDeNewtonPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/lois-de-newton" },
  title: "Les lois de Newton : la leçon",
  description:
    "Une force ne fait pas avancer : elle change la vitesse. Vecteurs vitesse et accélération, deuxième loi de Newton, troisième loi, plan horizontal et incliné, et sujets du bac.",
};

export default function PiloteLoisDeNewtonPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <LoisDeNewtonPilote premiere={premiereEtape("lois-de-newton")} />
      </main>
    </div>
  );
}
