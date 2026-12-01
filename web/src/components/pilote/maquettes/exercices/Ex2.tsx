"use client";

import { useMemo, useState } from "react";
import { lireNombre } from "../../exercices/nombre";
import { rendre } from "../../exercices/texte";
import { ty } from "../outils";
import { Champ, Question, useQuestions } from "./Question";
import { Noeud, P63, POTENTIEL, baseTexte, kyTexte, nf, nomDuSignal, nt, tirageOscillo } from "./calculs";
import { Txt } from "./svgOutils";

/**
 * Exercice 2 — « Brancher l’oscilloscope » : l’élève pose deux pinces sur le schéma ; l’écran, à côté,
 * montre en direct la différence de potentiel qu’il a branchée (calculée : V(voie) − V(masse)).
 */

const W = 760;
const H = 620;
const TOP = 84;
const BOT = 224;
const NOEUDS: Record<Noeud, { x: number; y: number; nom: string; place: string }> = {
  A: { x: 270, y: TOP, nom: "A", place: "entre le générateur et R" },
  B: { x: 500, y: TOP, nom: "B", place: "entre R et C" },
  M: { x: 380, y: BOT, nom: "M", place: "entre C et le générateur" },
};
// l'écran
const SX = 80;
const SW = 600;
const SY = 346;
const DIV_X = 60;
const DIV_Y = 44;
const NDX = 10;
const NDY = 6;
const SH = NDY * DIV_Y;
const Y0 = SY + SH / 2;

type Pinces = { voie: Noeud | null; masse: Noeud | null; active: "voie" | "masse" };

