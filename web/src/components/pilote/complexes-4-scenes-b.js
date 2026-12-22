/* eslint-disable */
// @ts-nocheck
/**
 * Scène `plan` de « Nombres complexes : compléments SM » : le plan complexe orthonormé, avec ce que la leçon y dessine :
 * des points posés un à un, des segments, des cercles, une droite de bord à bord, des arcs d'angle et des équerres, le
 * geste d'un point qui tourne (et s'agrandit) autour d'un centre, et la spirale des puissances de u. Copie adaptée de la
 * scène `plan` de complexes-3-scenes-b.js (repère, vues par clé, listes fermées, groupes, halo des étiquettes, masque
 * d'une graduation sous un point), à laquelle s'ajoutent trois morceaux de complexes-2-scenes-b.js : le geste `rot`, les
 * arcs d'angle, la spirale. Aucune couleur écrite en dur : les classes de pilote.css seulement ; toutes les positions et
 * toutes les étiquettes sont CALCULÉES par complexes-4-outils.js.
 *
 * L'état est une fonction pure de ses paramètres : aller, retour, pause et saut donnent la même image.
 *   · discrets (clés de listes fermées) : vue, pts, segs, lines, circ, arcs, rot, note, sub (le sous-titre) ;
 *   · numériques : axeI, lab, pv (les groupes visibles : un point, un segment, une droite, un cercle ou une équerre de
 *     groupe g paraît quand pv ≥ g, et se trace en fondu entre g − 1 et g), ar (le tracé des arcs sans groupe), u (le
 *     geste : de 0 à la longueur de sa liste), spir (−1 : rien ; de 0 à 12 : les points uᵏ), nv (la note).
 * Garde (M9) : `polygone-pari` n'a que le point 1 avant son `reveal` ; `polygone-curseur` n'écrit ni angle ni formule ;
 * `racines-unite` n'a pas l'hexagone ; `racines-j` ne marque ni −1 ni O ; `racines-a` ne trace ni le cercle de rayon 2 ni
 * les solutions ; `moitie`, `moitie-signe`, `transformation` n'ont ni losange, ni diagonale, ni arc ; `difference` n'a ni
 * corde ni équerre ; `rappel` vide le cercle ; `retour` n'a ni spirale ni droite ; `composee-rot` ne place pas les images ;
 * `composee-trans` ne marque pas le centre ; `centre-deux-points` ne place pas P ; `angle-droit` n'a ni M ni cercle ;
 * `cocyclique` n'a ni arc ni cercle ; `barycentre` ne place pas G ; `bac-2` ne place pas M₃ ; `bac-2-c` ne place pas M₄ et
 * ne trace pas le cercle.
 */
import { cnum, VUES, PTS, SEGS, LINES, CIRCS, ARCS, ROTS, SPIR, NOTES } from "./complexes-4-outils";

export const PLOT = { x0: 70, x1: 930, y0: 104, y1: 648 };
const NTX = 28, NTY = 16;
const cn = (z) => (z && z.re ? cnum(z) : z);
// les décalages d'une étiquette par rapport à son point : dx, dy, ancre
const POS = { r: [14, -12, "start"], l: [-14, -12, "end"], u: [0, -22, "middle"], d: [0, 40, "middle"], dr: [12, 40, "start"], dl: [-12, 40, "end"], ur: [14, -20, "start"], uur: [14, -46, "start"], ul: [-14, -20, "end"] };
const MIROIR = { r: "l", ur: "ul", dr: "dl" };

