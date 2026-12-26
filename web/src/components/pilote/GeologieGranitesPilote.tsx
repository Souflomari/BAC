"use client";

/**
 * GeologieGranitesPilote — la leçon SVT « Deux granites, deux histoires » : le métamorphisme des
 * collisions, l’anatexie et les granites (SVT et Sciences Physiques, format v3), sur le squelette commun.
 * Le moteur vit dans `geologie-granites-moteur.js` (scènes : `geologie-granites-scenes-{a,b}.js`, domaines et
 * courbes : `geologie-granites-outils.js`, contours des sujets : `geologie-granites-sujets.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./geologie-granites-moteur";

export function GeologieGranitesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="geologie-granites"
      matiere="SVT · 2ᵉ Bac"
      titre="Deux granites, deux histoires"
      filieres="SVT et Sciences Physiques"
      exercices="/pilote/geologie-granites/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme au bord d’un granite.</b> Deux massifs de la même roche, et deux bords très différents.
          </li>
          <li>
            <b>Un même diagramme, du schiste au magma.</b> Tu y lis des minéraux, un type de métamorphisme, puis une fusion.
          </li>
          <li>
            <b>Deux sujets de Sciences Physiques, pas à pas.</b> L’Arize en 2023, Andlau en 2025, avec des nombres à lire toi-même.
          </li>
          <li>
            <b>La rigueur du bac.</b> Des questions réelles, et une réponse à rédiger, avec le barème du corrigé.
          </li>
        </>
      }
    />
  );
}
