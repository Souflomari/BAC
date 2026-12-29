"use client";

/**
 * IntegrationPartiesPilote — la leçon maths « Intégration par parties et applications », seconde leçon du
 * chapitre « calcul intégral » (format v3), sur le squelette commun.
 * Le moteur vit dans `integration-parties-moteur.js` (scènes : `integration-parties-scenes-{a,c}.js`, outils et
 * nombres : `integration-parties-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./integration-parties-moteur";

export function IntegrationPartiesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="integration-parties"
      matiere="Maths · 2ᵉ Bac"
      titre="Intégration par parties et applications"
      filieres="SM · PC · SVT"
      exercices="/pilote/integration-parties/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une aire sans primitive d’abord.</b> Sous la courbe de ln, de 1 à e, ta table ne donne rien. Tu paries sur
            le moyen de la calculer, et une autre région la donne exactement.
          </li>
          <li>
            <b>Défaire un produit.</b> Une aire sous une dérivée se coupe en deux étages, dont l’un se calcule&#8239;: de là
            vient la formule, le choix de ce qu’on dérive, et l’enchaînement de deux intégrations.
          </li>
          <li>
            <b>Sans primitive, et en volume.</b> Encadrer une intégrale entre deux rectangles&#8239;; faire tourner une région
            autour de l’axe des abscisses&#8239;: la tranche est un disque, et le rayon compte au carré.
          </li>
          <li>
            <b>Ce que le bac demande.</b> Deux extraits du bac 2021 et 2022, avec leur barème. Programme SM&#8239;: deux
            intégrations par parties de suite, et une inégalité par la positivité (bac SM 2019), sautable en PC et SVT.
          </li>
        </>
      }
    />
  );
}
