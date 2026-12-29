"use client";

/**
 * LoisDeNewtonPilote : la leçon « Les lois de Newton » (format v3), sur le squelette commun.
 * Le moteur vit dans `lois-de-newton-moteur.js` (scènes : `lois-de-newton-scenes-{a,b,c}.js`, données sourcées
 * et calculs : `lois-de-newton-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./lois-de-newton-moteur";

export function LoisDeNewtonPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="lois-de-newton"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Les lois de Newton"
      filieres="SM · PC · SVT"
      exercices="/pilote/lois-de-newton/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de palet.</b> Sur une table à coussin d’air, un palet lâché continue seul. Tu paries, puis la
            leçon te donne de quoi expliquer à quoi sert une force.
          </li>
          <li>
            <b>Ce que fait une force.</b> Vecteur vitesse et vecteur accélération sur une chronophotographie, le virage,
            puis la deuxième loi de Newton et le rôle de la masse. Les figures sont des modèles calculés, pas des mesures.
          </li>
          <li>
            <b>La troisième loi, puis la méthode.</b> Deux corps, deux forces&#8239;; système, référentiel, bilan, projection,
            sur un plan horizontal puis incliné. Les valeurs sont calculées par le programme.
          </li>
          <li>
            <b>Les sujets du bac.</b> Un exemple commenté (PC, rattrapage 2024) et un second que tu complètes (PC,
            rattrapage 2022), avec les données et barèmes imprimés des sujets.
          </li>
        </>
      }
    />
  );
}
