/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Propagation d'une onde lumineuse », première partie : la scène `corde`, copiée et étendue depuis les leçons
 * précédentes (aucune scène d'un type nouveau). Quatre jeux : `banc` (le banc de diffraction : laser, fente ou fil, écran),
 * `milieu` (le train d'onde qui passe de l'air à l'eau ou au verre, avec ses films), `cloche` (le réveil sous la cloche
 * vidée, vu par un œil) et `prisme` (`lumiere-scenes-b.js`). Les scènes `droite`, `quiz` et `end` : `lumiere-scenes-c.js`.
 *
 * Repère de dessin 1000 × 650. Deux échelles sur le banc : les distances le long du banc à PXD px par mètre, les largeurs
 * en travers dix fois plus grandes (KT = 10 × PXD). Aucune couleur écrite : des classes seulement.
 *
 *   jeu 'banc'    laser, fente (ou fil), écran ; lam, a, D en mètres
 *        ray      0 → 1 : l'éventail, toujours coupé à l'écran ; Lc : le crochet de L ; Lv : sa valeur écrite
 *        th       0 → 1 : l'arc de θ et sa valeur ; sym 0/1 : lettres seules (θ, a, D, L) au lieu des valeurs
 *        fant     0/1 : l'éventail précédent en fantôme (gl, ga, gD) et sa légende gtxt
 *        tri      0 : rien ; 1 : le petit angle de `sav-test` ; 2 : le triangle axe-bord surligné ; moitie 0/1 : « L/2 » sur son côté
 *        sg       0 → 1 : le segment de `sav-test` et sa valeur
 *        obj      'fente' ou 'fil' ; ori 'h' : la fente vue de face est horizontale ; face 0/1 : l'écran vu de face ; taches 0 → 1
 *        regle    0/1 : la graduation du banc ; note 0, 1, 2 : la mention des échelles ; dbl 0/1 : deux réglages côte à côte (a2)
 *        tab      0/1 : le tableau des lectures (tabP : 0/1 la colonne a·L) ; vign 0 → 1 : la vignette de la cuve
 *   jeu 'milieu'  un train d'onde sinusoïdal qui passe de l'air à un second milieu en x0 ; T, t, x0, v2 (rapport des célérités)
 *        film     0/1 : le film de A ; fB : le film de B tracé jusqu'à cet instant ; tfl 0/1 : les doubles flèches « T »
 *        masque   0/1 : le côté du second milieu caché ; lamA, lamB 0/1 : les cotes de λ (textes lamAt, lamBt)
 *        tr2      0/1 : un second train dessous (T2, v22), avec leurs noms nom1, nom2 ; vl 0/1 : leurs célérités écrites
 *   jeu 'cloche'  le réveil sous la cloche vidée, le marteau, un œil dehors, les rayons du cadran vers l'œil
 */
import {
  fr, sc, nm, mm, cm, largeur, thetaDe, C, SAV, GLISSE_A, SPECTRE,
} from "./lumiere-outils";
import { buildPrisme, renderPrisme, DEFP } from "./lumiere-scenes-b";

export const DEF = {
  jeu: "banc", tit: "", sub: "", lect: "",
  /* banc */
  lam: 600e-9, a: 0.3e-3, D: 2.0, ray: 0, Lc: 0, Lv: 1, th: 0, sym: 0, fant: 0, gl: 600e-9, ga: 0.1e-3, gD: 2.0, gtxt: "",
  tri: 0, moitie: 0, sg: 0, obj: "fente", ori: "", face: 0, taches: 0, regle: 0, note: 0, dbl: 0, a2: 0.1e-3, tab: 0, tabP: 0, vign: 0, nlab: 1, Lnom: "*L*",
  /* milieu */
  T: 0.5, t: 0, x0: 2.0, v2: 0.75, film: 0, fA: 1.5, fB: 0, tfl: 0, masque: 0, lamA: 0, lamB: 0, lamAt: "", lamBt: "", tr2: 0, T2: 0.36, v22: 0.74,
  nom1: "", nom2: "", vl: 0, vt1: "", vt2: "", milieu: "eau", ph: 1,
  ...DEFP,
};

const XL = 60, XF = 230, PXD = 330, KT = 3300;      // le laser, la fente ; px par mètre le long du banc ; px par mètre en travers (×10)
const FS = 1500;                                     // px par mètre, sur l'écran vu de face (une vue, pas une mesure)

export function scenesA(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, line, setL, setT, pathD, dbl } = O;
const attr = (el, o) => { for (const k in o) el.setAttribute(k, typeof o[k] === "number" ? o[k].toFixed(1) : o[k]); };
const poly = (el, pts) => el.setAttribute("points", pts.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" "));
const dash = { "stroke-dasharray": "3 8" };

