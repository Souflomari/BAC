"use client";

/**
 * DerivationPilote — la leçon maths « Dérivation et étude de fonctions », partie A du chapitre
 * « dérivation et étude de fonctions » (deuxième leçon vitrine), sur le squelette commun.
 * Le moteur vit dans `derivation-moteur.js` (scènes : `derivation-scenes-*.js`, outils et
 * nombres : `derivation-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./derivation-moteur";

export function DerivationPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="derivation"
      matiere="Maths · 2ᵉ Bac"
      titre="Dérivation et étude de fonctions"
      filieres="SM · PC · SVT"
      exercices="/pilote/derivation/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre · Espace, tenu, pour les gestes"
      pourquoi={
        <>
          <li>
            <b>Une énigme, et sa réponse.</b> Berlin, 2009, le record du monde du 100 mètres. À quel instant le coureur
            va-t-il le plus vite&#8239;? Tu le trouves à la fin, de ta main, puis par le calcul.
          </li>
          <li>
            <b>La figure d’abord, la formule ensuite.</b> Tu traces ta courbe avant de voir la vraie. Tu zoomes jusqu’à
            voir la tangente, tu la fais avancer, et sa pente dessine la fonction dérivée <i>f</i>′.
          </li>
          <li>
            <b>Le bac en ligne de mire.</b> Règles de calcul, variations, concavité, optimisation, branches infinies,
            deux extraits réels (2021 et 2020), et une réponse rédigée sur feuille puis comparée au corrigé.
          </li>
          <li>
            <b>Deux leçons.</b> Celle-ci couvre toute la dérivation et l’étude de fonctions. La suivante traite la
            fonction réciproque, puis Rolle et les accroissements finis (SM).
          </li>
        </>
      }
    />
  );
}
