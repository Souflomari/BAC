/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L’électrolyse » (V3), deuxième partie, copiées et adaptées des « Piles » :
 *   - `echelle`, réduite à l’axe du quotient de la pile zinc-cuivre ;
 *   - `bac` : une carte de données (équations, relevés, sujets cités) ; `n` fait paraître les lignes de résultat ;
 *   - `end` : les sept idées retenues.
 * Une carte : { tit, sub, L: [lignes données], R: [lignes qui paraissent après la réponse] }. Une ligne : [texte, genre] ;
 * genre 'g' (grande, centrée), 'd' (donnée), 's' (note grise).
 */
import { F, M, SAV, CUVE, TP, ERR, N11, S15, C22, R22, P18, fr, ent, sciF } from "./electrolyse-outils";

export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;
  const CMOL = "C·mol^{−1}";

  const CARTES = {
    faraday: {
      tit: "Une charge, des électrons", sub: "un fil, un courant",
      L: [[`*Q* = ${ent(SAV.Q)} C`, "d"], [`*F* = ${sciF(F, 2)} ${CMOL}`, "d"], ["*F* : la charge d’une mole d’électrons", "s"]],
      R: [[`*n*(e^{−}) ≈ ${sciF(SAV.ne, 1)} mol`, "g"]],
    },
    chlorure: {
      tit: "Les couples sont donnés", sub: "solution de chlorure d’étain II",
      L: [["Sn^{2+}/Sn", "g"], ["Cl_{2}/Cl^{−}", "g"]],
      R: [["anode :  2 Cl^{−} ⇄ Cl_{2} + 2 e^{−}", "d"], ["cathode :  Sn^{2+} + 2 e^{−} ⇄ Sn", "d"], ["Sn^{2+} + 2 Cl^{−} → Sn + Cl_{2}", "g"]],
    },
    couples: {
      tit: "Du cuivre, puis un gaz", sub: "solution de sulfate de cuivre II",
      L: [["couples : Cu^{2+}/Cu et O_{2}/H_{2}O", "d"], ["cathode : un dépôt de cuivre", "d"], ["anode : un gaz qui rallume", "d"], ["une bûchette incandescente", "d"]],
      R: [["anode :  2 H_{2}O ⇄ O_{2} + 4 H^{+} + 4 e^{−}", "d"]],
    },
    bilan: {
      tit: "Deux demi-équations", sub: "les électrons s’échangent entre elles",
      L: [["cathode :  Cu^{2+} + 2 e^{−} ⇄ Cu", "d"], ["anode :  2 H_{2}O ⇄ O_{2} + 4 H^{+} + 4 e^{−}", "d"]],
      R: [["2 Cu^{2+} + 2 H_{2}O →", "g"], ["2 Cu + O_{2} + 4 H^{+}", "g"]],
    },
    relation: {
      tit: "La masse déposée", sub: "à la cathode de la cuve",
      L: [["Sn^{2+} + 2 e^{−} ⇄ Sn", "g"], ["*n*(e^{−}) = *I*·Δ*t* / *F*", "g"]],
      R: [["*m*(Sn) = *I*·Δ*t*·*M* / (2*F*)", "g"]],
    },
    masse: {
      tit: "La cuve de la leçon", sub: "chlorure d’étain II, électrodes en graphite",
      L: [[`*I* = ${fr(CUVE.I, 2)} A`, "d"], [`Δ*t* = ${CUVE.min} min`, "d"], [`*M*(Sn) = ${fr(M.Sn, 1)} g·mol^{−1}`, "d"], [`*F* = ${sciF(F, 2)} ${CMOL}`, "d"]],
      R: [[`*m*(Sn) ≈ ${fr(CUVE.mSn, 2)} g`, "g"]],
    },
    tension: {
      tit: "Nadia affirme…", sub: "« 12 V au lieu de 6 V, et on dépose plus »",
      L: [["même cuve, mêmes électrodes", "d"], ["on veut vérifier son idée", "d"]],
      R: [["6 V et 12 V, même *I*, même Δ*t*", "g"]],
    },
    duree: {
      tit: "La ligne à l’envers", sub: "la même relation, autre inconnue",
      L: [["*m* = *I*·Δ*t*·*M* / (*z*·*F*)", "g"], ["*z* : électrons par ion métallique", "s"]],
      R: [["Δ*t* = *z*·*m*·*F* / (*M*·*I*)", "g"]],
    },
    erreur: {
      tit: "La copie de Yassine", sub: "électrolyse d’une solution de sulfate de cuivre II",
      L: [[`*I* = ${fr(ERR.I, 2)} A, Δ*t* = ${ERR.min} min, *M*(Cu) = ${fr(M.Cu, 1)} g·mol^{−1}`, "s"], [`(1)  *Q* = ${fr(ERR.I, 2)} × ${ent(ERR.dt)} = ${ent(ERR.Q)} C`, "d"], [`(2)  *n*(e^{−}) = *Q*/*F* = ${sciF(ERR.ne, 2)} mol`, "d"], [`(3)  *n*(Cu) = *n*(e^{−}) = ${sciF(ERR.ne, 2)} mol`, "d"], [`(4)  *m* = *n*(Cu)·*M* = ${fr(ERR.mFaux, 2)} g`, "d"]],
      R: [["(3) : Cu^{2+} capte 2 e^{−} par atome", "g"]],
    },
    volume: {
      tit: "Le gaz à l’anode", sub: "la même cuve, le même courant",
      L: [["2 Cl^{−} ⇄ Cl_{2} + 2 e^{−}", "g"], [`*n*(e^{−}) = ${sciF(CUVE.ne, 3)} mol`, "d"], [`*V*_{m} = ${fr(CUVE.Vm, 1)} L·mol^{−1}`, "d"]],
      R: [[`*V*(Cl_{2}) ≈ ${fr(CUVE.VCl2, 2)} L`, "g"]],
    },
    ions: {
      tit: "Une cuve plus petite", sub: "chlorure d’étain II, même courant, même durée",
      L: [[`*V* = ${ent(CUVE.V * 1000)} mL`, "d"], [`[Sn^{2+}] = ${fr(CUVE.c, 3)} mol·L^{−1}`, "d"], [`pour ${fr(CUVE.mSn, 2)} g d’étain : ${sciF(CUVE.nSn, 1)} mol`, "d"]],
      R: [[`disponible : *C*·*V* = ${sciF(CUVE.nDispo, 1)} mol`, "g"], [`soit au plus ${fr(CUVE.mDispo, 2)} g`, "g"]],
    },
    tp: {
      tit: "Mesurer *F*", sub: "mesures construites pour la leçon",
      L: [[`cuivre : *I* = ${fr(TP.I, 2)} A, Δ*t* = ${TP.min} min`, "d"], [`dépôt : *m* = ${fr(TP.m, 3)} g`, "d"], [`*F* = *Q*/(2·*n*) ≈ ${sciF(TP.F, 1)} ${CMOL}`, "d"], ["on recommence avec de l’argent, sous 12 V", "s"]],
      R: [["*F* ne change pas", "g"]],
    },
    recharge: {
      tit: "Un accumulateur", sub: "il débite, puis on le recharge",
      L: [["il débite : oxydation à la borne −", "d"], ["on branche un chargeur", "d"]],
      R: [["à la borne − : réduction", "g"]],
    },
    s2022n: {
      tit: "Au bac : le chromage", sub: "sujet 2022, session normale (filière PC)",
      L: [["plaque en acier + électrode en graphite", "d"], ["solution de chlorure de chrome III", "d"], ["graphite : dégagement de dioxygène", "d"], ["plaque : dépôt de chrome", "d"], [`*I* = ${C22.I} A ;  1F = ${C22.F} C.mol^{−1}`, "d"], [`*M*(Cr) = ${C22.M} g.mol^{−1}`, "d"]],
      R: [["plaque : réduction, cathode", "g"], [`*m*(Cr) ≈ ${fr(C22.m, 1)} g`, "g"]],
    },
    s2022n2: {
      tit: "Au bac : le chromage", sub: "question 3",
      L: [["Cr^{3+} + 3 e^{−} ⇄ Cr", "g"], [`*I* = ${C22.I} A ;  Δ*t* = ${C22.h} h`, "d"], [`1F = ${C22.F} C.mol^{−1}`, "d"], [`*M*(Cr) = ${C22.M} g.mol^{−1}`, "d"]],
      R: [["*n*(Cr) = *I*·Δ*t* / (3*F*)", "g"], [`*m*(Cr) ≈ ${fr(C22.m, 1)} g`, "g"]],
    },
    s2022r: {
      tit: "Au bac : la dorure", sub: "sujet 2022, session de rattrapage (filière PC)",
      L: [["cathode :  Au^{3+} + 3 e^{−} ⇄ Au", "g"], ["anode :  2 Cl^{−} ⇄ Cl_{2} + 2 e^{−}", "g"], [`*I* = ${ent(R22.I * 1000)} mA ;  *m*(Au) = ${fr(R22.m, 3)} g`, "d"], [`*M*(Au) = ${R22.M} g.mol^{−1}`, "d"], ["1F = 9,65.10^{4} C.mol^{−1}", "d"]],
      R: [["2 Au^{3+} + 6 Cl^{−} → 2 Au + 3 Cl_{2}", "g"]],
    },
    s2022rd: {
      tit: "Au bac : la dorure", sub: "question 3",
      L: [["Au^{3+} + 3 e^{−} ⇄ Au", "g"], [`*I* = ${ent(R22.I * 1000)} mA ;  *m*(Au) = ${fr(R22.m, 3)} g`, "d"], [`*M*(Au) = ${R22.M} g.mol^{−1}`, "d"], ["1F = 9,65.10^{4} C.mol^{−1}", "d"]],
      R: [[`Δ*t* ≈ ${fr(R22.min, 0)} min`, "g"]],
    },
    s2011: {
      tit: "Au bac : l’argenture", sub: "sujet 2011, session normale (filière PC)",
      L: [[`pour obtenir *m*(Ag) : *n*(Ag) = ${sciF(N11.ne, 1)} mol`, "d"], ["(S_{1}) : *C*_{1} = 1,8.10^{−2} mol.L^{−1}", "d"], ["(S_{2}) : *C*_{2} = 3.10^{−2} mol.L^{−1}", "d"], [`chacune : *V* = ${fr(N11.V, 1)} L`, "d"]],
      R: [[`(S_{1}) : ${sciF(N11.n1, 1)} mol < ${sciF(N11.ne, 1)} mol`, "d"], [`(S_{2}) : ${sciF(N11.n2, 1)} mol > ${sciF(N11.ne, 1)} mol`, "g"]],
    },
    s2015: {
      tit: "Au bac : le sel", sub: "sujet 2015, session normale (filière PC)",
      L: [["solution concentrée de chlorure de sodium", "d"], ["anode :  2 Cl^{−} ⇄ Cl_{2} + 2 e^{−}", "d"], [`*I* = ${S15.I} A ;  Δ*t* = ${S15.min} min`, "d"], ["ℱ = 9,65.10^{4} C.mol^{−1}", "d"], [`*V*_{m} = ${fr(S15.Vm, 1)} L.mol^{−1}`, "d"]],
      R: [[`*V*(Cl_{2}) ≈ ${fr(S15.V, 2)} L`, "g"]],
    },
    s2018: {
      tit: "Au bac : le bromure de plomb", sub: "sujet 2018, session normale (filière PC)",
      L: [["couples : Pb^{2+}/Pb et Br_{2}/Br^{−}", "d"], ["Δ*t* = 3600 s", "d"], [`*m*(Pb) déposée = ${fr(P18.m, 2)} g`, "d"], [`*M*(Pb) = ${fr(P18.M, 1)} g.mol^{−1}`, "d"], ["F = 9,65.10^{4} C.mol^{−1}", "d"]],
      R: [[`*I* ≈ ${fr(P18.I, 1)} A`, "g"]],
    },
  };

  scene("bac", {
    p: { carte: "faraday", n: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      E("rect", { x: 50, y: 124, width: 900, height: 540, rx: 8, class: "nofill k-dim", "stroke-width": 2 }, g);
      const ST = { g: ["el-g s-ink", 500, "middle", 28, 66], d: ["el-l s-ink", 84, "start", 26, 54], s: ["el-s s-c", 84, "start", 25, 48] };
      this.c = {};
      Object.entries(CARTES).forEach(([cle, C]) => {
        const gg = E("g", {}, g), total = [...C.L, ...C.R].reduce((s, [, k]) => s + ST[k][4], 0) + 22, serre = Math.min(1, 512 / total);
        let y = 124 + (540 - total * serre) / 2 + 44;
        const pose = ([t, k], res) => { const [cls, x, anc, fs, h] = ST[k]; const e = lab(gg, x, y, t, res && k === "g" ? "el-g s-a" : cls, anc, fs); y += h * serre; return e; };
        C.L.forEach((l) => pose(l, false)); y += 22;
        this.c[cle] = { gg, R: C.R.map((l) => pose(l, true)) };
      });
    },
    render() {
      const C = CARTES[this.p.carte] || CARTES.faraday;
      this.ti.set(C.tit, C.sub);
      Object.entries(this.c).forEach(([k, o]) => {
        const on = CARTES[k] === C;
        show(o.gg, on ? 1 : 0);
        o.R.forEach((e, i) => show(e, on ? clamp(this.p.n - i, 0, 1) : 0));
      });
    },
  });

  /* ---------- l’axe du quotient de la pile zinc-cuivre : d’une graduation à l’autre, × 10^8 ---------- */
  const AX0 = 96, AX1 = 904, AY = 400, LO = -4, HI = 40;
  scene("echelle", {
    p: { lg: 16, kv: 1, qv: 1, depart: 0, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      lab(g, 500, 200, "Q_{r} = [Zn^{2+}] / [Cu^{2+}]", "el-g s-ink", "middle", 30);
      E("line", { x1: AX0, y1: AY, x2: AX1 + 18, y2: AY, class: "k-ink", "stroke-width": 3, "marker-end": "url(#arw)" }, g);
      const X = (l) => AX0 + ((l - LO) / (HI - LO)) * (AX1 - AX0);
      this.X = X;
      for (let v = 0; v <= HI; v += 8) {
        E("line", { x1: X(v), x2: X(v), y1: AY - 8, y2: AY + 8, class: "k-ink", "stroke-width": 2.5 }, g);
        lab(g, X(v), AY + 46, v ? `10^{${v}}` : "1", "el-s s-c", "middle", 25);
      }
      const kx = X(Math.log10(5e36));
      this.kG = E("g", {}, g);
      E("line", { x1: kx, y1: AY - 20, x2: kx, y2: AY + 62, class: "k-ink", "stroke-width": 3, "stroke-dasharray": "6 5" }, this.kG);
      lab(this.kG, Math.min(kx, 830), AY + 104, "*K* = 5·10^{36}", "el-g s-ink", "middle", 28);
      this.dep = E("g", {}, g);
      this.depC = E("circle", { cx: X(16), cy: AY, r: 10, class: "s-bg k-a", "stroke-width": 3 }, this.dep);
      lab(this.dep, X(16), AY - 76, "départ", "el-s s-c", "middle", 25);
      this.cG = E("g", {}, g);
      this.cC = E("circle", { cy: AY, r: 13, class: "s-a" }, this.cG);
      this.cT = lab(this.cG, 0, AY - 36, "*Q*_{r}", "el-g s-a", "middle", 30);
    },
    render() {
      const p = this.p;
      this.ti.set(p.tit, p.sub);
      show(this.kG, p.kv);
      const x = this.X(clamp(p.lg, LO, HI));
      this.cC.setAttribute("cx", x.toFixed(1)); this.cT.setAttribute("x", x.toFixed(1));
      show(this.cG, p.qv); show(this.dep, p.depart);
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      const I = [
        ["Le générateur choisit le sens.", "La réaction repart à l’envers : elle est forcée."],
        ["*Q*_{r} s’éloigne de *K*.", "L’énergie électrique vient du générateur."],
        ["Anode : oxydation, à la borne +.", "Cathode : réduction, à la borne −."],
        ["Électrons dans les fils, ions dans la solution.", "Un dépôt ou un gaz suffit pour nommer."],
        ["Autant d’électrons cédés que captés.", "⇄ aux électrodes, → au bilan."],
        ["*I*·Δ*t* = *n*(e^{−})·*F*", "La charge choisit la quantité, pas la tension."],
        ["Encore faut-il assez d’ions.", "Sinon le dépôt s’arrête avant."],
      ];
      this.items = I.map((l, i) => {
        const gg = E("g", {}, g), y = 126 + i * 76;
        lab(gg, 70, y + 14, String(i + 1), "el-g s-ink", "start", 28);
        lab(gg, 118, y, l[0], "el-l s-ink", "start", 26);
        lab(gg, 118, y + 34, l[1], "el-s s-c", "start", 25);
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
