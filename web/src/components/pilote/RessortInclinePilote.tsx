"use client";

/**
 * RessortInclinePilote : la leçon « Le ressort vertical ou incliné » (format v3), sur le squelette commun.
 * Le moteur vit dans `ressort-incline-moteur.js` (scènes : `ressort-incline-scenes-{a,b}.js`, données sourcées
 * et calculs : `ressort-incline-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./ressort-incline-moteur";

export function RessortInclinePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="ressort-incline"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Le ressort vertical ou incliné"
      filieres="SM · PC"
      exercices="/pilote/ressort-incline/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de rythme.</b> Le même ressort, à plat, sur une pente, à la verticale. Lequel bat le plus
            vite&#8239;? Parie, puis compte les forces.
          </li>
          <li>
            <b>La suite de deux leçons.</b> Même ressort, mêmes notations. Si tu ne les as pas faites, commence par{" "}
            <a href="/pilote/oscillateur-elastique">l’oscillateur élastique</a>, puis{" "}
            <a href="/pilote/energie-ressort">l’énergie du ressort</a>.
          </li>
          <li>
            <b>Un piège à la fois.</b> L’allongement, le signe de la force, l’angle, l’énergie nulle&#8239;: chaque erreur
            fréquente a sa question.
          </li>
          <li>
            <b>Les sujets du bac.</b> SM 2024, 2017, 2025 et 2018. La notion est aussi au programme PC. Dans les
            sujets que nous avons lus, le saut à l’élastique n’est tombé qu’en SM&#8239;: en PC, tu peux le passer.
          </li>
        </>
      }
    />
  );
}
