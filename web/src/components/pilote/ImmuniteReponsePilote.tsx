"use client";

/**
 * ImmuniteReponsePilote — la leçon SVT « La molécule jamais vue » : la réponse
 * immunitaire spécifique (filière SVT, format v3), sur le squelette commun.
 * Le moteur vit dans `immunite-reponse-moteur.js` (scènes : `immunite-reponse-scenes-{a,b,c}.js`, données et règles :
 * `immunite-reponse-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./immunite-reponse-moteur";

export function ImmuniteReponsePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="immunite-reponse"
      matiere="SVT · 2ᵉ Bac"
      titre="La molécule jamais vue"
      filieres="SVT"
      exercices="/pilote/immunite-reponse/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une molécule que personne n’a jamais vue.</b> Tu paries sur ce que le corps va en faire.
          </li>
          <li>
            <b>Vingt-quatre cellules à regarder.</b> Une image, et presque tout s’en déduit.
          </li>
          <li>
            <b>Un sujet de bac en entier.</b> Tu lis les documents un par un, puis tu expliques une maladie.
          </li>
          <li>
            <b>La rigueur du bac.</b> Des questions réelles de la filière SVT, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
