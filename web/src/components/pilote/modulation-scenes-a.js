/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Ondes électromagnétiques et modulation d'amplitude », première partie : `circuit` (copie adaptée de `circuit`
 * de la leçon sur le circuit RLC : des symboles à quelques segments : bobine en arcs, condensateur, résistance, diode, antenne,
 * haut-parleur ; la cloche vient du jeu `cloche` de la leçon sur les ondes progressives, dessinée ici avec un téléphone). Six jeux.
 * Le repère de dessin fait 1000 × 720. Une étiquette ne paraît qu'après ce qu'elle nomme.
 *
 * `circuit`, paramètres communs : jeu, tit, sub.
 *   jeu 'lc'       la boucle LC (sans générateur) ; L et C sont dans le sous-titre
 *   jeu 'poste'    une antenne, un poste à cadran, un haut-parleur
 *        station   0 → 1 : l'antenne de la station à gauche, avec une flèche vers le poste ; freq : les deux étiquettes 540 kHz
 *        cad       0 → 1 : le cadran affiche la fréquence ; son : la courbe lente sous le haut-parleur
 *        ouv       0 → 1 : le poste ouvert (cinq étages) ; sigs : la tension sous chaque étage
 *        ch        0 → 1 : la chaîne de six cases ; chn : le nombre de cases remplies (0 à 6)
 *   jeu 'hertz'    deux tiges, une bobine, un anneau ouvert ; et : les étincelles de l'émetteur, ea : celle de l'anneau (accent)
 *   jeu 'cloche'   un téléphone sous une cloche de verre, une pompe ; air : les molécules (1 → 0) ; appel : l'écran s'allume et
 *                  les arcs électromagnétiques traversent le verre ; snd : les arcs de son ; relais : l'antenne relais ;
 *                  dur : la durée du trajet sur la flèche
 *   jeu 'recepteur' la disposition de 2010 N : antenne, étage X, amplification, étages Y et Z ; noms : les rôles
 *   jeu 'bac25n'   la figure 4 de 2025 N : antenne, étage 1, amplification, étage 2, amplification, HP ; etg : l'étage encadré
 */
import { TS_, F_CADRAN, T_RELAIS, fr } from "./modulation-outils";

export function scenesA(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab } = O;

