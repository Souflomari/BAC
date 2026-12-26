"use client";

/**
 * ChuteVerticalePilote : la leçon « La chute verticale » (leçon vitrine), sur le squelette commun. Le moteur vit dans
 * `chute-verticale-moteur.js` (scènes : `chute-verticale-scenes-*.js` ; gestes : `gestes.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./chute-verticale-moteur";

export function ChuteVerticalePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="chute-verticale"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="La chute verticale"
      filieres="SM · PC · SVT (partie sans frottement)"
      exercices="/pilote/chute-verticale/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre · Espace, tenu, pour faire tomber la bille"
      pourquoi={
        <>
          <li>
            <b>Une énigme, et sa réponse.</b> Une goutte de pluie tombe de 1500&#8239;m. Pourquoi n’arrive-t-elle pas à
            plus de 600&#8239;km/h&#8239;? La leçon y répond.
          </li>
          <li>
            <b>La figure d’abord.</b> Tu traces la vitesse d’une bille dans l’huile, puis tu la fais tomber de ta main et
            tu compares.
          </li>
          <li>
            <b>Le bac en ligne de mire.</b> Chute libre, équation différentielle, vitesse limite, méthode d’Euler, des
            extraits réels et une réponse rédigée sur feuille puis comparée.
          </li>
        </>
      }
    />
  );
}
