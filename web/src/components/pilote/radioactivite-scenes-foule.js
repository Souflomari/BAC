/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « décroissance radioactive » (V4, leçon vitrine, ADR 0054) :
 *   `grotte`  la coupe de Jebel Irhoud, et sa loupe : le crâne, puis le silex qui se charge et rend sa lumière ;
 *   `foule`   400 atomes de carbone 14 ; le temps passe tant que l'élève tient le bouton ;
 *   `trace`   le graphe : la courbe tracée au doigt, puis celle de ses 400 atomes, puis neuf autres foules ;
 *   `duel`    un atome qui a tenu longtemps, et un atome neuf ;
 *   `tranches` une foule de 1 000, plus rapide : ce qui part en une minute, au début et plus tard ;
 *   `four`    trois échantillons et un four : l'expérience qui tranche ;
 *   `loi`     la courbe moyenne : marches de la demi-vie, pentes, tangente ;
 *   `metiers` la même courbe, à trois échelles de temps.
 *
 * Le hasard : `D.vie[i]` est la durée de vie de l'atome i, en années, tirée une fois (loi de décroissance, demi-vie du
 * carbone 14). Rien n'est mis en scène : la foule suit la courbe parce que chaque atome a la même chance de partir.
 *
 * Couleurs : l'encre pour la loi et les atomes présents, le rouge pour ce qui part et pour la mesure de l'élève, le gris
 * pour le reste.
 */
import { NF, T14, TMAX, IRHOUD, compte, moyenne, arrondi, fr, ent } from "./radioactivite-outils";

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

/* ---------- la grotte, en coupe ----------
   À gauche, les couches, et dans l'une d'elles un crâne minuscule ; à droite, la loupe. À la dernière étape de la datation,
   la loupe montre un silex : il a chauffé (`flam`), il se charge tant que l'élève tient le bouton (`ch`), il rend sa lumière (`glow`). */
