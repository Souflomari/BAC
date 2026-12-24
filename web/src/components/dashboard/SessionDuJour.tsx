"use client";

/**
 * SessionDuJour : si l'élève a déjà commencé une leçon sur cet appareil, l'accueil lui propose de la
 * reprendre ; sinon il rend `children` (la session proposée à un nouvel élève). Tout vient du journal
 * de l'appareil (lib/journal) : la dernière leçon ou série d'exercices ouverte, rien d'inventé.
 */
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@/components/ui/Lien";
import { lireJournal } from "@/lib/journal";
import { leconSuivante } from "@/lib/pilotes";
import { useFiliere } from "@/lib/useFiliere";
import { repriseLecon, type RepriseLecon } from "@/lib/reprise-lecon";
import { TITRES_LECONS } from "@/app/ou-j-en-suis/titres";
import { frenchTypography as fr } from "@/lib/frenchTypography";

export function SessionDuJour({ children }: { children: ReactNode }) {
  const { filiere, mounted } = useFiliere();
  const [reprise, setReprise] = useState<RepriseLecon | null>(null);
  useEffect(() => setReprise(repriseLecon(lireJournal(), (cle) => cle in TITRES_LECONS)), []);
  if (!reprise) return <>{children}</>;
  // la leçon est vue : l'élève peut aussi avancer, sans devoir finir tous les exercices
  const suivante = reprise.href.endsWith("/exercices") ? leconSuivante(reprise.cle, mounted ? filiere : null) : null;
  return (
    <section aria-label="Reprendre" data-reprise="" className="border-2 border-accent bg-surface-raised p-6 bp-medium:p-8">
      <h2 className="max-w-[24ch] font-display text-h1 font-bold text-primary">{TITRES_LECONS[reprise.cle]}</h2>
      <p className="mt-3 max-w-lead text-body-lg text-secondary">{fr(reprise.phrase)}</p>
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href={reprise.href} prefetch data-primary-action="" className="btn-primary w-full justify-center focus-ring bp-medium:w-auto">
          {reprise.action}
        </Link>
        <Link
          href="/ou-j-en-suis"
          className="inline-flex min-h-touch items-center text-body font-semibold text-primary underline underline-offset-4 hover:text-signal focus-ring"
        >
          Voir où j’en suis
        </Link>
        {suivante && (
          <Link
            href={`/pilote/${suivante.cle}`}
            className="inline-flex min-h-touch items-center text-body-sm text-secondary underline decoration-border-soft underline-offset-4 hover:text-primary focus-ring"
          >
            {fr(`Leçon suivante : ${suivante.titre}`)}
          </Link>
        )}
      </div>
    </section>
  );
}
