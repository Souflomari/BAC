/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « décroissance radioactive » (V4, leçon vitrine, ADR 0054) :
 *   `grotte`  la coupe de Jebel Irhoud : le crâne, les silex chauffés, l'âge qu'on lui donne ;
 *   `foule`   400 atomes de carbone 14 ; le temps passe tant que l'élève tient le bouton ;
 *   `trace`   le graphe : la courbe tracée au doigt, puis celle de ses 400 atomes, puis neuf autres foules ;
 *   `duel`    un atome qui a tenu longtemps, et un atome neuf ;
 *   `loi`     la courbe moyenne : marches de la demi-vie, pentes, tangente.
 *
 * Le hasard : `D.vie[i]` est la durée de vie de l'atome i, en années, tirée une fois (loi de décroissance, demi-vie du
 * carbone 14). Rien n'est mis en scène : la foule suit la courbe parce que chaque atome a la même chance de partir.
 *
 * Couleurs : l'encre pour la loi et les atomes présents, le rouge pour ce qui part et pour la mesure de l'élève, le gris
 * pour le reste.
 */
import { NF, T14, TMAX, compte, moyenne, fr, ent } from "./radioactivite-outils";

const COLS = 25, PAS = 33, GX0 = 104, GY0 = 168;
/** la place de l'atome i dans `foule` */
export const place = (i) => [GX0 + PAS * (i % COLS), GY0 + PAS * Math.floor(i / COLS)];
/** l'atome le plus proche d'un point de la toile, ou −1 */
export function atomeEn(x, y) {
  const c = Math.round((x - GX0) / PAS), l = Math.round((y - GY0) / PAS);
  return c < 0 || c >= COLS || l < 0 || l >= NF / COLS ? -1 : l * COLS + c;
}
export const TR = { X: (t) => 120 + (790 * t) / TMAX, Y: (n) => 590 - (424 * n) / NF };

export function scenesFoule(ctx, O, D, AUTRES) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx, titre, courbe, axes } = O;