const LX = 768, LY = 402, LR = 142; // la loupe
const COUCHE = [392, 516];          // le crâne et les silex, dans la même couche
scene("grotte", {
  p: { q: 1, a40: 0, a300: 0, silex: 0, flam: 0, ch: 0, glow: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    // le massif, puis la cavité remplie de couches
    E("path", { d: "M40 640V330C120 300 170 214 290 196C420 176 560 150 700 190C800 218 860 292 960 320V640Z", class: "gr-roche" }, g);
    const cav = "M156 602C136 520 146 420 196 356C250 300 370 284 480 290C590 296 690 330 726 410C752 470 744 552 720 602Z";
    E("path", { d: cav }, E("clipPath", { id: "rclip-grotte" }, ctx.defs));
    E("path", { d: cav, class: "gr-vide" }, g);
    const c = E("g", { "clip-path": "url(#rclip-grotte)" }, g);
    [[378, 0], [432, 1], [480, 2], [556, 3]].forEach(([y, i]) => {
      const w = (k) => y + 7 * Math.sin(k * 1.7 + i * 2.1);
      let d = `M130 ${w(0).toFixed(1)}`;
      for (let k = 1; k <= 12; k++) d += `L${130 + k * 54} ${w(k).toFixed(1)}`;
      E("path", { d: `${d}V640H130Z`, class: `gr-c${i}` }, c);
      E("path", { d, class: "k-dim nofill", "stroke-width": 1.4 }, c);
    });
    [[212, 410], [548, 404], [560, 520], [250, 462], [600, 590], [480, 462], [212, 580], [292, 528], [430, 588], [420, 414]].forEach(([x, y], i) =>
      E("path", { d: `M${x} ${y}l${10 + (i % 3) * 5} -7l${9 + (i % 2) * 6} 8l-7 9l-15 1z`, class: "gr-pierre" }, c));
    // le crâne d'Irhoud 1 : long, bas, un visage déjà semblable au nôtre ; pas de mâchoire du bas
    const crane = (parent, x, y, k, traits) => {
      const cr = E("g", { class: "gr-crane", transform: `translate(${x} ${y}) scale(${k})` }, parent);
      E("path", { d: "M-122 26C-146 -18 -122 -74 -56 -88C6 -101 70 -88 94 -50C98 -42 110 -40 112 -29C113 -21 102 -16 101 -6L114 25C110 32 107 39 110 47C119 55 122 66 118 80L58 86C52 74 45 64 30 60C6 58 -18 66 -36 60C-66 64 -98 58 -122 26Z", class: "gr-os", "stroke-width": 3 }, cr);
      E("path", { d: "M54 -2C54 -18 66 -25 80 -23C94 -21 98 -10 95 2C92 14 82 19 70 17C60 15 54 8 54 -2Z", class: "gr-trou" }, cr);
      if (!traits) return cr;
      E("path", { d: "M103 20L112 28C108 34 105 40 107 46L98 46C95 38 97 27 103 20Z", class: "gr-trou" }, cr);
      E("path", { d: "M60 28C40 36 12 40 -22 38M-30 44C-40 30 -30 14 -12 12M-58 -86C-46 -52 -64 -18 -98 6M66 75V86M78 74V85M90 73V84M102 72V82", class: "gr-trait" }, cr);
      return cr;
    };
    crane(g, COUCHE[0], COUCHE[1], 0.29, false);
    this.sx = E("g", {}, g);
    [[452, 528, 1], [484, 520, .8], [508, 534, .9]].forEach(([x, y, k]) => E("path", { d: `M${x} ${y}l${15 * k} ${-18 * k}l${13 * k} ${8 * k}l${4 * k} ${14 * k}l${-18 * k} ${8 * k}z`, class: "gr-silex" }, this.sx));
    // les deux traits de la loupe, du petit objet au grand cercle
    this.fil = E("path", { class: "k-ink nofill", "stroke-width": 1.8 }, g);
    E("circle", { cx: LX, cy: LY, r: LR, class: "gr-loupe" }, g);
    this.cr = E("g", {}, g); crane(this.cr, LX + 8, LY + 6, 0.98, true);
    // le silex de la loupe : ses facettes, l'énergie qu'il piège (des points), sa lumière
    this.sg = E("g", {}, g);
    const S = [[-92, 34], [-58, -44], [4, -86], [66, -58], [94, 6], [58, 62], [-18, 76]], P = (L) => L.map(([x, y]) => `${LX + x},${LY - 6 + y}`).join(" ");
    this.fl = E("g", {}, this.sg);
    [[-52, 1], [0, 1.35], [50, 1]].forEach(([x, k]) => E("path", { d: `M${LX + x} ${LY + 128}c${-26 * k} ${-26 * k} ${-6 * k} ${-46 * k} ${2 * k} ${-70 * k}c${10 * k} ${22 * k} ${34 * k} ${40 * k} ${-2 * k} ${70 * k}z`, class: "s-a" }, this.fl));
    this.ray = E("g", {}, this.sg);
    for (let i = 0; i < 18; i++) { const a = (i * Math.PI) / 9, r0 = 102, r1 = i % 2 ? 118 : 130; E("line", { x1: LX + r0 * Math.cos(a), y1: LY - 4 + r0 * Math.sin(a), x2: LX + r1 * Math.cos(a), y2: LY - 4 + r1 * Math.sin(a), class: "k-a", "stroke-width": 4, "stroke-linecap": "round" }, this.ray); }
    E("polygon", { points: P(S), class: "gr-pointe" }, this.sg);
    E("path", { d: `M${LX - 58} ${LY - 50}L${LX - 14} ${LY - 2}L${LX + 66} ${LY - 64}M${LX - 14} ${LY - 2}L${LX - 92} ${LY + 28}M${LX - 14} ${LY - 2}L${LX + 58} ${LY + 56}M${LX - 14} ${LY - 2}L${LX - 18} ${LY + 70}`, class: "gr-trait" }, this.sg);
    this.lum = E("polygon", { points: P(S), class: "s-a" }, this.sg);
    // des places dans la pointe, tirées une fois, à l'écart du bord
    const dedans = (x, y) => S.every(([ax, ay], i) => { const [bx, by] = S[(i + 1) % S.length]; return ((bx - ax) * (y - ay) - (by - ay) * (x - ax)) / Math.hypot(bx - ax, by - ay) > 9; });
    this.gr = [];
    for (let i = 0; this.gr.length < 54 && i < 900; i++) {
      const x = -92 + 186 * ((i * 0.7548776662) % 1), y = -86 + 162 * ((i * 0.5698402910) % 1);
      if (dedans(x, y) && this.gr.every((q) => Math.hypot(q.x - x, q.y - y) > 11)) this.gr.push({ x, y, c: E("circle", { cx: LX + x, cy: LY - 6 + y, r: 4.6, class: "s-a" }, this.sg) });
    }
    this.q = fx(g, 400, 254, "Quel âge ?", "t-cle s-ink", "middle");
    this.a40 = fx(g, 400, 254, "40 000 ans ?", "t-cle s-ink", "middle");
    this.a300 = fx(g, 400, 254, "", "t-cle s-a", "middle");
  },
  render() {
    const p = this.p, sil = p.silex > 0.5;
    show(this.cr, 1 - p.silex); show(this.sx, p.silex); show(this.sg, p.silex);
    const [x, y] = sil ? [494, 524] : COUCHE, r = sil ? 30 : 36;
    this.fil.setAttribute("d", `M${x} ${y - r}L${LX - 60} ${LY - LR + 13}M${x} ${y + r}L${LX - 60} ${LY + LR - 13}`);
    show(this.fl, p.flam); show(this.ray, p.glow); show(this.lum, 0.85 * p.glow);
    const n = p.ch * this.gr.length; this.gr.forEach((q, i) => show(q.c, clamp(n - i, 0, 1) * (1 - p.glow)));
    show(this.q, p.q * (1 - Math.max(p.a40, p.a300))); show(this.a40, p.a40 * (1 - p.a300)); show(this.a300, p.a300);
    setFx(this.a300, sil ? `${ent(IRHOUD)} ans` : "environ 300 000 ans");
    this.ti.set(sil ? "Un silex de Jebel Irhoud" : "Jebel Irhoud, Maroc",
      !sil ? "une grotte, en coupe : le plus profond est le plus ancien" : p.glow > 0.5 ? "plus il brille, plus il a reçu d’énergie" : p.flam > 0.5 ? "un feu le vide de son énergie" : p.ch > 0 ? "chaque point rouge : un peu d’énergie piégée" : "tombé dans un feu, puis enfoui dans la même couche");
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
    setFx(this.tT, `${ent(arrondi(p.t))} ans`);
    setFx(this.nT, `il en reste ${n}`);
    const c = Math.round(p.choisi);
    if (c >= 0) { const [x, y] = place(c); this.an.setAttribute("cx", x); this.an.setAttribute("cy", y); }
    show(this.an, c >= 0 ? 1 : 0);
    this.ti.set(p.t > 60000 ? `Tes 400 atomes, après ${ent(p.t)} ans` : "400 atomes de carbone 14", c >= 0 ? "l’anneau entoure le tien" : "chaque point plein est un atome ; il se vide quand l’atome disparaît");
  },
});

