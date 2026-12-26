/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La poussière de la fougère », première moitié :
 *   · `terrain` : la feuille vue de dos, le grain semé, la lame, les gamètes, la jeune fougère ;
 *   · `roue`    : la figure-clé (chaîne à plat ou cercle, traits, symboles, repères à légender) ;
 *   · `trio`    : les trois vies, trois petites roues.
 * Les dessins et la géométrie viennent de cycles-outils.js, les mêmes que ceux des exercices.
 */
import { PAL_SCENE as C, traceRoue, chemin, lerp, clamp, fleche, cellule, fronde, fougere, lame, homme, feuille, asque, ascospores, filaments } from "./cycles-outils";

/** Les sept repères du cercle des corrigés : place sur le cercle (s, écart), légende, indice qui ne la donne pas. */
export const REPERES_SYMB = [
  { s: 0.75, d: 40, t: "haplophase (n)", i: "Compte les traits, à cet endroit du cercle." },
  { s: 0.25, d: 42, t: "diplophase (2n)", i: "Compte les traits, à cet endroit du cercle." },
  { s: 0.485, d: 64, t: "méiose", i: "Avant ce signe, deux traits. Après, un seul. Que s’est-il passé ?" },
  { s: 0.57, d: 58, t: "spores", i: "Que font ces cellules : germer ou s’unir ?" },
  { s: 0.905, d: 92, t: "gamètes", i: "Deux traits arrivent ensemble : que vont faire ces cellules ?" },
  { s: 0, d: 92, t: "fécondation", i: "Deux traits simples arrivent sur cette barre. Que deviennent-ils ?" },
  { s: 0.045, d: -44, t: "zygote", i: "C’est la première cellule en 2n. Quel est son nom ?" },
];
export const EN_TROP_SYMB = { "mitose": "Ce dessin ne montre que les deux événements qui changent le nombre." };
/** Les sept légendes du cercle d'Allomyces (2026 normale) : les noms du corrigé. */
export const REPERES_ALLO = [
  { s: 0.25, d: 42, t: "Thalle I (2n)", i: "Que donne la cellule née de l’union, par mitoses ?" },
  { s: 0.485, d: 64, t: "Méiose", i: "Avant ce signe, deux traits. Après, un seul." },
  { s: 0.57, d: 58, t: "a", i: "La cellule qui sort d’ici germe. Laquelle est-ce ?" },
  { s: 0.75, d: 40, t: "Thalle II (n)", i: "Quel thalle vient de la cellule (a) ?" },
  { s: 0.905, d: 92, t: "b₁ et b₂", i: "Ces cellules arrivent à deux et s’unissent. La cellule (a) s’unit-elle à une autre ?" },
  { s: 0, d: 92, t: "Fécondation", i: "Deux traits simples arrivent sur cette barre. Quel événement est-ce ?" },
  { s: 0.045, d: -44, t: "c", i: "C’est la cellule née de l’union." },
];
const REPS = { symb: REPERES_SYMB, allo: REPERES_ALLO };

