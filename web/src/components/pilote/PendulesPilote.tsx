"use client";

/**
 * PendulesPilote : la leçon « Les pendules : torsion, pesant et simple » (format v3), sur le squelette commun.
 * Le moteur vit dans `pendules-moteur.js` (scènes : `pendules-scenes-{a,b}.js`, données sourcées et calculs :
 * `pendules-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./pendules-moteur";

export function PendulesPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="pendules"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Les pendules"
      filieres="SM · PC"
      exercices="/pilote/pendules/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme de longueurs.</b> Une barre de 60 cm pend par son bout. Quel fil, avec une bille au bout, bat
            exactement avec elle&#8239;? Parie, puis calcule.
          </li>
          <li>
            <b>Une seule équation.</b> Un fil qui se tord, une barre qui pèse, une bille au bout d’un fil&#8239;: l’équation
            est celle <a href="/pilote/oscillateur-elastique">du ressort</a>. La loi vient de{" "}
            <a href="/pilote/rotation">la rotation</a>.
          </li>
          <li>
            <b>Des pendules calculés.</b> Tous les mouvements sont à l’échelle et en temps réel, même aux grands angles, où
            la formule ne suffit plus.
          </li>
          <li>
            <b>Les sujets du bac.</b> PC 2013, 2014 et 2025, SM 2012. Tu tapes tes calculs, et tu rédiges une réponse
            entière. La partie propre à SM est signalée&#8239;: en PC, tu peux la passer.
          </li>
        </>
      }
    />
  );
}
