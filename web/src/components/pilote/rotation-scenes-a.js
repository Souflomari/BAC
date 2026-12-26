/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La rotation autour d'un axe fixe », première partie : la scène `mobile` avec son jeu `poulie`.
 *
 * `jeuPoulie(ctx, O, D)` se copie d'un bloc dans une autre leçon. Tout est fonction de ses paramètres :
 *
 *   dec     "cle"        une clé, une force, une distance
 *           "cylindres"  deux cylindres côte à côte (plein, creux), une charge sous chacun ; J : les moments d'inertie écrits
 *           "point"      un disque, un point M au bord, M′ à mi-rayon (m2) ; v, at, an : les flèches ; ar : l'angle et les arcs balayés
 *           "deux"       deux disques, la même force à mi-rayon (A) et au bord (B)
 *           "plateaux"   deux plateaux portant quatre masses : masses doublées, distances doublées
 *           "moteur"     un disque seul : mo le moteur, fr le frottement, F un fil qui tire ; tc : l'instant où il casse ; lmo lfr lF les noms
 *           "charge"     une poulie et sa charge : cote (1 : le fil descend à droite, −1 : à gauche) ; P T Tp les flèches (0 → 1), Ta Tpa : en
 *                        accent ; kT la longueur de T⃗ comparée à P⃗, eP l'échelle des forces ; Po Ro poids et réaction sur la poulie, br le bras de levier ;
 *                        se : le fil coupé en deux ; li : l'arc et le fil déroulé ; mo un moteur ; pq des plaques ; mq M₀, M et θ ;
 *                        ch le nombre de positions gardées (toutes les 0,05 s), ac l'accélération (m·s⁻²) de ces positions
 *           "treuil"     un plan incliné à 45°, une charge tirée par un câble qu'enroule un cylindre ; mo, P T RN, x l'axe
 *   av, tps l'avancement : voir le jeu `ressort` (une animation par date ; `inv` défait l'adoucissement du lecteur commun)
 *   w0, a2  la vitesse et l'accélération angulaires DESSINÉES (rad par seconde de scène) : θ = w0·t + ½·a2·t² ; positif dans le sens des
 *           aiguilles d'une montre. Le fil se déroule toujours de r·θ : la charge et le bord avancent d'autant.
 */
import { fr, ENI, SAV } from "./rotation-outils";

