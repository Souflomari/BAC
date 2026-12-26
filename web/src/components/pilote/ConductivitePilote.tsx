"use client";

/**
 * ConductivitePilote — la leçon de chimie « La conductivité d’une solution » (format v3, PC, SM et SVT), sur le squelette
 * commun. Le moteur vit dans `conductivite-moteur.js` (scènes : `conductivite-scenes-{a,b}.js`, nombres :
 * `conductivite-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./conductivite-moteur";

export function ConductivitePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="conductivite"
      matiere="Chimie · 2ᵉ Bac"
      titre="La conductivité d’une solution"
      filieres="PC, SM et SVT"
      exercices="/pilote/conductivite/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Autant d’ions, deux conductivités.</b> Tu paries, puis tu découvres pourquoi certains ions conduisent bien mieux
            que d’autres.
          </li>
          <li>
            <b>Une somme, une unité.</b> Tu calcules σ et G, et tu apprends à éviter le piège du litre et du mètre cube.
          </li>
          <li>
            <b>Une mesure qui en dit long.</b> Avec σ, tu retrouves le taux d’avancement final, le pH, puis pK<sub>A</sub>.
          </li>
          <li>
            <b>Ce que le bac demande.</b> Des questions des sujets PC 2010, 2013, 2015 et 2019, dont une à rédiger en entier.
          </li>
        </>
      }
    />
  );
}
