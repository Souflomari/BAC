"use client";

/**
 * ProgrammeMatieres — /matieres : tout le programme sur une page : quatre matières repliées, un lien par chapitre dedans.
 *
 * Venu de l'accueil (l'ancien `ProgrammeMap`, ADR 0055). Un chapitre mène à sa leçon interactive quand elle existe, à son
 * cours écrit sinon ; `data-chapitre` dit quel chapitre du cadre chaque ligne représente, dans l'ordre du programme.
 * Avant l'hydratation, `chapitres.css` applique déjà la filière choisie. Aucune progression, aucun pourcentage.
 */
import "./chapitres.css";
import { useEffect, useState } from "react";
import { Link } from "@/components/ui/Lien";
import { chapterInFiliere, getFiliere, PAS_ENCORE_COUVERT, type FiliereId, type SubjectId } from "@/lib/curriculum";
import { frenchTypography as fr } from "@/lib/frenchTypography";
import { notionHref, subjectHref, subjectLabel } from "@/lib/subjects";
import { useFiliere } from "@/lib/useFiliere";
import type { PiloteView, UnitView } from "./ChapterList";

export type MatiereView = { id: SubjectId; units: UnitView[]; filieres: FiliereId[] };

const CLE_OUVERTES = "bac-matieres-ouvertes";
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
  // une matière ouverte le reste quand l'élève revient d'une leçon (le temps de l'onglet, jamais plus)
  const [ouvertes, setOuvertes] = useState<string[]>([]);
  useEffect(() => {
    try {
      setOuvertes((sessionStorage.getItem(CLE_OUVERTES) ?? "").split(" ").filter(Boolean));
    } catch {
      /* stockage refusé : tout est replié */
    }
  }, []);
  const noter = (id: string, ouvert: boolean) =>
    setOuvertes((o) => {
      if (o.includes(id) === ouvert) return o;
      const suite = ouvert ? [...o, id] : o.filter((x) => x !== id);
      try {
        sessionStorage.setItem(CLE_OUVERTES, suite.join(" "));
      } catch {
        /* idem */
      }
      return suite;
    });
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
    <div className="mt-6 border-t-2 border-accent">
      {vues.map((v) => (
        <details key={v.id} id={v.id} open={ouvertes.includes(v.id)} onToggle={(e) => noter(v.id, e.currentTarget.open)} data-programme-matiere={v.id} data-filieres={v.filieres.join(" ")} className="group/matiere scroll-mt-20 border-b border-soft">
          <summary className="flex min-h-touch cursor-pointer list-none items-center justify-between gap-4 py-5 state-layer focus-ring [&::-webkit-details-marker]:hidden">
            <span className="min-w-0">
              <h2 className="min-w-0 text-balance break-words font-display text-h2 font-bold text-primary">{subjectLabel(v.id)}</h2>
              <span className={`mt-1 block text-body-sm text-secondary${mounted ? "" : " compte-a-verifier"}`}>
                <span data-couverture={`${v.dispo}/${v.total}`} className="tnum whitespace-nowrap">{compte(v)}</span>
                {v.coef != null && <span className="tnum whitespace-nowrap"> · coefficient {v.coef}</span>}
              </span>
            </span>
            <span aria-hidden="true" className="shrink-0 text-h3 text-primary transition-transform duration-micro group-open/matiere:rotate-90">›</span>
          </summary>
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
          <p className="pb-8 pt-4">
            <Link href={subjectHref(v.id)} className="inline-flex min-h-touch items-center text-body-sm font-semibold text-primary underline decoration-border-soft underline-offset-4 hover:text-signal focus-ring">
              {subjectLabel(v.id)}, chapitre par chapitre <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </p>
        </details>
      ))}
    </div>
  );
}
