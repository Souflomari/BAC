"use client";

/**
 * TviPilote — la leçon maths « Le théorème des valeurs intermédiaires », seconde partie du chapitre « limites
 * et continuité » (format v3), sur le squelette commun.
 * Le moteur vit dans `tvi-moteur.js` (scènes : `tvi-scenes-{a,c}.js`, outils et nombres :
 * `tvi-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./tvi-moteur";

export function TviPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="tvi"
      matiere="Maths · 2ᵉ Bac"
      titre="Le théorème des valeurs intermédiaires"
      filieres="SM · PC · SVT"
      exercices="/pilote/tvi/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme de sentier d’abord.</b> Un randonneur monte, puis redescend par le même chemin&#8239;: passe-t-il
            forcément à la même heure au même endroit&#8239;? Tu paries, tu changes son rythme, et deux questions restent
            ouvertes jusqu’au retour de l’énigme.
          </li>
          <li>
            <b>Ce que le théorème promet, et ce qu’il ne promet pas.</b> Une fonction continue sur un intervalle prend toute
            valeur entre deux de ses valeurs, au moins une fois. Pour une seule fois, il faut la stricte monotonie.
          </li>
          <li>
            <b>Ce que le bac demande.</b> L’existence et l’unicité d’une solution, l’image d’un intervalle, le signe et
            l’encadrement d’une solution. La leçon finit sur deux extraits du bac 2021 et 2024, cités avec leur barème.
          </li>
          <li>
            <b>Deux leçons.</b> Celle-ci suit la continuité en un point, vue dans «&#8239;Les limites&#8239;». La méthode de
            dichotomie est réservée à la filière SM.
          </li>
        </>
      }
    />
  );
}
