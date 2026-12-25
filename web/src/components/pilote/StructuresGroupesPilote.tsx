"use client";

/**
 * StructuresGroupesPilote — la leçon maths « Lois et groupes » (format v3), sur le squelette commun ; réservée aux filières SM.
 * Première des deux leçons sur les structures algébriques : loi interne, neutre, symétrique, groupe, sous-groupe, homomorphisme.
 * Le moteur vit dans `structures-groupes-moteur.js` (scènes : `structures-groupes-scenes-{a,b}.js`, lois, calculs exacts et copies :
 * `structures-groupes-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./structures-groupes-moteur";

export function StructuresGroupesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="structures-groupes"
      matiere="Maths · 2ᵉ Bac"
      titre="Lois et groupes"
      filieres="SM-A · SM-B"
      exercices="/pilote/structures-groupes/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme d’abord.</b> On retourne et on fait tourner un matelas. En enchaînant ces gestes, peut-on en inventer un
            nouveau ? Une table de seize cases répond, et elle contient toute la leçon.
          </li>
          <li>
            <b>L’idée avant le mot.</b> Loi interne, neutre, symétrique, groupe : tu essaies avec des nombres, tu vois ce qui
            casse, puis le mot arrive.
          </li>
          <li>
            <b>Des preuves ligne par ligne.</b> Chaque preuve s’écrit devant toi, avec la raison de chaque ligne : le sous-groupe,
            l’homomorphisme, et le groupe reçu d’un autre.
          </li>
          <li>
            <b>Au bac.</b> L’exercice de 2024 (rattrapage) pas à pas, une question de 2020 à compléter, puis une question de 2024
            (normale) que tu rédiges sur papier et que tu compares.
          </li>
        </>
      }
    />
  );
}
