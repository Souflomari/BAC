/**
 * /matieres — les matières et leurs chapitres (ADR 0055 : ils occupaient l'accueil).
 *
 * La filière en tête, puis les matières, repliées : chacune s'ouvre sur ses chapitres, dans l'ordre du cadre. En bas, les repères
 * de l'examen : semaines restantes, coefficients, sujet de maths.
 */
import type { Metadata } from "next";
import { ChoixFiliere } from "@/components/curriculum/ChoixFiliere";
import { ProgrammeMatieres } from "@/components/curriculum/ProgrammeMatieres";
import { ExamCountdown } from "@/components/dashboard/ExamCountdown";
import { NoteEnJeu } from "@/components/dashboard/NoteEnJeu";
import { SujetMaths } from "@/components/dashboard/SujetMaths";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PageShell } from "@/components/ui/PageShell";
import { semainesRestantes } from "@/lib/compte-a-rebours";
import { DEFAULT_SUBJECT_ORDER, FILIERES, SUBJECTS } from "@/lib/curriculum";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";
import { unitesDeLaMatiere } from "@/lib/vue-matiere";

export const metadata: Metadata = {
  title: "Les matières",
  description: "Tous les chapitres du 2ᵉ Bac sciences au Maroc, matière par matière : leçons interactives et cours écrits.",
  alternates: { canonical: "/matieres" },
};

export default function MatieresPage() {
  const matieres = DEFAULT_SUBJECT_ORDER.map((id) => ({
    id,
    units: unitesDeLaMatiere(SUBJECTS[id]),
    filieres: FILIERES.filter((f) => f.subjects.some((s) => s.id === id)).map((f) => f.id),
  }));
  return (
    <PageShell epreuves={manifesteEpreuves()} notions={manifestePourHeader()} width="page" className="py-6 bp-medium:py-10">
      <Breadcrumb segments={[{ label: "Accueil", href: "/" }, { label: "Matières" }]} />
      <h1 className="font-display text-h1 font-bold text-primary bp-medium:text-display">Les matières</h1>
      <div className="mt-5">
        <ChoixFiliere />
      </div>
      <ProgrammeMatieres matieres={matieres} />

      <div className="mt-16">
        <ExamCountdown initial={semainesRestantes(Date.now())} />
      </div>
      <div className="avec-filiere mt-10 grid grid-cols-1 gap-x-8 gap-y-12 bp-large:grid-cols-12">
        <NoteEnJeu className="bp-large:col-span-7" />
        <SujetMaths className="bp-large:col-span-5" />
      </div>
    </PageShell>
  );
}
