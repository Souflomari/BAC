"use client";

import { useMemo, useState } from "react";
import { hasard } from "../../exercices/hasard";
import { lireNombre } from "../../exercices/nombre";
import { Courbe } from "./Courbe";
import { Champ, Choix, Copie, Disposition, Question, Questions, ptsTexte, useQuestions } from "../Question";
import { CmicroF, P63, energieMJ, evaluerC, nf, nt, sci, tirageCharge } from "./calculs";

/**
 * Exercice 3 — « Exercice de type bac » : quatre questions enchaînées, notées, sur le document.
 * Il n’est attribué à aucune session réelle. Le barème est affiché par question ; la « copie » finale
 * rappelle la ligne attendue pour chaque question et si elle est acquise.
 */

const BAREME = [0.5, 0.75, 0.75, 1];

export function Ex3({ graine }: { graine: number }) {
  const T = useMemo(() => tirageCharge(graine), [graine]);
  const Q = useQuestions(4);
  const [t, setT] = useState(0);
  const [choix, setChoix] = useState<number | null>(null);
  const [saisieE, setSaisieE] = useState("");
  const [saisieTau, setSaisieTau] = useState("");
  const [saisieC, setSaisieC] = useState("");
  const [saisieW, setSaisieW] = useState("");

  const cour = Q.courante;
  const W = energieMJ(T.C, T.E);

  const options = useMemo(() => {
    const h = hasard(graine + 31);
    return h.melange([
      { ok: true, t: "$RC\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + u_C = E$", m: "" },
      {
        ok: false,
        t: "$RC\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} - u_C = E$",
        m: "Regarde le signe : la loi des mailles donne $E = u_R + u_C$ avec $u_R = R\\,i = RC\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t}$. Les deux termes s’ajoutent.",
      },
      {
        ok: false,
        t: "$\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + RC\\,u_C = E$",
        m: "Le produit $RC$ est un temps : il multiplie la dérivée ($u_R = R\\,i = RC\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t}$), pas $u_C$. Vérifie l’homogénéité de chaque terme.",
      },
      {
        ok: false,
        t: "$RC\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + u_C = 0$",
        m: "Le second membre nul est celui de la décharge. Ici le générateur impose $E$ dans la maille : $E = u_R + u_C$.",
      },
      {
        ok: false,
        t: "$R\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + C\\,u_C = E$",
        m: "$R$ et $C$ ne se séparent pas ainsi : $i = C\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t}$ puis $u_R = R\\,i$ donnent un seul terme $RC\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t}$.",
      },
    ]);
  }, [graine]);

  const validerEq = () => {
    if (choix === null) return;
    const o = options[choix];
    if (o.ok) return Q.valider(0, { ok: true, message: "Juste : $E = u_R + u_C$ avec $u_R = R\\,i$ et $i = C\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t}$." });
    Q.valider(0, { ok: false, message: o.m });
  };

  const validerLecture = () => {
    const xe = lireNombre(saisieE);
    const xt = lireNombre(saisieTau);
    const eOk = Number.isFinite(xe) && Math.abs(xe - T.E) <= 0.03 * T.E;
    const tOk = Number.isFinite(xt) && Math.abs(xt - T.tau) <= 0.08 * T.tau;
    if (eOk && tOk)
      return Q.valider(1, { ok: true, message: `Juste : $E = ${nt(T.E)}$ V (l’asymptote) et $\\tau = ${nt(T.tau)}$ s (le temps où $u_C$ atteint 63 % de $E$).` });
    const parts: string[] = [];
    if (!eOk) parts.push("Pour $E$ : c’est la valeur vers laquelle tend la courbe, l’asymptote en pointillé. Lis-la sur l’axe vertical.");
    if (!tOk) {
      if (Number.isFinite(xt) && Math.abs(xt - Math.LN2 * T.tau) <= 0.08 * Math.LN2 * T.tau)
        parts.push("Pour $\\tau$ : ta valeur correspond à la moitié de $E$, c’est $\\tau\\,\\ln 2$. Cherche plutôt 63 % de $E$.");
      else if (Number.isFinite(xt) && Math.abs(xt - 0.459 * T.tau) <= 0.08 * 0.459 * T.tau)
        parts.push("Pour $\\tau$ : ta valeur correspond à 37 % de $E$, le repère d’une courbe qui descend. Ici $u_C$ monte : cherche 63 % de $E$.");
      else if (Number.isFinite(xt) && xt >= 3 * T.tau)
        parts.push("Pour $\\tau$ : tu as lu vers le palier, c’est environ $5\\,\\tau$. Cherche le point à 63 % de $E$.");
      else parts.push("Pour $\\tau$ : c’est le temps où $u_C$ atteint 63 % de $E$. Le repère mobile du document peut t’aider.");
    }
    Q.valider(1, { ok: false, message: parts.join(" ") });
  };

  const validerC = () => {
    const v = evaluerC(lireNombre(saisieC), T);
    if (v === "juste") return Q.valider(2, { ok: true, message: `Juste : $C = \\dfrac{\\tau}{R} = ${nt(CmicroF(T))}$ µF.` });
    const m = {
      kohm: `Il y a un facteur 1 000 : $R = ${nt(T.Rk)}$ kΩ vaut $${nt(T.Rk)}\\times10^{3}$ Ω.`,
      produit: `Tu as multiplié $\\tau$ par $R$. Comme $\\tau = R\\,C$, on a $C = \\dfrac{\\tau}{R}$.`,
      farad: `Cette valeur ressemble à $C$ en farads. Le champ attend des µF.`,
      autre: `Ce n’est pas la bonne valeur. $\\tau = R\\,C$ donc $C = \\dfrac{\\tau}{R}$, avec $R$ en ohms ; donne $C$ en µF.`,
      juste: "",
    }[v];
    Q.valider(2, { ok: false, message: m });
  };

  const validerW = () => {
    const x = lireNombre(saisieW);
    const ok = Number.isFinite(x) && Math.abs(x - W) <= 0.03 * W;
    if (ok) return Q.valider(3, { ok: true, message: `Juste : $E_e = \\dfrac12\\,C\\,E^2 = ${nt(W)}$ mJ.` });
    const proche = (r: number) => Number.isFinite(x) && Math.abs(x - r) <= 0.03 * Math.abs(r);
    let m = "Ce n’est pas la bonne valeur. L’énergie emmagasinée est $E_e = \\dfrac12\\,C\\,E^2$, avec $C$ en farads et $E$ en volts.";
    if (proche(2 * W)) m = "Tu as oublié le facteur $\\dfrac12$ : $E_e = \\dfrac12\\,C\\,E^2$.";
    else if (proche(W / T.E)) m = "Tu as oublié le carré : c’est $E^2$, pas $E$.";
    else if (proche(W * 1e-3) || proche(W * 1e3)) m = "Regarde l’unité : le champ attend des mJ (1 J = 1 000 mJ).";
    Q.valider(3, { ok: false, message: m });
  };

  const enonce = `Un condensateur de capacité $C$ inconnue est chargé à travers un conducteur ohmique de résistance $R = ${nt(T.Rk)}$ kΩ, par un générateur idéal de tension $E$ constante. À $t = 0$, le condensateur est déchargé. Le document donne $u_C(t)$.`;

  const corrections = [
    "Loi des mailles : $E = u_R + u_C$ ; $u_R = R\\,i$ et $i = C\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t}$ ; donc $RC\\,\\dfrac{\\mathrm{d}u_C}{\\mathrm{d}t} + u_C = E$.",
    `$E = ${nt(T.E)}$ V (asymptote) ; à $t = \\tau$, $u_C = \\left(1 - e^{-1}\\right)E \\approx ${nt(P63 * T.E)}$ V, d’où $\\tau = ${nt(T.tau)}$ s.`,
    `$\\tau = RC$ donc $C = \\dfrac{\\tau}{R} = \\dfrac{${nt(T.tau)}}{${sci(T.R)}} = ${sci(T.C)}$ F $= ${nt(CmicroF(T))}$ µF.`,
    `$E_e = \\dfrac12\\,C\\,E^2 = \\dfrac12\\times ${sci(T.C)}\\times ${nt(T.E)}^2 = ${sci(W * 1e-3)}$ J $= ${nt(W)}$ mJ.`,
  ];
  const total = BAREME.reduce((a, b) => a + b, 0);
  const fini = cour >= 4;

  return (
    <Disposition
      exo="3"
      donnees={{ e: T.E, tau: T.tau, r: T.R, c: T.C, w: W }}
      kicker={`Sur le document · ${nf(total)} points`}
      enonce={enonce}
      aide="Le repère mobile est un outil de lecture : fais-le glisser sur la courbe, au doigt, à la souris ou avec les flèches."
      document={
        <Courbe
          T={T}
          etiqueterE={false}
          legende={`Document : $u_C(t)$ ; $R = ${nt(T.Rk)}$ kΩ`}
          repere={{ t, actif: cour <= 1, fige: false, visible: true }}
          onRepere={setT}
          tangente={{ tH: 0, actif: false, fige: false, visible: false }}
          onTangente={() => {}}
          calques={{ repere: Q.ferme(1), tangente: false, ligneC: Q.ferme(2) }}
          lecture="repere"
        />
      }
    >
      <Questions>
          <Question
            id="3a"
            num="1."
            bareme={ptsTexte(BAREME[0])}
            enonce="Établis l’équation différentielle vérifiée par $u_C(t)$ : choisis la ligne juste."
            etat={Q.qs[0]}
            verrou={false}
            pret={choix !== null}
            onValider={validerEq}
            indiceTexte="Écris la loi des mailles, puis exprime $u_R$ avec $i$ et $i$ avec $u_C$."
            onIndice={() => Q.indice(0)}
            onReveler={() => Q.reveler(0)}
            correction={corrections[0]}
          >
            <Choix nom="ex3-eq" label="Équation différentielle" options={options.map((o) => o.t)} valeur={choix} onChange={setChoix} />
          </Question>
          <Question
            id="3b"
            num="2."
            bareme={ptsTexte(BAREME[1])}
            enonce="Lis sur le document la valeur de $E$ et celle de la constante de temps $\tau$."
            etat={Q.qs[1]}
            verrou={cour < 1}
            pret={saisieE.trim() !== "" && saisieTau.trim() !== ""}
            onValider={validerLecture}
            indiceTexte="$E$ est l’asymptote. Pour $\tau$, calcule $0{,}63\,E$ puis cherche à quel instant la courbe atteint cette hauteur."
            onIndice={() => Q.indice(1)}
            onReveler={() => Q.reveler(1)}
            correction={corrections[1]}
          >
            <Champ id="ex3-e" label="$E =$" unite="V" valeur={saisieE} onChange={setSaisieE} />
            <Champ id="ex3-tau" label="$\tau =$" unite="s" valeur={saisieTau} onChange={setSaisieTau} onEnter={validerLecture} />
          </Question>
          <Question
            id="3c"
            num="3."
            bareme={ptsTexte(BAREME[2])}
            enonce="Calcule la capacité $C$ du condensateur."
            etat={Q.qs[2]}
            verrou={cour < 2}
            pret={saisieC.trim() !== ""}
            onValider={validerC}
            indiceTexte="Donne d’abord l’expression littérale : $\tau = R\,C$. Puis l’application numérique, avec $R$ en ohms."
            onIndice={() => Q.indice(2)}
            onReveler={() => Q.reveler(2)}
            correction={corrections[2]}
          >
            <Champ id="ex3-c" label="$C =$" unite="µF" valeur={saisieC} onChange={setSaisieC} onEnter={validerC} />
          </Question>
          <Question
            id="3d"
            num="4."
            bareme={ptsTexte(BAREME[3])}
            enonce="Calcule l’énergie $E_e$ emmagasinée par le condensateur en fin de charge."
            etat={Q.qs[3]}
            verrou={cour < 3}
            pret={saisieW.trim() !== ""}
            onValider={validerW}
            indiceTexte="En fin de charge, $u_C = E$. L’énergie emmagasinée par un condensateur de tension $u_C$ est $\dfrac12\,C\,u_C^2$."
            onIndice={() => Q.indice(3)}
            onReveler={() => Q.reveler(3)}
            correction={corrections[3]}
          >
            <Champ id="ex3-w" label="$E_e =$" unite="mJ" valeur={saisieW} onChange={setSaisieW} onEnter={validerW} />
          </Question>
      </Questions>
      {fini && <Copie attendus={corrections} qs={Q.qs} bareme={BAREME} />}
    </Disposition>
  );
}
