"use client";

/**
 * RevisionDuJour — une question à la fois, tirée des exercices des leçons avec des nombres neufs.
 *
 * Deux essais, puis la correction : une révision se joue vite. La liste est figée à l'ouverture (`lib/revision.ts`) et
 * ne se rallonge pas. À la fin : une phrase, et la suite. Ni score, ni série.
 * Chaque réponse s'écrit dans le journal de l'appareil (`revision_reponse`) ; rien ne part.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@/components/ui/Lien";
import { chargerExercices } from "@/components/pilote/exercices/chargeurs";
import { hasard, nouvelleGraine } from "@/components/pilote/exercices/hasard";
import { formule, rendre } from "@/components/pilote/exercices/texte";
import { titreLecon, TITRES_LECONS } from "@/app/ou-j-en-suis/titres";
import { frenchTypography as fr } from "@/lib/frenchTypography";
import { journal, lireJournal } from "@/lib/journal";
import { repriseLecon } from "@/lib/reprise-lecon";
import { FILIERE_KEY } from "@/lib/useFiliere";
import { aDejaRepondu, chargerRevision, manqueAujourdhui, quand } from "@/lib/revision-legere";
import type { QuestionARevoir } from "@/lib/revision";
import { ajusterFormules } from "./ajuster-formules";
import { juger, type Question } from "./juger";
import { htmlStable } from "@/lib/html-stable";

type Ligne = { tex?: string; t?: string; r?: string };
type Carte = QuestionARevoir & { graine: number; enonce: string; figure?: string; posee: Question; seule: boolean; correction: Ligne[] };
type Etat = "attente" | "panne" | { cartes: Carte[]; faites: number };

const html = (s: string) => ({ dangerouslySetInnerHTML: htmlStable(s) });

async function preparer(): Promise<Etat> {
  const j = lireJournal();
  if (!aDejaRepondu(j, Date.now())) return { cartes: [], faites: 0 };
  let filiere: string | null = null;
  try {
    filiere = localStorage.getItem(FILIERE_KEY);
  } catch {
    /* sans filière : tout le programme */
  }
  const [r, { questionPosable }] = await Promise.all([chargerRevision(j, new Date(), filiere), import("@/lib/revision")]);
  const cartes = await Promise.all(
    r.questions.map(async (q): Promise<Carte | null> => {
      const g = (await chargerExercices(q.lecon)).find((x: any) => x.id === q.gabarit);
      if (!g) return null; // l'exercice a disparu de la leçon depuis
      const graine = nouvelleGraine();
      const t = g.gen(hasard(graine));
      const question = questionPosable(t.questions, q.question);
      return { ...q, question, graine, enonce: t.enonce, figure: t.figure, posee: t.questions[question], seule: t.questions.length === 1, correction: t.correction };
    }),
  );
  return { cartes: cartes.filter((c): c is Carte => !!c), faites: r.faites };
}

export function RevisionDuJour() {
  const [etat, setEtat] = useState<Etat>("attente");
  const [k, setK] = useState(0);
  const [manquees, setManquees] = useState(0);
  const titre = useRef<HTMLHeadingElement>(null);
  const bouge = useRef(false);
  const demande = useRef(false);
  useEffect(() => {
    if (demande.current) return;
    demande.current = true;
    preparer().then(setEtat, () => setEtat("panne"));
  }, []);
  // d'une question à l'autre : en haut, et le lecteur d'écran repart du titre
  useEffect(() => {
    if (!bouge.current) return;
    bouge.current = false;
    window.scrollTo({ top: 0 });
    titre.current?.focus({ preventScroll: true });
  }, [k]);

  const n = typeof etat === "object" ? etat.cartes.length : 0;
  const carte = typeof etat === "object" ? etat.cartes[k] : undefined;
  const fini = typeof etat === "object" && !carte;
  return (
    <div data-revision="" className="min-h-screen">
      <p className="text-body-sm font-semibold text-signal">{carte && n > 1 ? `Question ${k + 1} sur ${n}` : fini && n > 0 ? "Révision du jour" : "\u00a0"}</p>
      <h1 ref={titre} tabIndex={-1} className="mt-1 font-display text-h1 font-bold text-primary focus:outline-none">
        {fini && n > 0 ? "C’est fini pour aujourd’hui" : "À revoir aujourd’hui"}
      </h1>
      {etat === "attente" && <p className="mt-4 text-body text-secondary" role="status">Je prépare tes questions…</p>}
      {etat === "panne" && (
        <div className="mt-4" role="alert">
          <p className="text-body text-secondary">Les questions n’ont pas pu se charger. Vérifie ta connexion, puis réessaie.</p>
          <button type="button" className="btn-primary mt-4 focus-ring" onClick={() => window.location.reload()}>
            Réessayer
          </button>
        </div>
      )}
      {carte && (
        <Jeu
          key={k}
          carte={carte}
          derniere={k === n - 1}
          suite={(juste) => {
            if (!juste) setManquees((x) => x + 1);
            bouge.current = true;
            setK(k + 1);
          }}
        />
      )}
      {fini && <Fin jouees={n} manquees={manquees} faites={(etat as { faites: number }).faites} />}
    </div>
  );
}

