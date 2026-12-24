"use client";

/** Une carte de la vitrine, retirée quand la filière choisie n'a pas cette leçon (la SVT de SM-B, par exemple). */
import type { ReactNode } from "react";
import { chapterInFiliere, type FiliereId } from "@/lib/curriculum";
import { useFiliere } from "@/lib/useFiliere";

export function DansFiliere({ filieres, children }: { filieres?: FiliereId[]; children: ReactNode }) {
  const { filiere, mounted } = useFiliere();
  if (!chapterInFiliere({ filieres }, mounted ? filiere : null)) return null;
  return <li className="min-w-0">{children}</li>;
}
