"use client";

/**
 * Complexes4Pilote — la leçon maths « Nombres complexes : compléments SM » (format v3), sur le squelette commun. Suite de
 * Complexes3Pilote ; réservée aux filières SM : zⁿ = a, développer cos 3x, l'angle moitié et les formules de transformation,
 * composer des transformations, l'angle droit, la cocyclicité et le barycentre.
 * Le moteur vit dans `complexes-4-moteur.js` (scènes : `complexes-4-scenes-{a,b,c}.js`, outils et nombres :
 * `complexes-4-outils.js`, corps de calcul exact : `complexes-2-corps.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./complexes-4-moteur";

export function Complexes4Pilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="complexes-4"
      matiere="Maths · 2ᵉ Bac"
      titre="Nombres complexes : compléments SM"
      filieres="SM-A · SM-B"
      exercices="/pilote/complexes-4/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme d’abord.</b> Dans ℝ, <i>x</i>³ = 1 n’a qu’une solution. Dans ℂ ? Tu paries, puis un point du cercle tourne
            trois fois et revient à 1 : de là viennent toutes les solutions de <i>z</i>
            <sup>
              <i>n</i>
            </sup>{" "}
            = <i>a</i>.
          </li>
          <li>
            <b>Le calcul trigonométrique.</b> La formule de Moivre lue à l’envers donne cos 3<i>x</i>, et la somme de deux
            exponentielles est la diagonale d’un losange : l’angle moitié, son signe, les formules de transformation.
          </li>
          <li>
            <b>Des transformations, des angles, des cercles.</b> Composer deux rotations, trouver un centre, lire un angle droit
            ou la cocyclicité de quatre points dans un quotient.
          </li>
          <li>
            <b>Au bac.</b> SM 2021 commenté, SM 2024 en rattrapage à compléter, et la question de SM 2023 qui ferme l’énigme.
            Suite de la leçon sur Euler et la linéarisation.
          </li>
        </>
      }
    />
  );
}
