/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « décroissance radioactive » (V4) : l'horloge du
 * carbone 14, le choix du radioélément, la figure du sujet 2022 (iode 131),
 * les énoncés du bac (iridium 2024, iode 2022, plutonium 2021).
 */
import { T14, LIM14, milliards, IRHOUD, T_TRITIUM, T_K40, T_I, A0_I, T95, N0_I, ageC14, IRID, LAM_PU, fr, ent, sig3, sciF } from "./radioactivite-outils";

export function scenesC(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { fx, setFx, titre, courbe, axes, symb } = O;

/* ---------- l'horloge du carbone 14 ---------- */
scene("horloge", {
  p: { curve: 0, st: 0, r: 30, line: 0, age: 0, xmax: 40000, irh: 0 },
  build(g) {
    this.ti = titre(g, "L’horloge du carbone 14", "");
    this.ax = E("g", {}, g);
    this.band = E("rect", { y: 150, height: 440, class: "band" }, g);
    this.bandL = fx(g, 0, 262, `le carbone 14 date jusqu’à environ ${ent(LIM14)} ans`, "t-lab s-ink");
    this.cv = E("path", { class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000" }, g);
    this.st = [1, 2, 3, 4].map((n) => {
      const sg = E("g", {}, g);
      return { g: sg, h: E("line", { class: "k-dim", "stroke-dasharray": "5 6", "stroke-width": 1.6 }, sg), v: E("line", { class: "k-dim", "stroke-dasharray": "5 6", "stroke-width": 1.6 }, sg), dot: E("circle", { r: 5, class: "s-ink" }, sg), lab: fx(sg, 0, 0, n === 1 ? `*t*_{1/2} = ${ent(T14)} ans` : `${n} *t*_{1/2}`, "t-lab s-ink") };
    });
    // la mesure de l'élève : une ligne rouge (le seul objet rouge avec la bande)
    this.lnG = E("g", {}, g);
    this.lnH = E("line", { class: "k-a", "stroke-width": 2.4 }, this.lnG); this.lnV = E("line", { class: "k-a", "stroke-width": 2.4, "stroke-dasharray": "7 5" }, this.lnG);
    this.lnD = E("circle", { r: 7, class: "s-a" }, this.lnG);
    this.lnR = fx(this.lnG, 124, 0, "", "rd-fort s-ink");
    this.lnA = fx(g, 0, 662, "", "rd-fort s-ink", "middle");
    this.irM = E("line", { y1: 150, y2: 590, class: "k-ink", "stroke-width": 2, "stroke-dasharray": "8 6" }, g);
    this.irL = fx(g, 0, 190, `Jebel Irhoud : ≈ ${ent(IRHOUD)} ans`, "rd-fort s-ink", "end");
  },
  render() {
    const p = this.p, X = (t) => 110 + (760 * t) / p.xmax, Y = (v) => 590 - (440 * v) / 100;
    if (this._ax !== p.xmax) { this._ax = p.xmax; axes(this.ax, X, Y, p.xmax, 100, p.xmax > 60000 ? 50000 : 10000, 25, (v) => ent(v), (v) => `${v} %`, "*t* (ans)", "activité, en % de celle d’un bois vivant"); }
    this.cv.setAttribute("d", courbe((t) => 100 * 2 ** (-t / T14), 0, p.xmax, X, Y, 400)); this.cv.style.strokeDashoffset = 1000 * (1 - p.curve);
    const so = p.st * (1 - p.irh);
    this.st.forEach((s, i) => {
      const n = i + 1, x = X(n * T14), y = Y(100 / 2 ** n);
      s.h.setAttribute("x1", X(0)); s.h.setAttribute("x2", x); s.h.setAttribute("y1", y); s.h.setAttribute("y2", y);
      s.v.setAttribute("x1", x); s.v.setAttribute("x2", x); s.v.setAttribute("y1", y); s.v.setAttribute("y2", Y(0));
      s.dot.setAttribute("cx", x); s.dot.setAttribute("cy", y);
      s.lab.setAttribute("x", x + 10); s.lab.setAttribute("y", y - 10); show(s.g, so);
    });
    const r = clamp(p.r, 1, 99), tr = ageC14(r), xr = X(tr), yr = Y(r);
    this.lnH.setAttribute("x1", X(0)); this.lnH.setAttribute("x2", xr); this.lnH.setAttribute("y1", yr); this.lnH.setAttribute("y2", yr);
    this.lnV.setAttribute("x1", xr); this.lnV.setAttribute("x2", xr); this.lnV.setAttribute("y1", yr); this.lnV.setAttribute("y2", Y(0));
    this.lnD.setAttribute("cx", xr); this.lnD.setAttribute("cy", yr);
    setFx(this.lnR, `*a* / *a*_{0} = ${Math.round(r)} %`); this.lnR.setAttribute("y", yr - 12);
    setFx(this.lnA, `*t* ≈ ${ent(Math.round(tr / 10) * 10)} ans`); this.lnA.setAttribute("x", clamp(xr, 190, 820).toFixed(1));
    show(this.lnG, Math.max(p.line, p.age) * (1 - p.irh)); show(this.lnA, p.age * (1 - p.irh));
    const io = clamp(p.irh * 2 - 1, 0, 1);
    this.band.setAttribute("x", X(0)); this.band.setAttribute("width", Math.max(0, X(LIM14) - X(0)).toFixed(1)); show(this.band, 0.7 * io);
    this.bandL.setAttribute("x", X(LIM14) + 12); show(this.bandL, io);
    this.irM.setAttribute("x1", X(IRHOUD)); this.irM.setAttribute("x2", X(IRHOUD)); this.irL.setAttribute("x", X(IRHOUD) - 12);
    show(this.irM, io); show(this.irL, io);
    this.ti.set(p.irh > 0.5 ? `Et pour ${ent(IRHOUD)} ans ?` : "L’horloge du carbone 14", p.irh > 0.5 ? "la portée de l’horloge, et l’âge de Jebel Irhoud" : p.age > 0.5 || p.line > 0.5 ? "l’activité mesurée donne l’âge" : "à la mort, le carbone 14 n’est plus renouvelé");
  },
});

/* ---------- choisir le radioélément : une demi-vie à l'échelle de l'âge ---------- */
const LX = (a) => 120 + 76 * Math.log10(a);
const RADIO = [
  { nom: "tritium", t: T_TRITIUM, tl: `${fr(T_TRITIUM, 1)} ans`, y: 230, c: "f-c k-dim" },
  { nom: "carbone 14", t: T14, tl: `${ent(T14)} ans`, y: 330, c: "f-a k-a" },
  { nom: "potassium 40", t: T_K40, tl: milliards(T_K40, 2), y: 430, c: "f-b k-ink" },
];
const OBJETS = [
  { t: "un foyer de 10 000 ans", a: 1e4, y: 620 },
  { t: `Jebel Irhoud : ${ent(IRHOUD)} ans`, a: IRHOUD, y: 586 },
  { t: "une roche de 2 milliards d’années", a: 2e9, y: 654 },   // sa propre rangée : au téléphone, elle sortait à droite ou touchait le foyer
  { t: "un vin de 10 ans", a: 10, y: 586, vin: true },
];
scene("choix", {
  p: { obj: 0, vin: 0 },
  build(g) {
    this.ti = titre(g, "Choisir son horloge", "");
    E("line", { x1: LX(1), x2: LX(1e10), y1: 500, y2: 500, class: "k-dim", "stroke-width": 1.5 }, g);
    [[1, "1 an"], [100, "100 ans"], [1e4, "10 000 ans"], [1e6, "1 million"], [1e8, "100 millions"], [1e10, "10 milliards"]].forEach(([a, l]) => { E("line", { x1: LX(a), x2: LX(a), y1: 500, y2: 507, class: "k-dim" }, g); fx(g, LX(a), 528, l, "t-sous", "middle"); });
    RADIO.forEach((r) => {
      const x0 = LX(Math.max(1, r.t / 10)), x1 = LX(Math.min(1e10, r.t * 10));
      E("rect", { x: x0, y: r.y - 14, width: x1 - x0, height: 28, rx: 4, class: r.c, "stroke-width": 1.5 }, g);
      E("line", { x1: LX(r.t), x2: LX(r.t), y1: r.y - 20, y2: r.y + 20, class: "k-ink", "stroke-width": 2.5 }, g);
      const lx = r.t > 1e8 ? x1 : x0;
      fx(g, lx, r.y - 26, `${r.nom} : *t*_{1/2} = ${r.tl}`, "rd-fort s-ink", r.t > 1e8 ? "end" : "start");
    });
    this.objs = OBJETS.map((o) => {
      const og = E("g", {}, g), x = LX(o.a);
      // un repère qui traverse chaque rangée (sans couper les noms des radioéléments, posés au-dessus)
      RADIO.forEach((r) => E("line", { x1: x, x2: x, y1: r.y - 20, y2: r.y + 20, class: "k-ink", "stroke-width": 1.5, "stroke-dasharray": "3 4" }, og));
      // sous l'axe, le repère s'interrompt à la hauteur des graduations (« 10 000 ans »)
      E("line", { x1: x, x2: x, y1: 538, y2: 562, class: "k-ink", "stroke-width": 1.5, "stroke-dasharray": "3 4" }, og);
      E("circle", { cx: x, cy: 500, r: 6, class: "s-ink" }, og);
      fx(og, clamp(x, 160, 715), o.y, o.t, "t-lab s-ink", "middle");
      return { g: og, vin: o.vin };
    });
  },
  render() {
    const p = this.p;
    this.ti.set("Choisir son horloge", p.vin > 0.5 ? "une demi-vie du même ordre que l’âge à mesurer" : "trois radioéléments, trois demi-vies");
    this.objs.forEach((o, i) => show(o.g, o.vin ? p.vin : clamp(p.obj * 3 - i, 0, 1)));
  },
});

/* ---------- au bac : la figure 3 du sujet 2022 (iode 131) ---------- */
scene("bac", {
  p: { curve: 1, th: 0, r5: 0, t95: 0 },
  build(g) {
    const X = (t) => 150 + 17.5 * t, Y = (a) => 560 - 80 * a;
    this.ti = titre(g, "Sujet du bac 2022 : l’iode 131", "figure 3 : l’activité *a*(*t*) de la dose injectée");
    for (let t = 4; t <= 40; t += 4) E("line", { x1: X(t), x2: X(t), y1: Y(0), y2: Y(5), class: "k-line", "stroke-width": t % 8 ? 0.6 : 1.2 }, g);
    for (let a = 0.5; a <= 5; a += 0.5) E("line", { x1: X(0), x2: X(40), y1: Y(a), y2: Y(a), class: "k-line", "stroke-width": a % 1 ? 0.6 : 1.2 }, g);
    axes(E("g", {}, g), X, Y, 40, 5, 8, 1, (v) => String(v), (v) => String(v), "*t* (jours)", "*a* (10^{6} Bq)");
    E("path", { d: courbe((t) => (A0_I / 1e6) * 2 ** (-t / T_I), 0, 40, X, Y, 200), class: "k-ink nofill", "stroke-width": 3 }, g);
    this.thG = E("g", {}, g);
    E("polyline", { points: `${X(0)},${Y(2)} ${X(T_I)},${Y(2)} ${X(T_I)},${Y(0)}`, class: "k-a nofill", "stroke-width": 2.2, "stroke-dasharray": "7 5" }, this.thG);
    E("circle", { cx: X(T_I), cy: Y(2), r: 6, class: "s-a" }, this.thG);
    fx(this.thG, X(T_I) + 14, Y(2) - 14, "*a* = *a*_{0}/2 à *t* = 8 jours", "rd-fort s-ink");
    // ce qui reste, sans la date : elle est à calculer
    this.r5 = E("g", {}, g);
    E("line", { x1: X(0), x2: X(40), y1: Y(0.2), y2: Y(0.2), class: "k-a", "stroke-width": 2.4, "stroke-dasharray": "7 5" }, this.r5);
    fx(this.r5, X(40), Y(0.2) - 40, "il reste 5 %", "rd-fort s-a", "end");
    this.t9 = E("g", {}, g);
    const a95 = (A0_I / 1e6) * 0.05;
    E("line", { x1: X(T95), x2: X(T95), y1: Y(a95), y2: Y(0), class: "k-ink", "stroke-width": 2, "stroke-dasharray": "5 5" }, this.t9);
    E("circle", { cx: X(T95), cy: Y(a95), r: 6, class: "s-ink" }, this.t9);
    fx(this.t9, X(T95), Y(a95) - 70, `*t*_{1} ≈ ${fr(T95, 1)} jours`, "rd-fort s-ink", "middle");
    fx(this.t9, X(T95), Y(a95) - 44, "il reste 5 %", "t-lab s-ink", "middle");
  },
  render() {
    const p = this.p; show(this.thG, p.th); // avec la rédaction sous les yeux, la figure est petite : son sous-titre, déjà lu, se retire
    this.ti.set("Sujet du bac 2022 : l’iode 131", p.t95 > 0.5 ? "" : "figure 3 : l’activité *a*(*t*) de la dose injectée");
    show(this.r5, p.r5); show(this.t9, p.t95); },
});

/* ---------- combien de noyaux dans une masse ? ---------- */
scene("masse", {
  p: { ok: 0 },
  build(g) {
    titre(g, "Un échantillon d’iode 131", "un millionième de gramme : combien de noyaux ?");
    E("rect", { x: 250, y: 210, width: 150, height: 250, rx: 18, class: "cell" }, g);
    E("rect", { x: 280, y: 180, width: 90, height: 34, rx: 6, class: "rulebody" }, g);
    E("circle", { cx: 325, cy: 430, r: 5, class: "s-ink" }, g);
    fx(g, 325, 500, "le grain : 1,0 µg", "t-lab s-ink", "middle");
    fx(g, 470, 270, "*m* = 1,0 µg", "t-lab s-ink"); this.cv = fx(g, 588, 270, "= 1,0 × 10^{−6} g", "t-lab s-a");
    fx(g, 470, 320, "*M* = 131 g·mol^{−1}", "t-lab s-ink");
    fx(g, 470, 370, "*N*_{A} = 6,02 × 10^{23} mol^{−1}", "t-lab s-ink");
    this.res = fx(g, 470, 446, `*N*_{0} ≈ ${sciF(N0_I)} noyaux`, "t-cle s-a");
  },
  render() { show(this.res, this.p.ok); show(this.cv, this.p.ok); },
});

/* ---------- les énoncés : ce que le sujet donne, et rien de plus ---------- */
scene("sujet", {
  p: { n: 0, ok: 0, eq: 0 },
  build(g) {
    this.ti = titre(g, "", "");
    // 2024 : un fil d'iridium, son activité, sa demi-vie
    const a = E("g", {}, g);
    E("path", { d: "M170 330C210 250 250 410 290 330S370 250 410 330", class: "k-ink nofill", "stroke-width": 9, "stroke-linecap": "round" }, a);
    [[190, 246, -20], [290, 262, 0], [390, 246, 20]].forEach(([x, y, d]) => E("path", { d: `M${x} ${y}l${d} -44`, class: "k-a nofill", "stroke-width": 3, "stroke-linecap": "round", "marker-end": "url(#rarwA)" }, a));
    fx(a, 290, 450, "un fil d’iridium 192", "t-lab s-ink", "middle");
    fx(a, 500, 270, "*a*_{0} = 1,08 × 10^{−2} Bq", "t-cle s-ink");
    fx(a, 500, 326, "*t*_{1/2} = 74 jours", "t-cle s-ink"); fx(a, 552, 366, "= 6,3936 × 10^{6} s", "t-cle s-ink");
    this.res = fx(a, 500, 446, `*N*_{0} ≈ ${sciF(IRID.a0 / IRID.lam)} noyaux`, "t-cle s-a");
    // 2022 : le noyau père, et le tableau d'isotopes de l'énoncé
    const b = E("g", {}, g);
    const q = this.q = E("g", {}, b);
    symb(q, 300, 210, 131, 53, "I"); fx(q, 346, 208, "→  ?", "t-cle s-ink");
    const tab = this.tab = E("g", {}, b);
    // la réponse, écrite en grand quand l'élève compare : la scène a alors rétréci
    const r = this.eq = E("g", { transform: "translate(500 380) scale(1.7)" }, b);
    symb(r, -190, 0, 131, 53, "I"); fx(r, -148, -2, "→", "t-cle s-ink"); symb(r, -22, 0, 131, 54, "Xe"); fx(r, 62, -2, "+", "t-cle s-ink"); symb(r, 160, 0, 0, -1, "e");
    [["Tellure", [131, 132], 52, "Te"], ["Xénon", [130, 131], 54, "Xe"], ["Césium", [127, 132], 55, "Cs"]].forEach(([nom, As, Z, X], i) => {
      const x = 130 + 250 * i;
      E("rect", { x, y: 300, width: 240, height: 200, rx: 10, class: "cell" }, tab);
      fx(tab, x + 120, 340, nom, "rd-fort s-ink", "middle");
      As.forEach((A, k) => symb(tab, x + 66 + 104 * k, 426, A, Z, X));
    });
    fx(tab, 500, 548, "le tableau de l’énoncé : quelques isotopes", "t-lab s-c", "middle");
    // 2021 : le stimulateur, sa sonde, le cœur
    const c = E("g", {}, g);
    E("path", { d: "M330 236H410C424 236 430 244 430 256V276C470 276 482 306 482 346C482 412 436 446 370 446S258 412 258 346C258 306 270 276 310 276V256C310 244 316 236 330 236Z", class: "cell k-ink", "stroke-width": 3 }, c);
    E("line", { x1: 292, x2: 448, y1: 276, y2: 276, class: "k-ink", "stroke-width": 2 }, c);
    fx(c, 370, 356, "plutonium", "t-lab s-ink", "middle"); fx(c, 370, 384, "238", "t-lab s-ink", "middle");
    E("path", { d: "M430 256C520 236 540 330 610 340S676 372 690 398", class: "k-dim nofill", "stroke-width": 5, "stroke-linecap": "round" }, c);
    E("path", { d: "M700 470C640 430 606 392 606 346C606 312 632 290 660 290C680 290 694 302 700 318C706 302 720 290 740 290C768 290 794 312 794 346C794 392 760 430 700 470Z", class: "k-a nofill", "stroke-width": 4, "stroke-linejoin": "round" }, c);
    fx(c, 370, 490, "le stimulateur", "t-lab s-ink", "middle"); fx(c, 700, 510, "le cœur", "t-lab s-ink", "middle");
    fx(c, 500, 580, `λ ≈ ${fr(LAM_PU * 1000, 2)} × 10^{−3} an^{−1}`, "t-cle s-ink", "middle");
    this.vues = [a, b, c];
  },
  render() {
    const i = clamp(Math.round(this.p.n), 0, 2);
    this.vues.forEach((q, k) => show(q, k === i ? 1 : 0)); show(this.res, this.p.ok);
    show(this.q, 1 - this.p.eq); show(this.tab, 1 - this.p.eq); show(this.eq, this.p.eq);
    this.ti.set(["Sujet du bac 2024 : l’iridium 192", "Sujet du bac 2022 : l’iode 131", "Sujet du bac 2021 : le plutonium 238"][i], ["une source utilisée pour soigner des tumeurs", this.p.eq > 0.5 ? "le xénon 131" : "quel noyau est produit ?", "l’énergie de ses désintégrations fait battre l’appareil"][i]);
  },
});

/* ---------- le diagramme (N, Z) ----------
   N en abscisse, Z en ordonnée (la convention des cours marocains). La vallée passe par des
   noyaux stables réels ; le point est l'étain 132 (Z = 50, N = 82), très à droite de l'étain
   stable (N ≈ 69). La flèche β⁻ (N − 1, Z + 1) est grossie cinq fois pour se voir. */
scene("nz", {
  p: { pt: 1, fl: 0, dom: 0, iso: 0 },
  build(g) {
    titre(g, "Le diagramme (*N*, *Z*)", "chaque noyau est un point : neutrons en abscisse, protons en ordonnée");
    const L = 190, R = 850, T = 160, B = 590, X = (n) => L + ((R - L) * n) / 150, Y = (z) => B - ((B - T) * z) / 100;
    E("line", { x1: L, y1: B, x2: R, y2: B, class: "k-ink", "stroke-width": 2 }, g);
    E("line", { x1: L, y1: T, x2: L, y2: B, class: "k-ink", "stroke-width": 2 }, g);
    E("line", { x1: X(0), y1: Y(0), x2: X(100), y2: Y(100), class: "k-dim", "stroke-width": 1.5, "stroke-dasharray": "7 7" }, g);
    const val = [[2, 2], [10, 10], [20, 20], [36, 30], [51, 40], [69, 50], [84, 60], [103, 70], [126, 82]];
    const d = val.map(([n, z], i) => `${i ? "L" : "M"}${X(n).toFixed(1)} ${Y(z).toFixed(1)}`).join(" ");
    E("path", { d, class: "k-ink nofill", "stroke-width": 22, "stroke-opacity": 0.14, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    E("path", { d, class: "k-ink nofill", "stroke-width": 3, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    fx(g, R, B + 40, "*N* (neutrons)", "t-lab s-ink", "end");
    fx(g, L - 14, T - 14, "*Z* (protons)", "t-lab s-ink", "middle");
    fx(g, X(70), Y(86), "*N* = *Z*", "t-lab s-dim", "end");
    fx(g, X(132), Y(90), "vallée de stabilité", "t-lab s-ink", "middle");
    this.pt = E("g", {}, g);
    E("circle", { cx: X(82), cy: Y(50), r: 9, class: "s-a" }, this.pt);
    fx(this.pt, X(82) + 18, Y(50) + 26, "trop de neutrons", "t-lab s-a");
    this.fl = E("g", {}, g);
    const x2 = X(82 - 5), y2 = Y(50 + 5); // grossie cinq fois : sa pointe touche la vallée
    E("line", { x1: X(82), y1: Y(50), x2, y2, class: "k-a", "stroke-width": 3 }, this.fl);
    E("path", { d: `M${x2} ${y2} l14 2 l-10 10 z`, class: "s-a" }, this.fl);
    fx(this.fl, X(82) + 18, Y(50) + 56, "β^{−} : *N* − 1, *Z* + 1 (flèche agrandie)", "t-lab s-a");
    // l'étain 120 : même Z, douze neutrons de moins
    this.iso = E("g", {}, g);
    E("line", { x1: X(0), x2: X(82), y1: Y(50), y2: Y(50), class: "k-a", "stroke-width": 2, "stroke-dasharray": "6 6" }, this.iso);
    E("circle", { cx: X(70), cy: Y(50), r: 9, class: "s-ink" }, this.iso);
    fx(this.iso, X(3), Y(50) - 14, "*Z* = 50 : l’étain", "rd-fort s-a"); fx(this.iso, X(70) - 6, Y(50) - 24, "étain 120", "rd-fort s-ink", "end");
    this.dom = E("g", {}, g);
    fx(this.dom, X(6), Y(66), "trop de protons : β^{+}", "t-lab s-ink");
    fx(this.dom, X(140), Y(96) - 34, "*Z* > 82 : α", "t-lab s-ink", "middle");
  },
  render() { show(this.pt, this.p.pt); show(this.fl, this.p.fl); show(this.dom, this.p.dom); show(this.iso, this.p.iso); },
});
}
