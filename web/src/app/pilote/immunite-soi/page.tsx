/**
 * /pilote/immunite-soi — la leçon pilote SVT « Le rein du jumeau » (format v3, filière SVT) : le soi, le
 * non-soi et la première défense.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./immunite-soi.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ImmuniteSoiPilote } from "@/components/pilote/ImmuniteSoiPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/immunite-soi" },
  title: "Le soi, le non-soi et la première défense : la leçon",
  description:
    "Pourquoi le rein d’un inconnu est rejeté et celui d’un jumeau gardé : CMH, peptides, soi modifié, groupes ABO, inflammation, phagocytose, complément, et les réponses attendues au bac SVT, sur des sujets réels.",
};

export default function PiloteImmuniteSoiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <ImmuniteSoiPilote premiere={premiereEtape("immunite-soi")} />
      </main>
    </div>
  );
}
