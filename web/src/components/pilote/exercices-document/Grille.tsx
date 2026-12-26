"use client";

import { useRef, type KeyboardEvent, type ReactNode } from "react";
import { ty } from "../maquettes/outils";
import { rendre } from "../exercices/texte";
import { htmlStable } from "@/lib/html-stable";

/**
 * Une grille de cases à remplir (échiquier de croisement, tableau d'effectifs, tableau de variation…) :
 * en-têtes de lignes et de colonnes (eux aussi peuvent être à remplir), une case sélectionnée à la souris,
 * au doigt ou au clavier (flèches, Début/Fin, Entrée ou Espace pour ouvrir le choix), un retour par case
 * (juste : trait plein ; à revoir : trait pointillé, jamais de couleur de fête) et un calque de correction
 * par case. Le choix lui-même se fait dans une `Palette`.
 */
export type Retour = "juste" | "revoir" | null;
export type CelluleGrille = {
  /** le contenu donné par l'exercice (génotype, effectif, en-tête fixe), calculé, jamais tapé */
  texte?: string;
  /** ce que l'élève a choisi dans la palette ; null : case vide */
  valeur?: string | null;
  /** petite ligne sous le reste (« recombiné ») */
  note?: string;
  /** le retour de la dernière validation, case par case */
  retour?: Retour;
  /** ce qui était attendu ; montré par le calque de correction si la case est à revoir ou vide */
  correction?: string | null;
  /** un motif (0 à 3) qui colore la case par classe : le motif double toujours le texte, jamais la couleur seule */
  motif?: number | null;
  /** case en lecture seule (donnée, ou question fermée) */
  verrou?: boolean;
  /** nom lu par les lecteurs d'écran, quand le contenu seul ne suffit pas */
  nom?: string;
};
/** l = −1 : un en-tête de colonne ; c = −1 : un en-tête de ligne. */
export type Selection = { l: number; c: number };

type Props = {
  id: string;
  legende: string;
  titre: string;
  /** le texte du coin (en haut à gauche) */
  coin?: string;
  colonnes: CelluleGrille[];
  lignes: CelluleGrille[];
  cases: CelluleGrille[][];
  choisie: Selection | null;
  onChoisir: (s: Selection) => void;
  /** l'identifiant de la `Palette` où Entrée ou Espace envoie le focus */
  paletteId?: string;
  /** le calque de correction : les cases à revoir ou vides montrent ce qui était attendu */
  corrige?: boolean;
  /** sous la grille, dans la même carte (légende des motifs) */
  pied?: ReactNode;
};

const cle = (s: Selection) => `${s.l}:${s.c}`;

/** Compare des valeurs à des attendus : un retour par case (le calcul de la correction reste à l'exercice). */
export function comparer(valeurs: (string | null | undefined)[], attendus: string[]): Retour[] {
  return valeurs.map((v, i) => (v === attendus[i] ? "juste" : "revoir"));
}

