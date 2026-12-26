"use client";

/**
 * ExercicesPilote — la page d'exercices d'une leçon pilote (refonte 2026-10, V3).
 *
 * Un exercice à la fois. Chaque exercice est un gabarit (voir
 * `exercices/modele.js`) : les nombres sont tirés au hasard, la réponse est
 * calculée par le code, la correction se déroule ligne par ligne. Les
 * questions se vérifient une par une ; une mauvaise réponse prévue (option
 * fausse, valeur piège) reçoit son explication et note l'erreur classique
 * qu'elle trahit. La fin récapitule ce qui est acquis et les erreurs vues.
 *
 * Chaque réponse s'écrit dans le journal de l'appareil (lib/journal) ; rien ne
 * part vers un serveur. Les gabarits d'une seule leçon se chargent (chargeurs.ts).
 *
 * À la suite des exercices générés, la leçon peut déclarer des exercices « sur le
 * document » (exercices-document/registre.ts) : ils s'ouvrent dans la même barre de
 * navigation, avec leur propre composant. Ils ne sont ni journalisés ni comptés au
 * bilan : leur état vit dans le composant, qui n'expose rien.
 */

import { journal, lireJournal } from "@/lib/journal";
import { Link } from "@/components/ui/Lien";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import { useFiliere } from "@/lib/useFiliere";
import { useHydrated } from "@/lib/useHydrated";
import { leconSuivante } from "@/lib/pilotes";
import { chargerExercices } from "./exercices/chargeurs";
import { hasard, nouvelleGraine } from "./exercices/hasard";
import { NIVEAUX, normaliser } from "./exercices/modele";
import { SEANCES } from "./exercices/seances";
import { chargerDocuments } from "./exercices-document/chargeurs";
import type { ExerciceDocument } from "./exercices-document/registre";
import { lireAvecUnite, proche } from "./exercices/nombre";
import { formule, rendre, typo } from "./exercices/texte";
import { htmlStable } from "@/lib/html-stable";

type Gabarit = any;
type Tirage = any;

type EtatQ = { saisie: string; choix: number | null; essais: number; juste: boolean; message: string | null };
type EtatEx = {
  graine: number;
  q: EtatQ[];
  lignes: number;
  correction: boolean;
  corrigeAvant: boolean;
  indices: number[];
  erreurs: string[];
};

/**
 * Une formule de correction plus large que son bloc voyait sa fin cachée (le bloc défile, rien ne le montre).
 * Elle se réduit d'abord pour tenir, jusqu'au corps plancher des leçons ; si elle ne tiendrait qu'en dessous,
 * elle garde son corps et se plie aux signes de relation (la classe `exos-f-plie` lève le « nowrap » de KaTeX),
 * puis se réduit encore si un seul de ses morceaux dépasse. Ce qui déborde après cela, le contrôle le signale.
 */
const FORMULE_MIN_PX = 12.75;
function ajusterFormules() {
  // les lignes de correction, et les formules détachées d'un énoncé ou d'une question (un système, une fonction
  // définie par morceaux) : celles-ci ne se plient pas, elles se réduisent seulement
  document.querySelectorAll<HTMLElement>(".exos-f, .exos-col .katex-display").forEach((f) => {
    const ligne = f.classList.contains("exos-f");
    if (!ligne && f.closest(".exos-f")) return;
    f.classList.remove("exos-f-plie");
    f.style.fontSize = "";
    const W = f.clientWidth;
    if (!W || f.scrollWidth <= W + 1) return;
    const t = parseFloat(getComputedStyle(f).fontSize);
    const tenir = () => (t * (W - 2)) / f.scrollWidth;
    if (!ligne || tenir() >= FORMULE_MIN_PX) {
      f.style.fontSize = `${Math.max(FORMULE_MIN_PX, tenir())}px`;
      return;
    }
    f.classList.add("exos-f-plie");
    if (f.scrollWidth > W + 1) f.style.fontSize = `${Math.max(FORMULE_MIN_PX, tenir())}px`;
  });
}