/* ================= le banc ================= */
function buildBanc(g) {
  const b = {};
  b.g = E("g", {}, g);
  b.laser = E("rect", { width: 66, height: 40, rx: 6, class: "s-dim" }, b.g);
  b.laserL = lab(b.g, XL + 33, 0, "laser", "op-s s-c", "middle", 22);
  b.beam = line(b.g, XL + 66, 0, XF, 0, "k-ink", 3);
  b.pU = E("rect", { width: 14, class: "s-ink" }, b.g);
  b.pD = E("rect", { width: 14, class: "s-ink" }, b.g);
  b.fil = line(b.g, XF, 0, XF, 0, "k-ink", 10);
  b.fenteL = lab(b.g, XF, 0, "fente", "op-s s-c", "middle", 22);
  b.axis = line(b.g, XF, 0, XF, 0, "k-dim", 2.5, dash);
  b.gfan = E("polygon", { class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "10 8", "stroke-linejoin": "round" }, b.g);
  b.gbrL = lab(b.g, 0, 0, "", "op-s s-c", "end", 22);
  b.fan = E("polygon", { class: "s-a", "stroke-linejoin": "round" }, b.g); b.fan.style.fillOpacity = ".16";
  b.e1 = line(b.g, 0, 0, 0, 0, "k-a", 3.5); b.e2 = line(b.g, 0, 0, 0, 0, "k-a", 3.5);
  b.tri = E("polygon", { class: "s-a" }, b.g); b.tri.style.fillOpacity = ".34";
  b.screen = line(b.g, 0, 0, 0, 0, "k-ink", 8);
  b.screenL = lab(b.g, 0, 0, "écran", "op-s s-c", "middle", 22);
  b.tache = line(b.g, 0, 0, 0, 0, "k-a", 13);
  b.br = [0, 1, 2].map(() => line(b.g, 0, 0, 0, 0, "k-a", 3.5));
  b.brL = lab(b.g, 0, 0, "", "op-l s-a op-halo", "end", 26);
  b.arc = E("path", { class: "k-a nofill", "stroke-width": 3.5 }, b.g);
  b.thL = lab(b.g, 0, 0, "", "op-l s-a op-halo", "start", 26);
  b.hk = [0, 1, 2].map(() => line(b.g, 0, 0, 0, 0, "k-ink", 3.5));
  b.halfL = lab(b.g, 0, 0, "*L*/2", "op-l s-ink op-halo", "end", 26);
  b.rg = E("g", {}, b.g);
  b.rgL = line(b.rg, XF, 0, XF + 2 * PXD, 0, "k-dim", 2.5);
  b.rgT = []; for (let k = 0; k <= 20; k++) b.rgT.push({ t: line(b.rg, 0, 0, 0, 0, "k-dim", 2.5), l: k % 5 === 0 ? lab(b.rg, 0, 0, "", "t-sous s-c", "middle", 22) : null });
  b.rgU = lab(b.rg, 0, 0, "m", "t-sous s-c", "start", 22);
  b.dD = dbl(b.g, "", "k-ink", "haut");
  b.aL = lab(b.g, XF, 0, "*a*", "op-g s-ink", "middle", 30);
  b.note = lab(b.g, 40, 640, "", "op-s s-c", "start", 22);
  /* `sav-test` : un axe, un petit angle */
  b.sv = E("g", {}, g);
  b.svAx = line(b.sv, 0, 0, 0, 0, "k-dim", 3);
  b.svRay = line(b.sv, 0, 0, 0, 0, "k-ink", 4.5);
  b.svScr = line(b.sv, 0, 0, 0, 0, "k-ink", 8);
  b.svArc = E("path", { class: "k-a nofill", "stroke-width": 3.5 }, b.sv);
  b.svTh = lab(b.sv, 0, 0, "", "op-l s-a op-halo", "start", 26);
  b.svD = dbl(b.sv, "", "k-ink", "bas");
  b.svSeg = line(b.sv, 0, 0, 0, 0, "k-a", 9);
  b.svSegL = lab(b.sv, 0, 0, "", "op-l s-a op-halo", "start", 26);
  b.svNote = lab(b.sv, 500, 600, "dessin non à l’échelle : l’angle est agrandi", "op-s s-c", "middle", 22);
  /* l'écran vu de face */
  b.fc = E("g", {}, g);
  b.fcR = E("rect", { x: 580, y: 450, width: 380, height: 160, rx: 10, class: "s-bg k-ink", "stroke-width": 4 }, b.fc);
  b.fcL = lab(b.fc, 560, 540, "écran vu de face", "op-s s-c", "end", 22);
  b.fSp = [0, 1, 2].map(() => E("ellipse", { class: "s-ink" }, b.fc));
  b.fGh = [0, 1, 2].map(() => E("ellipse", { class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "6 6" }, b.fc));
  b.fInR = E("rect", { x: 80, y: 540, width: 70, height: 70, class: "s-ink" }, b.fc);
  b.fInL = E("rect", { class: "s-bg" }, b.fc);
  b.fInT = lab(b.fc, 165, 585, "fente vue de face", "op-s s-c", "start", 22);
  /* la vignette de la cuve */
  b.vg = E("g", {}, g);
  E("rect", { x: 580, y: 450, width: 380, height: 160, rx: 10, class: "s-bg k-dim", "stroke-width": 3 }, b.vg);
  E("rect", { x: 700, y: 452, width: 12, height: 52, class: "s-ink" }, b.vg); E("rect", { x: 700, y: 556, width: 12, height: 52, class: "s-ink" }, b.vg);
  [40, 80, 120].forEach((r) => { let d = ""; const tm = Math.min(1.1, Math.asin(Math.min(1, 70 / r))); for (let t = -tm; t <= tm + 1e-9; t += tm / 11) d += `${d ? "L" : "M"}${(706 + r * Math.cos(t)).toFixed(1)} ${(530 + r * Math.sin(t)).toFixed(1)}`; E("path", { d, class: "k-ink nofill", "stroke-width": 3 }, b.vg); });
  [-0, 1, 2].forEach((k) => line(b.vg, 640 - k * 30, 452, 640 - k * 30, 504, "k-ink", 3));
  lab(b.vg, 770, 440, "la cuve", "op-s s-c", "start", 22);
  /* le tableau des lectures */
  b.tb = E("g", {}, g);
  const cx = [240, 480, 760];
  b.tbH = [lab(b.tb, cx[0], 180, "*a* (mm)", "op-l s-ink", "middle", 26), lab(b.tb, cx[1], 180, "*L* (cm)", "op-l s-ink", "middle", 26), lab(b.tb, cx[2], 180, "*a*·*L* (mm·cm)", "op-l s-a", "middle", 26)];
  line(b.tb, 100, 200, 920, 200, "k-ink", 3);
  b.tbR = GLISSE_A.as.map((a, i) => {
    const y = 262 + i * 66;
    return [lab(b.tb, cx[0], y, fr(mm(a), 3), "op-l s-ink", "middle", 28), lab(b.tb, cx[1], y, fr(cm(GLISSE_A.Ls[i]), 1), "op-l s-ink", "middle", 28), lab(b.tb, cx[2], y, fr(GLISSE_A.produit, 3), "op-l s-a", "middle", 28)];
  });
  b.tbC = E("rect", { x: 620, y: 150, width: 280, height: 380, rx: 14, class: "k-a nofill", "stroke-width": 4 }, b.tb);
  return b;
}

