/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'information génétique : mitose, ADN, réplication », fin de leçon :
 *   · `bac` : les exercices types (une courbe d'ADN en UA et trois cellules a, b, c d'un animal à 2n = 6 ; puis le second :
 *     trois modèles de copie et les bandes des générations 0 à 3) ;
 *   · `end` : ce que l'élève a compris.
 * Les cellules sont dessinées par `dessinCellule` (mitose-adn-outils.js), les mêmes primitives que celles des exercices.
 * Aucune couleur écrite en dur.
 */
import { BAC_N, BAC_N2, UA_G1, UA_G2, GENS, bandes, posBande, dessinCellule, poser, decrit, clamp } from "./mitose-adn-outils";
import { dessinerModele } from "./mitose-adn-scenes-c";

const f1 = (v) => Number(v).toFixed(1);

export function scenesD(ctx, O, FIN) {
  const { E, show, scene } = ctx;
  const { fx, titre } = O;

  /* ---------- l'exercice type : la courbe d'ADN et trois cellules ---------- */
  const PTS = [[120, UA_G1], [240, UA_G1], [310, UA_G2], [470, UA_G2], [500, UA_G1], [640, UA_G1]];
  const Yb = (v) => 330 - 8 * v;
  const CELS = [{ l: "a", phase: "prophase", x: 80 }, { l: "b", phase: "metaphase", x: 380 }, { l: "c", phase: "anaphase", x: 680 }];
  const MARQ = { a: [380, UA_G2], b: [440, UA_G2] };
  const X0 = 270, WS = 670;
  scene("bac", {
    p: { doc: 0, e1: 0, e2: 0, ex2: 0 },
    build(g) {
      this.ti = titre(g, "Exercice type : ce n’est pas un sujet du bac", `animal à 2*n* = ${BAC_N2} : la quantité d’ADN, puis trois cellules`);
      this.d = E("g", {}, g);
      fx(this.d, 60, 140, "Document 1 : quantité d’ADN par cellule (UA)", "t-lab2 s-ink", "start");
      E("line", { x1: 100, x2: 100, y1: 154, y2: 330, class: "k-ink", "stroke-width": 2 }, this.d);
      E("line", { x1: 100, x2: 900, y1: 330, y2: 330, class: "k-ink", "stroke-width": 2 }, this.d);
      [UA_G1, UA_G2].forEach((v) => { E("line", { x1: 100, x2: 900, y1: Yb(v), y2: Yb(v), class: "k-line", "stroke-width": 1.5, "stroke-dasharray": "3 6" }, this.d); fx(this.d, 90, Yb(v) + 7, String(v), "t-lab2 s-ink", "end"); });
      fx(this.d, 900, 356, "temps", "t-sous", "end");
      E("path", { d: PTS.map(([x, v], i) => (i ? "L" : "M") + x + " " + Yb(v)).join(""), class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, this.d);
      fx(this.d, 60, 392, `Document 2 : trois cellules d’un animal à 2*n* = ${BAC_N2}`, "t-lab2 s-ink", "start");
      this.lt = CELS.map(({ l, phase, x }) => {
        poser(E, this.d, dessinCellule(phase, BAC_N, { W: 270, H: 170 }), x, 404, 1);
        return fx(this.d, x - 12, 498, l, "t-cle s-ink", "end");
      });
      // les marques sur la courbe (révélées avec la réponse)
      this.m = E("g", {}, g);
      Object.entries(MARQ).forEach(([l, [x, v]]) => { E("circle", { cx: x, cy: Yb(v), r: 9, class: "s-a" }, this.m); fx(this.m, x, Yb(v) + 34, l, "t-lab s-a", "middle"); });
      // la grille sous chaque cellule : nombre, position, chromatides
      this.e = E("g", {}, g);
      CELS.forEach(({ phase, x }) => { const D = decrit(phase, BAC_N); [D.nb, D.pos, D.chromatides].forEach((t, j) => fx(this.e, x + 135, 614 + 32 * j, t, "t-lab s-ink", "middle")); });
      /* le second exemple : trois modèles, puis les bandes observées */
      this.x2 = E("g", {}, g);
      [["conservatif", 100], ["semi-conservatif", 400], ["dispersif", 700]].forEach(([nom, x], i) => {
        fx(this.x2, x + 100, 148, nom, "t-lab s-ink", "middle");
        dessinerModele(E, this.x2, ["conservatif", "semi", "dispersif"][i], { x, y: 226, w: 200, petit: true, pas: 24 });
      });
      E("rect", { x: 340, y: 108, width: 34, height: 12, rx: 3, class: "s-ink" }, this.x2); fx(this.x2, 384, 120, "brin ancien", "t-sous", "start");
      E("rect", { x: 540, y: 108, width: 34, height: 12, rx: 3, class: "s-a" }, this.x2); fx(this.x2, 584, 120, "brin neuf", "t-sous", "start");
      [[0, "léger"], [0.5, "intermédiaire"], [1, "lourd"]].forEach(([pos, t]) => fx(this.x2, posBande(pos, X0, WS), 342, t, "t-lab s-ink", "middle"));
      GENS.forEach((n) => {
        const y = 400 + n * 62;
        E("rect", { x: X0, y: y - 24, width: WS, height: 48, rx: 6, class: "cell" }, this.x2);
        fx(this.x2, 60, y + 7, `génération ${n}`, "t-lab s-ink", "start");
        bandes(n, "semi").forEach((b) => {
          const h = 8 + 32 * b.part;
          E("rect", { x: f1(posBande(b.pos, X0, WS) - 28), y: f1(y - h / 2), width: 56, height: f1(h), rx: 3, class: b.pos === 1 ? "s-ink" : b.pos === 0.5 ? "s-a" : "s-dim" }, this.x2);
        });
      });
    },
    render() {
      const p = this.p, x2 = clamp(p.ex2, 0, 1);
      this.ti.set(x2 > 0.5 ? "Second exercice type : à toi" : "Exercice type : ce n’est pas un sujet du bac", x2 > 0.5 ? "des bactéries ^{15}N transférées sur ^{14}N" : `animal à 2*n* = ${BAC_N2} : la quantité d’ADN, puis trois cellules`);
      show(this.d, p.doc * (1 - x2)); show(this.e, p.e1 * (1 - x2)); show(this.m, p.e2 * (1 - x2)); show(this.x2, x2);
    },
  });

  /* ---------- ce que l'élève sait maintenant ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink", "start");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 170 + i * 100;
        E("text", { x: 90, y: y + 14, class: "t-cle s-dim", text: String(i + 1) }, gg);
        fx(gg, 140, y, l[0], "ma-f1 s-ink", "start"); fx(gg, 140, y + 32, l[1], "ma-f2 s-dim", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
