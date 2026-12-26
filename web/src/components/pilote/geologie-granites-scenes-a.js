/* eslint-disable */
// @ts-nocheck
/**
 * « Deux granites, deux histoires » : la scène `coupe` (patron : celle des leçons 1 et 2), un lieu à la fois.
 *   · `deux` : les deux massifs, en carte ; r = 1, une coupe sous chaque carte ; · `serie` : une argile qui descend (s), quatre états (n) ;
 *   · `roches` : une ou deux roches, vues de près (a, b) ; · `epais` : la croûte avant et après une collision ; · `zones` : la marche de Barrow ;
 *   · `dehors` : une migmatite au soleil, r = 1, la montagne d'autrefois ; · `naitre` : la fusion sur place ; · `veines` : Glen Tilt ;
 *   · `aureole` : la marche vers un granite (s) ; · `zaer` : une carte simplifiée ; · `armor`, `andlau` : les documents des sujets ;
 *   · `bilan` : toutes les roches du domaine (n noms posés) ; · `papier` : la feuille de l'élève.
 */
import { clamp, lerp, f1, fr, rocheA, distance, MARCHE } from "./geologie-granites-outils.js";
import { SUJETS } from "./geologie-granites-sujets.js";

export const BILAN = ["andésite", "granodiorite", "éclogite", "ophiolite", "migmatite", "cornéenne"];
const REPOS = { r: 0, s: 0, n: 0, a: "", b: "", na: "", nb: "" };
export const poser = (lieu, ti = "", su = "", p = {}) => ({ ...REPOS, lieu, ti, su, ...p });
/** un hasard fixe, entre 0 et 1 */
const h = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };

