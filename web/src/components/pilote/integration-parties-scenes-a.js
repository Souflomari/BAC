/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Intégration par parties et applications » : le rappel (`savoir`, copie de derivation-scenes-a.js)
 * et les deux figures `miroir` (l'énigme : la région sous ln, la région miroir qui se plie dans y = x, le
 * rectangle ; copie adaptée de `miroir`, exponentielle) et `aire` (copie adaptée de `der`, dérivation, et de
 * `hyper`, logarithme : des courbes, des régions hachurées sous une courbe ou entre deux courbes, la bande qui
 * descend colonne par colonne, des rectangles, la tranche d'un solide de révolution vue en coupe). Les deux
 * sont bâties sur le même moteur de tracé, parce qu'elles dessinent les mêmes choses : un repère gradué, des
 * courbes et des régions tirées d'une liste fermée de « jeux », une légende (la hachure et l'étiquette de
 * chaque région), des points, des droites, des étiquettes.
 *
 * Aucune couleur écrite en dur : les classes de pilote.css seulement. Deux hachures (A : trait d'encre à 45°,
 * B : trait d'accent à −45°) distinguent deux régions sans les nommer par une couleur. Tous les nombres
 * viennent de integration-parties-outils.js.
 */
import {
  fr, ent, PI, FIG, fXex, fTop, fExp, fX2ex, fX2exp, fHalf, fHalfp, fMid, fX2ln, fXln, fXln2, fXemx, fEnc, fRac,
  fArche, fLnr, fBac22, fBac22h, fBac23, CRANS_B, B0, lecB, estE, nomB, ENC, RAC, ARCHE, LN, B21, B22, B23, XEX,
} from "./integration-parties-outils";

export const PL = { x0: 150, x1: 950, y0: 130, y1: 606 };
const INF = Infinity;
const E = Math.E;
const K_ELL = 0.3;                                    // la demi-largeur de l'ellipse : le disque vu de biais

export function scenesA(ctx, O) {
const { E: El, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- 1. ce qu'il faut savoir ---------- */
scene("savoir", {
  p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0, r4: 0, r5: 0, r6: 0, r7: 0 },
  build(g) {
    this.ti = titre(g, "Ce qu’il faut savoir", "dériver un produit, intégrer une dérivée");
    this.qg = El("g", {}, g);
    fx(this.qg, 500, 330, "(*x* e^{*x*})′ =", "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 520, 330, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 520, 330, "(*x* + 1) e^{*x*}", "t-big2 s-a");
    const L = [
      "(*uv*)′ = *u*′*v* + *uv*′",
      "∫_{*a*}^{*b*} *F*′(*x*) d*x* = *F*(*b*) − *F*(*a*)",
      "∫(α*f* + β*g*) = α∫*f* + β∫*g* : pas de règle du produit",
      "*a* ≤ *b* et *f* ≤ *g* sur [*a* ; *b*] : ∫_{*a*}^{*b*} *f* ≤ ∫_{*a*}^{*b*} *g*",
      "e^{*x*} → e^{*x*} ; e^{*kx*} → e^{*kx*}/*k* (*k* ≠ 0) ; *x*^{*n*} → *x*^{*n*+1}/(*n* + 1) (*n* ≠ −1)",
      "ln 1 = 0 ; ln e = 1 ; ln′(*x*) = 1/*x*",
      "les courbes de ln et de exp sont symétriques par rapport à *y* = *x*",
    ];
    this.rs = L.map((a, i) => {
      const rg = El("g", {}, g);
      fx(rg, 500, 250 + i * 56, a, "t-lab2 s-ink", "middle");
      return rg;
    });
  },
  render() {
    const p = this.p;
    show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    // la question remonte d'abord (première moitié de r1) ; la première règle n'apparaît qu'ensuite
    this.qg.setAttribute("transform", `translate(0 ${(-clamp(p.r1 * 2, 0, 1) * 160).toFixed(1)})`);
    [clamp(p.r1 * 2 - 1, 0, 1), p.r2, p.r3, p.r4, p.r5, p.r6, p.r7].forEach((v, i) => show(this.rs[i], v));
  },
});

/* ---------- le moteur de tracé ---------- */
El("rect", { id: "ip-clip-r", x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, El("clipPath", { id: "ip-clip" }, defs));
const CLIP = defs.querySelector("#ip-clip-r");
// deux hachures : A, des traits d'encre à 45° ; B, des traits d'accent à −45°
const hach = (id, deg, cls) => {
  const pa = El("pattern", { id, width: 9, height: 9, patternUnits: "userSpaceOnUse", patternTransform: `rotate(${deg})` }, defs);
  El("line", { x1: 0, y1: 0, x2: 0, y2: 9, class: cls, "stroke-width": 2, "stroke-opacity": 0.78 }, pa);
};
hach("ip-hA", 45, "k-ink"); hach("ip-hB", -45, "k-a");

const PAS = [];
for (let e = -3; e <= 4; e++) [1, 2, 5].forEach((m) => PAS.push(+(m * 10 ** e).toPrecision(6)));
function graduations(lo, hi, force) {
  const span = hi - lo;
  let best = force || null, bestA = -1;
  if (!force) for (const s of PAS) {
    const n = span / s, a = clamp((n - 3) / 0.6, 0, 1) * clamp((9 - n) / 1.5, 0, 1);
    if (a > bestA) { bestA = a; best = s; }
  }
  if (!best) return [];
  const out = [];
  for (let k = Math.ceil(lo / best - 1e-9), k1 = Math.floor(hi / best + 1e-9); k <= k1; k++) out.push({ v: +(k * best).toPrecision(10), s: best });
  return out;
}
const etiq = (v, s) => (v === 0 ? "0" : fr(v, Math.max(0, -Math.floor(Math.log10(s) + 1e-9))));

// la symétrie qui se plie : r = 0 rien, r = 1 le reflet dans y = x
const Mp = (r, x, y) => [x + (y - x) * r, y + (x - y) * r];
const val = (v, p) => (typeof v === "function" ? v(p) : v);
const mirR = (m, p) => (typeof m === "string" ? p[m] || 0 : m || 0);
const visOf = (v, p) => (v == null ? 1 : typeof v === "function" ? v(p) : p[v] || 0);

const C = (fn, o = {}) => ({ fn, dom: [-INF, INF], vis: "fx", cls: "k-ink", w: 3.2, ...o });
const D = (fn, o = {}) => C(fn, { dash: "9 7", w: 2.6, fade: true, ...o });
const RG = (cls, o) => ({ cls, ...o });
const DIAG = { kind: "ob", m: 1, b: 0, vis: "diag", cls: "k-dim", dash: "10 7", w: 2.2, xa: -0.4, xb: 2.3 };
const AX = { xl: "*x*", yl: "*y*" };
const IN = (a, b, f) => `∫_{${a}}^{${b}} ${f} d*x*`;

const JEUX = {};

/* l'énigme : l'aire sous ln de 1 à b, la région miroir, le rectangle */
JEUX.ln = {
  win: FIG.ln, ...AX, legPos: "tr", legW: 400,
  titres: [["Sous la courbe de ln", "de 1 à e"], ["Sous la courbe de ln", "de 1 à *b*"], [`${IN(1, "e", "ln *x*")}`, "l’aire de l’énigme"], ["La figure de l’énigme", "de 1 à e"]],
  courbes: [C(Math.log, { dom: [0.001, INF], vis: "lnc", mir: "refl" })],
  lines: [DIAG],
  regions: [
    RG("A", { f1: Math.log, a: 1, b: (p) => p.b, vis: "reg", fade: (p) => 1 - 0.72 * Math.sin(Math.PI * clamp(p.refl, 0, 1)) }),
    RG("B", { poly: (p) => { const lb = Math.log(p.b), q = [[0, 0], [1, 0]]; for (let i = 1; i <= 64; i++) { const y = (lb * i) / 64; q.push([Math.exp(y), y]); } q.push([0, lb]); return q; }, vis: "mir", mir: "refl" }),
    RG("O", { rect: (p) => [0, 0, p.b, Math.log(p.b)], vis: "rect", ol: "k-ink" }),
  ],
  pts: [
    { x: 1, y: 0, vis: "pt", mir: "refl", r: 7, cls: "s-ink", lab: (p) => (p.refl > 0.05 ? "" : "(1 ; 0)"), dx: 10, dy: 34, an: "start" },
    { x: (p) => p.b, y: (p) => Math.log(p.b), vis: "pt", mir: "refl", r: 7, cls: "s-ink", lab: (p) => (p.refl > 0.05 ? "" : p.tt === 1 ? "(*b* ; ln *b*)" : `(${nomB(p.b)} ; ${estE(p.b) ? "1" : fr(Math.log(p.b), 2)})`), dx: 10, dy: -16, an: "start" },
  ],
  labs: [
    { x: 4.1, y: Math.log(4.1), txt: "*y* = ln *x*", vis: (p) => p.lnc * (1 - p.refl) * (p.tt === 1 ? 0 : 1), dx: 0, dy: -18, an: "middle" },
    { x: 1.04, y: E, txt: "*y* = e^{*x*}", vis: (p) => clamp(p.refl * 3 - 2, 0, 1), dx: 14, dy: 6, an: "start" },
  ],
  leg: [
    { slot: 0, vis: "lr", sw: "o", txt: (p) => (p.lg === 1 ? lecB(p.b)[0] : p.lg === 2 ? "[*x* ln *x*]_{1}^{e} = e" : "rectangle : e × 1 = e") },
    { slot: 1, vis: "lm", sw: "B", txt: (p) => (p.lg === 1 ? lecB(p.b)[1] : p.lg === 2 ? `${IN(1, "e", "*x* · (1/*x*)")} = e − 1` : p.refl > 0.5 ? "[e^{*x*}]_{0}^{1} = e − 1" : "région miroir : e − 1") },
    { slot: 2, vis: "ls", sw: "A", txt: (p) => (p.lg === 1 ? lecB(p.b)[2] : p.lg === 2 ? "sous ln : 1" : "sous ln : e − (e − 1) = 1") },
  ],
};

/* deux étages sous une dérivée : (x + 1)eˣ au-dessus, x eˣ au-dessous, la bande entre les deux */
const xexBase = {
  win: FIG.xex, ortho: false, ...AX, legW: 330,
};
JEUX.xex = {
  ...xexBase,
  titres: [["Sous la courbe de (*x* e^{*x*})′", "sur [0 ; 1]"], ["Deux étages", "*y* = *x* e^{*x*} et *y* = (*x* e^{*x*})′"]],
  courbes: [C(fTop, { dom: [0, 1], vis: "top" }), D(fXex, { dom: [0, 1], vis: "xe" }), C(fExp, { dom: [0, 1], vis: "ex", cls: "k-a", w: 3.4 })],
  regions: [
    RG("A", { f1: fTop, a: 0, b: 1, vis: "tot" }),
    RG("A", { f1: fXex, a: 0, b: 1, vis: "reg" }),
    RG("B", { f1: fTop, f2: fXex, a: 0, b: 1, vis: "band", shift: "mv", shiftFn: fXex }),
  ],
  leg: [
    { slot: 0, vis: "lT", sw: "o", txt: (p) => (p.lg === 1 ? "tout : [*uv*]_{0}^{1}" : "tout : e") },
    { slot: 1, vis: "lb1", sw: "B", txt: () => `bande : ${IN(0, 1, "e^{*x*}")} = e − 1` },
    { slot: 1, vis: "lb2", sw: "B", txt: (p) => (p.lg === 1 ? `bande : ${IN(0, 1, "*u*′(*x*)*v*(*x*)")}` : "bande : e − 1") },
    { slot: 2, vis: "lD", sw: "A", txt: (p) => (p.lg === 1 ? `dessous : ${IN(0, 1, "*u*(*x*)*v*′(*x*)")}` : "dessous : 1") },
  ],
};
/* l'autre choix : u(x) = eˣ, v′(x) = x */
JEUX.xex2 = {
  ...xexBase,
  titres: [["L’autre choix", "*u*(*x*) = e^{*x*}, *v*′(*x*) = *x*"]],
  courbes: [D(fXex, { dom: [0, 1], vis: "xe" }), C(fHalfp, { dom: [0, 1], vis: "top" })],
  regions: [RG("A", { f1: fXex, a: 0, b: 1, vis: "reg" }), RG("B", { f1: fHalfp, f2: fXex, a: 0, b: 1, vis: "band" })],
  leg: [
    { slot: 0, vis: "lT", sw: "o", txt: () => "tout : e/2" },
    { slot: 1, vis: "lb2", sw: "B", txt: () => `bande : ${IN(0, 1, "(*x*^{2}/2)e^{*x*}")} = e/2 − 1` },
    { slot: 2, vis: "lD", sw: "A", txt: () => "dessous : 1" },
  ],
};
/* enchaîner : (x² eˣ)′ = (x² + 2x)eˣ ; la bande 2x eˣ se coupe en deux étages de x eˣ */
JEUX.x2ex = {
  win: FIG.x2ex, ortho: false, ...AX, legW: 380,
  titres: [[IN(0, 1, "*x*^{2} e^{*x*}"), "*u*(*x*) = *x*^{2}, *v*′(*x*) = e^{*x*}"]],
  courbes: [C(fX2exp, { dom: [0, 1], vis: "top" }), D(fX2ex, { dom: [0, 1], vis: "xe" }), D(fMid, { dom: [0, 1], vis: "cut" })],
  regions: [
    RG("A", { f1: fX2ex, a: 0, b: 1, vis: "reg" }),
    RG("O", { f1: fX2exp, f2: fX2ex, a: 0, b: 1, vis: "bo", ol: "k-dim" }),
    RG("B", { f1: fX2exp, f2: fX2ex, a: 0, b: 1, vis: "band" }),
    RG("A", { f1: fMid, f2: fX2ex, a: 0, b: 1, vis: "cut" }),
    RG("A", { f1: fX2exp, f2: fMid, a: 0, b: 1, vis: "cut" }),
  ],
  labs: [
    { x: 0.8, y: (fX2ex(0.8) + fMid(0.8)) / 2, txt: "1", vis: "c1", dy: 8, an: "middle" },
    { x: 0.8, y: (fMid(0.8) + fX2exp(0.8)) / 2, txt: "1", vis: "c1", dy: 8, an: "middle" },
  ],
  leg: [{ slot: 0, vis: "lb2", sw: "B", txt: () => `bande : ${IN(0, 1, "2*x* e^{*x*}")}` }],
};
/* ∫ x² ln x et ∫ x (ln x)² : une région sous une courbe, sans valeur */
JEUX.x2ln = {
  win: FIG.x2ln, ortho: false, ...AX,
  titres: [["Avec ln", IN(1, "e", "*x*^{2} ln *x*")]],
  courbes: [C(fX2ln, { dom: [1, E] })], regions: [RG("A", { f1: fX2ln, a: 1, b: E, vis: "reg" })],
};
JEUX.xln2 = {
  win: FIG.xln2, ortho: false, ...AX,
  titres: [["Deux fois par parties", IN(1, "e", "*x* (ln *x*)^{2}")]],
  courbes: [C(fXln2, { dom: [1, E] })], regions: [RG("A", { f1: fXln2, a: 1, b: E, vis: "reg" })],
};
/* sans primitive : f(x) = 5/(1 + x²) sur [0 ; 2], coincée entre deux rectangles */
JEUX.enc = {
  win: FIG.enc, ortho: false, ...AX,
  titres: [["*f*(*x*) = 5/(1 + *x*^{2})", "sur [0 ; 2]"]],
  courbes: [C(fEnc, { dom: [ENC.a, ENC.b] })],
  regions: [
    RG("A", { f1: fEnc, a: ENC.a, b: ENC.b, vis: "reg" }),
    RG("O", { rect: [ENC.a, 0, ENC.b, ENC.m], vis: "rm", ol: "k-a" }),
    RG("O", { rect: [ENC.a, 0, ENC.b, ENC.M], vis: "rM", ol: "k-a", dash: "10 7" }),
  ],
  labs: [
    { x: 0.45, y: 0.42, txt: `hauteur ${ent(ENC.m)}`, vis: "cot", an: "middle", dy: 7 },
    { x: 1.62, y: 3.6, txt: `hauteur ${ent(ENC.M)}`, vis: "cot", an: "middle", dy: 7 },
    { x: 1.0, y: 4.6, txt: `longueur ${ent(ENC.b - ENC.a)}`, vis: "aires", an: "middle", dy: 7 },
    { x: 1.5, y: 0.42, txt: `aire ${ent(ENC.rm)}`, vis: "aires", an: "middle", dy: 7 },
    { x: 1.62, y: 2.9, txt: `aire ${ent(ENC.rM)}`, vis: "aires", an: "middle", dy: 7 },
  ],
};
JEUX.xemx = {
  win: FIG.xemx, ortho: false, ...AX,
  titres: [["Un rappel", "la région sous *x* e^{−*x*} sur [0 ; 1]"]],
  courbes: [C(fXemx, { dom: [0, 1] })], regions: [RG("A", { f1: fXemx, a: 0, b: 1, vis: "reg" })],
};

/* faire tourner : √x sur [0 ; 4], en coupe */
const tourne = (fn, a, b, extra) => ({ fn, a, b, ...extra });
JEUX.racine = {
  win: FIG.racine, ...AX, vol: tourne(fRac, RAC.a, RAC.b, { n: 16 }),
  titres: [["La région tourne", "*f*(*x*) = √*x* sur [0 ; 4]"], ["Une tranche", "perpendiculaire à l’axe des abscisses"], ["Le volume", "les tranches de 0 à 4"], ["Un calcul", "*f*(*x*) = √*x* sur [0 ; 4]"]],
  courbes: [C(fRac, { dom: [0, RAC.b] }), D((x) => -fRac(x), { dom: [0, RAC.b], vis: "cont" })],
  regions: [RG("A", { f1: fRac, a: 0, b: RAC.b, vis: "reg" })],
  leg: [{ slot: 0, vis: "lc", sw: "d", txt: () => "le contour du solide, vu de côté" }],
};
/* l'arche d'Ibn al-Haytham : y = 1 − x², le rectangle qui l'enveloppe, le cylindre */
JEUX.arche = {
  win: FIG.arche, ...AX,
  titres: [["Vers l’an 1000 : Ibn al-Haytham", "l’arche *y* = 1 − *x*^{2} tourne"]],
  courbes: [C(fArche, { dom: [-1, 1] }), D((x) => -fArche(x), { dom: [-1, 1], vis: "mirror" })],
  regions: [
    RG("A", { f1: fArche, a: -1, b: 1, vis: "reg" }),
    RG("O", { rect: [-1, 0, 1, 1], vis: "rect", ol: "k-dim", dash: "4 6" }),
    RG("O", { rect: [-1, -1, 1, 1], vis: "cyl", ol: "k-a" }),
  ],
  labs: [{ x: 0, y: 1.2, txt: `cylindre : π × 1^{2} × 2 = 2π`, vis: "cyl", an: "middle", dy: 4 }],
};
JEUX.lnr = {
  win: FIG.lnr, ...AX,
  titres: [["Avec ln", "*f*(*x*) = √(ln *x*) sur [1 ; e]"]],
  courbes: [C(fLnr, { dom: [1, E] }), D((x) => -fLnr(x), { dom: [1, E], vis: "cont" })],
  regions: [RG("A", { f1: fLnr, a: 1, b: E, vis: "reg" })],
};
/* le bac */
JEUX.bac21 = {
  win: FIG.bac21, ortho: false, ...AX,
  titres: [["Bac 2021, session normale", "Problème, question 5-a"]],
  courbes: [C(fXln, { dom: [1, E] })], regions: [RG("A", { f1: fXln, a: 1, b: E, vis: "reg" })],
  labs: [{ x: 1.95, y: 0.5, txt: `≈ ${fr(B21.val, 2)}`, vis: "val", an: "middle", dy: 7 }],
};
JEUX.bac22 = {
  win: FIG.bac22, ortho: false, ...AX,
  titres: [["Bac 2022, session normale", "Exercice 4, question 1-b"]],
  courbes: [C(fBac22, { dom: [-1, 0] })], regions: [RG("A", { f1: fBac22, a: -1, b: 0, vis: "reg" })],
  labs: [{ x: -0.55, y: 0.14, txt: `≈ ${fr(B22.J, 2)}`, vis: "val", an: "middle", dy: 7 }],
};
JEUX.bac23 = {
  win: FIG.bac23, ortho: false, ...AX,
  titres: [["Bac 2023, session normale", ""]], yTitre: 84,
  courbes: [C(fBac23, { dom: [0.2, 1.3] })], regions: [RG("A", { f1: fBac23, a: B23.al, b: 1, vis: "reg" })],
  labs: [{ x: B23.al, y: 0, txt: "α", vis: "reg", an: "middle", dy: 30 }, { x: 0.62, y: 3.4, txt: "*y* = (1 − ln *x*)²", vis: "reg", an: "start", dy: 0 }],
};
/* 1 u.v. = k³ cm³ : la face du cube */
JEUX.cm = {
  win: FIG.cm, ...AX, noAxes: true,
  titres: [["En cm³", "repère orthonormé, unité 2 cm"]],
  regions: [RG("A", { rect: [0, 0, 1, 1], vis: "reg", ol: "k-ink" })],
  labs: [
    { x: 0.5, y: -0.16, txt: "2 cm", vis: "reg", an: "middle", dy: 8 },
    { x: -0.07, y: 0.5, txt: "2 cm", vis: "reg", an: "end", dy: 8 },
  ],
};
JEUX.vide = { win: FIG.cm, titres: [["Une inégalité", "Bac 2019, sciences mathématiques, exercice 4, I 5"]], noAxes: true };

/* ---------- les clés de paramètres : tout ce qu'un jeu cite, à 0 au départ ---------- */
const CLES = new Set(["f", "tt", "ax", "lg", "b", "xt", "rot", "seg", "med", "tr", "refl"]);
const addKey = (v) => { if (typeof v === "string") CLES.add(v); };
Object.values(JEUX).forEach((J) => {
  ["courbes", "lines", "regions", "pts", "labs", "leg"].forEach((k) => (J[k] || []).forEach((e) => { addKey(e.vis); addKey(e.mir); addKey(e.shift); }));
});
const P0 = {};
CLES.forEach((k) => { P0[k] = 0; });
Object.assign(P0, { ax: 1, b: B0, xt: RAC.xt, fx: 1 });

const def = (f0) => ({
  p: { ...P0, f: f0 },
  build(g) {
    const mk = (n, fn) => Array.from({ length: n }, fn);
    this.ti = titre(g, "", "");
    this.ti.y0 = this.ti.T.getAttribute("y");
    this.ax = El("g", {}, g);
    this.axB = El("line", { class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.axL = El("line", { class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.xl = fx(this.ax, PL.x1, PL.y1 + 62, "", "t-lab s-dim", "end");
    this.yl = fx(this.ax, PL.x0 - 4, PL.y0 - 14, "", "t-lab s-dim", "start");
    this.gx = new Map(); this.gy = new Map();
    this.gr = El("g", {}, this.ax);
    const cg = El("g", { "clip-path": "url(#ip-clip)" }, g);
    // les régions : un lavis, la hachure, le contour
    this.rg = mk(6, () => ({ w: El("path", { class: "reg s-ink", "fill-opacity": 0.1 }, cg), h: El("path", { class: "reg" }, cg), o: El("path", { class: "nofill", "stroke-linejoin": "round" }, cg) }));
    this.cv = mk(4, () => El("path", { class: "k-ink nofill", "stroke-width": 3, "stroke-linejoin": "round" }, cg));
    this.ln = mk(2, () => El("line", {}, cg));
    // le solide : les traces des tranches, la tranche, le secteur qui balaie, le rayon
    this.tr = mk(17, () => El("ellipse", { class: "k-dim nofill", "stroke-width": 1.8 }, cg));
    this.vw = El("path", { class: "reg s-ink", "fill-opacity": 0.1 }, cg);
    this.vh = El("path", { class: "reg", fill: "url(#ip-hA)" }, cg);
    this.ve = El("ellipse", { class: "k-ink nofill", "stroke-width": 2.8 }, cg);
    this.vr = El("line", { class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, cg);
    this.vp = El("circle", { r: 6, class: "s-a" }, cg);
    // le médaillon : le même disque, de face
    this.mg = El("g", {}, g);
    this.mw = El("circle", { r: 52, class: "reg s-ink", "fill-opacity": 0.1 }, this.mg);
    this.mh = El("circle", { r: 52, class: "reg", fill: "url(#ip-hA)" }, this.mg);
    this.mc = El("circle", { r: 52, class: "k-ink nofill", "stroke-width": 2.8 }, this.mg);
    this.mr = El("line", { class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, this.mg);
    this.mt = fx(this.mg, 0, 0, "rayon *f*(*x*)", "t-lab2 s-ink ip-halo", "middle");
    this.mt2 = fx(this.mg, 0, 0, "de face", "t-lab s-dim ip-halo", "middle");
    this.pt = mk(3, () => ({ c: El("circle", { r: 7 }, cg), t: fx(g, 0, 0, "", "t-lab2 s-ink ip-halo", "start") }));
    this.lb = mk(6, () => fx(g, 0, 0, "", "t-lab2 s-ink ip-halo", "start"));
    // la légende : un échantillon de la hachure, puis l'étiquette
    this.lg = mk(5, () => {
      const gg = El("g", {}, g);
      return {
        g: gg,
        a: El("rect", { width: 30, height: 20, class: "reg", fill: "url(#ip-hA)" }, gg), b: El("rect", { width: 30, height: 20, class: "reg", fill: "url(#ip-hB)" }, gg),
        o: El("rect", { width: 30, height: 20, class: "k-ink nofill", "stroke-width": 2.4 }, gg), d: El("line", { x1: 0, y1: 10, x2: 30, y2: 10, class: "k-ink", "stroke-width": 2.6, "stroke-dasharray": "7 5" }, gg),
        t: fx(gg, 42, 16, "", "t-lab2 s-ink ip-halo", "start"),
      };
    });
  },
  // les points d'une courbe : l'échantillonnage dense, borné par la fenêtre
  xs(c, W, mir) {
    const lo = mir ? Math.min(W.x0, W.y0) - 1 : W.x0 - 0.5, hi = mir ? Math.max(W.x1, W.y1) + 1 : W.x1 + 0.5;
    const a = Math.max(c.dom[0], lo), b = Math.min(c.dom[1], hi);
    if (!(b > a)) return [];
    const N = 320, xs = [];
    for (let i = 0; i <= N; i++) xs.push(a + ((b - a) * i) / N);
    return xs;
  },
  render() {
    const p = this.p, J = JEUX[p.f] || JEUX.ln, W = J.win, fi = (v) => v.toFixed(1);
    // le repère : une seule unité sur les deux axes pour un jeu orthonormé
    const sx = (PL.x1 - PL.x0) / (W.x1 - W.x0), sy = (PL.y1 - PL.y0) / (W.y1 - W.y0), ort = J.ortho !== false, u = Math.min(sx, sy);
    const ux = ort ? u : sx, uy = ort ? u : sy, w = ux * (W.x1 - W.x0), h = uy * (W.y1 - W.y0);
    const L = PL.x0 + (PL.x1 - PL.x0 - w) / 2, B = PL.y1 - (PL.y1 - PL.y0 - h) / 2, T = B - h, Rt = L + w;
    const X = (x) => L + ux * (x - W.x0), Y = (y) => B - uy * (y - W.y0);
    CLIP.setAttribute("x", fi(L)); CLIP.setAttribute("y", fi(T)); CLIP.setAttribute("width", fi(w)); CLIP.setAttribute("height", fi(h));
    const P = (r, x, y) => { const q = Mp(r, x, y); return [X(q[0]), Y(q[1])]; };
    const tt = J.titres[Math.min(Math.round(p.tt), J.titres.length - 1)] || J.titres[0];
    this.ti.set(tt[0], tt[1]);
    this.ti.T.setAttribute("y", J.yTitre || this.ti.y0);                  // une figure courte au téléphone : le titre grossi descend, sinon il est coupé
    setFx(this.xl, J.xl || ""); setFx(this.yl, J.yl || "");
    this.xl.setAttribute("x", fi(Rt)); this.xl.setAttribute("y", fi(B + 62)); this.yl.setAttribute("x", fi(L - 4)); this.yl.setAttribute("y", fi(T - 14));
    this.axB.setAttribute("x1", fi(L)); this.axB.setAttribute("x2", fi(Rt)); this.axB.setAttribute("y1", fi(B)); this.axB.setAttribute("y2", fi(B));
    this.axL.setAttribute("x1", fi(L)); this.axL.setAttribute("x2", fi(L)); this.axL.setAttribute("y1", fi(T)); this.axL.setAttribute("y2", fi(B));
    show(this.ax, J.noAxes ? 0 : p.ax);
    const tick = (pool, v, s, vert) => {
      let e = pool.get(v);
      if (!e) {
        e = { l: El("line", { class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s), "t-tick s-dim", vert ? "end" : "middle") };
        e.s = s; pool.set(v, e);
      }
      if (vert) { const yy = fi(Y(v)); e.l.setAttribute("x1", L - 6); e.l.setAttribute("x2", L); e.l.setAttribute("y1", yy); e.l.setAttribute("y2", yy); e.t.setAttribute("x", L - 12); e.t.setAttribute("y", fi(Y(v) + 5)); }
      else { const xx = fi(X(v)); e.l.setAttribute("x1", xx); e.l.setAttribute("x2", xx); e.l.setAttribute("y1", B); e.l.setAttribute("y2", B + 6); e.t.setAttribute("x", xx); e.t.setAttribute("y", fi(B + 28)); }
      if (Math.abs(e.s - s) > 1e-12) { e.s = s; setFx(e.t, etiq(v, s)); }
      show(e.l, 1); show(e.t, 1);
    };
    const st = J.step || {};
    [[this.gx, graduations(W.x0, W.x1, st.x), false], [this.gy, graduations(W.y0, W.y1, st.y), true]].forEach(([pool, list, vert]) => {
      const vus = new Set();
      list.forEach(({ v, s }) => { vus.add(v); tick(pool, v, s, vert); });
      pool.forEach((e, k) => { if (!vus.has(k)) { show(e.l, 0); show(e.t, 0); } });
      if (pool.size > 80) pool.forEach((e, k) => { if (!vus.has(k)) { e.l.remove(); e.t.remove(); pool.delete(k); } });
    });
    const pose = (a, an, dx, dy) => { a.setAttribute("x", fi(dx)); a.setAttribute("y", fi(dy)); if (an) a.setAttribute("text-anchor", an); };
    const dPoly = (pts) => "M" + pts.map((q) => fi(q[0]) + " " + fi(q[1])).join("L") + "Z";

    // les régions
    this.rg.forEach((q, i) => {
      const R = (J.regions || [])[i];
      const vis = R ? visOf(R.vis, p) * (R.fade ? R.fade(p) : 1) : 0;
      if (!R || !(vis > 0.001)) { show(q.w, 0); show(q.h, 0); show(q.o, 0); return; }
      const r = mirR(R.mir, p);
      let pts;
      if (R.poly) pts = R.poly(p).map(([x, y]) => P(r, x, y));
      else if (R.rect) { const [x0, y0, x1, y1] = val(R.rect, p); pts = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]].map(([x, y]) => P(r, x, y)); }
      else {
        const a = val(R.a, p), b = val(R.b, p), n = 80, sh = R.shift ? p[R.shift] || 0 : 0, f2 = R.f2 || (() => 0), top = [], bas = [];
        const dec = (x) => (sh ? sh * R.shiftFn(x) : 0);
        for (let k = 0; k <= n; k++) { const x = a + ((b - a) * k) / n; top.push(P(r, x, R.f1(x) - dec(x))); bas.push(P(r, x, f2(x) - dec(x))); }
        pts = top.concat(bas.reverse());
      }
      const d = dPoly(pts);
      if (R.cls === "A" || R.cls === "B") {
        q.w.setAttribute("d", d); q.w.setAttribute("class", `reg ${R.cls === "A" ? "s-ink" : "s-a"}`); show(q.w, vis);
        q.h.setAttribute("d", d); q.h.setAttribute("fill", `url(#ip-h${R.cls})`); show(q.h, vis);
      } else { show(q.w, 0); show(q.h, 0); }
      if (R.ol) {
        q.o.setAttribute("d", d); q.o.setAttribute("class", `${R.ol} nofill`); q.o.setAttribute("stroke-width", 2.6);
        if (R.dash) q.o.setAttribute("stroke-dasharray", R.dash); else q.o.removeAttribute("stroke-dasharray");
        show(q.o, vis);
      } else show(q.o, 0);
    });

    // les courbes ; une courbe pleine se trace, une courbe en tirets apparaît
    this.cv.forEach((el, i) => {
      const c = (J.courbes || [])[i];
      if (!c) { show(el, 0); return; }
      const r = mirR(c.mir, p), v = visOf(c.vis, p);
      if (!(v > 0)) { show(el, 0); return; }
      let d = "", ouvert = false;
      for (const x of this.xs(c, W, r > 0)) {
        const y = c.fn(x);
        if (!Number.isFinite(y)) { ouvert = false; continue; }
        const q = P(r, x, y), qx = clamp(q[0], -4000, 4000), qy = clamp(q[1], -4000, 4000);
        d += (ouvert ? "L" : "M") + fi(qx) + " " + fi(qy); ouvert = true;
      }
      el.setAttribute("d", d); el.setAttribute("class", `${c.cls} nofill`); el.setAttribute("stroke-width", c.w);
      if (c.fade) { el.removeAttribute("pathLength"); el.setAttribute("stroke-dasharray", c.dash); el.style.strokeDashoffset = 0; show(el, clamp(v, 0, 1)); }
      else if (r > 0.001) { el.removeAttribute("pathLength"); el.setAttribute("stroke-dasharray", "none"); el.style.strokeDashoffset = 0; show(el, 1); }
      else { el.setAttribute("pathLength", 1000); el.setAttribute("stroke-dasharray", "1000 1000"); el.style.strokeDashoffset = 1000 * (1 - clamp(v, 0, 1)); show(el, 1); }
    });

    // les droites : la diagonale y = x, un trait vertical
    const grand = 8 * Math.max(W.x1 - W.x0, W.y1 - W.y0);
    this.ln.forEach((el, i) => {
      const e = (J.lines || [])[i], vis = e ? visOf(e.vis, p) : 0;
      if (!e || !(vis > 0)) { show(el, 0); return; }
      let a, b;
      if (e.kind === "v") { a = [e.x, W.y0 - grand]; b = [e.x, W.y1 + grand]; }
      else { const xa = e.xa != null ? e.xa : W.x0 - grand, xb = e.xb != null ? e.xb : W.x1 + grand; a = [xa, e.m * xa + e.b]; b = [xb, e.m * xb + e.b]; }
      const A = P(0, ...a), Bq = P(0, ...b);
      el.setAttribute("x1", fi(A[0])); el.setAttribute("y1", fi(A[1])); el.setAttribute("x2", fi(Bq[0])); el.setAttribute("y2", fi(Bq[1]));
      el.setAttribute("class", e.cls); el.setAttribute("stroke-width", e.w || 2.4);
      if (e.dash) el.setAttribute("stroke-dasharray", e.dash); else el.removeAttribute("stroke-dasharray");
      show(el, vis);
    });

    // les points
    this.pt.forEach((q, i) => {
      const e = (J.pts || [])[i], vis = e ? visOf(e.vis, p) : 0;
      if (!e || !(vis > 0)) { show(q.c, 0); show(q.t, 0); return; }
      const r = mirR(e.mir, p), m = P(r, val(e.x, p), val(e.y, p));
      q.c.setAttribute("cx", fi(m[0])); q.c.setAttribute("cy", fi(m[1])); q.c.setAttribute("r", e.r || 7.5); q.c.setAttribute("class", e.cls || "s-a"); show(q.c, vis);
      const lab = e.lab ? val(e.lab, p) : "";
      if (lab) { setFx(q.t, lab); pose(q.t, e.an || "start", m[0] + (e.dx || 0), m[1] + (e.dy || 0)); show(q.t, vis); } else show(q.t, 0);
    });
    // des étiquettes seules
    this.lb.forEach((t, i) => {
      const e = (J.labs || [])[i], vis = e ? visOf(e.vis, p) : 0;
      if (!e || !(vis > 0.001)) { show(t, 0); return; }
      const r = mirR(e.mir, p), m = P(r, val(e.x, p), val(e.y, p));
      setFx(t, val(e.txt, p)); pose(t, e.an || "start", m[0] + (e.dx || 0), m[1] + (e.dy || 0)); show(t, vis);
    });

    // le solide de révolution : la tranche en x, le secteur qui balaie, le rayon, les traces, le médaillon
    const V = J.vol;
    const tranche = (xt) => ({ cx: X(xt), cy: Y(0), r: Math.abs(V.fn(xt)) });
    this.tr.forEach((el, k) => {
      if (!V || !(p.tr > 0) || k < 1 || k > V.n) { show(el, 0); return; }
      const xk = V.a + ((V.b - V.a) * k) / V.n, q = tranche(xk);
      el.setAttribute("cx", fi(q.cx)); el.setAttribute("cy", fi(q.cy)); el.setAttribute("rx", fi(ux * K_ELL * q.r)); el.setAttribute("ry", fi(uy * q.r));
      show(el, xk <= p.xt + 1e-9 ? 0.55 * p.tr : 0);
    });
    if (V && (p.seg > 0 || p.rot > 0)) {
      const q = tranche(p.xt), rx = ux * K_ELL * q.r, ry = uy * q.r, th = 2 * Math.PI * clamp(p.rot, 0, 1);
      const pt = (a) => [q.cx + rx * Math.sin(a), q.cy - ry * Math.cos(a)];
      const o = Math.max(p.seg, p.rot);
      this.ve.setAttribute("cx", fi(q.cx)); this.ve.setAttribute("cy", fi(q.cy)); this.ve.setAttribute("rx", fi(rx)); this.ve.setAttribute("ry", fi(ry)); show(this.ve, clamp(p.rot * 5, 0, 1));
      let sect = `M${fi(q.cx)} ${fi(q.cy)}`;
      const n = Math.max(2, Math.ceil(th / 0.1));
      for (let k = 0; k <= n; k++) { const a = (th * k) / n, z = pt(a); sect += `L${fi(z[0])} ${fi(z[1])}`; }
      sect += "Z";
      this.vw.setAttribute("d", sect); this.vh.setAttribute("d", sect); show(this.vw, p.rot > 0 ? 1 : 0); show(this.vh, p.rot > 0 ? 1 : 0);
      const e1 = pt(th);
      this.vr.setAttribute("x1", fi(q.cx)); this.vr.setAttribute("y1", fi(q.cy)); this.vr.setAttribute("x2", fi(e1[0])); this.vr.setAttribute("y2", fi(e1[1])); show(this.vr, o);
      this.vp.setAttribute("cx", fi(e1[0])); this.vp.setAttribute("cy", fi(e1[1])); show(this.vp, o);
    } else [this.ve, this.vw, this.vh, this.vr, this.vp].forEach((s) => show(s, 0));
    {
      const o = V ? p.med : 0, cxm = Math.min(Rt + 74, 930), cym = T + 100;
      show(this.mg, o);
      [this.mw, this.mh, this.mc].forEach((s) => { s.setAttribute("cx", fi(cxm)); s.setAttribute("cy", fi(cym)); });
      this.mr.setAttribute("x1", fi(cxm)); this.mr.setAttribute("y1", fi(cym)); this.mr.setAttribute("x2", fi(cxm)); this.mr.setAttribute("y2", fi(cym - 52));
      pose(this.mt, "middle", cxm, cym + 52 + 30); pose(this.mt2, "middle", cxm, cym - 52 - 14);
    }

    // la légende, en haut à gauche (ou à droite)
    this.lg.forEach((q, i) => {
      const e = (J.leg || [])[i], vis = e ? visOf(e.vis, p) : 0;
      if (!e || !(vis > 0.001)) { show(q.g, 0); return; }
      const x0 = J.legPos === "tr" ? Rt - (J.legW || 360) - 8 : L + 14, y0 = T + 14 + e.slot * 36;
      q.g.setAttribute("transform", `translate(${fi(x0)} ${fi(y0)})`);
      ["a", "b", "o", "d"].forEach((k) => show(q[k], (e.sw === k.toUpperCase() || e.sw === k) ? 1 : 0));
      setFx(q.t, e.txt(p)); show(q.g, vis);
    });
  },
});

scene("miroir", def("ln"));
scene("aire", def("xex"));
}
