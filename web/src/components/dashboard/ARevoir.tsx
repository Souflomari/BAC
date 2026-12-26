"use client";

/**
 * ARevoir — « À revoir aujourd'hui » sur l'accueil : trois questions au plus, choisies par `lib/revision.ts`.
 * Rien à revoir se dit en une ligne ; rien n'est chargé dans ce cas. Ni série, ni score, ni pourcentage.
 */
import { useEffect, useState } from "react";
import { Link } from "@/components/ui/Lien";
import { titreLecon } from "@/app/ou-j-en-suis/titres";
import { frenchTypography as fr } from "@/lib/frenchTypography";
import { useFiliere } from "@/lib/useFiliere";
import { aDejaRepondu, chargerRevision, manqueAujourdhui, quand } from "@/lib/revision-legere";
import type { RevisionDuJour } from "@/lib/revision";

const DEMAIN = "Rien pour aujourd’hui. Demain, on reprend ce que tu as manqué.";

/** `journal` est nul au rendu serveur et pendant l'hydratation. */
export function ARevoir({ journal }: { journal: Record<string, unknown>[] | null }) {
  const { filiere, mounted } = useFiliere();
  const [revision, setRevision] = useState<RevisionDuJour | "panne" | null>(null);
  const rien = !!journal && !aDejaRepondu(journal, Date.now());
  const demain = !!journal && manqueAujourdhui(journal, Date.now());
  useEffect(() => {
    if (!journal || rien || !mounted) return;
    let vivant = true;
    chargerRevision(journal, new Date(), filiere).then(
      (r) => vivant && setRevision(r),
      () => vivant && setRevision("panne"),
    );
    return () => {
      vivant = false;
    };
  }, [journal, rien, mounted, filiere]);

  const r = revision === "panne" ? null : revision;
  const questions = r?.questions ?? [];
  const n = questions.length;
  return (
    <section aria-labelledby="a-revoir" data-retour-revoir="" data-attente={rien ? "non" : "oui"} suppressHydrationWarning className="mt-10 border-t border-soft pt-5">
      <h2 id="a-revoir" className={`font-display text-h2 font-bold text-primary${r && n === 0 ? " hidden" : ""}`}>
        À revoir aujourd’hui
      </h2>
      <div aria-live="polite">
        {(rien || !journal) && <p className="rien-a-revoir mt-2 text-body text-secondary">{demain ? DEMAIN : "Rien à revoir aujourd’hui."}</p>}
        {!rien && !revision && <p className="en-attente mt-2 text-body text-secondary">Je relis ce que tu as fait…</p>}
        {revision === "panne" && <p className="mt-2 text-body text-secondary">La révision n’a pas pu se charger. Vérifie ta connexion.</p>}
        {r && n === 0 && <p className="mt-2 text-body text-secondary">{r.faites > 0 ? "C’est fait pour aujourd’hui." : demain ? DEMAIN : "Rien à revoir aujourd’hui."}</p>}
        {n > 0 && (
          <ul role="list" className="mt-3 max-w-lead">
            {questions.map((q) => (
              <li key={q.gabarit} className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-subtle py-2">
                <span className="min-w-0 text-body text-primary">{fr(titreLecon(q.lecon))}</span>
                <span className="text-body-sm text-secondary">{q.motif === "manquee" ? "question " : ""}{quand(q.motif, q.jours)}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
      {n > 0 && (
        <Link
          href="/revision"
          data-lien-revision=""
          className="mt-4 inline-flex min-h-touch w-full py-3 items-center justify-center border-2 border-accent px-6 text-center text-body-sm font-semibold text-primary state-layer focus-ring bp-medium:w-auto"
        >
          {n > 1 ? `Revoir ces ${n} questions` : "Revoir cette question"}
        </Link>
      )}
    </section>
  );
}
