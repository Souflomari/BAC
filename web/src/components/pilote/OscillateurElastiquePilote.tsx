"use client";

/**
 * OscillateurElastiquePilote : la leçon « L'oscillateur élastique » (format v3), sur le squelette commun.
 * Le moteur vit dans `oscillateur-elastique-moteur.js` (scènes : `oscillateur-elastique-scenes-{a,b}.js`, données sourcées
 * et calculs : `oscillateur-elastique-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./oscillateur-elastique-moteur";

export function OscillateurElastiquePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="oscillateur-elastique"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="L’oscillateur élastique : solide et ressort"
      filieres="SM · PC · SVT"
      exercices="/pilote/oscillateur-elastique/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de poids.</b> En orbite, une balance affiche zéro. Un ressort et un chronomètre suffisent
            pourtant à trouver la masse d’un astronaute. Tu sauras pourquoi à la fin.
          </li>
          <li>
            <b>On regarde avant de calculer.</b> Tu lâches le solide, tu paries, tu lis sa courbe. L’équation vient
            ensuite, et elle explique ce que tu as vu.
          </li>
          <li>
            <b>Un ralenti fidèle.</b> Les mouvements sont calculés, puis ralentis pour qu’on les suive. Ce sont des
            modèles, pas des enregistrements.
          </li>
          <li>
            <b>Les sujets du bac.</b> SVT, rattrapage 2019&#8239;; PC, rattrapage 2023&#8239;; SM, rattrapage 2022. Les
            trois se font avec le programme de chaque filière.
          </li>
        </>
      }
    />
  );
}
