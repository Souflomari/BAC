/**
 * ResumeMatiere — ce que contient la matière, et combien de chapitres : pour la filière choisie, comme la liste
 * juste en dessous (`ChapterList`). Sans filière, toute la matière.
 */

"use client";

import { getSubject, unitsForFiliere, type SubjectId } from "@/lib/curriculum";
import { PILOTES_PROPOSES } from "@/lib/pilotes";
import { useFiliere } from "@/lib/useFiliere";

export function ResumeMatiere({ subject, construits }: { subject: SubjectId; construits: string[] }) {
  const { filiere, mounted } = useFiliere();
  const active = mounted ? filiere : null;
  const matiere = getSubject(subject);
  if (!matiere) return null;

  const unites = unitsForFiliere(matiere, active);
  const chapitres = unites.flatMap((u) => u.chapters);
  // une unité peut n'avoir que des leçons interactives (`unite`, lib/pilotes.ts) : la liste la montre, le compte aussi
  const deLecons = matiere.units.filter(
    (u) =>
      u.chapters.length === 0 &&
      PILOTES_PROPOSES.some((p) => p.matiere === matiere.id && p.unite === u.title && (!active || !p.filieres || p.filieres.includes(active))),
  ).length;
  const nbUnites = unites.filter((u) => u.chapters.length > 0).length + deLecons;
  const total = chapitres.length;
  const dispo = chapitres.filter((c) => construits.includes(c.slug)).length;
  const compte =
    total === 0
      ? "0 chapitre publié"
      : dispo === total
        ? `${total} chapitre${total > 1 ? "s" : ""}`
        : `${dispo}/${total} chapitres disponibles`;

  return (
    <>
      <div className="max-w-lead">
        <p className="mt-3 text-lead text-secondary">{(active && matiere.blurbFiliere?.[active]) || matiere.blurb}</p>
        <p className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-caption text-secondary">
          <span>2ᵉ Bac · Sciences</span>
          <span aria-hidden="true" className="text-tertiary">·</span>
          {/* L'attribut garde la fraction, et la police est GeistMono : dom-truth lit les deux. */}
          <span data-couverture={`${dispo}/${total}`} className="tnum whitespace-nowrap text-primary">
            {compte}
          </span>
          {total > 0 && (
            <>
              <span aria-hidden="true" className="text-tertiary">·</span>
              <span className="tnum whitespace-nowrap">
                {nbUnites} {nbUnites > 1 ? "unités" : "unité"}
              </span>
            </>
          )}
        </p>
      </div>
      {dispo < total && (
        <div
          className="mt-5 h-1 max-w-[420px] overflow-hidden bg-surface-container-lowest"
          role="img"
          aria-label={`${dispo} chapitres disponibles sur ${total}`}
        >
          <div className="h-full bg-accent" style={{ width: `${Math.round((dispo / total) * 100)}%` }} />
        </div>
      )}
    </>
  );
}
