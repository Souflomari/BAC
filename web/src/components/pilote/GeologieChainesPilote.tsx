"use client";

/**
 * GeologieChainesPilote — la leçon SVT « Une lave sous-marine à 2 634 m » : lire une chaîne de montagnes
 * (SVT et Sciences Physiques, format v3), sur le squelette commun.
 * Le moteur vit dans `geologie-chaines-moteur.js` (scènes : `geologie-chaines-scenes-{a,b,c}.js`, couches et
 * plaques : `geologie-chaines-outils.js`, coupes des sujets : `geologie-chaines-sujets.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./geologie-chaines-moteur";

export function GeologieChainesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="geologie-chaines"
      matiere="SVT · 2ᵉ Bac"
      titre="Une lave sous-marine à 2 634 m"
      filieres="SVT et Sciences Physiques"
      exercices="/pilote/geologie-chaines/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une lave au mauvais endroit.</b> Tu cherches comment elle est montée là.
          </li>
          <li>
            <b>Une méthode pour les coupes.</b> Je lis, donc je déduis&#8239;: elle sert à chaque document.
          </li>
          <li>
            <b>Le Rif, au nord du Maroc.</b> Tu lis d’où viennent ses nappes.
          </li>
          <li>
            <b>La rigueur du bac.</b> Des questions réelles, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
