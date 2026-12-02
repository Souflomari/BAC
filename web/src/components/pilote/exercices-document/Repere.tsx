"use client";

import { createContext, useContext, useRef, type ReactNode, type RefObject } from "react";
import { Feuille, Txt, pointSvg } from "./svg";
import { graduations, nf, pasAuto } from "./maths";

/** Conversion données ↔ pixels du viewBox. */
export type Conv = { X: (x: number) => number; Y: (y: number) => number; xDe: (px: number) => number; yDe: (py: number) => number };

export type RepereCtx = Conv & {
  svgRef: RefObject<SVGSVGElement | null>;
  plot: { x0: number; x1: number; yt: number; yb: number };
  x: [number, number];
  y: [number, number];
  /** le point de la souris/du doigt, en données */
  donnees: (clientX: number, clientY: number) => { x: number; y: number };
};

const Ctx = createContext<RepereCtx | null>(null);
export function useRepere(): RepereCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error("Cette poignée se pose dans un <Repere>.");
  return c;
}

/** Le repère englobant s'il y en a un (les calques peuvent aussi se poser sur un autre document, avec leur propre conversion). */
export const useRepereSiPresent = () => useContext(Ctx);

type Props = {
  x: [number, number];
  y: [number, number];
  /** pas des graduations ; absent : choisi automatiquement (1, 2, 2,5 ou 5 × 10^k) */
  pasX?: number;
  pasY?: number;
  etiquetteX: string;
  etiquetteY: string;
  legende: string;
  titre: string;
  largeur?: number;
  hauteur?: number;
  marges?: { g: number; d: number; h: number; b: number };
  /** repère orthonormé : une unité de x et une unité de y font la même longueur à l'écran (la hauteur est déduite de la largeur et des domaines) ; `hauteur` est alors ignoré */
  echelleEgale?: boolean;
  /** les calques et les poignées, du fond vers le dessus */
  children?: ReactNode;
};

/** Un repère gradué : quadrillage, axes, graduations lisibles, étiquettes d'axes. Les calques se posent dedans. */
export function Repere({ x, y, pasX, pasY, etiquetteX, etiquetteY, legende, titre, largeur = 760, hauteur: hauteurDemandee = 480, marges = { g: 96, d: 30, h: 118, b: 76 }, echelleEgale = false, children }: Props) {
  const hauteur = echelleEgale ? marges.h + marges.b + (largeur - marges.g - marges.d) * ((y[1] - y[0]) / (x[1] - x[0])) : hauteurDemandee;
  const svgRef = useRef<SVGSVGElement>(null);
  const x0 = marges.g;
  const x1 = largeur - marges.d;
  const yt = marges.h;
  const yb = hauteur - marges.b;
  const X = (v: number) => x0 + ((v - x[0]) / (x[1] - x[0])) * (x1 - x0);
  const Y = (v: number) => yb - ((v - y[0]) / (y[1] - y[0])) * (yb - yt);
  const xDe = (p: number) => x[0] + ((p - x0) / (x1 - x0)) * (x[1] - x[0]);
  const yDe = (p: number) => y[0] + ((yb - p) / (yb - yt)) * (y[1] - y[0]);
  const donnees = (cx: number, cy: number) => {
    if (!svgRef.current) return { x: x[0], y: y[0] };
    const p = pointSvg(svgRef.current, cx, cy);
    return { x: xDe(p.x), y: yDe(p.y) };
  };

  const px = pasX ?? pasAuto(x[0], x[1], 7);
  const py = pasY ?? pasAuto(y[0], y[1], 5);
  const xs = graduations(x[0], x[1], px);
  const ys = graduations(y[0], y[1], py);
  const saut = xs.length <= 9 ? 1 : 2;
  const ordonneeAxe = Y(Math.max(y[0], Math.min(0, y[1])));
  const abscisseAxe = X(Math.max(x[0], Math.min(0, x[1])));

  const ctx: RepereCtx = { X, Y, xDe, yDe, svgRef, plot: { x0, x1, yt, yb }, x, y, donnees };

  return (
    <Ctx.Provider value={ctx}>
      <Feuille largeur={largeur} hauteur={hauteur} legende={legende} titre={titre} type="repere" svgRef={svgRef} plot={`${x0},${x1},${yt},${yb}`}>
        {xs.map((t, i) => (
          <g key={`x${i}`}>
            <line x1={X(t)} x2={X(t)} y1={yt} y2={yb} className="ex-grille" />
            <line x1={X(t)} x2={X(t)} y1={yb} y2={yb + 8} className="ex-axe" />
            {i % saut === 0 && <Txt x={X(t)} y={yb + 34} s={nf(t)} cls="ex-ts" anchor="middle" />}
          </g>
        ))}
        {ys.map((u, j) => (
          <g key={`y${j}`}>
            <line x1={x0} x2={x1} y1={Y(u)} y2={Y(u)} className="ex-grille" />
            <line x1={x0 - 8} x2={x0} y1={Y(u)} y2={Y(u)} className="ex-axe" />
            <Txt x={x0 - 14} y={Y(u) + 8} s={nf(u)} cls="ex-ts" anchor="end" />
          </g>
        ))}
        <line x1={x0} x2={x1 + 8} y1={ordonneeAxe} y2={ordonneeAxe} className="ex-axe" />
        <line x1={abscisseAxe} x2={abscisseAxe} y1={yb} y2={yt - 10} className="ex-axe" />
        <Txt x={x1} y={hauteur - 8} s={etiquetteX} cls="ex-ts" anchor="end" />
        <Txt x={x0 + 10} y={yt - 18} s={etiquetteY} cls="ex-ts" />
        {children}
      </Feuille>
    </Ctx.Provider>
  );
}

/** Une courbe y = f(x) tracée sur tout le domaine du repère (ou sur [de ; a]). */
export function Trace({ f, de, a, classe = "ex-courbe", n = 160 }: { f: (x: number) => number; de?: number; a?: number; classe?: string; n?: number }) {
  const { X, Y, x } = useRepere();
  const lo = de ?? x[0];
  const hi = a ?? x[1];
  let d = "";
  for (let i = 0; i <= n; i++) {
    const t = lo + ((hi - lo) * i) / n;
    d += `${i ? "L" : "M"}${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)} `;
  }
  return <path d={d} className={classe} fill="none" />;
}

/** Une droite horizontale (asymptote, palier) sur toute la largeur du repère. */
export function Horizontale({ y, classe = "ex-asymptote" }: { y: number; classe?: string }) {
  const { Y, plot } = useRepere();
  return <line x1={plot.x0} x2={plot.x1} y1={Y(y)} y2={Y(y)} className={classe} />;
}
