/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le muscle strié squelettique », parties 1 à 3 : `myo` (le myogramme) et `fibre` (du muscle au sarcomère).
 * Aucune n'est d'un type nouveau : `myo` est une copie adaptée de `courbe` (cadre quadrillé, curseur, lignes de
 * mesure) ; `fibre` une copie adaptée de `zoom` de la leçon sur la méiose (cadres d'échelles emboîtées).
 *
 * `myo` : une courbe de tension sans unité, calculée par `muscle-outils.js` (aucune valeur tapée ici).
 *   jeu   « secousse » (une trace, une stimulation) · « deux » (une seconde stimulation pendant le relâchement) ·
 *         « freq » (la fréquence `f`, ou trois tracés a, b, c si `tri`) · « fatigue » (deux muscles, séries de secousses)
 *   ph    0 → 1 : les trois phases d'une secousse colorées et nommées (cachées jusqu'à la réponse)
 *   noms  0 → 1 : le nom du régime sous chaque tracé de `freq` + `tri` (caché jusqu'à la réponse)
 *   s2    0 → 1 : la seconde trace de `deux` se dessine (cachée jusqu'à la réponse)
 *   f     la fréquence du tracé unique de `freq` (modèle, sans unité)
 *   fat   0 → 1 : la part de la série de `fatigue` déjà tracée ; tit, sub : titre et sous-titre
 * `fibre` : cinq cadres emboîtés (muscle, faisceau, fibre, myofibrille, sarcomère) ; `n` : le nombre de cadres
 *   montrés (3 à 5, le passage de 3 à 5 est continu) ; `nm` : le nombre de noms écrits ; `cp` : 0 → 1, à la place
 *   des cadres, une coupe transversale de fibres (type I et type II, tirée par `coupe()` sur une graine fixe).
 * Couleurs : des classes seulement. Mouvement : des tracés qui se dessinent, des fondus.
 */
import {
  DUREE_MYO, F3, T0, TL, TP, DECALAGE_DEUX, phases, secousse, tension, stimulations, regime, fatigue, N_FATIGUE, F_FATIGUE, MODELE, sarcomere, coupe,
} from "./muscle-outils.js";
import { hasard } from "./exercices/hasard.js";

export function scenesA(ctx, O) {
  const { E, scene, show, lerp, clamp } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => Number(v).toFixed(1);

  /* ---------- le myogramme ---------- */
  const X0 = 100, XW = 820;
  const JEU = {
    secousse: { T: 2.0, vmax: 1.35 }, deux: { T: 2.4, vmax: 1.45 }, freq: { T: DUREE_MYO, vmax: 3.0 }, fatigue: { T: (N_FATIGUE + 0.4) / F_FATIGUE, vmax: 1.1 },
  };
  scene("myo", {
    p: { jeu: "secousse", ph: 0, noms: 0, s2: 0, f: 0.5, tri: 0, fat: 1, tit: "", sub: "" },
    build(g) {
      this.ti = titre(g, "", "");
      this.cad = [0, 1, 2].map(() => {
        const c = E("g", {}, g);
        const o = { g: c, bg: E("rect", { class: "cell" }, c), v: [], h: [], base: E("line", { class: "k-ink", "stroke-width": 2 }, c) };
        for (let i = 0; i < 12; i++) o.v.push(E("line", { class: "k-line", "stroke-width": 1 }, c));
        for (let i = 0; i < 4; i++) o.h.push(E("line", { class: "k-line", "stroke-width": 1 }, c));
        o.p1 = E("path", { class: "k-dim nofill", "stroke-width": 3, "stroke-linejoin": "round" }, c);
        o.p2 = E("path", { class: "k-a nofill", "stroke-width": 3.5, "stroke-linejoin": "round" }, c);
        o.ph = [0, 1, 2].map((i) => E("path", { class: i === 0 ? "k-dim nofill" : i === 1 ? "k-a nofill" : "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, c));
        o.br = [0, 1, 2].map(() => E("path", { class: "k-dim nofill", "stroke-width": 2 }, c));
        o.phT = ["latence", "contraction", "relâchement"].map((t) => fx(c, 0, 0, t, "t-lab s-ink", "middle"));
        o.st = []; for (let i = 0; i < 100; i++) o.st.push(E("line", { class: "k-ink", "stroke-width": 2.5 }, c));
        o.nom = fx(c, 0, 0, "", "t-lab2 s-ink", "end");
        o.lab = fx(c, 0, 0, "", "t-lab s-ink", "end");
        o.cap = fx(c, 0, 0, "", "t-tick s-dim", "start");
        return o;
      });
      this.axe = fx(g, X0 + XW, 560, "temps →", "t-tick s-dim", "end");
      this.ten = fx(g, X0 + 8, 0, "tension", "t-tick s-dim", "start");
    },
    render() {
      const p = this.p, J = { ...(JEU[p.jeu] || JEU.secousse) }, T = J.T;
      if (p.jeu === "freq" && p.tri > 0.5) J.vmax = 3.7;       // trois petits cadres : de la place au-dessus du plateau pour le nom du tracé
      this.ti.set(p.tit, p.sub);
      // la disposition des cadres
      let lay;
      if (p.jeu === "freq" && p.tri > 0.5) lay = [[118, 100], [268, 100], [418, 100]];
      else if (p.jeu === "fatigue") lay = [[125, 150], [325, 150]];
      else lay = [[130, 330]];
      const marge = p.jeu === "secousse" ? 92 : 12;
      const noms = p.jeu === "fatigue" ? ["muscle rouge", "muscle pâle"] : ["a", "b", "c"].map((x) => `(${x})`);
      this.cad.forEach((c, i) => {
        const L = lay[i]; show(c.g, L ? 1 : 0); if (!L) return;
        const [fy, fh] = L, yb = fy + fh - marge, k = (fh - marge - 22) / J.vmax, X = (t) => X0 + (t / T) * XW, Y = (v) => yb - v * k;
        c.bg.setAttribute("x", X0); c.bg.setAttribute("y", fy); c.bg.setAttribute("width", XW); c.bg.setAttribute("height", fh);
        const pas = T > 4 ? 1 : 0.5;
        c.v.forEach((l, j) => { const t = (j + 1) * pas, ok = t < T - 1e-6; show(l, ok ? 1 : 0); if (ok) { l.setAttribute("x1", f1(X(t))); l.setAttribute("x2", f1(X(t))); l.setAttribute("y1", fy); l.setAttribute("y2", fy + fh); } });
        c.h.forEach((l, j) => { const v = (j + 1) * (J.vmax > 2 ? 1 : 0.5), ok = v < J.vmax; show(l, ok ? 1 : 0); if (ok) { l.setAttribute("x1", X0); l.setAttribute("x2", X0 + XW); l.setAttribute("y1", f1(Y(v))); l.setAttribute("y2", f1(Y(v))); } });
        c.base.setAttribute("x1", X0); c.base.setAttribute("x2", X0 + XW); c.base.setAttribute("y1", f1(yb)); c.base.setAttribute("y2", f1(yb));
        // les stimulations : de mêmes hauteurs, sous le cadre
        let ts;
        if (p.jeu === "secousse") ts = [T0];
        else if (p.jeu === "deux") ts = [T0, T0 + DECALAGE_DEUX];
        else if (p.jeu === "fatigue") ts = Array.from({ length: N_FATIGUE }, (_, j) => T0 + j / F_FATIGUE);
        else ts = stimulations(p.tri > 0.5 ? [F3.a, F3.b, F3.c][i] : p.f, T);
        c.st.forEach((l, j) => { const ok = j < ts.length; show(l, ok ? 1 : 0); if (ok) { l.setAttribute("x1", f1(X(ts[j]))); l.setAttribute("x2", f1(X(ts[j]))); l.setAttribute("y1", fy + fh + 6); l.setAttribute("y2", fy + fh + 26); } });
        // les tracés
        const NP = 320, pts = (fn, tmax) => { let d = ""; const n = Math.max(2, Math.round((NP * tmax) / T)); for (let j = 0; j <= n; j++) { const t = (tmax * j) / n; d += `${j ? "L" : "M"}${f1(X(t))} ${f1(Y(fn(t)))}`; } return d; };
        let d1 = "", d2 = "";
        if (p.jeu === "secousse") d1 = pts((t) => tension(t, [T0]), T);
        else if (p.jeu === "deux") { d1 = pts((t) => tension(t, [T0]), T); const tm = lerp(T0 + DECALAGE_DEUX, T, clamp(p.s2, 0, 1)); d2 = p.s2 > 0.001 ? pts((t) => tension(t, ts), tm) : ""; }
        else if (p.jeu === "freq") d1 = pts((t) => tension(t, ts), T);
        else { const amp = ts.map((_, j) => fatigue(i === 0 ? "I" : "II", j)); d1 = p.fat > 0.001 ? pts((t) => tension(t, ts, amp), T * clamp(p.fat, 0, 1)) : ""; }
        c.p1.setAttribute("d", d1); c.p1.setAttribute("class", (p.jeu === "deux" ? "k-dim" : "k-ink") + " nofill"); c.p2.setAttribute("d", d2);
        // les trois phases d'une secousse
        const ph = phases(), ok = p.jeu === "secousse" && p.ph > 0.01;
        const segs = [[T0, ph.debut], [ph.debut, ph.pic], [ph.pic, ph.fin]];
        c.ph.forEach((e, j) => { show(e, ok ? p.ph : 0); if (ok) { const [a, b] = segs[j]; let d = ""; for (let q = 0; q <= 24; q++) { const t = a + ((b - a) * q) / 24; d += `${q ? "L" : "M"}${f1(X(t))} ${f1(Y(tension(t, [T0])))}`; } e.setAttribute("d", d); } });
        c.br.forEach((e, j) => { show(e, ok ? p.ph : 0); if (ok) { const [a, b] = segs[j], y = yb + 14 + (j === 1 ? 32 : 0); e.setAttribute("d", `M${f1(X(a) + 2)} ${y - 6}V${y}H${f1(X(b) - 2)}V${y - 6}`); } });
        c.phT.forEach((e, j) => { show(e, ok ? p.ph : 0); if (ok) { const [a, b] = segs[j], y = yb + 42 + (j === 1 ? 34 : 0); e.setAttribute("x", f1(j === 0 ? X(a) + 22 : (X(a) + X(b)) / 2)); e.setAttribute("y", f1(y)); } });
        // le nom du régime (tri) ou du muscle (fatigue) ; (a) (b) (c)
        const rg = { isolées: "secousses isolées", imparfait: "tétanos imparfait", parfait: "tétanos parfait" };
        const tri = p.jeu === "freq" && p.tri > 0.5;
        show(c.nom, tri ? p.noms : 0); if (tri) { c.nom.setAttribute("x", X0 + XW - 12); c.nom.setAttribute("y", fy + 26); setFx(c.nom, rg[regime([F3.a, F3.b, F3.c][i])]); }
        const lab = tri ? noms[i] : p.jeu === "fatigue" ? noms[i] : "";
        show(c.lab, lab ? 1 : 0); if (lab) { setFx(c.lab, lab); c.lab.setAttribute("x", p.jeu === "fatigue" ? X0 + XW - 12 : X0 - 12); c.lab.setAttribute("y", p.jeu === "fatigue" ? fy + 28 : fy + 34); if (p.jeu === "fatigue") c.lab.setAttribute("class", "t-lab2 s-ink"); }
        const cap = i === lay.length - 1 ? "stimulations" : "";
        show(c.cap, cap ? 1 : 0); if (cap) { setFx(c.cap, cap); c.cap.setAttribute("x", X0); c.cap.setAttribute("y", fy + fh + 44); }
      });
      const last = lay[lay.length - 1];
      this.axe.setAttribute("y", last[0] + last[1] + 44);
      show(this.ten, lay.length === 1 ? 1 : 0); this.ten.setAttribute("y", lay[0][0] + 22);
    },
  });

  /* ---------- du muscle au sarcomère : cinq cadres emboîtés ---------- */
  const NOYAUX = 7;
  const NOMS = ["muscle", "faisceau de fibres", "fibre musculaire", "myofibrille", "sarcomère"];
  scene("fibre", {
    p: { n: 3, nm: 2, cp: 0, tit: "Du muscle à la fibre", sub: "chaque cadre agrandit une partie du précédent" },
    build(g) {
      this.ti = titre(g, "", "");
      // une coupe transversale : des polygones sans chevauchement, deux types, mise à l'échelle de la scène
      const K = coupe(hasard(7), 0.3), sc = 78, ox = (1000 - K.largeur * sc) / 2, oy = 130;
      this.cpG = E("g", {}, g);
      K.fibres.forEach((f) => E("polygon", { points: f.pts.map(([x, y]) => `${f1(ox + x * sc)},${f1(oy + y * sc)}`).join(" "), class: f.type === "I" ? "s-ink k-ink" : "f-b k-ink", "stroke-width": 2 }, this.cpG));
      const yl = oy + K.hauteur * sc + 44;
      E("rect", { x: 330, y: yl - 16, width: 26, height: 20, class: "s-ink k-ink", "stroke-width": 2 }, this.cpG); fx(this.cpG, 366, yl, "fibres de type I", "t-lab s-ink", "start");
      E("rect", { x: 580, y: yl - 16, width: 26, height: 20, class: "f-b k-ink", "stroke-width": 2 }, this.cpG); fx(this.cpG, 616, yl, "fibres de type II", "t-lab s-ink", "start");
      this.C = NOMS.map((nom, i) => {
        const cg = E("g", {}, g), inner = E("g", {}, cg);
        E("rect", { x: 0, y: 0, width: 100, height: 120, rx: 6, class: "cell" }, inner);
        const art = E("g", { class: "k-ink nofill", "stroke-width": 1.6 }, inner);
        if (i === 0) {           // un muscle : un fuseau et ses fibres, deux tendons
          E("path", { d: "M10 60C28 22 72 22 90 60C72 98 28 98 10 60Z", class: "f-b k-ink", "stroke-width": 1.8 }, art);
          [0.55, 0.8, 1.05].forEach((u) => E("path", { d: `M12 60C30 ${60 - 34 * u} 70 ${60 - 34 * u} 88 60`, class: "k-dim nofill", "stroke-width": 1 }, art));
          [0.55, 0.8, 1.05].forEach((u) => E("path", { d: `M12 60C30 ${60 + 34 * u} 70 ${60 + 34 * u} 88 60`, class: "k-dim nofill", "stroke-width": 1 }, art));
          E("line", { x1: 2, y1: 60, x2: 10, y2: 60, "stroke-width": 3 }, art); E("line", { x1: 90, y1: 60, x2: 98, y2: 60, "stroke-width": 3 }, art);
        } else if (i === 1) {    // un faisceau : des fibres en coupe, dans une gaine
          E("ellipse", { cx: 50, cy: 60, rx: 42, ry: 40, "stroke-width": 2.4 }, art);
          [[32, 2], [52, 3], [72, 3], [92, 2]].forEach(([y, n]) => { for (let c = 0; c < n; c++) E("circle", { cx: 50 + (c - (n - 1) / 2) * 20, cy: y, r: 8, class: "f-b k-dim", "stroke-width": 1.4 }, art); });
        } else if (i === 2) {    // une fibre : une longue cellule à nombreux noyaux, en périphérie
          E("rect", { x: 5, y: 38, width: 90, height: 44, rx: 12, class: "f-a k-ink", "stroke-width": 2 }, art);
          [46, 53, 60, 67, 74].forEach((y) => E("line", { x1: 12, y1: y, x2: 88, y2: y, class: "k-dim", "stroke-width": 1 }, art));
          for (let j = 0; j < NOYAUX; j++) E("ellipse", { cx: 16 + (j * 68) / (NOYAUX - 1), cy: j % 2 ? 78 : 42, rx: 5, ry: 2.8, class: "s-ink", "stroke-width": 0 }, art);
        } else if (i === 3) {    // une myofibrille : une suite de sarcomères
          E("rect", { x: 4, y: 50, width: 92, height: 20, class: "f-b k-ink", "stroke-width": 1.4 }, art);
          for (let j = 0; j < 5; j++) { const x = 4 + j * 18.4; E("rect", { x: x + 4.6, y: 50, width: 9.2, height: 20, class: "s-ink", "stroke-width": 0 }, art); E("line", { x1: x, y1: 46, x2: x, y2: 74, "stroke-width": 2.4 }, art); }
          E("line", { x1: 96, y1: 46, x2: 96, y2: 74, "stroke-width": 2.4 }, art);
        } else {                 // un sarcomère : la figure-clé en réduction (échelle du modèle)
          const s = 88 / MODELE.L0, r = sarcomere(0), cx = 50, ys = [-18, -6, 6, 18], yt = [-24, -12, 0, 12, 24];
          ys.forEach((y) => E("line", { x1: cx + r.mg * s, x2: cx + r.md * s, y1: 60 + y, y2: 60 + y, "stroke-width": 3.4, class: "k-ink" }, art));
          yt.forEach((y) => { E("line", { x1: cx + r.zg * s, x2: cx + r.ag * s, y1: 60 + y, y2: 60 + y, "stroke-width": 1.2, class: "k-dim" }, art); E("line", { x1: cx + r.zd * s, x2: cx + r.ad * s, y1: 60 + y, y2: 60 + y, "stroke-width": 1.2, class: "k-dim" }, art); });
          [r.zg, r.zd].forEach((z) => E("line", { x1: cx + z * s, x2: cx + z * s, y1: 26, y2: 94, "stroke-width": 2.6, class: "k-ink" }, art));
        }
        const mots = nom.split(" "), l1 = mots.length > 2 ? mots[0] : nom.split(" ")[0], l2 = mots.length > 2 ? mots.slice(1).join(" ") : mots.slice(1).join(" ");      // les noms de deux mots sur deux lignes : à 390 px, deux noms voisins ne se touchent plus
        const nomT = fx(g, 0, 0, l1, "t-lab s-ink", "middle"), nom2 = fx(g, 0, 0, l2, "t-lab s-ink", "middle");
        return { cg, inner, nom: nomT, nom2 };
      });
      this.fl = [0, 1, 2, 3].map(() => E("path", { class: "k-dim nofill", "stroke-width": 2, "stroke-dasharray": "6 6" }, g));
    },
    render() {
      const p = this.p, t5 = clamp(p.n - 3, 0, 1), cp = clamp(p.cp, 0, 1);      // les trois premiers cadres se rangent d'abord (n de 3 à 4), les deux autres se fondent ensuite à leur place (n de 4 à 5)
      this.ti.set(p.tit, p.sub); show(this.cpG, cp);
      const L3 = (i) => ({ x: 40 + i * 335, y: 180, s: 2.5 }), L5 = (i) => ({ x: 22 + i * 190, y: 240, s: 1.7 });
      this.C.forEach((c, i) => {
        const a = L3(Math.min(i, 2)), b = L5(i), u = i < 3 ? t5 : 1, x = lerp(a.x, b.x, u), y = lerp(a.y, b.y, u), s = lerp(a.s, b.s, u);
        c.cg.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) scale(${s.toFixed(3)})`);
        const vis = (i < 3 ? 1 : clamp(p.n - 4 - (i - 3) * 0.5, 0, 0.5) * 2) * (1 - cp);
        show(c.cg, vis);
        c.nom.setAttribute("x", f1(x + 50 * s)); c.nom.setAttribute("y", f1(y + 120 * s + 30));
        show(c.nom, vis * (i < p.nm ? 1 : 0));
        c.nom2.setAttribute("x", f1(x + 50 * s)); c.nom2.setAttribute("y", f1(y + 120 * s + 58)); show(c.nom2, vis * (i < p.nm ? 1 : 0));
      });
      this.fl.forEach((e, i) => {
        const a = L3(Math.min(i, 2)), b = L5(i), x = lerp(a.x, b.x, t5) + 100 * lerp(a.s, b.s, t5);
        const x2 = i < 2 ? lerp(L3(i + 1).x, L5(i + 1).x, t5) : L5(i + 1).x;
        show(e, (i < 2 ? 1 : clamp(p.n - 4 - (i - 2) * 0.5, 0, 0.5) * 2) * (1 - cp));
        const yy = lerp(180, 240, t5) + 60 * lerp(2.5, 1.7, t5);
        e.setAttribute("d", `M${f1(x + 4)} ${f1(yy)}H${f1(x2 - 6)}`);
      });
    },
  });
}
