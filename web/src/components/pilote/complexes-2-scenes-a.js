/* eslint-disable */
// @ts-nocheck
/**
 * Scène `savoir` de « Nombres complexes, deuxième partie » : le test sur les angles orientés (7π/4 ramené dans
 * ]−π ; π]), puis trois rappels : les valeurs remarquables, |z| = OM, multiplier par i. Copie adaptée de la scène
 * `savoir` de la première partie. Aucune couleur écrite en dur ; tous les nombres sont CALCULÉS par complexes-2-outils.js.
 */
import { SAV, AS, REMARQ } from "./complexes-2-outils";

export function scenesA(ctx, O) {
const { E, show, scene } = ctx;
const { fx } = O;

scene("savoir", {
  p: { q: 0, qr: 0, r1: 0, r2: 0, r3: 0 },
  build(g) {
    this.ti = O.titre(g, "", "les angles orientés");
    this.qg = E("g", {}, g);
    fx(this.qg, 500, 270, `${AS(SAV.k)} ramené dans ]−π ; π]`, "t-big2 s-ink", "middle");
    fx(this.qg, 470, 390, "mesure principale :", "t-big2 s-ink", "end");
    this.qm = fx(this.qg, 494, 390, "?", "t-big2 s-ink");
    this.qa = fx(this.qg, 494, 390, AS(SAV.ok), "t-big2 s-a");
    const sans = (s) => s.replace(/<[^>]+>/g, "");
    const rem = REMARQ.map((r) => `${AS(r.k)} : ${sans(r.c)} et ${sans(r.s)}`).join(" ; ");
    const L = [[`cos et sin de ${REMARQ.map((r) => AS(r.k)).join(", ")}`, rem],
      ["|*z*| = *OM*", "le module est la distance de O au point M d’affixe *z*"],
      ["×*i* : un quart de tour autour de O", "multiplier par *i* fait tourner d’un quart de tour, sans agrandir"]];
    this.rs = L.map(([a, b], i) => { const rg = E("g", {}, g), y = 230 + i * 130; fx(rg, 500, y, a, "t-big2 s-ink", "middle"); fx(rg, 500, y + 38, b, "t-lab s-dim", "middle"); return rg; });
  },
  render() {
    const p = this.p;
    show(this.qg, p.q); show(this.qm, 1 - p.qr); show(this.qa, p.qr);
    [p.r1, p.r2, p.r3].forEach((v, i) => show(this.rs[i], v));
  },
});
}