export function jeuPoulie(ctx, O, D) {
  const { E, clamp } = ctx;
  const { lab, setFx } = O;
  const { L, setL, setC, setT, fleche, ou } = D;
  const PI = Math.PI;

  const inv = (k) => (k < 0.5 ? Math.cbrt(k / 4) : 1 - Math.cbrt(2 * (1 - k)) / 2);
  const duree = (p) => {
    const T = String(p.tps).split(";").map(Number), n = T.length - 1;
    if (n < 1) return T[0] || 0;
    const a = clamp(p.av, 0, n), i = Math.min(n - 1, Math.floor(a));
    return T[i] + (T[i + 1] - T[i]) * inv(clamp(a - i, 0, 1));
  };
  /** θ(t) ; si tc > 0, le moment cesse à l’instant tc : ensuite, la vitesse angulaire atteinte ne change plus */
  const angle = (p) => { const t = duree(p), u = p.tc > 0 ? Math.min(t, p.tc) : t; return p.w0 * t + p.a2 * u * (t - u / 2); };
  const op = (e, v) => { e.style.opacity = ou(v); };

  /** une flèche courbe autour de (cx, cy) : de l'angle a à l'angle b (radians, sens des aiguilles si b > a) */
  function courbee(parent, cls, w) {
    const g = E("g", {}, parent), ln = E("path", { class: `k-${cls} nofill`, "stroke-width": w, "stroke-linecap": "round" }, g), hd = E("path", { class: `s-${cls}` }, g);
    return { g, set(cx, cy, R, a, b) {
      const s = Math.sign(b - a) || 1, h = 20 / R, c = b - s * h, P = (r, t) => `${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
      ln.setAttribute("d", `M${P(R, a)}A${R} ${R} 0 ${Math.abs(c - a) > PI ? 1 : 0} ${s > 0 ? 1 : 0} ${P(R, c + s * h * 0.2)}`);
      hd.setAttribute("d", `M${P(R + 1, b)}L${P(R - 9, c)}L${P(R + 10, c)}Z`);
    } };
  }
  /** un disque sur son axe ; genre : "plein", "creux" ou "" ; le rayon repère tourne */
  function disque(parent, r, genre = "") {
    const g = E("g", {}, parent);
    E("circle", { r, class: "cell k-ink", "stroke-width": 4 }, g);
    if (genre === "plein") E("circle", { r: r - 2, class: "s-dim", opacity: 0.3 }, g);
    if (genre === "creux") { E("path", { d: `M${r - 2} 0A${r - 2} ${r - 2} 0 1 1 ${2 - r} 0A${r - 2} ${r - 2} 0 1 1 ${r - 2} 0M${r * 0.84} 0A${r * 0.84} ${r * 0.84} 0 1 0 ${-r * 0.84} 0A${r * 0.84} ${r * 0.84} 0 1 0 ${r * 0.84} 0Z`, class: "s-dim", opacity: 0.55 }, g); E("circle", { r: r * 0.84, class: "k-ink nofill", "stroke-width": 2 }, g); }
    const tour = E("g", {}, g);
    if (genre === "creux") E("path", { d: [30, 150, 270].map((d) => `M0 0L${(r * 0.84 * Math.cos((d * PI) / 180)).toFixed(1)} ${(r * 0.84 * Math.sin((d * PI) / 180)).toFixed(1)}`).join(""), class: "k-dim", "stroke-width": 2 }, tour);
    const ray = L(tour, "k-ink", 3.5, 0, 0, 0, -r), bout = E("circle", { cx: 0, cy: -r, r: 8, class: "s-ink" }, tour);
    E("circle", { r: 7, class: "s-ink" }, g);
    return { g, tour, ray, bout, set(cx, cy, th) { g.setAttribute("transform", `translate(${cx} ${cy})`); tour.setAttribute("transform", `rotate(${((th * 180) / PI).toFixed(2)})`); } };
  }
  /** la potence : un plafond hachuré et une tige jusqu'à l'axe */
  function potence(g, cx, cy, y = cy - 130) {
    E("path", { d: `M${cx - 54} ${y}H${cx + 54}M${cx} ${y}V${cy}`, class: "k-ink nofill", "stroke-width": 3 }, g);
    E("path", { d: [0, 1, 2, 3, 4].map((i) => `M${cx - 48 + i * 24} ${y}l12 -12`).join(""), class: "k-ink nofill", "stroke-width": 2.5 }, g);
  }
  function bloc(g, w, h) {
    const b = E("g", {}, g); E("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: 4, class: "cell k-ink", "stroke-width": 3.5 }, b); E("circle", { r: 5, class: "s-ink" }, b);
    return { g: b, set(x, y, rot = 0) { b.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot})`); } };
  }
  const cercle = (cx, cy, R, a, b) => `M${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}A${R} ${R} 0 ${Math.abs(b - a) > PI ? 1 : 0} ${b > a ? 1 : 0} ${(cx + R * Math.cos(b)).toFixed(1)} ${(cy + R * Math.sin(b)).toFixed(1)}`;

  const DEC = {
    cle: {
      build(g, t) {
        const y = 340, X0 = 230, X1 = 750;
        L(g, "k-ink", 34, X0, y, X1 + 30, y); L(g, "k-ink", 34, X0, y, X0 + 1, y);
        E("rect", { x: X0, y: y - 13, width: X1 + 30 - X0, height: 26, class: "s-bg" }, g);
        E("path", { d: `M${X0 + 52} ${y}L${X0 + 26} ${y + 45}H${X0 - 26}L${X0 - 52} ${y}L${X0 - 26} ${y - 45}H${X0 + 26}Z`, class: "cell k-ink", "stroke-width": 4 }, g);
        E("circle", { cx: X0, cy: y, r: 8, class: "s-ink" }, g); lab(g, X0, y - 66, "axe", "nw-l s-ink", "middle");
        const f = fleche(g, "ink", 7); f.set(X1, y, X1, y + 170, 20); lab(g, X1 + 24, y + 130, `${fr(SAV.F, 0)} N`, "nw-g s-ink", "start");
        const d = fleche(g, "ink", 3), e = fleche(g, "ink", 3), z = y + 100; d.set(490, z, X0, z); e.set(490, z, X1 - 8, z);
        L(g, "k-dim", 2, X0, y + 60, X0, z + 16); lab(g, 490, z + 44, `${fr(SAV.d, 2)} m`, "nw-g s-ink", "middle");
      },
      render() {},
    },

    cylindres: {
      build(g, t) {
        t.y = [250, 730].map((cx, i) => {
          const o = { cx, cy: 270, r: 90 }; potence(g, cx, o.cy);
          o.d = disque(g, o.r, i ? "creux" : "plein"); o.fil = L(g, "k-ink", 3, 0, 0, 0, 0); o.b = bloc(g, 78, 54);
          lab(g, cx - 14, 124, i ? "creux" : "plein", "nw-g s-ink", "end").setAttribute("x", cx - 70);
          o.m = lab(g, 0, 0, `${fr(ENI.m, 1)} kg`, "nw-l s-ink", "start");
          o.J = lab(g, cx - 40, 690, "", "nw-l s-ink", "middle"); o.a = lab(g, cx - 108, 480, "", "nw-g s-a", "middle"); return o;
        });
        t.niv = L(g, "k-a", 3, 0, 0, 0, 0, { "stroke-dasharray": "10 8" });
      },
      render(p, t) {
        const s = duree(p), a = [ENI.ap, ENI.ac];
        const Y = t.y.map((o, i) => {
          const th = (0.5 * a[i] * s * s) / ENI.R, x = o.cx + o.r, y = 400 + o.r * th;         // 90 unités pour 10 cm : tout est à l'échelle
          o.d.set(o.cx, o.cy, th); setL(o.fil, x, o.cy, x, y - 27); o.b.set(x, y); setT(o.m, x + 50, y + 10);
          setFx(o.J, p.J > 0.5 ? `*J*_{Δ} = ${fr(i ? ENI.Jc : ENI.Jp, 3)} kg·m²` : ""); setFx(o.a, p.J > 1.5 ? `${fr(a[i], 1)} m·s^{−2}` : ""); return y;
        });
        setL(t.niv, 300, Y[0] + 27, 870, Y[0] + 27); op(t.niv, (Y[0] - Y[1]) / 30 - 1);
      },
    },

    point: {
      build(g, t) {
        const cx = (t.cx = 500), cy = (t.cy = 390), r = (t.r = 220);
        t.d = disque(g, r); t.d.ray.style.opacity = 0; t.d.bout.style.opacity = 0;
        t.sec = E("path", { class: "reg f-a" }, g); t.a1 = E("path", { class: "k-a nofill", "stroke-width": 7 }, g); t.a2 = E("path", { class: "k-a nofill", "stroke-width": 7 }, g);
        t.r0 = L(g, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "8 8" }); t.r1 = L(g, "k-ink", 3.5, 0, 0, 0, 0); E("circle", { cx, cy, r: 7, class: "s-ink" }, g);
        t.m = E("circle", { r: 11, class: "s-ink" }, g); t.n = E("circle", { r: 11, class: "s-ink" }, g);
        t.v = fleche(g, "ink", 6); t.at = fleche(g, "a", 6); t.an = fleche(g, "a", 6);
        t.lm = lab(g, 0, 0, "M", "nw-g s-ink", "middle"); t.ln = lab(g, 0, 0, "M′", "nw-g s-ink", "middle"); t.lth = lab(g, 0, 0, "*θ*", "nw-g s-a", "middle");
        t.lv = lab(g, 0, 0, "*v⃗*", "nw-g s-ink", "middle"); t.lat = lab(g, 0, 0, "*a⃗*_{T}", "nw-g s-a", "middle"); t.lan = lab(g, 0, 0, "*a⃗*_{N}", "nw-g s-a", "middle");
      },
      render(p, t) {
        const { cx, cy, r } = t, a = -2.5, b = a + angle(p), u = [Math.cos(b), Math.sin(b)], w = [-u[1], u[0]], M = [cx + r * u[0], cy + r * u[1]];
        t.d.set(cx, cy, b - a); setC(t.m, M[0], M[1]); setC(t.n, cx + (r / 2) * u[0], cy + (r / 2) * u[1]); op(t.n, p.m2); op(t.ln, p.m2);
        setL(t.r1, cx, cy, M[0], M[1]); setL(t.r0, cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a)); op(t.r0, p.ar);
        const vis = p.ar > 0.01 && b - a > 0.02;
        t.a1.setAttribute("d", vis ? cercle(cx, cy, r, a, b) : ""); t.a2.setAttribute("d", vis && p.m2 ? cercle(cx, cy, r / 2, a, b) : "");
        t.sec.setAttribute("d", vis ? `${cercle(cx, cy, r / 3.4, a, b)}L${cx} ${cy}Z` : "");
        const mi = (a + b) / 2; setT(t.lth, cx + r * 0.38 * Math.cos(mi), cy + r * 0.38 * Math.sin(mi) + 10); op(t.lth, vis && b - a > 0.8 ? 1 : 0);
        setT(t.lm, cx + (r + 34) * u[0] - 14 * w[0] * (p.v > 0 ? 1 : 0), cy + (r + 34) * u[1] + 10 - 14 * w[1] * (p.v > 0 ? 1 : 0)); setT(t.ln, cx + (r / 2) * u[0] + 36 * w[0], cy + (r / 2) * u[1] + 36 * w[1] + 10);
        const f = (h, l, k, d, len, dec) => { const q = [M[0] + d[0] * len * ou(k), M[1] + d[1] * len * ou(k)]; h.set(M[0], M[1], q[0], q[1], 18); setT(l, q[0] + dec[0], q[1] + dec[1]); op(l, k > 0.97 ? 1 : 0); };
        f(t.v, t.lv, p.v, w, 200, [w[0] * 26 + u[0] * 6, w[1] * 26 + 10]);
        f(t.at, t.lat, p.at, w, 100, [u[0] * 38, u[1] * 34 + 6]);
        f(t.an, t.lan, p.an, [-u[0], -u[1]], 140, [w[0] * 40, w[1] * 40 + 10]);
      },
    },

    deux: {
      build(g, t) {
        t.k = [260, 740].map((cx, i) => {
          const o = { cx, cy: 370, r: 160, q: i ? 160 : 80 }; o.d = disque(g, o.r); o.lv = L(g, "k-dim", 3, 0, 0, 0, 0, { "stroke-dasharray": "8 7" });
          o.p = E("circle", { r: 8, class: "s-ink" }, g); o.f = fleche(g, "ink", 7); o.l = lab(g, 0, 0, "*F⃗*", "nw-g s-ink", "middle"); lab(g, cx, 654, i ? "B : au bord" : "A : à mi-rayon", "nw-g s-ink", "middle"); return o;
        });
      },
      render(p, t) {
        const s = duree(p);
        t.k.forEach((o, i) => {
          const th = 0.5 * p.a2 * (i ? 2 : 1) * s * s, u = [Math.cos(th), Math.sin(th)], q = [o.cx + o.q * u[0], o.cy + o.q * u[1]], e = [q[0] - u[1] * 120, q[1] + u[0] * 120];
          o.d.set(o.cx, o.cy, th); setL(o.lv, o.cx, o.cy, q[0], q[1]); setC(o.p, q[0], q[1]); o.f.set(q[0], q[1], e[0], e[1], 18); setT(o.l, e[0] + u[0] * 30, e[1] + u[1] * 30 + 10);
        });
      },
    },

    plateaux: {
      build(g, t) {
        t.k = [255, 745].map((cx, i) => {
          const o = { cx, cy: 370, q: i ? 180 : 90 };
          E("circle", { cx, cy: o.cy, r: 212, class: "cell k-dim", "stroke-width": 2.5 }, g); E("circle", { cx, cy: o.cy, r: 90, class: "k-dim nofill", "stroke-width": 1.5, "stroke-dasharray": "5 7" }, g);
          o.t = E("g", {}, g);
          for (let k = 0; k < 4; k++) { const a = (k * PI) / 2 - PI / 4; L(o.t, "k-dim", 3, 0, 0, o.q * Math.cos(a), o.q * Math.sin(a)); E("circle", { cx: o.q * Math.cos(a), cy: o.q * Math.sin(a), r: i ? 19 : 27, class: k ? "s-dim" : "s-ink" }, o.t); }
          E("circle", { cx, cy: o.cy, r: 7, class: "s-ink" }, g); const c = courbee(g, "ink", 5); c.set(cx, o.cy, 44, -2.6, 0.9);
          lab(g, cx, 636, i ? "distances × 2" : "masses × 2", "nw-g s-ink", "middle"); return o;
        });
      },
      render(p, t) { const s = duree(p); t.k.forEach((o, i) => { const th = 0.5 * p.a2 * (i ? 1 : 2) * s * s; o.t.setAttribute("transform", `translate(${o.cx} ${o.cy}) rotate(${((th * 180) / PI).toFixed(2)})`); }); },
    },

    moteur: {
      build(g, t) {
        t.cx = 480; t.cy = 370; t.r = 170; t.d = disque(g, t.r); lab(g, t.cx - 26, t.cy + 40, "(Δ)", "nw-l s-ink", "middle");
        t.mo = courbee(g, "ink", 6); t.mo.set(t.cx, t.cy, t.r + 36, -2.3, -0.9); t.lmo = lab(g, t.cx, t.cy - t.r - 62, "", "nw-g s-ink", "middle");
        t.fr = courbee(g, "ink", 6); t.fr.set(t.cx, t.cy, t.r + 36, 2.5, 1.1); t.lfr = lab(g, t.cx, t.cy + t.r + 82, "", "nw-g s-ink", "middle");
        t.fil = E("g", {}, g); t.f1 = L(t.fil, "k-ink", 3, 0, 0, 0, 0); t.F = fleche(t.fil, "ink", 7); t.lF = lab(t.fil, 0, 0, "", "nw-g s-ink", "start");
      },
      render(p, t) {
        const th = angle(p), x = t.cx + t.r; t.d.set(t.cx, t.cy, th);
        op(t.mo.g, p.mo); op(t.lmo, p.mo); setFx(t.lmo, p.lmo); op(t.fr.g, p.fr); op(t.lfr, p.fr); setFx(t.lfr, p.lfr);
        const co = p.tc > 0 ? clamp((duree(p) - p.tc) / 0.4, 0, 1) : 0;      // après l’instant tc, le fil est cassé : il tombe
        op(t.fil, p.F * (1 - co)); const y = t.cy + 90 + 260 * co;
        setL(t.f1, x, co > 0 ? y - 60 : t.cy, x, y); t.F.set(x, y, x, y + (co > 0 ? 0 : 130), 20); setT(t.lF, x + 24, y + 110); setFx(t.lF, p.lF);
      },
    },

    charge: {
      build(g, t) {
        t.pot = E("g", {}, g);
        t.pq = E("g", {}, g); E("path", { d: [0, 1, 2, 3].map((k) => { const a = (k * PI) / 2 + PI / 4, c = Math.cos(a), s = Math.sin(a); return `M${(112 * c).toFixed(1)} ${(112 * s).toFixed(1)}L${(140 * c).toFixed(1)} ${(140 * s).toFixed(1)}`; }).join(""), class: "k-ink", "stroke-width": 9 }, t.pq);
        t.d1 = disque(g, 120); t.d2 = disque(g, 60);
        t.fil = E("path", { class: "k-ink nofill", "stroke-width": 3 }, g); t.lf = L(g, "k-a", 8, 0, 0, 0, 0); t.arc = E("path", { class: "k-a nofill", "stroke-width": 8 }, g);
        t.chr = Array.from({ length: 8 }, () => E("circle", { r: 7, class: "s-a" }, g));
        t.b = bloc(g, 92, 62); t.lb = lab(g, 0, 0, "", "nw-l s-ink", "start");
        t.P = fleche(g, "ink", 7); t.T = fleche(g, "ink", 7); t.Ta = fleche(g, "a", 7); t.Tp = fleche(g, "ink", 7); t.Tpa = fleche(g, "a", 7); t.Po = fleche(g, "ink", 7); t.Ro = fleche(g, "ink", 7); t.br = fleche(g, "a", 5);
        t.lP = lab(g, 0, 0, "*P⃗*", "nw-g s-ink", "start"); t.lT = lab(g, 0, 0, "*T⃗*", "nw-g s-ink", "start"); t.lTa = lab(g, 0, 0, "*T⃗*", "nw-g s-a", "start");
        t.lTp = lab(g, 0, 0, "*T⃗*′", "nw-g s-ink", "start"); t.lTpa = lab(g, 0, 0, "*T⃗*′", "nw-g s-a", "start"); t.lPo = lab(g, 0, 0, "*P⃗*", "nw-g s-ink", "end"); t.lRo = lab(g, 0, 0, "*R⃗*", "nw-g s-ink", "end"); t.lbr = lab(g, 0, 0, "rayon", "nw-g s-a", "middle");
        t.mo = courbee(g, "ink", 6); t.lmo = lab(g, 0, 0, "", "nw-g s-ink", "middle");
        t.fr = courbee(g, "ink", 6); t.lfr = lab(g, 0, 0, "", "nw-g s-ink", "middle");
        t.mq = E("g", {}, g); t.q0 = L(t.mq, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "7 7" }); t.lq0 = lab(t.mq, 0, 0, "M_{0}", "nw-l s-ink", "middle"); t.lq = lab(t.mq, 0, 0, "M", "nw-g s-ink", "middle"); t.lth = lab(t.mq, 0, 0, "*θ*", "nw-l s-ink", "middle");
        t.ax = E("g", {}, g); t.z = fleche(t.ax, "ink", 3); t.lz = lab(t.ax, 0, 0, "*z*", "nw-l s-ink", "end"); t.pl = courbee(t.ax, "ink", 3); t.lpl = lab(t.ax, 0, 0, "+", "nw-g s-ink", "middle");
      },
      render(p, t) {
        const s = p.cote < 0 ? -1 : 1, petit = p.ch > 0, r = petit ? 60 : 120, cx = 500, cy = petit ? 228 : 280, x = cx + s * r, th = petit ? (s * 600 * 0.5 * p.ac * (0.05 * p.ch) ** 2) / r : angle(p);
        const Y = (h) => (petit ? 348 : p.monte ? 555 : 440) + s * r * h, y = Y(th);
        if (t.kp !== cy) { t.kp = cy; t.pot.textContent = ""; potence(t.pot, cx, cy, petit ? 136 : 140); }
        t.d1.g.style.display = petit ? "none" : ""; t.d2.g.style.display = petit ? "" : "none"; (petit ? t.d2 : t.d1).set(cx, cy, th);
        t.pq.style.display = p.pq ? "" : "none"; t.pq.setAttribute("transform", `translate(${cx} ${cy}) rotate(${((th * 180) / PI).toFixed(2)})`);
        const haut = y - 31, se = ou(p.se), m = (cy + haut) / 2 - 6;
        t.fil.setAttribute("d", se > 0.01 ? `M${x} ${cy}V${(m - 14 * se).toFixed(1)}M${x} ${(m + 14 * se).toFixed(1)}V${haut.toFixed(1)}` : `M${x} ${cy}V${haut.toFixed(1)}`);
        t.b.set(x, y); setFx(t.lb, p.lb); t.lb.setAttribute("text-anchor", s > 0 ? "start" : "end"); setT(t.lb, x + s * 62, y + 10);
        const li = p.li > 0.01 && Math.abs(th) > 0.02; setL(t.lf, x, haut - Math.abs(th) * r, x, haut); t.lf.style.opacity = li ? 1 : 0;
        t.arc.setAttribute("d", li ? cercle(cx, cy, r, -PI / 2, -PI / 2 + th) : "");
        t.chr.forEach((c, k) => { const v = petit && k <= p.ch; c.style.opacity = v ? 1 : 0; if (v) setC(c, x + s * 76, 348 + 600 * 0.5 * p.ac * (0.05 * k) ** 2); });
        const LP = 118 * p.eP, f = (h, l, k, x0, y0, dy, dx, a) => { h.set(x0, y0, x0, y0 + dy * ou(k), 18); setT(l, x0 + dx, y0 + dy * ou(k) + (dy > 0 ? 2 : 22)); l.setAttribute("text-anchor", a); op(l, k > 0.97 ? 1 : 0); };
        const dd = s > 0 ? "start" : "end", gg = s > 0 ? "end" : "start";
        f(t.P, t.lP, p.P, x, y, LP, s * 22, dd);
        f(t.T, t.lT, p.T, x, haut, -LP * p.kT, s * 22, dd); f(t.Ta, t.lTa, p.Ta, x, haut, -LP * p.kT, s * 22, dd);
        f(t.Tp, t.lTp, p.Tp, x, cy, LP * p.kT, s * 22, dd); f(t.Tpa, t.lTpa, p.Tpa, x, cy, LP * p.kT, s * 22, dd);
        f(t.Po, t.lPo, p.Po, cx, cy, 45, -20, "end"); f(t.Ro, t.lRo, p.Ro, cx, cy, -45 - LP * p.kT, -20, "end");
        setT(t.lTp, x + s * 22, cy + 32); setT(t.lTpa, x + s * 22, cy + 32);
        t.br.set(cx, cy, cx + s * (r - 2) * ou(p.br), cy); setT(t.lbr, cx + (s * r) / 2, cy - 16); op(t.lbr, p.br > 0.97 ? 1 : 0);
        const ms = p.monte ? -s : s; t.mo.set(cx, cy, 154, ms > 0 ? -2.75 : -0.39, ms > 0 ? -2.09 : -1.05); op(t.mo.g, p.mo); setFx(t.lmo, p.lmo); setT(t.lmo, cx - ms * 236, cy - 116); op(t.lmo, p.mo);
        t.fr.set(cx, cy, 172, s < 0 ? 0.3 : 2.84, s < 0 ? 1.2 : 1.94); op(t.fr.g, p.fr); setFx(t.lfr, p.lfr); setT(t.lfr, cx - s * 236, cy + 128); op(t.lfr, p.fr);
        op(t.mq, p.mq); if (p.mq) { setL(t.q0, cx, cy, cx, cy - r); setT(t.lq0, cx + 26, cy - r + 34); const b = -PI / 2 + th; setT(t.lq, cx + (r + 28) * Math.cos(b), cy + (r + 28) * Math.sin(b) + 8); setT(t.lth, cx + 52 * Math.cos(-PI / 2 + th / 2), cy + 52 * Math.sin(-PI / 2 + th / 2) + 8); }
        op(t.ax, p.ax); if (p.ax) { const X = x + s * (p.lb ? 190 : 150), a = p.monte ? 1 : 0; t.z.set(X, a ? 640 : 440, X, a ? 440 : 640, 16); setT(t.lz, X - 14, a ? 462 : 636); const q = ms; t.pl.set(cx, cy, 154, q > 0 ? -1.04 : -2.1, q > 0 ? -0.5 : -2.64); setT(t.lpl, cx + q * 158, cy - 116); }
      },
    },

    treuil: {
      build(g, t) {
        const al = PI / 4, u = (t.u = [Math.cos(al), -Math.sin(al)]), n = (t.n = [-Math.sin(al), -Math.cos(al)]), B = (t.B = [120, 640]), r = (t.r = 72), H = 36;
        const P = (t.pt = (s, h) => [B[0] + u[0] * s + n[0] * h, B[1] + u[1] * s + n[1] * h]), fin = P(560, 0);
        L(g, "k-dim", 2.5, B[0], B[1], 760, B[1], { "stroke-dasharray": "9 8" }); L(g, "k-ink", 5, B[0], B[1], fin[0], fin[1]);
        E("path", { d: cercle(B[0], B[1], 96, 0, -al), class: "k-ink nofill", "stroke-width": 3 }, g); lab(g, B[0] + 62, B[1] - 14, "*α*", "nw-g s-ink", "middle");
        const C = (t.C = P(690, H - r)); E("path", { d: `M${C[0]} ${C[1]}V${C[1] + 130}M${C[0] - 50} ${C[1] + 130}H${C[0] + 50}`, class: "k-ink nofill", "stroke-width": 4 }, g);
        t.d = disque(g, r); t.c = L(g, "k-ink", 5, 0, 0, 0, 0); t.b = bloc(g, 104, 72); t.lb = lab(g, 0, 0, "(C)", "nw-g s-ink", "end");
        t.mo = courbee(g, "ink", 6); t.mo.set(C[0], C[1], r + 30, -0.8, 0.6); t.lmo = lab(g, C[0] + r + 48, C[1] - 40, "", "nw-g s-ink", "start"); lab(g, C[0] + 62, C[1] + 106, "cylindre", "nw-l s-ink", "start");
        t.x = E("g", {}, g); const a = fleche(t.x, "ink", 3), p1 = P(50, 34), p2 = P(180, 34); a.set(p1[0], p1[1], p2[0], p2[1], 16); lab(t.x, p2[0] - 20, p2[1] + 2, "*x*", "nw-g s-ink", "middle");
        t.P = fleche(g, "ink", 7); t.T = fleche(g, "ink", 7); t.N = fleche(g, "ink", 7); t.lP = lab(g, 0, 0, "*P⃗*", "nw-g s-ink", "start"); t.lT = lab(g, 0, 0, "*T⃗*", "nw-g s-ink", "end"); t.lN = lab(g, 0, 0, "*R⃗*_{N}", "nw-g s-ink", "end");
      },
      render(p, t) {
        const th = angle(p), s = 262 + t.r * th, G0 = t.pt(s, 36), c1 = t.pt(s + 52, 36), c2 = t.pt(690, 36);
        t.d.set(t.C[0], t.C[1], th); t.b.set(G0[0], G0[1], -45); setL(t.c, c1[0], c1[1], c2[0], c2[1]);
        setT(t.lb, G0[0] - 70, G0[1] + 6); op(t.lb, 1 - ou(p.P)); op(t.mo.g, p.mo); op(t.lmo, p.mo); setFx(t.lmo, p.lmo); op(t.x, p.x);
        const f = (h, l, k, d, len, dx, dy) => { const o = d === t.u ? c1 : G0, q = [o[0] + d[0] * len * ou(k), o[1] + d[1] * len * ou(k)]; h.set(o[0], o[1], q[0], q[1], 18); setT(l, q[0] + dx, q[1] + dy); op(l, k > 0.97 ? 1 : 0); };
        f(t.P, t.lP, p.P, [0, 1], 150, 18, 0); f(t.T, t.lT, p.T, t.u, 166, -22, 0); f(t.N, t.lN, p.RN, t.n, 106, -14, 8);
      },
    },
  };

  return {
    p: { dec: "charge", av: 0, tps: "0", tc: 0, w0: 0, a2: 0, J: 0, m2: 0, v: 0, at: 0, an: 0, ar: 0, mo: 0, lmo: "", fr: 0, lfr: "", F: 0, lF: "", cote: 1, monte: 0, P: 0, T: 0, Ta: 0, Tp: 0, Tpa: 0, eP: 1, kT: 0.6, Po: 0, Ro: 0, br: 0, se: 0, li: 0, pq: 0, mq: 0, ch: 0, ac: 5, ax: 0, lb: "", RN: 0, x: 0 },
    build(g, s) { s.po = {}; Object.keys(DEC).forEach((k) => { const t = (s.po[k] = { gr: E("g", {}, g) }); DEC[k].build(t.gr, t); }); },
    render(s) { Object.keys(DEC).forEach((k) => { s.po[k].gr.style.display = k === s.p.dec ? "" : "none"; }); DEC[s.p.dec].render(s.p, s.po[s.p.dec]); },
  };
}

export function scenesA(ctx, O, D) {
  const { E, scene } = ctx;
  const J = jeuPoulie(ctx, O, D);
  scene("mobile", {
    p: { tit: "", sub: "", ...J.p },
    build(g) { this.ti = O.titre(g, "", ""); J.build(E("g", {}, g), this); },
    render() { J.render(this); this.ti.set(this.p.tit, this.p.sub); },
  });
}
