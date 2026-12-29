/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le produit vectoriel », première partie.
 *
 *   `dresse`   la figure-clé : deux vecteurs couchés dans un sol en perspective, un troisième qui se dresse. Copie adaptée de
 *              la scène `mat` de la leçon 1 (plans-spheres-scenes-a.js), elle-même tirée du décor `biais` de `mobile`
 *              (particule-chargee-scenes-a.js). Ajoutés : l'angle entre les deux vecteurs, le parallélogramme, une vue de dessus en
 *              vraie grandeur, un vecteur vers le bas ; et le décor `tab` (une chaise, un tabouret, un sol bosselé).
 *   `tranche`  la sphère et le plan de la leçon 1, réduite à ce qui sert ici ; ajouté : un second plan, parallèle au premier.
 *
 * Les figures sont des projections orthogonales exactes : chaque point est placé par ses coordonnées. La longueur du vecteur
 * dressé est proportionnelle à l'aire du parallélogramme. Rien de ce que la question demande n'est dessiné avant (règle M9).
 */
import { fr } from "./radioactivite-outils.js";
import { outilsDessin } from "./mouvement-plan-dessin.js";

/** la projection : l'axe des x vers la droite, tourné de φ, l'œil un peu au-dessus (ψ) */
function vue(phi, psi, U, cx, cy) {
  const sp = Math.sin(phi), cp = Math.cos(phi), ss = Math.sin(psi), cs = Math.cos(psi);
  return {
    P: ([x, y, z]) => { const prof = -sp * x + cp * z; return [cx + U * (cp * x + sp * z), cy - U * (cs * y - ss * prof)]; },
    prof: ([x, y, z]) => cs * (-sp * x + cp * z) + ss * y,
  };
}
const au = ([a, b, h]) => [a, h, -b];                  // le sol (a, b) et la hauteur h, dans le repère de la projection
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- le sol bosselé, la chaise et le tabouret ---------- */
const bosse = (a, b) => 0.13 * Math.sin(2.6 * a + 0.4) + 0.15 * Math.sin(3.2 * b - 1.9 * a);
/** la hauteur du plan qui passe par trois pieds */
const planDe = (F) => { const [p, q, r] = F, d = (q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]);
  const A = ((q[2] - p[2]) * (r[1] - p[1]) - (r[2] - p[2]) * (q[1] - p[1])) / d, B = ((q[0] - p[0]) * (r[2] - p[2]) - (r[0] - p[0]) * (q[2] - p[2])) / d;
  return { A, B, h: (a, b) => p[2] + A * (a - p[0]) + B * (b - p[1]) }; };
const pose = ([a, b]) => [a, b, bosse(a, b)];
export const CHAISE = (() => {
  const c = [-1.25, 0.05], s = 0.46, C = [[-s, -s], [s, -s], [s, s], [-s, s]].map(([x, y]) => [c[0] + x, c[1] + y]);
  // le pied en l'air : celui que le plan des trois autres laisse au-dessus du sol
  let leve = 0, ecart = -1;
  C.forEach((q, i) => { const P = planDe(C.filter((_, j) => j !== i).map(pose)), e = P.h(...q) - bosse(...q); if (e > ecart) { ecart = e; leve = i; } });
  const P = planDe(C.filter((_, j) => j !== leve).map(pose));
  return { C: C.map((q) => [...q, P.h(...q)]), leve, ecart, P };
})();
export const TABOURET = (() => {
  const c = [1.2, 0], F = [1.15, 3.24, 5.34].map((t) => pose([c[0] + 0.48 * Math.cos(t), c[1] + 0.48 * Math.sin(t)]));
  return { c, F, P: planDe(F) };
})();

