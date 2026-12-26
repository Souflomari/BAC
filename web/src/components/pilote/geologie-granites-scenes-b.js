/* eslint-disable */
// @ts-nocheck
/**
 * « Deux granites, deux histoires » : `profondeur` (patron : celle de la leçon 2), la température en haut, la pression vers le bas, un jeu à la fois :
 *   `al` (andalousite, disthène, sillimanite), `geo` (deux températures à 30 km), `trois` (trois métamorphismes), `fus` (la courbe de fusion, un point, un trajet),
 *   `bac23a`, `bac23b`, `bac25a` (les documents des sujets) ; `mineraux`, les tableaux ; `end`, le bilan.
 */
import { clamp, lerp, f1, fr, ALUMINE, FUSION, ZONES3, TRAJET, REPERES, BAC23, BAC25, TABLES } from "./geologie-granites-outils.js";

export function scenesGraphes(ctx, O, { FIN = [] }) {
  const { E, scene } = ctx, { fx, setFx, titre, show, coupe, bloc, trait } = O;

  /** un repère : la température en haut, la pression à gauche, la profondeur à droite */
  function repereP(g, { x0 = 110, x1 = 905, y0 = 180, y1 = 672, tx = [200, 800], tv = [200, 300, 400, 500, 600, 700, 800], gy = [0, 1.2, [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2]], km = [10, 20, 30, 40] } = {}) {
    const X = (v) => x0 + ((x1 - x0) * (v - tx[0])) / (tx[1] - tx[0]), Y = (v) => y0 + ((y1 - y0) * (v - gy[0])) / (gy[1] - gy[0]);
    E("line", { x1: x0, y1: y0, x2: x1, y2: y0, class: "k-ink", "stroke-width": 4 }, g); E("line", { x1: x0, y1: y0, x2: x0, y2: y1, class: "k-ink", "stroke-width": 4 }, g);
    tv.forEach((v) => { E("line", { x1: X(v), y1: y0, x2: X(v), y2: y1, class: "k-line", "stroke-width": 2 }, g); fx(g, X(v), y0 - 14, String(v), "ge-p s-ink", "middle"); });
    gy[2].forEach((v) => { E("line", { x1: x0, y1: Y(v), x2: x1, y2: Y(v), class: "k-line", "stroke-width": 2 }, g); fx(g, x0 - 12, Y(v) + (v ? 11 : 20), v ? fr(v, 1) : "0", "ge-p s-ink", "end"); });
    fx(g, 992, y0 - 58, "température (°C)", "ge-p s-ink", "end"); fx(g, 8, y0 - 58, "pression (GPa)", "ge-p s-ink");
    if (km) { E("line", { x1, y1: y0, x2: x1, y2: y1, class: "k-ink", "stroke-width": 4 }, g); km.forEach((k) => { const y = Y(k * 0.03); if (y > y1 + 1) return; E("line", { x1, y1: y, x2: x1 + 10, y2: y, class: "k-ink", "stroke-width": 4 }, g); fx(g, x1 + 16, y + 11, String(k), "ge-p s-ink"); }); fx(g, x1 - 16, y1 + 40, "à droite : profondeur (km)", "ge-p s-ink", "end"); }
    return { X, Y };
  }
  const poly = (P, { X, Y }, z = false) => `M${P.map(([a, b]) => `${f1(X(a))} ${f1(Y(b))}`).join(" L")}${z ? " Z" : ""}`;
  /** une courbe [°C, GPa] adoucie */
  const douce = (L, R) => { const P = L.map(([t, p]) => [R.X(t), R.Y(p)]); if (P.length < 3) return `M${P.map((q) => q.map(f1).join(" ")).join(" L")}`; let d = `M${P[0].map(f1).join(" ")}`; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; d += ` C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; } return d; };
  const rond = (g, x, y, cls = "s-a k-ink", r = 16) => E("circle", { cx: f1(x), cy: f1(y), r, class: cls, "stroke-width": 4 }, g);
  const num = (g, x, y, t) => { E("circle", { cx: f1(x), cy: f1(y), r: 23, class: "s-bg k-ink", "stroke-width": 4 }, g); return fx(g, x, y + 11, t, "ge-n s-ink", "middle"); };

  scene("profondeur", {
    p: { jeu: "al", T: 450, P: 0.3, pt: 0, g: 0, hp: 1, r: 0, n: 0, rr: 0, tr: 0, z: 0, hl: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const G = (k) => (this.G[k] = E("g", {}, g));
      { const c = G("al"), R = (this.R = repereP(c)); trait(c, poly([[203, 0.0], ALUMINE.triple], R), "k-ink", 7); trait(c, poly(ALUMINE.and_sil, R), "k-ink", 7); trait(c, poly([ALUMINE.triple, [800, 1.007]], R), "k-ink", 7);
        [["andalousite", 590, 0.12], ["disthène", 400, 0.95], ["sillimanite", 712, 0.6]].forEach(([t, a, b]) => fx(c, R.X(a), R.Y(b), t, "ge-n s-ink", "middle")); this.pa = rond(c, 0, 0, "s-a k-ink", 17); }
      { const c = G("geo"), R = repereP(c, { tx: [0, 800], tv: [0, 200, 400, 600, 800] }); trait(c, `M${R.X(0)} ${R.Y(0.9)} H${R.X(800)}`, "k-dim", 4, "10 10"); trait(c, douce([[15, 0], [120, 0.36], [300, 0.9], [385, 1.18]], R), "k-ink", 7); rond(c, R.X(300), R.Y(0.9), "s-ink"); bloc(c, R.X(190), R.Y(1.08), "plaque qui plonge", 9, "ge-p s-ink", "middle", 34);
        this.co = E("g", {}, c); trait(this.co, douce([[15, 0], [330, 0.33], [650, 0.9], [770, 1.18]], R), "k-a", 7); rond(this.co, R.X(650), R.Y(0.9)); bloc(this.co, R.X(620), R.Y(0.42), "croûte épaissie", 9, "ge-n s-ink", "middle", 34); }
      { const c = G("trois"), R = (this.R3 = repereP(c, { tx: [0, 800], tv: [0, 200, 400, 600, 800] })); const cl = E("clipPath", { id: "ge-c-t3" }, c); E("rect", { x: R.X(0), y: R.Y(0), width: R.X(800) - R.X(0), height: R.Y(1.2) - R.Y(0) }, cl); const cc = E("g", { "clip-path": "url(#ge-c-t3)" }, c);
        this.z3 = ZONES3.map((z, i) => E("path", { d: poly(z.pts, R, true), class: `ge-z${i + 1} k-ink`, "stroke-width": 4, "stroke-linejoin": "round" }, cc));
        ZONES3.forEach((z, i) => num(c, R.X(z.lab[0]), R.Y(z.lab[1]), String(i + 1))); this.nn = ZONES3.map((z, i) => { const gg = E("g", {}, c); fx(gg, R.X(z.lab[0]) + (i === 2 ? 36 : i ? 0 : 6), R.Y(z.lab[1]) + (i === 2 ? 11 : i ? 62 : 58), z.k, "ge-n s-ink", i === 2 ? "start" : "middle"); return gg; });
        this.r3 = BAC25.corrige.map(([t, a, b], i) => { const gg = E("g", {}, c); rond(gg, R.X(a), R.Y(b), "s-a k-ink", 13); fx(gg, R.X(a) + 20, R.Y(b) + 8, t, "ge-g s-ink"); return gg; }); this.p3 = rond(c, 0, 0); }
      { const c = G("fus"), R = (this.RF = repereP(c)); const C = FUSION.map(([p, t]) => [t, p]); this.zf = E("path", { d: `${poly([...C, [800, 1.2]], R, true)}`, class: "ge-zone" }, c); trait(c, douce(C, R), "k-ink", 7, "20 12"); bloc(c, R.X(733), R.Y(0.86), "courbe de fusion", 10, "ge-n s-ink", "middle", 40); trait(c, `M${f1(R.X(692))} ${f1(R.Y(0.9))} L${f1(R.X(662))} ${f1(R.Y(0.95))}`, "k-ink", 3);
        this.tj = E("g", {}, c); trait(this.tj, douce(TRAJET, R), "ge-halo", 15); trait(this.tj, douce(TRAJET, R), "k-a", 7); { const [a, b] = [TRAJET[6], TRAJET[7]], x = R.X(b[0]), y = R.Y(b[1]), w = Math.atan2(y - R.Y(a[1]) + 6, x - R.X(a[0])); trait(this.tj, `M${f1(x - 24 * Math.cos(w - 0.5))} ${f1(y - 24 * Math.sin(w - 0.5))} L${f1(x)} ${f1(y)} L${f1(x - 24 * Math.cos(w + 0.5))} ${f1(y - 24 * Math.sin(w + 0.5))}`, "k-a", 7); }
        rond(this.tj, R.X(330), R.Y(0.55), "s-bg k-ink", 11); fx(this.tj, R.X(322), R.Y(0.55) - 24, "départ", "ge-p s-ink", "middle"); this.hB = E("circle", { cx: R.X(REPERES.B[0]), cy: R.Y(REPERES.B[1]), r: 27, class: "nofill k-a", "stroke-width": 6 }, this.tj); for (const k in REPERES) { const [a, b] = REPERES[k]; rond(this.tj, R.X(a), R.Y(b), "s-ink", 13); fx(this.tj, R.X(a) + (k === "A" ? 0 : k === "B" ? -34 : -24), R.Y(b) + (k === "A" ? 58 : k === "B" ? 4 : -2), k, "ge-g s-ink", k === "A" ? "middle" : "end"); } this.pf = rond(c, 0, 0, "s-a k-ink", 17); }
      { const c = G("bac23a"), R = repereP(c, { tx: [300, 800], tv: [300, 400, 500, 600, 700, 800], km: null, x1: 930 }), D = BAC23; trait(c, poly(D.c1, R), "k-ink", 5); D.c2.forEach((P) => trait(c, poly(P, R), "k-ink", 5)); trait(c, douce(D.c3, R), "k-ink", 5); trait(c, douce(D.c4, R), "k-ink", 5, "14 10");
        num(c, R.X(439), R.Y(0.9), "1"); num(c, R.X(526), R.Y(0.53), "2"); num(c, R.X(764), R.Y(1.17) - 8, "3"); num(c, R.X(650), R.Y(1.15), "4");
        [["Chlor", 355, 0.6], ["Biot + Mus", 497, 0.75], ["And", 470, 0.12], ["Sill", 745, 0.32], ["Dist", 600, 0.8], ["Mus + Qz", 585, 1.06], ["FK", 755, 0.72]].forEach(([t, a, b]) => fx(c, R.X(a), R.Y(b), t, "ge-p s-dim", "middle"));
        const fl = (i, j) => { const gg = E("g", {}, c), [, a, b] = D.R[i], [, a2, b2] = D.R[j], x = R.X(a), y = R.Y(b), u = R.X(a2), v = R.Y(b2), w = Math.atan2(v - y, u - x); O.fleche(gg, x + 20 * Math.cos(w), y + 20 * Math.sin(w), u - 20 * Math.cos(w), v - 20 * Math.sin(w), "a", 7); return gg; }; // de R₄ à R₅, les deux points se touchent presque : la flèche passe à côté
        const cote = (i, j, e) => { const gg = E("g", {}, c), [, a, b] = D.R[i], [, a2, b2] = D.R[j], x = R.X(a), y = R.Y(b), u = R.X(a2), v = R.Y(b2), w = Math.atan2(v - y, u - x), k = e * Math.sin(w), l = -e * Math.cos(w); O.fleche(gg, x + k, y + l, u + k, v + l, "a", 7); return gg; }; this.f23 = [fl(0, 1), fl(2, 3), cote(3, 4, 34)];
        D.R.forEach(([t, a, b], i) => { E("path", { d: `M${f1(R.X(a))} ${f1(R.Y(b) - 16)} l12 16 l-12 16 l-12 -16 Z`, class: "s-ink" }, c); fx(c, R.X(a) + [-20, 0, 0, -22, 22][i], R.Y(b) + [14, 54, -24, 44, 16][i], t, "ge-g s-ink", ["end", "middle", "middle", "end", "start"][i]); }); }
      { const c = G("bac23b"), R = repereP(c, { tx: [0, 900], tv: [0, 200, 400, 600, 800], gy: [0, 1.6, [0, 0.4, 0.8, 1.2, 1.6]], km: null, x1: 930 }); BAC23.bandes.forEach(([k, P], i) => E("path", { d: poly(P, R, true), class: "ge-dom2 k-ink", "stroke-width": 3, "stroke-linejoin": "round" }, c));
        [["collision", 800, 0.36, "middle"], ["normal", 640, 1.06, "start"], ["subduction", 175, 1.36, "middle"]].forEach(([t, a, b, an]) => fx(c, R.X(a) + (an === "start" ? 14 : 0), R.Y(b), t, "ge-n s-ink", an)); fx(c, 150, 712, "trois géothermes : la température selon la profondeur", "ge-p s-dim");
        this.r5 = E("g", {}, c); [["R₁", 350, 0.2, -6, 52], ["R₃", 500, 0.3, -4, 54], ["R₅", 700, 0.5, -4, 56]].forEach(([t, a, b, dx, dy]) => { rond(this.r5, R.X(a), R.Y(b), "s-a k-ink", 13); fx(this.r5, R.X(a) + dx, R.Y(b) + dy, t, "ge-g s-ink", "middle"); }); }
      { const c = G("bac25a"), R = repereP(c), D = BAC25; this.R25 = R; trait(c, poly(D.c1, R), "k-ink", 5); trait(c, poly(D.c2, R), "k-ink", 5); trait(c, douce(D.c3, R), "k-ink", 5); D.al.forEach((P) => trait(c, poly(P, R), "k-ink", 5)); trait(c, douce(D.fusion, R), "k-ink", 5, "14 10");
        num(c, R.X(450), R.Y(0.85), "1"); num(c, R.X(790), R.Y(0.47), "2"); num(c, R.X(764), R.Y(1.15) - 8, "3"); [["And", 432, 0.13], ["Cor", 546, 0.13], ["Dis", 500, 0.6], ["Sil", 645, 0.61], ["Bio", 530, 0.85]].forEach(([t, a, b]) => fx(c, R.X(a), R.Y(b), t, "ge-p s-dim", "middle")); bloc(c, R.X(552), R.Y(1.02), "courbe de fusion partielle", 16, "ge-p s-dim", "middle", 32); trait(c, `M${f1(R.X(640))} ${f1(R.Y(1.07))} H${f1(R.X(659))}`, "k-dim", 3);
        this.g25 = E("g", {}, c); this.gh = trait(this.g25, "", "k-a", 5, "10 10"); this.gv = trait(this.g25, "", "k-a", 5, "10 10"); D.R.forEach(([t, a, b], i) => { rond(c, R.X(a), R.Y(b), "s-ink", 11); fx(c, R.X(a) + 14, R.Y(b) + (i === 2 ? -20 : 46), t, "ge-g s-ink", "middle"); }); }
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      { const R = this.R; show(this.pa, p.pt); this.pa.setAttribute("cx", f1(R.X(p.T))); this.pa.setAttribute("cy", f1(R.Y(p.P))); }
      show(this.co, p.r);
      { const R = this.R3; this.z3.forEach((z, i) => z.classList.toggle("ge-act", !!p.hl && Math.round(p.hl) === i + 1)); this.nn.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); this.r3.forEach((x, i) => show(x, clamp(p.rr - i, 0, 1))); show(this.p3, p.pt); this.p3.setAttribute("cx", f1(R.X(p.T))); this.p3.setAttribute("cy", f1(R.Y(p.P))); }
      { const R = this.RF; show(this.zf, p.z); show(this.tj, p.tr); show(this.hB, p.r); show(this.pf, p.pt); this.pf.setAttribute("cx", f1(R.X(p.T))); this.pf.setAttribute("cy", f1(R.Y(p.P))); }
      this.f23.forEach((x, i) => show(x, Math.round(p.n) === i + 1 ? 1 : 0)); show(this.r5, p.rr);
      { const R = this.R25, i = clamp(Math.round(p.g), 0, 3); show(this.g25, i ? 1 : 0); show(this.gh, p.hp > 0.5 ? 1 : 0); if (i) { const [, a, b] = BAC25.R[i - 1], x = f1(R.X(a)), y = f1(R.Y(b)); this.gh.setAttribute("d", `M${R.X(200)} ${y} H${x}`); this.gv.setAttribute("d", `M${x} ${R.Y(0)} V${y}`); } }
    },
  });

  /* ============================== mineraux ============================== */
  const NC = 6, NR = 7, NL = 2;
  scene("mineraux", {
    p: { T: "zones", hr: [], hl: 0 },
    build(g) { this.Tt = titre(g); this.L = Array.from({ length: NR + 1 }, () => { const gg = E("g", {}, g); return { gg, r: E("rect", { x: 30, width: 940, class: "cell" }, gg), h: E("rect", { x: 30, width: 940, class: "ge-hl" }, gg), cs: Array.from({ length: NC }, () => Array.from({ length: NL }, () => fx(gg, 0, 0, "", "ge-p s-ink", "middle"))) }; }); },
    render() {
      const p = this.p, T = TABLES[p.T]; if (!T) return; this.Tt.set(T.ti, T.su);
      const nc = T.cols.length, n = T.rows.length + 1, H = Math.min(100, 590 / n), y0 = 108 + Math.max(0, (590 - H * n) / 2 - 20), wl = Math.min(400, Math.max(...T.rows.map((r) => r[0].length)) * 19 + 36), w = (940 - wl) / (nc - 1);
      this.L.forEach((R, i) => { const r = i === 0 ? T.cols : T.rows[i - 1]; show(R.gg, r ? 1 : 0); if (!r) return; const y = y0 + i * H; [R.r, R.h].forEach((x) => { x.setAttribute("y", f1(y)); x.setAttribute("height", f1(H)); }); show(R.h, i && p.hr.includes(i - 1) ? p.hl : 0); R.r.style.fill = i ? "" : "var(--st-rule)";
        R.cs.forEach((c, j) => { const M = r[j] == null ? [] : coupe(r[j], j ? 12 : 20); c.forEach((t, m) => { setFx(t, M[m] || ""); if (M[m] == null) return; t.setAttribute("text-anchor", j ? "middle" : "start"); t.setAttribute("x", f1(j ? 30 + wl + w * (j - 0.5) : 48)); t.setAttribute("y", f1(y + H / 2 + 11 + (m - (M.length - 1) / 2) * 32)); t.style.fontWeight = !i || j ? "700" : "400"; }); }); });
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) { this.tt = fx(g, 80, 90, "Ce que tu as compris", "ge-ti s-ink", "start"); this.items = FIN.map(([a, b], i) => { const gg = E("g", {}, g), y = 190 + i * 128; fx(gg, 80, y, String(i + 1), "ge-g s-ink"); fx(gg, 140, y - 4, a, "ge-n s-ink"); fx(gg, 140, y + 36, b, i === FIN.length - 1 ? "ge-p s-a" : "ge-p s-dim"); return gg; }); },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const v = clamp(this.p.n - i, 0, 1); show(g, v); g.setAttribute("transform", `translate(${f1((1 - v) * -16)} 0)`); }); },
  });
}
