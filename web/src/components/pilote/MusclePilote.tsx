"use client";

/**
 * MusclePilote : la leçon SVT « Le muscle strié squelettique : contraction et régénération de l’ATP » (leçon vitrine, ADR 0054),
 * sur le squelette commun, suite de la leçon sur la respiration et la fermentation.
 * Le moteur vit dans `muscle-moteur.js` (scènes : `muscle-scenes-{a,b,c,d}.js`, outils et nombres :
 * `muscle-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./muscle-moteur";

export function MusclePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="muscle"
      matiere="SVT · 2ᵉ Bac"
      titre="Le muscle strié squelettique"
      filieres="SVT · PC"
      exercices="/pilote/muscle/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Le nerf, c’est toi.</b> Chaque appui de ton pouce fait bondir un muscle. Tu fais des bosses, tu les rapproches, puis tu
            tiens le poids en l’air.
          </li>
          <li>
            <b>Une énigme.</b> On retire son ATP à une fibre contractée. Que fait-elle&#8239;? Tu paries d’abord, et tu trouves la raison
            toi-même.
          </li>
          <li>
            <b>Une descente, puis une machine.</b> Tu descends du muscle jusqu’au sarcomère, tu le mesures, et tu fais marcher la tête
            de myosine qui le raccourcit.
          </li>
          <li>
            <b>De vraies questions du bac.</b> Trois sujets, cités mot pour mot, dont une réponse à rédiger et à comparer au corrigé.
          </li>
        </>
      }
    />
  );
}
