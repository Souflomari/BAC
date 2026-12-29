/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Dérivation », les gestes : la piste de Berlin (`piste`), la loupe (`loupe` : on zoome sur une courbe, ou l'on
 * s'en éloigne), la tangente qui avance et sa pente dessinée dessous (`duo`), la courbe de la vitesse (`vit` : l'élève la
 * trace, la revoit, puis y pose la tangente), le tableau qui se remplit (`signe`), le rectangle qui grandit (`aire`), la
 * boîte que l'on plie (`boite`).
 *
 * Aucune couleur écrite en dur : les classes de pilote.css et de derivation.css. Les nombres viennent de derivation-outils.js.
 * Le coureur est un point sur une piste : aucune image d'une personne.
 */
import {
  fr, ent, graduations, etiq, LASER, TF, T0, TM, XM, MOY, VMAX, vit, pos, acc, T_LOUPE, fLoin, LOIN, CUB, fCub, BOITE,
} from "./derivation-outils";

/** la courbe de la vitesse : le cadre, et ses axes à la taille ordinaire (le tracé au doigt s'en sert) */
export const VT = { x0: 150, x1: 930, y0: 150, y1: 590 };
export const versTrace = (q) => ({ u: (q.x - VT.x0) / (VT.x1 - VT.x0), v: (VT.y1 - q.y) / (VT.y1 - VT.y0) });
/** la vue de près, au retour à Berlin : les instants et les vitesses qu'elle montre */
export const PRES = { t0: 4.5, t1: 9.5, v0: 11.7, v1: 12.35 };
/** s'éloigner : z = 2, cent fois plus loin */
export const LOIN_X = 6;

const f1 = (v) => v.toFixed(1);
const attrs = (e, o) => { for (const k in o) e.setAttribute(k, o[k]); };
const signe = (v, d) => { const s = fr(v, d); return Math.abs(v) < 0.5 * 10 ** -d ? fr(0, d) : v > 0 ? `+${s}` : s; };

