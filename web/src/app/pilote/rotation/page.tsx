/**
 * /pilote/rotation : la leçon pilote de physique « La rotation autour d’un axe fixe » (format v3).
 */

import type { Metadata } from "next";
import "../logarithme/pilote.css";
import "./rotation.css";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { LienEvitement } from "@/components/ui/LienEvitement";
import { RotationPilote } from "@/components/pilote/RotationPilote";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { premiereEtape } from "@/lib/premiere-etape";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  alternates: { canonical: "/pilote/rotation" },
  title: "Rotation autour d’un axe : la leçon",
  description:
    "Abscisse et accélération angulaires, moment d’une force, moment d’inertie, relation fondamentale de la dynamique, charge et poulie, et sujets du bac.",
};

export default function PiloteRotationPage() {
  return (
    <div className="flex min-h-screen flex-col bg-surface-base">
      <LienEvitement />
      <SiteHeader
        container={cn("w-full mx-auto px-gutter", "max-w-page")}
        notions={manifestePourHeader()}
        epreuves={manifesteEpreuves()}
      />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <RotationPilote premiere={premiereEtape("rotation")} />
      </main>
    </div>
  );
}
