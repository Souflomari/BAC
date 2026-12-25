"use client";

/**
 * PilesPilote : la leçon « Les piles » (format v3), quatrième leçon de chimie (chapitre C8), sur le squelette commun.
 * Le moteur vit dans `piles-moteur.js` (scènes : `piles-scenes-{a,b}.js`, données sourcées et calculs :
 * `piles-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./piles-moteur";

export function PilesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="piles"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Les piles"
      filieres="SM · PC · SVT"
      exercices="/pilote/piles/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une seule réaction, deux montages.</b> Dans un bécher, elle ne donne que de la chaleur. Dans une pile, les
            électrons passent par un fil&#8239;: tu construis ce montage pièce par pièce.
          </li>
          <li>
            <b>Tu calcules, tu ne coches pas.</b> Quand le bac demande un nombre, tu l’écris. Une erreur connue (minutes au
            lieu de secondes, électrons oubliés) est reconnue à son résultat, et nommée.
          </li>
          <li>
            <b>Selon ta filière.</b> Toute la leçon est au programme de SM, PC et SVT. Les quatre sujets cités sont des
            sujets de la filière PC.
          </li>
        </>
      }
    />
  );
}
