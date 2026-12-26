/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Propagation d'une onde lumineuse », troisième partie : `droite` (adaptée de la leçon sur le circuit RC :
 * deux jeux), `quiz` et `end` (copiées de la leçon précédente : seul le contenu change).
 *
 *   `droite`, jeu 'verif'   L en fonction de 1/a pour cinq fentes : cinq points alignés, la droite par l'origine, le triangle de
 *                           la pente coté ; le tableau des cinq fentes et des cinq L ; pente 0/1 : le triangle et sa cote
 *   `droite`, jeu 'bac21n'  la figure 3 de 2021 N redessinée : L en fonction de D, une droite par l'origine, sans graduation
 *                           (les graduations de la transcription ne sont pas relues sur le scan, plan §9.3 point 4)
 * Couleurs : des classes seulement.
 */
import { fr, sc, mm, cm, DROITE } from "./lumiere-outils";

export function scenesC(ctx, O, QUIZ, FIN) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, line, setL, setT, pathD } = O;

scene("droite", {
  p: { jeu: "verif", tit: "", sub: "", pente: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    /* ----- les mesures du TP : L en fonction de 1/a ----- */
    const V = (this.gV = E("g", {}, g));
    const X0 = 110, Y0 = 560, PX = 520 / 18000, PY = 400 / 4.5;
    const X = (u) => X0 + u * PX, Y = (l) => Y0 - l * PY;
    this.vX = X; this.vY = Y;
    line(V, X0, Y0, X0 + 540, Y0, "k-ink", 4); line(V, X0, Y0, X0, Y0 - 410, "k-ink", 4);
    for (let u = 0; u <= 15000; u += 5000) { line(V, X(u), Y0, X(u), Y0 + 9, "k-dim", 2.5); lab(V, X(u), Y0 + 38, fr(u / 1000, 0), "t-sous s-c", "middle", 22); }
    for (let l = 1; l <= 4; l++) { line(V, X0 - 9, Y(l), X0, Y(l), "k-dim", 2.5); lab(V, X0 - 16, Y(l) + 8, String(l), "t-sous s-c", "end", 22); }
    lab(V, X0 + 540, Y0 + 76, "1/*a* (10^{3} m^{−1})", "op-s s-c", "end", 22);
    lab(V, X0 + 12, Y0 - 418, "*L* (cm)", "op-s s-c", "start", 22);
    this.vLine = line(V, X(0), Y(0), X(16700), Y(100 * DROITE.pente * 16700), "k-a", 4);
    DROITE.as.forEach((a, i) => E("circle", { cx: X(DROITE.invA[i]).toFixed(1), cy: Y(DROITE.Ls[i] * 100).toFixed(1), r: 10, class: "s-ink" }, V));
    /* le triangle de la pente : entre la plus petite et la plus grande valeur de 1/a */
    const i1 = 4, i2 = 0, x1 = X(DROITE.invA[i1]), x2 = X(DROITE.invA[i2]), y1 = Y(DROITE.Ls[i1] * 100), y2 = Y(DROITE.Ls[i2] * 100);
    this.vT = E("g", {}, V);
    E("polyline", { points: `${x1},${y1} ${x2},${y1} ${x2},${y2}`, class: "k-ink nofill", "stroke-width": 3.5, "stroke-dasharray": "9 7", "stroke-linejoin": "round" }, this.vT);
    this.vTL = lab(this.vT, (x1 + x2) / 2, y1 + 46, `pente = ${sc(DROITE.pente, 1)} m^{2}`, "op-l s-a op-halo", "middle", 26);
    /* le tableau des cinq fentes et de leurs largeurs */
    const T = (this.gT = E("g", {}, g));
    lab(T, 790, 150, "*a* (mm)", "op-s s-ink", "middle", 22); lab(T, 910, 150, "*L* (cm)", "op-s s-ink", "middle", 22);
    line(T, 700, 164, 970, 164, "k-ink", 2.5);
    DROITE.as.forEach((a, i) => { lab(T, 790, 200 + i * 40, fr(mm(a), 3), "op-s s-ink", "middle", 22); lab(T, 910, 200 + i * 40, fr(cm(DROITE.Ls[i]), 1), "op-s s-ink", "middle", 22); });
    /* ----- la figure 3 de 2021 N : L en fonction de D, sans graduation ----- */
    const B = (this.gB = E("g", {}, g));
    const bx0 = 150, by0 = 540;
    line(B, bx0, by0, bx0 + 700, by0, "k-ink", 4); line(B, bx0, by0, bx0, by0 - 400, "k-ink", 4);
    for (let k = 1; k <= 3; k++) { line(B, bx0 + k * 200, by0, bx0 + k * 200, by0 + 9, "k-dim", 2.5); line(B, bx0 - 9, by0 - k * 120, bx0, by0 - k * 120, "k-dim", 2.5); }
    lab(B, bx0 + 700, by0 + 40, "*D* (cm)", "op-s s-c", "end", 22); lab(B, bx0 + 12, by0 - 410, "*L* (cm)", "op-s s-c", "start", 22);
    line(B, bx0, by0, bx0 + 640, by0 - 340, "k-a", 4.5);
    lab(B, 500, 610, "droite passant par l’origine · graduations non reproduites", "op-s s-c", "middle", 22);
  },
  render() {
    const p = this.p;
    this.ti.set(p.tit, p.sub);
    show(this.gV, p.jeu === "verif" ? 1 : 0); show(this.gT, p.jeu === "verif" ? 1 : 0); show(this.gB, p.jeu === "bac21n" ? 1 : 0);
    show(this.vT, p.pente);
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
