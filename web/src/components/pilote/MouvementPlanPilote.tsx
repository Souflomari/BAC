"use client";

/**
 * MouvementPlanPilote : la leçon « Mouvement plan : le projectile » (format v3), sur le squelette commun.
 * Le moteur vit dans `mouvement-plan-moteur.js` (scènes : `mouvement-plan-scenes-{a,b,c}.js`, données sourcées
 * et calculs : `mouvement-plan-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./mouvement-plan-moteur";

export function MouvementPlanPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="mouvement-plan"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Mouvement plan : le projectile"
      filieres="SM · PC · SVT"
      exercices="/pilote/mouvement-plan/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de deux balles.</b> L’une est lâchée, l’autre lancée à l’horizontale, du même point. Tu paries,
            puis la leçon te donne de quoi expliquer pourquoi elles touchent le sol ensemble.
          </li>
          <li>
            <b>Deux ombres, un mouvement.</b> Sur l’axe horizontal, la vitesse se conserve&#8239;; sur l’axe vertical, le poids
            agit. Équations horaires, trajectoire, flèche et portée se calculent sur ces deux ombres. Les figures sont des
            modèles calculés, pas des mesures.
          </li>
          <li>
            <b>Lancé d’une hauteur.</b> Quand l’origine est au sol, une hauteur s’ajoute&#8239;; l’instant d’impact vient d’une
            équation du second degré.
          </li>
          <li>
            <b>Les sujets du bac.</b> Un exemple commenté (PC, normale 2019) et un second que tu complètes (PC,
            rattrapage 2023), avec les données et barèmes imprimés des sujets.
          </li>
        </>
      }
    />
  );
}
