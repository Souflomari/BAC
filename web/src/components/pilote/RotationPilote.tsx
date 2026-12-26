"use client";

/**
 * RotationPilote : la leçon « La rotation autour d'un axe fixe » (format v3), sur le squelette commun.
 * Le moteur vit dans `rotation-moteur.js` (scènes : `rotation-scenes-{a,b}.js`, données sourcées et calculs :
 * `rotation-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./rotation-moteur";

export function RotationPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="rotation"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="La rotation autour d’un axe fixe"
      filieres="SM · PC"
      exercices="/pilote/rotation/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de cylindres.</b> Même masse, même rayon, même charge au bout du fil. L’un est plein, l’autre est
            creux. Les deux charges descendent-elles ensemble&#8239;? Parie, puis calcule.
          </li>
          <li>
            <b>La suite des lois de Newton.</b> Les mêmes lois et les mêmes flèches, pour un solide qui tourne. Si tu n’as pas
            fait <a href="/pilote/lois-de-newton">cette leçon</a>, commence par elle.
          </li>
          <li>
            <b>Une figure qui sert partout.</b> Une poulie, un fil, une charge&#8239;: deux solides, deux lois. Les mouvements
            sont calculés, puis ralentis.
          </li>
          <li>
            <b>Les sujets du bac.</b> PC 2024 et 2011, SM 2024 et 2022. La partie propre à SM est signalée&#8239;: en PC, tu
            peux la passer.
          </li>
        </>
      }
    />
  );
}
