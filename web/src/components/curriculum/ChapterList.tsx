/**
 * ChapterList — unités et chapitres d'une matière (rapport 04 : G-04-002,
 * G-04-004, G-04-014).
 *
 * Un seul bouton par chapitre (ADR 0055) : la leçon interactive quand elle existe, le cours écrit sinon. Le cours d'un
 * chapitre qui a sa leçon reste là, en « Relire le cours », discret. Les chapitres non publiés disent « À venir ».
 *
 * Resserrement par filière : avant l'hydratation, `chapitres.css` cache ce que la filière choisie n'étudie pas
 * (`data-filiere` sur <html>, posé avant la peinture) ; ensuite `useFiliere` retire ces lignes de la page. Rien ne
 * s'affiche pour disparaître. Sans filière choisie, tout est affiché.
 */

"use client";

import { Link } from "@/components/ui/Lien";
import { notionHref } from "@/lib/subjects";
import { chapterInFiliere, type FiliereId } from "@/lib/curriculum";
import { useFiliere } from "@/lib/useFiliere";
import { frenchTypography as fr } from "@/lib/frenchTypography";
import "./chapitres.css";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface PiloteView {
  href: string;
  titre: string;
  /** Absent = commun à toutes les filières. */
  filieres?: FiliereId[];
}

export interface ChapterView {
  slug: string;
  title: string;
  available: boolean;
  minutes?: number;
  /** Absent = commun à toutes les filières. */
  filieres?: FiliereId[];
  /** Les leçons interactives de ce chapitre, dans l'ordre d'étude (`lib/pilotes.ts`). */
  pilotes?: PiloteView[];
}

export interface UnitView {
  title: string;
  /** Les leçons interactives dont le chapitre n'existe pas encore dans le programme de l'application. */
  pilotes?: PiloteView[];
  /** Les mêmes, quand elles s'étudient après les chapitres de l'unité. */
  pilotesApres?: PiloteView[];
  chapters: ChapterView[];
}

const PRINCIPAL =
  "inline-flex min-h-touch max-w-full items-center gap-2 border-2 border-accent px-4 py-1.5 text-body-sm font-semibold text-primary state-layer focus-ring";
const DISCRET =
  "inline-flex min-h-touch items-center text-body-sm text-secondary underline decoration-border-soft underline-offset-4 hover:text-primary focus-ring";

/** Le numéro vient d'un compteur CSS (`.compte-chapitres`) : il reste juste quand la filière cache des lignes. */
function Rang({ children, filieres, attribut }: { children: ReactNode; filieres?: FiliereId[]; attribut?: string }) {
  return (
    <li data-filieres={filieres?.join(" ")} data-chapitre={attribut} className="chapitre flex items-baseline gap-3 py-4 bp-medium:gap-4">
      <span aria-hidden="true" className="chapitre-numero w-8 flex-shrink-0 font-display wdth-62 text-h3 font-bold leading-none tnum text-primary bp-medium:w-10" />
      <div className="min-w-0 flex-1">{children}</div>
    </li>
  );
}

/** Une leçon sans chapitre écrit : le même rang, le même bouton. */
function RangLecon({ p }: { p: PiloteView }) {
  return (
    <Rang filieres={p.filieres}>
      <h3 className="text-body-lg font-medium leading-snug text-primary">{fr(p.titre)}</h3>
      <div className="mt-2">
        <Link href={p.href} data-entree="" aria-label={fr(`Ouvrir la leçon : ${p.titre}`)} className={PRINCIPAL}>
          Ouvrir la leçon <span aria-hidden="true">→</span>
        </Link>
      </div>
    </Rang>
  );
}

