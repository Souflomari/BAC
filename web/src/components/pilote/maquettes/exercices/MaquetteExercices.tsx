"use client";

import { useState } from "react";
import { useHydrated } from "@/lib/useHydrated";
import { nouvelleGraine } from "../../exercices/hasard";
import { ty } from "../outils";
import { GRAINE_DEPART } from "./calculs";
import { Ex1 } from "./Ex1";
import { Ex2 } from "./Ex2";
import { Ex3 } from "./Ex3";

const EXOS = [
  { n: "1", titre: "Lire τ sur la courbe", court: "Lire τ" },
  { n: "2", titre: "Brancher l’oscilloscope", court: "Oscilloscope" },
  { n: "3", titre: "Exercice de type bac", court: "Type bac" },
];

/**
 * « L’exercice se fait sur le document » : une figure collante à gauche (en haut sur téléphone),
 * l’énoncé et les questions qui défilent à côté. Maquette : rien n’est enregistré.
 */
export function MaquetteExercices() {
  const pret = useHydrated();
  const [exo, setExo] = useState(0);
  const [graine, setGraine] = useState(GRAINE_DEPART);

  if (!pret) {
    return (
      <p className="text-body-sm text-secondary" aria-busy="true">
        {ty("Chargement des exercices…")}
      </p>
    );
  }

  return (
    <div className="mq-page ex-page" data-graine={graine}>
      <div className="ex-entete">
        <nav aria-label={ty("Choix de l’exercice")} className="ex-onglets">
          {EXOS.map((e, i) => (
            <button key={e.n} type="button" className="mq-seg ex-onglet" aria-pressed={exo === i} onClick={() => setExo(i)}>
              <span className="ex-onglet-n">{e.n}</span>
              <span className="ex-onglet-t">{ty(e.titre)}</span>
              <span className="ex-onglet-c">{ty(e.court)}</span>
            </button>
          ))}
        </nav>
        <div className="ex-tirage">
          <button type="button" className="mq-btn" onClick={() => setGraine(nouvelleGraine())}>
            Nouveaux nombres
          </button>
          <span className="ex-graine">Tirage n°&nbsp;{graine}</span>
        </div>
      </div>

      <div hidden={exo !== 0}>
        <Ex1 key={`1-${graine}`} graine={graine} />
      </div>
      <div hidden={exo !== 1}>
        <Ex2 key={`2-${graine}`} graine={graine} />
      </div>
      <div hidden={exo !== 2}>
        <Ex3 key={`3-${graine}`} graine={graine} />
      </div>
    </div>
  );
}
