"use client";

/**
 * DenombrementPilote — la leçon de maths « Compter un tirage » : le dénombrement et la probabilité par comptage (toutes
 * les filières, format v3), sur le squelette commun.
 * Le moteur vit dans `denombrement-moteur.js` (scènes : `denombrement-scenes-{a,b}.js`, comptes :
 * `denombrement-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./denombrement-moteur";

export function DenombrementPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="denombrement"
      matiere="Maths · 2ᵉ Bac"
      titre="Compter un tirage"
      filieres="SM · PC · SVT"
      exercices="/pilote/denombrement/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une question de Marrakech.</b> Des pompons de couleurs : tu paries sur leur nombre.
          </li>
          <li>
            <b>Une seule grille.</b> Tu la remplis, tu la coupes, tu la plies : trois façons de compter.
          </li>
          <li>
            <b>Une probabilité est une part.</b> Tu la lis sur la grille, avant d’écrire une formule.
          </li>
          <li>
            <b>La rigueur du bac.</b> Un exercice commenté, un second presque seul, et une copie à juger.
          </li>
        </>
      }
    />
  );
}
