"use client";

/**
 * AtomePilote : la leçon « L'atome et la mécanique de Newton » (format v3), sur le squelette commun.
 * Le moteur vit dans `atome-moteur.js` (scènes : `atome-scenes-{a,b}.js`, données sourcées et calculs :
 * `atome-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./atome-moteur";

export function AtomePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="atome"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="L’atome et la mécanique de Newton"
      filieres="SM · PC"
      exercices="/pilote/atome/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de lampe.</b> Une lampe à filament donne toutes les couleurs. Que donne une lampe à hydrogène&#8239;?
            Parie, puis explique.
          </li>
          <li>
            <b>Une loi qui ne suffit plus.</b> Newton prévoit très bien les satellites. Tu vas voir ce qu’il prévoit pour un
            atome, et où cela ne va plus.
          </li>
          <li>
            <b>Une échelle d’énergies.</b> Des niveaux, des photons, une seule relation. Tu calcules toi-même les longueurs
            d’onde.
          </li>
          <li>
            <b>Les sujets du bac.</b> PC 2015, SM 2013 et 2017. Les leçons sur <a href="/pilote/noyaux">les noyaux</a> et sur{" "}
            <a href="/pilote/lumiere">la lumière</a> aident, mais ce qu’il faut est rappelé.
          </li>
        </>
      }
    />
  );
}
