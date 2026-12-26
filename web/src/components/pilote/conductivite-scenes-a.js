/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La conductivité d'une solution », première partie : `solution`, le bécher de la leçon « Transformations non
 * totales » avec un jeu de plus : deux plaques, des ions qui se déplacent, un conductimètre. L'état se calcule depuis les
 * paramètres seuls (aller, retour et saut donnent la même image). Couleurs : des classes seulement.
 *
 *   duo  0 | 1        deux béchers (eau salée, acide chlorhydrique) au lieu d'un
 *   cat  'na' | 'h3o'   l'ion positif ; ani 'cl' | 'ho' | 'eth'   l'ion négatif ; paires 1 → 6 ; io 0 → 1  leur opacité
 *   ani2 '' | 'hcoo'   un second ion négatif, un sur deux (le sujet 2010, pendant la réaction)
 *   mol  '' | 'sucre' | 'acide'   les molécules, et om 0 → 1 leur opacité
 *   pl   0 → 1        les signes des plaques ;  tr 0 → 1  le chemin parcouru par les ions
 *   aff, aff2         l'afficheur : '' masqué, sinon le texte ; val 0 → 1 le montre
 *   el   0 → 1        les noms des ions sous le bécher
 */
import { NOM } from "./conductivite-outils";

const RANGS = [305, 349, 393, 437, 481, 525], DX = 110;

export function scenesA(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab } = O;

