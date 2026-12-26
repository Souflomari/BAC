/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Satellites et planètes », première partie : la scène `mobile`, copiée de celle de « La particule chargée »
 * (aiguillage, titre, sous-titre), avec UN jeu nouveau, `orbite` : un astre, une orbite, un satellite.
 *
 * Toutes les positions sont calculées (satellites-outils.js : tir, équation de Kepler). Les échelles sont fausses et le
 * sous-titre le dit. L'accent (k-a, s-a) est réservé à la force et à ce que l'étape cherche. Rien de ce que la question
 * demande n'est dessiné avant la révélation. Vus de dessus du pôle Nord, la Terre et les satellites tournent dans le
 * sens inverse des aiguilles, comme sur la figure 1 du sujet PC 2025 N ; le canon, lui, tire vers la droite.
 *
 * Paramètres :
 *   decor   station · canon · virage · seconde · reperes · orbite · systemes · ellipse · aires · geo
 *   rv      la révélation d'un décor simple
 *   c2 c3 c4  canon : les tirs suivants, de 0 à 1
 *   A r1 nA nS  orbite : le rayon de l'astre et de l'orbite, à l'écran ; le nom de l'astre ; le nom du satellite
 *   th tr nt  l'angle de départ (degrés, depuis le haut), l'avancée (0 → 1), le nombre de tours
 *   ev f va fr   le vecteur e⃗ ; F⃗ ; v⃗ ; la base (u⃗ ; n⃗)        co cr nh  les cotes R et h ; la cote r ; le nom de h
 *   ast     le corps qui tourne est un astre (Jupiter, Io) : un disque, pas un satellite
 *   mo      le moteur allumé        s2 r2  un second satellite : « lourd », « outil » (même orbite), « haut », « orbite » (rayon r2)
 *   ge      geo : le second satellite        lect  une ligne de texte calculé, en bas
 */
import { SAV, CHUTE, V_RAS, H_ST, anomalie, rTir, fr } from "./satellites-outils";
import { outilsDessin } from "./mouvement-plan-dessin";

const D2R = Math.PI / 180;

