"use client";

/**
 * MusclePilote : la leçon SVT « Le muscle strié squelettique : contraction et régénération de l’ATP » (format v3),
 * sur le squelette commun, suite de la leçon sur la respiration et la fermentation.
 * Le moteur vit dans `muscle-moteur.js` (scènes : `muscle-scenes-{a,b,c}.js`, outils et nombres :
 * `muscle-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille } from "./PiloteCoquille";
import { monterPilote } from "./muscle-moteur";

export function MusclePilote() {
  return (
    <PiloteCoquille
      nom="muscle"
      matiere="SVT · 2ᵉ Bac"
      titre="Le muscle strié squelettique"
      filieres="SVT · PC"
      exercices="/pilote/muscle/exercices"
      monter={monterPilote}
      pourquoi={
        <>
          <li>
            <b>Une énigme.</b> Après la mort, les muscles se raidissent. Tu paries d’abord, puis tu en cherches la raison
            jusqu’à la réponse, trois parties plus loin.
          </li>
          <li>
            <b>Un sarcomère qui glisse.</b> Tu mesures sur une règle ce qui change et ce qui ne change pas, puis tu
            contractes toi-même le sarcomère. Les longueurs sont calculées, jamais recopiées.
          </li>
          <li>
            <b>Un moteur à quatre temps.</b> Le Ca²⁺ découvre, l’ATP décroche, l’hydrolyse réarme : tu ranges les temps du
            cycle d’une tête de myosine.
          </li>
          <li>
            <b>Trois robinets d’ATP.</b> La phosphocréatine, la fermentation et la respiration travaillent ensemble ; le
            type d’effort décide de celle qui domine.
          </li>
        </>
      }
    />
  );
}
