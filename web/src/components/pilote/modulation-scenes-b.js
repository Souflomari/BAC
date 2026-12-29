/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Ondes électromagnétiques et modulation d'amplitude », deuxième partie : `courbe` (copie adaptée de `courbe`
 * de la leçon sur le circuit RLC : un écran à divisions, un coin d'étalonnage, des doubles flèches, des cotes). Six jeux.
 * Le repère de dessin fait 1000 × 720 ; rien ne bouge hors d'une étape ; une étiquette ne paraît qu'après ce qu'elle nomme.
 *
 * `courbe`, paramètres communs : jeu, tit, sub (le titre et le sous-titre de l'étape).
 *   jeu 'sinus'    une sinusoïde sur un écran à divisions (sGrad 1 : axe gradué en ms, 4 divisions de sBase ; sGrad 0 : 10 × 8
 *                  divisions, coin d'étalonnage) ; sUm (V), sF (Hz), sBase (s par division), sRep (0 → 1 : la double flèche de
 *                  la période), sCote (0 → 1 : la cote de l'amplitude)
 *   jeu 'am'       la figure-clé : la bande du montage (X, E₁, E₂, S) au-dessus de l'écran 10 × 8, 0,5 ms par division
 *        voie      'AB' : p(t) et u(t), sans échelle ; 'S' : u_s (1 V par division) ; 'A' : u(t) seule (2 V par division)
 *        U0 Sm Fp fs   les réglages (k·P_m est fixe) ; tr 0 → 1 : u_s se trace de gauche à droite
 *        env       0 → 1 : l'enveloppe (accent, pointillés) ; gh : l'enveloppe de départ en fantôme ; g0 : u_s sans U₀ (accent)
 *        ghS       la forme de s(t) à l'échelle, posée sur l'enveloppe du haut ; zero : le point où l'enveloppe touche zéro
 *        crochet   le crochet « 40 oscillations » ; ts : la double flèche de T_s ; cotes : U₀ et S_m (voie A seule)
 *        ext vext aline  les niveaux U_max, U_min, leurs valeurs, et la ligne A ; som : les sommets positifs marqués
 *        lab       l'étiquette « u_s = k·p·u » sur le multiplieur ; noir : l'écran éteint
 *   jeu 'detect'   l'écran (u_s à F_p = 8,0 kHz) et, au-dessus, le détecteur : diode, R, C, puis C₂ en série et R₂
 *        diode     0 → 1 : la tension aux bornes de R seule (alternances positives) ; uc : u_C se trace ; R (Ω) ; lect : τ
 *        hp        0 → 1 : C₂ et R₂ dessinés ; sortie : la sortie centrée ; denv : l'enveloppe en pointillés ; rup : les valeurs R, C
 *   jeu 'spectre'  un axe des fréquences et des raies ; mode 'voix' (deux bandes superposées), 'am' (trois raies),
 *                  'stations' (trois stations et le circuit bouchon), 'bandes' (deux stations voisines)
 *        Fa fa     F_p et f_s (mode 'am') ; raies : les raies se dressent ; noms : leurs noms ; bande, lien : mode 'voix'
 *        bouchon   0 → 1 : la tension aux bornes du circuit ; coin : le schéma du circuit bouchon en coin
 *   jeu 'domaines' un axe des fréquences en puissances de dix : le repère « radio : 540 kHz », la bande visible (vis)
 *   jeu 'bac23n'   la figure 5 de 2023 N : 12 × 8 divisions, axes non chiffrés, repère en L (1 division = 1 ms et 2 V)
 *        etal      0 → 1 : le repère encadré ; rep : 1 le crochet de T_s, 2 le crochet d'une division ; bext : U_max, U_min ;
 *        braies    0 → 1 : le spectre en encart
 * Couleurs : des classes seulement. Le trait d'accent est réservé à ce que l'étape cherche.
 */
import {
  U0, SM, FP, FS, KPM, BASE_T, NX, NY, SENS_B, SENS_A, TP, TS_, TS_DIV, NB_OSC, DUREE_ECRAN, UMAX, UMIN, A_AM, M_AM,
  uS, ampS, uMsg, pP, PM, C_DET, simulerUc, RAIE_LAT, STATIONS, N0_BOUCHON, RESTE_BOUCHON, F1_STATION, F2_STATION, FS_MAX_STATIONS,
  F_JOINT, F_CADRAN, NU_MIN, NU_MAX, S23, U0_FRONTIERE, tauDe, msec, fr, sciRF, CRANS_R, COURBE0,
} from "./modulation-outils";

export function scenesB(ctx, O) {
const { E, clamp, show, scene, defs } = ctx;
const { setFx, titre, lab, courbe } = O;

const line = (parent, cls, w, extra = {}) => E("line", { class: cls, "stroke-width": w, "stroke-linecap": "round", ...extra }, parent);
const setL = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
const setC = (c, x, y) => { c.setAttribute("cx", x.toFixed(1)); c.setAttribute("cy", y.toFixed(1)); };
const setT = (t, x, y) => { t.setAttribute("x", x.toFixed(1)); t.setAttribute("y", y.toFixed(1)); };
const setR = (r, x, y, w, h) => { r.setAttribute("x", x.toFixed(1)); r.setAttribute("y", y.toFixed(1)); r.setAttribute("width", Math.max(0, w).toFixed(1)); r.setAttribute("height", Math.max(0, h).toFixed(1)); };
const MS = 1e3;
const d1 = (x) => fr(x, 1);
/** une double flèche horizontale ou verticale, avec son étiquette */
function dbl(parent, txt, cls = "k-ink", anchor = "middle") {
  const g = E("g", {}, parent);
  const l = line(g, cls, 3.5, { "marker-start": "url(#moarw)", "marker-end": "url(#moarw)" });
  const t = lab(g, 0, 0, txt, "rl-l rl-halo s-ink", anchor, 26);
  return { g, l, t, set(x1, y1, x2, y2, tx, ty, txt2) { setL(l, x1, y1, x2, y2); setT(t, tx, ty); if (txt2 != null) setFx(t, txt2); } };
}
/** la grille d'un écran : nx × ny divisions, trait central plus marqué */
function grille(g, x0, y0, nx, ny, dx, dy, central = true) {
  g.textContent = "";
  E("rect", { x: x0, y: y0, width: nx * dx, height: ny * dy, class: "nofill k-dim", "stroke-width": 2.5 }, g);
  for (let i = 1; i < nx; i++) E("line", { x1: x0 + i * dx, y1: y0, x2: x0 + i * dx, y2: y0 + ny * dy, class: "k-dim", "stroke-width": 1.5, "stroke-dasharray": "2 9" }, g);
  for (let j = 1; j < ny; j++) E("line", { x1: x0, y1: y0 + j * dy, x2: x0 + nx * dx, y2: y0 + j * dy, class: "k-dim", "stroke-width": central && j === ny / 2 ? 2.5 : 1.5, "stroke-dasharray": central && j === ny / 2 ? "" : "2 9" }, g);
}
/** une flèche de marqueur */
[["moarw", "s-ink"], ["moarwA", "s-a"]].forEach(([id, c]) => { const mk = E("marker", { id, viewBox: "0 0 10 10", refX: "8", refY: "5", markerWidth: "6", markerHeight: "6", orient: "auto-start-reverse" }, defs); E("path", { d: "M0 0L10 5L0 10z", class: c }, mk); });

// la zone de l'écran de la figure-clé, pour recadrer les traces
const SX0 = 150, DXD = 70, SY0 = 200, DYD = 40, YC = SY0 + (NY / 2) * DYD;       // 150, 70 px par division, 200 et 40, centre 360
const clipEnv = E("rect", { x: SX0, y: SY0 - 10, width: NX * DXD, height: NY * DYD + 20 }, E("clipPath", { id: "moclip-env" }, defs));
E("rect", { x: SX0, y: SY0, width: NX * DXD, height: NY * DYD }, E("clipPath", { id: "moclip-ecran" }, defs));

scene("courbe", {
  p: { ...COURBE0 },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- le sinus ----- */
    const N0 = this.N = E("g", {}, g);
    this.nGr = E("g", {}, N0);
    this.nCv = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round" }, N0);
    this.nRep = dbl(N0, "");
    this.nCote = dbl(N0, "", "k-ink", "start");
    this.nCoin = E("g", {}, N0);
    E("rect", { x: 700, y: 596, width: 200, height: 52, class: "s-bg k-dim", "stroke-width": 2 }, this.nCoin);
    this.nCoinT = lab(this.nCoin, 800, 631, "", "rl-l s-ink", "middle", 26);
    this.nAxT = E("g", {}, N0);

    /* ----- la figure-clé : le montage, l'écran, les traces ----- */
    const A0 = this.A = E("g", {}, g);
    this.aBand = E("g", {}, A0);
    E("rect", { x: 440, y: 118, width: 120, height: 76, class: "nofill k-ink", "stroke-width": 4 }, this.aBand);
    lab(this.aBand, 500, 160, "X", "rl-g s-ink", "middle", 36);
    lab(this.aBand, 446, 141, "E_{1}", "rl-s sch s-c", "start", 22, 27); lab(this.aBand, 446, 169, "E_{2}", "rl-s sch s-c", "start", 22, 27);
    line(this.aBand, "k-ink", 4, { x1: 340, y1: 132, x2: 440, y2: 132 }); line(this.aBand, "k-ink", 4, { x1: 340, y1: 160, x2: 440, y2: 160 });
    lab(this.aBand, 330, 140, "*p*(*t*)", "rl-l sch2 s-ink", "end", 26, 28); lab(this.aBand, 330, 170, "*u*(*t*)", "rl-l sch2 s-ink", "end", 26, 28);
    line(this.aBand, "k-ink", 4, { x1: 560, y1: 147, x2: 640, y2: 147 });
    lab(this.aBand, 600, 134, "S", "rl-s s-c", "middle", 22);
    this.aLab = lab(this.aBand, 650, 156, "*u*_{s} = *k*·*p*(*t*)·*u*(*t*)", "rl-l s-a", "start", 26);
    this.aEc = E("g", {}, A0);
    this.aGr = E("g", {}, this.aEc);
    this.aClip = E("g", { "clip-path": "url(#moclip-ecran)" }, this.aEc);
    this.aGhS = E("path", { class: "k-ink nofill", "stroke-width": 2.5, "stroke-dasharray": "3 6" }, this.aClip);
    this.aG0 = E("path", { class: "k-a nofill", "stroke-width": 3, "stroke-dasharray": "10 8" }, this.aClip);
    this.aGh = E("path", { class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "10 8" }, this.aClip);
    this.aP = E("path", { class: "k-dim nofill", "stroke-width": 3, "stroke-linejoin": "round" }, this.aClip);
    this.aU = E("path", { class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, this.aClip);
    this.aS = E("path", { class: "k-ink nofill", "stroke-width": 2.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, this.aClip);
    this.aEnvG = E("g", { "clip-path": "url(#moclip-env)" }, this.aClip);
    this.aEnv = [E("path", { class: "k-a nofill", "stroke-width": 4, "stroke-dasharray": "9 9" }, this.aEnvG), E("path", { class: "k-a nofill", "stroke-width": 4, "stroke-dasharray": "9 9" }, this.aEnvG)];
    this.aSom = E("g", {}, this.aClip);
    this.aSomC = [];
    this.aZero = E("g", {}, this.aEc);
    this.aZeroD = E("circle", { r: 10, class: "s-a" }, this.aZero);
    this.aZeroT = lab(this.aZero, 0, 0, "", "rl-l rl-halo s-ink", "start", 26);
    this.aExt = E("g", {}, this.aEc);
    this.aExtL = [0, 1].map(() => line(this.aExt, "k-dim", 2.5, { "stroke-dasharray": "6 7" }));
    this.aVext = E("g", {}, this.aEc);
    this.aVextT = [0, 1].map(() => lab(this.aVext, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26));
    this.aAl = E("g", {}, this.aEc);
    this.aAlL = line(this.aAl, "k-a", 3.5, { "stroke-dasharray": "10 8" });
    this.aAlT = lab(this.aAl, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26);
    this.aCot = E("g", {}, this.aEc);
    this.aCotU = line(this.aCot, "k-a", 3.5, { "stroke-dasharray": "10 8" });
    this.aCotUt = lab(this.aCot, 0, 0, "", "rl-l rl-halo s-ink", "end", 26);
    this.aCotS = dbl(this.aCot, "", "k-a", "start");
    this.aZ0 = lab(this.aEc, SX0 + 12, YC + 34, "0 (voie A)", "rl-l rl-halo s-c", "start", 26);
    this.aLb = lab(this.aEc, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26);
    this.aLp = lab(this.aEc, 0, 0, "*p*(*t*)", "rl-l rl-halo s-c", "start", 26);
    this.aLu = lab(this.aEc, 0, 0, "*u*(*t*)", "rl-l rl-halo s-ink", "start", 26);
    this.aCro = E("g", {}, A0);
    this.aCroL = E("path", { class: "k-ink nofill", "stroke-width": 3.5, "stroke-linecap": "round" }, this.aCro);
    this.aCroT = lab(this.aCro, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26);
    this.aTs = dbl(A0, "");
    this.aCoin = E("g", {}, A0);
    E("rect", { x: 700, y: 596, width: 200, height: 52, class: "s-bg k-dim", "stroke-width": 2 }, this.aCoin);
    this.aCoinT = lab(this.aCoin, 800, 631, "", "rl-l s-ink", "middle", 26);

    /* ----- le détecteur ----- */
    const D0 = this.D = E("g", {}, g);
    this.dBand = E("g", { transform: "translate(0 16)" }, D0);
    this.dGr = E("g", {}, D0);
    this.dClip = E("g", { "clip-path": "url(#moclip-ecran)" }, D0);
    this.dEnv = E("path", { class: "k-dim nofill", "stroke-width": 3, "stroke-dasharray": "9 9" }, this.dClip);
    this.dUs = E("path", { class: "k-dim nofill", "stroke-width": 2.5, "stroke-linejoin": "round" }, this.dClip);
    this.dVr = E("path", { class: "k-ink nofill", "stroke-width": 3.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, this.dClip);
    this.dUc = E("path", { class: "k-ink nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, this.dClip);
    this.dOut = E("path", { class: "k-a nofill", "stroke-width": 4.5, "stroke-linejoin": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, this.dClip);
    this.dLect = lab(D0, 150, 600, "", "rl-l s-ink", "start", 26);
    this.dCoin = E("g", {}, D0);
    E("rect", { x: 700, y: 596, width: 200, height: 52, class: "s-bg k-dim", "stroke-width": 2 }, this.dCoin);
    lab(this.dCoin, 800, 631, `${fr(SENS_B, 0)} V · ${d1(BASE_T * MS)} ms`, "rl-l s-ink", "middle", 26);
    this.dZ = lab(D0, 140, 0, "0", "rl-s s-c", "end", 22);

    // le schéma du détecteur : la source, la diode D, R et C en parallèle, puis C₂ en série et R₂
    const B = this.dBand;
    const fil = (x1, y1, x2, y2) => line(B, "k-ink", 4, { x1, y1, x2, y2 });
    E("circle", { cx: 90, cy: 168, r: 24, class: "nofill k-ink", "stroke-width": 4 }, B);
    E("path", { d: "M76 168 q7 -14 14 0 t14 0", class: "nofill k-ink", "stroke-width": 3.5 }, B);
    fil(90, 144, 90, 128); fil(90, 128, 150, 128); fil(90, 192, 90, 218); fil(90, 218, 300, 218);
    E("path", { d: "M150 112 L150 144 L184 128 Z", class: "s-ink" }, B); fil(188, 112, 188, 144); fil(184, 128, 300, 128);
    lab(B, 168, 106, "D", "rl-l s-ink", "middle", 26);
    // R
    fil(300, 128, 300, 150); E("rect", { x: 288, y: 150, width: 24, height: 44, class: "nofill k-ink", "stroke-width": 4 }, B); fil(300, 194, 300, 218);
    lab(B, 330, 178, "R", "rl-l s-ink", "start", 26);
    // C en parallèle
    this.dCap = E("g", {}, B);
    line(this.dCap, "k-ink", 4, { x1: 380, y1: 128, x2: 380, y2: 164 }); line(this.dCap, "k-ink", 4, { x1: 360, y1: 164, x2: 400, y2: 164 }); line(this.dCap, "k-ink", 4, { x1: 360, y1: 180, x2: 400, y2: 180 }); line(this.dCap, "k-ink", 4, { x1: 380, y1: 180, x2: 380, y2: 218 });
    lab(this.dCap, 412, 178, "C", "rl-l s-ink", "start", 26);
    line(this.dCap, "k-ink", 4, { x1: 300, y1: 128, x2: 380, y2: 128 }); line(this.dCap, "k-ink", 4, { x1: 300, y1: 218, x2: 380, y2: 218 });
    this.dHp = E("g", {}, B);
    const H = this.dHp;
    line(H, "k-ink", 4, { x1: 380, y1: 218, x2: 720, y2: 218 }); line(H, "k-ink", 4, { x1: 380, y1: 128, x2: 480, y2: 128 }); line(H, "k-ink", 4, { x1: 480, y1: 108, x2: 480, y2: 148 }); line(H, "k-ink", 4, { x1: 496, y1: 108, x2: 496, y2: 148 }); line(H, "k-ink", 4, { x1: 496, y1: 128, x2: 620, y2: 128 });
    lab(H, 488, 98, "C_{2}", "rl-l s-ink", "middle", 26);
    line(H, "k-ink", 4, { x1: 590, y1: 128, x2: 590, y2: 150 }); E("rect", { x: 578, y: 150, width: 24, height: 44, class: "nofill k-ink", "stroke-width": 4 }, H); line(H, "k-ink", 4, { x1: 590, y1: 194, x2: 590, y2: 218 });
    lab(H, 620, 178, "R_{2}", "rl-l s-ink", "start", 26);
    this.dRup = E("g", {}, B);
    this.dRupR = lab(this.dRup, 930, 150, "", "rl-l s-ink", "end", 26);
    this.dRupC = lab(this.dRup, 930, 190, "", "rl-l s-ink", "end", 26);

    /* ----- le spectre ----- */
    const P0 = this.P = E("g", {}, g);
    this.pAx = E("g", {}, P0);
    this.pB = E("g", {}, P0);
    this.pBr = [0, 1].map(() => E("rect", { class: "f-b", stroke: "none" }, this.pB));
    this.pBe = [0, 1].map(() => E("rect", { class: "nofill k-ink", "stroke-width": 3 }, this.pB));
    this.pOv = E("rect", { class: "nofill k-a", "stroke-width": 4, "stroke-dasharray": "10 8" }, this.pB);
    this.pBt = [0, 1].map(() => lab(this.pB, 0, 0, "", "rl-l s-ink", "start", 26));
    this.pBj = E("g", {}, this.pB);
    this.pBjL = line(this.pBj, "k-a", 3, { "stroke-dasharray": "8 7" });
    this.pBjT = lab(this.pBj, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26);
    this.pR = [0, 1, 2].map(() => ({ l: line(P0, "k-ink", 9), t: lab(P0, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26), v: lab(P0, 0, 0, "", "rl-s rl-halo s-c", "middle", 22) }));
    this.pCoin = E("g", {}, P0);
    this.pAxT = lab(P0, 0, 0, "", "rl-l s-c", "end", 26);

    /* ----- les domaines de fréquence ----- */
    const M0 = this.M = E("g", {}, g);
    this.mAx = E("g", {}, M0);
    this.mRad = E("g", {}, M0);
    this.mRadL = line(this.mRad, "k-ink", 4); this.mRadD = E("circle", { r: 9, class: "s-ink" }, this.mRad); this.mRadT = lab(this.mRad, 0, 0, `radio : ${fr(F_CADRAN / 1e3, 0)} kHz`, "rl-l rl-halo s-ink", "middle", 26);
    this.mVis = E("g", {}, M0);
    this.mVisR = E("rect", { class: "s-a" }, this.mVis); this.mVisT = lab(this.mVis, 0, 0, "lumière visible", "rl-l rl-halo s-ink", "middle", 26);

    /* ----- la figure 5 de 2023 N ----- */
    const B5 = this.B = E("g", {}, g);
    this.bGr = E("g", {}, B5);
    this.bClip = E("g", { "clip-path": "url(#moclip-b23)" }, B5);
    this.bU = E("path", { class: "k-ink nofill", "stroke-width": 2.5, "stroke-linejoin": "round" }, this.bClip);
    this.bL = E("g", {}, B5);
    this.bLv = line(this.bL, "k-ink", 4, { "marker-end": "url(#moarw)" }); this.bLh = line(this.bL, "k-ink", 4, { "marker-end": "url(#moarw)" });
    this.bLvT = lab(this.bL, 0, 0, `${fr(S23.divV, 0)}V`, "rl-l rl-halo s-ink", "end", 26); this.bLhT = lab(this.bL, 0, 0, `${fr(S23.divT * 1e3, 0)} ms`, "rl-l rl-halo s-ink", "middle", 26);
    this.bEt = E("rect", { class: "nofill k-a", "stroke-width": 4, rx: 4 }, B5);
    this.bTs = dbl(B5, ""); this.bTp = dbl(B5, "");
    this.bExt = E("g", {}, B5);
    this.bExtL = [0, 1].map(() => line(this.bExt, "k-dim", 2.5, { "stroke-dasharray": "6 7" }));
    this.bExtT = [0, 1].map(() => lab(this.bExt, 0, 0, "", "rl-l rl-halo s-ink", "end", 26));
    this.bR = E("g", {}, B5);
    this.bRa = E("g", {}, this.bR);
    this.bRr = [0, 1, 2].map(() => ({ l: line(this.bR, "k-ink", 9), t: lab(this.bR, 0, 0, "", "rl-l rl-halo s-ink", "middle", 26), v: lab(this.bR, 0, 0, "", "rl-s rl-halo s-c", "middle", 22) }));
    this.bRt = lab(this.bR, 0, 0, "*f* (kHz)", "rl-l s-c", "end", 26);
    E("rect", { x: 150, y: 120, width: 12 * 58, height: 8 * 40 }, E("clipPath", { id: "moclip-b23" }, defs));
  },

  render() {
    const p = this.p, jeu = p.jeu;
    show(this.N, jeu === "sinus" ? 1 : 0); show(this.A, jeu === "am" ? 1 : 0); show(this.D, jeu === "detect" ? 1 : 0);
    show(this.P, jeu === "spectre" ? 1 : 0); show(this.M, jeu === "domaines" ? 1 : 0); show(this.B, jeu === "bac23n" ? 1 : 0);
    let a = p.tit || "", b = p.sub || "";

    if (jeu === "sinus") {
      const div = p.sGrad < 0.5, nx = div ? NX : 4, ny = div ? NY : 6;
      const x0 = 150, y0 = 175, dx = 700 / nx, dy = 384 / ny, yc = y0 + 192;
      const key = ["n", nx].join();
      if (this._kn !== key) { this._kn = key; grille(this.nGr, x0, y0, nx, ny, dx, dy); }
      const X = (t) => x0 + (dx * t) / p.sBase, Y = (u) => yc - (dy * u) / SENS_B;
      const T = 1 / p.sF, tmax = nx * p.sBase;
      this.nCv.setAttribute("d", courbe((t) => p.sUm * Math.cos(2 * Math.PI * p.sF * t), 0, tmax, X, Y, 800));
      // l'axe des temps gradué (sGrad 1) ; sinon le coin d'étalonnage
      if (this._knt !== key) {
        this._knt = key; const ax = this.nAxT; ax.textContent = "";
        if (!div) { for (let i = 0; i <= nx; i++) lab(ax, x0 + i * dx, y0 + ny * dy + 30, fr(i * p.sBase * MS, i === 0 ? 0 : 1), "t-sous s-c", "middle", 22); lab(ax, x0 + nx * dx, y0 + ny * dy + 62, "*t* (ms)", "rl-l s-c", "end", 26); }
      }
      show(this.nCoin, div ? 1 : 0); setFx(this.nCoinT, `${fr(SENS_B, 0)} V · ${fr(p.sBase * MS, 2)} ms`);
      // la double flèche de la période, entre deux maxima, puis la cote de l'amplitude au troisième
      const yr = y0 + (div ? 22 : 24);
      this.nRep.set(X(0), yr, X(T), yr, (X(0) + X(T)) / 2, yr - 10, div ? `*T* = ${fr(T / p.sBase, 0)} div = ${fr(T * MS, 2)} ms` : `*T* = ${fr(T * MS, 2)} ms`);
      show(this.nRep.g, clamp(p.sRep, 0, 1));
      this.nCote.set(X(T), yc, X(T), Y(p.sUm), X(T) + 16, (yc + Y(p.sUm)) / 2 + 8, `*U*_{m} = ${fr(p.sUm * SENS_B, 1)} V`);
      show(this.nCote.g, clamp(p.sCote, 0, 1));
      this.nCote.l.setAttribute("marker-start", "url(#moarw)");
    } else if (jeu === "am") {
      const voie = p.voie, X = (t) => SX0 + (DXD * t) / BASE_T, tmax = NX * BASE_T;
      if (this._ka !== "a") { this._ka = "a"; grille(this.aGr, SX0, SY0, NX, NY, DXD, DYD); }
      const noir = clamp(p.noir, 0, 1);
      show(this.aBand, 1 - noir); show(this.aGr, 1 - 0.75 * noir);
      show(this.aLab, p.lab);
      const sensS = SENS_B, sensA = SENS_A;
      const YS = (u) => YC - (DYD * u) / sensS, YA = (u) => YC - (DYD * u) / sensA;
      const AB = voie === "AB", S = voie === "S", Av = voie === "A";
      const nt = 1000;
      // u_s
      this.aS.setAttribute("d", courbe((t) => uS(t, p.U0, p.Sm, p.Fp, p.fs), 0, tmax, X, YS, nt));
      this.aS.style.strokeDashoffset = 1000 * (1 - clamp(p.tr, 0, 1)); show(this.aS, S && !noir ? 1 : 0);
      // la voie A seule : u(t) ; la voie AB : p(t) en bas, u(t) en haut
      const YB0 = YC + 2.2 * DYD, YP = (v) => YB0 - 1.0 * DYD * (v / PM);
      this.aP.setAttribute("d", AB ? courbe((t) => pP(t, p.Fp), 0, tmax, X, YP, nt) : "");
      show(this.aP, AB && !noir ? 1 : 0);
      this.aU.setAttribute("d", AB || Av ? courbe((t) => uMsg(t, p.U0, p.Sm, p.fs), 0, tmax, X, YA, 400) : ""); this.aU.style.strokeDashoffset = 0; show(this.aU, (AB || Av) && !noir ? 1 : 0);
      show(this.aZ0, Av && !noir ? 1 : 0); setT(this.aZ0, SX0 + 12, YC + 34);
      setT(this.aLp, X(tmax) + 14, YB0 + 8); show(this.aLp, AB && !noir ? 1 : 0);
      setT(this.aLu, X(tmax) + 14, YA(uMsg(0, p.U0, p.Sm, p.fs)) + 8); show(this.aLu, AB && !noir ? 1 : 0);
      // l'enveloppe (haut et bas), le fantôme de départ, u_s pour U₀ = 0, la forme de s(t)
      const up = (u0, sm) => (t) => Math.abs(ampS(t, u0, sm, p.fs)), dn = (u0, sm) => (t) => -Math.abs(ampS(t, u0, sm, p.fs));
      this.aEnv[0].setAttribute("d", courbe(up(p.U0, p.Sm), 0, tmax, X, YS, 360)); this.aEnv[1].setAttribute("d", courbe(dn(p.U0, p.Sm), 0, tmax, X, YS, 360));
      clipEnv.setAttribute("width", (NX * DXD * clamp(p.env, 0, 1)).toFixed(1)); show(this.aEnvG, S && !noir ? 1 : 0);
      this.aGh.setAttribute("d", courbe(up(U0, SM), 0, tmax, X, YS, 360) + courbe(dn(U0, SM), 0, tmax, X, YS, 360)); show(this.aGh, S && !noir ? p.gh : 0);
      this.aG0.setAttribute("d", courbe(up(0, SM), 0, tmax, X, YS, 360) + courbe(dn(0, SM), 0, tmax, X, YS, 360)); show(this.aG0, S && !noir ? p.g0 : 0);
      this.aGhS.setAttribute("d", courbe((t) => ampS(t, p.U0, p.Sm, p.fs), 0, tmax, X, YS, 360)); show(this.aGhS, S && !noir ? p.ghS : 0);
      // le point où l'enveloppe touche zéro, au resserrement
      setC(this.aZeroD, X(TS_ / 2), YC); setFx(this.aZeroT, `*U*_{0} = ${d1(U0_FRONTIERE)} V`); setT(this.aZeroT, X(TS_ / 2) + 18, YC - 16);
      show(this.aZeroD, p.zero); show(this.aZeroT, clamp(p.zero * 2 - 1, 0, 1));
      // les sommets positifs de u_s marqués
      const nS = Math.floor(tmax * p.Fp + 1e-9) + 1;
      while (this.aSomC.length < nS) this.aSomC.push(E("circle", { r: 8, class: "s-a" }, this.aSom));
      this.aSomC.forEach((c, k) => { if (k < nS) { const t = k / p.Fp; setC(c, X(t), YS(uS(t, p.U0, p.Sm, p.Fp, p.fs))); c.style.display = ""; } else c.style.display = "none"; });
      show(this.aSom, S && !noir ? p.som : 0);
      // les niveaux U_max et U_min, leurs valeurs, la ligne A
      const umax = KPM * (p.U0 + p.Sm), umin = KPM * (p.U0 - p.Sm), Am = KPM * p.U0;
      setL(this.aExtL[0], X(0), YS(umax), X(tmax), YS(umax)); setL(this.aExtL[1], X(0), YS(umin), X(tmax), YS(umin)); show(this.aExt, S && !noir ? clamp(p.ext, 0, 1) : 0);
      setFx(this.aVextT[0], `${d1(umax)} V`); setT(this.aVextT[0], X(TS_ / 2), YS(umax) + 32);
      setFx(this.aVextT[1], `${d1(umin)} V`); setT(this.aVextT[1], X(1.5 * TS_), YS(umin) - 12); show(this.aVext, S && !noir ? clamp(p.vext, 0, 1) : 0);
      setL(this.aAlL, X(0), YS(Am), X(tmax), YS(Am)); setFx(this.aAlT, `*A* = ${d1(Am)} V`); setT(this.aAlT, X(1.5 * TS_), YS(Am) - 12); show(this.aAl, S && !noir ? clamp(p.aline, 0, 1) : 0);
      // les cotes de la voie A : le niveau moyen U₀ et l'excursion S_m
      setL(this.aCotU, X(0), YA(p.U0), X(tmax), YA(p.U0)); setFx(this.aCotUt, `*U*_{0} = ${d1(p.U0)} V`); setT(this.aCotUt, X(TS_ / 2), YA(p.U0) - 12); this.aCotUt.setAttribute("text-anchor", "middle");
      this.aCotS.set(X(TS_), YA(p.U0), X(TS_), YA(p.U0 + p.Sm), X(1.25 * TS_) + 14, YA(p.U0) - 12, `*S*_{m} = ${d1(p.Sm)} V`);
      this.aCotS.l.setAttribute("marker-start", "url(#moarwA)"); this.aCotS.l.setAttribute("marker-end", "url(#moarwA)");
      show(this.aCot, Av && !noir ? clamp(p.cotes, 0, 1) : 0);
      // le crochet de l'écran entier, puis la double flèche de T_s
      const cr = clamp(p.crochet, 0, 1), yb = SY0 + NY * DYD + 28;
      this.aCroL.setAttribute("d", `M${SX0} ${yb - 9} V${yb} H${SX0 + NX * DXD * cr} V${yb - 9}`); show(this.aCro, cr > 0.001 ? 1 : 0);
      setFx(this.aCroT, `${fr(NB_OSC * (p.Fp / FP), 0)} oscillations · ${fr(DUREE_ECRAN * MS, 1)} ms`); setT(this.aCroT, SX0 + (NX * DXD) / 2, yb + 28); show(this.aCroT, clamp((cr - 0.6) / 0.4, 0, 1));
      const ts = clamp(p.ts, 0, 1), yt = yb + 66;
      this.aTs.set(X(0), yt, X(0) + (X(TS_) - X(0)) * ts, yt, (X(0) + X(TS_)) / 2, yt - 12, `*T*_{s} = ${fr(TS_DIV, 0)} div = ${fr(TS_ * MS, 1)} ms`);
      show(this.aTs.g, ts > 0.001 ? 1 : 0); show(this.aTs.t, clamp((ts - 0.6) / 0.4, 0, 1));
      setFx(this.aCoinT, Av ? `${fr(SENS_A, 0)} V · ${d1(BASE_T * MS)} ms` : `${fr(SENS_B, 0)} V · ${d1(BASE_T * MS)} ms`);
      show(this.aCoin, AB || noir ? 0 : 1);
    } else if (jeu === "detect") {
      const tmax = NX * BASE_T, x0 = SX0, dx = DXD, y0 = 245, dy = 36, yc = y0 + (NY / 2) * dy;
      const X = (t) => x0 + (dx * t) / BASE_T, Y = (u) => yc - dy * u;
      if (this._kd !== "d") { this._kd = "d"; grille(this.dGr, x0, y0, NX, NY, dx, dy); }
      setT(this.dZ, x0 - 10, yc + 7);
      this.dUs.setAttribute("d", courbe((t) => uS(t), 0, tmax, X, Y, 1000));
      this.dEnv.setAttribute("d", courbe((t) => ampS(t), 0, tmax, X, Y, 300)); show(this.dEnv, p.denv);
      this.dVr.setAttribute("d", courbe((t) => Math.max(0, uS(t)), 0, tmax, X, Y, 1000)); this.dVr.style.strokeDashoffset = 1000 * (1 - clamp(p.diode, 0, 1));
      // u_C : un détecteur de crête, calculé pour ce R
      if (this._kuc !== p.R) {
        this._kuc = p.R; this._sim = simulerUc(p.R);
        // la moyenne de u_C sur un nombre entier de périodes T_s : ce que C₂ ôte (≈ A, un peu moins : la diode et R font descendre u_C sous la crête)
        const sm = this._sim, nT = Math.floor(sm.ts[sm.ts.length - 1] / TS_ + 1e-9) || 1; let somme = 0, cnt = 0;
        for (let i = 0; i < sm.ts.length - 1 && sm.ts[i] < nT * TS_ - 1e-12; i++) { somme += sm.uc[i]; cnt++; }
        this._moy = cnt ? somme / cnt : A_AM;
      }
      const sim = this._sim, A = this._moy, n = sim.ts.length;
      let dUc = "", dOut = "";
      for (let i = 0; i < n; i += 2) { const x = X(sim.ts[i]).toFixed(1); dUc += (i ? "L" : "M") + x + " " + Y(sim.uc[i]).toFixed(1); dOut += (i ? "L" : "M") + x + " " + Y(sim.uc[i] - A).toFixed(1); }
      this.dUc.setAttribute("d", dUc); this.dOut.setAttribute("d", dOut);
      this.dUc.style.strokeDashoffset = 1000 * (1 - clamp(p.uc, 0, 1)); this.dOut.style.strokeDashoffset = 1000 * (1 - clamp(p.sortie, 0, 1));
      const sor = clamp(p.sortie, 0, 1);
      show(this.dUs, 1 - 0.7 * clamp(p.diode + p.uc, 0, 1)); show(this.dVr, clamp(p.diode, 0, 1) * (1 - sor)); this.dUc.style.opacity = 1 - 0.7 * sor;
      show(this.dHp, clamp(p.hp, 0, 1)); show(this.dRup, p.rup); show(this.dCap, p.capa);
      setFx(this.dRupR, `*R* = ${fr(p.R / 1e3, p.R < 1000 ? 1 : p.R < 10000 ? 1 : 0)} kΩ`); setFx(this.dRupC, `*C* = ${fr(C_DET * 1e9, 0)} nF`);
      setFx(this.dLect, `*τ* = *RC* = ${fr(tauDe(p.R) * MS, tauDe(p.R) < 1e-3 ? 2 : 1)} ms`); show(this.dLect, p.lect);
      a = p.tit || "Retrouver le message";
    } else if (jeu === "spectre") {
      this.renderSpectre(p);
      a = p.tit || "Le spectre";
    } else if (jeu === "domaines") {
      const lx = (f) => 100 + ((Math.log10(f) - 2) / 14) * 800, yA = 440;
      if (this._km !== "m") {
        this._km = "m"; const ax = this.mAx; ax.textContent = "";
        line(ax, "k-dim", 2.5, { x1: 100, y1: yA, x2: 912, y2: yA });
        for (let e = 2; e <= 16; e += 2) { line(ax, "k-dim", 2.5, { x1: lx(10 ** e), y1: yA, x2: lx(10 ** e), y2: yA + 9 }); lab(ax, lx(10 ** e), yA + 40, `10^{${e}}`, "t-sous s-c", "middle", 22); }
        lab(ax, 900, yA + 84, "fréquence (Hz)", "rl-l s-c", "end", 26);
      }
      setL(this.mRadL, lx(F_CADRAN), yA, lx(F_CADRAN), yA - 70); setC(this.mRadD, lx(F_CADRAN), yA); setT(this.mRadT, lx(F_CADRAN), yA - 86); show(this.mRad, 1);
      const vx0 = lx(NU_MIN), vx1 = lx(NU_MAX);
      setR(this.mVisR, vx0, yA - 56, Math.max(vx1 - vx0, 8), 56 * clamp(p.vis, 0, 1)); this.mVisR.setAttribute("y", (yA - 56 * clamp(p.vis, 0, 1)).toFixed(1)); setT(this.mVisT, (vx0 + vx1) / 2 - 20, yA - 86); show(this.mVisT, clamp(p.vis * 2 - 1, 0, 1)); show(this.mVis, p.vis > 0.001 ? 1 : 0);
      a = p.tit || "Les ondes électromagnétiques";
    } else if (jeu === "bac23n") {
      const x0 = 150, dx = 58, y0 = 120, dy = 40, yc = y0 + 4 * dy, X = (ms) => x0 + dx * ms, Y = (v) => yc - (dy * v) / S23.divV;
      if (this._kb !== "b") { this._kb = "b"; grille(this.bGr, x0, y0, S23.nx, S23.ny, dx, dy); lab(this.bGr, x0 - 10, yc + 8, "0", "rl-l s-c", "end", 26); }
      this.bU.setAttribute("d", courbe((ms) => S23.uMsg(ms * 1e-3) * Math.cos((2 * Math.PI * ms * 1e-3) / S23.Tp), 0, S23.nx, X, Y, 1400));
      const px = X(7), py = yc - 2 * dy;
      setL(this.bLv, px, py, px, py - dy + 4); setL(this.bLh, px, py, px + dx - 4, py);
      setT(this.bLvT, px - 12, py - dy / 2 + 8); setT(this.bLhT, px + 22, py - 12); this.bLhT.setAttribute("text-anchor", "start");
      setR(this.bEt, px - 52, py - dy - 22, 52 + dx + 26, dy + 70); show(this.bEt, p.etal);
      const yT = yc + 3.55 * dy;
      this.bTs.set(X(0), yT, X(5), yT, X(2.5), yT - 12, "*T*_{s}"); show(this.bTs.g, clamp(p.rep, 0, 1));
      const yP = yc - 1.9 * dy;
      this.bTp.set(X(2), yP, X(3), yP, X(2.5), yP - 12, `${fr(S23.nOscDiv, 0)} oscillations`); show(this.bTp.g, clamp(p.rep - 1, 0, 1));
      setL(this.bExtL[0], X(0), Y(S23.Umax), X(S23.nx), Y(S23.Umax)); setL(this.bExtL[1], X(0), Y(S23.Umin), X(S23.nx), Y(S23.Umin));
      setFx(this.bExtT[0], `${fr(S23.Umax, 0)} V`); setT(this.bExtT[0], x0 - 10, Y(S23.Umax) + 8); setFx(this.bExtT[1], `${fr(S23.Umin, 0)} V`); setT(this.bExtT[1], x0 - 10, Y(S23.Umin) + 8);
      show(this.bExt, p.bext);
      // le spectre en encart : trois raies à f_p − f_s, f_p, f_p + f_s (kHz), hauteurs A·m/2, A, A·m/2 (V)
      const fa = (f) => 500 + (f - S23.fp / 1e3) * 500, ya = 650, hy = (v) => 36 * v;
      if (this._kbr !== "r") { this._kbr = "r"; const ax = this.bRa; ax.textContent = ""; line(ax, "k-dim", 2.5, { x1: 250, y1: ya, x2: 760, y2: ya }); }
      const fr3 = [[S23.fp - S23.fs, S23.lat], [S23.fp, S23.A], [S23.fp + S23.fs, S23.lat]];
      this.bRr.forEach((r, j) => { const [f, v] = fr3[j], x = fa(f / 1e3), h = hy(v) * clamp(p.braies, 0, 1);
        setL(r.l, x, ya, x, ya - h); setFx(r.t, fr(f / 1e3, 1)); setT(r.t, x, ya + 34); setFx(r.v, `${fr(v, 0)} V`); setT(r.v, x, ya - h - 12); show(r.v, clamp(p.braies * 2 - 1, 0, 1)); });
      setT(this.bRt, 760, ya + 34); show(this.bR, p.braies > 0.001 ? 1 : 0);
      a = p.tit || "Sujet 2023, session normale"; b = p.sub || "figure 5";
    }
    this.ti.set(a, b);
  },

  renderSpectre(p) {
    const mode = p.mode, ax = this.pAx, AX0 = 100, AXW = 800, yA = 560;
    // l'axe : selon le mode
    const cfg = mode === "voix" ? { f0: 0, f1: 10e3, pas: 1e3, fmt: (f) => fr(f / 1e3, 0), unit: "f (kHz)" }
      : mode === "am" ? { f0: 6e3, f1: 10e3, pas: 1e3, fmt: (f) => fr(f / 1e3, 0), unit: "f (kHz)" }
      : mode === "bandes" ? { f0: 530e3, f1: 560e3, pas: 5e3, fmt: (f) => fr(f / 1e3, 0), unit: "f (kHz)" }
      : { f0: 0, f1: 1100e3, pas: 200e3, fmt: (f) => fr(f / 1e3, 0), unit: "f (kHz)" };
    const X = (f) => AX0 + (AXW * (f - cfg.f0)) / (cfg.f1 - cfg.f0);
    const key = mode;
    if (this._ks !== key) {
      this._ks = key; ax.textContent = "";
      line(ax, "k-dim", 2.5, { x1: AX0, y1: yA, x2: AX0 + AXW + 14, y2: yA });
      for (let f = cfg.f0; f <= cfg.f1 + 1e-6; f += cfg.pas) { line(ax, "k-dim", 2.5, { x1: X(f), y1: yA, x2: X(f), y2: yA + 8 }); lab(ax, X(f), yA + 38, cfg.fmt(f), "t-sous s-c", "middle", 22); }
      setFx(this.pAxT, cfg.unit); setT(this.pAxT, AX0 + AXW + 14, yA + 80);
      this.pCoin.textContent = "";
      if (mode === "stations" || mode === "accord") {
        // l'antenne reliée à une bobine et un condensateur en parallèle
        const C = this.pCoin, fil = (x1, y1, x2, y2) => line(C, "k-ink", 4, { x1, y1, x2, y2 });
        fil(760, 120, 760, 150); fil(740, 120, 760, 120); fil(740, 106, 760, 120); fil(780, 106, 760, 120); // mât et V
        fil(760, 150, 900, 150); fil(800, 150, 800, 168);
        let d = "M800 168"; for (let i = 0; i < 4; i++) d += ` a 8 8 0 0 1 0 16`; E("path", { d, class: "nofill k-ink", "stroke-width": 4 }, C); fil(800, 200, 800, 226);
        fil(870, 150, 870, 182); fil(850, 182, 890, 182); fil(850, 198, 890, 198); fil(870, 198, 870, 226); fil(800, 226, 870, 226);
        lab(C, 826, 190, "L", "rl-l s-ink", "start", 26); lab(C, 902, 196, "C", "rl-l s-ink", "start", 26);
      }
    }
    const raie = (r, f, h, hmax, nom, val) => { const x = X(f); setL(r.l, x, yA, x, yA - h); setFx(r.t, nom); setT(r.t, x, yA - h - 12); setFx(r.v, val || ""); };
    show(this.pCoin, (mode === "stations" || mode === "accord") && p.coin ? 1 : 0);
    show(this.pB, mode === "voix" || mode === "bandes" ? 1 : 0);
    this.pR.forEach((r) => show(r.l, 0)); this.pR.forEach((r) => { show(r.t, 0); show(r.v, 0); });
    this.pBr.forEach((r) => show(r, 0)); this.pBe.forEach((r) => show(r, 0)); show(this.pOv, 0); show(this.pBj, 0); this.pBt.forEach((t) => show(t, 0));
    if (mode === "am") {
      const k = clamp(p.raies, 0, 1), hu = 120;                          // 120 px par volt
      const lst = [[p.Fa - p.fa, RAIE_LAT, "*F*_{p} − *f*_{s}"], [p.Fa, A_AM, "*F*_{p}"], [p.Fa + p.fa, RAIE_LAT, "*F*_{p} + *f*_{s}"]];
      this.pR.forEach((r, j) => { const [f, v, nom] = lst[j]; raie(r, f, hu * v * k, hu, nom); show(r.l, k > 0.001 ? 1 : 0); show(r.t, clamp(p.noms, 0, 1) * (k > 0.99 ? 1 : 0)); });
    } else if (mode === "stations" || mode === "accord") {
      const k = clamp(p.raies, 0, 1), hu = 150, bo = clamp(p.bouchon, 0, 1);
      this.pR.forEach((r, j) => { const st = STATIONS[j], f = bo * (st.F === N0_BOUCHON ? 0 : 1 - RESTE_BOUCHON) ; const h = hu * st.h * k * (1 - f); raie(r, st.F, h, hu, `${fr(st.F / 1e3, 0)} kHz`); show(r.l, 1); show(r.t, 1); });
    } else if (mode === "voix") {
      const x0 = X(0.3e3), x1 = X(3.4e3), yr = [350, 450], hb = 58, br = clamp(p.bande, 0, 1);
      for (let j = 0; j < 2; j++) {
        setR(this.pBr[j], x0, yr[j] - hb / 2, (x1 - x0) * br, hb); setR(this.pBe[j], x0, yr[j] - hb / 2, (x1 - x0) * br, hb); show(this.pBr[j], 1); show(this.pBe[j], br > 0.001 ? 1 : 0);
        setFx(this.pBt[j], `station ${j + 1}`); setT(this.pBt[j], X(4.4e3), yr[j] + 9); show(this.pBt[j], 1);
      }
      setR(this.pOv, x0 - 6, yr[0] - hb / 2 - 8, x1 - x0 + 12, yr[1] - yr[0] + hb + 16); show(this.pOv, clamp(p.lien, 0, 1));
    } else if (mode === "bandes") {
      const hu = 150, k = clamp(p.raies, 0, 1), br = clamp(p.bande, 0, 1), fs = FS_MAX_STATIONS;
      [F1_STATION, F2_STATION].forEach((f, j) => { raie(this.pR[j], f, hu * k, hu, `${fr(f / 1e3, 0)} kHz`); show(this.pR[j].l, 1); show(this.pR[j].t, 1); });
      [[F1_STATION - fs, F1_STATION + fs], [F2_STATION - fs, F2_STATION + fs]].forEach(([a0, a1], j) => { const yb = yA - 52 - j * 0; setR(this.pBr[j], X(a0), yb, (X(a1) - X(a0)) * br, 52); setR(this.pBe[j], X(a0), yb, (X(a1) - X(a0)) * br, 52); show(this.pBr[j], 1); show(this.pBe[j], br > 0.001 ? 1 : 0); });
      setL(this.pBjL, X(F_JOINT), yA - 140, X(F_JOINT), yA); setFx(this.pBjT, `${fr(F_JOINT / 1e3, 1)} kHz`); setT(this.pBjT, X(F_JOINT), yA - 156); show(this.pBj, clamp(p.lien, 0, 1));
    }
  },
});
}
