"use client";

/**
 * OndesProgressivesPilote : la leçon « Les ondes mécaniques progressives » (format v3), sur le squelette commun.
 * Le moteur vit dans `ondes-progressives-moteur.js` (scènes : `ondes-progressives-scenes-{a,b,c}.js`, données sourcées
 * et calculs : `ondes-progressives-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./ondes-progressives-moteur";

export function OndesProgressivesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="ondes-progressives"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Les ondes mécaniques progressives"
      filieres="SM · PC · SVT"
      exercices="/pilote/ondes-progressives/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de ruban.</b> Un ruban est noué sur une corde. La main donne une secousse&#8239;: tu paries où il sera
            après le passage de la bosse, puis la leçon te dit ce qui voyage vraiment.
          </li>
          <li>
            <b>Ce qui voyage, et à quelle vitesse.</b> Perturbation, milieu matériel, ondes transversales et
            longitudinales, front, célérité. Les figures sont des modèles calculés, pas des mesures.
          </li>
          <li>
            <b>Le retard, le film, la photo.</b> Le retard temporel d’un point, la relation entre son mouvement et celui de
            la source, le film d’un point et la photo de la corde, puis le schéma d’une mesure et la lecture d’un
            oscillogramme.
          </li>
          <li>
            <b>Les sujets du bac.</b> Un exemple commenté (PC, normale 2022) et un second que tu complètes (PC,
            rattrapage 2024), avec les données et barèmes imprimés des sujets.
          </li>
        </>
      }
    />
  );
}
