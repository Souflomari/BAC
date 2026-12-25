"use client";

/**
 * RlcForcePilote : la leçon « Le circuit RLC série : le régime sinusoïdal forcé » (format v3), quatrième chapitre du
 * sous-domaine Électricité, suite directe de « Le circuit RLC série : oscillations libres ». Filières SM-A et SM-B
 * seulement. Le moteur vit dans `rlc-force-moteur.js` (scènes : `rlc-force-scenes-{a,b,c,d}.js`, données sourcées et
 * calculs : `rlc-force-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./rlc-force-moteur";

export function RlcForcePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="rlc-force"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Circuit RLC en régime forcé"
      filieres="SM"
      exercices="/pilote/rlc-force/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme, et son balayage.</b> Un GBF remplace l’interrupteur&#8239;: le courant oscille au rythme du
            GBF, pas au sien. Tu paries, tu fais varier la fréquence, et tu vois la courbe de résonance se dessiner.
          </li>
          <li>
            <b>Une figure pour plusieurs lectures.</b> La même courbe sert la résonance, l’effet de la résistance, la
            bande passante et le facteur de qualité. Les valeurs sont calculées par le programme, aucune n’est
            recopiée à la main.
          </li>
          <li>
            <b>Le bac en ligne de mire.</b> Un exercice sur les valeurs du sujet SM 2026 N, signalé comme un exercice de
            la leçon et non comme le texte du sujet. Ce chapitre est au programme des filières SM seulement.
          </li>
        </>
      }
    />
  );
}