const etatNeuf = (graine: number, n: number): EtatEx => ({
  graine,
  q: Array.from({ length: n }, () => ({ saisie: "", choix: null, essais: 0, juste: false, message: null })),
  lignes: 0,
  correction: false,
  corrigeAvant: false,
  indices: [],
  erreurs: [],
});

const lettre = (i: number) => String.fromCharCode(97 + i);
const libelleTexte = (s: string) => typo(s.trim().replace(/\s*[;,]\s*$/, ".")).replace(/(\p{L})'(\p{L})/gu, "$1’$2");
/** « x_G(t) » du cadre se lit x avec G en indice : Unicode n'a pas ces lettres en indice, `lisible` ne peut pas le faire */
const libelleCadre = (s: string) =>
  libelleTexte(s)
    .split(/(^|[^\p{L}])(\p{L}_(?:\{[^{}]+\}|\p{L}+))/u)
    .map((t, i) => {
      if (i % 3 !== 2) return t;
      return (
        <Fragment key={i}>
          <i>{t[0]}</i>
          <sub>{t.slice(2).replace(/[{}]/g, "")}</sub>
        </Fragment>
      );
    });

type Bilan = "premier" | "apres" | "corrige" | "encours" | "nonfait";

function bilan(e: EtatEx | undefined, nq: number): Bilan {
  if (!e || (e.q.every((q) => q.essais === 0) && !e.correction)) return "nonfait";
  const tout = e.q.length === nq && e.q.every((q) => q.juste);
  if (tout && !e.corrigeAvant && e.q.every((q) => q.essais === 1) && !e.indices.length) return "premier";
  if (tout && !e.corrigeAvant) return "apres";
  return e.corrigeAvant || e.correction ? "corrige" : "encours";
}

/**
 * Ce que l'élève a déjà fait lors d'une visite précédente, relu dans le journal de l'appareil : pour chaque
 * exercice, le bilan de son dernier tirage commencé. Les nombres changent à chaque visite, donc les réponses ne
 * sont pas remises ; seul le résultat l'est. Le nombre de questions vient du tirage lui-même, refait avec sa graine.
 */
function dejaFait(nom: string, exercices: Gabarit[]): Record<string, Bilan> {
  const derniers = new Map<string, { graine: number; e: EtatEx }>();
  for (const v of lireJournal()) {
    if (v.notion !== nom || typeof v.gabarit !== "string" || typeof v.graine !== "number") continue;
    let d = derniers.get(v.gabarit);
    if (!d || d.graine !== v.graine) derniers.set(v.gabarit, (d = { graine: v.graine, e: etatNeuf(v.graine, 0) }));
    const { e } = d;
    const j = typeof v.question === "number" ? v.question : 0;
    if (v.type === "exo_reponse") {
      while (e.q.length <= j) e.q.push({ saisie: "", choix: null, essais: 0, juste: false, message: null });
      e.q[j] = { ...e.q[j], essais: e.q[j].essais + 1, juste: e.q[j].juste || v.juste === true };
    } else if (v.type === "exo_indice") e.indices.push(j);
    else if (v.type === "exo_correction") {
      e.correction = true;
      if (v.tout_juste !== true) e.corrigeAvant = true;
    }
  }
  const s: Record<string, Bilan> = {};
  for (const x of exercices) {
    const d = derniers.get(x.id);
    if (!d) continue;
    let nq = d.e.q.length;
    try {
      nq = x.gen(hasard(d.graine)).questions.length;
    } catch {
      /* l'exercice a changé depuis : on garde le nombre de questions vues */
    }
    s[x.id] = bilan(d.e, nq);
  }
  return s;
}

const LIBELLE_BILAN = {
  premier: "réussi du premier coup",
  apres: "réussi après une erreur ou un indice",
  corrige: "correction consultée",
  encours: "commencé",
  nonfait: "pas encore fait",
};

// une seule liste vide : sa référence stable évite de relancer les effets à chaque rendu
const VIDE: any[] = [];

export function ExercicesPilote({
  nom,
  matiere,
  titre,
  libelles,
  lecon,
}: {
  /** le nom du pilote : ses exercices sont lus dans le catalogue */
  nom: string;
  matiere: string;
  titre: string;
  /** identifiant de capacité → libellé officiel, lu dans le référentiel */
  libelles: Record<string, string>;
  lecon: string;
}) {
  const pret = useHydrated();
  const { filiere, mounted } = useFiliere();
  const suivante = leconSuivante(nom, mounted ? filiere : null);
  // les exercices de cette leçon seulement, demandés au serveur après l'affichage de la page
  const [charge, setCharge] = useState<{ exercices: Gabarit[]; documents: ExerciceDocument[] } | null>(null);
  const [panne, setPanne] = useState(false);
  useEffect(() => {
    let vivant = true;
    Promise.all([chargerExercices(nom), chargerDocuments(nom)])
      .then(([exercices, documents]) => vivant && setCharge({ exercices, documents }))
      .catch(() => vivant && setPanne(true));
    return () => {
      vivant = false;
    };
  }, [nom]);
  const exercices = charge?.exercices ?? VIDE;
  const N = exercices.length;
  const documents: ExerciceDocument[] = charge?.documents ?? VIDE;
  const D = documents.length;
  const NT = N + D;
  const [k, setK] = useState(0);
  // une graine par exercice sur le document (tirée dans le navigateur) ; ceux déjà ouverts restent montés
  // (cachés) pour que l'élève retrouve sa réponse en revenant
  const [grainesDoc, setGrainesDoc] = useState<number[]>([]);
  const [ouverts, setOuverts] = useState<number[]>([]);
  const [etats, setEtats] = useState<EtatEx[]>([]);
  const [deja, setDeja] = useState<Record<string, Bilan>>({});

  // les nombres ne se tirent qu'une fois dans le navigateur (le serveur ne rend pas d'exercice)
  useEffect(() => {
    if (pret && !etats.length) setEtats(exercices.map(() => etatNeuf(nouvelleGraine(), 0)));
  }, [pret, etats.length, exercices]);
  // à l'ouverture : l'exercice demandé par l'adresse (`?exercice=<id>`), sinon là où il s'était arrêté
  useEffect(() => {
    if (!pret || !exercices.length) return;
    const passe = dejaFait(nom, exercices);
    setDeja(passe);
    const demande = new URLSearchParams(window.location.search).get("exercice");
    const vise = demande ? exercices.findIndex((x) => x.id === demande) : -1;
    // là où l'élève s'est arrêté : son dernier exercice s'il n'est pas fini, sinon le premier à faire après lui
    const aFaire = (x: Gabarit) => (passe[x.id] ?? "nonfait") === "nonfait" || passe[x.id] === "encours";
    const vus = lireJournal().filter((v) => v.notion === nom && typeof v.gabarit === "string" && String(v.type).startsWith("exo_"));
    const dernier = vus.length ? exercices.findIndex((x) => x.id === vus[vus.length - 1].gabarit) : 0;
    const apres = exercices.findIndex((x, i) => i >= dernier && aFaire(x));
    const suivant = apres >= 0 ? apres : exercices.findIndex(aFaire);
    setK(vise >= 0 ? vise : Math.max(0, suivant));
  }, [pret, exercices, nom]);
  // le résultat d'un exercice : celui de cette visite s'il est commencé, sinon celui d'avant
  const bilanDe = (i: number): Bilan => {
    const b = bilan(etats[i], etats[i]?.q.length ?? 0);
    return b === "nonfait" ? (deja[exercices[i]?.id] ?? b) : b;
  };
  useEffect(() => {
    if (pret && D && grainesDoc.length !== D) setGrainesDoc(documents.map(() => nouvelleGraine()));
  }, [pret, D, documents, grainesDoc.length]);

  const kd = k >= N && k < NT ? k - N : -1;
  const docCourant = kd >= 0 ? documents[kd] : null;
  useEffect(() => {
    if (kd >= 0) setOuverts((o) => (o.includes(kd) ? o : [...o, kd]));
  }, [kd]);

  const ex = k < N ? exercices[k] : null;
  const e = etats[k];
  const tirage: Tirage | null = useMemo(() => (ex && e ? ex.gen(hasard(e.graine)) : null), [ex, e?.graine]); // eslint-disable-line react-hooks/exhaustive-deps

  // un état de questions à la bonne taille pour ce tirage
  useEffect(() => {
    if (!tirage || !e) return;
    if (e.q.length !== tirage.questions.length) {
      setEtats((s) => s.map((x, i) => (i === k ? { ...etatNeuf(x.graine, tirage.questions.length) } : x)));
    }
  }, [tirage, e, k]);

  const maj = (f: (x: EtatEx) => EtatEx) => setEtats((s) => s.map((x, i) => (i === k ? f(x) : x)));

  // une ligne de correction plus large que son bloc : son corps se réduit pour qu'elle tienne, comme dans le
  // lecteur des leçons (noyau.js, ajusteMath) ; sous le plancher, elle défile et le contrôle la signale
  useEffect(() => {
    ajusterFormules();
  });
  useEffect(() => {
    const f = () => ajusterFormules();
    window.addEventListener("resize", f);
    document.fonts?.ready.then(f).catch(() => {});
    return () => window.removeEventListener("resize", f);
  }, []);

  // au téléphone, la ligne des numéros défile : l'exercice ouvert y reste visible (sans bouger la page)
  const suivi = useRef<HTMLOListElement>(null);
  const centre = useRef<HTMLElement | null>(null);
  useEffect(() => {
    // pas de dépendance à [k] : pendant « Préparation des exercices… » la ligne n'existe pas encore, puis elle
    // naît à gauche ; on la centre donc à chaque nouvelle pastille ouverte, jamais deux fois sur la même
    const ol = suivi.current;
    const on = ol?.querySelector<HTMLElement>(".on") ?? null;
    if (on === centre.current) return;
    centre.current = on;
    if (ol && on) ol.scrollLeft += on.getBoundingClientRect().left - ol.getBoundingClientRect().left - ol.clientWidth / 2 + 22;
  });

  // changer d'exercice ramène en haut, sur son titre : l'écran gardait la hauteur du précédent et ouvrait le suivant
  // au milieu de ses questions (téléphone, 24 décembre)
  const change = useRef(false);
  const aller = (i: number) => {
    change.current = true;
    setK(i);
  };
  // un nouveau tirage aussi : le bouton est tout en bas, l'énoncé qui vient de changer est tout en haut
  const retirer = (tirer: () => void) => {
    change.current = true;
    tirer();
  };
  useEffect(() => {
    const h = change.current ? document.querySelector<HTMLElement>(".exos .exos-h") : null;
    if (!h) return; // l'exercice se tire encore : l'effet repasse au rendu suivant
    change.current = false;
    window.scrollTo({ top: 0 });
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
  });

  // le temps mis à répondre : depuis l'affichage de l'énoncé, puis depuis la réponse précédente
  const tVue = useRef(0);
  useEffect(() => {
    tVue.current = performance.now();
  }, [k, e?.graine]);
  const duree = () => {
    const d = Math.round(performance.now() - tVue.current);
    tVue.current = performance.now();
    return d;
  };

  const verifier = (j: number) => {
    if (!tirage || !e) return;
    const q = tirage.questions[j];
    const s = e.q[j];
    let juste = false;
    let message = "";
    let erreur: string | null = null;
    const peutIndice = !!q.indice && !e.indices.includes(j);
    if (q.type === "qcm") {
      if (s.choix == null) return;
      const o = q.options[s.choix];
      juste = !!o.ok;
      message = o.fb || (juste ? "Juste." : "Ce n’est pas ça.");
      if (!juste && o.erreur) erreur = o.erreur;
    } else if (q.type === "texte") {
      const v = normaliser(s.saisie);
      if (!v) {
        maj((x) => ({ ...x, q: x.q.map((y, i) => (i === j ? { ...y, message: "Écris ta réponse avec des lettres (par exemple AUG GUG CAC)." } : y)) }));
        return;
      }
      juste = [q.reponse, ...(q.variantes || [])].some((r: string) => normaliser(r) === v);
      if (juste) message = "Juste.";
      else {
        const p = (q.pieges || []).find((x: any) => normaliser(x.v) === v);
        message = p
          ? p.fb
          : peutIndice
            ? "Ce n’est pas ça. Reprends lettre par lettre, ou demande un indice."
            : "Ce n’est pas ça. Reprends lettre par lettre.";
        if (p?.erreur) erreur = p.erreur;
      }
    } else {
      const { v, autre } = lireAvecUnite(s.saisie, q.unite);
      if (!Number.isFinite(v)) {
        // une autre unité, ou pas un nombre : ce n'est pas encore un essai
        const dit = autre
          ? q.unite
            ? "Donne ta réponse dans l’unité écrite à droite de la case."
            : "Écris le nombre seul, sans rien derrière."
          : "Écris un nombre (par exemple 0,69 ou 8,0 × 10^6).";
        maj((x) => ({ ...x, q: x.q.map((y, i) => (i === j ? { ...y, message: dit } : y)) }));
        return;
      }
      juste = proche(v, q.reponse, q.tol);
      if (juste) message = "Juste.";
      else {
        const p = (q.pieges || []).find((x: any) => proche(v, x.v, q.tol));
        message = p
          ? p.fb
          : peutIndice
            ? "Ce n’est pas la bonne valeur. Reprends ton calcul, ou demande un indice."
            : "Ce n’est pas la bonne valeur. Reprends ton calcul.";
        if (p?.erreur) erreur = p.erreur;
      }
    }
    journal({
      type: "exo_reponse",
      notion: nom,
      gabarit: ex?.id,
      graine: e.graine,
      question: j,
      qtype: q.type,
      essai: s.essais + 1,
      juste,
      erreur,
      indice_vu: e.indices.includes(j),
      // pour relire la réponse plus tard : l'option choisie, combien étaient montrées, le temps mis
      ...(q.type === "qcm" ? { choix: s.choix, n: q.options.length } : {}),
      duree: duree(),
    });
    maj((x) => ({
      ...x,
      erreurs: erreur && !x.erreurs.includes(erreur) ? [...x.erreurs, erreur] : x.erreurs,
      q: x.q.map((y, i) => (i === j ? { ...y, essais: y.essais + 1, juste: y.juste || juste, message } : y)),
    }));
  };

  if (panne) {
    return (
      <div className="exos" data-exercices={nom}>
        <p className="exos-attente" role="alert">
          Les exercices n’ont pas pu se charger. Vérifie ta connexion, puis réessaie.
        </p>
        <p className="exos-attente">
          <button type="button" className="exos-btn" onClick={() => window.location.reload()}>
            Réessayer
          </button>
        </p>
      </div>
    );
  }
  if (!pret || !charge || (N > 0 && !etats.length) || grainesDoc.length !== D || (ex && (!tirage || !e || e.q.length !== tirage.questions.length))) {
    return (
      <div className="exos" data-exercices={nom} aria-busy="true">
        <p className="exos-attente">Préparation des exercices…</p>
      </div>
    );
  }

  const autresTirages = nom === "expression-genetique";
  const barre = (
    <div className="exos-barre">
      <div className="exos-titre">
        <span className="exos-matiere">{matiere}</span>
        <h1 className="font-display">{titre}</h1>
        <span className="exos-badge">exercices</span>
      </div>
      <ol ref={suivi} className="exos-suivi" aria-label="Les exercices">
        {exercices.map((x, i) => {
          const b = bilanDe(i);
          const sep = (x.seance ?? 1) > 1 && (exercices[i - 1]?.seance ?? 1) !== x.seance;
          return (
            <li key={x.id} className={sep ? "exos-sep" : undefined} data-seance={sep ? `séance ${x.seance}` : undefined}>
              <button
                type="button"
                className={`exos-pastille b-${b}${i === k ? " on" : ""}`}
                aria-current={i === k ? "step" : undefined}
                aria-label={`Exercice ${i + 1} : ${x.titre} — ${LIBELLE_BILAN[b]}`}
                onClick={() => aller(i)}
              >
                {i + 1}
              </button>
            </li>
          );
        })}
        {documents.map((d, i) => (
          <li key={d.id} className={i === 0 ? "exos-sep" : undefined} data-seance={i === 0 ? "sur le document" : undefined}>
            <button
              type="button"
              className={`exos-pastille sur-document${N + i === k ? " on" : ""}`}
              aria-current={N + i === k ? "step" : undefined}
              aria-label={`Exercice ${N + i + 1} : ${d.titre} — sur le document`}
              onClick={() => aller(N + i)}
            >
              {N + i + 1}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            className={`exos-pastille fin${k === NT ? " on" : ""}`}
            onClick={() => aller(NT)}
            aria-label="Le bilan"
          >
            ✓
          </button>
        </li>
      </ol>
      <Link href={lecon} className="exos-lecon">
        ← Leçon
      </Link>
    </div>
  );

  // les exercices sur le document déjà ouverts : montés, cachés sauf celui qu'on regarde
  const piles = documents.map((d, i) =>
    ouverts.includes(i) || i === kd ? (
      <div key={d.id} hidden={i !== kd}>
        <d.composant key={grainesDoc[i]} graine={grainesDoc[i]} />
      </div>
    ) : null,
  );

  if (docCourant) {
    return (
      <div className="exos" data-exercices={nom}>
        {barre}
        <main className="exos-col exos-doc ex-page" data-exercice-document={docCourant.id}>
          <p className="exos-kicker">
            Exercice {k + 1} sur {NT} · {NIVEAUX[docCourant.niveau]} · sur le document
          </p>
          <h2 className="exos-h">{typo(docCourant.titre)}</h2>
          <p className="exos-cadre">
            Au programme :{" "}
            <span title={docCourant.capacites.join(" · ")}>
              {libelleCadre(libelles[docCourant.capacites[0]] ?? docCourant.capacites[0])}
            </span>
          </p>
          {piles}
          <div className="exos-actions">
            <button
              type="button"
              className="exos-btn ghost"
              onClick={() => retirer(() => setGrainesDoc((g) => g.map((x, i) => (i === kd ? nouvelleGraine() : x))))}
            >
              ↻ Nouveaux nombres
            </button>
            <span className="exos-graine">tirage n° {grainesDoc[kd]}</span>
            <button type="button" className="exos-btn" onClick={() => aller(k + 1)}>
              {k === NT - 1 ? "Voir le bilan →" : "Exercice suivant →"}
            </button>
          </div>
        </main>
      </div>
    );
  }

  if (!ex) {
    const vues = etats.flatMap((x) => x.erreurs);
    const compte = { premier: 0, apres: 0, corrige: 0, encours: 0, nonfait: 0 };
    exercices.forEach((_, i) => compte[bilanDe(i)]++);
    return (
      <div className="exos" data-exercices={nom}>
        {barre}
        <main className="exos-col">
          <p className="exos-kicker">Le bilan</p>
          <h2 className="exos-h">Ce que tu sais faire</h2>
          <ul className="exos-bilan">
            {exercices.map((x, i) => {
              const b = bilanDe(i);
              return (
                <li key={x.id} className={`b-${b}`}>
                  <span className="exos-bilan-n">{i + 1}</span>
                  <span>
                    {typo(x.titre)} <span className="exos-niveau">· {NIVEAUX[x.niveau as 1 | 2 | 3]}</span>
                  </span>
                  <span className="exos-bilan-r">{LIBELLE_BILAN[b]}</span>
                </li>
              );
            })}
          </ul>
          <p className="exos-texte">
            {compte.premier} du premier coup, {compte.apres} après une erreur ou un indice, {compte.corrige} avec la
            correction, {compte.encours > 0 ? `${compte.encours} commencé${compte.encours > 1 ? "s" : ""}, ` : ""}
            {compte.nonfait} pas encore fait{compte.nonfait > 1 ? "s" : ""}.
          </p>
          {D > 0 && (
            <p className="exos-petit">
              Les exercices sur le document ne sont pas comptés ici : l’application ne suit pas encore ce que tu y fais.
            </p>
          )}
          {vues.length > 0 && (
            <>
              <h3 className="exos-h3">Les erreurs classiques que tu as rencontrées</h3>
              <ul className="exos-liste">
                {[...new Set(vues)].map((v) => (
                  <li key={v} dangerouslySetInnerHTML={htmlStable(rendre(v))} />
                ))}
              </ul>
              <p className="exos-petit">
                Tes réponses sont gardées sur cet appareil, dans <Link href="/ou-j-en-suis">Où&nbsp;j’en&nbsp;suis</Link>.
              </p>
            </>
          )}
          <div className="exos-actions">
            <button
              type="button"
              className="exos-btn"
              onClick={() => {
                setEtats(exercices.map(() => etatNeuf(nouvelleGraine(), 0)));
                setGrainesDoc(documents.map(() => nouvelleGraine()));
                setOuverts([]);
                setDeja({});
                aller(0);
              }}
            >
              {autresTirages ? "Recommencer avec d’autres énoncés" : "Recommencer avec d’autres nombres"}
            </button>
            <Link href={lecon} className="exos-btn ghost">
              ← Revoir la leçon
            </Link>
            {suivante && (
              <Link href={`/pilote/${suivante.cle}`} className="exos-btn ghost">
                Leçon suivante : {typo(suivante.titre)} →
              </Link>
            )}
          </div>
          {piles}
        </main>
      </div>
    );
  }

  const tout = e.q.every((q) => q.juste);
  return (
    <div className="exos" data-exercices={nom}>
      {barre}
      <main className="exos-col">
        <p className="exos-kicker">
          Exercice {k + 1} sur {NT} · {NIVEAUX[ex.niveau as 1 | 2 | 3]}
        </p>
        {(ex.seance ?? 1) > 1 && (
          <p className="exos-seance">
            Séance {ex.seance} : {(SEANCES as Record<string, Record<number, string>>)[nom]?.[ex.seance] ?? ""}. Cette
            leçon n’est pas encore écrite : l’exercice est là pour la suite.
          </p>
        )}
        <h2 className="exos-h">{typo(ex.titre)}</h2>
        <p className="exos-cadre">
          Au programme :{" "}
          <span title={ex.capacites.join(" · ")}>{libelleCadre(libelles[ex.capacites[0]] ?? ex.capacites[0])}</span>
          {ex.filieres && <span>filières {ex.filieres.join(", ")} seulement</span>}
        </p>
        <div className="exos-enonce" dangerouslySetInnerHTML={htmlStable(rendre(tirage.enonce))} />
        {tirage.figure && <div className="exos-figure" dangerouslySetInnerHTML={htmlStable(tirage.figure)} />}
        <ol className="exos-questions">
          {tirage.questions.map((q: any, j: number) => {
            const s = e.q[j];
            const id = `q-${k}-${j}`;
            return (
              <li key={j} className={s.juste ? "juste" : s.essais ? "essaye" : ""}>
                <div className="exos-q">
                  <span className="exos-lettre">{lettre(j)})</span>
                  <span id={`${id}-l`} dangerouslySetInnerHTML={htmlStable(rendre(q.q))} />
                </div>
                {q.type === "qcm" ? (
                  <div className="exos-opts" role="radiogroup" aria-labelledby={`${id}-l`}>
                    {q.options.map((o: any, m: number) => (
                      <label key={m} className={`exos-opt${s.choix === m ? " sel" : ""}${s.juste && o.ok ? " ok" : ""}`}>
                        <input
                          type="radio"
                          name={id}
                          checked={s.choix === m}
                          disabled={s.juste}
                          onChange={() =>
                            maj((x) => ({ ...x, q: x.q.map((y, i) => (i === j ? { ...y, choix: m, message: null } : y)) }))
                          }
                        />
                        <span dangerouslySetInnerHTML={htmlStable(rendre(o.t))} />
                      </label>
                    ))}
                  </div>
                ) : (
                  <div className={`exos-saisie${q.type === "texte" ? " texte" : ""}`}>
                    <input
                      id={id}
                      type="text"
                      inputMode="text"
                      autoCapitalize={q.type === "texte" ? "characters" : undefined}
                      spellCheck={false}
                      autoComplete="off"
                      aria-labelledby={`${id}-l`}
                      value={s.saisie}
                      disabled={s.juste}
                      placeholder={q.aide ?? "ta réponse"}
                      onChange={(ev) => {
                        const v = ev.target.value;
                        maj((x) => ({ ...x, q: x.q.map((y, i) => (i === j ? { ...y, saisie: v, message: null } : y)) }));
                      }}
                      onKeyDown={(ev) => {
                        if (ev.key === "Enter") verifier(j);
                      }}
                    />
                    {q.unite && <span className="exos-unite" dangerouslySetInnerHTML={htmlStable(rendre(q.unite))} />}
                  </div>
                )}
                <div className="exos-q-actions">
                  {!s.juste && (
                    <button
                      type="button"
                      className="exos-btn petit"
                      onClick={() => verifier(j)}
                      disabled={q.type === "qcm" ? s.choix == null : !s.saisie.trim()}
                    >
                      Vérifier
                    </button>
                  )}
                  {q.indice && !s.juste && !e.indices.includes(j) && (
                    <button
                      type="button"
                      className="exos-btn petit ghost"
                      onClick={() => {
                        journal({ type: "exo_indice", notion: nom, gabarit: ex?.id, graine: e.graine, question: j });
                        maj((x) => ({ ...x, indices: [...x.indices, j] }));
                      }}
                    >
                      Un indice
                    </button>
                  )}
                </div>
                {e.indices.includes(j) && q.indice && (
                  <p className="exos-indice" dangerouslySetInnerHTML={htmlStable(rendre("Indice : " + q.indice))} />
                )}
                <p
                  className={`exos-retour${s.juste ? " ok" : s.message ? " ko" : ""}`}
                  aria-live="polite"
                  dangerouslySetInnerHTML={htmlStable(s.message ? rendre(s.message) : "")}
                />
              </li>
            );
          })}
        </ol>

        <section className="exos-correction" aria-label="Correction">
          {!e.correction ? (
            <button
              type="button"
              className="exos-btn ghost"
              onClick={() => {
                journal({ type: "exo_correction", notion: nom, gabarit: ex?.id, graine: e.graine, tout_juste: e.q.length > 0 && e.q.every((q) => q.juste) });
                maj((x) => {
                  const dejaTout = x.q.length > 0 && x.q.every((q) => q.juste);
                  return { ...x, correction: true, corrigeAvant: x.corrigeAvant || !dejaTout, lignes: 1 };
                });
              }}
            >
              {tout ? "Voir la correction rédigée" : "Voir la correction"}
            </button>
          ) : (
            <>
              <h3 className="exos-h3">Correction</h3>
              <ol className="exos-lignes">
                {tirage.correction.slice(0, e.lignes).map((l: any, i: number) => (
                  <li key={i}>
                    {l.tex && <span className="exos-f" dangerouslySetInnerHTML={htmlStable(formule(l.tex))} />}
                    {l.t && <span className="exos-t" dangerouslySetInnerHTML={htmlStable(rendre(l.t))} />}
                    {l.r && <span className="exos-r" dangerouslySetInnerHTML={htmlStable(rendre(l.r))} />}
                  </li>
                ))}
              </ol>
              {e.lignes < tirage.correction.length && (
                <button type="button" className="exos-btn ghost" onClick={() => maj((x) => ({ ...x, lignes: x.lignes + 1 }))}>
                  Ligne suivante ↓
                </button>
              )}
            </>
          )}
        </section>

        <div className="exos-actions">
          <button type="button" className="exos-btn ghost" onClick={() => retirer(() => maj(() => etatNeuf(nouvelleGraine(), 0)))}>
            {autresTirages ? "↻ Autre tirage" : "↻ Nouveaux nombres"}
          </button>
          <span className="exos-graine">tirage n° {e.graine}</span>
          <button type="button" className="exos-btn" onClick={() => aller(k + 1)}>
            {k === NT - 1 ? "Voir le bilan →" : "Exercice suivant →"}
          </button>
        </div>
        {piles}
      </main>
    </div>
  );
}
