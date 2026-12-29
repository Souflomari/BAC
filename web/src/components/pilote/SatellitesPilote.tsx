"use client";

/**
 * SatellitesPilote : la leçon « Satellites et planètes » (format v3), sur le squelette commun.
 * Le moteur vit dans `satellites-moteur.js` (scènes : `satellites-scenes-{a,b}.js`, données sourcées
 * et calculs : `satellites-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./satellites-moteur";

export function SatellitesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="satellites"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Satellites et planètes"
      filieres="SM · PC"
      exercices="/pilote/satellites/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 4 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme à bord de la station.</b> Un stylo lâché flotte. Tu paries sur l’attraction de la Terre, puis tu la
            calcules toi-même.
          </li>
          <li>
            <b>Une seule force.</b> La deuxième loi de Newton donne tout le reste&#8239;: le mouvement uniforme, la vitesse, la
            période, puis la troisième loi de Kepler.
          </li>
          <li>
            <b>Des nombres à taper.</b> Quand le bac dit « calculer », tu écris ta valeur, et l’erreur connue est nommée. Les
            figures ne sont pas à l’échelle.
          </li>
          <li>
            <b>Les sujets du bac.</b> Sciences physiques&#8239;: normale 2025, rattrapage 2012 et normale 2022, avec les données et
            les barèmes imprimés des sujets.
          </li>
        </>
      }
    />
  );
}
