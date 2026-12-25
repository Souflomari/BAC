/* eslint-disable */
// @ts-nocheck
/**
 * La scène `myo` : un myogramme de papier, sans unité, calculé par `muscle-outils.js` (aucune valeur tapée ici).
 *   jeu   « secousse » (une trace, une stimulation) · « deux » (deux stimulations ; l'élève trace la courbe au doigt dans `zone`) ·
 *         « tri » (trois tracés a, b, c : ceux de l'élève, dans `mien`) · « fatigue » (deux muscles, séries de secousses)
 *   ph    0 → 1 : les trois phases d'une secousse colorées et nommées (cachées jusqu'à la réponse)
 *   noms  0 → 1 : le nom du régime sur chaque tracé de `tri` (caché jusqu'à la réponse), lu par `regimeEntre`
 *   fat   0 → 1 : la part de la série de `fatigue` déjà tracée ; tit, sub : titre et sous-titre
 * Couleurs : des classes seulement. Mouvement : des tracés qui se dessinent, des fondus.
 */
import { F3, T0, DEUX, DUREE_TRI, phases, tension, stimulations, regimeEntre, fatigue, N_FATIGUE, F_FATIGUE } from "./muscle-outils.js";

/** le doigt sur le cadre de `deux`, en { u, v } de 0 à 1 */
const Z2 = { x0: 100, x1: 920, y0: 152, yb: 448 };
export const versDeux = (q) => ({ u: (q.x - Z2.x0) / (Z2.x1 - Z2.x0), v: (Z2.yb - q.y) / (Z2.yb - Z2.y0) });
/** les trois tracés de `tri` quand l'élève n'a pas fait les siens : deux secousses, des appuis rapides, la machine */
export const TRI = () => [[T0, T0 + 1.5], stimulations(F3.b, DUREE_TRI), Array.from({ length: 90 }, (_, k) => -2 + k / 16)];

