"use client";

/**
 * RespirationFermentationPilote : la leçon SVT « Respiration cellulaire et fermentation » (format v3), sur le
 * squelette commun. Le moteur vit dans `respiration-fermentation-moteur.js` (scènes :
 * `respiration-fermentation-scenes-{a,b,c}.js`, outils et nombres : `respiration-fermentation-outils.js`),
 * sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./respiration-fermentation-moteur";

export function RespirationFermentationPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="respiration-fermentation"
      matiere="SVT · 2ᵉ Bac"
      titre="Respiration et fermentation"
      filieres="SVT · PC"
      exercices="/pilote/respiration-fermentation/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme de 1857.</b> Pasteur cultive des levures avec ou sans air. Tu paries d’abord ce qui change,
            puis tu le comprends dans la cellule.
          </li>
          <li>
            <b>Un barrage à protons.</b> Une seule mitochondrie, vue en coupe&#8239;: tu paries ce qui se passe quand on
            perce la membrane, quand on bloque la chaîne, quand on coupe l’air.
          </li>
          <li>
            <b>Des ATP qu’on compte.</b> Le bilan de la respiration et celui de la fermentation sont calculés, jamais
            recopiés&#8239;: tu choisis les lignes du calcul.
          </li>
          <li>
            <b>La rigueur du bac.</b> Deux exercices de vrais sujets, avec le barème imprimé du corrigé&#8239;: un exemple
            commenté, puis un que tu complètes.
          </li>
        </>
      }
    />
  );
}
