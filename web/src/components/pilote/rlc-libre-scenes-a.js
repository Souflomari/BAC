/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Le circuit RLC série : oscillations libres », première partie : le schéma du montage, `circuit`
 * (copie adaptée du `circuit` de la leçon sur le dipôle RL : le condensateur s'ajoute en série, l'interrupteur
 * K à deux positions et la bobine sont ceux de RL ; quatre jeux, dont `savary`, copie du jeu `leyde` de RC).
 *
 * Conventions de la leçon, tenues partout (celles de RC) : armature du haut A, i entre par A, la flèche de
 * u_C est à l'opposé de i ; toutes les tensions sont en convention récepteur le long de i ; u_L, flèche vers le
 * haut, opposée à i ; E vers le haut, à gauche ; en entretien, u_G est fléchée dans le sens de i. K en (1) :
 * le générateur charge le condensateur ; K en (2) : il sort de la maille, C se décharge dans la bobine.
 *
 * Paramètres :
 *   jeu    'rlc' (la boucle, K à deux positions) | 'entretien' (G en série, sans K) | 'oscillo' (le montage de
 *          mesure) | 'savary' (la bouteille de Leyde, le fil, des aiguilles)
 *   K      0 ouvert · 1 position (1) · 2 position (2) : le levier pivote (nombre, animé)
 *   fi fc fu fr fg fe   les flèches i, u_C, u_L, u_R, u_G, E (0 ou 1), avec leur étiquette ; fa : celle qu'on met en accent
 *   rr     1 : le conducteur ohmique R est dans la maille ; 0 : fil droit
 *   rn     1 : la bobine a une résistance négligeable, elle n'est étiquetée que (L) ; 0 : (L, r)
 *   osc    'oscillo' : 0 → 1, la voie Y₂ se branche aux bornes de R (Y₁ est aux bornes de C dès le départ)
 *   rv     'savary' : 0 aiguilles sans pôle marqué, 1 pôles opposés d'une aiguille à l'autre (dessin illustratif)
 *   tit, sub   le titre et le sous-titre imposés (sinon ceux du jeu)
 * Couleurs : des classes seulement (k-ink, k-a, k-dim, s-ink, s-a, s-dim, s-bg).
 */
import { fr } from "./rlc-libre-outils";

export function scenesA(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab } = O;

/* ---------- la géométrie : tout est calculé ici, rien n'est posé à l'œil ---------- */
const XL = 130, XR = 800, YT = 210, YB = 530;            // la boucle : rails gauche et droit, fil du haut, fil du bas
const PV = { x: 400, y: YT };                             // le pivot de l'interrupteur
const LEV = 100, DY = 40, DX = Math.sqrt(LEV * LEV - DY * DY);
const C1 = { x: PV.x - DX, y: YT - DY }, C2 = { x: PV.x - DX, y: YT + DY };   // les bornes (1) et (2)
const X2 = 250;                                           // le fil de la borne (2) rejoint le fil du bas ici
const CA = 500, CB = 524, CH = 70;                        // le condensateur : armature A (gauche), armature B, hauteur
const RX0 = 600, RX1 = 700, RH = 40;                      // le conducteur ohmique
const GY = (YT + YB) / 2 - 10, GR = 36;                   // le générateur : centre et rayon
const BY0 = 300, BTURNS = 6, BPITCH = 26, BRX = 36, BRY = 10;   // la bobine : haut, spires, pas, demi-largeur, perspective
const BY1 = BY0 + BTURNS * BPITCH;                        // le bas de la bobine
const ANG = Math.atan2(DY, DX);                           // l'angle du levier

const line = (parent, x1, y1, x2, y2, cls = "k-ink", w = 3.5, extra = {}) => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
const poly = (parent, pts, cls = "k-ink", w = 3.5) => E("path", { d: pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" "), class: cls + " nofill", "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" }, parent);
/** une bobine : une hélice vue de côté, axe vertical, le fil entre et sort au centre ; la moitié arrière est discrète */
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
function fleche(parent, x1, y1, x2, y2) { return line(parent, x1, y1, x2, y2, "k-ink", 4.5, { "marker-end": "url(#rlarw)" }); }
function accent(l, on) {
  l.setAttribute("class", on ? "k-a" : "k-ink");
  l.setAttribute("marker-end", on ? "url(#rlarwA)" : "url(#rlarw)");
}

