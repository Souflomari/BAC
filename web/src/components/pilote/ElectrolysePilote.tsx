"use client";

/**
 * ElectrolysePilote : la leçon « L’électrolyse » (format v3 vitrine), chapitre C9, sur le squelette commun.
 * Le moteur vit dans `electrolyse-moteur.js` (scènes : `electrolyse-scenes-{a,b}.js`, données sourcées et calculs :
 * `electrolyse-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./electrolyse-moteur";

export function ElectrolysePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="electrolyse"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="L’électrolyse"
      filieres="SM · PC"
      exercices="/pilote/electrolyse/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Le générateur choisit le sens, la charge choisit la quantité.</b> Tu forces une pile à l’envers, puis tu
            comptes les électrons pour savoir combien de métal se dépose.
          </li>
          <li>
            <b>Tu calcules, tu ne coches pas.</b> Quand le bac demande un nombre, tu l’écris. Une erreur connue (minutes au
            lieu de secondes, électrons oubliés) est reconnue à son résultat, et nommée.
          </li>
          <li>
            <b>Selon ta filière.</b> Au programme de SM et PC, pas de SVT. Les sujets cités sont de la filière PC.
          </li>
        </>
      }
    />
  );
}
