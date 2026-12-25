/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Équations différentielles », première partie : le rappel (`savoir`) et la figure-clé
 * `ed` (copie adaptée de `der`, enrichie du champ des pentes et d'une famille de courbes).
 * Aucune couleur écrite en dur : classes de pilote.css seulement.
 */
import {
  fr, ent, FN, FIG, NICE, CAFE, T5, T10, T20, CHAMP, champSol, champPente,
  AYB, AYB2, CIX0, OSC, OSC9, OSC16, DPOS, DNUL, DNEG, SM1, SM2, BAC22, BAC2, RAP, RC_E,
} from "./equations-differentielles-outils";

export function scenesA(ctx, O) {
  const { E, clamp, show, scene, defs } = ctx;
  const { fx, setFx, titre } = O;

  /* ---------- 1. ce qu'il faut savoir ---------- */
  scene("savoir", {
    p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
    build(g) {
      this.ti = titre(g, "Ce qu’il faut savoir", "dérivées et second degré");
      this.qg = E("g", {}, g);
      fx(this.qg, 500, 330, "(*e*^{3*x*})′ =", "t-big2 s-ink", "end");
      this.qm = fx(this.qg, 520, 330, "?", "t-big2 s-ink");
      this.qa = fx(this.qg, 520, 330, "3*e*^{3*x*}", "t-big2 s-a");
      const L = [
        ["(*e*^{*ax*})′ = *a**e*^{*ax*}", "pour tout réel *a*"],
        ["(cos *ωx*)′ = −*ω* sin *ωx* ; (sin *ωx*)′ = *ω* cos *ωx*", "pour tout réel *ω*"],
        ["*r*^{2} + *ar* + *b* = 0 : Δ = *a*^{2} − 4*b*", "racines réelles (Δ ≥ 0) ou complexes conjuguées (Δ < 0)"],
      ];
      this.rs = L.map(([a, b], i) => {
        const rg = E("g", {}, g), y = 250 + i * 120;
        fx(rg, 500, y, a, "t-big2 s-ink", "middle");
        fx(rg, 500, y + 38, b, "t-lab s-dim", "middle");
        return rg;
      });
    },
    render() {
      if (this.g.ownerSVGElement) this.g.ownerSVGElement.classList.remove("ed-vide");
      const p = this.p;
      show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
      // deux temps : la dérivée de e^{3x} monte d'abord (première moitié de r1), puis la première règle paraît à sa place
      // (seconde moitié) ; les deux mouvements ne se superposent jamais
      this.qg.setAttribute("transform", `translate(0 ${(-clamp(p.r1 * 2, 0, 1) * 150).toFixed(1)})`);
      show(this.rs[0], clamp(p.r1 * 2 - 1, 0, 1));
      [p.r2, p.r3].forEach((v, i) => show(this.rs[i + 1], v));
    },
  });

  /* ---------- la figure-clé : champ des pentes et famille de solutions ---------- */
  const PL = { x0: 185, x1: 930, y0: 150, y1: 570 };
  E("rect", { x: PL.x0, y: PL.y0, width: PL.x1 - PL.x0, height: PL.y1 - PL.y0 }, E("clipPath", { id: "ed-clip" }, defs));

  const PAS = [];
  for (let e = -2; e <= 3; e++) NICE.forEach((m) => PAS.push(+(m * 10 ** e).toPrecision(6)));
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
  const COURBE = (fn, o = {}) => ({ fn, dom: [-Infinity, Infinity], vis: "cb", cls: "k-ink", w: 3, ...o });

  const LIST = {
    cafe: {
      titre: "La tasse de café", sous: `situation modèle (pièce à ${ent(CAFE.ta)} °C)`, xl: "*t* (min)", yl: "*T* (°C)",
      courbes: [COURBE(FN.cafe, { dom: [0, Infinity], cls: "k-a" })],
      pts: [
        { x: 0, y: CAFE.t0, lab: `(0 ; ${ent(CAFE.t0)})` },
        { x: 5, y: T5, lab: `(5 ; ${fr(T5, 1)})` },
        { x: 10, y: T10, lab: `(10 ; ${fr(T10, 1)})` },
        { x: 20, y: T20, lab: `(20 ; ${fr(T20, 1)})`, side: "r" },
      ],
      asy: { h: CAFE.ta, lab: `pièce : *T* = ${ent(CAFE.ta)} °C`, below: true },
    },
    champ: {
      titre: "Le champ des pentes", sous: "*y*′ = −0,5*y* + 2", xl: "*x*", yl: "*y*",
      field: champPente,
      asy: { h: CHAMP.palier, lab: `palier *y* = ${ent(CHAMP.palier)} (pente 0)`, below: true, left: true },
      cur: (y0) => [
        `départ *y*(0) = ${ent(y0)}`,
        y0 === CHAMP.palier ? "pente nulle partout : solution constante" : `pente au départ : ${fr(champPente(y0), 1)}`,
      ],
    },
    ay: {
      titre: "Une fonction inconnue", sous: "*y*′ = 2*y* sur ℝ", xl: "*x*", yl: "*y*",
      courbes: [
        COURBE(FN.ay(1), { cls: "k-a" }),
        COURBE(FN.ay(2), { cls: "k-ink", w: 2 }),
        COURBE(FN.ay(-1), { cls: "k-dim", w: 2 }),
      ],
      note: "une famille de fonctions",
    },
    ay3: {
      titre: "Solutions de y′ = ay", sous: "*y*′ = 3*y* sur ℝ", xl: "*x*", yl: "*y*",
      courbes: [
        COURBE(FN.ay3(1), { cls: "k-a" }),
        COURBE(FN.ay3(2), { cls: "k-ink", w: 2 }),
        COURBE(FN.ay3(-1), { cls: "k-dim", w: 2 }),
      ],
      note: "*y*(*x*) = *C**e*^{3*x*}",
    },
    aym: {
      titre: "Le signe de a", sous: "*y*′ = −2*y* sur ℝ", xl: "*x*", yl: "*y*",
      courbes: [
        COURBE(FN.aym(4), { cls: "k-a" }),
        COURBE(FN.aym(2), { cls: "k-ink", w: 2 }),
        COURBE(FN.aym(-3), { cls: "k-dim", w: 2 }),
      ],
      note: "*a* < 0 : tend vers 0",
    },
    ayb: {
      titre: "Le palier : y′ = ay + b", sous: `*y*′ = ${ent(AYB.a)}*y* + ${ent(AYB.b)}`, xl: "*x*", yl: "*y*",
      field: (y) => AYB.a * y + AYB.b,
      courbes: [
        COURBE(FN.ayb(AYB.c), { cls: "k-a" }),
        COURBE(FN.ayb(4), { cls: "k-ink", w: 2 }),
        COURBE(FN.ayb(-3), { cls: "k-dim", w: 2 }),
      ],
      pts: [{ x: 0, y: AYB.y0, lab: `(0 ; ${AYB.y0})` }],
      asy: { h: AYB.palier, lab: `palier *y* = ${ent(AYB.palier)}` },
    },
    // une seule courbe : celle de la condition initiale y(0) = AYB.y0
    ayb1: {
      titre: "Le palier : y′ = ay + b", sous: `*y*′ = ${ent(AYB.a)}*y* + ${ent(AYB.b)}`, xl: "*x*", yl: "*y*",
      field: (y) => AYB.a * y + AYB.b,
      courbes: [COURBE(FN.ayb(AYB.c), { cls: "k-a" })],
      pts: [{ x: 0, y: AYB.y0, lab: `(0 ; ${AYB.y0})` }],
      asy: { h: AYB.palier, lab: `palier *y* = ${ent(AYB.palier)}` },
    },
    rap: {
      titre: "Rappel : le premier ordre", sous: `*y*′ = ${ent(RAP.a)}*y* + ${ent(RAP.b)}, *y*(0) = ${ent(RAP.y0)}`, xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.rap(RAP.c), { cls: "k-a" })],
      pts: [{ x: 0, y: RAP.y0, lab: `(0 ; ${ent(RAP.y0)})` }],
      asy: { h: RAP.palier, lab: `palier *y* = ${ent(RAP.palier)}` },
    },
    ayb2: {
      titre: "Solutions de y′ = ay + b", sous: `*y*′ = ${AYB2.a}*y* − ${-AYB2.b}`, xl: "*x*", yl: "*y*",
      courbes: [
        COURBE(FN.ayb2(1), { cls: "k-a" }),
        COURBE(FN.ayb2(-1), { cls: "k-dim", w: 2 }),
      ],
      asy: { h: AYB2.palier, lab: `solution constante *y* = ${ent(AYB2.palier)}` },
    },
    cix0: {
      titre: "Condition initiale en x₀", sous: `*y*′ = ${CIX0.a}*y* et *y*(${CIX0.x0}) = ${CIX0.y0}`, xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.cix0, { cls: "k-a" })],
      pts: [{ x: CIX0.x0, y: CIX0.y0, lab: `(${CIX0.x0} ; ${CIX0.y0})` }],
    },
    rc: {
      titre: "En physique : dipôle RC", sous: "*RC*_{0} *u*_{C}′ + *u*_{C} = *E*", xl: "*t* / τ", yl: "*u*_{C} (V)",
      courbes: [COURBE(FN.rc, { dom: [0, Infinity], cls: "k-a" })],
      asy: { h: RC_E, lab: `palier *E* = ${RC_E} V` },
    },
    bille: {
      titre: "Bac PC 2012, session normale", sous: "Mécanique, question 2", xl: "*t* / τ", yl: "*A* *v*_{G} / *B*",
      courbes: [COURBE(FN.bille, { dom: [0, Infinity], cls: "k-a" })],
      asy: { h: 1, lab: "palier : *v*_{G} = *B*/*A*", left: true },
    },
    osc: {
      titre: "Dérivée seconde", sous: `*y*″ = −${OSC.om ** 2}*y*`, xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.osc, { dom: [0, Infinity], cls: "k-a" })],
      pts: [{ x: 0, y: OSC.A, lab: `(0 ; ${OSC.A})` }],
      note: "oscillation périodique",
    },
    osc9: {
      titre: "L’oscillateur", sous: `*y*″ + ${OSC9.om2}*y* = 0`, xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.osc9, { dom: [0, Infinity], cls: "k-a" })],
      note: `période 2π/${OSC9.om}`,
    },
    osc16: {
      titre: "Deux conditions initiales", sous: `*y*″ + ${OSC16.om2}*y* = 0, *y*(0) = ${OSC16.y0}, *y*′(0) = ${OSC16.yp0}`, xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.osc16, { dom: [0, Infinity], cls: "k-a" })],
      pts: [{ x: 0, y: OSC16.y0, lab: `(0 ; ${OSC16.y0})` }],
    },
    dpos: {
      titre: "Équation caractéristique (Δ > 0)", sous: `*y*″ ${DPOS.a < 0 ? "−" : "+"} ${Math.abs(DPOS.a)}*y*′ + ${DPOS.b}*y* = 0`, xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.dpos, { cls: "k-a" })],
      pts: [{ x: 0, y: DPOS.y0, lab: `(0 ; ${DPOS.y0})` }],
    },
    dnul: {
      titre: "Racine double (Δ = 0)", sous: `*y*″ + ${DNUL.a}*y*′ + ${DNUL.b}*y* = 0`, xl: "*x*", yl: "*y*",
      courbes: [
        COURBE(FN.dnul, { dom: [0, Infinity], cls: "k-a" }),
        COURBE(FN.dnulFaux, { dom: [0, Infinity], cls: "k-dim", w: 2.2, dash: "8 6" }),
      ],
      pts: [{ x: 0, y: DNUL.y0, lab: `(0 ; ${DNUL.y0})` }],
      note: `tirets : *e*^{${ent(DNUL.r0)}*x*} (pente ${ent(DNUL.r0)})`,
    },
    // à la forme générale : seulement le facteur d'amortissement, sans constante A, B
    dneg0: {
      titre: "Racines complexes (Δ < 0)", sous: `*y*″ + ${DNEG.a}*y*′ + ${DNEG.b}*y* = 0`, xl: "*x*", yl: "*y*",
      courbes: [
        COURBE(FN.dneg0, { dom: [0, Infinity], cls: "k-a" }),
        COURBE(FN.dneg0EnvP, { dom: [0, Infinity], cls: "k-dim", w: 1.8, dash: "7 6" }),
        COURBE(FN.dneg0EnvM, { dom: [0, Infinity], cls: "k-dim", w: 1.8, dash: "7 6" }),
      ],
      note: `enveloppe ±*e*^{${ent(DNEG.alpha)}*x*}`,
    },
    dneg: {
      titre: "Racines complexes (Δ < 0)", sous: `*y*″ + ${DNEG.a}*y*′ + ${DNEG.b}*y* = 0`, xl: "*x*", yl: "*y*",
      courbes: [
        COURBE(FN.dneg, { dom: [0, Infinity], cls: "k-a" }),
        COURBE(FN.dnegEnvP, { dom: [0, Infinity], cls: "k-dim", w: 1.8, dash: "7 6" }),
        COURBE(FN.dnegEnvM, { dom: [0, Infinity], cls: "k-dim", w: 1.8, dash: "7 6" }),
      ],
      pts: [{ x: 0, y: DNEG.y0, lab: `(0 ; ${DNEG.y0})` }],
      note: `enveloppe ±√${DNEG.A ** 2 + DNEG.B ** 2} · *e*^{${ent(DNEG.alpha)}*x*}`,
    },
    sm1: {
      titre: "Changement de fonction (SM)", sous: `*y*′ − ${SM1.a}*y* = ${SM1.c}*x*`, xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.sm1, { cls: "k-a" })],
    },
    sm2: {
      titre: "Second membre constant (SM)", sous: `*y*″ − 3*y*′ + 2*y* = ${SM2.rhs}`, xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.sm2, { cls: "k-a" })],
      asy: { h: SM2.k, lab: `solution constante *y* = ${ent(SM2.k)}`, below: true, left: true },
    },
    bac22: {
      titre: "Bac 2022, session normale", sous: "Exercice 4, questions 2-a et 2-b", xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.bac22, { cls: "k-a" })],
      pts: [{ x: 0, y: BAC22.y0, lab: `(0 ; ${BAC22.y0})` }],
    },
    bac2: {
      titre: "Exercice type bac", sous: `*y*″ ${BAC2.a < 0 ? "−" : "+"} ${Math.abs(BAC2.a)}*y*′ + ${BAC2.b}*y* = 0 (barème indicatif)`, xl: "*x*", yl: "*y*",
      courbes: [COURBE(FN.bac2, { cls: "k-a" })],
      pts: [{ x: 0, y: BAC2.y0, lab: `(0 ; ${BAC2.y0})` }],
    },
  };
  Object.keys(LIST).forEach((k) => { if (!FIG[k]) throw new Error("ed : pas de fenêtre pour " + k); });

  scene("ed", {
    p: { f: "cafe", cb: 0, gry: 1, field: 0, y0: 0, cur: 0, pt: 0, asy: 0, note: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.ax = E("g", {}, g);
      this.axB = E("line", { x1: PL.x0, x2: PL.x1, y1: PL.y1, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
      this.axL = E("line", { x1: PL.x0, x2: PL.x0, y1: PL.y0, y2: PL.y1, class: "k-dim", "stroke-width": 1.6 }, this.ax);
      this.xl = fx(this.ax, PL.x1, PL.y1 + 56, "", "t-lab s-dim", "end");
      this.yl = fx(this.ax, PL.x0 - 4, PL.y0 - 14, "", "t-lab s-dim", "start");
      this.gx = new Map(); this.gy = new Map();
      this.gr = E("g", {}, this.ax);
      this.cg = E("g", { "clip-path": "url(#ed-clip)" }, g);
      this.z0x = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.45 }, this.cg);
      this.z0y = E("line", { class: "k-ink", "stroke-width": 1.4, opacity: 0.45 }, this.cg);
      // champ des pentes (grille 10 x 7)
      this.fldG = E("g", {}, this.cg);
      this.fldSegs = [];
      for (let i = 0; i < 70; i++) this.fldSegs.push(E("line", { class: "k-dim", "stroke-width": 1.8, "stroke-linecap": "round" }, this.fldG));
      this.asyL = E("line", { class: "k-ink", "stroke-dasharray": "9 7", "stroke-width": 2 }, this.cg);
      // les fonds des étiquettes : au-dessus du champ et des tirets, sous les courbes
      this.fondG = E("g", {}, this.cg);
      this.cv = [0, 1, 2].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, this.cg));
      this.curCv = E("path", { class: "k-a nofill", "stroke-width": 3.4, "stroke-linejoin": "round" }, this.cg);
      this.curDot = E("circle", { r: 8, class: "s-a" }, this.cg);
      this.pts = [0, 1, 2, 3].map(() => E("circle", { r: 7, class: "s-a" }, this.cg));
      // chaque étiquette a un fond uni (rectangle sous le texte) : le tracé et les tirets ne la traversent pas
      // (un halo en contour se découpe par morceaux sur les lettres italiques)
      const etiquette = (x, y, cls, anchor) => { const r = E("rect", { class: "ed-fond", rx: 3 }, this.fondG); r.style.opacity = 0; const t = fx(g, x, y, "", cls, anchor); t.__fond = r; return t; };
      this.tPts = [0, 1, 2, 3].map(() => etiquette(0, 0, "t-lab s-ink", "start"));
      this.tAsy = etiquette(0, 0, "t-lab2 s-ink", "end");
      this.tLect = [0, 1].map(() => etiquette(PL.x0 + 18, PL.y0 + 30, "t-lab2 s-ink", "start"));
      this.tNote = fx(g, PL.x1 - 18, PL.y1 - 18, "", "t-lab2 s-ink", "end");
    },
    chemin(fn, dom, W, X, Y) {
      const a = Math.max(dom[0], W.x0), b = Math.min(dom[1], W.x1);
      if (!(b > a)) return "";
      const N = 200, ys = W.y1 - W.y0, lim = 20 * ys;
      let d = "", ouvert = false;
      for (let i = 0; i <= N; i++) {
        const x = a + ((b - a) * i) / N, y = fn(x);
        if (!Number.isFinite(y)) { ouvert = false; continue; }
        const yc = Math.max(W.y0 - lim, Math.min(W.y1 + lim, y));
        d += (ouvert ? "L" : "M") + X(x).toFixed(1) + " " + Y(yc).toFixed(1);
        ouvert = true;
      }
      return d;
    },
    render() {
      if (this.g.ownerSVGElement) this.g.ownerSVGElement.classList.remove("ed-vide");
      const p = this.p, f = LIST[p.f] || LIST.cafe, W = FIG[p.f].fen(p), fi = (v) => v.toFixed(1);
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
      });
      this.z0x.setAttribute("x1", PL.x0); this.z0x.setAttribute("x2", PL.x1); this.z0x.setAttribute("y1", fi(Y(0))); this.z0x.setAttribute("y2", fi(Y(0))); show(this.z0x, W.y0 < 0 && W.y1 > 0 ? 1 : 0);
      this.z0y.setAttribute("y1", PL.y0); this.z0y.setAttribute("y2", PL.y1); this.z0y.setAttribute("x1", fi(X(0))); this.z0y.setAttribute("x2", fi(X(0))); show(this.z0y, W.x0 < 0 && W.x1 > 0 ? 1 : 0);
      // champ des pentes
      if (f.field && p.field > 0) {
        const sx = (PL.x1 - PL.x0) / (W.x1 - W.x0), sy = (PL.y1 - PL.y0) / (W.y1 - W.y0);
        let idx = 0;
        for (let ix = 0; ix < 10; ix++) {
          const x = W.x0 + ((ix + 0.5) * (W.x1 - W.x0)) / 10;
          for (let iy = 0; iy < 7; iy++) {
            const y = W.y0 + ((iy + 0.5) * (W.y1 - W.y0)) / 7;
            const m = f.field(y);
            const ang = Math.atan2(-m * sy, sx);
            const len = 14, cx = X(x), cy = Y(y);
            const dx = len * Math.cos(ang), dy = len * Math.sin(ang);
            const seg = this.fldSegs[idx++];
            seg.setAttribute("x1", fi(cx - dx)); seg.setAttribute("y1", fi(cy - dy));
            seg.setAttribute("x2", fi(cx + dx)); seg.setAttribute("y2", fi(cy + dy));
            seg.__box = [cx - Math.abs(dx), cy - Math.abs(dy), cx + Math.abs(dx), cy + Math.abs(dy)];
          }
        }
        show(this.fldG, p.field);
      } else show(this.fldG, 0);
      // asymptote / palier
      if (f.asy && p.asy > 0) {
        this.asyL.setAttribute("x1", PL.x0); this.asyL.setAttribute("x2", PL.x1);
        this.asyL.setAttribute("y1", fi(Y(f.asy.h))); this.asyL.setAttribute("y2", fi(Y(f.asy.h)));
        setFx(this.tAsy, f.asy.lab);
        this.tAsy.setAttribute("x", f.asy.left ? PL.x0 + 16 : PL.x1 - 14); this.tAsy.setAttribute("text-anchor", f.asy.left ? "start" : "end");
        this.tAsy.setAttribute("y", fi(Y(f.asy.h) + (f.asy.below ? 24 : -12)));
        show(this.asyL, p.asy); show(this.tAsy, p.asy);
      } else { show(this.asyL, 0); show(this.tAsy, 0); }
      // courbes
      this.cv.forEach((el, i) => {
        const c = (f.courbes || [])[i];
        if (!c) { show(el, 0); return; }
        el.setAttribute("d", this.chemin(c.fn, c.dom, W, X, Y));
        el.setAttribute("class", `${c.cls} nofill`); el.setAttribute("stroke-width", c.w);
        el.setAttribute("stroke-dasharray", c.dash ? c.dash : "1000 1000");
        const v = p[c.vis];
        if (c.dash) { el.removeAttribute("pathLength"); el.style.strokeDashoffset = 0; show(el, v); }
        else { el.setAttribute("pathLength", 1000); el.style.strokeDashoffset = 1000 * (1 - v); show(el, v > 0 ? 1 : 0); }
      });
      // courbe pilotée par curseur (champ des pentes)
      if (f.cur && p.cur > 0) {
        this.curCv.setAttribute("d", this.chemin((x) => champSol(x, p.y0), [0, Infinity], W, X, Y));
        this.curDot.setAttribute("cx", fi(X(0))); this.curDot.setAttribute("cy", fi(Y(p.y0)));
        show(this.curCv, p.cur); show(this.curDot, p.cur);
        const ls = f.cur(p.y0);
        this.tLect.forEach((t, i) => { setFx(t, ls[i] || ""); t.setAttribute("x", PL.x1 - 18); t.setAttribute("y", PL.y0 + 30 + i * 32); t.setAttribute("text-anchor", "end"); show(t, ls[i] ? p.cur : 0); });
      } else {
        show(this.curCv, 0); show(this.curDot, 0);
        this.tLect.forEach((t) => show(t, 0));
      }
      // points
      this.pts.forEach((el, i) => {
        const P = (f.pts || [])[i], t = this.tPts[i];
        const vis = clamp(p.pt - i, 0, 1);
        if (!P || vis <= 0) { show(el, 0); show(t, 0); return; }
        const cx = X(P.x), cy = Y(P.y);
        el.setAttribute("cx", fi(cx)); el.setAttribute("cy", fi(cy));
        const right = P.side === "r" || cx < PL.x1 - 150;
        t.setAttribute("x", fi(cx + (right ? 12 : -12))); // côté où la courbe ne passe pas : sous le point si la courbe monte, au-dessus sinon
        let monte = false;
        const c0 = (f.courbes || [])[0];
        if (c0 && P.x === 0) { try { monte = c0.fn(0.05) > c0.fn(0) + 1e-9; } catch (e) { /* sans objet */ } }
        t.setAttribute("y", fi(monte ? Math.min(PL.y1 - 8, cy + 30) : Math.max(PL.y0 + 28, cy - 10)));
        t.setAttribute("text-anchor", right ? "start" : "end");
        setFx(t, P.lab || ""); show(el, vis); show(t, P.lab ? vis : 0);
      });
      setFx(this.tNote, f.note || ""); show(this.tNote, f.note ? p.note : 0);
      // le fond de chaque étiquette visible, et les tirets du champ qui passeraient dessous (effacés)
      const sous = [];
      [this.tAsy, ...this.tLect, ...this.tPts].forEach((t) => {
        const r = t.__fond, o = +t.style.opacity || 0;
        let b = null;
        if (o > 0.01) { try { b = t.getBBox(); } catch (e) { /* pas encore mis en page */ } }
        if (!b || !(b.width > 0)) { r.style.opacity = 0; return; }
        r.setAttribute("x", fi(b.x - 4)); r.setAttribute("y", fi(b.y - 2)); r.setAttribute("width", fi(b.width + 8)); r.setAttribute("height", fi(b.height + 4));
        r.style.opacity = o;
        sous.push([b.x - 6, b.y - 4, b.x + b.width + 6, b.y + b.height + 4]);
      });
      this.fldSegs.forEach((seg) => {
        const b = seg.__box;
        const cache = b && sous.some((r) => b[0] < r[2] && b[2] > r[0] && b[1] < r[3] && b[3] > r[1]);
        seg.setAttribute("opacity", cache ? 0 : 1);
      });
    },
  });
}
