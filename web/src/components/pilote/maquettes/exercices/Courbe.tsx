"use client";

import { Calques, type Calque } from "../../exercices-document/Calques";
import { PointSurCourbe, PointSurDroite } from "../../exercices-document/Poignees";
import { Horizontale, Repere, Trace, useRepere } from "../../exercices-document/Repere";
import { Txt } from "../../exercices-document/svg";
import { nf } from "../../exercices-document/maths";
import { Tirage1, P63, uC } from "./calculs";

/**
 * Le document de l'exercice 1 et de l'exercice 3 : la courbe de charge u_C(t) sur un quadrillage gradué,
 * l'asymptote u = E en pointillé. L'élève y lit (repère mobile), y trace (extrémité de la tangente) ;
 * la correction se dessine par-dessus, en teinte de figure, par « calques ».
 * Tout est calculé à partir du tirage : rien n'est placé à la main.
 */

export type CalquesRC = { repere: boolean; tangente: boolean; ligneC: boolean };
export type EtatRepere = { t: number; actif: boolean; fige: boolean; visible: boolean };
export type EtatTangente = { tH: number; actif: boolean; fige: boolean; visible: boolean };

type Props = {
  T: Tirage1;
  /** « E = 12 V » écrit au bout de l'asymptote (exercice 1) ou laissé à lire (exercice 3) */
  etiqueterE: boolean;
  repere: EtatRepere;
  onRepere: (t: number) => void;
  tangente: EtatTangente;
  onTangente: (t: number) => void;
  calques: CalquesRC;
  /** ce que dit la ligne de lecture en haut du document */
  lecture: "repere" | "tangente" | "aucune";
  legende: string;
};

/** Les calques de correction, dits une fois : à l'étape 1 le repère à 63 %, à l'étape 2 la tangente, à l'étape 3 la cote de τ. */
function calquesDe(T: Tirage1, c: CalquesRC): Calque[] {
  const yBr = 0.1 * T.E;
  return [
    { type: "trait", de: 1, a: [0, P63 * T.E], b: [T.tau, P63 * T.E] },
    { type: "trait", de: 1, a: [T.tau, P63 * T.E], b: [T.tau, 0] },
    { type: "point", de: 1, at: [T.tau, P63 * T.E] },
    { type: "etiquette", de: 1, at: [T.tau, P63 * T.E], texte: `${nf(P63, 2)} E`, dx: 16, dy: 36 },
    { type: "etiquette", de: 1, at: [T.tau, 0], texte: "τ", dx: 12, dy: -12 },
    { type: "trait", de: 2, a: [0, 0], b: [T.tau, T.E], style: "plein" },
    { type: "trait", de: 2, a: [T.tau, T.E], b: [T.tau, 0] },
    { type: "point", de: 2, at: [T.tau, T.E] },
    { type: "etiquette", de: 2, at: [T.tau, T.E], texte: "tangente", dx: 16, dy: 34 },
    { type: "trait", de: 3, a: [0, yBr], b: [T.tau, yBr], style: "plein" },
    { type: "trait", de: 3, a: [0, yBr], b: [0, yBr], style: "plein", da: [0, -9], db: [0, 9] },
    { type: "trait", de: 3, a: [T.tau, yBr], b: [T.tau, yBr], style: "plein", da: [0, -9], db: [0, 9] },
    ...(c.repere ? [] : [{ type: "etiquette", de: 3, at: [T.tau / 2, yBr], texte: "τ", dy: -14, ancre: "middle" } as Calque]),
  ];
}

function Contenu({ T, etiqueterE, repere, onRepere, tangente, onTangente, calques, lecture }: Props) {
  const { plot } = useRepere();
  const modeRepere = repere.actif && !repere.fige;
  const modeTangente = tangente.actif && !tangente.fige;
  const ur = uC(repere.t, T.E, T.tau);
  const f = (t: number) => uC(t, T.E, T.tau);
  const etape = calques.ligneC ? 3 : calques.tangente ? 2 : calques.repere ? 1 : 0;
  const lectureTexte =
    lecture === "repere" ? `t = ${nf(repere.t)} s ; u_C = ${nf(ur)} V` : lecture === "tangente" ? `la droite coupe u = E en t = ${nf(tangente.tH)} s` : "";
  const montreRepere = repere.visible && lecture !== "tangente";

  return (
    <>
      <Horizontale y={T.E} />
      <Calques etape={1} liste={etiqueterE ? [{ type: "etiquette", de: 1, at: [T.xMax, T.E], texte: `E = ${nf(T.E)} V`, dy: -10, ancre: "end", classe: "ex-t" }] : []} classe="" />
      <Trace f={f} />
      <Calques etape={etape} liste={calquesDe(T, calques)} />
      <PointSurDroite
        a={0}
        b={T.E}
        x={tangente.tH}
        onChange={onTangente}
        domaine={[0, T.xMax]}
        depuis={[0, 0]}
        visible={tangente.visible}
        actif={modeTangente}
        fige={tangente.fige}
        label="Extrémité de la tangente, sur la droite u = E"
        texte={() => `la droite coupe u = E en t = ${nf(tangente.tH)} s`}
      />
      {repere.visible && lecture === "tangente" && repere.fige && <Calques etape={0} liste={[{ type: "point", de: 0, at: [repere.t, ur], r: 7, classe: "ex-pt-fige" }]} classe="" />}
      <Txt x={plot.x0} y={36} s={lectureTexte} cls="ex-tm" />
      {calques.ligneC && <Txt x={plot.x0} y={70} s={`C = τ / R = ${nf(T.tau)} / ${nf(T.Rk)} kΩ = ${nf(T.Cuf)} µF`} cls="ex-tc" />}
      <PointSurCourbe
        f={f}
        x={repere.t}
        onChange={onRepere}
        domaine={[0, T.xMax]}
        visible={montreRepere}
        guides
        sansPoignee={!(repere.actif || repere.fige)}
        actif={modeRepere}
        fige={repere.fige}
        label="Repère sur la courbe"
        texte={() => `t = ${nf(repere.t)} s ; u_C = ${nf(ur)} V`}
      />
    </>
  );
}

export function Courbe(props: Props) {
  const { T, legende } = props;
  return (
    <Repere
      x={[0, T.xMax]}
      y={[0, T.yMax]}
      pasX={T.pasX}
      pasY={T.pasY}
      etiquetteX="t (s)"
      etiquetteY="u_C (V)"
      legende={legende}
      titre={`Document : courbe de charge u_C en fonction du temps. Axe des temps de 0 à ${nf(T.xMax)} s, axe des tensions de 0 à ${nf(T.yMax)} V.`}
    >
      <Contenu {...props} />
    </Repere>
  );
}
