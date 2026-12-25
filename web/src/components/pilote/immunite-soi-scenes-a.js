/* eslint-disable */
// @ts-nocheck
/**
 * Scène `cellule` de « Le rein du jumeau » : ce qu'une cellule montre (copiée de la scène `cellule` du génie génétique, jeux nouveaux).
 *   · `quatre` : quatre cellules, avec ou sans supports ;
 *   · `une` : une cellule, ses protéines, ses supports garnis ; `vir` : des virus dedans ; `pep` : trois supports changent de peptide ;
 *   · `famille` : ce que chaque parent a transmis, et la cellule de l'enfant ;
 *   · `trois` : trois cellules, supports cachés jusqu'à la réponse (`r`) ;
 *   · `avale` : un phagocyte entre deux espèces de bactéries (`t`) ; `phago` : quatre images, `n` noms posés ;
 *   · `pont` : un macrophage et le morceau de bactérie qu'il montre.
 * Un support : une molécule de CMH. Jamais dessiné vide, sauf quand tout est caché exprès. Les peptides se distinguent par leur forme.
 */
import { clamp, lerp } from "./immunite-soi-outils.js";

const f1 = (v) => Number(v).toFixed(1);

/** une petite forme : rond, carré, triangle, étoile (le virus), losange (le liquide autour), barre (la bactérie) */
export function forme(E, g, x, y, quoi, r = 13) {
  const w = { "stroke-width": 3, "stroke-linejoin": "round" };
  if (quoi === "rond") return E("circle", { cx: x, cy: y, r, class: "s-ink" }, g);
  if (quoi === "carre") return E("rect", { x: x - r, y: y - r, width: 2 * r, height: 2 * r, class: "s-bg k-ink", ...w, "stroke-width": 5 }, g);
  if (quoi === "tri") return E("path", { d: `M${x} ${y - r * 1.15} L${x + r * 1.15} ${y + r * 0.85} L${x - r * 1.15} ${y + r * 0.85} Z`, class: "s-c k-c", ...w }, g);
  if (quoi === "losange") return E("path", { d: `M${x} ${y - r * 1.2} L${x + r} ${y} L${x} ${y + r * 1.2} L${x - r} ${y} Z`, class: "s-bg k-dim", ...w, "stroke-width": 5 }, g);
  if (quoi === "barre") return E("rect", { x: x - r * 1.3, y: y - r * 0.55, width: r * 2.6, height: r * 1.1, rx: r * 0.5, class: "s-a" }, g);
  const P = Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5, q = i % 2 ? r * 0.55 : r * 1.35; return `${f1(x + q * Math.sin(a))},${f1(y - q * Math.cos(a))}`; });
  return E("polygon", { points: P.join(" "), class: "s-a" }, g);
}