/* ---------- le graphe : ta courbe, puis la vraie ---------- */
scene("trace", {
  p: { t: 0, main: 1, mini: 0, autres: 0, loi: 0, guide: 0, formule: 0 },
  build(g) {
    const { X, Y } = TR;
    this.ti = titre(g, "", "");
    axes(E("g", {}, g), X, Y, TMAX, NF, 10000, 100, (v) => ent(v), (v) => ent(v), "", "atomes restants");
    fx(g, X(TMAX) + 10, Y(0) + 58, "temps (ans)", "t-lab s-c", "end");
    this.gui = E("g", {}, g);
    // où partir, où finir ; rien sur l'allure, c'est à l'élève de la dessiner
    E("circle", { cx: X(0), cy: Y(NF), r: 15, class: "k-a nofill rd-halo", "stroke-width": 4 }, this.gui);
    fx(this.gui, X(0) + 40, Y(NF) + 6, "pose ton doigt ici", "rd-fort s-ink");
    E("line", { x1: X(TMAX), x2: X(TMAX), y1: Y(NF), y2: Y(0), class: "k-dim", "stroke-width": 2, "stroke-dasharray": "4 8" }, this.gui);
    fx(this.gui, X(TMAX) - 14, Y(NF / 2) + 8, "jusqu’à cette ligne", "rd-fort s-ink", "end");
    this.aut = E("g", {}, g);
    AUTRES.forEach((v) => E("path", { d: courbe((t) => compte(v, t), 0, TMAX, X, Y, 150), class: "nofill rd-autre" }, this.aut));
    this.loiP = E("path", { d: courbe(moyenne, 0, TMAX, X, Y), class: "k-ink nofill", "stroke-width": 4, pathLength: 1000, "stroke-dasharray": "1000 1000" }, g);
    this.for = fx(g, X(16500), Y(362), "*N*(*t*) = *N*_{0} e^{−λt}", "t-cle s-ink");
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
    const gris = v.filter((y) => y != null).length > 9 ? "en pointillé, ta courbe du début" : ""; // seulement si l'élève a tracé
    v.forEach((y, i) => { if (y == null) { der = null; return; } const x = X((TMAX * i) / (v.length - 1)); d += `${der == null ? "M" : "L"}${x.toFixed(1)} ${Y(y * NF).toFixed(1)}`; der = y; });
    this.mainP.setAttribute("d", d); show(this.mainP, p.main);
    const j = Math.round(v.length * 0.34), yl = v[j];
    if (yl != null) { this.mainL.setAttribute("x", (X((TMAX * j) / (v.length - 1)) + 12).toFixed(1)); this.mainL.setAttribute("y", (Y(yl * NF) - 16).toFixed(1)); }
    show(this.mainL, yl != null && (p.t > 0 || p.loi > 0.5) ? p.main : 0);
    let q = `M${X(0)} ${Y(NF)}`; const n = Math.max(1, Math.round(p.t / 200));
    for (let i = 1; i <= n; i++) { const t = (p.t * i) / n; q += `L${X(t).toFixed(1)} ${Y(compte(D.vie, t)).toFixed(1)}`; }
    this.vraiP.setAttribute("d", q); this.vraiD.setAttribute("cx", X(p.t)); this.vraiD.setAttribute("cy", Y(compte(D.vie, p.t)));
    show(this.vraiP, p.t > 0 ? 1 : 0); show(this.vraiD, p.t > 0 ? 1 : 0);
    if (p.mini > 0) {
      let a = "", b = "";
      for (let i = 0; i < NF; i++) { const s = `M${688 + 10.5 * (i % 20)} ${164 + 10.5 * Math.floor(i / 20)}h.01`; if (D.vie[i] > p.t) a += s; else b += s; }
      this.mV.setAttribute("d", a); this.mP.setAttribute("d", b); setFx(this.mT, `il en reste ${compte(D.vie, p.t)}`);
    }
    show(this.mini, p.mini); show(this.aut, p.autres); show(this.loiP, p.loi > 0.004 ? 1 : 0); this.loiP.style.strokeDashoffset = 1000 * (1 - p.loi); show(this.for, p.formule); show(this.gui, p.guide * (d ? (v.filter((y) => y != null).length > 1 ? 0 : 1) : 1));
    if (p.t < 1 && (p.loi > 0 || p.formule > 0)) this.ti.set("Ce que tu pensais, ce que tu sais", gris);
    else if (p.main > 0.5 && p.t > 0 && p.mini < 0.5) this.ti.set(p.formule > 0.5 ? "Une formule, et tes 400 atomes la suivent" : "Tes 400 atomes, en rouge", gris);
    else if (p.loi > 0.5) this.ti.set("Des milliards d’atomes", "il ne reste qu’une seule courbe");
    else if (p.autres > 0.5) this.ti.set("Dix foules de 400 atomes", "la tienne en rouge, neuf autres en gris");
    else if (p.mini > 0.5) this.ti.set("Ta courbe, et la vraie", "en rouge, tes 400 atomes");
    else this.ti.set("Combien en restera-t-il ?", "à toi de tracer la courbe, avant de la voir");
  },
});

