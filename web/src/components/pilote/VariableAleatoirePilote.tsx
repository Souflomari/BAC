"use client";

/**
 * VariableAleatoirePilote — la leçon de maths « Un nombre au hasard » : la variable aléatoire et la loi binomiale (toutes
 * les filières, format v3), sur le squelette commun.
 * Le moteur vit dans `variable-aleatoire-moteur.js` (scènes : `variable-aleatoire-scenes-{a,b}.js`, lois :
 * `variable-aleatoire-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./variable-aleatoire-moteur";

export function VariableAleatoirePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="variable-aleatoire"
      matiere="Maths · 2ᵉ Bac"
      titre="Un nombre au hasard"
      filieres="SM · PC · SVT"
      exercices="/pilote/variable-aleatoire/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Un jeu te fait gagner 20 points, parfois.</b> Et après 600 parties ? Tu paries, puis tu calcules.
          </li>
          <li>
            <b>Chaque tirage donne un nombre.</b> Tu ranges les tirages en colonnes : c’est la loi.
          </li>
          <li>
            <b>Répéter la même expérience.</b> Tu comptes les chemins, et la loi binomiale en sort.
          </li>
          <li>
            <b>La rigueur du bac.</b> Un exercice commenté, quatre autres presque seul, et une copie à contrôler.
          </li>
        </>
      }
    />
  );
}
