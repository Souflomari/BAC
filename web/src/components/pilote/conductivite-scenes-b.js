/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La conductivité d'une solution », seconde partie.
 *   `barres`      jeu 'lam' : un λ par ligne ; jeu 'pile' : les parts λ[X] bout à bout, une solution par ligne
 *                 (k : la liste ; m 0 → 1 : les barres poussent ; f 0 → 1 : l'avancement, pour le sujet 2010)
 *   `avancement`  le tableau du sujet 2010 (deux lignes) ; fx : la case regardée
 *   `bac`         des lignes de calcul, posées une à une (x1 à x4)
 *   `quiz`, `end` le bilan (repris de integrales-sm-2-scenes-c.js)
 */
import { L, NOM, fr } from "./conductivite-outils";

export function scenesB(ctx, O, LIGNES, COPIES, FIN) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab } = O;

const ES = (q) => (q === "oh" ? L.ho : L[q]);
const PILES = {
  trois: { unite: 100, l: [["eau salée", ["na", "cl"]], ["soude", ["na", "ho"]], ["acide chlorhydrique", ["h3o", "cl"]]] },
  soude: { l: [["soude", ["na", "ho"]]] },
  s10: { l: [["au début", ["na", "oh"]], ["plus tard", ["na", "oh", "hcoo"]]] },
};
const X0 = 70, ECH = 17000, HB = 62;
scene("barres", {
  p: { jeu: "lam", k: "", m: 1, f: 0, mt: 0, t: "", s: "" },
  build(g) {
    this.ti = titre(g, "", "");
    this.lam = E("g", {}, g);
    this.l = [0, 1, 2, 3].map((i) => { const y = 205 + i * 112; return { y, n: lab(this.lam, 190, y + 10, "", "cd-t s-ink", "end", 36), r: E("rect", { x: 215, y: y - 28, height: 56, class: "f-b k-ink", "stroke-width": 2.5 }, this.lam), v: lab(this.lam, 0, y + 10, "", "s-ink", "start", 32) }; });
    this.pil = E("g", {}, g);
    this.s = [0, 1, 2].map(() => { const gg = E("g", {}, this.pil); return { g: gg, n: lab(gg, X0, 0, "", "s-ink", "start", 32), seg: [0, 1, 2].map(() => ({ r: E("rect", { height: HB, "stroke-width": 2.5 }, gg), t: lab(gg, 0, 0, "", "cd-t s-ink", "middle", 30) })), v: lab(gg, 0, 0, "", "cd-t s-ink", "start", 32) }; });
  },
  render() {
    const p = this.p, m = clamp(p.m, 0, 1), lam = p.jeu === "lam";
    show(this.lam, lam ? 1 : 0); show(this.pil, lam ? 0 : 1); this.ti.set(p.t, p.s);
    if (lam) {
      const qs = p.k ? p.k.split(",") : [];
      this.l.forEach((c, i) => {
        const q = qs[i]; [c.n, c.r, c.v].forEach((e) => show(e, q ? 1 : 0)); if (!q) return;
        const w = (ES(q) / L.h3o) * 600 * m; c.r.setAttribute("width", Math.max(0, w).toFixed(1)); setFx(c.n, NOM[q]);
        setFx(c.v, `${fr(ES(q) * 1e3, q === "h3o" || q === "ho" ? 1 : 2)}`); c.v.setAttribute("x", (228 + w).toFixed(1)); show(c.v, clamp(m * 4 - 3, 0, 1));
      });
      return;
    }
    const P = PILES[p.k] || PILES.trois, n = P.l.length, pas = n === 3 ? 165 : 200, y0 = n === 1 ? 320 : 180;
    this.s.forEach((c, i) => {
      const e = P.l[i]; show(c.g, e ? 1 : 0); if (!e) return;
      const y = y0 + i * pas; c.n.setAttribute("y", y); setFx(c.n, e[0]);
      let x = X0, tot = 0;
      c.seg.forEach((s, j) => {
        const q = e[1][j], part = !q ? 0 : p.k === "s10" && i === 1 ? (q === "oh" ? 1 - p.f : q === "hcoo" ? p.f : 1) : 1;
        const w = q ? ES(q) * part * ECH * m : 0; tot += q ? ES(q) * part : 0;
        show(s.r, w > 0.5 ? 1 : 0); show(s.t, w > 74 ? 1 : 0);
        s.r.setAttribute("x", x.toFixed(1)); s.r.setAttribute("y", y + 18); s.r.setAttribute("width", w.toFixed(1)); s.r.setAttribute("class", q === "h3o" ? "f-a k-a" : q === "na" ? "f-b k-ink" : q === "hcoo" ? "f-a k-ink" : "s-bg k-ink");
        s.t.setAttribute("x", (x + w / 2).toFixed(1)); s.t.setAttribute("y", y + 59); setFx(s.t, q ? NOM[q] : "");
        x += w;
      });
      setFx(c.v, P.unite ? fr(tot * 10, 3) : ""); c.v.setAttribute("x", (x + 14).toFixed(1)); c.v.setAttribute("y", y + 59); show(c.v, P.unite ? clamp(m * 4 - 3, 0, 1) : 0);
    });
  },
});

