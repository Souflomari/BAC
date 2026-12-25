/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les ondes mécaniques progressives », deuxième partie : `courbe`, adaptée de la scène du même nom de la
 * leçon sur le circuit RLC (un écran à divisions, un coin d'étalonnage, une double flèche, une lecture). Quatre jeux.
 *
 * `courbe`, paramètres communs : jeu, tit, sub (le titre et le sous-titre de l'étape).
 *   jeu 'transl'  une bosse f(t) et sa translatée g(t) = f(t − 2), axes gradués ; tr 0 → 1 : la translatée paraît et glisse
 *   jeu 'oscillo' un banc (l'émetteur E, deux micros M1 et M2) et un oscilloscope à deux voies A et B, écran de 10 × 8
 *        place    0 → 1 : les micros se posent, alignés avec E, du même côté ; sal : 0 → 1 les deux salves paraissent
 *        rep      0 → 1 la double flèche entre les deux débuts ; cote : 0 → 1 la distance d entre les micros
 *   jeu 'bac22n'  la figure 2 du sujet 2022 N : (a) au 2ᵉ trait vertical, (b) cinq colonnes plus loin, une ligne plus bas ;
 *        etal     0 → 1 la double flèche « 0,5 ms » d'une division (un étalonnage)
 *   jeu 'bac24r'  les figures 1 et 2 du sujet 2024 R : M1, l'émetteur, M2 ; l'écran, (A) au bord gauche, (B) 4 divisions plus loin
 *        fig1, fig2 0/1 ; rep : 0 → 1 la double flèche entre les deux débuts
 *   jeu 'bac18n'  la figure 1 du sujet 2018 N : la cuve, l'air au-dessus, le pétrole dessous, E1 et R1, E2 et R2, la distance L
 *        rep      0 → 1 : les deux trajets et leur durée (après la réponse seulement)
 * Couleurs : des classes seulement. Le trait d'accent est réservé à ce que l'étape cherche.
 */
import { fr, SAV, fSav, gSav, BANC, S22, S24 } from "./ondes-progressives-outils";

export const DEFB = { jeu: "transl", tit: "", sub: "", tr: 0, place: 0, sal: 0, rep: 0, cote: 0, etal: 0, fig1: 0, fig2: 0 };

export function scenesB(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, line, setL, setT, pathD, dbl } = O;

/** un écran à divisions : cols × rows, origine (x0, y0), côté d'une division (cw, ch) */
function ecran(parent, x0, y0, cw, ch, cols = 10, rows = 8) {
  const g = E("g", {}, parent);
  E("rect", { x: x0, y: y0, width: cw * cols, height: ch * rows, class: "s-bg k-ink", "stroke-width": 4 }, g);
  for (let c = 1; c < cols; c++) line(g, x0 + c * cw, y0, x0 + c * cw, y0 + rows * ch, "k-line", 1.5);
  for (let r = 1; r < rows; r++) line(g, x0, y0 + r * ch, x0 + cols * cw, y0 + r * ch, "k-line", 1.5);
  return { g, X: (c) => x0 + c * cw, Y: (r) => y0 + r * ch, cw, ch };
}
/** une salve : un son très bref, trois oscillations sous une enveloppe, large d'une division */
function salveD(x, y, w, amp) {
  const pts = [];
  for (let k = 0; k <= 60; k++) { const u = k / 60; pts.push([x + u * w, y - amp * Math.sin(2 * Math.PI * 3 * u) * Math.sin(Math.PI * u)]); }
  return pathD(pts);
}

scene("courbe", {
  p: { ...DEFB },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- la translatée ----- */
    const T = (this.gT = E("g", {}, g));
    this.tX0 = 140; this.tPX = 90; this.tY0 = 500; this.tPY = 105;
    const TX = (t) => this.tX0 + t * this.tPX, TY = (y) => this.tY0 - y * this.tPY;
    line(T, TX(0), TY(0), TX(8) + 14, TY(0), "k-dim", 2.5); line(T, TX(0), TY(0), TX(0), TY(SAV.h) - 40, "k-dim", 2.5);
    for (let t = 0; t <= 8; t++) { line(T, TX(t), TY(0), TX(t), TY(0) + 8, "k-dim", 2.5); lab(T, TX(t), TY(0) + 36, String(t), "t-sous s-c", "middle", 22); }
    for (let y = 1; y <= SAV.h; y++) { line(T, TX(0) - 8, TY(y), TX(0), TY(y), "k-dim", 2.5); lab(T, TX(0) - 14, TY(y) + 8, String(y), "t-sous s-c", "end", 22); }
    lab(T, TX(8) + 24, TY(0) + 36, "*t*", "op-l s-c", "start", 26);
    this.tF = E("path", { class: "k-ink nofill", "stroke-width": 5.5, "stroke-linejoin": "round" }, T);
    this.tG = E("path", { class: "k-a nofill", "stroke-width": 5.5, "stroke-linejoin": "round" }, T);
    this.tFL = lab(T, TX((SAV.t1 + SAV.t2) / 2), TY(SAV.h) - 22, "*f*", "op-g s-ink", "middle", 32);
    this.tGL = lab(T, 0, TY(SAV.h) - 22, "*g*", "op-g s-a", "middle", 32);
    this.tA = dbl(T, "+ 2", "k-a");
    this.TX = TX; this.TY = TY;

    /* ----- le banc et l'oscilloscope ----- */
    const O2 = (this.gO = E("g", {}, g));
    this.oS = ecran(O2, 200, 110, 60, 40);
    this.oYA = this.oS.Y(2); this.oYB = this.oS.Y(6);
    line(O2, 200, this.oYA, 800, this.oYA, "k-dim", 3); line(O2, 200, this.oYB, 800, this.oYB, "k-dim", 3);
    lab(O2, 176, this.oYA + 10, "A", "op-g s-ink", "end", 30); lab(O2, 176, this.oYB + 10, "B", "op-g s-ink", "end", 30);
    this.oSA = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, O2);
    this.oSB = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, O2);
    this.oSA.setAttribute("d", salveD(this.oS.X(1), this.oYA, 60, 26)); this.oSB.setAttribute("d", salveD(this.oS.X(7), this.oYB, 60, 26));
    this.oRep = dbl(O2, "", "k-a");
    this.oG1 = line(O2, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" }); this.oG2 = line(O2, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" });
    this.oRail = line(O2, 100, 545, 900, 545, "k-ink", 6);
    E("rect", { x: 135, y: 500, width: 56, height: 45, class: "s-ink" }, O2);
    lab(O2, 163, 590, "E", "op-g s-ink", "middle", 30);
    this.oM = [0, 1].map((i) => {
      const gg = E("g", {}, O2);
      E("circle", { r: 19, class: "s-bg k-ink", "stroke-width": 5 }, gg);
      E("circle", { r: 7, class: "s-ink" }, gg);
      return { g: gg, l: lab(O2, 0, 0, `M_{${i + 1}}`, "op-g s-ink", "middle", 30), v: lab(O2, 0, 0, i ? "voie B" : "voie A", "op-s s-c", "middle", 22) };
    });
    this.oD = dbl(O2, "", "k-ink");
    this.oDg1 = line(O2, 0, 0, 0, 0, "k-dim", 2.5, { "stroke-dasharray": "3 8" }); this.oDg2 = line(O2, 0, 0, 0, 0, "k-dim", 2.5, { "stroke-dasharray": "3 8" });

    /* ----- la figure 2 de 2022 N ----- */
    const B1 = (this.gB1 = E("g", {}, g));
    this.b1S = ecran(B1, 200, 130, 60, 40);
    /* la figure du sujet : deux petits rectangles pleins d'une division de large, (a) sur le 2ᵉ trait vertical et le 2ᵉ trait
       horizontal, (b) sur le 7ᵉ trait vertical et le 3ᵉ trait horizontal, leur nom à côté
       (dessous, au téléphone, il couvrait le rectangle) */
    const rA = [this.b1S.X(S22.a), this.b1S.Y(1)], rB = [this.b1S.X(S22.b), this.b1S.Y(2)];
    for (const [r, nom] of [[rA, "(a)"], [rB, "(b)"]]) {
      E("rect", { x: r[0], y: r[1], width: 60, height: 22, class: "s-ink" }, B1);
      lab(B1, r[0] + 70, r[1] + 22, nom, "op-g s-ink", "start", 30);
    }
    this.b1E = dbl(B1, `${fr(S22.div * 1000, 1)} ms`, "k-ink", "haut");
    this.b1E.set(this.b1S.X(8), this.b1S.X(9), this.b1S.Y(6.3), null);   // l'étalonnage : en bas à droite, une division

    /* ----- les figures 1 et 2 de 2024 R ----- */
    const B2 = (this.gB2 = E("g", {}, g));
    const F1 = (this.b2F1 = E("g", {}, B2));
    lab(F1, 60, 116, "Figure 1", "op-s s-c", "start", 22);
    lab(F1, 940, 116, "schéma non à l’échelle", "op-s s-c", "end", 22);
    line(F1, 200, 190, 800, 190, "k-ink", 5);
    this.b2X = { m1: 200, e: 380, m2: 800 };
    E("circle", { cx: 200, cy: 190, r: 15, class: "s-bg k-ink", "stroke-width": 5 }, F1); lab(F1, 200, 166, "M_{1}", "op-g s-ink", "middle", 30);
    E("rect", { x: 380 - 22, y: 190 - 18, width: 44, height: 36, class: "s-ink" }, F1); lab(F1, 380, 160, "émetteur", "op-l s-ink", "middle", 26);
    E("circle", { cx: 800, cy: 190, r: 15, class: "s-bg k-ink", "stroke-width": 5 }, F1); lab(F1, 800, 166, "M_{2}", "op-g s-ink", "middle", 30);
    const dl = dbl(F1, "ℓ", "k-ink"); dl.set(200, 380, 232, null);
    const dd = dbl(F1, "*d*", "k-ink"); dd.set(200, 800, 276, null);
    const F2 = (this.b2F2 = E("g", {}, B2));
    lab(F2, 60, 316, "Figure 2", "op-s s-c", "start", 22);
    this.b2S = ecran(F2, 200, 330, 60, 35);
    const yA2 = this.b2S.Y(2.5), yB2 = this.b2S.Y(4.5);
    lab(F2, 176, yA2 + 10, "A", "op-g s-ink", "end", 30); lab(F2, 176, yB2 + 10, "B", "op-g s-ink", "end", 30);
    line(F2, 200, yA2, 800, yA2, "k-dim", 3); line(F2, 200, yB2, 800, yB2, "k-dim", 3);
    E("path", { d: salveD(this.b2S.X(0), yA2, 60, 16), class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, F2);
    E("path", { d: salveD(this.b2S.X(S24.n), yB2, 60, 16), class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, F2);
    const ed = dbl(F2, "div", "k-ink", "droite"); ed.set(200, 260, 632, null);
    this.b2Rep = dbl(F2, `${S24.n} divisions`, "k-a", "droite");
    /* ----- la figure 1 de 2018 N ----- */
    const B3 = (this.gB3 = E("g", {}, g));
    E("rect", { x: 180, y: 330, width: 640, height: 170, class: "f-c" }, B3);
    E("path", { d: "M180 150V500H820V150", class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, B3);
    line(B3, 180, 330, 820, 330, "k-dim", 2.5);
    lab(B3, 500, 176, "air", "op-l s-ink", "middle", 26); lab(B3, 500, 482, "pétrole", "op-l s-ink", "middle", 26);
    [[268, "1"], [410, "2"]].forEach(([y, n]) => {
      E("rect", { x: 182, y: y - 34, width: 26, height: 68, class: "s-bg k-ink", "stroke-width": 3 }, B3); E("rect", { x: 208, y: y - 14, width: 14, height: 28, class: "s-bg k-ink", "stroke-width": 3 }, B3);
      E("rect", { x: 792, y: y - 34, width: 26, height: 68, class: "s-bg k-ink", "stroke-width": 3 }, B3); E("rect", { x: 778, y: y - 14, width: 14, height: 28, class: "s-bg k-ink", "stroke-width": 3 }, B3);
      lab(B3, 160, y + 10, `E_{${n}}`, "op-g s-ink", "end", 30); lab(B3, 840, y + 10, `R_{${n}}`, "op-g s-ink", "start", 30);
    });
    dbl(B3, "*L*", "k-ink").set(222, 778, 586, null);
    this.b3T = [[268, "*L*/*V*_{air}"], [410, "*L*/*V*_{p}"]].map(([y, t]) => { const d = E("g", {}, B3); line(d, 234, y, 762, y, "k-a", 3.5, { "marker-end": "url(#oparwA)" }); lab(d, 500, y - 14, `durée ${t}`, "op-l s-a", "middle", 26); return d; });
    this.b2G1 = line(F2, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" }); this.b2G2 = line(F2, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" });
  },
  render() {
    const p = this.p, jeu = p.jeu;
    this.ti.set(p.tit, p.sub);
    show(this.gT, jeu === "transl" ? 1 : 0); show(this.gO, jeu === "oscillo" ? 1 : 0);
    show(this.gB1, jeu === "bac22n" ? 1 : 0); show(this.gB2, jeu === "bac24r" ? 1 : 0); show(this.gB3, jeu === "bac18n" ? 1 : 0);
    if (jeu === "transl") {
      const TX = this.TX, TY = this.TY, mk = (fn) => { const a = []; for (let k = 0; k <= 160; k++) { const t = k * 0.05; a.push([TX(t), TY(fn(t))]); } return pathD(a); };
      this.tF.setAttribute("d", mk(fSav));
      const s = SAV.a * p.tr;
      this.tG.setAttribute("d", mk((t) => fSav(t - s)));
      setT(this.tGL, TX((SAV.t1 + SAV.t2) / 2 + s), this.TY(SAV.h) - 22);
      show(this.tG, p.tr > 0.01 ? 1 : 0); show(this.tGL, p.tr > 0.01 ? 1 : 0);
      this.tA.set(TX((SAV.t1 + SAV.t2) / 2), TX((SAV.t1 + SAV.t2) / 2 + s), TY(SAV.h) - 78, `+ ${SAV.a}`);
      show(this.tA.g, p.tr > 0.01 ? 1 : 0);
    } else if (jeu === "oscillo") {
      const k = clamp(p.place, 0, 1), L = (a, b) => a + (b - a) * k;
      const YM = 520;   // posés sur le rail (dessus à 542 ; le micro, rayon 19 et trait 5, finit à 541,5) : ils glissent sur lui sans jamais le traverser
      const m1 = { x: L(330, 500), y: YM }, m2 = { x: L(470, 780), y: YM };
      [m1, m2].forEach((m, i) => {
        this.oM[i].g.setAttribute("transform", `translate(${m.x.toFixed(1)} ${m.y.toFixed(1)})`);
        setT(this.oM[i].l, m.x, m.y - 34); setT(this.oM[i].v, m.x, m.y + 48); show(this.oM[i].v, k);
        show(this.oM[i].g, Math.min(1, k * 5)); show(this.oM[i].l, Math.min(1, k * 5));   // avant la réponse, aucun micro n’est posé : le dessin ne choisit pas la disposition
      });
      show(this.oSA, p.sal); show(this.oSB, p.sal);
      const xa = this.oS.X(1), xb = this.oS.X(7), yy = this.oS.Y(4);
      setL(this.oG1, xa, this.oYA, xa, yy); setL(this.oG2, xb, this.oYB, xb, yy);
      this.oRep.set(xa, xb, yy, `${xb > xa ? (xb - xa) / this.oS.cw : 0} divisions`);
      show(this.oRep.g, p.rep); show(this.oG1, p.rep); show(this.oG2, p.rep);
      this.oD.set(m1.x, m2.x, 626, `*d* = ${fr(BANC.d, 2)} m`); show(this.oD.g, p.cote);
      setL(this.oDg1, m1.x, m1.y + 60, m1.x, 626); setL(this.oDg2, m2.x, m2.y + 60, m2.x, 626); show(this.oDg1, p.cote); show(this.oDg2, p.cote);
    } else if (jeu === "bac22n") {
      show(this.b1E.g, p.etal);
    } else if (jeu === "bac18n") {
      this.b3T.forEach((d) => show(d, p.rep));
    } else if (jeu === "bac24r") {
      show(this.b2F1, p.fig1); show(this.b2F2, p.fig2);
      const xa = this.b2S.X(0), xb = this.b2S.X(S24.n), yy = this.b2S.Y(3.5);
      setL(this.b2G1, xa, this.b2S.Y(2.5), xa, yy); setL(this.b2G2, xb, this.b2S.Y(4.5), xb, yy);
      this.b2Rep.set(xa, xb, yy, null);
      show(this.b2Rep.g, p.rep); show(this.b2G1, p.rep); show(this.b2G2, p.rep);
    }
  },
});
}
