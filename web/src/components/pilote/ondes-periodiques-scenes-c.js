/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les ondes mécaniques progressives périodiques », troisième partie : `courbe` (adaptée de la leçon précédente :
 * quatre jeux), `quiz` et `end` (copiées de la leçon sur le circuit RLC : seul le contenu change).
 *
 * `courbe`, paramètres communs : jeu, tit, sub (le titre et le sous-titre de l'étape).
 *   jeu 'trois'   trois films y_S(t) de la main : (a) la bosse répétée, (b) une sinusoïde, (c) trois bosses inégales ;
 *        ok       0 → 1 : (a) et (b) cerclées
 *   jeu 'bac22r'  le film y_M(t) de 2022 R : cadre 0-50 ms, traits tous les 5 ms, chiffres 10, 25, 35, 45 ; y de −7 à +7 mm ;
 *        rep      0 → 1 : la double flèche d'un maximum au suivant, « T = 20 ms » ; tau 0/1 : la double flèche de 0 à 10 ms
 *   jeu 'bac19n'  la figure de 2019 N : la coupe de la surface de l'eau à t₁, de S au front M, la cote entre deux crêtes ;
 *        rep      0 → 1 : la longueur d’onde nommée entre les deux crêtes (après la réponse seulement)
 *   jeu 'profil'  trois profils d'amplitude selon l'angle, pour les fentes de 5, 10 et 20 mm à λ = 8,5 mm, dans un ordre mêlé ;
 *        noms     0 → 1 : la fente écrite sous chaque profil
 * Couleurs : des classes seulement. Le trait d'accent est réservé à ce que l'étape cherche.
 */
import { fr, T1, H, ysGeste, enveloppe, DOC, S19, S22 } from "./ondes-periodiques-outils";

export const DEFC = { ok: 0, rep: 0, tau: 0, noms: 0 };

export function scenesC(ctx, O, QUIZ, FIN) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, line, setL, setT, pathD, dbl } = O;

