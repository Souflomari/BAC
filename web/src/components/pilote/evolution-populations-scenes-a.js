/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Ce qui fait varier une population », première partie. Copies ADAPTÉES, aucun type nouveau :
 *   · `generations` (genetique-populations-scenes-c.js) : une fréquence au fil des générations. Ajouts : plusieurs tracés, un ou deux
 *     cadres. `jeu` : le cadre et ses séries ; `a` : la part dévoilée du premier tracé, `b` : celle des suivants, de 0 à 1 ;
 *     `val` : ce qui s'écrit une fois la réponse donnée. À l'entrée, seul le départ est visible.
 *   · `urne` (denombrement-scenes-b.js) : `gam`, dix gamètes possibles et la courbe que l'élève trace ; `boites`, des colonies
 *     dans des boîtes (`col`) ; `pop`, vingt survivants et leurs quarante allèles (`al`).
 * Les séries sont calculées par evolution-populations-outils.js.
 */
import { PLAT, RECESSIF, DERIVE, SERRES, FIXES, ILE, ILES_A, ILES_B, ATOLL, AILES, PING, PETITE, lisse, clamp, lerp, fr } from "./evolution-populations-outils.js";

const f1 = (v) => Number(v).toFixed(1);
const pts = (L) => L.map((v, i) => [i, v]);

