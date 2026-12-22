/**
 * Les éléments de réponse du ministère (`corrige_officiel` d'une question de
 * banque), nommés comme tels et montrés AVANT notre explication : ce qui est
 * noté d'abord. Montés avec la correction seulement, comme elle.
 */
import type { ComponentType, ReactNode } from "react";
import { EnonceAvecFigures } from "./EnonceAvecFigures";

export function CorrigeOfficiel({
  md,
  figures,
  Md,
}: {
  md: string | undefined;
  figures: Record<string, ReactNode>;
  Md: ComponentType<{ children: string; className?: string }>;
}) {
  if (!md) return null;
  return (
    <div data-corrige-officiel className="mb-5 border-b border-subtle pb-4">
      <p className="mb-2 text-caption font-semibold uppercase tracking-eyebrow text-secondary">
        Éléments de réponse officiels
      </p>
      <EnonceAvecFigures md={md} figures={figures} Md={Md} />
    </div>
  );
}
