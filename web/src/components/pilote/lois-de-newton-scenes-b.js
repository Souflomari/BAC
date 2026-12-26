/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les lois de Newton » (V3), deuxième partie : le jeu `plan` de la scène `mobile`.
 *
 * Un plan d'angle `al` (0 : horizontal), un solide, ses forces, son repère. Positions et longueurs calculées :
 * les flèches de force ont une longueur proportionnelle à leur valeur (échelle commune kf = 140 px / (m·g)).
 *
 * Paramètres : al (degrés, animable) · sm (+1 : le plan monte vers la droite, −1 : vers la gauche) · x (position du solide,
 * fraction de la longueur du plan à partir de son pied) · m (kg) · fv, Fv (N : le frottement et la force motrice) ·
 * P, RN, f, F (les flèches, 0 → 1), R (la résultante R⃗ = R⃗_N + f⃗ et son parallélogramme) · comp (les composantes de P⃗) ·
 * rep (le repère (O, i⃗, j⃗)) · sens (desc | mont : le sens de l'axe Ox le long du plan) · xo (la place de O) ·
 * ch, cn (la chronophotographie de la caisse dont la force est coupée ; cn : intervalles montrés, 0 → 10) ·
 * wag, bt, vue (le bus qui freine et sa bille ; bt : 0 → 1 ; vue : bus | sol) · dist (la cote d'une distance, texte) ·
 * lect (une lecture écrite sous la figure) · sujet (24r | 22r : la disposition imprimée d'un sujet) · nom (« (S) »).
 */
import {
  G, sinD, cosD, fr, COUPE, xCoupe, N_COUPE, BUS, busX, billeX, S22,
} from "./lois-de-newton-outils";

export function jeuPlan(ctx, O, D) {
  const { E, clamp } = ctx;
  const { lab, setFx } = O;
  const { L, setC, setT, fleche, ou, ptsPath } = D;
  const PVY = 500, LP0 = 440, LPH = 840, BW = 170, BH = 80, KM = 190;
  const rad = (d) => (d * Math.PI) / 180;

  return {
    p: {
      al: 0, sm: -1, x: 0.5, m: 1, fv: 0, Fv: 0, P: 0, RN: 0, f: 0, F: 0, R: 0, comp: 0, rep: 0, sens: "desc", xo: 0.85,
      ch: 0, cn: 0, wag: 0, bt: 0, vue: "bus", dist: "", lect: "", sujet: "", nom: "",
    },
    build(g, s) {
      s.pl = {};
      const t = s.pl;
      /* le plan */
      t.plan = E("g", {}, g);
      L(t.plan, "k-dim", 2.5, 40, PVY, 960, PVY);
      t.fond = E("path", { class: "s-dim", opacity: 0.16 }, t.plan);
      t.surf = E("line", { class: "k-ink", "stroke-width": 5, "stroke-linecap": "round" }, t.plan);
      t.alpha = E("path", { class: "k-dim nofill", "stroke-width": 3 }, t.plan);
      t.alphaL = lab(t.plan, 0, 0, "α", "nw-l s-ink", "middle", 26);
      t.pts = E("g", {}, t.plan);
      t.ptsL = {};
      ["O", "A", "B", "C"].forEach((k) => { t.ptsL[k] = { tick: E("line", { class: "k-ink", "stroke-width": 3 }, t.pts), txt: lab(t.pts, 0, 0, k, "nw-g s-ink", "middle", 28) }; });
      /* le solide */
      t.bloc = E("g", {}, t.plan);
      E("rect", { x: -BW / 2, y: -BH / 2, width: BW, height: BH, rx: 5, class: "cell k-ink", "stroke-width": 3.5 }, t.bloc);
      t.nom = lab(t.bloc, -14, BH / 2 + 28, "", "nw-l s-ink", "end", 24); t.nom.style.fontSize = "24px"; t.nom.__fs = 24;   // le nom du solide : sous son bord, à gauche de la droite de P⃗ (dans le solide, il touchait cette droite)
      /* la chronophotographie */
      t.chr = E("g", {}, t.plan);
      t.cd = []; for (let i = 0; i <= 10; i++) t.cd.push(E("circle", { r: 6, class: "s-ink" }, t.chr));
      /* les forces */
      t.Pa = fleche(g, "ink", 6); t.Pl = lab(g, 0, 0, "*P⃗*", "nw-g s-ink", "middle", 28);
      t.Na = fleche(g, "ink", 6); t.Nl = lab(g, 0, 0, "*R⃗*_{N}", "nw-g s-ink", "middle", 28);
      t.fa = fleche(g, "ink", 4); t.fl = lab(g, 0, 0, "*f⃗*", "nw-g s-ink", "middle", 28);
      t.Fa = fleche(g, "ink", 8.5); t.Fl = lab(g, 0, 0, "*F⃗*", "nw-g s-ink", "middle", 28);
      t.Ra = fleche(g, "a", 6.5); t.Rl = lab(g, 0, 0, "*R⃗*", "nw-g s-a", "middle", 30);
      t.par1 = L(g, "k-dim", 3, 0, 0, 0, 0, { "stroke-dasharray": "9 7" }); t.par2 = L(g, "k-dim", 3, 0, 0, 0, 0, { "stroke-dasharray": "9 7" });
      t.cx = fleche(g, "a", 5.5); t.cy = fleche(g, "a", 5.5);
      t.cxl = lab(g, 0, 0, "*m·g·*sin α", "nw-l s-a", "start", 24); t.cyl = lab(g, 0, 0, "*m·g·*cos α", "nw-l s-a", "start", 24);
      /* le repère */
      t.rep = E("g", {}, g);
      t.ri = fleche(t.rep, "ink", 4.5); t.rj = fleche(t.rep, "ink", 4.5);
      t.ril = lab(t.rep, 0, 0, "*i⃗*", "nw-l s-ink", "middle", 26); t.rjl = lab(t.rep, 0, 0, "*j⃗*", "nw-l s-ink", "middle", 26);
      t.rO = E("circle", { r: 6, class: "s-ink" }, t.rep); t.rOl = lab(t.rep, 0, 0, "O", "nw-l s-ink", "middle", 26);
      /* une distance */
      t.dist = E("g", {}, g);
      t.dl = L(t.dist, "k-ink", 3, 0, 0, 0, 0); t.d1 = L(t.dist, "k-ink", 3, 0, 0, 0, 0); t.d2 = L(t.dist, "k-ink", 3, 0, 0, 0, 0);
      t.dt = lab(t.dist, 0, 0, "", "nw-g s-ink", "middle", 28);
      t.lect = lab(g, 500, 652, "", "nw-g s-ink", "middle", 30);

      /* le bus qui freine */
      t.bus = E("g", {}, g);
      t.route = E("g", {}, t.bus);
      L(t.route, "k-dim", 3, 40, 520, 960, 520);
      t.marq = []; for (let k = -2; k < 14; k++) t.marq.push(L(t.route, "k-dim", 3, 0, 520, 0, 534));
      t.poteau = E("g", {}, t.route);
      L(t.poteau, "k-ink", 6, 0, 520, 0, 380); E("circle", { cx: 0, cy: 372, r: 11, class: "s-ink" }, t.poteau);
      lab(t.poteau, 0, 350, "poteau", "nw-s s-c", "middle", 20);
      t.car = E("g", {}, t.bus);
      E("rect", { x: 0, y: 360, width: BUS.lon, height: 150, rx: 8, class: "cell k-ink", "stroke-width": 4 }, t.car);
      L(t.car, "k-ink", 4, 0, 462, BUS.lon, 462);
      [60, BUS.lon - 60].forEach((cx) => E("circle", { cx, cy: 512, r: 24, class: "s-bg k-ink", "stroke-width": 4 }, t.car));
      [70, 140, 210, 280].forEach((cx) => E("rect", { x: cx, y: 382, width: 52, height: 44, rx: 4, class: "k-dim nofill", "stroke-width": 2.5 }, t.car));
      t.bille = E("circle", { r: 13, class: "s-ink" }, t.bus);
      t.busl = lab(t.bus, 0, 0, "", "nw-l s-c", "middle", 22);
    },
    render(s) {
      const p = s.p, t = s.pl;
      const plan = p.wag < 0.5;
      t.plan.style.opacity = plan ? 1 : 0; t.bus.style.opacity = plan ? 0 : 1;
      ["Pa", "Na", "fa", "Fa", "Ra", "cx", "cy"].forEach((k) => { if (!plan) t[k].g.style.opacity = 0; });
      if (!plan) { s.pl.rep.style.opacity = 0; ["Pl", "Nl", "fl", "Fl", "Rl", "cxl", "cyl"].forEach((k) => (t[k].style.opacity = 0)); t.dist.style.opacity = 0; t.par1.style.opacity = 0; t.par2.style.opacity = 0; }
      setFx(t.lect, p.lect || ""); t.lect.style.opacity = p.lect ? 1 : 0;
      if (!plan) { rendreBus(p, t); return; }

      const al = clamp(p.al, 0, 90), sm = p.sm < 0 ? -1 : 1, a = rad(al);
      const LP = LP0 + (LPH - LP0) * clamp(1 - al / 10, 0, 1);
      const PVX = sm > 0 ? 100 : 900;
      const u = [sm * Math.cos(a), -Math.sin(a)], nn = [-sm * Math.sin(a), -Math.cos(a)];
      const ox = p.sens === "desc" ? [-u[0], -u[1]] : u;                        // l'axe Ox
      const top = [PVX + LP * u[0], PVY + LP * u[1]];
      t.fond.setAttribute("d", ptsPath([[PVX, PVY], top, [top[0], PVY]]) + "Z");
      t.surf.setAttribute("x1", PVX); t.surf.setAttribute("y1", PVY); t.surf.setAttribute("x2", top[0].toFixed(1)); t.surf.setAttribute("y2", top[1].toFixed(1));
      // l'angle α
      const ar = al < 20 ? 64 : 80, arc = []; for (let k = 0; k <= 16; k++) { const th = (al * k) / 16; arc.push([PVX + sm * ar * cosD(th), PVY - ar * sinD(th)]); }
      t.alpha.setAttribute("d", ptsPath(arc)); t.alpha.style.opacity = ou(al / 6);
      setT(t.alphaL, PVX + sm * (ar + 30) * cosD(al / 2), PVY - (ar + 30) * sinD(al / 2) + 9); t.alphaL.style.opacity = ou(al / 6);
      const pt = (fr_) => [PVX + fr_ * LP * u[0], PVY + fr_ * LP * u[1]];

      // la position du solide
      const sFrac = p.ch > 0.5 ? (50 + KM * xCoupe(clamp(p.cn, 0, N_COUPE) * COUPE.tau)) / LP : clamp(p.x, BW / 2 / LP + 0.012, 1 - BW / 2 / LP - 0.012);   // le solide reste sur le plan
      const C0 = pt(sFrac), Gc = [C0[0] + nn[0] * BH / 2, C0[1] + nn[1] * BH / 2];
      t.bloc.setAttribute("transform", `translate(${Gc[0].toFixed(1)} ${Gc[1].toFixed(1)}) rotate(${(-sm * al).toFixed(2)})`);
      setFx(t.nom, p.nom || "");
      const court = String(p.nom || "").length <= 3;   // « (S) » tient dans le solide, en bas à gauche ; un nom long se pose sous le solide
      t.nom.setAttribute("text-anchor", court ? "start" : sm > 0 ? "start" : "end");   // sous le solide, du côté où la droite de P⃗ ne passe pas (elle s'incline vers le bas du plan)
      if (court) setT(t.nom, -BW / 2 + 10, BH / 2 - 14); else setT(t.nom, sm > 0 ? 14 : -14, BH / 2 + 28);
      // les repères imprimés d'un sujet
      const sj = p.sujet;
      Object.values(t.ptsL).forEach((o) => { o.tick.style.opacity = 0; o.txt.style.opacity = 0; });
      const marque = (k, f) => { const q = pt(f), o = t.ptsL[k]; o.tick.setAttribute("x1", q[0]); o.tick.setAttribute("y1", q[1]); o.tick.setAttribute("x2", q[0] + nn[0] * -14); o.tick.setAttribute("y2", q[1] + nn[1] * -14); o.tick.style.opacity = 1; setT(o.txt, q[0] - nn[0] * 38, q[1] - nn[1] * 38 + 9); o.txt.style.opacity = 1; };
      if (sj === "11n") { marque("B", 0.05); marque("C", 0.95); }
      if (sj === "24r") { marque("A", 0.97); marque("B", 0.03); }
      if (sj === "22r") { const k = 0.84 / (S22.OA + S22.AB); marque("O", 0.04); marque("A", 0.04 + S22.OA * k); marque("B", 0.04 + (S22.OA + S22.AB) * k); }

      // les forces, à l'échelle commune
      const kf = 170 / (Math.max(p.m, 1e-6) * G), mg = p.m * G;
      const down = [0, 1], dirF = ox, dirf = [-ox[0], -ox[1]];
      const pa = ou(p.P), na = ou(p.RN), fa = ou(p.f) * (1 - (p.ch > 0.5 ? ou((p.cn - (N_COUPE - 0.4)) / 0.4) : 0)), Fa = ou(p.F);   // la caisse arrêtée : plus de frottement cinétique
      const Pst = [Gc[0], Gc[1]];
      t.Pa.set(Pst[0], Pst[1], Pst[0], Pst[1] + kf * mg * pa); t.Pa.g.style.opacity = pa;
      setT(t.Pl, Pst[0] - 22, Pst[1] + kf * mg * pa + 8); t.Pl.style.opacity = pa > 0.97 ? 1 : 0;
      const RNv = mg * cosD(al) * kf;
      t.Na.set(Gc[0], Gc[1], Gc[0] + nn[0] * RNv * na, Gc[1] + nn[1] * RNv * na); t.Na.g.style.opacity = na;
      setT(t.Nl, Gc[0] + nn[0] * RNv * na + nn[0] * 30 + 18, Gc[1] + nn[1] * RNv * na + nn[1] * 30); t.Nl.style.opacity = na > 0.97 ? 1 : 0;
      const fL = p.fv > 0 ? Math.max(kf * p.fv * fa, 46 * fa) : 0;   // longueur minimale : une f⃗ très courte reste une flèche lisible (la valeur est écrite dans le sous-titre ; seule la longueur est relevée)
      const f0 = [Gc[0], Gc[1]];   // toutes les forces partent de G ; f⃗ (fine, tête petite) et F⃗ (épaisse, grosse tête) se distinguent par le trait, pas par le point de départ
      t.fa.set(f0[0], f0[1], f0[0] + dirf[0] * fL, f0[1] + dirf[1] * fL, 11); t.fa.g.style.opacity = fa > 0 && p.fv > 0 ? fa : 0;
      /* l'étiquette suit le bout de SA flèche, même courte : un peu au-delà de la pointe, sur la droite de la flèche */
      /* flèche courte : elle finit dans le solide, l'étiquette passe alors au-delà de son bord, du côté de f⃗ */
      if (fL >= BW / 2 + 14) setT(t.fl, f0[0] + dirf[0] * (fL + 26), f0[1] + dirf[1] * (fL + 26) + 8);
      else setT(t.fl, f0[0] + dirf[0] * (BW / 2 - 14) + nn[0] * (BH / 2 + 28), f0[1] + dirf[1] * (BW / 2 - 14) + nn[1] * (BH / 2 + 28) + 8);   // f⃗ finit dans le solide : son nom passe au-dessus du solide, du côté de f⃗, hors de la ligne des axes
      t.fl.style.opacity = fa > 0.97 && p.fv > 0 ? 1 : 0;
      const FL = kf * p.Fv * Fa;
      const F0 = [Gc[0], Gc[1]];
      t.Fa.set(F0[0], F0[1], F0[0] + dirF[0] * FL, F0[1] + dirF[1] * FL, 18); t.Fa.g.style.opacity = Fa > 0 && p.Fv > 0 ? Fa : 0;
      const dFl = Math.max(FL, BW / 2) + 26; setT(t.Fl, F0[0] + dirF[0] * dFl, F0[1] + dirF[1] * dFl + 8); t.Fl.style.opacity = Fa > 0.97 && p.Fv > 0 ? 1 : 0;
      // R⃗ = R⃗_N + f⃗ et son parallélogramme
      const ro = ou(p.R), Rx = nn[0] * RNv + dirf[0] * kf * p.fv, Ry = nn[1] * RNv + dirf[1] * kf * p.fv;
      t.Ra.set(Gc[0], Gc[1], Gc[0] + Rx * ro, Gc[1] + Ry * ro, 15); t.Ra.g.style.opacity = ro;
      setT(t.Rl, Gc[0] + Rx * ro - 28, Gc[1] + Ry * ro - 12); t.Rl.style.opacity = ro > 0.97 ? 1 : 0;
      const tN = [Gc[0] + nn[0] * RNv, Gc[1] + nn[1] * RNv], tf = [Gc[0] + dirf[0] * kf * p.fv, Gc[1] + dirf[1] * kf * p.fv];
      t.par1.setAttribute("x1", tN[0]); t.par1.setAttribute("y1", tN[1]); t.par1.setAttribute("x2", Gc[0] + Rx); t.par1.setAttribute("y2", Gc[1] + Ry);
      t.par2.setAttribute("x1", tf[0]); t.par2.setAttribute("y1", tf[1]); t.par2.setAttribute("x2", Gc[0] + Rx); t.par2.setAttribute("y2", Gc[1] + Ry);
      t.par1.style.opacity = ro; t.par2.style.opacity = ro;
      // les composantes de P⃗ : le long du plan (vers le bas) et perpendiculairement
      const co = ou(p.comp), kx = kf * mg * sinD(al) * co, ky = kf * mg * cosD(al) * co;
      t.cx.set(Gc[0], Gc[1], Gc[0] - u[0] * kx, Gc[1] - u[1] * kx, 14); t.cx.g.style.opacity = co;
      t.cy.set(Gc[0], Gc[1], Gc[0] - nn[0] * ky, Gc[1] - nn[1] * ky, 14); t.cy.g.style.opacity = co;
            /* les noms des composantes ne se posent que sur un angle où ils restent lisibles (au-delà de 50°, les flèches se serrent contre P⃗) */
      t.cxl.setAttribute("text-anchor", sm < 0 ? "start" : "end");   // m·g·sin α : au bout de sa flèche, au-dessus du plan, au-delà du bord du solide
      setT(t.cxl, clamp(Gc[0] - u[0] * kx + (sm < 0 ? 46 : -46), sm < 0 ? 20 : 180, sm < 0 ? 823 : 980), Gc[1] - u[1] * kx + 4); t.cxl.style.opacity = co > 0.97 && al > 8 && al < 50 ? 1 : 0;
      t.cyl.setAttribute("text-anchor", sm < 0 ? "end" : "start");
      setT(t.cyl, Gc[0] - nn[0] * ky + (sm < 0 ? -14 : 14), Gc[1] - nn[1] * ky - 12); t.cyl.style.opacity = co > 0.97 && al > 8 && al < 50 ? 1 : 0;
      // le repère, posé à part sur le plan
      /* sur une figure de sujet, le repère part du point marqué du plan (A ou O) ; ailleurs, il est posé un peu au-dessus */
      const O0 = pt(p.xo), surG = !sj && Math.abs(p.x - p.xo) < 0.02;   // le solide part de O : l'origine du repère est son centre G
      const O1 = sj ? O0 : surG ? Gc : [O0[0] + nn[0] * 34, O0[1] + nn[1] * 34];
      const AX = sj === "22r" ? 64 : sj ? 96 : surG ? 130 : 72;   // sujet 2022 : l'axe finit avant le solide ; solide en O : l'axe dépasse le solide   // hors sujet, un repère plus court : son nom reste loin des forces dessinées sur le solide
      t.ri.set(O1[0], O1[1], O1[0] + ox[0] * AX, O1[1] + ox[1] * AX, 14);
      t.rj.set(O1[0], O1[1], O1[0] + nn[0] * AX, O1[1] + nn[1] * AX, 14);
      const ilp = sj === "22r" ? 26 : sj ? -28 : 10;   // sur une figure de sujet, l'axe est sur le plan : son nom passe sous le plan, loin du solide et de ses forces
      setT(t.ril, O1[0] + ox[0] * AX + ox[0] * (sj === "22r" ? 10 : 18) + nn[0] * ilp, O1[1] + ox[1] * AX + ox[1] * (sj === "22r" ? 10 : 18) + nn[1] * ilp + 8);
      setT(t.rjl, O1[0] + nn[0] * (AX + 22) - sm * 16, O1[1] + nn[1] * (AX + 22) + 8);
      setC(t.rO, O1[0], O1[1]); const oO = surG ? BW / 2 + 26 : 22, oN = surG ? 12 : 16;   // solide en O : le nom se pose hors du solide, au-delà de son bord, du côté opposé à Ox
      setT(t.rOl, O1[0] - ox[0] * oO - nn[0] * oN * (surG ? -1 : 1), O1[1] - ox[1] * oO - nn[1] * oN * (surG ? -1 : 1) + 9);
      const un = sj === "24r";
      setFx(t.ril, un ? "*i⃗*_{1}" : "*i⃗*"); setFx(t.rjl, un ? "*j⃗*_{1}" : "*j⃗*");
      setFx(t.rOl, sj ? "" : "O");
      t.rep.style.opacity = p.rep * (1 - ou((al - 70) / 10));   // plan presque vertical : l'axe j⃗ sortirait de la scène
      // une distance, à côté du plan
      if (p.dist) {
        const q0 = pt(Math.min(p.x, 0.9)), q1 = pt(0.9);
        const off = [nn[0] * (BH + 30), nn[1] * (BH + 30)];   // la cote court parallèlement à la pente, au-dessus du solide
        t.dl.setAttribute("x1", q0[0] + off[0]); t.dl.setAttribute("y1", q0[1] + off[1]); t.dl.setAttribute("x2", q1[0] + off[0]); t.dl.setAttribute("y2", q1[1] + off[1]);
        [[t.d1, q0], [t.d2, q1]].forEach(([l, q]) => { l.setAttribute("x1", q[0] + off[0] - nn[0] * 12); l.setAttribute("y1", q[1] + off[1] - nn[1] * 12); l.setAttribute("x2", q[0] + off[0] + nn[0] * 12); l.setAttribute("y2", q[1] + off[1] + nn[1] * 12); });
        setT(t.dt, (q0[0] + q1[0]) / 2 + off[0] + nn[0] * 50, (q0[1] + q1[1]) / 2 + off[1] + nn[1] * 50 + 10);
        setFx(t.dt, p.dist); t.dist.style.opacity = 1;
      } else t.dist.style.opacity = 0;
      // la chronophotographie : une rangée de points au-dessus du solide
      for (let i = 0; i <= 10; i++) {
        const q = pt((50 + KM * xCoupe(i * COUPE.tau)) / LP), vis = ou(p.ch) * ou(p.cn * 12) * ou((p.cn - i) * 12 + 1);   // aucune marque avant la question
        setC(t.cd[i], q[0] + nn[0] * (BH + 200), q[1] + nn[1] * (BH + 200)); t.cd[i].style.opacity = vis;
      }
    },
  };

  function rendreBus(p, t) {
    const T = BUS.T * clamp(p.bt, 0, 1), k = BUS.k, sol = p.vue === "sol";
    const xb = 150 + (sol ? k * busX(T) : 0);
    t.car.setAttribute("transform", `translate(${xb.toFixed(1)} 0)`);
    // la bille : sur le plancher du bus ; sa position relative est xB − xb
    const relatif = BUS.bille0 + k * (billeX(T) - busX(T));
    const bx = sol ? 150 + BUS.bille0 + k * billeX(T) : 150 + relatif;
    setC(t.bille, bx, 462 - 13);
    // le sol : fixe vu du sol, défile à l'envers vu du bus
    const dec = sol ? 0 : -k * busX(T);
    t.marq.forEach((l, i) => { const x = 40 + i * 70 + dec; const y = ((x - 40) % 980 + 980) % 980 + 40; l.setAttribute("x1", y); l.setAttribute("x2", y); l.style.opacity = y > 960 ? 0 : 1; });
    t.poteau.setAttribute("transform", `translate(${(760 + dec).toFixed(1)} 0)`);
    t.poteau.style.opacity = 760 + dec < 40 ? 0 : 1;
    setFx(t.busl, sol ? "vue du sol" : "vue du bus");
    setT(t.busl, 500, 600);
  }
}
