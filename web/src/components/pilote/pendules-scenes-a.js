/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les pendules », première partie : la scène `mobile` avec son jeu `pendule`.
 *
 * `jeuPendule(ctx, O, D)` se copie d'un bloc dans une autre leçon (`energie-pendules`). Tout est fonction de ses paramètres :
 *
 *   dec     "rang"     des pendules côte à côte, pendus à la même poutre ; cfg : "enigme" (la barre et trois fils), "masses" (deux billes),
 *                      "angles" (la même barre lâchée de 0,20 et de 1 rad, sans approximation), "retour" (barre et bille, puis le fil) ;
 *                      ac : l'accent sur le pendule qui bat avec la barre (0 → 1) ; rv : le fil du retour (0 → 1)
 *           "torsion"  une barre pendue par son centre à un fil : la barre tourne à plat, vue de trois quarts
 *                      cp le couple de rappel (0 → 1) ; ml des masselottes ; f2 un second fil dessous ; gx la courbe θ(t) dessous
 *           "pesant"   un solide pendu à un axe ; forme "barre" | "disque" | "fil" ; P R les flèches, br le bras de levier, dd la cote d,
 *                      ab les lettres A et B du sujet ; gx la courbe θ(t) à droite… le dessin se place seul
 *           "regle"    un pendule simple à l'échelle : L (m), m (kg)
 *           "arc"      l'arc θ et la hauteur sin θ, sur un cercle de rayon 1 ; X l'angle dessiné
 *           "compose"  un ressort vertical, un fil sur une poulie, une charge ; lourd 0 | 1 ; P T1 T2 les flèches
 *           "spirale"  une tige et une masse au-dessus de l'axe, un ressort spiral ; cp le couple du ressort, P celui du poids
 *   av, tps l'avancement : `tps` est une liste de dates « 0;1;2 » (s), une animation par date ; `duree` défait l'adoucissement
 *           du lecteur commun, pour que l'oscillation avance à un rythme régulier.
 *   X T phi amplitude (rad ; cm pour "compose"), période (s), phase        chrono  l'horloge
 */
import { fr, pos, posExacte, BAR, BAR_T, BAR_L, FILS, simple, PETIT, GRAND, RET } from "./pendules-outils";