/** un banc posé sur l'axe y0, avec les paramètres o : toutes les formes sont calculées ici */
function renderBanc(b, o) {
  const { y0, kt, lam, a, D } = o;
  const XE = XF + D * PXD, L = largeur(lam, a, D), th = thetaDe(lam, a), h = (L / 2) * kt;
  const ray = clamp(o.ray, 0, 1), xr = XF + ray * (XE - XF), hr = h * ray;
  const demi = o.demi ? 0.62 : 1;                                    // deux bancs : les éléments rapetissent un peu
  const zy = y0;
  attr(b.laser, { x: XL, y: zy - 20 }); setT(b.laserL, XL + 33, zy + 44);
  setL(b.beam, XL + 66, zy, XF, zy);
  const g = 4;                                                       // la fente : un symbole, à aucune échelle
  const fente = o.obj !== "fil";
  attr(b.pU, { x: XF - 7, y: zy - 72 * demi, height: 72 * demi - g }); attr(b.pD, { x: XF - 7, y: zy + g, height: 72 * demi - g });
  show(b.pU, fente ? 1 : 0); show(b.pD, fente ? 1 : 0); show(b.fil, fente ? 0 : 1);
  setL(b.fil, XF, zy - 14, XF, zy + 14);
  setT(b.fenteL, XF, zy - 86 * demi); setFx(b.fenteL, fente ? "fente" : "fil"); show(b.fenteL, o.nlab);
  setL(b.axis, XF, zy, XE, zy);
  attr(b.screen, { x1: XE, y1: zy - 105 * demi, x2: XE, y2: zy + 105 * demi }); setT(b.screenL, XE, zy - 105 * demi - 14); show(b.screenL, o.nlab);
  /* l'éventail précédent, en fantôme */
  const gh = o.fant > 0.5 ? o.ghost : null;
  if (gh) {
    const GE = XF + gh.D * PXD, gh2 = (largeur(gh.lam, gh.a, gh.D) / 2) * kt;
    poly(b.gfan, [[XF, zy], [GE, zy - gh2], [GE, zy + gh2]]); show(b.gfan, 1);
    setT(b.gbrL, GE - 14, zy + gh2 + 40); setFx(b.gbrL, o.gtxt || ""); show(b.gbrL, 1);
  } else { show(b.gfan, 0); show(b.gbrL, 0); }
  /* l'éventail : coupé à l'écran */
  poly(b.fan, [[XF, zy], [xr, zy - hr], [xr, zy + hr]]); show(b.fan, ray > 0.001 ? 1 : 0);
  setL(b.e1, XF, zy, xr, zy - hr); setL(b.e2, XF, zy, xr, zy + hr); show(b.e1, ray > 0.001 ? 1 : 0); show(b.e2, ray > 0.001 ? 1 : 0);
  const plein = ray > 0.99;
  setL(b.tache, XE, zy - h, XE, zy + h); show(b.tache, plein ? 1 : 0);
  /* le crochet de L et sa valeur */
  const xb = XE + 26;
  setL(b.br[0], xb, zy - h, xb, zy + h); setL(b.br[1], xb - 8, zy - h, xb + 8, zy - h); setL(b.br[2], xb - 8, zy + h, xb + 8, zy + h);
  const lc = plein ? o.Lc : 0;
  b.br.forEach((l) => show(l, lc));
  setT(b.brL, XE - 14, zy - h - 18); setFx(b.brL, o.sym ? "*L*" : `${o.Lnom || "*L*"} = ${fr(cm(L), 1)} cm`); show(b.brL, lc * (o.Lv == null ? 1 : o.Lv));
  /* l'arc de θ et sa valeur */
  const hh = Math.atan2(h, XE - XF), R = o.sym ? 560 : 300;   // sujet : arc près de l’écran, où l’angle laisse la place à « θ »
  const arc = []; for (let k = 0; k <= 12; k++) { const q = (hh * k) / 12; arc.push([XF + R * Math.cos(q), zy - R * Math.sin(q)]); }
  b.arc.setAttribute("d", pathD(arc)); show(b.arc, plein ? o.th : 0);
  attr(b.thL, o.sym ? { x: XF + R + 10, y: zy - 6 } : { x: XF + R + 16, y: zy + 68 }); setFx(b.thL, o.sym ? "*θ*" : `*θ* = ${sc(th, 1)} rad`); show(b.thL, plein ? o.th : 0);   // sujet : entre l’axe et le rayon du haut, à droite de l’arc ; sinon sous l’axe, loin du « L = … »
  /* le triangle axe-bord, et « L/2 » */
  poly(b.tri, [[XF, zy], [XE, zy], [XE, zy - h]]); show(b.tri, o.tri === 2 ? 1 : 0);
  const xh = XE - 16, mh = o.tri === 2 ? o.moitie : 0;              // « L/2 » sur l'écran : un crochet entre l'axe et le bord de la tache
  setL(b.hk[0], xh, zy, xh, zy - h); setL(b.hk[1], xh - 8, zy, xh + 8, zy); setL(b.hk[2], xh - 8, zy - h, xh + 8, zy - h);
  b.hk.forEach((l) => show(l, mh));
  setT(b.halfL, xh - 14, zy - h / 2 + 9); show(b.halfL, mh);
  /* la graduation du banc */
  const rg = o.regle > 0.5, ry = zy + 128 * demi;
  show(b.rg, rg ? 1 : 0);
  if (rg) {
    setL(b.rgL, XF, ry, XF + 2 * PXD, ry);
    b.rgT.forEach((r, k) => { const x = XF + (k / 10) * PXD; setL(r.t, x, ry, x, ry + (k % 5 ? 8 : 14)); if (r.l) { setT(r.l, x, ry + 40); setFx(r.l, k === 0 ? "0" : fr(k / 10, 1)); } });
    setT(b.rgU, XF + 2 * PXD + 22, ry + 40);
  }
  /* D et a, lettres seules (les figures des sujets) */
  b.dD.set(XF, XE, zy + 100 * demi, o.sym ? "*D*" : ""); show(b.dD.g, o.sym ? 1 : 0);
  setT(b.aL, XF + 28, zy - 52 * demi); show(b.aL, o.sym ? 1 : 0);
}

