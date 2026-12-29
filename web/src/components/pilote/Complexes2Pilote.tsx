"use client";

/**
 * Complexes2Pilote — la leçon maths « Nombres complexes, deuxième partie » : tourner et agrandir (format v3), sur le
 * squelette commun. Suite directe de ComplexesPilote.
 * Le moteur vit dans `complexes-2-moteur.js` (scènes : `complexes-2-scenes-{a,b,c}.js`, outils et nombres :
 * `complexes-2-outils.js`, corps de calcul exact : `complexes-2-corps.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./complexes-2-moteur";

export function Complexes2Pilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="complexes-2"
      matiere="Maths · 2ᵉ Bac"
      titre="Nombres complexes : tourner et agrandir"
      filieres="SM · PC · SVT"
      exercices="/pilote/complexes-2/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme d’abord.</b> Où arrive le point 3 + 2<i>i</i> quand on le multiplie par 1 + <i>i</i> ? Tu
            calcules, puis une règle de Wessel, en 1797, dit pourquoi ; la leçon la démontre, puis s’en sert.
          </li>
          <li>
            <b>Un nombre porte un angle et un facteur.</b> L’argument, la forme trigonométrique et la forme
            exponentielle se lisent sur le plan : multiplier, c’est tourner et agrandir, et une puissance fait tourner
            plusieurs fois.
          </li>
          <li>
            <b>La rotation, l’homothétie et la géométrie.</b> Tourner autour d’un point, trouver un centre, lire un
            angle ou un alignement dans un quotient : la leçon prépare les questions de géométrie du bac.
          </li>
          <li>
            <b>Au bac.</b> Deux exercices cités avec leur barème : 2018 commenté, 2019 à compléter. Suite de la première
            partie ; la séance suivante : linéarisation, formules d’Euler, ensembles de points, racines n-ièmes.
          </li>
        </>
      }
    />
  );
}
