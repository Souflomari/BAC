"use client";

import { useMemo, useState } from "react";
import { lireNombre } from "../../../exercices/nombre";
import { hasard } from "../../../exercices/hasard";
import { rendre } from "../../../exercices/texte";
import { Calques, type Calque } from "../../../exercices-document/Calques";
import { PointLibre, PointSurCourbe, PointSurDroite } from "../../../exercices-document/Poignees";
import { Champ, Choix, Disposition, Question, Questions, useQuestions } from "../../../exercices-document/Question";
import { nf, nt } from "../../../exercices-document/maths";
import { DocSuite, geste, termeSurAxe } from "./DocSuite";
import { tirageSuite } from "./calculsSuites";

/**
 * Suites 1 — « Construire les premiers termes » : l'escalier se construit geste par geste sur le document
 * (monter à la courbe, reporter sur y = x, redescendre sur l'axe), puis on lit la limite et on dit quelle équation la donne.
 */
type Pt = { cle: string; x: number; y: number; touche: boolean };

export function ExS1({ graine }: { graine: number }) {
  const S = useMemo(() => tirageSuite(graine), [graine]);
  const Q = useQuestions(5);
  const [sub, setSub] = useState([0, 0, 0]);
  const [lib, setLib] = useState<Pt | null>(null);
  const [xl, setXl] = useState(0);
  const [saisie, setSaisie] = useState("");
  const [eq, setEq] = useState<number | null>(null);
  const cour = Q.courante;
  const n = Math.min(cour, 2);
  const s = sub[n] as 0 | 1 | 2;
  const enTerme = cour < 3;
  const tol = S.tol;
  const pres = (a: number, b: number) => Math.abs(a - b) <= tol;
  const t = (k: number) => `u_${k}`;
  const U = (k: number) => `$${t(k)}$`;

  // la poignée du geste en cours : repart d'un point neutre à chaque geste
  const cle = `${n}-${s}`;
  const cibleX = S.u[n + 1];
  const neutre = pres(0, cibleX) || pres(0, S.u[n]) ? S.D : 0;
  const pt: Pt = lib && lib.cle === cle ? lib : { cle, x: s === 0 ? S.u[n] : neutre, y: 0, touche: false };
  const pose = (x: number, y = 0) => setLib({ cle, x, y, touche: true });

  const consigne = (k: number, g: number) =>
    [
      `${U(k)} est sur l’axe : monte à la verticale jusqu’à la courbe.`,
      `Reporte la hauteur sur la droite $y = x$, à l’horizontale.`,
      `Redescends à la verticale jusqu’à l’axe : tu lis ${U(k + 1)}.`,
    ][g];

  const valider = () => {
    const un = S.u[n];
    const v = S.u[n + 1];
    const { x, y } = pt;
    const a = U(n);
    const b = U(n + 1);
    const ta = t(n);
    const ok = (message: string, fin = false) => Q.valider(n, { ok: true, partiel: !fin, message });
    const ko = (message: string) => Q.valider(n, { ok: false, message });
    const avance = () => setSub((c) => c.map((k, i) => (i === n ? k + 1 : k)));
    if (s === 0) {
      if (pres(x, un) && pres(y, v)) {
        avance();
        return ok(`Bien : à la verticale de ${a}, la courbe est à la hauteur $f(${ta}) = ${nt(v)}$. Reporte maintenant cette hauteur sur la droite $y = x$, en allant à l’horizontale.`);
      }
      if (pres(x, un) && pres(y, un)) return ko(`Tu es monté jusqu’à la droite $y = x$ au lieu de la courbe. À la verticale de ${a}, c’est la courbe qui donne ${b} $= f(${ta})$ ; la droite $y = x$ ne sert qu’après, pour reporter la hauteur.`);
      if (!pres(x, un)) return ko(`Ton point n’est pas à la verticale de ${a} : il est à l’abscisse $${nt(x)}$ au lieu de $${nt(un)}$. Pour passer de ${a} à ${b}, on monte droit depuis ${a}, sans bouger horizontalement.`);
      return ko(`Tu es bien à la verticale de ${a}, mais ton point est ${y < v ? "trop bas" : "trop haut"} : il n’est pas sur la courbe. Continue de ${y < v ? "monter" : "descendre"} jusqu’à la courbe.`);
    }
    if (s === 1) {
      if (pres(x, v)) {
        avance();
        return ok(`Bien : sur la droite $y = x$, l’abscisse est égale à l’ordonnée, donc ce point est à l’abscisse ${b} $= ${nt(v)}$. Redescends verticalement jusqu’à l’axe pour lire ${b}.`);
      }
      if (pres(x, un)) return ko(`Tu as reporté verticalement au lieu d’horizontalement : ton point est resté à l’abscisse de ${a}. Pour reporter la hauteur ${b} sur la droite $y = x$, on avance à l’horizontale, jusqu’à ce que l’abscisse soit égale à l’ordonnée.`);
      return ko(`Le point est sur la droite $y = x$ mais pas à la bonne hauteur : il doit être à la même hauteur que le point de la courbe, c’est-à-dire à l’ordonnée ${b}. Vise ${x > v ? "plus à gauche" : "plus à droite"}.`);
    }
    if (pres(x, v)) {
      avance();
      return ok(`Juste : ${b} $= f(${ta}) = ${nt(v)}$. ${n < 2 ? `Tu peux construire ${U(n + 2)} de la même façon.` : "Tu as construit les trois premiers termes après $u_0$."}`, true);
    }
    if (pres(x, un)) return ko(`Tu es redescendu sous ${a}, le point de départ. On redescend depuis la droite $y = x$, verticalement, juste en dessous du point reporté : à l’abscisse ${b}.`);
    if (pres(x, S.u[n + 2])) return ko(`Tu es allé trop loin : cette abscisse est celle de ${U(n + 2)}. Redescends juste sous le point de la droite $y = x$ que tu viens de poser.`);
    ko(`Ce n’est pas sous le point reporté : redescends verticalement depuis la droite $y = x$, sans bouger horizontalement.`);
  };

  const validerL = () => {
    const x = lireNombre(saisie);
    if (Number.isFinite(x) && Math.abs(x - S.l) <= 0.04 * S.D) return Q.valider(3, { ok: true, message: `Juste : l’escalier se resserre autour de l’abscisse du point où la courbe coupe la droite $y = x$, soit $\\ell = ${nt(S.l)}$.` });
    let m = `Cherche où l’escalier s’arrête : là où la courbe rencontre la droite $y = x$. Lis l’abscisse de ce point d’intersection.`;
    if (Number.isFinite(x) && pres(x, S.u[0])) m = `Tu as lu ${U(0)}, le point de départ. La suite s’en éloigne : cherche l’abscisse où l’escalier se resserre.`;
    else if (Number.isFinite(x) && pres(x, S.u[3])) m = `${U(3)} est un terme de la suite, pas sa limite : la suite continue de se rapprocher. Cherche le point où la courbe coupe la droite $y = x$.`;
    Q.valider(3, { ok: false, message: m });
  };

  const options = useMemo(() => {
    const h = hasard(graine + 17);
    return h.melange([
      { ok: true, t: "$f(\\ell) = \\ell$", m: "" },
      { ok: false, t: "$f(\\ell) = 0$", m: "$f(\\ell) = 0$ chercherait où la courbe coupe l’axe des abscisses. La limite est là où la courbe coupe la droite $y = x$." },
      { ok: false, t: "$f(\\ell) = u_0$", m: "$u_0$ est le point de départ : la limite ne dépend pas de lui. Elle vérifie $f(\\ell) = \\ell$, car $\\ell$ est un point fixe." },
      { ok: false, t: "$f'(\\ell) = 1$", m: "Ce serait une tangente de pente 1. On cherche une intersection avec la droite $y = x$, pas une pente." },
      { ok: false, t: "$\\ell = f(0)$", m: "$f(0)$ est l’ordonnée à l’origine de la courbe : c’est $u_1$ seulement si $u_0 = 0$. Ce n’est pas la limite." },
    ]);
  }, [graine]);
  const validerEq = () => {
    if (eq === null) return;
    if (options[eq].ok) return Q.valider(4, { ok: true, message: "Juste : si $u_n \\to \\ell$ et si $f$ est continue, $u_{n+1} = f(u_n)$ donne à la limite $\\ell = f(\\ell)$." });
    Q.valider(4, { ok: false, message: options[eq].m });
  };

  const enonce = `On considère la fonction $f(x) = ${S.fTex}$ et la suite $(u_n)$ définie par $u_0 = ${nt(S.u[0])}$ et $u_{n+1} = f(u_n)$. Le document montre la courbe $y = f(x)$ et la droite $y = x$. Tu vas construire les premiers termes sur l’axe des abscisses.`;
  const corr = (k: number) => `${U(k)} $= f(${t(k - 1)}) = ${nt(S.u[k])}$ : on monte de ${U(k - 1)} à la courbe, on reporte à l’horizontale sur $y = x$, on redescend sur l’axe.`;

  // ce que l'élève a validé (encre), ce que la correction a tracé (teinte de figure)
  const valides: Calque[] = [termeSurAxe(S, 0, 0)];
  const corriges: Calque[] = [];
  for (let k = 0; k < 3; k++)
    for (const g of [0, 1, 2] as const) {
      const de = 3 * k + g + 1;
      if (g < sub[k]) valides.push(...geste(S, k, g, de, "eleve"));
      else if (Q.qs[k].revelee) corriges.push(...geste(S, k, g, de, "pointille"));
    }
  const fini = cour >= 4;
  const suite: Calque[] = [];
  for (let k = 3; k < 8; k++) for (const g of [0, 1, 2] as const) suite.push(...geste(S, k, g, 1, "pointille", false));
  const ellCalques: Calque[] = [
    { type: "trait", de: 1, a: [S.l, S.l], b: [S.l, 0] },
    { type: "point", de: 1, at: [S.l, S.l] },
    { type: "etiquette", de: 1, at: [S.l, S.l], texte: `ℓ = ${nf(S.l)}`, dx: -10, dy: -30, ancre: "end" },
  ];

  const lignes = enTerme
    ? [`point : x = ${nf(pt.x)} ; y = ${nf(s === 0 ? pt.y : s === 1 ? pt.x : 0)}`, ["monte jusqu’à la courbe", "reporte sur la droite y = x", "redescends sur l’axe"][s] + ` (u_${n + 1})`]
    : cour === 3
      ? [`point sur la courbe : x = ${nf(xl)} ; y = ${nf(S.f(xl))}`]
      : [];

  return (
    <Disposition
      exo="s1"
      donnees={{ u: S.u.slice(0, 5).join(","), d: S.D, u0: S.u[0], l: S.l, genre: S.genre, tol: S.tol }}
      kicker="Exercice 1 · Construire les premiers termes"
      enonce={enonce}
      aide={enTerme ? "Fais glisser le point (souris, doigt ou flèches du clavier), ou clique à l’endroit voulu sur le document." : "Le document reste sous tes yeux : lis la limite dessus."}
      document={
        <DocSuite S={S} legende={`Document : $y = f(x)$ et $y = x$ ; $u_0 = ${nt(S.u[0])}$`} lignes={lignes}>
          <Calques etape={9} liste={valides} />
          <Calques etape={9} liste={corriges} />
          {fini && <Calques etape={1} liste={suite} />}
          {fini && <Calques etape={1} liste={ellCalques} />}
          {enTerme && s === 0 && (
            <PointLibre x={pt.x} y={pt.y} onChange={(p) => pose(p.x, p.y)} domaineX={[0, S.D]} domaineY={[0, S.D]} actif label={`Point à placer, à la verticale de u_${n}`} texte={(x, y) => `x = ${nf(x)} ; y = ${nf(y)}`} />
          )}
          {enTerme && s === 1 && <PointSurDroite a={1} b={0} x={pt.x} onChange={(x) => pose(x)} domaine={[0, S.D]} actif label="Point à placer sur la droite y = x" texte={(x) => `sur y = x : x = ${nf(x)}`} />}
          {enTerme && s === 2 && <PointSurDroite a={0} b={0} x={pt.x} onChange={(x) => pose(x)} domaine={[0, S.D]} actif label="Point à placer sur l’axe des abscisses" texte={(x) => `sur l’axe : x = ${nf(x)}`} />}
          {cour === 3 && <PointSurCourbe f={S.f} x={xl} onChange={setXl} domaine={[0, S.D]} actif guides label="Point sur la courbe, pour lire la limite" texte={(x, y) => `x = ${nf(x)} ; y = ${nf(y)}`} />}
        </DocSuite>
      }
    >
      <Questions>
        {[0, 1, 2].map((k) => (
          <Question
            key={k}
            id={`s1-${k}`}
            num={`${String.fromCharCode(97 + k)})`}
            enonce={k === 0 ? `Construis ${U(1)} : place le point, puis reporte-le, puis descends sur l’axe.` : `Construis ${U(k + 1)} de la même façon, à partir de ${U(k)}.`}
            etat={Q.qs[k]}
            verrou={cour < k}
            pret={pt.touche}
            onValider={valider}
            indiceTexte={k === 0 ? `${U(0)} est sur l’axe des abscisses. On monte à la verticale jusqu’à la courbe : on lit $f(u_0)$. Cette hauteur est ${U(1)}, mais elle est sur l’axe des ordonnées ; la droite $y = x$ permet de la reporter sur l’axe des abscisses.` : `Même méthode qu’avant : verticale jusqu’à la courbe, horizontale jusqu’à la droite $y = x$, verticale jusqu’à l’axe.`}
            onIndice={() => Q.indice(k)}
            onReveler={() => Q.reveler(k)}
            correction={corr(k + 1)}
          >
            <p className="ex-petit" dangerouslySetInnerHTML={{ __html: rendre(k === cour ? consigne(k, s) : "Trois gestes : monter, reporter, redescendre.") }} />
          </Question>
        ))}
        <Question
          id="s1-l"
          num="d)"
          enonce="Vers quoi la suite semble-t-elle tendre ? Lis la valeur sur le document : le point sur la courbe peut t’aider."
          etat={Q.qs[3]}
          verrou={cour < 3}
          pret={saisie.trim() !== ""}
          onValider={validerL}
          indiceTexte="Regarde où l’escalier se resserre : c’est le point où la courbe rencontre la droite $y = x$. Son abscisse est la valeur cherchée."
          onIndice={() => Q.indice(3)}
          onReveler={() => Q.reveler(3)}
          correction={`La suite semble tendre vers $\\ell = ${nt(S.l)}$ : l’escalier se resserre autour du point où la courbe coupe la droite $y = x$.`}
        >
          <Champ id="s1-ell" label="$\ell \approx$" unite="" valeur={saisie} onChange={setSaisie} onEnter={validerL} />
        </Question>
        <Question
          id="s1-eq"
          num="e)"
          enonce="Quelle équation, vérifiée par $\ell$, permet de calculer cette valeur ?"
          etat={Q.qs[4]}
          verrou={cour < 4}
          pret={eq !== null}
          onValider={validerEq}
          indiceTexte="Le point cherché est sur la courbe ET sur la droite $y = x$ : son abscisse et son ordonnée sont égales à $\ell$."
          onIndice={() => Q.indice(4)}
          onReveler={() => Q.reveler(4)}
          correction="$\ell$ est l’abscisse d’un point de la courbe qui est aussi sur la droite $y = x$ : $f(\ell) = \ell$."
        >
          <Choix nom="s1-eq" label="Équation vérifiée par ℓ" options={options.map((o) => o.t)} valeur={eq} onChange={setEq} />
        </Question>
      </Questions>
    </Disposition>
  );

}
