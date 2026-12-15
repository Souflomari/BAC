/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le circuit RLC série : le régime sinusoïdal forcé », première partie : le schéma du montage, `circuit`
 * (copie adaptée de `circuit` de la leçon sur les oscillations libres : la boucle, la bobine en hélice, les flèches
 * et le jeu `lodge`, dédoublé du jeu `savary`). Le générateur E et l'interrupteur K cèdent la place à un GBF.
 *
 * Paramètres :
 *   jeu    'gbf' (la boucle sur un GBF) | 'seul' (la même boucle sans générateur) | 'entretien' (le générateur d'entretien u_G = k·i de la leçon précédente)
 *          | 'lodge' (deux bouteilles de Leyde, chacune dans sa boucle, dessin illustratif sans cote)
 *   Nt     le texte de la fréquence sous le GBF (« N = 50 Hz »), '' : GBF éteint, rien d'écrit (une chaîne : elle ne
 *          passe jamais par une valeur intermédiaire)
 *   amp    0 → 1 : un ampèremètre (A) en série ; vol : un voltmètre (V) aux bornes du GBF ; vc : un voltmètre aux
 *          bornes de C
 *   lec    0 → 1 : les lectures des appareils ; lecV, lecA, lecC : leurs textes (des chaînes)
 *   osc    0 → 1 : le branchement de l'oscilloscope : voie Y₁ aux bornes du GBF, voie Y₂ aux bornes de R, la masse
 *          entre le GBF et R
 *   cur    'lodge' : 0 → 1, la position du curseur de la seconde boucle ; l'étincelle de la seconde bouteille ne
 *          paraît qu'à la position accordée, et à celle-là seulement
 *   tit, sub   le titre et le sous-titre imposés (sinon ceux du jeu)
 * Couleurs : des classes seulement (k-ink, k-a, k-dim, s-ink, s-a, s-dim, s-bg).
 */
export function scenesA(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab } = O;

/* ---------- la géométrie : tout est calculé ici, rien n'est posé à l'œil ---------- */
const XL = 190, XR = 830, YT = 215, YB = 530;            // la boucle : rails gauche et droit, fil du haut, fil du bas
const GR = 44, GY = (YT + YB) / 2 - 10;                  // le GBF : rayon et centre
const CA = 520, CB = 544, CH = 70;                       // le condensateur : armature A, armature B, hauteur
const RX0 = 340, RX1 = 440, RH = 40;                     // le conducteur ohmique, sur le fil du bas, près du GBF
const MX = 270;                                          // la masse : entre le GBF et R
const AX = 700, AR = 26;                                 // l'ampèremètre, sur le fil du bas
const VX = XL + 100, VR = 26;                            // le voltmètre aux bornes du GBF
const TAP = GR + 14;                                     // les prises du voltmètre, au-dessus et au-dessous du GBF
const BY0 = 300, BTURNS = 6, BPITCH = 26, BRX = 36, BRY = 10;
const BY1 = BY0 + BTURNS * BPITCH;
const CUR_ACCORD = 0.62, CUR_LARGEUR = 0.09;             // la position accordée du curseur de Lodge, et la tolérance de l'étincelle

