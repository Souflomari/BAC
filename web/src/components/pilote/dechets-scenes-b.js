/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le gaz du marais », seconde moitié. Des copies adaptées de respiration-fermentation (`schema`, `bac`, `end`) :
 *   · `schema` : des blocs et des liaisons ; le jeu choisit le dessin : `four`, `sacs`, `tas`, `relier`, `decharge`, `aeration`, `margines` ;
 *   · `feuille` : une feuille où des lignes s'écrivent (`page`, `n`) : un item, une définition ;
 *   · `end` : le bilan. Des schémas : ni échelle, ni quantité.
 */
import { SACS, VALEURS, FIN, DBO0, fr, pc, coupe } from "./dechets-outils.js";
import { dessin, graine } from "./dechets-scenes-a.js";

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const f1 = (v) => Number(v).toFixed(1);

/** les feuilles : [texte, classe, nombre de lignes déjà écrites pour qu'elle paraisse] */
export const PAGES = {
  tri: { ti: "Un item de première partie", t: 36, L: [["E1 : transport vers le recyclage", 0], ["E2 : collecte", 0], ["E3 : tri à la maison", 0], ["E4 : déchargement au centre", 0], ["E5 : tri au centre", 0], ["maison, collecte, centre, recyclage", 1, "a"]] },
  casier: { ti: "Un item de première partie", t: 38, L: [["Enfouir, pour quoi faire ?", 0], ["a : valoriser le plastique", 0], ["b : faire du compost", 0], ["c : éviter la pollution", 0], ["d : valoriser le métal", 0], ["réponse : isoler le déchet", 1, "a"]] },
  dbo: { ti: "Le lixiviat, au départ de l’étude", L: [[`DBO₅ : ${fr(DBO0)} mg/L`, 0, "g"], ["Une rivière « excellente » : moins de 3 mg/L", 1, "a"], ["(grille d’un sujet de 2022)", 1]] },
  definir: { ti: "Ta copie", t: 34, L: [["Lixiviat :", 0, "g"], ["ce que c’est : un liquide", 1], ["d’où il vient : l’eau qui traverse", 1], ["ce qu’il contient : des polluants", 1]] },
};

