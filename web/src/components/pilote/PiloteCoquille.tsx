"use client";

/**
 * PiloteCoquille — le squelette commun des leçons pilotes (refonte 2026-10),
 * habillé Grille : la barre (titre, filières, parties, exercices, voix, mode
 * d'emploi), la scène à gauche, le script à droite.
 *
 * Le moteur impératif de chaque leçon (`*-moteur.js`, sur `noyau.js`) se
 * monte dans ce squelette après l'hydratation et rend son démontage.
 *
 * La scène n'a plus de quadrillé de fond (retour du propriétaire, 2026-11-25) :
 * un fond uni, la figure seule.
 */

import { Link } from "@/components/ui/Lien";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { htmlStable } from "@/lib/html-stable";
import { useHydrated } from "@/lib/useHydrated";
import { coursDeLaLecon } from "@/lib/pilotes";

/** Ce que le moteur écrira à l'étape 1 : servi avec la page, lisible avant que le JavaScript n'arrive. */
export type PremiereEtape = { partie: string; tag: string; html: string };

export function PiloteCoquille({
  nom,
  matiere,
  titre,
  filieres,
  exercices,
  monter,
  touches = "← → pour avancer · 1 2 3 pour répondre",
  sceneLabel = "Animation de la leçon : la scène illustre l’étape décrite à droite",
  pourquoi,
  format2 = true,
  premiere,
}: {
  nom: string;
  matiere: string;
  titre: string;
  /** les filières qui étudient cette notion, telles que l'élève les nomme (« SM · PC · SVT ») */
  filieres?: string;
  /** la page d'exercices de la leçon */
  exercices?: string;
  monter: (racine: HTMLElement) => (() => void) | void;
  touches?: string;
  sceneLabel?: string;
  /** Les raisons propres à cette leçon, ajoutées à celles du format. */
  pourquoi?: ReactNode;
  /** Faux tant que la leçon n'est pas passée sur le noyau commun (questions « Vérifie », fiches de mots). */
  format2?: boolean;
  premiere?: PremiereEtape;
}) {
  const racine = useRef<HTMLDivElement>(null);
  // ADR 0032 : servies par le serveur, les commandes restent `disabled` +
  // `aria-busy` jusqu'à ce que React ait la main. Le moteur ne se monte
  // qu'APRÈS ce rendu : c'est lui qui pose ensuite l'état réel des boutons
  // (« Retour » inerte à l'étape 1), et React ne repasse plus dessus.
  const pret = useHydrated();

  useEffect(() => {
    const el = racine.current;
    if (!el || !pret) return;
    const demonter = monter(el);
    return () => demonter?.();
  }, [pret, monter]);

  // Au téléphone, la leçon prend tout l'écran : l'en-tête du site s'efface, la barre tient sur une ligne (quitter, titre,
  // menu) et les outils passent dans ce menu. Sur grand écran, ils restent visibles et le bouton du menu disparaît.
  const [menu, setMenu] = useState(false);
  const boutonMenu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!menu) return;
    const fermer = (e: Event) => {
      if (e instanceof KeyboardEvent) {
        if (e.key !== "Escape") return;
        boutonMenu.current?.focus();
      } else if (e.target instanceof Element && e.target.closest(".pilote-menu")) return;
      setMenu(false);
    };
    document.addEventListener("keydown", fermer);
    document.addEventListener("pointerdown", fermer);
    return () => {
      document.removeEventListener("keydown", fermer);
      document.removeEventListener("pointerdown", fermer);
    };
  }, [menu]);

  // le cours écrit du chapitre : la leçon est l'entrée, on le relit d'ici (ADR 0055)
  const cours = coursDeLaLecon(nom);

  const attente = pret ? {} : { disabled: true, "aria-busy": true as const };

  return (
    <div ref={racine} className="pilote" data-pilote={nom} aria-busy={pret ? undefined : true}>
      <div className="pilote-barre">
        <Link className="pilote-sortie" href="/" aria-label="Quitter la leçon et revenir à l’accueil">
          <span aria-hidden="true">←</span>
        </Link>
        <div className="pilote-titre">
          <span className="pilote-matiere">{matiere}</span>
          <h1 className="font-display">{titre}</h1>
          {filieres && <span className="pilote-filieres">{filieres}</span>}
        </div>
        <nav className="beats" id="beats" aria-label="Parties de la leçon" />
        <div className="pilote-menu">
          <button
            ref={boutonMenu}
            type="button"
            className="pilote-menu-bouton"
            aria-expanded={menu}
            aria-controls="pilote-outils"
            aria-label="Menu de la leçon"
            onClick={() => setMenu((m) => !m)}
            {...attente}
          >
            <span aria-hidden="true" />
          </button>
          <div className="pilote-outils" id="pilote-outils" data-ouvert={menu || undefined} onClick={() => setMenu(false)}>
            {exercices && (
              <Link className="tbtn" href={exercices}>
                Exercices
              </Link>
            )}
            {cours && (
              <Link className="tbtn tbtn-cours" href={cours}>
                Relire le cours
              </Link>
            )}
            <Link className="tbtn tbtn-suivi" href="/ou-j-en-suis">
              Où j’en suis
            </Link>
            <Link className="tbtn tbtn-tel" href="/matieres">
              Tous les chapitres
            </Link>
            <button type="button" className="tbtn" id="voice" aria-pressed="false" {...attente}>
              Voix
            </button>
            <button type="button" className="tbtn" id="why" {...attente}>
              Mode d’emploi
            </button>
          </div>
        </div>
      </div>
      <div className="pilote-main">
        {/* sans effet d’ordinaire (display: contents) : le cadre où la scène défile quand la page est agrandie à 200 % */}
        <div className="scene-cadre">
          <section className="stage-wrap" aria-label="Scène animée">
            <div className="plaque" id="plaque" />
            <svg
              data-pilote-scene=""
              viewBox="0 0 1000 720"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={sceneLabel}
            />
            <div className="stage-foot">
              <button type="button" className="rejouer" id="rejouer" {...attente}>
                ↺ Rejouer l’étape
              </button>
            </div>
          </section>
        </div>
        <aside className="script" id="script">
          {/* le compteur : discret, en tête du texte ; `#count` garde la phrase entière pour les
              lecteurs d'écran et pour le parcours automatique */}
          <span className="compte" id="compte" aria-hidden="true" />
          <span className="sr-only" id="count" />
          {/* L'étape 1 est servie : au téléphone, la page restait vide quatre secondes (audit du 25 décembre). Le moteur
              réécrit les mêmes textes en prenant la main ; React, lui, ne repasse jamais dessus : `htmlStable`, sinon ouvrir le
              menu remettrait l'étape 1 à l'écran. Un élève qui reprend plus
              loin ne doit pas voir l'étape 1 passer : le petit script la cache, le temps que le moteur arrive. */}
          <div className="kicker" id="kicker" data-tag={premiere?.tag} dangerouslySetInnerHTML={premiere && htmlStable(premiere.partie)} />
          <div
            className="body"
            id="body"
            aria-live="polite"
            dangerouslySetInnerHTML={premiere && htmlStable(premiere.html)}
          />
          {premiere && (
            <script
              dangerouslySetInnerHTML={{
                __html: `try{if(localStorage.getItem("pilote:${nom}:reprise"))document.documentElement.setAttribute("data-lecon-reprise","")}catch(e){}`,
              }}
            />
          )}
          <div className="nav">
            <button type="button" id="prev" className="ghost" {...attente}>
              ← Retour
            </button>
            {/* au téléphone, le même bouton descend ici : posé sur la petite scène, il en couvrait les étiquettes */}
            <button type="button" id="rejouer-tel" className="ghost rejouer-tel" aria-label="Rejouer l’étape" {...attente}>
              <span aria-hidden="true">↺</span>
            </button>
            <button type="button" id="next" className="primary" {...attente}>
              Suivant →
            </button>
          </div>
        </aside>
      </div>
      <dialog id="whyd">
        <h2 tabIndex={-1}>Mode d’emploi</h2>
        <ul>
          <li>
            <b>Une idée par écran.</b> Le chapitre est découpé en étapes courtes, de deux à quatre phrases chacune.
          </li>
          <li>
            <b>La scène et le script.</b> Le visuel occupe la largeur de l’écran ; le texte le commente à côté,
            au rythme de l’animation.
          </li>
          <li>
            <b>À ton rythme.</b> Rien ne bouge sans toi : chaque étape, et chaque ligne d’un calcul, se
            déclenche avec → ou espace.
          </li>
          <li>
            <b>Au clavier.</b> {touches}.
          </li>
          <li>
            <b>Un pari avant chaque révélation.</b> Tu t’engages avant de voir : c’est ce qui fait retenir.
          </li>
          {format2 && (
            <>
              <li>
                <b>« Vérifie » à la fin de chaque partie.</b> Une question pour t’assurer que tu as compris
                avant d’aller plus loin. Une erreur ? Un indice, et tu as un second essai.
              </li>
              <li>
                <b>Chaque mot technique s’explique.</b> Un mot souligné en pointillés ouvre sa fiche, sans
                quitter l’étape.
              </li>
            </>
          )}
          {pourquoi}
        </ul>
        <form method="dialog">
          <button type="submit" className="tbtn" {...attente}>
            Fermer
          </button>
        </form>
      </dialog>
    </div>
  );
}
