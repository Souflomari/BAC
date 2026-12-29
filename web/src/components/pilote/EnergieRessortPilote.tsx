"use client";

/**
 * EnergieRessortPilote : la leçon « L'énergie de l'oscillateur solide-ressort » (format v3), sur le squelette commun.
 * Le moteur vit dans `energie-ressort-moteur.js` (scènes : `energie-ressort-scenes-{a,b}.js`, données sourcées
 * et calculs : `energie-ressort-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./energie-ressort-moteur";

export function EnergieRessortPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="energie-ressort"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="L’énergie de l’oscillateur solide-ressort"
      filieres="SM · PC · SVT"
      exercices="/pilote/energie-ressort/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de vitesse.</b> Un solide oscille au bout d’un ressort. À mi-chemin entre le bout et le centre,
            a-t-il la moitié de sa vitesse maximale&#8239;? Parie, puis compte l’énergie.
          </li>
          <li>
            <b>La suite de l’oscillateur élastique.</b> Même solide, même ressort, mêmes notations. Si tu n’as pas fait{" "}
            <a href="/pilote/oscillateur-elastique">cette leçon</a>, commence par elle.
          </li>
          <li>
            <b>Une figure qui sert partout.</b> Une parabole, une ligne, un point&#8239;: tu y lis les deux énergies à
            chaque position. Les mouvements sont calculés, puis ralentis.
          </li>
          <li>
            <b>Les sujets du bac.</b> SVT 2025, PC 2017 et 2015, SM 2023. La question SM est signalée&#8239;: tu peux la
            passer.
          </li>
        </>
      }
    />
  );
}