/** un ion : un disque (Na⁺), un triangle (H₃O⁺), un carré (ion négatif) ; son signe est dessiné */
function mkIon(parent, pos) {
  const g = E("g", {}, parent);
  const disc = E("circle", { r: 18, class: "f-b k-ink", "stroke-width": 2.5 }, g);
  const tri = E("path", { d: "M0 -23 L22 16 L-22 16 Z", class: "f-a k-a", "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
  const car = E("rect", { x: -17, y: -17, width: 34, height: 34, rx: 5, class: "s-bg k-ink", "stroke-width": 2.5 }, g);
  E("line", { x1: -8, x2: 8, y1: 2, y2: 2, class: "k-ink", "stroke-width": 3 }, g);
  const v = E("line", { x1: 0, x2: 0, y1: -6, y2: 10, class: "k-ink", "stroke-width": 3 }, g);
  return { g, poser(q, x, y, autre) { car.setAttribute("class", autre ? "f-a k-a" : "s-bg k-ink"); show(disc, pos && q !== "h3o" ? 1 : 0); show(tri, pos && q === "h3o" ? 1 : 0); show(car, pos ? 0 : 1); show(v, pos ? 1 : 0); g.setAttribute("transform", `translate(${x.toFixed(1)} ${y})`); } };
}
function mkMol(parent) {
  const g = E("g", {}, parent);
  const s = E("path", { d: "M-15 0 L-7.5 -13 L7.5 -13 L15 0 L7.5 13 L-7.5 13 Z", class: "s-dim" }, g);
  const a = E("g", {}, g); E("circle", { r: 15, class: "s-dim" }, a);
  return { g, s, a };
}
/** un bécher, ses deux plaques, ses ions, son conductimètre, autour de x = 0 */
function unite(parent) {
  const g = E("g", {}, parent);
  E("path", { d: "M-258 270 L-258 540 Q-258 560 -238 560 L238 560 Q258 560 258 540 L258 270 Z", class: "f-c" }, g);
  E("path", { d: "M-260 225 L-260 540 Q-260 562 -238 562 L238 562 Q260 562 260 540 L260 225", class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g);
  E("line", { x1: -258, x2: 258, y1: 270, y2: 270, class: "k-ink", "stroke-width": 2 }, g);
  [-1, 1].forEach((s) => { E("path", { d: `M${s * 165} 163 L${s * 200} 163 L${s * 200} 295`, class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g); E("rect", { x: s * 200 - 7, y: 290, width: 14, height: 246, class: "s-ink" }, g); });
  E("rect", { x: -165, y: 126, width: 330, height: 74, rx: 10, class: "s-bg k-ink", "stroke-width": 3 }, g);
  const val = lab(g, 0, 175, "", "cd-t s-ink", "middle", 34), cache = lab(g, 0, 175, "- - -", "s-c", "middle", 34);
  const sg = E("g", {}, g); lab(sg, -233, 415, "+", "cd-t s-ink", "middle", 40); lab(sg, 233, 415, "−", "cd-t s-ink", "middle", 40);
  const mols = Array.from({ length: 12 }, () => mkMol(g)), cats = Array.from({ length: 6 }, () => mkIon(g, true)), anis = Array.from({ length: 6 }, () => mkIon(g, false));
  return { g, regler(p, aff) {
    const n = Math.round(p.paires), d = DX * clamp(p.tr, 0, 1);
    cats.forEach((c, i) => { show(c.g, i < n ? p.io : 0); c.poser(p.cat, [-150, 0][i % 2] + d, RANGS[2 * Math.floor(i / 2)]); });
    anis.forEach((c, i) => { show(c.g, i < n ? p.io : 0); c.poser(p.ani, [150, 0][i % 2] - d, RANGS[2 * Math.floor(i / 2) + 1], p.ani2 && i % 2); });
    mols.forEach((m, i) => { show(m.g, p.mol ? p.om : 0); show(m.s, p.mol === "sucre" ? 1 : 0); show(m.a, p.mol === "acide" ? 1 : 0); m.g.setAttribute("transform", `translate(${[-75, 75][i % 2]} ${RANGS[Math.floor(i / 2)]})`); });
    show(sg, p.pl);
    setFx(val, aff || ""); const o = aff ? clamp(p.val, 0, 1) : 0; show(val, o); show(cache, 1 - o);
  } };
}

scene("solution", {
  p: { duo: 0, cat: "na", ani: "cl", paires: 6, mol: "", om: 0, pl: 0, tr: 0, aff: "", aff2: "", val: 0, el: 1, io: 1, ani2: "", t: "", s: "" },
  build(g) {
    this.ti = titre(g, "", "");
    this.u = [unite(g), unite(g)];
    this.noms = [lab(g, 0, 0, "", "cd-t s-ink", "middle", 32), lab(g, 0, 0, "", "cd-t s-ink", "middle", 32)];
    this.leg = E("g", {}, g);
    this.lc = mkIon(this.leg, true); this.la = mkIon(this.leg, false); this.lm = mkMol(this.leg); this.l2 = mkIon(this.leg, false);
    this.lt = [0, 1, 2].map(() => lab(this.leg, 0, 632, "", "s-ink", "start", 32));
  },
  render() {
    const p = this.p, duo = p.duo > 0.5, [a, b] = this.u;
    a.g.setAttribute("transform", duo ? "translate(258 22) scale(0.86)" : "translate(500 20)"); b.g.setAttribute("transform", "translate(742 22) scale(0.86)");
    show(b.g, duo ? 1 : 0);
    a.regler(duo ? { ...p, cat: "na", ani: "cl" } : p, p.aff); b.regler({ ...p, cat: "h3o", ani: "cl" }, p.aff2);
    this.noms.forEach((t, i) => { show(t, duo ? 1 : 0); t.setAttribute("x", i ? 742 : 258); t.setAttribute("y", 560); });
    setFx(this.noms[0], `${NOM.na} et ${NOM.cl}`); setFx(this.noms[1], `${NOM.h3o} et ${NOM.cl}`);
    show(this.leg, duo ? 0 : p.el);
    const m = p.mol && p.om > 0.5, tr = m || p.ani2, L = !tr ? [320, 600, 640] : p.mol === "acide" ? [190, 390, 640] : [240, 440, 640], y = 621;
    this.lc.poser(p.cat, L[0], y); this.la.poser(p.ani, L[1], y); show(this.lm.g, m ? 1 : 0); show(this.l2.g, p.ani2 ? 1 : 0); this.l2.poser(p.ani2, L[2], y, true);
    show(this.lm.s, p.mol === "sucre" ? 1 : 0); show(this.lm.a, p.mol === "acide" ? 1 : 0); this.lm.g.setAttribute("transform", `translate(${L[2]} ${y})`);
    [NOM[p.cat] || "", NOM[p.ani] || "", p.ani2 ? NOM[p.ani2] : p.mol === "sucre" ? "sucre" : "CH_{3}COOH"].forEach((s, i) => { setFx(this.lt[i], s); this.lt[i].setAttribute("x", L[i] + 34); show(this.lt[i], i < 2 || tr ? 1 : 0); });
    this.ti.set(p.t, p.s);
  },
});
}
