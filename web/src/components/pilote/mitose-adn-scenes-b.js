/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'information génétique : mitose, ADN, réplication », deuxième partie :
 *   · `cycle`  : la quantité d'ADN d'une cellule au fil du cycle, en q, avec, au-dessus du point courant, le chromosome
 *     (la figure-clé : « la courbe et le chromosome ») ; adaptée de `adn` (mode mitose) de la leçon `meiose` ;
 *   · `schema` : à légender, deux modes : quatre cellules en désordre (les phases de la mitose) ou l'anneau du cycle.
 *
 * `cycle` : `u` reprend les paliers de `mitose` (0 G₁ · 1 fin de S · 2 G₂ · 3 prophase · 4 métaphase · 5 anaphase ·
 * 6 télophase · 7 G₁ d'une fille) ; `chr` (0/1) montre le chromosome ; `vis` (0/1) : 0, la courbe s'arrête au point,
 * 1, la suite est tracée ; `lab` (0 à 3) : aucune étiquette, G₁, + S et G₂, + mitose ; `hl` surligne le palier de la
 * mitose. Tout nombre sort de mitose-adn-outils.js. Aucune couleur écrite en dur.
 */
import { N, N2, ADN_G1, ADN_G2, ADN_FILLE, dessinCellule, poser, clamp } from "./mitose-adn-outils";

export const REPERES = [
  { phase: "anaphase", t: "anaphase", i: "Des chromosomes à une seule chromatide partent vers chaque pôle : que vient-on de séparer ?" },
  { phase: "prophase", t: "prophase", i: "Les chromosomes sont visibles mais épars : sont-ils déjà sur la plaque, ou déjà vers les pôles ?" },
  { phase: "telophase", t: "télophase", i: "Compte les cellules : combien y en a-t-il ?" },
  { phase: "metaphase", t: "métaphase", i: "Les chromosomes ont-ils encore deux chromatides ? Où sont-ils dans la cellule ?" },
];
/** l'anneau : les quatre arcs dans l'ordre du temps (sens des aiguilles d'une montre, à partir du haut), puis l'ordre des numéros */
const ARCS = [{ nom: "G₁", deg: 150 }, { nom: "phase S", deg: 90 }, { nom: "G₂", deg: 70 }, { nom: "mitose", deg: 50 }];
export const REPERES_CYCLE = [
  { arc: 3, t: "mitose", i: "À la fin de cet arc, la cellule se partage en deux : quelle étape du cycle ?" },
  { arc: 0, t: "G₁", i: "Cet arc suit le partage de la cellule, avant la copie de l'ADN : quelle phase ?" },
  { arc: 2, t: "G₂", i: "La copie de l'ADN est faite, la division pas encore : quelle phase ?" },
  { arc: 1, t: "phase S", i: "Pendant cet arc, la quantité d'ADN double : quelle phase ?" },
];

const AX = { y0: 600, h: 60 };
const Yv = (v) => AX.y0 - AX.h * v;
const XS = 250, XG2 = 365, XM = 455;                               // début de la phase S, de G₂, de la mitose
const PTS = [[150, ADN_G1], [XS, ADN_G1], [XG2, ADN_G2], [XM, ADN_G2], [590, ADN_G2], [620, ADN_FILLE], [780, ADN_FILLE]];
const PX = [200, XG2, 410, 475, 520, 570, 620, 700];             // l'abscisse du point à chaque palier
const XFIN = 780;
const U_S = (XS - PX[0]) / (PX[1] - PX[0]);                       // le point atteint le pied de la montée (≈ 0,30)
const valeurEn = (x) => {
  for (let i = 1; i < PTS.length; i++) if (x <= PTS[i][0]) { const [xa, va] = PTS[i - 1], [xb, vb] = PTS[i]; return va + (vb - va) * (x - xa) / (xb - xa); }
  return PTS[PTS.length - 1][1];
};
const lerp = (a, b, t) => a + (b - a) * t;
const lisse = (t) => t * t * (3 - 2 * t);
const f1 = (v) => Number(v).toFixed(1);

export function scenesB(ctx, O) {
  const { E, show, scene } = ctx;
  const { fx, setFx, titre } = O;

  /* ---------- le cycle : la courbe d'ADN et le chromosome au-dessus du point ---------- */
  const CHY = 246, CHH = 74;                                          // centre et demi-hauteur du chromosome
  scene("cycle", {
    p: { u: 0, chr: 0, vis: 0, lab: 0, hl: 0 },
    build(g) {
      this.ti = titre(g, "La quantité d’ADN d’une cellule", "en *q*, celle d’un spermatozoïde ou d’un ovule");
      E("line", { x1: 130, x2: 130, y1: 130, y2: AX.y0, class: "k-ink", "stroke-width": 2 }, g);
      E("line", { x1: 130, x2: 830, y1: AX.y0, y2: AX.y0, class: "k-ink", "stroke-width": 2 }, g);
      [ADN_G1, ADN_G2].forEach((v) => { E("line", { x1: 130, x2: 830, y1: Yv(v), y2: Yv(v), class: "k-line", "stroke-width": 1.5, "stroke-dasharray": "3 6" }, g); fx(g, 116, Yv(v) + 7, `${v}*q*`, "t-lab2 s-ink", "end"); });
      fx(g, 830, AX.y0 + 62, "temps", "t-sous", "end");
      this.courbe = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
      this.hlL = E("path", { d: `M${XM} ${Yv(ADN_G2)}L590 ${Yv(ADN_G2)}L620 ${Yv(ADN_FILLE)}`, class: "k-a nofill", "stroke-width": 10, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      // les étiquettes de phase, sous l'axe : (texte, abscisse, seuil de `lab`)
      this.labs = [["G₁", 200, 1], ["phase S", (XS + XG2) / 2, 2], ["G₂", 410, 2], ["mitose", 538, 3], ["G₁", 700, 3]].map(([t, x, k]) => ({ k, x, nom: t, t: fx(g, x, AX.y0 + 30, t, "t-sous", "middle") }));
      this.seps = [XS, XG2, XM, 620].map((x, i) => ({ k: [2, 2, 3, 3][i], l: E("line", { x1: x, x2: x, y1: AX.y0, y2: AX.y0 + 40, class: "k-line", "stroke-width": 1.5 }, g) }));
      // le point, et le fil qui le relie au chromosome
      this.fil = E("line", { class: "k-dim", "stroke-width": 1.5, "stroke-dasharray": "4 5" }, g);
      this.pt = E("circle", { r: 12, class: "s-a" }, g);
      // le chromosome : deux chromatides (polylignes), leurs yeux de réplication, les centromères
      this.cg = E("g", {}, g);
      this.cA = [0, 1].map(() => E("path", { class: "k-ink nofill", "stroke-linecap": "round", "stroke-linejoin": "round" }, this.cg));
      this.cEye = [0, 1].map(() => E("path", { class: "k-a nofill", "stroke-linecap": "round", "stroke-linejoin": "round" }, this.cg));
      this.cC = E("circle", { class: "s-bg k-ink", "stroke-width": 3 }, this.cg);
      this.cC2 = [0, 1].map(() => E("circle", { class: "s-bg k-ink", "stroke-width": 3 }, this.cg));
    },
    render() {
      const p = this.p, u = clamp(p.u, 0, 7), k = Math.min(6, Math.floor(u)), f = u - k;
      const px = lerp(PX[k], PX[k + 1], f), py = Yv(valeurEn(px));
      /* la courbe : jusqu'au point, ou en entier */
      const xEnd = lerp(px, XFIN, clamp(p.vis, 0, 1));
      let d = "";
      for (let j = 0; j < PTS.length; j++) {
        const [x, v] = PTS[j];
        if (x <= xEnd) d += (j ? "L" : "M") + x + " " + Yv(v).toFixed(1);
        else { const [xa, va] = PTS[j - 1], t = (xEnd - xa) / (x - xa); if (xEnd > xa) d += "L" + xEnd.toFixed(1) + " " + Yv(lerp(va, v, t)).toFixed(1); break; }
      }
      this.courbe.setAttribute("d", d || "M150 " + Yv(ADN_G1));
      show(this.hlL, p.hl);
      // « phase S » et son trait n'apparaissent que quand le point quitte le palier bas ; « G₂ » et son trait, quand il l'a quitté (sauf courbe tracée en entier)
      const gS = Math.max(clamp(p.vis, 0, 1), clamp((u - U_S) / 0.1, 0, 1)), gG2 = Math.max(clamp(p.vis, 0, 1), clamp((u - 0.9) / 0.1, 0, 1));
      const garde = (nom, x) => (nom === "phase S" || x === XS ? gS : nom === "G₂" || x === XG2 ? gG2 : 1);
      this.labs.forEach(({ k: kk, x, nom, t }) => (t.style.opacity = clamp(p.lab - kk + 1, 0, 1) * garde(nom, x)));
      this.seps.forEach(({ k: kk, x, l }) => (l.style.opacity = clamp(p.lab - kk + 1, 0, 1) * garde("", x)));
      this.pt.setAttribute("cx", f1(px)); this.pt.setAttribute("cy", f1(py));
      /* le chromosome */
      const cx = px, cy = CHY, h = CHH;
      this.fil.setAttribute("x1", f1(px)); this.fil.setAttribute("x2", f1(px)); this.fil.setAttribute("y1", f1(cy + h + 14)); this.fil.setAttribute("y2", f1(py - 14));
      this.fil.style.opacity = p.chr * 0.9;
      show(this.cg, p.chr);
      const sp = clamp((u - U_S) / (1 - U_S), 0, 1);                                  // la phase S : 0 à 1, de XS (début de la montée) à XG2
      const cd = lisse(clamp((u - 2.4) / 0.6, 0, 1)) * (1 - lisse(clamp((u - 6.2) / 0.8, 0, 1)));   // condensation
      const sep = lisse(clamp((u - 4.5) / 0.5, 0, 1));                                // anaphase : les chromatides s'écartent
      const w = lerp(5, 12, cd), ang = lerp(0, 0.2, cd) * (u >= 1 ? 1 : sp) * (1 - sep);
      const apres = lisse(clamp(u - 5, 0, 1));                                        // elles se répartissent : une par fille
      const dep = (sg) => (sg < 0 ? -1 : 1) * 60 * sep + (sg < 0 ? 60 * sep * apres : 70 * apres);   // la chromatide 0 vers le centre, la 1 vers la sortie
      // la phase S : des yeux de réplication, qui s'agrandissent et se rejoignent
      const R = 0.3 * h * sp / 0.85, EYES = [-0.5 * h, 0, 0.5 * h];
      const dsepEn = (y) => {
        const e = Math.max(...EYES.map((c) => { const t = (y - c) / Math.max(R, 1e-6); return Math.abs(t) < 1 ? 9 * Math.sqrt(1 - t * t) : 0; }));
        const plein = lisse(clamp((sp - 0.85) / 0.15, 0, 1));
        return u >= 1 ? 9 * (1 - cd * 1) : sp < 0.02 ? 0 : Math.max(e, 9 * plein);
      };
      const NP = 28;
      // déroulées, les deux chromatides se rapprochent au centromère, qui les relie
      const pince = (y) => 1 - 0.75 * lisse(clamp((sp - 0.85) / 0.15, 0, 1)) * Math.exp(-((y / 13) ** 2));
      const op1 = u < 4.5 ? clamp(sp * 4, 0, 1) : 1 - clamp((u - 5) * 2.5, 0, 1);
      [0, 1].forEach((j) => {
        const sg = j ? 1 : -1;
        let dA = "", dE = "", run = false;
        for (let i = 0; i <= NP; i++) {
          const y = -h + (2 * h * i) / NP, o = dsepEn(y) * pince(y) * (1 - sep);
          const x = cx + dep(sg) + sg * (o + ang * y), yy = cy + y;
          dA += (i ? "L" : "M") + f1(x) + " " + f1(yy);
          if (u < 1 && o > 1.5) { dE += (run ? "L" : "M") + f1(x) + " " + f1(yy); run = true; } else run = false;
        }
        this.cA[j].setAttribute("d", dA); this.cA[j].setAttribute("stroke-width", f1(w));
        this.cA[j].style.opacity = j ? op1 : 1;
        this.cEye[j].setAttribute("d", dE); this.cEye[j].setAttribute("stroke-width", f1(w)); this.cEye[j].style.opacity = u < 1 ? (j ? op1 : 1) * (1 - lisse(clamp((sp - 0.9) / 0.1, 0, 1))) : 0;
      });
      const cenOp = clamp(1 - (u - 4.5) * 20, 0, 1);
      this.cC.setAttribute("cx", f1(cx)); this.cC.setAttribute("cy", f1(cy)); this.cC.setAttribute("r", f1(lerp(4.5, 7.5, cd))); this.cC.style.opacity = cenOp;
      this.cC2.forEach((c, j) => { const sg = j ? 1 : -1; c.setAttribute("cx", f1(cx + dep(sg))); c.setAttribute("cy", f1(cy)); c.setAttribute("r", f1(lerp(4.5, 7.5, cd))); c.style.opacity = (1 - cenOp) * (j ? op1 : 1); });
    },
  });

  /* ---------- le schéma à légender : les quatre phases, ou l'anneau du cycle ---------- */
  const arcD = (cx, cy, R, a0, a1) => {
    const P = (a) => `${f1(cx + R * Math.sin((a * Math.PI) / 180))} ${f1(cy - R * Math.cos((a * Math.PI) / 180))}`;
    return `M${P(a0)} A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${P(a1)}`;
  };
  scene("schema", {
    p: { mod: 0, on: 0, pl: 0 },
    build(g) {
      this.ti = titre(g, "Quatre cellules, quatre phases", `chaque cellule : 2*n* = ${N2}`);
      this.G0 = E("g", {}, g);
      const X = [40, 520], Y = [124, 392];
      this.rep = REPERES.map((r, i) => {
        const x = X[i % 2], y = Y[Math.floor(i / 2)], rg = E("g", {}, this.G0);
        poser(E, rg, dessinCellule(r.phase, N, { W: 440, H: 190 }), x, y, 1);
        const ring = E("circle", { cx: x + 14, cy: y + 16, r: 20, class: "ma-cell" }, rg);
        E("text", { x: x + 14, y: y + 24, class: "t-lab2 s-ink", "text-anchor": "middle", "font-weight": 700, text: String(i + 1) }, rg);
        const lab = fx(rg, x + 220, y + 226, r.t, "t-titre s-ink", "middle");
        return { ring, lab };
      });
      this.G1 = E("g", {}, g);
      const cx = 500, cy = 400, R = 190;
      let a = 0;
      const gap = 3;
      this.arcs = ARCS.map((A, i) => {
        const a0 = a + gap / 2, a1 = a + A.deg - gap / 2; a += A.deg;
        const mid = ((a0 + a1) / 2) * Math.PI / 180;
        const arc = E("path", { d: arcD(cx, cy, R, a0, a1), class: "k-ink nofill", "stroke-width": 30, "stroke-linecap": "butt" }, this.G1);
        // une pointe de flèche à la fin de l'arc : le sens du temps
        const e = (a1 * Math.PI) / 180, tx = cx + R * Math.sin(e), ty = cy - R * Math.cos(e), dx = Math.cos(e), dy = Math.sin(e);
        E("path", { d: `M${f1(tx + dx * 14)} ${f1(ty + dy * 14)} L${f1(tx - dy * 24 - dx * 2)} ${f1(ty + dx * 24 - dy * 2)} L${f1(tx + dy * 24 - dx * 2)} ${f1(ty - dx * 24 - dy * 2)}Z`, class: "s-ink" }, this.G1);
        return { arc, mid, i };
      });
      this.badges = REPERES_CYCLE.map((r, n) => {
        const A = this.arcs[r.arc], bx = cx + R * Math.sin(A.mid), by = cy - R * Math.cos(A.mid);
        const rg = E("g", {}, this.G1);
        const ring = E("circle", { cx: bx, cy: by, r: 19, class: "ma-cell" }, rg);
        E("text", { x: bx, y: by + 7, class: "t-lab2 s-ink", "text-anchor": "middle", "font-weight": 700, text: String(n + 1) }, rg);
        const sn = Math.sin(A.mid), lx = cx + (R + 62) * sn, ly = cy - (R + 62) * Math.cos(A.mid) + 8;
        const lab = fx(rg, lx, ly, r.t, "t-titre s-ink", sn > 0.35 ? "start" : sn < -0.35 ? "end" : "middle");
        return { ring, lab };
      });
      // le repère qui ancre la lecture : la fin d'un cycle, le début du suivant
      E("line", { x1: cx, x2: cx, y1: cy - R - 34, y2: cy - R + 34, class: "k-a", "stroke-width": 4, "stroke-linecap": "round" }, this.G1);
      fx(this.G1, cx, cy - R - 48, "la cellule se partage en deux", "t-lab s-a", "middle");
      fx(this.G1, cx, cy + 6, "durées non à l’échelle", "t-sous", "middle");
    },
    render() {
      const p = this.p, cyc = p.mod > 0.5;
      show(this.G0, cyc ? 0 : 1); show(this.G1, cyc ? 1 : 0);
      this.ti.set(cyc ? "Le cycle d’une cellule" : "Quatre cellules, quatre phases", cyc ? "dans le sens des aiguilles d’une montre" : `chaque cellule : 2*n* = ${N2}`);
      [this.rep, this.badges].forEach((L) => L.forEach(({ ring, lab }, i) => {
        const fait = i < p.pl, actif = i === Math.round(p.pl) && p.on > 0.5;
        ring.setAttribute("class", actif ? "ma-rep-on" : "ma-cell"); show(lab, fait ? 1 : 0);
      }));
    },
  });
}