export function scenesCoupe(ctx, O) {
  const { E, scene } = ctx, { fx, setFx, titre, show, fleche, bloc, motifs, zone, trait, repere, plaques } = O;

  /** les motifs de cette leçon : schiste, gneiss, schiste taché, cornéenne */
  function motifsG(g) {
    motifs(g); const D = E("defs", {}, g), P = (k, w, hh) => E("pattern", { id: `ge-m-${k}`, width: w, height: hh, patternUnits: "userSpaceOnUse" }, D), L = (p, d, c, e) => E("path", { d, class: `${c} nofill`, "stroke-width": e }, p);
    L(P("schiste", 30, 13), "M0 6 H30", "k-dim", 2.4);
    { const p = P("gneiss", 60, 34); L(p, "M0 10 q15 -10 30 0 t30 0", "k-ink", 6); L(p, "M0 25 q15 -10 30 0 t30 0", "k-dim", 2.4); }
    { const p = P("tache", 60, 39); L(p, "M0 6 H60 M0 19 H60 M0 32 H60", "k-dim", 2.4); [[15, 12], [45, 30]].forEach(([cx, cy]) => E("circle", { cx, cy, r: 6.5, class: "s-ink" }, p)); }
    { const p = P("cornee", 20, 20); [[5, 5], [15, 9], [8, 15]].forEach(([cx, cy]) => E("circle", { cx, cy, r: 2.6, class: "s-ink" }, p)); }
  }
  const croix = (g, x, y, k = 1) => { E("circle", { cx: f1(x), cy: f1(y), r: 21 * k, class: "s-bg" }, g); return E("path", { d: `M${f1(x - 10 * k)} ${f1(y)} h${f1(20 * k)} M${f1(x)} ${f1(y - 10 * k)} v${f1(20 * k)}`, class: "k-ink nofill", "stroke-width": 4 }, g); };
  /** des croix de moins en moins serrées : part(u, v) donne la chance d'une croix ; aucun bord, aucun dégradé */
  function semis(g, x0, y0, w, hh, part, pas = 32) { let i = 0; for (let y = y0 + pas / 2; y < y0 + hh; y += pas) for (let x = x0 + pas / 2; x < x0 + w; x += pas) { i++; if (h(i) < part((x - x0) / w, (y - y0) / hh)) croix(g, x + (h(i + 300) - 0.5) * 6, y + (h(i + 600) - 0.5) * 6, 1); } }

  /* ---------- une roche vue de près : un disque et sa texture ---------- */
  let idc = 0;
  function roche(g, k, cx, cy, R) {
    const gg = E("g", { class: "ge-fixe" }, g), id = `ge-r-${++idc}`; E("circle", { cx, cy, r: R }, E("clipPath", { id }, gg)); E("circle", { cx, cy, r: R, class: "s-bg" }, gg); const c = E("g", { "clip-path": `url(#${id})` }, gg), H = Math.ceil(R / 10) * 10;
    const grains = (pas, sombre, gris, cible = c) => { const N = Math.ceil((2 * H) / pas) + 1, V = (i, j) => [cx - H + i * pas + (h(i * 31 + j * 57) - 0.5) * pas * 0.72, cy - H + j * pas + (h(i * 71 + j * 13) - 0.5) * pas * 0.72]; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const q = h(i * 17 + j * 101 + 5); E("path", { d: `M${[V(i, j), V(i + 1, j), V(i + 1, j + 1), V(i, j + 1)].map((p) => p.map(f1).join(" ")).join(" L")} Z`, class: `${q < sombre ? "s-ink" : q < sombre + gris ? "ge-lit" : "s-bg"} k-ink`, "stroke-width": pas > 25 ? 3 : 1.6, "stroke-linejoin": "round" }, cible); } };
    const lignes = (pas, cls, ep, amp = 0) => { for (let y = cy - H; y <= cy + H; y += pas) trait(c, amp ? `M${cx - H} ${y} q${H / 4} ${-amp} ${H / 2} 0 t${H / 2} 0 t${H / 2} 0 t${H / 2} 0` : `M${cx - H} ${y} H${cx + H}`, cls, ep); };
    if (k === "argile") for (let i = 0; i < 90; i++) { const x = cx - H + h(i) * 2 * H, y = cy - H + h(i + 500) * 2 * H, a = h(i + 900) * 3.14; trait(c, `M${f1(x)} ${f1(y)} l${f1(9 * Math.cos(a))} ${f1(9 * Math.sin(a))}`, "k-dim", 3); }
    else if (k === "schiste") lignes(12, "k-dim", 3);
    else if (k === "mica") { lignes(21, "k-dim", 3, 8); for (let i = 0; i < 46; i++) { const j = Math.floor(h(i + 40) * ((2 * H) / 21)); trait(c, `M${f1(cx - H + h(i) * 2 * H)} ${cy - H + j * 21 + 9} h24`, "k-ink", 7); } }
    else if (k === "gneiss" || k === "migma") {
      for (let y = cy - H, i = 0; y <= cy + H; y += 46, i++) { trait(c, `M${cx - H} ${y} q${H / 4} -20 ${H / 2} 0 t${H / 2} 0 t${H / 2} 0 t${H / 2} 0`, "k-ink", 17); trait(c, `M${cx - H} ${y + 23} q${H / 4} -20 ${H / 2} 0 t${H / 2} 0 t${H / 2} 0 t${H / 2} 0`, "k-dim", 2.4); }
      if (k === "migma") [[-0.42, -0.36, 0.44, 0.2], [0.36, 0.06, 0.5, 0.22], [-0.3, 0.52, 0.42, 0.2]].forEach(([a, b, l, m], i) => { const X = cx + a * R, Y = cy + b * R, d = `M${f1(X - l * R)} ${f1(Y)} Q${f1(X - l * R * 0.5)} ${f1(Y - m * R * 1.7)} ${f1(X)} ${f1(Y - m * R)} T${f1(X + l * R)} ${f1(Y)} Q${f1(X + l * R * 0.4)} ${f1(Y + m * R * 1.6)} ${f1(X)} ${f1(Y + m * R)} T${f1(X - l * R)} ${f1(Y)} Z`, q = `${id}-${i}`; E("path", { d }, E("clipPath", { id: q }, gg)); const cc = E("g", { "clip-path": `url(#${q})` }, c); E("path", { d, class: "s-bg" }, cc); grains(24, 0.05, 0.3, cc); trait(c, d, "k-ink", 4); });
    } else if (k === "tachete") { lignes(12, "k-dim", 3); for (let i = 0; i < 16; i++) { const a = h(i + 70) * 6.283, d = Math.sqrt((i + 0.6) / 16) * R * 0.9; E("ellipse", { cx: f1(cx + d * Math.cos(a)), cy: f1(cy + d * Math.sin(a)), rx: 13, ry: 9, class: "s-ink" }, c); } }
    else if (k === "cornee") grains(17, 0.16, 0.42);
    else if (k === "granite") grains(46, 0.15, 0.4);
    else if (k === "gabbro") grains(44, 0.42, 0.3);
    else if (k === "eclogite") { grains(22, 0, 0.7); for (let i = 0; i < 15; i++) { const a = h(i + 20) * 6.283, d = Math.sqrt((i + 0.5) / 15) * R * 0.88; E("circle", { cx: f1(cx + d * Math.cos(a)), cy: f1(cy + d * Math.sin(a)), r: 13, class: "s-ink" }, c); } }
    E("circle", { cx, cy, r: R, class: "nofill k-ink", "stroke-width": 6 }, gg); return gg;
  }
  const clip = (g, id, d) => { E("path", { d }, E("clipPath", { id }, g)); return E("g", { "clip-path": `url(#${id})` }, g); };
  const cadre = (x, y, w, hh) => `M${x} ${y} h${w} v${hh} h${-w} Z`;

  const LIEUX = {
    deux(g) {
      const y = 112, hh = 300, A = [20, 465], B = [515, 465];
      zone(g, cadre(A[0], y, A[1], hh), "schiste"); const a = clip(g, "ge-c-d1", cadre(A[0], y, A[1], hh));
      zone(a, "M130 262 C120 160 210 132 280 138 C380 146 410 210 398 282 C388 368 300 396 230 384 C160 372 138 330 130 262 Z", "cornee", 4); zone(a, "M172 262 C166 196 220 172 278 176 C348 182 368 226 358 278 C350 336 292 352 238 344 C190 336 176 306 172 262 Z", "cont", 7);
      zone(g, cadre(B[0], y, B[1], hh), "gneiss"); const b = clip(g, "ge-c-d2", cadre(B[0], y, B[1], hh)); semis(b, B[0], y, B[1], hh, (u) => clamp((u - 0.12) * 1.45, 0, 1)); E("path", { d: cadre(B[0], y, B[1], hh), class: "nofill k-ink", "stroke-width": 4 }, g);
      const na = fx(g, A[0] + A[1] / 2, 452, "massif 1", "ge-n s-ink", "middle"), nb = fx(g, B[0] + B[1] / 2, 452, "massif 2", "ge-n s-ink", "middle");
      const L = E("g", {}, g); [["cont", "granite", 40, 500], ["schiste", "schiste", 40, 566], ["cornee", "roche très dure", 520, 500], ["gneiss", "gneiss", 520, 566]].forEach(([k, t, x, yy]) => { zone(L, cadre(x, yy, 74, 44), k, 3); fx(L, x + 92, yy + 33, t, "ge-p s-ink"); }); fx(L, 500, 676, "deux cartes simplifiées, vues du ciel", "ge-p s-dim", "middle");
      const C = E("g", {}, g), yy = 480, hc = 178; zone(C, cadre(A[0], yy, A[1], hc), "schiste"); const c1 = clip(C, "ge-c-d3", cadre(A[0], yy, A[1], hc)); zone(c1, "M136 480 C130 560 176 600 214 612 L222 670 H300 L306 612 C352 600 398 560 392 480 Z", "cornee", 4); zone(c1, "M176 478 C172 540 206 572 240 582 L246 672 H276 L282 582 C322 572 356 540 352 478 Z", "cont", 6);
      zone(C, cadre(B[0], yy, B[1], hc), "gneiss"); const c2 = clip(C, "ge-c-d4", cadre(B[0], yy, B[1], hc)); semis(c2, B[0], yy, B[1], hc, (u, v) => clamp((u - 0.12) * 1.3 + (v - 0.4) * 0.3, 0, 1)); E("path", { d: cadre(B[0], yy, B[1], hc), class: "nofill k-ink", "stroke-width": 4 }, C);
      fx(C, A[0] + A[1] / 2, 696, "coupe : le magma est monté", "ge-p s-ink", "middle"); fx(C, B[0] + B[1] / 2, 696, "coupe : il est né ici", "ge-p s-ink", "middle");
      return (p) => { show(L, 1 - p.r * 2); show(C, p.r * 2 - 1); setFx(na, p.r > 0.5 ? "granite intrusif" : "massif 1"); setFx(nb, p.r > 0.5 ? "granite d’anatexie" : "massif 2"); };
    },
    serie(g) {
      const x = 190; E("line", { x1: 40, y1: 130, x2: 380, y2: 130, class: "k-ink", "stroke-width": 5 }, g); fx(g, 40, 120, "surface", "ge-p s-ink"); fleche(g, 70, 150, 70, 690, "dim", 6); bloc(g, 92, 620, "plus profond, plus chaud", 13, "ge-p s-dim", "start");
      const tr = trait(g, "", "k-dim", 5, "10 10"), c = E("rect", { width: 74, height: 54, class: "s-a k-ink", "stroke-width": 5 }, g), li = trait(g, "", "k-ink", 3);
      const R = 208, cx = 690, cy = 366, D = ["argile", "schiste", "mica", "gneiss"].map((k) => roche(g, k, cx, cy, R)), N = ["argile", "schiste", "micaschiste", "gneiss"].map((t) => fx(g, cx, 634, t, "ge-g s-ink", "middle")); const q = E("g", {}, g); E("circle", { cx, cy, r: R, class: "s-bg k-ink", "stroke-width": 6 }, q); fx(q, cx, cy + 16, "?", "ge-g s-ink", "middle"); fx(g, cx, 690, "la roche, vue de près", "ge-p s-dim", "middle");
      return (p) => { const y = lerp(146, 520, p.s); c.setAttribute("x", x + 38); c.setAttribute("y", f1(y)); tr.setAttribute("d", `M${x + 75} 134 V${f1(y)}`); li.setAttribute("d", `M${x + 112} ${f1(y + 27)} L${cx - R} ${cy}`); show(q, 1 - p.n); const i = clamp(Math.round(p.n) - 1, 0, 3); D.forEach((e, j) => show(e, p.n > 0.5 && j === i ? 1 : 0)); N.forEach((e, j) => show(e, p.n > 0.5 && j === i ? 1 : 0)); };
    },
    roches(g) {
      const K = ["schiste", "gneiss", "granite", "migma", "gabbro", "eclogite"], P = [[262, 372, 200], [738, 372, 200], [500, 372, 244]], D = {}; K.forEach((k) => P.forEach((q, i) => { D[k + i] = roche(g, k, ...q); }));
      const T = P.map(([x, y, r]) => fx(g, x, y + r + 64, "", "ge-g s-ink", "middle")), F = fleche(g, 472, 372, 528, 372, "ink", 8);
      // le trait traverse une roche dessinée avec les mêmes couleurs dans les deux thèmes : un liseré le détache
      const rep = (G, x, y, a, b, t) => { trait(G, `M${a} ${b} L${x} ${b > y ? y + 10 : y - 28}`, "ge-halo", 11); E("circle", { cx: a, cy: b, r: 11, class: "s-bg" }, G); repere(G, x, y, a, b, t); };
      const M = E("g", {}, g); rep(M, 890, 250, 644, 319, "quartz"); rep(M, 870, 640, 638, 467, "feldspath"); rep(M, 120, 640, 469, 427, "mica");
      const I = E("g", {}, g); rep(I, 868, 176, 588, 387, "partie claire"); rep(I, 128, 680, 312, 342, "lit sombre");
      return (p) => { for (const k in D) show(D[k], (p.b ? k === `${p.a}0` || k === `${p.b}1` : k === `${p.a}2`) ? 1 : 0); setFx(T[0], p.b ? p.na : ""); setFx(T[1], p.b ? p.nb : ""); setFx(T[2], p.b ? "" : p.na); show(F, p.b === "eclogite" && p.n ? 1 : 0); show(M, !p.b && p.a === "granite" && p.n ? 1 : 0); show(I, !p.b && p.a === "migma" ? 1 : 0); };
    },
    epais(g) {
      fx(g, 30, 128, "avant", "ge-n s-ink"); plaques(g, "choc", 90, 104, 0.82); fx(g, 30, 440, "après", "ge-n s-ink"); plaques(g, "chaine", 90, 404, 0.82, true);
      [[410, 258], [480, 650]].forEach(([x, y]) => E("circle", { cx: x, cy: y, r: 17, class: "s-a k-ink", "stroke-width": 5 }, g)); fx(g, 960, 84, "le point rouge : la même roche", "ge-p s-ink", "end"); return () => {};
    },
    zones(g) {
      const X = [40, 270, 510, 740, 960]; zone(g, cadre(40, 190, 920, 330), "schiste"); [X[1], X[2], X[3]].forEach((x, i) => { trait(g, `M${x} 190 q34 80 0 165 t0 165`, "ge-halo", 16); trait(g, `M${x} 190 q34 80 0 165 t0 165`, "k-a", 7, "18 12"); });
      fleche(g, 70, 150, 930, 150, "ink", 7); fx(g, 500, 130, "la marche de Barrow", "ge-n s-ink", "middle");
      [["staurotide", 392], ["disthène", 636], ["sillimanite", 862]].forEach(([t, x], i) => { E("circle", { cx: x, cy: 355, r: 30, class: "s-bg k-ink", "stroke-width": 4 }, g); fx(g, x, 370, String(i + 1), "ge-g s-ink", "middle"); fx(g, x, 574, t, "ge-n s-ink", "middle"); });
      fx(g, 500, 640, "tirets : là où le minéral apparaît", "ge-p s-ink", "middle"); fx(g, 500, 684, "carte simplifiée", "ge-p s-dim", "middle"); return () => {};
    },
    dehors(g) {
      const V = "M0 420 Q220 396 500 404 T1000 414 V700 H0 Z"; const M = E("g", {}, g); trait(M, "M20 414 L250 226 L330 262 L500 132 L650 240 L730 206 L980 410", "k-dim", 6, "16 14"); fx(M, 455, 330, "la montagne d’autrefois", "ge-n s-ink", "middle"); fx(M, 455, 370, "usée, emportée", "ge-p s-dim", "middle");
      zone(g, V, "gneiss", 6); const c = clip(g, "ge-c-dh", V); semis(c, 0, 440, 1000, 260, (u) => 0.55 - Math.abs(u - 0.5) * 0.9); trait(g, V, "k-ink", 6);
      const P = E("g", {}, g); E("circle", { cx: 790, cy: 302, r: 17, class: "s-a k-ink", "stroke-width": 4 }, P); trait(P, "M790 320 V368 M790 368 L772 406 M790 368 L808 406 M768 344 L812 344", "k-ink", 7); fx(P, 744, 336, "toi", "ge-n s-ink", "end"); E("rect", { x: 26, y: 648, width: 410, height: 48, class: "s-bg" }, g); fx(g, 40, 684, "la migmatite, aujourd’hui", "ge-n s-ink"); return (p) => show(M, p.r);
    },
    naitre(g) {
      const d = cadre(40, 120, 920, 520); zone(g, d, "gneiss", 5); const c = clip(g, "ge-c-na", d); semis(c, 40, 120, 920, 520, (u, v) => clamp((v - 0.34) * 1.7, 0, 1)); E("path", { d, class: "nofill k-ink", "stroke-width": 5 }, g);
      fx(g, 500, 170, "gneiss", "ge-g s-ink", "middle"); fleche(g, 900, 160, 900, 600, "a", 8); fx(g, 500, 690, "plus bas, plus chaud : de plus en plus de granite (les croix)", "ge-p s-ink", "middle"); return () => {};
    },
    veines(g) {
      const d = cadre(30, 116, 940, 560); zone(g, d, "schiste", 5); const c = clip(g, "ge-c-ve", d);
      zone(c, "M20 560 Q180 520 260 540 L286 420 Q292 340 236 262 L262 246 Q330 330 326 424 L318 530 Q420 520 498 536 L560 404 Q600 330 700 300 L712 326 Q628 362 596 424 L548 536 Q700 520 800 552 L842 470 L866 480 L838 562 Q930 570 990 552 V700 H20 Z", "cont", 6);
      [["M390 590 l70 -14 l18 40 l-66 22 Z"], ["M640 606 l58 10 l-10 40 l-62 -14 Z"]].forEach(([q]) => zone(c, q, "schiste", 5));
      [["schistes", 170, 190], ["granite", 180, 640]].forEach(([t, x, y]) => fx(g, x, y, t, "ge-g s-ink", "middle")); return () => {};
    },
    aureole(g) {
      const x0 = 60, xg = 800, y = 470, hh = 160, X = (s) => lerp(x0 + 20, xg - 14, s); zone(g, cadre(x0 - 20, y, 920, hh), "schiste", 4);
      const cl = E("clipPath", { id: "ge-c-au" }, g), cr = E("rect", { x: x0 - 20, y, width: 1, height: hh }, cl), c = E("g", { "clip-path": "url(#ge-c-au)" }, g); zone(c, cadre(X(MARCHE.tache), y, X(MARCHE.corne) - X(MARCHE.tache), hh), "tache", 3); zone(c, cadre(X(MARCHE.corne), y, xg - X(MARCHE.corne), hh), "cornee", 3);
      zone(g, cadre(xg, y, 160, hh), "cont", 6); fx(g, xg + 80, y - 18, "granite", "ge-n s-ink", "middle"); const m = trait(g, "", "k-a", 7), pt = E("circle", { r: 17, cy: y, class: "s-a k-ink", "stroke-width": 4 }, g), di = fx(g, 500, 682, "", "ge-n s-ink", "middle");
      const D = {}, NOM = { schiste: ["schiste", "des feuillets"], tachete: ["schiste taché", "des taches, des feuillets"], cornee: ["cornéenne", "dure, sans feuillets"] }; for (const k in NOM) D[k] = roche(g, k, 250, 270, 142); const a = fx(g, 430, 262, "", "ge-g s-ink"), b = fx(g, 430, 310, "", "ge-p s-ink");
      return (p) => { const x = X(p.s), k = rocheA(p.s); m.setAttribute("d", `M${f1(x)} ${y} V${y + hh}`); pt.setAttribute("cx", f1(x)); cr.setAttribute("width", f1(Math.max(1, x - x0 + 20 + 14 * p.s))); for (const q in D) show(D[q], q === k ? 1 : 0); setFx(a, NOM[k][0]); setFx(b, NOM[k][1]); setFx(di, p.s > 0.985 ? "au contact du granite" : `à ${fr(distance(p.s))} km du granite`); };
    },
    zaer(g) {
      const d = cadre(40, 112, 920, 480); zone(g, d, "schiste", 5); const c = clip(g, "ge-c-za", d), G = E("g", { transform: "rotate(-28 500 352)" }, c), el = (rx, ry) => `M${500 - rx} 352 a${rx} ${ry} 0 0 1 ${2 * rx} 0 a${rx} ${ry} 0 0 1 ${-2 * rx} 0 Z`; zone(G, el(352, 168), "tache", 4); zone(G, el(288, 108), "cont", 7);
      fx(g, 500, 366, "granite", "ge-g s-ink", "middle"); zone(g, cadre(60, 634, 66, 40), "tache", 3); fx(g, 140, 664, "schistes à andalousite", "ge-p s-ink"); zone(g, cadre(590, 634, 66, 40), "schiste", 3); fx(g, 670, 664, "schistes ordinaires", "ge-p s-ink"); return () => {};
    },
    armor(g) {
      SUJETS.armor.forEach(([k, d]) => (k === "gra" ? E("path", { d, class: "s-ink" }, g) : k === "sed" ? zone(g, d, "sable", 3) : zone(g, d, "hach", 3)));
      const S = E("g", { class: "ge-fixe" }, clip(g, "ge-c-mi", cadre(618, 128, 352, 410))); E("path", { d: cadre(618, 128, 352, 410), class: "ge-lit" }, S); SUJETS.migma.forEach(([k, d]) => (k === "clair" ? E("path", { d, class: "s-bg k-ink", "stroke-width": 3 }, S) : k === "sombre" ? E("path", { d, class: "ge-lit k-ink", "stroke-width": 3 }, S) : trait(S, d, "k-ink", 4)));
      E("path", { d: cadre(618, 128, 352, 410), class: "nofill k-ink", "stroke-width": 4 }, g); trait(g, "M188 506 L618 440", "k-ink", 4); E("circle", { cx: 188, cy: 506, r: 13, class: "nofill k-a", "stroke-width": 6 }, g); fx(g, 150, 556, "Arzon", "ge-n s-ink", "end"); fx(g, 794, 116, "migmatite d’Arzon", "ge-n s-ink", "middle");
      fx(g, 794, 578, "clair : granitique", "ge-p s-ink", "middle"); fx(g, 794, 616, "sombre : riche en biotite", "ge-p s-ink", "middle");
      [["hach", "roches métamorphiques", 20], ["", "granitoïdes", 316], ["sable", "roches sédimentaires", 580]].forEach(([k, t, x]) => { k ? zone(g, cadre(x, 678, 34, 30), k, 3) : E("path", { d: cadre(x, 678, 34, 30), class: "s-ink" }, g); }); [["métamorphiques", 62], ["granitoïdes", 360], ["sédimentaires", 624]].forEach(([t, x]) => fx(g, x, 703, t, "ge-p s-ink")); return () => {};
    },
    andlau(g) {
      const M = { gauche: "man2", bande: "schiste", droite: "cont", gris: "vide", gris2: "vide", suture: "oph", lame: "oph", mag: "mag", gdio: "granod", granite: "vide", genese: "encre" };
      SUJETS.andlau.forEach(([k, d]) => { const m = M[k]; if (!m) trait(g, d, "k-ink", k === "conduit" ? 7 : 5); else if (m === "encre") E("path", { d, class: "s-a k-ink", "stroke-width": 3 }, g); else if (m === "man2") E("path", { d, class: "s-bg k-ink", "stroke-width": 4 }, g); else if (m === "granod") E("path", { d, class: "s-ink" }, g); else if (k === "granite") E("path", { d, class: "s-a k-ink", "stroke-width": 4 }, g); else if (k === "gris" || k === "gris2") E("path", { d, class: "ge-lit k-ink", "stroke-width": 4 }, g); else zone(g, d, m, 4); });
      fleche(g, 4, 350, 56, 350, "ink", 11); fleche(g, 996, 350, 944, 350, "ink", 11);
      repere(g, 230, 180, 420, 296, "suture ophiolitique", "ge-p s-ink"); repere(g, 560, 128, 802, 335, "granodiorite du Hohwald", "ge-p s-ink"); repere(g, 880, 180, 870, 345, "granite d’Andlau", "ge-p s-ink"); repere(g, 790, 604, 860, 454, "genèse du magma granitique", "ge-p s-ink"); fx(g, 190, 420, "croûte continentale", "ge-p s-ink", "middle"); fx(g, 712, 398, "croûte continentale", "ge-p s-ink", "middle"); fx(g, 30, 604, "flèches : forces compressives", "ge-p s-ink"); return () => {};
    },
    bilan(g) {
      const A = plaques(g, "subduction", 100, 84, 0.8); zone(A, "M810 146 q4 -30 40 -30 q40 2 40 32 q-4 26 -42 26 q-36 -2 -38 -28 Z", "cont", 5); trait(A, "M850 118 V44", "k-ink", 6);
      const B = plaques(g, "chaine", 75, 392, 0.85); zone(B, "M330 262 Q400 242 460 262 Q506 274 526 268 L527 326 L440 320 Z", "gneiss", 5); semis(clip(B, "ge-c-bi", "M330 262 Q400 242 460 262 Q506 274 526 268 L527 326 L440 320 Z"), 330, 244, 200, 84, (u) => clamp((u - 0.2) * 1.5, 0, 1), 28); fleche(g, 4, 548, 58, 548, "ink", 11); fleche(g, 996, 548, 942, 548, "ink", 11); zone(B, "M664 150 q0 -48 56 -50 q58 0 60 50 q-2 46 -60 46 q-56 0 -56 -46 Z", "cornee", 4); zone(B, "M688 150 q0 -28 32 -28 q34 0 34 28 q0 26 -34 26 q-32 0 -32 -26 Z", "cont", 5);
      const R = [[800, 112, 778, 118, "start"], [986, 330, 790, 198, "end"], [986, 380, 716, 332, "end"], [400, 398, 517, 440, "middle"], [40, 696, 470, 644, "start"], [986, 696, 730, 536, "end"]];
      const N = R.map(([x, y, a, b, an], i) => { const w = 330, xa = an === "start" ? x + 6 : an === "end" ? x - 160 : x, ya = y > b ? y - 30 : y + 10; if (i) E("line", { x1: a, y1: b, x2: xa, y2: ya, class: "k-ink", "stroke-width": 3.4 }, g); E("circle", { cx: a, cy: b, r: 8, class: "s-a k-ink", "stroke-width": 3 }, g); return fx(g, x, y, "", "ge-n s-ink", an); });
      return (p) => N.forEach((t, i) => setFx(t, p.n > i + 0.5 ? `${i + 1} : ${BILAN[i]}` : `repère ${i + 1}`));
    },
    papier(g) { E("rect", { x: 230, y: 120, width: 540, height: 560, class: "s-bg k-ink", "stroke-width": 6 }, g); [200, 260].forEach((y, i) => trait(g, `M280 ${y} H${i ? 560 : 660}`, "k-line", 5)); E("rect", { x: 280, y: 310, width: 440, height: 300, class: "nofill k-dim", "stroke-width": 4, "stroke-dasharray": "14 12" }, g); fx(g, 500, 474, "ton schéma", "ge-n s-ink", "middle"); return () => {}; },
  };

  scene("coupe", {
    p: poser("deux"),
    build(g) { motifsG(g); this.L = {}; for (const k in LIEUX) { const gg = E("g", {}, g); this.L[k] = { gg, r: LIEUX[k](gg) }; } this.T = titre(g); },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.L) { const q = this.L[k]; show(q.gg, k === p.lieu ? 1 : 0); if (k === p.lieu) q.r(p); } },
  });
}
