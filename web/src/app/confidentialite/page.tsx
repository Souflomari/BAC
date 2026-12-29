/**
 * /confidentialite : ce que le site garde, où, et comment l'effacer. Écrite pour un lycéen, vraie pour le site
 * SANS comptes (NEXT_PUBLIC_AUTH_MODE éteint) : aucune donnée personnelle demandée, tout sur l'appareil.
 * Ouvrir les comptes change cette page AVANT d'ouvrir : le responsable, la déclaration CNDP, les données
 * gardées en ligne et le moyen de supprimer son compte doivent y figurer (loi marocaine 09-08, article 5).
 * Reste à ajouter dès que le propriétaire le donne : une adresse de contact.
 */
import type { Metadata } from "next";
import { Link } from "@/components/ui/Lien";
import { PageShell } from "@/components/ui/PageShell";
import { frenchTypography as fr } from "@/lib/frenchTypography";
import { manifesteEpreuves } from "@/lib/palette-epreuves";
import { manifestePourHeader } from "@/lib/palette-notions";

export const metadata: Metadata = {
  title: "Confidentialité",
  description: "Ce que le site garde sur ton appareil, ce qu’il n’envoie pas, et comment tout effacer.",
  alternates: { canonical: "/confidentialite" },
};

const PARTIES: { titre: string; lignes: string[] }[] = [
  {
    titre: "Ce qu’on ne te demande pas",
    lignes: ["Ni ton nom, ni ton adresse e-mail, ni ton numéro. Il n’y a pas de compte à créer pour apprendre ici."],
  },
  {
    titre: "Ce qui reste sur ton appareil",
    lignes: [
      "Ta filière, le thème et la taille du texte.",
      "L’étape où tu t’es arrêté dans chaque leçon ; pour une épreuve blanche, le temps passé et les notes que tu t’es données.",
      "Les étapes vues, les options choisies et si c’était juste, pour calculer la page « Où j’en suis ». Jamais le texte que tu écris.",
      "Les dernières pages que tu as ouvertes, pour que tu puisses les rouvrir sans réseau. Les plus anciennes s’effacent toutes seules quand elles prennent trop de place.",
      "Rien de cela ne nous est envoyé. Sur un appareil partagé, une autre personne peut donc le voir.",
    ],
  },
  {
    titre: "Ce que d’autres peuvent voir",
    lignes: [
      "Le site est hébergé par Vercel. Comme tout hébergeur, il reçoit l’adresse IP de ton appareil et la page demandée.",
      "Quelques pages proposent une simulation d’un autre site, comme PhET. Elle ne se charge que si tu cliques ; c’est alors la politique de ce site qui s’applique.",
      "Aucune publicité, aucun outil de suivi.",
    ],
  },
];

export default function ConfidentialitePage() {
  return (
    <PageShell epreuves={manifesteEpreuves()} notions={manifestePourHeader()} width="content">
      <article className="max-w-reading">
        <h1 className="font-display text-h1 bp-medium:text-display font-bold text-primary">Confidentialité</h1>
        <p className="mt-4 text-body text-secondary">
          {fr("En une phrase : tu apprends sans compte, et ce que tu fais reste sur ton appareil.")}
        </p>
        {PARTIES.map((p) => (
          <section key={p.titre} className="mt-10">
            <h2 className="font-display text-h2 font-bold text-primary">{p.titre}</h2>
            {p.lignes.map((l) => (
              <p key={l} className="mt-3 text-body text-primary">
                {fr(l)}
              </p>
            ))}
          </section>
        ))}
        <section className="mt-10">
          <h2 className="font-display text-h2 font-bold text-primary">Tout effacer</h2>
          <p className="mt-3 text-body text-primary">
            {fr("Ouvre la page")}{" "}
            <Link href="/ou-j-en-suis" className="font-semibold underline underline-offset-4 focus-ring">
              Où j’en suis
            </Link>
            {fr(", puis « Effacer mes données », tout en bas. Tes réponses, tes reprises de leçon, tes épreuves en cours et les pages gardées disparaissent de cet appareil. Pour effacer aussi ta filière et tes réglages, supprime les données du site dans ton navigateur.")}
          </p>
        </section>
      </article>
    </PageShell>
  );
}
