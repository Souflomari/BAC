/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le génie génétique », fin de leçon : le tableau (insulines, protéine Bt, trois lots, digestion),
 * le schéma des étapes (six repères à légender), le document du bac (carte du fragment et du plasmide), la fin.
 *
 * Copiées de `meiose-scenes-b.js` (`table` : lignes révélées une à une) et de `expression-genetique-scenes-c.js`
 * (`schema`, `bac`, `end`). Aucun type de scène nouveau ; tous les nombres viennent de `genie-genetique-outils.js`.
 */
import { INSULINES, nbMot, CRY, LOTS, CARTE, ETAPES, SITES } from "./genie-genetique-outils";

/** Les repères du schéma : la légende (une des six étapes), et un indice qui ne la donne pas. */
export const REPERES = [
  { t: ETAPES[0], i: "Un fragment d’ADN humain, coupé de part et d’autre du gène : quelle est cette étape ?" },
  { t: ETAPES[1], i: "Un anneau d’ADN dessiné avec une coupure, prêt à recevoir un morceau." },
  { t: ETAPES[2], i: "Le gène est dans l’anneau : qu’a-t-il fallu faire des coupures restantes ?" },
  { t: ETAPES[3], i: "Le plasmide recombiné est maintenant à l’intérieur de la bactérie." },
  { t: ETAPES[4], i: "Une boîte où seules quelques colonies ont poussé : quelle étape les a choisies ?" },
  { t: ETAPES[5], i: "La chaîne qui sort de la bactérie : que fait-elle du gène qu’elle porte ?" },
];

