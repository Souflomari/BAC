"use client";

/**
 * ParticuleChargeePilote : la leçon « La particule chargée dans un champ uniforme » (format v3), sur le squelette commun.
 * Le moteur vit dans `particule-chargee-moteur.js` (scènes : `particule-chargee-scenes-{a,b}.js`, données sourcées
 * et calculs : `particule-chargee-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./particule-chargee-moteur";

export function ParticuleChargeePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="particule-chargee"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="La particule chargée dans un champ uniforme"
      filieres="SM · PC"
      exercices="/pilote/particule-chargee/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de deux couloirs.</b> Le même électron, la même valeur de force à l’entrée, et deux vitesses de
            sortie à comparer. Tu paries, puis la leçon te donne de quoi expliquer.
          </li>
          <li>
            <b>Le champ électrique, pour les SM.</b> Ces parties sont hors examen PC&#8239;: elles le disent, et un bouton
            permet de les sauter. Les figures sont des modèles calculés, pas des mesures.
          </li>
          <li>
            <b>Le champ magnétique, pour tous.</b> La force de Lorentz et son sens, la nature du mouvement, le rayon, puis la
            déflexion sur un écran.
          </li>
          <li>
            <b>Les sujets du bac.</b> PC, normale 2016&#8239;; SM, rattrapage 2016 et normale 2021, avec les données et les
            barèmes imprimés des sujets.
          </li>
        </>
      }
    />
  );
}
