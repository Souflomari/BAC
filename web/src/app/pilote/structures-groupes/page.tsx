/**
 * /pilote/structures-groupes — la leçon « Lois et groupes » (format v3), réservée aux filières SM.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes (habillage Grille) et n'y ajoute que ses contrôles. Non liée depuis l'accueil
 * tant que le propriétaire n'a pas décidé.
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./structures-groupes.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { StructuresGroupesPilote } from "@/components/pilote/StructuresGroupesPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/structures-groupes" },
  title: "Lois et groupes — la leçon",
  description:
    "La loi interne, le neutre, le symétrique, le groupe, le sous-groupe et l’homomorphisme, avec les preuves ligne par ligne et un exercice du bac Sciences Mathématiques à rédiger.",
};

export default function PiloteStructuresGroupesPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <StructuresGroupesPilote premiere={premiereEtape("structures-groupes")} />
      </main>
    </div>
  );
}
