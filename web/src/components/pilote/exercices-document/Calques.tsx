"use client";

import { Txt } from "./svg";
import { useRepereSiPresent, type Conv } from "./Repere";

/**
 * Les calques de correction : une façon déclarative de dire « à l'étape k, dessine ce trait, ce point,
 * cette étiquette ». Les positions sont en DONNÉES (le repère les convertit) ; `da`/`db`/`dx`/`dy` sont
 * de petits décalages en pixels du viewBox, pour écarter une étiquette ou poser le capuchon d'une cote.
 */
export type Calque =
  | { type: "trait"; de: number; a: [number, number]; b: [number, number]; style?: "pointille" | "plein" | "eleve" | "donne"; da?: [number, number]; db?: [number, number] }
  | { type: "point"; de: number; at: [number, number]; r?: number; classe?: string }
  | { type: "etiquette"; de: number; at: [number, number]; texte: string; dx?: number; dy?: number; ancre?: "start" | "middle" | "end"; classe?: string };

const STYLE = { pointille: "ex-corr-trait", plein: "ex-corr-plein", eleve: "ex-escalier", donne: "ex-escalier-donne" } as const;

/** Dessine les calques dont l'étape est atteinte (`de` ≤ `etape`). Sans `conv`, dans le repère englobant. */
/** `etiquettesDessus` : les étiquettes se dessinent après les traits et les points (leur contour clair les garde lisibles là où un trait les croise). */
export function Calques({ etape, liste, conv, classe = "ex-corr", etiquettesDessus = false }: { etape: number; liste: Calque[]; conv?: Conv; classe?: string; etiquettesDessus?: boolean }) {
  const englobant = useRepereSiPresent();
  const ctx = conv ?? englobant;
  if (!ctx) throw new Error("<Calques> se pose dans un <Repere> ou reçoit une conversion `conv`.");
  const { X, Y } = ctx;
  return (
    <g className={classe} aria-hidden="true" style={{ pointerEvents: "none" }}>
      {(etiquettesDessus ? [...liste.filter((c) => c.type !== "etiquette"), ...liste.filter((c) => c.type === "etiquette")] : liste)
        .filter((c) => c.de <= etape)
        .map((c, i) => {
          if (c.type === "trait")
            return (
              <line
                key={i}
                x1={X(c.a[0]) + (c.da?.[0] ?? 0)}
                y1={Y(c.a[1]) + (c.da?.[1] ?? 0)}
                x2={X(c.b[0]) + (c.db?.[0] ?? 0)}
                y2={Y(c.b[1]) + (c.db?.[1] ?? 0)}
                className={STYLE[c.style ?? "pointille"]}
              />
            );
          if (c.type === "point") return <circle key={i} cx={X(c.at[0])} cy={Y(c.at[1])} r={c.r ?? 9} className={c.classe ?? "ex-corr-pt"} />;
          return <Txt key={i} x={X(c.at[0]) + (c.dx ?? 0)} y={Y(c.at[1]) + (c.dy ?? 0)} s={c.texte} cls={c.classe ?? "ex-tc"} anchor={c.ancre} />;
        })}
    </g>
  );
}
