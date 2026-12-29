/**
 * /pilote/immunite-reponse — la leçon pilote SVT « La molécule jamais vue » (format v3, filière SVT) : la
 * réponse immunitaire spécifique.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./immunite-reponse.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ImmuniteReponsePilote } from "@/components/pilote/ImmuniteReponsePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/immunite-reponse" },
  title: "La réponse immunitaire spécifique : la leçon",
  description:
    "Comment le corps répond à une molécule jamais vue : lymphocytes B et T, anticorps, coopération, interleukines, mémoire immunitaire, et les réponses attendues au bac SVT, sur des sujets réels.",
};

export default function PiloteImmuniteReponsePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ImmuniteReponsePilote premiere={premiereEtape("immunite-reponse")} />
      </main>
    </div>
  );
}