/* une chaîne : [place s, nom, dessin, écart à plat (vers le haut), écart sur le cercle, place du nom à plat, sur le cercle] */
const CHAINES = {
  fougere: [
    { s: 0, nom: "cellule-œuf", ic: (x, y) => cellule(x, y, 26), dF: 62, dR: 60, nF: [0, -48], nR: [66, 62], sR: 0.05 },
    { s: 0.24, nom: "fougère", ic: (x, y) => fougere(x, y + 52, 118), dF: -92, dR: -72, nF: [0, 96], nR: [0, -84], sR: 0.25 },
    { s: 0.45, nom: "grain", ic: (x, y) => cellule(x, y, 21), dF: 62, dR: 72, nF: [0, -42], nR: [-4, -40], sR: 0.55 },
    { s: 0.65, nom: "lame", ic: (x, y) => lame(x, y, 92), dF: -88, dR: -70, nF: [0, 92], nR: [0, 88], sR: 0.75 },
    { s: 0.84, nom: "gamètes", ic: (x, y) => cellule(x - 22, y + 4, 17, C, { fl: 2.6 }) + cellule(x + 22, y - 4, 19), dF: 62, dR: 70, nF: [0, -42], nR: [8, -40], sR: 0.875 },
    { s: 1, nom: "cellule-œuf", ic: (x, y) => cellule(x, y, 26), dF: -62, dR: -60, nF: [0, 66], nR: [0, 60], sR: 1, fin: 1 },
  ],
  venturia: [
    { s: 0, nom: "cellule-œuf", ic: (x, y) => cellule(x, y, 26), dF: 62, dR: 74, nF: [0, -48], nR: [58, 58], sR: 0.035 },
    { s: 0.21, nom: "asque", ic: (x, y) => asque(x, y, 104), dF: -92, dR: 84, nF: [0, 96], nR: [70, 10], sR: 0.21 },
    { s: 0.42, nom: "ascospores", ic: (x, y) => ascospores(x, y, 84), dF: 74, dR: 74, nF: [0, -58], nR: [-20, 66], sR: 0.38 },
    { s: 0.64, nom: "champignon", ic: (x, y) => feuille(x, y, 118), dF: -92, dR: -92, nF: [0, 98], nR: [0, 98], sR: 0.65 },
    { s: 0.84, nom: "filaments", ic: (x, y) => filaments(x, y, 92), dF: 68, dR: 66, nF: [0, -46], nR: [0, -42], sR: 0.82 },
    { s: 1, nom: "cellule-œuf", ic: (x, y) => cellule(x, y, 26), dF: -62, dR: -60, nF: [0, 66], nR: [0, 60], sR: 1, fin: 1 },
  ],
};
/* les étiquettes posées autour du cercle : [texte, s (ou une fonction de m), écart, à partir de quel `et`, ancre] */
const ETIQ = {
  fougere: [["2*n*", 0.31, 44, 1], ["*n*", 0.69, 40, 1], ["méiose", 0.46, 50, 1], ["fécondation", 0, 76, 1]],
  homme: [["2*n* = 46", 0.36, 44, 1], ["*n* = 23", 0.965, 74, 1], ["méiose", 0.83, 46, 1, "start"]],
  venturia: [["*n*", 0.55, 44, 1], ["2*n*", 0.055, -30, 1, "end"], ["méiose", 0.115, -44, 1, "end"], ["fécondation", 0.965, 84, 1]],
  glisser: [["méiose", (m) => m + 0.005, 56, 0], ["fécondation", 0, 78, 0]],
  generations: [["génération gamétogène", 0.75, 26, 1], ["génération sporogène", 0.25, 50, 1]],
  symb: [["gamétophyte (*n*)", 0.75, -58, 1], ["sporophyte (2*n*)", 0.25, -62, 1]],
  deuxm: [["fécondation", 0, 78, 0], ["méiose", 0.86, 128, 1, "start"], ["gamètes", 0.955, 128, 1, "start"]],
  tracer: [["gamétophyte (*n*)", 0.75, 26, 1], ["sporophyte (2*n*)", 0.25, 50, 1], ["méiose", 0.485, 46, 1], ["fécondation", 0, 78, 1]],
  derbesia: [["Halicystis (*n*)", 0.75, 26, 1], ["sporophyte (2*n*)", 0.25, 50, 1], ["méiose", 0.485, 46, 1], ["zoospores", 0.575, 52, 1], ["gamètes", 0.905, 92, 1], ["fécondation", 0, 78, 1], ["zygote", 0.05, 44, 1]],
  "": [],
};

/** Une roue dans un groupe : `set(paramètres)` redessine, seulement si quelque chose a changé. */
export function creerRoue(E, parent) {
  const g = E("g", {}, parent); let avant = null;
  return { g, set(p) { const s = traceRoue(p, C); if (s !== avant) { g.innerHTML = s; avant = s; } } };
}
/** Pose une étiquette autour d'un cercle ; l'ancre suit le côté où elle tombe. */
export function placer(t, P, s, d, cx, ancre, dy = 9) {
  const [x, y] = P(s, d), a = ancre || (x > cx + 45 ? "start" : x < cx - 45 ? "end" : "middle");
  t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", (y + dy).toFixed(1)); t.setAttribute("text-anchor", a);
}
/** La légende des traits, en bas d'une figure : un trait simple, un trait double. */
export function legendeTraits(E, fx, parent, x, y, ecart = 330, a = "haplophase (*n*)", b = "diplophase (2*n*)") {
  const g = E("g", {}, parent), l = (x1, y1) => E("line", { x1, x2: x1 + 54, y1, y2: y1, class: "k-ink", "stroke-width": 4 }, g);
  l(x, y); fx(g, x + 66, y + 9, a, "cy-p s-ink"); l(x + ecart, y - 5.5); l(x + ecart, y + 5.5); fx(g, x + ecart + 66, y + 9, b, "cy-p s-ink");
  return g;
}