scene("circuit", {
  p: { jeu: "rlc", K: 1, fi: 0, fc: 0, fu: 0, fr: 0, fg: 0, fe: 0, fa: "", rr: 0, rn: 1, osc: 0, rv: 0, tit: "", sub: "" },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- la boucle ----- */
    const L = this.L = E("g", {}, g);
    // le générateur et son fil montant jusqu'à la borne (1), ou, en entretien, jusqu'au fil du haut
    this.wE = E("g", {}, L);
    poly(this.wE, [[C1.x, C1.y], [XL, C1.y], [XL, GY - GR]]);
    this.wG = E("g", {}, L);
    poly(this.wG, [[XL, GY - GR], [XL, YT], [CA, YT]]);
    poly(L, [[XL, GY + GR], [XL, YB], [XR, YB]]);
    // la borne (2) et son fil, le levier : seulement quand K existe
    this.kg = E("g", {}, L);
    poly(this.kg, [[C2.x, C2.y], [X2, C2.y], [X2, YB]]);
    E("circle", { cx: X2, cy: YB, r: 5.5, class: "s-ink" }, this.kg);
    poly(this.kg, [[PV.x, PV.y], [CA, YT]]);
    E("circle", { cx: C2.x, cy: C2.y, r: 7, class: "s-bg k-ink", "stroke-width": 3 }, this.kg);
    lab(this.kg, C2.x, C2.y + 42, "(2)", "rl-l s-ink", "middle", 26);
    E("circle", { cx: C1.x, cy: C1.y, r: 7, class: "s-bg k-ink", "stroke-width": 3 }, this.kg);
    lab(this.kg, C1.x, C1.y - 22, "(1)", "rl-l s-ink", "middle", 26);
    this.lev = line(this.kg, PV.x, PV.y, PV.x - LEV, PV.y, "k-ink", 5);
    E("circle", { cx: PV.x, cy: PV.y, r: 7, class: "s-ink" }, this.kg);
    lab(this.kg, PV.x + 30, PV.y - 30, "K", "rl-l s-ink", "start", 26);
    // le générateur
    E("circle", { cx: XL, cy: GY, r: GR, class: "s-bg k-ink", "stroke-width": 3.5 }, L);
    this.gl = lab(L, XL, GY + 12, "G", "rl-g s-ink", "middle", 36);
    // le condensateur : deux armatures
    line(L, CA, YT - CH / 2, CA, YT + CH / 2, "k-ink", 5);
    line(L, CB, YT - CH / 2, CB, YT + CH / 2, "k-ink", 5);
    lab(L, (CA + CB) / 2, YT + 70, "*C*", "rl-g s-ink", "middle", 36);
    // le fil après le condensateur, le conducteur ohmique (ou un fil droit), la bobine
    this.wR = poly(L, [[CB, YT], [RX0, YT]]);
    this.rg = E("g", {}, L);
    E("rect", { x: RX0, y: YT - RH / 2, width: RX1 - RX0, height: RH, class: "s-bg k-ink", "stroke-width": 3.5 }, this.rg);
    lab(this.rg, (RX0 + RX1) / 2, YT + 64, "*R*", "rl-g s-ink", "middle", 36);
    this.wS = poly(L, [[CB, YT], [XR, YT]]);
    poly(L, [[RX1, YT], [XR, YT], [XR, BY0]]);
    poly(L, [[XR, BY1], [XR, YB]]);
    helice(L, XR, BY0, BTURNS, BPITCH, BRX, BRY);
    this.bLab = lab(L, XR - 62, (BY0 + BY1) / 2 + 12, "(*L*)", "rl-g s-ink", "end", 36);
    // les flèches de la convention récepteur, avec leur étiquette
    this.aI = fleche(L, XR, 232, XR, 280);
    this.aIt = lab(L, XR - 20, 268, "*i*", "rl-g s-ink", "end", 36);
    this.aU = fleche(L, XR + 78, BY1 + 6, XR + 78, BY0 - 4);
    this.aUt = lab(L, XR + 92, (BY0 + BY1) / 2 + 12, "*u*_{L}", "rl-g s-ink", "start", 36);
    this.aC = fleche(L, CB + 30, YT - 62, CA - 30, YT - 62);
    this.aCt = lab(L, (CA + CB) / 2, YT - 82, "*u*_{C}", "rl-g s-ink", "middle", 36);
    this.aR = fleche(L, RX1, YT - 62, RX0, YT - 62);
    this.aRt = lab(L, (RX0 + RX1) / 2, YT - 82, "*u*_{R}", "rl-g s-ink", "middle", 36);
    this.aE = fleche(L, XL - 62, GY + 40, XL - 62, GY - 40);
    this.aEt = lab(L, XL - 80, GY + 10, "*E*", "rl-g s-ink", "end", 36);
    this.aG = fleche(L, XL - 62, GY + 40, XL - 62, GY - 40);
    this.aGt = lab(L, XL - 80, GY + 10, "*u*_{G}", "rl-g s-ink", "end", 36);
    // le branchement d'oscilloscope : Y₁ aux bornes de C, la masse entre C et R ; Y₂ de l'autre côté de R
    this.os = E("g", {}, L);
    E("circle", { cx: CA - 22, cy: YT, r: 7.5, class: "s-a" }, this.os);
    line(this.os, CA - 22, YT, CA - 22, YT - 62, "k-a", 4.5, { "stroke-dasharray": "2 9", "marker-end": "url(#rlarwA)" });
    lab(this.os, CA - 22, YT - 82, "*Y*_{1}", "rl-g s-ink", "middle", 36);
    E("circle", { cx: CB + 22, cy: YT, r: 7.5, class: "s-ink" }, this.os);
    line(this.os, CB + 22, YT, CB + 22, YT - 44, "k-ink", 3);
    [[40, 0], [26, 11], [12, 22]].forEach(([w, dy]) => line(this.os, CB + 22 - w / 2, YT - 44 - dy, CB + 22 + w / 2, YT - 44 - dy, "k-ink", 3));
    lab(this.os, CB + 22 + 30, YT - 54, "masse", "rl-l s-ink", "start", 26);
    this.os2 = E("g", {}, this.os);
    E("circle", { cx: RX1, cy: YT, r: 7.5, class: "s-a" }, this.os2);
    line(this.os2, RX1, YT, RX1 + 60, YT - 72, "k-a", 4.5, { "stroke-dasharray": "2 9", "marker-end": "url(#rlarwA)" });
    lab(this.os2, RX1 + 74, YT - 78, "*Y*_{2}", "rl-g s-ink", "start", 36);

    /* ----- Savary : une bouteille de Leyde, un fil, des aiguilles (dessin illustratif, sans cote) ----- */
    const S = this.S = E("g", {}, g);
    const JX0 = 170, JX1 = 330, JY0 = 250, JY1 = 500;        // le corps de la bouteille
    E("path", { d: `M${JX0} ${JY0}H${JX1}V${JY1 - 14}Q${JX1} ${JY1} ${JX1 - 14} ${JY1}H${JX0 + 14}Q${JX0} ${JY1} ${JX0} ${JY1 - 14}Z`, class: "s-bg k-ink", "stroke-width": 4.5, "stroke-linejoin": "round" }, S);
    poly(S, [[(JX0 + JX1) / 2 - 24, JY0], [(JX0 + JX1) / 2 - 24, 190], [(JX0 + JX1) / 2 + 24, 190], [(JX0 + JX1) / 2 + 24, JY0]], "k-ink", 4.5);
    line(S, JX0 + 8, JY0 + 70, JX1 - 8, JY0 + 70, "k-dim", 2.5, { "stroke-dasharray": "6 7" });
    lab(S, (JX0 + JX1) / 2, JY1 + 104, "bouteille de Leyde", "rl-l s-ink", "middle", 26);
    const KX = (JX0 + JX1) / 2;
    E("circle", { cx: KX, cy: 160, r: 11, class: "s-ink" }, S);
    line(S, KX, 190, KX, 171, "k-ink", 4);
    const WX = 780;                                           // le fil : du bouton de la bouteille à son armature extérieure
    poly(S, [[KX, 149], [KX, 130], [WX, 130], [WX, 560], [KX, 560], [KX, JY1]], "k-ink", 4.5);
    lab(S, WX + 24, 330, "fil de", "rl-l s-ink", "start", 26);
    lab(S, WX + 24, 362, "décharge", "rl-l s-ink", "start", 26);
    // trois aiguilles d'acier près du fil, horizontales ; à `rv` = 1, l'une a son pôle nord à gauche, la suivante à droite…
    const NX0 = 560, NW = 150, NH = 18, NYS = [230, 340, 450];
    this.nd = NYS.map((y, j) => {
      const gg = E("g", {}, S);
      E("rect", { x: NX0, y: y - NH / 2, width: NW, height: NH, class: "s-bg k-ink", "stroke-width": 3 }, gg);
      const gauche = j % 2 === 0;                              // le pôle nord est à gauche pour les aiguilles 1 et 3
      const m = E("g", {}, gg);
      E("rect", { x: gauche ? NX0 : NX0 + NW / 2, y: y - NH / 2, width: NW / 2, height: NH, class: "s-ink" }, m);
      lab(m, NX0 - 14, y + 9, gauche ? "N" : "S", "rl-l s-ink", "end", 26);
      lab(m, NX0 + NW + 14, y + 9, gauche ? "S" : "N", "rl-l s-ink", "start", 26);
      return m;
    });
    lab(S, NX0 + NW / 2, 176, "aiguilles d’acier", "rl-l s-ink", "middle", 26);
  },

  render() {
    const p = this.p, jeu = p.jeu;
    const bou = jeu === "savary", boucle = !bou;
    show(this.L, boucle ? 1 : 0); show(this.S, bou ? 1 : 0);
    const ent = jeu === "entretien", osc = jeu === "oscillo";
    if (boucle) {
      const a = p.K <= 1 ? -ANG * p.K : -ANG + 2 * ANG * (p.K - 1);
      this.lev.setAttribute("x2", (PV.x - LEV * Math.cos(a)).toFixed(1));
      this.lev.setAttribute("y2", (PV.y + LEV * Math.sin(a)).toFixed(1));
      show(this.kg, ent ? 0 : 1); show(this.wE, ent ? 0 : 1); show(this.wG, ent ? 1 : 0);
      this.gl.style.opacity = ent ? 1 : 0;
      show(this.rg, p.rr); show(this.wR, p.rr); show(this.wS, p.rr ? 0 : 1);
      show(this.aI, p.fi); show(this.aIt, p.fi); show(this.aU, p.fu); show(this.aUt, p.fu);
      show(this.aC, p.fc); show(this.aCt, p.fc); show(this.aR, p.fr * (p.rr ? 1 : 0)); show(this.aRt, p.fr * (p.rr ? 1 : 0));
      show(this.aE, p.fe * (ent ? 0 : 1)); show(this.aEt, p.fe * (ent ? 0 : 1)); show(this.aG, p.fg * (ent ? 1 : 0)); show(this.aGt, p.fg * (ent ? 1 : 0));
      accent(this.aI, p.fa === "i"); accent(this.aU, p.fa === "uL"); accent(this.aC, p.fa === "uC"); accent(this.aR, p.fa === "uR"); accent(this.aE, p.fa === "E"); accent(this.aG, p.fa === "uG");
      [["aIt", "i"], ["aUt", "uL"], ["aCt", "uC"], ["aRt", "uR"], ["aEt", "E"], ["aGt", "uG"]].forEach(([k, n]) => this[k].setAttribute("class", "rl-g " + (p.fa === n ? "s-a" : "s-ink")));
      setFx(this.bLab, p.rn > 0.5 ? "(*L*)" : "(*L*, *r*)");
      show(this.os, osc ? 1 : 0); show(this.os2, p.osc);
    } else {
      this.nd.forEach((m) => show(m, p.rv));
    }
    const T = {
      rlc: ["Le circuit RLC série", p.rr ? "un condensateur, un conducteur ohmique, une bobine" : "un condensateur et une bobine"],
      entretien: ["Entretenir les oscillations", "un générateur G en série dans la maille"],
      oscillo: ["Brancher l’oscilloscope", "voie *Y*_{1} aux bornes de *C*"],
      savary: ["Une bouteille, un fil, des aiguilles", "dessin illustratif"],
    }[jeu] || ["", ""];
    this.ti.set(p.tit || T[0], p.sub !== "" && p.sub != null ? p.sub : T[1]);
  },
});
}
