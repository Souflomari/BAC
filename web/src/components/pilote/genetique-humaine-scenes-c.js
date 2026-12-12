/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La génétique humaine », fin de leçon :
 *   · `nd` : la non-disjonction, copie ADAPTÉE de la scène `division` de la leçon sur la méiose (plan §3.2,
 *     décision 2) : UNE SEULE paire dessinée (de vrais chromosomes bichromatidiens, deux chromatides sœurs
 *     jointes par un centromère), les deux divisions, les quatre gamètes ;
 *   · `end` : le bilan (copie de la scène de `transmission`).
 *
 * `nd` : une seule grandeur pilote la division, `u`, de 0 à 6 (comme l'original) :
 *   0 après la phase S · 1 prophase I (les homologues s'apparient) · 2 métaphase I · 3 fin de la division I ·
 *   4 métaphase II · 5 anaphase II · 6 quatre cellules.
 *   nd  0 : méiose normale ; 1 : à l'anaphase I, les deux homologues, chacun à deux chromatides, partent au
 *       même pôle ; 2 : anaphase I normale, puis à l'anaphase II, dans la cellule de gauche seulement, les deux
 *       chromatides sœurs partent au même pôle. Aucun centromère ne se clive en division I ; en `nd:1`, la
 *       division II sépare normalement les chromatides des deux chromosomes.
 *   pr  la paire dessinée : « 21 » ou « X X » ; al : 1 écrit les allèles alT (« H h ») sur les chromosomes
 *   cnt2 écrit sous chaque gamète son nombre d'exemplaires et « n + 1 », « n − 1 », « n » (calculé)
 *   etq  les étiquettes que l'élève pose (manipulation) ; cur : le gamète en cours ; flash : un gamète qui clignote
 *   fz   0 → 1 : le gamète `fg` rejoint un gamète partenaire (légende `fp`) ; l'œuf affiche `fzf`, puis `nom`
 * Couleurs : des classes seulement ; l'un des deux homologues en accent, l'autre en encre.
 */
import { gametesNd, etiqN, etiqGamete } from "./genetique-humaine-outils.js";

const RM = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
const CY = 342, PL = 500, Y0 = 136, Y1 = 548;
const LH = 62, SPR = 9, BUL = 7, WCH = 10;
const PII = [126, 458, 542, 874];
const f1 = (v) => Number(v).toFixed(1);
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lisse = (t) => t * t * (3 - 2 * t);
const bump = (u, a, b, c, d) => clamp((u - a) / (b - a), 0, 1) * clamp((d - u) / (d - c), 0, 1);
const SOUS = (u) => (u < 0.5 ? "Début de prophase I : chromosomes dupliqués" : u < 1.4 ? "Prophase I : les homologues s’apparient" : u < 1.9 ? "Fin de prophase I : les tétrades gagnent la plaque"
  : u < 2.3 ? "Métaphase I" : u < 2.8 ? "Anaphase I" : u < 3.5 ? "Fin de la division I" : u < 4.5 ? "Métaphase II" : u < 5.5 ? "Anaphase II" : "Quatre cellules");

/** où est le centre du chromosome c (« a » accent, « b » encre) au palier entier k */
function cle(c, k, nd) {
  const a = c === "a";
  switch (k) {
    case 0: return a ? { x: 446, y: 292 } : { x: 556, y: 394 };
    case 1: return a ? { x: 482, y: CY } : { x: 518, y: CY };
    case 2: return a ? { x: PL - 34, y: CY } : { x: PL + 34, y: CY };
    case 3: return nd === 1 ? { x: 220, y: a ? 268 : 416 } : { x: a ? 220 : 780, y: CY };
    default: return nd === 1 ? { x: 292, y: a ? 268 : 416 } : { x: a ? 292 : 708, y: CY };
  }
}
/** le décalage de la chromatide i par rapport au centre du chromosome c, au palier k */
function decal(c, k, i, nd) {
  const sg = i ? 1 : -1;
  if (k <= 4) return sg * SPR;
  // division II : normalement chaque chromatide gagne le pôle de son côté ; en nd:2, les deux chromatides de « a » vont à gauche
  const D = k === 5 ? 80 : 104;
  if (nd === 2 && c === "a") return -D + (i ? 14 : -14);
  return sg * D;
}
const pos = (c, u, nd) => {
  const k = Math.min(4, Math.floor(u)), f = lisse(clamp(u - k, 0, 1)), a = cle(c, k, nd), b = cle(c, Math.min(4, k + 1), nd);
  return { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f) };
};
const off = (c, u, i, nd) => {
  const k = Math.min(5, Math.floor(u)), f = lisse(clamp(u - k, 0, 1));
  return lerp(decal(c, k, i, nd), decal(c, Math.min(6, k + 1), i, nd), f);
};
// un arc de longueur 2L, à `off` du centre, creusé de `bul` vers le centre
function arcD(x, y, L, o, bul) {
  const g = o < 0 ? -1 : 1, px = x + o, qx = x + o - g * bul;
  return `M${f1(px)} ${f1(y - L)} Q${f1(qx)} ${f1(y)} ${f1(px)} ${f1(y + L)}`;
}

export function scenesC(ctx, O, FIN) {
  const { E, scene } = ctx;
  const { fx, setFx, titre } = O;
  const trans = (css) => (RM.matches ? "none" : css);
  const show = (el, o) => { el.style.opacity = o; };
  const ln = (parent, k, w, a) => E("line", { class: k, "stroke-width": w, "stroke-linecap": "round", ...(a || {}) }, parent);
  const setL = (el, x1, y1, x2, y2) => { el.setAttribute("x1", f1(x1)); el.setAttribute("y1", f1(y1)); el.setAttribute("x2", f1(x2)); el.setAttribute("y2", f1(y2)); };
  // un petit chromosome vertical (le dessin de la fécondation)
  // un seul bâtonnet : à la fécondation, un gamète porte des chromosomes à UNE chromatide, comme les cellules de la méiose juste au-dessus
  const mini = (parent, k, L = 40) => {
    const g = E("g", {}, parent);
    g.__l = ln(g, k, 7, { x1: 0, y1: -L, x2: 0, y2: L });
    g.__c = E("circle", { cx: 0, cy: 0, r: 6, class: `s-bg ${k}`, "stroke-width": 2 }, g);
    return g;
  };

  scene("nd", {
    p: { u: 0, nd: 0, pr: "21", al: 0, alT: "H h", cnt2: 0, etq: ["", "", "", ""], cur: -1, flash: -1, fz: 0, fg: 0, fp: "", fzf: "", nom: "" },
    build(g) {
      this.ti = titre(g, "La méiose : une seule paire dessinée", "");
      this.cells = [0, 1, 2, 3].map(() => E("rect", { class: "cell" }, g));
      this.nuc = E("circle", { cx: PL, cy: CY, r: 150, class: "k-dim nofill", "stroke-width": 2, "stroke-dasharray": "8 6" }, g);
      this.pl = [0, 1, 2].map(() => ln(g, "k-dim", 1.8, { "stroke-dasharray": "7 6" }));
      this.polI = [0, 1].map(() => E("circle", { r: 7, class: "s-ink" }, g));
      this.polII = [0, 1, 2, 3].map(() => E("circle", { r: 7, class: "s-ink" }, g));
      this.ch = ["a", "b"].map((c) => {
        const k = c === "a" ? "k-a" : "k-ink";
        const arcs = [0, 1].map(() => E("path", { class: `${k} nofill`, "stroke-width": WCH, "stroke-linecap": "round" }, g));
        const cen = E("circle", { r: 7.5, class: `s-bg ${k}`, "stroke-width": 3 }, g);
        const cen2 = [0, 1].map(() => E("circle", { r: 7.5, class: `s-bg ${k}`, "stroke-width": 3 }, g));
        const lab = [0, 1].map(() => fx(g, 0, 0, "", "t-big2 s-ink", "middle", 28));
        return { c, k, arcs, cen, cen2, lab };
      });
      this.note = [fx(g, 500, 654, "", "t-sous", "middle", 16), fx(g, 500, 692, "", "t-sous", "middle", 16)];
      this.cnt = [0, 1, 2, 3].map(() => [fx(g, 0, 578, "", "t-lab s-dim", "middle", 17), fx(g, 0, 606, "", "t-lab2 s-ink", "middle", 22)]);
      this.etqT = [0, 1, 2, 3].map(() => fx(g, 0, 590, "", "t-lab2 s-a", "middle", 24));
      this.cur = E("polygon", { class: "s-a" }, g);
      // la fécondation : un panneau par-dessus les quatre cellules
      this.Z = E("g", {}, g);
      E("rect", { x: 40, y: 118, width: 920, height: 496, rx: 16, class: "cell" }, this.Z);
      this.zc = [190, 450, 790].map((x, i) => {
        const gg = E("g", {}, this.Z);
        E("circle", { cx: x, cy: 340, r: 100, class: "s-bg k-ink", "stroke-width": 3 }, gg);
        const rods = [0, 1, 2].map(() => mini(gg, "k-ink"));
        const nomT = fx(gg, x, 206, "", "t-lab2 s-ink", "middle", 22), sousT = fx(gg, x, 482, "", "t-lab2 s-ink", "middle", 24);
        return { gg, rods, nomT, sousT, x };
      });
      fx(this.Z, 320, 350, "+", "t-big2 s-ink", "middle", 44); fx(this.Z, 620, 350, "=", "t-big2 s-ink", "middle", 44);
      this.zNom = fx(this.Z, 500, 584, "", "t-big2 s-a", "middle", 34);
      this.Z.style.transition = trans("opacity .45s ease");
      this.etqT.forEach((t) => (t.style.transition = trans("opacity .3s ease")));
    },
    render() {
      const p = this.p, u = clamp(p.u, 0, 6), nd = Math.round(p.nd), dz = 1 - clamp(p.fz, 0, 1);      // dz : ce que le panneau de la fécondation recouvre s'efface avec lui
      this.ti.set(p.fz > 0.5 ? "La fécondation" : "La méiose : une seule paire dessinée", p.fz > 0.5 ? "Fécondation : gamète + gamète = œuf" : SOUS(u));
      /* les cellules : une, deux (cytocinèse de la division I), quatre (division II) */
      const s1 = lisse(clamp((u - 2.65) / 0.35, 0, 1)), s2 = lisse(clamp((u - 5.35) / 0.65, 0, 1));
      const x1A = lerp(110, 96, s1), Rx1 = lerp(890, 512, s1), Rx2 = lerp(890, 904, s1);
      const R = [
        [x1A, lerp(lerp(890, 488, s1), 280, s2), 1],
        [lerp(488, 304, s2), 488, clamp(s2 * 4, 0, 1)],
        [Rx1, lerp(Rx2, 696, s2), clamp(s1 * 4, 0, 1)],
        [lerp(904, 720, s2), 904, clamp(s2 * 4, 0, 1)],
      ];
      const cc = R.map(([a, b, op], i) => {
        const r = this.cells[i];
        r.setAttribute("x", f1(a)); r.setAttribute("y", f1(Y0)); r.setAttribute("width", f1(Math.max(0, b - a))); r.setAttribute("height", f1(Y1 - Y0));
        r.setAttribute("rx", f1(Math.min(90, Math.max(0, (b - a) / 2)))); r.style.opacity = op;
        r.setAttribute("class", `cell${p.flash === i && u >= 5.9 ? " hl-a" : ""}`);
        return { x: (a + b) / 2, op };
      });
      show(this.nuc, clamp(1 - (u - 0.1) / 0.5, 0, 1));
      /* les plaques et les pôles */
      const opP1 = bump(u, 1.2, 1.5, 2.3, 2.6), opP2 = bump(u, 3.6, 3.9, 4.9, 5.2);
      [[PL, opP1], [PII[0] / 2 + PII[1] / 2, opP2], [PII[2] / 2 + PII[3] / 2, opP2]].forEach(([x, op], i) => { setL(this.pl[i], x, 172, x, 520); this.pl[i].style.opacity = op; });
      const opI = bump(u, 1.6, 1.95, 2.75, 3.0), opII = bump(u, 3.6, 3.9, 5.0, 5.3), pI = [x1A + 30, Rx2 - 30];
      this.polI.forEach((c, i) => { c.setAttribute("cx", f1(pI[i])); c.setAttribute("cy", CY); c.style.opacity = opI; });
      this.polII.forEach((c, i) => { c.setAttribute("cx", f1(PII[i])); c.setAttribute("cy", CY); c.style.opacity = opII; });
      /* les chromosomes : deux arcs joints par un centromère, qui ne se clive qu'après la métaphase II */
      const sepOp = clamp((u - 4) * 10, 0, 1), cenOp = 1 - sepOp, bul = BUL * clamp(1 - (u - 4) * 3, 0, 1);
      const al = p.al ? String(p.alT).split(" ") : null;
      this.ch.forEach((ob, ci) => {
        const q = pos(ob.c, u, nd), offs = [0, 1].map((i) => off(ob.c, u, i, nd));
        ob.arcs.forEach((a, i) => a.setAttribute("d", arcD(q.x, q.y, LH, offs[i], bul)));
        ob.cen.setAttribute("cx", f1(q.x)); ob.cen.setAttribute("cy", f1(q.y)); show(ob.cen, cenOp);
        ob.cen2.forEach((c, i) => { c.setAttribute("cx", f1(q.x + offs[i])); c.setAttribute("cy", f1(q.y)); show(c, sepOp); });
        const t = al ? al[ci] || "" : "";
        ob.lab.forEach((l, i) => { setFx(l, t); l.setAttribute("x", f1(i ? q.x + offs[1] : lerp(q.x, q.x + offs[0], sepOp))); l.setAttribute("y", f1(q.y - LH - 12)); show(l, al ? (i ? sepOp : 1) * dz : 0); });
      });
      /* les gamètes : le nombre d'exemplaires de la paire, sous chacun */
      const C = gametesNd(nd), gv = clamp((u - 5.6) / 0.4, 0, 1) * clamp(p.cnt2, 0, 1) * dz;
      const xs = [188, 396, 604, 812];
      this.cnt.forEach(([a, b], i) => {
        const c = C[i];
        a.setAttribute("x", xs[i]); b.setAttribute("x", xs[i]);
        setFx(a, `${c} exemplaire${c > 1 ? "s" : ""}`); setFx(b, etiqN(c));
        show(a, gv); show(b, gv);
      });
      const v = clamp((u - 5.8) / 0.2, 0, 1);
      this.etqT.forEach((t, i) => { t.setAttribute("x", xs[i]); setFx(t, p.etq[i] || ""); show(t, p.etq[i] ? v * dz : 0); });
      // le gamète en cours (manipulation) : un triangle sous sa cellule
      const cu = p.cur;
      this.cur.setAttribute("points", cu >= 0 ? `${xs[cu]},${Y1 + 8} ${xs[cu] - 12},${Y1 + 28} ${xs[cu] + 12},${Y1 + 28}` : "0,0 0,0 0,0");
      show(this.cur, cu >= 0 && u >= 5.8 ? dz : 0);
      const gen = p.pr === "21" ? "le chromosome 21" : "les deux X de la mère";
      setFx(this.note[0], p.fz > 0.5 ? "Une seule paire est dessinée." : `Une seule paire est dessinée : ${gen}.`); setFx(this.note[1], "Les autres paires ne sont pas dessinées.");
      /* la fécondation */
      const fz = clamp(p.fz, 0, 1);
      show(this.Z, fz); this.Z.style.pointerEvents = fz > 0.5 ? "auto" : "none";
      if (fz > 0) {
        const c = C[clamp(Math.round(p.fg), 0, 3)], X = p.pr !== "21";
        // la couleur d'un bâtonnet suit son origine : les homologues du gamète de la mère (accent, encre), le chromosome du gamète du père (accent) ; l'œuf les réunit
        const kM = Array.from({ length: c }, (_, j) => (j === 0 ? "k-a" : "k-ink")), kP = ["k-a"];
        const cols = [kM, kP, [...kM, ...kP]], rodsDe = cols.map((x) => x.length);
        const noms = [`gamète ${etiqN(c)}`, "gamète normal", "œuf"];
        const sous = [X ? etiqGamete(c) : `${c} exemplaire${c > 1 ? "s" : ""}`, p.fp || "", p.fzf || ""];
        this.zc.forEach((z, i) => {
          setFx(z.nomT, noms[i]); setFx(z.sousT, sous[i]);
          const n = rodsDe[i], dx = n === 1 ? [0] : n === 2 ? [-22, 22] : n === 3 ? [-34, 0, 34] : [];
          z.rods.forEach((r, j) => { r.setAttribute("transform", `translate(${f1(z.x + (dx[j] || 0))} 340)`); show(r, j < n ? 1 : 0); const k = cols[i][j] || "k-ink"; r.__l.setAttribute("class", k); r.__c.setAttribute("class", `s-bg ${k}`); });
        });
        setFx(this.zNom, p.nom || ""); show(this.zNom, p.nom ? 1 : 0);
      }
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
        fx(gg, 140, y, l[0], i === FIN.length - 1 ? "t-lab2 s-a" : "t-lab2 s-ink", "start"); fx(gg, 140, y + 32, l[1], "t-lab2 s-dim gh-fin2", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