/* ---------- ce qui part en une minute ----------
   Un élément plus rapide : 1 000 atomes, 1 chance sur 10 de partir dans la minute. Deux tranches d'une minute, l'une au début,
   l'autre quand il en reste 500 ; la chute de la seconde n'est dessinée qu'après la réponse. */
scene("tranches", {
  p: { rv: 0 },
  build(g) {
    const X = (m) => 130 + 74 * m, Y = (n) => 590 - (424 * n) / 1000, f = (m) => 1000 * 0.9 ** m, m5 = Math.log(0.5) / Math.log(0.9);
    titre(g, "Un autre élément, plus rapide", "ce qu’il en reste, minute après minute");
    axes(E("g", {}, g), X, Y, 10, 1000, 2, 250, (v) => ent(v), (v) => ent(v), "", "");
    fx(g, X(0), Y(1000) - 40, "atomes restants", "t-lab s-c"); fx(g, X(10) + 10, Y(0) + 58, "temps (min)", "t-lab s-c", "end");
    this.rv = E("g", {}, g); this.qu = E("g", {}, g);
    [[0, "100 partent"], [m5, "50 partent"]].forEach(([m, l], i) => {
      E("rect", { x: X(m), y: Y(f(m)), width: 74, height: Y(0) - Y(f(m)), class: "gr-c1" }, g);
      fx(g, X(m) + 37, Y(0) - 14, "1 min", "t-lab s-c", "middle");
      E("circle", { cx: X(m), cy: Y(f(m)), r: 6.5, class: "s-ink" }, g);
      if (i) fx(g, X(m) + 4, Y(f(m)) - 18, "il en reste 500", "rd-fort s-ink");
      const d = i ? this.rv : g;
      E("path", { d: `M${X(m)} ${Y(f(m))}H${X(m + 1) + 8}`, class: "k-dim nofill", "stroke-width": 1.8, "stroke-dasharray": "5 6" }, d);
      E("line", { x1: X(m + 1) + 4, x2: X(m + 1) + 4, y1: Y(f(m)), y2: Y(f(m + 1)), class: "k-a", "stroke-width": 6 }, d);
      if (!i) fx(d, X(m + 1) + 18, (Y(f(m)) + Y(f(m + 1))) / 2 + 8, l, "rd-fort s-a");
      else [[d, l], [this.qu, "combien partent ?"]].forEach(([q, w]) => fx(q, X(m + 1) + 12, Y(f(m + 1)) + 74, w, "rd-fort s-a")); // sous la courbe
    });
    E("path", { d: courbe(f, 0, 10, X, Y), class: "k-ink nofill", "stroke-width": 4 }, g);
  },
  render() { show(this.rv, this.p.rv); show(this.qu, 1 - this.p.rv); },
});

