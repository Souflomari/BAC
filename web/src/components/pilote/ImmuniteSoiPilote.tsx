"use client";

/**
 * ImmuniteSoiPilote — la leçon SVT « Le rein du jumeau » : le soi, le non-soi et la
 * première défense (filière SVT, format v3), sur le squelette commun.
 * Le moteur vit dans `immunite-soi-moteur.js` (scènes : `immunite-soi-scenes-{a,b,c}.js`, données et règles :
 * `immunite-soi-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./immunite-soi-moteur";

export function ImmuniteSoiPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="immunite-soi"
      matiere="SVT · 2ᵉ Bac"
      titre="Le rein du jumeau"
      filieres="SVT"
      exercices="/pilote/immunite-soi/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme de chirurgien.</b> Tu paries, et la réponse vient à la moitié de la leçon.
          </li>
          <li>
            <b>Une cellule qui montre.</b> Tu lis sur sa membrane ce qu’elle fabrique dedans.
          </li>
          <li>
            <b>Des documents à lire.</b> Ce qu’on lit d’abord, ce qu’on en déduit ensuite.
          </li>
          <li>
            <b>La rigueur du bac.</b> Des questions réelles de la filière SVT, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
