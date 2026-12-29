"use client";

/**
 * ControleEvolutionPilote : la leçon « contrôler l’évolution d’un système » (V3, vitrine), sur le squelette commun.
 * Le moteur vit dans `controle-evolution-moteur.js` (scènes : `controle-evolution-scenes-{a,b}.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./controle-evolution-moteur";

export function ControleEvolutionPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="controle-evolution"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Contrôler l’évolution d’un système"
      filieres="SM · PC · SVT"
      exercices="/pilote/controle-evolution/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme, et sa réponse.</b> Un parfumeur veut transformer tout son éthanol. Que doit-il changer&#8239;?
            Tu paries au début, tu comprends pourquoi quelques étapes plus loin.
          </li>
          <li>
            <b>Du parfum au savon.</b> Une seule idée explique les deux&#8239;: empêcher la réaction de revenir en arrière.
            Ensuite, les montages du laboratoire.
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