/* ---------- l'expérience qui tranche ---------- */
scene("four", {
  p: { rv: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    const pot = (x, y, l, n) => {
      const q = E("g", {}, g);
      E("rect", { x: x - 40, y: y - 42, width: 80, height: 96, rx: 9, class: "cell k-ink", "stroke-width": 2.5 }, q);
      E("rect", { x: x - 34, y: y - 58, width: 68, height: 16, rx: 4, class: "s-ink" }, q);
      for (let i = 0; i < n; i++) E("circle", { cx: x - 26 + 13 * (i % 5), cy: y + 42 - 13 * Math.floor(i / 5), r: 5, class: "at" }, q);
      if (l) fx(q, x, y + 86, l, "t-lab s-ink", "middle");
      return q;
    };
    // le four : sa porte, sa chaleur
    E("rect", { x: 646, y: 138, width: 262, height: 178, rx: 12, class: "gr-roche" }, g);
    E("rect", { x: 676, y: 164, width: 202, height: 126, rx: 6, class: "gr-vide" }, g);
    fx(g, 777, 350, "un four", "t-lab s-ink", "middle");
    this.ch = E("g", {}, g);
    [704, 850].forEach((x) => E("path", { d: `M${x} 280c-12 -14 12 -26 0 -40s12 -26 0 -40`, class: "k-a nofill", "stroke-width": 3.5, "stroke-linecap": "round" }, this.ch));
    pot(140, 224, "", 30); this.mob = pot(320, 224, "", 30); this.mobL = fx(g, 230, 310, "iode 131", "t-lab s-ink", "middle"); this.aut = pot(500, 224, "carbone 14", 30);
    this.autL = this.aut.querySelector("text");
    // ce qu'on mesure : les deux courbes se confondent
    this.gr = E("g", {}, g);
    const X = (t) => 160 + 700 * t, Y = (v) => 636 - 196 * v, f = (t) => 2 ** (-2.4 * t);
    E("path", { d: `M160 424V636H880`, class: "k-dim nofill", "stroke-width": 1.8 }, g);
    fx(g, 176, 432, "activité", "t-lab s-c"); fx(g, 880, 668, "temps", "t-lab s-c", "end");
    this.at = fx(g, 520, 540, "que va-t-on mesurer ?", "t-lab s-c", "middle");
    E("path", { d: courbe(f, 0, 1, X, Y), class: "k-ink nofill", "stroke-width": 9, "stroke-opacity": 0.28 }, this.gr);
    E("path", { d: courbe(f, 0, 1, X, Y), class: "k-a nofill", "stroke-width": 3.5, "stroke-dasharray": "12 9" }, this.gr);
    fx(this.gr, 420, 480, "chauffé ou non : la même courbe", "rd-fort s-ink");
  },
  render() {
    const r = ctx.ease(clamp(this.p.rv * 2, 0, 1)), m = clamp(this.p.rv * 2 - 1, 0, 1);
    this.mob.setAttribute("transform", `translate(${(457 * r).toFixed(1)} ${(6 * r).toFixed(1)})`);
    show(this.aut, 1 - 0.75 * r); this.mobL.setAttribute("x", 230 - 90 * r); show(this.ch, r); show(this.gr, m); show(this.at, 1 - clamp(m * 3, 0, 1));
    this.ti.set(m > 0.5 ? "La chaleur ne change rien" : "Des échantillons, et un four", m > 0.5 ? "en gris, l’échantillon témoin ; en rouge, celui qu’on chauffe" : "un détecteur mesure l’activité de chacun");
  },
});