export function scenesA(ctx, O) {
  const { E, scene } = ctx;
  const { fx, titre, show, fleche } = O;

  /** un support posé sur la membrane, tourné vers l'extérieur ; `coupe` : "ronde" ou "pointue" */
  function support(g, cx, cy, R, deg, quoi, { k = 1, coupe = "ronde" } = {}) {
    const a = (deg * Math.PI) / 180, x = cx + R * Math.sin(a), y = cy - R * Math.cos(a);
    const gg = E("g", { transform: `translate(${f1(x)} ${f1(y)}) rotate(${deg}) scale(${k})` }, g);
    E("path", { d: coupe === "ronde" ? "M0 4 L0 -20 M-21 -46 Q-21 -20 0 -20 Q21 -20 21 -46" : "M0 4 L0 -18 M-23 -44 L0 -18 L23 -44", class: "k-ink nofill", "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
    const pep = [].concat(quoi || []).map((q) => { const p = E("g", { transform: `translate(0 -44) rotate(${-deg})` }, gg); forme(E, p, 0, 0, q, 12); return p; });
    return { gg, pep };
  }
  const disque = (g, cx, cy, R, noyau = true) => { E("circle", { cx, cy, r: R, class: "cell" }, g); E("circle", { cx, cy, r: R, class: "k-ink nofill", "stroke-width": 5 }, g); if (noyau) { E("circle", { cx: cx - R * 0.15, cy: cy + R * 0.12, r: R * 0.36, class: "reg f-c" }, g); E("circle", { cx: cx - R * 0.15, cy: cy + R * 0.12, r: R * 0.36, class: "k-ink nofill", "stroke-width": 3 }, g); } };
  /** une protéine : trois fois la même forme, en chapelet */
  const proteine = (g, x, y, quoi) => { E("line", { x1: x - 30, y1: y, x2: x + 30, y2: y, class: "k-dim", "stroke-width": 4 }, g); [-30, 0, 30].forEach((d) => forme(E, g, x + d, y, quoi, 11)); };
  /** un virus : une coque à six côtés, une étoile dedans */
  const virus = (g, x, y, k = 1) => { const gg = E("g", { transform: `translate(${x} ${y}) scale(${k})` }, g); E("polygon", { points: Array.from({ length: 6 }, (_, i) => `${f1(30 * Math.sin((i * Math.PI) / 3))},${f1(-30 * Math.cos((i * Math.PI) / 3))}`).join(" "), class: "s-bg k-a", "stroke-width": 5, "stroke-linejoin": "round" }, gg); forme(E, gg, 0, 0, "etoile", 11); return gg; };
  /** deux bactéries reconnaissables : un bâton, une grappe */
  const baton = (g, x, y, k = 1, rot = 0) => { const gg = E("g", { transform: `translate(${x} ${y}) rotate(${rot}) scale(${k})` }, g); E("rect", { x: -44, y: -18, width: 88, height: 36, rx: 18, class: "s-bg k-a", "stroke-width": 6 }, gg); [-20, 0, 20].forEach((d) => E("circle", { cx: d, cy: 0, r: 4, class: "s-a" }, gg)); return gg; };
  const grappe = (g, x, y) => { const gg = E("g", { transform: `translate(${x} ${y})` }, g); [[-18, -14], [18, -14], [0, 16], [-34, 16], [34, 16]].forEach(([a, b]) => E("circle", { cx: a, cy: b, r: 17, class: "s-bg k-ink", "stroke-width": 5 }, gg)); return gg; };
  const place = (gg, x, y) => gg.setAttribute("transform", `translate(${f1(x)} ${f1(y)})`);

  const HUIT = [[0, "rond"], [45, "carre"], [90, "tri"], [135, "rond"], [180, "carre"], [225, "tri"], [270, "rond"], [315, "carre"]];

  scene("cellule", {
    p: { jeu: "une", vir: 0, pep: 0, r: 0, t: 0, n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      /* quatre cellules */
      let G = J("quatre");
      [["peau", 260, 250, 1], ["rein", 740, 250, 1], ["globule blanc", 260, 530, 1], ["globule rouge", 740, 530, 0]].forEach(([n, x, y, a]) => {
        disque(G, x, y, 66, !!a); if (a) HUIT.forEach(([d, q]) => support(G, x, y, 66, d, q, { k: 0.66 }));
        fx(G, x, y + 146, n, "im-n s-ink", "middle");
      });
      /* une cellule */
      G = J("une"); const X = 500, Y = 385, R = 190;
      disque(G, X, Y, R);
      proteine(G, 460, 268, "rond"); proteine(G, 590, 330, "carre"); proteine(G, 560, 510, "tri");
      [[120, 190], [170, 560], [880, 210], [850, 570], [90, 390], [915, 400]].forEach(([x, y]) => forme(E, G, x, y, "losange", 15));
      this.un = HUIT.map(([d, q], i) => support(G, X, Y, R, d, [1, 3, 6].includes(i) ? [q, "etoile"] : [q]));
      this.vir = E("g", {}, G); [[600, 415, 0.95], [395, 335, 0.8], [425, 512, 0.75], [545, 250, 0.7]].forEach(([x, y, k]) => virus(this.vir, x, y, k));
      fx(G, 500, 690, "un support : une molécule de CMH", "im-p s-dim", "middle");
      /* ce que chaque parent transmet, et l'enfant */
      G = J("famille");
      [["du père", "allèle 1", 160, "pointue"], ["de la mère", "allèle 2", 840, "ronde"]].forEach(([n, al, x, c]) => {
        fx(G, x, 180, n, "im-n s-ink", "middle"); E("rect", { x: x - 90, y: 216, width: 180, height: 34, rx: 17, class: "cell" }, G); E("rect", { x: x - 30, y: 216, width: 60, height: 34, class: "s-ink" }, G); fx(G, x, 300, al, "im-p s-ink", "middle");
        fleche(G, x, 325, x, 395, "dim", 5); support(G, x, 500, 0, 0, "rond", { k: 1.4, coupe: c }); fx(G, x, 560, "sa molécule", "im-p s-dim", "middle");
      });
      disque(G, 500, 400, 130); [0, 45, 90, 135, 180, 225, 270, 315].forEach((d, i) => support(G, 500, 400, 130, d, "rond", { k: 0.95, coupe: i % 2 ? "pointue" : "ronde" }));
      fx(G, 500, 645, "une cellule de l’enfant", "im-n s-ink", "middle");
      /* trois cellules : le rappel */
      G = J("trois"); this.tr = E("g", {}, G);
      [[["ta cellule", "saine"], 170, "ronde", 0], [["un inconnu", "en bonne santé"], 500, "pointue", 0], [["ta cellule", "infectée"], 830, "ronde", 1]].forEach(([L, x, c, inf]) => {
        disque(G, x, 340, 82); [0, 60, 120, 180, 240, 300].forEach((d, i) => support(this.tr, x, 340, 82, d, inf && i % 2 === 0 ? "etoile" : i % 2 ? "carre" : "rond", { k: 0.86, coupe: c }));
        if (inf) virus(G, x + 28, 312, 0.6);
        L.forEach((l, j) => fx(G, x, 525 + j * 40, l, "im-n s-ink", "middle"));
      });
      /* un phagocyte et deux espèces de bactéries */
      G = J("avale");
      E("path", { d: "M330 180 C470 160 560 270 548 390 C540 520 440 610 310 596 C180 590 100 500 108 380 C112 260 200 190 330 180 Z", class: "cell" }, G); E("path", { d: "M330 180 C470 160 560 270 548 390 C540 520 440 610 310 596 C180 590 100 500 108 380 C112 260 200 190 330 180 Z", class: "k-ink nofill", "stroke-width": 6 }, G);
      E("path", { d: "M190 330 q40 -60 84 -10 q36 -44 70 6 q12 56 -40 50 q-30 -26 -58 4 q-62 10 -56 -50 Z", class: "reg f-c k-ink", "stroke-width": 3 }, G);
      fx(G, 320, 660, "phagocyte", "im-n s-ink", "middle");
      this.vac = [E("circle", { cx: 440, cy: 300, r: 64, class: "s-bg k-dim", "stroke-width": 4 }, G), E("circle", { cx: 420, cy: 480, r: 64, class: "s-bg k-dim", "stroke-width": 4 }, G)];
      this.ba = E("g", {}, G); baton(this.ba, 0, 0, 1, 20); this.gr = E("g", {}, G); grappe(this.gr, 0, 0);
      fx(G, 800, 210, "espèce 1", "im-p s-ink", "middle"); fx(G, 800, 600, "espèce 2", "im-p s-ink", "middle");
      /* quatre images */
      G = J("phago"); const C4 = [[255, 235], [745, 235], [255, 530], [745, 530]], NOMS = ["adhésion", "ingestion", "digestion", "rejet des débris"];
      /** la cellule ; `bras` : un seul contour, avec deux avancées qui entourent la bactérie */
      const corps = (x, y, bras) => {
        const D = bras ? `M${x + 40} ${y - 70} Q${x + 146} ${y - 92} ${x + 142} ${y - 22} Q${x + 138} ${y - 2} ${x + 122} ${y - 14} Q${x + 122} ${y - 50} ${x + 60} ${y - 44} A92 92 0 0 1 ${x + 60} ${y + 44} Q${x + 122} ${y + 50} ${x + 122} ${y + 14} Q${x + 138} ${y + 2} ${x + 142} ${y + 22} Q${x + 146} ${y + 92} ${x + 40} ${y + 70} A92 92 0 1 1 ${x + 40} ${y - 70} Z` : `M${x + 72} ${y} A92 92 0 1 1 ${x - 112} ${y} A92 92 0 1 1 ${x + 72} ${y} Z`;
        E("path", { d: D, class: "cell" }, G); E("path", { d: D, class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, G); E("ellipse", { cx: x - 66, cy: y + 10, rx: 24, ry: 32, class: "reg f-c k-ink", "stroke-width": 3 }, G); };
      C4.forEach(([x, y], i) => { corps(x, y, i === 1); fx(G, x - 185, y - 60, String(i + 1), "im-g s-ink", "middle");
        if (i === 0) baton(G, x + 93, y, 0.8, 90);
        if (i === 1) baton(G, x + 96, y, 0.62, 90);
        if (i === 2) { E("circle", { cx: x + 22, cy: y, r: 42, class: "s-bg k-dim", "stroke-width": 4 }, G); [[4, -14], [34, -12], [12, 14], [40, 14], [22, -2]].forEach(([a, b], j) => E("rect", { x: x + a - 9, y: y + b - 5, width: 18, height: 10, rx: 5, class: "s-a", transform: `rotate(${j * 37} ${x + a} ${y + b})` }, G)); }
        if (i === 3) { [[106, -34], [122, 0], [104, 34], [148, -20], [150, 24]].forEach(([a, b], j) => E("rect", { x: x + a - 9, y: y + b - 5, width: 18, height: 10, rx: 5, class: "s-a", transform: `rotate(${j * 37} ${x + a} ${y + b})` }, G)); E("path", { d: `M${x + 60} ${y - 42} q-34 42 0 84`, class: "k-dim nofill", "stroke-width": 4 }, G); }
      });
      this.nm = NOMS.map((n, i) => fx(G, C4[i][0] - 10, C4[i][1] + 138, n, "im-n s-a", "middle"));
      this.nq = NOMS.map((_, i) => fx(G, C4[i][0] - 10, C4[i][1] + 138, "?", "im-n s-dim", "middle"));
      /* le macrophage qui montre un morceau */
      G = J("pont"); disque(G, 430, 390, 200); E("circle", { cx: 500, cy: 300, r: 56, class: "s-bg k-dim", "stroke-width": 4 }, G);
      [[480, 285], [515, 280], [490, 318], [525, 312]].forEach(([x, y], j) => { const q = E("g", { transform: `rotate(${j * 33} ${x} ${y})` }, G); forme(E, q, x, y, "barre", 10); });
      fleche(G, 556, 322, 608, 350, "dim", 5);
      support(G, 430, 390, 200, 80, "barre", { k: 1.7 });
      fx(G, 430, 655, "macrophage", "im-n s-ink", "middle"); fx(G, 740, 300, "support :", "im-p s-ink", "start"); fx(G, 740, 340, "CMH de", "im-p s-ink", "start"); fx(G, 740, 380, "classe II", "im-p s-ink", "start"); fx(G, 740, 440, "morceau", "im-p s-a", "start"); fx(G, 740, 478, "de bactérie", "im-p s-a", "start");
    },
    render() {
      const p = this.p, t = clamp(p.t, 0, 1), e = clamp(p.pep, 0, 1);
      this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      this.un.forEach((s) => { if (s.pep.length > 1) { show(s.pep[0], 1 - e * 2); show(s.pep[1], e * 2 - 1); } }); show(this.vir, p.vir);
      show(this.tr, p.r);
      const a = clamp(t * 1.7, 0, 1), b = clamp(t * 1.7 - 0.7, 0, 1);
      place(this.ba, lerp(800, 440, a), lerp(290, 300, a)); place(this.gr, lerp(800, 420, b), lerp(500, 480, b));
      show(this.vac[0], a * 5 - 4); show(this.vac[1], b * 5 - 4);
      this.nm.forEach((x, i) => { show(x, clamp((p.n - i) * 2 - 1, 0, 1)); show(this.nq[i], 1 - clamp((p.n - i) * 2, 0, 1)); });
    },
  });
}
