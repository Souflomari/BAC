"use client";

import { useMemo, useState } from "react";
import { lireNombre } from "../../exercices/nombre";
import { rendre } from "../../exercices/texte";
import { Courbe } from "./Courbe";
import { ty } from "../outils";
import { Champ, Question, useQuestions } from "./Question";
import { CmicroF, P37, P63, evaluerC, nt, sci, tirageCharge, uC } from "./calculs";

/** Exercice 1 — « Lire τ sur la courbe » : repère à 63 %, tangente à l’origine, puis C. */
export function Ex1({ graine }: { graine: number }) {
  const T = useMemo(() => tirageCharge(graine), [graine]);
  const Q = useQuestions(3);
  const [t, setT] = useState(0);
  const [tH, setTH] = useState(T.xMax * 0.4);
  const [saisieC, setSaisieC] = useState("");
  const [pas, setPas] = useState(0);

  const cour = Q.courante;
  const etape = Math.max(pas, Q.qs[0].revelee ? 1 : 0, Q.qs[1].revelee ? 2 : 0, Q.qs[2].revelee ? 3 : 0);

  const validerA = () => {
    const u = uC(t, T.E, T.tau);
    const p = u / T.E;
    const pct = `${Math.round(p * 100)} %`;
    if (Math.abs(p - P63) <= 0.03)
      return Q.valider(0, {
        ok: true,
        message: `Juste. À $t = ${nt(t)}$ s, $u_C = ${nt(u)}$ V, soit ${pct} de $E$ : c’est le repère de $\\tau$. Tu lis $\\tau \\approx ${nt(t)}$ s.`,
      });
    let m: string;
    if (p >= 0.93) m = `Ton repère est sur le palier (${pct} de $E$). Le palier, c’est environ $5\\,\\tau$ : à $\\tau$, la charge n’est pas finie.`;
    else if (Math.abs(p - P37) <= 0.06) m = `Ton repère est vers ${pct} de $E$. C’est le repère d’une courbe qui descend (la décharge, ou $u_R$). Ici $u_C$ monte : à $\\tau$, il a atteint 63 % de $E$.`;
    else if (Math.abs(p - 0.5) <= 0.05) m = `Ton repère est à la moitié de $E$. La moitié n’est pas $\\tau$ : c’est $\\tau\\,\\ln 2$, environ $0{,}69\\,\\tau$.`;
    else if (p < P63) m = `Ton repère est à ${pct} de $E$ : c’est trop bas. Vise 63 % de $E$.`;
    else m = `Ton repère est à ${pct} de $E$ : c’est trop haut. Vise 63 % de $E$.`;
    Q.valider(0, { ok: false, message: m });
  };

  const validerB = () => {
    const rel = (tH - T.tau) / T.tau;
    if (Math.abs(rel) <= 0.08)
      return Q.valider(1, {
        ok: true,
        message: `Juste : la tangente à l’origine coupe l’asymptote $u = E$ en $t = \\tau$. Tu lis $\\tau \\approx ${nt(tH)}$ s, la même valeur que par le repère à 63 %.`,
      });
    let m: string;
    if (tH >= 3 * T.tau) m = `Ta droite rejoint l’asymptote vers $t = ${nt(tH)}$ s, là où la courbe atteint le palier (environ $5\\,\\tau$). C’est une corde, pas la tangente : la tangente reste collée à la courbe en $t = 0$. Elle coupe l’asymptote à $t = \\tau$.`;
    else if (rel > 0) m = `Ta droite est trop plate : elle coupe la courbe au lieu de la toucher. La tangente reste au-dessus de la courbe, qui est concave. Elle coupe l’asymptote plus tôt : à $t = \\tau$.`;
    else m = `Ta droite est trop raide : elle s’écarte de la courbe dès le départ. La tangente coupe l’asymptote plus tard : à $t = \\tau$.`;
    Q.valider(1, { ok: false, message: m });
  };

  const validerC = () => {
    const x = lireNombre(saisieC);
    const v = evaluerC(x, T);
    if (v === "juste") return Q.valider(2, { ok: true, message: `Juste : $C = \\dfrac{\\tau}{R} = ${nt(CmicroF(T))}$ µF.` });
    const m = {
      kohm: `Il y a un facteur 1 000 : $R = ${nt(T.Rk)}$ kΩ vaut $${nt(T.Rk)}\\times10^{3}$ Ω. Convertis $R$ en ohms avant de diviser.`,
      produit: `Tu as multiplié $\\tau$ par $R$. Comme $\\tau = R\\,C$, c’est $C = \\dfrac{\\tau}{R}$ : on divise.`,
      farad: `Cette valeur ressemble à $C$ en farads. Le champ attend des µF : multiplie par $10^{6}$.`,
      autre: `Ce n’est pas la bonne valeur. $\\tau = R\\,C$ donc $C = \\dfrac{\\tau}{R}$, avec $R$ en ohms ; donne $C$ en µF.`,
      juste: "",
    }[v];
    Q.valider(2, { ok: false, message: m });
  };

  const enonce = `On charge un condensateur de capacité $C$ inconnue à travers un conducteur ohmique $R = ${nt(T.Rk)}$ kΩ, sous une tension $E = ${nt(T.E)}$ V. Le document montre la tension $u_C(t)$ pendant la charge, avec son asymptote $u = E$.`;

  const corrections = [
    `À $t = \\tau$, $u_C = 0{,}63\\,E = 0{,}63\\times ${nt(T.E)} = ${nt(P63 * T.E)}$ V : sur la courbe, cette hauteur correspond à $t = \\tau = ${nt(T.tau)}$ s.`,
    `La tangente à l’origine coupe l’asymptote $u = E$ en $t = \\tau$ : on relit $\\tau = ${nt(T.tau)}$ s, par une autre voie.`,
    `$C = \\dfrac{\\tau}{R} = \\dfrac{${nt(T.tau)}}{${sci(T.R)}} = ${sci(T.C)}$ F $= ${nt(CmicroF(T))}$ µF.`,
  ];
  const titresEtapes = ["le repère à 63 %", "la tangente à l’origine", "la ligne C = τ/R"];

  return (
    <div className="ex-disposition" data-exo="1" data-e={T.E} data-tau={T.tau} data-r={T.R} data-c={T.C}>
      <div className="ex-doc">
        <Courbe
          T={T}
          etiqueterE
          legende={`Document : $u_C(t)$ ; $E = ${nt(T.E)}$ V, $R = ${nt(T.Rk)}$ kΩ`}
          repere={{ t, actif: cour === 0, fige: cour > 0, visible: true }}
          onRepere={setT}
          tangente={{ tH, actif: cour === 1, fige: cour > 1, visible: cour >= 1 }}
          onTangente={setTH}
          calques={{ repere: etape >= 1, tangente: etape >= 2, ligneC: etape >= 3 }}
          lecture={cour === 1 || (cour === 2 && Q.qs[1].juste) ? "tangente" : "repere"}
        />
        <p className="ex-doc-aide">
          {cour === 0 && ty("Fais glisser le point le long de la courbe (souris, doigt ou flèches du clavier).")}
          {cour === 1 && ty("Fais glisser l’extrémité de la droite le long de u = E.")}
          {cour >= 2 && ty("Le document reste sous tes yeux pour la dernière question.")}
        </p>
      </div>

      <div className="ex-col">
        <p className="ex-kicker">Exercice 1 · Lire τ sur la courbe</p>
        <div className="ex-enonce" dangerouslySetInnerHTML={{ __html: rendre(enonce) }} />
        <ol className="ex-questions">
          <Question
            id="1a"
            num="a)"
            enonce="Place le repère à 63 % de $E$."
            etat={Q.qs[0]}
            verrou={false}
            pret
            onValider={validerA}
            indiceTexte="À $t = \tau$, la charge a atteint 63 % de sa valeur finale. Calcule $0{,}63\,E$, repère cette hauteur sur l’axe vertical, puis cherche le point de la courbe qui est à cette hauteur."
            onIndice={() => Q.indice(0)}
            onReveler={() => Q.reveler(0)}
            correction={corrections[0]}
          >
            <p className="ex-petit">{ty("Le point suit la courbe ; deux traits de rappel vers les axes et la lecture en haut du document t’indiquent où il est.")}</p>
          </Question>
          <Question
            id="1b"
            num="b)"
            enonce="Trace la tangente à l’origine : fais glisser l’autre extrémité du segment sur la droite $u = E$."
            etat={Q.qs[1]}
            verrou={cour < 1}
            pret
            onValider={validerB}
            indiceTexte="La tangente à l’origine est la droite qui colle à la courbe en $t = 0$ : elle a la même pente que la courbe au départ. Place son extrémité pour qu’elle ne coupe pas la courbe."
            onIndice={() => Q.indice(1)}
            onReveler={() => Q.reveler(1)}
            correction={corrections[1]}
          >
            <p className="ex-petit">{ty("Le segment part de l’origine ; seule son extrémité, sur l’asymptote, se déplace.")}</p>
          </Question>
          <Question
            id="1c"
            num="c)"
            enonce="Déduis la capacité $C$ du condensateur."
            etat={Q.qs[2]}
            verrou={cour < 2}
            pret={saisieC.trim() !== ""}
            onValider={validerC}
            indiceTexte="$\tau = R\,C$. Isole $C$, puis convertis $R$ en ohms avant de calculer ; le champ attend des µF."
            onIndice={() => Q.indice(2)}
            onReveler={() => Q.reveler(2)}
            correction={corrections[2]}
          >
            <Champ id="ex1-c" label="$C =$" unite="µF" valeur={saisieC} onChange={setSaisieC} onEnter={validerC} />
          </Question>
        </ol>

        <section className="ex-correction" aria-label="Correction pas à pas">
          <h3 className="ex-h3">Correction sur le document</h3>
          {etape === 0 && <p className="ex-petit">{ty("La correction se trace sur le document, une étape à la fois.")}</p>}
          {titresEtapes.slice(0, etape).map((titre, i) => (
            <div key={i} className="ex-etape">
              <p className="ex-etape-titre">
                Étape {i + 1} sur 3 · {titre}
              </p>
              <div dangerouslySetInnerHTML={{ __html: rendre(corrections[i]) }} />
            </div>
          ))}
          {etape < 3 && (
            <button type="button" className="ex-btn" onClick={() => setPas(etape + 1)}>
              {etape === 0 ? "Voir la correction, étape 1" : `Étape suivante (${etape + 1} sur 3)`}
            </button>
          )}
        </section>
      </div>
    </div>
  );
}
