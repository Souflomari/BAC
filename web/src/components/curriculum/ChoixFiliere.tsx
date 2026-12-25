"use client";

/** ChoixFiliere — la filière en tête de /matieres : visible, et changée d'un toucher sans quitter la page. */
import "./chapitres.css";
import { FILIERES, getFiliere } from "@/lib/curriculum";
import { useFiliere } from "@/lib/useFiliere";
import { useHydrated } from "@/lib/useHydrated";

export function ChoixFiliere() {
  const { filiere, setFiliere, mounted } = useFiliere();
  const hydrate = useHydrated();
  const active = mounted ? getFiliere(filiere) : null;
  return (
    <div>
      <div role="group" aria-label="Ta filière" className="flex max-w-lead flex-wrap gap-px border border-accent bg-accent">
        {[{ id: null, short: "Toutes", name: "Toutes les filières" }, ...FILIERES].map((f) => (
          <button
            key={f.short}
            type="button"
            data-choix-filiere={f.id ?? "toutes"}
            aria-pressed={mounted ? filiere === f.id : undefined}
            aria-label={f.id ? `${f.short}, ${f.name}` : f.name}
            disabled={!hydrate}
            aria-busy={!hydrate || undefined}
            onClick={() => setFiliere(f.id)}
            className="min-h-touch flex-1 bg-surface-base px-2 text-body-sm font-semibold text-primary focus-ring"
          >
            {f.short}
          </button>
        ))}
      </div>
      <p className="mt-2 min-h-[1.5rem] text-body-sm text-secondary" aria-live="polite">
        {active ? active.name : mounted ? "Choisis ta filière\u202f: la liste garde seulement ton programme, et les coefficients de ton examen s’affichent." : "\u00a0"}
      </p>
    </div>
  );
}
