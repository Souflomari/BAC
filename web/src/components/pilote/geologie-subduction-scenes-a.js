/* eslint-disable */
// @ts-nocheck
/**
 * « Ce qui fond sous les volcans » : la scène `coupe` (patron : celle de la leçon 1), un lieu à la fois.
 *   · `plonge` : la plaque en coupe. pl : la plaque ; f, fr : les foyers, posés en surface puis à leur profondeur ; i, r : les isothermes, plates puis plongeantes ;
 *     pt : un point à lire, g : ses repères ; q, qs : le gabbro qui descend ; m : les étapes du magma (0 à 5) ; qu : le « ? » du manteau ; ab : deux lieux nommés ;
 *   · `poids` : la roche au-dessus d'un point, d km ; · `cristaux` : deux refroidissements ; · `bac16`, `bac17`, `bac22` : les documents des sujets ;
 *   · `ferme` : l'océan ouvert, puis fermé.
 */
import { clamp, lerp, f1, fr, Y0, yKm, surPlaque, sA, bandePlaque, EP, X_ARC, ISOTHERMES, isotherme, FOYERS, trajet, pression } from "./geologie-subduction-outils.js";
import { SUJETS } from "./geologie-subduction-sujets.js";

export const NOMS16 = ["lithosphère continentale", "lithosphère océanique", "fosse océanique", "volcanisme andésitique"];
const REPOS = { pl: 1, f: 0, fr: 0, i: 0, r: 0, pt: 0, g: 0, q: 0, qs: 0, m: 0, qu: 0, ab: 0, c: 0, ec: 0, d: 30, n: 0, k: 0 };
export const poser = (lieu, ti = "", su = "", p = {}) => ({ ...REPOS, lieu, ti, su, ...p });

