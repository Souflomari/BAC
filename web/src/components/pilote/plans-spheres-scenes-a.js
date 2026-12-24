/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Plans et sphères », première partie.
 *
 *   `tranche`  la figure-clé : une sphère, un plan perpendiculaire à un axe, le disque de coupe. Copie adaptée du solide de
 *              révolution de la scène `aire` (integration-parties-scenes-a.js) : la courbe y = √(R² − x²) qui tourne donne la
 *              sphère, la tranche en x = d est le disque de rayon √(R² − d²), vu de biais (une ellipse). Ajoutés : le
 *              plan (un parallélogramme), le triangle ΩHM, un rayon borné à 0 au-delà du bord.
 *   `mat`      un sol en perspective et un mât : copie adaptée du décor `biais` de la scène `mobile`
 *              (particule-chargee-scenes-a.js : plan, flèche dressée, équerres). Ajoutés : une droite du sol qui
 *              tourne, un point hors du plan et son pied, un second plan dressé.
 *
 * Les deux figures sont des projections orthogonales exactes : chaque point est placé par ses coordonnées, l'ellipse et les
 * angles droits se calculent. Les couleurs passent par des classes ; l'accent est réservé à ce que l'étape cherche.
 * Rien de ce que la question demande n'est dessiné avant la révélation (règle M9 du plan).
 */
import { fr } from "./radioactivite-outils.js";
import { outilsDessin } from "./mouvement-plan-dessin.js";
import { place, PLAN, PC } from "./plans-spheres-outils.js";

/** la projection : l'axe des x vers la droite, tourné de φ, l'œil un peu au-dessus (ψ) */
function vue(phi, psi, U, cx, cy) {
  const sp = Math.sin(phi), cp = Math.cos(phi), ss = Math.sin(psi), cs = Math.cos(psi);
  return {
    P: ([x, y, z]) => { const prof = -sp * x + cp * z; return [cx + U * (cp * x + sp * z), cy - U * (cs * y - ss * prof)]; },
    /** profondeur d'un vecteur, positive vers l'œil */
    prof: ([x, y, z]) => cs * (-sp * x + cp * z) + ss * y,
  };
}

