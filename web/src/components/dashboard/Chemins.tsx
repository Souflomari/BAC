/**
 * Chemins — les portes du site, en bas de l'accueil : les matières, les examens blancs, « Où j'en suis », la filière.
 * Chaque nombre vient des données du dépôt.
 */
import { Link } from "@/components/ui/Lien";
import { frenchTypography as fr } from "@/lib/frenchTypography";

export function Chemins({ chapitres, lecons, epreuves }: { chapitres: number; lecons: number; epreuves: number }) {
  const portes = [
    { href: "/matieres", titre: "Les matières", detail: `${chapitres} chapitres, ${lecons} leçons interactives` },
    { href: "/examens", titre: "Examens blancs", detail: `${epreuves} épreuves du bac, chronométrées et corrigées`, attr: { "data-lien-examens": "" } },
    { href: "/ou-j-en-suis", titre: "Où j’en suis", detail: "Ce que tu as compris, ce qui reste fragile" },
    { href: "/commencer", titre: "Ta filière", detail: "SM-A, SM-B, PC ou SVT : le programme s’y adapte" },
  ];
  return (
    <nav aria-label="Aller à" className="mt-12 border-t-2 border-accent bp-large:mt-16">
      <ul role="list" className="grid grid-cols-1 bp-expanded:grid-cols-2 bp-expanded:gap-x-12">
        {portes.map((p) => (
          <li key={p.href} className="min-w-0 border-b border-subtle">
            <Link href={p.href} {...p.attr} className="group flex min-h-touch items-center justify-between gap-4 py-4 state-layer focus-ring">
              <span className="min-w-0">
                <span className="block font-display text-h3 font-bold text-primary group-hover:underline underline-offset-4">{p.titre}</span>
                <span className="mt-0.5 block text-body-sm text-secondary">{fr(p.detail)}</span>
              </span>
              <span aria-hidden="true" className="shrink-0 text-body-lg text-primary">→</span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
