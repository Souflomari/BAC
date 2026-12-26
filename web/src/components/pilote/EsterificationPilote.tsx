"use client";

/**
 * EsterificationPilote : la leçon « estérification et hydrolyse » (V3, vitrine), sur le squelette commun.
 * Le moteur vit dans `esterification-moteur.js` (scènes : `esterification-scenes-{a,b}.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./esterification-moteur";

export function EsterificationPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="esterification"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Estérification et hydrolyse"
      filieres="SM · PC · SVT"
      exercices="/pilote/esterification/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre · Espace, tenu, pour faire passer le temps"
      pourquoi={
        <>
          <li>
            <b>Une énigme, et sa réponse.</b> Un parfumeur veut plus d’ester. Quels gestes l’aident vraiment&#8239;? Tu
            paries au début, tu le vois à la fin.
          </li>
          <li>
            <b>Tu fais passer le temps, tu traces ta courbe.</b> Ensuite seulement vient la constante d’équilibre.
          </li>
          <li>
            <b>Le bac en ligne de mire.</b> Des sujets nationaux, des calculs à taper, et une réponse rédigée sur
            feuille puis comparée au corrigé.
          </li>
        </>
      }
    />
  );
}
