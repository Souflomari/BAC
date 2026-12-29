/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le ressort vertical ou incliné », première partie : la scène `mobile`, avec deux jeux.
 *
 *   pente   le ressort et le solide des leçons précédentes, sur une pente quelconque.
 *           dispo  "un" : un montage, grand · "trois" : à plat, sur une pente, à la verticale, côte à côte
 *           al     la pente en degrés (90 : vertical)       bas  1 : le ressort est fixé en bas de la pente
 *           tige   1 : le solide coulisse sur une tige (l'angle est alors marqué depuis la verticale)
 *           z      l'écart en cm, compté vers le bas ; ou av, tps : il oscille avec l'amplitude Z
 *           dl     l'allongement à l'équilibre, en cm (positif : étiré)
 *           axe    l'axe et l'origine O            vide  le repère « à vide »         eq  la cote Δℓ₀       ec  la cote de l'écart
 *           P T R  les flèches des forces (0 → 1) ; S leur somme, en accent           Px  la part du poids le long de la pente
 *           cache  1 : un carton cache le ressort   ang  l'angle α
 *           mg k   le poids (N) et la raideur (N/m) du montage dessiné : ils règlent la longueur des flèches
 *   saut    le saut à l'élastique (SM 2025 N) : d l'allongement de la corde, en mètres ; cote (0 → 1) les longueurs, 2 : sans d
 */
import { fr, rad, K, M, G, DL, DLP, T0, ZM, S25 } from "./ressort-incline-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesA(ctx, O) {
  const { E, clamp, scene } = ctx;
  const { lab, setFx } = O;
  const { L, setL, setC, setT, fleche, ou } = outilsDessin(ctx);

  /** la durée écoulée : l'inverse de l'adoucissement du lecteur commun (comme dans le jeu `ressort`) */
  const inv = (k) => (k < 0.5 ? Math.cbrt(k / 4) : 1 - Math.cbrt(2 * (1 - k)) / 2);
  const duree = (p) => {
    const T = String(p.tps).split(";").map(Number), n = T.length - 1;
    if (n < 1) return T[0] || 0;
    const a = clamp(p.av, 0, n), i = Math.min(n - 1, Math.floor(a));
    return T[i] + (T[i + 1] - T[i]) * inv(clamp(a - i, 0, 1));
  };

  /** le ressort, le long d'un axe local : des boucles régulières de 0 à l, un bout droit de chaque côté */
  function boucles(l, r, b = 14, N = 11) {
    const pas = (l - 2 * b) / N;
    let d = `M0 0H${b}`;
    for (let i = 0; i < N; i++) {
      const x = b + i * pas;
      d += `C${(x + pas * 0.9).toFixed(1)} ${(-r * 1.6).toFixed(1)} ${(x + pas * 1.3).toFixed(1)} ${(-r * 0.4).toFixed(1)} ${(x + pas * 0.62).toFixed(1)} ${(r * 0.9).toFixed(1)}S${(x + pas * 0.55).toFixed(1)} 0 ${(x + pas).toFixed(1)} 0`;
    }
    return d + `H${l.toFixed(1)}`;
  }

  function monter(g) {
    const m = { g: E("g", {}, g) };
    m.sol = E("path", { class: "k-ink nofill", "stroke-width": 3 }, m.g);
    m.hor = L(m.g, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "8 8" });
    m.arc = E("path", { class: "k-ink nofill", "stroke-width": 2.5 }, m.g); m.la = lab(m.g, 0, 0, "*α*", "nw-l s-ink", "middle");
    m.r = E("g", {}, m.g);                                           // le repère local : x le long du ressort, y vers la pente
    m.mur = E("path", { class: "k-ink nofill", "stroke-width": 3 }, m.r);
    m.sp = E("path", { class: "k-ink nofill", "stroke-width": 3, "stroke-linejoin": "round" }, m.r);
    m.rc = E("rect", { class: "s-bg k-ink", "stroke-width": 3.5, rx: 3 }, m.r);
    m.pt = E("circle", { r: 4.5, class: "s-ink" }, m.r);
    m.ca = E("rect", { class: "s-bg k-ink", "stroke-width": 2.5, "stroke-dasharray": "10 8", rx: 4 }, m.r);
    m.cq = lab(m.g, 0, 0, "?", "nw-t s-ink", "middle");
    m.G = lab(m.g, 0, 0, "G", "nw-s s-ink", "start");
    // les repères : à vide, à l'équilibre, l'axe
    m.v = L(m.g, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "3 8" }); m.lv = lab(m.g, 0, 0, "à vide", "nw-s s-c", "start");
    m.o = L(m.g, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "3 8" });
    m.c1 = fleche(m.g, "ink", 3); m.c2 = fleche(m.g, "ink", 3); m.lc = lab(m.g, 0, 0, "Δ*ℓ*_{0}", "nw-g s-ink", "start");
    m.e1 = fleche(m.g, "a", 4); m.le = lab(m.g, 0, 0, "*z*", "nw-g s-a", "start");
    m.ax = fleche(m.g, "dim", 3); m.lx = lab(m.g, 0, 0, "*z*", "nw-l s-ink", "start"); m.lo = lab(m.g, 0, 0, "O", "nw-l s-ink", "end"); m.po = E("circle", { r: 5, class: "s-dim" }, m.g);
    // les forces
    const f = (c, n, cl) => ({ f: fleche(m.g, c, c === "a" ? 7 : 6), t: lab(m.g, 0, 0, n, `nw-g ${cl}`, "start") });
    m.P = f("ink", "*P⃗*", "s-ink"); m.T = f("ink", "*F⃗*", "s-ink"); m.R = f("ink", "*R⃗*", "s-ink"); m.X = f("dim", "*P*_{x}", "s-ink"); m.S = f("a", "somme", "s-a");
    return m;
  }

  /**
   * o : { x, y } l'attache ; al ; bas ; pc (unités par cm) ; l0 (longueur à vide dessinée) ; b, h (le solide) ; z ; dl ; r (rayon des boucles) ;
   *     uN (unités par newton) ; long (la longueur de pente dessinée) ; et les drapeaux 0 → 1
   */
  function poser(m, o) {
    const a = rad(o.al), bas = o.bas > 0.5;
    const d = [-Math.cos(a), Math.sin(a)], u = bas ? [-d[0], -d[1]] : d;          // d : vers le bas de la pente ; u : de l'attache vers le solide
    const n = [-Math.sin(a), -Math.cos(a)];                                        // à l'écart de la pente (en haut à gauche)
    const s = o.dl + (bas ? 0 : o.z), l = o.l0 + (bas ? (o.dl - o.z) : s) * o.pc;  // la longueur du ressort
    const at = (k, q = 0) => [o.x + u[0] * k + n[0] * q, o.y + u[1] * k + n[1] * q];
    const eq = o.l0 + o.dl * o.pc + o.b / 2, g = at(l + o.b / 2), ang = (Math.atan2(u[1], u[0]) * 180) / Math.PI;
    m.r.setAttribute("transform", `translate(${o.x.toFixed(1)} ${o.y.toFixed(1)}) rotate(${ang.toFixed(2)})`);
    const hm = o.h / 2 + 14, vert = o.al > 89;
    const cote = bas ? 1 : -1;                                                     // de quel côté de l'axe local est la pente
    m.mur.setAttribute("d", `M0 ${-hm}V${hm}` + [0, 1, 2, 3].map((i) => `M0 ${(-hm + 6 + (i * (2 * hm - 6)) / 3.6).toFixed(1)}l-13 11`).join(""));
    m.sp.setAttribute("d", boucles(l, o.r)); m.sp.style.opacity = 1 - 0.5 * ou(o.T);
    m.rc.setAttribute("x", l); m.rc.setAttribute("width", o.b); m.rc.setAttribute("y", -o.h / 2); m.rc.setAttribute("height", o.h);
    m.pt.setAttribute("cx", l + o.b / 2);
    m.ca.setAttribute("x", 0); m.ca.setAttribute("y", -o.h / 2 - 2); m.ca.setAttribute("width", Math.max(10, l)); m.ca.setAttribute("height", o.h);
    m.ca.style.opacity = o.cache > 0.5 ? 1 : 0; const mc = at(l / 2); setT(m.cq, mc[0], mc[1] + 10); m.cq.style.opacity = o.cache > 0.5 ? 1 : 0;
    // la pente (ou la tige) et l'angle
    const tige = o.tige > 0.5, q = tige ? 0 : -o.h / 2, p0 = at(0, q), p1 = at(o.long, q);
    const pb = d[1] * p0[1] > d[1] * p1[1] ? p0 : p1, ph = pb === p0 ? p1 : p0;   // le bas et le haut de la pente
    m.sol.setAttribute("d", vert ? "" : `M${p0[0].toFixed(1)} ${p0[1].toFixed(1)}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}`);
    m.sol.style.opacity = vert ? 0 : 1;
    const vA = ou(o.ang) * (vert || o.al < 1 ? 0 : 1), R = 74;
    if (tige) {                                                                     // depuis la verticale, au point d'attache
      setL(m.hor, p0[0], p0[1], p0[0], p0[1] + 170);
      m.arc.setAttribute("d", `M${p0[0].toFixed(1)} ${(p0[1] + R).toFixed(1)}A${R} ${R} 0 0 1 ${(p0[0] + d[0] * R).toFixed(1)} ${(p0[1] + d[1] * R).toFixed(1)}`);
      const b = (Math.PI / 2 - a) / 2; setT(m.la, p0[0] - Math.sin(b) * (R + 26), p0[1] + Math.cos(b) * (R + 26) + 8);
    } else {
      setL(m.hor, pb[0], pb[1], pb[0] + 230, pb[1]);
      const S = 120; m.arc.setAttribute("d", `M${(pb[0] + S).toFixed(1)} ${pb[1].toFixed(1)}A${S} ${S} 0 0 0 ${(pb[0] - d[0] * S).toFixed(1)} ${(pb[1] - d[1] * S).toFixed(1)}`);
      setT(m.la, pb[0] + Math.cos(a / 2) * (S + 26), pb[1] - Math.sin(a / 2) * (S + 26) + 10);
    }
    for (const e of [m.hor, m.arc, m.la]) e.style.opacity = vA;
    // les repères, du côté libre du solide
    const w0 = o.h / 2 + 8, w1 = o.h / 2 + 118, side = vert ? 1 : 1;
    const N = vert ? [1, 0] : n, V = (k, q2) => { const c = at(k); return [c[0] + N[0] * q2 * side, c[1] + N[1] * q2 * side]; };
    const kv = o.l0 + o.b / 2;                                                      // G, quand le ressort est à vide
    const v0 = V(kv, w0), v1 = V(kv, w1), e0 = V(eq, w0), e1 = V(eq, w1);
    setL(m.v, ...v0, ...v1); m.v.style.opacity = ou(o.vide); setT(m.lv, v1[0] + (vert ? 12 : -8), v1[1] + (vert ? 9 : -10)); m.lv.setAttribute("text-anchor", vert ? "start" : "middle"); m.lv.style.opacity = ou(o.vide);
    setL(m.o, ...e0, ...e1); m.o.style.opacity = Math.max(ou(o.axe), ou(o.eq));
    const cq = o.h / 2 + 74, cA = V(kv, cq), cB = V(eq, cq), cM = [(cA[0] + cB[0]) / 2, (cA[1] + cB[1]) / 2];
    m.c1.set(...cM, ...cA); m.c2.set(...cM, ...cB); m.c1.g.style.opacity = m.c2.g.style.opacity = m.lc.style.opacity = ou(o.eq);
    const court = vert && Math.abs(cA[1] - cB[1]) < 60; setT(m.lc, cM[0] + (vert ? 14 : -26), court ? Math.max(cA[1], cB[1]) + 40 : cM[1] + (vert ? 11 : -20)); m.lc.setAttribute("text-anchor", vert ? "start" : "middle");
    // l'axe : à gauche à la verticale, au-dessus de la pente sinon
    const qa = vert ? -(o.h / 2 + 84) : w1 + 14, A = (k) => (vert ? V(k, qa) : V(k, qa)), sg = bas ? -1 : 1;
    const a0 = A(eq - sg * (vert ? 5.2 : 3.2) * o.pc), a1 = A(eq + sg * 6.4 * o.pc), oo = A(eq);
    m.ax.set(...a0, ...a1); setC(m.po, ...oo); setFx(m.lx, vert ? "*z*" : "*x*");
    if (vert) { setT(m.lx, a1[0] - 16, a1[1] + 4); m.lx.setAttribute("text-anchor", "end"); setT(m.lo, oo[0] - 16, oo[1] + 10); m.lo.setAttribute("text-anchor", "end"); setL(m.o, oo[0], oo[1], ...e1); }
    else { setT(m.lx, a1[0] - 14, a1[1] + 24); m.lx.setAttribute("text-anchor", "end"); setT(m.lo, oo[0] - 6, oo[1] - 16); m.lo.setAttribute("text-anchor", "middle"); if (o.axe > 0.01) setL(m.o, ...e0, ...oo); }
    for (const e of [m.ax.g, m.lx, m.po, m.lo]) e.style.opacity = ou(o.axe);
    // la cote de l'écart, sur l'axe
    const zz = A(eq + sg * o.z * o.pc); m.e1.set(...oo, ...zz); setFx(m.le, vert ? "*z*" : "*x*");
    setT(m.le, (oo[0] + zz[0]) / 2 + (vert ? 14 : 16), (oo[1] + zz[1]) / 2 + (vert ? 11 : 34)); m.e1.g.style.opacity = m.le.style.opacity = ou(o.ec) * (Math.abs(o.z) * o.pc > 14 ? 1 : 0);
    // les forces, en G
    const FP = o.mg, FT = (o.k * (o.dl + (bas ? -o.z : o.z))) / 100;                 // T > 0 : le ressort tire vers son attache
    const pose = (F, vx, vy, k, dx, dy, min = 24) => { const X = vx * k * o.uN, Y = vy * k * o.uN; F.f.set(g[0], g[1], g[0] + X, g[1] + Y); F.f.g.style.opacity = k > 0.01 ? 1 : 0; setT(F.t, g[0] + X + dx, g[1] + Y + dy); F.t.style.opacity = Math.hypot(X, Y) > min ? ou(k * 2 - 1) : 0; };
    pose(m.P, 0, FP, ou(o.P), 14, 2);
    pose(m.T, -u[0] * FT, -u[1] * FT, ou(o.T), vert ? 32 : (FT < 0 ? 4 : -32), vert ? 20 : (FT < 0 ? 0 : -34));
    pose(m.R, n[0] * FP * Math.cos(a), n[1] * FP * Math.cos(a), ou(o.R), o.tige > 0.5 ? 12 : -44, 6);
    pose(m.X, d[0] * FP * Math.sin(a), d[1] * FP * Math.sin(a), ou(o.Px), -34, -14);
    // la somme, à côté du solide, à la même échelle : sa longueur suit l'écart
    const so = FP * Math.sin(a) - (bas ? -FT : FT), S0 = vert ? [g[0] + o.h / 2 + 46, g[1]] : at(l + o.b / 2, o.h / 2 + 40), k = so * o.uN * 2 * ou(o.S);
    m.S.f.set(...S0, S0[0] + d[0] * k, S0[1] + d[1] * k); m.S.f.g.style.opacity = ou(o.S); setT(m.S.t, S0[0] + 18, S0[1] + (d[1] * k) / 2 + 10); m.S.t.style.opacity = Math.abs(k) > 10 ? ou(o.S) : 0;
    m.G.setAttribute("text-anchor", vert ? "start" : "middle"); setT(m.G, g[0] + (vert ? 10 : n[0] * 24), g[1] + (vert ? -8 : n[1] * 24 + 9)); m.G.style.opacity = o.P > 0.01 || o.T > 0.01 || o.Px > 0.01 || o.muet ? 0 : 1;
  }

  const UN = { l0: 104, b: 66, h: 84, r: 19, pc: 20, uN: 66 };
  const J = {
    pente: {
      build(g, s) {
        const r = (s.pe = {});
        r.un = monter(g); r.t = E("g", {}, g); r.tr = [0, 1, 2].map(() => monter(r.t));
        [["à plat", 170], ["sur une pente", 500], ["à la verticale", 830]].forEach(([n, x]) => lab(r.t, x, 575, n, "nw-l s-ink", "middle"));
        r.ch = lab(g, 940, 122, "", "nw-g s-ink", "end");
      },
      render(s) {
        const p = s.p, r = s.pe, t = duree(p), trois = p.dispo === "trois";
        const z = p.osc > 0.5 ? p.Z * Math.cos((2 * Math.PI * Math.max(0, t)) / T0) : p.z;
        r.t.style.display = trois ? "" : "none"; r.un.g.style.display = trois ? "none" : "";
        setFx(r.ch, `*t* = ${fr(t, 2)} s`); r.ch.style.opacity = ou(p.chrono);
        if (trois) {
          const c = { l0: 112, b: 46, h: 54, r: 12, pc: 13, uN: 40, z, axe: 0, vide: 0, eq: 0, ec: 0, P: 0, T: 0, R: 0, Px: 0, S: 0, cache: 0, ang: 0, tige: 0, bas: 0, muet: 1, mg: M * G, k: K };
          // chaque ressort est attaché à droite (à plat, sur la pente) ou en haut ; les trois sont écartés pareil
          poser(r.tr[0], { ...c, al: 0, x: 300, y: 330, dl: 0, long: 270 });
          poser(r.tr[1], { ...c, al: 30, x: 630, y: 226, dl: DLP, long: 300 });
          poser(r.tr[2], { ...c, al: 90, x: 830, y: 150, dl: DL, long: 0 });
          return;
        }
        const v = p.al > 89, bas = p.bas > 0.5;
        const pos = v ? { x: 500, y: 132, long: 0 } : p.tige > 0.5 ? { x: 820, y: 210, long: 640 } : bas ? { x: 190, y: 560, long: 640 } : { x: 790, y: 214, long: 700 };
        poser(r.un, { ...UN, ...(v ? {} : { l0: bas ? 330 : 190, pc: bas ? 24 : 26, uN: 84 }), ...pos, al: p.al, bas: p.bas, tige: p.tige, z, dl: p.dl, axe: p.axe, vide: p.vide, eq: p.eq, ec: p.ec, P: p.P, T: p.T, R: p.R, Px: p.Px, S: p.S, cache: p.cache, ang: p.ang, mg: p.mg, k: p.k });
      },
    },

    /* SM 2025 N, figure 3 : le pont, la corde, la personne tête en bas, le sol. Les longueurs sont à l'échelle, sauf la personne, agrandie. */
    saut: {
      build(g, s) {
        const r = (s.sa = {}); r.Y = (m) => 166 + 4.9 * m; r.sol = r.Y(S25.h - S25.L) + 49;   // la personne est dessinée haute de 49 : sa tête touche le sol pour le vrai d
        const X = 430;
        E("path", { d: `M250 166H610M250 130H610` + [0, 1, 2, 3, 4, 5, 6].map((i) => `M${256 + i * 58} 130V166`).join(""), class: "k-ink nofill", "stroke-width": 4 }, g);
        E("path", { d: `M120 ${r.sol}H880` + Array.from({ length: 18 }, (_, i) => `M${136 + i * 42} ${r.sol}l-14 14`).join(""), class: "k-ink nofill", "stroke-width": 3.5 }, g);
        lab(g, 872, r.sol - 14, "sol", "nw-l s-ink", "end");
        r.sp = E("path", { class: "k-ink nofill", "stroke-width": 3, "stroke-linejoin": "round" }, g);
        r.h = E("g", {}, g);                                         // les pieds en haut, attachés à la corde
        E("path", { d: "M0 0V30M-9 0L0 22L9 0M0 24L-20 44M0 24L20 44", class: "k-ink nofill", "stroke-width": 6, "stroke-linecap": "round" }, r.h); E("circle", { cx: 0, cy: 40, r: 9, class: "s-ink" }, r.h);
        r.gp = E("circle", { r: 5, class: "s-a" }, r.h); r.gp.setAttribute("cy", 18); lab(r.h, 26, 24, "G", "nw-s s-ink", "start");
        r.v = L(g, "k-dim", 2.5, 300, r.Y(S25.l0), 700, r.Y(S25.l0), { "stroke-dasharray": "4 8" });
        const cote = (x, a, b, n, cl) => { const f = fleche(g, cl, 3.5), h = fleche(g, cl, 3.5), t = lab(g, x + 16, 0, n, `nw-g ${cl === "a" ? "s-a" : "s-ink"}`, "start"); return { set(a, b, o) { const m = (a + b) / 2; f.set(x, m, x, a); h.set(x, m, x, b); setT(t, x + 16, m + 11); f.g.style.opacity = h.g.style.opacity = t.style.opacity = o; } }; };
        r.c0 = cote(620, 0, 0, "ℓ_{0} = 60 m", "ink"); r.cd = cote(620, 0, 0, "*d*", "a"); r.ch = cote(210, 0, 0, "h", "ink"); r.X = X;
        const o0 = r.Y(S25.l0); r.ax = E("g", {}, g);                // l'origine de l'axe : le bout de la corde à vide
        fleche(r.ax, "dim", 3).set(780, o0, 780, o0 + 200); E("circle", { cx: 780, cy: o0, r: 5, class: "s-dim" }, r.ax); L(r.ax, "k-dim", 2.5, 700, o0, 780, o0, { "stroke-dasharray": "4 8" });
        lab(r.ax, 796, o0 + 8, "O", "nw-l s-ink", "start"); lab(r.ax, 796, o0 + 204, "*z*", "nw-l s-ink", "start");
        r.vz = L(r.ax, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "4 8" }); r.fz = fleche(r.ax, "a", 4); r.lz = lab(r.ax, 0, 0, "*z*", "nw-g s-a", "start");
      },
      render(s) {
        const p = s.p, r = s.sa, l = S25.l0 + p.d, y = r.Y(l);
        r.sp.setAttribute("d", boucles(y - 166, 13, 8, 15)); r.sp.setAttribute("transform", `translate(${r.X} 166) rotate(90)`);
        r.h.setAttribute("transform", `translate(${r.X} ${y.toFixed(1)})`);
        const o = ou(p.cote); r.v.style.opacity = o; r.c0.set(166, r.Y(S25.l0), o); r.ch.set(166, r.sol, o); r.cd.set(r.Y(S25.l0), y, p.d > 6 && p.cote < 1.5 ? o : 0);
        r.ax.style.opacity = p.cote > 1.5 ? 1 : 0; const yG = y + 18, o0 = r.Y(S25.l0); setL(r.vz, r.X + 70, yG, 780, yG); r.fz.set(780, o0, 780, yG); setT(r.lz, 796, (o0 + yG) / 2 + 12);
      },
    },
  };

  scene("mobile", {
    p: { jeu: "pente", tit: "", sub: "", dispo: "un", al: 90, bas: 0, tige: 0, z: 0, osc: 0, Z: ZM, av: 0, tps: "0", dl: DL, axe: 0, vide: 0, eq: 0, ec: 0, P: 0, T: 0, R: 0, Px: 0, S: 0, cache: 0, ang: 0, chrono: 0, d: 0, cote: 0, mg: M * G, k: K },
    build(g) {
      this.ti = O.titre(g, "", ""); this.G = {};
      Object.keys(J).forEach((k) => { this.G[k] = E("g", {}, g); J[k].build(this.G[k], this); });
    },
    render() {
      const j = this.p.jeu;
      Object.keys(J).forEach((k) => { this.G[k].style.display = k === j ? "" : "none"; });
      J[j].render(this); this.ti.set(this.p.tit, this.p.sub);
    },
  });
}
