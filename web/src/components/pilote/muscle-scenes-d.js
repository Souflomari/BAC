/* eslint-disable */
// @ts-nocheck
/**
 * Les scènes de la vitrine du muscle (ADR 0054), celles que l'élève tient dans sa main.
 *
 * `main`     un avant-bras, un muscle, un tendon, des doigts : `f` 0 (ouverte) → 1 (poing). Le muscle raccourcit et s'épaissit.
 * `nerf`     le myographe : un muscle et son poids à gauche, le papier à droite. `ts` les appuis (s), `T` l'instant du stylet, `vm` la
 *            hauteur du papier, `pred` 0 → 1 le dessin de l'élève en pointillé, posé sur l'appui `p0`. La courbe est `tension(t, ts)`.
 * `descente` un seul zoom continu, du muscle au sarcomère : `z` 0 → 4 ; chaque cylindre sort du précédent. `lf` les noms de la fibre.
 * `labo`     la courbe du document 2 (SVT 2020 N) : `pos` la part tracée, `xm` la part du cadre montrée, `ph` les phases, `ca` la ligne du Ca²⁺.
 * `coupes`   les deux coupes du document 2 (SVT 2026 N), contours relevés sur le scan.
 */
import { tension, TL, DEUX, DOC2_PH, tensionDoc2, COUPES26, MODELE, sarcomere, T0 } from "./muscle-outils.js";

export const FEN = 5;                                                       // secondes de papier visibles

