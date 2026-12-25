/* eslint-disable */
// @ts-nocheck
/**
 * « Une lave sous-marine à 2 634 m » : la scène `colonne` (patron : `schema` de « Les ordures ménagères »), des piles de roches lues de haut en bas ;
 * `bac` (patron : celle de « Une Terre à −18 °C »), des indices à relier à leur sens ; `end`, le bilan.
 */
import { PLANCHER_OCEAN, clamp, f1 } from "./geologie-chaines-outils.js";

/** trois piles trouvées sur des continents : une seule est complète, dans l'ordre */
export const PILES = [
  ["A", [["sed", "sédiments océaniques"], ["cous", "basalte en coussins"], ["gab", "gabbro"], ["cont", "granite"], ["cont", "gneiss"]]],
  ["B", [["sed", "sédiments océaniques"], ["cous", "basalte en coussins"], ["dol", "filons de dolérite"], ["gab", "gabbro"], ["man", "péridotite"]]],
  ["C", [["argile", "cendres d’un volcan"], ["volc", "andésite"], ["argile", "cendres d’un volcan"], ["volc", "andésite"], ["cont", "granite"]]],
];
/** 2017, rattrapage, document 2 : la lithosphère océanique de référence et la nappe de Poya */
export const DEUX = [
  ["lithosphère océanique", [["cous", "sédiments et basalte en coussins", 2], ["dol", "filons de dolérite", 1], ["gab", "gabbro", 1], ["man", "péridotite", 1]]],
  ["nappe de Poya", [["sed", "sédiments océaniques", 1], ["cous", "basalte en coussins", 1], ["dol", "filons de dolérite", 1], ["gab", "gabbro", 1], ["man", "péridotite", 1]]],
];

export function scenesC(ctx, O, { FIN = [], PAIRES = [] }) {
  const { E, scene } = ctx;
  const { fx, titre, show, fleche, bloc, zone } = O;

  scene("colonne", {
    p: { jeu: "seule", n: 0, r: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g); this.G = {};
      const S = (this.G.seule = E("g", {}, g)); E("rect", { x: 60, y: 120, width: 300, height: 560, class: "nofill k-dim", "stroke-width": 4, "stroke-dasharray": "14 10" }, S);
      this.c = PLANCHER_OCEAN.map((q, i) => { const gg = E("g", {}, S), y = 120 + i * 112; zone(gg, `M60 ${y} H360 V${y + 112} H60 Z`, q.k, 5); fx(gg, 390, y + 48, q.t, "ge-n s-ink"); fx(gg, 390, y + 88, q.f, "ge-p s-dim"); return gg; });
      const T = (this.G.trois = E("g", {}, g));
      this.t = PILES.map(([l, L], i) => { const x = 24 + i * 326; fx(T, x + 150, 152, l, "ge-g s-ink", "middle"); L.forEach(([k, t], j) => { const y = 176 + j * 98; zone(T, `M${x} ${y} H${x + 300} V${y + 98} H${x} Z`, k, 5); bloc(T, x + 150, y + 49, t, 15, "ge-n s-ink"); }); return E("rect", { x: x - 10, y: 104, width: 320, height: 574, rx: 12, class: "nofill k-a", "stroke-width": 6 }, T); });
      const D = (this.G.deux = E("g", {}, g));
      DEUX.forEach(([t, L], i) => { const x = i ? 540 : 40; fx(D, x + 210, 152, t, "ge-ti s-ink", "middle"); let y = 176; L.forEach(([k, n, h]) => { zone(D, `M${x} ${y} H${x + 420} V${y + 98 * h} H${x} Z`, k, 5); bloc(D, x + 210, y + 49 * h, n, 20, "ge-n s-ink"); y += 98 * h; }); });
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); for (const k in this.G) show(this.G[k], k === p.jeu ? 1 : 0); this.c.forEach((x, i) => show(x, clamp(p.n - i, 0, 1))); this.t.forEach((x, i) => show(x, i === 1 ? p.r : 0)); },
  });

  scene("bac", {
    p: { n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g);
      this.li = PAIRES.map((q, i) => { const y = 120 + i * 194, A = { x: 24, y, width: 440, height: 164, rx: 10 }; E("rect", { ...A, class: "cell", "stroke-width": 4 }, g); const on = E("rect", { ...A, class: "k-a nofill", "stroke-width": 6 }, g);
        bloc(g, 244, y + 82, q.cause, 25); const d = E("g", {}, g); fleche(d, 474, y + 82, 566, y + 82, "ink", 6); E("rect", { x: 576, y, width: 400, height: 164, rx: 10, class: "s-bg k-ink", "stroke-width": 4 }, d); bloc(d, 776, y + 82, q.mesure, 21); return { on, d }; });
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); this.li.forEach((x, i) => { show(x.d, clamp(p.n - i, 0, 1)); show(x.on, Math.round(p.n) === i ? 1 : 0); }); },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      this.tt = fx(g, 80, 90, "Ce que tu as compris", "ge-ti s-ink", "start");
      this.items = FIN.map(([a, b], i) => { const gg = E("g", {}, g), y = 190 + i * 128; fx(gg, 80, y, String(i + 1), "ge-g s-ink"); fx(gg, 140, y - 4, a, "ge-n s-ink"); fx(gg, 140, y + 36, b, i === FIN.length - 1 ? "ge-p s-a" : "ge-p s-dim"); return gg; });
    },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); show(g, o); g.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
