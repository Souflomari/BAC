"use client";

/**
 * LnFonctionPilote — la leçon maths « La fonction logarithme népérien : étude et limites », seconde séance du
 * logarithme (format v3), sur le squelette commun.
 * Le moteur vit dans `ln-fonction-moteur.js` (scènes : `ln-fonction-scenes-{a,b,c}.js`, outils et nombres :
 * `ln-fonction-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./ln-fonction-moteur";

export function LnFonctionPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="ln-fonction"
      matiere="Maths · 2ᵉ Bac"
      titre={"La fonction logarithme népérien\u202f: étude et limites"}
      filieres="SM · PC · SVT"
      exercices="/pilote/ln-fonction/exercices"
      monter={monterPilote}
      premiere={premiere}
      pourquoi={
        <>
          <li>
            <b>Une énigme de feuille d’abord.</b> Sur une feuille, 1 cm par unité, jusqu’où faut-il prolonger l’axe pour que la
            courbe de ln monte à 25&#8239;cm&#8239;? Tu paries, tu choisis la hauteur, et deux questions restent ouvertes jusqu’au
            retour de l’énigme.
          </li>
          <li>
            <b>De près, ln est sa tangente&#8239;; de loin, elle est écrasée par toute droite.</b> L’inégalité ln&#8239;x&#8239;≤&#8239;x&#8239;−&#8239;1
            sert trois fois&#8239;: la position de la courbe, la limite de ln&#8239;x&#8239;/&#8239;x, le retour à l’énigme.
          </li>
          <li>
            <b>Ce que le bac demande.</b> Les limites logarithmiques de base, la dérivée de ln&#8239;u, l’étude complète d’une
            fonction avec ln. La leçon finit sur deux extraits du bac 2021 et 2023, cités avec leur barème.
          </li>
          <li>
            <b>Une suite de «&#8239;Pourquoi ln&#8239;».</b> Elle suppose la première séance. Le logarithme décimal (PC, SVT) est
            proposé en SM&#8239;: tu peux le passer.
          </li>
        </>
      }
    />
  );
}
