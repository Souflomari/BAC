"use client";

/**
 * AccueilVisite — le haut de l'accueil : l'énigme à la première visite, « Continuer » et « À revoir aujourd'hui » ensuite.
 *
 * Tout se lit dans le journal de l'appareil. Stockage refusé, vide ou effacé : c'est une première visite.
 * Le serveur rend les deux débuts, `accueil-avant-peinture.ts` choisit avant la première peinture, et dès que React a la
 * main il ne reste que le bon dans la page (un seul h1, une seule action principale).
 */
import "./accueil.css";
import { useMemo, type ReactNode } from "react";
import { lireJournal } from "@/lib/journal";
import { repriseLecon, type RepriseLecon } from "@/lib/reprise-lecon";
import { useHydrated } from "@/lib/useHydrated";
import { TITRES_LECONS } from "@/app/ou-j-en-suis/titres";
import { Link } from "@/components/ui/Lien";
import { frenchTypography as fr } from "@/lib/frenchTypography";
import { leconSuivante } from "@/lib/pilotes";
import { useFiliere } from "@/lib/useFiliere";
import { SCRIPT_RETOUR } from "@/lib/accueil-avant-peinture";
import { ARevoir } from "./ARevoir";

type Journal = Record<string, unknown>[];
/** Ce que le serveur écrit dans le bloc « Continuer » : rien de faux, et un lien qui marche si tout le reste échoue. */
const EN_ATTENTE: RepriseLecon = { cle: "", phrase: "\u00a0", href: "/ou-j-en-suis", action: "Continuer" };

export function AccueilVisite({ enigme }: { enigme: ReactNode }) {
  const hydrate = useHydrated();
  const journal = useMemo<Journal>(() => (hydrate ? lireJournal() : []), [hydrate]);
  const reprise = useMemo(() => repriseLecon(journal, (cle) => Object.prototype.hasOwnProperty.call(TITRES_LECONS, cle)), [journal]);
  return (
    <>
      {(!hydrate || !reprise) && (
        <div key="premiere" className={hydrate ? undefined : "avant-premiere"}>
          {enigme}
        </div>
      )}
      {(!hydrate || reprise) && (
        <div key="retour" className={hydrate ? undefined : "avant-retour"}>
          <Continuer reprise={reprise ?? EN_ATTENTE} />
          <ARevoir journal={hydrate ? journal : null} />
          {!hydrate && <script dangerouslySetInnerHTML={{ __html: SCRIPT_RETOUR }} />}
        </div>
      )}
    </>
  );
}

function Continuer({ reprise }: { reprise: RepriseLecon }) {
  const { filiere, mounted } = useFiliere();
  const finie = /exercices$/.test(reprise.href);
  const suivante = finie && mounted ? leconSuivante(reprise.cle, filiere) : null;
  // une leçon laissée en route passe avant une leçon nouvelle
  const second = reprise.autre
    ? { cle: reprise.autre.cle, texte: `À finir aussi : ${TITRES_LECONS[reprise.autre.cle]}, étape ${reprise.autre.index} sur ${reprise.autre.total}` }
    : suivante && { cle: suivante.cle, texte: `Leçon suivante : ${suivante.titre}` };
  // `suppressHydrationWarning` : le script d'avant la peinture a déjà écrit ces textes (accueil-avant-peinture.ts)
  return (
    <section aria-label="Continuer" data-reprise="" className="pt-8 bp-expanded:pt-0">
      <p className="text-body-sm font-semibold text-signal">Continuer</p>
      <h1 data-retour-titre="" suppressHydrationWarning className="mt-1 max-w-[22ch] min-w-0 break-words font-display text-h1 font-bold text-primary bp-medium:text-display">
        {reprise.cle ? fr(TITRES_LECONS[reprise.cle]) : "\u00a0"}
      </h1>
      <p data-retour-phrase="" suppressHydrationWarning className="mt-3 max-w-lead text-body-lg text-secondary">
        {reprise.phrase}
      </p>
      <Link href={reprise.href} data-primary-action="" data-retour-action="" suppressHydrationWarning className="btn-primary mt-5 w-full focus-ring bp-medium:w-auto">
        {reprise.action}
      </Link>
      <p data-retour-suivante="" suppressHydrationWarning hidden={!finie && !reprise.autre} className="mt-1 min-h-touch">
        {second && (
          <Link
            href={`/pilote/${second.cle}`}
            className="inline-flex min-h-touch items-center text-body-sm text-secondary underline decoration-border-soft underline-offset-4 hover:text-primary focus-ring"
          >
            {fr(second.texte)}
          </Link>
        )}
      </p>
    </section>
  );
}