export function scenesC(ctx) {
  const { E, clamp, ty, show, scene } = ctx;
  const txt = (parent, x, y, str, cls, anchor) => E("text", { x, y, class: cls, "text-anchor": anchor || "start", text: ty(str) }, parent);
  const coupe2 = (s) => { const m = s.indexOf(" ", Math.floor(s.length / 2) - 4); const k = m < 0 ? s.lastIndexOf(" ") : m; return k < 0 ? [s] : [s.slice(0, k), s.slice(k + 1)]; };
  const wav = (x0, x1, y, amp = 0, per = 16) => { let d = ""; for (let x = x0; x <= x1; x += 4) d += (x > x0 ? "L" : "M") + x + " " + (y + amp * Math.sin((x - x0) / per)).toFixed(1); return d; };
  const arc = (cx, cy, R, f0, f1) => {
    const a = (f) => [cx + R * Math.sin(2 * Math.PI * f), cy - R * Math.cos(2 * Math.PI * f)];
    const [x0, y0] = a(f0), [x1, y1] = a(f1);
    return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${R} ${R} 0 ${f1 - f0 > 0.5 ? 1 : 0} 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  };

  /* un tableau : colonnes { w }, une ligne d'en-têtes, des lignes ; chaque case est une liste de lignes de texte */
  function tableau(parent, { x0 = 60, y0 = 160, cols, head, rows, rowH = 96, headH = 70 }) {
    const gs = [];
    const ligne = (cells, y, h, cls, haut) => {
      const g = E("g", {}, parent);
      let x = x0;
      cells.forEach((c, i) => {
        E("rect", { x, y, width: cols[i], height: h, class: haut ? "reg f-c" : "cell" }, g);
        if (haut) E("rect", { x, y, width: cols[i], height: h, class: "k-line nofill", "stroke-width": 1.5 }, g);
        const L = Array.isArray(c) ? c : [c], n = L.length;
        L.forEach((l, k) => txt(g, x + cols[i] / 2, y + h / 2 + (k - (n - 1) / 2) * 30 + 6, l, cls, "middle"));
        x += cols[i];
      });
      gs.push(g);
    };
    ligne(head, y0, headH, "t-sous sans-halo", true);
    rows.forEach((r, i) => ligne(r, y0 + headH + i * rowH, rowH, "t-titre s-ink"));
    return gs;
  }

  /* ---------- 1. le tableau : insulines (ins), protéine Bt (cry), trois lots (lots), digestion (plus) ---------- */
  scene("table", {
    p: { mode: "ins", n: 0, dig: 0 },
    build(g) {
      this.titre = txt(g, 500, 66, "", "t-titre s-ink", "middle");
      this.sous = txt(g, 500, 96, "", "t-sous", "middle");
      const diff = (n) => `${nbMot(n)} acide${n > 1 ? "s" : ""} aminé${n > 1 ? "s" : ""}`;
      this.m = {
        ins: E("g", {}, g), cry: E("g", {}, g), lots: E("g", {}, g), plus: E("g", {}, g),
      };
      this.rows = {
        ins: tableau(this.m.ins, {
          cols: [330, 550], head: [["insuline"], ["différence avec l’insuline humaine"]],
          rows: INSULINES.map((x) => [[x.cle === "bacterie" ? "produite par la bactérie" : `insuline de ${x.nom}`], x.diff === 0 ? ["aucun acide aminé", "de différence"] : [diff(x.diff), "de différence"]]), rowH: 110,
        }),
        cry: tableau(this.m.cry, {
          cols: [330, 300, 250], head: [["animal"], ["récepteur", "dans l’intestin"], ["effet de", "la protéine"]],
          rows: CRY.map((x) => [[x.nom, x.detail].filter(Boolean), [x.recepteur ? "oui" : "non"], [x.effet]]), rowH: 110,
        }),
        lots: tableau(this.m.lots, {
          x0: 50, cols: [90, 250, 190, 190, 130], head: [["lot"], ["plasmide"], ["sans", "antibiotique"], ["avec", "antibiotique"], ["protéine", "humaine"]],
          rows: LOTS.map((l) => [[String(l.n)], [l.plasmide.split(" ")[0], l.plasmide.split(" ").slice(1).join(" ")], l.sans ? ["pousse"] : ["ne pousse", "pas"], l.avec ? ["pousse"] : ["ne pousse", "pas"], [l.proteine ? "présente" : "absente"]]), rowH: 110,
        }),
      };
      // la digestion : un brin d'ADN d'aliment, découpé
      const P = this.m.plus;
      E("rect", { x: 80, y: 150, width: 840, height: 56, rx: 4, class: "reg f-c" }, P); E("rect", { x: 80, y: 150, width: 840, height: 56, rx: 4, class: "k-line nofill", "stroke-width": 1.5 }, P);
      txt(P, 500, 186, "pour aller plus loin, hors programme du bac", "t-titre s-ink", "middle");
      txt(P, 500, 300, "l’ADN d’une plante, dans un aliment", "t-sous", "middle");
      this.dna = [];
      for (let i = 0; i < 8; i++) this.dna.push(E("path", { d: wav(110 + i * 100, 110 + (i + 1) * 100 - 8, 400, 12, 13), class: "k-ink nofill", "stroke-width": 4 }, P));
      this.enz = [1, 2, 3, 4, 5, 6, 7].map((i) => E("ellipse", { cx: 110 + i * 100 - 4, cy: 400, rx: 16, ry: 24, class: "gg-enz" }, P));
      this.dgT = txt(P, 500, 490, "digestion : des morceaux", "t-titre s-ink", "middle");
      txt(P, 500, 470 + 90, "", "t-sous", "middle");
    },
    render() {
      const p = this.p, mode = p.mode;
      Object.entries(this.m).forEach(([k, g]) => show(g, k === mode ? 1 : 0));
      this.titre.textContent = ty({ ins: "Trois insulines", cry: "Une protéine, trois animaux", lots: "Document 2", plus: "" }[mode]);
      this.sous.textContent = ty({ ins: "comparées à l’insuline humaine", cry: "tableau construit à partir d’une règle établie", lots: "exercice construit, sur la forme des sujets", plus: "" }[mode]);
      const R = this.rows[mode];
      if (R) R.forEach((g, i) => show(g, i === 0 ? 1 : clamp(p.n - (i - 1), 0, 1)));
      this.dna.forEach((d, i) => d.setAttribute("transform", `translate(${((i - 3.5) * 8 * p.dig).toFixed(1)} ${((i % 2 ? 1 : -1) * 8 * p.dig).toFixed(1)})`));
      this.enz.forEach((e) => show(e, p.dig)); show(this.dgT, p.dig);
    },
  });

  /* ---------- 2. le schéma des étapes : le dessin, six repères à légender ---------- */
  const SCH = [[190, 290, 200], [500, 290, 200], [810, 290, 200], [810, 590, 520], [500, 590, 520], [190, 590, 520]];   // repère : x, y du rond ; y de l'objet
  scene("schema", {
    p: { dessin: 0, pl: 0, cur: 0 },
    build(g) {
      this.t = txt(g, 500, 66, "Le transfert d’un gène humain à une bactérie", "t-titre s-ink", "middle");
      this.d = E("g", {}, g);
      const D = this.d;
      // 1 : l'ADN humain coupé de part et d'autre du gène
      E("path", { d: wav(70, 310, 190, 0), class: "k-ink nofill", "stroke-width": 3 }, D); E("path", { d: wav(70, 310, 214, 0), class: "k-ink nofill", "stroke-width": 3 }, D);
      E("rect", { x: 140, y: 184, width: 100, height: 36, class: "reg f-a" }, D); E("rect", { x: 140, y: 184, width: 100, height: 36, class: "k-a nofill", "stroke-width": 2.5 }, D);
      [140, 240].forEach((x) => E("line", { x1: x, x2: x, y1: 168, y2: 236, class: "k-a", "stroke-width": 3, "stroke-dasharray": "5 4" }, D));
      // 2 : le plasmide ouvert
      E("path", { d: arc(500, 200, 56, 0.07, 0.93), class: "k-ink nofill", "stroke-width": 6, "stroke-linecap": "round" }, D);
      // 3 : le plasmide recombiné
      E("circle", { cx: 810, cy: 200, r: 56, class: "k-ink nofill", "stroke-width": 6 }, D);
      E("path", { d: arc(810, 200, 56, 0.92, 1.08), class: "k-a nofill", "stroke-width": 11 }, D);
      // 4 : la bactérie, un plasmide à l'intérieur
      E("rect", { x: 730, y: 470, width: 160, height: 76, rx: 38, class: "cell" }, D); E("circle", { cx: 790, cy: 508, r: 16, class: "k-a nofill", "stroke-width": 4 }, D);
      E("path", { d: "M758 508q10 -14 22 0t22 0", class: "k-dim nofill", "stroke-width": 2 }, D);
      // 5 : la boîte et ses colonies
      E("circle", { cx: 500, cy: 508, r: 66, class: "cell" }, D);
      [[-26, -20], [18, -30], [32, 6], [-8, 26], [-34, 18]].forEach(([dx, dy]) => E("circle", { cx: 500 + dx, cy: 508 + dy, r: 9, class: "s-ink" }, D));
      // 6 : la chaîne de la protéine
      const pts = [[80, 520], [118, 490], [156, 520], [194, 490], [232, 520], [270, 490]];
      pts.forEach(([x, y], i) => { if (i) E("line", { x1: pts[i - 1][0], y1: pts[i - 1][1], x2: x, y2: y, class: "k-ink", "stroke-width": 2.5 }, D); });
      pts.forEach(([x, y]) => E("circle", { cx: x, cy: y, r: 14, class: "gg-bd gg-bd-x" }, D));
      // les flèches
      [[330, 200, 430, 200], [580, 200, 730, 200], [730, 500, 590, 500], [420, 500, 300, 500]].forEach(([a, b, c, d]) => E("line", { x1: a, y1: b, x2: c, y2: d, class: "k-dim", "stroke-width": 2.5, "marker-end": "url(#arw)" }, D));
      E("path", { d: "M880 214H930V508H894", class: "k-dim nofill", "stroke-width": 2.5, "marker-end": "url(#arw)" }, D);
      // les six repères
      this.rep = SCH.map(([x, y], i) => {
        const rg = E("g", {}, g);
        const ring = E("circle", { cx: x, cy: y, r: 18, class: "gg-bd" }, rg);
        E("text", { x, y: y + 6, class: "gg-l16 s-ink", "text-anchor": "middle", "font-weight": 700, text: String(i + 1) }, rg);
        const L = coupe2(REPERES[i].t), lab = E("g", {}, rg);
        L.forEach((l, k) => txt(lab, x, y + 44 + k * 28, l, "t-titre s-ink", "middle"));
        return { ring, lab, rg };
      });
    },
    render() {
      const p = this.p;
      show(this.d, p.dessin); show(this.t, 1);
      this.rep.forEach(({ ring, lab, rg }, i) => {
        const fait = i < p.pl, actif = i === Math.round(p.pl) && p.dessin > 0.5;
        show(rg, p.dessin); ring.setAttribute("class", actif ? "gg-rep-on" : "gg-bd"); show(lab, fait ? 1 : 0);
      });
    },
  });

  /* ---------- 3. le document du bac : la carte d'un fragment d'ADN et d'un plasmide ---------- */
  const F = CARTE.fragment, P = CARTE.plasmide, XA = (v, L) => 100 + (v / L) * 800;
  scene("bac", {
    p: { doc: 0, hl: 0, e2: 0, e3: 0, c: 0, df: 0 },
    build(g) {
      this.d = E("g", {}, g);
      const D = this.d;
      txt(D, 500, 66, "Document 1 : un fragment d’ADN et un plasmide", "t-titre s-ink", "middle");
      txt(D, 500, 96, "exercice construit · positions en paires de bases", "t-sous", "middle");
      // le fragment
      txt(D, 100, 170, "fragment d’ADN portant la partie codante d’un gène", "t-sous");
      F.codante.forEach((v) => txt(D, XA(v, F.long), 302, String(v), "t-sous", "middle"));
      E("rect", { x: 100, y: 250, width: 800, height: 12, class: "cell" }, D);
      E("rect", { x: XA(F.codante[0], F.long), y: 236, width: XA(F.codante[1], F.long) - XA(F.codante[0], F.long), height: 40, class: "reg f-a" }, D);
      E("rect", { x: XA(F.codante[0], F.long), y: 236, width: XA(F.codante[1], F.long) - XA(F.codante[0], F.long), height: 40, class: "k-a nofill", "stroke-width": 2.5 }, D);
      txt(D, (XA(F.codante[0], F.long) + XA(F.codante[1], F.long)) / 2, 262, "partie codante", "t-titre s-ink", "middle");
      this.fe = []; this.fb = [];
      Object.entries(F.sites).forEach(([enz, ps]) => ps.forEach((x) => {
        const eco = enz === "EcoRI", cx = XA(x, F.long);
        const ln = E("line", { x1: cx, x2: cx, y1: eco ? 214 : 276, y2: eco ? 232 : 300, class: "k-ink", "stroke-width": 4 }, D);
        const tt = txt(D, cx, eco ? 206 : 328, `${enz} · ${x}`, "t-titre s-ink", "middle");
        (eco ? this.fe : this.fb).push(ln, tt);
      }));
      this.sx = E("g", {}, D);
      const bx = XA(F.sites.BamHI[0], F.long);
      txt(this.sx, bx, 356, "écartée", "t-titre s-a", "middle");
      // le plasmide
      txt(D, 100, 396, "plasmide (mis à plat)", "t-sous");
      E("rect", { x: 100, y: 470, width: 800, height: 12, class: "cell" }, D);
      const rs = XA(P.resistance[0], P.long), re = XA(P.resistance[1], P.long);
      E("rect", { x: rs, y: 456, width: re - rs, height: 40, class: "reg f-c" }, D); E("rect", { x: rs, y: 456, width: re - rs, height: 40, class: "k-line nofill", "stroke-width": 2 }, D);
      txt(D, (rs + re) / 2, 546, "gène de résistance", "t-sous", "middle");
      P.resistance.forEach((v) => txt(D, XA(v, P.long), 520, String(v), "t-sous", "middle"));
      this.pe = [];
      Object.entries(P.sites).forEach(([enz, ps]) => ps.forEach((x) => {
        const eco = enz === "EcoRI", cx = XA(x, P.long);
        const ln = E("line", { x1: cx, x2: cx, y1: 436, y2: 452, class: "k-ink", "stroke-width": 4 }, D);
        const tt = txt(D, cx, 428, `${enz} · ${x}`, "t-titre s-ink", "middle");
        if (eco) this.pe.push(ln, tt);
      }));
      // le tableau des enzymes
      txt(D, 100, 570, "séquence reconnue, de 5′ vers 3′", "t-sous");
      Object.keys(F.sites).forEach((enz, i) => {
        txt(D, 100 + i * 400, 612, enz, "t-titre s-ink");
        txt(D, 100 + i * 400, 650, `5′-${SITES[enz].seq}-3′`, "mono t-mid s-ink");
      });
      // la consigne de la Partie I (bac-p1-vf)
      this.cg = E("g", {}, g);
      E("rect", { x: 60, y: 130, width: 880, height: 330, rx: 6, class: "cell" }, this.cg);
      txt(this.cg, 500, 66, "Partie I : une question du bac", "t-titre s-ink", "middle");
      txt(this.cg, 500, 96, "session de rattrapage 2024, question III", "t-sous", "middle");
      ["« Recopiez, sur votre feuille de rédaction, la lettre", "correspondante à chaque proposition parmi les propositions", "suivantes, puis écrivez devant chaque lettre « Vrai » ou « Faux ». »", "(1 pt, quatre propositions a à d)"].forEach((l, i) => txt(this.cg, 500, 220 + i * 56, l, i < 3 ? "t-titre s-ink" : "t-sous", "middle"));
      // la question à rédiger (bac-redige), mot pour mot
      this.df = E("g", {}, g);
      txt(this.df, 500, 66, "Partie I : une question du bac", "t-titre s-ink", "middle");
      txt(this.df, 500, 96, "session normale 2020, question I", "t-sous", "middle");
      ["« a. Définir le génie génétique. (0.5 pt)", "b. Citer deux exemples d’application", "du génie génétique, l’un dans le domaine", "agricole et l’autre dans le domaine", "médical. (0.5 pt) »"].forEach((l, i) => txt(this.df, 500, 190 + i * 62 + (i ? 24 : 0), l, "t-titre s-ink", "middle"));
    },
    render() {
      const p = this.p;
      show(this.d, p.doc); show(this.cg, p.c); show(this.df, p.df);
      this.fe.forEach((e) => e.setAttribute("class", (e.tagName === "line" ? "k-" : "s-") + (p.hl > 0.5 ? "a" : "ink") + (e.tagName === "line" ? "" : " t-titre")));
      this.pe.forEach((e) => e.setAttribute("class", (e.tagName === "line" ? "k-" : "s-") + (p.e3 > 0.5 ? "a" : "ink") + (e.tagName === "line" ? "" : " t-titre")));
      show(this.sx, p.e2);
      this.fb.forEach((e) => { e.style.opacity = 1 - 0.7 * p.e2; });
    },
  });

  /* ---------- 4. la fin : quatre lignes ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      txt(g, 90, 96, "Ce que tu as compris", "t-titre s-ink");
      const I = [
        ["Le code est commun :", "un gène ne se lit pas autrement ailleurs."],
        ["La même enzyme des deux côtés :", "les bouts collants s’apparient."],
        ["L’antibiotique trie :", "il ne crée rien."],
        ["Un gène de plus :", "la bactérie ne devient pas un autre être vivant."],
      ];
      this.items = I.map((l, i) => {
        const gg = E("g", {}, g), y = 190 + i * 130;
        E("text", { x: 90, y: y + 14, class: "t-cle s-ink", text: String(i + 1) }, gg);
        txt(gg, 140, y, l[0], "gg-l20 s-ink"); txt(gg, 140, y + 36, l[1], "gg-l20 s-dim");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
