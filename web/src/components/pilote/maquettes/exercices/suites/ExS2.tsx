"use client";

import { useMemo, useState } from "react";
import { lireNombre } from "../../../exercices/nombre";
import { hasard } from "../../../exercices/hasard";
import { Calques, type Calque } from "../../../exercices-document/Calques";
import { Trace } from "../../../exercices-document/Repere";
import { Champ, Choix, Copie, Disposition, Question, Questions, ptsTexte, useQuestions } from "../../../exercices-document/Question";
import { nf, nt } from "../../../exercices-document/maths";
import { DocSuite, escalierDonne, geste } from "./DocSuite";
import { tirageSuite } from "./calculsSuites";

/**
 * Suites 2 — « Exercice de type bac » : quatre questions notées sur le même document (la courbe, la droite y = x
 * et l'escalier donné) : encadrement par récurrence, sens de variation, convergence, valeur de la limite.
 * Il n'est attribué à aucune session réelle. Chaque QCM a une bonne ligne et des lignes fausses, chacune avec son retour.
 */
const BAREME = [0.75, 0.5, 0.75, 1];
type Opt = { ok: boolean; t: string; m: string };

export function ExS2({ graine }: { graine: number }) {
  const S = useMemo(() => tirageSuite(graine + 5), [graine]);
  const Q = useQuestions(4);
  const [choix, setChoix] = useState<(number | null)[]>([null, null, null]);
  const [saisie, setSaisie] = useState("");
  const cour = Q.courante;
  const { m, M, l, croissante: inc } = S;
  const fm = S.f(m);
  const fM = S.f(M);
  const U = (k: number) => S.u[k];

  const options = useMemo<Opt[][]>(() => {
    const h = hasard(graine + 31);
    const U = (k: number) => S.u[k];
    const sens = inc ? "croissante" : "décroissante";
    const contraire = inc ? "décroissante" : "croissante";
    const Sens = sens[0].toUpperCase() + sens.slice(1);
    const Contraire = contraire[0].toUpperCase() + contraire.slice(1);
    const pos = inc ? "au-dessus" : "au-dessous";
    const ge = inc ? "\\ge" : "\\le";
    const le = inc ? "\\le" : "\\ge";
    const hyp = `Soit $n$ tel que $${nt(m)} \\le u_n \\le ${nt(M)}$.`;
    // Trois séries de cinq rédactions complètes, de même forme et de même longueur : une seule est juste, chaque leurre porte UNE erreur précise.
    const ouvre = `${hyp} Comme $f$ est`;
    const q1: Opt[] = [
      { ok: true, t: `${ouvre} croissante : $f(${nt(m)}) \\le f(u_n) \\le f(${nt(M)})$, soit $${nt(fm)} \\le u_{n+1} \\le ${nt(fM)}$. Or $${nt(m)} \\le ${nt(fm)}$ et $${nt(fM)} \\le ${nt(M)}$, donc $${nt(m)} \\le u_{n+1} \\le ${nt(M)}$.`, m: "" },
      { ok: false, t: `${ouvre} décroissante : $f(${nt(M)}) \\le f(u_n) \\le f(${nt(m)})$, soit $${nt(fM)} \\le u_{n+1} \\le ${nt(fm)}$. Or $${nt(m)} \\le ${nt(fm)}$ et $${nt(fM)} \\le ${nt(M)}$, donc $${nt(m)} \\le u_{n+1} \\le ${nt(M)}$.`, m: "$f$ n’est pas décroissante : sa courbe monte. Une fonction croissante conserve le sens des inégalités, une fonction décroissante le renverse." },
      { ok: false, t: `${ouvre} croissante : $f(${nt(m)}) \\le f(u_n) \\le f(${nt(M)})$, soit $${nt(fm)} \\le u_{n+1} \\le ${nt(fM)}$. Cet encadrement est vrai pour tout $n$, donc la propriété est héréditaire, et c’est fini.`, m: `Tu t’arrêtes avant la fin : il faut revenir à l’encadrement demandé, en comparant $f(${nt(m)})$ et $f(${nt(M)})$ aux bornes de départ ($${nt(m)} \\le ${nt(fm)}$ et $${nt(fM)} \\le ${nt(M)}$).` },
      { ok: false, t: `${ouvre} croissante : $f(${nt(m)}) \\le f(u_n) \\le f(${nt(M)})$, soit $${nt(fm)} \\le u_{n+1} \\le ${nt(fM)}$. Or $${nt(fm)} \\le ${nt(m)}$ et $${nt(M)} \\le ${nt(fM)}$, donc $${nt(m)} \\le u_{n+1} \\le ${nt(M)}$.`, m: `Tu compares les bornes dans le mauvais sens : la courbe montre que $${nt(m)} \\le ${nt(fm)}$ et $${nt(fM)} \\le ${nt(M)}$, ce qui place $u_{n+1}$ à l’intérieur de l’encadrement.` },
      { ok: false, t: `Soit $n$ tel que $u_n \\le ${nt(M)}$. Comme $f$ est croissante : $f(u_n) \\le f(${nt(M)})$, soit $u_{n+1} \\le ${nt(fM)}$. Or $${nt(fM)} \\le ${nt(M)}$, donc $${nt(m)} \\le u_{n+1} \\le ${nt(M)}$.`, m: `L’hypothèse de récurrence est incomplète : avec $u_n \\le ${nt(M)}$ seulement, rien ne minore $u_{n+1}$. Il faut partir de l’encadrement complet $${nt(m)} \\le u_n \\le ${nt(M)}$.` },
    ];
    const q2: Opt[] = [
      { ok: true, t: `${Sens} : aux abscisses $u_n$, la courbe $(\\mathcal C_f)$ est ${pos} de la droite $y = x$, donc $f(u_n) ${ge} u_n$, c’est-à-dire $u_{n+1} ${ge} u_n$.`, m: "" },
      { ok: false, t: `${Contraire} : aux abscisses $u_n$, la courbe $(\\mathcal C_f)$ est ${pos} de la droite $y = x$, donc $f(u_n) ${le} u_n$, c’est-à-dire $u_{n+1} ${le} u_n$.`, m: `Tu lis bien la position de la courbe, mais tu l’interprètes à l’envers : ${pos} de $y = x$, cela veut dire $f(u_n) ${ge} u_n$, donc $u_{n+1} ${ge} u_n$.` },
      { ok: false, t: `${Sens} : aux abscisses $u_n$, la courbe $(\\mathcal C_f)$ monte parce que $f$ est croissante, donc $f(u_n) ${ge} u_n$, c’est-à-dire $u_{n+1} ${ge} u_n$.`, m: "Le sens de variation de $f$ n’est pas celui de $(u_n)$ : la conclusion peut tomber juste, la justification non. Ce qui décide, c’est la position de la courbe par rapport à la droite $y = x$ aux abscisses $u_n$." },
      { ok: false, t: `${Sens} : aux abscisses $u_n$, la courbe $(\\mathcal C_f)$ est au-dessus de l’axe des abscisses, donc $f(u_n) \\ge 0$, c’est-à-dire $u_{n+1} ${ge} u_n$.`, m: "Tu compares la courbe à l’axe des abscisses : cela dit seulement que $u_{n+1}$ est positif. Pour comparer $u_{n+1}$ à $u_n$, il faut la droite $y = x$, qui reporte $u_n$ à sa propre hauteur." },
      { ok: false, t: `Constante : aux abscisses $u_n$, la courbe $(\\mathcal C_f)$ rencontre la droite $y = x$, donc $f(u_n) = u_n$, c’est-à-dire $u_{n+1} = u_n$.`, m: "La courbe ne rencontre la droite $y = x$ qu’en un seul point, la limite : aux abscisses $u_n$, elle est d’un côté de la droite, pas dessus. Regarde de quel côté : l’escalier le montre." },
    ];
    const th = inc ? ["croissante", "majorée", "minorée", "majorée par $" + nt(M) + "$", "minorée par $u_0$"] : ["décroissante", "minorée", "majorée", "minorée par $" + nt(m) + "$", "majorée par $u_0$"];
    const cote = inc ? "la majoration" : "la minoration";
    const q3: Opt[] = [
      { ok: true, t: `Toute suite ${th[0]} et ${th[1]} est convergente. Ici $(u_n)$ est ${th[0]} (question 2) et ${th[3]} (question 1).`, m: "" },
      { ok: false, t: `Toute suite ${th[0]} et ${th[2]} est convergente. Ici $(u_n)$ est ${th[0]} (question 2) et ${th[4]} (question 1).`, m: `Ce théorème est faux : une suite ${th[0]} et ${th[2]} par son premier terme peut tendre vers l’infini. C’est ${cote} par une constante qui fait converger.` },
      { ok: false, t: `Toute suite ${th[0]} et ${th[1]} est convergente. Ici $(u_n)$ est ${th[0]} (question 2) et ${th[4]} (question 1).`, m: `Le théorème est bon, mais tu ne l’appliques pas : « ${th[4]} » ne donne pas la condition. Il faut ${cote} : $(u_n)$ est ${th[3]}.` },
      { ok: false, t: `Toute suite bornée est convergente. Ici $${nt(m)} \\le u_n \\le ${nt(M)}$ (question 1) et $(u_n)$ est ${th[0]} (question 2).`, m: "Une suite bornée n’est pas forcément convergente : $(-1)^n$ est bornée et n’a pas de limite. Le théorème demande une suite monotone ET une borne du bon côté." },
      { ok: false, t: `Toute suite $u_{n+1} = f(u_n)$ avec $f$ continue est convergente. Ici $f$ est continue (énoncé) et $(u_n)$ est ${th[0]} (question 2).`, m: "La continuité de $f$ ne suffit pas à faire converger $(u_n)$ : elle servira après, pour dire que la limite vérifie $f(\\ell) = \\ell$." },
    ];
    return [h.melange(q1), h.melange(q2), h.melange(q3)];
  }, [graine, S, m, M, fm, fM, inc]);

  const valideOpt = (i: number) => {
    const c = choix[i];
    if (c === null) return;
    const o = options[i][c];
    Q.valider(i, o.ok ? { ok: true, message: `Juste. ${CORR[i]}` } : { ok: false, message: o.m });
  };

  const ell = `\\ell = ${nt(l)}`;
  const equation = S.hom
    ? `$\\dfrac{${S.hom[0]}\\ell+${S.hom[1]}}{\\ell+${S.hom[2]}} = \\ell \\iff \\ell^{2} ${S.hom[2] - S.hom[0] < 0 ? "-" : "+"} ${Math.abs(S.hom[2] - S.hom[0])}\\ell - ${S.hom[1]} = 0$, dont les solutions sont $${nt(l)}$ et $${nt(S.autre!)}$ ; seule $${nt(l)}$ est dans $[${nt(m)} ; ${nt(M)}]$`
    : `$${nt(S.ab![0])}\\,\\ell + ${nt(S.ab![1])} = \\ell \\iff \\ell = \\dfrac{${nt(S.ab![1])}}{1 - ${nt(S.ab![0])}}$`;
  const CORR = [
    `Hérédité : si $${nt(m)} \\le u_n \\le ${nt(M)}$, $f$ croissante donne $${nt(fm)} \\le u_{n+1} \\le ${nt(fM)}$, avec $${nt(m)} \\le ${nt(fm)}$ et $${nt(fM)} \\le ${nt(M)}$ ; l’initialisation est $${nt(m)} \\le u_0 \\le ${nt(M)}$.`,
    `La courbe est ${inc ? "au-dessus" : "au-dessous"} de la droite $y = x$ aux abscisses $u_n$ : $f(u_n) ${inc ? "\\ge" : "\\le"} u_n$, la suite est ${inc ? "croissante" : "décroissante"}.`,
    `$(u_n)$ est ${inc ? "croissante et majorée" : "décroissante et minorée"} : elle converge (théorème de la suite monotone et bornée).`,
    `$f$ est continue, donc $f(\\ell) = \\ell$ : ${equation}. Ainsi $${ell}$.`,
  ];

  const validerL = () => {
    const x = lireNombre(saisie);
    if (Number.isFinite(x) && Math.abs(x - l) <= 0.01 * l) return Q.valider(3, { ok: true, message: `Juste : $${ell}$, la valeur où la courbe coupe la droite $y = x$.` });
    const proche = (r: number) => Number.isFinite(x) && Math.abs(x - r) <= 0.01 * Math.max(Math.abs(r), 1);
    let msg = "Ce n’est pas la bonne valeur. La limite $\\ell$ vérifie $f(\\ell) = \\ell$ puisque $f$ est continue : résous cette équation.";
    if (S.autre !== null && proche(S.autre)) msg = `$${nt(S.autre)}$ est bien solution de $f(\\ell) = \\ell$, mais elle n’est pas dans $[${nt(m)} ; ${nt(M)}]$ où se trouvent tous les termes. La limite est l’autre solution.`;
    else if (S.ab && proche(S.ab[1])) msg = `Tu as oublié le terme en $\\ell$ : $${nt(S.ab[0])}\\,\\ell + ${nt(S.ab[1])} = \\ell$ donne $(1 - ${nt(S.ab[0])})\\,\\ell = ${nt(S.ab[1])}$.`;
    else if (S.ab && proche(S.ab[1] / (1 + S.ab[0]))) msg = `Attention au signe : en passant $${nt(S.ab[0])}\\,\\ell$ de l’autre côté, on obtient $1 - ${nt(S.ab[0])}$, pas $1 + ${nt(S.ab[0])}$.`;
    else if (proche(U(3))) msg = "Tu as donné un terme de la suite, pas sa limite : la suite continue de se rapprocher. Résous $f(\\ell) = \\ell$.";
    Q.valider(3, { ok: false, message: msg });
  };

  // le document : l'escalier donné, puis ce que chaque question fermée y dessine
  const [a, b] = [Math.min(U(0), l), Math.max(U(0), l)];
  const suite: Calque[] = [];
  for (let k = 3; k < 9; k++) for (const g of [0, 1, 2] as const) suite.push(...geste(S, k, g, 3, "pointille", false, 84));
  const carre: Calque[] = [
    { type: "trait", de: 1, a: [m, m], b: [m, M] },
    { type: "trait", de: 1, a: [m, M], b: [M, M] },
    { type: "trait", de: 1, a: [M, M], b: [M, m] },
    { type: "trait", de: 1, a: [M, m], b: [m, m] },
  ];
  const limite: Calque[] = [
    { type: "trait", de: 4, a: [l, l], b: [l, 0] },
    { type: "point", de: 4, at: [l, l] },
    { type: "etiquette", de: 4, at: [l, l], texte: `ℓ = ${nf(l)}`, dx: -10, dy: -30, ancre: "end" },
  ];
  const fermees = (i: number) => Q.ferme(i);
  const etape = Q.qs.findIndex((q) => !(q.juste || q.revelee));
  const nbFermees = etape === -1 ? 4 : etape;

  const enonce = `On considère la fonction $f(x) = ${S.fTex}$ définie sur $[0 ; +\\infty[$ et la suite $(u_n)$ définie par $u_0 = ${nt(U(0))}$ et $u_{n+1} = f(u_n)$ pour tout $n \\in \\mathbb{N}$. Le document donne la courbe $(\\mathcal C_f)$, la droite $y = x$ et les premiers termes de la suite sur l’axe des abscisses.`;
  const total = BAREME.reduce((x, y) => x + y, 0);

  return (
    <Disposition
      exo="s2"
      donnees={{ bonnes: options.map((o) => o.findIndex((x) => x.ok)).join(","), u: S.u.slice(0, 5).join(","), d: S.D, u0: S.u[0], l: S.l, m: S.m, M: S.M, croissante: String(S.croissante) }}
      kicker={`Exercice 2 · Exercice de type bac · ${nf(total)} points`}
      enonce={enonce}
      aide="Le document reste sous tes yeux : lis l’escalier pour répondre, la correction s’y trace question après question."
      document={
        <DocSuite S={S} legende={`Document : $(\\mathcal C_f)$, $y = x$ et les termes $u_0$ à $u_3$`}>
          {fermees(1) && <Trace f={S.f} de={a} a={b} classe="ex-corr-courbe" />}
          <Calques etiquettesDessus etape={nbFermees} liste={[...escalierDonne(S, 3), ...carre, ...suite, ...limite]} />
        </DocSuite>
      }
    >
      <Questions>
        <Question
          id="s2-1"
          num="1."
          bareme={ptsTexte(BAREME[0])}
          enonce={`Démontre par récurrence que, pour tout $n \\in \\mathbb{N}$, $${nt(m)} \\le u_n \\le ${nt(M)}$ : choisis la ligne d’hérédité juste.`}
          etat={Q.qs[0]}
          verrou={false}
          pret={choix[0] !== null}
          onValider={() => valideOpt(0)}
          indiceTexte="L’hérédité part de l’hypothèse $m \le u_n \le M$ et conclut sur $u_{n+1}$. Applique $f$ aux trois membres : comme $f$ est croissante, le sens des inégalités est conservé."
          onIndice={() => Q.indice(0)}
          onReveler={() => Q.reveler(0)}
          correction={CORR[0]}
        >
          <Choix nom="s2-q1" label="Hérédité" options={options[0].map((o) => o.t)} valeur={choix[0]} onChange={(k) => setChoix((c) => [k, c[1], c[2]])} />
        </Question>
        <Question
          id="s2-2"
          num="2."
          bareme={ptsTexte(BAREME[1])}
          enonce="Lis l’escalier sur le document : $(u_n)$ est-elle croissante ou décroissante ? Choisis la justification juste."
          etat={Q.qs[1]}
          verrou={cour < 1}
          pret={choix[1] !== null}
          onValider={() => valideOpt(1)}
          indiceTexte="Compare, à l’abscisse $u_n$, la hauteur de la courbe $f(u_n) = u_{n+1}$ et la hauteur de la droite $y = x$, qui vaut $u_n$."
          onIndice={() => Q.indice(1)}
          onReveler={() => Q.reveler(1)}
          correction={CORR[1]}
        >
          <Choix nom="s2-q2" label="Sens de variation" options={options[1].map((o) => o.t)} valeur={choix[1]} onChange={(k) => setChoix((c) => [c[0], k, c[2]])} />
        </Question>
        <Question
          id="s2-3"
          num="3."
          bareme={ptsTexte(BAREME[2])}
          enonce="Quel théorème permet d’affirmer que $(u_n)$ converge, et pourquoi s’applique-t-il ici ?"
          etat={Q.qs[2]}
          verrou={cour < 2}
          pret={choix[2] !== null}
          onValider={() => valideOpt(2)}
          indiceTexte="Pour une suite monotone, une seule condition manque : une borne du bon côté. Relis les questions 1 et 2."
          onIndice={() => Q.indice(2)}
          onReveler={() => Q.reveler(2)}
          correction={CORR[2]}
        >
          <Choix nom="s2-q3" label="Théorème de convergence" options={options[2].map((o) => o.t)} valeur={choix[2]} onChange={(k) => setChoix((c) => [c[0], c[1], k])} />
        </Question>
        <Question
          id="s2-4"
          num="4."
          bareme={ptsTexte(BAREME[3])}
          enonce="Calcule la limite $\ell$ de la suite $(u_n)$."
          etat={Q.qs[3]}
          verrou={cour < 3}
          pret={saisie.trim() !== ""}
          onValider={validerL}
          indiceTexte="$f$ est continue et $u_{n+1} = f(u_n)$ : en passant à la limite, $\ell$ vérifie $f(\ell) = \ell$. Résous cette équation et garde la solution qui est dans l’encadrement de la question 1."
          onIndice={() => Q.indice(3)}
          onReveler={() => Q.reveler(3)}
          correction={CORR[3]}
        >
          <Champ id="s2-ell" label="$\ell =$" unite="" valeur={saisie} onChange={setSaisie} onEnter={validerL} />
        </Question>
      </Questions>
      {cour >= 4 && <Copie attendus={CORR} qs={Q.qs} bareme={BAREME} />}
    </Disposition>
  );
}