export function scenesCoupe(ctx, O) {
  const { E, scene } = ctx, { fx, setFx, titre, show, fleche, bloc, motifs, zone, trait, repere, plaques } = O;
  const X0 = 92;
  /** l'axe des profondeurs : un trait tous les 10 km, un nombre tous les 50 */
  function axe(g) {
    E("rect", { x: -400, y: 100, width: X0 + 400, height: 640, class: "s-bg" }, g); E("line", { x1: X0, y1: Y0, x2: X0, y2: 706, class: "k-ink", "stroke-width": 4 }, g);
    for (let km = 0; km <= 190; km += 10) E("line", { x1: X0 - (km % 50 ? 9 : 18), y1: yKm(km), x2: X0, y2: yKm(km), class: "k-ink", "stroke-width": 3 }, g);
    [0, 50, 100, 150].forEach((km) => fx(g, X0 - 24, yKm(km) + 11, km ? String(km) : "0", "ge-p s-ink", "end")); fx(g, 8, 128, "km", "ge-p s-ink");
  }
  const goutte = (g, x, y) => E("path", { d: `M${f1(x)} ${f1(y - 17)} q14 17 14 25 a14 14 0 0 1 -28 0 q0 -8 14 -25 Z`, class: "s-bg k-ink", "stroke-width": 4 }, g);

  const LIEUX = {
    plonge(g) {
      const T = {}, xt = surPlaque(290)[0], cont = `M${f1(xt + 30)} ${Y0 + 32} L${f1(xt + 34)} ${Y0 + 4} Q${f1(xt + 120)} 112 ${f1(X_ARC - 90)} 124 L${f1(X_ARC - 40)} 122 L1010 126 L1010 ${yKm(34)} L${f1(xt + 150)} ${yKm(34)} Q${f1(xt + 80)} ${yKm(26)} ${f1(xt + 30)} ${Y0 + 32} Z`;
      zone(g, `M0 ${Y0} H1000 V722 H0 Z`, "man", 0, "k-dim");
      E("rect", { x: -400, y: 0, width: 1800, height: 722 }, E("clipPath", { id: "ge-c-coupe" }, g)); T.pl = E("g", { "clip-path": "url(#ge-c-coupe)" }, g);
      zone(T.pl, `M0 128 L${f1(xt + 62)} 128 L${f1(xt + 36)} ${Y0 + 8} L0 ${Y0 + 8} Z`, "eau", 0, "k-dim");
      zone(T.pl, cont, "cont", 4); // sous la plaque : la croûte de l’océan reste d’un seul tenant
      E("path", { d: bandePlaque(0, EP.plaque), class: "ge-lit k-ink", "stroke-width": 4 }, T.pl); E("path", { d: bandePlaque(0, EP.croute), class: "ge-oph k-ink", "stroke-width": 3 }, T.pl);
      T.c = E("g", {}, T.pl); { const [x, y] = [X_ARC, 122]; [[-46, 0.8], [0, 1], [52, 0.72]].forEach(([d, k]) => zone(T.c, `M${f1(x + d - 34 * k)} ${y + 6} L${f1(x + d - 7)} ${f1(y - 40 * k)} H${f1(x + d + 7)} L${f1(x + d + 34 * k)} ${y + 6} Z`, "vide", 4)); }
      // les séismes : au départ, l'endroit en surface ; puis le foyer
      T.f = E("g", {}, g); T.sol = E("line", { x1: X0, y1: Y0, x2: 1000, y2: Y0, class: "k-ink", "stroke-width": 5 }, T.f); T.nf = [fx(T.f, xt + 30, 128, "fosse", "ge-n s-ink", "middle"), fx(T.f, X_ARC + 30, 128, "volcans", "ge-n s-ink", "middle")];
      T.fo = FOYERS.map(() => [E("line", { class: "k-dim", "stroke-width": 3, "stroke-dasharray": "5 8" }, T.f), trait(T.f, "M-10 -10 L10 10 M-10 10 L10 -10", "k-a", 6)]);
      // les isothermes
      T.i = E("g", {}, g); T.iso = ISOTHERMES.map(([v, km]) => { trait(T.i, "", "ge-halo", 8); const h = T.i.lastChild, l = trait(T.i, "", "k-ink", 5, "20 12"), t = fx(T.i, 990, yKm(km) + 34, `${fr(v)} °C`, "ge-n s-ink", "end"); return { v, h, l, t }; });
      // un point à lire
      T.pt = E("g", {}, g); T.gd = E("g", {}, T.pt); trait(T.gd, `M${X0} ${yKm(70)} H560`, "k-a", 5, "10 10"); E("circle", { cx: 560, cy: yKm(70), r: 15, class: "s-a" }, T.pt); fx(T.pt, 560, yKm(70) + 56, "P", "ge-g s-ink", "middle");
      // deux points à 100 km
      T.ec = E("g", {}, g); { const [x, y] = surPlaque(sA(100, 12), 12); trait(T.ec, `M${X0} ${yKm(100)} H840`, "k-dim", 3, "6 10"); E("circle", { cx: x, cy: y, r: 14, class: "s-a" }, T.ec); E("circle", { cx: 840, cy: yKm(100), r: 14, class: "s-ink" }, T.ec); repere(T.ec, 270, 640, x, y, "dans la plaque"); fx(T.ec, 846, yKm(100) + 48, "à l’écart", "ge-n s-ink", "end"); }
      // le manteau en question
      T.qu = E("g", {}, g); { E("circle", { cx: 850, cy: yKm(80), r: 46, class: "s-bg k-a", "stroke-width": 6 }, T.qu); fx(T.qu, 850, yKm(80) + 16, "?", "ge-g s-ink", "middle"); }
      // deux lieux nommés
      T.ab = E("g", {}, g); { const [x, y] = surPlaque(sA(120), 4); repere(T.ab, 330, 660, x, y, "plan de Bénioff"); fx(T.ab, X_ARC + 6, 200, "arc volcanique", "ge-n s-ink", "middle"); }
      // le gabbro qui descend
      T.q = E("g", {}, g); T.qo = E("circle", { r: 17, class: "s-a k-ink", "stroke-width": 4 }, T.q); T.qt = fx(T.q, 0, 0, "gabbro", "ge-n s-ink", "start");
      // l'eau, la poche, le conduit
      T.m = [];
      { const a = E("g", {}, g), [x1, y1] = surPlaque(330, 62), [x2, y2] = surPlaque(470, 62); fleche(a, x1, y1, x2, y2, "ink", 9); T.m.push(a); }
      { const a = E("g", {}, g); const s1 = sA(16, 12), s2 = sA(118, 12); E("path", { d: bandePlaque(2, EP.croute - 2, s1, s2), class: "ge-change k-a", "stroke-width": 5 }, a); T.m.push(a); }
      { const a = E("g", {}, g); T.go = [78, 90, 102].map((km) => { const [x, y] = surPlaque(sA(km), -4); return { x, y, e: goutte(a, 0, 0) }; }); T.gt = fx(a, 0, 0, "eau", "ge-n s-ink"); T.m.push(a); }
      { const a = E("g", {}, g), x = X_ARC + 98, y = yKm(97); zone(a, `M${f1(x - 74)} ${y + 4} q10 -38 74 -40 q70 2 84 36 q-6 38 -78 40 q-72 -2 -80 -36 Z`, "mag", 5, "k-a"); T.m.push(a); }
      { const a = E("g", {}, g), x = X_ARC + 12; trait(a, `M${f1(x + 76)} ${yKm(83)} C${f1(x + 60)} ${yKm(56)} ${f1(x + 2)} ${yKm(38)} ${f1(x - 12)} 90`, "k-a", 13); [[-22, 62], [2, 52], [22, 66]].forEach(([d, y]) => E("circle", { cx: x - 12 + d, cy: y + 14, r: 8, class: "s-dim" }, a)); T.m.push(a); }
      T.ax = E("g", {}, g); axe(T.ax);
      return (p) => {
        const pl = p.pl; show(T.pl, pl); show(T.f, p.f); T.nf.forEach((x) => show(x, 1 - pl)); show(T.sol, 1 - pl);
        T.fo.forEach(([l, c], i) => { const F = FOYERS[i], y = lerp(Y0, F.y, p.fr); c.setAttribute("transform", `translate(${f1(F.x)} ${f1(y)})`); l.setAttribute("x1", f1(F.x)); l.setAttribute("x2", f1(F.x)); l.setAttribute("y1", Y0); l.setAttribute("y2", f1(y)); show(l, 1 - pl); });
        show(T.i, p.i); T.iso.forEach((q) => { const d = isotherme(q.v, p.r); q.h.setAttribute("d", d); q.l.setAttribute("d", d); });
        show(T.pt, p.pt); show(T.gd, p.g); show(T.ec, p.ec); show(T.qu, p.qu); show(T.ab, p.ab); show(T.q, p.q);
        { const [x, y] = surPlaque(sA(trajet(p.qs).km, 12), 12); T.qo.setAttribute("cx", f1(x)); T.qo.setAttribute("cy", f1(y)); T.qt.setAttribute("x", f1(x + 34)); T.qt.setAttribute("y", f1(y + 11)); }
        T.m.forEach((x, i) => show(x, clamp(p.m - i, 0, 1))); show(T.gt, 1 - clamp(p.m - 3, 0, 1));
        { const u = clamp(p.m - 2, 0, 1), v = clamp(p.m - 3, 0, 1); /* la goutte du bas finit dans la poche */ T.go.forEach((q, i) => q.e.setAttribute("transform", `translate(${f1(q.x + 8 + u * 8 + (i === 2 ? v * 76 : 0))} ${f1(q.y - 14 - u * (34 + i * 8) + (i === 2 ? v * 40 : 0))})`)); const q = T.go[2]; T.gt.setAttribute("x", f1(q.x + 48)); T.gt.setAttribute("y", f1(q.y - 40)); }
      };
    },
    poids(g) {
      const x = 380, k = 7.6, y0 = 130; E("line", { x1: 180, y1: y0, x2: 940, y2: y0, class: "k-ink", "stroke-width": 5 }, g); fx(g, 940, y0 - 14, "surface", "ge-p s-ink", "end");
      const fond = zone(g, "M0 0 Z", "cont", 5), L = [...fond.querySelectorAll("path")], pt = E("circle", { cx: x, r: 18, class: "s-a k-ink", "stroke-width": 4 }, g), h = fx(g, x - 130, 0, "", "ge-g s-ink", "end"), a = fx(g, x + 130, 0, "", "ge-g s-ink"), b = fx(g, x + 130, 0, "de roche au-dessus", "ge-p s-ink");
      return (p) => { const y = y0 + p.d * k, d = `M${x - 90} ${y0} H${x + 90} V${f1(y)} H${x - 90} Z`; L.forEach((q) => q.setAttribute("d", d)); pt.setAttribute("cy", f1(y)); setFx(h, ""); const m = (y0 + y) / 2; setFx(a, `${fr(p.d, 0)} km`); a.setAttribute("y", f1(m)); b.setAttribute("y", f1(m + 44)); };
    },
    cristaux(g) {
      const C = [], cx = [260, 740], cy = 322, R = 160;
      [["en surface", "la lave refroidit vite"], ["en profondeur", "le magma refroidit lentement"]].forEach(([a, b], i) => { fx(g, cx[i], 138, a, "ge-n s-ink", "middle"); E("circle", { cx: cx[i], cy, r: R, class: "s-bg k-ink", "stroke-width": 6 }, g); bloc(g, cx[i], 528, b, 30, "ge-p s-ink"); });
      // des grains dans la pâte ; des grains jointifs
      const A = E("g", {}, g), h = (i) => { const v = Math.sin(i * 127.1 + 11.7) * 43758.5453; return v - Math.floor(v); };
      for (let i = 0; i < 90; i++) { const r = Math.sqrt(h(i)) * 138, t = h(i + 200) * 6.283, x = cx[0] + r * Math.cos(t), y = cy + r * Math.sin(t), a = h(i + 400) * 3.14, l = 9; E("line", { x1: f1(x - Math.cos(a) * l), y1: f1(y - Math.sin(a) * l), x2: f1(x + Math.cos(a) * l), y2: f1(y + Math.sin(a) * l), class: "k-ink", "stroke-width": 4 }, A); }
      const B = E("g", {}, g), pts = [[-6, 10], [70, -58], [-78, -52], [84, 52], [-66, 78], [10, -165], [165, -20], [128, 110], [6, 168], [-140, 92], [-168, -6], [-116, -122], [118, -122], [24, 92]], S = [[0, 1], [0, 2], [0, 13], [1, 5], [1, 6], [2, 11], [2, 10], [13, 3], [3, 6], [3, 7], [13, 8], [0, 4], [4, 9], [4, 8], [1, 12], [2, 5]];
      const kr = R / 170; S.forEach(([a, b]) => E("line", { x1: f1(cx[1] + pts[a][0] * kr), y1: f1(cy + pts[a][1] * kr), x2: f1(cx[1] + pts[b][0] * kr), y2: f1(cy + pts[b][1] * kr), class: "k-ink", "stroke-width": 5 }, B));
      const N = [["microlitique", "andésite"], ["grenue", "granodiorite"]].map(([a, b], i) => { const gg = E("g", {}, g); fx(gg, cx[i], 622, `structure ${a}`, "ge-n s-ink", "middle"); fx(gg, cx[i], 668, b, "ge-p s-ink", "middle"); return gg; });
      const V = [0, 1].map((i) => fx(g, cx[i], cy + 16, "?", "ge-g s-ink", "middle"));
      return (p) => { show(A, p.k); show(B, p.k); N.forEach((x) => show(x, p.k)); V.forEach((x) => show(x, 1 - p.k)); };
    },
    ferme(g) {
      const a = E("g", {}, g), b = E("g", {}, g); const ta = fx(a, 500, 130, "avant : l’océan se ferme", "ge-n s-ink", "middle"); plaques(a, "subduction", 20, 150, 0.96);
      const tb = fx(b, 500, 130, "aujourd’hui : les deux continents soudés", "ge-n s-ink", "middle"); plaques(b, "chaine", 20, 170, 0.96);
      return (p) => { show(a, 1 - p.r); show(b, p.r); show(ta, 1 - 2 * p.r); show(tb, 2 * p.r - 1); };
    },
    bac16(g) {
      const G = E("g", { transform: "translate(60 -12) scale(.88)" }, g); SUJETS.bac16.forEach(([m, d]) => (m === "volc" ? E("path", { d, class: "s-ink" }, G) : m === "lit" ? E("path", { d, class: "ge-lit k-ink", "stroke-width": 4 }, G) : zone(G, d, m, 4)));
      trait(G, "M58 267 Q42 267 42 304 Q42 332 25 332 Q42 332 42 360 Q42 397 58 397", "k-ink", 4); trait(G, "M908 251 Q938 251 938 314 Q938 364 967 364 Q938 364 938 415 Q938 475 908 475", "k-ink", 4);
      fleche(G, 330, 176, 330, 290, "ink", 5); fleche(G, 782, 158, 604, 172, "ink", 5);
      const P = [[990, 376], [4, 344], [330, 162], [812, 168]], hl = P.map(([x, y]) => E("circle", { cx: x, cy: y - 13, r: 30, class: "s-bg k-a", "stroke-width": 5 }, G)); P.forEach(([x, y], i) => fx(G, x, y, String(i + 1), "ge-g s-ink", "middle"));
      const N = NOMS16.map((t, i) => fx(g, 60, 556 + i * 37, `${i + 1} : ${t}`, "ge-n s-ink"));
      return (p) => { hl.forEach((x, i) => show(x, Math.round(p.n) === i ? 1 : 0)); N.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); };
    },
    bac17(g) {
      SUJETS.bac17.forEach(([m, d]) => trait(g, d, "k-ink", m === "gros" ? 6 : 4, m === "tiret" ? "10 8" : null));
      const yk = (km) => { const L = [[0, 206], [50, 296], [100, 382], [150, 466], [200, 544], [250, 627]]; let i = 1; while (i < 5 && km > L[i][0]) i++; return lerp(L[i - 1][1], L[i][1], (km - L[i - 1][0]) / 50); };
      E("line", { x1: 96, y1: 206, x2: 96, y2: 650, class: "k-ink", "stroke-width": 4 }, g); for (let km = 0; km <= 250; km += 10) E("line", { x1: km % 50 ? 88 : 80, y1: yk(km), x2: 96, y2: yk(km), class: "k-ink", "stroke-width": 3 }, g); [0, 50, 100, 150, 200, 250].forEach((km) => fx(g, 74, yk(km) + 11, String(km), "ge-p s-ink", "end")); fx(g, 10, 694, "profondeur (km)", "ge-p s-ink");
      [[400, 325], [800, 377], [1000, 416]].forEach(([v, y]) => [172, 872].forEach((x) => fx(g, x, y, String(v), "ge-n s-ink", "middle"))); fx(g, 306, 96, "volcans", "ge-p s-ink", "middle"); fx(g, 960, 694, "isothermes en °C", "ge-p s-ink", "end");
      const pts = [["A", 469, 409, -34, 14], ["B", 470, 460, -34, 24], ["C", 468, 570, 34, 14]].map(([t, x, y, dx, dy]) => { const h = E("circle", { cx: x, cy: y, r: 22, class: "nofill k-a", "stroke-width": 6 }, g); E("circle", { cx: x, cy: y, r: 10, class: "s-ink" }, g); fx(g, x + dx, y + dy, t, "ge-g s-ink", dx < 0 ? "end" : "start"); return h; });
      const gd = E("g", {}, g); trait(gd, `M96 460 H460`, "k-a", 5, "10 10");
      return (p) => { pts.forEach((x, i) => show(x, Math.round(p.n) === i + 1 ? 1 : 0)); show(gd, p.g); };
    },
    bac22(g) {
      const K = E("clipPath", { id: "ge-c-22" }, g); E("path", { d: SUJETS.bac22.find(([m]) => m === "mag")[1] }, K); const clair = (d) => trait(E("g", { "clip-path": "url(#ge-c-22)" }, g), d, "ge-halo", 16); // dans la zone hachurée, les tirets ressortent
      const cls = { cont: "cont", sable: "sable", mag: "mag" }; SUJETS.bac22.forEach(([m, d]) => { if (cls[m]) zone(g, d, cls[m], 4); else if (m === "oph") E("path", { d, class: "ge-oph k-ink", "stroke-width": 3 }, g); else { if (m === "tiret") clair(d); trait(g, d, "k-ink", m === "tiret" ? 4 : 5, m === "tiret" ? "12 9" : null); } });
      E("line", { x1: 122, y1: 151, x2: 122, y2: 660, class: "k-ink", "stroke-width": 4 }, g); [[0, 151], [100, 314], [200, 477], [300, 639]].forEach(([km, y]) => { E("line", { x1: 108, y1: y, x2: 122, y2: y, class: "k-ink", "stroke-width": 4 }, g); fx(g, 100, y + 11, String(km), "ge-p s-ink", "end"); }); fx(g, 10, 700, "profondeur (km)", "ge-p s-ink");
      [[500, 254, 249], [750, 286, 297], [1000, 371, 362]].forEach(([v, y, z]) => { fx(g, 262, y, `${v}°C`, "ge-p s-ink", "end"); fx(g, 880, z, `${v}°C`, "ge-p s-ink"); });
      fleche(g, 500, 376, 544, 343, "ink", 7); fleche(g, 520, 398, 563, 364, "ink", 7); repere(g, 290, 500, 498, 380, "H₂O");
      repere(g, 250, 120, 318, 164, "fosse", "ge-p s-ink"); repere(g, 600, 62, 557, 108, "volcans", "ge-p s-ink"); repere(g, 800, 108, 700, 172, "croûte continentale", "ge-p s-ink"); fx(g, 740, 330, "manteau", "ge-p s-ink", "middle");
      repere(g, 830, 442, 590, 336, "zone de fusion partielle", "ge-p s-ink"); repere(g, 830, 520, 664, 552, "croûte océanique", "ge-p s-ink"); repere(g, 840, 690, 676, 640, "lithosphère océanique", "ge-p s-ink");
      return () => {};
    },
  };

  scene("coupe", {
    p: poser("plonge"),
    build(g) { motifs(g); this.L = {}; for (const k in LIEUX) { const gg = E("g", {}, g); this.L[k] = { gg, r: LIEUX[k](gg) }; } this.T = titre(g); },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.L) { const q = this.L[k]; show(q.gg, k === p.lieu ? 1 : 0); if (k === p.lieu) q.r(p); } },
  });
}
