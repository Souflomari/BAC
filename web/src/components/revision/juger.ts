/**
 * juger.ts — une réponse d'élève à une question d'exercice : juste ou non, et ce qu'on lui dit. Les mêmes règles que la
 * page d'exercices d'une leçon (`ExercicesPilote`, `verifier`) : tolérance des nombres, variantes, pièges expliqués.
 */
import { lireAvecUnite, proche } from "@/components/pilote/exercices/nombre";
import { normaliser } from "@/components/pilote/exercices/modele";

type Piege = { v: any; fb: string; erreur?: string };
export type Question = {
  type: "qcm" | "nombre" | "texte";
  q: string;
  options?: { t: string; ok?: boolean; fb?: string; erreur?: string }[];
  reponse?: any;
  variantes?: string[];
  tol?: { abs?: number; rel?: number };
  pieges?: Piege[];
  indice?: string;
  unite?: string;
  aide?: string;
};
export type Reponse = { choix: number | null; saisie: string };
export type Jugement = { juste: boolean; message: string; erreur: string | null };

/** `null` : ce n'est pas encore une réponse (rien de choisi, ou une saisie illisible). */
export function juger(q: Question, r: Reponse): Jugement | null {
  if (q.type === "qcm") {
    const o = r.choix == null ? undefined : q.options?.[r.choix];
    if (!o) return null;
    return { juste: !!o.ok, message: o.fb || (o.ok ? "Juste." : "Ce n’est pas ça."), erreur: o.ok ? null : (o.erreur ?? null) };
  }
  let juste: boolean;
  let piege: Piege | undefined;
  if (q.type === "texte") {
    const v = normaliser(r.saisie);
    if (!v) return null;
    juste = [q.reponse, ...(q.variantes ?? [])].some((x) => normaliser(x) === v);
    piege = q.pieges?.find((p) => normaliser(p.v) === v);
  } else {
    const { v } = lireAvecUnite(r.saisie, q.unite);
    if (!Number.isFinite(v)) return null;
    juste = proche(v, q.reponse, q.tol as any);
    piege = q.pieges?.find((p) => proche(v, p.v, q.tol as any));
  }
  if (juste) return { juste, message: "Juste.", erreur: null };
  return { juste, message: piege?.fb ?? "Ce n’est pas ça. Reprends, une étape à la fois.", erreur: piege?.erreur ?? null };
}
