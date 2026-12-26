/**
 * /pilote/biometrie : la leçon pilote SVT « La biométrie : étude quantitative de la variation » (format v3),
 * filière SM-A.
 *
 * Plein écran sous l'en-tête : la scène prend la largeur, le script se lit à droite. Pas de pied
 * de page : la leçon occupe la hauteur de la fenêtre. Elle reprend la feuille de style commune
 * des pilotes et n'y ajoute que ses contrôles. Non liée depuis l'accueil : la leçon n'est montrée
 * aux élèves qu'après la relecture du plan (docs/refonte/specs/biometrie.md, §9.3 « ce qui n'est pas vérifié »).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./biometrie.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { BiometriePilote } from "@/components/pilote/BiometriePilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/biometrie" },
  title: "La biométrie : variation continue et discontinue, moyenne, écart-type, sélection : la leçon",
  description:
    "Décrire un lot par sa moyenne et son écart-type, représenter une variation par un polygone de fréquences, distinguer population homogène et hétérogène, juger une sélection ; puis deux exemples dans le style du bac (données inventées).",
};

export default function PiloteBiometriePage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <BiometriePilote premiere={premiereEtape("biometrie")} />
      </main>
    </div>
  );
}
