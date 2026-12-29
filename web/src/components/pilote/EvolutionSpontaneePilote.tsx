"use client";

/**
 * EvolutionSpontaneePilote : la leçon « Évolution spontanée d’un système chimique » (format v3), troisième leçon
 * de chimie (chapitre C7), sur le squelette commun. Le moteur vit dans `evolution-spontanee-moteur.js`
 * (scènes : `evolution-spontanee-scenes-{a,b}.js`, données sourcées et calculs : `evolution-spontanee-outils.js`),
 * sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./evolution-spontanee-moteur";

export function EvolutionSpontaneePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="evolution-spontanee"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Évolution spontanée d’un système chimique"
      filieres="SM · PC · SVT"
      exercices="/pilote/evolution-spontanee/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Un sens qui se calcule.</b> Une même réaction, écrite une fois pour toutes, avance dans un sens ou dans
            l’autre selon le mélange. Tu compares le quotient de réaction de départ <i>Q</i><sub>r,i</sub> à la
            constante d’équilibre <i>K</i>&#8239;: au cours du temps, <i>Q</i><sub>r</sub> tend vers <i>K</i>.
          </li>
          <li>
            <b>Un seul curseur, deux lectures.</b> Les quantités de matière et la place de <i>Q</i><sub>r</sub> sur un
            axe en puissances de 10 bougent ensemble&#8239;; toutes les valeurs sont calculées par le programme, jamais
            recopiées.
          </li>
          <li>
            <b>Selon ta filière.</b> Toute la leçon est au programme de SM, PC et SVT. Les trois sujets cités sont des
            sujets de la filière PC&#8239;; seule leur première question (le sens) est traitée ici, la suite relève du
            chapitre des piles.
          </li>
        </>
      }
    />
  );
}
