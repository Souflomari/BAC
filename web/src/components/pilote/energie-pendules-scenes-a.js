/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'énergie des pendules », première partie : la scène `mobile`.
 *
 * Elle reprend tout le jeu `pendule` de la leçon « Les pendules » (`jeuPendule`, décors torsion, pesant, spirale…) et ajoute
 * trois décors, tous fonction de leurs paramètres :
 *
 *   dec     "tour"    la barre lancée d'en bas, calculée sans approximation. ws : les vitesses de départ « 5;10 » (rad·s⁻¹), une par
 *                     lancer ; tps : la durée de chaque lancer « 0.81;1.7 » (s) ; av : 0 → 1 le premier lancer, 1 → 2 le second ;
 *                     hau : l'angle atteint par le premier lancer, marqué une fois atteint
 *                     dep : ce qu'on donne au départ, si ce n'est pas la vitesse (« E_c = 3,5 J »)
 *                     py : décalage de la figure vers le bas (négatif : vers le haut)
 *           "monte"   la barre écartée de X : G, G₀, d ; rv (0 → 1) la hauteur gagnée ; lh son nom
 *           "bille"   la bille au bout de son fil, lâchée de X ; av : de la gauche au point le plus bas ; Tf (0 → 1) la tension
 */
import { fr, lancee, DEG } from "./energie-pendules-outils";
import { posExacte } from "./pendules-outils";
import { jeuPendule } from "./pendules-scenes-a";

const PI = Math.PI;

/** l'inverse de l'adoucissement du lecteur commun : le mouvement avance à un rythme régulier */
export const inv = (k) => (k < 0.5 ? Math.cbrt(k / 4) : 1 - Math.cbrt(2 * (1 - k)) / 2);
/** quel lancer, et depuis combien de temps */
export function lancer(p) {
  const T = String(p.tps).split(";").map(Number), W = String(p.ws).split(";").map(Number), n = Math.min(T.length, W.length);
  const a = Math.min(n, Math.max(0, p.av)), i = Math.min(n - 1, Math.max(0, Math.ceil(a) - 1));
  return { i, w: W[i], t: T[i] * inv(Math.min(1, Math.max(0, a - i))), T: T[i] };
}