export function scenesB(ctx, O) {
  const { E, scene } = ctx, { fx, setFx, titre } = O;
  const { show, ln, pt, re, fl, etq, epluchures, flacon } = dessin(ctx, O);
  const bloc = (g, x, y, w, h, t, max, k = "cell") => { re(g, x - w / 2, y - h / 2, w, h, k, { rx: 8, "stroke-width": 2.5 }); etq(g, x, y + 8, t, max); };

  scene("schema", {
    p: { jeu: "four", eau: 0, vap: 0, q: 0, out: 0, rep: 0, coeur: 0, pl: 0, terre: 0, pluie: 0, jus: 0, gaz: 0, puits: 0, lx: 0, casier: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", ""); this.G = {}; const J = (k) => (this.G[k] = E("g", {}, g));
      /* un camion entre dans un incinérateur */
      let G = J("four");
      ln(G, "k-ink", 3, 40, 520, 960, 520);
      re(G, 60, 400, 150, 84, "cell", { "stroke-width": 3 }); epluchures(G, 62, 402, 146, 80, 10, 9); re(G, 214, 428, 52, 56, "s-bg k-ink", { "stroke-width": 3 }); [95, 180, 240].forEach((x) => E("circle", { cx: x, cy: 498, r: 20, class: "s-bg k-ink", "stroke-width": 4 }, G));
      fx(G, 150, 380, "ordures", "de-l s-ink", "middle", 25); fl(G, 280, 450, 352, 450);
      re(G, 366, 330, 270, 190, "s-bg k-ink", { "stroke-width": 4 }); re(G, 570, 190, 46, 140, "s-bg k-ink", { "stroke-width": 4 });
      fx(G, 501, 372, "four", "de-l s-ink", "middle", 27); [430, 500, 570].forEach((x) => pt(G, `M${x} 505 Q${x - 32} 474 ${x} 414 Q${x + 32} 474 ${x} 505Z`, "k-ink nofill", 3));
      this.eau = E("g", {}, G); fx(this.eau, 150, 566, `${pc(SACS[0].eau)} d’eau`, "de-l s-ink", "middle", 27);
      this.el = E("g", {}, G); this.f1 = E("g", {}, this.el); fl(this.f1, 648, 430, 770, 430, "ink", 14, 34); this.f2 = E("g", {}, this.el); fl(this.f2, 648, 430, 770, 430, "ink", 6, 20); fx(this.el, 865, 424, "chaleur", "de-l s-ink", "middle", 25); fx(this.el, 865, 456, "→ électricité", "de-l s-ink", "middle", 25);
      this.va = E("g", {}, G); fl(this.va, 540, 322, 540, 214, "a", 10, 28); etq(this.va, 340, 250, "une part de la chaleur évapore l’eau", 20, "de-l s-a");
      this.qq = E("g", {}, G); re(this.qq, 690, 200, 250, 300, "cell", { rx: 8, "stroke-dasharray": "9 7", "stroke-width": 3 }); fx(this.qq, 815, 372, "?", "de-g s-ink", "middle", 60);
      this.ou = E("g", {}, G); fl(this.ou, 593, 184, 593, 128, "a"); fx(this.ou, 624, 160, "fumées, à filtrer", "de-l s-a", "start", 25); fl(this.ou, 648, 400, 740, 400); fx(this.ou, 752, 408, "chaleur", "de-l s-ink", "start", 25);
      pt(this.ou, "M650 516 Q690 470 740 516Z", "s-dim k-ink", 3); fx(this.ou, 752, 500, "cendres", "de-l s-a", "start", 25);
      /* deux sacs, deux communes */
      G = J("sacs");
      SACS.forEach((s, i) => { const x = 270 + i * 460;
        pt(G, `M${x - 120} 220 Q${x - 170} 330 ${x - 140} 440 Q${x} 470 ${x + 140} 440 Q${x + 170} 330 ${x + 120} 220 Q${x} 246 ${x - 120} 220Z`, "k-ink s-bg", 4);
        if (i === 0) epluchures(G, x - 130, 250, 260, 185, 26, 5); else { [[-90, 280, 70], [-20, 330, 90], [30, 270, 70], [-80, 390, 100]].forEach(([dx, y, w]) => { re(G, x + dx, y, w, 20, "cell", { "stroke-width": 3 }); ln(G, "k-dim", 2, x + dx + 8, y + 10, x + dx + w - 8, y + 10); }); pt(G, `M${x + 40} 360 l50 -10 l14 44 l-54 14Z`, "k-ink s-bg", 3); pt(G, `M${x - 110} 320 q20 -18 40 0 t40 0 l-6 40 q-30 14 -64 0Z`, "k-ink s-bg", 3); }
        fx(G, x, 186, `commune ${s.nom}`, "de-l s-ink", "middle", 27); etq(G, x, 502, s.ce, 28); fx(G, x, 544, `${s.eau}\u00a0% d’eau`, "de-l s-ink", "middle", 27); });
      this.rs = E("g", {}, G); ["méthanisation", "incinération"].forEach((t, i) => { re(this.rs, 120 + i * 460, 566, 300, 50, "s-bg k-a", { rx: 8, "stroke-width": 3 }); fx(this.rs, 270 + i * 460, 600, t, "de-l s-a", "middle", 26); });
      /* un tas d'épluchures, vu de dehors puis en coupe */
      G = J("tas");
      pt(G, "M130 520 Q250 220 500 190 Q750 220 870 520Z", "cell", 4); epluchures(G, 300, 270, 400, 240, 40, 7); epluchures(G, 210, 420, 120, 90, 8, 8); epluchures(G, 690, 420, 120, 90, 8, 2);
      ln(G, "k-ink", 3, 60, 520, 940, 520); [[200, 170], [290, 140], [720, 140], [810, 170]].forEach(([x, y]) => ln(G, "k-dim", 4, x, y, x - 14, y + 42)); fx(G, 500, 572, "tassé, trempé, jamais retourné", "de-l s-ink", "middle", 26);
      this.co = E("g", {}, G); E("ellipse", { cx: 500, cy: 400, rx: 190, ry: 96, class: "s-bg k-a", "stroke-width": 4 }, this.co); etq(this.co, 500, 408, "sans air : du méthane se forme", 16, "de-l s-a");
      /* quatre techniques, ce qu'elles rapportent */
      G = J("relier");
      this.va4 = VALEURS.map(([a, b], i) => { const y = 168 + i * 118; bloc(G, 210, y, 330, 88, a, 18); fl(G, 384, y, 452, y); const r = re(G, 462, y - 44, 490, 88, "s-bg k-dim", { rx: 8, "stroke-width": 2.5, "stroke-dasharray": "7 6" }), q = fx(G, 707, y + 9, "?", "de-l s-dim", "middle", 28), t = E("g", {}, G); etq(t, 707, y + 8, b, 27); return { r, q, t }; });
      /* la décharge, en coupe */
      G = J("decharge"); const R = graine(21);
      re(G, 40, 270, 920, 180, "cell"); re(G, 40, 450, 920, 76, "s-dim", { opacity: 0.25 }); re(G, 40, 526, 920, 84, "cell");
      this.solT = fx(G, 560, 312, "sol perméable", "de-l s-ink", "start", 25); fx(G, 60, 496, "eau souterraine", "de-l s-ink", "start", 25); fx(G, 60, 580, "roche imperméable", "de-l s-ink", "start", 25);
      pt(G, "M90 270 Q110 190 280 180 Q450 190 470 270 L440 372 L120 372Z", "s-bg k-ink", 3.5); epluchures(G, 130, 205, 300, 160, 34, 13); fx(G, 510, 236, "décharge", "de-l s-ink", "start", 25); ln(G, "k-ink", 2, 504, 230, 462, 246);
      this.te = E("g", {}, G); pt(this.te, "M84 270 Q104 180 280 168 Q456 180 476 270", "k-ink nofill", 15); for (let i = 0; i < 24; i++) { const u = i / 23, x = 100 + u * 360, y = 262 - 100 * Math.sqrt(Math.max(0, 1 - ((x - 280) / 190) ** 2)); pt(this.te, `M${f1(x)} ${f1(y + 4)} l-5 -16 M${f1(x)} ${f1(y + 4)} l5 -16`, "k-ink", 2); }
      this.pl = E("g", {}, G); for (let i = 0; i < 5; i++) ln(this.pl, "k-dim", 4, 110 + i * 42, 112 + (i % 2) * 14, 102 + i * 42, 140 + (i % 2) * 14); fx(this.pl, 70, 100, "pluie", "de-l s-ink", "start", 25);
      this.ju = E("g", {}, G); pt(this.ju, "M124 376 L436 376 L424 400 L136 400Z", "s-a", 1); this.juT = fx(this.ju, 456, 402, "jus", "de-l s-a", "start", 25);
      this.ga = E("g", {}, G); [[335, 146], [385, 158], [432, 184]].forEach(([x, y]) => fl(this.ga, x, y + 14, x, y - 24, "a", 4, 14)); fx(this.ga, 510, 176, "gaz", "de-l s-a", "start", 25);
      this.pu = E("g", {}, G); re(this.pu, 786, 214, 88, 300, "s-bg k-ink", { "stroke-width": 4 }); this.eauP = re(this.pu, 789, 452, 82, 60, "s-dim", { opacity: 0.4 }); pt(this.pu, "M776 214 L884 214 M796 214 L796 156 L864 156 L864 214 M830 156 L830 260", "k-ink nofill", 4); fx(this.pu, 830, 138, "puits", "de-l s-ink", "middle", 25);
      const LX = [], lx = (f) => { const q = E("g", {}, G); f(q); LX.push(q); }; this.LX = LX;
      lx((q) => [180, 280, 380].forEach((x) => fl(q, x, 404, x, 448, "a")));
      lx((q) => { re(q, 140, 452, 640, 72, "s-a", { opacity: 0.35 }); fl(q, 480, 488, 760, 488, "a"); });
      lx((q) => { re(q, 789, 452, 82, 60, "s-a", { opacity: 0.45 }); });
      lx((q) => { E("circle", { cx: 922, cy: 176, r: 17, class: "s-bg k-a", "stroke-width": 4 }, q); pt(q, "M922 194 L922 238 M900 212 L944 212 M922 238 L906 268 M922 238 L938 268", "k-a nofill", 4); });
      lx((q) => { fx(q, 700, 580, "traitement : coûteux", "de-l s-a", "middle", 25); });
      this.cs = E("g", {}, G); pt(this.cs, "M78 264 L116 412 L444 412 L482 264", "k-ink nofill", 11); fl(this.cs, 420, 389, 546, 389, "ink", 6, 18); re(this.cs, 552, 361, 196, 56, "s-bg k-ink", { rx: 6, "stroke-width": 3.5 }); fx(this.cs, 650, 398, "traitement", "de-l s-ink", "middle", 25);
      /* le document 3 de 2018 : deux bacs de lixiviats */
      G = J("aeration"); const cuve = (cx) => { pt(G, `M${cx - 150} 236 L${cx - 118} 470 L${cx + 118} 470 L${cx + 150} 236`, "k-ink nofill", 4.5); pt(G, `M${cx - 140} 300 L${cx + 140} 300 L${cx + 118} 468 L${cx - 118} 468Z`, "s-dim", 0, { opacity: 0.22 }); };
      cuve(260); cuve(720); ln(G, "k-ink", 3, 60, 472, 940, 472); fx(G, 260, 514, "lixiviat témoin", "de-l s-ink", "middle", 26); fx(G, 720, 514, "lixiviat aéré", "de-l s-ink", "middle", 26);
      [[560, 640], [880, 800]].forEach(([a, b]) => { pt(G, `M${a} 540 L${a} 184 L${b} 184`, "k-ink nofill", 3.5); fl(G, b, 184, b, 290); re(G, a - 28, 540, 56, 50, "s-bg k-ink", { "stroke-width": 3.5 }); pt(G, `M${a - 28} 540 l56 50 M${a + 28} 540 l-56 50`, "k-ink", 2); }); fx(G, 720, 574, "aérateurs", "de-l s-ink", "middle", 25);
      const mo = (gg, cx, n, s) => { const Q = graine(s); for (let i = 0; i < n; i++) re(gg, f1(cx - 105 + Q() * 200), f1(320 + Q() * 125), 13, 9, "s-ink", { transform: `rotate(${f1(Q() * 40)} ${cx} 380)` }); };
      mo(E("g", {}, G), 260, 22, 4); this.mo2 = E("g", {}, G); mo(this.mo2, 720, 22, 4);
      const AX = []; this.AX = AX; const ax = (f) => { const q = E("g", {}, G); f(q); AX.push(q); };
      ax((q) => { fx(q, 720, 160, "air", "de-l s-a", "middle", 26); });
      ax((q) => [[650, 350], [780, 340], [720, 420]].forEach(([x, y]) => { E("circle", { cx: x, cy: y, r: 23, class: "s-bg k-a", "stroke-width": 3 }, q); fx(q, x, y + 8, "O₂", "de-l s-ink", "middle", 21); }));
      ax((q) => { const Q = graine(6); for (let i = 0; i < 30; i++) E("ellipse", { cx: f1(620 + Q() * 200), cy: f1(316 + Q() * 140), rx: 7, ry: 4, class: "s-a" }, q); });
      G.insertBefore(AX[2], AX[1]); // les microbes passent derrière les bulles : « O₂ » se lit
      ax(() => {}); ax((q) => { fx(q, 720, 622, "DBO₅ en baisse", "de-l s-a", "middle", 26); });
      /* le document 3 de 2024 : le traitement des margines, et ce qui en sort */
      G = J("margines");
      const bo = (x, y, w, h, t, max, k = "s-bg k-dim") => { re(G, x - w / 2, y - h / 2, w, h, k, { rx: 8, "stroke-width": 3 }); etq(G, x, y + 8, t, max, "de-l s-ink"); };
      bo(130, 180, 220, 96, "margines", 16); fl(G, 246, 180, 306, 180); bo(490, 180, 360, 96, "électrocoagulation", 20); fl(G, 676, 180, 736, 180); bo(850, 180, 220, 96, "décantation", 16);
      fl(G, 870, 232, 870, 296); bo(850, 350, 220, 96, "boues organiques", 9);
      fl(G, 870, 402, 870, 468); bo(850, 522, 220, 96, "fertilisant organique", 12, "s-bg k-a");
      pt(G, "M790 230 L790 262 L400 262", "k-dim nofill", 3); fl(G, 400, 262, 400, 296); fx(G, 420, 290, "eau", "de-l s-ink", "start", 25);
      bo(400, 350, 300, 96, "cuve fermée", 16); fl(G, 320, 402, 220, 468); fl(G, 460, 402, 540, 468);
      bo(180, 522, 290, 96, "récupération du méthane", 14, "s-bg k-a"); bo(545, 522, 290, 96, "rejet des eaux traitées", 14, "s-bg k-a");
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su);
      Object.keys(this.G).forEach((k) => show(this.G[k], k === p.jeu ? 1 : 0));
      show(this.eau, p.eau); show(this.el, p.q || p.out ? 0 : 1); show(this.f1, 1 - p.vap); show(this.f2, p.vap); show(this.va, p.vap); show(this.qq, p.q * (1 - p.out)); show(this.ou, p.out);
      show(this.rs, p.rep); show(this.co, p.coeur);
      this.va4.forEach((v, i) => { const on = i < Math.round(p.pl); show(v.q, on ? 0 : 1); show(v.t, on ? 1 : 0); v.r.setAttribute("class", `s-bg ${i === Math.round(p.pl) ? "k-a" : "k-dim"}`); v.r.setAttribute("stroke-dasharray", on ? "0" : "7 6"); });
      show(this.te, p.terre); show(this.pl, p.pluie); show(this.ju, p.jus); show(this.juT, 1 - p.casier); show(this.ga, p.gaz); show(this.pu, p.puits); show(this.cs, 2 * p.casier);
      show(this.solT, 1 - p.casier);
      const net = clamp(2 - 2 * p.casier, 0, 1); // le fond d'abord, la pollution coupée ensuite
      this.LX.forEach((q, i) => show(q, clamp(p.lx - i, 0, 1) * net)); show(this.eauP, 0.4);
      this.AX.forEach((q, i) => show(q, clamp(p.lx - i, 0, 1))); show(this.mo2, 1 - 0.75 * clamp(p.lx - 3, 0, 1));
    },
  });

  /* ============================== feuille ============================== */
  scene("feuille", {
    p: { page: "tri", n: 0 },
    build(g) {
      this.T = titre(g, "", "");
      re(g, 70, 116, 860, 496, "s-bg k-dim", { rx: 6, "stroke-width": 3 });
      this.L = Array.from({ length: 6 }, () => fx(g, 116, 0, "", "de-l s-ink", "start", 30));
    },
    render() {
      const p = this.p, P = PAGES[p.page]; if (!P) return; this.T.set(P.ti, "");
      const pas = Math.min(96, 440 / P.L.length);
      this.L.forEach((t, i) => { const r = P.L[i]; setFx(t, r ? r[0] : "", r && r[2] === "g" ? 40 : P.t || 30); t.setAttribute("y", f1(196 + i * pas)); t.setAttribute("class", `de-l ${r && r[2] === "a" ? "s-a" : "s-ink"}`); show(t, r ? (r[1] ? p.n : 1) : 0); });
    },
  });

  /* ============================== end ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) {
      this.tt = fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink", "start", 30);
      let y = 168;
      this.items = FIN.map((l, i) => { const gg = E("g", {}, g), u = coupe(l[1], 46); fx(gg, 90, y, String(i + 1), "de-l s-ink", "start", 32); fx(gg, 140, y, l[0], "de-l s-ink", "start", 29); u.forEach((q, j) => fx(gg, 140, y + 38 + j * 36, q, "de-p s-dim", "start", 26)); y += 76 + u.length * 36; return gg; });
    },
    render() { show(this.tt, this.p.n * 2); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
