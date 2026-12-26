"use client";

/**
 * EvolutionPopulationsPilote : la leçon SVT « Ce qui fait varier une population » (format v3), sur le squelette commun,
 * suite de « L'équilibre de Hardy-Weinberg ». Le moteur vit dans `evolution-populations-moteur.js` (scènes :
 * `evolution-populations-scenes-{a,b}.js`, nombres : `evolution-populations-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./evolution-populations-moteur";

export function EvolutionPopulationsPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="evolution-populations"
      matiere="SVT · 2ᵉ Bac"
      titre="Ce qui fait varier une population"
      filieres="SVT · SM-A"
      exercices="/pilote/evolution-populations/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une île où beaucoup ne voient aucune couleur.</b> Tu paries d’abord sur la raison. Tu la trouves au milieu de
            la leçon, avec un calcul.
          </li>
          <li>
            <b>Quatre facteurs, une image pour chacun.</b> Un velours de laboratoire, des papillons sur des troncs, des
            gamètes que tu tires toi-même, une île et son continent.
          </li>
          <li>
            <b>Des gestes de copie.</b> Décrire sans expliquer, écrire une chaîne complète, nommer le facteur et le prouver
            avec une donnée.
          </li>
          <li>
            <b>De vrais sujets.</b> Des éléphants, des drosophiles, des souris : les mots de l’énoncé, et ceux du corrigé.
          </li>
        </>
      }
    />
  );
}
