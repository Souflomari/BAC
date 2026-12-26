/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Fonctions définies par une intégrale » : la figure `aire` (un repère, une liste fermée de jeux, chacun
 * avec sa fenêtre calculée dans integrales-sm-outils.js) et `rien`, un jeu sans repère qui écrit des lignes.
 *
 * `aire` est une copie adaptée de celle de primitives-scenes-a.js : même cadre, mêmes régions hachurées, mêmes cotes.
 * Les jeux sont propres à cette leçon ; aucun type de scène nouveau. Une valeur, une tangente ou la courbe de F n'est
 * visible que si l'étape l'allume : tout est éteint par défaut (règle M9). Couleurs : classes de pilote.css seulement.
 */
import * as T from "./integrales-sm-outils";

const { fr, ent, FEN, NICE, fracTxt } = T;

/** l'état complet d'une figure `aire` : tout est redit à chaque étape, rien n'est hérité */
export const P_AIRE = { pas: 0, f: "enig", k: "sav", t: "", s: "",
    c1: 0, c2: 0, c3: 0, r1: 0, r2: 0, g1: 0, p1: 0, p2: 0, l1: 0, l2: 0, l3: 0, b1: 0, b2: 0,
    x1: 0, x2: 0, x3: 0, x4: 0, x5: 0, x6: 0, x7: 0, x8: 0, sn: 0, sp: 0, xb: 1, h: 0.3, tg: 1 };

export function scenesA(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx, titre } = O;

