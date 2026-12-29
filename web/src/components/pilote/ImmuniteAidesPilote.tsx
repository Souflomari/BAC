"use client";

/**
 * ImmuniteAidesPilote — la leçon SVT « La seconde dose » : quand la défense
 * se trompe, quand on l’aide (filière SVT, format v3), sur le squelette commun.
 * Le moteur vit dans `immunite-aides-moteur.js` (scènes : `immunite-aides-scenes-{a,b,c}.js`, données et règles :
 * `immunite-aides-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./immunite-aides-moteur";

export function ImmuniteAidesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="immunite-aides"
      matiere="SVT · 2ᵉ Bac"
      titre="La seconde dose"
      filieres="SVT"
      exercices="/pilote/immunite-aides/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une dose déjà supportée, donnée deux fois.</b> Tu paries sur ce qui va se passer.
          </li>
          <li>
            <b>Un virus qui entre dans un lymphocyte.</b> Tu suis son chemin, étape par étape.
          </li>
          <li>
            <b>Un sérum ou un vaccin.</b> Deux flacons, et tu sais lequel choisir.
          </li>
          <li>
            <b>La rigueur du bac.</b> Des questions réelles de la filière SVT, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
