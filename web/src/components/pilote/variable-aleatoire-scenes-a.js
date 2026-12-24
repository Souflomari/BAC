/* eslint-disable */
// @ts-nocheck
/**
 * Scène `loi` de « La variable aléatoire » : la figure-clé. Copie ADAPTÉE de `poly`, mode bâtons (biometrie-scenes-a.js) : un bâton
 * est ici une pile de cas de même chance ; les dix tirages viennent de la grille repliée de « Compter un tirage ».
 *
 *   m      « dix » (les dix tirages), « Z » (les buts), « galton » (la planche à clous), « deux » (deux jeux, deux lignes)
 *   ax     0 : les dix cases au milieu ; 1 : elles montent, l'axe des valeurs paraît
 *   range  0 à 10 : les cases vont une à une au-dessus de leur valeur (les trois premières sont posées par l'élève)
 *   cadre  la case encadrée ; s, so : les cases, ou les colonnes, mises en valeur
 *   cpt    0 à 1 : les hauteurs écrites ; trou, une liste (elle ne glisse pas) : la colonne laissée vide ; cpl, 0 à 1 : elle se remplit
 *   moy    0 à 1 : la pointe se pose sous l'axe, au point d'équilibre
 *   b      0 à 16 : les billes descendent, une par chemin ; ec, 0 à 1 : « deux », les écarts au centre
 *   l, lo  une ligne écrite au-dessus des colonnes
 * Avant une réponse, so, cpl, moy, b, ec et lo valent 0 ; `range` ne dépasse pas ce qui est déjà établi.
 */
import { LOIS, PAIRES, ecr } from "./variable-aleatoire-outils";

const NOM = ["R_{1}", "R_{2}", "R_{3}", "B_{1}", "B_{2}"];
/** les dix cases, dans l'ordre où elles se rangent : R₁B₂, B₁B₂ et R₂R₃ d'abord, posées par l'élève */
export const CASES = (() => {
  const cle = ([a, b]) => `${a}${b}`, tete = ["04", "34", "12"];
  const L = PAIRES.map((t, i) => ({ t, i, nom: NOM[t[0]] + NOM[t[1]], v: t.filter((k) => k < 3).length }));
  const un = L.filter((x) => tete.includes(cle(x.t))).sort((a, b) => tete.indexOf(cle(a.t)) - tete.indexOf(cle(b.t))), reste = L.filter((x) => !tete.includes(cle(x.t)));
  const h = {};
  return [...un, ...reste].map((x) => ({ ...x, h: (h[x.v] = (h[x.v] ?? -1) + 1) }));
})();
export const RR = CASES.map((x, k) => (x.v === 2 ? k : -1)).filter((k) => k >= 0);
/** les seize chemins de la planche : 0 à gauche, 1 à droite, et la place de chaque bille dans sa case */
const BILLES = (() => {
  const O = [6, 3, 9, 12, 1, 5, 10, 14, 0, 7, 11, 2, 13, 15, 8, 4], h = {};
  return O.map((n) => { const c = [8, 4, 2, 1].map((q) => (n & q ? 1 : 0)), k = c.reduce((a, b) => a + b, 0); return { c, k, h: (h[k] = (h[k] ?? -1) + 1) }; });
})();

