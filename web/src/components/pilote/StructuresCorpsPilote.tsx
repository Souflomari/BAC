"use client";

/**
 * StructuresCorpsPilote — la leçon maths « Anneaux, corps, espaces vectoriels » (format v3), sur le squelette commun ; réservée aux filières SM.
 * Seconde des deux leçons sur les structures algébriques : anneau, diviseur de zéro, corps, espace vectoriel, base, transport de deux lois.
 * Le moteur vit dans `structures-corps-moteur.js` (scènes : `structures-corps-scenes-{a,b}.js`, calculs exacts et copies :
 * `structures-corps-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./structures-corps-moteur";

export function StructuresCorpsPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="structures-corps"
      matiere="Maths · 2ᵉ Bac"
      titre="Anneaux, corps, espaces vectoriels"
      filieres="SM-A · SM-B"
      exercices="/pilote/structures-corps/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme d’abord.</b> Combien de nombres sont égaux à leur carré ? Dans ℝ, deux. Modulo 6, la réponse change, et
            une preuve que tu connais par cœur devient fausse. La leçon trouve pourquoi.
          </li>
          <li>
            <b>L’idée avant le mot.</b> Anneau, diviseur de zéro, corps, famille libre, base : tu calcules sur un exemple, tu vois ce
            qui marche ou ce qui casse, puis le mot arrive.
          </li>
          <li>
            <b>Des matrices qu’on dessine.</b> Un ensemble de matrices devient un plan. Un seul calcul dit si c’est un corps.
          </li>
          <li>
            <b>Au bac.</b> L’exercice de 2022 (normale) pas à pas, celui de 2025 (normale) presque seul, puis une question de 2017
            que tu rédiges sur papier et que tu compares.
          </li>
        </>
      }
    />
  );
}
