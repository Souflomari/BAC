"use client";

/**
 * ModulationPilote : la leçon « Ondes électromagnétiques et modulation d'amplitude » (format v3), sur le squelette commun.
 * Le moteur vit dans `modulation-moteur.js` (scènes : `modulation-scenes-{a,b,c}.js`, données sourcées et calculs :
 * `modulation-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./modulation-moteur";

export function ModulationPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="modulation"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Ondes électromagnétiques et modulation d’amplitude"
      filieres="SM · PC"
      exercices="/pilote/modulation/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de cadran.</b> Un poste est réglé sur 540&#8239;kHz et fait entendre une voix de quelques centaines de
            hertz&#8239;: tu paries sur le son, puis la leçon cherche ce que veut dire 540&#8239;kHz.
          </li>
          <li>
            <b>Un écran qui se lit.</b> Le multiplieur donne à l’amplitude la forme du message&#8239;: tu lis la porteuse, le message, le
            taux de modulation, puis tu casses la modulation pour voir ce qu’il faut éviter. Les figures sont des modèles
            calculés, pas des mesures.
          </li>
          <li>
            <b>De l’antenne au haut-parleur.</b> Le spectre, le circuit bouchon qui choisit la station, la diode et le condensateur qui
            suivent l’enveloppe, le condensateur en série qui ôte la composante continue.
          </li>
          <li>
            <b>Les sujets du bac.</b> Un exemple commenté (PC, normale 2023) et un second que tu complètes (PC, normale 2025), avec les
            énoncés et barèmes imprimés des sujets.
          </li>
        </>
      }
    />
  );
}