/* ---------- trois métiers, trois horloges ---------- */
scene("metiers", {
  p: { n: 3 },
  build(g) {
    titre(g, "La même courbe, trois métiers", "seule la durée d’une demi-vie change");
    this.col = [["l’iode 131", "8 jours", "le physicien médical"], ["le carbone 14", `${ent(T14)} ans`, "l’archéologue"], ["le potassium 40", "1,25 milliard d’années", "le géologue"]].map(([a, b, c], i) => {
      const x0 = 52 + 306 * i, X = (t) => x0 + 10 + 262 * t, Y = (v) => 440 - 220 * v, q = E("g", {}, g), h = 1 / 3.2;
      fx(q, x0 + 141, 168, a, "rd-fort s-ink", "middle");
      E("path", { d: `M${X(0)} 208V440H${X(1)}`, class: "k-dim nofill", "stroke-width": 1.8 }, q);
      E("path", { d: `M${X(0)} ${Y(0.5)}H${X(h)}V440`, class: "k-dim nofill", "stroke-width": 1.8, "stroke-dasharray": "5 6" }, q);
      E("path", { d: courbe((t) => 2 ** (-t / h), 0, 1, X, Y, 80), class: "k-ink nofill", "stroke-width": 4 }, q);
      E("path", { d: `M${X(0) + 2} 452v7H${X(h) - 2}v-7`, class: "k-a nofill", "stroke-width": 2.4 }, q);
      fx(q, X(0), 492, b, "rd-fort s-a");
      fx(q, x0 + 141, 548, c, "t-lab s-ink", "middle");
      return q;
    });
  },
  render() { this.col.forEach((q, i) => show(q, clamp(this.p.n - i, 0, 1))); },
});

