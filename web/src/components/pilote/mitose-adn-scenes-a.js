/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'information génétique : mitose, ADN, réplication », première partie :
 *   · `zoom`   : cellule, noyau, chromosome, ADN (copie de la scène du pilote `expression-genetique`, sans le mode gènes) ;
 *   · `mitose` : la division d'une cellule à 2n = 4, adaptée de `division` (pilote `meiose`) : de vrais chromosomes
 *     (deux chromatides sœurs jointes par UN centromère), le fuseau, la plaque. 2n, aucun appariement, une seule division.
 *
 * Un seul paramètre `u` pilote `mitose` (les paliers nommés sont partagés avec la scène `cycle`) :
 *   0 G₁ (une chromatide par chromosome, noyau entier)   1 fin de la phase S (deux chromatides)   2 G₂
 *   3 prophase (condensation, l'enveloppe s'efface, les pôles apparaissent)   4 métaphase (centromères sur la plaque)
 *   5 anaphase (le centromère se clive, une chromatide vers chaque pôle)   6 télophase (deux cellules)
 *   7 G₁ des deux filles (enveloppes refaites, chromosomes décondensés)
 * Entre deux entiers tout glisse. Le centromère ne se clive jamais avant u = 4,5.
 * Autres paramètres : `cnt` (0/1 : le compteur sous la cellule), `nm` (0/1 : le nom de la phase dans le sous-titre),
 * `veg` (0/1 : cellule végétale, paroi et cloison), `fd` et `uB` (le fondu : la scène passe de l'état `u` à l'état `uB`
 * sans montrer de palier intermédiaire). Couleurs : des classes seulement ; le chromosome du père est en `k-a`.
 */
import { N2, PALIERS, lignesCompteur } from "./mitose-adn-outils";

const CY = 342, PL = 500;
const SPR = 10, BUL = 9;                  // demi-écart des chromatides sœurs, creux de leur arc
const Y0 = 136, Y1 = 548;                 // le haut et le bas de la cellule
const LG = 44, LP = 30;                   // demi-longueur d'une chromatide condensée
const WFIN = 3.5, WCH = 10;               // épaisseur d'une chromatide : filament, condensée
const CELL_G = 299, CELL_D = 701;         // le centre des deux cellules filles
const GAP = 24;
const CHR = [
  { id: "G1", L: LG, pat: true, dx: -72, dy: -78, th: 1.15 },
  { id: "G2", L: LG, pat: false, dx: 62, dy: -74, th: -0.95 },
  { id: "P1", L: LP, pat: true, dx: -58, dy: 66, th: -1.25 },
  { id: "P2", L: LP, pat: false, dx: 66, dy: 70, th: 0.9 },
];
{ // les hauteurs où les quatre chromosomes s'empilent sur la plaque : calculées
  const tot = CHR.reduce((a, c) => a + 2 * c.L, 0) + (CHR.length - 1) * GAP;
  let y = CY - tot / 2;
  CHR.forEach((c) => { c.ys = y + c.L; y += 2 * c.L + GAP; });
}
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lisse = (t) => t * t * (3 - 2 * t);
const bump = (u, a, b, c, d) => clamp((u - a) / (b - a), 0, 1) * clamp((d - u) / (d - c), 0, 1);
const f1 = (v) => Number(v).toFixed(1);
const SOUS = (u) => PALIERS[clamp(Math.round(u), 0, 7)];
const TITRE = `Mitose d’une cellule à 2*n* = ${N2}`;

/** la demi-distance des deux chromatides sœurs au centre du chromosome : le clivage ne vient qu'après u = 4,5 */
function ecart(u) {
  if (u <= 4.5) return SPR;
  if (u <= 5) return lerp(SPR, 110, lisse((u - 4.5) / 0.5));
  if (u <= 6) return lerp(110, 208, lisse(u - 5));
  return 208;
}
/** une chromatide : un arc de demi-longueur L, creusé de b vers le côté (angle th : 0 vertical) */
function arc(x, y, L, b, th) {
  const sn = Math.sin(th), cs = Math.cos(th);
  return `M${f1(x - L * sn)} ${f1(y - L * cs)} Q${f1(x + b * cs)} ${f1(y - b * sn)} ${f1(x + L * sn)} ${f1(y + L * cs)}`;
}