const w = (g, x1, y1, x2, y2, cls = "k-ink", wd = 4, extra = {}) => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": wd, "stroke-linecap": "round", ...extra }, g);
const setL = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
const setT = (t, x, y) => { t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", y.toFixed(1)); };
const path = (g, d, cls = "k-ink nofill", wd = 4, extra = {}) => E("path", { d, class: cls, "stroke-width": wd, "stroke-linecap": "round", "stroke-linejoin": "round", ...extra }, g);
/** une bobine : n arcs, horizontale (de x à x + len) ou verticale (de y à y + len) */
const bobine = (g, x, y, len, n, vert = false) => { const r = len / (2 * n); let d = `M${x} ${y}`; for (let i = 0; i < n; i++) d += vert ? ` a ${r} ${r} 0 0 1 0 ${2 * r}` : ` a ${r} ${r} 0 0 1 ${2 * r} 0`; return path(g, d); };
/** un condensateur : deux plaques, horizontales si le fil est vertical */
const cond = (g, x, y, vert = true, s = 26, e = 8) => { if (vert) { w(g, x - s, y - e, x + s, y - e); w(g, x - s, y + e, x + s, y + e); } else { w(g, x - e, y - s, x - e, y + s); w(g, x + e, y - s, x + e, y + s); } };
const resis = (g, x, y, vert = true, l = 60, e = 12) => E("rect", vert ? { x: x - e, y: y - l / 2, width: 2 * e, height: l, class: "nofill k-ink", "stroke-width": 4 } : { x: x - l / 2, y: y - e, width: l, height: 2 * e, class: "nofill k-ink", "stroke-width": 4 }, g);
const diode = (g, x, y) => { E("path", { d: `M${x} ${y - 17} L${x} ${y + 17} L${x + 34} ${y} Z`, class: "s-ink" }, g); w(g, x + 38, y - 18, x + 38, y + 18); };
const antenne = (g, x, y, h) => { w(g, x, y, x, y - h); w(g, x, y - h, x - 22, y - h - 34); w(g, x, y - h, x + 22, y - h - 34); };
const hp = (g, x, y, s = 1) => { E("rect", { x, y: y - 22 * s, width: 30 * s, height: 44 * s, class: "nofill k-ink", "stroke-width": 4 }, g); E("path", { d: `M${x + 30 * s} ${y - 22 * s} L${x + 74 * s} ${y - 54 * s} L${x + 74 * s} ${y + 54 * s} L${x + 30 * s} ${y + 22 * s}`, class: "nofill k-ink", "stroke-width": 4, "stroke-linejoin": "round" }, g); };
const masse = (g, x, y) => { w(g, x - 18, y, x + 18, y); w(g, x - 11, y + 8, x + 11, y + 8); w(g, x - 5, y + 16, x + 5, y + 16); };
const noeud = (g, x, y) => E("circle", { cx: x, cy: y, r: 6, class: "s-ink" }, g);
const fleche = (g, x1, y1, x2, y2, cls = "k-ink") => w(g, x1, y1, x2, y2, cls, 4, { "marker-end": cls === "k-a" ? "url(#moarwA)" : "url(#moarw)" });

scene("circuit", {
  p: { jeu: "poste", tit: "", sub: "", station: 0, freq: 0, cad: 0, son: 0, ouv: 0, sigs: 0, ch: 0, chn: 0, et: 0, ea: 0, air: 1, appel: 0, snd: 0, relais: 0, dur: 0, noms: 0, etg: 0 },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- la boucle LC ----- */
    const Lc = this.Lc = E("g", {}, g);
    path(Lc, "M250 230 H400"); bobine(Lc, 400, 230, 200, 5); path(Lc, "M600 230 H750 V470 H250 V380"); w(Lc, 250, 230, 250, 335); w(Lc, 250, 365, 250, 470);
    cond(Lc, 250, 350, true, 34, 15);
    lab(Lc, 500, 190, "*L*", "rl-g s-ink", "middle", 36); lab(Lc, 190, 362, "*C*", "rl-g s-ink", "end", 36);

    /* ----- le poste ----- */
    const Po = this.Po = E("g", {}, g);
    this.pStation = E("g", {}, Po);
    antenne(this.pStation, 130, 520, 290); fleche(this.pStation, 210, 300, 440, 300);
    this.pFreq1 = lab(this.pStation, 130, 140, `${fr(F_CADRAN / 1e3, 0)} kHz`, "rl-l rl-halo s-ink", "middle", 26);
    this.pFreq2 = lab(Po, 500, 140, `${fr(F_CADRAN / 1e3, 0)} kHz`, "rl-l rl-halo s-ink", "middle", 26);
    this.pBox = E("g", {}, Po);
    E("rect", { x: 390, y: 360, width: 220, height: 160, class: "nofill k-ink", "stroke-width": 4 }, this.pBox);
    antenne(this.pBox, 500, 360, 120);
    E("rect", { x: 412, y: 382, width: 176, height: 56, class: "nofill k-dim", "stroke-width": 3 }, this.pBox);
    E("circle", { cx: 500, cy: 482, r: 16, class: "nofill k-ink", "stroke-width": 4 }, this.pBox);
    lab(this.pBox, 500, 553, "poste", "rl-l s-c", "middle", 26);
    this.pCad = lab(this.pBox, 500, 420, `${fr(F_CADRAN / 1e3, 0)} kHz`, "rl-l s-ink", "middle", 26);
    w(this.pBox, 610, 440, 740, 440); hp(this.pBox, 740, 440, 1.0);
    this.pSon = E("g", {}, Po);
    this.pSonC = path(this.pSon, `M740 575 ${Array.from({ length: 41 }, (_, i) => `L${(740 + 5 * i).toFixed(1)} ${(575 - 26 * Math.sin((2 * Math.PI * i) / 40 * 2)).toFixed(1)}`).join(" ")}`, "k-ink nofill", 4);
    lab(this.pSon, 960, 636, "quelques centaines de hertz", "rl-l s-ink", "end", 26);
    // le poste ouvert
    const Ou = this.Ou = E("g", {}, g);
    const bx = (i) => 45 + i * 190, by = 190, bh = 130, bw = 150;
    for (let i = 0; i < 5; i++) {
      E("rect", { x: bx(i), y: by, width: bw, height: bh, class: "nofill k-ink", "stroke-width": 4 }, Ou);
      if (i < 4) fleche(Ou, bx(i) + bw + 6, by + bh / 2, bx(i + 1) - 6, by + bh / 2);
    }
    antenne(Ou, bx(0) + 75, by + bh - 14, 60);
    { const x = bx(1); path(Ou, `M${x + 18} ${by + 44} H${x + 24}`); bobine(Ou, x + 24, by + 44, 102, 4); path(Ou, `M${x + 126} ${by + 44} H${x + 132}`); w(Ou, x + 24, by + 44, x + 24, by + 74); w(Ou, x + 126, by + 44, x + 126, by + 74); cond(Ou, x + 75, by + 94, true, 22, 7); w(Ou, x + 24, by + 74, x + 24, by + 94); w(Ou, x + 24, by + 94, x + 53, by + 94); w(Ou, x + 97, by + 94, x + 126, by + 94); w(Ou, x + 126, by + 74, x + 126, by + 94); }
    { const x = bx(2); w(Ou, x + 12, by + 65, x + 28, by + 65); diode(Ou, x + 28, by + 65); w(Ou, x + 66, by + 65, x + 138, by + 65); w(Ou, x + 92, by + 65, x + 92, by + 80); cond(Ou, x + 92, by + 88, true, 18, 6); w(Ou, x + 92, by + 94, x + 92, by + 122); resis(Ou, x + 122, by + 92, true, 36, 8); w(Ou, x + 122, by + 65, x + 122, by + 74); w(Ou, x + 122, by + 110, x + 122, by + 122); w(Ou, x + 12, by + 122, x + 138, by + 122); }
    { const x = bx(3); w(Ou, x + 14, by + 65, x + 58, by + 65); cond(Ou, x + 67, by + 65, false, 20, 7); w(Ou, x + 76, by + 65, x + 136, by + 65); w(Ou, x + 110, by + 65, x + 110, by + 80); resis(Ou, x + 110, by + 98, true, 36, 8); w(Ou, x + 110, by + 116, x + 110, by + 122); w(Ou, x + 14, by + 122, x + 136, by + 122); }
    hp(Ou, bx(4) + 30, by + bh / 2, 0.8);
    ["antenne", "accord", "détection", "C en série", "haut-parleur"].forEach((n, i) => lab(Ou, bx(i) + bw / 2, by + bh + 38, n, "rl-s s-c", "middle", 22));
    this.oSig = E("g", {}, Ou);
    [[1, "mod"], [2, "env"], [3, "voix"]].forEach(([i, k]) => {
      const x0 = bx(i), yc = 470, hh = 44; w(this.oSig, x0, yc + 4, x0 + bw, yc + 4, "k-dim", 2, { "stroke-dasharray": "3 8" });
      let d = ""; const n = 160;
      for (let j = 0; j <= n; j++) {
        const t = j / n, e = 1 + 0.6 * Math.cos(2 * Math.PI * 2 * t);
        const y = k === "mod" ? -e * 0.62 * hh * Math.cos(2 * Math.PI * 18 * t) : k === "env" ? -(e * 0.62) * hh : -0.6 * 0.62 * hh * Math.cos(2 * Math.PI * 2 * t) * 1.15;
        d += `${j ? "L" : "M"}${(x0 + bw * t).toFixed(1)} ${(yc + 4 + (k === "env" ? 0 : 0) + y + (k === "env" ? 0 : 0)).toFixed(1)}`;
      }
      path(this.oSig, d, "k-ink nofill", 3.5);
    });
    // la chaîne : six cases
    const Ch = this.Ch = E("g", {}, g);
    this.cBox = [0, 1, 2, 3, 4, 5].map((i) => {
      const x = 50 + (i % 3) * 300, y = i < 3 ? 250 : 440, gg = E("g", {}, Ch);
      E("rect", { x, y, width: 260, height: 90, class: "nofill k-ink", "stroke-width": 4 }, gg);
      const num = lab(gg, x + 20, y + 58, String(i + 1), "rl-l s-c", "start", 26);
      const txt = lab(gg, x + 130, y + 58, ["micro", "modulation", "antenne", "accord", "détection", "haut-parleur"][i], "rl-g ch-n s-ink", "middle", 30, 34);
      if (i % 3 < 2) fleche(gg, x + 266, y + 45, x + 294, y + 45);
      return { num, txt, gg };
    });
    path(Ch, "M830 340 V392 H180 V434", "k-ink nofill", 4, { "marker-end": "url(#moarw)" });

    /* ----- l'anneau de Hertz ----- */
    const He = this.He = E("g", {}, g);
    w(He, 100, 330, 230, 330); w(He, 270, 330, 400, 330); E("circle", { cx: 100, cy: 330, r: 7, class: "s-ink" }, He); E("circle", { cx: 400, cy: 330, r: 7, class: "s-ink" }, He);
    w(He, 230, 322, 230, 338, "k-ink", 8); w(He, 270, 322, 270, 338, "k-ink", 8);
    path(He, "M230 338 V420 H210 M270 338 V420 H290"); E("rect", { x: 200, y: 420, width: 100, height: 70, class: "nofill k-ink", "stroke-width": 4 }, He); lab(He, 250, 464, "bobine", "rl-s s-c", "middle", 22);
    this.hEt = E("g", {}, He);
    path(this.hEt, "M232 330 L242 316 L250 344 L258 316 L268 330", "k-ink nofill", 4);
    path(He, "M702 240.8 A90 90 0 1 1 678 240.8", "k-ink nofill", 4);
    w(He, 678, 240, 678, 256, "k-ink", 8); w(He, 702, 240, 702, 256, "k-ink", 8);
    this.hEa = path(He, "M680 248 L688 236 L694 262 L700 238 L704 248", "k-a nofill", 5);

    /* ----- la cloche ----- */
    const Cl = this.Cl = E("g", {}, g);
    path(Cl, "M330 470 V300 Q330 200 450 200 Q570 200 570 300 V470", "k-ink nofill glass", 5); path(Cl, "M300 470 H600", "k-ink nofill", 6);
    w(Cl, 450, 470, 450, 560, "k-ink", 5); E("rect", { x: 400, y: 560, width: 100, height: 40, class: "nofill k-ink", "stroke-width": 4 }, Cl); w(Cl, 500, 580, 640, 580, "k-ink", 5); lab(Cl, 450, 640, "pompe", "rl-s s-c", "middle", 22);
    this.cAir = E("g", {}, Cl);
    for (let i = 0; i < 34; i++) { const x = 352 + ((i * 53) % 196), y = 232 + ((i * 97) % 220); E("circle", { cx: x, cy: y, r: 4, class: "s-dim" }, this.cAir); }
    E("rect", { x: 415, y: 335, width: 70, height: 135, rx: 10, class: "nofill k-ink", "stroke-width": 4 }, Cl);
    this.cEcr = E("rect", { x: 425, y: 350, width: 50, height: 90, rx: 4, class: "s-a" }, Cl);
    this.cSnd = E("g", {}, Cl);
    [70, 105].forEach((r) => path(this.cSnd, `M${450 - r * 0.6} ${400 - r * 0.8} A ${r} ${r} 0 0 1 ${450 + r * 0.6} ${400 - r * 0.8}`, "k-ink nofill", 3.5));
    this.cArcs = E("g", {}, Cl);
    [140, 250, 360, 470].forEach((r) => path(this.cArcs, `M${900 - r * Math.cos(0.26)} ${400 - r * Math.sin(0.26)} A ${r} ${r} 0 0 0 ${900 - r * Math.cos(0.26)} ${400 + r * Math.sin(0.26)}`, "k-a nofill", 4.5));
    this.cRel = E("g", {}, Cl); antenne(this.cRel, 900, 470, 200); lab(this.cRel, 900, 520, "relais", "rl-s s-c", "middle", 22);
    this.cDur = E("g", {}, Cl); w(this.cDur, 520, 678, 880, 678, "k-ink", 3.5, { "marker-start": "url(#moarw)", "marker-end": "url(#moarw)" });
    this.cDurT = lab(this.cDur, 700, 664, "", "rl-l rl-halo s-ink", "middle", 26);

    /* ----- les deux récepteurs ----- */
    this.R10 = this.recepteur(g, "2010");
    this.R25 = this.recepteur(g, "2025");
  },

  recepteur(g, mode) {
    const R = { g: E("g", {}, g) }, G = R.g, y0 = 360, yg = 560;
    antenne(G, 75, y0, 110); w(G, 75, y0, 175, y0);
    // étage 1 / X
    R.f1 = E("rect", { x: 125, y: 285, width: 185, height: 290, class: "nofill k-dim", "stroke-width": 3, "stroke-dasharray": "10 8" }, G);
    w(G, 175, y0, 310, y0); noeud(G, 185, y0); noeud(G, 265, y0);
    w(G, 185, y0, 185, 395); bobine(G, 185, 395, 110, 4, true); w(G, 185, 505, 185, yg);
    w(G, 265, y0, 265, 440); cond(G, 265, 448, true, 22, 8); w(G, 265, 456, 265, yg); w(G, 238, 470, 292, 424, "k-ink", 3.5, { "marker-end": "url(#moarw)" });
    lab(G, 174, 460, mode === "2010" ? "L" : "(b)", "rl-s sch s-c", "end", 22, 27); lab(G, 280, 508, "C", "rl-s sch s-c", "start", 22, 27);
    // amplificateur 1
    w(G, 310, y0, 330, y0); E("rect", { x: 330, y: 325, width: 86, height: 70, class: "nofill k-ink", "stroke-width": 4 }, G); lab(G, 373, 368, "ampli", "rl-s sch s-ink", "middle", 22, 27); w(G, 416, y0, 450, y0);
    // étages suivants
    if (mode === "2010") {
      R.f2 = E("rect", { x: 440, y: 285, width: 204, height: 290, class: "nofill k-dim", "stroke-width": 3, "stroke-dasharray": "10 8" }, G);
      R.f3 = E("rect", { x: 654, y: 285, width: 141, height: 290, class: "nofill k-dim", "stroke-width": 3, "stroke-dasharray": "10 8" }, G);
      w(G, 450, y0, 462, y0); diode(G, 462, y0); w(G, 500, y0, 800, y0);
      noeud(G, 548, y0); w(G, 548, y0, 548, 438); cond(G, 548, 446, true, 22, 8); w(G, 548, 454, 548, yg);
      noeud(G, 592, y0); w(G, 592, y0, 592, 450); resis(G, 592, 480, true, 120 - 60, 12); w(G, 592, 510, 592, yg);
      cond(G, 676, y0, false, 20, 8); noeud(G, 750, y0); w(G, 750, y0, 750, 440); resis(G, 750, 480, true, 80, 12); w(G, 750, 520, 750, yg);
      lab(G, 482, 336, "D", "rl-s sch s-c", "middle", 22, 27); lab(G, 522, 470, "C₀", "rl-s sch s-c", "end", 22, 27); lab(G, 608, 500, "R₀", "rl-s sch s-c", "start", 22, 27); lab(G, 676, 336, "C₃", "rl-s sch s-c", "middle", 22, 27); lab(G, 724, 484, "R₃", "rl-s sch s-c", "end", 22, 27);
      lab(G, 217, 262, "étage X", "rl-l s-ink", "middle", 26); lab(G, 542, 262, "étage Y", "rl-l s-ink", "middle", 26); lab(G, 724, 262, "étage Z", "rl-l s-ink", "middle", 26);
      R.noms = E("g", {}, G);
      [[217, "sélection", ""], [542, "détection", "d’enveloppe"], [724, "composante", "continue ôtée"]].forEach(([x, a, b]) => { lab(R.noms, x, 616, a, "rl-s sch s-c", "middle", 22, 27); if (b) lab(R.noms, x, 644, b, "rl-s sch s-c", "middle", 22, 27); });
    } else {
      R.f2 = E("rect", { x: 440, y: 285, width: 355, height: 290, class: "nofill k-dim", "stroke-width": 3, "stroke-dasharray": "10 8" }, G);
      w(G, 450, y0, 462, y0); diode(G, 462, y0); w(G, 500, y0, 800, y0);
      noeud(G, 548, y0); w(G, 548, y0, 548, 450); resis(G, 548, 480, true, 120 - 60, 12); w(G, 548, 510, 548, yg); w(G, 520, 500, 576, 456, "k-ink", 3.5, { "marker-end": "url(#moarw)" });
      noeud(G, 618, y0); w(G, 618, y0, 618, 438); cond(G, 618, 446, true, 22, 8); w(G, 618, 454, 618, yg);
      cond(G, 676, y0, false, 20, 8); noeud(G, 740, y0); w(G, 740, y0, 740, 440); resis(G, 740, 480, true, 80, 12); w(G, 740, 520, 740, yg);
      lab(G, 482, 336, "D", "rl-s sch s-c", "middle", 22, 27); lab(G, 548, 336, "B", "rl-s sch s-c", "middle", 22, 27); lab(G, 580, 540, "R", "rl-s sch s-c", "start", 22, 27); lab(G, 618, 336, "N", "rl-s sch s-c", "middle", 22, 27); lab(G, 646, 470, "C₀", "rl-s sch s-c", "start", 22, 27); lab(G, 676, 336, "C₂", "rl-s sch s-c", "middle", 22, 27); lab(G, 758, 484, "R₂", "rl-s sch s-c", "start", 22, 27);
      lab(G, 217, 262, "étage 1", "rl-l s-ink", "middle", 26); lab(G, 617, 262, "étage 2", "rl-l s-ink", "middle", 26);
    }
    w(G, 185, yg, 800, yg, "k-dim", 3); masse(G, 548, yg);
    E("rect", { x: 800, y: 325, width: 86, height: 70, class: "nofill k-ink", "stroke-width": 4 }, G); lab(G, 843, 368, "ampli", "rl-s sch s-ink", "middle", 22, 27);
    w(G, 800, y0, 800, y0); fleche(G, 886, y0, 930, y0); lab(G, 958, y0 - 14, "HP", "rl-l s-ink", "end", 26);
    return R;
  },

  render() {
    const p = this.p, jeu = p.jeu;
    show(this.Lc, jeu === "lc" ? 1 : 0); show(this.Po, jeu === "poste" && p.ouv < 0.5 && p.ch < 0.5 ? 1 : 0); show(this.Ou, jeu === "poste" && p.ouv >= 0.5 ? 1 : 0);
    show(this.Ch, jeu === "poste" && p.ch >= 0.5 ? 1 : 0); show(this.He, jeu === "hertz" ? 1 : 0); show(this.Cl, jeu === "cloche" ? 1 : 0);
    show(this.R10.g, jeu === "recepteur" ? 1 : 0); show(this.R25.g, jeu === "bac25n" ? 1 : 0);
    if (jeu === "poste") {
      show(this.pStation, p.station); show(this.pFreq1, p.freq); show(this.pFreq2, p.freq); show(this.pCad, p.cad); show(this.pSon, p.son);
      show(this.oSig, p.sigs);
      this.cBox.forEach((c, i) => { const f = clamp(p.chn - i, 0, 1); show(c.txt, f); show(c.num, 1 - f); });
    } else if (jeu === "hertz") {
      show(this.hEt, p.et); show(this.hEa, p.ea);
    } else if (jeu === "cloche") {
      show(this.cAir, p.air); show(this.cEcr, p.appel); show(this.cArcs, p.appel); show(this.cSnd, 0.3 * p.snd); show(this.cRel, p.relais);
      setFx(this.cDurT, `${fr(T_RELAIS * 1e6, 0)} µs`); show(this.cDur, p.dur);
    } else if (jeu === "recepteur") {
      show(this.R10.noms, p.noms);
    } else if (jeu === "bac25n") {
      const e = Math.round(p.etg);
      this.R25.f1.setAttribute("class", e === 1 ? "nofill k-a" : "nofill k-dim"); this.R25.f1.setAttribute("stroke-width", e === 1 ? 5 : 3);
      this.R25.f2.setAttribute("class", e === 2 ? "nofill k-a" : "nofill k-dim"); this.R25.f2.setAttribute("stroke-width", e === 2 ? 5 : 3);
    }
    this.ti.set(p.tit || "", p.sub || "");
  },
});
}
