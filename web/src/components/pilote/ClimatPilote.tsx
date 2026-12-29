"use client";

/**
 * ClimatPilote — la leçon SVT « Une Terre à −18 °C » : l'air, le climat et l'énergie nucléaire
 * (Sciences Physiques, format v3), sur le squelette commun.
 * Le moteur vit dans `climat-moteur.js` (scènes : `climat-scenes-{a,b,c}.js`, nombres et tableaux :
 * `climat-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./climat-moteur";

export function ClimatPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="climat"
      matiere="SVT · 2ᵉ Bac"
      titre="Une Terre à −18 °C"
      filieres="Sciences Physiques"
      exercices="/pilote/climat/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une Terre gelée.</b> Tu cherches d’où vient notre douceur.
          </li>
          <li>
            <b>Une expérience de 1859.</b> Tu paries avec Tyndall.
          </li>
          <li>
            <b>Une atmosphère à régler.</b> Tu cherches la nôtre.
          </li>
          <li>
            <b>La rigueur du bac.</b> Des questions réelles, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
