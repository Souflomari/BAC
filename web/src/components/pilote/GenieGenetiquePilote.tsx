"use client";

/**
 * GenieGenetiquePilote — la leçon SVT « Le génie génétique » (format v3), suite de « Du gène à la
 * protéine », sur le squelette commun.
 * Le moteur vit dans `genie-genetique-moteur.js`, sur `noyau.js` ; les scènes dans
 * `genie-genetique-scenes-{a,b,c}.js`, les séquences et tous les nombres dans `genie-genetique-outils.js`,
 * les fiches de mots dans `genie-genetique-mots.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./genie-genetique-moteur";

export function GenieGenetiquePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="genie-genetique"
      matiere="SVT · 2ᵉ Bac"
      titre="Le génie génétique"
      filieres="SVT"
      exercices="/pilote/genie-genetique/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme de la nature.</b> Des cellules de plante qui se divisent sans arrêt, sans aucune bactérie : tu paries
            sur la cause, puis tu vois comment une bactérie transfère un segment de son ADN.
          </li>
          <li>
            <b>Couper et coller, de tes mains.</b> Tu trouves le site d’une enzyme de restriction, tu prédis la coupure en
            décalé, tu vois pourquoi il faut la même enzyme des deux côtés. Chaque séquence affichée est calculée.
          </li>
          <li>
            <b>Le schéma et le bac.</b> Les six étapes du transfert d’un gène à une bactérie, à légender comme au bac, puis un
            exercice construit sur la forme des sujets et une question réelle de la Partie I.
          </li>
        </>
      }
    />
  );
}