/* ---------- le tableau d'avancement du sujet 2010 ---------- */
const COLS = ["HCO_{2}CH_{3}", "OH^{−}", "HCO_{2}^{−}", "CH_{3}OH"], TAB = [["*n*_{B}", "*n*_{B}", "0", "0"], ["*n*_{B} − *x*", "*n*_{B} − *x*", "*x*", "*x*"]];
scene("avancement", {
  p: { fx: -1, t: "", s: "", x1: 0, l: "" },
  build(g) {
    this.ti = titre(g, "", "");
    const X = [270, 470, 670, 870];
    COLS.forEach((c, j) => { E("rect", { x: X[j] - 97, y: 170, width: 194, height: 74, class: "cell" }, g); lab(g, X[j], 218, c, "cd-t s-ink", "middle", 30); });
    this.c = TAB.flatMap((r, i) => { lab(g, 40, 310 + i * 90, i ? "à *t*" : "à *t* = 0", "s-ink", "start", 30); return r.map((v, j) => { const q = E("rect", { x: X[j] - 97, y: 262 + i * 90, width: 194, height: 74, class: "cell" }, g); lab(g, X[j], 309 + i * 90, v, "s-ink", "middle", 32); return q; }); });
    this.b = lab(g, 500, 530, "", "cd-t s-ink", "middle", 36);
  },
  render() { const p = this.p; this.ti.set(p.t, p.s); this.c.forEach((r, i) => r.setAttribute("class", i === Math.round(p.fx) ? "cell hl-a" : "cell")); setFx(this.b, p.l); show(this.b, clamp(p.x1, 0, 1)); },
});

/* ---------- des lignes de calcul ---------- */
scene("bac", {
  p: { k: "", x1: 1, x2: 1, x3: 0, x4: 0 },
  build(g) { this.ti = titre(g, "", ""); this.l = [0, 1, 2, 3].map((i) => lab(g, 500, 230 + i * 100, "", i < 2 ? "s-ink" : "cd-t s-a", "middle", 38)); },
  render() {
    const p = this.p, D = LIGNES[p.k] || { t: "", s: "", l: [] };
    this.ti.set(D.t, D.s);
    this.l.forEach((t, i) => { setFx(t, D.l[i] || ""); t.setAttribute("class", D.r != null && i >= D.r ? "cd-t s-a" : "s-ink"); show(t, D.l[i] ? clamp(p[`x${i + 1}`], 0, 1) : 0); });
  },
});

scene("quiz", {
  p: { pas: 0, qi: 0, rv: 0 },
  build(g) {
    this.tag = lab(g, 500, 130, "", "s-c", "middle", 30);
    this.big = [0, 1, 2].map((i) => lab(g, 500, 220 + i * 80, "", "s-ink", "middle", 38));
    this.ls = [0, 1].map((i) => lab(g, 500, 490 + i * 66, "", "cd-t s-a", "middle", 34));
  },
  render() {
    const q = COPIES[Math.round(this.p.qi)]; setFx(this.tag, q.tag);
    this.big.forEach((t, i) => setFx(t, q.copie[i] || ""));
    this.ls.forEach((t, i) => { setFx(t, q.lignes[i] || ""); show(t, q.lignes[i] ? clamp(this.p.rv - i, 0, 1) : 0); });
  },
});
scene("end", {
  p: { n: 0 },
  build(g) {
    lab(g, 60, 90, "Ce que tu as compris", "cd-t s-ink cd-fin-item", "start", 36);
    this.items = FIN.map((l, i) => { const gg = E("g", { class: "cd-fin-item" }, g), y = 180 + i * 120; lab(gg, 60, y, String(i + 1), "cd-t s-a", "start", 40); lab(gg, 115, y - 4, l[0], "cd-t s-ink", "start", 30); lab(gg, 115, y + 36, l[1], "s-c", "start", 28); return gg; });
  },
  render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
});
}
