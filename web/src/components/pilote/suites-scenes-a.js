/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les suites numériques » (séance 1), première partie : la figure-clé `toile`, l'escalier
 * (ou la spirale) entre la courbe de f et la droite y = x. Aucune couleur écrite en dur : les classes
 * de pilote.css seulement ; toutes les positions sont CALCULÉES par les fonctions de suites-outils.js.
 *
 * Un repère orthonormé (même unité sur les deux axes : sinon le report par y = x ne se voit pas).
 * De (u_k ; 0) on monte à (u_k ; f(u_k)), on va à (f(u_k) ; f(u_k)) sur la droite, et ainsi de suite.
 * Paramètres : f (la fonction de la liste fermée FONCS), cb (tracé de la courbe), diag, u0, k (les
 * marches tracées : k = 0,5 est la première verticale seule), zoom (resserre la fenêtre autour du
 * point fixe), cad (cadre sur la partie utile : x et y de −0,5 à 2,6, pour l'écart vertical), fixe,
 * zone (0 : rien ; 1 : seulement là où f(x) > x ; 2 : seulement là où f(x) < x ; un seul aplat d'accent
 * à la fois, avec son étiquette posée dans la zone), ecart + en (l'écart f(u_n) − u_n au terme n, une
 * accolade à droite de l'escalier), axeU (les termes reportés sur l'axe), pt1 (le point (u_1 ; u_1) sur
 * la droite), bornes (l'intervalle I et son image), lecU (la lecture « u_0 = … : u_10 ≈ … »), ges (1 : la légende du geste en cours, de l'escalier
 * décomposé en deux gestes : la verticale pleine vers la courbe, l'horizontale en tirets vers y = x, puis le report sur l'axe), gj (0 → 1 : la
 * jauge de l'écart |u_n − ℓ|, une barre par terme, calculée ; sans point fixe, la jauge du pas u_{n+1} − u_n ; une barre naît quand l'escalier
 * atteint son terme).
 */
import { fr, ent, FONCS, orbite, SAV, SAV_U5, PAS_N, PAS_V } from "./suites-outils";

// la zone de dessin dans le repère 1000 × 720 de la scène
export const PLOT = { x0: 70, x1: 930, y0: 104, y1: 648 };
const NMAX = 16;
const JROWS = 6;                       // les barres de la jauge : les termes u_0 à u_5
const cf = (v) => { const r = Number(v.toFixed(3)); return fr(r, (String(r).split(".")[1] || "").length); };   // 0,125 · 2 · 0,063                       // marches calculées au plus
const ZONE_OPA = 0.1;                  // l'aplat d'accent de la zone active

export function scenesA(ctx, O) {
const { E, clamp, show, scene, lerp, defs } = ctx;
const { fx, setFx } = O;

// le cadre de découpe
E("rect", { x: PLOT.x0, y: PLOT.y0 - 6, width: PLOT.x1 - PLOT.x0, height: PLOT.y1 - PLOT.y0 + 12 }, E("clipPath", { id: "su-clip" }, defs));

const PAS_TICK = [0.05, 0.1, 0.2, 0.25, 0.5, 1, 2, 5];
const bornePas = (etendue) => PAS_TICK.find((s) => etendue / s <= 8) || 5;
const c1 = (v) => Math.max(-100, Math.min(100, v));        // une valeur qui diverge reste dessinable (le tracé est découpé)

scene("toile", {
  p: { f: "dose", cb: 0, diag: 0, u0: 0, k: 0, zoom: 0, cad: 0, fixe: 0, zone: 0, ecart: 0, en: 2, axeU: 0, pt1: 0, bornes: 0, lecU: 0, wr: 0, ges: 0, gj: 0 },
  // la fenêtre courante (zoom compris) et l'échelle : une seule unité sur les deux axes
  repere() {
    const F = FONCS[this.p.f], w = F.win, z = F.zw ? clamp(this.p.zoom, 0, 1) : 0, zw = F.zw || w;
    // le cadre « utile » (cad) d'abord, puis le zoom sur le point fixe
    const c = F.zc ? clamp(this.p.cad, 0, 1) : 0, zc = F.zc || w, m = (k) => lerp(lerp(w[k], zc[k], c), zw[k], z);
    const x0 = m("x0"), x1 = m("x1"), y0 = m("y0"), y1 = m("y1");
    const U = Math.min((PLOT.x1 - PLOT.x0) / (x1 - x0), (PLOT.y1 - PLOT.y0) / (y1 - y0));
    const ox = PLOT.x0 + ((PLOT.x1 - PLOT.x0) - U * (x1 - x0)) / 2, oy = PLOT.y1 - ((PLOT.y1 - PLOT.y0) - U * (y1 - y0)) / 2;
    return { F, x0, x1, y0, y1, U, X: (x) => ox + U * (x - x0), Y: (y) => oy - U * (y - y0), z, ox, oy };
  },
  build(g) {
    // pas de titre gras : le panneau porte déjà celui de la partie ; le sous-titre donne la machine
    this.h2 = fx(g, 60, 58, "", "t-lab2 s-ink");
    this.ul = fx(g, 940, 52, "", "t-cle s-ink", "end");
    // les zones, sous tout le reste
    const cg0 = E("g", { "clip-path": "url(#su-clip)" }, g);
    // un aplat d'accent très léger, sans contour : une seule zone à la fois
    this.zA = E("path", { class: "s-a su-zone", "fill-opacity": ZONE_OPA }, cg0);
    this.zB = E("path", { class: "s-a su-zone", "fill-opacity": ZONE_OPA }, cg0);
    // les axes, les graduations
    this.axX = E("line", { class: "k-dim", "stroke-width": 1.6 }, g);
    this.axY = E("line", { class: "k-dim", "stroke-width": 1.6 }, g);
    this.txs = Array.from({ length: 12 }, () => ({ l: E("line", { class: "k-dim" }, g), t: fx(g, 0, 0, "", "t-tick s-dim", "middle") }));
    this.tys = Array.from({ length: 12 }, () => ({ l: E("line", { class: "k-dim" }, g), t: fx(g, 0, 0, "", "t-tick s-dim", "end") }));
    // l'intervalle I, sur les deux axes
    this.bg = E("g", {}, g);
    this.bX = E("line", { class: "k-b", "stroke-width": 9, "stroke-opacity": 0.45, "stroke-linecap": "butt" }, this.bg);
    this.bY = E("line", { class: "k-b", "stroke-width": 9, "stroke-opacity": 0.45, "stroke-linecap": "butt" }, this.bg);
    this.bXt = fx(this.bg, 0, 0, "*I*", "t-lab2 s-ink", "middle"); this.bYt = fx(this.bg, 0, 0, "*I*", "t-lab2 s-ink", "end");
    // la courbe, la droite, l'escalier, tout découpé au cadre
    const cg = E("g", { "clip-path": "url(#su-clip)" }, g);
    this.dg = E("line", { class: "k-ink", "stroke-dasharray": "11 8", "stroke-width": 3 }, cg);
    this.cv = E("path", { class: "k-ink nofill", "stroke-width": 3.4, pathLength: 1000, "stroke-dasharray": "1000 1000", "stroke-linejoin": "round" }, cg);
    // l'escalier en deux gestes : les verticales (vers la courbe) pleines, les horizontales (vers y = x) en tirets
    this.ecV = E("path", { class: "k-a nofill", "stroke-width": 5.6, "stroke-linejoin": "round", "stroke-linecap": "round" }, cg);
    this.ec = E("path", { class: "k-a nofill", "stroke-width": 5.6, "stroke-linejoin": "round", "stroke-linecap": "round", "stroke-dasharray": "13 9" }, cg);
    // l'écart f(u_n) − u_n : une accolade fine à droite de l'escalier, pour ne pas le recouvrir
    this.eg = E("path", { class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "miter" }, cg);
    // les termes reportés sur l'axe : un point, une chute en pointillé, une étiquette
    this.tm = Array.from({ length: NMAX + 1 }, (_, i) => {
      const gg = E("g", {}, g);
      return { g: gg, drop: E("line", { class: "k-dim", "stroke-dasharray": "4 4", "stroke-width": 1.8 }, gg), lead: E("line", { class: "k-dim", "stroke-width": 1.2 }, gg),
        dot: E("circle", { r: 6.5, class: "s-ink" }, gg), dd: E("circle", { r: 6, class: "s-ink" }, gg), lab: fx(gg, 0, 0, `*u*_{${i}}`, "t-cle s-ink", "middle") };
    });
    // l'étiquette de la zone active, posée dans la zone : deux lignes, la règle puis ce qu'elle dit
    this.zl = [fx(g, 0, 0, "", "t-lab2 s-ink", "middle"), fx(g, 0, 0, "", "t-lab s-ink", "middle"), fx(g, 0, 0, "", "t-lab s-ink", "middle")];
    this.p1T = fx(g, 0, 0, "(*u*_{1} ; *u*_{1})", "t-lab s-ink");
    this.st = E("circle", { r: 11, class: "s-a" }, g);
    this.hd = E("circle", { r: 9, class: "s-a" }, g);
    // une zone de saisie plus large que le point, invisible : on peut le saisir et le glisser (étape du curseur de u_0)
    this.stHit = E("circle", { r: 30, class: "s-ink", "fill-opacity": 0, "pointer-events": "all" }, g);
    // le point fixe
    this.fp = [0, 1].map(() => { const gg = E("g", {}, g); return { g: gg, c: E("circle", { r: 10, class: "s-bg k-ink", "stroke-width": 4 }, gg), t: fx(gg, 0, 0, "", "t-cle s-ink") }; });
    // les noms des deux lignes
    this.cvT = fx(g, 0, 0, "*y* = *f*(*x*)", "t-lab2 s-ink", "end");
    this.dgT = fx(g, 0, 0, "*y* = *x*", "t-lab2 s-ink");
    this.ecT = fx(g, 0, 0, "", "t-lab2 s-ink");
    // la jauge de l'écart, à gauche du repère (la place est libre), et la légende du geste en cours, sous le sous-titre
    this.jg = E("g", {}, g);
    this.jT = fx(this.jg, 80, 140, "", "t-lab2 s-ink");
    this.jR = Array.from({ length: JROWS }, () => { const gg = E("g", {}, this.jg); return { g: gg, l: fx(gg, 80, 0, "", "t-lab s-ink"), b: E("rect", { height: 15, class: "s-ink" }, gg), v: fx(gg, 0, 0, "", "t-lab s-ink", "start") }; });
    this.gs = fx(g, 60, 88, "", "t-lab2 s-ink");
    // les trois valeurs de w_n, écrites quand le pari tranche
    this.wl = PAS_N.map((n, i) => fx(g, 750, 330 + i * 44, `*w*_{${ent(n)}} ≈ ${fr(PAS_V[i], 2)}`, "t-lab2 s-ink"));
  },
  render() {
    const p = this.p, R = this.repere(), { F, X, Y, U, x0, x1, y0, y1 } = R, f = F.f, fix = (v) => v.toFixed(1);
    const set = (e, o) => { for (const k in o) e.setAttribute(k, typeof o[k] === "number" ? fix(o[k]) : o[k]); };
    const at = (e, x, y) => { e.setAttribute("x", fix(x)); e.setAttribute("y", fix(y)); };
    const seg = (l, xa, ya, xb, yb) => set(l, { x1: X(xa), y1: Y(ya), x2: X(xb), y2: Y(yb) });
    const ya = clamp(0, y0, y1), xa = clamp(0, x0, x1), yA = Y(ya), xA = X(xa);
    const L = F.lettre || "u";
    setFx(this.h2, `*${L}*_{*n*+1} = *f*(*${L}*_{*n*}), avec *f*(*x*) = ${F.lab}`);
    // les axes et leurs graduations (aux bords du cadre si l'axe sort de la fenêtre)
    set(this.axX, { x1: X(x0), x2: X(x1), y1: yA, y2: yA }); set(this.axY, { x1: xA, x2: xA, y1: Y(y0), y2: Y(y1) });
    const st = bornePas(Math.max(x1 - x0, y1 - y0)), dec = st >= 1 ? 0 : (Math.abs(st * 10 - Math.round(st * 10)) < 1e-9 ? 1 : 2);
    // les termes et ceux qu'on a reportés sur l'axe : les chiffres de l'axe s'écartent des étiquettes u_0, u_1, u_2
    const u = orbite(f, p.u0, NMAX), nRep = Math.floor(p.k + 1e-9);
    const termesX = [0, 1, 2].filter((i) => i <= nRep && p.axeU * (1 - R.z) > 0.3).map((i) => X(u[i]));
    const lo = Math.ceil(x0 / st - 1e-9);
    this.txs.forEach((q, i) => { const v = (lo + i) * st, ok = v <= x1 + 1e-9 && Math.abs(v) > 1e-9; if (ok) { set(q.l, { x1: X(v), x2: X(v), y1: yA, y2: yA + 6 }); at(q.t, X(v), yA + 25); setFx(q.t, fr(v, dec)); } q.l.style.opacity = ok ? 1 : 0; q.t.style.opacity = ok && !termesX.some((tx) => Math.abs(tx - X(v)) < 26) ? 1 : 0; });
    const jlo = Math.ceil(y0 / st - 1e-9);
    this.tys.forEach((q, i) => { const v = (jlo + i) * st, ok = v <= y1 + 1e-9 && v > 1e-9; if (ok) { set(q.l, { x1: xA - 6, x2: xA, y1: Y(v), y2: Y(v) }); at(q.t, xA - 12, Y(v) + 5); setFx(q.t, fr(v, dec)); } q.l.style.opacity = q.t.style.opacity = ok ? 1 : 0; });
    // la courbe de f, et la droite y = x
    let d = ""; const N = 240;
    for (let i = 0; i <= N; i++) { const x = x0 + ((x1 - x0) * i) / N; d += (i ? "L" : "M") + fix(X(x)) + " " + fix(Y(c1(f(x)))); }
    this.cv.setAttribute("d", d); this.cv.style.strokeDashoffset = 1000 * (1 - p.cb);
    show(this.cv, p.cb > 0 ? 1 : 0);
    // le nom de la courbe : au bout de la partie visible, au-dessus du point le plus haut que le texte surplombe
    let xl = x1 - 0.07 * (x1 - x0); const yMax = y1 - 0.08 * (y1 - y0);
    while (f(xl) > yMax && xl > x0) xl -= 0.01 * (x1 - x0);
    const sort = xl < x1 - 0.08 * (x1 - x0), lt = 104 / U;
    // si la droite y = x barre ce nom et passe au-dessus de la courbe à cet endroit, le nom va sous la courbe
    const xg = Math.max(x0, xl - lt), dessus = Y(Math.max(f(xl), f(xg))) - 16, barre = !sort && p.diag > 0.5 && f(xl) < xl && Y(xl) < dessus + 8 && Y(xg) > dessus - 24;
    const cvX = X(xl) - (sort ? 14 : 0), cvY = sort ? Y(f(xl)) + 6 : barre ? Y(Math.min(f(xl), f(xg), xg)) + 34 : dessus;
    at(this.cvT, cvX, cvY); show(this.cvT, clamp(p.cb * 2 - 1, 0, 1) * (1 - R.z));
    seg(this.dg, x0, x0, x1, x1); show(this.dg, p.diag);
    const xd = Math.min(x1, y1); at(this.dgT, X(xd) + 10, Y(xd) + 4); show(this.dgT, p.diag * (1 - R.z));
    // les zones : entre la courbe et la droite, f(x) > x puis f(x) < x
    let dA = "", dB = ""; const NZ = 160; let run = [];
    const flush = () => { if (run.length > 1) { let s = "M" + run.map((x) => fix(X(x)) + " " + fix(Y(c1(f(x))))).join("L"); s += "L" + run.slice().reverse().map((x) => fix(X(x)) + " " + fix(Y(x))).join("L") + "Z"; if (f(run[Math.floor(run.length / 2)]) > run[Math.floor(run.length / 2)]) dA += s; else dB += s; } run = []; };
    let sgn = 0;
    for (let i = 0; i <= NZ; i++) {
      const x = x0 + ((x1 - x0) * i) / NZ, s = Math.sign(f(x) - x);
      if (s !== sgn) { if (run.length) { run.push(x); flush(); } run = s ? [x] : []; sgn = s; } else if (s) run.push(x);
    }
    flush();
    // une seule zone à la fois : zone = 1 (f(x) > x) ou 2 (f(x) < x), le passage de l'une à l'autre se fond
    const oA = clamp(1 - Math.abs(p.zone - 1), 0, 1), oB = clamp(1 - Math.abs(p.zone - 2), 0, 1);
    this.zA.setAttribute("d", dA); this.zB.setAttribute("d", dB); show(this.zA, oA); show(this.zB, oB);
    const zOn = p.f === "dose" ? Math.max(oA, oB) : 0;
    // l'intervalle I : sur l'axe horizontal et sur l'axe vertical
    // (pour la dose : I et son image f(I), sur l'axe vertical)
    const I = F.I, J = F.J || F.I;
    if (I) { set(this.bX, { x1: X(I[0]), x2: X(I[1]), y1: yA, y2: yA }); set(this.bY, { x1: xA, x2: xA, y1: Y(J[0]), y2: Y(J[1]) }); at(this.bXt, X(I[0] + 0.25 * (I[1] - I[0])), yA - 16); at(this.bYt, xA - 14, Y((J[0] + J[1]) / 2) + 6); setFx(this.bYt, F.J ? "*f*(*I*)" : "*I*"); }
    // les graduations de l'axe vertical qui toucheraient l'étiquette I (ou f(I)) s'effacent : sinon le texte du téléphone ne peut pas grandir
    if (I && p.bornes > 0.3) { const yb = Y((J[0] + J[1]) / 2); this.tys.forEach((q, i) => { if (Math.abs(Y((jlo + i) * st) - yb) < 36) q.t.style.opacity = 0; }); }
    show(this.bg, I ? p.bornes : 0);
    // l'escalier : de (u_k ; 0) à (u_k ; f(u_k)), puis (f(u_k) ; f(u_k)) sur la droite…
    const V = [[p.u0, 0]];
    for (let i = 0; i < NMAX; i++) { V.push([u[i], f(u[i])]); V.push([u[i + 1], u[i + 1]]); }
    const t = clamp(2 * p.k, 0, 2 * NMAX), full = Math.floor(t), rem = t - full;
    // chaque segment est un tracé à part : le numéro impair monte vers la courbe (plein), le pair va vers y = x (tirets)
    let dV = "", dH = "", tete = V[0];
    const sg2 = (a, b) => "M" + fix(X(c1(a[0]))) + " " + fix(Y(c1(a[1]))) + "L" + fix(X(c1(b[0]))) + " " + fix(Y(c1(b[1])));
    if (t > 0) {
      for (let i = 1; i <= full && i < V.length; i++) { if (i % 2) dV += sg2(V[i - 1], V[i]); else dH += sg2(V[i - 1], V[i]); tete = V[i]; }
      if (rem > 0 && full < V.length - 1) { const a = V[full], b = V[full + 1], q = [lerp(a[0], b[0], rem), lerp(a[1], b[1], rem)]; if ((full + 1) % 2) dV += sg2(a, q); else dH += sg2(a, q); tete = q; }
    }
    this.ecV.setAttribute("d", dV); this.ec.setAttribute("d", dH); show(this.ecV, t > 0 ? 1 : 0); show(this.ec, t > 0 ? 1 : 0);
    // la tête de l'escalier, et la légende du geste (seulement quand une étape la demande)
    this.hd.setAttribute("cx", fix(X(c1(tete[0])))); this.hd.setAttribute("cy", fix(Y(c1(tete[1])))); show(this.hd, p.ges * (t > 0 ? 1 : 0) * (1 - R.z));
    {
      const n = Math.floor(p.k + 1e-9), fz = p.k - n;
      let tx = "";
      if (p.k <= 1e-9) tx = `départ : *${L}*_{0} sur l’axe`;
      else if (fz > 1e-6 && fz <= 0.5 + 1e-6) tx = `1. monter : *f*(*${L}*_{${n}}) se lit sur la courbe`;
      else if (fz > 0.5) tx = "2. aller à droite, jusqu’à la droite *y* = *x*";
      else tx = p.axeU > 0.5 ? `3. descendre : *${L}*_{${n}} se reporte sur l’axe` : "2. arrivé sur la droite *y* = *x*";
      setFx(this.gs, tx); show(this.gs, p.ges * (1 - R.z));
    }
    // la jauge : l'écart |u_n − ℓ| de chaque terme au point fixe, ou le pas u_{n+1} − u_n quand il n'y a pas de point fixe
    {
      const lim = F.fix.length ? F.fix[0] : null, val = (i) => (lim != null ? Math.abs(u[i] - lim) : u[i + 1] - u[i]);
      const vals = Array.from({ length: JROWS }, (_, i) => val(i)), vmax = Math.max(...vals) || 1;
      const bx = 122, bw = Math.max(40, xA - 36 - bx - 84), aOn = p.gj * (1 - R.z);   // les valeurs suivent le bout de la barre et s'arrêtent avant les graduations de l'axe
      setFx(this.jT, lim != null ? `écart |*${L}*_{*n*} − ${cf(lim)}|` : `pas *${L}*_{*n*+1} − *${L}*_{*n*}`);
      const dernier = Math.min(JROWS - 1, Math.floor(p.k + 1e-9) - (lim != null ? 0 : 1));
      this.jR.forEach((q, i) => {
        const al = clamp(2 * (p.k - i - (lim != null ? 0 : 1)) + 1, 0, 1), y = 176 + 40 * i;
        at(q.l, 80, y + 5); setFx(q.l, `*${L}*_{${i}}`);
        const wi = Math.max(2, bw * (vals[i] / vmax) * al);
        set(q.b, { x: bx, y: y - 10, width: wi }); q.b.setAttribute("class", i === dernier ? "s-a" : "s-ink");
        at(q.v, bx + wi + 10, y + 5); setFx(q.v, cf(vals[i])); show(q.g, al);
      });
      show(this.jg, aOn);
    }
    // le point de départ
    this.st.setAttribute("cx", fix(X(p.u0))); this.st.setAttribute("cy", fix(yA)); show(this.st, Math.max(p.axeU, t > 0 ? 1 : 0) * (1 - R.z));
    this.stHit.setAttribute("cx", fix(X(p.u0))); this.stHit.setAttribute("cy", fix(yA));
    // l'écart f(u_n) − u_n au terme n
    const en = clamp(Math.round(p.en), 0, NMAX - 1), un = u[en];
    const ex0 = X(un) + 6, ex1 = X(un) + 16, ey0 = Y(un), ey1 = Y(f(un));
    this.eg.setAttribute("d", `M${fix(ex0)} ${fix(ey0)}L${fix(ex1)} ${fix(ey0)}L${fix(ex1)} ${fix(ey1)}L${fix(ex0)} ${fix(ey1)}`); show(this.eg, p.ecart);
// sous la droite y = x, jamais dessus : au pied de l'accolade, ou à droite de la droite si ce pied touche l'axe gradué
    const auSol = ey1 < ey0 && yA - ey0 < 60, exT = auSol ? X(un) + 52 : ex1 + 12, eyT = ey1 < ey0 ? ey0 + (auSol ? -12 : 34) : ey0 + 32, ecBox = [ex0 - 4, exT + 118, Math.min(eyT, ey0) - 26, Math.max(eyT, ey0) + 8];
    at(this.ecT, exT, eyT); setFx(this.ecT, `*f*(*${L}*_{*n*}) − *${L}*_{*n*}`); show(this.ecT, p.ecart * (1 - R.z));
    // l'étiquette de la zone, posée dans la zone : la position la mieux dégagée des bords, de l'escalier, de l'écart et des graduations
    if (zOn > 0) {
      const sA = oA >= oB, W = 112, H = 76;
      const px2x = (px) => x0 + (px - X(x0)) / U, py2y = (py) => y0 + (Y(y0) - py) / U;
      const marches = [];
      for (let i = 1; i <= full && i < V.length; i++) { const [ax, ay] = [X(c1(V[i - 1][0])), Y(c1(V[i - 1][1]))], [bx, by] = [X(c1(V[i][0])), Y(c1(V[i][1]))]; for (let j = 0; j <= 14; j++) marches.push([ax + (bx - ax) * j / 14, ay + (by - ay) * j / 14]); }
      // les noms des deux lignes (y = f(x), y = x), quand ils sont affichés
      const noms = [];
      if (p.cb > 0.5 && R.z < 0.5) { const qx = cvX, qy = cvY; noms.push([qx - 100, qx + 6, qy - 24, qy + 8]); }
      if (p.diag > 0.5 && R.z < 0.5) { const xd2 = Math.min(x1, y1); noms.push([X(xd2) + 4, X(xd2) + 80, Y(xd2) - 20, Y(xd2) + 12]); }
      const marge = (cx, cy) => {
        let m = 1e9;
        for (const [dx, dy] of [[-W / 2, -H / 2], [W / 2, -H / 2], [-W / 2, H / 2], [W / 2, H / 2], [0, -H / 2], [0, H / 2], [-W / 2, 0], [W / 2, 0]]) {
          const x = px2x(cx + dx), y = py2y(cy + dy), fv = f(x), lo2 = Math.min(x, fv), hi2 = Math.max(x, fv);
          if (x < x0 || x > x1 || y < y0 || y > y1) return -1e4;
          if ((fv > x) !== sA) return -1e4;
          m = Math.min(m, U * Math.min(y - lo2, hi2 - y));
        }
        // les chiffres des axes ne passent pas sous l'étiquette (l'axe lui-même peut la traverser : le halo la protège)
        if (cy + H / 2 > yA + 12 && cy - H / 2 < yA + 40) m -= 5e3;
        if (cx + W / 2 > xA - 48 && cx - W / 2 < xA - 4) m -= 5e3;
        // l'escalier et l'écart déjà tracés
        if (marches.some(([qx, qy]) => Math.abs(qx - cx) < W / 2 + 4 && Math.abs(qy - cy) < H / 2 + 4)) m -= 400;
        for (const bx of noms) if (cx + W / 2 > bx[0] && cx - W / 2 < bx[1] && cy + H / 2 > bx[2] && cy - H / 2 < bx[3]) m -= 400;
        if (p.ecart > 0.5 && ecBox && cx + W / 2 > ecBox[0] && cx - W / 2 < ecBox[1] && cy + H / 2 > ecBox[2] && cy - H / 2 < ecBox[3]) m -= 400;
        return m;
      };
      let best = null;
      for (let cx = PLOT.x0 + W / 2 + 10; cx <= PLOT.x1 - W / 2 - 10; cx += 6) for (let cy = PLOT.y0 + H / 2 + 12; cy <= PLOT.y1 - H / 2 - 12; cy += 6) { const m = marge(cx, cy); if (!best || m > best.m) best = { cx, cy, m }; }
      if (best) { at(this.zl[0], best.cx, best.cy - 18); at(this.zl[1], best.cx, best.cy + 8); at(this.zl[2], best.cx, best.cy + 30); }
      setFx(this.zl[0], sA ? "*f*(*x*) > *x*" : "*f*(*x*) < *x*"); setFx(this.zl[1], "les marches"); setFx(this.zl[2], sA ? "montent" : "descendent");
    }
    this.zl.forEach((t) => show(t, zOn));
    // les termes reportés sur l'axe (ou, après le zoom, sur la droite)
    this.tm.forEach((q, i) => {
      const vis = p.axeU * (i <= nRep ? 1 : 0), zo = R.z, lab = i <= 2 ? 1 : 0;
      const ui = u[i], row = i % 3, ly = yA + 46 + row * 23;
      set(q.dot, { cx: X(ui), cy: yA }); set(q.dd, { cx: X(ui), cy: Y(ui) });
      if (i) set(q.drop, { x1: X(ui), x2: X(ui), y1: Y(ui), y2: yA }); else set(q.drop, { x1: 0, x2: 0, y1: 0, y2: 0 });
      set(q.lead, { x1: X(ui), x2: X(ui), y1: yA + 8, y2: ly - 24 }); at(q.lab, X(ui), ly); setFx(q.lab, `*${L}*_{${i}}`);
      show(q.dot, vis * (1 - zo)); show(q.drop, vis * (1 - zo) * lab); show(q.lead, vis * (1 - zo) * lab); show(q.lab, vis * (1 - zo) * lab);
      show(q.dd, Math.max((i >= 1 && i <= nRep ? 1 : 0) * zo * p.axeU, i === 1 && nRep >= 1 ? p.pt1 * (1 - zo) : 0));
    });
    at(this.p1T, X(u[1]) + 16, Y(u[1]) + 36); show(this.p1T, p.pt1 * (nRep >= 1 ? 1 : 0) * (1 - R.z));
    // le point fixe
    this.fp.forEach((q, j) => {
      const v = F.fix[j], ok = v != null;
      if (ok) { set(q.c, { cx: X(v), cy: Y(v) }); const ex = p.f === "bac22" ? (j ? "ln 4" : "0") : p.f === "bac19" ? "e" : (Math.abs(v - Math.round(v)) < 1e-9 ? `ℓ = ${ent(v)}` : `ℓ ≈ ${fr(v, 3)}`);
        const dx = p.f === "expm" ? 74 : p.f === "bac22" && j === 0 ? 18 : 16, dy = p.f === "expm" ? 14 : p.f === "double" ? 8 : p.f === "bac22" && j === 0 ? 32 : 36; at(q.t, p.f === "double" ? xA - 14 : X(v) + dx, Y(v) + dy); q.t.setAttribute("text-anchor", p.f === "double" ? "end" : "start"); setFx(q.t, ex); }
      show(q.g, ok ? p.fixe : 0);
    });
    this.wl.forEach((t, i) => show(t, clamp(p.wr * 3 - i, 0, 1)));
    // la lecture « u_0 = 5 : u_10 ≈ … »
    setFx(this.ul, `*${L}*_{0} = ${fr(p.u0, 0)} : *${L}*_{10} ≈ ${fr(u[10], 3)}`); show(this.ul, p.lecU);
  },
});

/* ---------- 0. ce qu'il faut savoir : un test, puis trois rappels ---------- */
scene("savoir", {
  p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
  build(g) {
    this.ti = O.titre(g, "", "les suites arithmétiques et géométriques");
    this.qg = E("g", {}, g);
    fx(this.qg, 500, 250, `*u*_{0} = ${SAV.u0} et *u*_{*n*+1} = ${SAV.q}*u*_{*n*}`, "t-big2 s-ink", "middle");
    fx(this.qg, 470, 380, "*u*_{5} =", "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 494, 380, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 494, 380, ent(SAV_U5), "t-big2 s-a");
    const L = [["*u*_{*n*} = *u*_{0} + *n*·*r*", "arithmétique : on ajoute *r* à chaque pas"],
      ["*u*_{*n*} = *u*_{0}·*q*^{*n*}", "géométrique : on multiplie par *q* à chaque pas"],
      ["*a* ≤ *b* dans *I* entraîne *f*(*a*) ≤ *f*(*b*)", "si *f* est croissante sur *I*"]];
    this.rs = L.map(([a, b], i) => { const rg = E("g", {}, g), y = 230 + i * 130; fx(rg, 500, y, a, "t-big2 s-ink", "middle"); fx(rg, 500, y + 38, b, "t-lab s-dim", "middle"); return rg; });
  },
  render() {
    const p = this.p;
    show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    [p.r1, p.r2, p.r3].forEach((v, i) => show(this.rs[i], v));
  },
});
}
