"use client";

/**
 * CyclesPilote — la leçon SVT « La poussière de la fougère » : cycles de développement et cycles
 * chromosomiques (SM-A, format v3), sur le squelette commun.
 * Le moteur vit dans `cycles-moteur.js` (scènes : `cycles-scenes-{a,b}.js`, cycles et géométrie :
 * `cycles-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./cycles-moteur";

export function CyclesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="cycles"
      matiere="SVT · 2ᵉ Bac"
      titre="La poussière de la fougère"
      filieres="SM-A"
      exercices="/pilote/cycles/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une poussière à semer.</b> Tu paries sur ce qui se passe.
          </li>
          <li>
            <b>Une roue à régler.</b> Tu déplaces la méiose, et tu regardes ce qui change.
          </li>
          <li>
            <b>Un cercle à tracer.</b> Une feuille, un crayon, cinq gestes.
          </li>
          <li>
            <b>La rigueur du bac.</b> Quatre exercices réels de SM-A, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
