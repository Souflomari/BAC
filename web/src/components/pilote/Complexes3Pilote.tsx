"use client";

/**
 * Complexes3Pilote — la leçon maths « Nombres complexes : Euler, linéarisation, ensembles de points » (format v3), sur le
 * squelette commun. Suite directe de Complexes2Pilote ; la partie propre aux sciences mathématiques (racines n-ièmes,
 * composées, cocyclicité) est une autre leçon.
 * Le moteur vit dans `complexes-3-moteur.js` (scènes : `complexes-3-scenes-{a,b,c}.js`, outils et nombres :
 * `complexes-3-outils.js`, corps de calcul exact : `complexes-2-corps.js` et `complexes-3-corps.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./complexes-3-moteur";

export function Complexes3Pilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="complexes-3"
      matiere="Maths · 2ᵉ Bac"
      titre="Nombres complexes : Euler, linéarisation, ensembles de points"
      filieres="SM · PC · SVT"
      exercices="/pilote/complexes-3/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme d’abord.</b> Le carré de cos <i>x</i> a l’allure d’une onde : laquelle, exactement ? Tu paries sur sa
            période, puis le calcul répond.
          </li>
          <li>
            <b>Un nombre et son miroir.</b> Leur somme est réelle, leur différence imaginaire pure : ce sont les formules
            d’Euler, et elles transforment une puissance de cosinus en une somme de cosinus d’angles multiples.
          </li>
          <li>
            <b>Le module mesure des distances.</b> L’égalité de deux modules est une médiatrice, et |<i>kz</i> − <i>w</i>| =
            <i> r</i> se ramène à un cercle : la leçon prépare les ensembles de points des sujets.
          </li>
          <li>
            <b>Au bac.</b> Deux exercices cités avec leur barème : 2020 commenté, 2023 à compléter, pour tirer cos(π/12) et
            tan(π/12) de deux écritures d’un même nombre. Suite de la deuxième partie.
          </li>
        </>
      }
    />
  );
}