export function scenesA(ctx, O) {
  const { E, show, scene, clamp } = ctx;
  const { setFx, titre, lab } = O;
  const { L, setL, setC, setT, fleche, ptsPath, ou } = outilsDessin(ctx);
  const chemin = (g, cls, w, dash) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
  const suite = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  /** l'équerre au point S, entre deux directions unitaires de l'espace */
  const equerre = (V, S, a, b, k) => ptsPath([[1, 0], [1, 1], [0, 1]].map(([i, j]) => V.P(S.map((s, q) => s + k * (i * a[q] + j * b[q])))));

  /* =====================================================================================
     tranche : la sphère que l'on coupe
     d      la distance ΩH, en unités de la figure (0 à 6,5)      R    le rayon annoncé (5 cm, ou 3)
     ra     la part dessinée du rayon (0 : la sphère est réduite à un point ; négatif : plus rien)
     vol    0 à 1 : le rayon balaie la sphère       plan disq axe    0 à 1 : le plan, le disque, la droite (Δ)      lD   son nom
     cout   le trait de couteau (l'énigme)          tri   le triangle ΩHM et son angle droit
     tO tH tr tA   les étiquettes de ΩM, ΩH, HM, et du point A du plan ; pA, pH : ces points
     ray    le rayon ΩM qui balaie, avec la sphère   da   la distance HA dessinée
     lr2    1 : le nombre à droite de l'équation (4·ra²), sous la figure    mi m1 m2   deux équations au centre, avant la figure
     lect   1 : la lecture chiffrée, sous la figure
     ===================================================================================== */
  const CX = 480, CY = 352, U = 37;
  scene("tranche", {
    p: { d: 3, R: 5, ra: 1, vol: 1, plan: 0, disq: 0, axe: 0, lD: 0, cout: 0, tri: 0, tO: "", tH: "", tr: "", nH: "H", pA: 0, pH: 0, pM: 0, da: 5.3, ray: 0, lr2: 0, mi: 0, m1: "", m2: "", lect: 0, tit: "", sub: "", bas: "" },
    build(g) {
      this.ti = titre(g);
      this.axe1 = L(g, "k-dim", 3.5, 0, 0, 0, 0, { "stroke-dasharray": "10 8" });
      this.arr = E("path", { class: "cell ps-plan" }, g);
      this.boule = E("circle", { cx: CX, cy: CY, class: "ps-boule k-ink", "stroke-width": 4 }, g);
      this.eq = chemin(g, "k-dim", 2.5, "5 8"); this.eqa = chemin(g, "k-dim", 2.5);
      this.disq = E("path", { class: "f-a reg" }, g);
      this.dA = chemin(g, "k-a", 3.5, "7 8"); this.dB = chemin(g, "k-a", 5);
      this.cou = E("g", {}, g);
      this.couL = L(this.cou, "k-a", 5, 0, 0, 0, 0); this.couC = L(this.cou, "k-dim", 3, 0, 0, 0, 0, { "stroke-dasharray": "6 7" });
      this.couT = lab(this.cou, 0, 0, "", "nw-l s-ink ps-halo", "middle");
      this.axe2 = L(g, "k-ink", 3.5, 0, 0, 0, 0); this.axe3 = L(g, "k-ink", 3.5, 0, 0, 0, 0); this.axT = lab(g, 0, 0, "(Δ)", "nw-l s-ink ps-halo", "start");
      this.arc = chemin(g, "k-ink", 5);
      this.sR = L(g, "k-ink", 5, 0, 0, 0, 0); this.sH = L(g, "k-ink", 5, 0, 0, 0, 0); this.sr = L(g, "k-a", 6, 0, 0, 0, 0);
      this.ang = chemin(g, "k-ink", 3);
      this.pts = ["Ω", "H", "M", "A"].map((n) => { const s = E("g", {}, g); return { g: s, c: E("circle", { r: 8, class: "s-ink" }, s), t: lab(s, 0, 0, n, "nw-g s-ink ps-halo", "middle") }; });
      this.lR = lab(g, 0, 0, "", "nw-l s-ink ps-halo", "end"); this.lH = lab(g, 0, 0, "", "nw-l s-ink ps-halo", "middle"); this.lr = lab(g, 0, 0, "", "nw-l s-a ps-halo", "start");
      this.bas = lab(g, 500, 632, "", "nw-l s-ink", "middle");
      this.m = [310, 390].map((y) => lab(g, 500, y, "", "nw-g s-ink", "middle"));
    },
    render() {
      const p = this.p, V = vue(0.38, 0.17, U, CX, CY), Rf = 5, rs = U * Rf * clamp(p.ra, 0, 1), k = Rf / p.R;
      this.ti.set(p.tit, p.sub);
      const d = Math.max(0, p.d) * k, r2 = Rf * Rf - d * d, r = r2 > 0 ? Math.sqrt(r2) : 0;
      const O0 = V.P([0, 0, 0]), H = V.P([d, 0, 0]), M = V.P([d, r, 0]);
      // la sphère : le rayon balaie le contour, puis le volume se remplit
      const bal = clamp(p.vol / 0.8, 0, 1), plein = clamp((p.vol - 0.8) / 0.2, 0, 1);
      this.boule.setAttribute("r", Math.max(0, rs).toFixed(1)); show(this.boule, p.ra > 0.01 ? plein : 0);
      const am = -Math.PI / 2 + 2 * Math.PI * bal;
      this.arc.setAttribute("d", ptsPath(suite(80, (s) => { const a = -Math.PI / 2 + (am + Math.PI / 2) * s; return [CX + rs * Math.cos(a), CY + rs * Math.sin(a)]; })));
      show(this.arc, p.ra > 0 && p.vol < 1 ? 1 - plein : 0);
      // un grand cercle horizontal, pour le relief
      const eq = (a0, a1) => ptsPath(suite(40, (s) => { const a = a0 + (a1 - a0) * s; return V.P([Rf * clamp(p.ra, 0, 1) * Math.cos(a), 0, Rf * clamp(p.ra, 0, 1) * Math.sin(a)]); }));
      this.eqa.setAttribute("d", eq(0.38, 0.38 + Math.PI)); this.eq.setAttribute("d", eq(0.38 + Math.PI, 0.38 + 2 * Math.PI));
      const relief = p.ra > 0 ? plein * 0.8 : 0; show(this.eqa, relief); show(this.eq, relief);
      // le plan
      const w = 5.7;
      this.arr.setAttribute("d", `${ptsPath([[d, w, -w], [d, w, w], [d, -w, w], [d, -w, -w]].map(V.P))}Z`); show(this.arr, p.plan);
      // le disque : le contour caché en pointillé
      const el = (a0, a1, n = 60) => ptsPath(suite(n, (s) => { const a = a0 + (a1 - a0) * s; return V.P([d, r * Math.cos(a), r * Math.sin(a)]); }));
      const av = Math.atan2(V.prof([0, 0, 1]), V.prof([0, 1, 0]));
      this.disq.setAttribute("d", r > 0 ? `${el(0, 2 * Math.PI)}Z` : "M0 0"); 
      // visible : le point (d, y, z) de la sphère est du côté de l'œil
      const ha = r > 0 ? Math.acos(clamp(-V.prof([d, 0, 0]) / (r * Math.hypot(V.prof([0, 1, 0]), V.prof([0, 0, 1]))), -1, 1)) : 0;
      this.dB.setAttribute("d", ha > 0.02 ? el(av - ha, av + ha) : "M0 0"); this.dA.setAttribute("d", el(av + ha, av + 2 * Math.PI - ha));
      const dv = r > 0 ? p.disq : 0; show(this.disq, dv); show(this.dB, dv); show(this.dA, dv);
      // le trait de couteau, et sa distance au centre
      const c1 = V.P([d, Rf + 0.75, 0]), c2 = V.P([d, -Rf - 0.75, 0]);
      setL(this.couL, ...c1, ...c2); setL(this.couC, ...O0, ...H); setT(this.couT, (O0[0] + H[0]) / 2, Math.max(O0[1], H[1]) + 48); setFx(this.couT, p.cout > 0 ? `${fr(p.d, 0)} cm` : ""); show(this.cou, p.cout);
      // l'axe (Δ), perpendiculaire au plan
      const g1 = V.P([-7.6, 0, 0]), g2 = V.P([-Rf, 0, 0]), g3 = V.P([8.6, 0, 0]);
      // à gauche l'axe sort de la sphère vers l'œil ; à droite il sort derrière, et ne se voit qu'au-delà du contour
      setL(this.axe1, ...g2, ...g3); show(this.axe1, p.axe); setL(this.axe2, ...V.P([Rf / Math.sqrt(1 - V.prof([1, 0, 0]) ** 2), 0, 0]), ...g3); show(this.axe2, p.axe); setL(this.axe3, ...g1, ...g2); show(this.axe3, p.axe); setT(this.axT, g3[0] + 12, g3[1] + 10); show(this.axT, p.axe * p.lD);
      // le triangle ΩHM
      const e = clamp(p.tri * 1.6, 0, 1), s = clamp(p.tri * 1.6 - 0.6, 0, 1);
      setL(this.sH, ...O0, ...H); show(this.sH, d > 0.05 ? e : 0);
      setL(this.sR, ...O0, ...M); setL(this.sr, ...H, ...M); show(this.sR, s); show(this.sr, r > 0.05 ? s : 0);
      this.ang.setAttribute("d", equerre(V, [d, 0, 0], [-1, 0, 0], [0, 1, 0], 0.55)); show(this.ang, d > 1 && r > 1 ? s : 0);
      const [pO, pH, pM, pA] = this.pts;
      setFx(this.m[0], p.m1); setFx(this.m[1], p.m2); this.m.forEach((x) => show(x, p.mi));
      setC(pO.c, ...O0); setT(pO.t, O0[0] - 24, O0[1] + 40); show(pO.g, p.ra >= -1e-6 ? 1 - ou(p.mi) : 0); show(pO.t, p.lr2 > 0 ? 0 : 1);
      setC(pH.c, ...H); if (p.pA > 0 && d > Rf - 0.01) setT(pH.t, H[0] - 28, H[1] - 20); else setT(pH.t, H[0] + 26, H[1] + 40); setFx(pH.t, p.nH); show(pH.g, Math.max(p.pH, e * p.tri, p.lect && Math.abs(p.d - p.R) < 0.05 ? 1 : 0));
      setC(pM.c, ...M); setT(pM.t, M[0] + 18, M[1] - 20); show(pM.g, Math.max(p.pM, r > 0.05 ? s : 0));
      if (p.ray > 0) {   // le rayon qui balaie : M suit le bout de l'arc
        const m = [CX + rs * Math.cos(am), CY + rs * Math.sin(am)];
        setL(this.sR, ...O0, ...m); show(this.sR, p.ray); setC(pM.c, ...m); setT(pM.t, m[0] + 22, m[1] - 18); show(pM.g, p.ray);
      }
      const A = V.P([d, -0.72 * p.da, 0.694 * p.da]); setC(pA.c, ...A); setT(pA.t, A[0] + 26, A[1] + 12); show(pA.g, p.pA);
      const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      const mR = mid(O0, M), mH = mid(O0, H), mr = mid(H, M);
      setFx(this.lR, p.tO); setT(this.lR, mR[0] - 12, mR[1] - 10); if (p.ray > 0) setT(this.lR, O0[0] + (rs / 2) * Math.cos(am) + 26 * Math.sin(am) + 9, O0[1] + (rs / 2) * Math.sin(am) - 26 * Math.cos(am) + 10); show(this.lR, Math.max(s, p.ray));
      setFx(this.lH, p.tH); setT(this.lH, mH[0] + 6, mH[1] + 44); show(this.lH, e);
      setFx(this.lr, p.tr); setT(this.lr, mr[0] + 14, mr[1] + 6); show(this.lr, r > 0.05 ? s : 0);
      const rr = Math.sqrt(Math.max(0, p.R * p.R - p.d * p.d));
      setFx(this.bas, p.lect ? `à ${fr(p.d, 1)} cm du centre · ${p.d < p.R - 1e-9 ? `rayon de la tranche : ${fr(rr, 1)} cm` : p.d < p.R + 1e-9 ? "un seul point" : "le couteau passe à côté"}` : p.lr2 > 0 ? (p.ra >= -1e-6 ? `à droite : ${fr(4 * p.ra * p.ra, 1).replace(",0", "")}` : "à droite : un nombre négatif") : p.bas);
    },
  });

  /* =====================================================================================
     mat : le sol, le mât, ce qui se passe entre un point et le plan
     Les points de la leçon sont à leur vraie place (plans-spheres-outils.js, `place`), en unités de ‖n⃗‖.
     th     l'angle de la droite du sol ; dt : la droite et son équerre ; n : la flèche n⃗ en A ; pen : le mât (sans flèche)
     m      M et AM⃗ (0 à 1)        mur   le second plan et sa normale        c   le point C ; nc : n⃗ posé en C
     t vt   le point courant C + t·n⃗, visible si vt ; dr : la droite (0 à 1)       hh  H et son équerre
     ca     le segment CA        ch   le segment CH et le triangle        e e2  le point E ; son pied
     ===================================================================================== */
  const W = { phi: 0.42, psi: 0.42, U: 122, cx: 440, cy: 470 };
  const au = ([a, b, h]) => [a, h, -b];              // le sol (a, b) et la hauteur h, dans le repère de la projection
  scene("mat", {
    p: { th: 0.5, dt: 0, n: 0, pen: 0, m: 0, mur: 0, c: 0, nc: 0, t: 0, vt: 0, dr: 0, hh: 0, ca: 0, ch: 0, e: 0, e2: 0, a: 1, tc: "", te: "", tit: "", sub: "", bas: "" },
    build(g) {
      this.ti = titre(g);
      const V = this.V = vue(W.phi, W.psi, W.U, W.cx, W.cy);
      this.P = (q) => V.P(au(q));
      this.sous = E("g", {}, g); this.drb = L(this.sous, "k-ink", 5, 0, 0, 0, 0);
      this.ptE = { c: E("circle", { r: 9, class: "s-ink" }, this.sous), t: lab(this.sous, 0, 0, "", "nw-l s-ink ps-halo", "start") };
      const sol = [[-2.1, -1.5], [2.3, -1.5], [2.3, 1.55], [-2.1, 1.55]];
      E("path", { class: "cell ps-sol", d: `${ptsPath(sol.map(([a, b]) => this.P([a, b, 0])))}Z` }, g);
      this.eS = L(g, "k-ink", 3.5, 0, 0, 0, 0, { "stroke-dasharray": "7 8" }); this.eP = E("circle", { r: 7, class: "s-ink" }, g);   // le trajet de E au plan, et son pied
      this.mur = E("g", {}, g);
      E("path", { class: "cell ps-plan", d: `${ptsPath([[2.3, 1.55, 0], [-2.1, 1.55, 0], [-2.1, 1.55, 2.1], [2.3, 1.55, 2.1]].map(this.P))}Z` }, this.mur);
      this.murF = fleche(this.mur, "ink", 6); const m0 = this.P([0.9, 1.55, 1.05]), m1 = this.P([0.9, 0.55, 1.05]);
      this.murF.set(...m0, ...m1, 18); lab(this.mur, m1[0] + 20, m1[1] + 14, "*n⃗*′", "nw-g s-ink ps-halo", "start");
      this.dl = L(g, "k-ink", 5, 0, 0, 0, 0); this.deq = chemin(g, "k-a", 3.5);
      this.mL = fleche(g, "a", 6); this.mT = lab(g, 0, 0, "M", "nw-g s-a ps-halo", "start"); this.meq = chemin(g, "k-ink", 3);
      this.caL = L(g, "k-ink", 4, 0, 0, 0, 0, { "stroke-dasharray": "10 8" });
      this.haL = L(g, "k-ink", 4, 0, 0, 0, 0); this.chL = L(g, "k-a", 6, 0, 0, 0, 0); this.heq = chemin(g, "k-ink", 3);
      this.penL = L(g, "k-ink", 7, 0, 0, 0, 0); this.nF = fleche(g, "ink", 6); this.nT = lab(g, 0, 0, "*n⃗*", "nw-g s-ink ps-halo", "end");
      this.drh = L(g, "k-ink", 5, 0, 0, 0, 0); this.ncF = fleche(g, "ink", 6); this.ncT = lab(g, 0, 0, "*n⃗*", "nw-g s-ink ps-halo", "end");
      const pt = (n, cls = "s-ink", anc = "start") => { const s = E("g", {}, g); return { g: s, c: E("circle", { r: 9, class: cls }, s), t: lab(s, 0, 0, n, `nw-l ${cls} ps-halo`, anc) }; };
      this.pA = pt("A", "s-ink", "middle"); this.pH = pt("H", "s-a"); this.pC = pt("C"); this.pT = pt("", "s-a");
      this.bas = lab(g, 500, 632, "", "nw-l s-ink", "middle");
    },
    render() {
      const p = this.p, P = this.P, V = this.V, A = [0, 0, 0], vA = P(A), up = [0, 1, 0];
      this.ti.set(p.tit, p.sub); setFx(this.bas, p.bas);
      const C = place(PLAN.C), H = place(PC.H), Ep = place(PLAN.E), h3 = (q) => [q[0], q[1], 0];
      // le mât, ou sa flèche
      setL(this.penL, ...vA, ...P([0, 0, 1.75])); show(this.penL, p.pen);
      const nt = P([0, 0, 1]); this.nF.set(...vA, ...nt, 18); show(this.nF.g, p.n); setT(this.nT, nt[0] - 16, nt[1] + 14); show(this.nT, p.n);
      // la droite du sol qui tourne, et l'équerre avec le mât
      const u = [Math.cos(p.th), Math.sin(p.th)], b = 1.32;
      setL(this.dl, ...P([-b * u[0], -b * u[1], 0]), ...P([b * u[0], b * u[1], 0])); show(this.dl, clamp(p.dt * 2, 0, 1));
      this.deq.setAttribute("d", equerre(V, au(A), up, au([u[0], u[1], 0]), 0.24)); show(this.deq, clamp(p.dt * 2 - 1, 0, 1));
      // M et le vecteur AM⃗
      const M = place(PLAN.M), vM = P([M[0] * ou(p.m), M[1] * ou(p.m), 0]); this.mL.set(...vA, ...vM, 18); this.mL.g.style.opacity = p.m > 0.02 ? 1 : 0;
      setT(this.mT, vM[0] + 18, vM[1] + 12); show(this.mT, ou(p.m * 2 - 1)); this.meq.setAttribute("d", equerre(V, au(A), up, au([1, 0, 0]), 0.24)); show(this.meq, p.n > 0 ? ou(p.m * 2 - 1) : 0);
      show(this.mur, p.mur);
      // C, la droite portée par n⃗, le point courant
      const vC = P(C), vH = P(H), haut = P([C[0], C[1], C[2] + 1.05]), bas = P([H[0], H[1], -0.95]), f = ou(p.dr);
      const y2 = haut[1] + (bas[1] - haut[1]) * f, ys = Math.min(y2, vH[1]);
      setL(this.drh, ...haut, vH[0], ys); show(this.drh, f > 0 ? 1 : 0);
      setL(this.drb, ...vH, vH[0], Math.max(y2, vH[1])); show(this.drb, y2 > vH[1] ? 1 : 0);
      setC(this.pC.c, ...vC); setT(this.pC.t, vC[0] + (p.nc > 0 ? -20 : 20), vC[1] + 10); this.pC.t.setAttribute("text-anchor", p.nc > 0 ? "end" : "start"); setFx(this.pC.t, p.tc || "C"); show(this.pC.g, p.c);
      const nc = P([C[0], C[1], C[2] + 1]); this.ncF.set(...vC, ...nc, 18); show(this.ncF.g, p.nc); setT(this.ncT, nc[0] - 16, nc[1] + 26); show(this.ncT, p.nc);
      const vt = P([C[0], C[1], C[2] + p.t]); setC(this.pT.c, ...vt); setT(this.pT.t, vt[0] + 20, vt[1] + 10 - 38 * Math.max(0, 1 - Math.abs(p.t + 1))); setFx(this.pT.t, p.vt > 0 ? `*t* = ${fr(p.t, Math.abs(p.t - Math.round(p.t)) < 1e-6 ? 0 : 1)}` : ""); show(this.pT.g, p.vt);
      // H et le triangle rectangle CHA
      setC(this.pH.c, ...vH); setT(this.pH.t, vH[0] + 20, vH[1] + 30); show(this.pH.g, p.hh);
      setL(this.caL, ...vC, ...vA); show(this.caL, p.ca);
      setL(this.chL, ...vC, ...vH); setL(this.haL, ...vH, ...vA); show(this.chL, p.ch); show(this.haL, p.ch);
      const lg = Math.hypot(H[0], H[1]) || 1, vers = [-H[0] / lg, -H[1] / lg, 0];
      this.heq.setAttribute("d", equerre(V, au(h3(H)), up, au(vers), 0.2)); show(this.heq, Math.max(p.ch, p.hh * f));
      // E, de l'autre côté du plan
      const vE = P(Ep), vF = P(h3(Ep)); setC(this.ptE.c, ...vE); setT(this.ptE.t, vE[0] + 20, vE[1] + 12); setFx(this.ptE.t, p.te || "E"); show(this.ptE.c, p.e); show(this.ptE.t, p.e); setL(this.eS, ...vF, ...vE); show(this.eS, p.e2); setC(this.eP, ...vF); show(this.eP, p.e2);
      setC(this.pA.c, ...vA); setT(this.pA.t, vA[0] - 6, vA[1] + 44); show(this.pA.g, p.a);
    },
  });
}
