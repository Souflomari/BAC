"use client";

/**
 * GenetiqueHumainePilote : la leçon SVT « La génétique humaine : arbres généalogiques, hérédité liée au sexe,
 * caryotypes » (format v3), sur le squelette commun, suite des leçons sur la méiose et la transmission.
 * Le moteur vit dans `genetique-humaine-moteur.js` (scènes : `genetique-humaine-scenes-{a,b,c}.js`, outils et
 * nombres : `genetique-humaine-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./genetique-humaine-moteur";

export function GenetiqueHumainePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="genetique-humaine"
      matiere="SVT · 2ᵉ Bac"
      titre="La génétique humaine"
      filieres="SVT · SM-A"
      exercices="/pilote/genetique-humaine/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme royale.</b> Un fils de la reine Victoria est hémophile, pas ses trois frères. Tu paries
            d’abord d’où vient l’allèle, puis tu le prouves sur un arbre.
          </li>
          <li>
            <b>Un arbre détective.</b> Un couple et son enfant tranchent : un test pour la dominance, un autre pour le
            chromosome. Les modes qui restent possibles sont calculés, jamais recopiés.
          </li>
          <li>
            <b>Des chromosomes qu’on compte.</b> Tu ranges un caryotype, tu étiquettes les gamètes d’une
            non-disjonction, puis tu écris la formule d’un syndrome.
          </li>
          <li>
            <b>La rigueur du bac.</b> Deux arbres de vrais sujets, avec le barème imprimé du corrigé : un exemple
            commenté, puis un que tu complètes.
          </li>
        </>
      }
    />
  );
}
