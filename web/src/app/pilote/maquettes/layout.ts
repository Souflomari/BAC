/**
 * /pilote/maquettes est une page de travail : l'élève ne doit pas tomber dessus. En production, 404 ; en
 * développement, ouverte. Le contrôle des exercices sur le document (`scripts/exercices-document-balayage.mjs`)
 * l'ouvre sur un build de production : il lance son serveur avec PAGES_DE_TRAVAIL=1, lu à chaque requête.
 */

import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default function MaquettesLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production" && process.env.PAGES_DE_TRAVAIL !== "1") notFound();
  return children;
}
