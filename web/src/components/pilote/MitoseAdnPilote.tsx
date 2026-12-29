"use client";

/**
 * MitoseAdnPilote — la leçon SVT et PC « L'information génétique : mitose, ADN, réplication » (format v3), sur le
 * squelette commun.
 * Le moteur vit dans `mitose-adn-moteur.js` (scènes : `mitose-adn-scenes-{a,b,c,d}.js`, outils et nombres :
 * `mitose-adn-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./mitose-adn-moteur";

export function MitoseAdnPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="mitose-adn"
      matiere="SVT · 2ᵉ Bac"
      titre="L’information génétique : mitose, ADN, réplication"
      filieres="SVT · PC"
      exercices="/pilote/mitose-adn/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme de chromosomes.</b> Une cellule se divise en deux : combien de chromosomes chaque fille
            reçoit-elle ? Tu paries, puis tu regardes la division, phase après phase, sur une cellule à 4 chromosomes.
          </li>
          <li>
            <b>La courbe et le chromosome.</b> Tu suis la quantité d’ADN d’une cellule au fil du temps, avec son
            chromosome au-dessus du point. Tous les nombres (chromosomes, chromatides, bandes de Meselson et Stahl) sont
            calculés, aucun n’est recopié.
          </li>
          <li>
            <b>La rigueur du bac.</b> Trois vrais items de la première partie, puis deux exercices types, dits tels (ce
            ne sont pas des sujets) : un document commenté, puis un second que tu complètes, au barème indicatif.
          </li>
        </>
      }
    />
  );
}