/* ---------- la grotte, en coupe ---------- */
scene("grotte", {
  p: { crane: 1, q: 1, a40: 0, a300: 0, feu: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    // le massif, puis la cavité remplie de couches
    E("path", { d: "M40 640V330C120 300 170 214 290 196C420 176 560 150 700 190C800 218 860 292 960 320V640Z", class: "gr-roche" }, g);
    const cav = "M206 602C186 520 196 420 246 356C300 300 420 284 540 290C660 296 770 330 806 410C832 470 824 552 800 602Z";
    E("path", { d: cav }, E("clipPath", { id: "rclip-grotte" }, ctx.defs));
    E("path", { d: cav, class: "gr-vide" }, g);
    const c = E("g", { "clip-path": "url(#rclip-grotte)" }, g);
    [[378, 0], [432, 1], [486, 2], [548, 3]].forEach(([y, i]) => {
      const w = (k) => y + 7 * Math.sin(k * 1.7 + i * 2.1);
      let d = `M180 ${w(0).toFixed(1)}`;
      for (let k = 1; k <= 12; k++) d += `L${180 + k * 54} ${w(k).toFixed(1)}`;
      E("path", { d: `${d}V640H180Z`, class: `gr-c${i}` }, c);
      E("path", { d, class: "k-dim nofill", "stroke-width": 1.4 }, c);
    });
    [[262, 410], [598, 404], [712, 452], [300, 462], [650, 522], [540, 462], [262, 580], [760, 580], [690, 590], [470, 414]].forEach(([x, y], i) =>
      E("path", { d: `M${x} ${y}l${10 + (i % 3) * 5} -7l${9 + (i % 2) * 6} 8l-7 9l-15 1z`, class: "gr-pierre" }, c));
    // le crâne d'Irhoud 1 : long, bas, un visage déjà semblable au nôtre ; pas de mâchoire du bas
    this.cr = E("g", { class: "gr-crane", transform: "translate(440 498) scale(1.1)" }, g);
    E("path", { d: "M-122 26C-146 -18 -122 -74 -56 -88C6 -101 70 -88 94 -50C98 -42 110 -40 112 -29C113 -21 102 -16 101 -6L114 25C110 32 107 39 110 47C119 55 122 66 118 80L58 86C52 74 45 64 30 60C6 58 -18 66 -36 60C-66 64 -98 58 -122 26Z", class: "gr-os" }, this.cr);
    E("path", { d: "M54 -2C54 -18 66 -25 80 -23C94 -21 98 -10 95 2C92 14 82 19 70 17C60 15 54 8 54 -2Z", class: "gr-trou" }, this.cr);
    E("path", { d: "M103 20L112 28C108 34 105 40 107 46L98 46C95 38 97 27 103 20Z", class: "gr-trou" }, this.cr);
    E("path", { d: "M60 28C40 36 12 40 -22 38M-30 44C-40 30 -30 14 -12 12M-58 -86C-46 -52 -64 -18 -98 6M66 75V86M78 74V85M90 73V84M102 72V82", class: "gr-trait" }, this.cr);
    // les silex, à côté : ils ont chauffé dans un feu
    this.sx = E("g", {}, g);
    [[600, 556, 1], [642, 540, .8], [672, 570, .9], [622, 580, .7]].forEach(([x, y, k]) => E("path", { d: `M${x} ${y}l${20 * k} ${-24 * k}l${17 * k} ${11 * k}l${5 * k} ${19 * k}l${-23 * k} ${10 * k}z`, class: "gr-silex" }, this.sx));
    this.sxL = fx(this.sx, 712, 560, "silex chauffés", "rd-fort s-a");
    this.q = fx(g, 500, 252, "Quel âge ?", "t-cle s-ink", "middle");
    this.a40 = fx(g, 500, 252, "40 000 ans ?", "t-cle s-ink", "middle");
    this.a300 = fx(g, 500, 252, "environ 300 000 ans", "t-cle s-a", "middle");
  },
  render() {
    const p = this.p;
    show(this.cr, p.crane); show(this.sx, p.feu); show(this.q, p.q * (1 - Math.max(p.a40, p.a300))); show(this.a40, p.a40 * (1 - p.a300)); show(this.a300, p.a300);
    this.ti.set("Jebel Irhoud, Maroc", p.feu > 0.5 ? "les silex, chauffés par un feu, portent l’heure" : "une grotte, en coupe : le plus profond est le plus ancien");
  },
});

/* ---------- la foule : 400 atomes, et le temps ---------- */
scene("foule", {
  p: { t: 0, choisi: -1, mot: 0 },
  build(g) {
    this.ti = titre(g, "400 atomes de carbone 14", "");
    this.tT = fx(g, GX0 - 12, 140, "", "t-cle s-ink");
    this.nT = fx(g, GX0 + PAS * (COLS - 1) + 12, 140, "", "t-cle s-ink", "end");
    this.at = Array.from({ length: NF }, (_, i) => { const [cx, cy] = place(i); return { c: E("circle", { cx, cy, r: 10.5, class: "at" }, g), p: null }; });
    this.an = E("circle", { r: 18, class: "k-a nofill", "stroke-width": 4 }, g);
    this.zone = E("rect", { x: GX0 - 17, y: GY0 - 17, width: PAS * COLS + 1, height: (PAS * NF) / COLS + 1, class: "rd-zone" }, g);
  },
  render() {
    const p = this.p; let n = 0;
    this.at.forEach((a, i) => { const parti = D.vie[i] <= p.t; if (!parti) n++; if (a.p !== parti) { a.p = parti; a.c.setAttribute("class", parti ? "at parti" : "at"); } });
    setFx(this.tT, `${ent(p.t < 1000 ? Math.round(p.t / 10) * 10 : Math.round(p.t / 100) * 100)} ans`);
    setFx(this.nT, `il en reste ${n}`);
    const c = Math.round(p.choisi);
    if (c >= 0) { const [x, y] = place(c); this.an.setAttribute("cx", x); this.an.setAttribute("cy", y); }
    show(this.an, c >= 0 ? 1 : 0);
    this.ti.set(p.t > 60000 ? `Tes 400 atomes, après ${ent(p.t)} ans` : "400 atomes de carbone 14", c >= 0 ? "l’anneau entoure le tien" : "chaque point plein est un atome ; il se vide quand l’atome disparaît");
  },
});

