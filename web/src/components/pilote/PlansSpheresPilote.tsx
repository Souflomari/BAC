"use client";

/**
 * PlansSpheresPilote : la leçon « Plans et sphères » (géométrie dans l'espace, 1 sur 2, format v3), sur le squelette commun.
 * Le moteur vit dans `plans-spheres-moteur.js` (scènes : `plans-spheres-scenes-{a,b}.js`, données et calculs :
 * `plans-spheres-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./plans-spheres-moteur";

export function PlansSpheresPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="plans-spheres"
      matiere="Maths · 2ᵉ Bac"
      titre="Plans et sphères"
      filieres="PC · SVT"
      exercices="/pilote/plans-spheres/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une orange et un couteau.</b> Quelle est la taille de la tranche&#8239;? Tu paries au début, et un triangle donne la
            réponse au milieu de la leçon.
          </li>
          <li>
            <b>Un mât avant l’équation.</b> Un plan, ce sont tous les points vus à angle droit depuis un mât. Son équation ne
            dit rien d’autre.
          </li>
          <li>
            <b>La distance se comprend.</b> On descend du point jusqu’au plan, puis on en tire la formule.
          </li>
          <li>
            <b>Les sujets du bac.</b> L’exercice de la session normale 2024, commenté&#8239;; celui du rattrapage 2018, que tu mènes&#8239;;
            puis trois questions de 2022, 2023 et 2024.
          </li>
        </>
      }
    />
  );
}
