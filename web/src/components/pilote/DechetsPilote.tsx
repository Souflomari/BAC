"use client";

/**
 * DechetsPilote — la leçon SVT « Le gaz du marais » : les ordures ménagères (filière Sciences Physiques,
 * format v3), sur le squelette commun.
 * Le moteur vit dans `dechets-moteur.js` (scènes : `dechets-scenes-{a,b}.js`, tableaux et chaînes :
 * `dechets-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./dechets-moteur";

export function DechetsPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="dechets"
      matiere="SVT · 2ᵉ Bac"
      titre="Le gaz du marais"
      filieres="Sciences Physiques"
      exercices="/pilote/dechets/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Un gaz dans la boue.</b> Tu paries sur ce qu’il fait près d’une flamme.
          </li>
          <li>
            <b>Un sac à ouvrir.</b> Tu lis deux documents du bac 2018.
          </li>
          <li>
            <b>Deux bacs, la même matière.</b> Tu choisis ce qui en sort.
          </li>
          <li>
            <b>La rigueur du bac.</b> Un exercice réel en entier, puis une question d’un second, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