/* ---------- le graphe : ta courbe, puis la vraie ---------- */
scene("trace", {
  p: { t: 0, main: 1, mini: 0, autres: 0, loi: 0, guide: 0 },
  build(g) {
    const { X, Y } = TR;
    this.ti = titre(g, "", "");
    axes(E("g", {}, g), X, Y, TMAX, NF, 10000, 100, (v) => ent(v), (v) => ent(v), "", "atomes restants");
    fx(g, X(TMAX) + 10, Y(0) + 58, "temps (ans)", "t-lab s-c", "end");
    this.gui = E("g", {}, g);
    fx(this.gui, (X(0) + X(TMAX)) / 2, Y(210), "Trace ici, du début à la fin", "t-lab s-c", "middle");
    E("path", { d: `M${X(3500)} ${Y(180)}H${X(26000)}m-14 -8l14 8l-14 8`, class: "k-dim nofill", "stroke-width": 2, "stroke-dasharray": "6 8" }, this.gui);
    this.aut = E("g", {}, g);
    AUTRES.forEach((v) => E("path", { d: courbe((t) => compte(v, t), 0, TMAX, X, Y, 150), class: "nofill rd-autre" }, this.aut));
    this.loiP = E("path", { d: courbe(moyenne, 0, TMAX, X, Y), class: "k-ink nofill", "stroke-width": 4 }, g);
    this.mainP = E("path", { class: "nofill rd-main" }, g);
    this.mainL = fx(g, 0, 0, "ta courbe", "rd-fort s-c");
    this.vraiP = E("path", { class: "k-a nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g);
    this.vraiD = E("circle", { r: 8, class: "s-a" }, g);
    this.mini = E("g", {}, g);
    E("rect", { x: 672, y: 148, width: 232, height: 262, class: "s-bg", opacity: 0.94 }, this.mini);
    this.mP = E("path", { class: "rd-pts parti" }, this.mini); this.mV = E("path", { class: "rd-pts" }, this.mini);
    this.mT = fx(this.mini, 788, 398, "", "rd-fort s-ink", "middle");
    E("circle", { cx: X(0), cy: Y(NF), r: 8, class: "s-ink" }, g);
    this.zone = E("rect", { x: X(0) - 30, y: Y(NF) - 30, width: X(TMAX) - X(0) + 60, height: Y(0) - Y(NF) + 50, class: "rd-zone" }, g);
  },
  render() {
    const p = this.p, { X, Y } = TR, v = this.vals || [];
    let d = "", der = null;
    v.forEach((y, i) => { if (y == null) { der = null; return; } const x = X((TMAX * i) / (v.length - 1)); d += `${der == null ? "M" : "L"}${x.toFixed(1)} ${Y(y * NF).toFixed(1)}`; der = y; });
    this.mainP.setAttribute("d", d); show(this.mainP, p.main);
    const j = Math.round(v.length * 0.34), yl = v[j];
    if (yl != null) { this.mainL.setAttribute("x", (X((TMAX * j) / (v.length - 1)) + 12).toFixed(1)); this.mainL.setAttribute("y", (Y(yl * NF) - 16).toFixed(1)); }
    show(this.mainL, yl != null && p.t > 0 ? p.main : 0);
    let q = `M${X(0)} ${Y(NF)}`; const n = Math.max(1, Math.round(p.t / 200));
    for (let i = 1; i <= n; i++) { const t = (p.t * i) / n; q += `L${X(t).toFixed(1)} ${Y(compte(D.vie, t)).toFixed(1)}`; }
    this.vraiP.setAttribute("d", q); this.vraiD.setAttribute("cx", X(p.t)); this.vraiD.setAttribute("cy", Y(compte(D.vie, p.t)));
    show(this.vraiP, p.t > 0 ? 1 : 0); show(this.vraiD, p.t > 0 ? 1 : 0);
    if (p.mini > 0) {
      let a = "", b = "";
      for (let i = 0; i < NF; i++) { const s = `M${688 + 10.5 * (i % 20)} ${164 + 10.5 * Math.floor(i / 20)}h.01`; if (D.vie[i] > p.t) a += s; else b += s; }
      this.mV.setAttribute("d", a); this.mP.setAttribute("d", b); setFx(this.mT, `il en reste ${compte(D.vie, p.t)}`);
    }
    show(this.mini, p.mini); show(this.aut, p.autres); show(this.loiP, p.loi); show(this.gui, p.guide * (d ? (v.filter((y) => y != null).length > 1 ? 0 : 1) : 1));
    if (p.loi > 0.5) this.ti.set("Des milliards d’atomes", "il ne reste qu’une seule courbe");
    else if (p.autres > 0.5) this.ti.set("Dix foules de 400 atomes", "la tienne en rouge, neuf autres en gris");
    else if (p.mini > 0.5) this.ti.set("Ta courbe, et la vraie", "en rouge, tes 400 atomes");
    else this.ti.set("Combien en restera-t-il ?", "à toi de tracer la courbe, avant de la voir");
  },
});

/* ---------- le vieux et le neuf ---------- */
scene("duel", {
  p: { rv: 0 },
  build(g) {
    titre(g, "Lequel partira le premier ?", "deux atomes de carbone 14");
    this.r = E("g", {}, g);
    [[320, "il a déjà tenu", "20 000 ans"], [680, "il vient", "de se former"]].forEach(([x, a, b]) => {
      E("circle", { cx: x, cy: 290, r: 96, class: "cell k-ink", "stroke-width": 3 }, g);
      O.noyau(g, x, 290, 70, 6, 8, 15);
      fx(g, x, 440, a, "t-lab s-ink", "middle"); fx(g, x, 474, b, "t-cle s-ink", "middle");
      fx(this.r, x, 540, "1 chance sur 2 de partir", "t-cle s-a", "middle"); fx(this.r, x, 572, `dans les ${ent(T14)} ans à venir`, "t-lab s-a", "middle");
    });
  },
  render() { show(this.r, this.p.rv); },
});

/* ---------- la loi : marches, pentes, tangente ---------- */
scene("loi", {
  p: { curve: 1, st1: 0, st2: 0, st3: 0, st4: 0, stSym: 0, n0: 0, pente: 0, th: 0, tan: 0, ans: 1 },
  build(g) {
    const X = (t) => 120 + (780 * t) / TMAX, Y = (v) => 590 - (424 * v) / NF, th = T14, tau = T14 / Math.LN2;
    this.ti = titre(g, "", "");
    // sans dates (`ans` à 0) : la même allure vaut pour un autre élément, dont l'horloge va à une autre vitesse
    axes(E("g", {}, g), X, Y, TMAX, NF, 10000, 100, () => "", (v) => ent(v), "", "*N* : atomes restants");
    this.dates = E("g", {}, g);
    [0, 10000, 20000, 30000].forEach((v) => fx(this.dates, X(v), Y(0) + 26, ent(v), "t-sous", "middle"));
    fx(this.dates, X(TMAX) + 10, Y(0) + 58, "*t* (ans)", "t-lab s-c", "end");
    this.sansDates = fx(g, X(TMAX) + 10, Y(0) + 34, "temps", "t-lab s-c", "end");
    this.cv = E("path", { d: courbe(moyenne, 0, TMAX, X, Y), class: "k-ink nofill", "stroke-width": 4 }, g);
    this.stairs = [1, 2, 3, 4].map((n) => {
      const sg = E("g", {}, g), x = X(n * th), y = Y(NF / 2 ** n), x0 = X((n - 1) * th);
      E("path", { d: `M${X(0)} ${y}H${x}V${Y(0)}`, class: "k-dim nofill", "stroke-dasharray": "5 6", "stroke-width": 1.8 }, sg);
      E("circle", { cx: x, cy: y, r: 6.5, class: "s-ink" }, sg);
      E("path", { d: `M${x0 + 3} 640v7H${x - 3}v-7`, class: "k-a nofill", "stroke-width": 2.4 }, sg);
      fx(sg, (x0 + x) / 2, 674, "*t*_{1/2}", "t-lab s-a", "middle");
      return { g: sg, lab: fx(sg, x + 12, y - 12, "", "rd-fort s-ink"), num: String(NF / 2 ** n), sym: `${NF / 2 ** n} = *N*_{0}/${2 ** n}` };
    });
    this.n0L = fx(g, X(0) + 18, Y(NF) + 4, `*N*_{0} = ${NF}`, "rd-fort s-ink");
    // la pente à un instant : proportionnelle à ce qui reste. À N/2, elle est deux fois plus douce.
    this.pg = E("g", {}, g);
    [0, th].forEach((t) => {
      const N = moyenne(t), s = -N / tau, a = t ? 2600 : 0, b = 2600;
      E("line", { x1: X(t - a), y1: Y(N - s * a), x2: X(t + b), y2: Y(N + s * b), class: "k-a", "stroke-width": 4, "stroke-linecap": "round" }, this.pg);
      E("circle", { cx: X(t), cy: Y(N), r: 6.5, class: "s-ink" }, this.pg);
      fx(this.pg, X(t) + (t ? 34 : 92), Y(N) + (t ? -26 : 44), `${ent((N / tau) * 1000)} par millénaire`, "rd-fort s-a");
    });
    this.thL = fx(g, X(th) + 16, Y(NF / 2) - 40, `*t*_{1/2} = ln 2 / λ`, "rd-fort s-ink");
    this.tg = E("g", {}, g);
    E("line", { x1: X(0), y1: Y(NF), x2: X(tau), y2: Y(0), class: "k-a", "stroke-width": 3 }, this.tg);
    E("line", { x1: X(tau), x2: X(tau), y1: Y(NF / Math.E), y2: Y(0), class: "k-dim", "stroke-dasharray": "5 6", "stroke-width": 1.8 }, this.tg);
    E("circle", { cx: X(tau), cy: Y(NF / Math.E), r: 6.5, class: "s-ink" }, this.tg);
    fx(this.tg, X(tau) + 16, Y(NF / Math.E) - 12, "il reste 37 %", "rd-fort s-ink");
    fx(this.tg, X(tau) + 12, Y(0) - 16, `τ = 1/λ ≈ ${ent(Math.round(tau / 10) * 10)} ans`, "rd-fort s-a");
  },
  render() {
    const p = this.p, ops = [p.st1, p.st2, p.st3, p.st4];
    show(this.cv, p.curve); show(this.dates, p.ans); show(this.sansDates, 1 - p.ans);
    this.stairs.forEach((s, i) => { setFx(s.lab, p.stSym > 0.5 ? s.sym : s.num); show(s.g, ops[i]); show(s.lab, i === 0 && p.th > 0.5 ? 0 : 1); });
    show(this.n0L, p.n0); show(this.pg, p.pente); show(this.thL, p.th); show(this.tg, p.tan);
    if (p.tan > 0.5) this.ti.set("La tangente à l’origine", "elle coupe l’axe des temps en τ");
    else if (p.pente > 0.5) this.ti.set("La pente suit la hauteur", "deux fois moins d’atomes, deux fois moins de départs");
    else if (p.th > 0.5) this.ti.set("La demi-vie, calculée", "la largeur d’une marche");
    else if (ops.some((o) => o > 0.5)) this.ti.set("Les marches de la demi-vie", "la moitié, puis la moitié de la moitié…");
    else this.ti.set("La courbe des atomes", p.ans > 0.5 ? "ce que le hasard donne en moyenne" : "la même allure pour tous les noyaux radioactifs");
  },
});
}
