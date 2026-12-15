"use client";

/**
 * DerivationPilote — la leçon maths « Dérivation et étude de fonctions », partie A du chapitre
 * « dérivation et étude de fonctions » (format v3), sur le squelette commun.
 * Le moteur vit dans `derivation-moteur.js` (scènes : `derivation-scenes-{a,c}.js`, outils et
 * nombres : `derivation-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille } from "./PiloteCoquille";
import { monterPilote } from "./derivation-moteur";

export function DerivationPilote() {
  return (
    <PiloteCoquille
      nom="derivation"
      matiere="Maths · 2ᵉ Bac"
      titre="Dérivation et étude de fonctions"
      filieres="SM · PC · SVT"
      exercices="/pilote/derivation/exercices"
      monter={monterPilote}
      pourquoi={
        <>
          <li>
            <b>Une bille sur une rampe d’abord.</b> La vitesse moyenne sur un intervalle qui rétrécit devient la pente
            d’une tangente&#8239;: tu paries, tu fais glisser la durée <i>h</i>, puis la démonstration ferme l’énigme.
          </li>
          <li>
            <b>Du calcul à la courbe.</b> Dérivabilité en un point (point anguleux, demi-tangente verticale), règles
            produit, quotient et composée, puis signe de <i>f</i>′, extremums, concavité et points d’inflexion.
          </li>
          <li>
            <b>L’étude complète et le bac.</b> Branches infinies, asymptote oblique, optimisation, et deux extraits
            réels du bac (2021 et 2020) avec leur barème imprimé.
          </li>
          <li>
            <b>Deux leçons.</b> Celle-ci couvre toute la dérivation et l’étude de fonctions. La suivante traite la
            fonction réciproque, puis Rolle et les accroissements finis (SM).
          </li>
        </>
      }
    />
  );
}
