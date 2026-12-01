"use client";

import { useRef } from "react";
import { clamp, ty } from "../outils";
import { rendre } from "../../exercices/texte";
import { Tirage1, nf, P63, uC } from "./calculs";
import { Txt, pointSvg } from "./svgOutils";

/**
 * Le document de l'exercice 1 et de l'exercice 3 : la courbe de charge u_C(t) sur un quadrillage gradué,
 * l'asymptote u = E en pointillé. L'élève y lit (repère mobile), y trace (extrémité de la tangente) ;
 * la correction se dessine par-dessus, en teinte de figure, par « calques ».
 * Tout est calculé à partir du tirage : rien n'est placé à la main.
 */

const W = 760;
const H = 480;
const X0 = 96;
const X1 = 730;
const YT = 118;
const YB = 404;

export type Calques = { repere: boolean; tangente: boolean; ligneC: boolean };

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
  calques: Calques;
  /** ce que dit la ligne de lecture en haut du document */
  lecture: "repere" | "tangente" | "aucune";
  legende: string;
};

export function Courbe({ T, etiqueterE, repere, onRepere, tangente, onTangente, calques, lecture, legende }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const glisse = useRef(false);
  const X = (t: number) => X0 + (t / T.xMax) * (X1 - X0);
  const Y = (u: number) => YB - (u / T.yMax) * (YB - YT);
  const tDe = (cx: number, cy: number) => {
    if (!svgRef.current) return 0;
    const p = pointSvg(svgRef.current, cx, cy);
    return clamp(((p.x - X0) / (X1 - X0)) * T.xMax, 0, T.xMax);
  };

  const modeRepere = repere.actif && !repere.fige;
  const modeTangente = tangente.actif && !tangente.fige;
  const interactif = modeRepere || modeTangente;
  const deplacer = (t: number) => (modeRepere ? onRepere(t) : onTangente(t));

  const pas = T.xMax / 200;
  const clavier = (courant: number, set: (t: number) => void) => (e: React.KeyboardEvent) => {
    const k = e.key;
    const gros = e.shiftKey ? 10 : 1;
    let v: number | null = null;
    if (k === "ArrowRight" || k === "ArrowUp") v = courant + pas * gros;
    else if (k === "ArrowLeft" || k === "ArrowDown") v = courant - pas * gros;
    else if (k === "PageUp") v = courant + pas * 10;
    else if (k === "PageDown") v = courant - pas * 10;
    else if (k === "Home") v = 0;
    else if (k === "End") v = T.xMax;
    if (v !== null) {
      e.preventDefault();
      set(clamp(v, 0, T.xMax));
    }
  };

  // graduations
  const nX = Math.round(T.xMax / T.pasX);
  const xTicks = Array.from({ length: nX + 1 }, (_, i) => i * T.pasX);
  const nY = Math.round(T.yMax / T.pasY);
  const yTicks = Array.from({ length: nY + 1 }, (_, j) => j * T.pasY);

  // la courbe
  let d = "";
  for (let i = 0; i <= 160; i++) {
    const t = (T.xMax * i) / 160;
    d += `${i ? "L" : "M"}${X(t).toFixed(1)} ${Y(uC(t, T.E, T.tau)).toFixed(1)} `;
  }

  const ur = uC(repere.t, T.E, T.tau);
  const xr = X(repere.t);
  const yr = Y(ur);
  const lectureTexte =
    lecture === "repere"
      ? `t = ${nf(repere.t)} s ; u_C = ${nf(ur)} V`
      : lecture === "tangente"
        ? `la droite coupe u = E en t = ${nf(tangente.tH)} s`
        : "";

  const xtau = X(T.tau);
  const yE = Y(T.E);
  const y63 = Y(P63 * T.E);
  const yBr = Y(0.1 * T.E);

  const zoneDown = (e: React.PointerEvent) => {
    if (!interactif) return;
    glisse.current = true;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    deplacer(tDe(e.clientX, e.clientY));
  };
  const zoneMove = (e: React.PointerEvent) => {
    if (glisse.current && interactif) deplacer(tDe(e.clientX, e.clientY));
  };
  const zoneUp = (e: React.PointerEvent) => {
    glisse.current = false;
    try {
      (e.currentTarget as Element).releasePointerCapture(e.pointerId);
    } catch {
      /* déjà relâché */
    }
  };

  return (
    <figure className="ex-doc-card" data-document="courbe">
      <figcaption className="ex-doc-legende" dangerouslySetInnerHTML={{ __html: rendre(legende) }} />
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="ex-svg"
        role="group"
        aria-label={`Document : courbe de charge u_C en fonction du temps. Axe des temps de 0 à ${nf(T.xMax)} s, axe des tensions de 0 à ${nf(T.yMax)} V.`}
      >
        <rect x={0} y={0} width={W} height={H} className="ex-fond" />

        {/* quadrillage et graduations */}
        {xTicks.map((t, i) => (
          <g key={`x${i}`}>
            <line x1={X(t)} x2={X(t)} y1={YT} y2={YB} className="ex-grille" />
            <line x1={X(t)} x2={X(t)} y1={YB} y2={YB + 8} className="ex-axe" />
            {(nX <= 8 || i % 2 === 0) && <Txt x={X(t)} y={YB + 34} s={nf(t)} cls="ex-ts" anchor="middle" />}
          </g>
        ))}
        {yTicks.map((u, j) => (
          <g key={`y${j}`}>
            <line x1={X0} x2={X1} y1={Y(u)} y2={Y(u)} className="ex-grille" />
            <line x1={X0 - 8} x2={X0} y1={Y(u)} y2={Y(u)} className="ex-axe" />
            <Txt x={X0 - 14} y={Y(u) + 8} s={nf(u)} cls="ex-ts" anchor="end" />
          </g>
        ))}
        <line x1={X0} x2={X1 + 8} y1={YB} y2={YB} className="ex-axe" />
        <line x1={X0} x2={X0} y1={YB} y2={YT - 10} className="ex-axe" />
        <Txt x={X1} y={H - 8} s="t (s)" cls="ex-ts" anchor="end" />
        <Txt x={X0 + 10} y={YT - 18} s="u_C (V)" cls="ex-ts" />

        {/* l'asymptote */}
        <line x1={X0} x2={X1} y1={yE} y2={yE} className="ex-asymptote" />
        {etiqueterE && <Txt x={X1} y={yE - 10} s={`E = ${nf(T.E)} V`} cls="ex-t" anchor="end" />}

        {/* la courbe */}
        <path d={d} className="ex-courbe" fill="none" />

        {/* la correction, par-dessus */}
        {calques.repere && (
          <g className="ex-corr" aria-hidden="true">
            <line x1={X0} x2={xtau} y1={y63} y2={y63} className="ex-corr-trait" />
            <line x1={xtau} x2={xtau} y1={y63} y2={YB} className="ex-corr-trait" />
            <circle cx={xtau} cy={y63} r={9} className="ex-corr-pt" />
            <Txt x={xtau + 16} y={y63 + 36} s={`${nf(P63, 2)} E`} cls="ex-tc" />
            <Txt x={xtau + 12} y={YB - 12} s="τ" cls="ex-tc" />
          </g>
        )}
        {calques.tangente && (
          <g className="ex-corr" aria-hidden="true">
            <line x1={X0} y1={YB} x2={xtau} y2={yE} className="ex-corr-plein" />
            <line x1={xtau} x2={xtau} y1={yE} y2={YB} className="ex-corr-trait" />
            <circle cx={xtau} cy={yE} r={9} className="ex-corr-pt" />
            <Txt x={xtau + 16} y={yE + 34} s="tangente" cls="ex-tc" />
          </g>
        )}
        {calques.ligneC && (
          <g className="ex-corr" aria-hidden="true">
            <line x1={X0} x2={xtau} y1={yBr} y2={yBr} className="ex-corr-plein" />
            <line x1={X0} x2={X0} y1={yBr - 9} y2={yBr + 9} className="ex-corr-plein" />
            <line x1={xtau} x2={xtau} y1={yBr - 9} y2={yBr + 9} className="ex-corr-plein" />
            {!calques.repere && <Txt x={(X0 + xtau) / 2} y={yBr - 14} s="τ" cls="ex-tc" anchor="middle" />}
          </g>
        )}

        {/* ce que l'élève a tracé */}
        {tangente.visible && (
          <g>
            <line x1={X0} y1={YB} x2={X(tangente.tH)} y2={yE} className="ex-trace-eleve" />
          </g>
        )}
        {repere.visible && lecture !== "tangente" && (
          <g aria-hidden="true">
            <line x1={xr} x2={xr} y1={yr} y2={YB} className="ex-guide" />
            <line x1={X0} x2={xr} y1={yr} y2={yr} className="ex-guide" />
          </g>
        )}
        {repere.visible && lecture === "tangente" && repere.fige && (
          <circle cx={xr} cy={yr} r={7} className="ex-pt-fige" />
        )}

        {/* ligne de lecture, en haut du document */}
        <Txt x={X0} y={36} s={lectureTexte} cls="ex-tm" />
        {calques.ligneC && (
          <Txt
            x={X0}
            y={70}
            s={`C = τ / R = ${nf(T.tau)} / ${nf(T.Rk)} kΩ = ${nf(T.Cuf)} µF`}
            cls="ex-tc"
          />
        )}

        {/* la zone qui reçoit la souris ou le doigt */}
        <g
          className={interactif ? "ex-zone ex-zone-vive" : "ex-zone"}
          onPointerDown={zoneDown}
          onPointerMove={zoneMove}
          onPointerUp={zoneUp}
          onPointerCancel={zoneUp}
        >
          <rect x={X0} y={YT - 20} width={X1 - X0 + 10} height={YB - YT + 40} fill="transparent" />

          {repere.visible && (repere.actif || repere.fige) && lecture !== "tangente" && (
            <g
              className={`ex-poignee${repere.fige ? " fige" : ""}`}
              role="slider"
              tabIndex={modeRepere ? 0 : -1}
              aria-disabled={!modeRepere}
              aria-label="Repère sur la courbe"
              aria-orientation="horizontal"
              aria-valuemin={0}
              aria-valuemax={Number(T.xMax.toFixed(3))}
              aria-valuenow={Number(repere.t.toFixed(3))}
              aria-valuetext={`t = ${nf(repere.t)} s ; u_C = ${nf(ur)} V`.replace(" ;", " ;")}
              onKeyDown={modeRepere ? clavier(repere.t, onRepere) : undefined}
            >
              <circle cx={xr} cy={yr} r={50} fill="transparent" />
              <circle cx={xr} cy={yr} r={22} className="ex-anneau" />
              <circle cx={xr} cy={yr} r={12} className="ex-bouton" />
            </g>
          )}

          {tangente.visible && (tangente.actif || tangente.fige) && (
            <g
              className={`ex-poignee${tangente.fige ? " fige" : ""}`}
              role="slider"
              tabIndex={modeTangente ? 0 : -1}
              aria-disabled={!modeTangente}
              aria-label="Extrémité de la tangente, sur la droite u = E"
              aria-orientation="horizontal"
              aria-valuemin={0}
              aria-valuemax={Number(T.xMax.toFixed(3))}
              aria-valuenow={Number(tangente.tH.toFixed(3))}
              aria-valuetext={`la droite coupe u = E en t = ${nf(tangente.tH)} s`.replace(" =", " =")}
              onKeyDown={modeTangente ? clavier(tangente.tH, onTangente) : undefined}
            >
              <circle cx={X(tangente.tH)} cy={yE} r={50} fill="transparent" />
              <circle cx={X(tangente.tH)} cy={yE} r={22} className="ex-anneau" />
              <circle cx={X(tangente.tH)} cy={yE} r={12} className="ex-bouton" />
            </g>
          )}
        </g>
      </svg>
    </figure>
  );
}
