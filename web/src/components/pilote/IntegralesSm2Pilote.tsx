"use client";

/**
 * IntegralesSm2Pilote — la leçon maths « Sommes de Riemann et suites d’intégrales », programme SM (format v3), sur le
 * squelette commun. Le moteur vit dans `integrales-sm-2-moteur.js` (scènes : `integrales-sm-2-scenes-{a,c}.js`, nombres :
 * `integrales-sm-2-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./integrales-sm-2-moteur";

export function IntegralesSm2Pilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="integrales-sm-2"
      matiere="Maths · 2ᵉ Bac"
      titre="Sommes de Riemann et suites d’intégrales"
      filieres="SM"
      exercices="/pilote/integrales-sm-2/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Beaucoup de petits termes.</b> Chaque terme d’une somme tend vers 0, mais il y en a de plus en plus. Tu paries
            sur la limite, puis une figure la donne exactement.
          </li>
          <li>
            <b>Deux escaliers.</b> Des rectangles au-dessus et au-dessous d’une courbe se referment sur son aire&#8239;: tu apprends
            à reconnaître cette somme sous n’importe quel déguisement.
          </li>
          <li>
            <b>Des suites d’intégrales.</b> Leur sens, leur limite et une valeur approchée, sans calculer l’intégrale. Puis un
            volume autour de l’axe des ordonnées.
          </li>
          <li>
            <b>Ce que le bac demande.</b> Des questions des sujets SM 2022, 2023, 2024 et 2025, dont une à rédiger en entier.
          </li>
        </>
      }
    />
  );
}