export function scenesB(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { fx, setFx } = O;

E("rect", { x: PLOT.x0, y: PLOT.y0 - 6, width: PLOT.x1 - PLOT.x0, height: PLOT.y1 - PLOT.y0 + 12 }, E("clipPath", { id: "c4-clip-plan" }, defs));
const mk = E("marker", { id: "c4-arw", viewBox: "0 0 10 10", refX: "9", refY: "5", markerWidth: "3.4", markerHeight: "3.4", orient: "auto" }, defs);
E("path", { d: "M0 0L10 5L0 10z", class: "s-a" }, mk);
const pasMoins = (s) => String(s).replace("-", "−");
const fix = (v) => v.toFixed(1);

scene("plan", {
  p: { vue: "u", axeI: 1, lab: 1, sub: "", pts: "", pv: 0, segs: "", lines: "", circ: "", arcs: "", ar: 0, rot: "", u: 0, spir: -1, note: "", nv: 0 },
  repere() {
    const v = VUES[this.p.vue] || VUES.u, { x0, x1, y0, y1 } = v;
    const U = Math.min((PLOT.x1 - PLOT.x0) / (x1 - x0), (PLOT.y1 - PLOT.y0) / (y1 - y0));
    const ox = PLOT.x0 + ((PLOT.x1 - PLOT.x0) - U * (x1 - x0)) / 2, oy = PLOT.y1 - ((PLOT.y1 - PLOT.y0) - U * (y1 - y0)) / 2;
    return { x0, x1, y0, y1, U, X: (x) => ox + U * (x - x0), Y: (y) => oy - U * (y - y0) };
  },
  build(g) {
    this.h2 = fx(g, 60, 58, "", "t-sous");
    this.nt = fx(g, 940, 58, "", "t-lab2 s-ink", "end");
    this.axX = E("line", { class: "k-dim", "stroke-width": 1.8 }, g);
    this.axY = E("line", { class: "k-dim", "stroke-width": 1.8 }, g);
    // les tracés (cercles, droites, segments, trace du geste) passent SOUS les graduations et les étiquettes, qui portent un halo
    const cg = E("g", { "clip-path": "url(#c4-clip-plan)" }, g);
    this.circs = [0, 1].map(() => E("path", { class: "k-ink nofill", "stroke-width": 3.2, "stroke-linecap": "round" }, cg));
    this.lns = [{ l: E("line", { class: "k-a", "stroke-width": 4.4, "stroke-linecap": "round" }, cg), t: null }];
    this.sgs = Array.from({ length: 12 }, () => E("line", { "stroke-width": 3, "stroke-linecap": "round" }, cg));
    this.spL = E("path", { class: "k-dim nofill", "stroke-width": 2.4, "stroke-linejoin": "round" }, cg);
    this.tr = [0, 1].map(() => E("path", { class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "3 7", "stroke-linecap": "round" }, cg));
    this.rd = Array.from({ length: 4 }, () => E("line", { class: "k-ink", "stroke-dasharray": "7 6", "stroke-width": 2.2 }, cg));
    this.eqs = Array.from({ length: 2 }, () => E("path", { class: "k-ink nofill", "stroke-width": 2.6 }, g));
    this.txs = Array.from({ length: NTX }, () => ({ l: E("line", { class: "k-dim" }, g), t: fx(g, 0, 0, "", "t-tick s-dim c4-halo c4-halo7", "middle") }));
    this.tys = Array.from({ length: NTY }, () => ({ l: E("line", { class: "k-dim" }, g), t: fx(g, 0, 0, "", "t-tick s-dim c4-halo c4-halo7", "end") }));
    this.nomR = fx(g, 0, 0, "axe des réels", "t-lab s-dim c4-halo c4-halo7", "end");
    this.nomI = fx(g, 0, 0, "axe des imaginaires", "t-lab s-dim c4-halo c4-halo7", "middle");
    this.oT = fx(g, 0, 0, "O", "t-lab s-ink c4-halo c4-halo7", "start");
    this.lns[0].t = fx(g, 0, 0, "", "t-lab2 s-a c4-halo", "start");
    this.arcs = Array.from({ length: 4 }, () => ({ p: E("path", { class: "k-a nofill", "stroke-width": 3.6, "stroke-linecap": "round" }, g), t: fx(g, 0, 0, "", "t-lab s-ink c4-halo", "middle") }));
    this.ps = Array.from({ length: 13 }, () => { const gg = E("g", {}, g); return { g: gg, c: E("circle", { r: 8, class: "s-ink" }, gg), t: fx(gg, 0, 0, "", "t-lab2 s-ink c4-halo", "start") }; });
    this.sp = Array.from({ length: 13 }, () => { const gg = E("g", {}, g); return { g: gg, c: E("circle", { r: 6, class: "s-ink" }, gg), t: fx(gg, 0, 0, "", "t-lab2 s-ink c4-halo", "start") }; });
    this.mv = [0, 1].map(() => { const gg = E("g", {}, g); return { g: gg, c: E("circle", { r: 11, class: "s-a" }, gg), t: fx(gg, 0, 0, "", "t-lab2 s-ink c4-halo", "start") }; });
  },
  render() {
    const p = this.p, R = this.repere(), { X, Y, x0, x1, y0, y1, U } = R;
    const set = (e, o) => { for (const k in o) e.setAttribute(k, typeof o[k] === "number" ? fix(o[k]) : o[k]); };
    const at = (e, x, y) => { e.setAttribute("x", fix(x)); e.setAttribute("y", fix(y)); };
    const f = (g) => clamp(p.pv - g + 1, 0, 1);
    const cx = X(0), cy = Y(0);
    set(this.axX, { x1: X(x0), x2: X(x1), y1: cy, y2: cy });
    set(this.axY, { x1: cx, x2: cx, y1: Y(y0), y2: Y(y1) }); show(this.axY, p.axeI);
    // une graduation sous un point posé sur l'axe s'efface : le nom du point (A(−1)) dit déjà la valeur
    const PT = PTS[p.pts] || [];
    const surAxe = PT.map((e) => ({ q: cn(e.z), a: f(e.g), nom: e.nom })).filter((o) => o.nom);
    // le point mobile compte aussi, dès qu'il est arrivé et porte son nom
    const RM = ROTS[p.rot];
    ((RM && RM.movers) || []).forEach((m) => { const len = m.seq.length; if (m.l1) surAxe.push({ q: m.P[len], a: clamp((p.u - len + 0.1) * 10, 0, 1), nom: m.l1 }); });
    const masque = (cle, v) => surAxe.reduce((m, o) => (Math.abs(o.q[cle === "x" ? "y" : "x"]) < 1e-9 && Math.abs(o.q[cle] - v) < 1e-9 ? Math.max(m, o.a) : m), 0);
    const pas = x1 - x0 > 12 ? 2 : 1, lo = Math.ceil(x0 / pas - 1e-9) * pas;
    this.txs.forEach((q, i) => { const v = lo + i * pas, ok = v <= x1 + 1e-9; if (ok) { set(q.l, { x1: X(v), x2: X(v), y1: cy - 5, y2: cy + 5 }); if (v) { at(q.t, X(v), cy + 28); setFx(q.t, pasMoins(v)); } } q.l.style.opacity = ok ? 1 : 0; q.t.style.opacity = ok && v ? p.lab * (1 - masque("x", v)) : 0; });
    const pasY = y1 - y0 > 9 ? 2 : 1, jlo = Math.ceil(y0 / pasY - 1e-9) * pasY;
    this.tys.forEach((q, i) => { const v = jlo + i * pasY, ok = v <= y1 + 1e-9 && v !== 0; if (ok) { set(q.l, { x1: cx - 5, x2: cx + 5, y1: Y(v), y2: Y(v) }); at(q.t, cx - 12, Y(v) + 6); setFx(q.t, pasMoins(v)); } q.l.style.opacity = ok ? p.axeI : 0; q.t.style.opacity = ok ? p.axeI * p.lab * (1 - masque("y", v)) : 0; });
    this.nomR.setAttribute("text-anchor", "end"); at(this.nomR, X(x1) - 6, cy + (p.pts === "a0" ? 84 : 62)); show(this.nomR, p.lab);
    at(this.nomI, cx + 14, PLOT.y0 - 6); this.nomI.setAttribute("text-anchor", "start"); show(this.nomI, p.axeI * p.lab);
    // « O » : caché quand un point nommé est posé à l'origine (D, au bac 2021)
    const surO = surAxe.some((o) => Math.abs(o.q.x) < 1e-9 && Math.abs(o.q.y) < 1e-9 && o.a > 0.05);
    this.oT.setAttribute("text-anchor", "end"); at(this.oT, cx - 10, cy + 26); show(this.oT, surO ? 0 : 1);
    setFx(this.h2, p.sub || ""); setFx(this.nt, NOTES[p.note] || ""); show(this.nt, p.nv);

    // les cercles : tracés par leur groupe (le trait se dessine entre g − 1 et g)
    const CI = CIRCS[p.circ] || [];
    this.circs.forEach((el, k) => {
      const c = CI[k]; if (!c) { show(el, 0); return; }
      const q = cn(c.c), rr = c.r * U, len = 2 * Math.PI * rr, fr = f(c.g);
      let d = ""; const n = 120;
      for (let i = 0; i <= n; i++) { const t = (2 * Math.PI * i) / n; d += (i ? "L" : "M") + fix(X(q.x + c.r * Math.cos(t))) + " " + fix(Y(q.y + c.r * Math.sin(t))); }
      set(el, { d, "stroke-dasharray": `${fix(len)} ${fix(len)}`, "stroke-dashoffset": fix(len * (1 - fr)) }); show(el, fr > 0 ? 1 : 0);
    });
    // la droite, de bord à bord (le clip coupe au cadre)
    const LN = LINES[p.lines] || [];
    this.lns.forEach((o, k) => {
      const d = LN[k]; if (!d) { show(o.l, 0); show(o.t, 0); return; }
      const a = d.l.a[0] / d.l.a[1], b = d.l.b[0] / d.l.b[1], c = d.l.c[0] / d.l.c[1], fr = f(d.g);
      if (Math.abs(b) < 1e-12) { const x = c / a; set(o.l, { x1: X(x), x2: X(x), y1: Y(y0 - 1), y2: Y(y1 + 1) }); at(o.t, X(x) + 14, PLOT.y0 + 44); o.t.setAttribute("text-anchor", "start"); }
      else { const ya = (c - a * (x0 - 1)) / b, yb = (c - a * (x1 + 1)) / b; set(o.l, { x1: X(x0 - 1), y1: Y(ya), x2: X(x1 + 1), y2: Y(yb) }); const xe = x1 - (d.bord ?? 0.3), ye = (c - a * xe) / b; at(o.t, X(xe), Y(ye) - 16); o.t.setAttribute("text-anchor", "end"); }
      o.l.setAttribute("stroke-dasharray", d.dash || ""); setFx(o.t, d.tag); show(o.l, fr); show(o.t, fr >= 1 ? 1 : 0);
    });
    // les segments (une flèche : le trait s'arrête avant la pointe)
    const SG = SEGS[p.segs] || [];
    this.sgs.forEach((el, k) => {
      const s = SG[k]; if (!s) { show(el, 0); return; }
      const a = cn(s.a); let b = cn(s.b);
      if (s.fl) { const L = Math.hypot(b.x - a.x, b.y - a.y) || 1, cut = 10 / U; b = { x: b.x - ((b.x - a.x) / L) * cut, y: b.y - ((b.y - a.y) / L) * cut }; }
      set(el, { x1: X(a.x), y1: Y(a.y), x2: X(b.x), y2: Y(b.y) }); el.setAttribute("class", s.cls || "k-ink"); el.setAttribute("stroke-dasharray", s.dash || ""); el.setAttribute("marker-end", s.fl ? "url(#c4-arw)" : ""); show(el, f(s.g));
    });
    // la spirale des puissances de u : les points u¹ à u¹², reliés
    const sp = p.spir;
    this.sp.forEach((o, k) => {
      const q = SPIR[k]; if (k === 0 || sp < 0) { show(o.g, 0); return; }
      set(o.c, { cx: X(q.x), cy: Y(q.y) }); setFx(o.t, k === 6 || k === 12 ? `*A*_{${k}}` : "");
      const lab = k === 12 ? [-14, -14, "end"] : [14, -14, "start"]; at(o.t, X(q.x) + lab[0], Y(q.y) + lab[1]); o.t.setAttribute("text-anchor", lab[2]);
      show(o.g, clamp(sp - k + 1, 0, 1));
    });
    let sd = ""; if (sp >= 0) { const m = Math.min(12, Math.floor(sp)); for (let k = 0; k <= m; k++) sd += (k ? "L" : "M") + fix(X(SPIR[k].x)) + " " + fix(Y(SPIR[k].y)); if (sp < 12 && sp > m) { const a = SPIR[m], b = SPIR[m + 1], t = sp - m; sd += "L" + fix(X(a.x + t * (b.x - a.x))) + " " + fix(Y(a.y + t * (b.y - a.y))); } }
    set(this.spL, { d: sd }); show(this.spL, sd ? 1 : 0);

    // les gestes : un point qui tourne autour d'un centre, avec sa trace, ses rayons et son équerre
    const RT = ROTS[p.rot], eqUse = [];
    this.mv.forEach((o, i) => {
      const m = RT && RT.movers[i]; if (!m) { show(o.g, 0); show(this.tr[i], 0); return; }
      const len = m.seq.length, u = clamp(p.u, 0, len), j = Math.min(Math.floor(u), len - 1), t = u - j;
      const at_ = (jj, tt) => { const s = m.seq[jj], a = m.P[jj], th = s.th * tt, kk = Math.pow(s.k, tt), vx = a.x - s.w.x, vy = a.y - s.w.y; return { x: s.w.x + kk * (Math.cos(th) * vx - Math.sin(th) * vy), y: s.w.y + kk * (Math.sin(th) * vx + Math.cos(th) * vy) }; };
      const pos = at_(j, t);
      set(o.c, { cx: X(pos.x), cy: Y(pos.y) }); setFx(o.t, m.l1 || "");
      { const [dx, dy, an] = POS[m.lp || "dr"]; at(o.t, X(pos.x) + dx, Y(pos.y) + dy); o.t.setAttribute("text-anchor", an); }
      show(o.g, u > 0.001 ? 1 : 0); show(o.t, u >= len - 0.001 && m.l1 ? 1 : 0);
      let d = ""; for (let jj = 0; jj <= j; jj++) { const n = 40, fin = jj === j ? t : 1; for (let k = 0; k <= n; k++) { const q = at_(jj, (fin * k) / n); d += (jj === 0 && k === 0 ? "M" : "L") + fix(X(q.x)) + " " + fix(Y(q.y)); } }
      set(this.tr[i], { d: u > 0.001 ? d : "" }); show(this.tr[i], u > 0.001 ? 1 : 0);
    });
    this.rd.forEach((l, k) => {
      const m = RT && RT.rad && RT.movers[0], jj = Math.floor(k / 2); if (!m || jj >= m.seq.length) { show(l, 0); return; }
      const s = m.seq[jj], a = k % 2 ? m.P[jj + 1] : m.P[jj], on = clamp((p.u - jj - 0.9) * 10, 0, 1);
      set(l, { x1: X(s.w.x), y1: Y(s.w.y), x2: X(a.x), y2: Y(a.y) }); show(l, on);
    });
    this.eqs.forEach((el, jj) => {
      const m = RT && RT.rad && RT.movers[0]; const s = m && m.seq[jj];
      if (!s || Math.abs(Math.abs(s.th) - Math.PI / 2) > 1e-6 || Math.abs(s.k - 1) > 1e-9) { show(el, 0); return; }
      const a = m.P[jj], b = m.P[jj + 1], d1 = [a.x - s.w.x, a.y - s.w.y], d2 = [b.x - s.w.x, b.y - s.w.y], n1 = Math.hypot(...d1), n2 = Math.hypot(...d2), sz = 22 / U;
      const u1 = [d1[0] / n1, d1[1] / n1], u2 = [d2[0] / n2, d2[1] / n2];
      set(el, { d: `M${fix(X(s.w.x + sz * u1[0]))} ${fix(Y(s.w.y + sz * u1[1]))}L${fix(X(s.w.x + sz * (u1[0] + u2[0])))} ${fix(Y(s.w.y + sz * (u1[1] + u2[1])))}L${fix(X(s.w.x + sz * u2[0]))} ${fix(Y(s.w.y + sz * u2[1]))}` });
      show(el, clamp((p.u - jj - 0.9) * 10, 0, 1));
    });

    // les arcs d'angle et les équerres (de groupe g, ou suivant `ar`)
    const AR = ARCS[p.arcs] || [];
    this.arcs.forEach((o, k) => {
      const a = AR[k]; if (!a) { show(o.p, 0); show(o.t, 0); return; }
      const c = cn(a.c), cx0 = X(c.x), cy0 = Y(c.y), fr = a.g != null ? f(a.g) : clamp(p.ar, 0, 1);
      if (a.eq) {
        const sz = 24, u1 = [Math.cos(a.a0), -Math.sin(a.a0)], u2 = [Math.cos(a.a1), -Math.sin(a.a1)];
        set(o.p, { d: `M${fix(cx0 + sz * u1[0])} ${fix(cy0 + sz * u1[1])}L${fix(cx0 + sz * (u1[0] + u2[0]))} ${fix(cy0 + sz * (u1[1] + u2[1]))}L${fix(cx0 + sz * u2[0])} ${fix(cy0 + sz * u2[1])}`, "marker-end": "" });
        o.p.setAttribute("class", "k-ink nofill"); o.p.setAttribute("stroke-width", 2.6); show(o.p, fr); show(o.t, 0); return;
      }
      o.p.setAttribute("class", "k-a nofill"); o.p.setAttribute("stroke-width", 3.6);
      const n = 40; let d = ""; for (let i = 0; i <= n; i++) { const t = a.a0 + ((a.a1 - a.a0) * i * fr) / n; d += (i ? "L" : "M") + fix(cx0 + a.r * U * Math.cos(t)) + " " + fix(cy0 - a.r * U * Math.sin(t)); }
      set(o.p, { d }); o.p.setAttribute("marker-end", a.fl && fr >= 0.999 ? "url(#c4-arw)" : ""); show(o.p, fr > 0 ? 1 : 0);
      const mid = (a.a0 + a.a1) / 2 + (a.la || 0);
      setFx(o.t, a.l || ""); at(o.t, cx0 + a.lr * U * Math.cos(mid), cy0 - a.lr * U * Math.sin(mid) + 6); show(o.t, fr >= 0.999 && a.l ? 1 : 0);
    });

    // les points
    this.ps.forEach((o, k) => {
      const e = PT[k]; if (!e) { show(o.g, 0); return; }
      const q = cn(e.z), px = X(q.x), py = Y(q.y);
      set(o.c, { cx: px, cy: py });
      let nom = e.nom || ""; (e.noms || []).forEach(([g, n]) => { if (p.pv >= g - 1e-9) nom = n; });
      setFx(o.t, nom);
      let pos = e.pos || "r"; if (MIROIR[pos] && px > PLOT.x1 - 120) pos = MIROIR[pos];
      const [dx, dy, an] = POS[pos]; at(o.t, px + dx, py + dy); o.t.setAttribute("text-anchor", an);
      show(o.g, f(e.g));
    });
  },
});
}