export function scenesA(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, bloc } = O;

  /* ============================== generations ============================== */
  const UN = { x0: 140, x1: 950 }, GAU = { x0: 110, x1: 470 }, DRO = { x0: 580, x1: 940 };
  const fB = "fréquence de B", fb = "fréquence de b";
  const JEUX = {
    plat: { C: [{ ...UN, G: 10, pas: 2, y: fB, L: [PLAT], dep: 0.7 }] },
    recessif: { C: [{ ...UN, G: 10, pas: 2, y: fb, L: [RECESSIF], dep: 0.3, fin: RECESSIF[10] }] },
    derive: { C: [{ ...UN, G: 10, pas: 2, y: fB, L: DERIVE, dep: 0.7, sous: -40 }] },
    taille: { C: [{ ...GAU, nt: 10, G: 10, pas: 5, y: "f(B)", L: DERIVE, dep: 0.7, tete: `${PETITE} individus`, la: 1 }, { ...DRO, nt: 10, G: 10, pas: 5, y: "", L: SERRES, dep: 0.7, tete: `1 000 individus` }] },
    fixation: { C: [{ ...UN, G: 100, pas: 20, y: fB, L: FIXES, dep: 0.7, la: 1 }] },
    atoll: { C: [{ ...UN, G: 10, pas: 2, y: "fréquence de l’allèle m", L: [ATOLL], dep: PING.q, max: 0.4, bande: [Math.sqrt(0.05), Math.sqrt(0.1)] }] },
    ile: { C: [{ ...UN, G: 40, pas: 10, y: fB, L: [ILE.L], dep: ILE.p0, ref: ILE.pc, sous: 44 }] },
    deux: { C: [{ ...GAU, G: 20, pas: 10, y: "f(B)", L: ILES_A, dep: 0.5, la: 1, note: "à gauche", eff: "2 000 individus" }, { ...DRO, G: 20, pas: 10, y: "", L: ILES_B, dep: 0.5, la: 1, note: "à droite", eff: `${PETITE} individus` }] },
    ailes: { C: [{ ...UN, G: 50, pas: 5, nt: 10, y: "fréquence de « ailes vestigiales »", P: [lisse(AILES)], L: [], la: 1 }] },
  };
  const Y0 = 600, Y1 = 180;
  scene("generations", {
    p: { jeu: "plat", a: 0, b: 0, val: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {};
      for (const k in JEUX) {
        const gg = (this.G[k] = E("g", {}, g)); gg.__c = JEUX[k].C.map((c) => {
          const M = c.max || 1, X = (v) => c.x0 + ((c.x1 - c.x0) * v) / c.G, Y = (v) => Y0 - ((Y0 - Y1) * v) / M, val = [];
          if (c.bande) { val.push(E("rect", { x: c.x0, y: Y(c.bande[1]), width: c.x1 - c.x0, height: Y(c.bande[0]) - Y(c.bande[1]), class: "ep-bande" }, gg)); val.push(fx(gg, c.x0 + 24, Y(c.bande[1]) - 14, "ce qu’il faut pour 5 à 10 malades sur 100", "ep-p s-ink")); }
          for (let i = 0, nt = c.nt || 4; i <= nt; i++) { const v = (M * i) / nt, yy = Y(v); E("line", { x1: c.x0, y1: yy, x2: c.x1, y2: yy, class: i ? "k-line" : "k-ink", "stroke-width": i ? 2 : 4 }, gg); fx(gg, c.x0 - 14, yy + 10, fr(v, 2), "ep-p s-ink", "end"); }
          E("line", { x1: c.x0, y1: Y0, x2: c.x0, y2: Y1 - 14, class: "k-ink", "stroke-width": 4 }, gg);
          for (let v = 0; v <= c.G; v += c.pas) { E("line", { x1: X(v), y1: Y0, x2: X(v), y2: Y0 + 10, class: "k-ink", "stroke-width": 4 }, gg); fx(gg, X(v), Y0 + 44, String(v), "ep-p s-ink", "middle"); }
          if (c.y) fx(gg, c.x0 - 70, Y1 - 36, c.y, "ep-p s-ink");
          fx(gg, c.x1, Y0 + 86, "générations", "ep-p s-dim", "end");
          if (c.ref) { E("line", { x1: c.x0, y1: Y(c.ref), x2: c.x1, y2: Y(c.ref), class: "k-ink", "stroke-width": 4, "stroke-dasharray": "14 10" }, gg); fx(gg, c.x1, Y(c.ref) - 16, `continent : ${fr(c.ref)}`, "ep-p s-ink", "end"); }
          if (c.note) fx(gg, c.x0 + 4, Y0 + 86, c.note, "ep-n s-ink");
          if (c.tete) fx(gg, c.x1, Y1 - 36, c.tete, "ep-n s-ink", "end");
          if (c.eff) val.push(fx(gg, c.x1, Y1 - 36, c.eff, "ep-n s-a", "end"));
          const S = [...c.L.map(pts), ...(c.P || [])], tr = S.map((_, i) => E("polyline", { points: "", class: `${i || c.la ? "k-ink" : "k-a"} nofill`, "stroke-width": i ? 4 : 6, "stroke-linejoin": "round", "stroke-linecap": "round" }, gg));
          if (c.dep != null) { E("circle", { cx: X(0), cy: Y(c.dep), r: 10, class: "s-ink" }, gg); if (!c.la && !c.tete) fx(gg, X(0) + 20, Y(c.dep) + (c.sous || -22), fr(c.dep), "ep-n s-ink"); }
          if (c.fin != null) val.push(fx(gg, X(c.G), Y(c.fin) - 22, `≈ ${fr(c.fin + 1e-9, 2)}`, "ep-n s-a", "end"));
          return { c, X, Y, S, tr, val };
        });
      }
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su);
      for (const k in this.G) {
        const on = k === p.jeu; show(this.G[k], on ? 1 : 0); if (!on) continue;
        this.G[k].__c.forEach(({ c, X, Y, S, tr, val }) => {
          val.forEach((e) => show(e, p.val));
          S.forEach((L, i) => {
            const f = c.la ? 1 : clamp(i ? p.b : p.a, 0, 1), xm = c.G * f, P = []; show(tr[i], f > 0.001 ? 1 : 0); if (f <= 0.001) return;
            for (let j = 0; j < L.length; j++) { if (L[j][0] <= xm) P.push(L[j]); else { const [u, v] = L[j - 1], [s, t] = L[j]; if (xm > u) P.push([xm, lerp(v, t, (xm - u) / (s - u))]); break; } }
            tr[i].setAttribute("points", P.map(([u, v]) => `${f1(X(u))},${f1(Y(v))}`).join(" "));
          });
        });
      }
    },
  });

  /* ============================== urne ============================== */
  // les colonies de la boîte de départ, en coordonnées d'une boîte de rayon 1 ; les deux dernières sont résistantes
  const COL = [[-0.62, -0.18], [-0.35, -0.6], [0.02, -0.72], [0.45, -0.55], [-0.1, -0.3], [0.72, -0.08], [-0.5, 0.28], [-0.12, 0.12], [0.2, 0.42], [-0.28, 0.66], [0.62, 0.36], [0.28, -0.16], [0.34, 0.74]], RES = [4, 10];
  const XU = (g) => 150 + 160 * g, YU = (v) => 640 - 250 * v;
  scene("urne", {
    p: { jeu: "gam", tire: -1, col: 0, ori: 0, al: 0, ti: "", su: "" },
    h: [0.7],
    build(g) {
      this.T = titre(g); this.G = {};
      const U = (this.G.gam = E("g", {}, g));
      E("path", { d: "M150 112 V250 Q150 282 182 282 H818 Q850 282 850 250 V112", class: "k-dim nofill", "stroke-width": 4 }, U);
      this.bo = Array.from({ length: 10 }, (_, i) => { const x = 220 + (i % 5) * 140, y = 152 + Math.floor(i / 5) * 86, gg = E("g", { transform: `translate(${x} ${y})` }, U); return { c: E("circle", { r: 35, class: "cell", "stroke-width": 4 }, gg), o: E("circle", { r: 43, class: "k-a nofill", "stroke-width": 6 }, gg), t: fx(gg, 0, 11, "B", "ep-n s-ink", "middle") }; });
      [0, 0.5, 1].forEach((v, i) => { E("line", { x1: 150, y1: YU(v), x2: 950, y2: YU(v), class: i ? "k-line" : "k-ink", "stroke-width": i ? 2 : 4 }, U); fx(U, 136, YU(v) + 10, fr(v), "ep-p s-ink", "end"); });
      E("line", { x1: 150, y1: 640, x2: 150, y2: 376, class: "k-ink", "stroke-width": 4 }, U); fx(U, 80, 344, "fréquence de B", "ep-p s-ink");
      [0, 1, 2, 3, 4, 5].forEach((k) => fx(U, XU(k), 682, String(k), "ep-p s-ink", "middle")); fx(U, 950, 714, "générations", "ep-p s-dim", "end");
      this.li = E("polyline", { points: "", class: "k-a nofill", "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" }, U);
      this.pt = [0, 1, 2, 3, 4, 5].map((k) => ({ c: E("circle", { cx: XU(k), r: 9, class: "s-ink" }, U), t: fx(U, XU(k) + 6, 0, "", "ep-n s-ink", k === 5 ? "end" : "start") }));
      const B = (this.G.boites = E("g", {}, g)), boite = (x, y, r) => E("circle", { cx: x, cy: y, r, class: "cell", "stroke-width": 5 }, B);
      boite(500, 248, 136); COL.forEach(([x, y]) => E("circle", { cx: 500 + x * 130, cy: 248 + y * 130, r: 11, class: "s-ink" }, B));
      this.ori = RES.map((i) => E("circle", { cx: 500 + COL[i][0] * 130, cy: 248 + COL[i][1] * 130, r: 21, class: "k-a nofill", "stroke-width": 5 }, B));
      bloc(B, 170, 248, "boîte de départ, sans antibiotique", 17);
      this.co = [170, 500, 830].map((x) => { boite(x, 560, 116); return RES.map((i) => E("circle", { cx: x + COL[i][0] * 110, cy: 560 + COL[i][1] * 110, r: 13, class: "s-a" }, B)); });
      fx(B, 500, 428, "trois copies, avec antibiotique", "ep-p s-ink", "middle");
      const P = (this.G.pop = E("g", {}, g)); this.al = [];
      for (let i = 0; i < 20; i++) { const x = 60 + (i % 5) * 180, y = 120 + Math.floor(i / 5) * 140, m = i === 12; E("rect", { x, y, width: 160, height: 116, rx: 12, class: "cell", "stroke-width": 4 }, P); if (m) E("rect", { x, y, width: 160, height: 116, rx: 12, class: "k-a nofill", "stroke-width": 6 }, P);
        const q = fx(P, x + 80, y + 70, m ? "porteur" : "", "ep-n s-ink", "middle"), gg = E("g", {}, P); fx(gg, x + 50, y + 70, "M", "ep-n s-ink", "middle"); fx(gg, x + 110, y + 70, m ? "m" : "M", m ? "ep-n s-a" : "ep-n s-ink", "middle"); this.al.push({ q, gg }); }
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      this.bo.forEach((b, i) => { setFx(b.t, i < Math.round(this.h[this.h.length - 1] * 10) ? "B" : "b"); show(b.o, i === p.tire ? 1 : 0); });
      const h = this.h; this.li.setAttribute("points", h.map((v, k) => `${XU(k)},${f1(YU(v))}`).join(" "));
      this.pt.forEach(({ c, t }, k) => { const v = h[k]; show(c, v == null ? 0 : 1); show(t, v == null ? 0 : 1); if (v == null) return; c.setAttribute("cy", f1(YU(v))); const bas = v > 0 && (h[k + 1] > v || (k === 5 && h[4] > v)); t.setAttribute("y", f1(bas ? Math.min(YU(v) + 40, 636) : YU(v) - 18)); setFx(t, fr(v)); });
      this.co.forEach((L, i) => L.forEach((c) => show(c, clamp(p.col * 3 - i, 0, 1)))); this.ori.forEach((c) => show(c, p.ori));
      this.al.forEach(({ q, gg }) => { show(q, 1 - p.al * 2); show(gg, p.al * 2 - 1); });
    },
  });
}
