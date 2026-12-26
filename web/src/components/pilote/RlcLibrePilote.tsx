"use client";

/**
 * RlcLibrePilote : la leçon « Le circuit RLC série : oscillations libres » (format v3), troisième chapitre du
 * sous-domaine Électricité, sur le squelette commun. Le moteur vit dans `rlc-libre-moteur.js` (scènes :
 * `rlc-libre-scenes-{a,b,c,d}.js`, données sourcées et calculs : `rlc-libre-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./rlc-libre-moteur";

export function RlcLibrePilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="rlc-libre"
      matiere="Physique-chimie · 2ᵉ Bac"
      titre="Le circuit RLC série"
      filieres="SM · PC · SVT"
      exercices="/pilote/rlc-libre/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Une énigme, et son calcul.</b> Un condensateur qui se vide dans une bobine ne s’arrête pas à zéro&#8239;:
            sa tension passe sous zéro. Tu paries, tu suis le courant et l’énergie, puis tu écris l’équation, et tu
            reviens aux aiguilles de Savary à la fin.
          </li>
          <li>
            <b>Une figure pour plusieurs lectures.</b> Le circuit, la tension du condensateur et le courant se lisent
            au même instant&#8239;: chacun garde ce qu’il a. La même figure sert la période propre, l’énergie, l’effet de la
            résistance et l’entretien. Les valeurs sont calculées par le programme, aucune n’est recopiée à la main.
          </li>
          <li>
            <b>Le bac en ligne de mire.</b> Deux sujets de la série PC (2023 et 2025), cités avec leur barème. Les trois
            filières ont tout le chapitre, l’entretien compris.
          </li>
        </>
      }
    />
  );
}
