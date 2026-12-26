/**
 * /pilote/ressort-incline : la leçon pilote de physique « Le ressort vertical ou incliné » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./ressort-incline.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { RessortInclinePilote } from "@/components/pilote/RessortInclinePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/ressort-incline" },
  title: "Ressort vertical ou incliné : la leçon",
  description:
    "Allongement à l’équilibre, équation différentielle, période, ressort en haut ou en bas d’une pente, énergies potentielles élastique et de pesanteur, et sujets du bac.",
};

export default function PiloteRessortInclinePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <RessortInclinePilote premiere={premiereEtape("ressort-incline")} />
      </main>
    </div>
  );
}
