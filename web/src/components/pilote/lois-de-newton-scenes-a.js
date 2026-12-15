/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les lois de Newton » (V3), première partie : la scène nouvelle `mobile` (décision du plan §10 point 1)
 * et ses jeux `table`, `piste`, `rampes`, `paire` ; le jeu `plan` vit dans lois-de-newton-scenes-b.js.
 *
 * `mobile` est UNE scène à cinq jeux : `jeu` choisit ce qui se dessine, `tit` et `sub` le titre et le sous-titre.
 * Toutes les positions viennent des lois de mouvement de lois-de-newton-outils.js ; les couleurs, des classes seulement.
 * L'accent (k-a, s-a) est réservé à ce que l'étape cherche : Δv⃗, a⃗, ΣF⃗.
 *
 * Jeu `table` (la table à coussin d'air vue de dessus, grille de 1 cm ; la figure-clé), paramètres :
 *   v0x v0y ax ay ts   le mouvement (m·s⁻¹, m·s⁻² ; ts : l'instant où la force commence, en τ)
 *   n      le nombre d'intervalles montrés (0 → 10, continu : c'est la révélation)
 *   lanc   0 → 1 : le lanceur pousse le palet, puis le lâche (aucun point marqué pendant la poussée)
 *   F      la flèche de la force (sans nombre, dans le sens de a⃗)
 *   vv, vs les vecteurs vitesse (0 → 1) aux points de la liste `vs` (« 35 » : v⃗₃ et v⃗₅)
 *   dv, ds les constructions Δv⃗ = v⃗ᵢ₊₂ − v⃗ᵢ (0 → 1) pour les i de `ds`
 *   v0a    le vecteur vitesse initial v⃗₀ (0 → 1), à l'échelle
 *   ac, ai la flèche a⃗ (0 → 1) au point Mᵢ        cote  la cote M₃M₅        rep  le repère (O, i⃗)
 *   lect   une lecture écrite sous la table (texte calculé)
 * Jeu `piste` : voir plus bas. Jeu `rampes` : deux plans face à face. Jeu `paire` : les forces réciproques.
 */
import {
  TAU, V0, ECHELLE_V, ECHELLE_A, M3M5, R_VIRAGE, ANGLE_ENTREE, ANGLE_SORTIE, PISTE, sinD, cosD, fr, palet, Mcm, vCentree,
} from "./lois-de-newton-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

/* =====================================================================================================
   jeu `table`
   ===================================================================================================== */
function jeuTable(ctx, O, D) {
  const { E, clamp, ease } = ctx;
  const { lab, setFx } = O;
  const { L, setC, setT, fleche, ou } = D;
  const PX = 24, OX = 92, TX0 = 20, TX1 = 980, TY0 = 105, TY1 = 657;
  const OYT = TY0 + 2 * PX, OYM = TY0 + 11 * PX, OYB = TY0 + 21 * PX;
  const NMAX = 10;

  return {
    p: { v0x: V0, v0y: 0, ax: 0, ay: 0, ts: 0, n: 0, lanc: 1, F: 0, v0a: 0, vv: 0, vs: "", dv: 0, ds: "", ac: 0, ai: 4, cote: 0, rep: 0, lect: "" },
    build(g, s) {
      E("rect", { x: TX0, y: TY0, width: TX1 - TX0, height: TY1 - TY0, class: "cell" }, g);
      const gr = E("g", {}, g);
      for (let k = 0; TX0 + k * PX <= TX1 + 0.1; k++) { const l = L(gr, "k-dim", k % 5 === 0 ? 1.3 : 0.7, TX0 + k * PX, TY0, TX0 + k * PX, TY1); l.style.opacity = k % 5 === 0 ? 0.42 : 0.2; }
      for (let k = 0; TY0 + k * PX <= TY1 + 0.1; k++) { const l = L(gr, "k-dim", k % 5 === 0 ? 1.3 : 0.7, TX0, TY0 + k * PX, TX1, TY0 + k * PX); l.style.opacity = k % 5 === 0 ? 0.42 : 0.2; }
      lab(g, TX1 - 8, TY1 - 10, "grille : 1 cm", "nw-s s-c", "end", 20);

      s.tb = {};
      const t = s.tb;
      t.dots = []; t.labs = [];
      for (let i = 0; i <= NMAX; i++) { t.dots.push(E("circle", { r: 5.5, class: "s-ink" }, g)); t.labs.push(lab(g, 0, 0, `M_{${i}}`, "nw-l s-ink", "middle", 34)); }
      // cote M3M5
      t.cote = E("g", {}, g);
      t.cL = L(t.cote, "k-ink", 2.5, 0, 0, 0, 0); t.cA = L(t.cote, "k-ink", 2.5, 0, 0, 0, 0); t.cB = L(t.cote, "k-ink", 2.5, 0, 0, 0, 0);
      t.cT = lab(t.cote, 0, 0, `M_{3}M_{5} = ${fr(M3M5, 1)} cm`, "nw-l s-ink", "middle", 24);
      // le palet et son lanceur
      t.lanceur = E("g", {}, g);
      E("rect", { x: -34, y: -22, width: 16, height: 44, rx: 3, class: "s-dim" }, t.lanceur);
      L(t.lanceur, "k-dim", 5, -34, 0, -60, 0);
      t.pal = E("g", {}, g);
      E("circle", { r: 14, class: "s-bg k-ink", "stroke-width": 3.5 }, t.pal);
      E("circle", { r: 3.6, class: "s-ink" }, t.pal);
      // vecteurs
      t.va = []; t.vr = []; t.dva = []; t.vl = [];
      for (let i = 0; i <= NMAX; i++) {
        t.va.push(fleche(g, "ink", 3.6)); t.vr.push(fleche(g, "dim", 3, "9 7")); t.dva.push(fleche(g, "a", 5.5));
        t.vl.push(lab(g, 0, 0, `*v⃗*_{${i}}`, "nw-l s-ink", "start", 34));
      }
      t.dvl = lab(g, 0, 0, "Δ*v⃗*", "nw-g s-a", "start", 30);
      t.v0 = fleche(g, "ink", 3.6); t.v0l = lab(g, 0, 0, "*v⃗*_{0}", "nw-l s-ink", "start", 30);
      t.F = fleche(g, "ink", 6.5);
      t.Fl = lab(g, 0, 0, "*F⃗*", "nw-g s-ink", "middle", 30);
      t.aa = fleche(g, "a", 6.5);
      t.al = lab(g, 0, 0, "*a⃗*", "nw-g s-a", "middle", 30);
      // le repère (O, i⃗)
      t.rep = E("g", {}, g);
      t.rA = fleche(t.rep, "ink", 3);
      t.rI = fleche(t.rep, "ink", 5);
      t.rO = lab(t.rep, 0, 0, "O", "nw-l s-ink", "middle", 24);
      t.rIl = lab(t.rep, 0, 0, "*i⃗*", "nw-l s-ink", "middle", 24);
      t.rX = lab(t.rep, 0, 0, "*x*", "nw-l s-ink", "middle", 24);
      t.lect = lab(g, 500, 616, "", "nw-g s-ink", "middle", 30);
      t.sc1 = lab(g, TX1 - 10, TY0 + 28, "", "nw-s s-c", "end", 20);
      t.sc2 = lab(g, TX1 - 10, TY0 + 54, "", "nw-s s-c", "end", 20);
    },
    render(s) {
      const p = s.p, t = s.tb;
      const m = palet({ v0x: p.v0x, v0y: p.v0y, ax: p.ax, ay: p.ay, ts: p.ts * TAU });
      const oy = p.ay > 0.01 ? OYT : p.ay < -0.01 ? OYB : OYM;
      const P = (i) => { const c = Mcm(m, i); return [OX + c[0] * PX, oy + c[1] * PX]; };
      const Pt = (tt) => { const c = m.pos(tt).map((x) => x * 100); return [OX + c[0] * PX, oy + c[1] * PX]; };
      const lanc = clamp(p.lanc, 0, 1), n = p.n;

      // les points, et leurs noms : sur deux rangées (la seconde, sous la première) quand les points se serrent ;
      // un nom qui ne tient sur aucune rangée, ou qui tomberait sous le palet (M₈ à M₁₀ du palet freiné, à moins de 20 unités l'un de l'autre), n'est pas écrit
      const pcx = lanc < 1 ? [1e9, 1e9] : Pt(Math.max(0, n) * TAU);
      const rang = [-1e9, -1e9, -1e9, -1e9];   // dernier point nommé par rangée : [x0, y0, x1, y1]
      for (let i = 0; i <= NMAX; i++) {
        const [x, y] = P(i);
        const vis = i === 0 ? ou((lanc - 0.97) * 40) : ou((n - i) * 12 + 1);
        setC(t.dots[i], x, y); t.dots[i].style.opacity = vis;
        let r = -1;
        const sous = lanc >= 1 && n - i >= 1 && Math.hypot(x - pcx[0], y - pcx[1]) < 34;   // le palet couvre le nom
        if (sous) r = -1;
        else if (i === 0 || Math.hypot(x - rang[0], y - rang[1]) >= 44) r = 0;
        else if (Math.hypot(x - rang[2], y - rang[3]) >= 44) r = 1;
        if (r >= 0) { rang[2 * r] = x; rang[2 * r + 1] = y; }
        setT(t.labs[i], x, r === 1 ? y + 46 : y - 22); t.labs[i].style.opacity = r >= 0 ? vis : 0;
      }
      // le palet : en cours de poussée, puis sur sa trajectoire
      let pc;
      if (lanc < 1) { const e = ease(clamp(lanc / 0.8, 0, 1)); pc = [OX - 1.5 * PX * (1 - e), oy]; }
      else pc = Pt(Math.max(0, n) * TAU);
      t.pal.setAttribute("transform", `translate(${pc[0].toFixed(1)} ${pc[1].toFixed(1)})`);
      // le lanceur : il suit le palet pendant la poussée, puis recule et s'efface
      const rec = clamp((lanc - 0.8) / 0.2, 0, 1);
      t.lanceur.setAttribute("transform", `translate(${(pc[0] - 4 - 40 * rec).toFixed(1)} ${pc[1].toFixed(1)})`);
      t.lanceur.style.opacity = lanc >= 1 ? 0 : 1 - rec;

      // la force : une flèche sans nombre, dans le sens de a⃗
      const an = Math.hypot(p.ax, p.ay) || 1, ux = p.ax / an, uy = p.ay / an;
      t.F.set(pc[0] + ux * 16, pc[1] + uy * 16, pc[0] + ux * 66, pc[1] + uy * 66);
      t.F.g.style.opacity = p.F * (an > 0 && (p.ax || p.ay) ? 1 : 0) * (1 - ou(n - 0.5));   // la force s'efface quand le palet part : elle ne couvre pas les points tracés
      setT(t.Fl, pc[0] + ux * (Math.abs(uy) > 0.5 ? 0 : 42) - (Math.abs(uy) > 0.5 ? 22 : 0) - (Math.abs(uy) > 0.5 ? 0 : 0), pc[1] + uy * 94 + (Math.abs(uy) > 0.5 ? 10 : 50));
      t.Fl.style.opacity = t.F.g.style.opacity;

      // les vecteurs vitesse
      const ks = PX / ECHELLE_V;
      const [p0x, p0y] = P(0), vo = ou(p.v0a) * (1 - ou(n - 1));   // v⃗₀ s'efface quand les points sont tracés : v⃗₁, v⃗₃… prennent le relais
      t.v0.set(p0x, p0y, p0x + p.v0x * ks * vo, p0y + p.v0y * ks * vo); t.v0.g.style.opacity = vo;
      setT(t.v0l, p0x + p.v0x * ks * vo + 8, p0y + p.v0y * ks * vo - 12); t.v0l.style.opacity = vo > 0.97 ? 1 : 0;
      const rect = Math.abs(p.v0y) + Math.abs(p.ay) < 0.01;                  // mouvement rectiligne : les constructions se décalent
      const vsl = String(p.vs || "").split("").map(Number), dsl = String(p.ds || "").split("").map(Number);
      for (let i = 0; i <= NMAX; i++) {
        const est = vsl.includes(i) && i >= 1, o = ou(p.vv) * ou(n - i);
        const [x, y] = P(i), v = est ? vCentree(m, i) : [0, 0];
        if (est && o > 0.01) { t.va[i].set(x, y, x + v[0] * ks * ou(p.vv), y + v[1] * ks * ou(p.vv)); t.va[i].g.style.opacity = o; } else t.va[i].g.style.opacity = 0;
        setT(t.vl[i], x + v[0] * ks * ou(p.vv) + 8, y + v[1] * ks * ou(p.vv) - (rect ? 74 : 52));
        t.vl[i].style.opacity = est && ou(p.vv) > 0.97 && ou(n - i) > 0.97 ? 1 : 0;
        const dd = dsl.includes(i) && i >= 1, od = ou(p.dv) * ou(n - i - 1);
        if (dd && od > 0.01) {
          const vi = vCentree(m, i), vj = vCentree(m, i + 2);
          const tix = x + vi[0] * ks, tiy = y + vi[1] * ks, tjx = x + vj[0] * ks, tjy = y + vj[1] * ks;
          const dy1 = rect ? 22 : 0, dy2 = rect ? 46 : 0;
          t.vr[i].set(x, y + dy1, tjx, tjy + dy1); t.vr[i].g.style.opacity = ou(p.dv * 3);
          const q = ou(p.dv * 1.5 - 0.5);
          t.dva[i].set(tix, tiy + dy2, tix + (tjx - tix) * q, tiy + dy2 + (tjy - tiy) * q); t.dva[i].g.style.opacity = od;
        } else { t.vr[i].g.style.opacity = 0; t.dva[i].g.style.opacity = 0; }
      }
      // l'étiquette Δv⃗ : après le tracé, sur la dernière construction
      const dK = dsl.filter((i) => i >= 1);
      if (dK.length && p.dv > 0.97) {
        const i = dK[dK.length - 1], [x, y] = P(i), vi = vCentree(m, i), vj = vCentree(m, i + 2);
        const mx = x + ((vi[0] + vj[0]) / 2) * ks, my = y + ((vi[1] + vj[1]) / 2) * ks;
        setT(t.dvl, mx - 10, my + (rect ? 84 : 74)); t.dvl.style.opacity = 1;
      } else t.dvl.style.opacity = 0;

      // a⃗ : au point Mᵢ, à l'échelle
      const ka = PX / ECHELLE_A, [ax0, ay0] = P(p.ai), la = ou(p.ac);
      const dya = rect ? -50 : 0;   // sur la ligne des points, a⃗ se décale au-dessus : elle ne se superpose pas à v⃗₁
      t.aa.set(ax0, ay0 + dya, ax0 + p.ax * ka * la, ay0 + dya + p.ay * ka * la, 15);
      t.aa.g.style.opacity = la;
      if (rect) setT(t.al, ax0 + (p.ax * ka * la) / 2, ay0 + dya - 22);   // au-dessus de sa flèche, qui court entre les noms Mᵢ et les noms v⃗ᵢ   // force sur la ligne des points : le nom passe au-dessus des Mᵢ, pas sur eux
      else setT(t.al, ax0 + p.ax * ka * la + (Math.abs(p.ax) > 0.01 ? Math.sign(p.ax) * 26 : 0), ay0 + p.ay * ka * la + (Math.abs(p.ay) > 0.01 ? Math.sign(p.ay) * 30 : -2));
      t.al.style.opacity = la > 0.97 ? 1 : 0;

      // la cote M3M5, sous les points
      const c3 = P(3), c5 = P(5), yc = Math.max(c3[1], c5[1]) + 38;
      t.cL.setAttribute("x1", c3[0]); t.cL.setAttribute("x2", c5[0]); t.cL.setAttribute("y1", yc); t.cL.setAttribute("y2", yc);
      t.cA.setAttribute("x1", c3[0]); t.cA.setAttribute("x2", c3[0]); t.cA.setAttribute("y1", yc - 9); t.cA.setAttribute("y2", yc + 9);
      t.cB.setAttribute("x1", c5[0]); t.cB.setAttribute("x2", c5[0]); t.cB.setAttribute("y1", yc - 9); t.cB.setAttribute("y2", yc + 9);
      setT(t.cT, (c3[0] + c5[0]) / 2, yc + 32);
      t.cote.style.opacity = p.cote * ou(n - 5);

      // le repère (O, i⃗), posé sous le mouvement
      const ya = oy + 62;
      t.rA.set(OX, ya, OX + 17 * PX, ya, 14);
      t.rI.set(OX, ya, OX + 1.4 * PX, ya, 11);
      setT(t.rO, OX - 18, ya + 8); setT(t.rIl, OX + 0.7 * PX, ya + 30); setT(t.rX, OX + 17 * PX + 4, ya + 28);
      t.rep.style.opacity = p.rep;

      // les lectures et l'échelle des flèches
      setFx(t.lect, p.lect || "");
      t.lect.style.opacity = p.lect ? 1 : 0;
      const sv = ou(p.vv) > 0.01 || ou(p.dv) > 0.01;
      setFx(t.sc1, sv ? `vecteurs vitesse : 1 cm ↔ ${fr(ECHELLE_V, 1)} m·s^{−1}` : "");
      setFx(t.sc2, p.ac > 0.01 ? `*a⃗* : 1 cm ↔ ${fr(ECHELLE_A, 1)} m·s^{−2}` : "");
    },
  };
}

/* =====================================================================================================
   jeu `piste` : la moto réduite à un point G, dans un virage de rayon R (valeur de la leçon)
   Paramètres : R (m, fixe) · v (m·s⁻¹ : le compteur) · aT (m·s⁻², régime) · s (abscisse le long de la piste, m) ·
   base (u⃗, n⃗) · acc (a⃗, et ses composantes si comp) · cen (le centre de l’arc) · sf (ΣF⃗) · lect (texte calculé) ·
   cpt (le compteur est montré) · ctxt (le texte à côté de G : a_T et a_N côte à côte)
   ===================================================================================================== */
function jeuPiste(ctx, O, D) {
  const { E, clamp } = ctx;
  const { lab, setFx } = O;
  const { L, setC, setT, fleche, ou } = D;
  const K = 10;                                  // px par mètre
  const Rp = R_VIRAGE * K, a1 = ANGLE_ENTREE, a2 = ANGLE_SORTIE;
  const CX = 470, CY = 330;                      // le centre de l’arc ; le bas de l'arc est en (CX, CY + Rp)
  const arcLen = PISTE.arc;                      // m
  const L1 = PISTE.L1, L2 = PISTE.L2;            // les deux droites, m
  const [sx0, sy0] = [CX - Rp * sinD(a1) - L1 * K * cosD(a1), CY + Rp * cosD(a1) - L1 * K * sinD(a1)];
  const tot = L1 + arcLen + L2;
  const phi = (u) => -a1 + (u / arcLen) * (a1 + a2);              // inclinaison sur l'arc, degrés
  /** position et tangente (inclinaison, degrés) de l'abscisse s */
  function sur(sm) {
    const s = clamp(sm, 0, tot);
    if (s <= L1) { const d = s * K; return { x: sx0 + d * cosD(a1), y: sy0 + d * sinD(a1), inc: -a1, arc: false }; }
    if (s <= L1 + arcLen) { const f = phi(s - L1); return { x: CX + Rp * sinD(f), y: CY + Rp * cosD(f), inc: f, arc: true }; }
    const e = phi(arcLen), x0 = CX + Rp * sinD(e), y0 = CY + Rp * cosD(e), d = (s - L1 - arcLen) * K;
    return { x: x0 + d * cosD(a2), y: y0 - d * sinD(a2), inc: a2, arc: false };
  }
  const SC = 8;                                  // px par m·s⁻² (flèches a⃗)

  return {
    p: { R: R_VIRAGE, v: 20, aT: 0, s: 26, base: 0, acc: 0, comp: 0, cen: 0, sf: 0, lect: "", cpt: 1, ctxt: "" },
    arcLen,
    build(g, s) {
      s.pi = {};
      const t = s.pi;
      // la piste : droite, arc, droite
      const pts = [];
      for (let u = 0; u <= tot + 1e-9; u += 0.5) { const q = sur(u); pts.push([q.x, q.y]); }
      t.piste = E("path", { d: D.ptsPath(pts), class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      // le centre de l’arc et le rayon (dashé)
      t.cen = E("g", {}, g);
      L(t.cen, "k-dim", 2.5, CX, CY, CX, CY + Rp - 14, { "stroke-dasharray": "9 8" });
      E("circle", { cx: CX, cy: CY, r: 7, class: "s-ink" }, t.cen);
      lab(t.cen, CX + 16, CY + 8, "centre de l’arc", "nw-l s-ink", "start", 24);
      t.R = lab(t.cen, CX - 14, CY + Rp / 2 - 30, `*R* = ${fr(R_VIRAGE, 0)} m`, "nw-l s-c", "end", 24);
      // la moto : un point G
      t.G = E("g", {}, g);
      E("circle", { r: 13, class: "s-bg k-ink", "stroke-width": 4 }, t.G);
      E("circle", { r: 4, class: "s-ink" }, t.G);
      lab(t.G, -22, 36, "G", "nw-l s-ink", "middle", 24);
      // la base de Freinet
      t.base = E("g", {}, g);
      t.u = fleche(t.base, "ink", 5); t.nn = fleche(t.base, "ink", 5);
      t.ul = lab(t.base, 0, 0, "*u⃗*", "nw-l s-ink", "middle", 26); t.nl = lab(t.base, 0, 0, "*n⃗*", "nw-l s-ink", "middle", 26);
      // a⃗ et ses composantes
      t.aN = fleche(t.base, "a", 3.2, "10 7"); t.aT = fleche(t.base, "a", 3.2, "10 7");
      t.a = fleche(g, "a", 6.5);
      t.al = lab(g, 0, 0, "*a⃗*", "nw-g s-a", "middle", 30);
      t.aNl = lab(g, 0, 0, "*a*_{N}", "nw-l s-a", "start", 24); t.aTl = lab(g, 0, 0, "*a*_{T}", "nw-l s-a", "end", 24);
      t.sf = fleche(g, "a", 6.5); t.sfl = lab(g, 0, 0, "Σ*F⃗*", "nw-g s-a", "middle", 30);
      // le compteur et les lectures
      t.cpt = lab(g, 40, 140, "", "nw-g s-ink", "start", 32);
      t.ctxt = lab(g, 40, 180, "", "nw-l s-ink", "start", 26);
      t.lect = lab(g, 500, 648, "", "nw-g s-ink", "middle", 30);
      // une barre d'échelle pour a⃗
      t.ech = E("g", {}, g);
      L(t.ech, "k-ink", 4, 40, 640, 40 + 4 * SC, 640); L(t.ech, "k-ink", 4, 40, 632, 40, 648); L(t.ech, "k-ink", 4, 40 + 4 * SC, 632, 40 + 4 * SC, 648);
      lab(t.ech, 40 + 4 * SC + 12, 648, `4 m·s^{−2}`, "nw-s s-c", "start", 20);
    },
    render(s) {
      const p = s.p, t = s.pi;
      const q = sur(p.s), th = (q.inc * Math.PI) / 180;
      t.G.setAttribute("transform", `translate(${q.x.toFixed(1)} ${q.y.toFixed(1)})`);
      // sur l'arc, u⃗ est tangent, n⃗ pointe vers le centre ; hors de l'arc, la base de la droite
      const ux = Math.cos(th), uy = -Math.sin(th);
      let nx = Math.sin(th), ny = -Math.cos(th);           // vers le « dessus » de la piste
      const dessus = [nx, ny];
      const vers = q.arc ? [(CX - q.x) / Rp, (CY - q.y) / Rp] : dessus;
      t.base.style.opacity = p.base;
      t.u.set(q.x, q.y, q.x + ux * 80, q.y + uy * 80);
      t.nn.set(q.x, q.y, q.x + vers[0] * 80, q.y + vers[1] * 80);
      setT(t.ul, q.x + ux * 80 + 8, q.y + uy * 80 - 14);
      setT(t.nl, q.x + vers[0] * 80 + ux * 22, q.y + vers[1] * 80 + uy * 22 + 6);
      // a⃗ : aN vers le centre, aT le long de la piste
      const aNv = (p.v * p.v) / R_VIRAGE, aTv = p.aT;
      const accx = vers[0] * aNv * SC + ux * aTv * SC, accy = vers[1] * aNv * SC + uy * aTv * SC;
      const ao = ou(p.acc);
      t.a.set(q.x, q.y, q.x + accx * ao, q.y + accy * ao, 15);
      t.a.g.style.opacity = ao;
      const la_ = Math.hypot(accx, accy) || 1;   // a⃗ : au-delà de SA pointe, dans sa direction
      const dxa = la_ < 110 ? -34 : 24;   // a⃗ finit près de la pointe de n⃗ : son nom passe de l'autre côté de la flèche
      setT(t.al, q.x + accx * ao + (accx / la_) * 30 + ux * dxa, q.y + accy * ao + (accy / la_) * 30 + uy * dxa + 6);
      t.al.style.opacity = ao > 0.97 ? 1 : 0;
      const co = ou(p.comp) * ao;
      t.aN.set(q.x, q.y, q.x + vers[0] * aNv * SC * ao, q.y + vers[1] * aNv * SC * ao, 13); t.aN.g.style.opacity = co;
      t.aT.set(q.x, q.y, q.x + ux * aTv * SC * ao, q.y + uy * aTv * SC * ao, 13); t.aT.g.style.opacity = co;
      setT(t.aNl, q.x + vers[0] * aNv * SC * ao + vers[0] * 14 + ux * 34, q.y + vers[1] * aNv * SC * ao + vers[1] * 14 + uy * 34 + 6); t.aNl.style.opacity = co > 0.97 ? 1 : 0;
      if (aTv < 0) setT(t.aTl, q.x + ux * aTv * SC * ao - 20, q.y + uy * aTv * SC * ao - 40); else setT(t.aTl, q.x + ux * aTv * SC * ao - 10, q.y + uy * aTv * SC * ao + 28); t.aTl.style.opacity = co > 0.97 && Math.abs(aTv) > 0.01 ? 1 : 0;
      // ΣF⃗ : colinéaire à a⃗, de même sens (la masse est positive)
      const so = ou(p.sf);
      t.sf.set(q.x, q.y, q.x + accx * 1.0 * so, q.y + accy * 1.0 * so, 15);
      t.sf.g.style.opacity = so;
      setT(t.sfl, q.x + accx * so + 30, q.y + accy * so + 6);
      t.sfl.style.opacity = so > 0.97 ? 1 : 0;
      t.cen.style.opacity = p.cen;
      setFx(t.cpt, p.cpt ? `*v* = ${fr(p.v, 0)} m·s^{−1}` : "");
      setFx(t.ctxt, p.ctxt || ""); t.ctxt.style.opacity = p.ctxt ? 1 : 0;
      setFx(t.lect, p.lect || ""); t.lect.style.opacity = p.lect ? 1 : 0;
      t.ech.style.opacity = ao > 0.01 || so > 0.01 ? 1 : 0;
    },
  };
}

/* =====================================================================================================
   jeu `rampes` : deux plans face à face et une bille (cas idéal, sans frottement)
   Paramètres : b2 (pente du second plan, degrés) · bt (0 → 1 : la bille roule de son départ à sa remontée) ·
   hh (le pointillé de la hauteur de départ) · fin (la flèche « … » quand le second plan est horizontal)
   ===================================================================================================== */
function jeuRampes(ctx, O, D) {
  const { E, clamp } = ctx;
  const { lab } = O;
  const { L, setC, setT, fleche, ou } = D;
  const H = 120, VX = 300, VY = 540, A1 = 30, RB = 13;
  const x0 = VX - H / Math.tan((A1 * Math.PI) / 180);
  return {
    p: { b2: 30, bt: 0, hh: 1, fin: 0 },
    build(g, s) {
      s.ra = {};
      const t = s.ra;
      L(g, "k-dim", 2.5, 40, VY, 960, VY);
      t.sol = E("path", { class: "s-dim", opacity: 0.18 }, g);
      t.p1 = L(g, "k-ink", 5, x0, VY - H, VX, VY);
      t.p2 = L(g, "k-ink", 5, VX, VY, VX + 300, VY - 100);
      t.hh = L(g, "k-dim", 2.5, x0 - 20, VY - H, 960, VY - H, { "stroke-dasharray": "9 8" });
      t.hhl = lab(g, 960, VY - H - 40, "hauteur de départ", "nw-l s-c", "end", 22);
      t.bille = E("circle", { r: RB, class: "s-ink" }, g);
      t.fin = fleche(g, "ink", 5);
      t.finl = lab(g, 0, 0, "…", "nw-g s-ink", "middle", 34);
      t.al1 = lab(g, VX - 90, VY - 12, `${A1}°`, "nw-l s-c", "middle", 22);
      t.al2 = lab(g, VX + 90, VY - 12, "", "nw-l s-c", "middle", 22);
    },
    render(s) {
      const p = s.p, t = s.ra;
      const b2 = clamp(p.b2, 0, 60), tn = Math.tan((b2 * Math.PI) / 180), cb = Math.cos((b2 * Math.PI) / 180), sb = Math.sin((b2 * Math.PI) / 180);
      const ext = b2 > 0.5 ? Math.min(H / tn, 940 - VX) : 940 - VX;           // le second plan : jusqu'à la hauteur de départ, ou jusqu'au bord
      const top = b2 > 0.5 ? Math.min(H, ext * tn) : 0;
      t.p2.setAttribute("x2", (VX + ext).toFixed(1)); t.p2.setAttribute("y2", (VY - top).toFixed(1));
      t.hh.style.opacity = p.hh;
      t.hhl.style.opacity = p.hh;
      // la bille : sur le premier plan, puis sur le second ; au bord quand le second plan est horizontal
      const l1 = H / Math.sin((A1 * Math.PI) / 180), l2 = b2 > 0.5 ? Math.min(H / sb, (940 - VX) / cb) : 940 - VX + 60;
      const d = clamp(p.bt, 0, 1) * (l1 + (b2 > 0.5 ? Math.min(H / sb, ext / cb) : 940 - VX + 60));
      let x, y, nxs, nys;
      if (d <= l1) { const f = d / l1; x = x0 + (VX - x0) * f; y = VY - H + H * f; nxs = -Math.sin((A1 * Math.PI) / 180); nys = -Math.cos((A1 * Math.PI) / 180); }
      else { const e = d - l1; x = VX + e * cb; y = VY - e * sb; nxs = sb; nys = -cb; }
      setC(t.bille, x + nxs * RB, y + nys * RB);
      t.bille.style.opacity = x > 975 ? 0 : 1;
      // pente du second plan, écrite quand elle est inclinée
      t.al2.style.opacity = 0;
      t.al2.textContent = "";
      O.setFx(t.al2, "");
      setT(t.al2, VX + 120, VY - 12);
      t.fin.set(840, VY - 40, 940, VY - 40, 16);
      const bord = b2 <= 0.5 ? ou((x - 880) / 40) : 0, fo = Math.max(p.fin, bord);   // la flèche « … » paraît quand la bille atteint le bord
      t.fin.g.style.opacity = fo; t.finl.style.opacity = fo;
      setT(t.finl, 958, VY - 30);
    },
  };
}

/* =====================================================================================================
   jeu `paire` : deux corps et leurs forces réciproques
   Paramètres : dispo (h : le cheval et la pierre ; v : un livre sur une table) · fab, fba (les deux forces réciproques) ·
   sol (la force du sol sur le cheval) · p, r (le poids et l'action de la table sur le livre)
   ===================================================================================================== */
function jeuPaire(ctx, O, D) {
  const { E } = ctx;
  const { lab } = O;
  const { L, setT, fleche, ou } = D;
  const SOL = 520;
  return {
    p: { dispo: "h", fab: 0, fba: 0, sol: 0, p: 0, r: 0 },
    build(g, s) {
      s.pa = {};
      const t = s.pa;
      /* le cheval et la pierre */
      t.h = E("g", {}, g);
      L(t.h, "k-dim", 3, 40, SOL, 960, SOL);
      E("rect", { x: 270, y: SOL - 110, width: 160, height: 110, rx: 6, class: "cell k-ink", "stroke-width": 3.5 }, t.h);
      lab(t.h, 350, SOL - 48, "pierre", "nw-g s-ink", "middle", 30);
      E("rect", { x: 650, y: SOL - 150, width: 220, height: 150, rx: 6, class: "cell k-ink", "stroke-width": 3.5 }, t.h);
      lab(t.h, 760, SOL - 68, "cheval", "nw-g s-ink", "middle", 30);
      L(t.h, "k-ink", 3.5, 430, SOL - 55, 650, SOL - 55, { "stroke-dasharray": "2 9" });
      lab(t.h, 540, SOL - 80, "corde", "nw-s s-c", "middle", 20);
      t.fab = fleche(t.h, "ink", 7); t.fabl = lab(t.h, 0, 0, "*F⃗*_{C→P}", "nw-l s-ink", "middle", 26);
      t.fba = fleche(t.h, "ink", 7); t.fbal = lab(t.h, 0, 0, "*F⃗*_{P→C}", "nw-l s-ink", "middle", 26);
      t.sol = fleche(t.h, "ink", 7); t.soll = lab(t.h, 0, 0, "*F⃗*_{sol→C}", "nw-l s-ink", "middle", 26);
      /* le livre sur la table */
      t.v = E("g", {}, g);
      E("rect", { x: 250, y: 400, width: 500, height: 70, rx: 6, class: "cell k-ink", "stroke-width": 3.5 }, t.v);
      lab(t.v, 330, 446, "table", "nw-g s-c", "middle", 28);
      L(t.v, "k-dim", 3, 290, 470, 290, SOL); L(t.v, "k-dim", 3, 710, 470, 710, SOL);
      E("rect", { x: 380, y: 290, width: 240, height: 110, rx: 6, class: "cell k-ink", "stroke-width": 3.5 }, t.v);
      lab(t.v, 436, 350, "livre", "nw-g s-ink", "middle", 30);
      E("circle", { cx: 488, cy: 345, r: 6, class: "s-ink" }, t.v); E("circle", { cx: 500, cy: 400, r: 6, class: "s-a" }, t.v);   // G et le point de contact
      t.P = fleche(t.v, "ink", 5); t.Pl = lab(t.v, 0, 0, "*P⃗*", "nw-g s-ink", "middle", 30);
      t.R = fleche(t.v, "a", 5); t.Rl = lab(t.v, 0, 0, "*R⃗*", "nw-g s-a", "middle", 30);
      t.Fv = fleche(t.v, "a", 5); t.Fvl = lab(t.v, 0, 0, "*F⃗*_{livre→table}", "nw-l s-a", "start", 30);
    },
    render(s) {
      const p = s.p, t = s.pa;
      t.h.style.opacity = p.dispo === "h" ? 1 : 0;
      t.v.style.opacity = p.dispo === "v" ? 1 : 0;
      // cheval et pierre : la force du cheval sur la pierre agit sur la pierre ; la réciproque, sur le cheval
      t.fab.set(430, SOL - 55, 430 + 100, SOL - 55, 18); setT(t.fabl, 485, SOL - 15);
      t.fba.set(650, SOL - 55, 650 - 100, SOL - 55, 18); setT(t.fbal, 595, SOL - 15);
      t.fab.g.style.opacity = 1; t.fabl.style.opacity = 1;
      t.fba.g.style.opacity = ou(p.fba); t.fbal.style.opacity = ou(p.fba) > 0.97 ? 1 : 0;
      t.sol.set(700, SOL - 4, 700 + 130, SOL - 4, 18); setT(t.soll, 770, SOL + 36);
      t.sol.g.style.opacity = ou(p.sol); t.soll.style.opacity = ou(p.sol) > 0.97 ? 1 : 0;
      // le livre : P⃗ part de G, R⃗ du contact
      /* R⃗ et F⃗_livre→table : même point (le contact), même droite d'action. P⃗ part de G (vers le bas) et R⃗ du contact (vers le haut) : deux flèches
         sur une même droite se recouvriraient entre G et le contact ; elles sont donc écartées de 12 unités seulement (un écart plus grand ferait un couple)
         et se distinguent par la couleur : P⃗ en encre ; R⃗ et F⃗_livre→table, la paire, en accent. */
      t.P.set(488, 345, 488, 345 + 120, 18); setT(t.Pl, 456, 492); t.Pl.style.opacity = 1; t.P.g.style.opacity = 1;
      t.R.set(500, 400, 500, 400 - 120, 18); setT(t.Rl, 536, 292); t.R.g.style.opacity = 1;
      t.Fv.set(500, 400, 500, 400 + 120, 18); setT(t.Fvl, 520, 548);
      t.Fv.g.style.opacity = ou(p.fab); t.Fvl.style.opacity = ou(p.fab) > 0.97 ? 1 : 0;
    },
  };
}

/* =====================================================================================================
   l'assemblage : la scène `mobile`
   ===================================================================================================== */
export function scenesA(ctx, O, jeuPlan) {
  const { E, show, scene } = ctx;
  const D = outilsDessin(ctx);
  const J = {
    table: jeuTable(ctx, O, D), piste: jeuPiste(ctx, O, D), plan: jeuPlan(ctx, O, D),
    rampes: jeuRampes(ctx, O, D), paire: jeuPaire(ctx, O, D),
  };
  const p = { jeu: "table", tit: "", sub: "" };
  Object.values(J).forEach((j) => Object.assign(p, j.p));
  scene("mobile", {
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
      this.ti.set(this.p.tit, String(this.p.sub).replace("{al}", String(Math.round(this.p.al))));
    },
  });
}
