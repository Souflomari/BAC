"use client";

import { useMemo, useState } from "react";
import { hasard } from "../../exercices/hasard";
import { lireNombre } from "../../exercices/nombre";
import { rendre } from "../../exercices/texte";
import { Courbe } from "./Courbe";
import { ty } from "../outils";
import { Champ, Question, useQuestions } from "./Question";
import { CmicroF, P63, energieMJ, evaluerC, nf, nt, sci, tirageCharge } from "./calculs";

/**
 * Exercice 3 — « Exercice de type bac » : quatre questions enchaînées, notées, sur le document.
 * Il n’est attribué à aucune session réelle. Le barème est affiché par question ; la « copie » finale
 * rappelle la ligne attendue pour chaque question et si elle est acquise.
 */

const BAREME = [0.5, 0.75, 0.75, 1];
const ptsTexte = (x: number) => `${nf(x)} pt${x > 1 ? "s" : ""}`;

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
      { ok: true, t: "$RC\\,\\dfrac{du_C}{dt} + u_C = E$", m: "" },
      {
        ok: false,
        t: "$RC\\,\\dfrac{du_C}{dt} - u_C = E$",
        m: "Regarde le signe : la loi des mailles donne $E = u_R + u_C$ avec $u_R = R\\,i = RC\\,\\dfrac{du_C}{dt}$. Les deux termes s’ajoutent.",
      },
      {
        ok: false,
        t: "$\\dfrac{du_C}{dt} + RC\\,u_C = E$",
        m: "Le produit $RC$ est un temps : il multiplie la dérivée ($u_R = R\\,i = RC\\,\\dfrac{du_C}{dt}$), pas $u_C$. Vérifie l’homogénéité de chaque terme.",
      },
      {
        ok: false,
        t: "$RC\\,\\dfrac{du_C}{dt} + u_C = 0$",
        m: "Le second membre nul est celui de la décharge. Ici le générateur impose $E$ dans la maille : $E = u_R + u_C$.",
      },
      {
        ok: false,
        t: "$R\\,\\dfrac{du_C}{dt} + C\\,u_C = E$",
        m: "$R$ et $C$ ne se séparent pas ainsi : $i = C\\,\\dfrac{du_C}{dt}$ puis $u_R = R\\,i$ donnent un seul terme $RC\\,\\dfrac{du_C}{dt}$.",
      },
    ]);
  }, [graine]);

  const validerEq = () => {
    if (choix === null) return;
    const o = options[choix];
    if (o.ok) return Q.valider(0, { ok: true, message: "Juste : $E = u_R + u_C$ avec $u_R = R\\,i$ et $i = C\\,\\dfrac{du_C}{dt}$." });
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
    "Loi des mailles : $E = u_R + u_C$ ; $u_R = R\\,i$ et $i = C\\,\\dfrac{du_C}{dt}$ ; donc $RC\\,\\dfrac{du_C}{dt} + u_C = E$.",
    `$E = ${nt(T.E)}$ V (asymptote) ; à $t = \\tau$, $u_C = 0{,}63\\,E = ${nt(P63 * T.E)}$ V, d’où $\\tau = ${nt(T.tau)}$ s.`,
    `$\\tau = RC$ donc $C = \\dfrac{\\tau}{R} = \\dfrac{${nt(T.tau)}}{${sci(T.R)}} = ${sci(T.C)}$ F $= ${nt(CmicroF(T))}$ µF.`,
    `$E_e = \\dfrac12\\,C\\,E^2 = \\dfrac12\\times ${sci(T.C)}\\times ${nt(T.E)}^2 = ${sci(W * 1e-3)}$ J $= ${nt(W)}$ mJ.`,
  ];
  const total = BAREME.reduce((a, b) => a + b, 0);
  const acquis = Q.qs.reduce((a, q, i) => a + (q.juste ? BAREME[i] : 0), 0);
  const fini = cour >= 4;

  return (
    <div className="ex-disposition" data-exo="3" data-e={T.E} data-tau={T.tau} data-r={T.R} data-c={T.C} data-w={W}>
      <div className="ex-doc">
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
        <p className="ex-doc-aide">{ty("Le repère mobile est un outil de lecture : fais-le glisser sur la courbe, au doigt, à la souris ou avec les flèches.")}</p>
      </div>

      <div className="ex-col">
        <p className="ex-kicker">Exercice 3 · Exercice de type bac · {nf(total)} points</p>
        <div className="ex-enonce" dangerouslySetInnerHTML={{ __html: rendre(enonce) }} />
        <ol className="ex-questions">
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
            <div className="ex-opts" role="radiogroup" aria-label="Équation différentielle">
              {options.map((o, k) => (
                <label key={k} className={`ex-opt${choix === k ? " sel" : ""}`}>
                  <input type="radio" name="ex3-eq" checked={choix === k} onChange={() => setChoix(k)} />
                  <span dangerouslySetInnerHTML={{ __html: rendre(o.t) }} />
                </label>
              ))}
            </div>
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
        </ol>

        {fini && (
          <section className="ex-copie" aria-label="Ta copie" data-copie>
            <h3 className="ex-h3">Ta copie</h3>
            <p className="ex-petit">{ty("Pour chaque question : ce qui était attendu sur la copie, et si c’est acquis.")}</p>
            <ol className="ex-copie-liste">
              {corrections.map((c, i) => (
                <li key={i} className={Q.qs[i].juste ? "acquis" : "reprendre"}>
                  <div className="ex-copie-tete">
                    <span className="ex-copie-q">Question {i + 1}</span>
                    <span className="ex-copie-bareme">{ptsTexte(BAREME[i])}</span>
                    <span className="ex-copie-statut">
                      {Q.qs[i].juste ? (Q.qs[i].essais > 1 ? "Acquis au second essai" : "Acquis") : "À reprendre"}
                    </span>
                  </div>
                  <p className="ex-copie-attendu">Attendu sur la copie</p>
                  <div className="ex-copie-ligne" dangerouslySetInnerHTML={{ __html: rendre(c) }} />
                </li>
              ))}
            </ol>
            <p className="ex-petit">
              Barème : {nf(acquis)} sur {nf(total)}.
            </p>
          </section>
        )}
      </div>
    </div>
  );
}