export function scenesA(ctx, O) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1), doux = (x) => x * x * (3 - 2 * x);
  const AX = 560, H = 50, W = 124;
  const colonnes = (n) => { const dx = n === 3 ? 250 : 190; return Array.from({ length: n }, (_, i) => 520 + (i - (n - 1) / 2) * dx); };

  scene("loi", {
    p: { m: "dix", ax: 0, range: 0, cadre: -1, s: [], so: 0, cpt: 0, trou: [], cpl: 0, moy: 0, b: 0, ec: 0, l: "", lo: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      // l'axe et ses valeurs, communs aux colonnes
      this.A = E("g", {}, g);
      this.ax = E("line", { x1: 150, y1: AX + 1, x2: 890, y2: AX + 1, class: "k-ink", "stroke-width": 4 }, this.A);
      this.nx = fx(this.A, 84, AX + 46, "", "s-dim va-f", "middle", 36);
      this.v = Array.from({ length: 5 }, () => fx(this.A, 0, AX + 46, "", "s-ink va-f", "middle", 38));
      this.c = Array.from({ length: 5 }, () => fx(g, 0, 0, "", "s-ink va-f", "middle", 36));
      this.vide = fx(g, 0, AX - 22, "?", "s-ink va-f", "middle", 72); // pas de cadre : sa hauteur donnerait la réponse
      this.pt = E("g", {}, g); E("path", { d: "M0 0 L20 30 H-20 Z", class: "s-a" }, this.pt); this.ptt = fx(this.pt, -28, 38, "", "s-a va-f", "end", 36);
      this.l = fx(g, 500, 156, "", "s-ink va-f", "middle", 35);
      // les dix tirages ; la première à se ranger est devant
      this.D = E("g", {}, g); this.d = [];
      for (let k = CASES.length - 1; k >= 0; k--) { const G = E("g", {}, this.D); this.d[k] = { G, r: E("rect", { x: -W / 2, y: -H / 2 + 1, width: W, height: H - 2, rx: 6, class: "cell va-cadre" }, G), t: fx(G, 0, 12, CASES[k].nom, "s-ink va-f", "middle", 35) }; }
      // les cas de Z
      this.Z = E("g", {}, g); this.z = [];
      const cz = colonnes(4); LOIS.Z.n.forEach((n, i) => { for (let h = 0; h < n; h++) this.z.push({ i, r: E("rect", { x: cz[i] - W / 2, y: AX - (h + 1) * H + 1, width: W, height: H - 2, rx: 6, class: "cell va-cadre" }, this.Z) }); });
      // la planche à clous
      this.P = E("g", {}, g);
      for (let r = 0; r < 4; r++) for (let q = 0; q <= r; q++) E("circle", { cx: 500 + (q - r / 2) * 130, cy: 150 + r * 46, r: 8, class: "s-ink" }, this.P);
      for (let q = 0; q < 6; q++) E("line", { x1: 500 + (q - 2.5) * 130, y1: 345, x2: 500 + (q - 2.5) * 130, y2: AX, class: "k-dim", "stroke-width": 3 }, this.P);
      E("line", { x1: 110, y1: AX + 1, x2: 890, y2: AX + 1, class: "k-ink", "stroke-width": 4 }, this.P);
      this.bi = BILLES.map(() => E("circle", { r: 18, class: "s-a" }, this.P));
      this.ga = LOIS.galton.n.map((n, k) => fx(this.P, 500 + (k - 2) * 130, AX + 48, ecr([n, 16]), "s-ink va-f", "middle", 36));
      // deux jeux
      this.J = E("g", {}, g);
      this.j = [[LOIS.un, 300, "premier jeu"], [LOIS.dix, 560, "second jeu"]].map(([L, y, nom]) => {
        const X = (v) => 500 + v * 37;
        fx(this.J, 60, y - 158, nom, "s-dim va-f", "start", 34);
        E("line", { x1: 80, y1: y, x2: 920, y2: y, class: "k-ink", "stroke-width": 4 }, this.J);
        E("line", { x1: 500, y1: y - 130, x2: 500, y2: y + 12, class: "k-dim", "stroke-width": 3, "stroke-dasharray": "6 7" }, this.J);
        const eT = L.x.map((v) => {
          const x = X(v), w = 44; E("rect", { x: x - w / 2, y: y - 90, width: w, height: 88, rx: 4, class: "cell va-cadre" }, this.J);
          fx(this.J, x, y - 104, "1/2", "s-ink va-f", "middle", 34); fx(this.J, x + (Math.abs(v) < 2 ? v * 22 : 0), y + 44, v > 0 ? `+${v}` : `−${-v}`, "s-ink va-f", "middle", 36);
          return { x, t: E("line", { y1: y - 30, y2: y - 30, x1: 500, class: "k-a", "stroke-width": 7 }, this.J) };
        });
        return eT;
      });
    },
    render() {
      const p = this.p, m = p.m, dix = m === "dix", z = m === "Z", col = dix || z, ax = dix ? u01(p.ax) : 1, so = u01(p.so);
      this.T.set(p.ti, p.su); show(this.D, dix ? 1 : 0); show(this.Z, z ? 1 : 0); show(this.P, m === "galton" ? 1 : 0); show(this.J, m === "deux" ? 1 : 0); show(this.A, col ? ax : 0);
      setFx(this.l, p.l); show(this.l, col ? u01(p.lo) : 0);
      const L = z ? LOIS.Z : LOIS.X, X = colonnes(L.x.length);
      setFx(this.nx, z ? "*Z* =" : "*X* =");
      this.v.forEach((t, i) => { const a = col && i < L.x.length; show(t, a ? 1 : 0); if (a) { setFx(t, String(L.x[i])); t.setAttribute("x", f1(X[i])); } });
      const cpl = u01(p.cpl);
      this.c.forEach((t, i) => { const a = col && i < L.x.length; show(t, a ? u01(p.cpt) * (p.trou.includes(i) ? cpl : 1) * (dix ? u01(p.range - 9) : 1) : 0); if (a) { setFx(t, ecr([L.n[i], L.d])); t.setAttribute("x", f1(X[i])); t.setAttribute("y", f1(AX - L.n[i] * H - 14)); t.setAttribute("class", `va-f ${z && so > 0.02 && p.s.includes(i) ? "s-a" : "s-ink"}`); } });
      const tr = z && p.trou.length ? 1 - cpl : 0; show(this.vide, tr); if (tr) this.vide.setAttribute("x", f1(X[p.trou[0]]));
      if (z) this.z.forEach(({ i, r }) => { show(r, p.trou.includes(i) ? cpl : 1); r.setAttribute("class", `cell va-cadre${so > 0.02 && p.s.includes(i) ? " hl-a" : ""}`); });
      // la pointe
      const [en, ed] = [L.x.reduce((s, x, i) => s + x * L.n[i], 0), L.d], ex = X[0] + (en / ed - L.x[0]) * (X[1] - X[0]), mo = u01(p.moy);
      show(this.pt, col ? mo : 0); this.pt.setAttribute("transform", `translate(${f1(ex)} ${f1(AX + 5 + 24 * (1 - mo))})`); setFx(this.ptt, String(en / ed).replace(".", ","));
      if (dix) {
        const ec = lerp(1.3, 1, ax);
        this.d.forEach((d, k) => {
          const c = CASES[k], t = doux(u01(p.range - k)), q = c.i % 5, r = Math.floor(c.i / 5);
          const gx = 500 + (q - 2) * lerp(178, 136, ax), gy = lerp(290, 152, ax) + r * lerp(110, 60, ax);
          const x = lerp(gx, X[c.v], t), y = lerp(gy, AX - (c.h + 0.5) * H, t);
          d.G.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) scale(${lerp(ec, 1, t).toFixed(3)})`);
          d.r.setAttribute("class", `cell va-cadre${p.cadre === k || (so > 0.02 && p.s.includes(k)) ? " hl-a" : ""}`);
        });
      }
      if (m === "galton") {
        this.bi.forEach((c, i) => {
          const B = BILLES[i], t = u01((p.b - i * 0.8) / 4) * 5, r = Math.min(4, Math.floor(t)), f = t - r;
          const cx = (n) => 500 + (B.c.slice(0, n).reduce((a, b) => a + (b ? 1 : -1), 0)) * 65, cy = (n) => 126 + n * 46, fin = AX - 20 - B.h * 38;
          const a = Math.max(0, r - 0), x = t >= 5 ? cx(4) : r === 0 ? 500 : lerp(cx(a - 1), cx(a), f), y = t >= 5 ? fin : r === 0 ? lerp(116, cy(0), f) : r < 4 ? lerp(cy(a - 1), cy(a), f) : lerp(cy(3), fin, f);
          c.setAttribute("cx", f1(x)); c.setAttribute("cy", f1(y)); show(c, u01(t * 4));
        });
        this.ga.forEach((t) => show(t, u01(p.cpt) * u01(p.b - 15))); // au retour en arrière, les fractions partent avec les billes
      }
      if (m === "deux") this.j.forEach((e) => e.forEach(({ x, t }) => { t.setAttribute("x2", f1(lerp(500, x, u01(p.ec)))); show(t, p.ec > 0.01 ? 1 : 0); }));
    },
  });
}