scene("courbe", {
  p: { jeu: "trois", tit: "", sub: "", ...DEFC },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- trois films y_S(t) ----- */
    const T3 = (this.gT = E("g", {}, g));
    const X0 = 150, PX = 480, KF = 1800;                    // t en s, y en m
    this.tRows = [["(a)", "train", 230], ["(b)", "sinus", 390], ["(c)", "irreg", 550]];
    this.tCer = [];
    this.tRows.forEach(([nom, geste, yc], i) => {
      line(T3, X0, yc, X0 + 1.5 * PX + 12, yc, "k-dim", 2.5);
      line(T3, X0, yc - H * KF - 20, X0, yc + H * KF * (geste === "sinus" ? 1 : 0) + 20, "k-dim", 2.5);
      lab(T3, X0 - 22, yc + 10, nom, "op-g s-ink", "end", 30);
      const a = []; for (let k = 0; k <= 300; k++) { const t = k * 0.005; a.push([X0 + t * PX, yc - ysGeste(geste, t, T1) * KF]); }
      E("path", { d: pathD(a), class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, T3);
      for (let k = 0; k <= 15; k++) line(T3, X0 + (k / 10) * PX, yc, X0 + (k / 10) * PX, yc + (k % 2 ? 6 : 10), "k-dim", 2.5);
      this.tCer.push(E("rect", { x: 40, y: yc - 80, width: 920, height: 150, rx: 18, class: "k-a nofill", "stroke-width": 4 }, T3));
    });
    for (let k = 0; k <= 15; k += 2) lab(T3, X0 + (k / 10) * PX, 596, k === 0 ? "0" : fr(k / 10, 1), "t-sous s-c", "middle", 22);
    lab(T3, X0 + 1.5 * PX + 22, 596, "*t* (s)", "op-s s-c", "start", 22);

    /* ----- le film de 2022 R ----- */
    const B = (this.gB = E("g", {}, g));
    this.bX0 = 110; this.bW = 820; this.bY0 = 150; this.bH = 420;
    const bx = (ms) => this.bX0 + (ms / S22.tmax) * this.bW, by = (mm) => this.bY0 + this.bH / 2 - (mm / 7) * (this.bH / 2);
    this.bx = bx; this.by = by;
    E("rect", { x: this.bX0, y: this.bY0, width: this.bW, height: this.bH, class: "s-bg k-ink", "stroke-width": 4 }, B);
    for (let ms = 5; ms < S22.tmax; ms += 5) line(B, bx(ms), this.bY0, bx(ms), this.bY0 + this.bH, "k-line", 1.5);
    [-6, -3, 0, 3, 6].forEach((mm) => line(B, this.bX0, by(mm), this.bX0 + this.bW, by(mm), mm === 0 ? "k-dim" : "k-line", mm === 0 ? 2.5 : 1.5));
    [S22.T0, S22.max1 + S22.T / 2, S22.max2, S22.max2 + S22.T / 2].forEach((ms) => lab(B, bx(ms), this.bY0 + this.bH + 34, String(ms), "t-sous s-ink", "middle", 22));
    [[6, "6"], [3, "3"], [0, "0"], [-3, "−3"], [-6, "−6"]].forEach(([mm, s]) => lab(B, this.bX0 - 12, by(mm) + 8, s, "t-sous s-ink", "end", 22));
    lab(B, 996, this.bY0 + this.bH + 34, "*t* (ms)", "op-s s-c", "end", 22);
    lab(B, this.bX0 + 14, this.bY0 + 30, "*y*_{M} (mm)", "op-s s-c", "start", 22);
    const m = []; for (let k = 0; k <= 400; k++) { const ms = (k * S22.tmax) / 400; m.push([bx(ms), by(ms <= S22.T0 ? 0 : S22.amp * Math.sin((2 * Math.PI * (ms - S22.T0)) / S22.T))]); }
    E("path", { d: pathD(m), class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, B);
    this.bRep = dbl(B, `*T* = ${fr(S22.T, 0)} ms`, "k-a", "bas");
    this.bG = [line(B, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" }), line(B, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" })];
    this.bTau = dbl(B, `*τ* = ${fr(S22.tau, 0)} ms`, "k-a");
    this.bTg = line(B, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" });

    /* ----- la coupe de 2019 N ----- */
    const C = (this.gC = E("g", {}, g));
    const cS = 130, cL = 280, cY = 340, cA = 65, cM = cS + S19.n * cL, cF = 930;   // px : S, une longueur d'onde, la surface au repos, l'amplitude, M, la fin du bassin
    [70, 100, 130].forEach((d) => line(C, cS, cY + d, cF, cY + d, "k-line", 2.5, { "stroke-dasharray": "14 9" }));
    [0.25, 1.25].forEach((k) => line(C, cS + k * cL, 170, cS + k * cL, cY + 60, "k-dim", 2.5, { "stroke-dasharray": "3 8" }));
    dbl(C, `${fr(S19.cote * 100, 1)} cm`, "k-ink").set(cS + 0.25 * cL, cS + 1.25 * cL, 190, null);
    const cp = []; for (let k = 0; k <= 240; k++) { const u = (k / 240) * S19.n; cp.push([cS + u * cL, cY - cA * Math.sin(2 * Math.PI * u)]); } cp.push([cF, cY]);
    E("path", { d: pathD(cp), class: "k-ink nofill", "stroke-width": 5.5, "stroke-linejoin": "round" }, C);
    [[cS, "S", cS - 16, "end"], [cM, "M", cM + 6, "middle"]].forEach(([x, n, xl, an]) => { E("circle", { cx: x, cy: cY, r: 9, class: "s-ink" }, C); lab(C, xl, cY - 18, n, "op-g s-ink", an, 30); });
    this.cR = dbl(C, "*λ*", "k-a"); this.cR.set(cS + 0.25 * cL, cS + 1.25 * cL, cY - cA, null);

    /* ----- trois profils d'amplitude ----- */
    const P = (this.gP = E("g", {}, g));
    this.pCols = DOC.ordre.map((iF, i) => {
      const x0 = 70 + i * 300, w = 270, y0 = 170, h = 300, yb = y0 + h;
      line(P, x0, yb, x0 + w, yb, "k-dim", 2.5); line(P, x0, yb, x0, y0 - 6, "k-dim", 2.5);
      lab(P, x0 + w / 2, y0 - 22, `(${"ABC"[i]})`, "op-g s-ink", "middle", 30);
      lab(P, x0 + 10, y0 + 14, "amplitude", "op-s s-c", "start", 22);
      [-90, 0, 90].forEach((d) => { const x = x0 + (w * (d + 90)) / 180; line(P, x, yb, x, yb + 8, "k-dim", 2.5); lab(P, x, yb + 36, `${d < 0 ? "−" : ""}${Math.abs(d)}°`, "t-sous s-c", d < 0 ? "start" : d > 0 ? "end" : "middle", 22); });
      const q = []; for (let d = -90; d <= 90; d += 1.5) q.push([x0 + (w * (d + 90)) / 180, yb - enveloppe(DOC.as[iF], DOC.lam, d * (Math.PI / 180)) * h * 0.92]);
      E("path", { d: pathD(q), class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, P);
      const nm = lab(P, x0 + w / 2, yb + 82, `fente de ${fr(DOC.as[iF] * 1000, 0)} mm`, "op-l s-a", "middle", 26);
      return { nm };
    });
  },
  render() {
    const p = this.p;
    this.ti.set(p.tit, p.sub);
    show(this.gT, p.jeu === "trois" ? 1 : 0); show(this.gB, p.jeu === "bac22r" ? 1 : 0); show(this.gP, p.jeu === "profil" ? 1 : 0); show(this.gC, p.jeu === "bac19n" ? 1 : 0);
    if (p.jeu === "trois") { this.tCer.forEach((c, i) => show(c, i < 2 ? p.ok : 0)); }
    else if (p.jeu === "bac22r") {
      const bx = this.bx, by = this.by, yy = by(S22.amp) - 16;   // la flèche de T au-dessus des deux maximums, dans le cadre, loin des graduations
      const m1 = S22.max1, m2 = S22.max2;
      setL(this.bG[0], bx(m1), by(S22.amp), bx(m1), yy); setL(this.bG[1], bx(m2), by(S22.amp), bx(m2), yy);
      this.bRep.set(bx(m1), bx(m2), yy, null); show(this.bRep.g, p.rep); show(this.bG[0], p.rep); show(this.bG[1], p.rep);
      const yt = by(0) - 60;
      setL(this.bTg, bx(S22.T0), by(0), bx(S22.T0), yt);
      this.bTau.set(bx(0), bx(S22.T0), yt, null); show(this.bTau.g, p.tau); show(this.bTg, p.tau);
    } else if (p.jeu === "bac19n") { show(this.cR.g, p.rep);
    } else if (p.jeu === "profil") { this.pCols.forEach((c) => show(c.nm, p.noms)); }
  },
});

/* ---------- les copies : jusqu'à quatre lignes, puis la correction (rv) ---------- */
scene("quiz", {
  p: { qi: 0, rv: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    this.L = [0, 1, 2, 3].map((i) => lab(g, 500, 235 + i * 52, "", "op-g s-ink", "middle", 32));
    this.r1 = lab(g, 500, 485, "", "op-l s-ink", "middle", 26);
    this.r2 = lab(g, 500, 535, "", "op-l s-a", "middle", 26);
  },
  render() {
    const i = clamp(Math.round(this.p.qi), 0, QUIZ.length - 1), q = QUIZ[i];
    this.ti.set(q.titre, q.tag);
    this.L.forEach((t, k) => setFx(t, q.lignes[k] || ""));
    setFx(this.r1, q.r1); setFx(this.r2, q.r2);
    show(this.r1, this.p.rv); show(this.r2, clamp(this.p.rv * 2 - 1, 0, 1));
  },
});

/* ---------- ce que l'élève a compris ---------- */
scene("end", {
  p: { n: 0 },
  build(g) {
    titre(g, "Ce que tu as compris", "");
    let y = 116;
    this.items = FIN.map((lignes, i) => {
      const gg = E("g", {}, g);
      lignes.forEach((l, k) => { const gros = k === 0 || i < 2; lab(gg, 70, y + k * 31, l, gros ? "op-l s-ink" : "op-s s-c", "start", gros ? 26 : 22); });
      y += lignes.length * 31 + 14;
      return gg;
    });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
