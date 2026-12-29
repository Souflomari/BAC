"use client";

import { useRef, type KeyboardEvent } from "react";
import { Txt } from "./svg";
import { useRepere } from "./Repere";
import { borne, nf } from "./maths";

/**
 * Les poignées : tout ce que l'élève déplace sur le document. Chacune se prend à la souris (on peut aussi
 * cliquer ailleurs : elle y va), au doigt, et au clavier (flèches, Maj ×10, PageUp/PageDown ×10, Début/Fin).
 * Rôle « slider », aria-valuetext lisible, anneau de focus net, cible de 100 unités de viewBox (≥ 44 px à 390 px).
 */

type Point = { x: number; y: number };

type BaseProps = {
  /** position en pixels du viewBox */
  cx: number;
  cy: number;
  actif: boolean;
  /** vrai : la poignée est posée, on ne la bouge plus (elle reste visible, en encre) */
  fige?: boolean;
  label: string;
  min: number;
  max: number;
  now: number;
  texte: string;
  /** le pointeur est en données */
  onPointeur: (p: Point) => void;
  onClavier: (e: KeyboardEvent) => void;
};

/** La poignée et, quand elle est active, la zone qui reçoit la souris ou le doigt. */
function Poignee({ cx, cy, actif, fige, label, min, max, now, texte, onPointeur, onClavier }: BaseProps) {
  const { donnees, plot } = useRepere();
  const glisse = useRef(false);
  const vers = (e: React.PointerEvent) => {
    const p = donnees(e.clientX, e.clientY);
    onPointeur(p);
  };
  const poignee = (
    <g
      className={`ex-poignee${fige ? " fige" : ""}`}
      role="slider"
      tabIndex={actif ? 0 : -1}
      aria-disabled={!actif}
      aria-label={label}
      aria-orientation="horizontal"
      aria-valuemin={Number(min.toFixed(3))}
      aria-valuemax={Number(max.toFixed(3))}
      aria-valuenow={Number(now.toFixed(3))}
      aria-valuetext={texte}
      onKeyDown={actif ? onClavier : undefined}
    >
      <circle cx={cx} cy={cy} r={50} fill="transparent" />
      <circle cx={cx} cy={cy} r={22} className="ex-anneau" />
      <circle cx={cx} cy={cy} r={12} className="ex-bouton" />
    </g>
  );
  if (!actif) return poignee;
  return (
    <g
      className="ex-zone ex-zone-vive"
      onPointerDown={(e) => {
        glisse.current = true;
        (e.currentTarget as Element).setPointerCapture(e.pointerId);
        vers(e);
      }}
      onPointerMove={(e) => {
        if (glisse.current) vers(e);
      }}
      onPointerUp={(e) => {
        glisse.current = false;
        try {
          (e.currentTarget as Element).releasePointerCapture(e.pointerId);
        } catch {
          /* déjà relâché */
        }
      }}
      onPointerCancel={() => {
        glisse.current = false;
      }}
    >
      <rect x={plot.x0 - 24} y={plot.yt - 20} width={plot.x1 - plot.x0 + 34} height={plot.yb - plot.yt + 40} fill="transparent" />
      {poignee}
    </g>
  );
}

/** Le pas d'une touche : 1 ; Maj ou PageUp/PageDown : 10 ; null si la touche ne bouge rien. */
function facteur(e: KeyboardEvent): number | null {
  if (e.key === "PageUp" || e.key === "PageDown") return 10;
  return e.shiftKey ? 10 : 1;
}

type Common = {
  actif: boolean;
  fige?: boolean;
  /** faux : rien n'est dessiné (la poignée n'existe pas encore) */
  visible?: boolean;
  label: string;
  /** traits de rappel vers les axes */
  guides?: boolean;
  /** vrai : on ne dessine que les traits de rappel (la poignée n'est plus à prendre ni à montrer) */
  sansPoignee?: boolean;
};

function Guides({ x, y }: { x: number; y: number }) {
  const { X, Y, x: dx, y: dy } = useRepere();
  const ax = Y(Math.max(dy[0], Math.min(0, dy[1])));
  const ay = X(Math.max(dx[0], Math.min(0, dx[1])));
  return (
    <g aria-hidden="true">
      <line x1={X(x)} x2={X(x)} y1={Y(y)} y2={ax} className="ex-guide" />
      <line x1={ay} x2={X(x)} y1={Y(y)} y2={Y(y)} className="ex-guide" />
    </g>
  );
}

/** Un point contraint à la courbe y = f(x) : l'élève ne règle que l'abscisse. */
export function PointSurCourbe({
  f,
  x,
  onChange,
  domaine,
  pas,
  texte,
  actif,
  fige,
  visible = true,
  label,
  guides,
  sansPoignee,
}: Common & { f: (x: number) => number; x: number; onChange: (x: number) => void; domaine: [number, number]; pas?: number; texte?: (x: number, y: number) => string }) {
  const { X, Y } = useRepere();
  if (!visible) return null;
  const y = f(x);
  const p = pas ?? (domaine[1] - domaine[0]) / 200;
  const clavier = (e: KeyboardEvent) => {
    const k = e.key;
    const g = facteur(e)! * p;
    let v: number | null = null;
    if (k === "ArrowRight" || k === "ArrowUp" || k === "PageUp") v = x + g;
    else if (k === "ArrowLeft" || k === "ArrowDown" || k === "PageDown") v = x - g;
    else if (k === "Home") v = domaine[0];
    else if (k === "End") v = domaine[1];
    if (v !== null) {
      e.preventDefault();
      onChange(borne(v, domaine[0], domaine[1]));
    }
  };
  return (
    <>
      {guides && <Guides x={x} y={y} />}
      {!sansPoignee && (
      <Poignee
        cx={X(x)}
        cy={Y(y)}
        actif={actif}
        fige={fige}
        label={label}
        min={domaine[0]}
        max={domaine[1]}
        now={x}
        texte={texte ? texte(x, y) : `x = ${nf(x)} ; y = ${nf(y)}`}
        onPointeur={(q) => onChange(borne(q.x, domaine[0], domaine[1]))}
        onClavier={clavier}
      />
      )}
    </>
  );
}

