/* eslint-disable */
// @ts-nocheck
/**
 * Scènes NOUVELLES de « La génétique humaine » : `caryotype` (copie adaptée du mode `kar` / `homme46` de la
 * scène de la leçon sur la méiose, plan §3.2) et `echiquier` (un échiquier à gonosomes, écrit pour cette
 * leçon : au plus deux grilles, de 1 × 2 à 2 × 2 cases).
 *
 * `caryotype` : les 46 chromosomes d'une cellule en métaphase, étalés (`tri` = 0) puis rangés par paires,
 * 1 à 22, plus le groupe des gonosomes (`tri` = 1). Chaque paire attend la précédente (un décalage par
 * paire : aucune trajectoire n'en croise une autre qui bouge en même temps). Positions de l'étalement tirées
 * d'une graine fixe, sur une grille : deux chromosomes ne se touchent jamais. Longueurs : `longueursPaires`.
 *   sx   les gonosomes : XX, XY, XXY, X ;  t21 : un troisième chromosome 21 ;  trl : une translocation
 *   num  les numéros ;  orig : l'origine (père en accent, mère en encre) ;  cnt : « 2n = N » (calculé)
 *   frm  la formule calculée ;  nom : le nom du syndrome (texte) ;  hl : « G » ou un numéro de paire
 *   vide : un cadre vide « caryotype à venir » ;  src : une ligne de légende ;  tit : le titre
 * Retiré de la scène d'origine : « 22 paires d'autosomes et 1 paire de gonosomes (XY) » et « 2n = 46 »,
 * écrits d'office (ils donneraient la réponse). Les lettres X et Y sous les gonosomes restent : un sujet
 * les donne.
 *
 * `echiquier` : G, une clé de `GR` (ou deux, empilées) ; fill (cases remplies, ou -1 : celles que l'élève
 * touche) ; cd (la ligne « conductrice ») ; cls (cases surlignées) ; bar (cases barrées) ; barl (leur légende).
 */
import { caryo, longueursPaires, lab } from "./genetique-humaine-outils.js";

const RM = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : { matches: false };
const f1 = (v) => Number(v).toFixed(1);
const lisse = (t) => t * t * (3 - 2 * t);
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
// une graine fixe : le même étalement à chaque visite
const graine = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const PHI = 0.19;
const LMAX = 96, ECHELLE_VRAC = 0.55;
const TRL_K = ["k-a", "k-ink"];                  // la couleur de la paire 5 (accent), puis celle de la paire 11 (encre)
const PAIRE_TRL = [4, 10];                     // la translocation : un segment passe d'un chromosome de la paire 5 à un de la paire 11, et inversement

