/**
 * Page matière — /matieres/[subject] (rapport 04 : G-04-008, G-04-014, ADR 0045).
 *
 * Catalogue des unités et chapitres d'une matière :
 *   - en-tête sobre, avec la description et la couverture de la filière choisie (`ResumeMatiere`) ;
 *   - liste des unités et chapitres (`ChapterList`) : les leçons interactives
 *     d'abord (nombre d'exercices lu depuis `CATALOGUE`), le cours écrit ensuite.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listNotions } from "@/lib/content";
import { CATALOGUE } from "@/components/pilote/exercices/catalogue";

import { getSubject, SUBJECTS, type SubjectId } from "@/lib/curriculum";
import { subjectLabel } from "@/lib/subjects";
import { pilotesDeLUnite, pilotesDuChapitre, suitLesChapitres, type LeconPilote } from "@/lib/pilotes";
import { PageShell } from "@/components/ui/PageShell";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ChapterList, type UnitView } from "@/components/curriculum/ChapterList";
import { ResumeMatiere } from "@/components/curriculum/ResumeMatiere";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";

// Toutes les valeurs valides sont connues au build (`generateStaticParams`) ;
// une adresse inconnue reçoit la page « introuvable » prérendue.
export const dynamicParams = false;

const CATALOGUE_EXERCICES = CATALOGUE as Record<string, unknown[]>;

const vuePilote = (p: LeconPilote) => ({
  href: `/pilote/${p.cle}`,
  titre: p.titre,
  nbExercices: CATALOGUE_EXERCICES[p.cle]?.length ?? 0,
  filieres: p.filieres,
});

export function generateStaticParams() {
  return (Object.keys(SUBJECTS) as SubjectId[]).map((subject) => ({ subject }));
}

export function generateMetadata({ params }: { params: { subject: string } }): Metadata {
  const s = getSubject(params.subject);
  if (!s) return { title: "Matière introuvable" };
  return {
    title: s.label,
    description: `${s.label} (2ᵉ Bac sciences, Maroc) : ${s.blurb}`,
    alternates: { canonical: `/matieres/${params.subject}` },
  };
}

export default function SubjectPage({ params }: { params: { subject: string } }) {
  const subject = getSubject(params.subject);
  if (!subject) notFound();

  const notions = listNotions();
  const builtIds = new Set(notions.map((n) => n.id));
  const metaBySlug = new Map(
    notions
      .filter((n) => n.subject === subject.id)
      .map((n) => [n.slug, n])
  );

  // Chaque chapitre conserve sa restriction `filieres` ; le resserrement par
  // filière se fait côté client dans `ChapterList` (composant client).
  const deLUnite = (u: (typeof subject.units)[number], apres: boolean) =>
    pilotesDeLUnite(subject.id, u.title)
      .filter((p) => suitLesChapitres(p, u.chapters.map((c) => c.slug)) === apres)
      .map(vuePilote);
  const units: UnitView[] = subject.units.map((u) => ({
    title: u.title,
    pilotes: deLUnite(u, false),
    pilotesApres: deLUnite(u, true),
    chapters: u.chapters.map((c) => {
      const available = builtIds.has(`${subject.id}/${c.slug}`);
      const pilotes = pilotesDuChapitre(subject.id, c.slug).map(vuePilote);
      return {
        slug: c.slug,
        title: c.title,
        available,
        minutes: available ? metaBySlug.get(c.slug)?.readingMinutes : undefined,
        filieres: c.filieres,
        pilotes,
      };
    }),
  }));

  return (
    <PageShell epreuves={manifesteEpreuves()} notions={manifestePourHeader()} width="page">
      <header className="mb-8 bp-medium:mb-10">
        <Breadcrumb segments={[{ label: "Accueil", href: "/" }, { label: subjectLabel(subject.id) }]} />
        <div className="max-w-lead">
          {/* `min-w-0 break-words` : « Physique-Chimie » à 200 % de texte
              (SC 1.4.4) doit pouvoir se couper plutôt que déborder. */}
          <h1 className="min-w-0 break-words font-display text-h1 bp-medium:text-display font-bold text-primary">
            {subjectLabel(subject.id)}
          </h1>
        </div>
        <ResumeMatiere subject={subject.id} construits={[...metaBySlug.keys()]} />
        <div aria-hidden="true" className="mt-6 h-0.5 bg-accent" />
      </header>

      <ChapterList subject={subject.id} units={units} />
    </PageShell>
  );
}
