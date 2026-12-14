/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Génétique des populations », fin de leçon :
 *   · `generations` : la fréquence de b//b au fil des générations 0 à 10, un palier dévoilé de gauche à droite.
 *     Copie ADAPTÉE de la scène `adn` de « La méiose, la fécondation et les brassages » (meiose-scenes-b.js) :
 *     axes, graduations calculées, un tracé que `seg` révèle, une marche que `hl` surligne, des valeurs que `val`
 *     écrit sur les paliers. Les valeurs viennent de `UNE` (genetique-populations-outils.js), calculées par
 *     `generations()` : aucune n'est écrite ici.
 *       seg  l'abscisse atteinte, de 0 à 10 (0 : la génération 0 seule) ; hl 1 : la marche 0 → 1 en accent ;
 *       val  1 : la valeur écrite sur les paliers (la génération 0 est toujours écrite : c'est la donnée) ;
 *       ti, su  titre et sous-titre
 *   · `end` : le bilan (copie de la scène du même nom de `genetique-humaine`), les cinq lignes de `FIN`.
 * Couleurs : des classes seulement.
 */
import { UNE, FIN, fl } from "./genetique-populations-outils";

export function scenesC(ctx, O) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => Number(v).toFixed(1);

  const N = UNE.nGen, X0 = 160, DX = 78, Y0 = 560, H = 380;
  const X = (g) => X0 + g * DX, Y = (v) => Y0 - H * v;
  const Q = UNE.serieQ;
  scene("generations", {
    p: { seg: 0, hl: 0, val: 0, ti: "Une autre population d’étude", su: "fréquence de b//b, génération après génération" },
    build(g) {
      this.t = titre(g, "", "");
      // les axes et les repères : de 0 à 1 par cinquièmes (calculés)
      E("line", { x1: X0 - 20, x2: X0 - 20, y1: Y(1) - 20, y2: Y0, class: "k-ink", "stroke-width": 2 }, g);
      E("line", { x1: X0 - 20, x2: X(N) + 24, y1: Y0, y2: Y0, class: "k-ink", "stroke-width": 2 }, g);
      for (let k = 0; k <= 5; k++) {
        const v = k / 5;
        if (k > 0) E("line", { x1: X0 - 20, x2: X(N) + 24, y1: Y(v), y2: Y(v), class: "k-line", "stroke-width": 1.5, "stroke-dasharray": "3 6" }, g);
        fx(g, X0 - 32, Y(v) + 8, fl(v), "t-lab2 s-ink", "end", 24);
      }
      for (let k = 0; k <= N; k++) fx(g, X(k), Y0 + 34, String(k), "t-lab2 s-ink", "middle", 24);
      fx(g, X(N) + 24, Y0 + 72, "génération", "t-sous", "end", 22);
      fx(g, X0 - 20, Y(1) - 34, "fréquence de b//b", "t-sous", "start", 22);
      // le tracé, révélé de gauche à droite ; la marche 0 → 1 en accent ; les points ; les valeurs
      this.tr = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
      this.marche = E("line", { x1: X(0), y1: Y(Q[0]), x2: X(1), y2: Y(Q[1]), class: "k-a", "stroke-width": 9, "stroke-linecap": "round" }, g);
      this.pts = Q.map((v, k) => E("circle", { cx: X(k), cy: Y(v), r: k === 0 ? 8 : 6, class: "s-ink" }, g));
      this.v0 = fx(g, X(0) + 18, Y(Q[0]) - 16, fl(Q[0]), "t-lab2 s-ink", "start", 28);
      this.v1 = fx(g, X(1) + 4, Y(Q[1]) - 22, fl(Q[1]), "t-lab2 s-a", "middle", 28);
      this.vN = fx(g, X(N), Y(Q[N]) - 22, fl(Q[N]), "t-lab2 s-ink", "middle", 28);
    },
    render() {
      const p = this.p, xe = X(clamp(p.seg, 0, N));
      this.t.set(p.ti, p.su);
      let d = "";
      for (let k = 0; k <= N; k++) {
        if (X(k) <= xe) d += (k ? "L" : "M") + X(k) + " " + f1(Y(Q[k]));
        else { const t = (xe - X(k - 1)) / (X(k) - X(k - 1)); if (xe > X(k - 1)) d += "L" + f1(xe) + " " + f1(lerp(Y(Q[k - 1]), Y(Q[k]), t)); break; }
      }
      this.tr.setAttribute("d", d || `M${X(0)} ${f1(Y(Q[0]))}`);
      this.pts.forEach((c, k) => show(c, k === 0 ? 1 : clamp((p.seg - k) * 3 + 1, 0, 1)));
      show(this.marche, clamp(p.hl, 0, 1) * (p.seg >= 1 ? 1 : 0));
      show(this.v0, 1);
      show(this.v1, clamp(p.val, 0, 1) * (p.seg >= 1 ? 1 : 0));
      show(this.vN, clamp(p.val, 0, 1) * (p.seg >= N ? 1 : 0));
    },
  });

  /* ---------- ce que l'élève sait maintenant ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink", "start");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 170 + i * 100;
        E("text", { x: 90, y: y + 14, class: "t-cle s-ink", text: String(i + 1) }, gg);
        fx(gg, 140, y, l[0], i === FIN.length - 1 ? "t-lab2 s-a" : "t-lab2 s-ink", "start"); fx(gg, 140, y + 32, l[1], "t-lab2 s-dim gp-fin2", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
