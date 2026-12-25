/**
 * /pilote/derivation — la leçon pilote « Dérivation et étude de fonctions », partie A du chapitre
 * « dérivation et étude de fonctions » (leçon vitrine) : dérivabilité en un point et tangente, règles et
 * composée, variations et extremums, concavité et inflexion, optimisation, branches infinies.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./derivation.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { DerivationPilote } from "@/components/pilote/DerivationPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/derivation" },
  title: "Dérivation et étude de fonctions — la leçon",
  description:
    "À quel instant un sprinteur court-il le plus vite ? Du zoom sur une courbe à l’étude complète : tangente, règles de dérivation et composée, signe de f′, concavité, point d’inflexion, branches infinies, et deux extraits du bac.",
};

export default function PiloteDerivationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <DerivationPilote premiere={premiereEtape("derivation")} />
      </main>
    </div>
  );
}
