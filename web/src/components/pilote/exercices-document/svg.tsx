"use client";

import type { ReactNode, Ref } from "react";
import { ty } from "../maquettes/outils";
import { rendre } from "../exercices/texte";
import { htmlStable } from "@/lib/html-stable";

/**
 * Un texte de figure avec indices : « u_C » met le C en indice (même taille, légèrement abaissé,
 * pour rester lisible à 11 px réels sur téléphone). Typographie française appliquée.
 */
export function Mark({ s }: { s: string }) {
  const parts = ty(s).split(/_([A-Za-z0-9])/);
  return (
    <>
      {parts.map((p, i) => (
        <tspan key={i} dy={i % 2 === 0 ? (i === 0 ? undefined : -7) : 7}>
          {p}
        </tspan>
      ))}
    </>
  );
}

/** Texte de figure positionné (en unités du viewBox). */
export function Txt({ x, y, s, cls = "ex-t", anchor = "start" }: { x: number; y: number; s: string; cls?: string; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} className={cls}>
      <Mark s={s} />
    </text>
  );
}

/** Le point de la souris ou du doigt dans les unités du viewBox. */
export function pointSvg(svg: SVGSVGElement, clientX: number, clientY: number): { x: number; y: number } {
  const pt = svg.createSVGPoint();
  pt.x = clientX;
  pt.y = clientY;
  const m = svg.getScreenCTM();
  if (!m) return { x: 0, y: 0 };
  const p = pt.matrixTransform(m.inverse());
  return { x: p.x, y: p.y };
}

/** La feuille : une figure avec sa légende et son SVG à l'échelle (le document de l'exercice). */
export function Feuille({
  largeur,
  hauteur,
  legende,
  titre,
  type,
  svgRef,
  plot,
  children,
}: {
  largeur: number;
  hauteur: number;
  /** légende au-dessus de la figure (peut contenir des formules $…$) */
  legende: string;
  /** description pour les lecteurs d'écran */
  titre: string;
  /** data-document, pour les tests */
  type: string;
  svgRef?: Ref<SVGSVGElement>;
  /** data-plot : « x0,x1,yt,yb » en unités du viewBox, pour les tests */
  plot?: string;
  children: ReactNode;
}) {
  return (
    <figure className="ex-doc-card" data-document={type}>
      <figcaption className="ex-doc-legende" dangerouslySetInnerHTML={htmlStable(rendre(legende))} />
      <svg ref={svgRef} viewBox={`0 0 ${largeur} ${hauteur}`} className="ex-svg" data-plot={plot} role="group" aria-label={titre}>
        <rect x={0} y={0} width={largeur} height={hauteur} className="ex-fond" />
        {children}
      </svg>
    </figure>
  );
}
