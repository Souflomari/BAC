"use client";

import type { ReactNode } from "react";
import { Calques, type Calque } from "../../../exercices-document/Calques";
import { Repere, Trace, useRepere } from "../../../exercices-document/Repere";
import { Txt } from "../../../exercices-document/svg";
import { nf } from "../../../exercices-document/maths";
import type { Suite } from "./calculsSuites";

/**
 * Le document des suites : la courbe y = f(x), la droite y = x, et ce qu'on y pose (escalier, poignées).
 * Les fonctions `geste`, `termeSurAxe` et `escalierDonne` disent l'escalier en calques déclaratifs.
 */

const PT = { type: "point" as const, r: 7, classe: "ex-pt-fige" };

/** Le geste s (0 : monter jusqu'à la courbe ; 1 : reporter sur y = x ; 2 : redescendre sur l'axe) du terme n. */
export function geste(S: Suite, n: number, s: 0 | 1 | 2, de: number, style: "eleve" | "pointille" | "donne", etiqueter = true, leve = 0): Calque[] {
  const a = S.u[n];
  const b = S.u[n + 1];
  const trait = [
    { a: [a, 0], b: [a, b] },
    { a: [a, b], b: [b, b] },
    { a: [b, b], b: [b, 0] },
  ][s] as { a: [number, number]; b: [number, number] };
  const fin = trait.b;
  return [
    // `leve` : les verticales pointillées s'arrêtent à cette hauteur (px du viewBox) au-dessus de l'axe, pour laisser lisibles les étiquettes u_n
    { type: "trait", de, a: trait.a, b: trait.b, style, ...(leve && s === 0 ? { da: [0, -leve] as [number, number] } : {}), ...(leve && s === 2 ? { db: [0, -leve] as [number, number] } : {}) },
    ...(style === "eleve" ? [{ ...PT, de, at: fin } as Calque] : []),
    ...(s === 2 && etiqueter ? [termeSurAxe(S, n + 1, de, style !== "pointille")] : []),
  ];
}

/** « u_n » écrit au-dessus de l'axe, à deux hauteurs en alternance pour que deux termes voisins ne se chevauchent pas. */
export function termeSurAxe(S: Suite, n: number, de: number, encre = true): Calque {
  return { type: "etiquette", de, at: [S.u[n], 0], texte: `u_${n}`, dx: 8, dy: -(12 + 36 * (n % 2)), classe: encre ? "ex-t" : "ex-tc" };
}

/** L'escalier des termes u_0 … u_k, donné avec le document. */
export function escalierDonne(S: Suite, k: number): Calque[] {
  const l: Calque[] = [termeSurAxe(S, 0, 0)];
  for (let n = 0; n < k; n++) for (const s of [0, 1, 2] as const) l.push(...geste(S, n, s, 0, "donne"));
  return l;
}

function Lignes({ lignes }: { lignes: string[] }) {
  const { plot } = useRepere();
  return (
    <>
      {lignes.map((t, i) => (
        <Txt key={i} x={plot.x0} y={36 + 34 * i} s={t} cls={i === 0 ? "ex-tm" : "ex-tc"} />
      ))}
    </>
  );
}

export function DocSuite({ S, legende, lignes = [], children }: { S: Suite; legende: string; lignes?: string[]; children?: ReactNode }) {
  // l'étiquette de la courbe se pose là où elle gêne le moins : le plus loin possible des termes de l'escalier
  const xc = [0.1, 0.25, 0.4, 0.55, 0.7, 0.85].map((f) => f * S.D).reduce((m, x) => (Math.min(...S.u.slice(0, 6).map((u) => Math.abs(u - x))) > Math.min(...S.u.slice(0, 6).map((u) => Math.abs(u - m))) ? x : m));
  return (
    <Repere
      x={[0, S.D]}
      y={[0, S.D]}
      pasX={S.pas}
      pasY={S.pas}
      echelleEgale
      largeur={520}
      marges={{ g: 84, d: 24, h: lignes.length ? 126 : 48, b: 76 }}
      etiquetteX="x"
      etiquetteY="y"
      legende={legende}
      titre={`Document : la courbe y = f(x) et la droite y = x, de 0 à ${nf(S.D)} sur les deux axes.`}
    >
      <Trace f={(x) => x} classe="ex-droite" />
      <Trace f={S.f} />
      <Lignes lignes={lignes} />
      {children}
      <Calques
        etiquettesDessus
        etape={0}
        classe=""
        liste={[
          { type: "etiquette", de: 0, at: [S.D, S.D], texte: "y = x", dy: -14, ancre: "end", classe: "ex-t" },
          { type: "etiquette", de: 0, at: [xc, S.f(xc)], texte: "C_f", dy: -14, classe: "ex-t" },
        ]}
      />
    </Repere>
  );
}