export function Ex2({ graine }: { graine: number }) {
  const T = useMemo(() => tirageOscillo(graine), [graine]);
  const Q = useQuestions(2);
  const [p, setP] = useState<Pinces>({ voie: null, masse: null, active: "voie" });
  const [saisie, setSaisie] = useState("");

  const cour = Q.courante;
  const branchementFerme = cour > 0;
  // une fois la question 1 corrigée, l’écran montre le bon branchement
  const pinces: Pinces = Q.qs[0].revelee && !Q.qs[0].juste ? { voie: "B", masse: "M", active: "voie" } : p;

  const poser = (n: Noeud) => {
    if (branchementFerme) return;
    setP((c) => (c.active === "voie" ? { ...c, voie: n, active: "masse" } : { ...c, masse: n, active: "voie" }));
  };
  const placer = (quelle: "voie" | "masse", n: Noeud) =>
    setP((c) => ({ ...c, [quelle]: n, active: quelle === "voie" ? "masse" : "voie" }));

  const pret1 = p.voie !== null && p.masse !== null;
  const validerBranchement = () => {
    if (!p.voie || !p.masse) return;
    const s = nomDuSignal(p.voie, p.masse);
    if (s === "uC")
      return Q.valider(0, {
        ok: true,
        message: `Juste. La voie en B et la masse en M : l’écran affiche $V_B - V_M = u_C$, la tension aux bornes du condensateur. Tu la vois monter vers $E$.`,
      });
    const retours: Record<string, string> = {
      uR: `La voie en A et la masse en B : l’écran affiche $V_A - V_B = u_R$, la tension aux bornes du conducteur ohmique. Elle part de $E$ et descend. Le condensateur est entre B et M.`,
      E: `La voie en A et la masse en M : l’écran affiche $V_A - V_M = E$, la tension du générateur, une ligne plate. Le condensateur n’est pas entre A et M : il est entre B et M.`,
      "-uC": `Les deux pinces sont inversées : l’écran affiche $V_M - V_B = -u_C$, la courbe retournée. La voie se met sur la borne où l’on veut une tension positive, la masse sur l’autre.`,
      "-uR": `La voie en B et la masse en A : l’écran affiche $V_B - V_A = -u_R$, la tension de R, mais retournée. Et ce n’est pas $u_C$ : le condensateur est entre B et M.`,
      "-E": `La voie en M et la masse en A : l’écran affiche $-E$, une ligne plate sous le zéro. Le condensateur est entre B et M.`,
      nul: `Les deux pinces sont sur le même nœud : la tension entre elles est nulle, l’écran montre une ligne plate sur le zéro. Il faut deux nœuds différents, ceux des bornes du condensateur.`,
    };
    Q.valider(0, { ok: false, message: retours[s] });
  };

  const validerLecture = () => {
    const x = lireNombre(saisie);
    const ok = Number.isFinite(x) && Math.abs(x - T.tauDiv) <= 0.25;
    if (ok)
      return Q.valider(1, {
        ok: true,
        message: `Juste : $\\tau$ vaut environ ${nf(x)} divisions, soit ${nf(x * T.base)} s avec la base de temps affichée.`,
      });
    let m = `Ce n’est pas la bonne lecture. $\\tau$ est la durée au bout de laquelle $u_C$ atteint 63 % de $E$ : cherche où la courbe passe à cette hauteur, puis compte les divisions depuis le début de la courbe.`;
    if (Number.isFinite(x)) {
      if (x >= 3.3 * T.tauDiv) m = `Tu as lu l’endroit où la courbe rejoint son palier : c’est environ $5\\,\\tau$, pas $\\tau$. Cherche plutôt le point à 63 % de $E$.`;
      else if (Math.abs(x - Math.LN2 * T.tauDiv) <= 0.25) m = `Tu as lu l’instant où $u_C$ vaut la moitié de $E$ : c’est $\\tau\\,\\ln 2$, pas $\\tau$. Cherche le point à 63 % de $E$.`;
      else if (Math.abs(x - T.tau) <= 0.25 && T.base !== 1) m = `Ce nombre est $\\tau$ en secondes. La question demande des divisions : divise par la base de temps, ${nf(T.base)} s par division.`;
      else if (Math.abs(x - T.tau * T.base) <= 0.25 && T.base !== 1) m = `Tu as multiplié par la base de temps. Pour passer des secondes aux divisions, on divise : $\\tau$ en divisions $= \\tau / b$.`;
    }
    Q.valider(1, { ok: false, message: m });
  };

  const enonce = `Un condensateur se charge à travers un conducteur ohmique $R = ${nt(T.Rk)}$ kΩ, sous une tension $E = ${nt(T.E)}$ V (sa capacité vaut $C = ${nt(T.Cuf)}$ µF). On ferme l’interrupteur K à $t = 0$. Un oscilloscope est branché sur le circuit : son écran, sous le schéma, montre en direct ce que ton branchement afficherait.`;

  // le signal affiché
  const sig = pinces.voie && pinces.masse ? { voie: pinces.voie, masse: pinces.masse } : null;
  const NP = 200;
  const tFin = NDX * T.base;
  let d = "";
  if (sig) {
    for (let i = 0; i <= NP; i++) {
      const t = (tFin * i) / NP;
      const v = POTENTIEL(sig.voie, t, T.E, T.tau) - POTENTIEL(sig.masse, t, T.E, T.tau);
      const x = SX + (i / NP) * SW;
      const y = Y0 - (v / T.ky) * DIV_Y;
      d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `;
    }
  }
  const xTau = SX + T.tauDiv * DIV_X;
  const y63 = Y0 - ((P63 * T.E) / T.ky) * DIV_Y;
  const tauFerme = Q.ferme(1);

  const nodeLabel = (n: Noeud) =>
    `Nœud ${n}, ${NOEUDS[n].place}${branchementFerme ? "" : ` : poser la pince ${p.active === "voie" ? "voie Y1" : "masse"} ici`}`;

  return (
    <div className="ex-disposition" data-exo="2" data-e={T.E} data-tau={T.tau} data-base={T.base} data-ky={T.ky} data-taudiv={T.tauDiv}>
      <div className="ex-doc">
        <figure className="ex-doc-card" data-document="oscillo">
          <figcaption className="ex-doc-legende">{ty("Document : le circuit RC série et l’écran de l’oscilloscope")}</figcaption>
          <svg viewBox={`0 0 ${W} ${H}`} className="ex-svg" role="group" aria-label="Document : schéma du circuit RC série avec trois nœuds A, B et M, et écran de l’oscilloscope.">
            <rect x={0} y={0} width={W} height={H} className="ex-fond" />
            <defs>
              <clipPath id="ex2-ecran">
                <rect x={SX} y={SY} width={SW} height={SH} />
              </clipPath>
            </defs>

            {/* le circuit */}
            <g className="ex-fil">
              <path d={`M110 120 V${TOP} H170`} fill="none" />
              <path d={`M230 ${TOP} H310`} fill="none" />
              <path d={`M450 ${TOP} H650 V140`} fill="none" />
              <path d={`M650 162 V${BOT} H110 V188`} fill="none" />
              <rect x={310} y={TOP - 18} width={140} height={36} className="ex-comp" />
              <line x1={622} x2={678} y1={140} y2={140} />
              <line x1={622} x2={678} y1={162} y2={162} />
              <circle cx={110} cy={154} r={34} className="ex-comp" />
              <line x1={170} y1={TOP} x2={230} y2={TOP} />
            </g>
            <circle cx={170} cy={TOP} r={5} className="ex-pointfil" />
            <circle cx={230} cy={TOP} r={5} className="ex-pointfil" />
            <Txt x={110} y={146} s="+" cls="ex-t" anchor="middle" />
            <Txt x={110} y={176} s="−" cls="ex-t" anchor="middle" />
            <Txt x={64} y={162} s="E" cls="ex-t" anchor="end" />
            <Txt x={200} y={TOP - 24} s="K" cls="ex-t" anchor="middle" />
            <Txt x={380} y={TOP - 30} s="R" cls="ex-t" anchor="middle" />
            <Txt x={700} y={158} s="C" cls="ex-t" anchor="start" />

            {/* les nœuds cliquables */}
            {(Object.keys(NOEUDS) as Noeud[]).map((n) => {
              const { x, y } = NOEUDS[n];
              const sous = y > TOP;
              return (
                <g
                  key={n}
                  className={`ex-noeud${branchementFerme ? " ferme" : ""}`}
                  role="button"
                  tabIndex={branchementFerme ? -1 : 0}
                  aria-disabled={branchementFerme}
                  aria-label={nodeLabel(n)}
                  data-noeud={n}
                  onClick={() => poser(n)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      poser(n);
                    }
                  }}
                >
                  <circle cx={x} cy={y} r={52} fill="transparent" />
                  <circle cx={x} cy={y} r={20} className="ex-anneau" />
                  <circle cx={x} cy={y} r={11} className="ex-noeud-pt" />
                  <Txt x={x} y={sous ? y + 52 : y - 26} s={n} cls="ex-t ex-gras" anchor="middle" />
                </g>
              );
            })}

            {/* les pinces */}
            {(["voie", "masse"] as const).map((q) => {
              const n = pinces[q];
              if (!n) return null;
              const { x, y } = NOEUDS[n];
              const sous = y > TOP;
              const dx = q === "voie" ? -44 : 56;
              const w = q === "voie" ? 60 : 100;
              const cx = x + dx;
              const cy = sous ? y - 50 : y + 48;
              const corrige = Q.qs[0].revelee && !Q.qs[0].juste;
              return (
                <g key={q} className={`ex-pince ex-pince-${q}${corrige ? " corrige" : ""}`} aria-hidden="true">
                  <line x1={x} y1={y + (sous ? -11 : 11)} x2={cx} y2={cy + (sous ? 20 : -20)} />
                  <rect x={cx - w / 2} y={cy - 20} width={w} height={40} />
                  <Txt x={cx} y={cy + 7} s={q === "voie" ? "Y_1" : "masse"} cls="ex-t" anchor="middle" />
                </g>
              );
            })}

            {/* l'écran */}
            <Txt x={SX} y={SY - 40} s={`Voie Y_1 : ${kyTexte(T.ky)}`} cls="ex-tm" />
            <Txt x={SX} y={SY - 12} s={`Base de temps : ${baseTexte(T.base)}`} cls="ex-tm" />
            <rect x={SX} y={SY} width={SW} height={SH} className="ex-ecran" />
            {Array.from({ length: NDX + 1 }, (_, i) => (
              <line key={`gx${i}`} x1={SX + i * DIV_X} x2={SX + i * DIV_X} y1={SY} y2={SY + SH} className={i === 0 || i === NDX ? "ex-ecran-bord" : "ex-grille"} />
            ))}
            {Array.from({ length: NDY + 1 }, (_, j) => (
              <line key={`gy${j}`} x1={SX} x2={SX + SW} y1={SY + j * DIV_Y} y2={SY + j * DIV_Y} className={j === 0 || j === NDY ? "ex-ecran-bord" : j === NDY / 2 ? "ex-axe" : "ex-grille"} />
            ))}
            {Array.from({ length: NDX * 5 + 1 }, (_, i) => (
              <line key={`tx${i}`} x1={SX + (i * DIV_X) / 5} x2={SX + (i * DIV_X) / 5} y1={Y0 - 5} y2={Y0 + 5} className="ex-axe" />
            ))}
            {Array.from({ length: NDY * 5 + 1 }, (_, j) => (
              <line key={`ty${j}`} x1={SX + (NDX / 2) * DIV_X - 5} x2={SX + (NDX / 2) * DIV_X + 5} y1={SY + (j * DIV_Y) / 5} y2={SY + (j * DIV_Y) / 5} className="ex-axe" />
            ))}
            <g clipPath="url(#ex2-ecran)">
              {sig && <path d={d} className="ex-courbe" fill="none" data-trace={nomDuSignal(sig.voie, sig.masse)} />}
              {tauFerme && (
                <g className="ex-corr" aria-hidden="true">
                  <line x1={SX} x2={xTau} y1={y63} y2={y63} className="ex-corr-trait" />
                  <line x1={xTau} x2={xTau} y1={y63} y2={Y0} className="ex-corr-trait" />
                  <circle cx={xTau} cy={y63} r={9} className="ex-corr-pt" />
                </g>
              )}
            </g>
            {tauFerme && (
              <g className="ex-corr" aria-hidden="true">
                <line x1={SX} x2={xTau} y1={Y0 + 22} y2={Y0 + 22} className="ex-corr-plein" />
                <line x1={SX} x2={SX} y1={Y0 + 13} y2={Y0 + 31} className="ex-corr-plein" />
                <line x1={xTau} x2={xTau} y1={Y0 + 13} y2={Y0 + 31} className="ex-corr-plein" />
                <Txt x={xTau + 12} y={Y0 + 50} s={`τ = ${nf(T.tauDiv)} div`} cls="ex-tc" />
              </g>
            )}
            {!sig && <Txt x={SX + SW / 2} y={Y0 - 14} s="Pose les deux pinces sur le schéma" cls="ex-ts" anchor="middle" />}
          </svg>
        </figure>
        <p className="ex-doc-aide">
          {!branchementFerme && ty("Clique sur un nœud (ou active-le au clavier) pour poser la pince, ou utilise les boutons de la question.")}
          {branchementFerme && ty("Le branchement est fixé : lis l’écran pour la question suivante.")}
        </p>
      </div>

      <div className="ex-col">
        <p className="ex-kicker">Exercice 2 · Brancher l’oscilloscope</p>
        <div className="ex-enonce" dangerouslySetInnerHTML={{ __html: rendre(enonce) }} />
        <ol className="ex-questions">
          <Question
            id="2a"
            num="a)"
            enonce="Tu veux voir $u_C$ sur la voie $Y_1$. Où branches-tu la voie, où branches-tu la masse ?"
            etat={Q.qs[0]}
            verrou={false}
            pret={pret1}
            onValider={validerBranchement}
            indiceTexte="Le condensateur est entre deux nœuds : cherche lesquels. La voie mesure le potentiel du nœud où elle est posée, par rapport à la masse. Pour que $u_C$ soit positive, la voie se pose du côté de la borne $+$ du condensateur."
            onIndice={() => Q.indice(0)}
            onReveler={() => Q.reveler(0)}
            correction={`Le condensateur est entre B et M. On pose la voie $Y_1$ en B et la masse en M : l’écran affiche $V_B - V_M = u_C$.`}
          >
            {(["voie", "masse"] as const).map((q) => (
              <div key={q} className="ex-pose" role="group" aria-label={q === "voie" ? "Voie Y1" : "Masse"}>
                <span className="ex-pose-nom">{q === "voie" ? <>Voie Y<sub>1</sub></> : "Masse"}</span>
                {(["A", "B", "M"] as Noeud[]).map((n) => (
                  <button key={n} type="button" className="ex-noeud-btn" aria-pressed={pinces[q] === n} aria-label={`${q === "voie" ? "Voie Y1" : "Masse"} sur le nœud ${n}`} onClick={() => placer(q, n)}>
                    {n}
                  </button>
                ))}
              </div>
            ))}
            <p className="ex-petit">{ty(`Tu peux aussi cliquer un nœud du schéma : la pince « ${p.active === "voie" ? "voie Y₁" : "masse"} » y est posée.`)}</p>
          </Question>
          <Question
            id="2b"
            num="b)"
            enonce="Sur cet écran, combien de divisions vaut $\tau$ ?"
            etat={Q.qs[1]}
            verrou={cour < 1}
            pret={saisie.trim() !== ""}
            onValider={validerLecture}
            indiceTexte={`$\\tau$ est la durée au bout de laquelle $u_C$ atteint 63 % de $E$. Cherche sur l’écran la hauteur $0{,}63\\,E$ (la sensibilité est de ${nf(T.ky)} V par division), puis compte les divisions horizontales jusqu’à la courbe.`}
            onIndice={() => Q.indice(1)}
            onReveler={() => Q.reveler(1)}
            correction={`À 63 % de $E$, soit ${nf(P63 * T.E)} V, la courbe est à ${nf(T.tauDiv)} divisions du début : $\\tau = ${nt(T.tauDiv)}$ div, c’est-à-dire $\\tau = ${nt(T.tauDiv)} \\times ${nt(T.base)} = ${nt(T.tau)}$ s.`}
          >
            <Champ id="ex2-b" label="$\tau =$" unite="div" valeur={saisie} onChange={setSaisie} onEnter={validerLecture} />
            <p className="ex-petit">{ty("Tolérance de lecture : un quart de division.")}</p>
          </Question>
        </ol>
      </div>
    </div>
  );
}

