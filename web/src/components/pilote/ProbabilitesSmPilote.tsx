"use client";

/**
 * ProbabilitesSmPilote — la leçon de maths « Compléments pour les SM » : la fonction de répartition et le
 * paramètre n (probabilités, SM-A et SM-B, format v3), sur le squelette commun.
 * Le moteur vit dans `probabilites-sm-moteur.js` (scènes : `probabilites-sm-scenes-{a,b}.js`, lois :
 * `probabilites-sm-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./probabilites-sm-moteur";

export function ProbabilitesSmPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="probabilites-sm"
      matiere="Maths · 2ᵉ Bac"
      titre="Probabilités : compléments SM"
      filieres="SM"
      exercices="/pilote/probabilites-sm/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Dix boules, trois numéros à attendre.</b> Combien de tirages pour avoir plus d’une chance sur deux ? Tu paries, puis tu calcules.
          </li>
          <li>
            <b>Les colonnes deviennent un escalier.</b> Tu avances le long de l’axe, et la fonction de répartition se trace derrière toi.
          </li>
          <li>
            <b>Une lettre à la place d’un nombre.</b> Tu ranges six boules, puis tu refais les mêmes gestes avec <i>n</i>.
          </li>
          <li>
            <b>La rigueur du bac.</b> Quatre sujets de sciences mathématiques, calculés à la main, dont un à rédiger.
          </li>
        </>
      }
    />
  );
}