export function scenesBerlin(ctx, O) {
  const { E, clamp, lerp, show, scene, defs } = ctx;
  const { fx, setFx, titre } = O;

  /** un repère dont les graduations suivent la fenêtre */
  function repere(g, B, nom) {
    E("rect", { x: B.x0, y: B.y0 - 4, width: B.x1 - B.x0, height: B.y1 - B.y0 + 4 }, E("clipPath", { id: nom }, defs));
    const ag = E("g", {}, g);
    E("path", { d: `M${B.x0} ${B.y0 - 6}V${B.y1}H${B.x1}`, class: "k-ink nofill", "stroke-width": 2 }, ag);
    const pool = (n, a) => Array.from({ length: n }, () => ({ l: E("line", { class: "k-line", "stroke-width": 1.5 }, ag), t: fx(ag, 0, 0, "", "t-tick s-dim", a) }));
    const gx = pool(10, "middle"), gy = pool(10, "end"), dedans = E("g", { "clip-path": `url(#${nom})` }, g);
    return {
      dedans,
      poser(W, o = {}) {
        const X = (x) => B.x0 + ((B.x1 - B.x0) * (x - W.x0)) / (W.x1 - W.x0), Y = (y) => B.y1 - ((B.y1 - B.y0) * (y - W.y0)) / (W.y1 - W.y0);
        const mettre = (P, L, vert) => P.forEach((e, i) => {
          const [a0, a1] = vert ? [W.y0, W.y1] : [W.x0, W.x1], bord = (v) => v !== 0 && v - a0 < 0.03 * (a1 - a0); // une graduation au coin toucherait celle de l'autre axe
          const q = L[i] && !bord(L[i].v) ? L[i] : null; show(e.l, q ? 1 : 0); show(e.t, q ? 1 : 0); if (!q) return;
          setFx(e.t, etiq(q.v, q.s));
          if (vert) { const y = f1(Y(q.v)); attrs(e.l, { x1: B.x0, x2: B.x1, y1: y, y2: y }); attrs(e.t, { x: B.x0 - 12, y: f1(Y(q.v) + 6) }); }
          else { const x = f1(X(q.v)); attrs(e.l, { x1: x, x2: x, y1: B.y1, y2: B.y1 + 8 }); attrs(e.t, { x, y: B.y1 + 34 }); }
        });
        mettre(gx, o.gx || graduations(W.x0, W.x1), false); mettre(gy, o.gy || graduations(W.y0, W.y1), true);
        return { X, Y };
      },
    };
  }
  const tracer = (fn, a, b, X, Y, n = 160) => { let d = ""; for (let i = 0; i <= n; i++) { const x = a + ((b - a) * i) / n; d += `${i ? "L" : "M"}${f1(X(x))} ${f1(clamp(Y(fn(x)), -4000, 4000))}`; } return d; };
  const droite = (el, x0, y0, m, a, b, X, Y) => attrs(el, { x1: f1(X(a)), y1: f1(Y(y0 + m * (a - x0))), x2: f1(X(b)), y2: f1(Y(y0 + m * (b - x0))) });
  /** la courbe de l'élève, en pointillé ; rend le nombre de points posés */
  const main = (el, v, X, Y) => {
    let d = "", n = 0, der = null;
    (v || []).forEach((y, i) => { if (y == null) { der = null; return; } n++; d += `${der == null ? "M" : "L"}${f1(X((TF * i) / (v.length - 1)))} ${f1(Y(y * VMAX))}`; der = y; });
    el.setAttribute("d", d); return n;
  };

  /* ---------- la piste ---------- */
  scene("piste", {
    p: { t: 0, chr: 1, int: 0, sg: 0, cinq: 0, top: 0 },
    build(g) {
      const X = (this.X = (d) => 90 + 8.2 * d);
      this.ti = titre(g, "Berlin, le 16 août 2009", "la finale du 100 mètres");
      this.chr = fx(g, 500, 220, "", "t-huge s-ink", "middle");
      const pg = E("g", {}, g);
      E("rect", { x: X(-3), y: 330, width: X(103) - X(-3), height: 90, class: "de-piste" }, pg);
      [360, 390].forEach((y) => E("line", { x1: X(-3), x2: X(103), y1: y, y2: y, class: "k-line", "stroke-width": 2 }, pg));
      this.seg = E("rect", { x: X(MOY.d0), y: 360, width: X(MOY.d1) - X(MOY.d0), height: 30, class: "f-a" }, pg);
      for (let d = 0; d <= 100; d += 10) {
        const gros = d === 0 || d === 100;
        E("line", { x1: X(d), x2: X(d), y1: gros ? 330 : 408, y2: gros ? 420 : 432, class: "k-ink", "stroke-width": gros ? 5 : 2 }, pg);
        if (d % 20 === 0) fx(pg, X(d), 464, d === 100 ? "100 m" : String(d), "t-tick s-dim", "middle");
      }
      this.int = [[MOY.d0, MOY.t0], [MOY.d1, MOY.t1]].map(([d, t]) => {
        const q = E("g", {}, g);
        E("line", { x1: X(d), x2: X(d), y1: 300, y2: 436, class: "k-a", "stroke-width": 3 }, q);
        fx(q, X(d), 284, `${fr(t)} s`, "t-lab2 s-ink", "middle"); fx(q, X(d), 500, `${d} m`, "t-lab2 s-ink", "middle");
        return q;
      });
      this.sg = fx(g, X((MOY.d0 + MOY.d1) / 2), 560, `${MOY.d1 - MOY.d0} m en ${fr(MOY.dt)} s`, "t-cle s-a", "middle");
      this.top = E("g", {}, g);
      E("line", { x1: X(XM), x2: X(XM), y1: 300, y2: 436, class: "k-a", "stroke-width": 3 }, this.top);
      fx(this.top, X(XM), 284, `${ent(Math.round(XM))} m`, "t-cle s-a", "middle");
      this.pt = E("circle", { cy: 375, r: 13, class: "s-a k-bg", "stroke-width": 3 }, g);
    },
    render() {
      const p = this.p, d = Math.min(100, pos(p.t));
      setFx(this.chr, `${fr(p.t)} s`); show(this.chr, p.chr);
      this.pt.setAttribute("cx", f1(this.X(d)));
      this.int.forEach((q) => show(q, p.int)); show(this.seg, p.sg); show(this.sg, p.sg); show(this.top, p.top);
      this.ti.set("Berlin, le 16 août 2009", p.int > 0.5 ? "deux des dix chronos relevés au laser" : "la finale du 100 mètres");
    },
  });

  /* ---------- la loupe ----------
     La fenêtre se resserre autour d'un point (z de 0 à 2 : de × 1 à × 100), ou s'élargit d'autant (`loin`). Les deux axes suivent
     la même échelle : une droite garde sa pente à l'écran, et ce qui est courbe se redresse sous les yeux. */
  const LP = { x0: 150, x1: 930, y0: 140, y1: 600 };
  const LOUPES = {
    course: { titre: "La position du coureur", sous: "autour de l’instant *t* = 2 s", xl: "temps (s)", yl: "position (m)", fn: pos, a: T_LOUPE, c: pos(T_LOUPE), W: { x0: 0, x1: 5, y0: 0, y1: 50 }, m: vit(T_LOUPE), h: 2 },
    coin: { titre: "Une courbe en pointe", sous: "*f*(*x*) = |*x*|, autour de 0", xl: "*x*", yl: "*y*", fn: Math.abs, a: 0, c: 0, W: { x0: -4, x1: 4, y0: -1, y1: 5 } },
    loin: { titre: "La même courbe, de loin", sous: "*f*(*x*) = *x*/2 + 1 + 3/*x*", xl: "*x*", yl: "*y*", fn: fLoin, a: 0, c: 0, W: { x0: -LOIN_X, x1: LOIN_X, y0: -4, y1: 6 }, loin: true },
  };
  scene("loupe", {
    p: { f: "course", z: 0, sec: 0, q: 0, tan: 0, as: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.R = repere(g, LP, "de-loupe"); const D = this.R.dedans;
      this.xl = fx(g, LP.x1, LP.y1 + 70, "", "t-lab s-dim", "end"); this.yl = fx(g, 56, LP.y0 - 24, "", "t-lab s-dim");
      this.o = [0, 1].map(() => E("line", { class: "k-dim", "stroke-width": 1.5 }, D));
      this.cv = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, D);
      // de loin, les deux branches se confondent avec l'axe vertical : cette partie s'estompe, sans quoi on lirait une croix
      this.cvP = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, D);
      this.asy = E("line", { class: "k-a", "stroke-width": 4, "stroke-dasharray": "14 12" }, D);
      this.tan = E("line", { class: "k-a", "stroke-width": 3.5 }, D);
      this.leg = E("path", { class: "k-ink nofill", "stroke-width": 2, "stroke-dasharray": "5 6" }, D);
      this.sec = E("line", { class: "k-a", "stroke-width": 3.5 }, D);
      this.las = LASER.slice(0, 5).map(() => E("circle", { r: 6, class: "s-bg k-ink", "stroke-width": 2.5 }, D));
      this.pts = [0, 1].map(() => E("circle", { r: 9, class: "s-a" }, D));
      this.dt = fx(g, 0, 0, "", "t-lab2 s-ink", "middle"); this.dx = fx(g, 0, 0, "", "t-lab2 s-ink");
      this.L = [0, 1, 2].map((i) => fx(g, LP.x0 + 20, LP.y0 + 28 + i * 44, "", i === 1 ? "t-cle s-a" : "t-lab2 s-ink"));
      this.tl = fx(g, 0, 0, "tangente", "t-lab2 s-a", "end");
      // la course entière, et le petit carré que l'on regarde
      this.mini = E("g", {}, g);
      E("rect", { x: 168, y: 268, width: 190, height: 140, class: "s-bg k-dim", "stroke-width": 1.5 }, this.mini);
      E("path", { d: tracer(pos, 0, TF, (t) => 178 + 17 * t, (y) => 398 - 1.2 * y, 60), class: "k-ink nofill", "stroke-width": 2.5 }, this.mini);
      this.carre = E("rect", { class: "f-a k-a", "stroke-width": 2.5 }, this.mini);
    },
    render() {
      const p = this.p, c = LOUPES[p.f], k = 10 ** (c.loin ? p.z : -p.z);
      const W = { x0: c.a + (c.W.x0 - c.a) * k, x1: c.a + (c.W.x1 - c.a) * k, y0: c.c + (c.W.y0 - c.c) * k, y1: c.c + (c.W.y1 - c.c) * k };
      this.ti.set(c.titre, c.sous); setFx(this.xl, c.xl); setFx(this.yl, c.yl);
      const { X, Y } = this.R.poser(W);
      attrs(this.o[0], { x1: LP.x0, x2: LP.x1, y1: f1(Y(0)), y2: f1(Y(0)) }); attrs(this.o[1], { y1: LP.y0, y2: LP.y1, x1: f1(X(0)), x2: f1(X(0)) });
      this.o.forEach((l) => show(l, c === LOUPES.course ? 0 : 0.8));
      let d = "", dP = "";
      if (c.loin) {
        const pt = (x, i) => `${i ? "L" : "M"}${f1(X(x))} ${f1(clamp(Y(c.fn(x)), -2000, 3000))}`, u0 = 0.27; // 0,27³ : 2 % de la largeur
        [-1, 1].forEach((s) => { for (let i = 0; i <= 160; i++) { const u = u0 + ((1 - u0) * i) / 160; d += pt(s * W.x1 * u ** 3, i); if (i < 60) dP += pt(s * W.x1 * ((u0 * (i + 1)) / 60) ** 3, i); } });
      }
      else d = tracer(c.fn, W.x0, W.x1, X, Y, 200);
      this.cv.setAttribute("d", d); this.cvP.setAttribute("d", dP); show(this.cvP, c.loin ? lerp(1, 0.18, clamp(p.z / 1.4, 0, 1)) : 0);
      const co = p.f === "course", h = c.h * k, a = c.a, ya = c.fn(a);
      this.las.forEach((e, i) => { attrs(e, { cx: f1(clamp(X(LASER[i]), -99, 1999)), cy: f1(clamp(Y(10 * (i + 1)), -99, 1999)) }); show(e, co ? 1 : 0); });
      show(this.tan, co ? p.tan : 0); show(this.tl, co ? p.tan : 0);
      if (co) { droite(this.tan, a, ya, c.m, W.x0, W.x1, X, Y); attrs(this.tl, { x: f1(X(a + 2.9 * k)), y: f1(Y(ya + c.m * 2.9 * k) + 140) }); }
      const s = co ? p.sec : 0, yb = co ? c.fn(a + h) : 0, m = (yb - ya) / (h || 1), nd = h >= 0.995 ? 1 : h >= 0.0995 ? 2 : 3;
      [this.sec, this.leg, this.dt, this.dx, this.pts[1]].forEach((e) => show(e, s)); show(this.pts[0], co ? 1 : 0);
      if (co) {
        droite(this.sec, a, ya, m, a - 0.35 * h, a + 1.3 * h, X, Y);
        this.leg.setAttribute("d", `M${f1(X(a))} ${f1(Y(ya))}H${f1(X(a + h))}V${f1(Y(yb))}`);
        attrs(this.pts[0], { cx: f1(X(a)), cy: f1(Y(ya)) }); attrs(this.pts[1], { cx: f1(X(a + h)), cy: f1(Y(yb)) });
        setFx(this.dt, `${fr(h, nd)} s`); attrs(this.dt, { x: f1(X(a + h / 2) - 60), y: f1(Y(ya) + 36) });
        setFx(this.dx, `${fr(yb - ya, nd === 3 ? 4 : nd)} m`); attrs(this.dx, { x: f1(X(a + h) + 14), y: f1(Y((ya + yb) / 2) + 6) });
        // le petit carré a une taille minimale : à × 100, il serait invisible
        const w = Math.max(9, 17 * (W.x1 - W.x0)), hh = Math.max(9, 1.2 * (W.y1 - W.y0)), cx = 178 + 17 * a, cy = 398 - 1.2 * ya, fw = (a - W.x0) / (W.x1 - W.x0), fh = (ya - W.y0) / (W.y1 - W.y0);
        attrs(this.carre, { x: f1(cx - fw * w), y: f1(cy - (1 - fh) * hh), width: f1(w), height: f1(hh) });
      }
      show(this.mini, co && p.z > 0.02 ? 1 : 0);
      const g = Math.round(10 ** p.z), bord = W.x1;
      const L = co ? [`zoom × ${g}`, p.q > 0.5 ? `quotient : ${fr(m)} m/s` : "", ""]
        : c.loin ? [`de ${ent(-Math.round(bord))} à ${ent(Math.round(bord))}`, p.q > 0.5 ? `*f*(*x*)/*x* = ${fr(c.fn(bord) / bord, 3)}` : "", p.q > 0.5 ? `*f*(*x*) − *x*/2 = ${fr(c.fn(bord) - LOIN.m * bord, 3)}` : ""]
          : [`zoom × ${g}`, "", ""];
      this.L.forEach((t, i) => { setFx(t, L[i]); show(t, L[i] ? 1 : 0); });
      show(this.asy, c.loin ? p.as : 0); if (c.loin) droite(this.asy, 0, LOIN.b, LOIN.m, W.x0, W.x1, X, Y);
    },
  });

  /* ---------- la tangente avance, sa pente se dessine dessous ---------- */
  const HA = { x0: 150, x1: 930, y0: 128, y1: 350 }, BA = { x0: 150, x1: 930, y0: 440, y1: 630 };
  scene("duo", {
    p: { t: 0 },
    build(g) {
      this.ti = titre(g, "En haut, sa position ; en bas, la pente", "");
      this.H = repere(g, HA, "de-haut"); this.B = repere(g, BA, "de-bas");
      fx(g, HA.x0 + 14, HA.y0 + 34, "position (m)", "t-lab s-dim"); this.yl = fx(g, BA.x0 + 14, BA.y0 - 14, "pente de la tangente (m/s)", "t-lab s-dim");
      const s = (this.s = this.H.poser({ x0: 0, x1: TF, y0: 0, y1: 100 }, { gx: [], gy: [0, 50, 100].map((v) => ({ v, s: 50 })) }));
      const b = (this.b = this.B.poser({ x0: 0, x1: TF, y0: 0, y1: VMAX }, { gx: [0, 2, 4, 6, 8].map((v) => ({ v, s: 2 })), gy: [0, 5, 10].map((v) => ({ v, s: 5 })) }));
      E("path", { d: tracer(pos, 0, TF, s.X, s.Y), class: "k-ink nofill", "stroke-width": 4 }, this.H.dedans);
      LASER.forEach((t, i) => E("circle", { cx: s.X(t), cy: s.Y(10 * (i + 1)), r: 5.5, class: "s-bg k-ink", "stroke-width": 2.5 }, this.H.dedans));
      this.lien = E("line", { class: "k-a", "stroke-width": 2, "stroke-dasharray": "4 7" }, g);
      this.tan = E("line", { class: "k-a", "stroke-width": 4 }, this.H.dedans);
      this.ph = E("circle", { r: 8, class: "s-a" }, g);
      this.main = E("path", { class: "nofill de-main" }, this.B.dedans);
      this.cv = E("path", { class: "k-a nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, this.B.dedans);
      this.pb = E("circle", { r: 8, class: "s-a" }, g);
      this.val = fx(g, BA.x1, BA.y0 - 14, "", "t-cle s-a", "end");
    },
    render() {
      const t = clamp(this.p.t, 0, TF), { s, b } = this, y = pos(t), m = vit(t), n = main(this.main, this.vals, b.X, b.Y);
      setFx(this.ti.S, n > 9 ? "en pointillé, ta courbe du début" : "");
      droite(this.tan, t, y, m, t - 1.1, t + 1.1, s.X, s.Y);
      attrs(this.ph, { cx: f1(s.X(t)), cy: f1(s.Y(y)) }); attrs(this.pb, { cx: f1(b.X(t)), cy: f1(b.Y(m)) });
      attrs(this.lien, { x1: f1(s.X(t)), x2: f1(s.X(t)), y1: f1(s.Y(y)), y2: f1(b.Y(m)) });
      this.cv.setAttribute("d", t > 0.02 ? tracer(vit, 0, t, b.X, b.Y, Math.max(4, Math.round(t * 16))) : "");
      setFx(this.val, `${fr(m, 1)} m/s`);
      show(this.val, t > 0.02 ? 1 : 0);
    },
  });

  /* ---------- la courbe de la vitesse ---------- */
  scene("vit", {
    p: { main: 1, guide: 0, loi: 0, pres: 0, tg: 0, tt: 5, max: 0, fin: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.R = repere(g, VT, "de-vit"); const D = this.R.dedans;
      fx(g, VT.x1, VT.y1 + 70, "temps (s)", "t-lab s-dim", "end"); fx(g, 56, VT.y0 - 26, "vitesse (m/s)", "t-lab s-dim");
      const X = (t) => VT.x0 + ((VT.x1 - VT.x0) * t) / TF;
      this.gui = E("g", {}, g);
      // d'où partir, où finir ; rien sur l'allure
      E("circle", { cx: VT.x0, cy: VT.y1, r: 15, class: "k-a nofill de-halo", "stroke-width": 4 }, this.gui);
      fx(this.gui, VT.x0 + 40, VT.y1 - 24, "pose ton doigt ici", "t-lab2 s-ink");
      E("line", { x1: X(TF), x2: X(TF), y1: VT.y0, y2: VT.y1, class: "k-dim", "stroke-width": 2, "stroke-dasharray": "4 8" }, this.gui);
      fx(this.gui, X(TF) - 14, VT.y0 + 30, "jusqu’à cette ligne", "t-lab2 s-ink", "end");
      this.main = E("path", { class: "nofill de-main" }, D);
      this.cv = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, D);
      this.tan = E("line", { class: "k-a", "stroke-width": 4 }, D);
      this.pt = E("circle", { r: 9, class: "s-a" }, D);
      this.L = [fx(g, 540, 470, "", "t-lab2 s-ink", "middle"), fx(g, 540, 516, "", "t-cle s-a", "middle")];
      this.mx = E("g", {}, g);
      this.mxl = E("line", { class: "k-a", "stroke-width": 2, "stroke-dasharray": "4 7" }, this.mx); this.mxc = E("circle", { r: 9, class: "s-a" }, this.mx);
      this.mxt = fx(this.mx, 0, 0, `${fr(TM, 1)} s`, "t-cle s-a", "middle");
      this.zone = E("rect", { x: VT.x0 - 30, y: VT.y0 - 20, width: VT.x1 - VT.x0 + 60, height: VT.y1 - VT.y0 + 50, class: "de-doigt" }, g);
    },
    render() {
      const p = this.p, q = p.pres, W = { x0: lerp(0, PRES.t0, q), x1: lerp(TF, PRES.t1, q), y0: lerp(0, PRES.v0, q), y1: lerp(VMAX, PRES.v1, q) };
      const { X, Y } = this.R.poser(W, q < 0.01 ? { gy: [0, 2, 4, 6, 8, 10, 12, 14].map((v) => ({ v, s: 2 })) } : {}), tt = p.tt, m = acc(tt), y = vit(tt);
      this.X = X;
      const n = main(this.main, this.vals, X, Y);
      show(this.main, p.main * (1 - clamp(q * 3, 0, 1)));
      this.cv.setAttribute("d", tracer(vit, 0, TF, X, Y, 240)); this.cv.style.strokeDashoffset = f1(1000 * (1 - p.loi)); show(this.cv, p.loi > 0.004 ? 1 : 0);
      show(this.gui, n > 1 ? 0 : p.guide); // un seul point posé : le cercle reste
      show(this.tan, p.tg); show(this.pt, p.tg); droite(this.tan, tt, y, m, tt - 0.9, tt + 0.9, X, Y); attrs(this.pt, { cx: f1(X(tt)), cy: f1(Y(y)) });
      setFx(this.L[0], `*t* = ${fr(tt, 1)} s`); setFx(this.L[1], `pente : ${signe(m, 2)}`); this.L.forEach((t) => show(t, p.tg));
      show(this.mx, p.max); attrs(this.mxl, { x1: f1(X(TM)), x2: f1(X(TM)), y1: f1(Y(vit(TM))), y2: VT.y1 }); attrs(this.mxc, { cx: f1(X(TM)), cy: f1(Y(vit(TM))) }); attrs(this.mxt, { x: f1(X(TM)), y: f1(Y(vit(TM)) - 26) });
      const gris = n > 9 && p.main > 0.5 ? "en pointillé, ta courbe du début" : "";
      if (q > 0.5) this.ti.set("Le haut de la courbe, de très près", "les vitesses vont de 11,7 à 12,3 m/s");
      else if (p.fin > 0.5) this.ti.set("Ce que tu pensais, ce que tu sais", gris);
      else if (p.loi > 0) this.ti.set("Sa vitesse, d’un bout à l’autre", gris);
      else this.ti.set("Sa vitesse pendant la course", "à toi de la tracer, avant de la voir");
    },
  });

  /* ---------- le signe de la pente remplit le tableau ---------- */
  const SG = { x0: 150, x1: 930, y0: 130, y1: 430 }, U0 = -2.2, U1 = 2.2;
  scene("signe", {
    p: { u: U0 },
    build(g) {
      titre(g, "La pente écrit le tableau", "*f*(*x*) = *x*^{3} − 3*x*");
      this.R = repere(g, SG, "de-signe");
      const { X, Y } = (this.r = this.R.poser({ x0: -2.4, x1: 2.4, y0: -4.4, y1: 4.4 }, { gx: [-2, -1, 0, 1, 2].map((v) => ({ v, s: 1 })), gy: [-2, 0, 2].map((v) => ({ v, s: 2 })) }));
      E("path", { d: tracer(fCub, -2.4, 2.4, X, Y), class: "k-ink nofill", "stroke-width": 4 }, this.R.dedans);
      this.tan = E("line", { class: "k-a", "stroke-width": 4 }, this.R.dedans); this.pt = E("circle", { r: 9, class: "s-a" }, this.R.dedans);
      const T = E("g", {}, g);
      E("path", { d: "M150 494H930M150 542H930M150 590H930M150 674H930M250 494V674", class: "k-dim nofill", "stroke-width": 1.5 }, T);
      fx(T, 200, 526, "*x*", "t-lab2 s-ink", "middle"); fx(T, 200, 574, "*f*′(*x*)", "t-lab2 s-ink", "middle"); fx(T, 200, 640, "*f*", "t-lab2 s-ink", "middle");
      const xs = { a: 470, b: 710 };
      this.S = [[360, "+", U0], [590, "−", CUB.r1], [820, "+", CUB.r2]].map(([x, s, u]) => ({ e: fx(T, x, 576, s, "t-cle s-a", "middle"), u }));
      this.Z = [[xs.a, CUB.r1, CUB.max, 616], [xs.b, CUB.r2, CUB.min, 666]].map(([x, u, v, y]) => { const q = E("g", {}, T); fx(q, x, 526, ent(u), "t-lab2 s-ink", "middle"); fx(q, x, 574, "0", "t-lab2 s-ink", "middle"); fx(q, x, y, ent(v), "t-lab2 s-ink", "middle"); return { e: q, u }; });
      this.F = [[270, 660, 440, 608, U0], [500, 608, 680, 654, CUB.r1], [740, 660, 910, 608, CUB.r2]].map(([a, b, c, d, u], i) => ({ e: E("line", { x1: a, y1: b, x2: a, y2: b, class: "k-ink", "stroke-width": 3, "marker-end": "url(#arw)" }, T), a, b, c, d, u, v: [CUB.r1, CUB.r2, U1][i] }));
    },
    render() {
      const u = this.p.u, { X, Y } = this.r, y = fCub(u), m = 3 * u * u - 3;
      const dx = 0.62 / Math.hypot(1, m / 3.2);
      droite(this.tan, u, y, m, u - dx, u + dx, X, Y); attrs(this.pt, { cx: f1(X(u)), cy: f1(Y(y)) });
      this.S.forEach((s) => show(s.e, clamp((u - s.u - 0.03) / 0.12, 0, 1)));
      this.Z.forEach((s) => show(s.e, u >= s.u ? 1 : 0));
      this.F.forEach((s) => { const k = clamp((u - s.u) / (s.v - s.u), 0, 1); attrs(s.e, { x2: f1(lerp(s.a, s.c, k)), y2: f1(lerp(s.b, s.d, k)) }); show(s.e, k > 0.06 ? 1 : 0); });
    },
  });

  /* ---------- le rectangle dont les deux côtés grandissent ---------- */
  scene("aire", {
    p: { h: 0, b1: 0, b2: 0, co: 0 },
    build(g) {
      titre(g, "Un rectangle qui grandit", "ses côtés : *u*(*x*) et *v*(*x*)");
      this.r = E("rect", { x: 250, y: 160, width: 400, height: 280, class: "f-b k-ink", "stroke-width": 3 }, g);
      this.r1 = E("rect", { class: "f-a k-a", "stroke-width": 2.5 }, g); this.r2 = E("rect", { class: "f-a k-a", "stroke-width": 2.5 }, g); this.r3 = E("rect", { class: "s-ink" }, g);
      fx(g, 450, 146, "*u*", "t-cle s-ink", "middle"); fx(g, 226, 310, "*v*", "t-cle s-ink", "end"); fx(g, 450, 310, "aire *uv*", "t-cle s-ink", "middle");
      this.t1 = E("g", {}, g); fx(this.t1, 740, 296, "*u*′ × *h* de large", "t-lab2 s-a"); fx(this.t1, 740, 334, "*v* de haut", "t-lab2 s-a");
      this.t2 = E("g", {}, g); fx(this.t2, 450, 548, "*u* de large, *v*′ × *h* de haut", "t-lab2 s-a", "middle");
      this.t3 = fx(g, 740, 484, "le coin", "t-lab2 s-ink");
    },
    render() {
      const p = this.p, a = 70 * p.h, b = 60 * p.h;
      attrs(this.r1, { x: 650, y: 160, width: f1(a), height: 280 }); attrs(this.r2, { x: 250, y: 440, width: 400, height: f1(b) }); attrs(this.r3, { x: 650, y: 440, width: f1(a), height: f1(b) });
      show(this.r1, p.h > 0.01 ? 1 : 0); show(this.r2, p.h > 0.01 ? 1 : 0); show(this.r3, p.h > 0.01 ? 0.75 : 0);
      show(this.t1, p.b1); show(this.t2, p.b2); show(this.t3, p.co);
    },
  });

  /* ---------- la boîte que l'on plie ---------- */
  const BX = { x0: 560, x1: 930, y0: 170, y1: 560 };
  scene("boite", {
    p: { x: 0 },
    build(g) {
      titre(g, "Un carton, une boîte", `un carré de ${BOITE.L} cm, quatre coins à découper`);
      const C = (this.C = { x: 110, y: 170, w: 330 });
      E("rect", { x: C.x, y: C.y, width: C.w, height: C.w, class: "nofill k-dim", "stroke-width": 2, "stroke-dasharray": "5 6" }, g);
      this.croix = E("path", { class: "f-b k-ink", "stroke-width": 3, "stroke-linejoin": "round" }, g);
      this.fond = E("rect", { class: "nofill k-ink", "stroke-width": 1.5, "stroke-dasharray": "6 6" }, g);
      this.coin = fx(g, C.x + C.w / 2, 548, "", "t-lab2 s-ink", "middle"); this.vol = fx(g, C.x + C.w / 2, 594, "", "t-cle s-a", "middle");
      this.R = repere(g, BX, "de-boite");
      const { X, Y } = (this.r = this.R.poser({ x0: 0, x1: BOITE.bordX, y0: 0, y1: 150 }, { gx: [0, 1, 2, 3, 4, 5, 6].map((v) => ({ v, s: 1 })), gy: [0, 50, 100, 150].map((v) => ({ v, s: 50 })) }));
      fx(g, BX.x0, BX.y0 - 18, "volume (cm³)", "t-lab s-dim"); fx(g, BX.x1, BX.y1 + 70, "découpe (cm)", "t-lab s-dim", "end");
      this.cv = E("path", { class: "k-a nofill", "stroke-width": 4.5 }, this.R.dedans); this.pt = E("circle", { r: 9, class: "s-a" }, g);
    },
    render() {
      const x = clamp(this.p.x, 0, BOITE.bordX), { C } = this, k = C.w / BOITE.L, c = x * k, w = C.w, { X, Y } = this.r;
      this.croix.setAttribute("d", `M${f1(C.x + c)} ${C.y}H${f1(C.x + w - c)}V${f1(C.y + c)}H${C.x + w}V${f1(C.y + w - c)}H${f1(C.x + w - c)}V${C.y + w}H${f1(C.x + c)}V${f1(C.y + w - c)}H${C.x}V${f1(C.y + c)}H${f1(C.x + c)}Z`);
      attrs(this.fond, { x: f1(C.x + c), y: f1(C.y + c), width: f1(Math.max(0, w - 2 * c)), height: f1(Math.max(0, w - 2 * c)) });
      setFx(this.coin, `découpe : ${fr(x, 1)} cm`); setFx(this.vol, `${fr(BOITE.V(x), 0)} cm³`);
      this.cv.setAttribute("d", x > 0.01 ? tracer(BOITE.V, 0, x, X, Y, 80) : ""); attrs(this.pt, { cx: f1(X(x)), cy: f1(Y(BOITE.V(x))) });
    },
  });
}
