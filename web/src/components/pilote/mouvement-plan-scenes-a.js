/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Mouvement plan : le projectile », première partie : la scène `mobile`, copiée de celle de
 * « Les lois de Newton » (aiguillage par `jeu`, titre et sous-titre), avec UN jeu nouveau : `tir` (vue de côté,
 * chronophotographie, ombres sur les axes, cinq décors). Les jeux `table`, `piste`, `plan`, `rampes` et `paire` ne
 * sont pas copiés : aucune étape ne s'en sert.
 *
 * Toutes les positions viennent de `tir()` (mouvement-plan-outils.js) ; les couleurs, des classes seulement. L'accent
 * (k-a, s-a) est réservé à ce que l'étape cherche : Δv⃗, a⃗, la flèche, la portée, les ombres lues. Les échelles en x et
 * en y sont les mêmes (aucun angle déformé). Une étiquette ne paraît qu'après ce qu'elle nomme.
 *
 * Jeu `tir`, paramètres :
 *   decor   table (l'énigme) · nav (le navire vu du quai) · champ (tir oblique, sol plat) · 15n · 19n · 23r (figures de sujets)
 *   v0 al h le lancer (m·s⁻¹, degrés, m : hauteur du départ au-dessus de O)
 *   b2      la balle lâchée de l'énigme (0/1) ; m2 une seconde balle lancée de même (elle se pose sur les premiers points)
 *   tau n   l'intervalle (s) ; le nombre d'éclairs montrés (continu : c'est la révélation) ; nmax arrête à la montée
 *   pts     les points (0 → 1, de gauche à droite)       par  la parabole continue (0 → 1, tracée de gauche à droite)
 *   ox oy   les ombres sur l'axe horizontal / vertical (0 → 1, une à une)       lien  le trait pointillé entre les deux balles
 *   v0a vv vs   le vecteur v⃗₀ ; les vecteurs vitesse (0 → 1) aux points de la liste `vs` (« 24 », « S » : le sommet)
 *   dv ds   les constructions Δv⃗ = v⃗ᵢ₊₂ − v⃗ᵢ (0 → 1) pour les i de `ds`        ac  a⃗ = g⃗ aux points listés (« S135 »)
 *   cf cp   la cote de la flèche, la cote de la portée (0 → 1)        fant fa cfg cpg  la trajectoire fantôme (angle `fa`)
 *   sm miroir comp ang rep gr   le sommet marqué · le reflet de la montée · les composantes de v⃗₀ · l'arc de α · le repère · le quadrillage (m)
 *   chrono lect   deux lignes de texte calculé       lache  le navire et la pierre (0 → 1)       vlab  le nom du vecteur v⃗₀
 */
import { G, tir, fr, ENIG, N_ENIG, S15, S23 } from "./mouvement-plan-outils";
import { outilsDessin } from "./mouvement-plan-dessin";

const NP = 23;                                       // points M₀ à M₂₂ au plus
const KV = { table: 30, champ: 10, "15n": 13, "19n": 4.5, "23r": 6 };      // px par m·s⁻¹
const KA = 5;                                        // px par m·s⁻² (a⃗)
const ECH = { table: [1, "1"], champ: [10, "10"] };  // l'échelle des vitesses : valeur du segment

function jeuTir(ctx, O, D) {
  const { E, clamp } = ctx;
  const { lab, setFx } = O;
  const { L, setC, setT, fleche, ptsPath, ou } = D;

  /** le passage du monde (m, y vers le haut) à l'écran */
  function vue(p) {
    switch (p.decor) {
      case "table": return { k: 380, x0: 200, y0: 150 };
      case "15n": return { k: 92, x0: 90, y0: 500 };
      case "19n": return { k: 30, x0: 130, y0: 380 };
      case "23r": return { k: 42, x0: 70, y0: 500 };
      default: return p.h > 0.01 ? { k: 52, x0: 120, y0: 560 } : { k: 78, x0: 120, y0: 545 };
    }
  }
  const poly = (m, v, t0, t1, n = 64) => { const pts = []; for (let i = 0; i <= n; i++) { const [x, y] = m.pos(t0 + ((t1 - t0) * i) / n); pts.push([v.x0 + v.k * x, v.y0 - v.k * y]); } return ptsPath(pts); };
  const dash = (cls, w, d) => ({ class: `${cls} nofill`, "stroke-width": w, "stroke-dasharray": d, "stroke-linecap": "round" });

  return {
    p: {
      decor: "champ", v0: 10, al: 60, h: 0, b2: 0, m2: 0, tau: 0.1, n: 0, nmax: 0, pts: 0, par: 0, ox: 0, oy: 0, lien: 0,
      v0a: 0, vv: 0, vs: "", dv: 0, ds: "", ac: "", cf: 0, cp: 0, fant: 0, fa: 60, cfg: 0, cpg: 0, sm: 0, miroir: 0, comp: 0,
      ang: 0, rep: 0, gr: 0, chrono: "", lect: "", lache: 0, vlab: "*v⃗*_{0}",
    },
    build(g, s) {
      const t = (s.tr = {});
      /* ---- les décors fixes ---- */
      t.gTable = E("g", {}, g);
      E("rect", { x: 20, y: 150, width: 182, height: 24, class: "cell k-ink", "stroke-width": 3 }, t.gTable);
      L(t.gTable, "k-ink", 6, 42, 174, 42, 625); L(t.gTable, "k-ink", 6, 180, 174, 180, 625);
      L(t.gTable, "k-dim", 3, 20, 625, 700, 625);
      lab(t.gTable, 110, 214, "table", "nw-s s-c", "middle", 22);
      t.gChamp = E("g", {}, g);
      t.gChamp.ground = L(t.gChamp, "k-dim", 3, 40, 545, 970, 545);
      /* 2015 N, figure 1 : le terrain de golf, à l'échelle ; la trajectoire ne se trace qu'après la réponse */
      t.g15 = E("g", {}, g);
      {
        const k = 92, X0 = 90, Y0 = 500, a = (S15.al * Math.PI) / 180, xA = X0 + S15.OA * k, xB = xA + S15.AB * k * Math.cos(a), yB = Y0 - S15.AB * k * Math.sin(a), xT = xB + S15.BT * k, xC = xT + 90;
        E("path", { d: `M${X0} ${Y0}L${xA} ${Y0}L${xB.toFixed(1)} ${yB.toFixed(1)}L${(xT - 14).toFixed(1)} ${yB.toFixed(1)}q14 22 28 0L${xC.toFixed(1)} ${yB.toFixed(1)}`, class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, t.g15);
        L(t.g15, "k-dim", 3, xA, Y0, 930, Y0, { "stroke-dasharray": "10 9" }); fleche(t.g15, "ink", 3).set(926, Y0, 966, Y0, 14); fleche(t.g15, "ink", 3).set(X0, Y0, X0, 190, 14);
        lab(t.g15, 964, Y0 + 36, "*x*", "nw-l s-ink", "end", 26); lab(t.g15, X0 + 14, 206, "*y*", "nw-l s-ink", "start", 26);
        const arc = []; for (let i = 0; i <= 10; i++) arc.push([xA + 84 * Math.cos((a * i) / 10), Y0 - 84 * Math.sin((a * i) / 10)]);
        E("path", { d: ptsPath(arc), class: "k-ink nofill", "stroke-width": 3 }, t.g15); lab(t.g15, xA + 110, Y0 - 14, "α", "nw-l s-ink", "middle", 26);
        [["O", X0 - 14, Y0 + 32, "end"], ["A", xA, Y0 + 38, "middle"], ["B", xB, yB - 18, "middle"], ["C", xC + 14, yB + 10, "start"], ["T", xT, yB + 54, "middle"]].forEach(([n, x, y, an]) => lab(t.g15, x, y, n, "nw-g s-ink", an, 28));
        [[xA, Y0], [xB, yB], [xC, yB], [xT, yB]].forEach(([x, y]) => E("circle", { cx: x, cy: y, r: 7, class: "s-ink" }, t.g15));
      }
      t.g19 = E("g", {}, g);
      {
        const a = (cl, d, w = 6) => E("path", { d, class: `${cl} nofill`, "stroke-width": w, "stroke-linecap": "round" }, t.g19);
        a("k-ink", "M20 452 C 62 452 92 392.4 130 380");
        L(t.g19, "k-ink", 3, 130, 380, 296, 380); L(t.g19, "k-dim", 3, 300, 380, 905, 380, { "stroke-dasharray": "10 9" });
        fleche(t.g19, "ink", 3).set(250, 380, 308, 380, 14);
        fleche(t.g19, "ink", 3).set(130, 380, 130, 236, 14);
        fleche(t.g19, "ink", 5).set(130, 380, 166, 380, 11); fleche(t.g19, "ink", 5).set(130, 380, 130, 344, 11);
        lab(t.g19, 316, 366, "*x*", "nw-l s-ink", "start", 24); lab(t.g19, 142, 236, "*y*", "nw-l s-ink", "start", 24);
        lab(t.g19, 148, 406, "*i⃗*_{1}", "nw-l s-ink", "start", 22); lab(t.g19, 98, 358, "*j⃗*_{1}", "nw-l s-ink", "end", 22);
        lab(t.g19, 116, 416, "C", "nw-g s-ink", "start", 28);
        E("rect", { x: 610, y: 416, width: 290, height: 9, rx: 3, class: "s-dim" }, t.g19);
        lab(t.g19, 916, 430, "(π)", "nw-l s-ink", "start", 24);
        t.g19.P = E("circle", { r: 8, class: "s-ink" }, t.g19);
        t.g19.Pl = lab(t.g19, 0, 0, "P", "nw-g s-ink", "middle", 28);
      }
      t.g23 = E("g", {}, g);
      {
        const k = 42, X0 = 70, Y0 = 500, Xf = X0 + S23.D * k, Xe = X0 + (S23.D + S23.d) * k, Xc = X0 + 0.73 * k, Ya = Y0 - S23.h * k;
        L(t.g23, "k-ink", 3, X0 - 20, Y0, 950, Y0);
        fleche(t.g23, "ink", 3).set(X0, Y0, X0, 300, 14); fleche(t.g23, "ink", 3).set(900, Y0, 956, Y0, 14);
        fleche(t.g23, "ink", 5).set(X0, Y0, X0 + 21, Y0, 9); fleche(t.g23, "ink", 5).set(X0, Y0, X0, Y0 - 21, 9);
        lab(t.g23, X0 + 6, Y0 + 58, "*i⃗*", "nw-l s-ink", "start", 22); lab(t.g23, X0 + 14, Y0 - 44, "*j⃗*", "nw-l s-ink", "start", 22);
        lab(t.g23, 964, Y0 - 10, "*x*", "nw-l s-ink", "end", 24); lab(t.g23, X0 + 12, 308, "*y*", "nw-l s-ink", "start", 24);
        lab(t.g23, X0 - 22, Y0 + 28, "O", "nw-l s-ink", "end", 24);
        E("circle", { cx: X0, cy: Ya, r: 8, class: "s-ink" }, t.g23); lab(t.g23, X0 + 16, Ya + 36, "A", "nw-g s-ink", "start", 28);
        L(t.g23, "k-dim", 3, X0, Ya, X0 + 150, Ya, { "stroke-dasharray": "9 8" });
        fleche(t.g23, "dim", 3).set(X0 - 30, Y0, X0 - 30, Ya, 11); fleche(t.g23, "dim", 3).set(X0 - 30, Ya, X0 - 30, Y0, 11);
        lab(t.g23, X0 - 42, (Y0 + Ya) / 2 + 8, "*h*", "nw-l s-ink", "end", 24);
        L(t.g23, "k-ink", 7, Xf, Y0, Xf, Y0 - S23.Hf * k); L(t.g23, "k-dim", 3, Xf - 16, Y0 - S23.Hf * k, Xf + 16, Y0 - S23.Hf * k, { "stroke-dasharray": "6 6" });
        lab(t.g23, Xf - 14, Y0 - 52, "filet", "nw-l s-ink", "end", 24);
        fleche(t.g23, "dim", 3).set(Xf + 26, Y0, Xf + 26, Y0 - S23.Hf * k, 11); fleche(t.g23, "dim", 3).set(Xf + 26, Y0 - S23.Hf * k, Xf + 26, Y0, 11);
        lab(t.g23, Xf + 38, Y0 - 40, "*H*_{f}", "nw-l s-ink", "start", 24);
        [Xc, Xe].forEach((x) => L(t.g23, "k-ink", 4, x - 8, Y0 + 10, x + 8, Y0 - 10));
        lab(t.g23, Xc + 10, Y0 - 16, "C", "nw-l s-ink", "start", 24); lab(t.g23, Xe, Y0 - 18, "E", "nw-l s-ink", "middle", 24);
        const yd = Y0 + 80, yd2 = Y0 + 46;
        L(t.g23, "k-dim", 2.5, X0, Y0, X0, yd + 8, { "stroke-dasharray": "6 6" }); L(t.g23, "k-dim", 2.5, Xf, Y0, Xf, yd + 8, { "stroke-dasharray": "6 6" }); L(t.g23, "k-dim", 2.5, Xe, Y0, Xe, yd2 + 8, { "stroke-dasharray": "6 6" });
        fleche(t.g23, "dim", 3).set(X0, yd, Xf, yd, 11); fleche(t.g23, "dim", 3).set(Xf, yd, X0, yd, 11);
        fleche(t.g23, "dim", 3).set(Xf, yd2, Xe, yd2, 11); fleche(t.g23, "dim", 3).set(Xe, yd2, Xf, yd2, 11);
        lab(t.g23, (X0 + Xf) / 2, yd - 8, "*D*", "nw-l s-ink", "middle", 24); lab(t.g23, (Xf + Xe) / 2, yd2 - 8, "*d*", "nw-l s-ink", "middle", 24);
        lab(t.g23, 500, 640, "C et E : lignes de fond", "nw-s s-c", "middle", 22);
      }
      /* le navire vu du quai */
      t.gNav = E("g", {}, g);
      {
        L(t.gNav, "k-dim", 3, 20, 572, 980, 572);
        E("rect", { x: 20, y: 540, width: 130, height: 32, class: "cell k-ink", "stroke-width": 3 }, t.gNav);
        lab(t.gNav, 85, 612, "quai", "nw-s s-c", "middle", 22);
        t.ship = E("g", {}, t.gNav);
        E("path", { d: "M0 520 L380 520 L340 572 L40 572 Z", class: "cell k-ink", "stroke-width": 4 }, t.ship);
        L(t.ship, "k-ink", 6, 190, 520, 190, 270);
        L(t.ship, "k-ink", 4, 190, 330, 290, 400); L(t.ship, "k-ink", 4, 190, 330, 90, 400);
        lab(t.ship, 232, 440, "mât", "nw-l s-ink", "start", 24); lab(t.ship, 40, 548, "pont", "nw-s s-c", "start", 22);
        t.stoneTr = E("path", { class: "k-a nofill", "stroke-width": 3.5, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, t.gNav);
        t.stone = E("circle", { r: 11, class: "s-a" }, t.gNav);
      }
      /* ---- le dessin dynamique ---- */
      t.gD = E("g", {}, g);
      const D1 = t.gD;
      t.gr = E("g", {}, D1);
      t.axes = E("g", {}, D1);
      t.axes.ax = fleche(t.axes, "ink", 3); t.axes.ay = fleche(t.axes, "ink", 3);
      t.axes.i = fleche(t.axes, "ink", 5); t.axes.j = fleche(t.axes, "ink", 5);
      t.axes.lx = lab(t.axes, 0, 0, "*x*", "nw-l s-ink", "start", 24); t.axes.ly = lab(t.axes, 0, 0, "*y*", "nw-l s-ink", "start", 24);
      t.axes.li = lab(t.axes, 0, 0, "*i⃗*", "nw-l s-ink", "middle", 22); t.axes.lj = lab(t.axes, 0, 0, "*j⃗*", "nw-l s-ink", "end", 22);
      t.axes.lo = lab(t.axes, 0, 0, "O", "nw-l s-ink", "end", 24);
      t.avert = L(D1, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "5 8" });                 // l'axe vertical des ombres (retour)
      t.fantP = E("path", dash("k-dim", 4, "11 9"), D1);
      t.parP = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linecap": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, D1);
      t.mirP = E("path", dash("k-dim", 3.5, "4 8"), D1);
      t.lien = []; t.lkX = []; t.lkY = []; t.shX = []; t.shY = []; t.dots = []; t.dots2 = []; t.dots3 = []; t.mir = []; t.ml = [];
      for (let i = 0; i < NP; i++) {
        t.lien.push(L(D1, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "7 7" }));
        t.lkX.push(L(D1, "k-dim", 2, 0, 0, 0, 0, { "stroke-dasharray": "3 7" })); t.lkY.push(L(D1, "k-dim", 2, 0, 0, 0, 0, { "stroke-dasharray": "3 7" }));
        t.shX.push(E("rect", { width: 14, height: 14, class: "s-a" }, D1)); t.shY.push(E("rect", { width: 14, height: 14, class: "s-a" }, D1));
      }
      for (let i = 0; i < NP; i++) {
        t.dots2.push(E("circle", { r: 10, class: "s-bg k-ink", "stroke-width": 3.2 }, D1));
        t.dots3.push(E("circle", { r: 13, class: "s-bg k-ink", "stroke-width": 3 }, D1));
        t.dots.push(E("circle", { r: 7, class: "s-ink" }, D1));
        t.mir.push(E("circle", { r: 8, class: "s-bg k-dim", "stroke-width": 2.6, "stroke-dasharray": "4 4" }, D1));
        t.ml.push(lab(D1, 0, 0, `*M*_{${i}}`, "nw-l s-ink", "middle", 22));
      }
      t.balls = E("g", {}, D1);
      t.ballL = E("circle", { r: 10, class: "s-bg k-ink", "stroke-width": 3.2 }, t.balls); t.ballT = E("circle", { r: 7, class: "s-ink" }, t.balls);
      t.S = E("g", {}, D1); E("circle", { r: 9, class: "s-ink" }, t.S); t.Sl = lab(t.S, 0, 0, "S", "nw-g s-ink", "start", 30);
      t.A = E("g", {}, D1); E("circle", { r: 8, class: "s-ink" }, t.A); t.Al = lab(t.A, 0, 0, "A", "nw-g s-ink", "start", 28);
      /* vecteurs */
      t.va = []; t.vr = []; t.dva = []; t.vl = []; t.aa = []; t.al = [];
      for (let i = 0; i <= NP; i++) { t.va.push(fleche(D1, "ink", 3.6)); t.vr.push(fleche(D1, "dim", 3, "9 7")); t.dva.push(fleche(D1, "a", 5.5)); t.vl.push(lab(D1, 0, 0, "", "nw-l s-ink", "start", 22)); t.aa.push(fleche(D1, "a", 5.5)); t.al.push(lab(D1, 0, 0, "*a⃗*", "nw-l s-a", "start", 26)); }
      t.dvl = lab(D1, 0, 0, "Δ*v⃗*", "nw-g s-a", "start", 28);
      t.v0 = fleche(D1, "ink", 4); t.v0l = lab(D1, 0, 0, "", "nw-l s-ink", "start", 24);
      t.cx = L(D1, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "6 6" }); t.cy = L(D1, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "6 6" });
      t.vx = fleche(D1, "a", 5); t.vy = fleche(D1, "ink", 5);
      t.vxl = lab(D1, 0, 0, "*v⃗*_{0x}", "nw-l s-a", "middle", 24); t.vyl = lab(D1, 0, 0, "*v⃗*_{0y}", "nw-l s-ink", "end", 24);
      t.arc = E("path", { class: "k-ink nofill", "stroke-width": 3 }, D1); t.arcl = lab(D1, 0, 0, "α", "nw-l s-ink", "middle", 26);
      /* cotes */
      const cote = () => { const c = E("g", {}, D1); c.l1 = L(c, "k-a", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "7 7" }); c.a = fleche(c, "a", 3.5); c.b = fleche(c, "a", 3.5); c.t = lab(c, 0, 0, "", "nw-g s-a", "start", 28); return c; };
      t.cF = cote(); t.cFg = cote(); t.cP = cote(); t.cPg = cote();
      /* échelle des vitesses, textes */
      t.ech = E("g", {}, D1); t.ech.l = L(t.ech, "k-ink", 3, 0, 0, 0, 0); t.ech.a = L(t.ech, "k-ink", 3, 0, 0, 0, 0); t.ech.b = L(t.ech, "k-ink", 3, 0, 0, 0, 0);
      t.ech.t = lab(t.ech, 940, 612, "", "nw-s s-c", "end", 22);
      t.sub = lab(D1, 500, 126, "", "nw-g s-ink", "middle", 30);
      t.chr = lab(D1, 500, 168, "", "nw-g s-ink", "middle", 28);
      t.axV = E("g", {}, D1); t.axVl = lab(t.axV, 0, 0, "ombres sur un axe vertical", "nw-s s-c", "middle", 22);
    },
    render(s) {
      const p = s.p, t = s.tr, dc = p.decor, nav = dc === "nav";
      t.gTable.style.display = dc === "table" ? "" : "none";
      t.gChamp.style.display = dc === "champ" ? "" : "none";
      t.g15.style.display = dc === "15n" ? "" : "none";
      t.g19.style.display = dc === "19n" ? "" : "none";
      t.g23.style.display = dc === "23r" ? "" : "none";
      t.gNav.style.display = nav ? "" : "none";
      t.gD.style.display = nav ? "none" : "";
      if (nav) {
        const f = clamp(p.lache, 0, 1), X0 = 260, xs = X0 + 190 + 330 * f, ys = 270 + 250 * f * f, nn = 40;
        t.ship.setAttribute("transform", `translate(${(X0 + 330 * f).toFixed(1)} 0)`);
        t.stone.setAttribute("cx", xs.toFixed(1)); t.stone.setAttribute("cy", (f > 0 ? ys : 258).toFixed(1));
        const pts = []; for (let i = 0; i <= nn; i++) { const u = (f * i) / nn; pts.push([X0 + 190 + 330 * u, 270 + 250 * u * u]); }
        t.stoneTr.setAttribute("d", f > 0.001 ? ptsPath(pts) : ""); t.stoneTr.style.opacity = f > 0.001 ? 1 : 0;
        return;
      }
      const v = vue(p), X = (x) => v.x0 + v.k * x, Y = (y) => v.y0 - v.k * y;
      { const gr0 = t.gChamp.ground; gr0.setAttribute("y1", v.y0); gr0.setAttribute("y2", v.y0); }
      const m = tir({ v0: p.v0, al: p.al, h: p.h }), tau = p.tau;
      const tab = dc === "table", kv = KV[dc] || 10;
      const nm = Math.floor(m.tS / tau + 1e-9), nt = Math.floor(m.tVol / tau + 1e-9);
      const cap = p.nmax > 0 ? p.nmax : 1e9, nn = Math.min(p.n, cap);
      const NT = tab ? N_ENIG : Math.min(nt, NP - 1);

      /* le quadrillage */
      t.gr.textContent = "";
      if (p.gr > 0.001) {
        const xa = tab ? v.x0 : 40, xb = tab ? 700 : 970, ya = tab ? v.y0 : 150, yb = tab ? 625 : v.y0 + 1;
        for (let x = 0; X(x) <= xb; x += p.gr) L(t.gr, "k-dim", 1.2, X(x), ya, X(x), yb).style.opacity = 0.28;
        for (let y = tab ? -ENIG.h : 0; Y(y) >= ya - 0.5; y += p.gr) L(t.gr, "k-dim", 1.2, xa, Y(y), xb, Y(y)).style.opacity = 0.28;
      }
      /* le repère (O, i⃗, j⃗) */
      t.axes.style.display = p.rep > 0.01 && dc === "champ" ? "" : "none";
      if (dc === "champ") {
        t.axes.ax.set(v.x0, v.y0, 960, v.y0, 14); t.axes.ay.set(v.x0, v.y0, v.x0, 150, 14);
        t.axes.i.set(v.x0, v.y0, v.x0 + 44, v.y0, 11); t.axes.j.set(v.x0, v.y0, v.x0, v.y0 - 44, 11);
        setT(t.axes.lx, 950, v.y0 - 14); t.axes.lx.setAttribute("text-anchor", "end"); setT(t.axes.ly, v.x0 + 14, 164);
        setT(t.axes.li, v.x0 + 26, v.y0 + 30); setT(t.axes.lj, v.x0 - 12, v.y0 - 34); setT(t.axes.lo, v.x0 - 14, v.y0 + 28);
      }
      /* le point de départ A (O au sol) */
      const dep = [X(0), Y(p.h)];
      t.A.style.display = p.h > 0.01 && dc === "champ" ? "" : "none";
      if (p.h > 0.01) { t.A.setAttribute("transform", `translate(${dep[0]} ${dep[1]})`); setT(t.Al, 14, 36); }
      t.g19.P.setAttribute("cx", X(m.portee).toFixed(1)); t.g19.P.setAttribute("cy", v.y0); setT(t.g19.Pl, X(m.portee), v.y0 + 32);

      /* trajectoires */
      const tr = (mm) => poly(mm, v, 0, dc === "15n" ? S15.tT : mm.tVol);   // la balle de golf s'arrête au trou
      t.parP.setAttribute("d", tr(m)); t.parP.style.strokeDashoffset = 1000 * (1 - ou(p.par)); t.parP.style.opacity = p.par > 0.001 ? 1 : 0;
      const mf = tir({ v0: p.v0, al: p.fa, h: p.h });
      t.fantP.setAttribute("d", tr(mf)); t.fantP.style.opacity = p.fant;
      /* le reflet de la montée autour de la verticale de S */
      {
        const pts = []; for (let i = 0; i <= 40; i++) { const tt = (m.tS * i) / 40, [x, y] = m.pos(tt); pts.push([X(2 * m.xS - x), Y(y)]); }
        t.mirP.setAttribute("d", ptsPath(pts)); t.mirP.style.opacity = p.miroir;
      }

      /* les points, les ombres, les liens */
      const garde = () => !(tab && (p.vv > 0.01 || p.dv > 0.01));   // un vecteur montré porte déjà son nom vᵢ : les noms Mᵢ s'effacent
      const kM = (i) => { const [x, y] = m.pos(i * tau); return [X(x), Y(y)]; };
      for (let i = 0; i < NP; i++) {
        const ok = i <= NT;
        const pf = p.pts >= 1 ? 1 : i <= nm ? ou((p.pts * (nm + 1) - i) * 12) : 0;
        const vis = ok ? ou((nn - i) * 12 + 1) * pf : 0;
        const [x, y] = kM(i);
        setC(t.dots[i], x, y); t.dots[i].style.opacity = vis;
        /* la balle lâchée (ronds creux, à la verticale du bord), et la copie lourde (m2) sous les points de la balle lancée */
        setC(t.dots2[i], X(0), y); t.dots2[i].style.opacity = tab && p.b2 ? vis : 0;
        setC(t.dots3[i], x, y); t.dots3[i].style.opacity = p.m2 ? vis : 0;
        setT(t.ml[i], x, y - 24); t.ml[i].style.opacity = tab && i % 2 === 0 && vis > 0.97 && garde() ? 1 : 0;
        /* trait entre les deux balles à chaque éclair */
        t.lien[i].setAttribute("x1", X(0)); t.lien[i].setAttribute("x2", x); t.lien[i].setAttribute("y1", y); t.lien[i].setAttribute("y2", y);
        t.lien[i].style.opacity = tab && p.b2 ? p.lien * vis * (i > 0 ? 1 : 0) : 0;
        /* les ombres : horizontale sur l'axe des x, verticale sur l'axe des y (ou sur l'axe d'ombres du retour) */
        const dm = i <= nm;
        const fox = dm ? ou((p.ox * (nm + 1) - i) * 12) : p.ox >= 1 ? ou((p.n - i) * 12 + 1) : 0;
        const foy = dm ? ou((p.oy * (nm + 1) - i) * 12) : p.oy >= 1 ? ou((p.n - i) * 12 + 1) : 0;
        const okS = ok && !tab;
        t.shX[i].setAttribute("x", (x - 7).toFixed(1)); t.shX[i].setAttribute("y", (v.y0 - 7).toFixed(1)); t.shX[i].style.opacity = okS ? fox : 0;
        t.lkX[i].setAttribute("x1", x); t.lkX[i].setAttribute("x2", x); t.lkX[i].setAttribute("y1", y); t.lkX[i].setAttribute("y2", v.y0); t.lkX[i].style.opacity = okS ? fox * ou(vis * 2) * (y < v.y0 - 8 ? 1 : 0) : 0;
        const ax = tab ? 820 : v.x0;
        t.shY[i].setAttribute("x", (ax - 7).toFixed(1)); t.shY[i].setAttribute("y", (y - 7).toFixed(1)); t.shY[i].style.opacity = ok ? (tab ? p.oy * vis : foy) : 0;
        t.lkY[i].setAttribute("x1", ax); t.lkY[i].setAttribute("x2", tab ? X(0) : x); t.lkY[i].setAttribute("y1", y); t.lkY[i].setAttribute("y2", y);
        t.lkY[i].style.opacity = ok ? (tab ? p.oy * vis * (i > 0 ? 1 : 0) : foy * ou(vis * 2) * (x > v.x0 + 8 ? 1 : 0)) : 0;
        /* le reflet de la montée : les points de la montée, de l'autre côté de S */
        const mi = dm ? (() => { const [mx, my] = m.pos(i * tau); return [X(2 * m.xS - mx), Y(my)]; })() : [0, 0];
        setC(t.mir[i], mi[0], mi[1]); t.mir[i].style.opacity = 0;
      }
      t.avert.setAttribute("x1", 820); t.avert.setAttribute("x2", 820); t.avert.setAttribute("y1", v.y0); t.avert.setAttribute("y2", 625); t.avert.style.opacity = tab ? p.oy : 0;
      t.axVl.setAttribute("x", 960); t.axVl.setAttribute("y", 662); t.axVl.setAttribute("text-anchor", "end"); t.axV.style.opacity = tab ? p.oy : 0;
      /* les deux balles de l'énigme, à l'instant n·τ */
      {
        const tt = clamp(p.n, 0, N_ENIG) * tau, [bx, by] = m.pos(tt);
        setC(t.ballT, X(bx), Y(by)); setC(t.ballL, X(0), Y(m.pos(tt)[1]));
        t.balls.style.opacity = tab ? 1 : 0; t.ballL.style.opacity = p.b2 ? 1 : 0;
        if (tab && !p.b2) { /* la balle lancée seule */ }
      }
      /* le sommet S */
      t.S.setAttribute("transform", `translate(${X(m.xS).toFixed(1)} ${Y(m.yS).toFixed(1)})`); setT(t.Sl, 14, -12); t.S.style.opacity = p.sm;

      /* les vecteurs vitesse */
      const vsl = String(p.vs || "").split(""), dsl = String(p.ds || "").split("").map(Number);
      const pos = (c) => (c === "S" ? [m.xS, m.yS, m.vit(m.tS)] : [m.pos(Number(c) * tau)[0], m.pos(Number(c) * tau)[1], m.vit(Number(c) * tau)]);
      for (let i = 0; i <= NP; i++) {
        const ch = i === NP ? "S" : String(i);
        const est = vsl.includes(ch) && (i === NP || i <= NT);
        const o = est ? ou(p.vv) * (i === NP ? 1 : ou((nn - i) * 12 + 1)) : 0;
        if (est && o > 0.01) {
          const [wx, wy, vv] = pos(ch), x = X(wx), y = Y(wy), ex = x + vv[0] * kv * ou(p.vv), ey = y - vv[1] * kv * ou(p.vv);
          t.va[i].set(x, y, ex, ey, 12); t.va[i].g.style.opacity = o;
          setFx(t.vl[i], i === NP ? "*v⃗*" : `*v⃗*_{${i}}`);
          t.vl[i].setAttribute("text-anchor", tab ? "end" : "start");
          if (tab) setT(t.vl[i], (x + ex) / 2 - 12, (y + ey) / 2 + 34); else setT(t.vl[i], ex + 8, ey - 10);
          t.vl[i].style.opacity = ou(p.vv) > 0.97 ? 1 : 0;
        } else { t.va[i].g.style.opacity = 0; t.vl[i].style.opacity = 0; }
        const dd = i < NP && dsl.includes(i) && i + 2 <= NT, od = dd ? ou(p.dv) * ou((nn - i - 2) * 12 + 1) : 0;
        if (dd && od > 0.01) {
          const [wx, wy] = m.pos(i * tau), x = X(wx), y = Y(wy), vi = m.vit(i * tau), vj = m.vit((i + 2) * tau);
          const tix = x + vi[0] * kv, tiy = y - vi[1] * kv, tjx = x + vj[0] * kv, tjy = y - vj[1] * kv;
          t.vr[i].set(x, y, tjx, tjy, 12); t.vr[i].g.style.opacity = ou(p.dv * 3);
          const q = ou(p.dv * 1.5 - 0.5);
          t.dva[i].set(tix, tiy, tix + (tjx - tix) * q, tiy + (tjy - tiy) * q, 12); t.dva[i].g.style.opacity = od;
        } else { t.vr[i].g.style.opacity = 0; t.dva[i].g.style.opacity = 0; }
      }
      const dK = dsl.filter((i) => i + 2 <= NT);
      if (dK.length && p.dv > 0.97) {
        const i = dK[dK.length - 1], [wx, wy] = m.pos(i * tau), vi = m.vit(i * tau), vj = m.vit((i + 2) * tau);
        const mx = X(wx) + ((vi[0] + vj[0]) / 2) * kv, my = Y(wy) - ((vi[1] + vj[1]) / 2) * kv;
        setT(t.dvl, mx + 12, my + 6); t.dvl.style.opacity = 1;
      } else t.dvl.style.opacity = 0;
      /* a⃗ = g⃗ : une flèche vers le bas en chaque point listé */
      const acl = String(p.ac || "").split("");
      for (let i = 0; i <= NP; i++) {
        const ch = i === NP ? "S" : String(i), est = acl.includes(ch) && (i === NP || i <= NT);
        if (est) {
          const [wx, wy] = pos(ch), x = X(wx), y = Y(wy);
          t.aa[i].set(x, y, x, y + G * KA, 13); t.aa[i].g.style.opacity = 1; setT(t.al[i], x + 14, y + G * KA - 6); t.al[i].style.opacity = 1;
        } else { t.aa[i].g.style.opacity = 0; t.al[i].style.opacity = 0; }
      }
      /* v⃗₀, ses composantes et l'arc de α */
      {
        const a = (p.al * Math.PI) / 180, [sx, sy] = dep, L0 = p.v0 * kv, ex = sx + L0 * Math.cos(a), ey = sy - L0 * Math.sin(a);
        const o = ou(p.v0a) * (dc === "table" ? 0 : 1);
        const fig = dc === "19n" || dc === "23r";
        setFx(t.arcl, dc === "15n" ? "θ" : "α");
        t.v0.set(sx, sy, sx + (ex - sx) * o, sy + (ey - sy) * o, fig ? 20 : 13); t.v0.g.style.opacity = o;
        t.v0.ln.setAttribute("stroke-width", fig ? 7 : 4); t.v0.ln.setAttribute("class", fig ? "k-a" : "k-ink"); t.v0.hd.setAttribute("class", fig ? "s-a" : "s-ink"); t.v0l.setAttribute("class", fig ? "nw-l s-a" : "nw-l s-ink");
        setFx(t.v0l, p.vlab); t.v0l.setAttribute("text-anchor", fig ? "end" : "start"); setT(t.v0l, fig ? ex - 6 : ex + 10, fig ? ey - 28 : ey - 6); t.v0l.style.opacity = o > 0.97 ? 1 : 0;
        const ra = Math.min(60, L0 * 0.55), pa = [];
        for (let i = 0; i <= 14; i++) { const u = (a * i) / 14; pa.push([sx + ra * Math.cos(u), sy - ra * Math.sin(u)]); }
        t.arc.setAttribute("d", ptsPath(pa)); t.arc.style.opacity = ou(p.ang) * (a > 0.03 ? 1 : 0);
        setT(t.arcl, sx + (ra + 22) * Math.cos(a / 2), sy - (ra + 22) * Math.sin(a / 2) + 8); t.arcl.style.opacity = t.arc.style.opacity;
        const cx = ou(p.comp), tx = sx + L0 * Math.cos(a), ty = sy - L0 * Math.sin(a);
        t.vx.set(sx, sy + 26, sx + (tx - sx) * cx, sy + 26, 13); t.vx.g.style.opacity = cx;
        t.vy.set(sx - 26, sy, sx - 26, sy + (ty - sy) * cx, 13); t.vy.g.style.opacity = cx;
        t.cx.setAttribute("x1", tx); t.cx.setAttribute("x2", tx); t.cx.setAttribute("y1", ty); t.cx.setAttribute("y2", sy + 26); t.cx.style.opacity = cx;
        t.cy.setAttribute("x1", tx); t.cy.setAttribute("x2", sx - 26); t.cy.setAttribute("y1", ty); t.cy.setAttribute("y2", ty); t.cy.style.opacity = cx;
        setT(t.vxl, (sx + tx) / 2, sy + 62); t.vxl.style.opacity = cx > 0.97 ? 1 : 0;
        setT(t.vyl, sx - 40, (sy + ty) / 2 + 8); t.vyl.style.opacity = cx > 0.97 ? 1 : 0;
      }
      /* les cotes : la flèche (verticale, sous S), la portée (sous le sol) */
      const coteV = (c, mm, o, droite) => {
        const base = Y(p.h), xx = X(mm.xS) + (droite ? 18 : -18);
        c.l1.setAttribute("x1", X(mm.xS)); c.l1.setAttribute("x2", xx); c.l1.setAttribute("y1", Y(mm.yS)); c.l1.setAttribute("y2", Y(mm.yS)); c.l1.style.opacity = 1;
        c.a.set(xx, base, xx, Y(mm.yS), 12); c.b.set(xx, Y(mm.yS), xx, base, 12);
        c.t.setAttribute("text-anchor", droite ? "start" : "end");
        setFx(c.t, `${fr(mm.fleche, 2)} m`); setT(c.t, xx + (droite ? 12 : -12), (base + Y(mm.yS)) / 2 + 10);
        c.style.opacity = o;
      };
      coteV(t.cF, m, ou(p.cf), true); coteV(t.cFg, mf, ou(p.cfg), false);
      const coteH = (c, mm, o) => {
        const y = v.y0 + 40, xa = X(0), xb = X(mm.portee);
        c.l1.setAttribute("x1", xb); c.l1.setAttribute("x2", xb); c.l1.setAttribute("y1", v.y0); c.l1.setAttribute("y2", y + 10); c.l1.style.opacity = 1;
        c.a.set(xa, y, xb, y, 12); c.b.set(xb, y, xa, y, 12);
        c.t.setAttribute("text-anchor", "middle"); setFx(c.t, `${fr(mm.portee, 1)} m`); setT(c.t, (xa + xb) / 2, y + 40);
        c.style.opacity = o;
      };
      coteH(t.cP, m, ou(p.cp)); coteH(t.cPg, mf, ou(p.cpg));
      /* l'échelle des vitesses : dès qu'un vecteur paraît */
      const sv = (ou(p.vv) > 0.01 || ou(p.v0a) > 0.01 || ou(p.dv) > 0.01) && ECH[dc];
      if (sv) {
        const [val, txt] = ECH[dc], len = val * kv, x1 = 940, x0 = x1 - len, yy = 634;
        t.ech.l.setAttribute("x1", x0); t.ech.l.setAttribute("x2", x1); t.ech.l.setAttribute("y1", yy); t.ech.l.setAttribute("y2", yy);
        t.ech.a.setAttribute("x1", x0); t.ech.a.setAttribute("x2", x0); t.ech.a.setAttribute("y1", yy - 8); t.ech.a.setAttribute("y2", yy + 8);
        t.ech.b.setAttribute("x1", x1); t.ech.b.setAttribute("x2", x1); t.ech.b.setAttribute("y1", yy - 8); t.ech.b.setAttribute("y2", yy + 8);
        setFx(t.ech.t, `échelle : ${txt} m·s^{−1}`); setT(t.ech.t, x1, yy - 22);
      }
      t.ech.style.opacity = sv ? 1 : 0;
      setFx(t.sub, p.lect || ""); setT(t.sub, 500, tab ? 118 : 126); t.sub.style.opacity = p.lect ? 1 : 0;
      setFx(t.chr, p.chrono || ""); setT(t.chr, tab ? 930 : 500, tab ? 330 : 168); t.chr.setAttribute("text-anchor", tab ? "end" : "middle"); t.chr.style.opacity = p.chrono ? 1 : 0;
    },
  };
}

/* =====================================================================================================
   l'assemblage : la scène `mobile`
   ===================================================================================================== */
export function scenesA(ctx, O) {
  const { E, show } = ctx;
  const D = outilsDessin(ctx);
  const J = { tir: jeuTir(ctx, O, D) };
  const p = { jeu: "tir", tit: "", sub: "" };
  Object.values(J).forEach((j) => Object.assign(p, j.p));
  ctx.scene("mobile", {
    p,
    build(g) {
      this.ti = O.titre(g, "", "");
      this.G = {};
      Object.keys(J).forEach((k) => { this.G[k] = E("g", {}, g); J[k].build(this.G[k], this); });
    },
    render() {
      const j = this.p.jeu;
      Object.keys(J).forEach((k) => show(this.G[k], k === j ? 1 : 0));
      if (J[j]) J[j].render(this);
      this.ti.set(this.p.tit, String(this.p.sub));
    },
  });
}