function Jeu({ carte, derniere, suite }: { carte: Carte; derniere: boolean; suite: (juste: boolean) => void }) {
  const q = carte.posee;
  const [choix, setChoix] = useState<number | null>(null);
  const [saisie, setSaisie] = useState("");
  const [essais, setEssais] = useState(0);
  const [indice, setIndice] = useState(false);
  const [retour, setRetour] = useState<{ juste: boolean; message: string } | null>(null);
  const [juste, setJuste] = useState(false);
  const [correction, setCorrection] = useState(false);
  const racine = useRef<HTMLDivElement>(null);
  const apres = useRef<HTMLDivElement>(null);
  const debut = useRef(0);
  const close = juste || essais >= 2 || correction;
  useEffect(() => {
    debut.current = performance.now();
  }, []);
  useEffect(() => {
    const f = () => racine.current && ajusterFormules(racine.current);
    f();
    window.addEventListener("resize", f);
    document.fonts?.ready.then(f).catch(() => {});
    return () => window.removeEventListener("resize", f);
  }, [correction]);
  // le retour et le bouton suivant arrivent sous la question : on les amène à l'écran
  useEffect(() => {
    if (!retour) return;
    const doux = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    apres.current?.scrollIntoView({ block: "nearest", behavior: doux ? "smooth" : "auto" });
  }, [retour, close]);

  const ecrit = (evt: { type: string; [champ: string]: unknown }) => journal({ notion: carte.lecon, gabarit: carte.gabarit, graine: carte.graine, ...evt });
  const verifier = () => {
    const j = juger(q, { choix, saisie });
    if (!j) {
      setRetour({ juste: false, message: q.type === "nombre" ? (q.unite ? "Écris un nombre, dans l’unité écrite à droite de la case." : "Écris un nombre (par exemple 0,69 ou 8,0 × 10^6).") : "Écris d’abord ta réponse." });
      return;
    }
    ecrit({
      type: "revision_reponse",
      question: carte.question,
      qtype: q.type,
      essai: essais + 1,
      juste: j.juste,
      erreur: j.erreur,
      indice_vu: indice,
      ...(q.type === "qcm" ? { choix, n: q.options!.length } : {}),
      duree: Math.round(performance.now() - debut.current),
    });
    setEssais(essais + 1);
    setJuste(j.juste);
    // au second échec la question est close : on n'invite plus à reprendre, la correction arrive
    setRetour({ juste: j.juste, message: essais + 1 >= 2 ? j.message.replace(" Reprends, une étape à la fois.", "") : j.message });
    if (!j.juste && essais + 1 >= 2) {
      ecrit({ type: "revision_correction", tout_juste: false });
      setCorrection(true);
    }
  };
  // la correction couvre tout l'exercice : la réponse à la question posée est dite d'abord
  const nombre = typeof q.reponse === "number" ? String(Number.isInteger(q.reponse) ? q.reponse : Number(q.reponse.toPrecision(4))).replace(".", ",") : "";
  const attendue = q.type === "texte" ? String(q.reponse) : nombre && !nombre.includes("e") ? `${nombre} ${q.unite ?? ""}`.trim() : "";
  const options = useMemo(() => q.options?.map((o) => rendre(o.t)), [q]);
  return (
    <div ref={racine} className="mt-3">
      <p className="pb-4 text-body-sm text-secondary">
        {fr(titreLecon(carte.lecon))} · {quand(carte.motif, carte.jours)}
      </p>
      <div className="exos-enonce mt-4" {...html(rendre(carte.enonce))} />
      {carte.figure && <div className="exos-figure" {...html(carte.figure)} />}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!close) verifier();
        }}
      >
        <div id="rev-q" className="exos-q" {...html(`<span>${rendre(q.q)}</span>`)} />
        {q.type === "qcm" ? (
          <div role="radiogroup" aria-labelledby="rev-q" className="exos-opts">
            {options!.map((t, m) => (
              <label key={m} className={`exos-opt min-h-touch${choix === m ? " sel" : ""}${close && q.options![m].ok && (juste || correction) ? " ok" : ""}`}>
                <input
                  type="radio"
                  name="rev"
                  checked={choix === m}
                  disabled={close}
                  onChange={() => {
                    setChoix(m);
                    setRetour(null);
                  }}
                />
                <span {...html(t)} />
                {close && q.options![m].ok && <span className="ml-auto shrink-0 self-center text-body-sm font-semibold text-success">Bonne réponse</span>}
              </label>
            ))}
          </div>
        ) : (
          <div className={`exos-saisie${q.type === "texte" ? " texte" : ""}`}>
            <input
              type="text"
              inputMode="text"
              autoCapitalize={q.type === "texte" ? "characters" : undefined}
              spellCheck={false}
              autoComplete="off"
              aria-labelledby="rev-q"
              placeholder={q.aide ?? "ta réponse"}
              value={saisie}
              disabled={close}
              onChange={(e) => {
                setSaisie(e.target.value);
                setRetour(null);
              }}
            />
            {q.unite && <span className="exos-unite" {...html(rendre(q.unite))} />}
          </div>
        )}
        {!close && (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <button type="submit" className="btn-primary focus-ring disabled:opacity-40" disabled={q.type === "qcm" ? choix == null : !saisie.trim()}>
              Vérifier
            </button>
            {q.indice && !indice && (
              <button type="button" className={LIEN} onClick={() => setIndice(true)}>
                Un indice
              </button>
            )}
            <button
              type="button"
              className={LIEN}
              onClick={() => {
                // sans réponse, la question compte comme manquée : elle reviendra
                if (!essais) ecrit({ type: "revision_reponse", question: carte.question, qtype: q.type, essai: 1, juste: false, erreur: null, indice_vu: indice });
                ecrit({ type: "revision_correction", tout_juste: false });
                setCorrection(true);
                setRetour({ juste: false, message: "" });
              }}
            >
              Je ne sais pas
            </button>
          </div>
        )}
        {indice && q.indice && !close && <p className="exos-indice" {...html(rendre(`Indice : ${q.indice}`))} />}
      </form>
      <div ref={apres} className="scroll-mb-6">
        <div aria-live="polite">
          {retour?.message && <p className={`exos-retour ${retour.juste ? "ok" : "ko"}`} {...html(rendre(retour.message))} />}
        </div>
        {close && (
          <>
            {correction && (
              <section aria-label="Correction" className="mt-5">
                <h2 className="exos-h3">Correction</h2>
                {attendue && <p className="mb-3 text-body font-semibold text-primary" {...html(rendre(`Réponse attendue : ${attendue}`))} />}
                {!carte.seule && <p className="mb-3 text-body-sm text-secondary">Tout l’exercice est corrigé ici. Ta question n’en est qu’une partie.</p>}
                <ol className="exos-lignes">
                  {carte.correction.map((l, i) => (
                    <li key={i}>
                      {l.tex && <span className="exos-f" {...html(formule(l.tex))} />}
                      {l.t && <span className="exos-t" {...html(rendre(l.t))} />}
                      {l.r && <span className="exos-r" {...html(rendre(l.r))} />}
                    </li>
                  ))}
                </ol>
              </section>
            )}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <button type="button" data-primary-action="" className="btn-primary focus-ring" onClick={() => suite(juste)}>
                {derniere ? "Terminer" : "Question suivante"}
              </button>
              {!correction && (
                <button
                  type="button"
                  className={LIEN}
                  onClick={() => {
                    ecrit({ type: "revision_correction", tout_juste: juste });
                    setCorrection(true);
                  }}
                >
                  Voir la correction
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const LIEN = "inline-flex min-h-touch items-center text-body-sm font-semibold text-primary underline decoration-border-soft underline-offset-4 hover:text-signal focus-ring";

function Fin({ jouees, manquees, faites }: { jouees: number; manquees: number; faites: number }) {
  const reprise = useMemo(() => repriseLecon(lireJournal(), (c) => Object.prototype.hasOwnProperty.call(TITRES_LECONS, c)), []);
  const phrase =
    jouees > 0
      ? manquees > 0
        ? "Ce que tu n’as pas trouvé reviendra bientôt, avec d’autres nombres."
        : "Tout est encore là. Ces points reviendront plus tard, avec d’autres nombres."
      : faites > 0
        ? "Tu as déjà fait ta révision du jour."
        : manqueAujourdhui(lireJournal(), Date.now())
          ? "Rien pour aujourd’hui. Demain, on reprend ce que tu as manqué."
          : "Rien à revoir aujourd’hui. Les questions viennent de ce que tu as fait dans les leçons et les exercices.";
  return (
    <>
      <p className="mt-4 max-w-lead text-body-lg text-secondary">{phrase}</p>
      {reprise && <p className="mt-6 text-body text-primary">{fr(`${reprise.phrase} ${TITRES_LECONS[reprise.cle]}.`)}</p>}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link href={reprise?.href ?? "/matieres"} data-primary-action="" className="btn-primary w-full focus-ring bp-medium:w-auto">
          {reprise ? reprise.action : "Choisir une leçon"}
        </Link>
        <Link href="/" className={LIEN}>
          Accueil
        </Link>
      </div>
    </>
  );
}