export function scenesA(ctx, O) {
  const { E, show, scene } = ctx;
  const { fx, setFx } = O;
  const dessin = (parent, s) => { const g = E("g", {}, parent); g.innerHTML = s; return g; };

  /* ---------- le terrain : semer la poussière ---------- */
  scene("terrain", {
    p: { sol: 1, terre: 1, traj: 0, lame: 0, nch: 0, gam: 0, q: 0, mit: 0, jeune: 0 },
    build(g) {
      this.a = E("g", {}, g);
      dessin(this.a, fronde(70, 640, 560, -1.02, C, { sori: true, n: 11, w: 4 }));
      fx(this.a, 110, 672, "la feuille, vue de dos", "cy-p s-ink");
      this.gr = dessin(this.a, `<circle cx="700" cy="190" r="82" fill="${C.bg}" stroke="${C.dim}" stroke-width="2.5"/><path d="M395 265L624 160M400 285L640 246" stroke="${C.dim}" stroke-width="2" fill="none"/>` + cellule(700, 190, 48, C, { w: 5 }));
      fx(this.a, 800, 198, "un grain", "cy-p s-ink");
      this.te = E("g", {}, this.a);
      dessin(this.te, `<path d="M480 624H960" stroke="${C.ink}" stroke-width="3.5"/>` + [500, 540, 590, 640, 668, 760, 800, 850, 905, 940].map((x, i) => `<circle cx="${x}" cy="${638 + (i % 3) * 9}" r="3" fill="${C.dim}"/>`).join(""));
      fx(this.te, 720, 692, "un sol humide", "cy-p s-ink", "middle");
      this.la = E("g", {}, this.te);
      // le trajet : grain, lame, gamètes, jeune fougère
      this.b = E("g", {}, g);
      dessin(this.b, cellule(140, 380, 46, C, { w: 5 }) + fleche(205, 380, 330, 380, 0, C) + lame(480, 390, 260, C, { w: 5 }));
      fx(this.b, 140, 480, "le grain", "cy-nom s-ink", "middle"); fx(this.b, 268, 352, "mitoses", "cy-p s-dim", "middle"); fx(this.b, 480, 600, "la lame", "cy-nom s-ink", "middle");
      this.n = E("g", {}, this.b); fx(this.n, 140, 522, "*n*", "cy-let s-a", "middle"); fx(this.n, 480, 642, "*n*", "cy-let s-a", "middle");
      this.ga = E("g", {}, this.b);
      dessin(this.ga, fleche(640, 390, 768, 390, 0, C) + cellule(840, 340, 26, C, { fl: 2.7, w: 4 }) + cellule(850, 440, 32, C, { w: 4 }));
      fx(this.ga, 845, 530, "deux gamètes", "cy-nom s-ink", "middle");
      this.qq = fx(this.ga, 700, 362, "?", "cy-let s-a", "middle"); this.mi = fx(this.ga, 700, 362, "mitose", "cy-p s-a", "middle");
      this.gn = fx(this.ga, 845, 572, "*n*", "cy-let s-a", "middle");
      this.je = E("g", {}, this.b); dessin(this.je, fougere(480, 344, 250, C, { n: 3 })); fx(this.je, 480, 62, "une jeune fougère", "cy-nom s-ink", "middle");
      this.jn = fx(this.je, 612, 63, "2*n*", "cy-let s-a", "start");
    },
    render() {
      const p = this.p; show(this.a, p.sol); show(this.te, p.terre); show(this.b, p.traj);
      const h = clamp(p.lame, 0, 1), s = h > 0.01 ? lame(720, 616 - 128 * h, 230, C, { g: h, w: 4.5 }) : cellule(720, 612, 12);
      if (s !== this.__l) { this.la.innerHTML = s; this.__l = s; }
      show(this.n, p.nch); show(this.ga, p.gam); show(this.qq, p.q); show(this.mi, p.mit); show(this.gn, p.mit); show(this.je, p.jeune);
    },
  });

  /* ---------- la roue ---------- */
  scene("roue", {
    p: { cx: 500, cy: 360, R: 205, m: 0.5, ouv: 1, trait: 1, sym: 1, fec: 1, ext: 0, gest: 5, rouge: "", cas: "", et: 0, ch: 0, chq: "fougere", n3: 0, sens: 0, rep: "symb", rl: 0, pl: 0, des: 0, leg: 0, doc: 0 },
    build(g0) {
      const g = E("g", {}, g0); this.tout = g; this.dc = E("g", {}, g0);
      this.r = creerRoue(E, g); this.se = E("g", {}, g); this.cv = E("g", {}, g);
      this.de = E("g", {}, g);
      this.CH = Object.fromEntries(Object.entries(CHAINES).map(([k, L]) => { const gg = E("g", {}, g); return [k, { gg, L: L.map((x) => { const q = E("g", {}, gg), ic = dessin(q, x.ic(0, 0)); return { x, q, ic, t: fx(q, 0, 0, x.nom, "cy-p s-ink", "middle") }; }) }]; }));
      this.ET = Object.fromEntries(Object.entries(ETIQ).map(([k, L]) => { const gg = E("g", {}, g); return [k, { gg, L: L.map((x) => ({ x, t: fx(gg, 0, 0, x[0], "cy-nom s-ink", "middle") })) }]; }));
      this.n = E("g", {}, g);
      this.N3 = [0.1, 0.5, 0.9].map((s, i) => { const q = E("g", {}, this.n); E("circle", { r: 25, class: "cy-rep" }, q); fx(q, 0, 10, String(i + 1), "cy-let s-ink", "middle"); return { s, q }; });
      this.RP = Object.fromEntries(Object.entries(REPS).map(([k, L]) => { const gg = E("g", {}, g); return [k, { gg, L: L.map((x, i) => {
        const q = E("g", {}, gg), ring = E("circle", { r: 22, class: "cy-rep" }, q); fx(q, 0, 9, String(i + 1), "cy-nom s-ink", "middle");
        const X = i < 4 ? 200 : 610, Y = 562 + (i < 4 ? i : i - 4) * 42; fx(gg, X, Y, `${i + 1}.`, "cy-nom s-dim", "end");
        const vide = E("line", { x1: X + 14, x2: X + 230, y1: Y + 3, y2: Y + 3, class: "k-line", "stroke-width": 2 }, gg);
        return { x, q, ring, vide, t: fx(gg, X + 14, Y, x.t.replace(/\((2?)n\)/, "($1*n*)"), "cy-nom s-ink") }; }) }]; }));
      this.le = legendeTraits(E, fx, g, 150, 690, 380);
    },
    render() {
      const p = this.p, P = chemin({ cx: p.cx, cy: p.cy, R: p.R, ouv: p.ouv, plat: 800 });
      this.r.set({ ...p, plat: 800, k: p.R / 205 });
      // le sens de lecture : une flèche fine, à l'intérieur
      const se = p.sens > 0.01 ? (() => { const Q = chemin({ cx: p.cx, cy: p.cy, R: p.R - 66 }), pts = Array.from({ length: 21 }, (_, i) => Q(0.56 + 0.011 * i)); return `<path d="${pts.map(([x, y], i) => (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1)).join("")}" fill="none" stroke="${C.dim}" stroke-width="3"/>` + fleche(pts[18][0], pts[18][1], Q(0.8)[0], Q(0.8)[1], 0, C, { w: 3, k: "dim" }); })() : "";
      if (se !== this.__s) { this.se.innerHTML = se; this.__s = se; } show(this.se, p.sens);
      // les chevrons de la chaîne
      const cv = p.ch > 0.01 ? [0.12, 0.345, 0.55, 0.745, 0.92].map((s) => { const [a, b] = P(s - 0.008), [c, d] = P(s + 0.012); const h = Math.atan2(d - b, c - a), q = (e) => `${(c - 17 * Math.cos(h + e)).toFixed(1)} ${(d - 17 * Math.sin(h + e)).toFixed(1)}`; return `<path d="M${q(0.55)}L${c.toFixed(1)} ${d.toFixed(1)}L${q(-0.55)}" fill="none" stroke="${C.dim}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`; }).join("") : "";
      if (cv !== this.__c) { this.cv.innerHTML = cv; this.__c = cv; } show(this.cv, p.ch * (1 - p.trait));
      Object.entries(this.CH).forEach(([k, { gg, L }]) => { const on = k === p.chq ? p.ch : 0; show(gg, on); if (on < 0.01) return;
        L.forEach(({ x, q, ic, t }) => { const o = p.ouv, [a, b] = P(lerp(x.s, x.sR, o), lerp(x.dF, x.dR, o)); ic.setAttribute("transform", `translate(${a.toFixed(1)} ${b.toFixed(1)})`); t.setAttribute("x", (a + lerp(x.nF[0], x.nR[0], o)).toFixed(1)); t.setAttribute("y", (b + lerp(x.nF[1], x.nR[1], o)).toFixed(1)); show(q, x.fin ? clamp(1 - 2.5 * o, 0, 1) : 1); show(t, clamp(Math.max(1 - 10 * o, 10 * o - 9), 0, 1)); }); });
      Object.entries(this.ET).forEach(([k, { gg, L }]) => { const on = k === p.cas; show(gg, on ? 1 : 0); if (!on) return;
        L.forEach(({ x, t }) => { placer(t, P, typeof x[1] === "function" ? x[1](p.m) : x[1], x[2], p.cx, x[4]); show(t, x[3] === 0 ? 1 : clamp(p.et - x[3] + 1, 0, 1)); }); });
      // les deux noms du centre ne viennent qu'une fois les sept légendes posées
      if (p.cas === "symb" && ctx.S.cySch && ctx.S.cySch.symb.n >= REPERES_SYMB.length) this.ET.symb.L.forEach(({ t }) => show(t, 1));
      show(this.n, p.n3); this.N3.forEach(({ s, q }) => { const [a, b] = P(s, 58); q.setAttribute("transform", `translate(${a.toFixed(1)} ${b.toFixed(1)})`); });
      Object.entries(this.RP).forEach(([k, { gg, L }]) => { const on = k === p.rep ? p.rl : 0; show(gg, on); if (on < 0.01) return; const n = Math.max(Math.round(p.pl), ctx.S.cySch ? ctx.S.cySch[k].n : 0);
        L.forEach(({ x, q, ring, vide, t }, i) => { const [a, b] = P(x.s, x.d); q.setAttribute("transform", `translate(${a.toFixed(1)} ${b.toFixed(1)})`); ring.setAttribute("class", i === n ? "cy-rep-on" : "cy-rep"); show(t, i < n ? 1 : 0); show(vide, i < n ? 0 : 1); }); });
      const de = p.des > 0.01 ? fougere(p.cx, p.cy + 165, 140) + lame(p.cx, p.cy - 100, 120) : ""; if (de !== this.__d) { this.de.innerHTML = de; this.__d = de; } show(this.de, p.des);
      show(this.le, p.leg);
      // le document du sujet reste à l'écran tant que l'élève n'a pas tracé son cercle
      const doc = p.doc > 0.01 && !(ctx.S.cySch && ctx.S.cySch.allo.trace); if (doc && !this.__doc) { ctx.cyDocAllo(this.dc); this.__doc = true; } show(this.dc, doc ? 1 : 0); show(this.tout, doc ? 0 : 1);
    },
  });

  /* ---------- les trois vies ---------- */
  const TRIO = [
    { cx: 170, m: 0.5, qui: "la fougère", ty: "haplodiplophasique", don: "des spores", ic: fougere(170, 335, 120), q: [0.56, 40] },
    { cx: 500, m: 0.9, qui: "l’Homme", ty: "diplophasique", don: "des gamètes", ic: homme(500, 290, 130), q: [0.86, 34] },
    { cx: 830, m: 0.1, qui: "la tavelure", ty: "haplophasique", don: "des spores", ic: feuille(830, 290, 120), q: [0.175, 34] },
  ];
  scene("trio", {
    p: { n1: 0, n2: 0, n3: 0, q: 0, r: 0 },
    build(g) {
      this.T = TRIO.map((x) => { const o = { cx: x.cx, cy: 290, R: 112, k: 0.62 }, w = creerRoue(E, g); w.set({ ...o, m: x.m, ext: 0 }); dessin(g, x.ic); fx(g, x.cx, 478, x.qui, "cy-nom s-ink", "middle");
        const n = fx(g, x.cx, 522, x.ty, "cy-p s-a", "middle"), P = chemin(o), q = fx(g, 0, 0, "?", "cy-let s-a", "middle"); placer(q, P, x.q[0], x.q[1], x.cx, "middle", 10);
        const r = E("g", {}, g); fx(r, x.cx, 576, "sa méiose donne", "cy-p s-dim", "middle"); fx(r, x.cx, 612, x.don, "cy-nom s-ink", "middle"); return { n, q, r }; });
    },
    render() { const p = this.p; this.T.forEach(({ n, q, r }, i) => { show(n, p["n" + (i + 1)]); show(q, p.q); show(r, p.r); }); },
  });
}
