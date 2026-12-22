/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Respiration cellulaire et fermentation », fin de leçon :
 *   · `bac` : le document d'un sujet redessiné (jeu `s24` : document 1 de NS 32F 2024 ; `p24` : documents 3 et 4 de
 *     NS 34F 2024 ; `p1` : la consigne de RS 34F 2024, Partie I.2), puis la copie de l'élève, ligne à ligne (`cp`, `n`).
 *     Paramètres : `jeu`, `doc` (3 ou 4), `mit` (le cadre de la mitochondrie en accent), `cp` (les lignes de la copie : liste
 *     de [texte, de l'élève ?]), `n` (le nombre de lignes montrées), `ti`, `su`.
 *   · `end` : le bilan (copie de la scène de `genetique-humaine`).
 * Les citations sont celles de docs/sujets/svt/energie.md ; les nombres viennent de `outils`.
 */
import { DOC1, DOC3, FIN, NB, R1, F1 } from "./respiration-fermentation-outils.js";

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const f1 = (v) => Number(v).toFixed(1);

/** découpe un texte en lignes de `max` caractères au plus, aux espaces */
function coupe(s, max) {
  const out = []; let cur = "";
  String(s).split(" ").forEach((w) => { if ((cur + " " + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
  if (cur) out.push(cur);
  return out;
}

export function scenesC(ctx, O) {
  const { E, scene } = ctx;
  const { fx, setFx, titre } = O;
  const show = (el, o) => { el.style.opacity = o; };
  const ln = (parent, k, w, a) => E("line", { class: k, "stroke-width": w, "stroke-linecap": "round", ...(a || {}) }, parent);
  const tete = (parent, k, x1, y1, x2, y2, s = 11) => { const a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), d = Math.sin(a); E("polygon", { class: k, points: `${f1(x2)},${f1(y2)} ${f1(x2 - s * c + s * 0.55 * d)},${f1(y2 - s * d - s * 0.55 * c)} ${f1(x2 - s * c - s * 0.55 * d)},${f1(y2 - s * d + s * 0.55 * c)}` }, parent); };
  const fleche = (parent, x1, y1, x2, y2, k = "k-ink", s = "s-ink") => { ln(parent, k, 3, { x1, y1, x2, y2 }); tete(parent, s, x1, y1, x2, y2); };
  const NB_LIGNES = 6, LMAX = 84;

  scene("bac", {
    p: { jeu: "s24", doc: 3, mit: 0, cp: [], n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      /* le document 1 de NS 32F 2024 */
      const D = (this.D1 = E("g", {}, g)), d1 = DOC1;
      E("rect", { x: 50, y: 118, width: 360, height: 306, class: "cell" }, D); fx(D, 70, 148, "Hyaloplasme", "t-lab2 s-ink", "start", 19);
      fx(D, 70, 196, "Glucose", "t-lab s-ink", "start", 18); fleche(D, 100, 206, 100, 236); fx(D, 114, 228, "hexokinase", "t-lab s-dim", "start", 16);
      fx(D, 70, 266, "Glucose-phosphate", "t-lab s-ink", "start", 18); fleche(D, 100, 276, 100, 306); fx(D, 70, 336, d1.hyalo[4], "t-lab2 s-ink", "start", 19);
      fx(D, 230, 296, d1.hyalo[2], "t-lab s-ink", "start", 18); fx(D, 230, 324, d1.hyalo[3], "t-lab s-ink", "start", 18);
      ln(D, "k-ink", 3, { x1: 100, y1: 350, x2: 100, y2: 388 }); ln(D, "k-ink", 3, { x1: 100, y1: 388, x2: 425, y2: 388 }); ln(D, "k-ink", 3, { x1: 425, y1: 388, x2: 425, y2: 180 }); fleche(D, 425, 180, 457, 180);
      this.mit = E("rect", { x: 440, y: 118, width: 510, height: 306, rx: 28, class: "cell" }, D);
      fx(D, 462, 148, "Mitochondrie", "t-lab2 s-ink", "start", 19);
      fx(D, 462, 186, `${d1.hyalo[4]} → ${d1.mito.acetyl}`, "t-lab s-ink", "start", 17);
      fx(D, 462, 212, `libère ${d1.mito.decarb.co2} et produit ${d1.mito.decarb.nadh}`, "t-lab s-ink", "start", 17);
      E("circle", { cx: 545, cy: 335, r: 70, class: "s-bg k-ink", "stroke-width": 4 }, D); fx(D, 545, 331, "Cycle de", "t-lab s-ink", "middle", 17); fx(D, 545, 353, "Krebs", "t-lab s-ink", "middle", 17);
      // au téléphone le texte grossit (11 px réels au moins) : le cadre « Phosphorylation oxydative » est assez large pour « Phosphorylation » sur une ligne,
      // posé sous les produits, hors du trajet des flèches ; le document tient au-dessus de la zone de copie (y ≤ 424)
      // le cycle forme aussi de l'ATP et du CO₂ (rangée du haut, flèche depuis le cycle) ; (NADH, H⁺) et FADH₂ en dessous
      fx(D, 470, 250, d1.mito.cycle.atp, "t-lab s-ink", "start", 18); fx(D, 598, 250, d1.mito.cycle.co2, "t-lab s-ink", "start", 18);
      fleche(D, 576, 270, 576, 257);
      fx(D, 642, 296, d1.mito.cycle.nadh, "t-lab s-ink", "start", 18); fx(D, 642, 330, d1.mito.cycle.fadh, "t-lab s-ink", "start", 18);
      fleche(D, 616, 322, 636, 305);
      ln(D, "k-ink", 3, { x1: 830, y1: 324, x2: 900, y2: 324 }); ln(D, "k-ink", 3, { x1: 830, y1: 290, x2: 900, y2: 290 });
      ln(D, "k-ink", 3, { x1: 700, y1: 226, x2: 900, y2: 226 }); fleche(D, 900, 226, 900, 348);
      E("rect", { x: 640, y: 348, width: 300, height: 74, rx: 8, class: "s-bg k-ink", "stroke-width": 3 }, D);
      fx(D, 790, 376, "Phosphorylation", "t-lab2 s-ink", "middle", 16); fx(D, 790, 408, "oxydative", "t-lab2 s-ink", "middle", 16);
      /* le document 3 de NS 34F 2024 : deux histogrammes */
      const H = (this.D3 = E("g", {}, g));
      const barres = (x0, titreG, bornes, graduations, vals, unite) => {
        const [lo, hi] = bornes, Y = (v) => 400 - ((v - lo) / (hi - lo)) * 220;
        fx(H, x0 + 190, 142, titreG, "t-lab2 s-ink", "middle", 18);
        ln(H, "k-ink", 3, { x1: x0 + 40, y1: 400, x2: x0 + 340, y2: 400 }); ln(H, "k-ink", 3, { x1: x0 + 40, y1: 400, x2: x0 + 40, y2: 170 });
        graduations.forEach((v) => { ln(H, "k-line", 1, { x1: x0 + 40, y1: Y(v), x2: x0 + 340, y2: Y(v) }); fx(H, x0 + 32, Y(v) + 5, String(v), "t-tick s-ink", "end", 16); });
        vals.forEach(([nom, v, k], i) => { const x = x0 + 90 + i * 130; E("rect", { x, y: Y(v), width: 80, height: 400 - Y(v), class: k }, H); fx(H, x + 40, 428, nom, "t-lab s-ink", "middle", 18); fx(H, x + 40, Y(v) - 8, `${v}${unite}`, "t-lab2 s-ink", "middle", 18); });
      };
      barres(60, "Température du corps (°C)", [32, 40], [32, 34, 36, 38], [["Cox6A", DOC3.temp.cox, "s-ink"], ["WT", DOC3.temp.wt, "s-dim"]], "");
      barres(520, "Quantité de la protéine UCP (UA)", [0, 7], [0, 2, 4, 6], [["Cox6A", DOC3.ucp.cox, "s-ink"], ["WT", DOC3.ucp.wt, "s-dim"]], "");
      /* le document 4 de NS 34F 2024 : la membrane interne, sans flèche de H⁺ sur l'UCP */
      const M = (this.D4 = E("g", {}, g));
      E("rect", { x: 60, y: 255, width: 880, height: 40, class: "cell" }, M);
      fx(M, 70, 168, "Espace inter-membranaire", "t-lab2 s-ink", "start", 18); fx(M, 70, 420, "Matrice", "t-lab2 s-ink", "start", 18); fx(M, 930, 246, "Membrane interne", "t-lab s-dim", "end", 16);
      const cx = { c1: 160, c2: 232, c3: 360, c4: 510, ucp: 650, syn: 790 };
      [["c1", "C_{I}", 50, 232, 86], ["c2", "C_{II}", 34, 272, 46], ["c3", "C_{III}", 54, 232, 86], ["c4", "C_{IV}", 54, 232, 86]].forEach(([id, nom, w, y0, h]) => { E("rect", { x: cx[id] - w / 2, y: y0, width: w, height: h, rx: 7, class: "s-bg k-ink", "stroke-width": 3.5 }, M); fx(M, cx[id], y0 + h / 2 + 6, nom, "t-lab2 s-ink", "middle", 15); });
      E("circle", { cx: 296, cy: 275, r: 15, class: "s-bg k-ink", "stroke-width": 3 }, M); fx(M, 296, 281, "Q", "t-lab2 s-ink", "middle", 16);
      E("circle", { cx: 435, cy: 275, r: 28, class: "s-bg k-ink", "stroke-width": 3 }, M); fx(M, 435, 282, "c", "t-lab s-ink", "middle", 16); fx(M, 435, 243, "Cyt", "t-lab s-dim", "middle", 14);
      [[185, 248, 278, 267], [250, 296, 281, 283], [311, 275, 333, 275], [387, 275, 405, 275], [463, 275, 481, 275]].forEach(([a, b, c, d]) => fleche(M, a, b, c, d, "k-a", "s-a"));
      fx(M, 160, 350, "NADH,H^{+} → NAD^{+}", "t-lab s-ink", "middle", 15); fx(M, 232, 380, "FADH_{2} → FAD", "t-lab s-ink", "middle", 15); fx(M, cx.c4, 350, "½ O_{2} → H_{2}O", "t-lab s-ink", "middle", 15);
      [cx.c1, cx.c3, cx.c4].forEach((x) => { fleche(M, x, 228, x, 200, "k-a", "s-a"); fx(M, x + 18, 214, "H^{+}", "t-lab s-a", "start", 16); });
      E("path", { d: `M${cx.ucp - 22} 232 L${cx.ucp + 22} 232 L${cx.ucp + 14} 318 L${cx.ucp - 14} 318 Z`, class: "s-ink" }, M); fx(M, cx.ucp, 350, "UCP", "t-lab2 s-ink", "middle", 18);
      E("rect", { x: cx.syn - 8, y: 288, width: 16, height: 30, class: "s-bg k-ink", "stroke-width": 3 }, M); E("circle", { cx: cx.syn, cy: 342, r: 28, class: "s-bg k-ink", "stroke-width": 3.5 }, M);
      fx(M, cx.syn, 424, "ATP synthase", "t-lab2 s-ink", "middle", 17); fx(M, cx.syn, 396, "ADP + Pi → ATP", "t-lab s-dim", "middle", 15);
      /* la consigne de RS 34F 2024, Partie I.2 */
      const Q = (this.D5 = E("g", {}, g));
      E("rect", { x: 50, y: 118, width: 900, height: 280, class: "cell" }, Q);
      this.consigne = [
        "Partie I, 2. Déterminer le sens de déplacement des protons H⁺",
        "dans la mitochondrie au cours :",
        "a. du fonctionnement de la chaîne respiratoire. (0.25pt)",
        "b. du fonctionnement de la sphère pédonculée. (0.25 pt)",
      ].map((t, i) => fx(Q, 74, [165, 197, 255, 311][i], t, i > 1 ? "t-lab2 s-ink" : "t-lab s-ink", "start", 20));
      /* la copie */
      const C = (this.C = E("g", {}, g));
      E("rect", { x: 50, y: 440, width: 900, height: 186, rx: 4, class: "s-bg k-dim", "stroke-width": 2 }, C);
      fx(C, 66, 466, "copie", "t-tick s-dim", "start", 15);
      this.cl = Array.from({ length: NB_LIGNES }, (_, i) => fx(C, 70, 490 + i * 24, "", "t-lab s-ink", "start", 17));
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su);
      show(this.D1, p.jeu === "s24" ? 1 : 0); show(this.D3, p.jeu === "p24" && p.doc === 3 ? 1 : 0); show(this.D4, p.jeu === "p24" && p.doc === 4 ? 1 : 0); show(this.D5, p.jeu === "p1" ? 1 : 0);
      this.mit.setAttribute("class", clamp(p.mit, 0, 1) > 0.5 ? "cell hl-a" : "cell");
      const L = [];
      (p.cp || []).slice(0, Math.round(p.n)).forEach(([t, eleve]) => coupe(t, LMAX).forEach((l, k) => L.push([l, eleve, k === 0])));
      this.cl.forEach((t, i) => { const r = L[i]; setFx(t, r ? r[0] : ""); t.setAttribute("class", `t-lab ${r && r[1] ? "s-a" : "s-ink"}`); show(t, r ? 1 : 0); });
      show(this.C, p.jeu === "s24" || (p.cp && p.cp.length && p.n > 0) ? 1 : 0.0);
      if (p.jeu === "p24" && !(p.n > 0)) show(this.C, 0);
    },
  });

  scene("end", {
    p: { n: 0, pont: 0 },
    build(g) {
      // le pont vers la leçon du muscle : les deux chemins de la leçon, et la question
      this.pont = E("g", {}, g);
      fx(this.pont, 500, 120, "Deux chemins pour refaire l’ATP", "t-titre s-ink", "middle");
      [[270, `avec O_{2} : ${R1.atp} ATP par glucose`, "respiration"], [730, `sans O_{2} : ${F1.atp} ATP par glucose`, "fermentation"]].forEach(([x, t, n]) => {
        E("rect", { x: x - 190, y: 190, width: 380, height: 150, rx: 10, class: "cell" }, this.pont);
        fx(this.pont, x, 250, n, "t-big2 s-ink", "middle", 30); fx(this.pont, x, 300, t, "t-lab2 s-ink", "middle", 22);
      });
      fleche(this.pont, 270, 346, 430, 456); fleche(this.pont, 730, 346, 570, 456);
      E("rect", { x: 190, y: 460, width: 620, height: 110, rx: 10, class: "s-bg k-a", "stroke-width": 3.5 }, this.pont);
      fx(this.pont, 500, 510, "Une fibre musculaire qui se contracte", "t-lab2 s-ink", "middle", 21); fx(this.pont, 500, 545, "lequel des deux chemins prend-elle ?", "t-lab2 s-a", "middle", 21);
      this.tt = fx(g, 90, 96, "Ce que tu as compris", "t-titre s-ink", "start");
      // chaque ligne du bilan passe à la ligne dans la scène (au téléphone le texte grossit) ; la hauteur d'un bloc suit son nombre de lignes
      let y = 156;
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), t = coupe(l[0], 44), u = coupe(l[1], 52), y0 = y;
        E("text", { x: 90, y: y0 + 8, class: "t-cle s-ink", text: String(i + 1) }, gg);
        t.forEach((q, j) => fx(gg, 140, y0 + j * 34, q, i === FIN.length - 1 ? "t-lab2 s-a" : "t-lab2 s-ink", "start"));
        u.forEach((q, j) => fx(gg, 140, y0 + (t.length + j) * 34 + 2, q, "t-lab2 s-dim rf-fin2", "start"));
        y += (t.length + u.length) * 34 + 14;
        return gg;
      });
    },
    render() { show(this.pont, clamp(this.p.pont, 0, 1)); show(this.tt, clamp(this.p.n * 2, 0, 1)); this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
