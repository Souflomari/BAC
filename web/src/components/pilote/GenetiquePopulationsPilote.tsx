"use client";

/**
 * GenetiquePopulationsPilote : la leçon SVT « Génétique des populations : l'équilibre de Hardy-Weinberg »
 * (format v3), sur le squelette commun, suite des leçons sur la transmission des caractères et la génétique
 * humaine. Le moteur vit dans `genetique-populations-moteur.js` (scènes : `genetique-populations-scenes-{a,b,c}.js`,
 * outils et nombres : `genetique-populations-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./genetique-populations-moteur";

export function GenetiquePopulationsPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="genetique-populations"
      matiere="SVT · 2ᵉ Bac"
      titre="Génétique des populations"
      filieres="SVT · SM-A"
      exercices="/pilote/genetique-populations/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme sur les porteurs.</b> Une maladie touche une naissance sur 10{"\u202F"}000. Tu paries d’abord combien
            de porteurs sains se cachent derrière un malade, puis tu le calcules.
          </li>
          <li>
            <b>L’échiquier d’une population.</b> Les ½ de Mendel laissent la place à p et à q. Tu remplis les cases une à
            une, puis tu vois que la fréquence d’un allèle ne bouge plus.
          </li>
          <li>
            <b>Un équilibre qui se teste.</b> Observés contre théoriques, classe par classe. Tu calcules p, puis les
            effectifs que Hardy-Weinberg prévoit, puis tu conclus.
          </li>
          <li>
            <b>La rigueur du bac.</b> Deux exercices de sujets réels, avec le barème imprimé du corrigé. Un exemple
            commenté, puis un que tu complètes.
          </li>
        </>
      }
    />
  );
}