/* ================= le train d'onde dans deux milieux ================= */
const XS = 60, PXM = 230, TMAXF = 1.5, XF0 = 120, PXS = 520;
const TFm = (t) => XF0 + t * PXS;
const lamNm = (x) => fr(nm(x), 0);
function buildMilieu(g) {
  const b = {};
  b.g = E("g", {}, g);
  b.eau = E("rect", { class: "s-dim" }, b.g); b.eau.style.fillOpacity = ".16";
  b.itf = line(b.g, 0, 0, 0, 0, "k-dim", 3, { "stroke-dasharray": "6 8" });
  b.airL = lab(b.g, 0, 0, "air", "op-l s-ink", "middle", 26);
  b.eauL = lab(b.g, 0, 0, "eau", "op-l s-ink", "middle", 26);
  b.note = lab(b.g, 40, 126, "", "op-s s-c", "start", 22);
  b.w = [0, 1].map(() => {
    const w = { g: E("g", {}, b.g) };
    w.ax = line(w.g, XS, 0, XS + 4 * PXM, 0, "k-dim", 2);
    w.p = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, w.g);
    w.c = dbl(w.g, "", "k-ink", "bas"); w.c2 = dbl(w.g, "", "k-ink", "bas");
    w.pa = E("circle", { r: 11, class: "s-a" }, w.g); w.pb = E("circle", { r: 11, class: "s-a" }, w.g);
    w.la = lab(w.g, 0, 0, "A", "op-g s-a op-halo", "middle", 30); w.lb = lab(w.g, 0, 0, "B", "op-g s-a op-halo", "middle", 30);
    w.nm = lab(w.g, XS + 8, 0, "", "op-l s-ink", "start", 26);
    w.vt = lab(w.g, 0, 0, "", "op-l s-a op-halo", "middle", 26);
    return w;
  });
  b.cache = E("rect", { class: "s-bg k-dim", "stroke-width": 3, "stroke-dasharray": "8 8" }, b.g);
  /* les films de A et de B */
  b.F = E("g", {}, b.g);
  b.fR = [0, 1].map(() => {
    const f = {};
    f.ax = line(b.F, XF0, 0, TFm(TMAXF) + 10, 0, "k-dim", 2.5);
    f.p = E("path", { class: "k-a nofill", "stroke-width": 5.5, "stroke-linejoin": "round" }, b.F);
    f.nm = lab(b.F, TFm(TMAXF) + 14, 0, "", "op-g s-a", "start", 30);
    f.T = dbl(b.F, "*T*", "k-a"); f.g1 = line(b.F, 0, 0, 0, 0, "k-a", 2.5, dash); f.g2 = line(b.F, 0, 0, 0, 0, "k-a", 2.5, dash);
    return f;
  });
  b.fAx = line(b.F, XF0, 0, TFm(TMAXF) + 10, 0, "k-ink", 3);   // l'axe des temps, sous les deux films
  b.fTk = []; for (let k = 0; k <= 15; k++) b.fTk.push({ t: line(b.F, 0, 0, 0, 0, "k-dim", 2.5), l: k % 5 === 0 ? lab(b.F, 0, 0, k === 0 ? "0" : fr(k / 10, 1), "t-sous s-c", "middle", 22) : null });
  b.fTu = lab(b.F, 0, 0, "*t* (s)", "op-s s-c", "start", 22);
  return b;
}
function renderMilieu(b, p) {
  const X = (m) => XS + m * PXM, x0 = p.x0, AMP = 40, deux = p.tr2 > 0.5, film = p.film > 0.5 || p.fB > 0;
  const YC = deux ? [255, 440] : [film ? 235 : 330, 0];
  const YT = deux ? 190 : film ? 165 : 250;
  attr(b.eau, { x: X(x0), y: YT, width: 4 * PXM + XS - X(x0), height: deux ? 340 : film ? 150 : 170 });
  attr(b.itf, { x1: X(x0), y1: YT - 10, x2: X(x0), y2: YT + (deux ? 350 : film ? 160 : 180) });
  const HB = deux ? 340 : film ? 150 : 170;
  const yl = film && !deux ? YT + HB + 34 : YT - 18;   // avec les films, les noms des milieux passent sous le cadre (le haut est pris par la légende)
  setT(b.airL, X(x0) / 2 + XS / 2, yl); setT(b.eauL, (X(x0) + X(4)) / 2, yl); setFx(b.eauL, p.milieu);
  setFx(b.note, "longueur d’onde agrandie, temps ralenti : ni l’une ni l’autre à l’échelle");
  const ws = [[p.T, p.v2, p.nom1], [p.T2, p.v22, p.nom2]];
  const V1 = 4.0;                                                   // la célérité dans l'air du dessin, m·s⁻¹ (le dessin n'est pas à l'échelle)
  const tw = film && !deux ? Math.max(p.fA, p.fB) : p.t;     // pendant qu'on filme, l'onde avance avec les traces
  const yw = (T, r, x, t) => {
    const tt = x <= x0 ? t - x / V1 : t - x0 / V1 - (x - x0) / (V1 * r);
    return tt > 0 ? AMP * Math.sin((2 * Math.PI * tt) / T) : 0;
  };
  const crestes = (T, r, t) => {
    const air = [], eau = [];
    for (let k = 0; k < 60; k++) {
      const xa = V1 * (t - T / 4 - k * T); if (xa < 0) break; if (xa <= x0) air.push(xa);
      const xe = x0 + V1 * r * (t - x0 / V1 - T / 4 - k * T); if (xe >= x0 && xe <= 4 + 1e-9) eau.push(xe);
    }
    return { air: air.sort((u, v) => u - v), eau: eau.sort((u, v) => u - v) };
  };
  b.w.forEach((w, i) => {
    const on = i === 0 || deux; show(w.g, on ? 1 : 0); if (!on) return;
    const [T, r, nom] = ws[i], yc = YC[i];
    setL(w.ax, XS, yc, X(4), yc);
    const pts = []; for (let k = 0; k <= 320; k++) { const x = (4 * k) / 320; pts.push([X(x), yc - yw(T, r, x, tw)]); }
    w.p.setAttribute("d", pathD(pts));
    const cr = crestes(T, r, tw);
    const yy = yc + AMP + 46;
    if (p.lamA > 0.5 && cr.air.length >= 2) { const n = cr.air.length; w.c.set(X(cr.air[n - 2]), X(cr.air[n - 1]), yy, p.lamAt); show(w.c.g, 1); } else show(w.c.g, 0);
    if (p.lamB > 0.5 && cr.eau.length >= 2) { w.c2.set(X(cr.eau[0]), X(cr.eau[1]), yy, p.lamBt); show(w.c2.g, 1); } else show(w.c2.g, 0);
    /* les points A (dans l'air) et B (dans le second milieu) */
    const showAB = p.film > 0.5 || p.fB > 0;
    const xa = 1.0, xb = 3.0;
    attr(w.pa, { cx: X(xa), cy: yc - yw(T, r, xa, tw) }); attr(w.pb, { cx: X(xb), cy: yc - yw(T, r, xb, tw) });
    setT(w.la, X(xa), yc - AMP - 26); setT(w.lb, X(xb), yc - AMP - 26);
    [w.pa, w.la, w.pb, w.lb].forEach((e) => show(e, showAB && i === 0 ? 1 : 0));
    setT(w.nm, XS + 8, yc - AMP - 34); setFx(w.nm, nom || ""); show(w.nm, nom ? 1 : 0);
    setT(w.vt, X(3.0), deux ? yc + AMP + 38 : yc - AMP - 34); setFx(w.vt, i ? p.vt2 : p.vt1); show(w.vt, p.vl);   // deux radiations : sous la courbe, le nom du milieu est au-dessus
  });
  /* le cache posé sur le second milieu */
  attr(b.cache, { x: X(x0) + 4, y: YT + 4, width: 4 * PXM + XS - X(x0) - 8, height: (film ? 150 : 170) - 8 }); show(b.cache, p.masque);
  /* les films */
  show(b.F, film ? 1 : 0);
  if (film) {
    const T = p.T, r = p.v2, AF = 30, rows = [[450, "A", 1.0, p.film, Math.min(Math.max(p.fA, p.fB), TMAXF)], [572, "B", 3.0, p.fB > 0 ? 1 : 0, Math.min(p.fB, TMAXF)]], YAX = 628;
    rows.forEach(([yb, nom, xp, on, tmax], i) => {
      const f = b.fR[i]; show(f.ax, 1); setL(f.ax, XF0, yb, TFm(TMAXF) + 10, yb);
      const q = []; for (let k = 0; k <= 300; k++) { const t = k * 0.005; if (t > tmax + 1e-9) break; q.push([TFm(t), yb - (yw(T, r, xp, t) * AF) / AMP]); }
      f.p.setAttribute("d", q.length > 1 ? pathD(q) : ""); show(f.p, on);
      setT(f.nm, TFm(TMAXF) + 14, yb + 10); setFx(f.nm, "*y*_{" + nom + "}"); show(f.nm, on);
      /* « T » de maximum à maximum */
      const tm = (xp <= x0 ? xp / V1 : x0 / V1 + (xp - x0) / (V1 * r)) + T / 4;
      const yg = yb - AF - 26;
      setL(f.g1, TFm(tm), yb - AF - 4, TFm(tm), yg); setL(f.g2, TFm(tm + T), yb - AF - 4, TFm(tm + T), yg);
      f.T.set(TFm(tm), TFm(tm + T), yg, null);
      const ok = p.tfl > 0.5 && tm + T <= tmax + 1e-9 && on > 0;
      show(f.T.g, ok ? 1 : 0); show(f.g1, ok ? 1 : 0); show(f.g2, ok ? 1 : 0);
    });
    setL(b.fAx, XF0, YAX, TFm(TMAXF) + 10, YAX);
    b.fTk.forEach((k, j) => { const x = TFm(j / 10); setL(k.t, x, YAX, x, YAX + (j % 5 ? 6 : 10)); if (k.l) setT(k.l, x, YAX + 40); });
    setT(b.fTu, TFm(TMAXF) + 36, YAX + 40);
  }
}

