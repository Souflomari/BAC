/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La molécule jamais vue », première partie :
 *   · `boites` : la figure-clé. `clones` : 24 lymphocytes, leurs récepteurs (`r`) ; `phases` : trois images, `n` noms posés ;
 *   · `cellule` : `montre` (`r` : le support et son morceau), `y` (`r` : deux antigènes pris), `bloque`, `entre` (`r` : les virus sortent),
 *     `perce` (`n` : quatre temps), `trois`, `lt4` (`r` : la cellule qui présente).
 * Un récepteur : un bloc creusé ; la forme creusée est celle de l'antigène qu'il fixe. Copiées d'`immunite-soi` et du génie génétique, jeux nouveaux.
 */
import { CLONES, clamp, lerp } from "./immunite-reponse-outils.js";
import { forme } from "./immunite-soi-scenes-a.js";

const f1 = (v) => Number(v).toFixed(1);

/** le même contour que `forme`, dans la classe voulue : le creux d'un récepteur, ou l'antigène qui le remplit */
export function creux(E, g, x, y, quoi, r, cls) {
  if (quoi === "rond") return E("circle", { cx: x, cy: y, r, class: cls }, g);
  if (quoi === "carre") return E("rect", { x: x - r, y: y - r, width: 2 * r, height: 2 * r, class: cls }, g);
  if (quoi === "tri") return E("path", { d: `M${x} ${y - r * 1.15} L${x + r * 1.15} ${y + r * 0.85} L${x - r * 1.15} ${y + r * 0.85} Z`, class: cls }, g);
  if (quoi === "losange") return E("path", { d: `M${x} ${y - r * 1.3} L${x + r} ${y} L${x} ${y + r * 1.3} L${x - r} ${y} Z`, class: cls }, g);
  if (quoi === "barre") return E("rect", { x: x - r * 1.3, y: y - r * 0.5, width: r * 2.6, height: r, class: cls }, g);
  const P = Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5, q = i % 2 ? r * 0.55 : r * 1.35; return `${f1(x + q * Math.sin(a))},${f1(y - q * Math.cos(a))}`; });
  return E("polygon", { points: P.join(" "), class: cls }, g);
}

