"use client";

import { ty } from "../outils";

/**
 * Un texte de figure avec indices : « u_C » met le C en indice (même taille, légèrement abaissé,
 * pour rester lisible à 11 px réels sur téléphone). Typographie française appliquée.
 */
export function Mark({ s }: { s: string }) {
  const parts = ty(s).split(/_([A-Za-z0-9])/);
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 0 ? (
          <tspan key={i} dy={i === 0 ? undefined : -7}>
            {p}
          </tspan>
        ) : (
          <tspan key={i} dy={7}>
            {p}
          </tspan>
        ),
      )}
    </>
  );
}

/** Texte de figure positionné. */
export function Txt({
  x,
  y,
  s,
  cls = "ex-t",
  anchor = "start",
}: {
  x: number;
  y: number;
  s: string;
  cls?: string;
  anchor?: "start" | "middle" | "end";
}) {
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
