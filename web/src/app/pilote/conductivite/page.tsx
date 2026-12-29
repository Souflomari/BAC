/**
 * /pilote/conductivite : la leçon de chimie « La conductivité d’une solution » (format v3, PC, SM et SVT) :
 * σ = Σ λᵢ[Xᵢ], G = kσ, de σ à τ, au pH et à pK_A, une réaction suivie par G (PC et SM), puis quatre sujets du bac.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Elle reprend la feuille de
 * style commune des pilotes et n'y ajoute que ses contrôles.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./conductivite.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ConductivitePilote } from "@/components/pilote/ConductivitePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/conductivite" },
  title: "La conductivité d’une solution : la leçon",
  description:
    "Deux solutions, autant d’ions : laquelle conduit le mieux ? Écrire σ et G, passer de mol·L⁻¹ à mol·m⁻³, retrouver τ, le pH et pK_A, suivre une réaction, puis quatre sujets du bac.",
};

export default function PiloteConductivitePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ConductivitePilote premiere={premiereEtape("conductivite")} />
      </main>
    </div>
  );
}