/** les dessins communs aux trois fichiers de scènes */
export function dessins(E) {
  const disque = (g, cx, cy, R, { noyau = true, dx = -0.15, dy = 0.12, k = 0.36, w = 5 } = {}) => { E("circle", { cx, cy, r: R, class: "cell" }, g); E("circle", { cx, cy, r: R, class: "k-ink nofill", "stroke-width": w }, g); if (noyau) { E("circle", { cx: cx + R * dx, cy: cy + R * dy, r: R * k, class: "reg f-c" }, g); E("circle", { cx: cx + R * dx, cy: cy + R * dy, r: R * k, class: "k-ink nofill", "stroke-width": 3 }, g); } };
  /** un support (molécule de CMH), tourné vers l'extérieur, avec son peptide */
  const support = (g, cx, cy, R, deg, quoi, { k = 1, coupe = "ronde" } = {}) => {
    const a = (deg * Math.PI) / 180, gg = E("g", { transform: `translate(${f1(cx + R * Math.sin(a))} ${f1(cy - R * Math.cos(a))}) rotate(${deg}) scale(${k})` }, g);
    E("path", { d: coupe === "ronde" ? "M0 4 L0 -20 M-21 -46 Q-21 -20 0 -20 Q21 -20 21 -46" : "M0 4 L0 -18 M-23 -44 L0 -18 L23 -44", class: "k-ink nofill", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
    if (quoi) forme(E, E("g", { transform: `translate(0 -44) rotate(${-deg})` }, gg), 0, 0, quoi, 12);
    return gg;
  };
  const virus = (g, x, y, k = 1) => { const gg = E("g", { transform: `translate(${x} ${y}) scale(${k})` }, g); E("polygon", { points: Array.from({ length: 6 }, (_, i) => `${f1(30 * Math.sin((i * Math.PI) / 3))},${f1(-30 * Math.cos((i * Math.PI) / 3))}`).join(" "), class: "s-bg k-a", "stroke-width": 5, "stroke-linejoin": "round" }, gg); forme(E, gg, 0, 0, "etoile", 11); return gg; };
  /** un anticorps : un Y ; ses deux bouts sont en haut */
  const anti = (g, x, y, rot = 0, k = 1, cls = "k-ink") => E("path", { d: "M0 30 L0 0 L-20 -24 M0 0 L20 -24", class: `${cls} nofill`, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round", transform: `translate(${f1(x)} ${f1(y)}) rotate(${rot}) scale(${k})` }, g);
  const bacterie = (g, x, y, k = 1, rot = 0) => { const gg = E("g", { transform: `translate(${x} ${y}) rotate(${rot}) scale(${k})` }, g); E("rect", { x: -44, y: -18, width: 88, height: 36, rx: 18, class: "s-bg k-a", "stroke-width": 6 }, gg); [-20, 0, 20].forEach((d) => E("circle", { cx: d, cy: 0, r: 4, class: "s-a" }, gg)); return gg; };
  return { disque, support, virus, anti, bacterie };
}

export function scenesA(ctx, O) {
  const { E, scene } = ctx;
  const { fx, titre, show, fleche } = O;
  const { disque, support, virus, anti, bacterie } = dessins(E);

  /* ============================== boites : la figure-clé ============================== */
  /** un lymphocyte et son récepteur : le bloc creusé est au-dessus */
  const lympho = (g, x, y, quoi, R = 32) => { disque(g, x, y, R, { k: 0.56, dx: 0, dy: 0.1, w: 4 }); E("line", { x1: x, y1: y - R, x2: x, y2: y - R - 8, class: "k-ink", "stroke-width": 5 }, g); const b = E("rect", { x: x - 19, y: y - R - 42, width: 38, height: 35, rx: 5, class: "s-ink" }, g); return { b, c: creux(E, g, x, y - R - 24, quoi, 9.5, "s-bg") }; };
  scene("boites", {
    p: { jeu: "clones", r: 0, n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      let G = J("clones"); this.cl = CLONES.map((q, i) => {
        const x = 90 + (i % 8) * 117, y = 235 + Math.floor(i / 8) * 150, gg = E("g", {}, G), h = E("rect", { x: x - 50, y: y - 88, width: 100, height: 130, rx: 10, class: "im-hl" }, gg), m = lympho(gg, x, y, q), v = E("rect", { x: x - 19, y: y - 74, width: 38, height: 35, rx: 5, class: "s-ink" }, gg), e = q === "etoile";
        return { gg, h, e, v, a: e ? creux(E, gg, x, y - 56, "etoile", 9.5, "s-a") : null };
      });
      this.lib = E("g", {}, G); [[330, 640], [400, 655], [470, 636], [540, 652], [610, 638], [680, 654]].forEach(([x, y]) => creux(E, this.lib, x, y, "etoile", 12, "s-a"));
      this.l1 = fx(G, 500, 708, "en couleur : l’antigène A marqué", "im-p s-ink", "middle");
      /* trois images */
      G = J("phases"); [170, 500, 830].forEach((x, i) => { E("rect", { x: x - 152, y: 118, width: 304, height: 420, class: "cell" }, G); fx(G, x, 166, String(i + 1), "im-g s-ink", "middle"); });
      lympho(G, 170, 370, "etoile", 46); creux(E, G, 170, 300, "etoile", 9.5, "s-a");
      [[425, 270], [500, 270], [575, 270], [425, 385], [500, 385], [575, 385], [462, 500], [538, 500]].forEach(([x, y]) => lympho(G, x, y, "etoile", 24));
      [[770, 270], [890, 400]].forEach(([x, y], i) => { disque(G, x, y, 50, { dx: i ? 0.35 : -0.35, dy: 0.2 }); });
      [[870, 235, 40], [900, 300, 80], [755, 380, 200], [790, 455, 170], [735, 470, 220], [860, 505, 160]].forEach(([x, y, r]) => anti(G, x, y, r, 0.8, "k-a"));
      const NOMS = ["induction", "amplification", "phase effectrice"];
      this.nm = NOMS.map((n, i) => fx(G, 170 + i * 330, 590, n, "im-n s-a", "middle")); this.nq = NOMS.map((_, i) => fx(G, 170 + i * 330, 590, "?", "im-n s-dim", "middle"));
      anti(G, 330, 655, 0, 0.7, "k-a"); fx(G, 362, 665, "un anticorps", "im-p s-ink", "start");
    },
    render() {
      const p = this.p, r = clamp(p.r, 0, 1); this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      this.cl.forEach((c) => { show(c.v, 1 - r * 1.6); show(c.h, c.e ? r * 2 - 1 : 0); if (c.a) show(c.a, r * 2 - 1); });
      this.nm.forEach((x, i) => { show(x, clamp((p.n - i) * 2 - 1, 0, 1)); show(this.nq[i], 1 - clamp((p.n - i) * 2, 0, 1)); });
    },
  });

  /* ============================== cellule ============================== */
  scene("cellule", {
    p: { jeu: "montre", r: 0, n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      /* un macrophage qui a digéré une bactérie */
      let G = J("montre"); disque(G, 400, 390, 200); E("circle", { cx: 470, cy: 300, r: 58, class: "s-bg k-dim", "stroke-width": 4 }, G);
      [[448, 284], [486, 278], [460, 320], [496, 312]].forEach(([x, y], j) => forme(E, E("g", { transform: `rotate(${j * 33} ${x} ${y})` }, G), x, y, "barre", 10));
      fx(G, 400, 655, "macrophage", "im-n s-ink", "middle"); fleche(G, 528, 322, 580, 350, "dim", 5);
      this.mq = E("g", {}, G); E("rect", { x: 606, y: 312, width: 76, height: 84, rx: 8, class: "nofill k-dim", "stroke-width": 4, "stroke-dasharray": "9 8" }, this.mq); fx(this.mq, 644, 370, "?", "im-g s-dim", "middle");
      this.mr = E("g", {}, G); support(this.mr, 400, 390, 200, 80, "barre", { k: 1.7 }); [["CMH de", "s-ink"], ["classe II", "s-ink"]].forEach(([t, c], i) => fx(this.mr, 710, 340 + i * 40, t, `im-p ${c}`, "start")); fx(G, 710, 455, "un morceau", "im-p s-a", "start"); fx(G, 710, 493, "de bactérie", "im-p s-a", "start"); forme(E, G, 684, 445, "barre", 10);
      /* un anticorps et ses deux bouts */
      G = J("y"); E("path", { d: "M400 600 L400 420 L280 290 M400 420 L520 290", class: "k-ink nofill", "stroke-width": 26, "stroke-linecap": "round", "stroke-linejoin": "round" }, G);
      [[262, 262], [538, 262]].forEach(([x, y]) => { E("rect", { x: x - 48, y: y - 48, width: 96, height: 92, rx: 10, class: "s-ink" }, G); creux(E, G, x, y - 2, "tri", 26, "s-bg"); });
      fx(G, 400, 660, "un anticorps, agrandi", "im-n s-ink", "middle"); this.ya = [[262, 262], [538, 262]].map(([x, y], i) => ({ x, y, x0: i ? 868 : 772, y0: 200, e: E("g", {}, G) })); this.ya.forEach((o) => creux(E, o.e, 0, 0, "tri", 26, "s-a"));
      [772, 868].forEach((x) => { creux(E, G, x, 295, "rond", 28, "s-a"); creux(E, G, x, 390, "carre", 25, "s-a"); }); fx(G, 820, 470, "des antigènes", "im-p s-ink", "middle"); fx(G, 820, 508, "de trois types", "im-p s-ink", "middle");
      /* le virus, ses anticorps, la cellule cible (2022 normale, document 2) : large et basse, la figure est petite au téléphone à cette étape */
      G = J("bloque"); E("circle", { cx: 215, cy: 300, r: 92, class: "s-bg k-a", "stroke-width": 6 }, G); forme(E, G, 215, 300, "etoile", 26);
      for (let i = 0; i < 8; i++) { const a = i * 45; E("rect", { x: -9, y: -122, width: 18, height: 30, rx: 4, class: "s-a", transform: `translate(215 300) rotate(${a})` }, G); if (i % 2 === 0) { const q = (a * Math.PI) / 180; anti(G, 215 + 162 * Math.sin(q), 300 - 162 * Math.cos(q), a + 180, 0.95); } }
      E("path", { d: "M960 110 Q700 110 700 290 Q700 470 960 470 Z", class: "cell" }, G); E("path", { d: "M960 110 Q700 110 700 290 Q700 470 960 470", class: "k-ink nofill", "stroke-width": 6 }, G); E("circle", { cx: 870, cy: 290, r: 52, class: "reg f-c k-ink", "stroke-width": 4 }, G);
      [[734, 195], [708, 243], [700, 291], [708, 339], [734, 387]].forEach(([x, y]) => E("path", { d: `M${x} ${y} l-22 0 m-16 -14 l16 0 l0 28 l-16 0`, class: "k-ink nofill", "stroke-width": 6 }, G));
      E("line", { x1: 436, y1: 300, x2: 622, y2: 300, class: "k-dim", "stroke-width": 6 }, G); E("path", { d: "M500 270 l60 60 m0 -60 l-60 60", class: "k-a", "stroke-width": 8 }, G);
      fx(G, 215, 530, "virus et anticorps", "im-p s-ink", "middle"); fx(G, 850, 530, "cellule cible", "im-p s-ink", "middle"); fx(G, 530, 210, "interaction", "im-p s-ink", "middle"); fx(G, 530, 248, "impossible", "im-p s-ink", "middle"); fx(G, 575, 440, "récepteurs", "im-p s-dim", "middle"); fx(G, 575, 478, "de la cellule", "im-p s-dim", "middle");
      /* des virus dans une cellule, des anticorps dehors */
      G = J("entre"); disque(G, 400, 370, 200); [[470, 300], [500, 420], [390, 260], [420, 500]].forEach(([x, y]) => virus(G, x, y, 0.8)); [[120, 180, 30], [80, 390, 100], [130, 590, 150], [690, 170, -40], [660, 610, 200], [400, 610, 180]].forEach(([x, y, r]) => anti(G, x, y, r)); fx(G, 400, 690, "cellule infectée", "im-n s-ink", "middle");
      this.en = [[470, 300, 800, 260], [500, 420, 860, 400], [420, 500, 790, 530]].map(([a, b, c, d]) => ({ a, b, c, d, e: virus(G, a, b, 0.8) })); this.el = E("g", {}, G); fx(this.el, 830, 640, "nouveaux virus", "im-p s-a", "middle");
      /* le lymphocyte T cytotoxique, à gauche, et la cellule infectée, à droite : quatre temps */
      G = J("perce"); const LT = "M20 100 Q360 100 360 275 Q360 450 20 450", CI = "M980 100 Q540 100 540 275 Q540 450 980 450";
      E("path", { d: `${LT} Z`, class: "cell" }, G); E("path", { d: LT, class: "k-ink nofill", "stroke-width": 6 }, G); fx(G, 150, 500, "LTc", "im-n s-ink", "middle");
      this.vie = E("g", {}, G); this.mort = E("g", {}, G); E("path", { d: `${CI} Z`, class: "cell" }, this.vie); E("path", { d: CI, class: "k-ink nofill", "stroke-width": 6 }, this.vie); E("path", { d: CI, class: "k-dim nofill", "stroke-width": 6, "stroke-dasharray": "16 14" }, this.mort);
      E("circle", { cx: 860, cy: 215, r: 50, class: "reg f-c k-ink", "stroke-width": 4 }, this.vie); virus(this.vie, 710, 215, 0.7); fx(G, 800, 500, "cellule infectée", "im-n s-ink", "middle"); this.mo = fx(G, 800, 300, "mort de la cellule", "im-n s-a", "middle");
      this.rt = E("g", {}, G); E("path", { d: "M340 205 L416 205 M448 187 L416 187 L416 223 L448 223", class: "k-ink nofill", "stroke-width": 7 }, this.rt); E("path", { d: "M566 205 L496 205 M470 185 Q496 185 496 205 Q496 225 470 225", class: "k-ink nofill", "stroke-width": 6 }, G); forme(E, G, 470, 205, "etoile", 11); fx(this.rt, 462, 150, "récepteur T", "im-p s-ink", "middle"); fx(G, 470, 264, "CMH I", "im-p s-ink", "middle");
      this.pe = E("g", {}, G); E("rect", { x: 546, y: 328, width: 44, height: 40, class: "s-bg" }, this.pe); [322, 374].forEach((y) => E("rect", { x: 538, y: y - 7, width: 64, height: 14, rx: 5, class: "s-a" }, this.pe)); fx(this.pe, 460, 432, "perforines", "im-p s-a", "middle");
      this.gz = E("g", {}, G); [[612, 340], [644, 352], [622, 364]].forEach(([x, y]) => E("circle", { cx: x, cy: y, r: 9, class: "s-ink" }, this.gz)); fx(this.gz, 668, 362, "granzymes", "im-p s-ink", "start");
      E("circle", { cx: 250, cy: 330, r: 44, class: "s-bg k-dim", "stroke-width": 4 }, G); this.vg = E("g", {}, G); this.vp = E("g", {}, G); [[232, 316], [262, 310], [250, 344]].forEach(([x, y]) => E("circle", { cx: x, cy: y, r: 8, class: "s-ink" }, this.vg)); [[274, 332], [226, 344]].forEach(([x, y]) => E("rect", { x: x - 4, y: y - 14, width: 8, height: 26, rx: 3, class: "s-a" }, this.vp));
      /* deux dangers : le rappel */
      G = J("trois"); E("rect", { x: 60, y: 200, width: 400, height: 300, class: "cell" }, G); [200, 500].forEach((y) => E("line", { x1: 60, y1: y, x2: 460, y2: y, class: "k-ink", "stroke-width": 5 }, G)); [[130, 270], [230, 330], [330, 260], [180, 430], [300, 420], [400, 360]].forEach(([x, y]) => creux(E, G, x, y, "carre", 15, "s-a"));
      fx(G, 260, 560, "une toxine circule", "im-n s-ink", "middle"); fx(G, 260, 600, "dans le sang", "im-p s-ink", "middle"); disque(G, 740, 350, 150); [[790, 290], [810, 390], [740, 440]].forEach(([x, y]) => virus(G, x, y, 0.8)); fx(G, 740, 560, "un virus se copie", "im-n s-ink", "middle"); fx(G, 740, 600, "dans une cellule", "im-p s-ink", "middle");
      /* un LT4 et une bactérie libre */
      G = J("lt4"); disque(G, 440, 380, 120); fx(G, 440, 560, "LT4", "im-n s-ink", "middle"); [[-55, 0], [70, 0]].forEach(([d]) => { const a = (d * Math.PI) / 180, x = 440 + 120 * Math.sin(a), y = 380 - 120 * Math.cos(a); E("path", { d: "M0 2 L0 -22 M-17 -50 L-17 -22 L17 -22 L17 -50", class: "k-ink nofill", "stroke-width": 6, transform: `translate(${f1(x)} ${f1(y)}) rotate(${d})` }, G); });
      bacterie(G, 160, 250, 1.1, 20); fx(G, 160, 330, "bactérie", "im-p s-ink", "middle"); fx(G, 160, 368, "entière", "im-p s-ink", "middle");
      this.cp = E("g", {}, G); disque(this.cp, 800, 290, 140); support(this.cp, 800, 290, 140, 270, "barre", { k: 1.2 }); fx(this.cp, 800, 490, "cellule qui", "im-p s-ink", "middle"); fx(this.cp, 800, 528, "présente", "im-p s-ink", "middle"); fx(this.cp, 540, 150, "CMH de classe II", "im-p s-a", "middle"); fx(this.cp, 540, 188, "et son peptide", "im-p s-a", "middle");
    },
    render() {
      const p = this.p, r = clamp(p.r, 0, 1), s = r * r * (3 - 2 * r), T = (i) => clamp(p.n - i, 0, 1); this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      show(this.mq, 1 - r * 2); show(this.mr, r * 2 - 1);
      this.ya.forEach((o) => o.e.setAttribute("transform", `translate(${f1(lerp(o.x0, o.x, s))} ${f1(lerp(o.y0, o.y - 2, s))})`));
      this.en.forEach((o) => { show(o.e, r * 6); o.e.setAttribute("transform", `translate(${f1(lerp(o.a, o.c, s))} ${f1(lerp(o.b, o.d, s))}) scale(0.8)`); }); show(this.el, r * 2 - 1);
      show(this.rt, T(0)); show(this.pe, T(1)); show(this.gz, T(2)); show(this.vp, 1 - T(1)); show(this.vg, 1 - T(2)); show(this.vie, 1 - T(3) * 0.85); show(this.mort, T(3)); show(this.mo, T(3) * 2 - 1); show(this.cp, r);
    },
  });
}
