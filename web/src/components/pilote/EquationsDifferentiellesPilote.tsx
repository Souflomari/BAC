"use client";

/**
 * EquationsDifferentiellesPilote — la leçon maths « Équations différentielles » (format v3),
 * sur le squelette commun. Moteur : `equations-differentielles-moteur.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./equations-differentielles-moteur";

export function EquationsDifferentiellesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="equations-differentielles"
      matiere="Maths · 2ᵉ Bac"
      titre="Équations différentielles"
      filieres="SM · PC · SVT"
      exercices="/pilote/equations-differentielles/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une tasse de café et un champ des pentes d’abord.</b> La température évolue vers celle de la
            pièce&#8239;: tu paries, tu déplaces le point de départ dans le champ des pentes, puis Newton (1701) relie
            l’évolution au taux de variation.
          </li>
          <li>
            <b>Premier ordre et condition initiale.</b> Résoudre <i>y</i>′ = <i>ay</i> et <i>y</i>′ = <i>ay</i> + <i>b</i>,
            fixer la constante par une condition initiale, et reconnaître directement les équations de physique (RC, RL).
          </li>
          <li>
            <b>Second ordre complet.</b> De l’oscillateur <i>y</i>″ + ω²<i>y</i> = 0 à l’équation caractéristique
            <i>r</i>² + <i>ar</i> + <i>b</i> = 0 (Δ &gt; 0, Δ = 0, Δ &lt; 0), plus le changement de fonction (SM) et le
            sujet du bac 2022.
          </li>
        </>
      }
    />
  );
}
