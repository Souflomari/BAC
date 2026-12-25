"use client";

/**
 * LumierePilote : la leçon « Propagation d’une onde lumineuse » (format v3), sur le squelette commun.
 * Le moteur vit dans `lumiere-moteur.js` (scènes : `lumiere-scenes-{a,b,c}.js`, données sourcées et calculs :
 * `lumiere-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./lumiere-moteur";

export function LumierePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="lumiere"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Propagation d’une onde lumineuse"
      filieres="SM · PC · SVT"
      exercices="/pilote/lumiere/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une fente qu’on referme.</b> Un laser, un écran, une fente de plus en plus fine&#8239;: tu paries sur la tache,
            puis la leçon te dit pourquoi elle s’élargit, et de combien.
          </li>
          <li>
            <b>Un angle, une longueur d’onde.</b> L’écart angulaire θ&#8239;=&#8239;λ/<i>a</i>, la largeur de la tache, ce qui
            change quand on recule l’écran, et ce qui ne change jamais&#8239;: le rythme de la lumière d’un milieu à l’autre.
            Les figures sont des modèles calculés, pas des mesures.
          </li>
          <li>
            <b>Un milieu transparent.</b> L’indice <i>n</i>&#8239;=&#8239;<i>c</i>/<i>v</i>, la longueur d’onde dans l’eau, le
            verre dispersif, le prisme et la lettre de Newton.
          </li>
          <li>
            <b>Les sujets du bac.</b> Un exemple commenté (PC, normale 2021) et un second que tu complètes (PC, rattrapage
            2025), avec leurs données et barèmes imprimés.
          </li>
        </>
      }
    />
  );
}
