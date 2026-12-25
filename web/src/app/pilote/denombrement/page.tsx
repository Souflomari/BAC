/**
 * /pilote/denombrement — la leçon pilote de maths « Compter un tirage » (format v3, toutes les filières) : le
 * dénombrement et la probabilité par comptage, première des quatre leçons de probabilités.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./denombrement.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { DenombrementPilote } from "@/components/pilote/DenombrementPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/denombrement" },
  title: "Dénombrement et probabilités : la leçon",
  description:
    "Compter les tirages d’une urne, avec ou sans remise, puis simultanés : arrangements, combinaisons, réunion, contraire, sur des sujets réels du bac.",
};

export default function PiloteDenombrementPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <DenombrementPilote premiere={premiereEtape("denombrement")} />
      </main>
    </div>
  );
}
