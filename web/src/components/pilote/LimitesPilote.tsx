"use client";

/**
 * LimitesPilote — la leçon maths « Les limites », partie A du chapitre « limites et continuité »
 * (format v3), sur le squelette commun.
 * Le moteur vit dans `limites-moteur.js` (scènes : `limites-scenes-{a,c}.js`, outils et nombres :
 * `limites-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./limites-moteur";

export function LimitesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="limites"
      matiere="Maths · 2ᵉ Bac"
      titre="Les limites"
      filieres="SM · PC · SVT"
      exercices="/pilote/limites/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme de cuve d’abord.</b> On y verse de l’eau salée sans arrêt&#8239;: la concentration grandit-elle
            sans fin&#8239;? Tu paries, tu fais glisser le temps, et trois questions restent ouvertes jusqu’au retour de
            l’énigme.
          </li>
          <li>
            <b>Une limite dit où va f(x).</b> Elle peut être une valeur prise, ou non. De là viennent les asymptotes,
            les quatre formes indéterminées et la façon de les lever&#8239;: le terme de plus haut degré, le facteur qui
            s’annule, la quantité conjuguée, l’encadrement.
          </li>
          <li>
            <b>La continuité en un point.</b> Une valeur en <i>a</i> et une limite en <i>a</i> peuvent différer&#8239;; la
            fonction est continue quand elles coïncident. La leçon finit sur deux extraits du bac 2021, cités avec
            leur barème.
          </li>
          <li>
            <b>Deux leçons.</b> Celle-ci va jusqu’à la continuité en un point. La suivante, sur la continuité sur un
            intervalle et les valeurs intermédiaires, en découle.
          </li>
        </>
      }
    />
  );
}