export function scenesA(ctx, O) {
  const { E, show, scene, clamp } = ctx;
  const { setFx, titre, lab } = O;
  const { L, setL, setC, setT, fleche, ptsPath, ou } = outilsDessin(ctx);

  /* Le lecteur amortit toutes ses transitions : `lin` défait cet amorti, le mouvement redevient uniforme. */
  const inverse = (k) => (k < 0.5 ? Math.cbrt(k / 4) : 1 - Math.cbrt(2 * (1 - k)) / 2);
  const lin = (x) => inverse(clamp(x, 0, 1));
  const TIR = "9 9";
  const suite = (n) => Array.from({ length: n }, (_, i) => i / (n - 1));
  const chemin = (g, cls, w, dash) => E("path", { class: `${cls} nofill`, "stroke-width": w, "stroke-linecap": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
  const rondVide = (g, x, y, r, cls, w, dash) => E("circle", { cx: x, cy: y, r, class: `${cls} nofill`, "stroke-width": w, ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
  /** un point à la distance r de (cx, cy), angle t compté depuis le haut, dans le sens des aiguilles */
  const pol = (cx, cy, r, t) => [cx + r * Math.sin(t), cy - r * Math.cos(t)];

  /** une cote : double flèche fine et son nom */
  function cote(g, cls = "dim") {
    const s = E("g", {}, g), a = fleche(s, cls, 2.5), b = fleche(s, cls, 2.5), t = lab(s, 0, 0, "", cls === "a" ? "nw-g s-a" : "nw-l s-ink", "middle", 28);
    return { g: s, set(x1, y1, x2, y2, nom, tx, ty, anc = "middle") { a.set(x1, y1, x2, y2, 11); b.set(x2, y2, x1, y1, 11); t.setAttribute("text-anchor", anc); setT(t, tx, ty); setFx(t, nom); } };
  }
  /** un astre : un disque clair, son contour, son centre */
  function astre(g) {
    const s = E("g", {}, g), d = E("circle", { class: "cell" }, s), c = rondVide(s, 0, 0, 10, "k-ink", 4), o = E("circle", { r: 6, class: "s-ink" }, s);
    return { g: s, set(x, y, r) { setC(d, x, y); d.setAttribute("r", r.toFixed(1)); setC(c, x, y); c.setAttribute("r", r.toFixed(1)); setC(o, x, y); } };
  }
  /** un satellite : une boîte et ses deux panneaux */
  function satellite(g) {
    const s = E("g", {}, g);
    [-1, 1].forEach((k) => { E("rect", { x: k > 0 ? 13 : -41, y: -9, width: 28, height: 18, class: "cell" }, s); E("rect", { x: k > 0 ? 13 : -41, y: -9, width: 28, height: 18, class: "k-ink nofill", "stroke-width": 3 }, s); });
    E("rect", { x: -13, y: -13, width: 26, height: 26, class: "s-ink" }, s);
    return { g: s, set(x, y, t, k = 1) { s.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(t / D2R).toFixed(1)}) scale(${k})`); } };
  }
  /** la date de chaque angle d'un tir (loi des aires) : une table φ → t, lue à l'envers */
  const TABLES = {};
  function phiTir(f, fin, u) {
    const cle = `${f}|${fin.toFixed(4)}`, N = 240;
    const T = TABLES[cle] || (TABLES[cle] = (() => { const t = [0]; for (let i = 1; i <= N; i++) t.push(t[i - 1] + rTir(f, ((i - 0.5) * fin) / N) ** 2); return t; })());
    const c = clamp(u, 0, 1) * T[N]; let i = 1; while (i < N && T[i] < c) i++;
    return ((i - 1 + (c - T[i - 1]) / (T[i] - T[i - 1])) * fin) / N;
  }

  const DECORS = {
    /* l'énigme : la cabine, le stylo, la Terre en bas */
    station: {
      build(g, t) {
        const R = 1000, cy = 1500; void t;
        const sol = ptsPath(suite(60).map((u) => pol(500, cy, R, -0.5 + u)));
        chemin(g, "k-ink", 4).setAttribute("d", sol);
        lab(g, 500, 590, "Terre", "nw-l s-ink", "middle");
        [[190, 1], [690, 1]].forEach(([x]) => { E("rect", { x, y: 235, width: 120, height: 66, class: "cell" }, g); E("rect", { x, y: 235, width: 120, height: 66, class: "k-ink nofill", "stroke-width": 3 }, g); L(g, "k-ink", 3, x + 40, 235, x + 40, 301); L(g, "k-ink", 3, x + 80, 235, x + 80, 301); });
        E("rect", { x: 310, y: 160, width: 380, height: 216, rx: 34, class: "k-ink nofill", "stroke-width": 5 }, g);
        E("path", { d: "M452 262L528 214L538 230L462 278L444 282Z", class: "s-ink" }, g); lab(g, 556, 224, "stylo", "nw-l s-ink");
        const xh = 890, ys = cy - Math.sqrt(R * R - (xh - 500) ** 2); cote(g).set(xh, 268, xh, ys - 4, `${fr(H_ST / 1e3, 0)} km`, xh - 16, 440, "end");
        t.f1 = fleche(g, "a", 6); t.f2 = fleche(g, "a", 6); t.l1 = lab(g, 516, 356, "*g⃗*", "nw-g s-a"); t.l2 = lab(g, 386, 462, "*g⃗*", "nw-g s-a");
      },
      draw(p, t) { const h = 92 * ou(p.rv); t.f1.set(495, 262, 495, 262 + h, 16); t.f2.set(365, 380, 365, 380 + h, 16); show(t.l1, ou(p.rv * 2 - 1)); show(t.l2, ou(p.rv * 2 - 1)); },
    },

    /* Newton : un canon sur une très haute montagne */
    canon: {
      build(g, t) {
        const cx = 500, cy = 390, RA = 165, r0 = 225; Object.assign(t, { cx, cy, r0 });
        const a = astre(g); a.set(cx, cy, RA); lab(g, cx, cy + 60, "Terre", "nw-l s-ink", "middle");
        const [x1, y1] = pol(cx, cy, RA, -0.2), [x2, y2] = pol(cx, cy, RA, 0.2);
        E("path", { d: `M${x1} ${y1}L${cx - 9} ${cy - r0 + 10}L${cx + 9} ${cy - r0 + 10}L${x2} ${y2}Z`, class: "s-dim" }, g);
        E("rect", { x: cx - 30, y: cy - r0 - 9, width: 40, height: 18, rx: 4, class: "s-ink" }, g); lab(g, cx - 44, cy - r0 - 12, "canon", "nw-l s-ink", "end");
        t.tirs = [[0.6, "k-dim"], [0.8, "k-dim"], [0.9, "k-dim"], [1, "k-ink"]].map(([f, cls]) => {
          let fin = 2 * Math.PI; if (f < 1) fin = Math.acos((1 - f * f / (RA / r0)) / (1 - f * f));
          return { f, fin, tr: chemin(g, cls, f < 1 ? 4 : 5), b: E("circle", { r: 11, class: "s-ink" }, g) };
        });
      },
      draw(p, t) {
        [1, p.c2, p.c3, p.c4].forEach((u, i) => {
          const T = t.tirs[i], phi = phiTir(T.f, T.fin, lin(u)), o = u > 0 ? 1 : 0;
          T.tr.setAttribute("d", ptsPath(suite(90).map((k) => pol(t.cx, t.cy, t.r0 * rTir(T.f, k * phi), k * phi))));
          const [x, y] = pol(t.cx, t.cy, t.r0 * rTir(T.f, phi), phi); setC(T.b, x, y); T.tr.style.opacity = o; T.b.style.opacity = o;
        });
      },
    },

    /* le prérequis : une voiture dans un virage */
    virage: {
      build(g, t) {
        const cx = 500, cy = 590, R = 400; Object.assign(t, { cx, cy, R });
        [R - 36, R + 36].forEach((r) => chemin(g, "k-dim", 4).setAttribute("d", ptsPath(suite(40).map((u) => pol(cx, cy, r, -0.95 + 1.9 * u)))));
        L(g, "k-dim", 3, cx, cy, cx, cy - R + 14, { "stroke-dasharray": "5 8" });
        E("circle", { cx, cy, r: 6, class: "s-ink" }, g); lab(g, cx + 18, cy + 8, "centre du virage", "nw-l s-ink");
        lab(g, cx + 18, cy - 130, `${fr(SAV.r, 0)} m`, "nw-l s-ink");
        E("rect", { x: cx - 30, y: cy - R - 14, width: 60, height: 28, rx: 8, class: "s-ink" }, g);
        fleche(g, "ink", 5).set(cx + 34, cy - R, cx + 190, cy - R); lab(g, cx + 196, cy - R - 52, "*v⃗*", "nw-g s-ink", "middle", 32);
        t.a = fleche(g, "a", 6); t.al = lab(g, cx - 20, cy - R + 130, "*a⃗*", "nw-g s-a", "end", 32);
      },
      draw(p, t) { t.a.set(t.cx, t.cy - t.R + 14, t.cx, t.cy - t.R + 14 + 150 * p.rv); show(t.al, ou(p.rv * 2 - 1)); },
    },

    /* la première seconde : la ligne droite, la chute, le sol qui se dérobe */
    seconde: {
      build(g, t) {
        const X0 = 150, X1 = 800, y0 = 220, ys = 400, k = 150; Object.assign(t, { X0, X1, y0, k });
        const courbe = (y, u1 = 1) => ptsPath(suite(40).map((u) => [X0 + (X1 - X0) * u * u1, y + k * (u * u1) ** 2])); t.courbe = courbe;
        const sol = ptsPath(suite(40).map((u) => [40 + 860 * u, ys + k * ((40 + 860 * u - X0) / (X1 - X0)) ** 2]));
        chemin(g, "k-ink", 4).setAttribute("d", sol); lab(g, 190, 470, "sol", "nw-l s-ink");
        L(g, "k-dim", 3, X0, y0, X1 + 60, y0, { "stroke-dasharray": TIR }); lab(g, X1 + 60, y0 - 18, "sans la chute", "nw-l s-ink", "end");
        fleche(g, "ink", 5).set(X0, y0, X0 + 150, y0); lab(g, X0 + 110, y0 - 18, "*v⃗*", "nw-g s-ink", "middle", 32);
        t.tr = chemin(g, "k-ink", 5); t.b = E("circle", { r: 13, class: "s-ink" }, g);
        t.ap = E("g", {}, g); const n = `${fr(CHUTE, 1)} m`;
        cote(t.ap, "a").set(X1, y0 + 4, X1, y0 + k - 16, n, X1 + 18, y0 + 90, "start");
        L(t.ap, "k-dim", 3, X0, ys, X1 + 60, ys, { "stroke-dasharray": TIR }); cote(t.ap, "a").set(X1, ys + 4, X1, ys + k - 4, n, X1 + 18, ys + 90, "start");
        cote(t.ap).set(X0, 606, X1, 606, `${fr(V_RAS / 1e3, 1)} km`, (X0 + X1) / 2, 592);
      },
      draw(p, t) { const u = lin(p.rv); t.tr.setAttribute("d", t.courbe(t.y0, u)); setC(t.b, t.X0 + (t.X1 - t.X0) * u, t.y0 + t.k * u * u); show(t.ap, u > 0.98 ? 1 : 0); },
    },

    /* les trois référentiels */
    reperes: {
      build(g, t) {
        const S = [150, 400], T = [640, 390];
        rondVide(g, S[0], S[1], T[0] - S[0], "k-dim", 2.5, "4 10").setAttribute("clip-path", "url(#sat-clip)");
        const cl = E("clipPath", { id: "sat-clip" }, g); E("rect", { x: 40, y: 168, width: 920, height: 482 }, cl);
        E("circle", { cx: S[0], cy: S[1], r: 40, class: "s-ink" }, g); lab(g, S[0], S[1] + 84, "Soleil", "nw-l s-ink", "middle");
        rondVide(g, T[0], T[1], 150, "k-dim", 3, TIR); astre(g).set(T[0], T[1], 72); lab(g, T[0], T[1] + 48, "Terre", "nw-l s-ink", "middle");
        const s = satellite(g), [x, y] = pol(T[0], T[1], 150, 2.1); s.set(x, y, 2.1, 0.8); lab(g, x + 30, y + 30, "station", "nw-l s-ink", "start");
        const etoile = (a, b) => { for (let k = 0; k < 3; k++) { const h = (k * Math.PI) / 3; L(g, "k-ink", 3, a - 10 * Math.cos(h), b - 10 * Math.sin(h), a + 10 * Math.cos(h), b + 10 * Math.sin(h)); } };
        const ST3 = [[470, 160], [790, 150], [930, 330]]; ST3.forEach(([a, b]) => etoile(a, b)); lab(g, 640, 142, "étoiles lointaines", "nw-l s-ink", "middle");
        const vers = (C, par, cls, w, r) => ST3.forEach(([a, b]) => { const l = Math.hypot(a - T[0], b - T[1]); fleche(par, cls, w).set(C[0], C[1], C[0] + ((a - T[0]) / l) * r, C[1] + ((b - T[1]) / l) * r, 13); });
        vers(S, g, "ink", 4, 96); t.ge = E("g", {}, g); vers(T, t.ge, "ink", 4, 116); t.ga = E("g", {}, g); vers(T, t.ga, "a", 6, 116);
        const [gx, gy] = pol(T[0], T[1], 72, -1.9); fleche(g, "ink", 4).set(gx, gy, gx - 62, gy + 21, 13); fleche(g, "ink", 4).set(gx, gy, gx - 21, gy - 62, 13);
        lab(g, gx - 78, gy + 62, "sol", "nw-l s-ink", "end");
      },
      draw(p, t) { show(t.ge, 1 - ou(p.rv)); show(t.ga, ou(p.rv)); },
    },

    /* la figure-clé : l'astre, l'orbite, le satellite */
    orbite: {
      build(g, t) {
        t.c2 = rondVide(g, 0, 0, 10, "k-dim", 3, TIR); t.c1 = rondVide(g, 0, 0, 10, "k-dim", 3.5, TIR); t.as = astre(g); t.na = lab(g, 0, 0, "", "nw-l s-ink", "middle");
        t.co = E("g", {}, g); t.cR = cote(t.co); t.ch = cote(t.co); t.cr = cote(g, "a");
        t.F = fleche(g, "a", 7); t.v = fleche(g, "ink", 5); t.v2 = fleche(g, "ink", 5); t.e = fleche(g, "ink", 5); t.u = fleche(g, "ink", 5); t.n = fleche(g, "ink", 5);
        t.lF = lab(g, 0, 0, "*F⃗*", "nw-g s-a", "middle", 32); t.lv = lab(g, 0, 0, "*v⃗*", "nw-g s-ink", "middle", 32); t.le = lab(g, 0, 0, "*e⃗*", "nw-g s-ink", "middle", 32); t.lu = lab(g, 0, 0, "*u⃗*", "nw-g s-ink", "middle", 32); t.ln = lab(g, 0, 0, "*n⃗*", "nw-g s-ink", "middle", 32);
        t.mo = E("g", {}, g); t.fm = E("path", { class: "s-dim" }, t.mo); t.lm = lab(t.mo, 0, 0, "moteur", "nw-l s-ink", "middle");
        t.s2 = satellite(g); t.ou = E("circle", { r: 9, class: "s-ink" }, g); t.l2 = lab(g, 0, 0, "", "nw-l s-ink", "middle"); t.s1 = satellite(g); t.as1 = E("circle", { r: 17, class: "s-ink" }, g); t.l1 = lab(g, 0, 0, "", "nw-l s-ink", "middle");
      },
      draw(p, t) {
        const cx = 500, cy = 380, a = p.th * D2R - 2 * Math.PI * p.nt * lin(p.tr), [x, y] = pol(cx, cy, p.r1, a);
        const ux = -Math.cos(a), uy = -Math.sin(a), nx = -Math.sin(a), ny = Math.cos(a);   // u⃗ dans le sens du mouvement, n⃗ vers le centre
        t.as.set(cx, cy, p.A); setFx(t.na, p.nA); setT(t.na, cx, p.A > 80 ? cy + p.A * 0.62 : (p.r1 < 100 ? p.r1 : p.A) + cy + 34);
        setC(t.c1, cx, cy); t.c1.setAttribute("r", p.r1.toFixed(1)); const ech = p.r1 < 100 ? 0.6 : 1; t.s1.set(x, y, a, ech); t.s1.g.style.opacity = p.ast ? 0 : 1; setC(t.as1, x, y); t.as1.style.opacity = p.ast ? 1 : 0;
        /* un nom à côté d'un satellite : dehors, du côté où l'on lit ; sous le satellite quand e⃗ occupe la place */
        const nom = (l, X0, Y0, b, d) => { const c = Math.sin(b); l.setAttribute("text-anchor", c > 0.3 ? "start" : c < -0.3 ? "end" : "middle"); setT(l, X0 + c * d, Y0 - Math.cos(b) * d + 6); };
        setFx(t.l1, p.nS); if (p.ev) { t.l1.setAttribute("text-anchor", "start"); setT(t.l1, x + 52, y + 36); } else nom(t.l1, x, y, a, 44); const repos = p.tr > 0 && lin(p.tr) < 0.98 ? 0 : 1; show(t.l1, repos);
        const haut = p.s2 === "haut" || p.s2 === "orbite", r2 = haut ? p.r2 : p.r1;
        const a2 = haut ? p.th * D2R - 2 * Math.PI * p.nt * lin(p.tr) * (p.r1 / r2) ** 1.5 : a + (p.s2 === "outil" ? 0.26 : 0.62), [X, Y] = pol(cx, cy, r2, a2);
        setC(t.c2, cx, cy); t.c2.setAttribute("r", r2.toFixed(1)); t.c2.style.opacity = haut ? 1 : 0;
        t.s2.set(X, Y, a2, p.s2 === "lourd" ? 1.5 : ech); t.s2.g.style.opacity = p.s2 === "lourd" || haut ? 1 : 0; setC(t.ou, X, Y); t.ou.style.opacity = p.s2 === "outil" ? 1 : 0;
        const n2 = { lourd: "1000 kg", outil: "outil", haut: "", orbite: "" }[p.s2] || ""; setFx(t.l2, n2); nom(t.l2, X, Y, a2, p.s2 === "outil" ? 24 : 50); show(t.l2, repos);
        /* les vecteurs au satellite */
        const lF = Math.min(120, p.r1 - p.A - 18); t.F.set(x, y, x + nx * lF * ou(p.f), y + ny * lF * ou(p.f), 18); const kF = p.co ? 0.36 : 0.8; setT(t.lF, x + nx * lF * kF - ux * 34, y + ny * lF * kF - uy * 34 + 10); show(t.lF, ou(p.f * 2 - 1));
        const lv = 110; t.v.set(x, y, x + ux * lv * p.va, y + uy * lv * p.va, 16); setT(t.lv, ...((q) => [q[0], q[1]])([x + ux * lv - nx * 30, y + uy * lv - ny * 30 + 10])); show(t.lv, p.va);
        const U2 = [-Math.cos(a2), -Math.sin(a2)], k2 = Math.sqrt(p.r1 / r2); t.v2.set(X, Y, X + U2[0] * lv * k2 * (haut ? p.va : 0), Y + U2[1] * lv * k2 * (haut ? p.va : 0), 16);
        t.e.set(x, y, x - nx * 78 * p.ev, y - ny * 78 * p.ev, 15); setT(t.le, x - nx * 78 + ux * 30, y - ny * 78 + uy * 30 + 10); show(t.le, p.ev);
        t.u.set(x, y, x + ux * 84 * p.fr, y + uy * 84 * p.fr, 15); setT(t.lu, x + ux * 84 - nx * 30, y + uy * 84 - ny * 30 + 10); show(t.lu, p.fr);
        t.n.set(x, y, x + nx * 62 * p.fr, y + ny * 62 * p.fr, 15); setT(t.ln, x + nx * 58 + ux * 32, y + ny * 58 + uy * 32 + 10); show(t.ln, p.fr);
        const B = [x - ux * 20, y - uy * 20]; t.fm.setAttribute("d", `M${(B[0] - nx * 15).toFixed(1)} ${(B[1] - ny * 15).toFixed(1)}L${(B[0] - ux * 74).toFixed(1)} ${(B[1] - uy * 74).toFixed(1)}L${(B[0] + nx * 15).toFixed(1)} ${(B[1] + ny * 15).toFixed(1)}Z`); setT(t.lm, B[0] - ux * 92 - nx * 54, B[1] - uy * 92 - ny * 54 + 10); show(t.mo, p.mo);
        /* les cotes, sur le rayon du satellite */
        /* les noms R et h d'un côté du rayon, la cote r de l'autre ; à gauche de la Terre (bac 2025), n⃗ occupe un côté */
        const [sx, sy] = pol(cx, cy, p.A, a), q = p.th < 0 ? -1 : 1, anc = q > 0 ? "end" : "start", me = (k) => [cx + (sx - cx) * k + ux * 20 * q, cy + (sy - cy) * k + uy * 20 * q + 10, anc];
        t.cR.set(cx, cy, sx, sy, p.nR, ...me(0.55)); const kh = 1 + (p.r1 / p.A - 1) * (p.fr ? 0.2 : p.nh.includes("km") ? 0.7 : 0.42); t.ch.set(sx, sy, x, y, p.nh, ...me(kh)); show(t.co, p.co);
        /* 56 : la pointe reste hors du panneau solaire */ const dx = -ux * 56 * q, dy = -uy * 56 * q, km = (p.r1 / p.A) * 0.7; t.cr.set(cx + dx, cy + dy, x + dx, y + dy, "*r*", cx + (sx - cx) * km + dx * 1.35, cy + (sy - cy) * km + dy * 1.35 + 10, q > 0 ? "start" : "end"); show(t.cr.g, p.cr);
      },
    },

    /* deux astres centraux */
    systemes: {
      build(g) {
        const T = [250, 380], S = [745, 380];
        astre(g).set(T[0], T[1], 48); lab(g, T[0], T[1] - 62, "Terre", "nw-l s-ink", "middle"); E("circle", { cx: S[0], cy: S[1], r: 48, class: "s-ink" }, g); lab(g, S[0], S[1] - 62, "Soleil", "nw-l s-ink", "middle");
        rondVide(g, T[0], T[1], 104, "k-dim", 3, TIR); rondVide(g, T[0], T[1], 200, "k-dim", 3, TIR); rondVide(g, S[0], S[1], 200, "k-dim", 3, TIR);
        const s = satellite(g), [x, y] = pol(T[0], T[1], 104, 2.3); s.set(x, y, 2.3, 0.7); lab(g, T[0], T[1] + 142, "station", "nw-l s-ink", "middle");
        const pt = (C, r, a, n) => { const [X, Y] = pol(C[0], C[1], r, a); E("circle", { cx: X, cy: Y, r: 15, class: "s-ink" }, g); lab(g, X, Y + 50, n, "nw-l s-ink", "middle"); };
        pt(T, 200, Math.PI, "Lune"); pt(S, 200, Math.PI, "Mars");
      },
      draw() {},
    },

    /* la première loi de Kepler : l'ellipse, exagérée */
    ellipse: {
      build(g, t) {
        const cx = 500, cy = 370, a = 330, e = 0.6, b = a * Math.sqrt(1 - e * e), c = a * e;
        chemin(g, "k-ink", 4).setAttribute("d", ptsPath(suite(120).map((u) => [cx + a * Math.cos(2 * Math.PI * u), cy + b * Math.sin(2 * Math.PI * u)])));
        const px = cx + a * Math.cos(-2.3), py = cy + b * Math.sin(-2.3); E("circle", { cx: px, cy: py, r: 14, class: "s-ink" }, g); lab(g, px + 26, py + 34, "planète", "nw-l s-ink");
        t.r = E("g", {}, g);
        E("circle", { cx: cx + c, cy, r: 26, class: "s-a" }, t.r); lab(t.r, cx + c, cy + 66, "Soleil", "nw-g s-ink", "middle", 32); lab(t.r, cx + c, cy - 42, "foyer", "nw-l s-ink", "middle");
        L(t.r, "k-ink", 3, cx - c - 10, cy - 10, cx - c + 10, cy + 10); L(t.r, "k-ink", 3, cx - c - 10, cy + 10, cx - c + 10, cy - 10); lab(t.r, cx - c, cy - 42, "autre foyer", "nw-l s-ink", "middle");
      },
      draw(p, t) { show(t.r, p.rv); },
    },

    /* la deuxième loi : deux secteurs balayés pendant la même durée (équation de Kepler) */
    aires: {
      build(g, t) {
        const cx = 500, cy = 370, a = 330, e = 0.6, b = a * Math.sqrt(1 - e * e), F = [cx + a * e, cy], dM = 0.62;
        Object.assign(t, { F, dM, pos: (M) => { const h = anomalie(M, e); return [cx + a * Math.cos(h), cy - b * Math.sin(h)]; } });
        t.sec = [-dM / 2, Math.PI - dM / 2].map((M0) => ({ M0, s: E("path", { class: "s-a", "fill-opacity": 0.22 }, g), arc: null }));
        chemin(g, "k-dim", 3.5).setAttribute("d", ptsPath(suite(120).map((u) => [cx + a * Math.cos(2 * Math.PI * u), cy + b * Math.sin(2 * Math.PI * u)])));
        t.sec.forEach((x) => { x.arc = chemin(g, "k-a", 7); });
        E("circle", { cx: F[0], cy: F[1], r: 24, class: "s-ink" }, g); lab(g, F[0] - 34, F[1] + 60, "Soleil", "nw-l s-ink", "middle");
        t.sec.forEach((x) => { x.b = E("circle", { r: 14, class: "s-ink" }, g); });
        t.l = E("g", {}, g); lab(t.l, 330, 382, "même aire", "nw-l s-ink", "middle"); lab(t.l, 500, 672, "deux secteurs, une même durée", "nw-g s-ink", "middle", 28);
      },
      draw(p, t) {
        const u = lin(p.rv);
        t.sec.forEach((x) => {
          const pts = suite(40).map((k) => t.pos(x.M0 + t.dM * u * k)), q = pts[39];
          x.arc.setAttribute("d", ptsPath(pts)); x.s.setAttribute("d", `M${t.F[0]} ${t.F[1]}${ptsPath(pts).replace("M", "L")}Z`); x.arc.style.opacity = x.s.style.opacity = u > 0 ? 1 : 0; setC(x.b, q[0], q[1]);
        });
        show(t.l, u > 0.98 ? 1 : 0);
      },
    },

    /* vu du pôle Nord : la Terre tourne, une antenne à sa surface, un satellite */
    geo: {
      build(g, t) {
        const cx = 500, cy = 380, R = 105, r = 240; Object.assign(t, { cx, cy, R, r });
        rondVide(g, cx, cy, r, "k-dim", 3.5, TIR); astre(g).set(cx, cy, R); lab(g, cx, cy + 40, "Terre", "nw-l s-ink", "middle");
        t.me = Array.from({ length: 6 }, () => L(g, "k-dim", 2.5, 0, 0, 0, 0)); t.vis = L(g, "k-ink", 2.5, 0, 0, 0, 0, { "stroke-dasharray": "6 8" });
        t.an = L(g, "k-ink", 8, 0, 0, 0, 0); t.di = chemin(g, "k-ink", 5); t.s = satellite(g); t.s2 = satellite(g);
        t.la = lab(g, 0, 0, "antenne", "nw-l s-ink", "start"); t.ls = lab(g, 0, 0, "satellite", "nw-l s-ink", "start"); t.l5 = lab(g, 0, 0, "500 kg", "nw-l s-ink", "middle"); t.l50 = lab(g, 0, 0, "5000 kg", "nw-l s-ink", "middle");
      },
      draw(p, t) {
        const { cx, cy, R, r } = t, a = p.th * D2R - 2 * Math.PI * p.nt * lin(p.tr), P = (q, h) => pol(cx, cy, q, h), repos = p.tr > 0 && lin(p.tr) < 0.98 ? 0 : 1;
        t.me.forEach((l, i) => { const h = a + (i * Math.PI) / 3; setL(l, ...P(62, h), ...P(R - 4, h)); });
        const [x, y] = P(r, a); t.s.set(x, y, a); setL(t.an, ...P(R, a), ...P(R + 26, a)); setL(t.vis, ...P(R + 34, a), ...P(r - 18, a));
        t.di.setAttribute("d", ptsPath([[-16, R + 38], [-10, R + 30], [0, R + 27], [10, R + 30], [16, R + 38]].map(([q, h]) => [cx + h * Math.sin(a) + q * Math.cos(a), cy - h * Math.cos(a) + q * Math.sin(a)])));
        const [ax, ay] = P(R + 24, a); setT(t.la, ax + 16, ay + 30); show(t.la, repos * (1 - p.ge)); setT(t.ls, x + 48, y + 12); show(t.ls, repos * (1 - p.ge));
        const a2 = a + 2.1, [X, Y] = P(r, a2); t.s2.set(X, Y, a2, 1.5); t.s2.g.style.opacity = p.ge > 0 ? ou(p.rv) : 0;
        t.l5.setAttribute("text-anchor", "start"); setT(t.l5, x + 50, y + 8); show(t.l5, p.ge > 0 ? ou(p.rv) : 0); t.l50.setAttribute("text-anchor", "start"); setT(t.l50, X + 48, Y + 44); show(t.l50, p.ge > 0 ? ou(p.rv) : 0);
      },
    },
  };

  /* ---------- la scène `mobile` : un seul jeu dans cette leçon ---------- */
  scene("mobile", {
    p: { jeu: "orbite", decor: "station", tit: "", sub: "", lect: "", rv: 0, c2: 0, c3: 0, c4: 0, A: 110, r1: 225, nA: "Terre", nS: "satellite", nR: "*R*_{T}", nh: "*h*", th: 45, tr: 0, nt: 1, ev: 0, f: 0, va: 0, fr: 0, co: 0, cr: 0, mo: 0, ast: 0, s2: "", r2: 240, ge: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.dec = {};
      for (const [k, d] of Object.entries(DECORS)) { const gg = E("g", {}, g), t = {}; d.build(gg, t); this.dec[k] = { g: gg, t, draw: d.draw }; }
      this.lect = lab(g, 500, 672, "", "nw-g s-ink", "middle", 28);
    },
    render() {
      const p = this.p;
      for (const [k, d] of Object.entries(this.dec)) d.g.style.display = k === p.decor ? "" : "none";
      const d = this.dec[p.decor]; if (d) d.draw(p, d.t);
      this.ti.set(p.tit, p.sub); setFx(this.lect, p.lect || ""); this.lect.style.opacity = p.lect ? 1 : 0;
    },
  });
}