export function scenesA(ctx, O, D) {
  const { E, scene, clamp } = ctx;
  const { lab, setFx } = O;
  const { L, setL, setC, setT, fleche, ou } = D;
  const f1 = (x) => x.toFixed(1), op = (e, v) => { e.style.opacity = ou(v); };
  const J = jeuPendule(ctx, O, D);

  const plafond = (g, cx, y, w) => { const n = Math.round((2 * w) / 26); E("path", { d: `M${cx - w} ${y}H${cx + w}` + Array.from({ length: n }, (_, i) => `M${f1(cx - w + 6 + (i * 2 * w) / n)} ${y}l12 -13`).join(""), class: "k-ink nofill", "stroke-width": 3 }, g); };
  const barre = (parent, l, w = 22, cls = "cell k-ink") => { const g = E("g", {}, parent); E("rect", { x: -w / 2, y: -w / 2, width: w, height: l + w / 2, rx: 5, class: cls, "stroke-width": 3.5 }, g); return g; };
  const tourner = (g, x, y, th) => g.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${(-th * DEG).toFixed(2)})`);
  /** un arc compté depuis la verticale du bas, vers la droite */
  const arc = (x, y, r, a, b) => { let d = ""; const n = Math.max(12, Math.round(Math.abs(b - a) * 24)); for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n; d += `${i ? "L" : "M"}${f1(x + r * Math.sin(t))} ${f1(y + r * Math.cos(t))}`; } return d; };

  const DEC = {
    tour: {
      build(g, t) {
        const x = (t.x = 430), y = (t.y = 392), l = (t.l = 240);
        L(g, "k-dim", 2.5, x, y, x, y + l + 40, { "stroke-dasharray": "8 8" });
        t.f = E("g", {}, g); E("rect", { x: -11, y: -11, width: 22, height: l + 11, rx: 5, class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "9 7" }, t.f);
        t.tr = E("path", { class: "k-a nofill", "stroke-width": 5, "stroke-linecap": "round" }, g);
        t.b = barre(g, l); E("circle", { cy: l / 2, r: 7, class: "s-ink" }, t.b); E("circle", { cx: x, cy: y, r: 9, class: "s-ink" }, g);
        t.la = lab(g, 0, 0, "", "nw-g s-ink", "start"); t.v = lab(g, 700, 634, "", "nw-g s-ink", "start"); t.vl = lab(g, 700, 594, "lancée à", "nw-l s-ink", "start");
        t.fl = fleche(g, "ink", 6);
      },
      render(p, t) {
        t.gr.setAttribute("transform", p.py ? `translate(0 ${p.py})` : "");
        const { x, y, l } = t, n = lancer(p), th = p.av > 0 ? lancee(n.w, n.t) : 0, r = l + 34;
        tourner(t.b, x, y, th);
        // la trace : l'angle le plus grand déjà atteint, au plus un tour
        let mx = 0; if (p.av > 0) for (let i = 0; i <= 60; i++) mx = Math.max(mx, lancee(n.w, (n.t * i) / 60));
        const fini = mx > 2 * PI, premier = n.i === 0; t.tr.setAttribute("d", mx > 0.03 ? arc(x, y, r, 0, Math.min(mx, 2 * PI - 0.001)) : "");
        const vu = p.hau > 0 && (n.i > 0 || (premier && p.av > 0 && mx > p.hau - 0.01)); t.f.style.opacity = vu ? 1 : 0; tourner(t.f, x, y, p.hau);
        const h = p.hau, q = [x + (l + 62) * Math.sin(h), y + (l + 62) * Math.cos(h)]; setT(t.la, q[0], q[1] + 10); setFx(t.la, vu ? `${fr(h * DEG, 0)}°` : "");
        setFx(t.v, p.dep || `${fr(n.w, 0)} rad·s⁻¹`); setFx(t.vl, p.dep ? "lancée avec" : "lancée à");
        const dep = p.av < 0.001 || (p.av > 0.999 && p.av < 1.001 && p.pret > 0.5) ? 1 : 0; t.fl.set(x + 20, y + l - 10, x + 20 + 12 * n.w, y + l - 10, 18); op(t.fl.g, dep);
        t.tr.style.opacity = fini || premier || n.i ? 1 : 0;
      },
    },

    monte: {
      build(g, t) {
        const x = (t.x = 400), y = (t.y = 170), d = (t.d = 250);
        plafond(g, x, y - 34, 60); L(g, "k-ink", 3, x, y - 34, x, y);
        L(g, "k-dim", 2.5, x, y, x, y + 2 * d + 14, { "stroke-dasharray": "8 8" });
        t.b = barre(g, 2 * d); t.G0 = E("circle", { cx: x, cy: y + d, r: 8, class: "cell k-ink", "stroke-width": 3 }, g); lab(g, x - 22, y + d + 46, "G_{0}", "nw-g s-ink", "end");
        t.arc = E("path", { class: "k-ink nofill", "stroke-width": 3.5 }, g); t.th = lab(g, 0, 0, "*θ*", "nw-g s-ink", "middle");
        E("circle", { cx: x, cy: y, r: 9, class: "s-ink" }, g); lab(g, x - 24, y + 10, "(Δ)", "nw-g s-ink", "end");
        t.G = E("circle", { r: 8, class: "s-ink" }, g); t.lG = lab(g, 0, 0, "G", "nw-g s-ink", "middle"); t.ld = lab(g, 0, 0, "*d*", "nw-g s-ink", "middle");
        t.h1 = L(g, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "5 8" }); t.h2 = L(g, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "5 8" });
        t.h = L(g, "k-a", 8, 0, 0, 0, 0, { "stroke-linecap": "butt" }); t.lh = lab(g, 0, 0, "", "nw-g s-a", "end"); t.c = L(g, "k-ink", 5, 0, 0, 0, 0, { "stroke-linecap": "butt" }); t.lc = lab(g, 0, 0, "*d*·cos *θ*", "nw-g s-ink", "end");
      },
      render(p, t) {
        const { x, y, d } = t, th = p.X, s = Math.sin(th), c = Math.cos(th), G = [x + d * s, y + d * c], v = ou(p.rv);
        tourner(t.b, x, y, th); setC(t.G, G[0], G[1]); setT(t.lG, G[0] + 38 * c, G[1] - 38 * s + 8); setT(t.ld, x + 0.5 * d * s + 36 * c, y + 0.5 * d * c - 36 * s + 8);
        t.arc.setAttribute("d", th > 0.08 ? arc(x, y, 92, 0, th) : ""); setT(t.th, x + 122 * Math.sin(th / 2), y + 122 * Math.cos(th / 2) + 8); op(t.th, th > 0.35 ? 1 : 0);
        const xh = x - 92; setL(t.h1, xh - 14, G[1], G[0], G[1]); setL(t.h2, xh - 14, y + d, x, y + d); op(t.h1, v); op(t.h2, v);
        setL(t.h, xh, y + d, xh, y + d - d * (1 - c) * v); op(t.h, v); setL(t.c, xh, y, xh, G[1]); op(t.c, p.rc);
        setFx(t.lh, p.lh); setT(t.lh, xh - 18, y + d - (d * (1 - c)) / 2 + 10); op(t.lh, p.rv > 0.9 ? 1 : 0); setT(t.lc, xh - 18, y + (d * c) / 2 + 30); op(t.lc, p.rc > 0.9 ? 1 : 0);
      },
    },

    bille: {
      build(g, t) {
        const x = (t.x = 480), y = (t.y = 150), l = (t.l = 370);
        plafond(g, x, y, 80); E("path", { d: arc(x, y, l, -1.05, 1.05), class: "k-dim nofill", "stroke-width": 2, "stroke-dasharray": "6 9" }, g);
        t.f = L(g, "k-ink", 3.5, x, y, 0, 0); t.b = E("circle", { r: 20, class: "s-ink" }, g); E("circle", { cx: x, cy: y, r: 7, class: "s-ink" }, g);
        t.P = fleche(g, "ink", 7); t.lP = lab(g, 0, 0, "*P⃗*", "nw-g s-ink", "start"); t.T = fleche(g, "a", 7); t.lT = lab(g, 0, 0, "*T⃗*", "nw-g s-a", "start");
      },
      render(p, t) {
        const { x, y, l } = t, th = -posExacte({ X: p.X, T: p.T }, Number(p.tps) * inv(clamp(p.av, 0, 1))), q = [x + l * Math.sin(th), y + l * Math.cos(th)], u = 108;
        setL(t.f, x, y, q[0], q[1]); setC(t.b, q[0], q[1]);
        t.P.set(q[0], q[1], q[0], q[1] + u, 18); setT(t.lP, q[0] + 24, q[1] + u - 4);
        const lT = u * p.kT; t.T.set(q[0], q[1], q[0], q[1] - lT * ou(p.Tf), 18); op(t.T.g, p.Tf); setT(t.lT, q[0] + 24, q[1] - lT + 34); op(t.lT, p.Tf > 0.9 ? 1 : 0);
      },
    },
  };

  scene("mobile", {
    p: { tit: "", sub: "", ...J.p, ws: "5", dep: "", py: 0, hau: 0, pret: 0, rc: 0, lh: "", Tf: 0, kT: 1 },
    build(g) {
      this.ti = O.titre(g, "", ""); this.jp = E("g", {}, g); J.build(this.jp, this); this.ep = {};
      // SM 2019 N : une tige massive, son centre G à la distance ℓ de l'axe (dans « Les pendules », c'est une boule au bout d'une tige)
      const sp = this.pe.spirale; sp.m.textContent = ""; E("rect", { x: -11, y: -sp.l, width: 22, height: sp.l + 12, rx: 5, class: "cell k-ink", "stroke-width": 3.5 }, sp.m);
      E("circle", { cy: -sp.l / 2, r: 8, class: "s-ink" }, sp.m); E("circle", { r: 9, class: "s-ink" }, sp.m); setFx(sp.lL, "*ℓ*"); setFx(sp.lm, "G");
      Object.keys(DEC).forEach((k) => { const t = (this.ep[k] = { gr: E("g", {}, g) }); DEC[k].build(t.gr, t); });
    },
    render() {
      const k = this.p.dec, moi = !!DEC[k];
      this.jp.style.display = moi ? "none" : ""; Object.keys(DEC).forEach((n) => { this.ep[n].gr.style.display = n === k ? "" : "none"; });
      if (moi) DEC[k].render(this.p, this.ep[k]); else J.render(this);
      if (k === "spirale") {
        const t = this.pe.spirale, th = this.p.X, q = (r, a, e = 0) => [t.cx + r * Math.sin(a) + e * Math.cos(a), t.cy - r * Math.cos(a) + e * Math.sin(a)], a = q(104, 0), b = q(104, th), h = q(136, th / 2);
        t.arc.setAttribute("d", `M${a[0]} ${a[1]}A104 104 0 0 1 ${b[0].toFixed(1)} ${b[1].toFixed(1)}`); setT(t.lth, h[0], h[1] + 8);
        const g = q(t.l / 2, th, 26), m = q(t.l * 0.28, th, 30); setT(t.lm, g[0], g[1] + 10); setT(t.lL, m[0], m[1] + 10);
        t.c.set(t.cx, t.cy, t.l + 52, Math.PI / 2 - th + 0.04, Math.PI / 2 - th + 0.44);   // le ressort l'emporte : flèche deux fois plus longue
        setT(t.lc, t.cx - 90, t.cy - t.l - 34);
      }
      if (k === "torsion" && !this.p.gx && Math.abs(this.p.X) < 0.7) { const t = this.pe.torsion; t.lth.setAttribute("y", String((this.p.f2 ? 330 : 400) + 40)); }   // sous la ligne : un petit angle ne laisse pas la place
      this.ti.set(this.p.tit, this.p.sub);
    },
  });
}
