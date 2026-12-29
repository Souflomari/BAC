/**
 * /revision — la révision du jour : trois questions au plus, une à la fois, puis c'est fini.
 * La page serveur ne rend que la coquille : les questions viennent du journal de l'appareil (`RevisionDuJour`).
 */
import type { Metadata } from "next";
import "../pilote/exercices.css";
import "@/components/revision/revision.css";
import { RevisionDuJour } from "@/components/revision/RevisionDuJour";
import { PageShell } from "@/components/ui/PageShell";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";

export const metadata: Metadata = {
  title: "À revoir aujourd’hui",
  description: "Quelques questions tirées de ce que tu as manqué ou vu il y a un moment.",
  alternates: { canonical: "/revision" },
  robots: { index: false, follow: false },
};

export default function RevisionPage() {
  return (
    <PageShell epreuves={manifesteEpreuves()} notions={manifestePourHeader()} width="page" className="py-6 bp-medium:py-10">
      <div className="max-w-content">
        <RevisionDuJour />
      </div>
    </PageShell>
  );
}
