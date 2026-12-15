/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Dérivation et étude de fonctions », première partie : le rappel (`savoir`, copie de
 * `limites-scenes-a.js`) et la figure-clé `der` (copie adaptée de `lim`), un repère gradué avec
 * courbes, sécante mobile qui pivote vers la tangente, tangentes et demi-tangentes, asymptotes
 * obliques/verticales, segments d'écart et zone entre deux courbes.
 *
 * Aucune couleur écrite en dur : les classes de pilote.css seulement. Tous les nombres viennent de
 * derivation-outils.js.
 */
import {
  fr, ent, fracTxt, COMP1, FN, FIG, NICE, BILLE, D, D0, D1, V_INST, TAUX_BILLE, H_PARI, lecBille, lecCur,
  TANG, eqDroite, ABS, PROD, COMP2, DOMD, CUB, INV, MIN0, INEQ, BOITE, BR2, RAT, BAC21, BAC20,
} from "./derivation-outils";

export function scenesA(ctx, O) {
  const { E, clamp, show, scene, defs } = ctx;
  const { fx, setFx, titre } = O;

  /* ---------- 0. ce qu'il faut savoir : dérivation de 1ère Bac ---------- */
  scene("savoir", {
    p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
    build(g) {
      this.ti = titre(g, "Ce qu’il faut savoir", "dérivation de 1ʳᵉ Bac");
      this.qg = E("g", {}, g);
      fx(this.qg, 500, 330, "(*x*^{3})′ =", "t-big2 s-ink", "end");
      this.qm = fx(this.qg, 520, 330, "?", "t-big2 s-ink");
      this.qa = fx(this.qg, 520, 330, "3*x*^{2}", "t-big2 s-a");
      const L = [
        ["(*c*)′ = 0 ; (*x*)′ = 1 ; (*x*^{*n*})′ = *n**x*^{*n*−1}", "pour un entier *n* ≥ 1"],
        ["(1/*x*)′ = −1/*x*^{2} ; (√*x*)′ = 1/(2√*x*)", "pour *x* ≠ 0, et pour *x* > 0"],
        ["pente entre (*x*_{1} ; *y*_{1}) et (*x*_{2} ; *y*_{2}) : (*y*_{2} − *y*_{1})/(*x*_{2} − *x*_{1})", "coefficient directeur d’une droite"],
      ];
      this.rs = L.map(([a, b], i) => {
        const rg = E("g", {}, g), y = 250 + i * 120;
        fx(rg, 500, y, a, "t-big2 s-ink", "middle");
        fx(rg, 500, y + 38, b, "t-lab s-dim", "middle");
        return rg;
      });
    },
    render() {
      const p = this.p;
      show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
      // la question remonte d'abord (première moitié de r1) ; la première règle n'apparaît qu'ensuite
      this.qg.setAttribute("transform", `translate(0 ${(-clamp(p.r1 * 2, 0, 1) * 150).toFixed(1)})`);
      [clamp(p.r1 * 2 - 1, 0, 1), p.r2, p.r3].forEach((v, i) => show(this.rs[i], v));
    },
  });

  /* ---------- la figure-clé : la courbe, sa sécante et sa tangente ---------- */
  const PL = { x0: 185, x1: 930, y0: 150, y1: 570 };
  E("rect", { x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, E("clipPath", { id: "der-clip" }, defs));

  const PAS = [];
  for (let e = -3; e <= 4; e++) NICE.forEach((m) => PAS.push(+(m * 10 ** e).toPrecision(6)));
  function graduations(lo, hi) {
    const span = hi - lo;
    let best = null, bestA = -1;
    for (const s of PAS) {
      const n = span / s, a = clamp((n - 3) / 0.6, 0, 1) * clamp((9 - n) / 1.5, 0, 1);
      if (a > bestA) { bestA = a; best = s; }
    }
    if (!best) return [];
    const out = [];
    for (let k = Math.ceil(lo / best - 1e-9), k1 = Math.floor(hi / best + 1e-9); k <= k1; k++) {
      out.push({ v: +(k * best).toPrecision(10), a: 1, s: best });
    }
    return out;
  }
  const etiq = (v, s) => (v === 0 ? "0" : fr(v, Math.max(0, -Math.floor(Math.log10(s) + 1e-9))));

  const POS = { tl: [PL.x0 + 18, PL.y0 + 30, "start"], tr: [PL.x1 - 18, PL.y0 + 30, "end"], bl: [PL.x0 + 18, PL.y1 - 16, "start"], br: [PL.x1 - 18, PL.y1 - 16, "end"] };
  const COURBE = (fn, o = {}) => ({ fn, dom: [-Infinity, Infinity], vis: "cb", cls: "k-ink", w: 3, ...o });

  const LIST = {
    bille: {
      titre: "La bille sur la rampe", sous: "situation modèle", xl: "*t* (s)", yl: "*d* (m)",
      courbes: [COURBE(FN.bille, { dom: [0, Infinity] })],
      sec: { a: BILLE.t0, fn: D },
      tans: [{ x0: BILLE.t0, y0: D0, m: V_INST, dom: [0.5, 3.5], lab: "tangente en A", lx: 2.6, dy: 32, ancre: "start" }],
      pts: [{ x: BILLE.t0, y: D0, lab: `A(${BILLE.t0} ; ${ent(D0)})` }],
      lecPos: "tl",
      lec: () => H_PARI.map(lecBille),
      cur: lecCur,
    },
    tang: {
      titre: "Équation de la tangente", sous: "f(3) = 6 et f′(3) = 4", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.tang)],
      pts: [{ x: TANG.a, y: TANG.fa, lab: `A(${TANG.a} ; ${ent(TANG.fa)})` }],
      tans: [{ x0: TANG.a, y0: TANG.fa, m: TANG.fpa, dom: [1.2, 4.8], lab: `T_{3} : ${eqDroite(TANG.fpa, TANG.b)}` }],
    },
    abs: {
      titre: "Une fonction continue", sous: "*f*(*x*) = |*x* − 2| au point 2", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.abs)],
      pts: [{ x: ABS.a, y: 0, lab: "(2 ; 0)" }],
      tans: [
        { x0: ABS.a, y0: 0, m: ABS.fg, dom: [0.2, ABS.a], lab: "pente −1" },
        { x0: ABS.a, y0: 0, m: ABS.fd, dom: [ABS.a, 3.8], lab: "pente +1" },
      ],
      note: "point anguleux en 2",
    },
    rac: {
      titre: "Taux qui explose", sous: "*f*(*x*) = √*x* à droite en 0", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.rac, { dom: [0, Infinity] })],
      pts: [{ x: 0, y: 0, lab: "" }],
      tans: [{ vert: true, x0: 0, y0: 0, y1: 1.8, lab: "demi-tangente verticale" }],
    },
    prod: {
      titre: "Dériver un produit", sous: "*f*(*x*) = (2*x* + 1)(*x*^{2} − 3)", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.prod)],
      pts: [{ x: PROD.a, y: FN.prod(PROD.a), lab: `(${PROD.a} ; ${ent(FN.prod(PROD.a))})` }],
      tans: [{ x0: PROD.a, y0: FN.prod(PROD.a), m: PROD.rep, dom: [1.3, 2.7], lab: `pente ${ent(PROD.rep)}` }],
    },
    quot: {
      titre: "Dériver un quotient", sous: "*f*(*x*) = (*x* + 1) / (*x* − 2), *x* ≠ 2", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.quot, { poles: [2] })],
      asys: [{ v: 2, lab: "*x* = 2" }],
    },
    comp1: {
      titre: "Dériver une composée", sous: "*g*(*x*) = (3*x* − 1)^{4}", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.comp1)],
      pts: [{ x: -COMP1.c / COMP1.k, y: 0, lab: `(${fracTxt(-COMP1.c / COMP1.k)} ; 0)`, haut: true }],
      tans: [{ x0: -COMP1.c / COMP1.k, y0: 0, m: 0, dom: [-0.4, 1.1], lab: "tangente horizontale", lx: 0.45, dy: 26, ancre: "start" }],
    },
    comp2: {
      titre: "Dériver une racine", sous: "*k*(*x*) = √(*x*^{2} + 3)", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.comp2)],
      pts: [{ x: COMP2.a, y: COMP2.sq, lab: `(${COMP2.a} ; ${ent(COMP2.sq)})`, bas: true }],
      tans: [{ x0: COMP2.a, y0: COMP2.sq, m: COMP2.rep, dom: [-1.5, 3.2], lab: `pente ${fracTxt(COMP2.rep)}`, lx: 2.0, dy: 32, ancre: "start" }],
    },
    domd: {
      titre: "Justifier avant de dériver", sous: "*f*(*x*) = √(*x* − 1) sur [1, +∞[", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.domd, { dom: [DOMD.a, Infinity] })],
      pts: [{ x: DOMD.a, y: 0, lab: "(1 ; 0)" }],
      tans: [{ vert: true, x0: DOMD.a, y0: 0, y1: 1.9, lab: "demi-tangente verticale" }],
    },
    cub: {
      titre: "Signe de *f*′ et variations", sous: "*f*(*x*) = *x*^{3} − 3*x*", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.cub)],
      pts: [{ x: CUB.r1, y: CUB.max, lab: `(${ent(CUB.r1)} ; ${ent(CUB.max)})` }, { x: CUB.r2, y: CUB.min, lab: `(${ent(CUB.r2)} ; ${ent(CUB.min)})`, bas: true }],
      tans: [
        { x0: CUB.r1, y0: CUB.max, m: 0, dom: [-1.7, -0.3], lab: "" },
        { x0: CUB.r2, y0: CUB.min, m: 0, dom: [0.3, 1.7], lab: "" },
      ],
    },
    rap: {
      titre: "Pause de mi-parcours", sous: "un rappel avant de continuer", xl: "*x*", yl: "*y*",
      courbes: [],
    },
    cub2: {
      titre: "Comment la pente évolue", sous: "*f*(*x*) = *x*^{3} − 3*x*", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.cub)],
      pts: [{ x: 0, y: 0, lab: "inflexion (0 ; 0)" }],
      tans: [
        { x0: 0, y0: 0, m: -3, dom: [-1, 1], lab: "tangente traversée" },
        { x0: 1.3, y0: FN.cub(1.3), m: 3 * 1.3 * 1.3 - 3, dom: [0.6, 2.0], lab: "" },
      ],
    },
    x3: {
      titre: "Une tangente horizontale", sous: "*g*(*x*) = *x*^{3}, avec *g*′(0) = 0", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.x3)],
      pts: [{ x: 0, y: 0, lab: "(0 ; 0)" }],
      tans: [{ x0: 0, y0: 0, m: 0, dom: [-0.9, 0.9], lab: "" }],
    },
    inv: {
      titre: "Courbe de *h*", sous: "*h*(*x*) = −1/*x*, *x* ≠ 0", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.inv, { poles: [0] })],
      pts: [{ x: INV.a, y: INV.fa, lab: "(−1 ; 1)", cote: "g" }, { x: INV.b, y: INV.fb, lab: "(1 ; −1)", bas: true }],
      asys: [{ v: 0, lab: "" }],
    },
    min0: {
      titre: "Signe par les variations", sous: "*f*(*x*) = *x*^{2} − 4*x* + 5", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.min0)],
      pts: [{ x: MIN0.x0, y: MIN0.val, lab: "minimum (2 ; 1)", haut: true }],
      tans: [{ x0: MIN0.x0, y0: MIN0.val, m: 0, dom: [-0.6, 4.6], lab: "" }],
    },
    ineq: {
      titre: "Lire une inéquation", sous: "(*C*_{*f*}) trait plein, droite (*D*) tirets", xl: "*x*", yl: "*y*",
      courbes: [
        COURBE(FN.ineqF, { cls: "k-ink" }),
        COURBE(FN.ineqG, { cls: "k-dim", w: 2.5, dash: "9 7" }),
      ],
      pts: [{ x: INEQ.r1, y: INEQ.r1, lab: "(0 ; 0)" }, { x: INEQ.r2, y: INEQ.r2, lab: "(3 ; 3)" }],
      bande: [FN.ineqF, FN.ineqG, INEQ.r1, INEQ.r2],
    },
    x4: {
      titre: "Quand *f*″ s’annule", sous: "*k*(*x*) = *x*^{4} au point 0", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.x4)],
      pts: [{ x: 0, y: 0, lab: "(0 ; 0)" }],
      tans: [{ x0: 0, y0: 0, m: 0, dom: [-1.1, 1.1], lab: "au-dessus des deux côtés", dy: 34 }],
    },
    boite: {
      titre: "Volume maximal", sous: "carton de 12 cm, découpe *x* ∈ [0, 6]", xl: "*x* (cm)", yl: "*V* (cm³)",
      courbes: [COURBE(FN.boite, { dom: [0, BOITE.bordX] })],
      pts: [{ x: BOITE.maxX, y: BOITE.maxV, lab: `(${ent(BOITE.maxX)} ; ${ent(BOITE.maxV)})` }],
      tans: [{ x0: BOITE.maxX, y0: BOITE.maxV, m: 0, dom: [0.8, 3.2], lab: "" }],
    },
    br1: {
      titre: "Branches infinies", sous: "*f*(*x*) = √*x* en +∞", xl: "*x*", yl: "*y*",
      courbes: [
        COURBE(FN.br1a, { dom: [0, Infinity], cls: "k-a" }),
        COURBE(FN.br1b, { dom: [0, Infinity], cls: "k-dim", w: 2.5, dash: "9 7" }),
      ],
      note: "√*x* vers (Ox) ; *x*^{2} vers (Oy)",
    },
    br2: {
      titre: "Un rapport fini", sous: "*f*(*x*) = *x* + √*x* en +∞", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.br2, { dom: [0, Infinity] })],
      asys: [{ ob: [1, 0], lab: "*y* = *x*" }],
      ecarts: BR2.xs.map((x) => ({ x, y1: x, y2: FN.br2(x), lab: `+${ent(Math.sqrt(x))}` })),
    },
    rat: {
      titre: "Asymptote oblique", sous: "*f*(*x*) = *x* + 1/(*x* − 1), *x* ≠ 1", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.rat, { poles: [RAT.pole] })],
      asys: [{ ob: [1, 0], lab: "*y* = *x*" }, { v: RAT.pole, lab: "*x* = 1" }],
      note: "au-dessus pour *x* > 1",
    },
    bac21h: {
      titre: "Bac 2021, session normale", sous: "Problème, questions 8-b et 8-c", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.bac21g, { dom: [-Infinity, 0] }), COURBE(FN.bac21d, { dom: [0, Infinity] })],
      pts: [{ x: 0, y: 0, lab: "(0 ; 0)" }],
      tans: [
        { x0: 0, y0: 0, m: BAC21.fg, dom: [-0.8, 0], lab: "pente 3" },
        { vert: true, x0: 0, y0: 0, y1: -2.2, lab: "" },
      ],
    },
    bac20f: {
      titre: "Bac 2020, session normale", sous: "Problème, questions 4 et 5", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.bac20f)],
      pts: [{ x: BAC20.x0, y: BAC20.y0, lab: `A(${BAC20.x0} ; ${ent(BAC20.y0)})` }],
      tans: [{ x0: BAC20.x0, y0: BAC20.y0, m: 0, dom: [0.8, 3.2], lab: "point d’inflexion", lx: 0.85, dy: 34, ancre: "start" }],
    },
  };
  FIG.cub2 = FIG.cub;
  Object.keys(LIST).forEach((k) => { if (!FIG[k]) throw new Error("der : pas de fenêtre pour " + k); });

  scene("der", {
    p: { f: "bille", cb: 0, gry: 1, sec: 0, h: 1, tan: 0, pt: 0, asy: 0, bd: 0, ecart: 0, lect: 0, cur: 0, note: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.ax = E("g", {}, g);
      this.axB = E("line", { x1: PL.x0, x2: PL.x1, y1: PL.y1, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
      this.axL = E("line", { x1: PL.x0, x2: PL.x0, y1: PL.y0, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
      this.xl = fx(this.ax, PL.x1, PL.y1 + 56, "", "t-lab s-dim", "end");
      this.yl = fx(this.ax, PL.x0 - 4, PL.y0 - 14, "", "t-lab s-dim", "start");
      this.gx = new Map(); this.gy = new Map();
      this.gr = E("g", {}, this.ax);
      this.cg = E("g", { "clip-path": "url(#der-clip)" }, g);
      this.z0x = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.45 }, this.cg);
      this.z0y = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.45 }, this.cg);
      this.band = E("path", { class: "s-a der-zone", stroke: "none" }, this.cg);
      this.cv = [0, 1].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, this.cg));
      this.asys = [0, 1].map(() => E("line", { class: "k-ink", "stroke-dasharray": "9 7", "stroke-width": 2 }, this.cg));
      this.secL = E("line", { class: "k-a", "stroke-width": 3 }, this.cg);
      this.secB = E("circle", { r: 7, class: "s-a" }, this.cg);
      this.tans = [0, 1].map(() => E("line", { class: "k-a", "stroke-width": 3.2 }, this.cg));
      this.ecs = [0, 1, 2].map(() => E("line", { class: "k-a", "stroke-width": 5, "stroke-linecap": "round" }, this.cg));
      this.pts = [0, 1].map(() => E("circle", { r: 7.5, class: "s-a" }, this.cg));
      this.tPts = [0, 1].map(() => fx(g, 0, 0, "", "t-lab2 s-ink der-halo", "start"));
      this.tTans = [0, 1].map(() => fx(g, 0, 0, "", "t-lab2 s-a der-halo", "start"));
      this.tAsys = [0, 1].map(() => fx(g, 0, 0, "", "t-lab2 s-ink der-halo", "end"));
      this.tEcs = [0, 1, 2].map(() => fx(g, 0, 0, "", "t-lab s-a der-halo", "start"));
      this.tLect = [0, 1, 2].map(() => fx(g, 0, 0, "", "t-lab2 s-ink der-halo", "start"));
      this.tNote = fx(g, PL.x1 - 18, PL.y1 - 18, "", "t-lab2 s-ink der-halo", "end");
    },
    chemin(c, W, X, Y) {
      const a = Math.max(c.dom[0], W.x0), b = Math.min(c.dom[1], W.x1);
      if (!(b > a)) return "";
      const N = 220, xs = [];
      for (let i = 0; i <= N; i++) xs.push(a + ((b - a) * i) / N);
      const poles = (c.poles || []).filter((q) => q > a && q < b);
      poles.forEach((q) => { for (let k = 1; k <= 20; k++) { const dd = 0.5 ** k * Math.min(q - a, b - q); xs.push(q - dd, q + dd); } });
      xs.sort((u, v) => u - v);
      const ys = W.y1 - W.y0, lim = 30 * ys;
      let d = "", cote = -1, ouvert = false;
      for (const x of xs) {
        const y = c.fn(x);
        if (!Number.isFinite(y)) { ouvert = false; continue; }
        const k = poles.filter((q) => q <= x).length;
        const yc = Math.max(W.y0 - lim, Math.min(W.y1 + lim, y));
        d += (ouvert && k === cote ? "L" : "M") + X(x).toFixed(1) + " " + Y(yc).toFixed(1);
        ouvert = true; cote = k;
      }
      return d;
    },
    render() {
      const p = this.p, f = LIST[p.f] || LIST.bille, W = FIG[p.f].fen(p), fi = (v) => v.toFixed(1);
      const X = (x) => PL.x0 + ((PL.x1 - PL.x0) * (x - W.x0)) / (W.x1 - W.x0);
      const Y = (y) => PL.y1 - ((PL.y1 - PL.y0) * (y - W.y0)) / (W.y1 - W.y0);
      this.ti.set(f.titre, f.sous);
      setFx(this.xl, f.xl); setFx(this.yl, f.yl);
      const tick = (pool, v, a, s, vert) => {
        let e = pool.get(v);
        if (!e) {
          e = vert
            ? { l: E("line", { y1: 0, y2: 0, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s), "t-tick s-dim", "end") }
            : { l: E("line", { y1: PL.y1, y2: PL.y1 + 6, class: "k-dim" }, this.gr), t: fx(this.gr, 0, 0, etiq(v, s), "t-tick s-dim", "middle") };
          e.s = s; pool.set(v, e);
        }
        if (vert) { const yy = fi(Y(v)); e.l.setAttribute("x1", PL.x0 - 6); e.l.setAttribute("x2", PL.x0); e.l.setAttribute("y1", yy); e.l.setAttribute("y2", yy); e.t.setAttribute("x", PL.x0 - 12); e.t.setAttribute("y", fi(Y(v) + 5)); }
        else { const xx = fi(X(v)); e.l.setAttribute("x1", xx); e.l.setAttribute("x2", xx); e.t.setAttribute("x", xx); e.t.setAttribute("y", PL.y1 + 28); }
        if (Math.abs(e.s - s) > 1e-12) { e.s = s; setFx(e.t, etiq(v, s)); }
        show(e.l, a); show(e.t, a);
      };
      [[this.gx, graduations(W.x0, W.x1), false, 1], [this.gy, graduations(W.y0, W.y1), true, p.gry]].forEach(([pool, list, vert, vis]) => {
        const vus = new Set();
        list.forEach(({ v, a, s }) => { vus.add(v); tick(pool, v, a * vis, s, vert); });
        pool.forEach((e, k) => { if (!vus.has(k)) { show(e.l, 0); show(e.t, 0); } });
        if (pool.size > 80) pool.forEach((e, k) => { if (!vus.has(k)) { e.l.remove(); e.t.remove(); pool.delete(k); } });
      });
      this.z0x.setAttribute("x1", PL.x0); this.z0x.setAttribute("x2", PL.x1); this.z0x.setAttribute("y1", fi(Y(0))); this.z0x.setAttribute("y2", fi(Y(0))); show(this.z0x, W.y0 < 0 && W.y1 > 0 ? 1 : 0);
      this.z0y.setAttribute("y1", PL.y0); this.z0y.setAttribute("y2", PL.y1); this.z0y.setAttribute("x1", fi(X(0))); this.z0y.setAttribute("x2", fi(X(0))); show(this.z0y, W.x0 < 0 && W.x1 > 0 ? 1 : 0);
      // zone entre deux courbes
      if (f.bande && p.bd > 0) {
        const [f1, f2, a, b] = f.bande, N = 120; let up = "", dn = "";
        for (let i = 0; i <= N; i++) { const x = a + ((b - a) * i) / N; up += (i ? "L" : "M") + fi(X(x)) + " " + fi(Y(f2(x))); dn = "L" + fi(X(x)) + " " + fi(Y(f1(x))) + dn; }
        this.band.setAttribute("d", up + dn + "Z"); show(this.band, p.bd);
      } else show(this.band, 0);
      // courbes
      this.cv.forEach((el, i) => {
        const c = (f.courbes || [])[i];
        if (!c) { show(el, 0); return; }
        el.setAttribute("d", this.chemin(c, W, X, Y));
        el.setAttribute("class", `${c.cls} nofill`); el.setAttribute("stroke-width", c.w);
        el.setAttribute("stroke-dasharray", c.dash ? c.dash : "1000 1000");
        const v = p[c.vis];
        if (c.dash) { el.removeAttribute("pathLength"); el.style.strokeDashoffset = 0; show(el, v); }
        else { el.setAttribute("pathLength", 1000); el.style.strokeDashoffset = 1000 * (1 - v); show(el, v > 0 ? 1 : 0); }
      });
      // asymptotes
      this.asys.forEach((el, i) => {
        const A = (f.asys || [])[i], t = this.tAsys[i];
        if (!A || p.asy <= 0) { show(el, 0); show(t, 0); return; }
        if (A.h != null) {
          el.setAttribute("x1", PL.x0); el.setAttribute("x2", PL.x1); el.setAttribute("y1", fi(Y(A.h))); el.setAttribute("y2", fi(Y(A.h)));
          t.setAttribute("x", PL.x1 - 14); t.setAttribute("y", fi(Y(A.h) - 12)); t.setAttribute("text-anchor", "end");
        } else if (A.v != null) {
          el.setAttribute("y1", PL.y0); el.setAttribute("y2", PL.y1); el.setAttribute("x1", fi(X(A.v))); el.setAttribute("x2", fi(X(A.v)));
          t.setAttribute("x", fi(X(A.v) - 12)); t.setAttribute("y", PL.y0 + 34); t.setAttribute("text-anchor", "end");
        } else if (A.ob) {
          const [m, b] = A.ob;
          el.setAttribute("x1", fi(X(W.x0))); el.setAttribute("y1", fi(Y(m * W.x0 + b)));
          el.setAttribute("x2", fi(X(W.x1))); el.setAttribute("y2", fi(Y(m * W.x1 + b)));
          const lx = W.x0 + 0.85 * (W.x1 - W.x0);
          t.setAttribute("x", fi(X(lx))); t.setAttribute("y", fi(Y(m * lx + b) + 34)); t.setAttribute("text-anchor", "end");
        }
        setFx(t, A.lab || ""); show(el, p.asy); show(t, A.lab ? p.asy : 0);
      });
      // sécante mobile (énigme)
      if (f.sec && p.sec > 0) {
        const a = f.sec.a, h = Math.max(0.001, p.h), y0 = f.sec.fn(a), y1 = f.sec.fn(a + h), m = (y1 - y0) / h;
        const xL = Math.max(W.x0, a - 1.2), xR = Math.min(W.x1, a + Math.max(1.3, h + 0.3));
        this.secL.setAttribute("x1", fi(X(xL))); this.secL.setAttribute("y1", fi(Y(y0 + m * (xL - a))));
        this.secL.setAttribute("x2", fi(X(xR))); this.secL.setAttribute("y2", fi(Y(y0 + m * (xR - a))));
        this.secB.setAttribute("cx", fi(X(a + h))); this.secB.setAttribute("cy", fi(Y(y1)));
        show(this.secL, p.sec); show(this.secB, p.sec);
      } else { show(this.secL, 0); show(this.secB, 0); }
      // tangentes / demi-tangentes
      this.tans.forEach((el, i) => {
        const T = (f.tans || [])[i], t = this.tTans[i];
        if (!T || p.tan <= 0) { show(el, 0); show(t, 0); return; }
        if (T.vert) {
          el.setAttribute("x1", fi(X(T.x0))); el.setAttribute("x2", fi(X(T.x0)));
          el.setAttribute("y1", fi(Y(T.y0))); el.setAttribute("y2", fi(Y(T.y1)));
          t.setAttribute("x", fi(X(T.x0) + 16)); t.setAttribute("y", fi(Y((T.y0 + T.y1) * 0.55)));
          t.setAttribute("text-anchor", "start");
        } else {
          const [d0, d1] = T.dom;
          el.setAttribute("x1", fi(X(d0))); el.setAttribute("y1", fi(Y(T.y0 + T.m * (d0 - T.x0))));
          el.setAttribute("x2", fi(X(d1))); el.setAttribute("y2", fi(Y(T.y0 + T.m * (d1 - T.x0))));
          const xm = T.lx != null ? T.lx : i === 0 && (f.tans || []).length > 1 ? d0 + 0.2 * (d1 - d0) : d1 - 0.1 * (d1 - d0);
          const ym = T.y0 + T.m * (xm - T.x0);
          t.setAttribute("x", fi(Math.min(PL.x1 - 24, Math.max(PL.x0 + 24, X(xm)))));
          t.setAttribute("y", fi(Math.max(PL.y0 + 34, Math.min(PL.y1 - 24, Y(ym) + (T.dy != null ? T.dy : -16)))));
          t.setAttribute("text-anchor", T.ancre || (X(xm) > (PL.x0 + PL.x1) / 2 ? "end" : "start"));
        }
        setFx(t, T.lab || ""); show(el, p.tan); show(t, T.lab ? p.tan : 0);
      });
      // segments d'écart (oblique-pari)
      this.ecs.forEach((el, i) => {
        const E0 = (f.ecarts || [])[i], t = this.tEcs[i];
        if (!E0 || p.ecart <= 0) { show(el, 0); show(t, 0); return; }
        const xx = fi(X(E0.x));
        el.setAttribute("x1", xx); el.setAttribute("x2", xx);
        el.setAttribute("y1", fi(Y(E0.y1))); el.setAttribute("y2", fi(Y(E0.y2)));
        setFx(t, E0.lab);
        if (X(E0.x) - 60 < PL.x0) { t.setAttribute("x", fi(X(E0.x) + 10)); t.setAttribute("y", fi((Y(E0.y1) + Y(E0.y2)) / 2)); t.setAttribute("text-anchor", "start"); }
        else { t.setAttribute("x", fi(X(E0.x) - 10)); t.setAttribute("y", fi(Y(E0.y2) - 14)); t.setAttribute("text-anchor", "end"); }
        show(el, p.ecart); show(t, p.ecart);
      });
      // points marqués
      this.pts.forEach((el, i) => {
        const P = (f.pts || [])[i], t = this.tPts[i];
        if (!P || p.pt <= 0) { show(el, 0); show(t, 0); return; }
        const cx = X(P.x), cy = Y(P.y);
        el.setAttribute("cx", fi(cx)); el.setAttribute("cy", fi(cy));
        const right = P.cote === "g" ? false : cx < PL.x1 - 160;
        t.setAttribute("x", fi(P.haut ? cx : cx + (right ? 14 : -14))); t.setAttribute("y", fi(P.bas ? cy + 36 : P.haut ? Math.max(PL.y0 + 30, cy - 44) : Math.max(PL.y0 + 30, cy - 12)));
        t.setAttribute("text-anchor", P.haut ? "middle" : right ? "start" : "end");
        setFx(t, P.lab || ""); show(el, p.pt); show(t, P.lab ? p.pt : 0);
      });
      // lectures (énigme)
      const lignes = p.cur > 0.5 && f.cur ? f.cur(p.h) : p.lect > 0.5 && f.lec ? f.lec() : [];
      const [lx, ly, la] = POS[f.lecPos || "tl"];
      this.tLect.forEach((t, i) => {
        setFx(t, lignes[i] || ""); t.setAttribute("x", lx); t.setAttribute("y", ly + i * 32); t.setAttribute("text-anchor", la);
        show(t, lignes[i] ? (p.cur > 0.5 ? p.cur : p.lect) : 0);
      });
      setFx(this.tNote, f.note || ""); show(this.tNote, f.note ? p.note : 0);
    },
  });
}
