"use client";

import { useState } from "react";
import { useHydrated } from "@/lib/useHydrated";
import { nouvelleGraine } from "../../exercices/hasard";
import { ty } from "../outils";
import { GRAINE_DEPART } from "../../exercices-document/dipole-rc/calculs";
import { Ex1 } from "../../exercices-document/dipole-rc/Ex1";
import { Ex2 } from "../../exercices-document/dipole-rc/Ex2";
import { Ex3 } from "../../exercices-document/dipole-rc/Ex3";
import { ExS1 } from "../../exercices-document/suites/ExS1";
import { ExS2 } from "../../exercices-document/suites/ExS2";
import { ExG1 } from "./genetique/ExG1";
import { ExG2 } from "./genetique/ExG2";

type Exo = { n: string; titre: string; court: string; rendu: (graine: number) => React.ReactNode };

const NOTIONS: { nom: string; exos: Exo[] }[] = [
  {
    nom: "Dipôle RC",
    exos: [
      { n: "1", titre: "Lire τ sur la courbe", court: "Lire τ", rendu: (g) => <Ex1 key={`1-${g}`} graine={g} /> },
      { n: "2", titre: "Brancher l’oscilloscope", court: "Oscilloscope", rendu: (g) => <Ex2 key={`2-${g}`} graine={g} /> },
      { n: "3", titre: "Exercice de type bac", court: "Type bac", rendu: (g) => <Ex3 key={`3-${g}`} graine={g} /> },
    ],
  },
  {
    nom: "Suites",
    exos: [
      { n: "1", titre: "Construire les premiers termes", court: "Construire", rendu: (g) => <ExS1 key={`s1-${g}`} graine={g} /> },
      { n: "2", titre: "Exercice de type bac", court: "Type bac", rendu: (g) => <ExS2 key={`s2-${g}`} graine={g} /> },
    ],
  },
  {
    nom: "Génétique",
    exos: [
      { n: "1", titre: "Remplir l’échiquier de croisement", court: "Échiquier", rendu: (g) => <ExG1 key={`g1-${g}`} graine={g} /> },
      { n: "2", titre: "Exercice de type bac", court: "Type bac", rendu: (g) => <ExG2 key={`g2-${g}`} graine={g} /> },
    ],
  },
];

/**
 * « L’exercice se fait sur le document » : une figure collante à gauche (en haut sur téléphone),
 * l’énoncé et les questions qui défilent à côté. Trois notions, une même bibliothèque
 * (components/pilote/exercices-document). Maquette : rien n’est enregistré.
 */
export function MaquetteExercices() {
  const pret = useHydrated();
  // ?graine=…&notion=1&exo=1 : rouvrir un tirage précis (contrôles, captures)
  const q = (k: string) => (typeof window === "undefined" ? null : new URLSearchParams(window.location.search).get(k));
  const [notion, setNotion] = useState(() => Math.min(NOTIONS.length - 1, Math.max(0, Number(q("notion")) || 0)));
  const [exo, setExo] = useState(() => NOTIONS.map((nt, i) => (i === (Math.min(NOTIONS.length - 1, Math.max(0, Number(q("notion")) || 0))) ? Math.min(nt.exos.length - 1, Math.max(0, Number(q("exo")) || 0)) : 0)));
  const [graine, setGraine] = useState(() => Number(q("graine")) || GRAINE_DEPART);

  if (!pret) {
    return (
      <p className="text-body-sm text-secondary" aria-busy="true">
        {ty("Chargement des exercices…")}
      </p>
    );
  }

  return (
    <div className="mq-page ex-page" data-graine={graine} data-notion={NOTIONS[notion].nom}>
      <div className="ex-entete">
        <nav aria-label={ty("Choix de la notion")} className="ex-notions">
          {NOTIONS.map((nt, i) => (
            <button key={nt.nom} type="button" className="mq-seg ex-notion" aria-pressed={notion === i} onClick={() => setNotion(i)}>
              {ty(nt.nom)}
            </button>
          ))}
        </nav>
        <nav aria-label={ty("Choix de l’exercice")} className="ex-onglets">
          {NOTIONS[notion].exos.map((e, i) => (
            <button key={e.n} type="button" className="mq-seg ex-onglet" aria-pressed={exo[notion] === i} onClick={() => setExo((c) => c.map((v, k) => (k === notion ? i : v)))}>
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

      {NOTIONS.map((nt, i) =>
        nt.exos.map((e, k) => (
          <div key={`${i}-${k}`} hidden={notion !== i || exo[i] !== k}>
            {e.rendu(graine)}
          </div>
        )),
      )}
    </div>
  );
}
