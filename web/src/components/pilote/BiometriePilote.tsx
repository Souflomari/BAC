"use client";

/**
 * BiometriePilote : la leçon SVT « La biométrie : étude quantitative de la variation » (format v3), filière
 * SM-A, sur le squelette commun. Le moteur vit dans `biometrie-moteur.js` (scènes : `biometrie-scenes-{a,b,c}.js`,
 * outils et nombres : `biometrie-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./biometrie-moteur";

export function BiometriePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="biometrie"
      matiere="SVT · 2ᵉ Bac"
      titre="La biométrie"
      filieres="SM-A"
      exercices="/pilote/biometrie/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme de 1903.</b> Tu sèmes les graines les plus lourdes d’un lot, comme Johannsen, et tu paries sur
            leur descendance. Le résultat t’oblige à trouver deux nombres pour décrire un lot.
          </li>
          <li>
            <b>Un polygone qui naît sous tes doigts.</b> Tu poses les points d’un polygone de fréquences, tu lis ses deux
            sommets, puis tu superposes les polygones de deux générations pour voir si une sélection a marché.
          </li>
          <li>
            <b>Des calculs ligne à ligne.</b> Moyenne, variance, écart-type, intervalle : chaque ligne a sa raison, et tu
            choisis la bonne avant de la voir.
          </li>
          <li>
            <b>Dans le style du bac.</b> Un exemple commenté et un second que tu complètes, sur des données inventées : aucun
            sujet de biométrie n’est encore transcrit.
          </li>
        </>
      }
    />
  );
}