export function scenesB(ctx, O, GR) {
  const { E, scene } = ctx;
  const { fx, setFx, titre } = O;
  const clear = (g) => { while (g.firstChild) g.removeChild(g.firstChild); };
  const ln = (parent, k, w, a) => E("line", { class: k, "stroke-width": w, "stroke-linecap": "round", ...(a || {}) }, parent);
  const trans = (css) => (RM.matches ? "none" : css);
  const show = (el, o) => { el.style.opacity = o; };

  // un chromosome vertical à deux chromatides, centré sur (0, 0)
  const rod = (parent, L, k, w = 7) => {
    const g = E("g", {}, parent), h = L / 2;
    [PHI, -PHI].forEach((a) => ln(g, k, w, { x1: f1(h * Math.sin(a)), y1: f1(-h * Math.cos(a)), x2: f1(-h * Math.sin(a)), y2: f1(h * Math.cos(a)) }));
    E("circle", { cx: 0, cy: 0, r: w * 0.62, class: `s-bg ${k}`, "stroke-width": 2.5 }, g);
    return g;
  };

  scene("caryotype", {
    p: { tri: 1, sx: "XY", t21: 0, trl: 0, num: 0, orig: 0, cnt: 0, frm: 0, nom: "", hl: null, src: "", tit: "Un caryotype", vide: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.K = E("g", {}, g);
      this.cadre = E("g", {}, g);
      E("rect", { x: 70, y: 140, width: 860, height: 380, rx: 16, class: "k-dim nofill", "stroke-width": 2.5, "stroke-dasharray": "10 8" }, this.cadre);
      fx(this.cadre, 500, 340, "caryotype à venir", "t-big s-dim", "middle", 30);
      this.hlR = E("rect", { rx: 12, class: "k-a nofill", "stroke-width": 4, "stroke-dasharray": "8 6" }, g);
      this.hlR.style.transition = trans("opacity .3s ease");
      this.srcT = fx(g, 500, 548, "", "t-lab s-dim", "middle", 20);
      this.orig = E("g", {}, g);
      ln(this.orig, "k-ink", 6, { x1: 250, y1: 548, x2: 280, y2: 548 }); fx(this.orig, 292, 555, "reçu de la mère", "t-lab s-ink", "start", 20);
      ln(this.orig, "k-a", 6, { x1: 560, y1: 548, x2: 590, y2: 548 }); fx(this.orig, 602, 555, "reçu du père", "t-lab s-ink", "start", 20);
      // un trait devant chaque mot, pas un nom de couleur : l'encre est noire en clair et blanche en sombre
      this.trlT = E("g", {}, g);
      [[210, "k-a", `venu du ${PAIRE_TRL[0] + 1}`], [430, "k-ink", `venu du ${PAIRE_TRL[1] + 1}`], [650, "k-dim", "les autres"]].forEach(([x, k, t]) => {
        ln(this.trlT, k, 6, { x1: x, y1: 548, x2: x + 30, y2: 548 }); fx(this.trlT, x + 42, 555, t, "t-lab s-ink", "start", 20);
      });
      this.cntT = fx(g, 500, 596, "", "t-big2 s-ink", "middle", 30);
      this.nomT = fx(g, 500, 636, "", "t-big2 s-a", "middle", 30);
      this._cle = null;
    },
    /* la liste des chromosomes : (paire, rang dans la paire, longueur, origine) puis les gonosomes */
    buildK(sx, t21) {
      const K = this.K; clear(K);
      const Ls = longueursPaires("homme46", LMAX), L = [];
      for (let i = 0; i < 22; i++) {
        const n = t21 && i === 20 ? 3 : 2;
        for (let j = 0; j < n; j++) L.push({ pair: i, j, n, L: Ls[i], pere: j === 0, ecart: n === 3 ? 20 : 11 });
      }
      [...sx].forEach((c, j, a) => L.push({ pair: 22, j, n: a.length, L: c === "X" ? 76 : 36, pere: c === "Y", gon: c, ecart: a.length === 3 ? 30 : 11 }));
      // l'étalement : une grille de 11 × 5, une case chacune, tirage fixe
      const R = graine(7), cases = [];
      for (let r = 0; r < 5; r++) for (let c = 0; c < 11; c++) cases.push([c, r]);
      for (let i = cases.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [cases[i], cases[j]] = [cases[j], cases[i]]; }
      this.ch = L.map((c, i) => {
        const [col, row] = cases[i];
        c.vx = 70 + 78 * col + 78 * 0.0 + (R() - 0.5) * 8; c.vy = 175 + 74 * row + (R() - 0.5) * 8; c.va = (R() - 0.5) * 150;
        // le rang : 12 paires en haut, 10 paires puis le groupe des gonosomes en bas
        const slot = c.pair, row2 = slot < 12 ? 0 : 1, col2 = row2 ? slot - 12 : slot;
        const dx = c.n === 1 ? 0 : (c.j - (c.n - 1) / 2) * (c.ecart * (c.n === 2 ? 2 : 1));
        c.rx = 70 + col2 * 78 + dx; c.ry = row2 ? 400 : 225; c.row = row2; c.cx = 70 + col2 * 78;
        c.g = E("g", {}, K);
        c.rodG = rod(c.g, c.L, c.pere ? "k-a" : "k-ink", 7);
        c.k = c.rodG.querySelectorAll("line");
        c.cen = c.rodG.querySelector("circle");
        // la translocation : le haut d'un chromosome de la paire 5 et de la paire 11 change de chromosome
        // chaque chromosome prend le segment de l'autre, à la longueur de l'autre ; le corps et le segment étranger ont chacun la couleur de leur paire d'origine
        // en translocation, chaque paire a sa couleur : rouge (paire 5), noir (paire 11), gris (toutes les autres)
        c.kc = PAIRE_TRL.includes(c.pair) ? TRL_K[PAIRE_TRL.indexOf(c.pair)] : "k-dim";
        if (PAIRE_TRL.includes(c.pair) && c.j === 0) {
          const ix = PAIRE_TRL.indexOf(c.pair), kt = TRL_K[1 - ix];
          // deux segments de même longueur, plus courts qu'un bras : chaque chromosome garde sa longueur
          c.seg = E("g", {}, c.g); const h = c.L / 2, a = PHI, l = 0.5 * Math.min(Ls[PAIRE_TRL[0]], Ls[PAIRE_TRL[1]]);
          [a, -a].forEach((aa) => ln(c.seg, kt, 8, { x1: f1(h * Math.sin(aa)), y1: f1(-h * Math.cos(aa)), x2: f1((h - l) * Math.sin(aa)), y2: f1(-(h - l) * Math.cos(aa)) }));
        }
        return c;
      });
      // les numéros et les lettres, sous les paires
      this.nums = [];
      for (let i = 0; i < 23; i++) {
        const row2 = i < 12 ? 0 : 1, col2 = row2 ? i - 12 : i, x = 70 + col2 * 78, y = (row2 ? 400 : 225) + 48 + 26;
        const gon = i === 22;
        const t = fx(K, x, y, gon ? [...sx].join(" ") : String(i + 1), "t-lab s-ink", "middle", 20);
        this.nums.push({ t, gon, i, x, y: y - 26, row: row2 });
      }
    },
    render() {
      const p = this.p, ca = caryo(p.sx, !!p.t21);
      const cle = `${p.sx}|${p.t21}`;
      if (cle !== this._cle) { this._cle = cle; this.buildK(p.sx, !!p.t21); }
      const tri = clamp(p.tri, 0, 1), vide = clamp(p.vide, 0, 1);
      this.ti.set(p.tit, tri > 0.5 ? (p.num ? "chromosomes rangés par paires, numérotés" : "chromosomes rangés par paires") : "chromosomes d’une cellule en division, étalés");
      show(this.cadre, vide); show(this.K, 1 - vide);
      this.ch.forEach((c) => {
        // chaque paire attend la précédente : le décalage est celui de son numéro
        const d = (c.pair / 22) * 0.62, t = lisse(clamp((tri - d) / 0.38, 0, 1));
        const x = c.vx + (c.rx - c.vx) * t, y = c.vy + (c.ry - c.vy) * t, a = c.va * (1 - t), s = ECHELLE_VRAC + (1 - ECHELLE_VRAC) * t;
        c.g.setAttribute("transform", `translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s.toFixed(3)})`);
        const k = c.kc && p.trl > 0.5 ? c.kc : p.orig ? (c.pere ? "k-a" : "k-ink") : "k-ink";
        c.k.forEach((l) => l.setAttribute("class", k)); c.cen.setAttribute("class", `s-bg ${k}`);
        if (c.seg) c.seg.style.opacity = clamp(p.trl, 0, 1);
      });
      this.nums.forEach((n) => { n.t.style.opacity = clamp(p.num, 0, 1) * (tri > 0.99 ? 1 : 0); if (n.gon) n.t.style.opacity = tri > 0.99 ? 1 : 0; });
      show(this.orig, p.orig && tri > 0.99 ? 1 : 0);
      show(this.trlT, p.trl > 0.5 && tri > 0.99 ? 1 : 0);
      setFx(this.srcT, p.src || ""); show(this.srcT, p.src && !p.orig ? 1 : 0);
      setFx(this.cntT, p.frm ? ca.formule.replace("2n", "2*n*") : p.cnt ? ca.cnt.replace("2n", "2*n*") : "");
      show(this.cntT, p.cnt || p.frm ? 1 : 0);
      setFx(this.nomT, p.nom || ""); show(this.nomT, p.nom ? 1 : 0);
      // l'encadré : la paire ou le groupe des gonosomes
      const h = p.hl;
      if (h && tri > 0.99) {
        const i = h === "G" ? 22 : h - 1, n = this.nums[i];
        const larg = h === "G" ? (ca.sx.length > 2 ? 112 : 74) : 62, x = i === 22 ? 70 + 10 * 78 : n.x;
        const y = n.row ? 400 : 225;
        this.hlR.setAttribute("x", f1(x - larg / 2)); this.hlR.setAttribute("y", f1(y - 62)); this.hlR.setAttribute("width", larg); this.hlR.setAttribute("height", 150);
        this.hlR.style.opacity = 1;
      } else this.hlR.style.opacity = 0;
    },
  });

  /* ---------- l'échiquier ---------- */
  scene("echiquier", {
    p: { G: null, fill: 99, cd: 0, cls: [], bar: 0, barl: "", v2: 1 },
    manual: new Set(), onCell: null,
    build(g) {
      this.ti = titre(g, "Échiquier de croisement", "");
      this.R = E("g", {}, g);
      this.capT = fx(g, 500, 590, "", "t-lab2 s-a", "middle", 22);
      this._G = undefined;
    },
    buildG(keys) {
      const R = this.R; clear(R); this.gs = [];
      const liste = keys ? [].concat(keys).map((k) => GR[k]) : [];
      const n = liste.length;
      liste.forEach((D, gi) => {
        const gg = E("g", {}, R), o = { D, g: gg };
        const cols = D.cols.length, rows = D.rows.length;
        const haut = n === 1 ? 190 : 150 + gi * 215, cw = n === 1 ? 360 : 330, ch = n === 1 ? 160 : 100;
        const left = 500 - (cols * cw) / 2 + 70;
        o.sub = fx(gg, 500, haut - (n === 1 ? 66 : 52), D.sub, "t-lab2 s-ink", "middle", 24);
        o.colH = D.cols.map((c, i) => fx(gg, left + cw * (i + 0.5), haut - 14, `${c.pl} ${c.t}`, "t-lab2 s-ink", "middle", 28));
        o.rowH = D.rows.map((r, i) => fx(gg, left - 12, haut + ch * (i + 0.5) + 8, `${r.pl} ${r.t}`, "t-lab2 s-ink", "end", 28));
        o.cells = D.cells.map((c, i) => {
          const cg = E("g", { style: "cursor:pointer" }, gg), x = left + cw * c.ci, y = haut + ch * c.ri, o2 = { c, g: cg };
          o2.r = E("rect", { x: f1(x + 3), y: f1(y + 3), width: cw - 6, height: ch - 6, rx: 8, class: "cell" }, cg);
          o2.t = E("g", {}, cg); o2.t.style.transition = trans("opacity .3s ease");
          const lines = [c.t1, c.t2, c.t3].filter((x) => x != null);
          o2.l1 = fx(o2.t, x + cw / 2, y + ch / 2 - (n === 1 ? 14 : 6), c.t1, "t-big2 s-ink", "middle", n === 1 ? 32 : 28);
          o2.l2 = fx(o2.t, x + cw / 2, y + ch / 2 + (n === 1 ? 22 : 26), c.t2, "t-lab2 s-ink", "middle", n === 1 ? 24 : 22);
          o2.l3 = c.t3 ? fx(o2.t, x + cw / 2, y + ch / 2 + 52, c.t3, "t-lab s-a", "middle", 20) : null;
          o2.k = ln(cg, "k-dim", 3, { x1: f1(x + cw - 40), y1: f1(y + 24), x2: f1(x + 40), y2: f1(y + ch - 24) });
          cg.addEventListener("click", () => { this.onCell && this.onCell(i, gi); });
          return o2;
        });
        this.gs.push(o);
      });
    },
    render() {
      const p = this.p;
      if (JSON.stringify(p.G) !== this._G) { this._G = JSON.stringify(p.G); this.buildG(p.G); }
      this.ti.set(this.gs && this.gs[0] ? "Échiquier de croisement" : "", "");
      this.gs.forEach((o, gi) => {
        o.g.style.opacity = gi === 1 ? clamp(p.v2, 0, 1) : 1;
        o.cells.forEach((c, i) => {
          const manuel = p.fill < 0, fait = manuel ? this.manual.has(i) : i < p.fill;
          c.t.style.opacity = fait ? 1 : 0;
          const hl = (p.cls || []).includes(i) && gi === 0;
          c.r.setAttribute("class", `cell${hl ? " hl-a" : ""}`);
          c.l3 && (c.l3.style.opacity = p.cd ? 1 : 0);
          c.k.style.opacity = p.bar && c.c.bar && fait ? 1 : 0;
        });
      });
      setFx(this.capT, p.barl || ""); this.capT.style.opacity = p.barl && p.bar ? 1 : 0;
    },
  });
}
