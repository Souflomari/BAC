/**
 * Page matière — /matieres/[subject] (rapport 04 : G-04-008, G-04-014, ADR 0045).
 *
 * Catalogue des unités et chapitres d'une matière :
 *   - en-tête sobre, avec la description et la couverture de la filière choisie (`ResumeMatiere`) ;
 *   - liste des unités et chapitres (`ChapterList`) : un seul bouton par chapitre (ADR 0055), la leçon
 *     interactive quand elle existe, le cours écrit sinon.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listNotions } from "@/lib/content";

import { getSubject, SUBJECTS, type SubjectId } from "@/lib/curriculum";
import { subjectLabel } from "@/lib/subjects";
import { unitesDeLaMatiere } from "@/lib/vue-matiere";
import { PageShell } from "@/components/ui/PageShell";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ChapterList } from "@/components/curriculum/ChapterList";
import { ResumeMatiere } from "@/components/curriculum/ResumeMatiere";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";

// Toutes les valeurs valides sont connues au build (`generateStaticParams`) ;
// une adresse inconnue reçoit la page « introuvable » prérendue.
export const dynamicParams = false;

export function generateStaticParams() {
  return (Object.keys(SUBJECTS) as SubjectId[]).map((subject) => ({ subject }));
}

export async function generateMetadata(props: { params: Promise<{ subject: string }> }): Promise<Metadata> {
  const params = await props.params;
  const s = getSubject(params.subject);
  if (!s) return { title: "Matière introuvable" };
  return {
    title: s.label,
    description: `${s.label} (2ᵉ Bac sciences, Maroc) : ${s.blurb}`,
    alternates: { canonical: `/matieres/${params.subject}` },
  };
}

export default async function SubjectPage(props: { params: Promise<{ subject: string }> }) {
  const params = await props.params;
  const subject = getSubject(params.subject);
  if (!subject) notFound();

  const construits = listNotions().filter((n) => n.subject === subject.id).map((n) => n.slug);
  // Le resserrement par filière se fait côté client dans `ChapterList`.
  const units = unitesDeLaMatiere(subject);

  return (
    <PageShell epreuves={manifesteEpreuves()} notions={manifestePourHeader()} width="page">
      <header className="mb-8 bp-medium:mb-10">
        <Breadcrumb segments={[{ label: "Accueil", href: "/" }, { label: "Matières", href: "/matieres" }, { label: subjectLabel(subject.id) }]} />
        <div className="max-w-lead">
          {/* `min-w-0 break-words` : « Physique-Chimie » à 200 % de texte
              (SC 1.4.4) doit pouvoir se couper plutôt que déborder. */}
          <h1 className="min-w-0 break-words font-display text-h1 bp-medium:text-display font-bold text-primary">
            {subjectLabel(subject.id)}
          </h1>
        </div>
        <ResumeMatiere subject={subject.id} construits={construits} />
        <div aria-hidden="true" className="mt-6 h-0.5 bg-accent" />
      </header>

      <ChapterList subject={subject.id} units={units} />
    </PageShell>
  );
}
