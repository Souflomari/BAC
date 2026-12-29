"use client";

/**
 * HerediteSexePilote : la leçon SVT « Hérédité liée au sexe et codominance » (format v3), sur le squelette
 * commun, entre les lois statistiques de la transmission et la génétique humaine. Le titre à l'écran est
 * neutre (« Quand Mendel ne suffit plus ») : le nom du programme donnerait la réponse des premières étapes.
 * Le moteur vit dans `heredite-sexe-moteur.js` (scènes : `heredite-sexe-scenes-{a,b,c}.js`, calcul et
 * données : `heredite-sexe-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./heredite-sexe-moteur";

export function HerediteSexePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="heredite-sexe"
      matiere="SVT · 2ᵉ Bac"
      titre="Quand Mendel ne suffit plus"
      filieres="SVT · PC · SM-A"
      exercices="/pilote/heredite-sexe/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Un compte de mouches qui surprend.</b> Tu paries sur le résultat, puis tu cherches la raison.
          </li>
          <li>
            <b>Une hypothèse à l’épreuve.</b> Elle doit prédire un croisement que tu n’as pas encore vu.
          </li>
          <li>
            <b>Des veaux inattendus.</b> Une deuxième surprise, et une écriture nouvelle.
          </li>
          <li>
            <b>La rigueur du bac.</b> Deux exercices réels, des filières SVT et SM-A, avec le barème des corrigés.
          </li>
        </>
      }
    />
  );
}
