"use client";

/**
 * CinetiquePilote : la leçon « La cinétique chimique » (format v3), sur le squelette commun.
 * Le moteur vit dans `cinetique-moteur.js` (scènes : `cinetique-scenes-{a,b,c}.js`, données sourcées
 * et calculs : `cinetique-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./cinetique-moteur";

export function CinetiquePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="cinetique"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="La cinétique chimique"
      filieres="SM · PC · SVT"
      exercices="/pilote/cinetique/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme d’horloge.</b> Dans les années 1860, on ajoute toujours la même goutte à un mélange : le bleu revient de
            plus en plus tard. Tu paries, puis la leçon te donne de quoi expliquer pourquoi.
          </li>
          <li>
            <b>Lente ou rapide, et ce qui change la vitesse.</b> Température, concentration, chocs efficaces, puis le
            suivi d’une transformation : prélever, tremper, doser. La courbe de la leçon est un modèle, pas une mesure.
          </li>
          <li>
            <b>Lire une courbe x(t).</b> Vitesse volumique par la tangente, temps de demi-réaction, suivi par
            conductance. Les valeurs sont calculées par le programme.
          </li>
          <li>
            <b>Les sujets du bac.</b> Un exemple commenté (PC 2024) et un second que tu complètes (PC 2021), avec les
            données et barèmes imprimés des sujets.
          </li>
        </>
      }
    />
  );
}
