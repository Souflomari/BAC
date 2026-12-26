"use client";

/**
 * OndesPeriodiquesPilote : la leçon « Les ondes mécaniques progressives périodiques » (format v3), sur le squelette commun.
 * Le moteur vit dans `ondes-periodiques-moteur.js` (scènes : `ondes-periodiques-scenes-{a,b,c}.js`, données sourcées
 * et calculs : `ondes-periodiques-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./ondes-periodiques-moteur";

export function OndesPeriodiquesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="ondes-periodiques"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Les ondes mécaniques progressives périodiques"
      filieres="SM · PC · SVT"
      exercices="/pilote/ondes-periodiques/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de main qui bat.</b> La main bat plus vite sur la même corde&#8239;: tu paries où seront deux
            crêtes voisines, puis la leçon te dit pourquoi l’écart suit le rythme de la main.
          </li>
          <li>
            <b>Deux rythmes, une relation.</b> La période et la fréquence, la longueur d’onde, puis λ&#8239;=&#8239;<i>v</i>·<i>T</i>&#8239;:
            pendant une période, l’onde avance d’une longueur d’onde. Les figures sont des modèles calculés, pas des
            mesures.
          </li>
          <li>
            <b>Une paroi percée.</b> La cuve à ondes vue de dessus, la diffraction, la condition sur l’ouverture, ce qui
            ne change pas derrière la paroi, le montage à ultrasons, puis le milieu dispersif.
          </li>
          <li>
            <b>Les sujets du bac.</b> Un exemple commenté (PC, normale 2020) et un second que tu complètes (PC,
            rattrapage 2022), avec les données et barèmes imprimés des sujets.
          </li>
        </>
      }
    />
  );
}
