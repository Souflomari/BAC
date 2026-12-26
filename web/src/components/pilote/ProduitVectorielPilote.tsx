"use client";

/**
 * ProduitVectorielPilote : la leçon « Le produit vectoriel » (géométrie dans l'espace, 2 sur 2, format v3), sur le squelette commun.
 * Le moteur vit dans `produit-vectoriel-moteur.js` (scènes : `produit-vectoriel-scenes-{a,b}.js`, données et calculs :
 * `produit-vectoriel-outils.js`), sur `noyau.js`.
 */

import { PiloteCoquille, type PremiereEtape } from "./PiloteCoquille";
import { monterPilote } from "./produit-vectoriel-moteur";

export function ProduitVectorielPilote({ premiere }: { premiere?: PremiereEtape }) {
  return (
    <PiloteCoquille
      nom="produit-vectoriel"
      matiere="Maths · 2ᵉ Bac"
      titre="Le produit vectoriel"
      filieres="PC · SVT"
      exercices="/pilote/produit-vectoriel/exercices"
      monter={monterPilote}
      premiere={premiere}
      touches="← → pour avancer · 1 2 3 pour répondre"
      pourquoi={
        <>
          <li>
            <b>Un tabouret à trois pieds.</b> Trois points donnent un plan. La leçon « Plans et sphères » finissait sur cette
            question&#8239;: comment écrire ce plan sans vecteur normal&#8239;?
          </li>
          <li>
            <b>Un calcul qui se contrôle.</b> Une ligne cachée, deux produits croisés. Puis deux produits scalaires disent si tu
            t’es trompé.
          </li>
          <li>
            <b>Une longueur qui sert.</b> Elle donne l’aire d’un triangle, puis la distance d’un point à une droite.
          </li>
          <li>
            <b>Les sujets du bac.</b> L’exercice de la session normale 2022, commenté&#8239;; celui de 2023, que tu mènes en entier.
          </li>
        </>
      }
    />
  );
}
