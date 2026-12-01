"use client";

import { useCallback, useState } from "react";
import { rendre } from "../../exercices/texte";

/** Le cycle d'une question : essai, retour ciblé, indice, second essai, puis la correction. */
export type EtatQ = {
  essais: number;
  juste: boolean;
  revelee: boolean;
  message: string | null;
  indice: boolean;
};
export type Verdict = { ok: boolean; message: string };

const neuf = (): EtatQ => ({ essais: 0, juste: false, revelee: false, message: null, indice: false });

export function useQuestions(n: number) {
  const [qs, setQs] = useState<EtatQ[]>(() => Array.from({ length: n }, neuf));
  const maj = (i: number, f: (q: EtatQ) => EtatQ) => setQs((a) => a.map((q, k) => (k === i ? f(q) : q)));
  const valider = useCallback((i: number, v: Verdict) => {
    maj(i, (q) => {
      const essais = q.essais + 1;
      if (v.ok) return { ...q, essais, juste: true, message: v.message };
      if (essais >= 2) return { ...q, essais, revelee: true, message: v.message };
      return { ...q, essais, message: v.message };
    });
  }, []);
  const indice = useCallback((i: number) => maj(i, (q) => ({ ...q, indice: true })), []);
  const reveler = useCallback((i: number) => maj(i, (q) => ({ ...q, revelee: true })), []);
  const ferme = (i: number) => qs[i].juste || qs[i].revelee;
  /** la première question encore ouverte (n si tout est fermé) */
  const courante = qs.findIndex((q) => !(q.juste || q.revelee));
  return { qs, valider, indice, reveler, ferme, courante: courante === -1 ? n : courante };
}

type QProps = {
  num: string;
  /** « 0,5 pt » : le barème, quand l'exercice est noté */
  bareme?: string;
  enonce: string;
  etat: EtatQ;
  verrou: boolean;
  /** vrai si la réponse peut être validée (champ rempli, choix fait, pinces posées) */
  pret: boolean;
  onValider: () => void;
  indiceTexte?: string;
  onIndice: () => void;
  onReveler: () => void;
  /** la ligne de correction, montrée une fois la question fermée */
  correction?: string;
  children: React.ReactNode;
  id: string;
};

export function Question({ num, bareme, enonce, etat, verrou, pret, onValider, indiceTexte, onIndice, onReveler, correction, children, id }: QProps) {
  const ferme = etat.juste || etat.revelee;
  const deuxieme = etat.essais === 1 && !ferme;
  return (
    <li className={`ex-q${ferme ? " ferme" : ""}${verrou ? " verrou" : ""}${etat.juste ? " juste" : ""}`} data-q={id} data-etat={etat.juste ? "juste" : etat.revelee ? "revelee" : verrou ? "verrou" : "ouverte"}>
      <fieldset className="ex-q-champs" disabled={verrou || ferme}>
        <legend className="ex-q-tete">
          <span className="ex-q-num">{num}</span>
          <span className="ex-q-enonce" dangerouslySetInnerHTML={{ __html: rendre(enonce) }} />
          {bareme && <span className="ex-bareme">{rendre(bareme)}</span>}
        </legend>
        <div className="ex-q-corps">{children}</div>
      </fieldset>
      {verrou && <p className="ex-q-attente">Réponds d’abord à la question précédente.</p>}
      {!verrou && !ferme && (
        <div className="ex-actions">
          <button type="button" className="ex-btn ex-btn-primaire" onClick={onValider} disabled={!pret}>
            {deuxieme ? "Valider mon second essai" : "Valider"}
          </button>
          {indiceTexte && !etat.indice && (
            <button type="button" className="ex-btn" onClick={onIndice}>
              Un indice
            </button>
          )}
          {deuxieme && (
            <button type="button" className="ex-btn" onClick={onReveler}>
              Voir la correction
            </button>
          )}
        </div>
      )}
      {etat.indice && indiceTexte && !ferme && (
        <p className="ex-indice" dangerouslySetInnerHTML={{ __html: rendre("Indice : " + indiceTexte) }} />
      )}
      <div className={`ex-retour${etat.juste ? " ok" : etat.message ? " ko" : ""}`} aria-live="polite">
        {etat.message && <p dangerouslySetInnerHTML={{ __html: rendre(etat.message) }} />}
        {etat.revelee && !etat.juste && <p className="ex-retour-suite">Tu as eu tes deux essais : la correction est tracée sur le document.</p>}
      </div>
      {ferme && correction && (
        <div className="ex-corr-ligne" dangerouslySetInnerHTML={{ __html: rendre(correction) }} />
      )}
    </li>
  );
}

/** Un champ numérique avec son unité. */
export function Champ({ id, label, unite, valeur, onChange, onEnter }: { id: string; label: string; unite: string; valeur: string; onChange: (v: string) => void; onEnter?: () => void }) {
  return (
    <div className="ex-champ">
      <label htmlFor={id} className="ex-champ-label" dangerouslySetInnerHTML={{ __html: rendre(label) }} />
      <input
        id={id}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        spellCheck={false}
        value={valeur}
        placeholder="ta réponse"
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && onEnter) onEnter();
        }}
      />
      <span className="ex-unite" dangerouslySetInnerHTML={{ __html: rendre(unite) }} />
    </div>
  );
}
