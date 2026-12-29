/**
 * /pilote/evolution-spontanee : la leçon pilote de chimie « Évolution spontanée d’un système chimique » (format v3),
 * troisième leçon de chimie (fiche C7), suite d’« État d’équilibre, acides et bases » : le critère d’évolution
 * spontanée (au cours du temps, Q_r tend vers K), sur des réactions acido-basiques et d’oxydoréduction, puis deux
 * sujets du bac (2012 et 2017, filière PC).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./evolution-spontanee.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { EvolutionSpontaneePilote } from "@/components/pilote/EvolutionSpontaneePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/evolution-spontanee" },
  title: "Évolution spontanée d’un système chimique : la leçon",
  description:
    "Une même réaction qui avance dans un sens ou dans l’autre selon le mélange : quotient de réaction Q_r, constante d’équilibre K, critère d’évolution spontanée, réactions acido-basiques et d’oxydoréduction, sujets du bac.",
};

export default function PiloteEvolutionSpontaneePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <EvolutionSpontaneePilote premiere={premiereEtape("evolution-spontanee")} />
      </main>
    </div>
  );
}
