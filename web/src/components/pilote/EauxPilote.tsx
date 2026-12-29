"use client";

/**
 * EauxPilote — la leçon SVT « Des tonnes de poissons morts » : les eaux polluées et ce qui s'y
 * accumule (Sciences Physiques, format v3), sur le squelette commun.
 * Le moteur vit dans `eaux-moteur.js` (scènes : `eaux-scenes-{a,b,c}.js`, nombres et tableaux :
 * `eaux-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./eaux-moteur";

export function EauxPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="eaux"
      matiere="SVT · 2ᵉ Bac"
      titre="Des tonnes de poissons morts"
      filieres="Sciences Physiques"
      exercices="/pilote/eaux/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Deux flacons et du sucre.</b> Tu paries sur le dioxygène qui reste.
          </li>
          <li>
            <b>Une rivière à régler.</b> Tu changes le rejet, et tu regardes le dioxygène.
          </li>
          <li>
            <b>Des chaînes à construire.</b> De la cause à la mesure, comme sur une copie.
          </li>
          <li>
            <b>La rigueur du bac.</b> Des questions réelles de Sciences Physiques, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