/* ---------- la figure-clé : un repère et une liste fermée de jeux ---------- */
const PL = { x0: 170, x1: 950, y0: 150, y1: 575 };           // le cadre du repère, en unités de la toile
E("rect", { x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, E("clipPath", { id: "is-clip" }, defs));
const pat = E("pattern", { id: "is-hach", width: 10, height: 10, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
E("line", { x1: 0, y1: 0, x2: 0, y2: 10, class: "k-dim", "stroke-width": 1.5 }, pat);

const PAS = []; for (let e = -6; e <= 3; e++) NICE.forEach((m) => PAS.push(+(m * 10 ** e).toPrecision(6)));
function graduations(lo, hi, tmax = 8.5) {
  const span = hi - lo, out = new Map();
  let fin = 0;
  for (const s of PAS) {
    const n = span / s, a0 = clamp((n - 2.5) / 0.6, 0, 1) * clamp((tmax - n) / 0.5, 0, 1), a = a0 * (1 - fin);
    fin = Math.max(fin, a0);
    if (a < 0.03) continue;
    for (let k = Math.ceil(lo / s - 1e-9), k1 = Math.floor(hi / s + 1e-9); k <= k1; k++) {
      const v = +(k * s).toPrecision(10), o = out.get(v);
      if (!o || o.a < a) out.set(v, { v, a, s });
    }
  }
  return [...out.values()];
}
const etiq = (v, s) => (v === 0 ? "0" : fr(v, Math.max(0, -Math.floor(Math.log10(s) + 1e-9))));

/* les constructeurs de la liste fermée */
const C = (fn, vis, o = {}) => ({ fn, vis, dom: [-Infinity, Infinity], cls: "k-ink", w: 3, ...o });
const R = (f, g, a, b, vis, o = {}) => ({ f, g, a, b, vis, cls: "f-a", hach: true, ...o });
const PG = (sub, vis, o = {}) => ({ sub, vis, cls: "k-ink nofill", w: 2, ...o });
const P = (x, y, vis, o = {}) => ({ x, y, vis, ...o });
const L = (spec, vis, o = {}) => ({ ...spec, vis, ...o });
const TX = (txt, vis, o = {}) => ({ txt, vis, ...o });
/** une cote verticale (x fixe, de ya à yb) : un trait et ses deux petits traits d'extrémité, en pixels */
const coteV = (x, ya, yb, vis) => [
  L({ at: (X, Y) => [X(x), Y(ya), X(x), Y(yb)] }, vis, { cls: "k-a", w: 2.5 }),
  L({ at: (X, Y) => [X(x) - 8, Y(ya), X(x) + 8, Y(ya)] }, vis, { cls: "k-a", w: 2.5 }),
  L({ at: (X, Y) => [X(x) - 8, Y(yb), X(x) + 8, Y(yb)] }, vis, { cls: "k-a", w: 2.5 }),
];
/** une cote horizontale (y fixe, de xa à xb) */
const coteH = (xa, xb, y, vis) => [
  L({ at: (X, Y) => [X(xa), Y(y), X(xb), Y(y)] }, vis, { cls: "k-a", w: 2.5 }),
  L({ at: (X, Y) => [X(xa), Y(y) - 8, X(xa), Y(y) + 8] }, vis, { cls: "k-a", w: 2.5 }),
  L({ at: (X, Y) => [X(xb), Y(y) - 8, X(xb), Y(y) + 8] }, vis, { cls: "k-a", w: 2.5 }),
];
/** un trait vertical pointillé de (x, y0) à (x, y1) */
const vert = (x, y0, y1, vis, o = {}) => L({ at: (X, Y) => [X(x), Y(y0), X(x), Y(y1)] }, vis, { cls: "k-dim", w: 1.8, dash: "6 5", ...o });
/** la tangente en (x0, y0) de pente m */
const tang = (x0, y0, m, half, vis, o = {}) => L({ pt: [x0, y0], m, half }, vis, { cls: "k-a", w: 2.5, ...o });
/** une lecture se pose en haut à gauche du cadre, à droite de l'axe des ordonnées quand il traverse la fenêtre ({ lect: true, row }) */
const HAL = "t-lab2 s-ink is-halo", ACC = "t-lab2 s-a is-halo", GROS = "t-big2 s-ink is-halo";   // GROS : posé sur une région teintée, donc à l’encre (le rouge s’y perd en sombre)
/** un nombre au dixième, sans zéro final : 2 ; 1,5 */
const n1 = (v) => fr(v, 1).replace(/,0$/, "");
/** au centième, sans zéro final : 1,5 ; 0,88 */
const n2 = (v) => { const s = fr(v, 2); return s.includes(",") ? s.replace(/,?0+$/, "") : s; };
/** le nom d'une borne, sous l'axe des abscisses */
const borne = (x, txt, vis, o = {}) => TX(txt, vis, { at: [x, 0], dy: 32, anc: "middle", cls: HAL, ...o });
/** la borne x qui recule jusqu’à 0 : l’étiquette glisse à gauche de l’axe vertical, sans être barrée */
const borneBout = (x, vis) => borne(x, "*x*", vis, { dx: -22 * clamp((0.12 - x) / 0.12, 0, 1) });
/** la bande de largeur h posée à la suite de la région, et le rectangle de même largeur */
const bande = (f, a, h, o = {}) => R(f, null, a, a + h, "r2", { cls: "f-b", ...o });

/* les lignes écrites sans repère */
const RIEN = {
  sav: ["*G*′ = *f* sur [0 ; 2]", "*G*(0) = 3", "*G*(2) = 5"],
  savc: ["*h*(*x*) = ln(1 + *x*^{2})"],
  preuve: ["*f* est continue sur *I*, *a* est dans *I*", "*G* est une primitive de *f* sur *I*", "*F*(*x*) = *G*(*x*) − *G*(*a*)", "*F*′(*x*) = *f*(*x*)"],
  rap: ["*M*(*x*) = ∫ √(16 + *t*^{2}) d*t*, de 3*x* à 5"],
  d22: ["*f*(0) = 1/2", "*f*(*x*) = (*x* − ln(1 + *x*)) / *x*^{2},  *x* > 0", "*F*(*x*) = ∫ *f*(*t*) d*t*, de *x* à 1"],
};

const LIST = {
  /* l'énigme : e^{t²}, son aire F, la bande au bord, la tangente */
  enig: { titre: (p) => p.t || "Une aire sans formule", sous: (p) => p.s || "la courbe de e^{*t*²}", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb, h = p.h, g = p.tg, a = Math.min(0, x), b = Math.max(0, x);
      return {
        courbes: [C(T.fE, "c1"), C(T.FE, "c2", { cls: "k-a" })],
        regs: [R(T.fE, null, a, b, "r1"), bande(T.fE, x, h)],
        polys: [PG([[[x, 0], [x + h, 0], [x + h, T.fE(x)], [x, T.fE(x)]]], "g1", { dash: "6 5" })],
        pts: [P(g, T.FE(g), "p1"), P(-1, T.FE(-1), "p2", { lab: "*F*(−1)", dx: 14, dy: 30 })],
        lines: [tang(g, T.FE(g), T.fE(g), 0.32, "l2"), vert(1, 0, T.fE(1), "l3", { cls: "k-ink" }), ...coteV(x - 0.06, 0, T.fE(x), "b2")],
        tx: [TX("*x*", "x4", { at: [x, 0], dy: 32, anc: "middle" }), TX("*F*", "x3", { at: [-0.8, T.FE(-0.8)], dx: 18, dy: 30, anc: "start", cls: ACC }),
          TX("largeur *h*", "x6", { at: [x + h / 2, 0], dy: 66, anc: "middle" }), TX("hauteur e", "x7", { at: [x - 0.04, T.ENI.pente], dy: -10, anc: "end" }),
          TX(`pente de *F* en 1 : e ≈ ${fr(T.ENI.pente, 2)}`, "x1", { px: [196, 190] })],
      };
    } },
  /* la figure-clé : f(t) = 2 − t, la région se remplit, F laisse sa trace */
  dr: { titre: (p) => p.t || "La borne avance", sous: (p) => p.s || "*f*(*t*) = 2 − *t*, de 0 à 4", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb, lu = Math.round(x * 10) / 10, cp = Math.min(x, 2) * 0.65, cn = 2 + (x - 2) * 0.66;   // un signe se pose au milieu de sa région, quand elle est assez large
      return {
        courbes: [C(T.fD, "c1", { dom: [0, 4] }), C(T.FD, "c2", { cls: "k-a", dom: [0, x], plein: true })],
        regs: [R(T.fD, null, 0, Math.min(x, 2), "r1"), R(T.fD, null, 2, x, "r1", { cls: "f-b" })],
        pts: [P(x, T.FD(x), "p1")],
        lines: [vert(x, T.fD(x), T.FD(x), "l1")],
        tx: [TX(x > 0.7 ? "+" : "", "sp", { at: [cp, T.fD(cp) / 2], dy: 8, anc: "middle", cls: GROS }), TX(x > 3 ? "−" : "", "sn", { at: [cn, T.fD(cn) / 2], dy: 8, anc: "middle", cls: GROS }),
          TX(`*F*(${n1(lu)}) ${Math.abs(T.FD(lu) * 100 - Math.round(T.FD(lu) * 100)) < 1e-6 ? "=" : "≈"} ${n2(T.FD(lu))}`, "x1", { px: [930, 184], anc: "end", cls: ACC }), TX("*f*", "x2", { at: [0.2, T.fD(0.2)], dx: 16, dy: -8, anc: "start" }), borne(x, "*x*", "x4", { dy: x > 2.05 ? -18 : 32, dx: x > 3.6 && x < 3.98 ? 20 : 0 })],
      };
    } },
  gau: { titre: "Une autre fonction", sous: "*f*(*t*) = *t* − 3, de 0 à 4", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb;
      return {
        courbes: [C(T.fG, "c1", { dom: [0, 4.4] }), C(T.FG, "c2", { cls: "k-a", dom: [0, x] })],
        regs: [R(T.fG, null, 0, Math.min(x, 3), "r1", { cls: "f-b" }), R(T.fG, null, 3, x, "r1")],
        pts: [P(x, T.FG(x), "p1", { lab: "*F*(4)", dx: 14, dy: 10 })],
        tx: [TX(`− ${fr(T.SIG.neg, 1)}`, "x2", { at: [0.95, -0.95], dy: 8, anc: "middle", cls: GROS }), TX(`+ ${fr(T.SIG.pos, 1)}`, "x3", { at: [3.05, 1.15], dy: 8, anc: "middle", cls: GROS })],
      };
    } },
  bas: { titre: "La borne du bas avance", sous: (p) => p.s || "la région va de *x* à 1", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb;
      return {
        courbes: [C(T.fB, "c1", { dom: [0, 1.3] }), C(T.KB, "c2", { cls: "k-a", dom: [0, x], plein: true })],
        regs: [R(T.fB, null, x, 1, "r1"), bande(T.fB, x - p.h, p.h, { hach: false })],
        pts: [P(x, T.KB(x), "p1")],
        tx: [borne(x, "*x*", "x4"), TX("*f*", "x2", { at: [1.15, T.fB(1.15)], dx: 14, dy: -8, anc: "start" }), TX("*K*", "x3", { at: [0.12, T.KB(0.12)], dx: 16, dy: -12, anc: "start", cls: ACC })],
      };
    } },
  et: { titre: "Étudier sans calculer", sous: "*f*(*t*) = (*t* − 1) e^{*t*²}, à partir de 0", xl: "*t*", yl: "",
    draw(p) {
      return {
        courbes: [C(T.fT, "c1", { dom: [0, 1.6] }), C(T.FT, "c2", { cls: "k-a", dom: [0, 1.6] })],
        regs: [R(T.fT, null, 0, Math.min(p.xb, 1), "r1", { cls: "f-b" }), R(T.fT, null, 1, p.xb, "r1")],
        pts: [P(1, T.FT(1), "p1", { lab: "minimum", dx: 0, dy: 40, anc: "middle" })],
        tx: [TX("*f*", "x2", { at: [1.3, T.fT(1.3)], dx: -14, dy: -4, anc: "end" }), TX("*F*", "x3", { at: [1.45, T.FT(1.45)], dx: 14, dy: 26, anc: "start", cls: HAL })],
      };
    } },
  dom: { titre: "Un trou en 1", sous: "la courbe de 1/(*t* − 1)", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb;
      return {
        courbes: [C(T.fP, "c1", { dom: [1.02, 6] }), C(T.fP, "c1", { dom: [-3, 0.98] })],
        regs: [R(T.fP, null, Math.min(2, x), Math.max(2, x), "r1")],
        lines: [vert(1, -9, 9, "l1")],
        pts: [P(2, 0, "p1")],
        tx: [borne(2, "2", "x2", { dy: 40 }), borne(x, "*x*", "x4")],
      };
    } },
  dbl: { titre: "Une borne en 2*x*", sous: (p) => p.s || "la région va de 0 à 2*x*", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb, h = p.h;
      return {
        courbes: [C(T.fD, "c1", { dom: [0, 2.55] })],
        regs: [R(T.fD, null, 0, 2 * x, "r1"), bande(T.fD, 2 * x, 2 * h), R(() => 0.07, () => -0.07, x, x + h, "b1", { cls: "f-b", hach: false })],
        pts: [P(x, 0, "p1"), P(2 * x, 0, "p2")],
        lines: [vert(2 * x, 0, T.fD(2 * x), "l1", { cls: "k-ink" })],
        tx: [borne(x, "*x*", "x4", { dy: 36 }), borne(2 * x, "2*x*", "x5", { dy: 36 }), TX("largeur 2*h*", "x6", { at: [2 * x + h, T.fD(2 * x)], dy: -18, dx: 6, anc: "start", cls: ACC }), TX("largeur *h*", "x7", { at: [x + h / 2, 0], dy: -20, anc: "middle", cls: HAL })],
      };
    } },
  rac: { titre: "Une borne en *x*²", sous: "la courbe de √(9 + *t*²)", xl: "*t*", yl: "",
    draw(p) {
      const b = p.xb * p.xb;
      return {
        courbes: [C(T.RAC.f, "c1", { dom: [0, 6] })],
        regs: [R(T.RAC.f, null, 0, b, "r1")],
        lines: [vert(b, 0, T.RAC.f(b), "l3", { cls: "k-a", w: 3, dash: "none" })],
        tx: [borne(b, "*x*²", "x4"), borne(b, "4", "x5"), TX(`hauteur ${ent(T.RAC.haut)}`, "x1", { at: [T.RAC.b, T.RAC.haut], dx: -14, dy: -26, anc: "end", cls: ACC })],
      };
    } },
  inv: { titre: "Les deux bornes bougent", sous: "la courbe de 1/*t*, la région de *x* à 2*x*", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb;
      return {
        courbes: [C(T.fI, "c1", { dom: [0.2, 6] })],
        regs: [R(T.fI, null, x, 2 * x, "r1")],
        lines: [vert(x, 0, T.fI(x), "l1", { cls: "k-ink", dash: "none" }), vert(2 * x, 0, T.fI(2 * x), "l1", { cls: "k-ink", dash: "none" })],
        tx: [borne(x, "*x*", "x4"), borne(2 * x, "2*x*", "x4"), TX(`aire ≈ ${fr(Math.LN2, 2)}`, "x1", { px: [930, 210], anc: "end", cls: ACC })],
      };
    } },
  bout: { titre: "Jusqu’à 0", sous: (p) => p.s || "la région va de *x* à 1", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb;
      return {
        courbes: [C(T.fV, "c1", { dom: [0, 1.3] }), C(T.FV, "c2", { cls: "k-a", dom: [x, 1], plein: true })],
        regs: [R(T.fV, null, x, 1, "r1")],
        pts: [P(x, T.FV(x), "p1", { lab: p.xb < 0.02 ? `≈ ${fr(T.BOUT.v, 3)}` : "", dx: 20, dy: -14 })],
        tx: [borneBout(x, "x4"), TX("*f*", "x2", { at: [1.12, T.fV(1.12)], dx: -12, dy: -10, anc: "end" }), TX("*F*", "x3", { at: [0.75, T.FV(0.75)], dx: 0, dy: 34, anc: "middle", cls: HAL })],
      };
    } },
  loin: { titre: "La borne file à droite", sous: "la courbe de 1/*t*², à partir de 1", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb;
      return {
        courbes: [C(T.fL, "c1", { dom: [1, 12] }), C(T.AL, "c2", { cls: "k-a", dom: [1, x], plein: true })],
        regs: [R(T.fL, null, 1, x, "r1")],
        pts: [P(x, T.AL(x), "p1")],
        lines: [L({ h: 1 }, "l1", { cls: "k-dim", w: 1.8, dash: "6 5" })],
        tx: [borne(x, "*x*", "x4"), TX(`*A*(${ent(x)}) ${[1, 2, 4, 5, 10].includes(Math.round(x)) ? "=" : "≈"} ${n2(T.AL(Math.round(x)))}`, "x1", { at: [6, 0.62], anc: "middle", cls: ACC })],
      };
    } },
  comp: { titre: "Comparer", sous: "la courbe de e^{*t*²}, de 0 à *x*", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb;
      return {
        courbes: [C(T.fE, "c1", { dom: [0, 1.5] })],
        regs: [R(T.fE, null, 0, x, "r1")],
        polys: [PG([[[0, 0], [x, 0], [x, 1], [0, 1]]], "g1", { cls: "f-b k-ink", w: 2 })],
        tx: [borne(x, "*x*", "x4"), TX("aire *x*", "x1", { at: [x / 2, 0.5], dy: 8, anc: "middle", cls: HAL })],
      };
    } },
  chg: { titre: "Changer de variable", sous: (p) => p.s || "la région sous e^{*x*}/(e^{*x*} + 1), de 0 à ln 3", xl: "", yl: "",
    draw() {
      return {
        courbes: [C(T.CHG.f, "c1", { dom: [-0.2, 1.35] }), C(T.CHG.g, "c2", { cls: "k-a", dom: [0.9, 3.3] })],
        regs: [R(T.CHG.f, null, 0, T.CHG.b, "r1", { cls: "f-b" }), R(T.CHG.g, null, 1, 3, "r2")],
        tx: [borne(T.CHG.b, "ln 3", "x1", { dy: 34 }), borne(1, "*t* = 1", "x2", { dy: 116, cls: ACC }), borne(3, "*t* = 3", "x2", { dy: 116, cls: ACC }),
          TX("en *x*", "x3", { at: [0.52, 0.3], anc: "middle" }), TX("en *t*", "x4", { at: [2, 0.15], anc: "middle" })],
      };
    } },
  moi: { titre: "Retourner l’axe", sous: (p) => p.s || "la région sous *x*(1 − *x*)^{5}, de 0 à 1", xl: "", yl: "",
    draw() {
      return {
        courbes: [C(T.MOI.f, "c1", { dom: [0, 1] }), C(T.MOI.g, "c2", { cls: "k-a", dom: [0, 1] })],
        regs: [R(T.MOI.f, null, 0, 1, "r1", { cls: "f-b" }), R(T.MOI.g, null, 0, 1, "r2")],
        tx: [TX("en *x*", "x3", { at: [0.17, 0.071], dy: -8, anc: "middle" }), TX("en *t*", "x4", { at: [0.83, 0.071], dy: -8, anc: "middle", cls: ACC })],
      };
    } },
  b22: { titre: "Bac 2022, session normale", sous: (p) => p.s || "la courbe (*C*) de *f*", xl: "", yl: "",
    draw(p) {
      return {
        courbes: [C(T.f22, "c1", { dom: [0, 1.9] })],
        regs: [R(T.f22, null, p.xb, 1, "r1")],
        pts: [P(0, 0.5, "p1", { lab: "1/2", dx: 16, dy: -12 })],
        tx: [borneBout(p.xb, "x4"), borne(1, p.k === "cm" ? "" : "1", "x5"), TX(p.k === "cm" ? `≈ ${fr(T.B22.cm2, 2)} cm²` : "2 ln 2 − 1", "x1", { at: [0.5, 0.18], anc: "middle", cls: HAL })],
      };
    } },
  b12: { titre: "Bac 2012, rattrapage", sous: "la courbe de ln *t*/(1 + *t*²)", xl: "*t*", yl: "",
    draw(p) {
      const x = p.xb;
      return {
        courbes: [C(T.f12, "c1", { dom: [0.05, 4] })],
        regs: [R(T.f12, null, 1 / x, 1, "r1", { cls: "f-b" }), R(T.f12, null, 1, x, "r1")],
        tx: [borne(1 / x, "1/*x*", "x4", { dy: -16 }), borne(x, "*x*", "x4", { dy: 36 }), TX("−", "sn", { at: [0.62, -0.17], dy: 8, anc: "middle", cls: GROS }), TX("+", "sp", { at: [1.95, 0.065], dy: 9, anc: "middle", cls: HAL }),
          TX(`chaque aire ≈ ${fr(T.B12.aire, 2)}`, "x1", { br: true, row: 1, cls: ACC })],
      };
    } },
  b25: { titre: "Bac 2025, session normale", sous: (p) => p.s || "la courbe de e^{*x*}/(e^{2*x*} + e)", xl: "", yl: "",
    draw() {
      return {
        courbes: [C(T.B25.f, "c1", { dom: [-0.12, 0.8] }), C(T.B25.g, "c2", { cls: "k-a", dom: [0.9, 1.9] })],
        regs: [R(T.B25.f, null, 0, 0.5, "r1", { cls: "f-b" }), R(T.B25.g, null, 1, T.RE, "r2")],
        tx: [borne(0.5, "1/2", "x1", { dy: 34 }), borne(1, "1", "x2", { dy: 34 }), borne(T.RE, "√e", "x2", { dy: 34 }), TX("en *x*", "x3", { at: [0.25, 0.14], anc: "middle" }), TX("en *t*", "x4", { at: [1.32, 0.1], anc: "middle" })],
      };
    } },
  b17: { titre: "Bac 2017, session normale", sous: "la courbe (*C*) de *f*", xl: "", yl: "",
    draw() {
      return { courbes: [C(T.f17, "c1", { dom: [0, 2.6] })], regs: [R(T.f17, null, 0, 1, "r1")], pts: [P(0, 0, "p1")], tx: [borne(1, "1", "x5")] };
    } },
  rien: { titre: (p) => p.t || "", sous: (p) => p.s || "", xl: "", yl: "",
    draw(p) {
      const l = RIEN[p.k] || RIEN.sav, y0 = 360 - ((l.length - 1) * 76) / 2;
      return { tx: l.map((s, i) => TX(s, "x" + (i + 1), { px: [500, y0 + i * 76], anc: "middle", cls: "t-big2 s-ink" })) };
    } },
};
Object.keys(LIST).forEach((k) => { if (!FEN[k]) throw new Error("aire : pas de fenêtre pour " + k); });

