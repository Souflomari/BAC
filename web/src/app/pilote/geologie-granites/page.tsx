/**
 * /pilote/geologie-granites — la leçon pilote SVT « Deux granites, deux histoires » (format v3, SVT et
 * Sciences Physiques) : le métamorphisme des collisions, l’anatexie et les granites.
 *
 * Plein écran sous l'en-tête, comme les autres pilotes : la feuille de style commune, et seulement les
 * contrôles propres à la leçon.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./geologie-granites.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { GeologieGranitesPilote } from "@/components/pilote/GeologieGranitesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/geologie-granites" },
  title: "Métamorphisme de collision et granites : la leçon",
  description:
    "Du schiste au gneiss, puis au granite : minéraux et domaines, trois types de métamorphisme, anatexie et migmatite, granite intrusif et auréole, et les réponses attendues au bac SVT et Sciences Physiques, sur des sujets réels.",
};

export default function PiloteGeologieGranitesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <GeologieGranitesPilote premiere={premiereEtape("geologie-granites")} />
      </main>
    </div>
  );
}
