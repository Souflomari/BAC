/**
 * /pilote/cinetique : la leçon pilote de chimie « La cinétique chimique » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./cinetique.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { CinetiquePilote } from "@/components/pilote/CinetiquePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/cinetique" },
  title: "La cinétique chimique : la leçon",
  description:
    "Pourquoi la même goutte prend-elle de plus en plus de temps ? Transformations lentes et rapides, facteurs cinétiques, suivi temporel, avancement x(t), vitesse volumique de réaction, temps de demi-réaction et sujets du bac.",
};

export default function PiloteCinetiquePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <CinetiquePilote premiere={premiereEtape("cinetique")} />
      </main>
    </div>
  );
}
