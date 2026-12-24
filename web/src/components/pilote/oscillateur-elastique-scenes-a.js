/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'oscillateur élastique », première partie : la scène `mobile` avec son jeu `ressort`.
 *
 * `jeuRessort(ctx, O, D)` se copie d'un bloc dans une autre leçon (`energie-ressort`) : il n'importe que les lois de
 * mouvement (`pos`, `vit`, `acc`) et les outils de dessin communs. Tout est fonction de ses paramètres :
 *
 *   dispo   "un" (un montage, grand) · "deux" (deux montages l'un sous l'autre) · "courbe" (un montage, et sa courbe dessous) ·
 *           "eau" (la même, le bassin entre les deux)
 *   av, tps l'avancement : `tps` est une liste de dates « 0;0.25;1 » (s), `av` va de 0 à 1 vers la 2ᵉ date, de 1 à 2 vers la
 *           3ᵉ… Une animation par unité. Le lecteur commun accélère puis freine ses animations : `duree` défait cet effet,
 *           pour que l'oscillation avance au vrai rythme (ralenti, mais régulier).
 *   X T phi tau      montage 1 : amplitude (cm), période (s), phase, temps d'amortissement (0 : aucun)
 *   Xb Tb   montage 2     n1 n2  ce qu'on écrit au-dessus de chaque ressort     r1 r2  ressort fin (0) ou épais (1)
 *   g1 g2   taille du solide (1 : normale)        siege  1 : un astronaute sur un siège au lieu du solide
 *   F v P R les flèches (0 → 1) ; Fa : F⃗ en accent ; vers "x" (−1 → 1) imposé par la position
 *   eau     la plaque dans l'eau        chrono  l'horloge
 *   gx      la courbe x(t) (0 → 1) ; plein : tracée d'avance (0 : au fil du temps) ; q2 "v" | "a", c2 : la seconde courbe (0 → 1)
 *   tmax ym yp  la fenêtre : durée, échelle verticale en cm, un nombre tous les `yp` cm ; ab : les points A et B
 *   per     la cote d'une période (0 → 1)        cr  la cote de l'amplitude (0 → 1)
 */
