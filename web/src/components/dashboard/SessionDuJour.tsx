"use client";

/**
 * SessionDuJour : si l'élève a déjà commencé une leçon sur cet appareil, l'accueil lui propose de la
 * reprendre ; sinon il rend `children` (la session proposée à un nouvel élève). Tout vient du journal
 * de l'appareil (lib/journal) : la dernière leçon ou série d'exercices ouverte, rien d'inventé.
 */
import { useEffect, useState, type ReactNode } from "react";
import { Link } from "@/components/ui/Lien";
import { lireJournal } from "@/lib/journal";
import { TITRES_LECONS } from "@/app/ou-j-en-suis/titres";
import { frenchTypography as fr } from "@/lib/frenchTypography";

type Reprise = { titre: string; phrase: string; href: string; action: string };

function derniere(): Reprise | null {
  const j = lireJournal();
  for (let i = j.length - 1; i >= 0; i--) {
    const e = j[i];
    const nom = typeof e.notion === "string" ? e.notion : "";
    const titre = TITRES_LECONS[nom];
    if (!titre || typeof e.type !== "string") continue;
    const lecon = `/pilote/${nom}`;
    if (e.type === "lecon_fin") return { titre, phrase: "Leçon finie. La suite : ses exercices.", href: `${lecon}/exercices`, action: "Faire les exercices" };
    if (e.type.startsWith("exo_")) return { titre, phrase: "Tu en étais aux exercices.", href: `${lecon}/exercices`, action: "Continuer les exercices" };
    if (e.type === "lecon_etape" && typeof e.index === "number" && typeof e.total === "number")
      return { titre, phrase: `Tu en étais à l’étape ${e.index} sur ${e.total}.`, href: lecon, action: "Reprendre la leçon" };
  }
  return null;
}

export function SessionDuJour({ children }: { children: ReactNode }) {
  const [reprise, setReprise] = useState<Reprise | null>(null);
  useEffect(() => setReprise(derniere()), []);
  if (!reprise) return <>{children}</>;
  return (
    <section aria-label="Reprendre" data-reprise="" className="border-2 border-accent bg-surface-raised p-6 bp-medium:p-8">
      <h2 className="max-w-[24ch] font-display text-h1 font-bold text-primary">{reprise.titre}</h2>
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
      </div>
    </section>
  );
}