/* ---------- la loi : marches, pentes, tangente ---------- */
scene("loi", {
  p: { curve: 1, st1: 0, st2: 0, st3: 0, st4: 0, stSym: 0, stN: 0, nom: 0, n0: 0, pente: 0, chif: 0, th: 0, tan: 0, ans: 1, usee: 0 },
  build(g) {
    const X = (t) => 120 + (780 * t) / TMAX, Y = (v) => 590 - (424 * v) / NF, th = T14, tau = T14 / Math.LN2;
    this.ti = titre(g, "", "");
    // sans dates (`ans` à 0) : la même allure vaut pour un autre élément, dont l'horloge va à une autre vitesse
    axes(E("g", {}, g), X, Y, TMAX, NF, 10000, 100, () => "", (v) => ent(v), "", "");
    fx(g, X(0), Y(NF) - 40, "*N* : atomes restants", "t-lab s-c");
    this.dates = E("g", {}, g);
    [0, 10000, 20000, 30000].forEach((v) => fx(this.dates, X(v) + (v === TMAX ? 14 : 0), Y(0) + 26, ent(v), "t-sous", v === TMAX ? "end" : "middle"));
    fx(this.dates, X(TMAX) + 10, Y(0) + 58, "*t* (ans)", "t-lab s-c", "end");
    this.sansDates = fx(g, X(TMAX) + 10, Y(0) + 34, "temps", "t-lab s-c", "end");
    this.cv = E("path", { d: courbe(moyenne, 0, TMAX, X, Y), class: "k-ink nofill", "stroke-width": 4 }, g);
    this.stairs = [1, 2, 3, 4].map((n) => {
      const sg = E("g", {}, g), x = X(n * th), y = Y(NF / 2 ** n), x0 = X((n - 1) * th);
      E("path", { d: `M${X(0)} ${y}H${x}V${Y(0)}`, class: "k-dim nofill", "stroke-dasharray": "5 6", "stroke-width": 1.8 }, sg);
      E("circle", { cx: x, cy: y, r: 6.5, class: "s-ink" }, sg);
      E("path", { d: `M${x0 + 3} 640v7H${x - 3}v-7`, class: "k-a nofill", "stroke-width": 2.4 }, sg);
      return { g: sg, dur: fx(sg, (x0 + x) / 2, 674, "", "t-lab s-a", "middle"), lab: fx(sg, x + 12, y - 12, "", "rd-fort s-ink"), num: String(NF / 2 ** n), sym: `*N*_{0}/${2 ** n}` };
    });
    // « s'ils s'usaient » : la deuxième moitié partirait plus vite, la marche serait plus étroite. Rien de tel dans les mesures.
    this.us = E("g", {}, g);
    const U = 3000, xu = X(th + U), yu = Y(NF / 4);
    E("path", { d: courbe((t) => (NF / 2) * 2 ** (-(((t - th) / U) ** 1.6)), th, th + 2.6 * U, X, Y, 90), class: "k-a nofill", "stroke-width": 3.5, "stroke-dasharray": "9 7" }, this.us);
    E("circle", { cx: xu, cy: yu, r: 6.5, class: "s-a" }, this.us);
    E("path", { d: `M${xu + 3} ${yu - 9}L${X(12600)} ${Y(222)}`, class: "k-a nofill", "stroke-width": 1.6 }, this.us);
    fx(this.us, X(12800), Y(232), "s’ils s’usaient :", "rd-fort s-a"); fx(this.us, X(12800), Y(232) + 26, "une marche plus étroite", "rd-fort s-a");
    this.n0L = fx(g, X(0) + 22, Y(NF) + 8, `*N*_{0} = ${NF}`, "rd-fort s-ink");
    // la pente à un instant : proportionnelle à ce qui reste. À N/2, elle est deux fois plus douce.
    this.pg = E("g", {}, g); this.pc = E("g", {}, g);
    [0, th].forEach((t) => {
      const N = moyenne(t), s = -N / tau, a = t ? 2600 : 0, b = 2600;
      E("line", { x1: X(t - a), y1: Y(N - s * a), x2: X(t + b), y2: Y(N + s * b), class: "k-a", "stroke-width": 4, "stroke-linecap": "round" }, this.pg);
      E("circle", { cx: X(t), cy: Y(N), r: 6.5, class: "s-ink" }, this.pg);
      fx(this.pc, X(t) + (t ? 34 : 92), Y(N) + (t ? -26 : 44), `${ent((N / tau) * 1000)} par millénaire`, "rd-fort s-a");
    });
    this.thL = fx(g, X(th) + 16, Y(NF / 2) - 40, `*t*_{1/2} = ln 2 / λ`, "rd-fort s-ink");
    this.tg = E("g", {}, g);
    E("line", { x1: X(0), y1: Y(NF), x2: X(tau), y2: Y(0), class: "k-a", "stroke-width": 3 }, this.tg);
    E("line", { x1: X(tau), x2: X(tau), y1: Y(NF / Math.E), y2: Y(0), class: "k-dim", "stroke-dasharray": "5 6", "stroke-width": 1.8 }, this.tg);
    E("circle", { cx: X(tau), cy: Y(NF / Math.E), r: 6.5, class: "s-ink" }, this.tg);
    fx(this.tg, X(tau) + 16, Y(NF / Math.E) - 12, "il reste 37 %", "rd-fort s-ink");
    fx(this.tg, X(tau) + 12, Y(0) - 14, "τ", "t-cle s-a");
    fx(this.tg, X(tau) + 16, Y(NF / Math.E) - 54, `τ = 1/λ ≈ ${ent(Math.round(tau / 10) * 10)} ans`, "rd-fort s-a");
  },
  render() {
    const p = this.p, ops = [p.st1, p.st2, p.st3, p.st4];
    show(this.cv, p.curve); show(this.dates, p.ans); show(this.sansDates, 1 - p.ans);
    this.stairs.forEach((s, i) => { setFx(s.lab, p.stSym < 0.5 ? s.num : i === 3 && p.stN > 0.5 ? "*N*_{0}/2^{n}" : s.sym); setFx(s.dur, p.nom > 0.5 ? "*t*_{1/2}" : `${ent(T14)} ans`); show(s.g, ops[i]); show(s.lab, i === 0 && p.th > 0.5 ? 0 : 1); });
    show(this.us, p.usee); show(this.n0L, p.n0); show(this.pg, p.pente); show(this.pc, p.pente * p.chif); show(this.thL, p.th); show(this.tg, p.tan);
    if (p.usee > 0.5) this.ti.set("Des atomes qui ne s’usent pas", "en trait plein, ce qu’on mesure");
    else if (p.tan > 0.5) this.ti.set("La tangente à l’origine", "elle coupe l’axe des temps en τ");
    else if (p.pente > 0.5) this.ti.set("La pente suit la hauteur", p.chif > 0.5 ? "deux fois moins d’atomes, deux fois moins de départs" : "plus il en reste, plus la courbe descend vite");
    else if (p.th > 0.5) this.ti.set("La demi-vie, calculée", "la largeur d’une marche");
    else if (ops.some((o) => o > 0.5)) this.ti.set(p.nom > 0.5 ? "Les marches de la demi-vie" : "Combien de temps pour la moitié ?", p.nom > 0.5 ? "la moitié, puis la moitié de la moitié…" : "la largeur de la marche le dit");
    else this.ti.set("La courbe des atomes", p.ans > 0.5 ? "ce que le hasard donne en moyenne" : "la même allure pour tous les noyaux radioactifs");
  },
});
}