export function scenesA(ctx, O) {
  const { E, show, scene, clamp } = ctx;
  const { setFx, titre, lab } = O;
  const { L, setL, setC, setT, fleche, ptsPath, ou } = outilsDessin(ctx);
  const chemin = (g, cls, w, dash) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
  const suite = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  const equerre = (V, S, a, b, k) => ptsPath([[1, 0], [1, 1], [0, 1]].map(([i, j]) => V.P(S.map((s, q) => s + k * (i * a[q] + j * b[q])))));

  /* =====================================================================================
     dresse
     dc       `sol` (les vecteurs) ou `tab` (la chaise et le tabouret)
     lu lv    les longueurs vraies de u⃗ et v⃗ ; th : leur angle en degrés
     u v      0 à 1 : les deux vecteurs ; par : le parallélogramme
     w        0 à 1 : le vecteur dressé, long comme l'aire ; w2 : le même vers le bas ; vert : leur verticale
     nu nv nw nw2   les noms ; pts : les points A, B, C au bout des vecteurs ; a : le point A seul
     ds       1 : la vue de dessus, en vraie grandeur, sous la perspective ; la : les longueurs écrites sur elle
     lect     1 : l'angle ; 2 : l'angle et la longueur du vecteur dressé
     tb       0 à 1 : le tabouret descend sur le sol ; tp : le plan de ses trois pieds
     ===================================================================================== */
  const S = 0.45, K = 0.15;                             // une unité au sol ; la hauteur pour une aire de 1
  scene("dresse", {
    p: { dc: "sol", lu: 4, lv: 3, th: 60, u: 1, v: 1, par: 0, w: 0, w2: 0, vert: 0, eq: 1, nu: "*u⃗*", nv: "*v⃗*", nw: "", nw2: "", pts: 0, a: 0, ds: 0, la: 0, lect: 0, tb: 0, tp: 0, tit: "", sub: "", bas: "" },
    build(g) {
      this.ti = titre(g);
      const s = this.sol = E("g", {}, g);
      this.sous = E("g", {}, s); this.vL2 = L(this.sous, "k-dim", 3, 0, 0, 0, 0, { "stroke-dasharray": "7 9" }); this.w2 = fleche(this.sous, "a", 7); 
      this.nap = E("path", { class: "cell pv-sol" }, s);
      this.para = E("path", { class: "f-a reg" }, s);
      this.vL1 = L(s, "k-dim", 3, 0, 0, 0, 0, { "stroke-dasharray": "7 9" });
      this.e1 = chemin(s, "k-ink", 3); this.e2 = chemin(s, "k-ink", 3);
      this.fu = fleche(s, "ink", 8); this.fv = fleche(s, "ink", 6); this.fw = fleche(s, "a", 7);
      const t = (cls = "s-ink", anc = "start") => lab(s, 0, 0, "", `nw-g ${cls} ps-halo`, anc);
      this.tu = t("s-ink", "middle"); this.tv = t("s-ink", "middle"); this.tw = t("s-a", "end"); this.tw2 = t("s-a", "end");
      this.pt = ["A", "B", "C"].map((n) => { const q = E("g", {}, s); return { g: q, c: E("circle", { r: 9, class: "s-ink" }, q), t: lab(q, 0, 0, n, "nw-g s-ink ps-halo", "middle") }; });
      // la vue de dessus
      const d = this.des = E("g", {}, s);
      this.dp = E("path", { class: "f-a reg" }, d); this.da = chemin(d, "k-dim", 3); this.du = fleche(d, "ink", 7); this.dv = fleche(d, "ink", 5);
      this.lu = lab(d, 0, 0, "", "nw-l s-ink ps-halo", "middle"); this.lv = lab(d, 0, 0, "", "nw-l s-ink ps-halo", "middle");
      lab(d, 40, 446, "vue de dessus,", "nw-s s-c", "start"); lab(d, 40, 484, "vraie grandeur", "nw-s s-c", "start");
      this.li = [446, 490].map((y) => lab(d, 960, y, "", "nw-l s-ink", "end"));
      this.bas = lab(g, 500, 632, "", "nw-l s-ink", "middle");
      // la chaise et le tabouret
      const b = this.tab = E("g", {}, g), V = this.VT = vue(0.42, 0.42, 158, 500, 440), P = (q) => V.P(au(q)), a0 = -2.25, a1 = 2.35, b0 = -0.95, b1 = 0.95;
      const bord = [...suite(40, (t2) => [lerp(a0, a1, t2), b0]), ...suite(20, (t2) => [a1, lerp(b0, b1, t2)]), ...suite(40, (t2) => [lerp(a1, a0, t2), b1]), ...suite(20, (t2) => [a0, lerp(b1, b0, t2)])];
      E("path", { class: "cell pv-sol", d: `${ptsPath(bord.map((q) => P(pose(q))))}Z` }, b);
      for (let i = 1; i < 10; i++) chemin(b, "k-dim pv-maille", 1.6).setAttribute("d", ptsPath(suite(20, (t2) => P(pose([lerp(a0, a1, i / 10), lerp(b0, b1, t2)])))));
      for (let i = 1; i < 5; i++) chemin(b, "k-dim pv-maille", 1.6).setAttribute("d", ptsPath(suite(50, (t2) => P(pose([lerp(a0, a1, t2), lerp(b0, b1, i / 5)])))));
      const haut = (Pl, q, h) => { const n = Math.hypot(Pl.A, Pl.B, 1); return [q[0] - (Pl.A * h) / n, q[1] - (Pl.B * h) / n, q[2] + h / n]; };
      const { C, leve, P: Pc } = CHAISE, si = C.map((q) => haut(Pc, q, 0.72)), sg = (A, B2, w = 6, cls = "k-ink") => L(b, cls, w, ...P(A), ...P(B2));
      [3, 2, 0, 1].forEach((i) => sg(C[i], si[i]));
      E("path", { class: "cell pv-siege", "stroke-width": 5, d: `${ptsPath(si.map(P))}Z` }, b);
      const dos = [3, 2].map((i) => haut(Pc, C[i], 1.5)); sg(si[3], dos[0]); sg(si[2], dos[1]); sg(dos[0], dos[1], 10);
      const bas2 = pose(C[leve].slice(0, 2)); L(b, "k-a", 4, ...P(C[leve]), ...P(bas2), { "stroke-dasharray": "5 6" });
      E("circle", { r: 7, class: "s-a", cx: P(C[leve])[0], cy: P(C[leve])[1] }, b);
      const pl = P(C[leve]); this.air = lab(b, pl[0] + 20, pl[1] + 14, "en l’air", "nw-l s-a ps-halo", "start");
      lab(b, 250, 150, "la chaise", "nw-l s-ink", "middle"); lab(b, 720, 150, "le tabouret", "nw-l s-ink", "middle");
      const T = this.T = E("g", {}, b); this.tpl = E("path", { class: "f-a k-a", "stroke-width": 3, "stroke-dasharray": "7 7" }, b); b.insertBefore(this.tpl, T);
      const { F, P: Pt, c } = TABOURET, h = 0.86, ce = haut(Pt, [...c, Pt.h(...c)], h);
      F.forEach((q) => { const m = [0, 1].map((i) => c[i] + (q[i] - c[i]) * 0.55); L(T, "k-ink", 6, ...P(q), ...P([ce[0] + m[0] - c[0], ce[1] + m[1] - c[1], ce[2] + Pt.A * (m[0] - c[0]) + Pt.B * (m[1] - c[1])])); });
      const rond = (dz) => `${ptsPath(suite(48, (t2) => { const x = 0.4 * Math.cos(2 * Math.PI * t2), y = 0.4 * Math.sin(2 * Math.PI * t2); return P([ce[0] + x, ce[1] + y, ce[2] + dz + Pt.A * x + Pt.B * y]); }))}Z`;
      E("path", { class: "cell pv-siege", d: rond(0) }, T); E("path", { class: "cell pv-siege", d: rond(0.07) }, T);
      this.pieds = F.map((q) => E("circle", { r: 7, class: "s-a", cx: P(q)[0], cy: P(q)[1] }, b));
      this.tpl.setAttribute("d", `${ptsPath(F.map(P))}Z`);
    },
    render() {
      const p = this.p, tab = p.dc === "tab"; this.ti.set(p.tit, p.sub); setFx(this.bas, p.bas);
      this.tab.style.display = tab ? "" : "none"; this.sol.style.display = tab ? "none" : "";
      if (tab) {
        this.T.setAttribute("transform", `translate(0 ${(-92 * (1 - ou(p.tb))).toFixed(1)})`);
        show(this.tpl, p.tp); this.pieds.forEach((c) => show(c, p.tp)); return;
      }
      const ds = ou(p.ds), V = vue(-0.5, 0.42, lerp(150, 105, ds), lerp(360, 395, ds), lerp(455, 335, ds)), P = (q) => V.P(au(q)), O0 = [0, 0, 0], up = [0, 1, 0];
      if (this.suivre) this.suivre(p.th);
      const a = (p.th * Math.PI) / 180, du = [1, 0, 0], dv = [Math.cos(a), Math.sin(a), 0], U = du.map((x) => x * p.lu * S), W = dv.map((x) => x * p.lv * S);
      this.nap.setAttribute("d", `${ptsPath([[-1.5, -0.6, 0], [3.2, -0.6, 0], [3.2, 1.65, 0], [-1.5, 1.65, 0]].map(P))}Z`);
      this.para.setAttribute("d", `${ptsPath([O0, U, U.map((x, i) => x + W[i]), W].map(P))}Z`); show(this.para, p.par);
      const o = P(O0), pu = P(U), pv = P(W), aire = Math.max(0, p.lu * p.lv * Math.sin(a)), h = K * aire;
      this.fu.set(...o, ...pu, 20); show(this.fu.g, p.u); this.fv.set(...o, ...pv, 20); show(this.fv.g, p.v);
      const w = P([0, 0, h * ou(p.w)]), w2 = P([0, 0, -h * ou(p.w2)]);
      this.fw.set(...o, ...w, 20); this.fw.g.style.opacity = p.w > 0.02 ? 1 : 0; this.w2.set(...o, ...w2, 20); this.w2.g.style.opacity = p.w2 > 0.02 ? 1 : 0;
      setL(this.vL1, ...o, ...P([0, 0, 1.95])); show(this.vL1, p.vert); setL(this.vL2, ...o, ...P([0, 0, -1.2])); show(this.vL2, p.vert);
      const dr = p.eq * ou(p.w * 2 - 1) * ou(aire); this.e1.setAttribute("d", equerre(V, au(O0), up, au(du), 0.19)); this.e2.setAttribute("d", equerre(V, au(O0), up, au(dv), 0.19)); show(this.e1, dr * p.u); show(this.e2, dr * p.v);
      const mi = (q) => [(o[0] + q[0]) / 2, (o[1] + q[1]) / 2], mu = mi(pu), mv = mi(pv), pts = p.pts > 0;
      setFx(this.tu, p.nu); setT(this.tu, pts ? mu[0] - 14 : pu[0] + 26, pts ? mu[1] + 58 : pu[1] + 34); show(this.tu, p.u);
      const g0 = p.th > 100 ? -26 : 0; setFx(this.tv, p.nv); setT(this.tv, pts ? mv[0] + 2 : pv[0] + g0, pts ? mv[1] - 24 : pv[1] - 20); show(this.tv, p.v);
      setFx(this.tw, p.nw); setT(this.tw, w[0] - 18, w[1] + 22); show(this.tw, ou(p.w * 3 - 2) * ou(aire)); setFx(this.tw2, p.nw2); setT(this.tw2, w2[0] - 18, w2[1] + 4); show(this.tw2, ou(p.w2 * 3 - 2));
      const [A, B, C] = this.pt; setC(A.c, ...o); setT(A.t, o[0] - 4, o[1] + 44); show(A.g, Math.max(p.a, p.pts)); setC(B.c, ...pu); setT(B.t, pu[0] + 28, pu[1] + 12); show(B.g, p.pts); setC(C.c, ...pv); setT(C.t, pv[0], pv[1] - 20); show(C.g, p.pts);
      // la vue de dessus
      show(this.des, ds); if (ds <= 0) return;
      const k = 52, x0 = 360, y0 = 588, D = (x, y) => [x0 + k * x, y0 - k * y], vx = p.lv * Math.cos(a), vy = p.lv * Math.sin(a);
      this.dp.setAttribute("d", `${ptsPath([D(0, 0), D(p.lu, 0), D(p.lu + vx, vy), D(vx, vy)])}Z`); show(this.dp, p.par);
      this.du.set(...D(0, 0), ...D(p.lu, 0), 18); this.dv.set(...D(0, 0), ...D(vx, vy), 18);
      this.da.setAttribute("d", p.th > 3 ? ptsPath(suite(30, (t) => D(0.7 * Math.cos(a * t), 0.7 * Math.sin(a * t)))) : "M0 0");
      setFx(this.lu, p.la ? String(p.lu) : ""); setT(this.lu, x0 + (k * p.lu) / 2, y0 + 38); setFx(this.lv, p.la ? String(p.lv) : ""); setT(this.lv, x0 + (k * vx) / 2 - 30 * Math.sin(a), y0 - (k * vy) / 2 + 11 - 30 * Math.cos(a));
      setFx(this.li[0], p.lect ? `angle : ${fr(p.th, 0)}°` : ""); setFx(this.li[1], p.lect > 1 ? `vecteur dressé : ${fr(aire, 1).replace(/,0$/, "")}` : "");
    },
  });

  /* =====================================================================================
     tranche : la sphère que l'on coupe (leçon 1)
     d R      la distance ΩH et le rayon annoncé      plan disq axe   0 à 1
     tri tO tH tr   le triangle ΩHM et ses étiquettes      pH nH pA nA da   les points H et A du plan, et la distance HA
     p2       0 à 1 : le plan symétrique, de l'autre côté de Ω ; q1 q2 : les noms des deux plans
     ===================================================================================== */
  const CX = 480, CY = 380, UU = 37;
  scene("tranche", {
    p: { d: 3, R: 3, plan: 0, disq: 0, axe: 0, tri: 0, tO: "", tH: "", tr: "", pH: 0, nH: "H", pA: 0, nA: "A", da: 4, p2: 0, q1: "", q2: "", tit: "", sub: "", bas: "" },
    build(g) {
      this.ti = titre(g);
      this.axe1 = L(g, "k-dim", 3.5, 0, 0, 0, 0, { "stroke-dasharray": "10 8" });
      this.arr2 = E("path", { class: "cell pv-plan" }, g); this.arr = E("path", { class: "cell pv-plan" }, g);
      this.boule = E("circle", { cx: CX, cy: CY, r: UU * 5, class: "pv-boule k-ink", "stroke-width": 4 }, g);
      this.eq = chemin(g, "k-dim", 2.5, "5 8"); this.eqa = chemin(g, "k-dim", 2.5);
      this.cer = [0, 1].map(() => ({ f: E("path", { class: "f-a reg" }, g), a: chemin(g, "k-a", 3.5, "7 8"), b: chemin(g, "k-a", 5) }));
      this.axe2 = L(g, "k-ink", 3.5, 0, 0, 0, 0); this.axe3 = L(g, "k-ink", 3.5, 0, 0, 0, 0);
      this.sR = L(g, "k-ink", 5, 0, 0, 0, 0); this.sH = L(g, "k-ink", 5, 0, 0, 0, 0); this.sr = L(g, "k-a", 6, 0, 0, 0, 0);
      this.ang = chemin(g, "k-ink", 3);
      this.pts = ["Ω", "H", "M", "A"].map((n) => { const s = E("g", {}, g); return { g: s, c: E("circle", { r: 8, class: "s-ink" }, s), t: lab(s, 0, 0, n, "nw-g s-ink ps-halo", "middle") }; });
      this.lR = lab(g, 0, 0, "", "nw-l s-ink ps-halo", "end"); this.lH = lab(g, 0, 0, "", "nw-l s-ink ps-halo", "middle"); this.lr = lab(g, 0, 0, "", "nw-l s-ink ps-halo", "start");
      this.t1 = lab(g, 0, 0, "", "nw-l s-ink ps-halo", "middle"); this.t2 = lab(g, 0, 0, "", "nw-l s-ink ps-halo", "middle");
      this.bas = lab(g, 500, 632, "", "nw-l s-ink", "middle");
    },
    render() {
      const p = this.p, V = vue(0.38, 0.17, UU, CX, CY), Rf = 5, k = Rf / p.R; this.ti.set(p.tit, p.sub); setFx(this.bas, p.bas);
      const d = Math.max(0, p.d) * k, r2 = Rf * Rf - d * d, r = r2 > 1e-6 ? Math.sqrt(r2) : 0, O0 = V.P([0, 0, 0]), H = V.P([d, 0, 0]), M = V.P([d, r, 0]);
      const eq = (a0, a1) => ptsPath(suite(40, (s) => { const a = a0 + (a1 - a0) * s; return V.P([Rf * Math.cos(a), 0, Rf * Math.sin(a)]); }));
      this.eqa.setAttribute("d", eq(0.38, 0.38 + Math.PI)); this.eq.setAttribute("d", eq(0.38 + Math.PI, 0.38 + 2 * Math.PI));
      const w = 5.7, carre = (x) => `${ptsPath([[x, w, -w], [x, w, w], [x, -w, w], [x, -w, -w]].map(V.P))}Z`;
      this.arr.setAttribute("d", carre(d)); show(this.arr, p.plan); this.arr2.setAttribute("d", carre(-d)); show(this.arr2, p.p2);
      const av = Math.atan2(V.prof([0, 0, 1]), V.prof([0, 1, 0])), nr = Math.hypot(V.prof([0, 1, 0]), V.prof([0, 0, 1]));
      this.cer.forEach((c, i) => {
        const x = i ? -d : d, el = (a0, a1, n = 60) => ptsPath(suite(n, (s) => { const a = a0 + (a1 - a0) * s; return V.P([x, r * Math.cos(a), r * Math.sin(a)]); }));
        const ha = r > 0 ? Math.acos(clamp(-V.prof([x, 0, 0]) / (r * nr), -1, 1)) : 0, dv = r > 0 ? p.disq * (i ? p.p2 : 1) : 0;
        c.f.setAttribute("d", r > 0 ? `${el(0, 2 * Math.PI)}Z` : "M0 0"); c.b.setAttribute("d", ha > 0.02 ? el(av - ha, av + ha) : "M0 0"); c.a.setAttribute("d", ha < Math.PI - 0.02 ? el(av + ha, av + 2 * Math.PI - ha) : "M0 0");
        [c.f, c.a, c.b].forEach((q) => show(q, dv));
      });
      const g1 = V.P([-7.6, 0, 0]), g2 = V.P([-Rf, 0, 0]), g3 = V.P([8.6, 0, 0]);
      setL(this.axe1, ...g2, ...g3); show(this.axe1, p.axe); setL(this.axe2, ...V.P([Rf / Math.sqrt(1 - V.prof([1, 0, 0]) ** 2), 0, 0]), ...g3); show(this.axe2, p.axe); setL(this.axe3, ...g1, ...g2); show(this.axe3, p.axe);
      const t = ou(p.tri), rv = r > 0.05 ? t : 0, mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], mR = mid(O0, M), mH = mid(O0, H), mr = mid(H, M);
      setL(this.sH, ...O0, ...H); show(this.sH, t); setL(this.sR, ...O0, ...M); show(this.sR, t); setL(this.sr, ...H, ...M); show(this.sr, rv);
      this.ang.setAttribute("d", equerre(V, [d, 0, 0], [-1, 0, 0], [0, 1, 0], 0.55)); show(this.ang, d > 1 ? rv : 0);
      const [pO, pH, pM, pA] = this.pts; setC(pO.c, ...O0); setT(pO.t, O0[0] - 24, O0[1] + 40);
      setC(pH.c, ...H); setT(pH.t, H[0] + 26, H[1] + 40); setFx(pH.t, p.nH); show(pH.g, Math.max(p.pH, t)); setC(pM.c, ...M); setT(pM.t, M[0] + 18, M[1] - 20); show(pM.g, rv);
      const A = V.P([d, -0.72 * p.da, 0.694 * p.da]); setC(pA.c, ...A); setT(pA.t, A[0] + 26, A[1] + 12); setFx(pA.t, p.nA); show(pA.g, p.pA);
      setFx(this.lR, p.tO); setT(this.lR, mR[0] - 12, mR[1] - 10); show(this.lR, t); setFx(this.lH, p.tH); setT(this.lH, mH[0] + 6, mH[1] + 44); show(this.lH, t); setFx(this.lr, p.tr); setT(this.lr, mr[0] + 14, mr[1] + 6); show(this.lr, rv);
      const c1 = V.P([d, -w, w]), c2 = V.P([-d, -w, w]); setFx(this.t1, p.q1); setT(this.t1, c1[0] + 40, c1[1] + 36); show(this.t1, p.plan); setFx(this.t2, p.q2); setT(this.t2, c2[0] + 40, c2[1] + 36); show(this.t2, p.p2);
    },
  });
}
