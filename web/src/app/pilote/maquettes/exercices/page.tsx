/**
 * /pilote/maquettes/exercices — maquette : l'exercice se fait SUR le document.
 * Une figure collante (courbe, schéma, écran d'oscilloscope) que l'élève lit, trace et branche ;
 * les questions défilent à côté ; la correction se dessine sur la figure. Isolée : aucune leçon,
 * aucun noyau, aucun exercice existant n'est modifié. Bibliothèque : components/pilote/exercices-document.
 */

import type { Metadata } from "next";
import Link from "next/link";
import "../maquettes.css";
import "@/components/pilote/exercices-document/exercices-document.css";
import { PageShell } from "@/components/ui/PageShell";
import { MaquetteExercices } from "@/components/pilote/maquettes/exercices/MaquetteExercices";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";

export const metadata: Metadata = {
  title: "Maquette : l’exercice sur le document (dipôle RC, suites)",
  description:
    "Des exercices où l’élève lit, trace et branche directement sur la figure : dipôle RC (courbe de charge, oscilloscope, type bac) et suites récurrentes (escalier, type bac).",
  alternates: { canonical: "/pilote/maquettes/exercices" },
  robots: { index: false, follow: false },
};

export default function PiloteMaquettesExercicesPage() {
  return (
    <PageShell epreuves={manifesteEpreuves()} notions={manifestePourHeader()} width="page">
      <header className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-subtle pb-3">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <Link href="/pilote/maquettes" className="text-body-sm text-secondary hover:text-primary focus-ring">
            Maquettes
          </Link>
          <span aria-hidden="true" className="text-tertiary">
            /
          </span>
          <h1 className="font-display text-h2 font-bold text-primary">L’exercice se fait sur le document</h1>
        </div>
        <p className="text-caption text-secondary">Dipôle RC et suites · la figure reste sous tes yeux, la correction s’y dessine</p>
      </header>

      <MaquetteExercices />
    </PageShell>
  );
}
