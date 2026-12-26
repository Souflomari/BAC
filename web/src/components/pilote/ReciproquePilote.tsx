"use client";

/**
 * ReciproquePilote — la leçon maths « Fonction réciproque, Rolle et accroissements finis », seconde partie du
 * chapitre « dérivation et étude de fonctions » (format v3), sur le squelette commun.
 * Le moteur vit dans `reciproque-moteur.js` (scènes : `reciproque-scenes-{a,b,c}.js`, outils et nombres :
 * `reciproque-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./reciproque-moteur";

export function ReciproquePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="reciproque"
      matiere="Maths · 2ᵉ Bac"
      titre="Fonction réciproque, Rolle et accroissements finis"
      filieres="SM · PC · SVT"
      exercices="/pilote/reciproque/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Un réservoir cubique d’abord.</b> Un litre de plus, de combien le côté grandit-il&#8239;? Tu paries, tu fais
            glisser le volume, et deux questions restent ouvertes jusqu’au retour de l’énigme.
          </li>
          <li>
            <b>Défaire une fonction.</b> Une fonction continue et strictement monotone se défait&#8239;: son intervalle image, sa
            courbe (le reflet dans la droite <i>y</i> = <i>x</i>), sa pente (<i>m</i> devient 1/<i>m</i>) et la formule de sa dérivée.
          </li>
          <li>
            <b>Ce que le bac demande.</b> L’existence de la réciproque et son intervalle, sa courbe, la dérivée en un point.
            La leçon cite deux extraits du bac 2020 et 2021, avec leur barème.
          </li>
          <li>
            <b>Programme SM.</b> Rolle, les accroissements finis et leur inégalité, dans la seconde partie, sautable en PC et
            SVT. Elle finit sur deux extraits du bac SM 2024 et 2019.
          </li>
        </>
      }
    />
  );
}
