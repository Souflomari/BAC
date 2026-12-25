/* eslint-disable */
// @ts-nocheck
/**
 * Scènes d’« Évolution spontanée d’un système chimique » (V3), deuxième partie :
 *   - `bac`  : équations et données à étudier : la réaction de la leçon, quatre flacons, et les quatre sujets
 *              cités (2011 R, 2012 N, 2013 R, 2017 N, « sujet de la filière PC ») ;
 *   - `quiz` : copies imaginées du bilan (`r1` et `r2` masqués avant la réponse) ;
 *   - `end`  : les six idées retenues.
 * Copiées et adaptées des scènes d’acides-bases, sans rien importer d’une autre leçon.
 */
import {
  K, PKA, VOLUMES, BAC12, BAC17, BAC11, BAC13, REDOX, ESPECES, qAff, fr, sciF, nAff, sujetF,
} from "./evolution-spontanee-outils";

const pw10 = (x) => `10^{${fr(Math.round(Math.log10(x)), 0)}}`;
const nom4 = ["d’acide éthanoïque", "de benzoate de sodium", "d’éthanoate de sodium", "d’acide benzoïque"];

export function scenesB(ctx, O, QUIZ) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;

  /* L'équation sur deux rangées : tag 1 au-dessus et 2 au-dessous de la double flèche */
  function eqRows(parent, y, x0 = 170) {
    const r1 = lab(parent, x0, y, "", "es-l s-ink", "start", 25);
    const ar = lab(parent, x0 - 52, y + 38, "⇄", "es-g s-ink", "middle", 30);
    const r2 = lab(parent, x0, y + 38, "", "es-l s-ink", "start", 25);
    const t1 = lab(parent, x0 - 52, y + 4, "1", "es-s s-c", "middle", 20);
    const t2 = lab(parent, x0 - 52, y + 70, "2", "es-s s-c", "middle", 20);
    return { r1, ar, r2, t1, t2 };
  }

  scene("bac", {
    p: { mode: "savoir", n: 0, k: 0, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      this.cadre = E("rect", { x: 50, y: 112, width: 900, height: 516, rx: 8, class: "nofill k-dim", "stroke-width": 2 }, g);

      /* --- savoir : la réaction de la leçon, sans 1 ni 2 --- */
      this.sG = E("g", {}, g);
      this.sE1 = lab(this.sG, 170, 176, "", "es-l s-ink", "start", 25);
      this.sEa = lab(this.sG, 118, 214, "⇄", "es-g s-ink", "middle", 30);
      this.sE2 = lab(this.sG, 170, 214, "", "es-l s-ink", "start", 25);
      this.sP1 = lab(this.sG, 74, 308, "", "es-l s-ink", "start", 24);
      this.sP2 = lab(this.sG, 74, 348, "", "es-l s-ink", "start", 24);
      this.sSrc = lab(this.sG, 74, 396, "", "es-s s-c", "start", 22);
      this.sK = lab(this.sG, 74, 470, "", "es-g s-a", "start", 28);

      /* --- vol : quatre flacons --- */
      this.vG = E("g", {}, g);
      this.vEq = eqRows(this.vG, 150);
      this.vL = [0, 1, 2, 3].map((i) => lab(this.vG, 74, 290 + 68 * i, "", "es-l s-ink", "start", 25));

      /* --- cartes de sujets (2011, 2012, 2017) --- */
      this.jG = E("g", {}, g);
      this.jEq = eqRows(this.jG, 152);
      this.jD = [0, 1, 2, 3].map((i) => lab(this.jG, 74, 276 + 38 * i, "", "es-l s-ink", "start", 24));
      this.jQ = [0, 1, 2].map((i) => lab(this.jG, 74, 450 + 40 * i, "", "es-l s-ink", "start", 24));
      this.jR = lab(this.jG, 74, 584, "", "es-g s-a", "start", 25);
    },
    render() {
      const p = this.p, m = p.mode;
      const sujet = m === "s2011" || m === "s2012" || m === "s2017" || m === "s2013";
      show(this.sG, m === "savoir" ? 1 : 0);
      show(this.vG, m === "vol" ? 1 : 0);
      show(this.jG, sujet ? 1 : 0);

      if (m === "savoir") {
        setFx(this.sE1, "CH_{3}COOH_{(aq)} + C_{6}H_{5}COO^{−}_{(aq)}");
        setFx(this.sE2, "CH_{3}COO^{−}_{(aq)} + C_{6}H_{5}COOH_{(aq)}");
        setFx(this.sP1, `p*K*_{A}(CH_{3}COOH / CH_{3}COO^{−}) = ${fr(PKA.ethan, 1)}`);
        setFx(this.sP2, `p*K*_{A}(C_{6}H_{5}COOH / C_{6}H_{5}COO^{−}) = ${fr(PKA.benzo, 1)}`);
        setFx(this.sSrc, `${fr(PKA.ethan, 1)} : sujet 2012 N ; ${fr(PKA.benzo, 1)} : sujet 2021 N`);
        setFx(this.sK, p.k > 0.5 ? `*K* = ${qAff(K)}` : "");
        this.ti.set(p.tit || "Ce qu’il faut savoir", p.sub || "deux couples acide/base");
      } else if (m === "vol") {
        setFx(this.vEq.r1, "CH_{3}COOH_{(aq)} + C_{6}H_{5}COO^{−}_{(aq)}");
        setFx(this.vEq.r2, "CH_{3}COO^{−}_{(aq)} + C_{6}H_{5}COOH_{(aq)}");
        VOLUMES.v.forEach((v, i) => setFx(this.vL[i], `${fr(v, v >= 10 ? 0 : 1)} mL de solution ${nom4[i]}`));
        this.ti.set(p.tit || "Préparer un mélange", p.sub || `quatre flacons à ${sciF(VOLUMES.C, 1)} mol·L^{−1}`);
      } else if (m === "s2012") {
        setFx(this.jEq.r1, "Zn_{(s)} + Cu^{2+}_{(aq)}");
        setFx(this.jEq.r2, "Zn^{2+}_{(aq)} + Cu_{(s)}");
        setFx(this.jD[0], `*K* = ${sujetF(BAC12.K)}  (constante d’équilibre de la transformation)`);
        setFx(this.jD[1], `[Cu^{2+}_{(aq)}]_{i} = ${pw10(BAC12.cCu)} mol·L^{−1}`);
        setFx(this.jD[2], `[Zn^{2+}_{(aq)}]_{i} = ${pw10(BAC12.cZn)} mol·L^{−1}`);
        setFx(this.jD[3], `chacune dans *V* = ${fr(BAC12.V, 0)} mL`);
        setFx(this.jQ[0], `1. (${fr(BAC12.bareme, 1)}) Préciser le sens d’évolution spontané`);
        setFx(this.jQ[1], "du système constituant la pile.");
        setFx(this.jQ[2], "");
        setFx(this.jR, p.n >= 1 ? "*Q*_{r,i} = [Zn^{2+}]_{i} / [Cu^{2+}]_{i}" : "");
        this.ti.set(p.tit || "Au bac", p.sub || "Sujet 2012 N, chimie, 2ᵉ partie (filière PC)");
      } else if (m === "s2017") {
        setFx(this.jEq.r1, "3 Cu^{2+}_{(aq)} + 2 Al_{(s)}");
        setFx(this.jEq.r2, "3 Cu_{(s)} + 2 Al^{3+}_{(aq)}");
        setFx(this.jD[0], `*K* = ${pw10(BAC17.K)}`);
        setFx(this.jD[1], `[Cu^{2+}_{(aq)}]_{i} = ${sujetF(BAC17.cCu, ".")} mol.L^{−1}`);
        setFx(this.jD[2], `[Al^{3+}_{(aq)}]_{i} = ${sujetF(BAC17.cAl, ".")} mol.L^{−1}`);
        setFx(this.jD[3], "");
        if (p.n < 1) {
          setFx(this.jQ[0], `(${fr(BAC17.bareme[0], 1)}) 1- Ecrire l’expression du quotient de réaction`);
          setFx(this.jQ[1], "*Q*_{r,i} à l’état initial puis calculer sa valeur.");
          setFx(this.jQ[2], "");
        } else {
          setFx(this.jQ[0], `(${fr(BAC17.bareme[1], 1)}) 2- Préciser le sens d’évolution spontanée du système`);
          setFx(this.jQ[1], "chimique lors du fonctionnement de la pile. Justifier.");
          setFx(this.jQ[2], "");
        }
        setFx(this.jR, "");
        this.ti.set(p.tit || "Au bac", p.sub || "Sujet 2017 N, exercice I, partie I (filière PC)");
      } else if (m === "s2013") {
        setFx(this.jEq.r1, "HCOOH + C_{2}H_{5}OH");
        setFx(this.jEq.r2, "HCOOC_{2}H_{5} + H_{2}O");
        setFx(this.jD[0], `*K* ≈ ${fr(BAC13.K, 0)}  (question 2-5)`);
        setFx(this.jD[1], `*n*_{1} = ${fr(BAC13.n1, 0)} mmol d’acide méthanoïque`);
        setFx(this.jD[2], `*n*_{2} = ${fr(BAC13.n2, 0)} mmol d’éthanol`);
        setFx(this.jD[3], "*V* : le volume du mélange");
        setFx(this.jQ[0], ""); setFx(this.jQ[1], ""); setFx(this.jQ[2], "");
        setFx(this.jR, p.n >= 1 ? `*Q*_{r,éq} ≈ ${fr(BAC13.q, 1)} : c’est *K*` : "");
        this.ti.set(p.tit || "Au bac", p.sub || "Sujet 2013 R, chimie (filière PC)");
      } else if (m === "s2011") {
        setFx(this.jEq.r1, "Zn_{(S)} + Ni^{2+}_{(aq)}");
        setFx(this.jEq.r2, "Zn^{2+}_{(aq)} + Ni_{(S)}");
        setFx(this.jD[0], `*K* = ${pw10(REDOX.K)}`);
        setFx(this.jD[1], ""); setFx(this.jD[2], ""); setFx(this.jD[3], "");
        setFx(this.jQ[0], ""); setFx(this.jQ[1], ""); setFx(this.jQ[2], "");
        setFx(this.jR, "");
        this.ti.set(p.tit || "Avec des métaux", p.sub || "Sujet 2011 R, partie II (filière PC)");
      }
      show(this.cadre, m === "savoir" || m === "vol" || sujet ? 1 : 0);
    },
  });

  /* ---------- Bilan : copies imaginées ---------- */
  scene("quiz", {
    p: { qi: 0, rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.big = lab(g, 500, 262, "", "es-g s-ink", "middle", 28);
      this.sub = lab(g, 500, 346, "", "es-l s-c", "middle", 25);
      this.r1 = lab(g, 500, 470, "", "es-g s-ink", "middle", 27);
      this.r2 = lab(g, 500, 522, "", "es-l s-a", "middle", 26);
    },
    render() {
      const i = clamp(Math.round(this.p.qi), 0, QUIZ.length - 1), q = QUIZ[i];
      this.ti.set(q.titre, q.tag);
      setFx(this.big, q.big);
      setFx(this.sub, q.sub);
      setFx(this.r1, q.r1);
      setFx(this.r2, q.r2);
      show(this.r1, this.p.rv);
      show(this.r2, clamp(this.p.rv * 2 - 1, 0, 1));
    },
  });

  /* ---------- Fin : les six idées retenues ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      const I = [
        ["*Q*_{r,i} se calcule avec les concentrations de l’état initial.", "Dans un mélange de solutions : *n* = *C*·*V*, puis les concentrations."],
        ["Au cours du temps, *Q*_{r} tend vers *K*.", "À l’équilibre, *Q*_{r,éq} = *K* : les deux sens continuent."],
        ["*Q*_{r,i} < *K* : sens direct (1). *Q*_{r,i} > *K* : sens inverse (2).", "*Q*_{r,i} = *K* : le système est déjà à l’équilibre."],
        ["Le seuil est *K*, jamais 1.", `*K* vaut ${qAff(K)} pour la réaction de la leçon, ${pw10(REDOX.K)} pour Zn + Ni^{2+}.`],
        ["Changer le mélange déplace *Q*_{r,i}, jamais *K*.", "Ajouter un réactif ne suffit pas à imposer le sens."],
        ["Le critère donne un sens, pas une durée.", "« Spontanée » ne veut pas dire rapide."],
      ];
      this.items = I.map((l, i) => {
        const gg = E("g", {}, g), y = 150 + i * 86;
        lab(gg, 68, y + 12, String(i + 1), "es-g s-ink", "start", 34);
        lab(gg, 114, y, l[0], "es-l s-ink", "start", 24);
        lab(gg, 114, y + 34, l[1], "es-s s-c", "start", 21);
        return gg;
      });
    },
    render() {
      this.items.forEach((gg, i) => {
        const o = clamp(this.p.n - i, 0, 1);
        gg.style.opacity = o;
        gg.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`);
      });
    },
  });
}
