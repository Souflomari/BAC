"use client";

/**
 * PrimitivesPilote — la leçon maths « Primitives et calcul intégral », première leçon du chapitre « calcul
 * intégral » (format v3), sur le squelette commun.
 * Le moteur vit dans `primitives-moteur.js` (scènes : `primitives-scenes-{a,c}.js`, outils et nombres :
 * `primitives-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./primitives-moteur";

export function PrimitivesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="primitives"
      matiere="Maths · 2ᵉ Bac"
      titre="Primitives et calcul intégral"
      filieres="SM · PC · SVT"
      exercices="/pilote/primitives/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme d’Archimède d’abord.</b> Un segment de parabole se remplit de triangles sans jamais finir. Tu paries
            sur son aire, tu ajoutes des étages, et deux questions restent ouvertes jusqu’au retour de l’énigme.
          </li>
          <li>
            <b>Intégrer, c’est défaire une dérivée.</b> L’aire sous une courbe grandit à la vitesse de sa hauteur&#8239;: une
            primitive est l’outil qui la calcule. Deux primitives d’une même fonction diffèrent d’une constante.
          </li>
          <li>
            <b>Ce que le bac demande.</b> Montrer qu’une fonction est une primitive, calculer une intégrale avec F(b) − F(a),
            appliquer les propriétés, calculer une aire entre deux courbes, puis la convertir en cm². La leçon finit sur deux
            extraits du bac 2024 et 2020, cités avec leur barème.
          </li>
          <li>
            <b>Première leçon du chapitre.</b> L’intégration par parties et le volume viennent dans la suivante. Les puissances
            réelles et arctan forment une courte partie réservée à la filière SM.
          </li>
        </>
      }
    />
  );
}
