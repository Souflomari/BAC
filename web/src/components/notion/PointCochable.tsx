"use client";
/**
 * Les points du corrigé officiel, cochables pendant la correction d'une épreuve (`lib/marques-corrige.ts`).
 * Le rendu markdown remplace tout `<strong>` par `FortCochable` ; hors d'un corrigé à cocher (pas de contexte,
 * pas de repère), c'est un `<strong>` ordinaire.
 */
import { createContext, useContext, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { REPERE } from "@/lib/marques-corrige";

export const PointsCochables = createContext<{ cochees: number[]; basculer: (i: number) => void } | null>(null);

function PointCochable({ i, children }: { i: number; children: string }) {
  const ctx = useContext(PointsCochables);
  if (!ctx) return <>{children}</>;
  const cochee = ctx.cochees.includes(i);
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={cochee}
      aria-label={`${children.replace(/[()]/g, "")} : c’est dans ma copie`}
      onClick={() => ctx.basculer(i)}
      className={cn(
        "state-layer focus-ring relative mx-1 inline-flex items-center gap-1 whitespace-nowrap border px-2 py-0.5 align-baseline text-body-sm font-semibold tnum",
        // la cible du doigt dépasse la case sans écarter les lignes
        "before:absolute before:-inset-x-1 before:-inset-y-2 before:content-['']",
        cochee ? "border-accent bg-accent text-on-accent" : "border-field bg-surface-raised text-primary"
      )}
    >
      <span aria-hidden="true">{cochee ? "✓" : "○"}</span>
      {children.replace(/^\(\s*|\s*\)$/g, "")}
    </button>
  );
}

export function FortCochable({ children }: { children?: ReactNode }) {
  const rendu = (Array.isArray(children) ? children : [children]).map((c, k) => {
    const m = typeof c === "string" ? c.match(REPERE) : null;
    return m ? (
      <span key={k}>
        {m[1]}
        <PointCochable i={Number(m[2])}>{m[3]}</PointCochable>
        {m[4]}
      </span>
    ) : (
      c
    );
  });
  return <strong>{rendu}</strong>;
}
