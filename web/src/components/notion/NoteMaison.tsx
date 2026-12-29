/**
 * La note de la maison d'un sujet (`note_maison`) : ce qui n'est pas dans le
 * sujet officiel, dit comme tel. Elle n'est montée qu'après la tentative
 * (banque) ou avec la correction (épreuve blanche) — c'est à l'appelant de le
 * garantir.
 */
import type { ComponentType } from "react";

export function NoteMaison({
  md,
  Md,
}: {
  md: string;
  Md: ComponentType<{ children: string }>;
}) {
  return (
    <aside data-note-maison aria-label="Note ajoutée au sujet" className="mt-4 border-l-2 border-subtle py-1 pl-5">
      <p className="mb-2 text-caption font-semibold uppercase tracking-eyebrow text-secondary">
        Note — hors du sujet officiel
      </p>
      <Md>{md}</Md>
    </aside>
  );
}
