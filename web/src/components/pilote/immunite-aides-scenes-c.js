/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La seconde dose », troisième partie :
 *   · `schema` : `machine` (la figure-clé : la défense en sept blocs ; chaque bloc a son paramètre, 1 : il travaille, 0 : en tirets ; `mq` : le nom de la mémoire caché),
 *     `gene` (`r` : les flèches de l'ADN à la protéine), `vih` (`n` : les repères nommés), `greffe` (`r` : qui attaque), `chaine` (`k`, `n`) ;
 *   · `end` : le bilan.
 * Copiées d'`immunite-reponse`, jeux nouveaux.
 */
import { CHAINE, clamp } from "./immunite-aides-outils.js";

const f1 = (v) => Number(v).toFixed(1);

export function scenesC(ctx, O, { FIN }) {
  const { E, scene } = ctx;
  const { fx, setFx, titre, show, fleche, coupe } = O;

  /* ============================== schema ============================== */
  const bloc = (g, x, y, w, h, t, cls = "im-p s-ink", bord = "k-ink") => { E("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 10, class: `s-bg ${bord}`, "stroke-width": 4 }, g); const L = coupe(t.replace(/ :/g, "\u202f:"), Math.floor((w - 20) / 17)); L.forEach((l, i) => fx(g, x, y + 10 + (i - (L.length - 1) / 2) * 34, l, cls, "middle")); };
  const vide = (g, x, y, w, h) => E("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 10, class: "nofill k-dim", "stroke-width": 3, "stroke-dasharray": "10 8" }, g);
  /** barré : la croix se pose à côté du bloc, son nom reste lisible */
  const croix = (g, x, y, w, h) => { [[1, 1], [1, -1]].forEach(([a, b]) => E("line", { x1: x - (w / 2) * a, y1: y - (h / 2) * b, x2: x + (w / 2) * a, y2: y + (h / 2) * b, class: "k-a", "stroke-width": 7, "stroke-linecap": "round" }, g)); };
  /** les blocs : centre, taille, texte ; les flèches qui y arrivent, et le bloc d’où part chacune (éteint, sa flèche l’est aussi) */
  const BLOCS = {
    mo: [500, 116, 300, 52, "moelle osseuse", [], []],
    lb: [170, 222, 210, 52, "LB", [[346, 130, 232, 192]], ["mo"]],
    lt4: [500, 222, 150, 52, "LT4", [[500, 144, 500, 194]], ["mo"]],
    lt8: [830, 222, 210, 52, "LT8", [[654, 130, 768, 192]], ["mo"]],
    aide: [0, 0, 0, 0, "", [[422, 222, 280, 222], [578, 222, 720, 222]], ["lt4", "lt4"]],
    ac: [170, 328, 280, 52, "anticorps", [[170, 250, 170, 300]], ["lb"]],
    ltc: [830, 328, 280, 52, "LTc", [[830, 250, 830, 300]], ["lt8"]],
    mem: [500, 412, 410, 52, "lymphocytes mémoire", [[272, 250, 408, 382], [728, 250, 592, 382]], ["lb", "lt8"]],
  };
  scene("schema", {
    p: { jeu: "machine", k: "bac19-deduire", n: 0, r: 0, mo: 1, lb: 1, lt4: 1, lt8: 1, aide: 1, ac: 1, ltc: 1, mem: 1, x4: 0, xm: 0, ser: 0, neu: 0, vac: 0, gre: 0, q: 0, mq: 0, pa: 0, pl: 0, tg: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      let G = J("machine"); this.m = {};
      for (const k in BLOCS) { const [x, y, w, h, t, F, D] = BLOCS[k], V = E("g", {}, G), P = E("g", {}, G); if (w) { vide(V, x, y, w, h); const v = fx(V, x, y + 10, t, "im-p s-dim", "middle"); if (k === "mem") this.mv = v; bloc(P, x, y, w, h, t, "im-n s-ink"); } const fl = F.map((f, i) => { const gg = E("g", {}, P); fleche(gg, ...f, k === "aide" ? "a" : "ink", 5); return [gg, D[i]]; }); this.m[k] = { V, P, fl }; }
      this.ai = fx(G, 500, 278, "interleukines", "im-p s-a", "middle"); this.x4 = E("g", {}, G); croix(this.x4, 612, 222, 44, 44); this.xm = E("g", {}, G); croix(this.xm, 686, 116, 44, 44);
      this.se = E("g", {}, G); fleche(this.se, 60, 426, 112, 360, "a", 7); fx(this.se, 22, 466, "sérum reçu", "im-n s-a", "start"); this.ne = E("g", {}, G); fx(this.ne, 500, 340, "toxine arrêtée", "im-n s-a", "middle"); this.va = E("g", {}, G); fleche(this.va, 98, 116, 140, 188, "a", 7); fx(this.va, 22, 98, "vaccin", "im-n s-a", "start");
      this.gr = E("g", {}, G); fleche(this.gr, 812, 116, 662, 116, "a", 7); fx(this.gr, 822, 126, "don", "im-n s-a", "start"); this.qq = E("g", {}, G); bloc(this.qq, 170, 328, 280, 52, "?", "im-g s-dim", "k-dim");
      /* sans les LT4 : il en reste, mais peu */
      this.pe = [["ac", 170, "peu d’anticorps", "pa"], ["ltc", 830, "peu de LTc", "pl"]].map(([k, x, t, q]) => { const gg = E("g", {}, G); bloc(gg, x, 328, 280, 52, t, "im-p s-dim", "k-dim"); fleche(gg, x, 250, x, 300, "ink", 3); return [k, q, gg]; });
      /* le schéma de synthèse : ce qui touche chaque bloc, posé l'un après l'autre */
      this.tg = [[500, 286, "VIH"], [22, 390, "allergie : IgE"], [500, 470, "vaccin"], [22, 430, "sérum"], [668, 100, "greffe de moelle"]].map(([x, y, t], i) => fx(G, x, y, t, "im-n s-a", i === 0 || i === 2 ? "middle" : "start"));
      /* le chemin de l'information */
      G = J("gene"); [[500, 200, "ADN"], [820, 420, "ARN"], [180, 420, "protéine"]].forEach(([x, y, t]) => bloc(G, x, y, 230, 80, t, "im-n s-ink")); this.gf = E("g", {}, G); fleche(this.gf, 590, 250, 750, 372, "a", 7); fleche(this.gf, 698, 420, 302, 420, "a", 7); this.gq = fx(G, 500, 350, "?", "im-g s-dim", "middle");
      /* le VIH, en coupe : cinq repères */
      G = J("vih"); const X = 330, Y = 275; for (let i = 0; i < 12; i++) E("path", { d: "M0 -150 L0 -176 M-12 -180 L12 -180", class: "k-ink", "stroke-width": 10, "stroke-linecap": "round", transform: `translate(${X} ${Y}) rotate(${i * 30 + 15})` }, G); E("circle", { cx: X, cy: Y, r: 146, class: "cell" }, G); E("circle", { cx: X, cy: Y, r: 146, class: "k-ink nofill", "stroke-width": 8 }, G); E("path", { d: `M${X - 62} ${Y - 84} L${X + 62} ${Y - 84} L${X + 38} ${Y + 92} L${X - 38} ${Y + 92} Z`, class: "s-bg k-ink", "stroke-width": 6, "stroke-linejoin": "round" }, G);
      [-52, -18].forEach((d) => E("path", { d: `M${X - 40} ${Y + d} q10 -16 20 0 t20 0 t20 0 t20 0`, class: "k-a nofill", "stroke-width": 6, "stroke-linecap": "round" }, G)); [[-14, 28], [16, 52]].forEach(([a, b]) => E("circle", { cx: X + a, cy: Y + b, r: 12, class: "s-ink" }, G));
      const R = [["la gp120", 120, 378, 105], ["l’enveloppe", 200, 460, 210], ["la capside", 280, 386, 250], ["l’ARN", 360, 372, 262], ["la transcriptase inverse", 440, 356, 330]]; this.vr = R.map(([t, y, x1, y1], i) => { const gg = E("g", {}, G); E("line", { x1, y1, x2: 556, y2: y - 10, class: "k-dim", "stroke-width": 3 }, gg); fx(gg, 566, y, `${i + 1}. ${t}`, "im-n s-ink", "start"); return fx(gg, 566, y, `${i + 1}. ${t}`, "im-n s-a", "start"); });
      /* qui attaque qui */
      G = J("greffe"); bloc(G, 500, 180, 660, 80, "moelle du malade : détruite", "im-p s-dim", "k-dim"); bloc(G, 235, 370, 370, 130, "le corps du malade, avec son CMH", "im-n s-ink"); bloc(G, 765, 370, 370, 130, "la moelle reçue, avec un autre CMH", "im-n s-ink"); this.rq = fx(G, 500, 384, "?", "im-g s-dim", "middle"); this.rf = E("g", {}, G); fleche(this.rf, 574, 370, 428, 370, "a", 9); fx(this.rf, 500, 500, "ses lymphocytes attaquent le malade", "im-n s-a", "middle");
      /* les chaînes à construire, sur trois rangées : 1 → 2, puis 3 dessous, 4 à sa gauche, 5 dessous */
      G = J("chaine"); this.ch = {};
      for (const k in CHAINE) { const K = E("g", {}, G), w = 440, xa = 250, xb = 750, P = [[xa, 0], [xb, 0], [xb, 1], [xa, 1], [xa, 2], [xb, 2]].map(([x, i]) => [x, 112 + i * 122]);
        this.ch[k] = { K, L: CHAINE[k].map((t, i) => { const [x, y] = P[i], gg = E("g", {}, K); vide(K, x, y, w, 84); bloc(gg, x, y, w, 84, t); if (i) { const [a, b] = P[i - 1], s = Math.sign(x - a); if (s) fleche(gg, a + (s * w) / 2 + s * 4, b, x - (s * w) / 2 - s * 4, y, "ink", 5); else fleche(gg, a, b + 44, x, y - 45, "ink", 5); } K.appendChild(gg); return gg; }) }; }
    },
    render() {
      const p = this.p, r = clamp(p.r, 0, 1); this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0);
      for (const k in this.m) { show(this.m[k].P, p[k]); show(this.m[k].V, 1 - p[k]); this.m[k].fl.forEach(([x, d]) => show(x, p[d])); } setFx(this.mv, p.mq ? "?" : "lymphocytes mémoire"); show(this.ai, p.aide * (1 - p.tg)); show(this.x4, p.x4); show(this.xm, p.xm); show(this.se, p.ser); show(this.ne, p.neu); show(this.va, p.vac); show(this.gr, p.gre); show(this.qq, p.q); if (p.q > 0) { show(this.m.ac.P, p.ac * (1 - p.q)); show(this.m.ac.V, (1 - p.ac) * (1 - p.q)); } this.pe.forEach(([k, q, x]) => { show(x, p[q]); if (p[q] > 0) { show(this.m[k].P, 1 - p[q]); show(this.m[k].V, 0); } });
      this.tg.forEach((x, i) => show(x, p.tg * clamp(p.n - i, 0, 1))); show(this.gf, r * 2 - 1); show(this.gq, 1 - r * 2); this.vr.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); show(this.rq, 1 - r * 2); show(this.rf, r * 2 - 1);
      for (const k in this.ch) { show(this.ch[k].K, k === p.k ? 1 : 0); this.ch[k].L.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); }
    },
  });

  /* ============================== end ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) { this.tt = fx(g, 70, 50, "Ce que tu as compris", "im-ti s-ink", "start"); this.items = FIN.map(([a, b], i) => { const gg = E("g", {}, g), y = 116 + i * 94; fx(gg, 70, y, String(i + 1), "im-g s-ink"); fx(gg, 130, y - 4, a, "im-n s-ink"); fx(gg, 130, y + 37, b, i === FIN.length - 1 ? "im-p s-a" : "im-p s-dim"); return gg; }); },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); show(g, o); g.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
