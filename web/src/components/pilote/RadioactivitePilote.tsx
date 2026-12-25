"use client";

/**
 * RadioactivitePilote : la leçon « décroissance radioactive » (V4, première leçon vitrine), sur le squelette commun.
 * Le moteur vit dans `radioactivite-moteur.js` (scènes : `radioactivite-scenes-*.js` ; gestes : `gestes.js`), sur
 * `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./radioactivite-moteur";

export function RadioactivitePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="radioactivite"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Décroissance radioactive"
      filieres="SM · PC · SVT"
      exercices="/pilote/radioactivite/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre · Espace, tenu, pour faire passer le temps"
      pourquoi={
        <>
          <li>
            <b>Une énigme, et sa réponse.</b> On trouve un crâne à Jebel Irhoud. Comment connaît-on son âge&#8239;? La
            leçon y répond à la fin de la datation.
          </li>
          <li>
            <b>Le hasard d’abord, la formule ensuite.</b> Tu fais passer le temps, tu traces ta courbe, puis tu la
            compares à la vraie. La loi <i>N</i>(<i>t</i>)&#8239;=&#8239;<i>N</i>
            <sub>0</sub>e<sup>−λ<i>t</i></sup> résume ce que tu as vu. L’exponentielle et ln sont rappelés au moment où
            ils servent.
          </li>
          <li>
            <b>Le bac en ligne de mire.</b> Écrire une désintégration, l’expression littérale d’abord, une réponse
            rédigée sur feuille puis comparée au corrigé, et trois pièges des copies.
          </li>
        </>
      }
    />
  );
}
