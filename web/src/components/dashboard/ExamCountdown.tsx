"use client";

/**
 * ExamCountdown — le compte à rebours discret de l'examen national (ADR 0045,
 * G-04-013). Une seule ligne factuelle au bas de /matieres : l'estimation du
 * nombre de semaines restantes avant l'examen national. La filière se choisit en tête de la même page (ADR 0055).
 *
 * HONNÊTETÉ : la date officielle de l'examen national de juin 2027 n'est pas
 * publiée (docs/refonte/01-programme-bac-maroc.md §8). La cible est une
 * ESTIMATION — le début de juin, où les sessions normales récentes ont eu
 * lieu — et l'écran le dit. Le nombre est recalculé chez l'élève au montage :
 * la page est statique, le chiffre du build pourrait dater de plusieurs jours.
 */

import { useEffect, useState } from "react";
import { semainesRestantes } from "@/lib/compte-a-rebours";
import { cn } from "@/lib/utils";

/**
 * `initial` est le nombre calculé par le serveur au build : le premier rendu du
 * navigateur doit donner EXACTEMENT le même HTML, sinon la page désaccorde le
 * jour où le nombre de semaines change (vu en CI à minuit UTC, 2026-11-24).
 * Le vrai chiffre du jour est posé juste après le montage.
 */
export function ExamCountdown({ initial, className }: { initial: number; className?: string }) {
  const [semaines, setSemaines] = useState(initial);
  useEffect(() => setSemaines(semainesRestantes(Date.now())), []);

  return (
    <section
      aria-label="Compte à rebours de l'examen national"
      data-compte-a-rebours=""
      className={cn(
        "min-w-0 border-b border-subtle pb-3",
        "text-body-sm text-secondary",
        className
      )}
    >
      <p className="min-w-0 leading-relaxed" suppressHydrationWarning>
        <strong className="tnum font-semibold text-primary">{semaines}</strong>{" "}
        semaines environ avant l’examen national
        <span className="text-tertiary">
          {" "}
          (estimation&#8239;: début juin 2027, date officielle non publiée)
        </span>
      </p>
    </section>
  );
}
