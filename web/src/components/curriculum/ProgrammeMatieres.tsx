"use client";

/**
 * ProgrammeMatieres — /matieres : tout le programme sur une page, matière par matière, un lien par chapitre.
 *
 * Venu de l'accueil (l'ancien `ProgrammeMap`, ADR 0055). Un chapitre mène à sa leçon interactive quand elle existe, à son
 * cours écrit sinon ; `data-chapitre` dit quel chapitre du cadre chaque ligne représente, dans l'ordre du programme.
 * Avant l'hydratation, `chapitres.css` applique déjà la filière choisie. Aucune progression, aucun pourcentage.
 */
import "./chapitres.css";
import { Link } from "@/components/ui/Lien";
import { chapterInFiliere, getFiliere, PAS_ENCORE_COUVERT, type FiliereId, type SubjectId } from "@/lib/curriculum";
import { frenchTypography as fr } from "@/lib/frenchTypography";
import { notionHref, subjectHref, subjectLabel } from "@/lib/subjects";
import { useFiliere } from "@/lib/useFiliere";
import type { PiloteView, UnitView } from "./ChapterList";

export type MatiereView = { id: SubjectId; units: UnitView[]; filieres: FiliereId[] };

const LIGNE = "group flex min-h-touch w-full min-w-0 items-center justify-between gap-3 py-2 text-body text-primary state-layer focus-ring";

function LigneLecon({ p }: { p: PiloteView }) {
  return (
    <li data-filieres={p.filieres?.join(" ")} className="border-b border-subtle">
      <Link href={p.href} data-entree="" className={LIGNE}>
        <span className="min-w-0 break-words group-hover:underline underline-offset-4">{fr(p.titre)}</span>
      </Link>
    </li>
  );
}

export function ProgrammeMatieres({ matieres }: { matieres: MatiereView[] }) {
  const { filiere, mounted } = useFiliere();
  const active = mounted ? filiere : null;
  const f = getFiliere(active);
  const vues = matieres
    .filter((m) => !active || m.filieres.includes(active))
    .map((m) => {
      const dans = <T extends { filieres?: FiliereId[] }>(xs: T[] = []) => xs.filter((x) => chapterInFiliere(x, active));
      const units = m.units
        .map((u) => ({ title: u.title, avant: dans(u.pilotes), chapters: dans(u.chapters).map((c) => ({ ...c, pilotes: dans(c.pilotes) })), apres: dans(u.pilotesApres) }))
        .filter((u) => u.avant.length + u.chapters.length + u.apres.length > 0);
      const chapitres = units.flatMap((u) => u.chapters);
      return { id: m.id, filieres: m.filieres, units, total: chapitres.length, dispo: chapitres.filter((c) => c.available).length, coef: f?.subjects.find((s) => s.id === m.id)?.coefficient };
    });
  const compte = (v: (typeof vues)[number]) => (v.dispo === v.total ? `${v.total} chapitres` : `${v.dispo}/${v.total} chapitres`);

  return (
    <>
      <nav aria-label="Aller à une matière" className="mt-6">
        <ul role="list" className="grid grid-cols-1 border-t-2 border-accent bp-medium:grid-cols-2 bp-medium:gap-x-10 bp-large:grid-cols-4">
          {vues.map((v) => (
            <li key={v.id} data-filieres={v.filieres.join(" ")} className="min-w-0 border-b border-subtle">
              <a href={`#${v.id}`} className={LIGNE}>
                <span className="min-w-0 break-words font-semibold">{subjectLabel(v.id)}</span>
                <span aria-hidden="true" className="shrink-0 text-secondary">↓</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {vues.map((v) => (
        <section key={v.id} id={v.id} aria-label={subjectLabel(v.id)} data-programme-matiere={v.id} data-filieres={v.filieres.join(" ")} className="scroll-mt-20 pt-12">
          <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1 border-b-2 border-accent pb-3">
            <h2 className="min-w-0 break-words font-display text-h2 font-bold">
              <Link href={subjectHref(v.id)} className="text-primary underline-offset-4 hover:underline focus-ring">
                {subjectLabel(v.id)}
              </Link>
            </h2>
            <p className={`text-body-sm text-secondary${mounted ? "" : " compte-a-verifier"}`}>
              <span data-couverture={`${v.dispo}/${v.total}`} className="tnum whitespace-nowrap">{compte(v)}</span>
              {v.coef != null && <span className="tnum whitespace-nowrap"> · coefficient {v.coef}</span>}
            </p>
          </header>
          {active && PAS_ENCORE_COUVERT[v.id]?.[active] && <p className="mt-3 text-body-sm text-secondary">{fr(PAS_ENCORE_COUVERT[v.id]![active]!)}</p>}
          <div className="bp-expanded:columns-2 bp-expanded:gap-12 bp-large:columns-3">
            {v.units.map((u) => (
              <section key={u.title} aria-label={u.title} className="min-w-0 break-inside-avoid pt-6">
                <h3 className="border-b border-soft pb-2 text-body-sm font-semibold text-secondary">{fr(u.title.replace(" — ", " : "))}</h3>
                <ul role="list">
                  {u.avant.map((p) => <LigneLecon key={p.href} p={p} />)}
                  {u.chapters.map((c) => {
                    const lecon = c.pilotes?.[0];
                    return (
                      <li key={c.slug} data-filieres={c.filieres?.join(" ")} className="border-b border-subtle">
                        {lecon || c.available ? (
                          <Link href={lecon?.href ?? notionHref(v.id, c.slug)} data-entree="" data-mastery-token="" data-chapitre={`${v.id}/${c.slug}`} className={LIGNE}>
                            <span className="min-w-0 break-words group-hover:underline underline-offset-4">{c.title}</span>
                            {!lecon && <span className="shrink-0 text-caption text-secondary">cours écrit</span>}
                          </Link>
                        ) : (
                          <span className="flex min-h-touch items-center justify-between gap-3 py-2 text-body text-secondary">
                            {c.title} <span className="shrink-0 text-caption">à venir</span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                  {u.apres.map((p) => <LigneLecon key={p.href} p={p} />)}
                </ul>
              </section>
            ))}
          </div>
        </section>
      ))}
    </>
  );
}