export function Grille({ id, legende, titre, coin, colonnes, lignes, cases, choisie, onChoisir, paletteId, corrige = false, pied }: Props) {
  const racine = useRef<HTMLDivElement>(null);
  const nl = lignes.length;
  const nc = colonnes.length;
  const cellule = (s: Selection): CelluleGrille => (s.l < 0 ? colonnes[s.c] : s.c < 0 ? lignes[s.l] : cases[s.l][s.c]);
  const actif: Selection = choisie ?? { l: nl > 0 && nc > 0 ? 0 : -1, c: 0 };

  const aller = (s: Selection) => {
    const l = Math.max(-1, Math.min(nl - 1, s.l));
    const c = Math.max(-1, Math.min(nc - 1, s.c));
    if (l < 0 && c < 0) return;
    onChoisir({ l, c });
    requestAnimationFrame(() => racine.current?.querySelector<HTMLElement>(`[data-cle="${l}:${c}"]`)?.focus());
  };
  const ouvrir = () => {
    if (!paletteId) return;
    const p = document.querySelector<HTMLElement>(`[data-palette="${paletteId}"]`);
    (p?.querySelector<HTMLElement>('button[aria-checked="true"]:not(:disabled)') ?? p?.querySelector<HTMLElement>("button:not(:disabled)"))?.focus();
  };
  const touche = (e: KeyboardEvent, s: Selection) => {
    const k = e.key;
    if (k === "ArrowRight") aller({ l: s.l, c: s.c + 1 });
    else if (k === "ArrowLeft") aller({ l: s.l, c: s.c - 1 });
    else if (k === "ArrowDown") aller({ l: s.l + 1, c: s.c });
    else if (k === "ArrowUp") aller({ l: s.l - 1, c: s.c });
    else if (k === "Home") aller({ l: s.l, c: s.l < 0 ? 0 : -1 });
    else if (k === "End") aller({ l: s.l, c: nc - 1 });
    else if (k === "Enter" || k === " ") {
      onChoisir(s);
      if (!cellule(s).verrou) ouvrir();
    } else return;
    e.preventDefault();
  };

  const rendu = (s: Selection, role: "gridcell" | "columnheader" | "rowheader", extra = "") => {
    const x = cellule(s);
    const montreCorr = corrige && x.correction && x.retour !== "juste" && x.valeur !== x.correction;
    const vide = !x.valeur && !montreCorr;
    const sel = choisie !== null && choisie.l === s.l && choisie.c === s.c;
    const nom = x.nom ?? [x.texte, x.valeur ?? "case vide"].filter(Boolean).join(", ");
    return (
      <div
        key={cle(s)}
        role={role}
        tabIndex={cle(s) === cle(actif) ? 0 : -1}
        aria-selected={sel}
        aria-readonly={x.verrou || undefined}
        aria-label={`${nom}${x.retour === "juste" ? ", juste" : x.retour === "revoir" ? ", à revoir" : ""}${montreCorr ? `, attendu : ${x.correction}` : ""}`}
        data-cle={cle(s)}
        data-retour={x.retour ?? undefined}
        data-motif={x.motif ?? undefined}
        data-vide={vide || undefined}
        className={`ex-gcase ${extra}${sel ? " sel" : ""}${x.verrou ? " verrou" : ""}${x.retour ? ` ${x.retour}` : ""}${x.motif != null ? ` motif-${x.motif}` : ""}${montreCorr ? " corr" : ""}`}
        onClick={() => onChoisir(s)}
        onKeyDown={(e) => touche(e, s)}
      >
        {x.texte && <span className="ex-gtexte">{ty(x.texte)}</span>}
        <span className="ex-gvaleur">{montreCorr ? ty(x.correction as string) : x.valeur ? ty(x.valeur) : role === "gridcell" || !x.texte ? "…" : ""}</span>
        {x.note && <span className="ex-gnote">{ty(x.note)}</span>}
        {x.retour && !x.texte && <span className="ex-gmarque" aria-hidden="true">{x.retour === "juste" ? "✓" : "?"}</span>}
      </div>
    );
  };

  return (
    <figure className="ex-doc-card" data-document="grille" data-grille={id}>
      <figcaption className="ex-doc-legende" dangerouslySetInnerHTML={htmlStable(rendre(legende))} />
      <div ref={racine} role="grid" aria-label={titre} aria-rowcount={nl + 1} aria-colcount={nc + 1} className="ex-grille-t" style={{ gridTemplateColumns: `minmax(3.25rem, auto) repeat(${nc}, minmax(0, 1fr))` }}>
        <div role="row" className="ex-grow">
          <div role="presentation" className="ex-gcoin">{coin ? ty(coin) : ""}</div>
          {colonnes.map((_, c) => rendu({ l: -1, c }, "columnheader", "ex-gentete"))}
        </div>
        {lignes.map((_, l) => (
          <div role="row" className="ex-grow" key={l}>
            {rendu({ l, c: -1 }, "rowheader", "ex-gentete")}
            {colonnes.map((__, c) => rendu({ l, c }, "gridcell"))}
          </div>
        ))}
      </div>
      {pied && <div className="ex-gpied">{pied}</div>}
    </figure>
  );
}

/** La palette : le choix pour la case sélectionnée. Boutons d'au moins 44 px, `radiogroup`, retour du focus à la grille au clavier. */
export function Palette({ id, grilleId, label, options, valeur, onChoisir, actif, indication }: { id: string; grilleId: string; label: string; options: { id: string; label: string }[]; valeur: string | null; onChoisir: (v: string) => void; actif: boolean; indication: string }) {
  const retour = (e: { detail: number }) => {
    if (e.detail !== 0) return;
    requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-grille="${grilleId}"] [tabindex="0"]`)?.focus());
  };
  return (
    <div className="ex-palette" data-palette={id}>
      <p className="ex-palette-ind" aria-live="polite">{ty(indication)}</p>
      <div role="radiogroup" aria-label={label} className="ex-palette-opts">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={valeur === o.id}
            disabled={!actif}
            className={`ex-pal-opt${valeur === o.id ? " sel" : ""}`}
            onClick={(e) => {
              onChoisir(o.id);
              retour(e);
            }}
          >
            {ty(o.label)}
          </button>
        ))}
      </div>
    </div>
  );
}

/** La légende des motifs, sous la grille : chaque motif porte aussi son libellé. */
export function LegendeMotifs({ items }: { items: { motif: number; libelle: string }[] }) {
  return (
    <ul className="ex-gleg" aria-label="Légende des motifs">
      {items.map((i) => (
        <li key={i.motif}>
          <span className={`ex-gpastille motif-${i.motif}`} aria-hidden="true" />
          <span>{ty(i.libelle)}</span>
        </li>
      ))}
    </ul>
  );
}