export function scenesA(ctx, O) {
  const { E, scene, show, clamp } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => Number(v).toFixed(1);

  /* ---------- le myogramme ---------- */
  const X0 = 100, XW = 820;
  const JEU = {
    secousse: { T: 2.0, vmax: 1.35 }, deux: { T: DEUX.T, vmax: DEUX.v }, tri: { T: DUREE_TRI, vmax: 4.1 }, fatigue: { T: (N_FATIGUE + 0.4) / F_FATIGUE, vmax: 1.1 },
  };
  scene("myo", {
    p: { jeu: "secousse", ph: 0, noms: 0, fat: 1, tit: "", sub: "" },
    vals: null, mien: null,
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
      this.main = E("path", { class: "mu-main nofill" }, g);
      this.halo = E("circle", { cx: Z2.x0, cy: Z2.yb, r: 20, class: "k-a nofill mu-halo", "stroke-width": 4 }, g);
      this.ref = fx(g, 285, 268, "une bosse, comme la tienne", "t-lab s-dim", "start");
      this.zone = E("rect", { x: 60, y: 130, width: 900, height: 360, class: "mu-doigt" }, g);
      this.axe = fx(g, X0 + XW, 560, "temps →", "t-tick s-dim", "end");
      this.ten = fx(g, X0 + 8, 0, "tension", "t-tick s-dim", "start");
    },
    render() {
      const p = this.p, J = { ...(JEU[p.jeu] || JEU.secousse) }, T = J.T;
      const tri = p.jeu === "tri", deux = p.jeu === "deux", mien = this.mien || TRI();
      this.ti.set(p.tit, p.sub);
      // la disposition des cadres
      let lay;
      if (tri) lay = [[122, 132], [298, 132], [474, 132]];
      else if (p.jeu === "fatigue") lay = [[125, 150], [325, 150]];
      else lay = [[130, 330]];
      const marge = p.jeu === "secousse" ? 92 : 12;
      const noms = p.jeu === "fatigue" ? ["muscle rouge", "muscle pâle"] : ["a", "b", "c"].map((x) => `(${x})`);
      this.cad.forEach((c, i) => {
        const L = lay[i]; show(c.g, L ? 1 : 0); if (!L) return;
        const [fy, fh] = L, yb = fy + fh - marge, k = (deux ? Z2.yb - Z2.y0 : fh - marge - (tri ? 4 : 22)) / J.vmax, X = (t) => X0 + (t / T) * XW, Y = (v) => yb - v * k;
        c.bg.setAttribute("x", X0); c.bg.setAttribute("y", fy); c.bg.setAttribute("width", XW); c.bg.setAttribute("height", fh);
        const pas = tri ? 0.5 : T > 4 ? 1 : 0.5;
        c.v.forEach((l, j) => { const t = (j + 1) * pas, ok = t < T - 1e-6; show(l, ok ? 1 : 0); if (ok) { l.setAttribute("x1", f1(X(t))); l.setAttribute("x2", f1(X(t))); l.setAttribute("y1", fy); l.setAttribute("y2", fy + fh); } });
        c.h.forEach((l, j) => { const v = (j + 1) * (J.vmax > 2 ? 1 : 0.5), ok = v < J.vmax; show(l, ok ? 1 : 0); if (ok) { l.setAttribute("x1", X0); l.setAttribute("x2", X0 + XW); l.setAttribute("y1", f1(Y(v))); l.setAttribute("y2", f1(Y(v))); } });
        c.base.setAttribute("x1", X0); c.base.setAttribute("x2", X0 + XW); c.base.setAttribute("y1", f1(yb)); c.base.setAttribute("y2", f1(yb));
        // les stimulations : de mêmes hauteurs, sous le cadre
        let ts;
        if (p.jeu === "secousse") ts = [T0];
        else if (deux) ts = DEUX.ts;
        else if (p.jeu === "fatigue") ts = Array.from({ length: N_FATIGUE }, (_, j) => T0 + j / F_FATIGUE);
        else ts = mien[i];
        c.st.forEach((l, j) => { const ok = j < ts.length && ts[j] >= 0 && ts[j] < T; show(l, ok ? 1 : 0); if (ok) { l.setAttribute("x1", f1(X(ts[j]))); l.setAttribute("x2", f1(X(ts[j]))); l.setAttribute("y1", fy + fh + 6); l.setAttribute("y2", fy + fh + 26); } });
        // les tracés
        const NP = 320, pts = (fn, tmax) => { let d = ""; const n = Math.max(2, Math.round((NP * tmax) / T)); for (let j = 0; j <= n; j++) { const t = (tmax * j) / n; d += `${j ? "L" : "M"}${f1(X(t))} ${f1(Y(fn(t)))}`; } return d; };
        let d1 = "", d2 = "";
        if (p.jeu === "secousse") d1 = pts((t) => tension(t, [T0]), T);
        else if (deux) d1 = pts((t) => tension(t, [T0]), T);
        else if (tri) d1 = pts((t) => tension(t, ts), T);
        else { const amp = ts.map((_, j) => fatigue(i === 0 ? "I" : "II", j)); d1 = p.fat > 0.001 ? pts((t) => tension(t, ts, amp), T * clamp(p.fat, 0, 1)) : ""; }
        c.p1.setAttribute("d", d1); c.p1.setAttribute("class", (deux ? "k-dim" : "k-ink") + " nofill"); c.p2.setAttribute("d", d2);
        // les trois phases d'une secousse
        const ph = phases(), ok = p.jeu === "secousse" && p.ph > 0.01;
        const segs = [[T0, ph.debut], [ph.debut, ph.pic], [ph.pic, ph.fin]];
        c.ph.forEach((e, j) => { show(e, ok ? p.ph : 0); if (ok) { const [a, b] = segs[j]; let d = ""; for (let q = 0; q <= 24; q++) { const t = a + ((b - a) * q) / 24; d += `${q ? "L" : "M"}${f1(X(t))} ${f1(Y(tension(t, [T0])))}`; } e.setAttribute("d", d); } });
        c.br.forEach((e, j) => { show(e, ok ? p.ph : 0); if (ok) { const [a, b] = segs[j], y = yb + 14 + (j === 1 ? 32 : 0); e.setAttribute("d", `M${f1(X(a) + 2)} ${y - 6}V${y}H${f1(X(b) - 2)}V${y - 6}`); } });
        c.phT.forEach((e, j) => { show(e, ok ? p.ph : 0); if (ok) { const [a, b] = segs[j], y = yb + 42 + (j === 1 ? 34 : 0); e.setAttribute("x", f1(j === 0 ? X(a) + 22 : (X(a) + X(b)) / 2)); e.setAttribute("y", f1(y)); } });
        // le nom du régime (tri) ou du muscle (fatigue) ; (a) (b) (c)
        const rg = { isolées: "secousses isolées", imparfait: "tétanos imparfait", parfait: "tétanos parfait" };
        show(c.nom, tri ? p.noms : 0); if (tri) { c.nom.setAttribute("x", X0 + XW - 12); c.nom.setAttribute("y", fy + 25); setFx(c.nom, rg[regimeEntre(ts, i ? 0.6 : T0, i ? 2.2 : ts[1] ?? T)]); }
        const lab = tri ? noms[i] : p.jeu === "fatigue" ? noms[i] : "";
        show(c.lab, lab ? 1 : 0); if (lab) { setFx(c.lab, lab); c.lab.setAttribute("x", p.jeu === "fatigue" ? X0 + XW - 12 : X0 - 12); c.lab.setAttribute("y", p.jeu === "fatigue" ? fy + 28 : fy + 34); if (p.jeu === "fatigue") c.lab.setAttribute("class", "t-lab2 s-ink"); }
        const cap = i === lay.length - 1 ? (deux ? "deux appuis" : p.jeu === "secousse" ? "stimulation" : "stimulations") : "";
        show(c.cap, cap ? 1 : 0); if (cap) { setFx(c.cap, cap); c.cap.setAttribute("x", tri ? X0 + 190 : X0);   /* « Rejouer l’étape » occupe le coin, à l’ordinateur */ c.cap.setAttribute("y", fy + fh + 54); }
      });
      const last = lay[lay.length - 1];
      this.axe.setAttribute("y", last[0] + last[1] + 54);
      const V = this.vals, pris = V ? V.map((y, i) => (y == null ? null : [Z2.x0 + (i / (V.length - 1)) * (Z2.x1 - Z2.x0), Z2.yb - y * (Z2.yb - Z2.y0)])) : [];
      let d = "", trou = true; pris.forEach((q) => { if (!q) { trou = true; return; } d += `${trou ? "M" : "L"}${f1(q[0])} ${f1(q[1])}`; trou = false; });
      show(this.main, deux ? 1 : 0); this.main.setAttribute("d", d); this.halo.setAttribute("display", deux && pris.filter(Boolean).length < 2 ? "inline" : "none"); show(this.ref, deux ? 1 : 0); show(this.zone, deux ? 1 : 0);
      show(this.ten, lay.length === 1 ? 1 : 0); this.ten.setAttribute("y", lay[0][0] + 22);
    },
  });
}