const line = (parent, x1, y1, x2, y2, cls = "k-ink", w = 3.5, extra = {}) => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
const poly = (parent, pts, cls = "k-ink", w = 3.5) => E("path", { d: pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" "), class: cls + " nofill", "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
function helice(parent, cx, y0, turns, pitch, rx, ry, wf = 4.5, wb = 2.5) {
  const n = Math.round(turns * 28), pts = [];
  for (let k = 0; k <= n; k++) { const th = Math.PI / 2 + (2 * Math.PI * turns * k) / n; pts.push([cx + rx * Math.cos(th), y0 + pitch * turns * k / n + ry * (Math.sin(th) - 1), Math.sin(th)]); }
  let df = "", db = "";
  for (let k = 1; k <= n; k++) {
    const a = pts[k - 1], b = pts[k], seg = `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
    if (a[2] + b[2] >= 0) df += seg; else db += seg;
  }
  const g = E("g", {}, parent);
  E("path", { d: db, class: "k-dim nofill", "stroke-width": wb, "stroke-linecap": "round" }, g);
  E("path", { d: df, class: "k-ink nofill", "stroke-width": wf, "stroke-linecap": "round" }, g);
  return g;
}
const fleche = (parent, x1, y1, x2, y2) => line(parent, x1, y1, x2, y2, "k-ink", 4.5, { "marker-end": "url(#rlarw)" });
/** un appareil de mesure : le cercle du générateur, réduit, marqué A ou V */
function appareil(parent, x, y, r, lettre) {
  const g = E("g", {}, parent);
  E("circle", { cx: x, cy: y, r, class: "s-bg k-ink", "stroke-width": 3.5 }, g);
  lab(g, x, y + 10, lettre, "rl-g s-ink", "middle", 30);
  return g;
}
/** une étincelle : un zigzag de x1 à x2, à la hauteur y */
function etincelle(parent, x1, x2, y, n = 6, amp = 14) {
  const pts = []; for (let k = 0; k <= n; k++) pts.push([x1 + ((x2 - x1) * k) / n, y + (k % 2 ? amp : -amp) * (k === 0 || k === n ? 0 : 1)]);
  return poly(parent, pts, "k-a", 4.5);
}

scene("circuit", {
  p: { jeu: "gbf", Nt: "", amp: 0, vol: 0, vc: 0, lec: 0, lecV: "", lecA: "", lecC: "", osc: 0, cur: 0, tit: "", sub: "" },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- la boucle : GBF (ou générateur d'entretien), C, bobine, R ----- */
    const L = this.L = E("g", {}, g);
    poly(L, [[XL, YT], [XL, GY - GR]]);
    poly(L, [[XL, GY + GR], [XL, YB]]);
    poly(L, [[XL, YT], [CA, YT]]);
    // le générateur : un cercle, une sinusoïde et « GBF » dedans ; en entretien, un « G »
    this.gFil = poly(L, [[XL, GY - GR], [XL, GY + GR]]);   // le fil continu quand le circuit est dessiné sans générateur
    this.gCer = E("circle", { cx: XL, cy: GY, r: GR, class: "s-bg k-ink", "stroke-width": 3.5 }, L);
    const sin = []; for (let k = 0; k <= 24; k++) { const x = -22 + (44 * k) / 24; sin.push([XL + x, GY - 12 - 8 * Math.sin((2 * Math.PI * k) / 24)]); }
    this.gSin = poly(L, sin, "k-ink", 3);
    this.gNom = lab(L, XL, GY + 22, "GBF", "rl-s s-ink", "middle", 22);
    this.gG = lab(L, XL, GY + 13, "G", "rl-g s-ink", "middle", 36);
    this.aU = fleche(L, XL - 62, GY + 40, XL - 62, GY - 40);
    this.aUt = lab(L, XL - 78, GY + 10, "*u*(*t*)", "rl-g s-ink", "end", 36);
    this.aUG = lab(L, XL - 78, GY + 10, "*u*_{G}", "rl-g s-ink", "end", 36);
    this.nT = lab(L, XL - 14, GY + GR + 40, "", "rl-l s-ink", "end", 26);
    // le condensateur
    line(L, CA, YT - CH / 2, CA, YT + CH / 2, "k-ink", 5);
    line(L, CB, YT - CH / 2, CB, YT + CH / 2, "k-ink", 5);
    lab(L, (CA + CB) / 2, YT + 70, "*C*", "rl-g s-ink", "middle", 36);
    poly(L, [[CB, YT], [XR, YT], [XR, BY0]]);
    poly(L, [[XR, BY1], [XR, YB]]);
    helice(L, XR, BY0, BTURNS, BPITCH, BRX, BRY);
    lab(L, XR - 62, (BY0 + BY1) / 2 + 12, "(*L*, *r*)", "rl-g s-ink", "end", 36);
    // le fil du bas : le conducteur ohmique près du GBF, l'ampèremètre
    poly(L, [[XL, YB], [RX0, YB]]);
    E("rect", { x: RX0, y: YB - RH / 2, width: RX1 - RX0, height: RH, class: "s-bg k-ink", "stroke-width": 3.5 }, L);
    lab(L, (RX0 + RX1) / 2, YB + 64, "*R*", "rl-g s-ink", "middle", 36);
    poly(L, [[RX1, YB], [XR, YB]]);
    // l'ampèremètre
    this.am = E("g", {}, L);
    appareil(this.am, AX, YB, AR, "A");
    this.amT = lab(L, AX, YB - 44, "", "rl-l s-ink", "middle", 26);
    // le voltmètre aux bornes du GBF
    this.vo = E("g", {}, L);
    poly(this.vo, [[XL, GY - TAP], [VX, GY - TAP], [VX, GY - VR]]);
    poly(this.vo, [[XL, GY + TAP], [VX, GY + TAP], [VX, GY + VR]]);
    E("circle", { cx: XL, cy: GY - TAP, r: 5.5, class: "s-ink" }, this.vo);
    E("circle", { cx: XL, cy: GY + TAP, r: 5.5, class: "s-ink" }, this.vo);
    appareil(this.vo, VX, GY, VR, "V");
    this.voT = lab(L, VX + 40, GY + 10, "", "rl-l s-ink", "start", 26);
    // le voltmètre aux bornes de C
    this.vcg = E("g", {}, L);
    const VCY = YT - 88;
    poly(this.vcg, [[CA - 30, YT], [CA - 30, VCY], [(CA + CB) / 2 - VR, VCY]]);
    poly(this.vcg, [[(CA + CB) / 2 + VR, VCY], [CB + 30, VCY], [CB + 30, YT]]);
    E("circle", { cx: CA - 30, cy: YT, r: 5.5, class: "s-ink" }, this.vcg);
    E("circle", { cx: CB + 30, cy: YT, r: 5.5, class: "s-ink" }, this.vcg);
    appareil(this.vcg, (CA + CB) / 2, VCY, VR, "V");
    this.vcT = lab(L, CB + 70, VCY + 10, "", "rl-l s-ink", "start", 26);
    // le branchement d'oscilloscope : Y₁ aux bornes du GBF, la masse entre le GBF et R, Y₂ aux bornes de R
    this.os = E("g", {}, L);
    E("circle", { cx: 330, cy: YT, r: 7.5, class: "s-a" }, this.os);
    line(this.os, 330, YT, 330, YT - 62, "k-a", 4.5, { "stroke-dasharray": "2 9", "marker-end": "url(#rlarwA)" });
    lab(this.os, 330, YT - 82, "*Y*_{1}", "rl-g s-ink", "middle", 36);
    E("circle", { cx: MX, cy: YB, r: 7.5, class: "s-ink" }, this.os);
    line(this.os, MX, YB, MX, YB + 40, "k-ink", 3);
    [[44, 0], [30, 11], [16, 22]].forEach(([w, dy]) => line(this.os, MX - w / 2, YB + 40 + dy, MX + w / 2, YB + 40 + dy, "k-ink", 3));
    lab(this.os, MX - 36, YB + 66, "masse", "rl-l s-ink", "end", 26);
    E("circle", { cx: RX1, cy: YB, r: 7.5, class: "s-a" }, this.os);
    line(this.os, RX1, YB, RX1 + 60, YB - 72, "k-a", 4.5, { "stroke-dasharray": "2 9", "marker-end": "url(#rlarwA)" });
    lab(this.os, RX1 + 74, YB - 78, "*Y*_{2}", "rl-g s-ink", "start", 36);

    /* ----- Lodge : deux bouteilles de Leyde, chacune dans sa boucle (dessin illustratif, sans cote) ----- */
    const J = this.J = E("g", {}, g);
    const bouteille = (cx, nom) => {
      const x0 = cx - 55, x1 = cx + 55, y0 = 350, y1 = 520;
      E("path", { d: `M${x0} ${y0}H${x1}V${y1 - 14}Q${x1} ${y1} ${x1 - 14} ${y1}H${x0 + 14}Q${x0} ${y1} ${x0} ${y1 - 14}Z`, class: "s-bg k-ink", "stroke-width": 4.5, "stroke-linejoin": "round" }, J);
      poly(J, [[cx - 18, y0], [cx - 18, y0 - 36], [cx + 18, y0 - 36], [cx + 18, y0]], "k-ink", 4.5);
      line(J, x0 + 8, y0 + 50, x1 - 8, y0 + 50, "k-dim", 2.5, { "stroke-dasharray": "6 7" });
      E("circle", { cx, cy: y0 - 50, r: 9, class: "s-ink" }, J);
      lab(J, cx, y1 + 110, nom, "rl-l s-ink", "middle", 26);
      return { cx, x0, x1, y0, y1, knob: y0 - 50 };
    };
    const b1 = bouteille(250, "excitateur"), b2 = bouteille(740, "résonateur");
    // la boucle de la première : du bouton au revêtement, par un éclateur (une étincelle toujours visible)
    const TOP = 190, BOT = 585;
    poly(J, [[b1.cx, b1.knob - 9], [b1.cx, TOP], [b1.cx - 100, TOP]]);
    poly(J, [[b1.cx - 100, TOP], [b1.cx - 100, BOT], [b1.cx, BOT], [b1.cx, b1.y1]]);
    poly(J, [[b1.cx, TOP], [b1.cx + 100, TOP], [b1.cx + 100, TOP + 90]]);
    E("circle", { cx: b1.cx + 100, cy: TOP + 90, r: 6, class: "s-ink" }, J);
    E("circle", { cx: b1.cx + 100, cy: TOP + 126, r: 6, class: "s-ink" }, J);
    poly(J, [[b1.cx + 100, TOP + 96], [b1.cx + 88, TOP + 106], [b1.cx + 112, TOP + 116], [b1.cx + 100, TOP + 120]], "k-a", 4.5);
    poly(J, [[b1.cx + 100, TOP + 126], [b1.cx + 100, BOT], [b1.cx, BOT]]);
    // la boucle de la seconde : une boucle fermée, et son curseur qui coulisse sur le fil du haut
    this.jTopX0 = b2.cx - 220; this.jTopX1 = b2.cx;
    poly(J, [[b2.cx, b2.knob - 9], [b2.cx, TOP], [this.jTopX0, TOP], [this.jTopX0, BOT], [b2.cx, BOT], [b2.cx, b2.y1]]);
    this.jCur = E("g", {}, J);
    line(this.jCur, 0, TOP - 24, 0, TOP + 24, "k-a", 6);
    E("circle", { cx: 0, cy: TOP, r: 8, class: "s-a" }, this.jCur);
    lab(J, b2.cx - 110, TOP - 44, "curseur", "rl-l s-ink", "middle", 26);
    // l'étincelle au bord de la seconde bouteille : à la seule position accordée
    this.jSp = E("g", {}, J);
    etincelle(this.jSp, b2.cx - 52, b2.cx + 52, b2.y0 - 14, 8, 14);
    this.jb2 = b2;
  },

  render() {
    const p = this.p, jeu = p.jeu;
    const lodge = jeu === "lodge";
    show(this.L, lodge ? 0 : 1); show(this.J, lodge ? 1 : 0);
    if (!lodge) {
      const ent = jeu === "entretien", seul = jeu === "seul";
      show(this.gCer, seul ? 0 : 1); show(this.gFil, seul ? 1 : 0);
      show(this.gSin, ent || seul ? 0 : 1); show(this.gNom, ent || seul ? 0 : 1); show(this.gG, ent ? 1 : 0);
      const gen = !seul && (ent || p.Nt);   // le GBF éteint ne délivre aucune tension : pas de flèche u(t)
      show(this.aU, gen ? 1 : 0); show(this.aUt, !ent && !seul && p.Nt ? 1 : 0); show(this.aUG, ent ? 1 : 0);
      setFx(this.nT, p.Nt || ""); show(this.nT, p.Nt ? 1 : 0);
      show(this.am, p.amp); show(this.vo, p.vol); show(this.vcg, p.vc); show(this.os, p.osc);
      setFx(this.amT, p.lecA || ""); show(this.amT, p.amp * p.lec);
      setFx(this.voT, p.lecV || ""); show(this.voT, p.vol * p.lec);
      setFx(this.vcT, p.lecC || ""); show(this.vcT, p.vc * p.lec);
    } else {
      const c = clamp(p.cur, 0, 1), x = this.jTopX1 - (this.jTopX1 - this.jTopX0) * c;
      this.jCur.setAttribute("transform", `translate(${x.toFixed(1)} 0)`);
      show(this.jSp, clamp(1 - Math.abs(c - CUR_ACCORD) / CUR_LARGEUR, 0, 1));
    }
    const T = {
      gbf: ["Le circuit RLC série", "un GBF, un condensateur, une bobine, un conducteur ohmique"],
      seul: ["Un circuit RLC série", "une bobine, un condensateur, un conducteur ohmique"],
      entretien: ["Entretenir les oscillations", "un générateur G en série dans la maille"],
      lodge: ["Deux bouteilles de Leyde", "dessin illustratif"],
    }[jeu] || ["", ""];
    this.ti.set(p.tit || T[0], p.sub !== "" && p.sub != null ? p.sub : T[1]);
  },
});
}
