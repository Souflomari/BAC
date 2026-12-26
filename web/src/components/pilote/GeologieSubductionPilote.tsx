"use client";

/**
 * GeologieSubductionPilote — la leçon SVT « Ce qui fond sous les volcans » : la subduction, le métamorphisme
 * et le magma (SVT et Sciences Physiques, format v3), sur le squelette commun.
 * Le moteur vit dans `geologie-subduction-moteur.js` (scènes : `geologie-subduction-scenes-{a,b}.js`, plaque et
 * courbes : `geologie-subduction-outils.js`, contours des sujets : `geologie-subduction-sujets.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./geologie-subduction-moteur";

export function GeologieSubductionPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="geologie-subduction"
      matiere="SVT · 2ᵉ Bac"
      titre="Ce qui fond sous les volcans"
      filieres="SVT et Sciences Physiques"
      exercices="/pilote/geologie-subduction/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme sous les volcans.</b> Tu cherches ce qui fond, et pourquoi là.
          </li>
          <li>
            <b>Deux documents du bac, pas à pas.</b> La coupe à isothermes, et le diagramme pression-température.
          </li>
          <li>
            <b>Le Chenaillet, suite et fin.</b> Ses minéraux disent s’il a plongé.
          </li>
          <li>
            <b>La rigueur du bac.</b> Des questions réelles, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
