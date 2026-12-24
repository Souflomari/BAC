/**
 * /pilote/produit-vectoriel/exercices — les exercices générés de la leçon « Le produit vectoriel ».
 * Les nombres sont tirés dans le navigateur ; la page serveur ne fournit que le squelette et le
 * libellé officiel des capacités visées.
 */

import type { Metadata } from "next";
import "../../exercices.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { ExercicesPilote } from "@/components/pilote/ExercicesPilote";
import { CATALOGUE } from "@/components/pilote/exercices/catalogue";
import { libellesLisibles } from "@/lib/referentiel-libelles";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/produit-vectoriel/exercices" },
  title: "Le produit vectoriel — exercices",
  description: "Des exercices générés sur le produit vectoriel : composantes, points alignés, plan passant par trois points, aire d'un triangle, distance d'un point à une droite.",
};

export default function ExercicesProduitVectorielPage() {
  const ids = new Set<string>(
    (CATALOGUE as Record<string, { capacites: string[] }[]>)["produit-vectoriel"].flatMap((e) => e.capacites),
  );
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <div id="main-content" tabIndex={-1} className="flex-1">
        <ExercicesPilote
          nom="produit-vectoriel"
          matiere="Maths · 2ᵉ Bac"
          titre="Le produit vectoriel"
          libelles={libellesLisibles(ids)}
          lecon="/pilote/produit-vectoriel"
        />
      </div>
    </div>
  );
}
