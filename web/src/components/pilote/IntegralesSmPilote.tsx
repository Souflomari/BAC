"use client";

/**
 * IntegralesSmPilote — la leçon maths « Fonctions définies par une intégrale », programme SM (format v3), sur le
 * squelette commun. Le moteur vit dans `integrales-sm-moteur.js` (scènes : `integrales-sm-scenes-{a,c}.js`, nombres :
 * `integrales-sm-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./integrales-sm-moteur";

export function IntegralesSmPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="integrales-sm"
      matiere="Maths · 2ᵉ Bac"
      titre="Fonctions définies par une intégrale"
      filieres="SM"
      exercices="/pilote/integrales-sm/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une aire sans formule.</b> L’aire sous une certaine courbe n’a aucune formule. Tu paries sur ce qu’on peut
            quand même connaître exactement, et une bande au bord de la région donne la réponse.
          </li>
          <li>
            <b>Une borne qui bouge.</b> Quand la borne avance, l’aire devient une fonction&#8239;: tu trouves sa dérivée, puis tu
            l’étudies sans la calculer, même si la borne est 2x ou x².
          </li>
          <li>
            <b>Au bout, et autrement.</b> Une limite donne l’intégrale là où la formule s’arrête&#8239;; un changement de variable
            rend une intégrale simple.
          </li>
          <li>
            <b>Ce que le bac demande.</b> Des questions des sujets SM 2012, 2017, 2022, 2024 et 2025, dont une à rédiger en
            entier.
          </li>
        </>
      }
    />
  );
}
