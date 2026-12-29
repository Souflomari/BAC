"use client";

import { useCallback, useState, type ReactNode } from "react";
import { rendre } from "../exercices/texte";
import { ty } from "../maquettes/outils";
import { nf } from "./maths";
import { htmlStable } from "@/lib/html-stable";

/** Le cycle d'une question : essai, retour ciblé, indice, second essai, puis la correction. */
export type EtatQ = {
  essais: number;
  juste: boolean;
  revelee: boolean;
  message: string | null;
  indice: boolean;
  /** le dernier retour était une réussite (même partielle) : liseré vert */
  bon: boolean;
};
/** `partiel` : le geste est juste mais la question n'est pas finie (elle repart à zéro essai pour le geste suivant). */
export type Verdict = { ok: boolean; message: string; partiel?: boolean };

const neuf = (): EtatQ => ({ essais: 0, juste: false, revelee: false, message: null, indice: false, bon: false });

export function useQuestions(n: number) {
  const [qs, setQs] = useState<EtatQ[]>(() => Array.from({ length: n }, neuf));
  const maj = (i: number, f: (q: EtatQ) => EtatQ) => setQs((a) => a.map((q, k) => (k === i ? f(q) : q)));
  const valider = useCallback((i: number, v: Verdict) => {
    maj(i, (q) => {
      if (v.ok && v.partiel) return { ...q, essais: 0, indice: false, message: v.message, bon: true };
      const essais = q.essais + 1;
      if (v.ok) return { ...q, essais, juste: true, message: v.message, bon: true };
      if (essais >= 2) return { ...q, essais, revelee: true, message: v.message, bon: false };
      return { ...q, essais, message: v.message, bon: false };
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
  /** vrai si la réponse peut être validée (champ rempli, choix fait, poignée posée) */
  pret: boolean;
  onValider: () => void;
  indiceTexte?: string;
  onIndice: () => void;
  onReveler: () => void;
  /** la ligne de correction, montrée une fois la question fermée */
  correction?: string;
  children: ReactNode;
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
          <span className="ex-q-enonce" dangerouslySetInnerHTML={htmlStable(rendre(enonce))} />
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
      {etat.indice && indiceTexte && !ferme && <p className="ex-indice" dangerouslySetInnerHTML={htmlStable(rendre("Indice : " + indiceTexte))} />}
      <div className={`ex-retour${etat.juste || etat.bon ? " ok" : etat.message ? " ko" : ""}`} aria-live="polite">
        {etat.message && <p dangerouslySetInnerHTML={htmlStable(rendre(etat.message))} />}
        {etat.revelee && !etat.juste && <p className="ex-retour-suite">{ty("Tu as eu tes deux essais : la correction est tracée sur le document.")}</p>}
      </div>
      {ferme && correction && <div className="ex-corr-ligne" dangerouslySetInnerHTML={htmlStable(rendre(correction))} />}
    </li>
  );
}

/** Un champ numérique avec son unité. */
export function Champ({ id, label, unite, valeur, onChange, onEnter }: { id: string; label: string; unite: string; valeur: string; onChange: (v: string) => void; onEnter?: () => void }) {
  return (
    <div className="ex-champ">
      <label htmlFor={id} className="ex-champ-label" dangerouslySetInnerHTML={htmlStable(rendre(label))} />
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
      <span className="ex-unite" dangerouslySetInnerHTML={htmlStable(rendre(unite))} />
    </div>
  );
}

/** Un choix unique (QCM) : une option par ligne, formules KaTeX permises. */
export function Choix({ nom, label, options, valeur, onChange }: { nom: string; label: string; options: string[]; valeur: number | null; onChange: (k: number) => void }) {
  return (
    <div className="ex-opts" role="radiogroup" aria-label={label}>
      {options.map((o, k) => (
        <label key={k} className={`ex-opt${valeur === k ? " sel" : ""}`}>
          <input type="radio" name={nom} checked={valeur === k} onChange={() => onChange(k)} />
          <span dangerouslySetInnerHTML={htmlStable(rendre(o))} />
        </label>
      ))}
    </div>
  );
}

export const ptsTexte = (x: number) => `${nf(x)} pt${x > 1 ? "s" : ""}`;

/** La « copie » de fin : pour chaque question, ce qui était attendu sur la copie, et si c'est acquis. */
export function Copie({ attendus, qs, bareme }: { attendus: string[]; qs: EtatQ[]; bareme: number[] }) {
  const total = bareme.reduce((a, b) => a + b, 0);
  const acquis = qs.reduce((a, q, i) => a + (q.juste ? bareme[i] : 0), 0);
  return (
    <section className="ex-copie" aria-label="Ta copie" data-copie>
      <h3 className="ex-h3">Ta copie</h3>
      <p className="ex-petit">{ty("Pour chaque question : ce qui était attendu sur la copie, et si c’est acquis.")}</p>
      <ol className="ex-copie-liste">
        {attendus.map((c, i) => (
          <li key={i} className={qs[i].juste ? "acquis" : "reprendre"}>
            <div className="ex-copie-tete">
              <span className="ex-copie-q">Question {i + 1}</span>
              <span className="ex-copie-bareme">{ptsTexte(bareme[i])}</span>
              <span className="ex-copie-statut">{qs[i].juste ? (qs[i].essais > 1 ? "Acquis au second essai" : "Acquis") : "À reprendre"}</span>
            </div>
            <p className="ex-copie-attendu">Attendu sur la copie</p>
            <div className="ex-copie-ligne" dangerouslySetInnerHTML={htmlStable(rendre(c))} />
          </li>
        ))}
      </ol>
      <p className="ex-petit">
        {ty(`Barème : ${nf(acquis)} sur ${nf(total)}.`)}
      </p>
    </section>
  );
}

/** La mise en page : le document collant (bureau : à gauche ; téléphone : en haut), les questions qui défilent à côté. */
export function Disposition({ exo, donnees, document, aide, kicker, enonce, children }: { exo: string; donnees?: Record<string, string | number>; document: ReactNode; aide: string; kicker: string; enonce: string; children: ReactNode }) {
  const attrs: Record<string, string | number> = { "data-exo": exo };
  for (const [k, v] of Object.entries(donnees ?? {})) attrs[`data-${k}`] = v;
  return (
    <div className="ex-disposition" {...attrs}>
      <div className="ex-doc">
        {document}
        <p className="ex-doc-aide">{ty(aide)}</p>
      </div>
      <div className="ex-col">
        <p className="ex-kicker">{kicker}</p>
        <div className="ex-enonce" dangerouslySetInnerHTML={htmlStable(rendre(enonce))} />
        {children}
      </div>
    </div>
  );
}

/** La liste des questions. */
export function Questions({ children }: { children: ReactNode }) {
  return <ol className="ex-questions">{children}</ol>;
}

/** La correction pas à pas, étape après étape, sur le document. */
export function CorrectionPas({ etape, titres, corrections, onSuivante }: { etape: number; titres: string[]; corrections: string[]; onSuivante: (n: number) => void }) {
  const n = titres.length;
  return (
    <section className="ex-correction" aria-label="Correction pas à pas">
      <h3 className="ex-h3">Correction sur le document</h3>
      {etape === 0 && <p className="ex-petit">{ty("La correction se trace sur le document, une étape à la fois.")}</p>}
      {titres.slice(0, etape).map((titre, i) => (
        <div key={i} className="ex-etape">
          <p className="ex-etape-titre">
            Étape {i + 1} sur {n} · {titre}
          </p>
          <div dangerouslySetInnerHTML={htmlStable(rendre(corrections[i]))} />
        </div>
      ))}
      {etape < n && (
        <button type="button" className="ex-btn" onClick={() => onSuivante(etape + 1)}>
          {etape === 0 ? "Voir la correction, étape 1" : `Étape suivante (${etape + 1} sur ${n})`}
        </button>
      )}
    </section>
  );
}
