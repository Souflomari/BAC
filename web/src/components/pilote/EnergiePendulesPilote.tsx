"use client";

/**
 * EnergiePendulesPilote : la leçon « L’énergie des pendules » (format v3), sur le squelette commun.
 * Le moteur vit dans `energie-pendules-moteur.js` (scènes : `energie-pendules-scenes-{a,b}.js`, données sourcées et calculs :
 * `energie-pendules-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./energie-pendules-moteur";

export function EnergiePendulesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="energie-pendules"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="L’énergie des pendules"
      filieres="SM · PC"
      exercices="/pilote/energie-pendules/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une barre qu’on lance.</b> Lancée d’en bas, elle monte et revient. Lancée deux fois plus vite, que
            fait-elle&#8239;? Parie, puis réponds avec un dessin.
          </li>
          <li>
            <b>La même cuvette que le ressort.</b> Un fil tordu garde l’énergie comme{" "}
            <a href="/pilote/energie-ressort">un ressort étiré</a>. Une barre qui monte aussi, aux petits angles. Les
            solides sont ceux de <a href="/pilote/pendules">la leçon sur les pendules</a>.
          </li>
          <li>
            <b>Une figure à lire.</b> La courbe donne l’énergie potentielle, la ligne donne l’énergie mécanique. Entre les
            deux, tu lis la vitesse.
          </li>
          <li>
            <b>Les sujets du bac.</b> PC 2015, 2016, 2019, 2023 et 2025, SM 2010 et 2019. Tu tapes tes calculs, et tu
            rédiges une réponse entière. La partie propre à SM est signalée&#8239;: en PC, tu peux la passer.
          </li>
        </>
      }
    />
  );
}