/**
 * Une extrémité contrainte à la droite y = a·x + b (une tangente, une sécante, la droite y = x, un axe).
 * `depuis` : l'autre extrémité du segment tracé, fixe ; le segment se dessine tant que la poignée est visible.
 */
export function PointSurDroite({
  a,
  b,
  x,
  onChange,
  domaine,
  pas,
  depuis,
  texte,
  actif,
  fige,
  visible = true,
  label,
  guides,
  sansPoignee,
}: Common & { a: number; b: number; x: number; onChange: (x: number) => void; domaine: [number, number]; pas?: number; depuis?: [number, number]; texte?: (x: number, y: number) => string }) {
  const { X, Y } = useRepere();
  if (!visible) return null;
  const f = (t: number) => a * t + b;
  return (
    <>
      {depuis && <line x1={X(depuis[0])} y1={Y(depuis[1])} x2={X(x)} y2={Y(f(x))} className="ex-trace-eleve" />}
      <PointSurCourbe f={f} x={x} onChange={onChange} domaine={domaine} pas={pas} texte={texte} actif={actif} fige={fige} label={label} guides={guides} sansPoignee={sansPoignee} />
    </>
  );
}

/** Un point libre dans le plan, aimanté à un pas de grille si `pas` est donné. */
export function PointLibre({
  x,
  y,
  onChange,
  domaineX,
  domaineY,
  pas,
  texte,
  actif,
  fige,
  visible = true,
  label,
  guides,
  sansPoignee,
}: Common & { x: number; y: number; onChange: (p: Point) => void; domaineX: [number, number]; domaineY: [number, number]; pas?: number; texte?: (x: number, y: number) => string }) {
  const { X, Y } = useRepere();
  if (!visible) return null;
  const aimante = (v: number) => (pas ? Math.round(v / pas) * pas : v);
  const mets = (px: number, py: number) => onChange({ x: borne(aimante(px), domaineX[0], domaineX[1]), y: borne(aimante(py), domaineY[0], domaineY[1]) });
  const px = pas ?? (domaineX[1] - domaineX[0]) / 100;
  const py = pas ?? (domaineY[1] - domaineY[0]) / 100;
  const clavier = (e: KeyboardEvent) => {
    const g = facteur(e)!;
    const k = e.key;
    let nx = x;
    let ny = y;
    if (k === "ArrowRight") nx += px * g;
    else if (k === "ArrowLeft") nx -= px * g;
    else if (k === "ArrowUp" || k === "PageUp") ny += py * g;
    else if (k === "ArrowDown" || k === "PageDown") ny -= py * g;
    else return;
    e.preventDefault();
    mets(nx, ny);
  };
  return (
    <>
      {guides && <Guides x={x} y={y} />}
      {!sansPoignee && (
      <Poignee
        cx={X(x)}
        cy={Y(y)}
        actif={actif}
        fige={fige}
        label={label}
        min={domaineX[0]}
        max={domaineX[1]}
        now={x}
        texte={texte ? texte(x, y) : `x = ${nf(x)} ; y = ${nf(y)}`}
        onPointeur={(q) => mets(q.x, q.y)}
        onClavier={clavier}
      />
      )}
    </>
  );
}

export type Noeud = {
  id: string;
  /** position en pixels du viewBox (le schéma n'est pas forcément un repère) */
  x: number;
  y: number;
  /** le nom écrit près du nœud */
  nom: string;
  /** vrai : le nom s'écrit sous le nœud, sinon au-dessus */
  sous?: boolean;
};

/** Poser une étiquette (une pince, une marque) sur un nœud parmi plusieurs : clic, toucher, Entrée ou Espace. */
export function ChoixDeNoeud({ noeuds, ferme, libelle, onChoisir }: { noeuds: Noeud[]; ferme: boolean; libelle: (n: Noeud) => string; onChoisir: (id: string) => void }) {
  return (
    <>
      {noeuds.map((n) => (
        <g
          key={n.id}
          className={`ex-noeud${ferme ? " ferme" : ""}`}
          role="button"
          tabIndex={ferme ? -1 : 0}
          aria-disabled={ferme}
          aria-label={libelle(n)}
          data-noeud={n.id}
          onClick={() => !ferme && onChoisir(n.id)}
          onKeyDown={(e) => {
            if (!ferme && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              onChoisir(n.id);
            }
          }}
        >
          <circle cx={n.x} cy={n.y} r={52} fill="transparent" />
          <circle cx={n.x} cy={n.y} r={20} className="ex-anneau" />
          <circle cx={n.x} cy={n.y} r={11} className="ex-noeud-pt" />
          <Txt x={n.x} y={n.sous ? n.y + 52 : n.y - 26} s={n.nom} cls="ex-t ex-gras" anchor="middle" />
        </g>
      ))}
    </>
  );
}
