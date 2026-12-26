/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le génie génétique », la figure-clé : `coupe` (deux brins de lettres, le site, la coupure en
 * décalé, les bouts collants, la jonction de deux bouts, la molécule recombinée) et `boites` (les bactéries,
 * celles qui portent le plasmide, l'antibiotique qui trie).
 *
 * `coupe` est copiée de `expression-genetique-scenes-b.js` (`trans` : deux brins de lettres, barreaux
 * d'appariement, 5′ / 3′ ; `atelier` : zones cliquables). `boites` est copiée de `radioactivite-scenes-b.js`
 * (`des` : une grille dont une part « sort »). Aucun type de scène nouveau. Toute lettre, tout site, toute
 * coupure vient de `genie-genetique-outils.js`.
 */
import { FRAGMENTS, SITES, coupures, jonction, recombine, bouts, BOITES } from "./genie-genetique-outils";

export function scenesB(ctx) {
  const { E, lerp, clamp, ty, show, scene, hooks } = ctx;
  const txt = (parent, x, y, str, cls, anchor) => E("text", { x, y, class: cls, "text-anchor": anchor || "start", text: ty(str) }, parent);
  const YT = 340, YB = 420;

  /* Deux brins de lettres. `spec` : colonnes { h, b, tp, bp } (lettre du haut, lettre du bas, morceau de chacune),
     `esp` : l'espacement. Le dessin rend les lettres, les barreaux, et sait se décaler morceau par morceau. */
  function brins(parent, spec, esp, { fins = true, cls = "t-mid" } = {}) {
    const n = spec.cols.length, x0 = 500 - ((n - 1) * esp) / 2, X = (j) => x0 + j * esp;
    const g = E("g", {}, parent);
    const T = [], B = [], R = [];
    spec.cols.forEach((c, j) => {
      const dots = c.h === "…";
      T.push(c.h ? E("text", { x: X(j), y: YT, class: "mono " + cls + " s-ink", "text-anchor": "middle", text: c.h }, g) : null);
      B.push(c.b ? E("text", { x: X(j), y: YB, class: "mono " + cls + " s-ink", "text-anchor": "middle", text: c.b }, g) : null);
      R.push(c.h && c.b && !dots ? E("line", { x1: X(j), x2: X(j), y1: YT + 16, y2: YB - 34, class: "k-line", "stroke-width": 2 }, g) : null);
    });
    const ext = fins ? [txt(g, x0 - 40, YT, "5′", "t-sous", "middle"), txt(g, X(n - 1) + 40, YT, "3′", "t-sous", "middle"), txt(g, x0 - 40, YB, "3′", "t-sous", "middle"), txt(g, X(n - 1) + 40, YB, "5′", "t-sous", "middle")] : [];
    const dernier = (cle) => Math.max(...spec.cols.map((c) => (c[cle] == null ? 0 : c[cle])));
    return {
      g, n, X, esp,
      // off(k) -> [dx, dy] du morceau k ; cross(j) -> opacité du barreau qui relie deux morceaux ; libre(j) -> lettre colorée ; ink(c, haut) -> classe
      pose({ off, cross, libre, ink, pairesFausses }) {
        // les étiquettes des bouts suivent le morceau qui les porte
        if (ext.length) {
          const oL = off(0), oTR = off(dernier("tp")), oBR = off(dernier("bp"));
          [[ext[0], oL, x0 - 40, YT], [ext[1], oTR, X(n - 1) + 40, YT], [ext[2], oL, x0 - 40, YB], [ext[3], oBR, X(n - 1) + 40, YB]].forEach(([t, o, x, y]) => { t.setAttribute("x", x + o[0]); t.setAttribute("y", y + o[1]); });
        }
        spec.cols.forEach((c, j) => {
          const oh = c.h ? off(c.tp) : [0, 0], ob = c.b ? off(c.bp) : [0, 0], fr = libre(j, c);
          if (T[j]) { T[j].setAttribute("x", X(j) + oh[0]); T[j].setAttribute("y", YT + oh[1]); T[j].setAttribute("class", "mono " + cls + " " + ink(c, true, fr)); }
          if (B[j]) { B[j].setAttribute("x", X(j) + ob[0]); B[j].setAttribute("y", YB + ob[1]); B[j].setAttribute("class", "mono " + cls + " " + ink(c, false, fr)); }
          if (R[j]) {
            const same = c.tp === c.bp;
            R[j].setAttribute("x1", X(j) + (oh[0] + ob[0]) / 2); R[j].setAttribute("x2", X(j) + (oh[0] + ob[0]) / 2);
            R[j].setAttribute("y1", YT + 16 + (oh[1] + ob[1]) / 2); R[j].setAttribute("y2", YB - 34 + (oh[1] + ob[1]) / 2);
            R[j].style.opacity = same ? 1 : cross(j, c);
          }
        });
      },
    };
  }

  scene("coupe", {
    p: { frag: "A", hl: 0, hl2: 0, cut: 0, lib: 0, pieces: 0, near: 0, bad: 0, gap: 0, lig: 0, sel: -1 },
    build(g) {
      txt(g, 500, 66, "Le fragment d’ADN, brin par brin", "t-titre s-ink", "middle");
      this.sous = txt(g, 500, 96, "", "t-sous", "middle");
      // --- le fragment A ou le gène G : la coupure par EcoRI
      this.vu = {};
      ["A", "G"].forEach((f) => {
        const F = FRAGMENTS[f], co = coupures(f, "EcoRI");
        const nb = (b, j) => b.filter((x) => x <= j).length;
        const cols = F.cols.map((c, j) => ({ ...c, tp: nb(co.tb, j), bp: nb(co.bb, j) }));
        const esp = f === "A" ? 48 : 32;
        const B = brins(g, { cols }, esp, { cls: f === "A" ? "t-big" : "t-mid" });
        const K = co.tb.length + 1;
        // le cadre d'un site, sur le brin du haut puis sur celui du bas
        const cadre = (y, i, h, cls) => E("rect", { x: B.X(i) - esp / 2, y, width: esp * 6, height: h, rx: 3, class: cls + " nofill", "stroke-width": 2.5 }, B.g);
        const v = { f, cols, co, K, B, hl: [], hl2: [], lab: [], arr: [] };
        F.sites.forEach((s) => {
          const eco = s.enz === "EcoRI" && f !== "G"; /* avant la réponse, une même couleur neutre pour tous les sites */
          v.hl.push(cadre(YT - 30, s.i, 50, eco ? "k-a" : "k-ink"));
          if (f === "G") v.lab.push(txt(B.g, B.X(s.i) + (esp * 5) / 2, YT - 42, s.enz, "t-titre " + (eco ? "s-a" : "s-ink"), "middle"));
          if (f === "A") {
            v.hl2.push(cadre(YB - 30, s.i, 50, "k-a"));
            const xa = B.X(s.i) - esp / 2, xb = B.X(s.i + 5) + esp / 2;
            v.arr.push(E("line", { x1: xa, x2: xb, y1: YT - 70, y2: YT - 70, class: "k-ink", "stroke-width": 2.5, "marker-end": "url(#arw)" }, B.g), txt(B.g, xa - 6, YT - 64, "5′", "t-sous", "end"), txt(B.g, xb + 6, YT - 64, "3′", "t-sous"));
            v.arr.push(E("line", { x1: xb, x2: xa, y1: YB + 70, y2: YB + 70, class: "k-ink", "stroke-width": 2.5, "marker-end": "url(#arw)" }, B.g), txt(B.g, xb + 6, YB + 76, "5′", "t-sous"), txt(B.g, xa - 6, YB + 76, "3′", "t-sous", "end"));
          }
        });
        if (f === "G") {
          const xa = B.X(F.cod[0]) - esp / 2, xb = B.X(F.cod[1]) + esp / 2;
          v.cod = E("g", {}, B.g);
          E("rect", { x: xa, y: YT - 120, width: xb - xa, height: 24, class: "reg f-a" }, v.cod); E("rect", { x: xa, y: YT - 120, width: xb - xa, height: 24, class: "k-a nofill", "stroke-width": 2.5 }, v.cod);
          txt(v.cod, (xa + xb) / 2, YT - 134, "partie codante", "t-titre s-a", "middle");
        }
        // les zones cliquables : un nucléotide du brin du haut (manipulation « site »)
        v.hit = f === "A" ? cols.map((c, j) => {
          const r = E("rect", { x: B.X(j) - esp / 2, y: YT - 34, width: esp, height: 60, class: "gg-hit" }, B.g);
          r.addEventListener("click", () => { const st = ctx.etape(); if (st && st.ctl === "site") hooks.onBase && hooks.onBase(j); });
          return r;
        }) : [];
        v.mark = f === "A" ? E("rect", { y: YT - 34, width: esp, height: 60, rx: 3, class: "k-ink nofill", "stroke-width": 2.5, "stroke-dasharray": "4 3" }, B.g) : null;
        this.vu[f] = v;
      });
      // --- la jonction de deux bouts (autre-enzyme) : un morceau de gène coupé par EcoRI, un bout de plasmide coupé par BamHI
      const J = jonction("EcoRI", "BamHI");
      this.J = J;
      this.vj = { B: brins(g, { cols: J.cols }, 58, { cls: "t-big" }), J };
      this.jm = [];
      for (let k = J.libres[0]; k <= J.libres[1]; k++) {
        const x = this.vj.B.X(k), m = E("g", {}, this.vj.B.g);
        E("line", { x1: x - 12, x2: x + 12, y1: (YT + YB) / 2 - 12, y2: (YT + YB) / 2 + 12, class: "k-a", "stroke-width": 4 }, m); E("line", { x1: x + 12, x2: x - 12, y1: (YT + YB) / 2 - 12, y2: (YT + YB) / 2 + 12, class: "k-a", "stroke-width": 4 }, m);
        this.jm.push(m);
      }
      this.jt = [txt(this.vj.B.g, 500 - 215, 250, "gène (EcoRI)", "t-titre s-ink", "middle"), txt(this.vj.B.g, 500 + 215, 250, "plasmide (BamHI)", "t-titre s-ink", "middle")];
      // --- la molécule recombinée (appariement, ligase)
      const Rc = recombine("EcoRI");
      this.Rc = Rc;
      this.vr = { B: brins(g, { cols: Rc.cols }, 44) };
      this.rg = [];
      const xb = (j) => this.vr.B.X(j);
      Rc.tb.forEach((b) => this.rg.push([E("line", { x1: (xb(b - 1) + xb(b)) / 2, x2: (xb(b - 1) + xb(b)) / 2, y1: YT - 24, y2: YT + 18, class: "k-a", "stroke-width": 4 }, this.vr.B.g)]));
      Rc.bb.forEach((b) => this.rg.push([E("line", { x1: (xb(b - 1) + xb(b)) / 2, x2: (xb(b - 1) + xb(b)) / 2, y1: YB - 24, y2: YB + 18, class: "k-a", "stroke-width": 4 }, this.vr.B.g)]));
      txt(this.vr.B.g, xb(1), 250, "plasmide", "t-titre s-dim", "middle");
      txt(this.vr.B.g, xb(8), 250, "gène", "t-titre s-ink", "middle");
      txt(this.vr.B.g, xb(15), 250, "plasmide", "t-titre s-dim", "middle");
      this.recT = txt(this.vr.B.g, 500, 560, "ADN recombiné", "t-cle s-a", "middle");
      this.gapT = txt(this.vr.B.g, 500, 560, "deux coupures par jonction : une sur chaque brin", "t-sous", "middle");
    },
    render() {
      const p = this.p, G = p.frag === "G", pv = Math.round(p.pieces);
      const vue = pv === 2 ? "J" : pv === 3 ? "R" : p.frag;
      this.sous.textContent = ty(vue === "R" ? "les trois morceaux, appariés" : vue === "J" ? "deux bouts face à face" : G ? "un gène et ses sites de coupure" : "un fragment, deux brins");
      ["A", "G"].forEach((f) => show(this.vu[f].B.g, vue === f ? 1 : 0));
      show(this.vj.B.g, vue === "J" ? 1 : 0); show(this.vr.B.g, vue === "R" ? 1 : 0);
      // --- A et G : la coupure par EcoRI
      const v = this.vu[vue === "G" ? "G" : "A"], cut = clamp(p.cut, 0, 1), near = clamp(p.near, 0, 1), sep = cut * (1 - near);
      const D = vue === "G" ? 56 : 104;
      if (vue === "A" || vue === "G") {
        const off = (k) => [(k - (v.K - 1) / 2) * D * sep, v.K === 3 && k === 1 ? -46 * sep : 0];
        v.B.pose({
          off, cross: () => 1 - cut * (1 - near),
          libre: (j, c) => (c.h && c.b && c.tp !== c.bp && p.lib > 0.5 ? 1 : 0),
          ink: (c, haut, fr) => (fr ? "s-a" : G && !c.cod && c.h === "…" ? "s-dim" : "s-ink"),
        });
        v.hl.forEach((r) => show(r, p.hl * (1 - cut))); v.hl2.forEach((r) => show(r, p.hl2 * (1 - cut))); v.lab.forEach((t) => show(t, p.hl * (1 - cut)));
        v.arr.forEach((r) => show(r, p.hl2 * (1 - cut)));
        if (v.cod) { show(v.cod, 1); v.cod.setAttribute("transform", `translate(${(0).toFixed(1)} ${(-46 * sep).toFixed(1)})`); }
        if (v.mark) { const sel = Math.round(p.sel); show(v.mark, sel >= 0 ? 1 : 0); if (sel >= 0) v.mark.setAttribute("x", v.B.X(sel) - v.B.esp / 2); }
        this.vu.A.hit.forEach((h) => { h.style.pointerEvents = vue === "A" ? "all" : "none"; });
      }
      // --- la jonction
      if (vue === "J") {
        const J = this.J, ap = 1 - near;
        this.vj.B.pose({
          off: (k) => [(k ? 1 : -1) * 80 * ap, 0],
          cross: (j) => (J.paires[j - J.libres[0]] && J.paires[j - J.libres[0]].ok ? near : near * 0),
          libre: (j, c) => (c.h && c.b && c.tp !== c.bp ? 1 : 0),
          ink: (c, haut, fr) => (fr ? "s-a" : "s-ink"),
        });
        this.jm.forEach((m, i) => { show(m, J.paires[i].ok ? 0 : p.bad * near); });
        this.jt.forEach((t) => show(t, ap));
      }
      // --- la molécule recombinée
      if (vue === "R") {
        this.vr.B.pose({ off: () => [0, 0], cross: () => 1, libre: () => 0, ink: (c, haut) => ((haut ? c.tp : c.bp) === 1 ? "s-ink" : "s-dim") });
        const g = clamp(p.gap, 0, 1) * (1 - clamp(p.lig, 0, 1));
        this.rg.forEach((r) => r.forEach((e) => show(e, g)));
        show(this.recT, p.lig); show(this.gapT, g * (p.lig < 0.5 ? 1 : 0));
      }
    },
  });

  /* ---------- 6. les bactéries, le plasmide, l'antibiotique ---------- */
  const { cols: BC, rows: BR, n: BN, pl: PL } = BOITES;
  scene("boites", {
    p: { pl: 0, ab: 0 },
    build(g) {
      txt(g, 500, 66, "Des bactéries, après le contact avec les plasmides", "t-titre s-ink", "middle");
      txt(g, 500, 96, "schéma : proportion non réelle", "t-sous", "middle");
      E("rect", { x: 80, y: 130, width: 840, height: 430, rx: 18, class: "reg f-c" }, g); E("rect", { x: 80, y: 130, width: 840, height: 430, rx: 18, class: "k-ink nofill", "stroke-width": 2.5 }, g);
      this.b = [];
      for (let i = 0; i < BN; i++) {
        const r = Math.floor(i / BC), c = i % BC, x = 500 + (c - (BC - 1) / 2) * 100, y = 190 + r * 76, bg = E("g", {}, g);
        E("rect", { x: x - 32, y: y - 15, width: 64, height: 30, rx: 15, class: "cell" }, bg);
        E("path", { d: `M${x - 18} ${y}q9 -9 18 0t18 0`, class: "k-dim nofill", "stroke-width": 2 }, bg);
        const ring = E("circle", { cx: x + 18, cy: y - 22, r: 8, class: "k-a nofill", "stroke-width": 3 }, bg);
        this.b.push({ bg, ring, pl: PL.has(i) });
      }
      this.legPl = E("g", {}, g);
      E("circle", { cx: 250, cy: 612, r: 8, class: "k-a nofill", "stroke-width": 3 }, this.legPl);
      txt(this.legPl, 274, 619, "a reçu un plasmide", "t-sous");
      this.legAb = txt(g, 500, 656, "milieu avec antibiotique : les autres s’arrêtent", "t-sous", "middle");
    },
    render() {
      const p = this.p;
      this.b.forEach((x) => {
        show(x.ring, x.pl ? p.pl : 0);
        x.bg.style.opacity = x.pl ? 1 : 1 - 0.85 * p.ab;
        x.bg.setAttribute("transform", x.pl ? "" : `translate(0 ${(8 * p.ab).toFixed(1)})`);
      });
      show(this.legPl, p.pl); show(this.legAb, p.ab);
    },
  });
}
