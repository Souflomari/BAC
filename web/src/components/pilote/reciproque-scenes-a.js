/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Fonction réciproque, Rolle et accroissements finis », première partie : le rappel (`savoir`,
 * copie de derivation-scenes-a.js) et les trois figures de courbes, `reflet` (la courbe et son reflet dans
 * y = x : copie adaptée de `miroir`, exponentielle), `courbe` (copie de `courbe`, tvi) et `der` (copie de
 * `der`, dérivation). Les trois sont bâties sur le même moteur de tracé, parce qu'elles dessinent les mêmes
 * choses : un repère gradué, des courbes tirées d'une liste fermée de « jeux », leur image par la symétrie
 * d'axe y = x (ou en cours de pliage), des tangentes et leur triangle de pente, des droites, un segment J sur
 * l'axe des ordonnées, une corde et sa parallèle qui glisse.
 *
 * Toute chose tracée est donnée dans un jeu par ses coordonnées de départ ; une clé `mir` (un nombre, ou le
 * nom d'un paramètre) la fait passer par (x ; y) → (x + (y − x)r ; y + (x − y)r) : r = 0 la laisse, r = 1 la
 * reflète dans y = x, entre les deux elle se plie. Aucune couleur écrite en dur : les classes de pilote.css
 * seulement. Tous les nombres viennent de reciproque-outils.js.
 */
import {
  fr, ent, fracTxt, fracBig, FIG, CUBE, cote, fCube, lecV, PARAB, fParab, REX, fR, G, fG, PREF, H2, fH, K3, fK, fKp, RAP, fRap,
  F20, B20, LN3, F22, B22, G21, B21, fP, fPp, ROLLE, fD, ROLD, fS, fSp, CORDE, TAFE, IAF, fV, VABS, B19, F19, F19s, F24, SAV,
} from "./reciproque-outils";

export const PL = { x0: 150, x1: 950, y0: 150, y1: 606 };
const INF = Infinity;
const POS = { tl: [PL.x0 + 18, PL.y0 + 30, "start"], tr: [PL.x1 - 18, PL.y0 + 30, "end"], bl: [PL.x0 + 18, PL.y1 - 16, "start"] };

export function scenesA(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- 1. ce qu'il faut savoir : résoudre y = ax + b en x ---------- */
scene("savoir", {
  p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
  build(g) {
    this.ti = titre(g, "Ce qu’il faut savoir", "aller et retour");
    this.qg = E("g", {}, g);
    fx(this.qg, 500, 330, `*y* = ${SAV.a}*x* + ${SAV.b} : *x* =`, "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 520, 330, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 520, 330, `(*y* − ${SAV.b})/${SAV.a}`, "t-big2 s-a");
    const L = [
      ["*f* continue et strictement croissante sur [*a* ; *b*] : *f*([*a* ; *b*]) = [*f*(*a*) ; *f*(*b*)]", "décroissante : [*f*(*b*) ; *f*(*a*)]"],
      ["le symétrique de (*a* ; *b*) par rapport à *y* = *x* est (*b* ; *a*)", "on échange les deux coordonnées"],
      ["(*u* ∘ *v*)′ = *v*′ × (*u*′ ∘ *v*)", "la dérivée d’une composée"],
    ];
    this.rs = L.map(([a, b], i) => {
      const rg = E("g", {}, g), y = 250 + i * 120;
      fx(rg, 500, y, a, "t-lab2 s-ink", "middle");
      fx(rg, 500, y + 38, b, "t-lab s-dim", "middle");
      return rg;
    });
  },
  render() {
    const p = this.p;
    show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    this.qg.setAttribute("transform", `translate(0 ${(-clamp(p.r1 * 2, 0, 1) * 150).toFixed(1)})`);
    [clamp(p.r1 * 2 - 1, 0, 1), p.r2, p.r3].forEach((v, i) => show(this.rs[i], v));
  },
});

/* ---------- le moteur de tracé ---------- */
E("rect", { id: "rc-clip-r", x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, E("clipPath", { id: "rc-clip" }, defs));
const CLIP = defs.querySelector("#rc-clip-r");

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

const C = (fn, o = {}) => ({ fn, dom: [-INF, INF], vis: "cb", cls: "k-ink", w: 3.2, ...o });
const R = (fn, o = {}) => C(fn, { vis: "rf", mir: 1, cls: "k-a", ...o });
const DIAG = { kind: "ob", m: 1, b: 0, vis: "diag", cls: "k-dim", dash: "10 7", w: 2.2, lab: "*y* = *x*", atEnd: true, dx: 8, dy: 30 };
// un triangle de pente : trois sommets et les noms des deux côtés
const TRI = (x0, y0, dx, dy, side = -1) => (side < 0
  ? { pts: [[x0 - dx, y0 - dy], [x0, y0 - dy], [x0, y0]], labs: [ent(dx), ent(dy)] }
  : { pts: [[x0 + dx, y0 + dy], [x0, y0 + dy], [x0, y0]], labs: [ent(dx), ent(dy)] });
const tangente = (fn, x0, d, o = {}) => ({ x0, y0: fn(x0), d, cls: "k-ink", w: 3.4, vis: "tn", ...o });

const JEUX = {};
const AX = { xl: "*x*", yl: "*y*" };

// l'énigme : V = c³, c ≥ 0, fenêtre orthonormée [0 ; 10]²
JEUX.cube0 = {
  win: FIG.cube0, titre: "Le réservoir cubique", sous: "situation modèle", xl: "*c* (dm)", yl: "*V* (L)", xl2: "*V* (L)", yl2: "*c* (dm)",
  courbes: [C(fCube, { dom: [0, INF] }), R(fCube, { dom: [0, INF] })],
  lines: [
    { kind: "h", y: (p) => p.v, vis: "hl", cls: "k-ink", dash: "7 6", w: 2.2 },
    { kind: "h", y: (p) => p.v, vis: "hl2", mir: 1, cls: "k-ink", dash: "7 6", w: 2.2 },
    { ...DIAG, dx: -14, dy: -8, an: "end" },
  ],
  segs: [
    { x1: (p) => cote(p.v), y1: (p) => p.v, x2: (p) => cote(p.v), y2: 0, vis: "hl", cls: "k-dim", dash: "5 5", w: 2 },
    { x1: (p) => cote(p.v), y1: (p) => p.v, x2: (p) => cote(p.v), y2: 0, vis: "hl2", mir: 1, cls: "k-dim", dash: "5 5", w: 2 },
  ],
  pts: [
    { x: CUBE.c0, y: CUBE.V0, lab: `(${ent(CUBE.c0)} ; ${ent(CUBE.V0)})`, vis: "pa", dx: 14, dy: -14 },
    { x: CUBE.c0, y: CUBE.V0, lab: `(${ent(CUBE.V0)} ; ${ent(CUBE.c0)})`, vis: "pa2", mir: 1, dx: -14, dy: -14, an: "end" },
    { x: (p) => cote(p.v), y: (p) => p.v, vis: "hl", r: 8, cls: "s-ink" },
    { x: (p) => cote(p.v), y: (p) => p.v, vis: "hl2", mir: 1, r: 8, cls: "s-ink" },
  ],
  tans: [
    tangente(fCube, CUBE.c0, [1.62, 2.2], { m: CUBE.fp0 }),
    tangente(fCube, CUBE.c0, [1.62, 2.2], { m: CUBE.fp0, mir: 1, vis: "tm", cls: "k-a", lab: null }),
  ],
  lec: (p) => [lecV(p.v)],
  lecPos: "br",
};

// le cube sur ℝ (point-reflet, pliage, rappel)
JEUX.cube = {
  win: FIG.cube, titre: "La courbe de f⁻¹", sous: "*f*(*x*) = *x*^{3} sur ℝ", ...AX,
  courbes: [C(fCube), R(fCube), C(fCube, { vis: "pl", mir: "plie", cls: "k-a", full: true })],
  lines: [DIAG],
  segs: [{ x1: PREF.a, y1: PREF.b, x2: PREF.b, y2: PREF.a, vis: "perp", cls: "k-dim", dash: "5 5", w: 2 }],
  pts: [
    { x: PREF.a, y: PREF.b, lab: `(${ent(PREF.a)} ; ${ent(PREF.b)})`, vis: "pa", dx: 14, dy: -12 },
    { x: PREF.a, y: PREF.b, lab: `(${ent(PREF.b)} ; ${ent(PREF.a)})`, vis: "pa2", mir: 1, dx: 14, dy: -12 },
  ],
};

// la courbe d'une fonction décroissante sur un demi-intervalle, avec asymptote
const g_ = (titre, sous) => ({
  win: FIG.homo, titre, sous, ...AX,
  courbes: [C(fG, { dom: [G.a, G.b], refine: [G.a] }), R(fG, { dom: [G.a, G.b], refine: [G.a] })],
  lines: [{ kind: "v", x: G.a, vis: "as", cls: "k-ink", dash: "9 7", w: 2, lab: `*x* = ${ent(G.a)}`, at: [G.a, -0.45], dx: 8, dy: 5, an: "start" }, DIAG],
  pts: [{ x: G.b, y: G.gb, lab: `(${ent(G.b)} ; ${ent(G.gb)})`, vis: "pa", dx: 14, dy: -14 }],
  bands: [{ a: G.gb, b: INF, vis: "j", lab: "*J*" }],
});
JEUX.homo = g_("L’intervalle J", "*g*(*x*) = (*x* + 1)/(*x* − 1) sur ]1 ; 3]");
JEUX.homoS = g_("Le sens de variation", "*g*(*x*) = (*x* + 1)/(*x* − 1) sur ]1 ; 3]");

JEUX.parab3 = {
  win: FIG.parab3, titre: "Un seul antécédent", sous: "*q*(*x*) = *x*^{2} sur [−3 ; 3]", ...AX,
  courbes: [C(fParab, { dom: [PARAB.lo, PARAB.hi] }), C(fParab, { dom: [0, PARAB.hi], vis: "dr", cls: "k-a", w: 4.4 })],
  lines: [{ kind: "h", y: PARAB.v, vis: "hl", cls: "k-ink", dash: "7 6", w: 2.2, lab: `*y* = ${ent(PARAB.v)}`, at: [0.25, PARAB.v], dx: 0, dy: -12, an: "start" }],
  pts: [
    { x: -PARAB.a, y: PARAB.v, lab: `(−${ent(PARAB.a)} ; ${ent(PARAB.v)})`, vis: "pa", dx: -12, dy: -14, an: "end" },
    { x: PARAB.a, y: PARAB.v, lab: `(${ent(PARAB.a)} ; ${ent(PARAB.v)})`, vis: "pa", dx: 12, dy: -14 },
  ],
  chemins: [{ pts: [[0, PARAB.v], [PARAB.a, PARAB.v], [PARAB.a, 0]], vis: "fl", cls: "k-a", w: 2.8 }],
  labs: [{ x: 0, y: PARAB.v, txt: "*y*", vis: "fl", dx: -16, dy: 6, an: "end" }, { x: PARAB.a, y: 0, txt: "*x*", vis: "fl", dx: 22, dy: -14, an: "start" }],
};
JEUX.r1 = {
  win: FIG.r1, titre: "Trouver f⁻¹", sous: "*r*(*x*) = *x*^{2} + 1 sur [0 ; +∞[", ...AX,
  courbes: [C(fR, { dom: [0, INF] })],
  lines: [{ kind: "h", y: REX.y, vis: "hl", cls: "k-ink", dash: "7 6", w: 2.2 }],
  segs: [{ x1: REX.x, y1: REX.y, x2: REX.x, y2: 0, vis: "hl", cls: "k-dim", dash: "5 5", w: 2 }],
  pts: [{ x: REX.x, y: REX.y, vis: "hl", r: 8, cls: "s-ink" }],
  lec: () => [`*y* = ${ent(REX.y)} → *x* = ${ent(REX.x)} = √(${ent(REX.y)} − 1)`],
};

// k(x) = (x − 1)³ + 1 : la pente de f⁻¹
const kTri = (a) => ({ pts: [[a - 1, fK(a) - fKp(a)], [a, fK(a) - fKp(a)], [a, fK(a)]], labs: [ent(1), ent(fKp(a))] });
JEUX.k3 = {
  win: FIG.k3, titre: "La pente de f⁻¹", sous: "*k*(*x*) = (*x* − 1)^{3} + 1", ...AX,
  courbes: [C(fK), R(fK)],
  lines: [DIAG],
  pts: [
    { x: K3.a, y: K3.fa, lab: `(${ent(K3.a)} ; ${ent(K3.fa)})`, vis: "pa", dx: 14, dy: 36 },
    { x: 1.8, y: fK(1.8), lab: "(*a* ; *b*)", vis: "pc", dx: 14, dy: 34 },
    { x: 1.8, y: fK(1.8), lab: "(*b* ; *a*)", vis: "pc2", mir: 1, dx: -12, dy: -12, an: "end" },
  ],
  tans: [
    { x0: K3.a, y0: K3.fa, m: K3.m, d: [0.9, 2.6], cls: "k-ink", w: 3.4, vis: "tn", tri: kTri(K3.a) },
    { x0: K3.a, y0: K3.fa, m: K3.m, d: [0.9, 2.6], cls: "k-a", w: 3.4, vis: null, mir: "rb", tri: kTri(K3.a) },
    { x0: 1.8, y0: fK(1.8), m: fKp(1.8), d: [0.9, 2.5], cls: "k-ink", w: 3, vis: "pc", lab: "pente *m*", lt: 0, ldx: 14, ldy: 10 },
    { x0: 1.8, y0: fK(1.8), m: fKp(1.8), d: [0.9, 2.5], cls: "k-a", w: 3, vis: "pc2", mir: 1, lab: "pente 1/*m*", lt: 0, ldx: -10, ldy: 36, lan: "end" },
  ],
};
JEUX.k3v = {
  win: FIG.k3v, titre: "Une pente nulle", sous: "*k*(*x*) = (*x* − 1)^{3} + 1, au point (1 ; 1)", ...AX,
  courbes: [C(fK), R(fK)],
  lines: [DIAG],
  pts: [{ x: K3.v, y: K3.fv, lab: `(${ent(K3.v)} ; ${ent(K3.fv)})`, vis: "pa", dx: 16, dy: 34 }],
  tans: [
    { x0: K3.v, y0: K3.fv, m: 0, d: [-0.6, 2.7], cls: "k-ink", w: 3.4, vis: "tn" },
    { x0: K3.v, y0: K3.fv, m: 0, d: [-0.6, 2.7], cls: "k-a", w: 3.4, vis: null, mir: "rb" },
  ],
  note: "*m* = 0 : 1/*m* n’existe pas",
};

// h(x) = 2 − 1/x : une asymptote horizontale
JEUX.h2 = {
  win: FIG.h2, titre: "Une asymptote", sous: "*h*(*x*) = 2 − 1/*x* sur ]0 ; +∞[", ...AX,
  courbes: [C(fH, { dom: [0, INF], refine: [0] }), R(fH, { dom: [0, INF], refine: [0] })],
  lines: [
    { kind: "h", y: H2.c, vis: "as", cls: "k-ink", dash: "9 7", w: 2, lab: `*y* = ${ent(H2.c)}`, at: [5.3, H2.c], dx: 0, dy: -12, an: "end" },
    { kind: "h", y: H2.c, vis: "as2", mir: 1, cls: "k-a", dash: "9 7", w: 2.4, lab: `*x* = ${ent(H2.c)}`, at: [5.3, H2.c], dx: 12, dy: 0, an: "start" },
    DIAG,
  ],
};

// le bac 2020 : f(x) = −x + 5/2 − ½e^{x−2}(e^{x−2} − 4)
JEUX.bac20 = {
  win: FIG.bac20, titre: "Bac 2020, session normale", sous: "Problème, question 8", ...AX,
  courbes: [C(F20), R(F20)],
  lines: [
    { kind: "ob", m: -1, b: 2.5, vis: "as", cls: "k-ink", dash: "9 7", w: 2, lab: "(Δ)", at: [-3.6, 6.1], dx: 14, dy: 0, an: "start" },
    DIAG,
  ],
  pts: [
    { x: 2, y: F20(2), lab: "A(2,2)", vis: "pa", dx: -10, dy: 26, an: "end" },
    { x: B20.a, y: B20.fa, vis: "tn", r: 6.5, cls: "s-ink" },
    { x: B20.a, y: B20.fa, vis: "tn2", mir: 1, r: 6.5, cls: "s-a" },
  ],
  tans: [
    { x0: B20.a, y0: B20.fa, m: B20.fp, d: [B20.a - 0.55, B20.a + 0.45], cls: "k-ink", w: 3.2, vis: "tn" },
    { x0: B20.a, y0: B20.fa, m: B20.fp, d: [B20.a - 0.55, B20.a + 0.45], cls: "k-a", w: 3.2, vis: "tn2", mir: 1, lab: `pente ${fracTxt(B20.pente)}`, lt: 0.65, ldx: 16, ldy: -6, lan: "start" },
  ],
};
// le bac 2022 : f(x) = x(e^{x/2} − 1)²
JEUX.bac22 = {
  win: FIG.bac22, titre: "Bac 2022, session normale", sous: "Problème, question 7", ...AX,
  courbes: [C(F22), R(F22)],
  lines: [{ ...DIAG, atEnd: false, at: [3.5, 3.5], dx: 12, dy: 50 }],
  pts: [{ x: B22.a, y: B22.a, lab: "(ln 4 ; ln 4)", vis: "pa", dx: 16, dy: 34 }],
};
// le bac 2021 : g(x) = 2x ln x − 2x sur [1, +∞[
JEUX.bac21 = {
  win: FIG.bac21, titre: "Bac 2021, session normale", sous: "Problème, question 7", ...AX,
  courbes: [C(G21, { dom: [1, INF] }), R(G21, { dom: [1, INF] })],
  lines: [{ ...DIAG, atEnd: false, at: [-2, -2], dx: 14, dy: 30 }],
  pts: [{ x: B21.a, y: B21.g1, lab: `(${ent(B21.a)}, ${ent(B21.g1)})`, vis: "pa", dx: 12, dy: 30 }, { x: B21.a, y: B21.g1, lab: `(${ent(B21.g1)}, ${ent(B21.a)})`, vis: "pa2", mir: 1, dx: 12, dy: -12 }],
  tans: [
    { x0: B21.a, y0: B21.g1, m: 0, d: [0.2, 2.2], cls: "k-ink", w: 3.2, vis: "tn" },
    { x0: B21.a, y0: B21.g1, m: 0, d: [0.2, 2.2], cls: "k-a", w: 3.2, vis: "tn2", mir: 1 },
  ],
};

// Rolle (SM)
JEUX.rolle = {
  win: FIG.rolle, ortho: false, step: { x: 1, y: 0.5 }, titre: "1691 : Rolle", sous: "un polynôme et son polynôme dérivé", ...AX,
  courbes: [C(fP)],
  lines: [{ kind: "v", x: ROLLE.mil, vis: "mil", cls: "k-dim", dash: "7 6", w: 2.2, lab: "milieu", at: [ROLLE.mil, 0.7], dx: -10, dy: 0, an: "end" }],
  segs: [{ x1: ROLLE.a, y1: 0, x2: ROLLE.b, y2: 0, vis: "cd", cls: "k-a", w: 4.4 }],
  pts: ROLLE.r.map((x) => ({ x, y: 0, vis: "rac", r: 8, cls: "s-ink" })),
  tans: [tangente(fP, ROLLE.c, [ROLLE.c - 0.8, ROLLE.c + 0.8], { m: 0, vis: "tn", cls: "k-a" })],
  labs: [{ x: 2, y: 0, txt: `*P*(${ent(ROLLE.a)}) = *P*(${ent(ROLLE.b)})`, vis: "cd", dx: 0, dy: -16, an: "middle" }],
};
JEUX.abs1 = {
  win: FIG.abs1, ortho: false, titre: "*f*(*x*) = |*x*| sur [−1 ; 1]", sous: "entre −1 et 1", ...AX,
  courbes: [C(Math.abs, { dom: [-1, 1] })],
  segs: [{ x1: -1, y1: 1, x2: 1, y2: 1, vis: "cd", cls: "k-a", w: 4 }],
  pts: [{ x: -1, y: 1, lab: "(−1 ; 1)", vis: "pa", dx: -12, dy: -12, an: "end" }, { x: 1, y: 1, lab: "(1 ; 1)", vis: "pa", dx: 12, dy: -12 }],
  tans: [
    { x0: 0, y0: 0, m: -1, d: [-0.9, 0], cls: "k-a", w: 3.4, vis: "tn", lab: "pente −1", lt: 0.5, ldx: -12, ldy: 20, lan: "end" },
    { x0: 0, y0: 0, m: 1, d: [0, 0.9], cls: "k-a", w: 3.4, vis: "tn", lab: "pente +1", lt: 0.5, ldx: 14, ldy: 22 },
  ],
};
JEUX.cub = {
  win: FIG.cub, ortho: false, titre: "Rolle pour *d*″(*c*) = 0", sous: "*d*(*x*) = *x*^{3} − 3*x*", ...AX,
  courbes: [C(fD)],
  tans: [tangente(fD, ROLD.a, [-1.7, -0.3], { m: 0 }), tangente(fD, ROLD.b, [0.3, 1.7], { m: 0 })],
};
JEUX.cub2 = { ...JEUX.cub, pts: [{ x: 0, y: 0, lab: "(0 ; 0)", vis: "pa", dx: 14, dy: -14 }] };

// les accroissements finis (SM)
const corde = (titre, sous) => ({
  win: FIG.corde, ortho: false, step: { x: 1, y: 0.5 }, titre, sous, ...AX,
  courbes: [C(fS, { dom: [0, INF] })],
  segs: [{ x1: CORDE.a, y1: CORDE.fa, x2: CORDE.b, y2: CORDE.fb, vis: "cd", cls: "k-ink", w: 3 }],
  pts: [
    { x: CORDE.a, y: CORDE.fa, lab: `A(${ent(CORDE.a)} ; ${ent(CORDE.fa)})`, vis: "pa", dx: 12, dy: 34 },
    { x: CORDE.b, y: CORDE.fb, lab: `B(${ent(CORDE.b)} ; ${ent(CORDE.fb)})`, vis: "pa", dx: -12, dy: -14, an: "end" },
    { x: CORDE.c, y: CORDE.fc, vis: "ct", r: 8, cls: "s-a" },
  ],
  lines: [
    { kind: "par", m: CORDE.m, from: [CORDE.a, CORDE.fa], to: [CORDE.c, CORDE.fc], key: "par", vis: "par", cls: "k-a", w: 3.4 },
    { kind: "v", x: CORDE.mil, vis: "mil", cls: "k-dim", dash: "7 6", w: 2.2, lab: "milieu", at: [CORDE.mil, 0.35], dx: 0, dy: 0, an: "middle" },
  ],
  labs: [{ x: 2.6, y: 1.6, txt: "pente de la corde", vis: "tl", dx: 0, dy: 40, an: "start" }, { x: CORDE.c, y: CORDE.fc, txt: "*s*′(*c*)", vis: "tl", dx: -14, dy: -16, an: "end" }],
});
JEUX.corde = corde("Une corde", "*s*(*x*) = √*x* sur [1 ; 4]");
JEUX.tafe = {
  ...corde("Pour tout t > 0", "*s*(*x*) = √*x* sur [1 ; 1 + *t*]"),
  pts: [
    { x: TAFE.a, y: fS(TAFE.a), lab: "(1 ; 1)", vis: "pa", dx: 12, dy: 34 },
    { x: TAFE.b, y: fS(TAFE.b), lab: "(1 + *t* ; √(1 + *t*))", vis: "pa", dx: 14, dy: 34, an: "start" },
  ],
  lines: [],
  labs: [],
  tans: [
    { x0: TAFE.a, y0: fS(TAFE.a), m: TAFE.ma, d: [0.2, 2.4], cls: "k-a", w: 3.2, vis: "tn", lab: `pente ${fracTxt(TAFE.ma)}`, ldx: 8, ldy: -20 },
    { x0: TAFE.b, y0: fS(TAFE.b), m: TAFE.mb, d: [2.6, 4.7], cls: "k-a", w: 3.2, vis: "tn", lab: `pente ${fracTxt(TAFE.mb)}`, lt: 0.55, ldx: 0, ldy: -24, lan: "middle" },
  ],
  lec: () => [`*t* = ${ent(TAFE.t)}`],
};
JEUX.rac9 = {
  win: FIG.rac9, ortho: false, step: { x: 0.5, y: 0.1 }, titre: "Sans calculatrice", sous: "*s*(*x*) = √*x*, de 9 à 9,3", ...AX,
  courbes: [C(fS, { dom: [8, 10] })],
  segs: [{ x1: IAF.x, y1: fS(IAF.x), x2: IAF.x + IAF.h, y2: fS(IAF.x + IAF.h), vis: "cd", cls: "k-ink", w: 3 }],
  pts: [{ x: IAF.x, y: fS(IAF.x), lab: "(9 ; 3)", vis: "pa", dx: -12, dy: -14, an: "end" }, { x: IAF.x + IAF.h, y: fS(IAF.x + IAF.h), lab: `(${fr(IAF.x + IAF.h, 1)} ; √${fr(IAF.x + IAF.h, 1)})`, vis: "pa", dx: 12, dy: 34 }],
  tans: [{ x0: IAF.x, y0: fS(IAF.x), m: IAF.k, d: [8.3, 9.9], cls: "k-a", w: 3.2, vis: "tn", lab: `pente ${fracTxt(IAF.k)}`, lt: 0.5, ldx: 0, ldy: -36, lan: "middle" }],
};
JEUX.inv24 = {
  win: FIG.inv24, ortho: false, step: { x: 1, y: 0.1 }, titre: "Une majoration", sous: "*v*(*x*) = 1/*x* sur [2 ; 4]", ...AX,
  courbes: [C(fV, { dom: [0.15, INF] })],
  pts: [{ x: VABS.a, y: fV(VABS.a), lab: `(${ent(VABS.a)} ; ${fracTxt(fV(VABS.a))})`, vis: "pa", dx: 14, dy: -14 }, { x: VABS.b, y: fV(VABS.b), lab: `(${ent(VABS.b)} ; ${fracTxt(fV(VABS.b))})`, vis: "pa", dx: -12, dy: 34, an: "end" }],
  tans: [
    { x0: VABS.a, y0: fV(VABS.a), m: VABS.ma, d: [1.2, 3.2], cls: "k-a", w: 3.2, vis: "tn", lab: `pente ${fracBig(VABS.ma)}`, lt: 0.12, ldx: -12, ldy: 10, lan: "end" },
    { x0: VABS.b, y0: fV(VABS.b), m: VABS.mb, d: [2.8, 4.9], cls: "k-a", w: 3.2, vis: "tn", lab: `pente ${fracBig(VABS.mb)}`, lt: 0.75, ldx: 0, ldy: -22, lan: "middle" },
  ],
};
// le bac SM
JEUX.bac24 = { win: FIG.bac24, ortho: false, step: { x: 1, y: 1 }, titre: "Bac SM 2024, session normale", sous: "Exercice 1, question 8", ...AX, courbes: [C(F24, { dom: [1, INF] })] };
JEUX.bac19 = {
  win: FIG.bac19, ortho: false, step: { x: 0.2, y: 0.2 }, titre: "Bac SM 2019, session normale", sous: "Exercice 4, partie I, question 3", ...AX,
  courbes: [C(F19, { dom: [0, 1] })],
  pts: [{ x: B19.x0, y: F19(B19.x0), lab: "I", vis: "pa", dx: 14, dy: -14 }],
};
JEUX.bac19s = {
  win: FIG.bac19s, ortho: false, step: { x: 0.2, y: 1 }, titre: "Bac SM 2019, session normale", sous: "la courbe de *f*″ sur [0, 1]", ...AX, yl: "*y*",
  courbes: [C(F19s, { dom: [0, 1] })],
  lines: [{ kind: "h", y: 0, vis: "ax0", cls: "k-ink", w: 1.4 }],
};

/* ---------- les clés de paramètres : tout ce qu'un jeu cite, à 0 au départ ---------- */
const CLES = new Set(["f", "ax", "v", "plie", "rb", "par", "lect", "note", "sw"]);
const DEF = { f: "cube0", ax: 1, v: 9 };
Object.values(JEUX).forEach((J) => {
  ["courbes", "lines", "segs", "pts", "tans", "bands", "chemins", "labs"].forEach((k) => (J[k] || []).forEach((e) => {
    if (e.vis) CLES.add(e.vis);
    if (typeof e.mir === "string") CLES.add(e.mir);
    if (e.key) CLES.add(e.key);
  }));
});
const P0 = {};
CLES.forEach((k) => { P0[k] = k in DEF ? DEF[k] : 0; });

const POOL = { courbes: 4, lines: 4, segs: 3, pts: 5, tans: 4, labs: 4, chemins: 1, bands: 1 };

const def = (nom) => ({
  p: { ...P0 },
  build(g) {
    this.ti = titre(g, "", "");
    this.ax = E("g", {}, g);
    this.axB = E("line", { class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.axL = E("line", { class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.xl = fx(this.ax, PL.x1, PL.y1 + 62, "", "t-lab s-dim", "end");
    this.yl = fx(this.ax, PL.x0 - 4, PL.y0 - 14, "", "t-lab s-dim", "start");
    this.gx = new Map(); this.gy = new Map();
    this.gr = E("g", {}, this.ax);
    const cg = E("g", { "clip-path": "url(#rc-clip)" }, g);
    this.z0x = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.45 }, cg);
    this.z0y = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.45 }, cg);
    const mk = (n, f) => Array.from({ length: n }, f);
    this.bd = mk(1, () => ({
      l: E("line", { class: "k-a", "stroke-width": 11, "stroke-opacity": 0.5 }, cg),
      c: E("circle", { r: 9, class: "s-a" }, cg), o: E("circle", { r: 9, class: "s-bg k-a", "stroke-width": 3.5 }, cg),
      ar: E("path", { class: "s-a" }, cg), t: fx(g, 0, 0, "", "t-lab2 s-ink rc-halo", "start"),
    }));
    this.cv = mk(POOL.courbes, () => E("path", { class: "k-ink nofill", "stroke-width": 3, "stroke-linejoin": "round" }, cg));
    this.ln = mk(POOL.lines, () => ({ l: E("line", {}, cg), t: fx(g, 0, 0, "", "t-lab2 s-ink rc-halo", "start") }));
    this.sg = mk(POOL.segs, () => E("line", { "stroke-linecap": "round" }, cg));
    this.ch = mk(POOL.chemins, () => E("path", { class: "k-a nofill", "stroke-dasharray": "9 7", "stroke-linejoin": "round", "marker-end": "url(#arw)" }, cg));
    this.tn = mk(POOL.tans, () => ({
      l: E("line", { "stroke-linecap": "round" }, cg), tri: E("path", { class: "k-dim nofill", "stroke-width": 2.2, "stroke-dasharray": "6 5" }, cg),
      tl: [fx(g, 0, 0, "", "t-lab2 s-ink rc-halo", "middle"), fx(g, 0, 0, "", "t-lab2 s-ink rc-halo", "middle")], t: fx(g, 0, 0, "", "t-lab2 s-ink rc-halo", "start"),
    }));
    this.pt = mk(POOL.pts, () => ({ c: E("circle", { r: 7.5 }, cg), t: fx(g, 0, 0, "", "t-lab2 s-ink rc-halo", "start") }));
    this.lb = mk(POOL.labs, () => fx(g, 0, 0, "", "t-lab2 s-ink rc-halo", "start"));
    this.tLect = [0, 1, 2].map(() => fx(g, 0, 0, "", "t-lab2 s-ink rc-halo", "start"));
    this.tNote = fx(g, PL.x1 - 14, PL.y1 - 16, "", "t-lab2 s-a rc-halo", "end");
  },
  // les points d'une courbe : l'échantillonnage dense près des bornes ouvertes demandées (`refine`)
  xs(c, W, mir) {
    const lo = mir ? Math.min(W.x0, W.y0) - 1 : W.x0 - 0.5, hi = mir ? Math.max(W.x1, W.y1) + 1 : W.x1 + 0.5;
    const a = Math.max(c.dom[0], lo), b = Math.min(c.dom[1], hi);
    if (!(b > a)) return [];
    const N = 320, xs = [];
    for (let i = 0; i <= N; i++) xs.push(a + ((b - a) * i) / N);
    (c.refine || []).forEach((q) => { for (let k = 1; k <= 22; k++) { const d = (b - a) * 0.5 ** k; if (q <= a + 1e-9) xs.push(a + d); else if (q >= b - 1e-9) xs.push(b - d); } });
    xs.sort((u, v) => u - v);
    return xs.filter((x) => !((c.refine || []).some((q) => Math.abs(x - q) < 1e-12)));
  },
  render() {
    const p = this.p, J = JEUX[p.f] || JEUX.cube0, W = J.win, fi = (v) => v.toFixed(1);
    // le repère : une seule unité sur les deux axes pour un jeu orthonormé
    const sx = (PL.x1 - PL.x0) / (W.x1 - W.x0), sy = (PL.y1 - PL.y0) / (W.y1 - W.y0), ort = J.ortho !== false, u = Math.min(sx, sy);
    const ux = ort ? u : sx, uy = ort ? u : sy, w = ux * (W.x1 - W.x0), h = uy * (W.y1 - W.y0);
    const L = PL.x0 + (PL.x1 - PL.x0 - w) / 2, B = PL.y1 - (PL.y1 - PL.y0 - h) / 2, T = B - h, Rt = L + w;
    const X = (x) => L + ux * (x - W.x0), Y = (y) => B - uy * (y - W.y0);
    CLIP.setAttribute("x", fi(L)); CLIP.setAttribute("y", fi(T)); CLIP.setAttribute("width", fi(w)); CLIP.setAttribute("height", fi(h));
    const P = (r, x, y) => { const q = Mp(r, x, y); return [X(q[0]), Y(q[1])]; };
    this.ti.set(J.titre, J.sous);
    const sw = p.sw > 0.5 && J.xl2;
    setFx(this.xl, sw ? J.xl2 : J.xl); setFx(this.yl, sw ? J.yl2 : J.yl);
    this.xl.setAttribute("x", fi(Rt)); this.xl.setAttribute("y", fi(B + 62)); this.yl.setAttribute("x", fi(L - 4)); this.yl.setAttribute("y", fi(T - 14));
    this.axB.setAttribute("x1", fi(L)); this.axB.setAttribute("x2", fi(Rt)); this.axB.setAttribute("y1", fi(B)); this.axB.setAttribute("y2", fi(B));
    this.axL.setAttribute("x1", fi(L)); this.axL.setAttribute("x2", fi(L)); this.axL.setAttribute("y1", fi(T)); this.axL.setAttribute("y2", fi(B));
    show(this.ax, p.ax);
    const tick = (pool, v, s, vert) => {
      let e = pool.get(v);
      if (!e) {
        e = vert
          ? { l: E("line", { class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s), "t-tick s-dim", "end") }
          : { l: E("line", { class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s), "t-tick s-dim", "middle") };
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
    this.z0x.setAttribute("x1", fi(L)); this.z0x.setAttribute("x2", fi(Rt)); this.z0x.setAttribute("y1", fi(Y(0))); this.z0x.setAttribute("y2", fi(Y(0))); show(this.z0x, W.y0 < 0 && W.y1 > 0 ? p.ax : 0);
    this.z0y.setAttribute("y1", fi(T)); this.z0y.setAttribute("y2", fi(B)); this.z0y.setAttribute("x1", fi(X(0))); this.z0y.setAttribute("x2", fi(X(0))); show(this.z0y, W.x0 < 0 && W.x1 > 0 ? p.ax : 0);

    const pose = (a, an, dx, dy) => { a.setAttribute("x", fi(dx)); a.setAttribute("y", fi(dy)); if (an) a.setAttribute("text-anchor", an); };
    // les courbes
    this.cv.forEach((el, i) => {
      const c = (J.courbes || [])[i];
      if (!c) { show(el, 0); return; }
      const r = mirR(c.mir, p), v = p[c.vis] || 0;
      if (!(v > 0)) { show(el, 0); return; }
      let d = "", ouvert = false;
      for (const x of this.xs(c, W, r > 0)) {
        const y = c.fn(x);
        if (!Number.isFinite(y)) { ouvert = false; continue; }
        const q = P(r, x, y), qx = clamp(q[0], -4000, 4000), qy = clamp(q[1], -4000, 4000);
        d += (ouvert ? "L" : "M") + fi(qx) + " " + fi(qy); ouvert = true;
      }
      el.setAttribute("d", d); el.setAttribute("class", `${c.cls} nofill`); el.setAttribute("stroke-width", c.w);
      if (c.full) { el.removeAttribute("pathLength"); el.setAttribute("stroke-dasharray", "none"); el.style.strokeDashoffset = 0; show(el, r > 0.001 ? 1 : 0); }
      else { el.setAttribute("pathLength", 1000); el.setAttribute("stroke-dasharray", "1000 1000"); el.style.strokeDashoffset = 1000 * (1 - clamp(v, 0, 1)); show(el, 1); }
    });
    // les droites : horizontales, verticales, obliques, la parallèle qui glisse
    const grand = 8 * Math.max(W.x1 - W.x0, W.y1 - W.y0);
    this.ln.forEach((q, i) => {
      const e = (J.lines || [])[i], vis = e ? (e.vis ? p[e.vis] || 0 : 1) : 0;
      if (!e || !(vis > 0)) { show(q.l, 0); show(q.t, 0); return; }
      const r = mirR(e.mir, p);
      let a, b;
      if (e.kind === "h") { const y = val(e.y, p); a = [W.x0 - grand, y]; b = [W.x1 + grand, y]; }
      else if (e.kind === "v") { const x = val(e.x, p); a = [x, W.y0 - grand]; b = [x, W.y1 + grand]; }
      else if (e.kind === "ob") { a = [W.x0 - grand, e.m * (W.x0 - grand) + e.b]; b = [W.x1 + grand, e.m * (W.x1 + grand) + e.b]; }
      else { // une parallèle à la corde, qui glisse de la corde jusqu'au point de contact
        const t = clamp(p[e.key] || 0, 0, 1), x = e.from[0] + t * (e.to[0] - e.from[0]), y = e.from[1] + t * (e.to[1] - e.from[1]);
        a = [x - grand, y - e.m * grand]; b = [x + grand, y + e.m * grand];
      }
      const A = P(r, ...a), Bq = P(r, ...b);
      q.l.setAttribute("x1", fi(A[0])); q.l.setAttribute("y1", fi(A[1])); q.l.setAttribute("x2", fi(Bq[0])); q.l.setAttribute("y2", fi(Bq[1]));
      q.l.setAttribute("class", e.cls); q.l.setAttribute("stroke-width", e.w || 2.4);
      if (e.dash) q.l.setAttribute("stroke-dasharray", e.dash); else q.l.removeAttribute("stroke-dasharray");
      show(q.l, vis);
      if (e.lab) {
        let at = e.at;
        if (e.atEnd) { const t = Math.min(W.x1, W.y1) - 0.14 * Math.min(W.x1 - W.x0, W.y1 - W.y0); at = [t, e.m * t + e.b]; }
        const m = P(r, ...at); setFx(q.t, e.lab); pose(q.t, e.an || "start", m[0] + (e.dx || 0), m[1] + (e.dy || 0)); show(q.t, vis); } else show(q.t, 0);
    });
    // les segments (cordes, pieds de perpendiculaire)
    this.sg.forEach((el, i) => {
      const e = (J.segs || [])[i], vis = e ? p[e.vis] || 0 : 0;
      if (!e || !(vis > 0)) { show(el, 0); return; }
      const r = mirR(e.mir, p), A = P(r, val(e.x1, p), val(e.y1, p)), Bq = P(r, val(e.x2, p), val(e.y2, p));
      el.setAttribute("x1", fi(A[0])); el.setAttribute("y1", fi(A[1])); el.setAttribute("x2", fi(Bq[0])); el.setAttribute("y2", fi(Bq[1]));
      el.setAttribute("class", e.cls); el.setAttribute("stroke-width", e.w || 2.4);
      if (e.dash) el.setAttribute("stroke-dasharray", e.dash); else el.removeAttribute("stroke-dasharray");
      show(el, vis);
    });
    // un chemin fléché (de y vers x)
    this.ch.forEach((el, i) => {
      const e = (J.chemins || [])[i], vis = e ? p[e.vis] || 0 : 0;
      if (!e || !(vis > 0)) { show(el, 0); return; }
      el.setAttribute("d", e.pts.map(([x, y], k) => (k ? "L" : "M") + fi(X(x)) + " " + fi(Y(y))).join(""));
      el.setAttribute("stroke-width", e.w || 2.8); show(el, vis);
    });
    // les tangentes, leur triangle de pente et le nom de leurs côtés
    this.tn.forEach((q, i) => {
      const e = (J.tans || [])[i];
      const r = e ? mirR(e.mir, p) : 0, vis = e ? (e.vis ? p[e.vis] || 0 : typeof e.mir === "string" ? (r > 0.001 ? 1 : 0) : 1) : 0;
      if (!e || !(vis > 0)) { show(q.l, 0); show(q.tri, 0); show(q.t, 0); q.tl.forEach((t) => show(t, 0)); return; }
      const [d0, d1] = e.d, y = (x) => e.y0 + e.m * (x - e.x0);
      const A = P(r, d0, y(d0)), Bq = P(r, d1, y(d1));
      q.l.setAttribute("x1", fi(A[0])); q.l.setAttribute("y1", fi(A[1])); q.l.setAttribute("x2", fi(Bq[0])); q.l.setAttribute("y2", fi(Bq[1]));
      q.l.setAttribute("class", e.cls); q.l.setAttribute("stroke-width", e.w || 3.2); show(q.l, vis);
      if (e.tri) {
        const V = e.tri.pts.map(([x, yy]) => P(r, x, yy));
        q.tri.setAttribute("d", `M${fi(V[0][0])} ${fi(V[0][1])}L${fi(V[1][0])} ${fi(V[1][1])}L${fi(V[2][0])} ${fi(V[2][1])}`);
        show(q.tri, vis);
        const gx = (V[0][0] + V[1][0] + V[2][0]) / 3, gy = (V[0][1] + V[1][1] + V[2][1]) / 3;
        [[0, 1], [1, 2]].forEach(([a, b], k) => {
          const mx = (V[a][0] + V[b][0]) / 2, my = (V[a][1] + V[b][1]) / 2, dx = mx - gx, dy = my - gy, n = Math.hypot(dx, dy) || 1;
          setFx(q.tl[k], e.tri.labs[k]); pose(q.tl[k], "middle", mx + (dx / n) * 26, my + (dy / n) * 26 + 7);
          show(q.tl[k], vis * clamp(Math.hypot(V[b][0] - V[a][0], V[b][1] - V[a][1]) / 24 - 0.4, 0, 1));
        });
      } else { show(q.tri, 0); q.tl.forEach((t) => show(t, 0)); }
      const lt = e.lt == null ? 1 : e.lt, Lp = [A[0] + lt * (Bq[0] - A[0]), A[1] + lt * (Bq[1] - A[1])];
      if (e.lab) { setFx(q.t, e.lab); pose(q.t, e.lan || "start", Lp[0] + (e.ldx || 0), Lp[1] + (e.ldy || 0)); show(q.t, vis * (typeof e.mir === "string" ? (r > 0.95 ? 1 : 0) : 1)); } else show(q.t, 0);
    });
    // les points
    this.pt.forEach((q, i) => {
      const e = (J.pts || [])[i], vis = e ? p[e.vis] || 0 : 0;
      if (!e || !(vis > 0)) { show(q.c, 0); show(q.t, 0); return; }
      const r = mirR(e.mir, p), m = P(r, val(e.x, p), val(e.y, p));
      q.c.setAttribute("cx", fi(m[0])); q.c.setAttribute("cy", fi(m[1])); q.c.setAttribute("r", e.r || 7.5); q.c.setAttribute("class", e.cls || "s-a"); show(q.c, vis);
      if (e.lab) { setFx(q.t, e.lab); pose(q.t, e.an || "start", m[0] + (e.dx || 0), m[1] + (e.dy || 0)); show(q.t, vis); } else show(q.t, 0);
    });
    // des étiquettes seules
    this.lb.forEach((t, i) => {
      const e = (J.labs || [])[i], vis = e ? p[e.vis] || 0 : 0;
      if (!e || !(vis > 0)) { show(t, 0); return; }
      const r = mirR(e.mir, p), m = P(r, e.x, e.y);
      setFx(t, e.txt); pose(t, e.an || "start", m[0] + (e.dx || 0), m[1] + (e.dy || 0)); show(t, vis);
    });
    // J : un segment épais sur l'axe des ordonnées, fermé ou ouvert à chaque bout
    this.bd.forEach((q) => {
      const e = (J.bands || [])[0], vis = e ? p[e.vis] || 0 : 0;
      if (!e || !(vis > 0)) { [q.l, q.c, q.o, q.ar, q.t].forEach((s) => show(s, 0)); return; }
      const x = X(0) > L + 4 && X(0) < Rt ? X(0) : L, ya = Y(e.a), yb = e.b === INF ? T + 6 : Y(e.b);
      q.l.setAttribute("x1", fi(x)); q.l.setAttribute("x2", fi(x)); q.l.setAttribute("y1", fi(ya)); q.l.setAttribute("y2", fi(yb)); show(q.l, vis);
      q.c.setAttribute("cx", fi(x)); q.c.setAttribute("cy", fi(ya)); show(q.c, vis);
      show(q.o, 0);
      if (e.b === INF) { q.ar.setAttribute("d", `M${fi(x - 12)} ${fi(T + 20)}L${fi(x)} ${fi(T + 2)}L${fi(x + 12)} ${fi(T + 20)}Z`); show(q.ar, vis); } else show(q.ar, 0);
      setFx(q.t, e.lab); pose(q.t, "start", x + 22, (ya + yb) / 2 + 8); show(q.t, vis);
    });
    // lectures et note
    const lignes = p.lect > 0 && J.lec ? J.lec(p) : [];
    const bas = J.lecPos === "br", n = lignes.length;
    this.tLect.forEach((t, i) => {
      setFx(t, lignes[i] || "");
      if (bas) pose(t, "end", Rt - 14, B - 20 - (n - 1 - i) * 32);
      else pose(t, "start", Math.max(POS.tl[0], L + 14), POS.tl[1] + i * 32);
      show(t, lignes[i] ? p.lect : 0);
    });
    setFx(this.tNote, J.note || ""); pose(this.tNote, "end", Rt - 14, B - 16); show(this.tNote, J.note ? p.note : 0);
  },
});

["reflet", "courbe", "der"].forEach((nom) => scene(nom, def(nom)));
}