export function scenesA(ctx, O) {
  const { E, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const txt = (parent, x, y, str, cls, anchor) => E("text", { x, y, class: cls, "text-anchor": anchor || "start", text: ctx.ty(str) }, parent);
  const ln = (parent, k, w, extra) => E("line", { class: k, "stroke-width": w, "stroke-linecap": "round", ...(extra || {}) }, parent);
  const setL = (el, x1, y1, x2, y2) => { el.setAttribute("x1", f1(x1)); el.setAttribute("y1", f1(y1)); el.setAttribute("x2", f1(x2)); el.setAttribute("y2", f1(y2)); };

  /* ---------- le zoom : cellule → noyau → chromosome → ADN ---------- */
  scene("zoom", {
    p: { z: 0, c46: 0 },
    build(g) {
      const X = [44, 286, 528, 770], W = 186, YP = 190, H = 236;
      this.panels = X.map((x, i) => {
        const pg = E("g", {}, g), cx = x + W / 2, cy = YP + H / 2;
        E("rect", { x, y: YP, width: W, height: H, rx: 6, class: "cell" }, pg);
        if (i === 0) { // la cellule et son noyau
          E("rect", { x: x + 16, y: YP + 44, width: W - 32, height: H - 88, rx: 30, class: "reg f-c" }, pg);
          E("rect", { x: x + 16, y: YP + 44, width: W - 32, height: H - 88, rx: 30, class: "k-ink nofill", "stroke-width": 2 }, pg);
          E("circle", { cx, cy, r: 30, class: "reg f-b" }, pg);
          E("circle", { cx, cy, r: 30, class: "k-ink nofill", "stroke-width": 2, "stroke-dasharray": "16 5" }, pg);
          pg.__sq = [cx - 40, cy - 40, 80];
        } else if (i === 1) { // le noyau et ses chromosomes
          E("circle", { cx, cy, r: 84, class: "reg f-b" }, pg);
          E("circle", { cx, cy, r: 84, class: "k-ink nofill", "stroke-width": 2.5, "stroke-dasharray": "30 8" }, pg);
          [[-42, -34, 20], [30, -46, -30], [-8, 6, 40], [48, 20, -10], [-46, 40, -50], [20, 52, 15]].forEach(([dx, dy, r], k) => {
            const xg = E("g", { transform: `translate(${cx + dx} ${cy + dy}) rotate(${r})` }, pg);
            E("path", { d: "M-4 -18Q6 0 -4 18", class: (k === 2 ? "k-a" : "k-ink") + " nofill", "stroke-width": 6, "stroke-linecap": "round" }, xg);
          });
          pg.__sq = [cx - 30, cy - 30, 60];
        } else if (i === 2) { // un chromosome non copié : de l'ADN enroulé autour de protéines
          const xg = E("g", { transform: `translate(${cx} ${cy})` }, pg);
          E("path", { d: "M-12 -92Q16 0 -12 92", class: "k-a nofill", "stroke-width": 34, "stroke-linecap": "round" }, xg);
          E("path", { d: "M-12 -92Q16 0 -12 92", class: "k-line nofill", "stroke-width": 30, "stroke-linecap": "round" }, xg);
          for (let k = -4; k <= 4; k++) { const y = k * 20, t = (y + 92) / 184, mx = -12 + 56 * t * (1 - t); E("line", { x1: (mx - 17).toFixed(1), x2: (mx + 17).toFixed(1), y1: y - 6, y2: y + 8, class: "k-ink", "stroke-width": 2.5 }, xg); }
          pg.__sq = [cx - 34, cy - 70, 68];
        } else { // une molécule d'ADN : deux brins enroulés, très longue (elle dépasse le cadre)
          let a = "", b = "";
          const x0 = x + 8, x1 = x + W - 8;
          for (let xx = x0; xx <= x1; xx += 3) { const dy = 36 * Math.sin((xx - x0) / 15); a += (xx > x0 ? "L" : "M") + xx + " " + (cy + dy).toFixed(1); b += (xx > x0 ? "L" : "M") + xx + " " + (cy - dy).toFixed(1); }
          for (let xx = x0 + 6; xx <= x1; xx += 9) { const dy = 36 * Math.sin((xx - x0) / 15); E("line", { x1: xx, x2: xx, y1: cy + dy, y2: cy - dy, class: "k-line", "stroke-width": 1.5 }, pg); }
          E("path", { d: a, class: "k-ink nofill", "stroke-width": 3 }, pg); E("path", { d: b, class: "k-ink nofill", "stroke-width": 3 }, pg);
        }
        return pg;
      });
      ["cellule", "noyau", "chromosome", "ADN"].forEach((t, i) => txt(this.panels[i], X[i] + W / 2, YP + H + 34, t, "t-titre s-ink", "middle"));
      this.uneMol = txt(this.panels[3], X[3] + W / 2, YP + H + 62, "une seule molécule", "t-sous", "middle");
      this.zm = [0, 1, 2].map((i) => {
        const zg = E("g", {}, g), s = this.panels[i].__sq;
        E("rect", { x: s[0], y: s[1], width: s[2], height: s[2], class: "k-dim nofill", "stroke-width": 2 }, zg);
        E("line", { x1: s[0] + s[2], y1: s[1], x2: X[i + 1], y2: YP, class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.5 }, zg);
        E("line", { x1: s[0] + s[2], y1: s[1] + s[2], x2: X[i + 1], y2: YP + H, class: "k-dim", "stroke-dasharray": "5 5", "stroke-width": 1.5 }, zg);
        return zg;
      });
      txt(g, 500, 120, "On zoome : de plus en plus petit", "t-titre s-ink", "middle");
      this.c46 = txt(g, 500, 540, "46 chromosomes par cellule humaine", "t-sous", "middle");
    },
    render() {
      const z = this.p.z;
      this.panels.forEach((pg, i) => (pg.style.opacity = clamp(z - i + 1, 0, 1)));
      this.zm.forEach((zg, i) => (zg.style.opacity = clamp(z - i, 0, 1) * 0.9));
      show(this.c46, clamp((z - 1.6) * 2.5, 0, 1) * clamp(3 - z, 0, 1) * clamp(this.p.c46, 0, 1));
      show(this.uneMol, clamp(z - 2.5, 0, 1));
    },
  });

  /* ---------- la mitose : une calque par état (le fondu en superpose deux) ---------- */
  const calque = (g) => {
    const K = { g: E("g", {}, g) };
    const h = K.g;
    K.cells = [0, 1].map(() => E("rect", { class: "cell" }, h));
    K.cloison = ln(h, "k-ink", 6);
    K.nuc = E("circle", { class: "k-dim nofill", "stroke-width": 2, "stroke-dasharray": "8 6" }, h);
    K.nucD = [0, 1].map(() => E("circle", { class: "k-dim nofill", "stroke-width": 2, "stroke-dasharray": "8 6" }, h));
    K.pl = ln(h, "k-dim", 1.8, { "stroke-dasharray": "7 6" });
    K.plT = fx(h, 500, 124, "plaque équatoriale", "t-sous", "middle");
    K.pol = [0, 1].map(() => E("circle", { r: 7, class: "s-ink" }, h));
    // la cellule végétale n'a pas de centrosomes : une calotte polaire à chaque pôle
    K.cal = [[140, -1], [860, 1]].map(([x, sg]) => E("path", { d: `M${x - sg * 8} ${CY - 46}Q${x + sg * 12} ${CY} ${x - sg * 8} ${CY + 46}`, class: "k-ink nofill", "stroke-width": 5, "stroke-linecap": "round" }, h));
    K.ch = CHR.map((c) => {
      const k = c.pat ? "k-a" : "k-ink";
      return { c, k, fib: [0, 1].map(() => ln(h, "k-dim", 1.8)) };
    });
    K.ch.forEach((ob) => {
      ob.arcs = [0, 1].map(() => E("path", { class: `${ob.k} nofill`, "stroke-linecap": "round" }, h));
      ob.cen = E("circle", { class: `s-bg ${ob.k}`, "stroke-width": 3 }, h);
      ob.cen2 = [0, 1].map(() => E("circle", { class: `s-bg ${ob.k}`, "stroke-width": 3 }, h));
    });
    K.cntH = [0, 1].map(() => fx(h, 500, 582, "", "ma-cnt s-dim", "middle"));
    K.cnt = [0, 1].map(() => [0, 1, 2].map((i) => fx(h, 500, 613 + 31 * i, "", i === 2 ? "ma-cnt s-ink" : "ma-cnt s-dim", "middle")));
    return K;
  };

  const dessiner = (K, u, p) => {
    u = clamp(u, 0, 7);
    const veg = p.veg > 0.5;
    const rep = clamp((u - 0.5) / 0.5, 0, 1);                      // 0 : une chromatide ; 1 : deux (la seconde naît quand le sous-titre passe de G₁ à « fin de la phase S »)
    const cd = lisse(clamp((u - 2.4) / 0.6, 0, 1)) * (1 - lisse(clamp((u - 6.2) / 0.8, 0, 1)));   // condensation
    const s1 = lisse(clamp((u - 5.65) / 0.35, 0, 1));              // le partage de la cellule
    /* les cellules : une, puis deux (l'animale s'étrangle, la végétale se cloisonne) */
    const x1A = lerp(110, 96, s1), Rx2 = lerp(890, 904, s1);
    const R = veg
      ? [[110, 890, 1], [890, 890, 0]]
      : [[x1A, lerp(890, 488, s1), 1], [lerp(890, 512, s1), Rx2, clamp(s1 * 4, 0, 1)]];
    K.cells.forEach((r, i) => {
      const [a, b, op] = R[i];
      r.setAttribute("x", f1(a)); r.setAttribute("y", f1(Y0)); r.setAttribute("width", f1(Math.max(0, b - a))); r.setAttribute("height", f1(Y1 - Y0));
      r.setAttribute("rx", f1(veg ? 6 : Math.min(90, Math.max(0, (b - a) / 2)))); r.style.opacity = op;
      r.setAttribute("class", veg ? "cell ma-paroi" : "cell");
    });
    const hc = s1 * (Y1 - Y0) / 2;
    setL(K.cloison, 500, CY - hc, 500, CY + hc); K.cloison.style.opacity = veg ? clamp(s1 * 6, 0, 1) : 0;
    /* les noyaux : celui de la mère jusqu'à la prophase, ceux des filles à partir de la télophase */
    K.nuc.setAttribute("cx", PL); K.nuc.setAttribute("cy", CY); K.nuc.setAttribute("r", 170); K.nuc.style.opacity = clamp(1 - (u - 2.4) / 0.6, 0, 1);
    K.nucD.forEach((c, i) => { c.setAttribute("cx", i ? CELL_D : CELL_G); c.setAttribute("cy", CY); c.setAttribute("r", 150); c.style.opacity = clamp((u - 6.3) / 0.7, 0, 1); });
    /* la plaque, les pôles, les fibres */
    K.pl.style.opacity = bump(u, 3.3, 3.8, 4.4, 4.9); setL(K.pl, PL, 172, PL, 520);
    K.plT.style.opacity = bump(u, 3.8, 4.0, 4.4, 4.7);
    const op = bump(u, 2.7, 3.2, 6.0, 6.5), pI = veg ? [140, 860] : [x1A + 30, Rx2 - 30];
    K.pol.forEach((c, i) => { c.setAttribute("cx", f1(pI[i])); c.setAttribute("cy", CY); c.style.opacity = veg ? 0 : op; });
    K.cal.forEach((c) => (c.style.opacity = veg ? op : 0));
    const of = bump(u, 3.4, 3.9, 5.2, 5.7);
    const cenOp = clamp(1 - (u - 4.5) * 20, 0, 1), sepOp = 1 - cenOp;
    K.ch.forEach((ob) => {
      const c = ob.c;
      // le chromosome avant la séparation : au centre ; il va de sa place dans le noyau vers la plaque entre u = 3 et u = 4
      const t34 = lisse(clamp(u - 3, 0, 1));
      const cx0 = lerp(PL + c.dx, PL, t34), cy0 = lerp(CY + c.dy, c.ys, t34), th0 = lerp(c.th, 0, t34);
      const d = ecart(u) * (u < 4.5 ? rep : 1);
      const w = lerp(WFIN, WCH, cd), Leff = c.L * lerp(1.3, 1, cd);
      const bulK = BUL * rep * lerp(0.4, 1, cd) * clamp(1 - (u - 4.5) * 2, 0, 1);
      ob.arcs.forEach((a, j) => {
        const sg = j ? 1 : -1;
        let x = cx0 + sg * d * Math.cos(th0), y = cy0 - sg * d * Math.sin(th0), th = th0;
        if (u > 6) { // les chromosomes des filles gagnent leur place dans leur noyau
          const t = lisse(clamp(u - 6, 0, 1)), cc = j ? CELL_D : CELL_G;
          x = lerp(PL + sg * 208, cc + c.dx * 0.72, t); y = lerp(c.ys, CY + c.dy * 0.78, t); th = lerp(0, c.th, t);
        }
        a.setAttribute("d", arc(x, y, Leff, -sg * bulK, th)); a.setAttribute("stroke-width", f1(w));
        a.style.opacity = j ? clamp(rep * 4, 0, 1) : 1;
        ob.cen2[j].setAttribute("cx", f1(x)); ob.cen2[j].setAttribute("cy", f1(y)); ob.cen2[j].setAttribute("r", f1(lerp(4.5, 7.5, cd)));
        ob.cen2[j].style.opacity = sepOp * (j ? clamp(rep * 4, 0, 1) : 1);
        // une fibre par chromatide : de son pôle à son centre
        // avant le clivage, les deux fibres aboutissent au centromère commun ; elles ne se partagent les chromatides qu'avec lui
        const fs = clamp((u - 4.5) * 2, 0, 1);
        setL(ob.fib[j], pI[j], CY, lerp(cx0, x, fs), lerp(cy0, y, fs)); ob.fib[j].style.opacity = of;
      });
      ob.cen.setAttribute("cx", f1(cx0)); ob.cen.setAttribute("cy", f1(cy0)); ob.cen.setAttribute("r", f1(lerp(4.5, 7.5, cd))); ob.cen.style.opacity = cenOp;
    });
    /* le compteur sous la cellule : un, puis un par fille */
    const L4 = lignesCompteur(u), cn = clamp(p.cnt, 0, 1);
    [0, 1].forEach((j) => {
      const x = j ? CELL_D : lerp(PL, CELL_G, s1), o = cn * (j ? s1 : 1);
      setFx(K.cntH[j], L4[0]); K.cntH[j].setAttribute("x", f1(x)); K.cntH[j].style.opacity = o;
      K.cnt[j].forEach((t, i) => { setFx(t, L4[i + 1]); t.setAttribute("x", f1(x)); t.style.opacity = o; });
    });
  };

  scene("mitose", {
    p: { u: 0, cnt: 0, nm: 1, veg: 0, fd: 0, uB: 7 },
    build(g) {
      this.ti = titre(g, TITRE, "");
      this.A = calque(g);
      this.B = calque(g);
    },
    render() {
      const p = this.p, fd = clamp(p.fd, 0, 1);
      this.ti.set(TITRE, p.nm > 0.5 ? SOUS(fd < 0.5 ? p.u : p.uB) : "");
      this.A.g.style.opacity = 1 - fd; this.B.g.style.opacity = fd;
      if (fd < 0.999) dessiner(this.A, p.u, p);
      if (fd > 0.001) dessiner(this.B, p.uB, p);
    },
  });
}