/** Un chapitre, un bouton : la leçon interactive quand elle existe, le cours écrit sinon (ADR 0055). */
function RangChapitre({ subject, chapter }: { subject: string; chapter: ChapterView }) {
  const [premiere, ...suite] = chapter.pilotes ?? [];
  const cours = notionHref(subject, chapter.slug);
  return (
    <Rang filieres={chapter.filieres} attribut={`${subject}/${chapter.slug}`}>
      <h3 className={cn("text-body-lg font-medium leading-snug", chapter.available || premiere ? "text-primary" : "text-secondary")}>{chapter.title}</h3>
      {premiere ? (
        <>
          <div className="mt-2 flex flex-wrap items-center gap-x-5">
            <Link href={premiere.href} data-entree="" aria-label={fr(`Ouvrir la leçon : ${premiere.titre}`)} className={PRINCIPAL}>
              Ouvrir la leçon <span aria-hidden="true">→</span>
            </Link>
            {chapter.available && (
              <Link href={cours} aria-label={fr(`Relire le cours : ${chapter.title}`)} className={DISCRET}>
                Relire le cours
              </Link>
            )}
          </div>
          {suite.length > 0 && (
            <ul role="list" aria-label="Les leçons suivantes du chapitre" className="mt-1">
              {suite.map((p) => (
                <li key={p.href} data-filieres={p.filieres?.join(" ")}>
                  <Link href={p.href} className={DISCRET}>
                    {fr(`Puis : ${p.titre}`)}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : chapter.available ? (
        <div className="mt-2 flex flex-wrap items-center gap-x-5">
          <Link href={cours} data-entree="" aria-label={fr(`Lire le cours : ${chapter.title}`)} className={PRINCIPAL}>
            Lire le cours <span aria-hidden="true">→</span>
          </Link>
          {chapter.minutes != null && <span className="text-body-sm text-secondary">{chapter.minutes}&nbsp;min de lecture</span>}
        </div>
      ) : (
        <p className="mt-1 text-body-sm text-secondary">À venir</p>
      )}
    </Rang>
  );
}

export function ChapterList({ subject, units }: { subject: string; units: UnitView[] }) {
  const { filiere, mounted } = useFiliere();
  const activeFiliere = mounted ? filiere : null;
  const visibleUnits = units
    .map((u) => ({
      ...u,
      pilotes: u.pilotes?.filter((p) => chapterInFiliere(p, activeFiliere)),
      pilotesApres: u.pilotesApres?.filter((p) => chapterInFiliere(p, activeFiliere)),
      chapters: u.chapters
        .filter((c) => chapterInFiliere(c, activeFiliere))
        .map((c) => ({ ...c, pilotes: c.pilotes?.filter((p) => chapterInFiliere(p, activeFiliere)) })),
    }))
    .filter((u) => u.chapters.length + (u.pilotes?.length ?? 0) + (u.pilotesApres?.length ?? 0) > 0);

  if (visibleUnits.length === 0) {
    return (
      <div
        role="status"
        className="max-w-lead border-l-2 border-subtle py-1 pl-5"
      >
        <h2 className="font-display text-h3 font-bold text-primary">
          Programme à venir
        </h2>
        <p className="mt-2 text-body text-secondary">
          Les chapitres de cette matière ne sont pas encore disponibles.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link href="/" className="btn-primary focus-ring">
            Retour à l’accueil
          </Link>
          <Link
            href="/examens"
            className="inline-flex min-h-touch items-center text-body-sm font-semibold text-primary underline decoration-border-soft underline-offset-4 hover:text-signal focus-ring"
          >
            Voir les examens blancs
          </Link>
        </div>
      </div>
    );
  }

  // `columns` équilibre les hauteurs sur bureau ; `break-inside-avoid` garde
  // chaque chapitre entier. `min-w-0` empêche un titre long de déborder.
  return (
    <div className="compte-chapitres bp-large:columns-2 bp-large:gap-16">
      {visibleUnits.map((unit) => (
        <section key={unit.title} aria-label={unit.title} className="min-w-0 break-inside-avoid pb-8">
          <h2 className="border-b-2 border-text-secondary pb-2 text-caption font-semibold uppercase tracking-eyebrow text-primary">
            {unit.title}
          </h2>
          <ul role="list" className="divide-y divide-border-subtle">
            {unit.pilotes?.map((p) => <RangLecon key={p.href} p={p} />)}
            {unit.chapters.map((c) => <RangChapitre key={c.slug} subject={subject} chapter={c} />)}
            {unit.pilotesApres?.map((p) => <RangLecon key={p.href} p={p} />)}
          </ul>
        </section>
      ))}
    </div>
  );
}
