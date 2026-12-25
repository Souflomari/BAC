/**
 * /pilote/atome : la leçon pilote de physique « L’atome et la mécanique de Newton » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./atome.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { AtomePilote } from "@/components/pilote/AtomePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/atome" },
  title: "L’atome et la mécanique de Newton : la leçon",
  description:
    "Force électrostatique, limite de la mécanique de Newton, niveaux d’énergie, photon, relation ΔE = h·ν, spectre de raies, et sujets du bac.",
};

export default function PiloteAtomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <AtomePilote premiere={premiereEtape("atome")} />
      </main>
    </div>
  );
}