export function jeuPendule(ctx, O, D) {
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
  const op = (e, v) => { e.style.opacity = ou(v); };
  const f1 = (x) => x.toFixed(1);

  /** un plafond (ou un sol, s = −1) hachuré */
  const plafond = (g, cx, y, w, s = 1) => {
    const n = Math.round((2 * w) / 26);
    E("path", { d: `M${cx - w} ${y}H${cx + w}` + Array.from({ length: n }, (_, i) => `M${f1(cx - w + 6 + (i * 2 * w) / n)} ${y}l12 ${-13 * s}`).join(""), class: "k-ink nofill", "stroke-width": 3 }, g);
  };
  /** une flèche courbe : k aplatit le cercle (vue de trois quarts) ; angles en radians, dans le sens trigonométrique de l'écran */
  function courbee(parent, cls, w) {
    const g = E("g", {}, parent), ln = E("path", { class: `k-${cls} nofill`, "stroke-width": w, "stroke-linecap": "round" }, g), hd = E("path", { class: `s-${cls}` }, g);
    return { g, set(cx, cy, R, a, b, k = 1) {
      const P = (t) => [cx + R * Math.cos(t), cy - k * R * Math.sin(t)], n = 24; let d = "";
      for (let i = 0; i <= n; i++) { const q = P(a + ((b - a) * i) / n); d += `${i ? "L" : "M"}${f1(q[0])} ${f1(q[1])}`; }
      ln.setAttribute("d", d);
      const s = Math.sign(b - a) || 1, q = P(b), u = [-Math.sin(b) * s, -k * Math.cos(b) * s], l = Math.hypot(u[0], u[1]) || 1, x = u[0] / l, y = u[1] / l;
      hd.setAttribute("d", `M${f1(q[0] + x * 20)} ${f1(q[1] + y * 20)}L${f1(q[0] - y * 10)} ${f1(q[1] + x * 10)}L${f1(q[0] + y * 10)} ${f1(q[1] - x * 10)}Z`);
    } };
  }
  const arcD = (cx, cy, R, a, b, k = 1) => { let d = ""; for (let i = 0; i <= 24; i++) { const t = a + ((b - a) * i) / 24; d += `${i ? "L" : "M"}${f1(cx + R * Math.cos(t))} ${f1(cy - k * R * Math.sin(t))}`; } return d; };

  /** la barre, dessinée verticale sous son axe : on la tourne d'un coup ; l en unités de scène */
  function barre(parent, l, w = 20) {
    const g = E("g", {}, parent);
    E("rect", { x: -w / 2, y: -w / 2, width: w, height: l + w / 2, rx: 5, class: "cell k-ink", "stroke-width": 3.5 }, g);
    return g;
  }
  const tourner = (g, x, y, th) => g.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${((-th * 180) / PI).toFixed(2)})`);

  /** un cadre de courbe θ(t) : quadrillage, axes, nombres, tracé au fil du temps, point courant */
  const GX0 = 130, GX1 = 880;
  function cadre(g) {
    const c = { g: E("g", {}, g) };
    c.gr = E("path", { class: "k-dim nofill", "stroke-width": 1.2, opacity: 0.4 }, c.g);
    c.ax = E("path", { class: "k-ink nofill", "stroke-width": 2.5 }, c.g);
    c.tx = E("g", {}, c.g); c.nom = lab(c.g, GX0 + 12, 0, "*θ* (rad)", "nw-l s-ink", "start"); c.t = lab(c.g, GX1 + 22, 0, "*t* (s)", "nw-s s-c", "start");
    c.tr = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, c.g); c.pt = E("circle", { r: 9, class: "s-a" }, c.g);
    return c;
  }
  function poserCadre(c, p, y0, y1, fn, t) {
    const ym = 0.6, X = (u) => GX0 + ((GX1 - GX0) * u) / p.tmax, yc = (y0 + y1) / 2, Y = (v) => yc - ((y1 - y0) / 2) * (v / ym);
    if (c.cle !== `${p.tmax}|${y0}|${y1}`) {
      c.cle = `${p.tmax}|${y0}|${y1}`; let d = "";
      for (let u = 0.5; u <= p.tmax + 1e-6; u += 0.5) d += `M${f1(X(u))} ${y0}V${y1}`;
      for (let v = -0.5; v <= 0.51; v += 0.25) if (Math.abs(v) > 1e-6) d += `M${GX0} ${f1(Y(v))}H${GX1}`;
      c.gr.setAttribute("d", d); c.ax.setAttribute("d", `M${GX0} ${y0 - 14}V${y1}M${GX0} ${yc}H${GX1 + 12}`); c.tx.textContent = "";
      for (let u = 1; u <= p.tmax - 0.01; u += 1) lab(c.tx, X(u), y1 + 32, fr(u, 0), "nw-s s-c", "middle");
      for (const v of [0.5, 0, -0.5]) lab(c.tx, GX0 - 12, Y(v) + 9, v ? fr(v, 1) : "0", "nw-s s-c", "end");
      setT(c.nom, GX0 + 12, y0 - 6); setT(c.t, GX1 + 22, yc + 9);
    }
    const fin = clamp(t, 0, p.tmax), n = Math.max(2, Math.round((fin / p.tmax) * 260)); let s = "";
    for (let i = 0; i <= n; i++) { const u = (fin * i) / n; s += `${i ? "L" : "M"}${f1(X(u))} ${f1(Y(fn(u)))}`; }
    c.tr.setAttribute("d", s); setC(c.pt, X(fin), Y(fn(fin)));
  }

  /* les rangées de pendules : tout est à l'échelle, une unité de longueur par mètre et par décor */
  const cm = (l) => `${fr(100 * l, 0)} cm`;
  const RANG = {
    enigme: { e: 660, y: 150, k: [{ x: 190, l: BAR.l, X: 0.3, T: BAR_T, n: "la barre", b: 1 }, ...FILS.map((l, i) => ({ x: [400, 620, 850][i], l, X: 0.3, T: simple(l), n: cm(l), ac: i === 1 }))] },
    masses: { e: 760, y: 150, k: [{ x: 300, l: 0.4, X: 0.3, T: simple(0.4), n: "100 g", r: 17 }, { x: 700, l: 0.4, X: 0.3, T: simple(0.4), n: "400 g", r: 27 }] },   // rayons dans le rapport ∛4
    angles: { e: 620, y: 150, k: [{ x: 220, l: BAR.l, X: PETIT, T: BAR_T, n: `lâchée de ${fr(PETIT, 2)} rad`, b: 1 }, { x: 640, l: BAR.l, X: GRAND, T: BAR_T, n: `lâchée de ${fr(GRAND, 0)} rad`, b: 1, ex: 1 }] },
    retour: { e: 660, y: 150, k: [{ x: 300, l: BAR.l, X: 0.3, T: RET.T, n: "la barre et sa bille", b: 1, bo: 1 }, { x: 700, l: RET.L, X: 0.3, T: RET.T, n: "un fil", rv: 1, ac: 1 }] },
  };

  const DEC = {
    rang: {
      build(g, t) {
        t.r = {};
        Object.entries(RANG).forEach(([nom, R]) => {
          const G = E("g", {}, g); t.r[nom] = { G, k: [] };
          plafond(G, 500, R.y, 430);
          R.k.forEach((q) => {
            const o = { q, G: E("g", {}, G) }, l = q.l * R.e;
            L(o.G, "k-dim", 2, q.x, R.y, q.x, R.y + 0.62 * R.e + 14, { "stroke-dasharray": "4 9" });
            o.m = E("g", {}, o.G);
            if (q.b) barre(o.m, l); else L(o.m, "k-ink", 3, 0, 0, 0, l);
            if (!q.b || q.bo) { E("circle", { cy: l, r: q.r || 20, class: "cell k-ink", "stroke-width": 3.5 }, o.m); E("circle", { cy: l, r: (q.r || 20) - 1, class: "s-dim", opacity: 0.35 }, o.m); if (q.ac) o.rond = E("circle", { cy: l, r: (q.r || 20) - 1, class: "s-a" }, o.m); }   /* le même gris pour toutes les billes ; l’accent se pose après la réponse */
            E("circle", { cx: q.x, cy: R.y, r: 7, class: "s-ink" }, o.G);
            const y = R.y + 0.62 * R.e + 62; o.n = lab(o.G, q.x, y, q.n, "nw-g s-ink", "middle"); if (q.ac) o.na = lab(o.G, q.x, y, q.n, "nw-g s-a", "middle");
            t.r[nom].k.push(o);
          });
        });
      },
      render(p, t) {
        const s = duree(p);
        Object.entries(t.r).forEach(([nom, R]) => {
          R.G.style.display = nom === p.cfg ? "" : "none"; if (nom !== p.cfg) return;
          R.k.forEach((o) => {
            const q = o.q; tourner(o.m, q.x, RANG[nom].y, (q.ex ? posExacte : pos)(q, s));
            if (q.rv) op(o.G, p.rv);
            if (o.rond) o.rond.style.opacity = ou(p.ac);
            if (o.na) { op(o.na, p.ac); o.n.style.opacity = 1 - ou(p.ac); }
          });
        });
      },
    },

    torsion: {
      build(g, t) {
        t.hautG = E("g", {}, g); plafond(t.hautG, 500, 0, 60);
        t.basG = E("g", {}, g); plafond(t.basG, 500, 0, 60, -1);
        t.eq = L(g, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "8 8" }); t.f2 = L(g, "k-ink", 3.5, 0, 0, 0, 0);
        t.b1 = E("path", { class: "k-ink nofill", "stroke-width": 20, "stroke-linecap": "round" }, g); t.b2 = E("path", { class: "pe-int nofill", "stroke-width": 13, "stroke-linecap": "round" }, g);
        t.ml = [0, 1].map(() => E("circle", { r: 24, class: "s-ink" }, g));
        t.fil = L(g, "k-ink", 3.5, 0, 0, 0, 0); t.ct = E("circle", { r: 8, class: "s-ink" }, g);
        t.arc = E("path", { class: "k-ink nofill", "stroke-width": 3.5 }, g); t.lth = lab(g, 0, 0, "*θ*", "nw-g s-ink", "middle");
        t.lf = lab(g, 0, 0, "fil", "nw-l s-ink", "start"); t.lz = lab(g, 0, 0, "*z*", "nw-g s-ink", "start"); t.lz2 = lab(g, 0, 0, "*ℓ* − *z*", "nw-g s-ink", "start");
        t.pl = courbee(g, "ink", 3); t.lp = lab(g, 0, 0, "+", "nw-g s-ink", "middle");
        t.cp = courbee(g, "a", 7); t.lc = lab(g, 0, 0, "le fil ramène", "nw-g s-a", "middle");
        t.c = cadre(g); t.ch = lab(g, 930, 150, "", "nw-g s-ink", "end");
      },
      render(p, t) {
        const s = duree(p), th = pos(p, s), c = p.gx > 0.5, cx = 500, y0 = c ? 122 : 140, cy = c ? 216 : p.f2 ? 330 : 400, R = c ? 215 : 300, k = 0.36, yb = 600;
        t.hautG.setAttribute("transform", `translate(0 ${y0})`); setL(t.fil, cx, y0, cx, cy); setC(t.ct, cx, cy);
        t.basG.style.display = t.f2.style.display = p.f2 ? "" : "none"; t.basG.setAttribute("transform", `translate(0 ${yb})`); setL(t.f2, cx, cy, cx, yb);
        op(t.lz, p.f2); op(t.lz2, p.f2); op(t.lf, p.f2 || c ? 0 : 1); setT(t.lf, cx + 18, (y0 + cy) / 2 - 10); setT(t.lz, cx + 20, (y0 + cy) / 2 - 20); setT(t.lz2, cx + 20, 530);
        setL(t.eq, cx - R - 30, cy, cx + R + 30, cy);
        const B = [cx + R * Math.cos(th), cy - k * R * Math.sin(th)], A = [2 * cx - B[0], 2 * cy - B[1]], d = `M${f1(A[0])} ${f1(A[1])}L${f1(B[0])} ${f1(B[1])}`;
        t.b1.setAttribute("d", d); t.b2.setAttribute("d", d); t.ml.forEach((m, i) => { m.style.display = p.ml ? "" : "none"; const q = i ? A : B; setC(m, q[0], q[1]); });
        const vis = Math.abs(th) > 0.12 && !c; t.arc.setAttribute("d", vis ? arcD(cx, cy, R * 0.62, 0, th, k) : "");
        setT(t.lth, cx + R * 0.62 * Math.cos(th / 2) + 24, cy - k * R * 0.62 * Math.sin(th / 2) + (th > 0 ? 6 : 14)); op(t.lth, vis && Math.abs(th) > 0.3 ? 1 : 0);
        const pl = !c && p.cp < 0.01 ? 1 : 0; t.pl.set(cx, cy, R + 74, -0.1, 0.62, k); op(t.pl.g, pl); setT(t.lp, cx + (R + 74) * 0.82 + 50, cy - k * (R + 74) * 0.58 - 20); op(t.lp, pl);
        const a0 = th + 0.02, a1 = th - 0.75 * ou(p.cp) - 0.02; t.cp.set(cx, cy, R + 62, a0, a1, k); op(t.cp.g, p.cp); setT(t.lc, cx + 215, cy + 118); op(t.lc, p.cp > 0.9 ? 1 : 0);
        t.c.g.style.display = c ? "" : "none"; if (c) poserCadre(t.c, p, 350, 655, (u) => pos(p, u), s);
        setFx(t.ch, `*t* = ${fr(s, 1)} s`); op(t.ch, p.chrono);
      },
    },

    pesant: {
      build(g, t) {
        t.racine = g;
        t.plaf = E("g", {}, g); plafond(t.plaf, 430, 150, 62); L(t.plaf, "k-ink", 3, 430, 150, 430, 190);
        t.v = L(g, "k-dim", 2.5, 430, 190, 430, 672, { "stroke-dasharray": "8 8" });
        t.lig = L(g, "k-dim", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "5 8" });
        t.barre = barre(g, 430); t.disque = E("g", {}, g); L(t.disque, "k-ink", 8, 0, 0, 0, 330); E("circle", { cy: 372, r: 44, class: "cell k-ink", "stroke-width": 4 }, t.disque);
        t.fil = E("g", {}, g); L(t.fil, "k-ink", 3.5, 0, 0, 0, 330); E("circle", { cy: 330, r: 20, class: "s-ink" }, t.fil);
        t.arc = E("path", { class: "k-ink nofill", "stroke-width": 3.5 }, g); t.lth = lab(g, 0, 0, "*θ*", "nw-g s-ink", "middle");
        t.G = E("circle", { r: 8, class: "s-ink" }, g); t.lG = lab(g, 0, 0, "G", "nw-g s-ink", "middle"); t.ld = lab(g, 0, 0, "*d*", "nw-g s-ink", "middle"); t.lL = lab(g, 0, 0, "", "nw-g s-ink", "middle");
        E("circle", { cx: 430, cy: 190, r: 9, class: "s-ink" }, g); t.lO = lab(g, 404, 200, "", "nw-g s-ink", "end"); t.lB = lab(g, 0, 0, "B", "nw-g s-ink", "start");
        t.P = fleche(g, "ink", 7); t.lP = lab(g, 0, 0, "*P⃗*", "nw-g s-ink", "start"); t.R = fleche(g, "ink", 7); t.lR = lab(g, 0, 0, "*R⃗*", "nw-g s-ink", "end");
        t.br = L(g, "k-a", 7, 0, 0, 0, 0); t.lbr = lab(g, 0, 0, "*d*·sin *θ*", "nw-g s-a", "start"); t.ang = E("path", { class: "k-a nofill", "stroke-width": 3 }, g);
        t.pl = courbee(g, "ink", 3); t.lp = lab(g, 0, 0, "+", "nw-g s-ink", "middle"); t.pl.set(430, 190, 470, -PI / 2 + 0.62, -PI / 2 + 0.92); setT(t.lp, 430 + 470 * Math.sin(1.0) + 22, 190 + 470 * Math.cos(1.0) + 14);
      },
      render(p, t) {
        const th = pos(p, duree(p)), ox = 430, oy = 190, s = Math.sin(th), c = Math.cos(th), f = p.forme, dG = f === "barre" ? 215 : f === "disque" ? 305 : 330, Q = (r) => [ox + r * s, oy + r * c], g = Q(dG);
        t.racine.setAttribute("transform", `translate(0 ${f === "fil" ? 0 : 46})`); // la barre descend un peu : R⃗ tient sous le titre
        for (const [n, e] of [["barre", t.barre], ["disque", t.disque], ["fil", t.fil]]) { e.style.display = n === f ? "" : "none"; if (n === f) tourner(e, ox, oy, th); }
        const vis = Math.abs(th) > 0.1; t.arc.setAttribute("d", vis ? arcD(ox, oy, 118, -PI / 2, -PI / 2 + th) : ""); setT(t.lth, ox + 148 * Math.sin(th / 2), oy + 148 * Math.cos(th / 2) + 8); op(t.lth, Math.abs(th) > 0.25 ? 1 : 0);
        const bille = f === "fil"; t.G.style.display = bille ? "none" : ""; setC(t.G, g[0], g[1]); setT(t.lG, g[0] + 34 * c, g[1] - 34 * s + 8); op(t.lG, bille ? 0 : 1);
        const m = Q(f === "barre" ? 120 : 215); setT(t.ld, m[0] + 34 * c, m[1] - 34 * s + 4); op(t.ld, p.dd); setFx(t.lL, p.lL); const m2 = Q(f === "barre" ? 330 : 250); setT(t.lL, m2[0] + 36 * c, m2[1] - 36 * s + 8);
        setFx(t.lO, p.ab ? "A" : "(Δ)"); const b = Q(430); setT(t.lB, b[0] + 20, b[1] + 6); op(t.lB, p.ab);
        const lP = 150; t.P.set(g[0], g[1], g[0], g[1] + lP * ou(p.P), 18); op(t.P.g, p.P); { const k = f === "barre" && Math.abs(th) < 0.45; setT(t.lP, g[0] + (k ? -22 : 20), g[1] + lP - 2); t.lP.setAttribute("text-anchor", k ? "middle" : "start"); } op(t.lP, p.P > 0.9 ? 1 : 0);
        // la réaction pour une barre lâchée sans vitesse, à l’échelle de P⃗
        { const s = Math.sin(p.X), rx = -112 * s * Math.cos(p.X), ry = -150 * (1 - 0.75 * s * s); t.R.set(ox, oy, ox + rx * ou(p.R), oy + ry * ou(p.R), 18); setT(t.lR, ox + rx - 26, oy + ry + 40); } op(t.R.g, p.R); op(t.lR, p.R > 0.9 ? 1 : 0); t.plaf.style.opacity = 1 - 0.75 * ou(p.R);
        setL(t.lig, g[0], oy - 20, g[0], g[1]); op(t.lig, p.br); setL(t.br, ox, oy, ox + (g[0] - ox) * ou(p.br), oy); op(t.br, p.br); setT(t.lbr, g[0] + 18, oy + 10); op(t.lbr, p.br > 0.9 ? 1 : 0);
        t.ang.setAttribute("d", p.br > 0.9 ? `M${f1(g[0] - 18)} ${oy}v18h18` : "");
        const pl = p.pl; op(t.pl.g, pl); op(t.lp, pl);
      },
    },

    regle: {
      build(g, t) {
        plafond(g, 400, 130, 90); L(g, "k-dim", 2.5, 400, 130, 400, 690, { "stroke-dasharray": "4 9" });
        t.f = L(g, "k-ink", 3.5, 0, 0, 0, 0); t.b = E("circle", { r: 20, class: "s-a" }, g); E("circle", { cx: 400, cy: 130, r: 7, class: "s-ink" }, g);
        t.ch = lab(g, 760, 150, "", "nw-g s-ink", "end"); t.l = lab(g, 760, 200, "", "nw-g s-ink", "end");
      },
      render(p, t) {
        const s = duree(p), th = pos(p, s), l = 520 * p.L, x = 400 + l * Math.sin(th), y = 130 + l * Math.cos(th);
        setL(t.f, 400, 130, x, y); setC(t.b, x, y); t.b.setAttribute("r", f1(20 * Math.cbrt(p.m / 0.1)));
        setFx(t.ch, `*t* = ${fr(s, 1)} s`); setFx(t.l, `*L* = ${fr(p.L, 2)} m`);
      },
    },

    arc: {
      build(g, t) {
        t.o = [120, 640]; t.r = 470; const [x, y] = t.o;
        E("path", { d: arcD(x, y, t.r, 0, 1.25), class: "k-dim nofill", "stroke-width": 2, "stroke-dasharray": "6 9" }, g); L(g, "k-ink", 3, x, y, x + t.r + 40, y);
        t.ray = L(g, "k-ink", 3, 0, 0, 0, 0); t.ang = E("path", { class: "k-ink nofill", "stroke-width": 3 }, g); t.h = L(g, "k-a", 8, 0, 0, 0, 0); t.a = E("path", { class: "k-ink nofill", "stroke-width": 8 }, g);
        t.la = lab(g, 0, 0, "arc *θ*", "nw-g s-ink", "start"); t.lh = lab(g, 0, 0, "sin *θ*", "nw-g s-a", "end"); lab(g, x + t.r / 2 - 40, y + 42, "rayon 1", "nw-l s-ink", "middle");
        t.n = [0, 1, 2].map((i) => lab(g, 650, 180 + i * 50, "", i === 1 ? "nw-g s-a" : "nw-g s-ink", "start"));
      },
      render(p, t) {
        const th = Math.max(0.02, p.X), [x, y] = t.o, r = t.r, q = [x + r * Math.cos(th), y - r * Math.sin(th)];
        setL(t.ray, x, y, q[0], q[1]); t.ang.setAttribute("d", arcD(x, y, 80, 0, th)); t.a.setAttribute("d", arcD(x, y, r, 0, th)); setL(t.h, q[0], q[1], q[0], y);
        setT(t.la, x + (r + 22) * Math.cos(th / 2), y - (r + 22) * Math.sin(th / 2) + 8); setT(t.lh, q[0] - 16, (q[1] + y) / 2 + 14);
        const fixe = Math.abs(100 * th - Math.round(100 * th)) < 1e-6; setFx(t.n[0], `*θ* = ${fr(th, fixe ? 2 : 3)} rad`); setFx(t.n[1], `sin *θ* = ${fr(Math.sin(th), fixe && th >= 0.3 ? 2 : 3)}`); const e = 100 * (th / Math.sin(th) - 1); setFx(t.n[2], `écart : ${fr(e, e < 2 ? 1 : 0)} %`);
      },
    },

    compose: {
      build(g, t) {
        const cx = (t.cx = 480), cy = (t.cy = 230), r = (t.r = 92);
        plafond(g, cx, 118, 60); L(g, "k-ink", 4, cx, 118, cx, cy); plafond(g, cx - r, 668, 60, -1);
        t.d = E("g", {}, g); E("circle", { r, class: "cell k-ink", "stroke-width": 4 }, t.d); t.pl = E("circle", { r: r - 2, class: "s-dim", opacity: 0.45 }, t.d); E("path", { d: `M0 0V${-r}`, class: "k-ink", "stroke-width": 3.5 }, t.d); E("circle", { cy: -r, r: 7, class: "s-ink" }, t.d); E("circle", { r: 7, class: "s-ink" }, t.d);
        t.fg = L(g, "k-ink", 3.5, 0, 0, 0, 0); t.fd = L(g, "k-ink", 3.5, 0, 0, 0, 0); t.sp = E("path", { class: "k-ink nofill", "stroke-width": 3.5, "stroke-linejoin": "round" }, g);
        t.b = E("g", {}, g); E("rect", { x: -48, y: -34, width: 96, height: 68, rx: 4, class: "cell k-ink", "stroke-width": 3.5 }, t.b); E("circle", { r: 5, class: "s-ink" }, t.b);
        t.eq = L(g, "k-dim", 2.5, cx + r - 80, 470, cx + r + 190, 470, { "stroke-dasharray": "8 8" }); t.leq = lab(g, cx + r + 200, 479, "équilibre", "nw-l s-ink", "start");
        t.z = fleche(g, "ink", 3); t.lz = lab(g, cx + r + 118, 512, "*z*", "nw-g s-ink", "start");
        t.f = ["T1", "T2", "T2b", "P"].map((k) => ({ k, h: fleche(g, "ink", 7), l: lab(g, 0, 0, k === "P" ? "*P⃗*" : k === "T1" ? "*T*_{1}" : "*T*_{2}", "nw-g s-ink", k === "T1" ? "end" : "start") }));
        lab(g, cx - r - 60, 560, "ressort", "nw-l s-ink", "end"); t.lj = lab(g, cx + r + 26, 200, "", "nw-g s-ink", "start");
      },
      render(p, t) {
        const { cx, cy, r } = t, z = 14 * pos(p, duree(p)), xg = cx - r, xd = cx + r, ys = 430 - z, yb = 470 + z;
        t.d.setAttribute("transform", `translate(${cx} ${cy}) rotate(${((z / r) * (180 / PI)).toFixed(2)})`); t.pl.style.display = p.lourd ? "" : "none"; setFx(t.lj, p.lourd ? "poulie lourde" : "poulie légère"); op(t.lj, p.T2 > 0.01 ? 0 : 1);
        setL(t.fg, xg, cy, xg, ys); setL(t.fd, xd, cy, xd, yb - 34); t.b.setAttribute("transform", `translate(${xd} ${f1(yb)})`);
        const n = 9, y1 = 655, pas = (y1 - ys - 26) / n; let d = `M${xg} ${f1(ys)}v14`;
        for (let i = 0; i < n; i++) { const y = ys + 14 + i * pas; d += `C${xg + 34} ${f1(y - 2)} ${xg + 34} ${f1(y + pas * 0.75)} ${xg} ${f1(y + pas * 0.7)}S${xg - 34} ${f1(y + pas * 0.55)} ${xg} ${f1(y + pas)}`; }
        t.sp.setAttribute("d", `${d}V668`);
        const vz = p.P > 0.01 || p.T1 > 0.01; op(t.z.g, vz ? 1 : 0); op(t.lz, vz ? 1 : 0); t.z.set(cx + r + 100, 470, cx + r + 100, yb, 14);
        // la charge est sous l’équilibre : elle remonte, donc T₁ > T₂ > P (écarts agrandis pour l’œil, ordre exact)
        const V = { T1: [xg, cy, 140, p.T1], T2: [xd, cy, 118, p.T2], T2b: [xd, yb - 34, -118, p.T2], P: [xd, yb, 96, p.P] };
        t.f.forEach(({ k, h, l }) => { const [x, y, lg, o] = V[k]; h.set(x, y, x, y + lg * ou(o), 18); op(h.g, o); setT(l, x + (k === "T1" ? -20 : 20), y + lg * (k === "T2b" ? 0.75 : 0.9) + 6); op(l, o > 0.9 ? 1 : 0); });
      },
    },

    spirale: {
      build(g, t) {
        const cx = (t.cx = 480), cy = (t.cy = 560), l = (t.l = 350);
        E("path", { d: `M${cx} ${cy}V${cy + 74}M${cx - 60} ${cy + 74}H${cx + 60}`, class: "k-ink nofill", "stroke-width": 4 }, g); L(g, "k-dim", 2.5, cx, cy, cx, cy - l - 60, { "stroke-dasharray": "8 8" });
        t.sp = E("path", { class: "k-ink nofill", "stroke-width": 3 }, g); t.m = E("g", {}, g); L(t.m, "k-ink", 8, 0, 0, 0, -l); E("circle", { cy: -l, r: 26, class: "cell k-ink", "stroke-width": 4 }, t.m); E("circle", { cx, cy, r: 9, class: "s-ink" }, g);
        t.arc = E("path", { class: "k-ink nofill", "stroke-width": 3.5 }, g); t.lth = lab(g, 0, 0, "*θ*", "nw-g s-ink", "middle"); t.lL = lab(g, 0, 0, "*L*", "nw-g s-ink", "start"); t.lm = lab(g, 0, 0, "*m*", "nw-g s-ink", "start"); lab(g, cx - 92, cy + 34, "ressort spiral", "nw-l s-ink", "end");
        t.p = courbee(g, "ink", 6); t.lp = lab(g, 0, 0, "le poids écarte", "nw-g s-ink", "start"); t.c = courbee(g, "ink", 6); t.lc = lab(g, 0, 0, "le ressort ramène", "nw-g s-ink", "end");
      },
      render(p, t) {
        const { cx, cy, l } = t, th = pos(p, duree(p)); t.m.setAttribute("transform", `translate(${cx} ${cy}) rotate(${((th * 180) / PI).toFixed(2)})`);
        let d = ""; for (let i = 0; i <= 90; i++) { const a = (i / 90) * 6 * PI, r = 12 + (i / 90) * 46, b = a + th * (1 - i / 90); d += `${i ? "L" : "M"}${f1(cx + r * Math.sin(b))} ${f1(cy - r * Math.cos(b))}`; } t.sp.setAttribute("d", d);
        t.arc.setAttribute("d", Math.abs(th) > 0.05 ? arcD(cx, cy, 170, PI / 2, PI / 2 - th) : ""); setT(t.lth, cx + 200 * Math.sin(th / 2), cy - 200 * Math.cos(th / 2) + 6); op(t.lth, Math.abs(th) > 0.2 ? 1 : 0);
        const q = (r, a) => [cx + r * Math.sin(a), cy - r * Math.cos(a)], M = q(l, th), H = q(l * 0.62, th); setT(t.lL, H[0] + 24, H[1] + 12); setT(t.lm, M[0] + 40, M[1] + 14);
        t.p.set(cx, cy, l + 52, PI / 2 - th - 0.02, PI / 2 - th - 0.24); op(t.p.g, p.P); setT(t.lp, M[0] + 104, M[1] + 60); op(t.lp, p.P);
        t.c.set(cx, cy, l + 52, PI / 2 - th + 0.04, PI / 2 - th + 0.26); op(t.c.g, p.cp); setT(t.lc, cx - 40, cy - l - 30); op(t.lc, p.cp); if (p.P < 0.01 && p.cp < 0.01) return;
      },
    },
  };

  return {
    p: { dec: "rang", cfg: "enigme", av: 0, tps: "0", X: 0.5, T: 2, phi: 0, tau: 0, ac: 0, rv: 0, cp: 0, ml: 0, f2: 0, gx: 0, tmax: 4, chrono: 0, forme: "barre", P: 0, R: 0, br: 0, dd: 0, ab: 0, pl: 0, lL: "", lourd: 0, T1: 0, T2: 0, L: 1, m: 0.1 },
    build(g, s) { s.pe = {}; Object.keys(DEC).forEach((k) => { const t = (s.pe[k] = { gr: E("g", {}, g) }); DEC[k].build(t.gr, t); }); },
    render(s) { Object.keys(DEC).forEach((k) => { s.pe[k].gr.style.display = k === s.p.dec ? "" : "none"; }); DEC[s.p.dec].render(s.p, s.pe[s.p.dec]); },
  };
}

export function scenesA(ctx, O, D) {
  const { E, scene } = ctx;
  const J = jeuPendule(ctx, O, D);
  scene("mobile", {
    p: { tit: "", sub: "", ...J.p },
    build(g) { this.ti = O.titre(g, "", ""); J.build(E("g", {}, g), this); },
    render() { J.render(this); this.ti.set(this.p.tit, this.p.sub); },
  });
}
