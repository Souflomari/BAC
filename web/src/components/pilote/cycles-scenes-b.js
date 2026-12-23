/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La poussière de la fougère », seconde moitié :
 *   · `vignettes` : trois dessins, dont un seul est un cycle chromosomique ;
 *   · `feuille`   : la feuille de l'élève (aucune roue), puis les phrases à écrire ;
 *   · `allo`, `coelo`, `helix`, `anti` : les documents des quatre sujets, redessinés au trait d'après
 *     docs/sujets/svt/cycles-de-developpement.md, puis la figure du corrigé ;
 *   · `end`       : ce que l'élève a compris.
 * Aucun document ne porte n, 2n, « méiose » ni « fécondation » : c'est ce que l'élève cherche.
 */
import { PAL_SCENE as C, chemin, traceRoue, fleche, cellule, fougere, lame, clamp } from "./cycles-outils";
import { creerRoue, placer, legendeTraits } from "./cycles-scenes-a";

const f = (v) => Number(v).toFixed(1);
/** Un thalle d'Allomyces : rhizoïdes, tronc, branches ; `paires` : deux renflements bout à bout, sinon un seul, sombre. */
function thalle(x, y, H, paires) {
  const T = (d, w) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w}" stroke-linecap="round"/>`;
  let s = [-0.2, -0.08, 0.06, 0.2].map((q) => T(`M${f(x)} ${f(y)}q${f(q * H * 0.5)} ${f(H * 0.07)} ${f(q * H)} ${f(H * 0.17)}`, 2.5)).join("") + T(`M${f(x)} ${f(y)}L${f(x)} ${f(y - 0.34 * H)}`, 9);
  [[-0.36, -0.72], [-0.13, -0.92], [0.12, -0.84], [0.36, -0.66]].forEach(([a, b]) => {
    const ex = x + a * H, ey = y + b * H, h = Math.atan2(b + 0.34, a);
    s += T(`M${f(x)} ${f(y - 0.32 * H)}Q${f(x + a * H * 0.35)} ${f(y + (b + 0.16) * H * 0.75)} ${f(ex)} ${f(ey)}`, 4.5);
    const o = (d, rx, ry, fill) => `<ellipse cx="${f(ex + d * Math.cos(h))}" cy="${f(ey + d * Math.sin(h))}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${f((h * 180) / Math.PI)} ${f(ex + d * Math.cos(h))} ${f(ey + d * Math.sin(h))})" fill="${fill}" stroke="${C.ink}" stroke-width="3"/>`;
    s += paires ? o(H * 0.05, H * 0.06, H * 0.045, C.cell) + o(H * 0.145, H * 0.04, H * 0.036, C.cell) : o(H * 0.06, H * 0.07, H * 0.05, C.ink);
  });
  return s;
}
const germe = (x, y) => `<path d="M${x} ${y}q-6 -26 4 -52M${x} ${y}q-14 8 -20 24M${x} ${y}q2 12 0 26M${x} ${y}q12 8 20 22" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linecap="round"/><circle cx="${x}" cy="${y}" r="13" fill="${C.cell}" stroke="${C.ink}" stroke-width="3"/>`;
const sac = (x, y, rx, ry, r = 9) => { let s = `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${C.cell}" stroke="${C.ink}" stroke-width="4"/>`; for (let b = -ry + r * 1.7; b < ry - r; b += r * 2.2) for (let a = -rx + r * 1.6; a < rx - r; a += r * 2.2) if ((a / (rx - r)) ** 2 + (b / (ry - r)) ** 2 < 0.95) s += `<circle cx="${f(x + a)}" cy="${f(y + b)}" r="${r * 0.62}" fill="none" stroke="${C.ink}" stroke-width="2"/>`; return s; };
/** Une algue rouge : un axe dressé, des rameaux courbés, comme un petit sapin. */
function algue(x, y, H, boules) {
  let s = `<path d="M${x} ${y}V${f(y - H)}" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/>`;
  for (let i = 1; i <= 6; i++) { const yy = y - H * (0.1 + 0.125 * i), l = H * 0.36 * (1 - i * 0.11); [-1, 1].forEach((c) => { s += `<path d="M${x} ${f(yy)}Q${f(x + c * l * 0.8)} ${f(yy)} ${f(x + c * l)} ${f(yy - l * 0.6)}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`; if (boules && i % 2) s += [0.55, 0.78].map((q) => `<circle cx="${f(x + c * l * q)}" cy="${f(yy - l * 0.22 - 6)}" r="6" fill="${C.cell}" stroke="${C.ink}" stroke-width="2.5"/>`).join(""); }); }
  return s;
}
const boite = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${C.dim}" stroke-width="2.5"/>`;
const rappel = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${C.dim}" stroke-width="2.2"/>`;