scene("aire", {
  p: { ...P_AIRE },
  build(g) {
    this.ti = titre(g, "", "");
    this.ti.S.setAttribute("y", 108);
    this.ax = E("g", {}, g);
    this.axB = E("line", { x1: PL.x0, x2: PL.x1, y1: PL.y1, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.axL = E("line", { x1: PL.x0, x2: PL.x0, y1: PL.y0, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
    this.xl = fx(this.ax, PL.x1, PL.y1 + 56, "", "t-lab s-dim", "end");
    this.yl = fx(this.ax, PL.x0 - 4, PL.y0 - 14, "", "t-lab s-dim", "start");
    this.gx = new Map(); this.gy = new Map();
    this.gr = E("g", {}, this.ax);
    this.cg = E("g", { "clip-path": "url(#is-clip)" }, g);
    this.z0x = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    this.z0y = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.5 }, this.cg);
    this.rg = [0, 1, 2, 3, 4].map(() => ({ f: E("path", { class: "reg f-a" }, this.cg), h: E("path", { fill: "url(#is-hach)", stroke: "none" }, this.cg) }));
    this.pg = [0, 1, 2, 3, 4, 5].map(() => E("path", { class: "k-ink nofill", "stroke-linejoin": "round" }, this.cg));
    this.cv = [0, 1, 2, 3, 4, 5].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, this.cg));
    this.ln = Array.from({ length: 24 }, () => E("line", { class: "k-ink" }, this.cg));
    this.dots = [0, 1, 2, 3, 4].map(() => {
      const gg = E("g", {}, this.cg);
      const h = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg), v = E("line", { class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.6 }, gg);
      const d = E("circle", { r: 8, class: "s-a" }, gg);
      return { gg, h, v, d };
    });
    this.tP = [0, 1, 2, 3, 4].map(() => fx(g, 0, 0, "", "t-lab2 s-ink is-halo", "start"));
    this.tX = Array.from({ length: 12 }, () => fx(g, 0, 0, "", "t-lab2 s-ink is-halo", "start"));
  },
  chemin(c, W, X, Y) {
    const a = Math.max(c.dom[0], W.x0), b = Math.min(c.dom[1], W.x1);
    if (!(b > a)) return "";
    const N = 300, ys = W.y1 - W.y0, lim = 40 * ys;
    let d = "", ouvert = false;
    for (let i = 0; i <= N; i++) {
      const x = a + ((b - a) * i) / N, y = c.fn(x);
      if (!Number.isFinite(y)) { ouvert = false; continue; }
      const yc = Math.max(W.y0 - lim, Math.min(W.y1 + lim, y));
      d += (ouvert ? "L" : "M") + X(x).toFixed(1) + " " + Y(yc).toFixed(1);
      ouvert = true;
    }
    return d;
  },
  /** la région entre g (dessous, 0 par défaut) et f, de a à b */
  region(r, W, X, Y) {
    if (!(r.b > r.a + 1e-9)) return "";
    const N = 90, ys = W.y1 - W.y0, lim = 40 * ys, cl = (y) => Math.max(W.y0 - lim, Math.min(W.y1 + lim, Number.isFinite(y) ? y : 0));
    let top = "", bas = "";
    for (let i = 0; i <= N; i++) {
      const x = r.a + ((r.b - r.a) * i) / N;
      top += (i ? "L" : "M") + X(x).toFixed(1) + " " + Y(cl(r.f(x))).toFixed(1);
      const xr = r.b - ((r.b - r.a) * i) / N;
      bas += "L" + X(xr).toFixed(1) + " " + Y(cl(r.g ? r.g(xr) : 0)).toFixed(1);
    }
    return top + bas + "Z";
  },
  render() {
    const p = this.p, f = LIST[p.f] || LIST.arch;
    const W = FEN[p.f](p), fi = (v) => v.toFixed(1);
    const X = (x) => PL.x0 + ((PL.x1 - PL.x0) * (x - W.x0)) / (W.x1 - W.x0), Y = (y) => PL.y1 - ((PL.y1 - PL.y0) * (y - W.y0)) / (W.y1 - W.y0);
    const D = f.draw(p), V = (v) => (typeof v === "number" ? v : p[v] || 0);
    const dedans = (x, y) => x >= W.x0 - 1e-9 && x <= W.x1 + 1e-9 && y >= W.y0 - 1e-9 && y <= W.y1 + 1e-9;
    const tt = (v) => (typeof v === "function" ? v(p) : v);
    this.ti.set(tt(f.titre), tt(f.sous)); setFx(this.xl, f.xl || ""); setFx(this.yl, f.yl || "");
    show(this.ax, W.sans ? 0 : 1);
    // graduations
    const tick = (pool, v, a, s, vert) => {
      let e = pool.get(v);
      if (!e) {
        e = vert
          ? { l: E("line", { y1: 0, y2: 0, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s), "t-tick s-dim", "end") }
          : { l: E("line", { y1: PL.y1, y2: PL.y1 + 6, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s), "t-tick s-dim", "middle") };
        e.s = s; pool.set(v, e);
      }
      if (vert) { const yy = fi(Y(v)); e.l.setAttribute("x1", PL.x0 - 6); e.l.setAttribute("x2", PL.x0); e.l.setAttribute("y1", yy); e.l.setAttribute("y2", yy); e.t.setAttribute("x", PL.x0 - 12); e.t.setAttribute("y", fi(Y(v) + 5)); }
      else { const xx = fi(X(v)); e.l.setAttribute("x1", xx); e.l.setAttribute("x2", xx); e.t.setAttribute("x", xx); e.t.setAttribute("y", PL.y1 + 8); e.t.setAttribute("dy", "0.74em"); }
      if (Math.abs(e.s - s) > 1e-12) { e.s = s; setFx(e.t, etiq(v, s)); }
      show(e.l, a); show(e.t, a);
    };
    [[this.gx, graduations(W.x0, W.x1, W.tmx), false], [this.gy, graduations(W.y0, W.y1, W.tmy), true]].forEach(([pool, list, vert]) => {
      const vus = new Set();
      if (!W.sans) list.forEach(({ v, a, s }) => { vus.add(v); tick(pool, v, a, s, vert); });
      pool.forEach((e, k) => { if (!vus.has(k)) { show(e.l, 0); show(e.t, 0); } });
      if (pool.size > 90) pool.forEach((e, k) => { if (!vus.has(k)) { e.l.remove(); e.t.remove(); pool.delete(k); } });
    });
    this.z0x.setAttribute("x1", PL.x0); this.z0x.setAttribute("x2", PL.x1); this.z0x.setAttribute("y1", fi(Y(0))); this.z0x.setAttribute("y2", fi(Y(0))); show(this.z0x, !W.sans && W.y0 < 0 && W.y1 > 0 ? 1 : 0);
    this.z0y.setAttribute("y1", PL.y0); this.z0y.setAttribute("y2", PL.y1); this.z0y.setAttribute("x1", fi(X(0))); this.z0y.setAttribute("x2", fi(X(0))); show(this.z0y, !W.sans && W.x0 < 0 && W.x1 > 0 ? 1 : 0);
    // les régions : un remplissage, puis des hachures
    this.rg.forEach((e, i) => {
      const r = (D.regs || [])[i], v = r ? V(r.vis) : 0;
      if (!r || !(v > 0)) { show(e.f, 0); show(e.h, 0); return; }
      const d = this.region(r, W, X, Y);
      e.f.setAttribute("d", d); e.h.setAttribute("d", d);
      e.f.setAttribute("class", `reg ${r.cls}`);
      show(e.f, v); show(e.h, r.hach ? v * 0.55 : 0);
    });
    // les polygones (triangles, rectangles, la copie étirée)
    this.pg.forEach((el, i) => {
      const q = (D.polys || [])[i], v = q ? V(q.vis) : 0;
      if (!q || !(v > 0)) { show(el, 0); return; }
      el.setAttribute("d", q.sub.map((s) => "M" + s.map(([x, y]) => `${X(x).toFixed(1)} ${Y(y).toFixed(1)}`).join("L") + "Z").join(""));
      el.setAttribute("class", q.cls); el.setAttribute("stroke-width", q.w); el.setAttribute("stroke-dasharray", q.dash || "none");
      show(el, v);
    });
    // les courbes
    this.cv.forEach((el, i) => {
      const c = (D.courbes || [])[i];
      if (!c) { show(el, 0); return; }
      el.setAttribute("d", this.chemin(c, W, X, Y));
      el.setAttribute("class", `${c.cls} nofill`); el.setAttribute("stroke-width", c.w);
      el.setAttribute("stroke-dasharray", "1000 1000"); el.setAttribute("pathLength", 1000);
      const v = V(c.vis); el.style.strokeDashoffset = c.plein ? 0 : 1000 * (1 - v); show(el, c.plein ? clamp(v * 6, 0, 1) : v > 0 ? 1 : 0);   // plein : c’est la borne qui trace, le point reste au bout de la courbe
    });
    // les traits : verticales, tangentes, cotes
    this.ln.forEach((el, i) => {
      const l = (D.lines || [])[i], v = l ? V(l.vis) : 0;
      if (!l || !(v > 0)) { show(el, 0); return; }
      let a;
      if (l.at) a = l.at(X, Y);
      else if (l.pt) { const [x0, y0] = l.pt; a = [X(x0 - l.half), Y(y0 - l.m * l.half), X(x0 + l.half), Y(y0 + l.m * l.half)]; }
      else if (l.h != null) a = [PL.x0, Y(l.h), PL.x1, Y(l.h)];
      else a = [PL.x0, PL.y0, PL.x1, PL.y1];
      el.setAttribute("x1", fi(a[0])); el.setAttribute("y1", fi(a[1])); el.setAttribute("x2", fi(a[2])); el.setAttribute("y2", fi(a[3]));
      el.setAttribute("class", l.cls); el.setAttribute("stroke-width", l.w); el.setAttribute("stroke-dasharray", l.dash || "none");
      show(el, v);
    });
    // les points, leurs pointillés et leurs étiquettes
    const pts = D.pts || [];
    this.dots.forEach((q, i) => {
      const pt = pts[i], t = this.tP[i], v = pt ? V(pt.vis) : 0;
      if (!pt || !(v > 0) || !dedans(pt.x, pt.y)) { show(q.gg, 0); show(t, 0); return; }
      const cx = X(pt.x), cy = Y(pt.y);
      q.d.setAttribute("cx", fi(cx)); q.d.setAttribute("cy", fi(cy));
      q.d.setAttribute("class", "s-a");
      const dr = pt.drop || "";
      q.h.setAttribute("x1", PL.x0); q.h.setAttribute("x2", fi(cx)); q.h.setAttribute("y1", fi(cy)); q.h.setAttribute("y2", fi(cy)); show(q.h, dr.includes("y") ? 1 : 0);
      q.v.setAttribute("x1", fi(cx)); q.v.setAttribute("x2", fi(cx)); q.v.setAttribute("y1", fi(cy)); q.v.setAttribute("y2", PL.y1); show(q.v, dr.includes("x") ? 1 : 0);
      show(q.gg, v);
      setFx(t, pt.lab || ""); t.setAttribute("text-anchor", pt.anc || "start"); t.setAttribute("x", fi(cx + (pt.dx || 0))); t.setAttribute("y", fi(cy + (pt.dy || 0)));
      show(t, pt.lab ? v : 0);
    });
    // les étiquettes libres
    const tx = D.tx || [];
    this.tX.forEach((t, i) => {
      const e = tx[i], v = e ? V(e.vis) : 0;
      if (!e || !e.txt || !(v > 0)) { show(t, 0); return; }
      setFx(t, e.txt); t.setAttribute("class", e.cls || "t-lab2 s-ink is-halo");
      t.setAttribute("text-anchor", e.anc || "start");
      let x, y;
      if (e.at) { x = X(e.at[0]) + (e.dx || 0); y = Y(e.at[1]) + (e.dy || 0); }
      else if (e.lect) { x = W.x0 < 0 && W.x1 > 0 ? X(0) + 22 : PL.x0 + 22; y = PL.y0 + 34 + (e.row || 0) * 34; }
      else if (e.br) { x = PL.x1 - 22; y = PL.y1 - 22 - (e.row || 0) * 34; t.setAttribute("text-anchor", "end"); }
      else { x = e.px[0]; y = e.px[1]; }
      t.setAttribute("x", fi(x)); t.setAttribute("y", fi(y));
      show(t, v);
    });
  },
});
}
