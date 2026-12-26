"use client";

/**
 * ArithmetiqueFermatPilote — la leçon de maths « Nombres premiers et théorème de Fermat » (Sciences mathématiques, format v3),
 * sur le squelette commun. Le moteur vit dans `arithmetique-fermat-moteur.js` (scènes : `arithmetique-fermat-scenes.js`,
 * calculs : `arithmetique-fermat-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./arithmetique-fermat-moteur";

export function ArithmetiqueFermatPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="arithmetique-fermat"
      matiere="Maths · 2ᵉ Bac"
      titre="Nombres premiers et théorème de Fermat"
      filieres="SM"
      exercices="/pilote/arithmetique-fermat/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme à trancher.</b> Combien de chiffres se répètent dans 1 ÷ 41 ? Fermat répond presque sans calcul.
          </li>
          <li>
            <b>Une horloge des restes.</b> Tu vois pourquoi les puissances reviennent au départ, modulo un nombre premier.
          </li>
          <li>
            <b>Tu calcules toi-même.</b> Dix réponses à taper, sans calculatrice.
          </li>
          <li>
            <b>Trois vrais sujets du bac.</b> Un commenté, un que tu mènes, un que tu rédiges.
          </li>
        </>
      }
    />
  );
}
