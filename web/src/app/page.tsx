/**
 * Accueil (ADR 0055) : une seule chose à faire, tout de suite.
 *
 *   1. Première visite (aucun journal sur l'appareil) : une énigme à jouer (`EnigmeAccueil`), qui mène à une leçon.
 *      Visite suivante : « Continuer », puis « À revoir aujourd'hui » (`AccueilVisite`).
 *   2. Quatre chemins : les matières (/matieres porte désormais la liste des chapitres), les examens blancs,
 *      « Où j'en suis », la filière (`Chemins`).
 *
 * La page est statique et ne connaît pas l'élève : `accueil-avant-peinture.ts` choisit le bon début avant la première
 * peinture. Aucune progression fabriquée ; chaque nombre vient des données du dépôt.
 */

import type { Metadata } from "next";
import { listNotions } from "@/lib/content";
import { PageShell } from "@/components/ui/PageShell";
import { AccueilVisite } from "@/components/dashboard/AccueilVisite";
import { EnigmeAccueil } from "@/components/dashboard/EnigmeAccueil";
import { Chemins } from "@/components/dashboard/Chemins";
import { TITRES_LECONS } from "@/app/ou-j-en-suis/titres";
import { scriptVisite } from "@/lib/accueil-avant-peinture";
import { frenchTypography } from "@/lib/frenchTypography";
import { PILOTES_PROPOSES } from "@/lib/pilotes";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";

export const metadata: Metadata = {
  title: { absolute: "Préparer le bac sciences au Maroc : cours, exercices, annales" },
  alternates: { canonical: "/" },
};

const TITRES = Object.fromEntries(Object.entries(TITRES_LECONS).map(([k, v]) => [k, frenchTypography(v)]));

export default function HomePage() {
  const epreuves = manifesteEpreuves();
  return (
    <PageShell epreuves={epreuves} notions={manifestePourHeader()} width="page" className="pb-0 pt-0 bp-medium:pb-0 bp-medium:pt-0">
      <script dangerouslySetInnerHTML={{ __html: scriptVisite(TITRES) }} />
      <div className="bp-expanded:pt-10">
        <AccueilVisite enigme={<EnigmeAccueil />} />
      </div>
      <Chemins chapitres={listNotions().length} lecons={PILOTES_PROPOSES.length} epreuves={epreuves.length} />
    </PageShell>
  );
}