/* ================= le réveil sous la cloche vidée ================= */
function buildCloche(g) {
  const K = E("g", {}, g);
  E("path", { d: "M250 470 V262 Q250 190 450 190 Q650 190 650 262 V470", class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, K);
  line(K, 200, 474, 700, 474, "k-ink", 9);
  line(K, 650, 446, 760, 446, "k-dim", 6);
  E("rect", { x: 760, y: 412, width: 84, height: 62, class: "s-dim" }, K);
  lab(K, 802, 506, "pompe", "op-s s-c", "middle", 22);
  E("circle", { cx: 450, cy: 420, r: 46, class: "nofill k-ink", "stroke-width": 5 }, K);
  line(K, 450, 420, 450, 392, "k-ink", 4); line(K, 450, 420, 470, 426, "k-ink", 4);
  E("circle", { cx: 420, cy: 365, r: 14, class: "s-ink" }, K); E("circle", { cx: 480, cy: 365, r: 14, class: "s-ink" }, K);
  K.ham = line(K, 450, 326, 450, 366, "k-ink", 6);
  lab(K, 450, 585, "réveil sous une cloche de verre, sans air", "op-s s-c", "middle", 22);
  /* l'œil, dehors, et les rayons du cadran vers lui */
  const ex = 870, ey = 330;
  E("path", { d: `M${ex - 50} ${ey} Q${ex} ${ey - 40} ${ex + 50} ${ey} Q${ex} ${ey + 40} ${ex - 50} ${ey} Z`, class: "k-ink nofill", "stroke-width": 5 }, K);
  E("circle", { cx: ex - 6, cy: ey, r: 13, class: "s-ink" }, K);
  lab(K, ex, ey - 62, "œil", "op-s s-c", "middle", 22);
  [[0, 0], [-1, 1], [1, -1]].forEach(([d]) => { line(K, 496, 410 + d * 18, ex - 62, ey + d * 6, "k-a", 3, { "stroke-dasharray": "10 8" }); });
  return K;
}

/* ================= la scène ================= */
scene("corde", {
  p: { ...DEF },
  build(g) {
    this.ti = titre(g, "", "");
    this.lect = lab(g, 960, 126, "", "op-l s-ink", "end", 26);
    this.gB = E("g", {}, g); this.bA = buildBanc(this.gB); this.bB = buildBanc(this.gB);
    this.gM = E("g", {}, g); this.m = buildMilieu(this.gM);
    this.gK = E("g", {}, g); buildCloche(this.gK);
    this.gP = E("g", {}, g); buildPrisme(ctx, O, this.gP, this);
  },
  render() {
    const p = this.p, jeu = p.jeu;
    this.ti.set(p.tit, p.sub); setFx(this.lect, p.lect || "");
    show(this.gB, jeu === "banc" ? 1 : 0); show(this.gM, jeu === "milieu" ? 1 : 0); show(this.gK, jeu === "cloche" ? 1 : 0); show(this.gP, jeu === "prisme" ? 1 : 0);
    if (jeu === "banc") this.renderBancs(p);
    else if (jeu === "milieu") renderMilieu(this.m, p);
    else if (jeu === "prisme") renderPrisme(this, p);
  },
  renderBancs(p) {
    const A = this.bA, B = this.bB, tab = p.tab > 0.5, sav = p.tri === 1;
    show(A.sv, sav ? 1 : 0); show(A.tb, tab ? 1 : 0);
    show(A.g, !sav && !tab ? 1 : 0); show(B.g, !sav && !tab && p.dbl > 0.5 ? 1 : 0);
    show(A.fc, 0); show(B.fc, 0); show(A.vg, !sav && !tab ? p.vign : 0);
    show(B.sv, 0); show(B.tb, 0); show(B.vg, 0);              // le second banc ne porte jamais ces calques
    if (tab) {
      A.tbR.forEach((r) => r.forEach((e, j) => show(e, j < 2 ? 1 : p.tabP)));
      show(A.tbH[2], p.tabP); show(A.tbC, p.tabP);
      return;
    }
    if (sav) {
      /* l'angle est agrandi pour qu'on le voie : 0,015 rad se dessine à 0,12 rad */
      const x0 = 130, x1 = 850, y0 = 330, dr = 0.12, yh = y0 - (x1 - x0) * Math.tan(dr);
      setL(A.svAx, x0, y0, x1, y0); setL(A.svRay, x0, y0, x1, yh); setL(A.svScr, x1, y0 - 150, x1, y0 + 150);
      const arc = []; for (let k = 0; k <= 10; k++) { const q = (dr * k) / 10; arc.push([x0 + 260 * Math.cos(q), y0 - 260 * Math.sin(q)]); }
      A.svArc.setAttribute("d", pathD(arc));
      setT(A.svTh, x0 + 290, y0 + 40); setFx(A.svTh, `*θ* = ${fr(SAV.theta, 3)} rad`);
      A.svD.set(x0, x1, y0 + 62, `*D* = ${fr(SAV.D, 1)} m`);
      setL(A.svSeg, x1 + 18, y0, x1 + 18, yh); show(A.svSeg, p.sg);
      setT(A.svSegL, x1 - 40, (y0 + yh) / 2 - 90); setFx(A.svSegL, `${fr(cm(SAV.dist), 1)} cm`); show(A.svSegL, p.sg);
      setL(A.svSeg, x1 + 18, y0, x1 + 18, y0 + (yh - y0) * p.sg);
      return;
    }
    const base = { lam: p.lam, a: p.a, D: p.D, ray: p.ray, Lc: p.Lc, Lv: p.Lv, th: p.th, tri: p.tri, moitie: p.moitie, fant: p.fant, ghost: { lam: p.gl, a: p.ga, D: p.gD }, gtxt: p.gtxt, obj: p.obj, regle: p.regle, sym: p.sym, nlab: p.nlab, Lnom: p.Lnom };
    const dbl2 = p.dbl > 0.5;
    renderBanc(A, { ...base, y0: dbl2 ? 215 : 265, kt: dbl2 ? KT * 0.7 : KT, demi: dbl2 });
    if (dbl2) renderBanc(B, { ...base, a: p.a2, y0: 450, kt: KT * 0.7, demi: true, nlab: 0, fant: 0 });
    const note = dbl2 ? (p.note > 0.5 ? "largeurs ×7 · tout angle est dessiné sept fois trop ouvert" : "") : p.note > 1.5 ? "largeurs ×10 · tout angle est dessiné dix fois trop ouvert" : p.note > 0.5 ? "largeurs ×10" : "";
    setT(A.note, 40, 640); setFx(A.note, note);
    /* l'écran vu de face : le profil est un choix de rendu, jamais mesuré */
    const vue = p.face > 0.5 && !dbl2, hor = p.ori === "h";
    show(A.fc, vue ? 1 : 0);
    if (vue) {
      const L = largeur(p.lam, p.a, p.D), alpha = Math.max(p.taches, p.ray), cx = 770, cy = 530;
      const Lg = largeur(p.gl, p.ga, p.gD);
      [0, 1, 2].forEach((k) => {
        const f = k === 0 ? 1 : 0.5, sg = k === 2 ? -1 : 1, dpos = k === 0 ? 0 : sg * L * FS * 1.0;
        const dposG = k === 0 ? 0 : sg * Lg * FS * 1.0;
        const wl = L * FS * f, wg = Lg * FS * f, ry = 56;
        if (hor) { attr(A.fSp[k], { cx: cx, cy: cy + dpos, rx: ry, ry: Math.max(wl / 2, 1) }); attr(A.fGh[k], { cx: cx, cy: cy + dposG, rx: ry, ry: Math.max(wg / 2, 1) }); }
        else { attr(A.fSp[k], { cx: cx + dpos, cy: cy, rx: Math.max(wl / 2, 1), ry: ry }); attr(A.fGh[k], { cx: cx + dposG, cy: cy, rx: Math.max(wg / 2, 1), ry: ry }); }
        A.fSp[k].style.opacity = (alpha * (k === 0 ? 0.9 : 0.55)).toFixed(2); show(A.fGh[k], p.fant > 0.5 ? 1 : 0);
      });
      show(A.fInR, p.ori ? 1 : 0); show(A.fInL, p.ori ? 1 : 0); show(A.fInT, p.ori ? 1 : 0);
      if (p.ori) { if (hor) attr(A.fInL, { x: 80, y: 573, width: 70, height: 4 }); else attr(A.fInL, { x: 113, y: 540, width: 4, height: 70 }); }
    }
  },
});
}