import { fr, pos, vit, acc } from "./oscillateur-elastique-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function jeuRessort(ctx, O, D) {
  const { E, clamp } = ctx;
  const { lab, setFx } = O;
  const { L, setL, setC, setT, fleche, ou } = D;
  const MUR = 66, OX = 540, PX = 36;                                // le mur, l'origine, 36 unités par cm
  const RANG = { un: [360, 360], deux: [232, 520], courbe: [168, 168], eau: [150, 150] };
  const GX0 = 130, GX1 = 930;                                       // le cadre des courbes

  /** la durée écoulée : l'inverse de l'adoucissement du lecteur commun, tronçon par tronçon */
  const inv = (k) => (k < 0.5 ? Math.cbrt(k / 4) : 1 - Math.cbrt(2 * (1 - k)) / 2);
  const duree = (p) => {
    const T = String(p.tps).split(";").map(Number), n = T.length - 1;
    if (n < 1) return T[0] || 0;
    const a = clamp(p.av, 0, n), i = Math.min(n - 1, Math.floor(a));
    return T[i] + (T[i + 1] - T[i]) * inv(clamp(a - i, 0, 1));
  };

  /** le ressort : des boucles régulières entre deux points, un bout droit de chaque côté */
  function ressort(x1, x2, y, r) {
    const N = 11, b = 16, l = x2 - x1 - 2 * b, pas = l / N;
    let d = `M${x1.toFixed(1)} ${y}H${(x1 + b).toFixed(1)}`;
    for (let i = 0; i < N; i++) {
      const x = x1 + b + i * pas;
      d += `C${(x + pas * 0.9).toFixed(1)} ${y - r * 1.6} ${(x + pas * 1.3).toFixed(1)} ${y - r * 0.4} ${(x + pas * 0.62).toFixed(1)} ${y + r * 0.9}S${(x + pas * 0.55).toFixed(1)} ${y} ${(x + pas).toFixed(1)} ${y}`;
    }
    return d + `H${x2.toFixed(1)}`;
  }

  function monter(g) {
    const m = { g: E("g", {}, g) };
    // le bassin et la plaque (frottement dans l'eau), derrière le rail
    m.eau = E("g", {}, m.g);
    m.bas = E("path", { class: "k-dim nofill", "stroke-width": 3 }, m.eau);
    m.niv = E("rect", { class: "reg f-c" }, m.eau);
    m.plq = E("rect", { class: "s-ink", width: 8, height: 78 }, m.eau);
    m.mur = E("path", { class: "k-ink nofill", "stroke-width": 3 }, m.g);
    m.rail = L(m.g, "k-ink", 3, 0, 0, 0, 0);
    m.axe = E("g", {}, m.g);
    m.ax = fleche(m.axe, "dim", 2.5);
    m.axx = lab(m.axe, 0, 0, "*x* (cm)", "nw-s s-c", "start");
    m.tick = []; m.tl = [];
    for (let c = -6; c <= 6; c += 2) { m.tick.push(L(m.axe, "k-dim", 2.5, 0, 0, 0, 0)); m.tl.push(lab(m.axe, 0, 0, c ? String(c).replace("-", "−") : "O", c ? "nw-s s-c" : "nw-l s-ink", "middle")); }
    m.o = L(m.g, "k-dim", 2, 0, 0, 0, 0, { "stroke-dasharray": "3 9" });
    m.sp = E("path", { class: "k-ink nofill", "stroke-width": 3, "stroke-linejoin": "round" }, m.g);
    m.n = lab(m.g, 0, 0, "", "nw-l s-ink", "middle");
    // le solide
    m.bl = E("g", {}, m.g);
    m.rc = E("rect", { class: "s-bg k-ink", "stroke-width": 3.5, rx: 3 }, m.bl);
    m.pt = E("circle", { r: 4.5, class: "s-ink" }, m.bl);
    m.G = lab(m.bl, 12, 10, "G", "nw-s s-ink", "start");
    // l'astronaute sur son siège, face à droite
    m.as = E("g", {}, m.g);
    E("path", { d: "M-46 34V-64M-46 34H40M-50 48H50", class: "k-ink nofill", "stroke-width": 6, "stroke-linecap": "round" }, m.as);
    E("path", { d: "M-24 -36L-20 18H30L34 44", class: "k-ink nofill", "stroke-width": 20, "stroke-linecap": "round", "stroke-linejoin": "round" }, m.as);
    E("path", { d: "M-22 -28L8 -6L34 -10", class: "k-ink nofill", "stroke-width": 11, "stroke-linecap": "round", "stroke-linejoin": "round" }, m.as);
    E("circle", { cx: -20, cy: -72, r: 21, class: "s-bg k-ink", "stroke-width": 5 }, m.as);
    E("path", { d: "M-14 -80A12 12 0 0 1 -2 -66", class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, m.as);
    // les flèches
    const dbl = (a) => ({ i: fleche(m.g, "ink", 6), a: fleche(m.g, "a", 6.5), li: lab(m.g, 0, 0, a, "nw-g s-ink", "middle"), la: lab(m.g, 0, 0, a, "nw-g s-a", "middle") });
    m.Fh = E("rect", { class: "s-bg", height: 22 }, m.g);                        // F⃗ se détache du ressort qu'elle longe
    m.F = dbl("*F⃗*");
    m.v = fleche(m.g, "ink", 5); m.vl = lab(m.g, 0, 0, "*v⃗*", "nw-g s-ink", "middle");
    m.P = fleche(m.g, "ink", 6); m.Pl = lab(m.g, 0, 0, "*P⃗*", "nw-g s-ink", "start");
    m.R = fleche(m.g, "ink", 6); m.Rl = lab(m.g, 0, 0, "*R⃗*", "nw-g s-ink", "start");
    return m;
  }

  function poser(m, y, x, w, h, p, o) {
    const cx = OX + x * PX, sol = y + h / 2, hm = Math.max(62, h / 2 + 26), av = p.siege > 0.5 ? 58 : w / 2;
    m.mur.setAttribute("d", `M${MUR} ${y - hm}V${sol}` + [0, 1, 2, 3, 4].map((i) => `M${MUR} ${(y - hm + 10 + (i * (hm + h / 2 - 10)) / 4.4).toFixed(1)}l-16 14`).join(""));
    setL(m.rail, MUR, sol, 940, sol);
    const ya = sol + (p.eau > 0.01 ? 118 * p.eau : 0) + 24;
    m.ax.set(250, ya, 884, ya); setT(m.axx, 896, ya + 9);
    m.tick.forEach((t, i) => { const X = OX + (i * 2 - 6) * PX; setL(t, X, ya - 7, X, ya + 7); setT(m.tl[i], X, ya + 40); });
    const vA = o.axe * (1 - ou(p.P));                                // les flèches verticales passent sur les graduations
    m.axe.style.opacity = vA;
    setL(m.o, OX, y - hm, OX, ya); m.o.style.opacity = vA;
    m.sp.setAttribute("d", ressort(MUR, cx - av, y, p.siege > 0.5 ? 22 : (18 * h) / 66)); m.sp.setAttribute("stroke-width", (3 + 3.2 * o.r).toFixed(1));
    setFx(m.n, o.n); setT(m.n, 210, y - 50);
    m.bl.setAttribute("transform", `translate(${cx.toFixed(1)} ${y})`); m.bl.style.opacity = p.siege > 0.5 ? 0 : 1;
    m.rc.setAttribute("x", -w / 2); m.rc.setAttribute("width", w); m.rc.setAttribute("height", h); m.rc.setAttribute("y", -h / 2);
    m.as.setAttribute("transform", `translate(${cx.toFixed(1)} ${(sol - 50).toFixed(1)})`); m.as.style.opacity = p.siege > 0.5 ? 1 : 0;
    // le bassin
    m.eau.style.opacity = ou(p.eau);
    m.bas.setAttribute("d", `M250 ${sol + 12}V${sol + 108}H880V${sol + 12}`);
    m.niv.setAttribute("x", 252); m.niv.setAttribute("width", 626); m.niv.setAttribute("y", sol + 30); m.niv.setAttribute("height", 77);
    m.plq.setAttribute("x", (cx - 4).toFixed(1)); m.plq.setAttribute("y", sol);
    // les forces : F⃗ s'applique au point d'attache ; sa longueur suit l'écart
    const lF = -x * (p.dispo === "un" ? 40 : 28) * ou(p.F), xa = cx - av, a = p.Fa > 0.5, vF = Math.abs(lF) > 8 ? ou(p.F) : 0;
    m.Fh.setAttribute("x", (xa + lF * 1.04).toFixed(1)); m.Fh.setAttribute("y", y - 11); m.Fh.setAttribute("width", Math.max(0, -lF * 1.04 - 3).toFixed(1)); m.Fh.style.opacity = vF && lF < 0 ? 1 : 0;
    for (const [f, t, on] of [[m.F.i, m.F.li, !a], [m.F.a, m.F.la, a]]) {
      f.set(xa, y, xa + lF, y); f.g.style.opacity = on ? vF : 0;
      setT(t, xa + lF * 0.6, y - h / 2 - 6); t.style.opacity = on && Math.abs(lF) > 30 ? vF : 0;
    }
    const lv = o.v * 4.2 * ou(p.v);
    m.v.set(cx, y - h / 2 - 22, cx + lv, y - h / 2 - 22); m.v.g.style.opacity = ou(p.v);
    setT(m.vl, cx + lv * 0.5, y - h / 2 - 40); m.vl.style.opacity = Math.abs(lv) > 24 ? ou(p.v) : 0;
    m.P.set(cx, y, cx, y + 118 * ou(p.P)); m.P.g.style.opacity = ou(p.P); setT(m.Pl, cx + 16, y + 112); m.Pl.style.opacity = p.P > 0.5 ? ou(p.P) : 0;
    m.R.set(cx, sol, cx, sol - 118 * ou(p.R)); m.R.g.style.opacity = ou(p.R); setT(m.Rl, cx + 16, sol - 104); m.Rl.style.opacity = p.R > 0.5 ? ou(p.R) : 0;
    m.G.style.opacity = p.P > 0.01 || p.R > 0.01 ? 0 : 1;
  }

  /** un cadre de courbe : quadrillage, axes, nombres, tracé, point courant */
  function cadre(g, nom) {
    const c = { g: E("g", {}, g) };
    c.gr = E("path", { class: "k-dim nofill", "stroke-width": 1.2, opacity: 0.4 }, c.g);
    c.ax = E("path", { class: "k-ink nofill", "stroke-width": 2.5 }, c.g);
    c.tx = E("g", {}, c.g);
    c.nom = lab(c.g, GX0 + 12, 0, nom, "nw-l s-ink", "start");
    c.t = lab(c.g, GX1 + 14, 0, "*t* (s)", "nw-s s-c", "start");
    c.tr = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, c.g);
    c.pt = E("circle", { r: 9, class: "s-a" }, c.g);
    return c;
  }
  function poserCadre(c, p, y0, y1, fn, ym, pas, yp, t, plein) {
    const X = (u) => GX0 + ((GX1 - GX0) * u) / p.tmax, yc = (y0 + y1) / 2, Y = (v) => yc - ((y1 - y0) / 2) * (v / ym);
    let d = "";
    const dt = p.tmax > 3 ? 0.5 : 0.25;
    for (let u = dt; u <= p.tmax + 1e-6; u += dt) d += `M${X(u).toFixed(1)} ${y0}V${y1}`;
    for (let v = -Math.floor(ym / pas) * pas; v <= ym + 1e-6; v += pas) if (Math.abs(v) > 1e-6) d += `M${GX0} ${Y(v).toFixed(1)}H${GX1}`;
    c.gr.setAttribute("d", d);
    c.ax.setAttribute("d", `M${GX0} ${y0 - 14}V${y1}M${GX0} ${yc}H${GX1 + 12}`);
    const cle = [p.tmax, y0.toFixed(0), y1.toFixed(0), ym, yp].join("|");
    if (c.cle !== cle) {
      c.cle = cle; c.tx.textContent = "";
      const n = p.tmax > 3 ? 1 : 0.5;
      for (let u = n; u <= p.tmax - 0.01; u += n) lab(c.tx, X(u), yc + 32, fr(u, n < 1 ? 1 : 0), "nw-s s-c", "middle");
      if (yp > 0) for (let v = -Math.floor(ym / yp) * yp; v <= ym + 1e-6; v += yp) lab(c.tx, GX0 - 12, Y(v) + 9, Math.abs(v) < 1e-6 ? "0" : fr(v, yp % 1 ? 1 : 0), "nw-s s-c", "end");
    }
    setT(c.nom, GX0 + 12, y0 - 6); setT(c.t, GX1 - 24, yc - 14);
    const fin = plein ? p.tmax : clamp(t, 0, p.tmax), n = Math.max(2, Math.round((fin / p.tmax) * 260));
    let s = "";
    for (let i = 0; i <= n; i++) { const u = (fin * i) / n; s += `${i ? "L" : "M"}${X(u).toFixed(1)} ${Y(fn(u)).toFixed(1)}`; }
    c.tr.setAttribute("d", s);
    const tc = clamp(t, 0, p.tmax); setC(c.pt, X(tc), Y(fn(tc)));
    return { X, Y };
  }

  return {
    p: { dispo: "un", av: 0, tps: "0", X: 3, T: 1, phi: 0, tau: 0, Xb: 3, Tb: 1, n1: "", n2: "", r1: 0, r2: 0, g1: 1, g2: 1, siege: 0, F: 0, Fa: 0, v: 0, P: 0, R: 0, eau: 0, chrono: 0, axe: 1, gx: 0, plein: 0, q2: "v", c2: 0, tmax: 2, ym: 7, yp: 2, ab: 0, per: 0, cr: 0 },
    build(g, s) {
      const r = (s.rs = {});
      r.m2 = monter(g); r.m1 = monter(g);
      r.cx = cadre(g, "*x* (cm)"); r.cv = cadre(g, "*v*_{x} (m·s^{−1})"); r.ca = cadre(g, "*a*_{x} (m·s^{−2})");
      r.ch = lab(g, 930, 122, "", "nw-g s-ink", "end");
      r.A = E("g", {}, g); r.B = E("g", {}, g);
      for (const [k, G] of [["A", r.A], ["B", r.B]]) { E("circle", { r: 8, class: "s-ink" }, G); lab(G, 14, -12, k, "nw-g s-ink", "start"); }
      r.per = E("g", {}, g); r.pf = fleche(r.per, "a", 4); r.pg = fleche(r.per, "a", 4); r.pl = lab(r.per, 0, 0, "*T*_{0}", "nw-g s-a", "middle");
      r.cr = E("g", {}, g); r.cf = fleche(r.cr, "a", 4); r.cg = fleche(r.cr, "a", 4); r.cl = lab(r.cr, 0, 0, "*X*_{m}", "nw-g s-a", "start");
    },
    render(s) {
      const p = s.p, r = s.rs, t = duree(p), [y1, y2] = RANG[p.dispo] || RANG.un;
      const o1 = { X: p.X, T: p.T, phi: p.phi, tau: p.tau }, o2 = { X: p.Xb, T: p.Tb };
      const eau = p.dispo === "eau", petit = p.dispo === "courbe" || eau ? 0.86 : p.dispo === "un" ? 1.5 : 1;
      const taille = (k) => [96 * petit * k, 66 * petit * (1 + (k - 1) * 0.6)];
      const h1 = taille(p.g1), h2 = taille(p.g2);
      poser(r.m1, y1, pos(o1, t), h1[0], h1[1], p, { axe: p.axe, r: p.r1, n: p.n1, v: vit(o1, t) });
      r.m2.g.style.display = p.dispo === "deux" ? "" : "none";
      if (p.dispo === "deux") poser(r.m2, y2, pos(o2, t), h2[0], h2[1], p, { axe: p.axe, r: p.r2, n: p.n2, v: vit(o2, t) });
      setFx(r.ch, `*t* = ${fr(t, 2)} s`); r.ch.style.opacity = ou(p.chrono);
      // les courbes
      const o = ou(p.gx), c2 = ou(p.c2), y0 = eau ? 440 : 318, yb = 660 - 202 * c2;
      r.cx.g.style.opacity = o; r.cx.g.style.display = o > 0 ? "" : "none";
      const estV = p.q2 !== "a";
      r.cv.g.style.display = o * c2 > 0 && estV ? "" : "none"; r.ca.g.style.display = o * c2 > 0 && !estV ? "" : "none";
      r.A.style.opacity = r.B.style.opacity = o * ou(p.ab); r.per.style.opacity = o * ou(p.per); r.cr.style.opacity = o * ou(p.cr);
      if (o > 0) {
        const q = poserCadre(r.cx, p, y0, yb, (u) => pos(o1, u), p.ym, 1, c2 > 0.5 ? Math.max(4, p.yp) : p.yp, t, p.plein);
        const w = (2 * Math.PI) / p.T;
        if (c2 > 0) {
          const c = estV ? r.cv : r.ca; c.g.style.opacity = o * ou(c2 * 2 - 1);
          const am = (estV ? w : w * w) * (p.X / 100), pas = estV ? 0.1 : 1, ym = Math.max(pas * 2, Math.ceil((am * 1.08) / pas) * pas);
          poserCadre(c, p, 520, 690, estV ? (u) => vit(o1, u) / 100 : (u) => acc(o1, u) / 100, ym, pas, estV ? 0.2 : 2, t, p.plein);
        }
        const tA = p.T, tB = 1.25 * p.T;
        r.A.setAttribute("transform", `translate(${q.X(tA).toFixed(1)} ${q.Y(pos(o1, tA)).toFixed(1)})`);
        r.B.setAttribute("transform", `translate(${q.X(tB).toFixed(1)} ${q.Y(pos(o1, tB)).toFixed(1)})`);
        // une période : du premier passage par O en montant au suivant
        const u0 = 0.75 * p.T, u1 = Math.min(p.tmax, 1.75 * p.T), yy = q.Y(0) - 26, um = (u0 + u1) / 2;
        r.pf.set(q.X(um), yy, q.X(u0), yy); r.pg.set(q.X(um), yy, q.X(u1), yy); setT(r.pl, q.X(um), yy - 16);
        const xc = q.X(p.T); r.cf.set(xc, q.Y(p.X / 2), xc, q.Y(0)); r.cg.set(xc, q.Y(p.X / 2), xc, q.Y(p.X)); setT(r.cl, xc + 16, q.Y(p.X / 2) + 10);
      }
    },
  };
}

export function scenesA(ctx, O) {
  const { E, show, scene } = ctx;
  const D = outilsDessin(ctx);
  const J = { ressort: jeuRessort(ctx, O, D) };
  const p = { jeu: "ressort", tit: "", sub: "" };
  Object.values(J).forEach((j) => Object.assign(p, j.p));
  scene("mobile", {
    p,
    build(g) {
      this.ti = O.titre(g, "", "");
      this.G = {};
      Object.keys(J).forEach((k) => { this.G[k] = E("g", {}, g); J[k].build(this.G[k], this); });
    },
    render() {
      const j = this.p.jeu;
      Object.keys(J).forEach((k) => show(this.G[k], k === j ? 1 : 0));
      if (J[j]) J[j].render(this);
      this.ti.set(this.p.tit, this.p.sub);
    },
  });
}
