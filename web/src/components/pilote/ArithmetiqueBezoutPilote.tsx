"use client";

/**
 * ArithmetiqueBezoutPilote — la leçon de maths « Diviser, Bézout, Gauss » : divisibilité, congruences, Bézout, Gauss et
 * l'équation ax + by = c (Sciences mathématiques, format v3), sur le squelette commun.
 * Le moteur vit dans `arithmetique-bezout-moteur.js` (scènes : `arithmetique-bezout-scenes-{a,b}.js`, calculs :
 * `arithmetique-bezout-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./arithmetique-bezout-moteur";

export function ArithmetiqueBezoutPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="arithmetique-bezout"
      matiere="Maths · 2ᵉ Bac"
      titre="Diviser, Bézout, Gauss"
      filieres="SM"
      exercices="/pilote/arithmetique-bezout/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une astuce à expliquer.</b> Elle reconnaît les multiples de 19 : tu trouves celle de 23.
          </li>
          <li>
            <b>Une droite, des sauts.</b> Le reste, le PGCD, les solutions : tout s’y lit.
          </li>
          <li>
            <b>Tu calcules toi-même.</b> Douze réponses à taper, comme au bac.
          </li>
          <li>
            <b>Écrire une preuve.</b> Ligne par ligne, puis une copie entière à rédiger et à comparer.
          </li>
        </>
      }
    />
  );
}
