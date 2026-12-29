"use client";

/**
 * ConditionnellesPilote — la leçon de maths « Sachant que… » : les probabilités conditionnelles et l'indépendance (toutes
 * les filières, format v3), sur le squelette commun.
 * Le moteur vit dans `conditionnelles-moteur.js` (scènes : `conditionnelles-scenes-{a,b}.js`, valeurs :
 * `conditionnelles-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./conditionnelles-moteur";

export function ConditionnellesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="conditionnelles"
      matiere="Maths · 2ᵉ Bac"
      titre="Sachant que…"
      filieres="SM · PC · SVT"
      exercices="/pilote/conditionnelles/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Ton test est positif.</b> Es-tu malade ? Tu paries, puis tu comptes.
          </li>
          <li>
            <b>Une information fait sortir des cas du jeu.</b> Tu recomptes parmi ceux qui restent.
          </li>
          <li>
            <b>Un arbre pour deux étapes.</b> Tu le remplis, tu le lis, puis tu le remontes.
          </li>
          <li>
            <b>La rigueur du bac.</b> Un exercice commenté, deux autres presque seul, et une copie à juger.
          </li>
        </>
      }
    />
  );
}
