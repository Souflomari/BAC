/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les piles » (V3), deuxième partie, copiées et adaptées d’evolution-spontanee :
 *   - `bac` : une carte de données (équations, relevés, sujets cités) ; `n` fait paraître les lignes de résultat ;
 *   - `end` : les sept idées retenues.
 * Une carte : { tit, sub, L: [lignes données], R: [lignes qui paraissent après la réponse] }. Une ligne : [texte, genre] ;
 * genre 'g' (grande, centrée), 'd' (donnée), 's' (note grise), 'q' (question).
 */
import { F, PILE, HEURE, USURE, B24, B21, B17, B12, fr, ent, sciF } from "./piles-outils";

export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;
  const mL = (v) => fr(v * 1000, 0), mA = (i) => fr(i * 1000, 0);
  const CMOL = "C·mol^{−1}", MOLL = "mol·L^{−1}";

  const CARTES = {
    demi: {
      tit: "Un ion devient un atome", sub: "couple Ni^{2+}/Ni",
      L: [["Ni^{2+} : l’ion, dans la solution", "d"], ["Ni : l’atome, dans la lame", "d"]],
      R: [["Ni^{2+} + 2 e^{−} ⇄ Ni", "g"]],
    },
    agcu: {
      tit: "La pile cuivre-argent", sub: "une demi-équation à chaque borne",
      L: [["borne − :  Cu ⇄ Cu^{2+} + 2 e^{−}", "d"], ["borne + :  Ag^{+} + e^{−} ⇄ Ag", "d"]],
      R: [["borne +, deux fois :  2 Ag^{+} + 2 e^{−} ⇄ 2 Ag", "d"], ["Cu + 2 Ag^{+} → Cu^{2+} + 2 Ag", "g"]],
    },
    fecu: {
      tit: "Un schéma à lire", sub: "borne − à gauche, borne + à droite",
      L: [["⊖  Fe / Fe^{2+} // Cu^{2+} / Cu  ⊕", "g"]],
      R: [["Fe ⇄ Fe^{2+} + 2 e^{−} : la lame de fer maigrit", "d"], ["Cu^{2+} + 2 e^{−} ⇄ Cu : celle de cuivre s’épaissit", "d"]],
    },
    compte: {
      tit: "Compter les électrons", sub: "la pile zinc-cuivre débite",
      L: [[`*I* = ${mA(PILE.I)} mA`, "d"], ["Δ*t* = 1 h", "d"], [`*F* = ${sciF(F, 2)} ${CMOL}`, "d"], ["*F* : la charge d’une mole d’électrons", "s"]],
      R: [[`*Q* = ${ent(HEURE.Q)} C`, "d"], [`*n*(e^{−}) ≈ ${sciF(HEURE.ne, 3)} mol`, "g"]],
    },
    matiere: {
      tit: "Des électrons aux atomes", sub: "en 1 h de fonctionnement",
      L: [["Zn ⇄ Zn^{2+} + 2 e^{−}", "g"], [`*n*(e^{−}) ≈ ${sciF(HEURE.ne, 3)} mol`, "d"]],
      R: [[`*n*(Zn) = *n*(e^{−}) / 2 ≈ ${sciF(HEURE.nZn, 2)} mol`, "g"]],
    },
    cr: {
      tit: "La pile chrome-cuivre", sub: "un avancement *x*",
      L: [["2 Cr + 3 Cu^{2+} → 2 Cr^{3+} + 3 Cu", "g"]],
      R: [["2 Cr ⇄ 2 Cr^{3+} + 6 e^{−}", "d"], ["6 e^{−} + 3 Cu^{2+} ⇄ 3 Cu", "d"], ["*Q* = 6·*x*·*F*", "g"]],
    },
    duree: {
      tit: "Jusqu’à l’épuisement", sub: "la pile zinc-cuivre de la leçon",
      L: [[`lame de zinc : ${sciF(USURE.nZn)} mol`, "d"], [`ions Cu^{2+} : ${sciF(USURE.nCu)} mol`, "d"], [`*I* = ${mA(PILE.I)} mA, supposée constante`, "d"], [`*F* = ${sciF(F, 2)} ${CMOL}`, "d"]],
      R: [[`*Q*_{max} = ${ent(USURE.Q)} C`, "d"], [`Δ*t*_{max} ≈ ${fr(USURE.h, 1)} h`, "g"]],
    },
    s2024: {
      tit: "Au bac : la pile fer-zinc", sub: "sujet 2024, rattrapage (filière PC)",
      L: [["borne COM : reliée à l’électrode de zinc", "d"], [`affichage : *I* = ${mA(B24.I)} mA (positif)`, "d"], [`Δ*t* = ${B24.dt / 60} min`, "d"], [`*M*(Fe) = ${B24.M} g.mol^{−1}`, "d"], ["1F = 9,65.10^{4} C.mol^{−1}", "d"]],
      R: [["⊖  Zn / Zn^{2+} // Fe^{2+} / Fe  ⊕", "g"], [`Δ*m* ≈ ${sciF(B24.dm)} g`, "g"]],
    },
    s2021: {
      tit: "Au bac : la pile nickel-argent", sub: "sujet 2021, rattrapage (filière PC)",
      L: [["⊖  Ni/Ni^{2+}//Ag^{+}/Ag  ⊕", "g"], [`chaque solution : *V* = ${mL(B21.V)} mL`, "d"], [`[Ni^{2+}]_{0} = ${fr(B21.c0, 1)} mol.L^{−1}`, "d"], [`nickel immergé : *m* = ${fr(B21.m, 3)} g`, "d"], [`*I* = ${mA(B21.I)} mA ;  *M*(Ni) = ${fr(B21.M, 1)} g.mol^{−1}`, "d"], [`1F = ${B21.F} C.mol^{−1}`, "d"]],
      R: [["Ni + 2 Ag^{+} → Ni^{2+} + 2 Ag", "g"], [`Δ*t* ≈ ${fr(B21.h, 1)} h`, "g"], [`[Ni^{2+}] ≈ ${fr(B21.c, 2)} mol·L^{−1}`, "g"]],
    },
    s2017: {
      tit: "Au bac : la pile aluminium-cuivre", sub: "sujet 2017, normale (filière PC)",
      L: [["3 Cu^{2+} + 2 Al → 3 Cu + 2 Al^{3+}", "g"], [`solution d’ions Cu^{2+} : *V* = ${mL(B17.V)} mL`, "d"], ["[Cu^{2+}]_{i} = 6,5.10^{−1} mol.L^{−1}", "d"], ["1F = 9,65.10^{4} C.mol^{−1}", "d"]],
      R: [[`*q* ≈ ${sciF(B17.q)} C`, "g"]],
    },
    s2012: {
      tit: "Au bac : la pile cuivre-zinc", sub: "sujet 2012, normale (filière PC)",
      L: [["Zn + Cu^{2+} ⇄ Zn^{2+} + Cu", "g"], [`chaque solution : *V* = ${mL(B12.V)} mL`, "d"], ["[Cu^{2+}]_{i} = [Zn^{2+}]_{i} = 10^{−2} mol.L^{−1}", "d"], ["*K* = 5.10^{36}", "d"], ["ℱ = 9,65.10^{4} C.mol^{−1}", "d"]],
      R: [["Δ*t*_{max} = 2·[Cu^{2+}]_{i}·*V*·ℱ / *I*", "g"], [`Δ*t*_{max} ≈ ${sciF(B12.dt)} s`, "g"]],
    },
  };

  scene("bac", {
    p: { carte: "demi", n: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      E("rect", { x: 50, y: 116, width: 900, height: 520, rx: 8, class: "nofill k-dim", "stroke-width": 2 }, g);
      const ST = { g: ["pi-g s-ink", 500, "middle", 28, 62], d: ["pi-l s-ink", 84, "start", 25, 50], s: ["pi-s s-c", 84, "start", 24, 46] };
      this.c = {};
      Object.entries(CARTES).forEach(([cle, C]) => {
        const gg = E("g", {}, g), total = [...C.L, ...C.R].reduce((s, [, k]) => s + ST[k][4], 0) + 22, serre = Math.min(1, 492 / total);
        let y = 116 + (520 - total * serre) / 2 + 40;
        const pose = ([t, k], res) => { const [cls, x, anc, fs, h] = ST[k]; const e = lab(gg, x, y, t, res && k === "g" ? "pi-g s-a" : cls, anc, fs); y += h * serre; return e; };
        C.L.forEach((l) => pose(l, false)); y += 22;
        this.c[cle] = { gg, R: C.R.map((l) => pose(l, true)) };
      });
    },
    render() {
      const C = CARTES[this.p.carte] || CARTES.demi;
      this.ti.set(C.tit, C.sub);
      Object.entries(this.c).forEach(([k, o]) => {
        const on = CARTES[k] === C;
        show(o.gg, on ? 1 : 0);
        o.R.forEach((e, i) => show(e, on ? clamp(this.p.n - i, 0, 1) : 0));
      });
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      const I = [
        ["Électrons dans le fil, ions dans les solutions et le pont.", "Sans pont salin, pas de courant."],
        ["*Q*_{r,i} < *K* : la réaction donne le sens des électrons.", "Le courant *I* va en sens inverse."],
        ["Borne − : oxydation, anode. Borne + : réduction, cathode.", "C’est la réaction qui décide, pas le métal."],
        ["Une seule mesure suffit pour tout retrouver.", "Un signe, une masse, un sens : le reste suit."],
        ["Autant d’électrons cédés que captés.", "Double flèche aux électrodes, flèche simple au bilan."],
        ["*Q* = *I*·Δ*t* = *n*(e^{−})·*F*", "Des électrons aux moles, des moles à la masse."],
        ["La pile s’use : *Q*_{r} monte vers *K*.", "Le premier réactif épuisé fixe la durée."],
      ];
      this.items = I.map((l, i) => {
        const gg = E("g", {}, g), y = 128 + i * 82;
        lab(gg, 56, y + 14, String(i + 1), "pi-g s-ink", "start", 28);
        lab(gg, 104, y, l[0], "pi-l s-ink", "start", 25);
        lab(gg, 104, y + 34, l[1], "pi-s s-c", "start", 24);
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
