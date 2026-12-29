/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les ondes mécaniques progressives périodiques », première partie : la scène `corde`, étendue depuis la
 * leçon précédente (aucune scène d'un type nouveau). Trois jeux : `corde` (ici), `cuve` et `ultrasons`
 * (`ondes-periodiques-scenes-b.js`). Géométrie et gestes de la corde repris de la leçon précédente et recalculés dans
 * `ondes-periodiques-outils.js` (copiés, jamais importés d'une autre leçon).
 *
 * Paramètres communs : jeu, tit, sub (le titre et le sous-titre de l'étape), lect (un texte de lecture, en haut à droite).
 * Repère de dessin 1000 × 650.
 *   jeu 'corde'  la corde, la main S, une règle graduée ; dessous, un film
 *        geste     sinus, train (la bosse de 0,20 s répétée), bosse (une seule), irreg (trois bosses) ; T : la période (s) ;
 *                  v : la célérité (m·s⁻¹) ; Lc : la longueur de la corde dessinée (m)
 *        t         l'instant de la corde (la course) ; str 0/1 : la corde est dessinée (sinon, le film seul) ; dy : un décalage vers le bas, en unités
 *        cretes    0/1 : les crêtes marquées ; lam 0/1 : la cote entre deux crêtes voisines ; lamNom 0/1 : « λ = » devant
 *        tp, cp    l'instant où une crête est peinte (accent), et 0/1 : elle est peinte ; suivi 0 → 1 : la flèche qu'elle parcourt ;
 *        vt        0/1 : l'étiquette « λ = v·T » sur la flèche
 *        b2        0/1 : une seconde corde dessous, de période T2, à l'instant t2 (cretes2, lam2, cp2, tp2, suivi2, lamNom2)
 *        ral       0/1 : « temps ralenti » est écrit sous le titre (0 : une photo figée, rien ne bouge)
 *        regle     le pas de la règle graduée, en m (0 : pas de règle) ; msFilm 0/1 : le film est gradué en ms au lieu de s
 *        rub       les rubans : [{ x, l }] ; trace 0 → 1 : la trace verticale de chaque ruban ; chrono 0/1 : l'instant où il démarre
 *        film      l'abscisse du point filmé ; fv 0/1 : le film est affiché ; ym 0/1 : y_M(t) ; fm : le film de M tracé jusqu'à cet instant
 *        tfl       0/1 : les doubles flèches « T » ; dec 0/1 : la double flèche « τ = … T » ; deb 0/1 : « T » de début à début
 *        ne, flou  la fréquence des éclairs (0 : aucun) ; 0/1 : la corde floue (plusieurs instants superposés)
 *        ph        0/1 : deux rubans liés A et B, avec leur cache (masque B tant que ph vaut 1 et cache 1)
 *   jeu 'cuve', jeu 'ultrasons' : voir `ondes-periodiques-scenes-b.js`.
 * Couleurs : des classes seulement. L'accent est réservé à ce que l'étape cherche.
 */
import {
  fr, V, LONG, EXAG, RALENTI, H, T1, T2, DUREE_BOSSE, ysGeste, yCorde, debut, front, cretes, ymaxJusque, NF,
} from "./ondes-periodiques-outils";
import { DEFB, buildCuve, renderCuve, buildUs, renderUs } from "./ondes-periodiques-scenes-b";

export const DEF = {
  jeu: "corde", tit: "", sub: "", lect: "",
  geste: "sinus", T: T1, v: V, Lc: LONG, t: 0, str: 1, dy: 0,
  cretes: 0, lam: 0, lamNom: 0, tp: 0, cp: 0, suivi: 0, vt: 0,
  b2: 0, T2, t2: 0, cretes2: 0, lam2: 0, lamNom2: 0, tp2: 0, cp2: 0, suivi2: 0,
  ral: 1, regle: 0, msFilm: 0, rub: [], trace: 0, chrono: 0, film: 0, fv: 0, ym: 0, fm: 0, tfl: 0, dec: 0, deb: 0, ne: 0, flou: 0, cache: 0,
  ...DEFB,
};

export function scenesA(ctx, O) {
const { E, clamp, show, scene } = ctx;
const { setFx, titre, lab, line, setL, setT, pathD, dbl } = O;

const XS = 110, WPX = 760;                               // la main, la largeur de la corde dessinée
const XF0 = 120, PXS = 520, KF = 2200, TMAXF = 1.5;      // le film : t en s, y en m
const TF = (t) => XF0 + t * PXS;
const NCR = 14;                                          // crêtes marquées au plus par corde

const mkArrow = (parent, cls = "k-ink", w = 4.5) => line(parent, 0, 0, 0, 0, cls, w, { "marker-end": cls === "k-a" ? "url(#oparwA)" : "url(#oparw)" });

scene("corde", {
  p: { ...DEF },
  build(g) {
    this.ti = titre(g, "", "");

    /* ----- la corde ----- */
    const C = (this.gC = E("g", {}, g));
    this.note = lab(C, 40, 126, "", "op-s s-c", "start", 22);
    this.lect = lab(C, 960, 126, "", "op-l s-ink", "end", 26);
    this.reg = E("g", {}, C);
    this.regL = line(this.reg, XS, 0, XS + WPX, 0, "k-dim", 2.5);
    this.regT = []; for (let k = 0; k < 22; k++) this.regT.push({ t: line(this.reg, 0, 0, 0, 0, "k-dim", 2.5), l: lab(this.reg, 0, 0, "", "t-sous s-c", "middle", 22) });
    this.regU = lab(this.reg, 0, 0, "m", "t-sous s-c", "start", 22);
    this.bd = [0, 1].map((i) => {
      const gr = E("g", {}, C);
      const b = { gr };
      b.ghosts = []; for (let k = 0; k < 8; k++) b.ghosts.push(E("path", { class: "k-dim nofill", "stroke-width": 3.5, "stroke-linejoin": "round" }, gr));
      b.cp = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round", "stroke-linecap": "round" }, gr);
      b.dots = []; for (let k = 0; k < NCR; k++) b.dots.push(E("circle", { r: 8.5, class: "s-ink" }, gr));
      b.cote = dbl(gr, "", "k-ink");
      b.pt = E("circle", { r: 14, class: "s-a" }, gr);
      b.ptr = E("circle", { r: 20, class: "k-a nofill", "stroke-width": 3 }, gr);
      b.arr = dbl(gr, "", "k-a", "bas");
      b.vt = lab(gr, 0, 0, "", "op-g s-a", "middle", 30);
      return b;
    });
    this.main = E("circle", { r: 13, class: "s-ink" }, C);
    this.mainL = lab(C, XS - 30, 0, "S", "op-g s-ink", "end", 30);
    this.flash = E("path", { class: "s-a" }, C);
    this.rub = [0, 1].map(() => {
      const r = E("g", {}, C);
      return { g: r, tr: line(r, 0, 0, 0, 0, "k-dim", 4, { "stroke-dasharray": "4 7" }), sq: E("rect", { width: 20, height: 20, class: "s-ink" }, r), l: lab(r, 0, 0, "", "op-g s-ink", "middle", 30), ch: lab(r, 0, 0, "", "op-l s-ink", "middle", 26) };
    });
    this.cache = E("rect", { class: "s-bg" }, C);
    this.cacheL = lab(C, 0, 0, "B", "op-g s-ink", "middle", 30);

    /* ----- le film ----- */
    const F = (this.F = E("g", {}, C));
    this.fAx = line(F, XF0, 0, TF(TMAXF) + 10, 0, "k-dim", 2.5);
    this.fAy = line(F, XF0, 0, XF0, 0, "k-dim", 2.5);
    this.fTk = []; for (let k = 0; k <= 15; k++) this.fTk.push({ t: line(F, 0, 0, 0, 0, "k-dim", 2.5), l: k % 2 === 0 ? lab(F, 0, 0, k === 0 ? "0" : fr(k / 10, 1), "t-sous s-c", "middle", 22) : null });
    this.fTu = lab(F, TF(TMAXF) + 14, 0, "*t* (s)", "op-s s-c", "start", 22);
    this.fYu = lab(F, XF0 + 12, 0, "*y* (cm)", "op-s s-c", "start", 22);
    this.fY3 = [line(F, XF0 - 8, 0, XF0, 0, "k-dim", 2.5), lab(F, XF0 - 14, 0, "", "t-sous s-c", "end", 22), line(F, XF0 - 8, 0, XF0, 0, "k-dim", 2.5), lab(F, XF0 - 14, 0, "", "t-sous s-c", "end", 22)];
    this.fYs = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, F);
    this.fYm = E("path", { class: "k-a nofill", "stroke-width": 6, "stroke-linejoin": "round" }, F);
    this.fYsL = lab(F, 0, 0, "*y*_{S}", "op-g s-ink", "start", 30);
    this.fYmL = lab(F, 0, 0, "*y*_{M}", "op-g s-a", "start", 30);
    this.tS = dbl(F, "*T*", "k-ink"); this.tM = dbl(F, "*T*", "k-a");
    this.tSg = [line(F, 0, 0, 0, 0, "k-dim", 2.5, { "stroke-dasharray": "3 8" }), line(F, 0, 0, 0, 0, "k-dim", 2.5, { "stroke-dasharray": "3 8" })];
    this.tMg = [line(F, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" }), line(F, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" })];
    this.dbD = dbl(F, "", "k-a", "bas");
    this.dbG = [line(F, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" }), line(F, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" })];
    this.dbT = dbl(F, "", "k-a");
    this.dbTg = [line(F, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" }), line(F, 0, 0, 0, 0, "k-a", 2.5, { "stroke-dasharray": "3 8" })];

    /* ----- la cuve et les ultrasons ----- */
    this.setFx = setFx; this.gCu = E("g", {}, g); buildCuve(ctx, O, this.gCu, this);
    this.gUs = E("g", {}, g); buildUs(ctx, O, this.gUs, this);
  },
  render() {
    const p = this.p, jeu = p.jeu;
    this.ti.set(p.tit, p.sub);
    show(this.gC, jeu === "corde" ? 1 : 0); show(this.gCu, jeu === "cuve" ? 1 : 0); show(this.gUs, jeu === "ultrasons" ? 1 : 0);
    if (jeu === "corde") this.renderCorde(p);
    else if (jeu === "cuve") renderCuve(this, p);
    else if (jeu === "ultrasons") renderUs(this, p);
  },

  /* ---------- le jeu `corde` ---------- */
  renderCorde(p) {
    const L = p.Lc, pxm = WPX / L, X = (m) => XS + m * pxm, KY = pxm * EXAG, v = p.v;
    const deux = p.b2 > 0.5, avecFilm = p.fv > 0.5, corde = p.str > 0.5;
    const dy = p.dy || 0, YT = [214 + dy, 430 + dy], YR = YT[0] + 78, YCOTE = YT[0] + 168;
    const filmY = corde ? 480 : 400;
    setFx(this.note, corde ? `échelle verticale dilatée ${EXAG} fois${p.ral > 0.5 ? ` · temps ralenti ${RALENTI} fois` : ""}` : "");   // « temps ralenti » : seulement quand quelque chose bouge
    setFx(this.lect, p.lect || "");

    /* la règle graduée */
    const pas = p.regle;
    show(this.reg, pas > 0 && corde ? 1 : 0);
    if (pas > 0) {
      setL(this.regL, XS, YR, X(L), YR);
      let k = 0;
      for (let m = 0; m <= L + 1e-9 && k < this.regT.length; m += pas, k++) {
        const r = this.regT[k]; setL(r.t, X(m), YR, X(m), YR + 9); show(r.t, 1);
        setT(r.l, X(m), YR + 34); setFx(r.l, m === 0 ? "0" : fr(m, pas < 1 ? 2 : 0)); show(r.l, 1);
      }
      for (; k < this.regT.length; k++) { show(this.regT[k].t, 0); show(this.regT[k].l, 0); }
      setT(this.regU, X(L) + 36, YR + 34);
    }

    /* les deux cordes (la seconde : b2) */
    [[0, p.T, p.t, p.cretes, p.lam, p.lamNom, p.tp, p.cp, p.suivi, p.geste], [1, p.T2, p.t2, p.cretes2, p.lam2, p.lamNom2, p.tp2, p.cp2, p.suivi2, "sinus"]].forEach(([i, T, t, cr, lam, lamNom, tp, cpOn, suivi, geste]) => {
      const b = this.bd[i], yT = YT[i];
      const on = corde && (i === 0 || deux);
      show(b.gr, on ? 1 : 0);
      if (!on) return;
      const yOf = (x, tt) => yT - yCorde(x, tt, geste, T, v) * KY;
      const flou = p.flou > 0.5, fe = p.ne > 0;
      /* éclairs : la corde est celle du dernier éclair, tant qu'ils durent */
      const tAff = fe ? Math.floor(t * p.ne + 1e-9) / p.ne : t;
      const pts = []; for (let k = 0; k <= 240; k++) { const x = (L * k) / 240; pts.push([X(x), yOf(x, tAff)]); }
      b.cp.setAttribute("d", pathD(pts));
      b.ghosts.forEach((gh, k) => {
        if (!(flou && i === 0)) { show(gh, 0); return; }
        const tt = t - ((k + 1) * T) / 8, q = []; for (let j = 0; j <= 240; j++) { const x = (L * j) / 240; q.push([X(x), yOf(x, tt)]); }
        gh.setAttribute("d", pathD(q)); show(gh, 0.55);
      });
      show(b.cp, flou && i === 0 ? 0.7 : 1);
      /* les crêtes marquées, la cote entre deux crêtes voisines */
      const cs = geste === "sinus" ? cretes(tAff, T, v, L) : [];
      b.dots.forEach((d, k) => { if (cr > 0.5 && cs[k] != null) { d.setAttribute("cx", X(cs[k]).toFixed(1)); d.setAttribute("cy", (yT - H * KY).toFixed(1)); show(d, 1); } else show(d, 0); });
      if (lam > 0.5 && cs.length >= 2 && !(avecFilm && i === 0)) {   // le film occupe la place de la cote : la cote de λ s'efface quand il paraît
        const yy = i === 0 ? (deux ? yT + 104 : YCOTE) : yT + 104, dl = cs[1] - cs[0];
        b.cote.set(X(cs[0]), X(cs[1]), yy, `${lamNom > 0.5 ? "λ = " : ""}${fr(dl, dl < 0.95 ? 2 : 1)} m`);
        show(b.cote.g, 1);
      } else show(b.cote.g, 0);
      /* la crête peinte : elle suit l'onde depuis l'instant tp */
      const x0 = cretes(tp, T, v, L)[0];
      const xp = x0 != null ? x0 + v * (t - tp) : null;
      const vis = cpOn > 0.5 && xp != null && t >= tp - 1e-9 && xp <= L + 1e-9;
      b.pt.setAttribute("cx", vis ? X(xp).toFixed(1) : 0); b.pt.setAttribute("cy", (yT - H * KY).toFixed(1)); show(b.pt, vis ? 1 : 0);
      b.ptr.setAttribute("cx", vis ? X(xp).toFixed(1) : 0); b.ptr.setAttribute("cy", (yT - H * KY).toFixed(1)); show(b.ptr, vis ? 1 : 0);
      /* la flèche « d m en T s » de la crête peinte */
      if (suivi > 0.01 && x0 != null && xp != null && xp > x0 + 1e-6) {
        const yy = i === 0 && !deux ? YCOTE + 58 : yT + (i === 0 ? 84 : 104), fini = Math.abs(t - tp) >= 0 && suivi > 0.99;
        b.arr.set(X(x0), X(xp), yy, fini ? `${fr(xp - x0, 1)} m en ${fr(t - tp, 2)} s` : "");
        show(b.arr.g, suivi);
        setT(b.vt, (X(x0) + X(xp)) / 2, yy - 20); setFx(b.vt, p.vt > 0.5 && i === 0 ? "λ = *v*·*T*" : ""); show(b.vt, p.vt > 0.5 && i === 0 ? 1 : 0);
      } else { show(b.arr.g, 0); show(b.vt, 0); }
    });
    const yS = YT[0] - ysGeste(p.geste, (p.ne > 0 ? Math.floor(p.t * p.ne + 1e-9) / p.ne : p.t), p.T) * KY;
    this.main.setAttribute("cx", XS); this.main.setAttribute("cy", yS.toFixed(1)); setT(this.mainL, XS - 28, yS + 10);
    show(this.main, corde ? 1 : 0); show(this.mainL, corde ? 1 : 0);
    /* l'éclair : une étoile en haut à droite, vive au moment de l'éclair */
    if (p.ne > 0) {
      const ph = (p.t * p.ne) % 1, vive = ph < 0.18 ? 1 - ph / 0.18 : 0, cx = 925, cy = 215, a = [];
      for (let k = 0; k < 16; k++) { const an = (k * Math.PI) / 8, rr = k % 2 ? 12 : 30; a.push([cx + Math.cos(an) * rr, cy + Math.sin(an) * rr]); }
      this.flash.setAttribute("d", pathD(a) + "Z"); show(this.flash, vive);
    } else show(this.flash, 0);

    /* les rubans */
    this.rub.forEach((r, i) => {
      const d = p.rub[i];
      show(r.g, d && corde ? 1 : 0);
      if (!d || !corde) return;
      const x = X(d.x), y = YT[0] - yCorde(d.x, p.t, p.geste, p.T, v) * KY;
      r.sq.setAttribute("x", (x - 10).toFixed(1)); r.sq.setAttribute("y", (y - 10).toFixed(1));
      let mn = 0, mx = 0; for (let k = 0; k <= 80; k++) { const yy = yCorde(d.x, (p.t * k) / 80, p.geste, p.T, v); mn = Math.min(mn, yy); mx = Math.max(mx, yy); }
      setL(r.tr, x, YT[0] - mx * KY, x, YT[0] - mn * KY); show(r.tr, p.trace);
      setT(r.l, x, y - 24); setFx(r.l, d.l || "");
      const st = p.t >= debut(d.x, v) - 1e-9;
      show(r.ch, p.chrono && st ? 1 : 0); setT(r.ch, x, YT[0] + 70); setFx(r.ch, `${d.l || "M"} : ${fr(debut(d.x, v), 2)} s`);
    });
    /* le cache posé sur B (phase-pari) */
    if (p.cache > 0.5 && p.rub[1]) { const x = X(p.rub[1].x); this.cache.setAttribute("x", (x - 34).toFixed(1)); this.cache.setAttribute("y", (YT[0] - 90).toFixed(1)); this.cache.setAttribute("width", 68); this.cache.setAttribute("height", 180); show(this.cache, 1); setT(this.cacheL, x, YT[0] - 100); show(this.cacheL, 1); }
    else { show(this.cache, 0); show(this.cacheL, 0); }

    /* le film : y_S(t), y_M(t), les doubles flèches */
    const YF = filmY, ysf = (t) => ysGeste(p.geste, t, p.T);
    show(this.F, avecFilm ? 1 : 0);
    if (avecFilm) {
      setL(this.fAx, XF0, YF, TF(TMAXF) + 10, YF); setL(this.fAy, XF0, YF + H * KF + 14, XF0, YF - H * KF - 24);
      const ms = p.msFilm > 0.5;   // film gradué en millisecondes (étape `frequence`)
      this.fTk.forEach((k, j) => { const x = TF(j / 10); setL(k.t, x, YF, x, YF + (j % 2 ? 6 : 10)); if (k.l) { setT(k.l, x, YF + H * KF + 38); setFx(k.l, j === 0 ? "0" : ms ? String(j * 100) : fr(j / 10, 1)); } });
      setFx(this.fTu, ms ? "*t* (ms)" : "*t* (s)"); setT(this.fTu, TF(TMAXF) + 14, YF + H * KF + 38); setT(this.fYu, XF0 - 14, YF - H * KF - 30); this.fYu.setAttribute("text-anchor", "end");
      setL(this.fY3[0], XF0 - 8, YF - H * KF, XF0, YF - H * KF); setT(this.fY3[1], XF0 - 14, YF - H * KF + 8); setFx(this.fY3[1], fr(H * 100, 0));
      setL(this.fY3[2], XF0 - 8, YF + H * KF, XF0, YF + H * KF); setT(this.fY3[3], XF0 - 14, YF + H * KF + 8); setFx(this.fY3[3], "−" + fr(H * 100, 0));
      const sg = ["train", "bosse", "irreg"].includes(p.geste); for (const k of [2, 3]) show(this.fY3[k], sg ? 0 : 1);
      const a = []; for (let k = 0; k <= 300; k++) { const t = k * 0.005; a.push([TF(t), YF - ysf(t) * KF]); }
      this.fYs.setAttribute("d", pathD(a));
      setT(this.fYsL, TF(TMAXF) + 14, YF - 22); show(this.fYsL, p.geste === "sinus" || p.geste === "bosse" ? 1 : 0);
      const xm = p.film || 0, fm = Math.min(p.fm || 0, TMAXF);
      if (p.ym && xm && fm > 0) {
        const b = []; for (let k = 0; k <= 300; k++) { const t = k * 0.005; if (t > fm + 1e-9) break; b.push([TF(t), YF - yCorde(xm, t, p.geste, p.T, v) * KF]); }
        this.fYm.setAttribute("d", b.length > 1 ? pathD(b) : "");
      }
      show(this.fYm, p.ym && xm && p.fm > 0 ? 1 : 0);
      setT(this.fYmL, TF(TMAXF) + 14, YF + 36); show(this.fYmL, p.ym && xm && p.fm > 0 ? 1 : 0);
      /* « T » de maximum à maximum, sous les deux courbes : S (encre) puis M (accent) */
      const T = p.T, xmax = YF - H * KF, rowS = xmax - 34, rowM = xmax - 16;
      const t0 = T / 4;
      setL(this.tSg[0], TF(t0), xmax - 4, TF(t0), rowS); setL(this.tSg[1], TF(t0 + T), xmax - 4, TF(t0 + T), rowS);
      this.tS.set(TF(t0), TF(t0 + T), rowS, null); setT(this.tS.t, TF(t0) - 16, rowS + 9); this.tS.t.setAttribute("text-anchor", "end");
      const tM = (xm ? xm / v : 0) + T / 4;
      setL(this.tMg[0], TF(tM), xmax - 4, TF(tM), rowM); setL(this.tMg[1], TF(tM + T), xmax - 4, TF(tM + T), rowM);
      this.tM.set(TF(tM), TF(tM + T), rowM, null); setT(this.tM.t, TF(tM + T) + 16, rowM + 9); this.tM.t.setAttribute("text-anchor", "start");
      const sh = p.tfl > 0.5 && p.geste === "sinus";
      show(this.tS.g, sh ? 1 : 0); show(this.tSg[0], sh ? 1 : 0); show(this.tSg[1], sh ? 1 : 0);
      const shM = sh && p.ym && xm && fm >= tM + T - 1e-9;
      show(this.tM.g, shM ? 1 : 0); show(this.tMg[0], shM ? 1 : 0); show(this.tMg[1], shM ? 1 : 0);
      /* « τ = 1,5 T » : du début de y_S au début de y_M */
      const ty = YF + H * KF + 62, tau = xm ? xm / v : 0;
      setL(this.dbG[0], TF(0), YF, TF(0), ty); setL(this.dbG[1], TF(tau), YF, TF(tau), ty);
      this.dbD.set(TF(0), TF(tau), ty, `τ = ${fr(tau / T, 1)} *T*`);
      const shD = p.dec > 0.5 && xm;
      show(this.dbD.g, shD ? 1 : 0); show(this.dbG[0], shD ? 1 : 0); show(this.dbG[1], shD ? 1 : 0);
      /* « 0,50 s » de début à début (la main qui répète sa bosse) */
      const yb = YF - H * KF - 34, per = p.T;
      setL(this.dbTg[0], TF(0), YF, TF(0), yb); setL(this.dbTg[1], TF(per), YF, TF(per), yb);
      this.dbT.set(TF(0), TF(per), yb, `${fr(per, 2)} s`);
      show(this.dbT.g, p.deb > 0.5 ? 1 : 0); show(this.dbTg[0], p.deb > 0.5 ? 1 : 0); show(this.dbTg[1], p.deb > 0.5 ? 1 : 0);
    }
  },
});
}