export function scenesD(ctx, O) {
  const { E, scene, show, lerp, clamp } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => Number(v).toFixed(1);
  const pose = (e, o) => { for (const k in o) e.setAttribute(k, typeof o[k] === "number" ? f1(o[k]) : o[k]); };

  /* ---------- la main ---------- */
  scene("main", {
    p: { f: 0, lab: 1, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      const doigt = (cls) => [46, 42, 36].map((w) => [E("line", { class: "k-ink", "stroke-width": w, "stroke-linecap": "round" }, g), E("line", { class: cls, "stroke-width": w - 6, "stroke-linecap": "round" }, g)]);
      this.arr = doigt("mu-peau2");
      E("path", { d: "M40 300C180 286 420 318 590 352L690 340Q742 340 744 392Q744 452 690 456L590 446C420 470 180 486 40 474Z", class: "mu-peau k-ink", "stroke-width": 3 }, g);
      this.mus = E("path", { class: "f-a k-a", "stroke-width": 3 }, g);
      this.ten = E("path", { class: "k-a nofill", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      this.av = doigt("mu-peau");
      this.pouce = [E("path", { class: "k-ink nofill", "stroke-width": 44, "stroke-linecap": "round", "stroke-linejoin": "round" }, g), E("path", { class: "mu-peau nofill", "stroke-width": 38, "stroke-linecap": "round", "stroke-linejoin": "round" }, g)];
      this.ten2 = E("path", { class: "k-a nofill", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      this.lm = fx(g, 250, 250, "le muscle qui serre", "t-lab2 s-a", "middle"); this.ll = E("line", { x1: 250, y1: 260, x2: 250, y2: 340, class: "k-a", "stroke-width": 2 }, g);
      this.lt = fx(g, 520, 540, "son tendon", "t-lab2 s-ink", "middle"); this.l2 = E("line", { x1: 520, y1: 516, x2: 520, y2: 392, class: "k-dim", "stroke-width": 2 }, g);
    },
    render() {
      const p = this.p, f = clamp(p.f, 0, 1); this.ti.set(p.tit, p.sub);
      // les phalanges : chaque articulation plie vers le haut (la paume est en haut)
      const plie = (x, y, k) => { const P = [[x, y]]; let a = 0.05; [[88, 1.45], [62, 1.72], [44, 1.15]].forEach(([l, m], i) => { a += lerp(0.06, m, f) * (i ? 1 : 0.95) * k; const [u, v] = P[P.length - 1]; P.push([u + l * Math.cos(a), v - l * Math.sin(a)]); }); return P; };
      const D = [[this.arr, plie(712, 380, 0.94)], [this.av, plie(722, 402, 1)]];
      D.forEach(([L, P]) => L.forEach(([o, i], j) => { [o, i].forEach((e) => pose(e, { x1: P[j][0], y1: P[j][1], x2: P[j + 1][0], y2: P[j + 1][1] })); }));
      const P = D[1][1], xe = lerp(452, 396, f), h = lerp(24, 46, f), yc = 372;
      this.mus.setAttribute("d", `M118 ${yc}C190 ${f1(yc - h * 1.3)} ${f1(xe - 80)} ${f1(yc - h * 1.3)} ${f1(xe)} ${yc}C${f1(xe - 80)} ${f1(yc + h * 1.3)} 190 ${f1(yc + h * 1.3)} 118 ${yc}Z`);
      this.ten.setAttribute("d", `M60 ${yc - 4}L118 ${yc}M${f1(xe)} ${yc}L600 378L700 386`);
      const n = (i) => { const [a, b] = [P[i], P[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / L, -(b[0] - a[0]) / L]; };
      const q = (i, t, d) => { const [a, b] = [P[i], P[i + 1]], m = n(i); return `${f1(lerp(a[0], b[0], t) + m[0] * d)} ${f1(lerp(a[1], b[1], t) + m[1] * d)}`; };
      this.ten2.setAttribute("d", `M700 386L${q(0, 0.3, 9)}L${q(0, 0.75, 9)}L${q(1, 0.3, 8)}L${q(1, 0.7, 8)}L${q(2, 0.4, 7)}`);
      const T = [[640, 440], [lerp(700, 690, f), lerp(500, 452, f)], [lerp(772, 762, f), lerp(520, 440, f)]];
      this.pouce.forEach((e) => e.setAttribute("d", `M${T.map((t) => t.map(f1).join(" ")).join("L")}`));
      [this.lm, this.ll, this.lt, this.l2].forEach((e) => show(e, p.lab));
    },
  });

  /* ---------- le myographe ---------- */
  const N = { x0: 300, x1: 968, y0: 128, yb: 478 }, NT = 520, MX = 150, POUTRE = 134, SOL = 512;
  scene("nerf", {
    p: { ts: [], T: 0, vm: 1.9, pred: 0, p0: 0, tit: "", sub: "" },
    vals: null,
    build(g) {
      this.ti = titre(g, "", "");
      E("line", { x1: 50, x2: 250, y1: POUTRE, y2: POUTRE, class: "k-ink", "stroke-width": 9 }, g);
      this.cable = E("line", { class: "k-ink", "stroke-width": 5 }, g); this.haut = E("line", { x1: MX, x2: MX, y1: POUTRE, y2: POUTRE + 22, class: "k-ink", "stroke-width": 5 }, g);
      this.mus = E("path", { class: "f-a k-a", "stroke-width": 3.5 }, g);
      this.fib = [-0.55, 0, 0.55].map(() => E("path", { class: "k-a nofill", "stroke-width": 1.6 }, g));
      this.pds = E("rect", { width: 96, height: 62, rx: 5, class: "s-ink" }, g);
      E("line", { x1: 50, x2: 250, y1: SOL + 4, y2: SOL + 4, class: "k-ink", "stroke-width": 3 }, g);
      this.nerf = E("path", { d: `M36 576C10 470 20 330 ${MX - 34} 252`, class: "k-dim nofill", "stroke-width": 4, "stroke-linecap": "round" }, g);
      this.nT = fx(g, 52, 566, "le nerf", "t-lab s-dim", "start");
      this.sig = [0, 1, 2, 3].map(() => E("circle", { r: 9, class: "s-a" }, g));
      this.pap = E("rect", { x: N.x0, y: N.y0, width: N.x1 - N.x0, height: N.yb - N.y0 + 14, class: "cell" }, g);
      this.v = Array.from({ length: 12 }, () => E("line", { class: "k-line", "stroke-width": 1.2 }, g));
      E("line", { x1: N.x0, x2: N.x1, y1: N.yb, y2: N.yb, class: "k-line", "stroke-width": 1.6 }, g);
      this.pre = E("path", { class: "mu-main nofill" }, g);
      this.c = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
      this.st = E("circle", { r: 9, class: "s-a" }, g);
      this.tk = Array.from({ length: 90 }, () => E("line", { class: "k-a", "stroke-width": 4, "stroke-linecap": "round" }, g));
      fx(g, N.x0 + 12, N.y0 + 28, "tension", "t-tick s-dim", "start"); fx(g, N.x1, 566, "temps →", "t-tick s-dim", "end"); fx(g, N.x0, 566, "tes appuis", "t-lab s-a", "start");
      this.preT = fx(g, N.x1 - 12, N.y0 + 30, "en pointillé : ton dessin", "t-lab s-ink", "end");
    },
    render() {
      const p = this.p, ts = p.ts || [], T = p.T, vm = p.vm, k = (N.x1 - N.x0) / FEN, off = Math.max(0, T - 0.84 * FEN), H = N.yb - N.y0 - 14;
      const X = (t) => N.x0 + (t - off) * k, Y = (v) => N.yb - (v / vm) * H, t0 = Math.max(0, off);
      this.ti.set(p.tit, p.sub);
      this.v.forEach((l, i) => { const t = Math.ceil(off / 0.5) * 0.5 + i * 0.5, x = X(t), ok = x > N.x0 + 1 && x < N.x1 - 1; show(l, ok ? 1 : 0); if (ok) pose(l, { x1: x, x2: x, y1: N.y0, y2: N.yb + 14 }); });
      // la courbe : seuls les appuis assez récents comptent
      const val = (t) => tension(t, ts.filter((s) => s < t && t - s < 3)); let d = "";
      if (T > 0) { const n = Math.max(2, Math.ceil((T - t0) * 60)); for (let i = 0; i <= n; i++) { const t = t0 + ((T - t0) * i) / n; d += `${i ? "L" : "M"}${f1(X(t))} ${f1(Y(val(t)))}`; } }
      this.c.setAttribute("d", d);
      const v = val(T), u = clamp(v / vm, 0, 1); pose(this.st, { cx: X(T), cy: Y(v) });
      const vis = ts.filter((s) => s >= t0 - 0.001 && s <= T + 0.001).slice(-this.tk.length);
      this.tk.forEach((l, i) => { const s = vis[i]; show(l, s == null ? 0 : 1); if (s != null) pose(l, { x1: X(s), x2: X(s), y1: NT - 18, y2: NT + 6 }); });
      // le muscle tire : il raccourcit, s'épaissit, et le poids monte
      const L = lerp(212, 128, u), y0 = POUTRE + 22, y1 = y0 + L, w = lerp(27, 46, u);
      const fus = (q) => `C${f1(MX + w * 1.33 * q)} ${f1(y0 + L * 0.28)} ${f1(MX + w * 1.33 * q)} ${f1(y0 + L * 0.72)} ${MX} ${f1(y1)}`;
      this.mus.setAttribute("d", `M${MX} ${y0}${fus(1)}C${f1(MX - w * 1.33)} ${f1(y0 + L * 0.72)} ${f1(MX - w * 1.33)} ${f1(y0 + L * 0.28)} ${MX} ${y0}Z`);
      this.fib.forEach((e, i) => e.setAttribute("d", `M${MX} ${y0}${fus([-0.55, 0, 0.55][i])}`));
      const yp = SOL - 62 - (212 - L); pose(this.cable, { x1: MX, x2: MX, y1, y2: yp }); pose(this.pds, { x: MX - 48, y: yp });
      // le message court dans le nerf pendant que la courbe est encore plate
      const enRoute = ts.filter((s) => T - s >= 0 && T - s < TL).slice(-4), Ln = this.nerf.getTotalLength ? this.nerf.getTotalLength() : 0;
      this.sig.forEach((c, i) => { const s = enRoute[i]; show(c, s == null ? 0 : 1); if (s != null && Ln) { const q = this.nerf.getPointAtLength(((T - s) / TL) * Ln); pose(c, { cx: q.x, cy: q.y }); } });
      // ton dessin d'avant, posé sur le premier des deux appuis
      const V = this.vals, on = p.pred > 0.01 && V; show(this.pre, on ? p.pred : 0); show(this.preT, on ? p.pred : 0);
      if (on) this.pre.setAttribute("d", V.map((y, i) => [X(p.p0 - T0 + (i / (V.length - 1)) * DEUX.T), Y(y * DEUX.v)]).filter(([x]) => x > N.x0 && x < N.x1).map(([x, y], i) => `${i ? "L" : "M"}${f1(x)} ${f1(y)}`).join(""));
    },
  });

  /* ---------- la descente ---------- */
  const CY = 330, R = 150, Z = 5, CUT = 560, BOUT = 820, FIX = 885;
  const NOMS = ["un muscle", "un faisceau de fibres", "une fibre musculaire", "une myofibrille", "un sarcomère"];
  const COURTS = ["muscle", "faisceau", "fibre", "myofibrille", "sarcomère"];
  const SZ = 160, SX = 220;                                                 // un sarcomère sur la myofibrille : sa longueur, le bord de celui où l'on entre
  scene("descente", {
    p: { z: 0, lf: 0, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      const defs = E("defs", {}, g), cp = E("clipPath", { id: "mu-desc-clip" }, defs); E("rect", { x: 20, y: 116, width: 960, height: 428 }, cp);
      this.cl = E("g", { "clip-path": "url(#mu-desc-clip)" }, g);
      // le plus profond est dessiné d'abord : la gaine de chaque niveau cache le début du cylindre qui en sort
      const niveaux = [];
      for (let i = 3; i >= 0; i--) {
        const G = E("g", { class: "mu-tube" }, this.cl), F = E("g", {}, this.cl); niveaux[i] = { G, F };
        // la tranche, avec les cylindres voisins
        E("ellipse", { cx: CUT, cy: 0, rx: 44, ry: R, class: "mu-coupe k-ink", "stroke-width": 2.5 }, G);
        if (i < 3) for (let a = 0; a < 6; a++) { const t = (Math.PI / 3) * a + 0.52; E("ellipse", { cx: CUT + 44 * 0.62 * Math.cos(t), cy: R * 0.62 * Math.sin(t), rx: 9, ry: R / Z - 2, class: "mu-peau k-ink", "stroke-width": 1.8 }, G); }
        else for (let a = 0; a < 40; a++) { const t = a * 2.4, r = Math.sqrt((a + 0.5) / 40) * 0.88; E("ellipse", { cx: CUT + 44 * r * Math.cos(t), cy: R * r * Math.sin(t), rx: 2.2, ry: 7, class: "s-ink" }, G); }
      }
      // les gaines, du plus profond au moins profond
      const corps = (F, cls) => E("path", { d: `M-900 ${-R}H${CUT}A44 ${R} 0 0 0 ${CUT} ${R}H-900Z`, class: `${cls} k-ink`, "stroke-width": 2.5 }, F);
      { const F = niveaux[0].F;                                             // le muscle : un ventre et son tendon
        E("path", { d: `M-60 -16L60 -20C170 -70 280 ${-R} 420 ${-R}H${CUT}A44 ${R} 0 0 0 ${CUT} ${R}H420C280 ${R} 170 70 60 20L-60 16Z`, class: "f-a k-ink", "stroke-width": 2.5 }, F);
        [-0.66, -0.33, 0, 0.33, 0.66].forEach((q) => E("path", { d: `M70 ${q * 16}C190 ${q * 70} 300 ${q * R} 420 ${q * R}H${f1(CUT - 44 * Math.sqrt(1 - q * q))}`, class: "k-a nofill", "stroke-width": 1.8 }, F)); }
      { const F = niveaux[1].F; corps(F, "mu-peau2"); [-0.8, -0.5, -0.17, 0.17, 0.5, 0.8].forEach((q) => E("line", { x1: -900, x2: CUT - 44 * Math.sqrt(1 - q * q), y1: q * R, y2: q * R, class: "k-ink", "stroke-width": 1.8 }, F)); }
      { const F = niveaux[2].F; corps(F, "f-a"); for (let x = -900; x < CUT - 50; x += 26) E("path", { d: `M${x} ${-R + 3}Q${x - 26} 0 ${x} ${R - 3}`, class: "k-a nofill", "stroke-width": 1.3 }, F);
        this.noy = [[-700, -96], [-420, 84], [-130, -104], [70, 100], [210, -92], [380, 88], [470, -60]].map(([x, y]) => E("ellipse", { cx: x, cy: y, rx: 30, ry: 14, class: "s-ink" }, F)); }
      { const F = niveaux[3].F; corps(F, "mu-peau");
        this.str = []; for (let x = SX - 7 * SZ; x < CUT - 60; x += SZ) this.str.push({ x, a: E("path", { class: "mu-sombre" }, F), z: E("path", { class: "k-ink nofill", "stroke-width": 4 }, F) }); }
      this.niv = niveaux;
      // le sarcomère, à la place exacte de celui où l'on entre
      this.sar = E("g", {}, this.cl); const s = 840 / MODELE.L0, r = sarcomere(0), X = (u) => 500 + u * s;
      E("rect", { x: 20, y: 116, width: 960, height: 428, class: "mu-fond" }, this.sar);
      for (let y = CY - 176; y <= CY + 176; y += 44) { const fin = Math.round((y - CY + 176) / 44) % 2 === 0;
        if (fin) [[r.zg - 12, r.ag], [r.ad, r.zd + 12]].forEach(([a, b]) => E("line", { x1: X(a), x2: X(b), y1: y, y2: y, class: "k-ink", "stroke-width": 3.4 }, this.sar));
        else { E("line", { x1: X(r.mg), x2: X(r.md), y1: y, y2: y, class: "k-ink", "stroke-width": 10 }, this.sar); for (const q of [3, 5, 7, 9, 11]) for (const sd of [-1, 1]) E("line", { x1: X(sd * q), y1: y, x2: X(sd * q) + sd * 7, y2: y + (q % 4 === 1 ? -15 : 15), class: "k-ink", "stroke-width": 2.6, "stroke-linecap": "round" }, this.sar); } }
      [r.zg, r.zd].forEach((u) => E("line", { x1: X(u), x2: X(u), y1: CY - 196, y2: CY + 196, class: "k-ink", "stroke-width": 7, "stroke-linecap": "round" }, this.sar));
      this.nom = fx(g, 500, 584, "", "t-cle s-ink", "middle");
      this.fil = fx(g, 500, 622, "", "t-lab s-dim", "middle");
      this.lf = E("g", {}, g);
      fx(this.lf, 250, 590, "des noyaux", "t-lab2 s-ink", "middle"); E("line", { x1: 220, y1: 566, x2: 84, y2: CY + 112, class: "k-dim", "stroke-width": 2 }, this.lf); E("line", { x1: 280, y1: 566, x2: 372, y2: CY + 100, class: "k-dim", "stroke-width": 2 }, this.lf);
      fx(this.lf, 640, 590, "une seule membrane", "t-lab2 s-a", "middle"); this.mb = E("path", { d: `M20 ${CY - R}H${CUT}A44 ${R} 0 0 1 ${CUT} ${CY + R}H20`, class: "k-a nofill", "stroke-width": 7 }, this.lf); E("line", { x1: 610, y1: 566, x2: 560, y2: CY + R + 4, class: "k-a", "stroke-width": 2 }, this.lf);
    },
    render() {
      const p = this.p, z = clamp(p.z, 0, 4), zt = Math.min(z, 3), w = clamp(z - 3, 0, 1);
      this.ti.set(p.tit, p.sub);
      // le dernier pas entre dans un sarcomère : [SX, SX + SZ] s'étire jusqu'à [80, 920]
      const kf = 840 / SZ, k3 = Math.pow(kf, w), fx3 = (80 - kf * SX) / (1 - kf);
      this.niv.forEach(({ G, F }, i) => {
        const s = Math.pow(Z, zt - i), vis = s > 0.004 && s < 40 && !(i === 0 && zt > 1.6) && !(i === 1 && zt > 2.6) && !(w > 0 && i < 3) && !(w > 0.96); [G, F].forEach((e) => { show(e, vis ? 1 : 0);
          if (vis) { const kk = s * (i === 3 && w > 0 ? k3 : 1), tx = i === 3 && w > 0 ? fx3 * (1 - k3) : FIX * (1 - s); e.setAttribute("transform", `translate(${f1(tx)} ${CY}) scale(${kk.toFixed(4)})`); } });
      });
      const fo = clamp((w - 0.55) / 0.4, 0, 1), q = f1(-30 * (1 - clamp(w / 0.5, 0, 1)));
      this.str.forEach(({ x, a, z: zl }) => { const xa = x + (SZ * 6) / 36, l = (SZ * 24) / 36; a.setAttribute("d", `M${f1(xa)} ${-R}h${f1(l)}q${q} ${R} 0 ${2 * R}h${f1(-l)}q${q} ${-R} 0 ${-2 * R}z`); zl.setAttribute("d", `M${x} ${-R}q${q} ${R} 0 ${2 * R}`); });
      const ks = k3 / kf; this.sar.setAttribute("transform", `translate(${f1(fx3 * (1 - k3) - fx3 * (1 - kf) * ks)} ${f1(CY * (1 - ks))}) scale(${ks.toFixed(4)})`); show(this.sar, fo);
      const i = Math.round(z), pres = clamp(1 - (Math.abs(z - i) - 0.1) / 0.2, 0, 1); setFx(this.nom, NOMS[i]); show(this.nom, pres * (1 - p.lf));
      setFx(this.fil, COURTS.slice(0, Math.floor(z + 0.12) + 1).join(" › ")); show(this.fil, z > 0.85 ? 1 - p.lf : 0);
      show(this.lf, p.lf);
    },
  });

  /* ---------- la fibre au laboratoire ---------- */
  const LB = { x0: 120, x1: 940, y0: 272, yb: 536 };
  scene("labo", {
    p: { pos: 1, xm: 1, ph: 0, ca: 0, sans: 0, bas: 0, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      this.t = [E("line", { class: "k-dim", "stroke-width": 1.8, "stroke-dasharray": "6 6" }, g), E("line", { class: "k-dim", "stroke-width": 1.8, "stroke-dasharray": "6 6" }, g), E("line", { class: "k-dim", "stroke-width": 1.8, "stroke-dasharray": "6 6" }, g), E("line", { class: "k-dim", "stroke-width": 1.8, "stroke-dasharray": "6 6" }, g)];
      this.cad = E("path", { class: "k-ink nofill", "stroke-width": 2.6 }, g);
      this.ay = fx(g, 24, 158, "Tension de la fibre musculaire (UA)", "t-tick s-dim", "start"); this.ax = fx(g, LB.x1 + 14, 610, "Temps (min)", "t-tick s-dim", "end");
      const barre = (nom) => ({ r: [0, 1].map(() => E("line", { class: "k-ink", "stroke-width": 9, "stroke-linecap": "butt" }, g)), n: fx(g, LB.x0 - 14, 0, nom, "t-lab2 s-ink", "end") });
      this.ca = barre("Ca⁺⁺"); this.atp = barre("ATP");
      this.sT = fx(g, 0, 232, "plus d’ATP", "t-lab2 s-a", "middle");
      this.c = E("path", { class: "k-a nofill", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); this.pt = E("circle", { r: 9, class: "s-a" }, g);
      this.ph = ["A", "B", "C"].map((l) => fx(g, 0, 574, l, "t-cle s-ink", "middle"));
    },
    render() {
      const p = this.p, xm = p.xm, X = (u) => LB.x0 + (u / xm) * (LB.x1 - LB.x0), bas = p.bas > 0.5, y0 = bas ? 236 : LB.y0, yb = bas ? 404 : LB.yb, yCa = bas ? 150 : 186, yAtp = bas ? 196 : 226, Y = (v) => yb - v * (yb - y0) * 0.94, { a0, a, b, c } = DOC2_PH, fin = 1;
      this.ti.set(p.tit, p.sub);
      // à côté d’une longue question, le document se serre en hauteur : ses textes restent lisibles au téléphone
      this.cad.setAttribute("d", `M${LB.x0} ${y0 - 26}V${yb}H${LB.x1 + 14}`); this.ay.setAttribute("y", bas ? 112 : 158); this.ax.setAttribute("y", bas ? 448 : 610);
      this.ca.y = yCa; this.atp.y = yAtp; [this.ca, this.atp].forEach((B) => B.n.setAttribute("y", B.y + 10)); this.sT.setAttribute("y", yAtp + 6); this.ph.forEach((t) => t.setAttribute("y", yb + 42));
      const pos = clamp(p.pos, 0, xm); let d = ""; for (let i = 0; i <= 160; i++) { const u = (pos * i) / 160; d += `${i ? "L" : "M"}${f1(X(u))} ${f1(Y(tensionDoc2(u)))}`; }
      this.c.setAttribute("d", d); pose(this.pt, { cx: X(pos), cy: Y(tensionDoc2(pos)) }); show(this.pt, pos < xm - 0.001 ? 1 : 0);
      [a0, a, b, c].forEach((u, i) => { const ok = u < xm - 0.001 && (p.ph > 0.5 || i === 1); show(this.t[i], ok ? 1 : 0); if (ok) pose(this.t[i], { x1: X(u), x2: X(u), y1: (p.ph > 0.5 ? yCa : yAtp) - 18, y2: yb }); });
      const seg = (B, L, vis) => { B.r.forEach((e, i) => { const s = L[i], ok = vis && s && s[0] < xm; show(e, ok ? 1 : 0); if (ok) pose(e, { x1: X(s[0]) + 3, x2: X(Math.min(xm, s[1])) - 3, y1: B.y, y2: B.y }); }); show(B.n, vis ? 1 : 0); };
      seg(this.ca, [[a0, b], [c, fin]], p.ca > 0.5); seg(this.atp, [[a0, a], [b, fin]], true);
      this.sT.setAttribute("x", f1(X((a + Math.min(b, xm)) / 2))); show(this.sT, p.sans);
      this.ph.forEach((t, i) => { const [u, w] = [[a0, a], [a, b], [b, c]][i], ok = p.ph > 0.5; show(t, ok ? 1 : 0); t.setAttribute("x", f1(X((u + w) / 2))); });
    },
  });

  /* ---------- les deux coupes du sujet 2026 ---------- */
  scene("coupes", {
    p: { v: 1, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      const k = 1.55, pts = (q, ox) => { const o = []; for (let i = 0; i < q.length; i += 2) o.push(`${f1(ox + q[i] * k)},${f1(180 + q[i + 1] * k)}`); return o.join(" "); };
      [["athlete", 30, "le jeune athlète"], ["marathonien", 518, "le marathonien"]].forEach(([id, ox, nom]) => {
        const C = COUPES26[id], cl = (t) => (t === "I" ? "s-ink" : "f-b");
        fx(g, ox + (COUPES26.l * k) / 2, 160, nom, "t-lab2 s-ink", "middle");
        E("rect", { x: ox, y: 180, width: COUPES26.l * k, height: COUPES26.h * k, class: `${cl(C.fond)} k-ink`, "stroke-width": 2.5 }, g);
        C.traits.forEach((q) => E("polyline", { points: pts(q, ox), class: "k-ink nofill", "stroke-width": 1.8 }, g));
        C.plus.forEach((q) => { E("polygon", { points: pts(q, ox), class: "mu-fond" }, g); E("polygon", { points: pts(q, ox), class: `${cl(C.fond === "I" ? "II" : "I")} k-ink`, "stroke-width": 1.8 }, g); });
      });
      E("path", { d: `M30 ${496 - 8}V496H${f1(30 + 40.5 * k)}V${496 - 8}`, class: "k-ink nofill", "stroke-width": 2.5 }, g); fx(g, 30 + 40.5 * k + 14, 502, "100 µm", "t-tick s-dim", "start");
      [["s-ink", "Fibres de type I", 110], ["f-b", "Fibres de type II", 560]].forEach(([c, t, x]) => { E("rect", { x, y: 540, width: 34, height: 24, class: `${c} k-ink`, "stroke-width": 2 }, g); fx(g, x + 48, 560, t, "t-lab2 s-ink", "start"); });
    },
    render() { this.ti.set(this.p.tit, this.p.sub); },
  });

  /* ---------- le métier : écouter un muscle ---------- */
  scene("metier", {
    p: { n: 0 },
    build(g) {
      titre(g, "Écouter un muscle", "un schéma de l’électromyogramme");
      E("path", { d: "M90 400C170 320 330 320 410 400C330 480 170 480 90 400Z", class: "f-a k-a", "stroke-width": 3 }, g);
      E("path", { d: "M30 260C70 280 110 320 160 366", class: "k-dim nofill", "stroke-width": 5, "stroke-linecap": "round" }, g); fx(g, 40, 240, "le nerf", "t-lab s-dim", "start");
      fx(g, 250, 530, "le muscle", "t-lab2 s-a", "middle");
      E("path", { d: "M262 400L330 240", class: "k-ink", "stroke-width": 5, "stroke-linecap": "round" }, g); E("path", { d: "M330 240C350 180 470 180 560 250", class: "k-ink nofill", "stroke-width": 3 }, g); fx(g, 320, 176, "une fine aiguille", "t-lab2 s-ink", "middle");
      E("rect", { x: 560, y: 200, width: 390, height: 270, class: "cell k-ink", "stroke-width": 3 }, g); fx(g, 755, 530, "ses signaux électriques", "t-lab2 s-ink", "middle");
      this.c = E("path", { class: "k-a nofill", "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
    },
    // une allure de signal, dessinée : aucune mesure
    render() { const n = clamp(this.p.n, 0, 1); let d = ""; for (let i = 0; i <= 180 * n; i++) { const e = Math.exp(-(((i - 90) / 42) ** 2)); d += `${i ? "L" : "M"}${f1(575 + i * 2)} ${f1(335 - 105 * e * Math.sin(i * 1.13) * Math.cos(i * 0.31))}`; } this.c.setAttribute("d", d); },
  });
}