export function scenesB(ctx, O, FIN) {
  const { E, show, scene } = ctx;
  const { fx, setFx } = O;
  const dessin = (parent, s) => { const g = E("g", {}, parent); g.innerHTML = s; return g; };
  const mots = (g, L, cls = "cy-p s-ink") => L.forEach(([x, y, t, a]) => fx(g, x, y, t, cls, a || "middle"));

  /* ---------- quel dessin rendre ? ---------- */
  scene("vignettes", {
    p: { nom: 0 },
    build(g) {
      [175, 500, 825].forEach((x, i) => { E("rect", { x: x - 150, y: 160, width: 300, height: 320, class: "cy-cadre" }, g); fx(g, x, 140, `dessin ${i + 1}`, "cy-nom s-ink", "middle"); });
      dessin(g, cellule(265, 300, 15) + fougere(175, 440, 90, C, { w: 2 }) + cellule(85, 330, 13) + lame(175, 212, 66, C, { w: 2.5 }) + cellule(250, 226, 11) + cellule(276, 236, 11)
        + fleche(262, 322, 215, 400, -14) + fleche(135, 410, 92, 352, -12) + fleche(90, 310, 138, 236, -12) + fleche(212, 208, 236, 214, -3) + fleche(268, 252, 268, 282, 0));
      dessin(g, traceRoue({ cx: 490, cy: 320, R: 92, k: 0.6, m: 0.5 }, C)); fx(g, 490, 282, "*n*", "cy-let s-ink", "middle"); fx(g, 490, 386, "2*n*", "cy-let s-ink", "middle");
      dessin(g, `<circle cx="825" cy="320" r="118" fill="${C.cell}" stroke="${C.ink}" stroke-width="4"/><path d="M825 214V426" stroke="${C.dim}" stroke-width="2.5" stroke-dasharray="7 8"/>`
        + [[280, 40], [358, 26]].map(([y, l]) => [-1, 1].map((c) => `<g stroke="${C.ink}" stroke-width="8" stroke-linecap="round"><path d="M${825 + c * 30 - l / 2} ${y - 9}h${l}M${825 + c * 30 - l / 2} ${y + 9}h${l}"/></g><circle cx="${825 + c * 30}" cy="${y}" r="7" fill="${C.ink}"/>`).join("")).join(""));
      this.n = E("g", {}, g);
      mots(this.n, [[175, 530, "cycle de"], [175, 566, "développement"], [500, 530, "cycle"], [500, 566, "chromosomique"], [825, 530, "une seule"], [825, 566, "division"]], "cy-nom s-ink");
    },
    render() { show(this.n, this.p.nom); },
  });

  /* ---------- la feuille de l'élève ---------- */
  const PAGES = {
    pause: { t: "De mémoire", l: [["cellule-œuf", 0], ["un premier corps, en 2*n*", 1], ["méiose", 1], ["un second corps, en *n*", 1], ["gamètes", 1]] },
    justif: { t: "Une phrase pour chaque type", l: [["diplophasique", 1, "b"], ["« La fécondation suit immédiatement la méiose. »", 1], ["haplophasique", 1, "b"], ["« la méiose suit immédiatement la fécondation »", 1], ["haplodiplophasique", 1, "b"], ["une génération « gamétogène haploïde", 1], ["et une génération sporogène diploïde »", 1]] },
    spore: { t: "Une spore", l: [["une spore, en *n*", 1], ["elle germe seule", 1], ["mitoses : le nombre est gardé", 1], ["un corps, en *n*", 1]] },
  };
  scene("feuille", {
    p: { page: "pause", rv: 0 },
    build(g) {
      E("rect", { x: 90, y: 60, width: 820, height: 600, class: "cy-cadre" }, g);
      this.cr = dessin(g, `<g transform="translate(800 560) rotate(-50)"><path d="M0 0L26 -11H170V11H26Z" fill="${C.cell}" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/><path d="M0 0L11 -4.6V4.6Z" fill="${C.ink}"/></g>`);
      this.P = Object.fromEntries(Object.entries(PAGES).map(([k, { t, l }]) => { const gg = E("g", {}, g); fx(gg, 140, 130, t, "cy-nom s-dim"); let y = 146; return [k, { gg, L: l.map(([x, v, b]) => { y += b ? 66 : l.length > 5 ? 44 : 74; return { v, t: fx(gg, 140, y, x, b ? "cy-nom s-ink" : "cy-p s-ink") }; }) }]; }));
    },
    render() { const p = this.p; Object.entries(this.P).forEach(([k, { gg, L }]) => { show(gg, k === p.page ? 1 : 0); L.forEach(({ v, t }) => show(t, v ? p.rv : 1)); }); show(this.cr, p.page === "justif" ? 1 - p.rv : 1); },
  });

  /* ---------- la figure d'un corrigé : la roue et ses lettres ---------- */
  function figure(g, o, L, leg) {
    const q = E("g", {}, g), geo = { cx: 500, cy: 340, R: 195, k: 0.95, ...o }, P = chemin(geo);
    creerRoue(E, q).set(geo);
    L.forEach(([t, s, d, a]) => placer(fx(q, 0, 0, t, "cy-nom s-ink"), P, s, d, geo.cx, a));
    legendeTraits(E, fx, q, 150, 690, 380, ...(leg || [])); return q;
  }

  /* ---------- 2026 normale : Allomyces ---------- */
  // le document du sujet : la scène `allo`, et la roue tant que l'élève n'a pas tracé son cercle
  const docAllo = (q) => {
    dessin(q, thalle(138, 590, 232, true) + thalle(850, 580, 240, false)
      + sac(250, 190, 40, 52) + sac(250, 100, 27, 34, 8)
      + cellule(420, 84, 23, C, { fl: -2.8 }) + cellule(420, 220, 23, C, { fl: 2.8 }) + cellule(580, 150, 35, C, { nx: 2 }) + cellule(745, 150, 30)
      + germe(880, 262) + sac(610, 540, 54, 78, 10) + cellule(440, 540, 25, C, { fl: 0.3 }) + germe(300, 560)
      // les treize flèches du document
      + fleche(95, 338, 205, 228, 14) + fleche(218, 410, 255, 256, -10) + fleche(284, 92, 372, 80, 10) + fleche(296, 206, 372, 216, -6)
      + fleche(452, 92, 546, 128, 8) + fleche(452, 212, 546, 172, -8) + fleche(622, 150, 708, 150) + fleche(780, 158, 862, 206, 14)
      + fleche(884, 300, 874, 336, 0) + fleche(768, 408, 660, 480, 22) + fleche(552, 546, 490, 542) + fleche(406, 542, 334, 552) + fleche(270, 580, 166, 596, -10));
    mots(q, [[150, 680, "Thalle (II)"], [850, 680, "Thalle (I)"], [208, 88, "Structure (B₂)", "end"], [196, 200, "Structure (B₁)", "end"], [420, 42, "Cellule (b₂)"], [420, 284, "Cellule (b₁)"], [745, 98, "Cellule (c)"], [610, 664, "Structure A"], [440, 610, "Cellule (a)"]]);
  };
  ctx.cyDocAllo = docAllo;
  scene("allo", {
    p: { doc: 1, uni: 0 },
    build(g) {
      this.d = E("g", {}, g); docAllo(this.d);
      this.u = E("g", {}, g); E("circle", { cx: 580, cy: 150, r: 52, class: "k-a nofill", "stroke-width": 5 }, this.u);
      fx(this.u, 580, 234, "l’union", "cy-nom s-a", "middle");
    },
    render() { show(this.d, this.p.doc); show(this.u, this.p.uni); },
  });

  /* ---------- 2025 normale : Coelomomyces, un document sans flèche ---------- */
  scene("coelo", {
    p: { doc: 1, vrac: 0, sch: 0, fig: 0 },
    build(g) {
      this.d = E("g", {}, g);
      const seg = [0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="830" cy="${150 + i * 62}" rx="${[42, 56, 60, 58, 50, 38][i]}" ry="36" fill="${C.cell}" stroke="${C.ink}" stroke-width="3.5"/>`).join("");
      dessin(this.d, `<path d="M170 300Q120 230 60 250M210 300Q260 230 320 250" fill="none" stroke="${C.ink}" stroke-width="3.5"/><path d="M190 560V640M190 640L160 676M190 640L220 676" stroke="${C.ink}" stroke-width="9" fill="none"/><ellipse cx="190" cy="430" rx="88" ry="140" fill="${C.cell}" stroke="${C.ink}" stroke-width="4"/>`
        + `<ellipse cx="160" cy="410" rx="17" ry="34" fill="${C.ink}"/><ellipse cx="220" cy="410" rx="17" ry="34" fill="${C.ink}"/>`
        + [148, 166, 214, 232].map((x) => `<path d="M${x} 462q6 28 0 56" stroke="${C.ink}" stroke-width="5" fill="none"/><circle cx="${x}" cy="526" r="7" fill="${C.bg}" stroke="${C.ink}" stroke-width="2.5"/>`).join("")
        + cellule(165, 334, 9, C, { fl: 2.5, w: 2 }) + cellule(200, 326, 9, C, { fl: -0.6, w: 2 }) + cellule(216, 346, 9, C, { w: 2 }) + cellule(232, 346, 9, C, { w: 2 })
        + cellule(100, 130, 17, C, { fl: 1.2 }) + cellule(180, 130, 17, C, { fl: 1.6 }) + cellule(330, 130, 26, C, { fl: 1.9 }) + cellule(382, 130, 26, C, { fl: 1.2 }) + cellule(560, 130, 30, C, { fl: 1.5 })
        + seg + cellule(782, 122, 13, C, { fl: 3.6, w: 2.5 })
        + `<ellipse cx="830" cy="196" rx="9" ry="14" fill="${C.ink}"/><path d="M830 236v40" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/><path d="M808 316l22 14 22 -16M830 330v24M806 376l24 18 26 -20M830 394l-16 24M830 394l18 26" stroke="${C.ink}" stroke-width="9" stroke-linecap="round" fill="none"/>`
        + [[812, 452], [840, 448], [828, 474]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="14" fill="${C.bg}" stroke="${C.ink}" stroke-width="4"/>`).join("")
        + `<ellipse cx="720" cy="610" rx="36" ry="48" fill="${C.cell}" stroke="${C.ink}" stroke-width="10"/><ellipse cx="840" cy="610" rx="36" ry="48" fill="${C.ink}" stroke="${C.ink}" stroke-width="10"/><path d="M700 566l20 24 20 -24" fill="${C.bg}" stroke="${C.ink}" stroke-width="4"/>`
        + [[690, 536], [716, 524], [744, 534]].map(([x, y]) => cellule(x, y, 9, C, { fl: -1.5, w: 2 })).join("") + cellule(500, 580, 25, C, { fl: 0.4 }) + cellule(262, 594, 13, C, { fl: 0.3, w: 2.5 })
        + rappel(70, 392, 146, 406) + rappel(70, 498, 146, 490) + rappel(900, 384, 846, 384) + rappel(780, 690, 736, 662) + rappel(780, 690, 826, 662));
      mots(this.d, [[340, 676, "Crustacé"], [54, 400, "A", "end"], [54, 506, "D", "end"], [100, 92, "a"], [180, 92, "a'"], [330, 86, "a"], [382, 86, "a'"], [560, 82, "b"], [830, 76, "Larve d’insecte"], [912, 393, "B", "start"], [780, 716, "C"], [500, 536, "d"]]);
      // les lettres en vrac, sans flèche
      this.v = E("g", {}, g);
      [["B", 250, 200], ["a'", 640, 170], ["D", 450, 290], ["d", 800, 300], ["A", 180, 420], ["b", 610, 430], ["C", 380, 540], ["a", 790, 550]].forEach(([t, x, y]) => { E("circle", { cx: x, cy: y, r: 44, class: "cy-rep" }, this.v); fx(this.v, x, y + 11, t, "cy-let s-ink", "middle"); });
      // le schéma du corrigé
      this.s = E("g", {}, g);
      const N = { A: [230, 330], a: [390, 170], "a'": [390, 300], b: [610, 200], B: [770, 340], C: [710, 520], d: [500, 600], D: [290, 510] };
      dessin(this.s, [["A", "a"], ["A", "a'"], ["a", "b"], ["a'", "b"], ["b", "B"], ["B", "C"], ["C", "d"], ["d", "D"], ["D", "A"]].map(([p, q]) => { const [x1, y1] = N[p], [x2, y2] = N[q], L = Math.hypot(x2 - x1, y2 - y1), X = (x2 - x1) / L, Y = (y2 - y1) / L; return fleche(x1 + 38 * X, y1 + 38 * Y, x2 - 38 * X, y2 - 38 * Y, 0, C, { w: 4, k: p === "C" ? "a" : "ink" }); }).join(""));
      Object.entries(N).forEach(([t, [x, y]]) => fx(this.s, x, y + 11, t, "cy-let s-ink", "middle"));
      fx(this.s, 520, 130, "Fécondation", "cy-nom s-ink", "middle"); fx(this.s, 640, 608, "Méiose", "cy-nom s-a", "start");
      this.f = figure(g, { m: 0.5 }, [["Mycélium D (*n*)", 0.75, 34], ["Mycélium B (2*n*)", 0.25, 56], ["Méiose", 0.485, 46], ["d", 0.565, 50], ["a'", 0.93, -34, "end"], ["a", 0.935, 74, "start"], ["Fécondation", 0, 74], ["b", 0.035, -30, "end"]]);
    },
    render() { const p = this.p; show(this.d, p.doc); show(this.v, p.vrac); show(this.s, p.sch); show(this.f, p.fig); },
  });

  /* ---------- 2023 rattrapage : Helix pomatia, un document sans flèche ---------- */
  scene("helix", {
    p: { doc: 1, fig: 0 },
    build(g) {
      this.d = E("g", {}, g);
      const bord = [[196, 214, 15], [262, 176, 19], [345, 150, 15], [440, 136, 21], [540, 134, 16], [640, 150, 19], [175, 470, 18], [230, 540, 15], [330, 580, 20], [430, 596, 15], [790, 470, 17], [820, 380, 15]];
      dessin(this.d, `<path d="M150 330C120 190 300 110 480 108C680 104 860 170 866 330C872 500 720 610 500 622C300 632 178 520 150 330Z" fill="${C.cell}" stroke="${C.ink}" stroke-width="5"/>` + bord.map(([x, y, r]) => cellule(x, y, r, C, { w: 2.5 })).join("")
        + [[300, 300], [336, 280], [326, 326], [362, 312], [300, 262]].map(([x, y]) => cellule(x, y, 20, C, { w: 3 })).join("") + [[398, 296], [400, 330], [372, 346], [412, 264]].map(([x, y]) => cellule(x, y, 13, C, { w: 2.5 })).join("")
        + [0, 1, 2, 3, 4, 5].map((i) => { const x = 376 + i * 20; return `<path d="M${x} 540l-7 -26h14Z" fill="${C.ink}"/><path d="M${x} 514q9 -38 0 -70t4 -62" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`; }).join("")
        + cellule(720, 198, 20, C, { w: 3.5 }) + `<path d="M812 236L838 330L676 326Q720 250 812 236Z" fill="${C.bg}" stroke="${C.ink}" stroke-width="4.5" stroke-linejoin="round"/><circle cx="772" cy="296" r="21" fill="${C.ink}"/>` + cellule(650, 556, 36, C, { w: 4 })
        + rappel(110, 262, 282, 298) + rappel(110, 400, 390, 334) + rappel(110, 640, 372, 530) + rappel(890, 150, 740, 194) + rappel(900, 300, 820, 300) + rappel(840, 640, 684, 566));
      mots(this.d, [[100, 268, "a₁", "end"], [100, 410, "a₂", "end"], [100, 654, "a₃", "end"], [900, 156, "b₁", "start"], [910, 310, "b₃", "start"], [850, 654, "b₂", "start"]], "cy-let s-ink");
      fx(this.d, 500, 690, "un tubule coupé en travers", "cy-p s-dim", "middle");
      this.f = figure(g, { cx: 470, m: 0.9, ext: 1 }, [["2*n* = 54", 0.36, 44], ["Méiose", 0.86, 128, "start"], ["Gamètes", 0.955, 126, "start"], ["Gamètes", 0.945, -44, "end"], ["Fécondation", 0, 74], ["Zygote", 0.04, -32, "end"]], ["phase haploïde (*n*)", "phase diploïde (2*n*)"]);
    },
    render() { show(this.d, this.p.doc); show(this.f, this.p.fig); },
  });

  /* ---------- 2021 normale : Antithamnion ---------- */
  scene("anti", {
    p: { doc: 1, fig: 0 },
    build(g) {
      this.d = E("g", {}, g);
      const tetra = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.cell}" stroke="${C.ink}" stroke-width="3.5"/><path d="M${x - r * 0.7} ${y - r * 0.7}L${x + r * 0.7} ${y + r * 0.7}M${x + r * 0.7} ${y - r * 0.7}L${x - r * 0.7} ${y + r * 0.7}" stroke="${C.ink}" stroke-width="3"/><path d="M${x} ${y + r}V212" stroke="${C.ink}" stroke-width="3"/>`;
      const b = (x, y, h) => `<path d="M${x - 17} ${y}C${x - 22} ${y - 34} ${x - 5} ${y - 44} ${x - 4} ${y - h}h8C${x + 5} ${y - 44} ${x + 22} ${y - 34} ${x + 17} ${y}Z" fill="${C.cell}" stroke="${C.ink}" stroke-width="3.5"/><circle cx="${x}" cy="${y - 18}" r="7" fill="${C.ink}"/>`;
      const quatre = (x, y) => [[-19, -17], [19, -17], [-19, 21], [19, 21]].map(([p, q]) => cellule(x + p, y + q, 15, C, { w: 3 })).join("");
      dessin(this.d, algue(130, 610, 270, true) + boite(50, 480, 56, 42)
        + `<path d="M40 212H260" stroke="${C.ink}" stroke-width="4"/>` + tetra(80, 150, 30) + tetra(148, 150, 30) + `<path d="M196 122a30 30 0 1 0 40 0" fill="none" stroke="${C.ink}" stroke-width="3.5"/><path d="M216 180V212" stroke="${C.ink}" stroke-width="3"/>`
        + quatre(350, 130) + algue(520, 300, 200) + `<ellipse cx="482" cy="176" rx="8" ry="14" fill="${C.ink}"/><ellipse cx="558" cy="176" rx="8" ry="14" fill="${C.ink}"/>` + boite(466, 156, 108, 42)
        + algue(880, 300, 200) + `<path d="M838 206q-6 -26 6 -44" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/>` + boite(822, 152, 36, 62)
        + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<circle cx="${590 + (i % 4) * 14 + (i % 3) * 3}" cy="${392 + Math.floor(i / 4) * 15}" r="5.5" fill="${C.ink}"/>`).join("") + cellule(680, 480, 15) + b(880, 440, 92)
        + b(800, 628, 96) + cellule(800, 520, 13) + b(620, 628, 60) + `<path d="M620 568q12 -12 22 -4" fill="none" stroke="${C.ink}" stroke-width="3.5"/>` + sac(440, 590, 50, 44, 8) + quatre(300, 590)
        + fleche(78, 474, 78, 232) + fleche(246, 140, 304, 134) + fleche(396, 142, 456, 190, 6) + fleche(376, 96, 822, 110, 34) + fleche(548, 204, 598, 380, 26) + fleche(640, 424, 668, 462) + fleche(700, 494, 778, 528, 6) + fleche(842, 218, 866, 338, -4) + fleche(876, 452, 822, 556, -8)
        + fleche(766, 606, 652, 606) + fleche(590, 602, 500, 598) + fleche(384, 594, 346, 594) + fleche(256, 600, 178, 598, -8));
      mots(this.d, [[130, 678, "Thalle III"], [150, 92, "Éléments (f)"], [350, 212, "(g)"], [520, 344, "Thalle I"], [888, 340, "Thalle II", "start"], [570, 420, "(a)", "end"], [920, 430, "(b)", "start"], [620, 678, "(c)"], [440, 678, "L’organe (d)"], [300, 678, "(e)"]]);
      this.f = figure(g, { m: 0.5 }, [["Gamétophyte", 0.75, 34], ["Sporophyte", 0.25, 56], ["Méiose", 0.485, 46], ["Spores", 0.56, 50], ["Gamètes", 0.91, 84, "start"], ["Fécondation", 0, 74], ["Zygote", 0.04, -30, "end"]]);
    },
    render() { show(this.d, this.p.doc); show(this.f, this.p.fig); },
  });

  /* ---------- ce que l'élève sait maintenant ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 90, 80, "Trouver un cycle que tu n’as jamais vu", "cy-nom s-ink", "start");
      this.items = FIN.map((l, i) => { const gg = E("g", {}, g), y = 176 + i * 128; E("text", { x: 90, y: y + 6, class: "cy-let s-dim", text: String(i + 1) }, gg); fx(gg, 145, y, l[0], "cy-nom s-ink", "start"); fx(gg, 145, y + 42, l[1], "cy-p s-dim", "start"); return gg; });
    },
    render() { this.items.forEach((g, i) => show(g, clamp(this.p.n - i, 0, 1))); },
  });
}
