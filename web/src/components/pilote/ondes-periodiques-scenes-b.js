/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les ondes mécaniques progressives périodiques », deuxième partie : les jeux `cuve` (la cuve à ondes vue de
 * dessus, la paroi percée) et `ultrasons` (le banc du TP) de la scène `corde`. Le dessin de la cuve n'est pas une
 * simulation : des crêtes droites espacées de λ avant la paroi ; derrière, un front plan de la largeur de l'ouverture,
 * prolongé par des arcs de cercle centrés sur les bords de l'ouverture, dont l'ouverture angulaire et l'intensité de
 * trait suivent l'enveloppe d'une fente (|sinc|, calculée par `enveloppe`, jamais affichée). Les bords absorbent.
 *
 * jeu 'cuve'   cm : 'mesure' (source ponctuelle, crêtes circulaires, cote), 'paroi' (règle vibrante, paroi percée),
 *              'bandes' (deux bandes de cuve, deux réglages), 'bac' (la figure de 2020 N)
 *        P        pixels par centimètre (la figure entière est à la même échelle)
 *        lamF, ncr, cote, cnt, echelle     (mesure) λ sur la figure (cm), nombre de crêtes, la cote, les intervalles comptés (0 → 1), le texte d'échelle
 *        lamC, aC, tc       (paroi) la longueur d'onde (cm), l'ouverture (cm), la course, en périodes (0 : champ plat)
 *        ref, avant, lg, ld (paroi) λ de l'ancien réglage (0 : aucune image), 0/1 : son image figée à gauche, les lectures sous chaque image
 *        crochet, rl        0/1 : le crochet de a, la règle de λ ; regs 0/1 : deux règles graduées de part et d'autre de la paroi (tcf : la course finale, sur laquelle la règle de gauche s'aligne) ; mes 0/1 : ce qu'on y lit
 *        b1, b2, lam1C, lam2C   (bandes) les deux étiquettes, les deux longueurs d'onde (cm)
 *        rep      (bac) 0 → 1 : les intervalles sous la cote
 * jeu 'ultrasons'   place : 0 → 1 R se pose ; bal : 0 → 1 R balaie l'arc, le profil se trace
 */
import { fr, enveloppe, US, DOC, S20 } from "./ondes-periodiques-outils";

export const DEFB = {
  cm: "mesure", P: 70, lamF: 0.6, ncr: 6, cote: 0, cnt: 0, echelle: "",
  lamC: 0.5, aC: 4, tc: 0, ref: 0, avant: 0, lg: "", ld: "", crochet: 1, rl: 1,
  b1: "", b2: "", lam1C: 2, lam2C: 1.2, rep: 0,
  regs: 0, mes: 0, tcf: 0,
  place: 0, bal: 0,
};

let idClip = 0;
const NIV = [1, 0.6, 0.35, 0.2];                    // les quatre niveaux d'intensité du trait des arcs

/* ---------- la cuve ---------- */
export function buildCuve(ctx, O, g, S) {
  const { E, defs } = ctx;
  const { lab, line, dbl } = O;
  const mkClip = (x, y, w, h) => { const id = `opclip${++idClip}`; const c = E("clipPath", { id }, defs); const r = E("rect", { x, y, width: w, height: h }, c); return { id, r }; };
  const champ = (x, y, w, h) => {
    const gr = E("g", {}, g), k = mkClip(x, y, w, h);
    const cadre = E("rect", { x, y, width: w, height: h, class: "s-bg k-dim", "stroke-width": 2 }, gr);
    const cl = E("g", { "clip-path": `url(#${k.id})` }, gr);
    return {
      gr, x, y, w, h, cl, cadre, clipRect: k.r,
      inc: E("path", { class: "k-ink nofill", "stroke-width": 4 }, cl),
      arcs: NIV.map((o) => { const p = E("path", { class: "k-ink nofill", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, cl); p.style.opacity = o; return p; }),
      mur: [E("rect", { class: "s-ink" }, cl), E("rect", { class: "s-ink" }, cl)],
      vib: line(cl, 0, 0, 0, 0, "k-dim", 9),
      cro: line(cl, 0, 0, 0, 0, "k-ink", 3, { "marker-start": "url(#oparw)", "marker-end": "url(#oparw)" }),
      croT: lab(cl, 0, 0, "*a*", "op-g s-ink op-halo", "start", 30),
      rg: line(cl, 0, 0, 0, 0, "k-ink", 3, { "marker-start": "url(#oparw)", "marker-end": "url(#oparw)" }),
      rgT: lab(cl, 0, 0, "*λ*", "op-g s-ink", "start", 30),
      regs: E("path", { class: "k-dim nofill", "stroke-width": 2.5 }, cl),
      mes: [dbl(cl, "", "k-a"), dbl(cl, "", "k-a")],
      lec: lab(gr, x + w / 2, y + h + 34, "", "op-l s-ink", "middle", 26),
    };
  };
  S.cuL = champ(20, 125, 470, 440);     // l'image de gauche (l'ancien réglage)
  S.cuR = champ(40, 125, 920, 470);     // la cuve entière (ou l'image de droite, quand il y en a deux)
  S.cuM = E("g", {}, g);                // la mesure de λ : source ponctuelle
  E("rect", { x: 40, y: 125, width: 920, height: 470, class: "s-bg k-dim", "stroke-width": 2 }, S.cuM);
  S.mCl = E("g", { "clip-path": `url(#${mkClip(40, 125, 920, 470).id})` }, S.cuM);
  S.mCer = []; for (let k = 0; k < 8; k++) S.mCer.push(E("circle", { class: "k-ink nofill", "stroke-width": 4 }, S.mCl));
  S.mS = E("circle", { r: 9, class: "s-ink" }, S.cuM);
  S.mSL = lab(S.cuM, 0, 0, "S", "op-g s-ink", "end", 30);
  S.mCote = dbl(S.cuM, "", "k-ink");
  S.mG = [line(S.cuM, 0, 0, 0, 0, "k-dim", 2.5, { "stroke-dasharray": "3 8" }), line(S.cuM, 0, 0, 0, 0, "k-dim", 2.5, { "stroke-dasharray": "3 8" })];
  S.mCnt = []; for (let k = 0; k < 8; k++) S.mCnt.push({ b: line(S.cuM, 0, 0, 0, 0, "k-a", 5), n: lab(S.cuM, 0, 0, String(k + 1), "op-g s-a op-halo", "middle", 28) });
  S.mEch = lab(S.cuM, 500, 628, "", "op-s s-c", "middle", 22);
  /* les deux bandes (milieu dispersif) */
  S.cuB = E("g", {}, g);
  S.bB = [0, 1].map((i) => {
    const y = i ? 365 : 125, h = 220, id = mkClip(40, y, 920, h).id;
    E("rect", { x: 40, y, width: 920, height: h, class: "s-bg k-dim", "stroke-width": 2 }, S.cuB);
    const cl = E("g", { "clip-path": `url(#${id})` }, S.cuB);
    return { y, h, p: E("path", { class: "k-ink nofill", "stroke-width": 4 }, cl), l: lab(S.cuB, 60, y + h - 18, "", "op-l s-ink", "start", 26), r: line(S.cuB, 0, 0, 0, 0, "k-ink", 3, { "marker-start": "url(#oparw)", "marker-end": "url(#oparw)" }), rT: lab(S.cuB, 0, 0, "", "op-g s-ink", "middle", 28) };
  });
  /* la figure de 2020 N */
  S.cuQ = E("g", {}, g);
  E("rect", { x: 40, y: 125, width: 920, height: 480, class: "s-bg k-dim", "stroke-width": 2 }, S.cuQ);
  S.qCer = []; for (let k = 0; k < 4; k++) S.qCer.push(E("circle", { class: "k-ink nofill", "stroke-width": 4 }, S.cuQ));
  S.qS = E("circle", { r: 9, class: "s-ink" }, S.cuQ); S.qSL = lab(S.cuQ, 0, 0, "S", "op-g s-ink", "middle", 30);
  S.qG = [line(S.cuQ, 0, 0, 0, 0, "k-ink", 2.5, { "stroke-dasharray": "6 8" }), line(S.cuQ, 0, 0, 0, 0, "k-ink", 2.5, { "stroke-dasharray": "6 8" })];
  S.qCote = dbl(S.cuQ, `${fr(S20.cote * 100, 0)}cm`, "k-ink");   // la cote du sujet, « 1cm »
  S.qInt = [0, 1].map(() => ({ b: line(S.cuQ, 0, 0, 0, 0, "k-a", 5), n: lab(S.cuQ, 0, 0, "", "op-g s-a op-halo", "middle", 28) }));
}

/** les points d'un arc, clippés par le cadre du champ : plusieurs morceaux, un par niveau d'intensité */
function arcs(wx, yc, a, lam, rho, P, niv) {
  const aP = (a * P) / 2, R = rho * P;
  const lobe = a > lam ? Math.asin(Math.min(1, lam / a)) : Math.PI / 2;      // le lobe central : jusqu'au premier minimum
  const n = Math.max(6, Math.round(lobe / 0.06));
  [-1, 1].forEach((s) => {
    for (let k = 0; k < n; k++) {
      const p0 = (lobe * k) / n, p1 = (lobe * (k + 1)) / n, pm = (p0 + p1) / 2;
      const w = enveloppe(a, lam, pm), nv = w >= 0.7 ? 0 : w >= 0.4 ? 1 : w >= 0.2 ? 2 : 3;
      const x0 = wx + R * Math.cos(p0), y0 = yc + s * (aP + R * Math.sin(p0)), x1 = wx + R * Math.cos(p1), y1 = yc + s * (aP + R * Math.sin(p1));
      niv[nv].push(`M${x0.toFixed(1)} ${y0.toFixed(1)}L${x1.toFixed(1)} ${y1.toFixed(1)}`);
    }
  });
}

/** le champ d'une cuve à paroi : l'incident, la paroi, l'ouverture, les crêtes derrière */
function dessinerParoi(c, P, a, lam, tc, mur, o = {}) {
  const { x, y, w, h } = c, yc = y + h / 2, wx = x + mur, wx7 = wx + 7, aP = (a * P) / 2, lP = lam * P;
  const incid = [], incX = [], okL = lP > 2;                  // une longueur d'onde de moins de 2 px (un état de passage d'un fondu) ne se dessine pas
  for (let j = Math.max(0, Math.ceil(tc - 0.5 - 1e-9)); okL && j < 400; j++) {
    const xx = wx - (j + 0.5 - tc) * lP;
    if (xx < x - 4) break;
    if (xx <= wx - 7) { incid.push(`M${xx.toFixed(1)} ${y}V${y + h}`); incX.push(xx); }
  }
  c.inc.setAttribute("d", incid.join(""));
  const niv = [[], [], [], []];
  for (let j = 0; okL && j < 400; j++) {
    const rho = lam * (tc - j - 0.5);
    if (rho <= 0) break;
    if (rho * P > w + h) break;
    arcs(wx7, yc, a, lam, rho, P, niv);
    niv[0].push(`M${(wx7 + rho * P).toFixed(1)} ${(yc - aP).toFixed(1)}V${(yc + aP).toFixed(1)}`);   // le front plan, de la largeur de l'ouverture
  }
  c.arcs.forEach((p, k) => p.setAttribute("d", niv[k].join("")));
  const set = (r, rx, ry, rw, rh) => { r.setAttribute("x", rx.toFixed(1)); r.setAttribute("y", ry.toFixed(1)); r.setAttribute("width", rw.toFixed(1)); r.setAttribute("height", Math.max(0, rh).toFixed(1)); };
  set(c.mur[0], wx - 7, y, 14, yc - aP - y); set(c.mur[1], wx - 7, yc + aP, 14, y + h - (yc + aP));
  c.vib.setAttribute("x1", x + 6); c.vib.setAttribute("x2", x + 6); c.vib.setAttribute("y1", y); c.vib.setAttribute("y2", y + h);
  /* le crochet de a (devant la paroi) et la règle de λ (en bas, à gauche) */
  const cx = wx - 34;
  c.cro.setAttribute("x1", cx); c.cro.setAttribute("x2", cx); c.cro.setAttribute("y1", (yc - aP).toFixed(1)); c.cro.setAttribute("y2", (yc + aP).toFixed(1));
  c.croT.setAttribute("x", cx - 22); c.croT.setAttribute("y", yc + 10); c.croT.setAttribute("text-anchor", "end");
  /* deux règles graduées au centimètre, de part et d'autre de la paroi, et ce qu'on y lit (étape `diffractee-pari`) */
  /* la règle de gauche part d'une crête incidente de l'état final (tcf) : ses graduations tombent sur les deux crêtes que la mesure rouge relie */
  const tf = o.tcf > 0 ? o.tcf : tc, qf = Math.max(0, Math.ceil(tf - 0.5 - 1e-9)), fin = [];
  for (let j = qf; j < qf + 8; j++) { const xx = wx - (j + 0.5 - tf) * lP; if (xx <= wx - 45 && xx >= x + 20) fin.push(xx); }
  fin.sort((u, v) => v - u);
  const bars = [fin.length >= 2 ? [fin[1], fin[0]] : [x + 30, wx - 60], [wx + 60, x + w - 30]], by = y + h - 30, d = [];
  bars.forEach(([b0, b1]) => { d.push(`M${b0} ${by}H${b1}`); for (let xx = b0; xx <= b1 + 1e-6; xx += P) d.push(`M${xx.toFixed(1)} ${by - 9}V${by + 9}`); });
  c.regs.setAttribute("d", o.regs ? d.join("") : ""); c.regs.style.opacity = o.regs ? 1 : 0;
  const av = [], q = Math.max(0, Math.ceil(tc - 0.5 - 1e-9));
  for (let j = q; j < q + 8; j++) { const xx = wx - (j + 0.5 - tc) * lP; if (xx <= wx - 45 && xx >= x + 20) av.push(xx); }
  av.sort((u, v) => v - u);
  if (av.length >= 2) c.mes[0].set(av[1], av[0], Math.min(yc + 90, y + h - 70), `${fr(lam, 1)} cm`);
  /* la règle de λ : de la crête incidente à la suivante, en bas ; trop petite (moins de 40 unités), elle n'est pas dessinée */
  const ry = y + h - 26, avR = incX.slice().sort((u, v) => v - u);
  c.rgOk = lP >= 40 && avR.length >= 2;
  if (c.rgOk) {
    const k = avR.length >= 3 ? 1 : 0;   // une paire de crêtes qui ne touche pas la flèche de a, quand il y en a assez
    c.rg.setAttribute("x1", avR[k + 1].toFixed(1)); c.rg.setAttribute("x2", avR[k].toFixed(1)); c.rg.setAttribute("y1", ry); c.rg.setAttribute("y2", ry);
    c.rgT.setAttribute("x", ((avR[k] + avR[k + 1]) / 2).toFixed(1)); c.rgT.setAttribute("y", ry - 14); c.rgT.setAttribute("text-anchor", "middle");
  }
  const rh = [0, 1].map((j) => lam * (tc - j - 0.5)).filter((r) => r > 0).sort((u, v) => u - v);
  const ra = []; for (let j = 0; j < 12; j++) { const r = lam * (tc - j - 0.5); if (r > 0 && r * P < w - mur - 20) ra.push(r); } ra.sort((u, v) => u - v);
  if (ra.length >= 2) c.mes[1].set(wx7 + ra[ra.length - 2] * P, wx7 + ra[ra.length - 1] * P, yc, `${fr(lam, 1)} cm`);
  const okM = o.mes ? 1 : 0;
  c.mes[0].g.style.opacity = av.length >= 2 ? okM : 0; c.mes[1].g.style.opacity = ra.length >= 2 ? okM : 0;
}

/** le cadre d'une cuve : la place qu'elle occupe, son cadre et son découpage */
function cadrer(c, x, y, w, h) {
  c.x = x; c.y = y; c.w = w; c.h = h;
  [[c.cadre, x, y, w, h], [c.clipRect, x, y, w, h]].forEach(([r, a, b, cw, ch]) => { r.setAttribute("x", a); r.setAttribute("y", b); r.setAttribute("width", cw); r.setAttribute("height", ch); });
  c.lec.setAttribute("x", x + w / 2); c.lec.setAttribute("y", y + h + 34);
}

export function renderCuve(S, p) {
  const sh = (el, o) => { el.style.opacity = o; };
  const m = p.cm;
  sh(S.cuL.gr, 0); sh(S.cuR.gr, m === "paroi" ? 1 : 0); sh(S.cuM, m === "mesure" ? 1 : 0); sh(S.cuB, m === "bandes" ? 1 : 0); sh(S.cuQ, m === "bac" ? 1 : 0);
  if (m === "paroi") {
    const deux = p.avant > 0.5, R = S.cuR, L = S.cuL;
    /* une cuve seule : toute la largeur ; deux cuves : l'image figée à gauche, la cuve à droite, à la même échelle */
    if (deux) { cadrer(L, 20, 125, 470, 440); cadrer(R, 510, 125, 470, 440); } else cadrer(R, 40, 125, 920, 470);
    dessinerParoi(R, p.P, p.aC, p.lamC, p.tc, deux ? 130 : 300, { regs: p.regs > 0.5, mes: p.mes > 0.5, tcf: p.tcf });
    S.setFx(R.lec, p.ld || ""); sh(R.lec, deux ? 1 : 0);
    sh(R.croT, p.crochet); sh(R.cro, p.crochet); sh(R.rg, R.rgOk ? p.rl : 0); sh(R.rgT, R.rgOk ? p.rl : 0);
    sh(L.gr, deux ? 1 : 0);
    if (deux) {
      dessinerParoi(L, p.P, p.aC, p.ref, 11, 130);
      S.setFx(L.lec, p.lg || ""); sh(L.lec, 1);
      sh(L.croT, p.crochet); sh(L.cro, p.crochet); sh(L.rg, L.rgOk ? p.rl : 0); sh(L.rgT, L.rgOk ? p.rl : 0);
    }
  } else if (m === "mesure") {
    const P = p.P, lp = p.lamF * P, cx = 380, cy = 360;
    S.mCer.forEach((c, k) => {
      if (k < p.ncr) { c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", ((k + 0.5) * lp).toFixed(1)); sh(c, 1); } else sh(c, 0);
    });
    S.mS.setAttribute("cx", cx); S.mS.setAttribute("cy", cy); S.mSL.setAttribute("x", cx - 16); S.mSL.setAttribute("y", cy - 16);
    const r0 = 0.5 * lp, r1 = (p.ncr - 0.5) * lp;
    S.mCote.set(cx + r0, cx + r1, cy + 0, null); S.mCote.t.setAttribute("x", cx + r1 + 24); S.mCote.t.setAttribute("y", cy + 9); S.mCote.t.setAttribute("text-anchor", "start");
    S.setFx(S.mCote.t, `${fr(p.lamF * (p.ncr - 1), 1)} cm`);
    sh(S.mCote.g, p.cote);
    [[cx + r0, 0], [cx + r1, 1]].forEach(([xx, i]) => { S.mG[i].setAttribute("x1", xx); S.mG[i].setAttribute("x2", xx); S.mG[i].setAttribute("y1", cy - 28); S.mG[i].setAttribute("y2", cy + 28); sh(S.mG[i], p.cote); });
    S.mCnt.forEach((c, k) => {
      const on = k < p.ncr - 1, xa = cx + (k + 0.5) * lp, xb = cx + (k + 1.5) * lp;
      c.b.setAttribute("x1", xa + 6); c.b.setAttribute("x2", xb - 6); c.b.setAttribute("y1", cy + 36); c.b.setAttribute("y2", cy + 36);
      c.n.setAttribute("x", (xa + xb) / 2); c.n.setAttribute("y", cy + 80);
      sh(c.b, on ? p.cnt : 0); sh(c.n, on ? p.cnt : 0);
    });
    S.setFx(S.mEch, p.echelle || "");
  } else if (m === "bandes") {
    [[p.lam1C, p.b1], [p.lam2C, p.b2]].forEach(([lam, tx], i) => {
      const b = S.bB[i], lp = lam * p.P, d = [];
      for (let xx = 60 + 0.4 * lp; lp > 2 && xx < 960; xx += lp) d.push(`M${xx.toFixed(1)} ${b.y}V${b.y + b.h - 52}`);   // le bas de la bande est réservé à l'étiquette
      b.p.setAttribute("d", d.join(""));
      S.setFx(b.l, tx || "");
      b.r.setAttribute("x1", 60 + 0.4 * lp); b.r.setAttribute("x2", (60 + 1.4 * lp).toFixed(1)); b.r.setAttribute("y1", b.y + 56); b.r.setAttribute("y2", b.y + 56);
      b.rT.setAttribute("x", (60 + 0.9 * lp).toFixed(1)); b.rT.setAttribute("y", b.y + 46); S.setFx(b.rT, "*λ*");
    });
  } else if (m === "bac") {
    const P = p.P, lp = S20.lam * 100 * P, cx = 330, cy = 340;
    S.qCer.forEach((c, k) => { c.setAttribute("cx", cx); c.setAttribute("cy", cy); c.setAttribute("r", ((k + 1) * lp).toFixed(1)); });
    S.qS.setAttribute("cx", cx); S.qS.setAttribute("cy", cy); S.qSL.setAttribute("x", cx); S.qSL.setAttribute("y", cy - 20);
    const xa = cx + 2 * lp, xb = cx + 4 * lp, yy = 560;
    S.qG[0].setAttribute("x1", xa); S.qG[0].setAttribute("x2", xa); S.qG[0].setAttribute("y1", cy); S.qG[0].setAttribute("y2", yy);
    S.qG[1].setAttribute("x1", xb); S.qG[1].setAttribute("x2", xb); S.qG[1].setAttribute("y1", cy); S.qG[1].setAttribute("y2", yy);
    S.qCote.set(xa, xb, yy, null);
    S.qInt.forEach((q, k) => { const a = cx + (k + 2) * lp, b = cx + (k + 3) * lp; q.b.setAttribute("x1", a + 6); q.b.setAttribute("x2", b - 6); q.b.setAttribute("y1", yy - 40); q.b.setAttribute("y2", yy - 40); q.n.setAttribute("x", (a + b) / 2); q.n.setAttribute("y", yy - 52); S.setFx(q.n, String(k + 1)); sh(q.b, p.rep); sh(q.n, p.rep); });
  }
}

/* ---------- les ultrasons ---------- */
export function buildUs(ctx, O, g, S) {
  const { E } = ctx;
  const { lab, line, pathD } = O;
  /* le banc : l'émetteur E, la plaque à fente, l'arc gradué */
  S.uCx = 280; S.uCy = 340; S.uR = 190;
  E("rect", { x: 40, y: S.uCy - 36, width: 40, height: 72, class: "s-ink" }, g);
  lab(g, 60, S.uCy - 52, "E", "op-g s-ink", "middle", 30);
  line(g, 80, S.uCy, S.uCx - 14, S.uCy, "k-dim", 3, { "stroke-dasharray": "3 9" });
  const gap = 22;
  E("rect", { x: S.uCx - 9, y: 140, width: 18, height: S.uCy - gap / 2 - 140, class: "s-ink" }, g);
  E("rect", { x: S.uCx - 9, y: S.uCy + gap / 2, width: 18, height: 560 - (S.uCy + gap / 2), class: "s-ink" }, g);
  lab(g, S.uCx, 126, `plaque à fente de ${fr(US.a * 1000, 0)} mm`, "op-s s-c", "middle", 22);
  /* l'arc gradué et le profil ne se dessinent qu'avec la révélation : les montrer avant, c'est donner la réponse */
  S.uGArc = E("g", {}, g);
  const arc = []; for (let k = 0; k <= 40; k++) { const a = (-80 + (160 * k) / 40) * (Math.PI / 180); arc.push([S.uCx + S.uR * Math.cos(a), S.uCy + S.uR * Math.sin(a)]); }
  E("path", { d: pathD(arc), class: "k-dim nofill", "stroke-width": 3 }, S.uGArc);
  [-60, -30, 0, 30, 60].forEach((d) => {
    const a = d * (Math.PI / 180), x1 = S.uCx + (S.uR - 8) * Math.cos(a), y1 = S.uCy + (S.uR - 8) * Math.sin(a), x2 = S.uCx + (S.uR + 8) * Math.cos(a), y2 = S.uCy + (S.uR + 8) * Math.sin(a);
    line(S.uGArc, x1, y1, x2, y2, "k-dim", 2.5);
    lab(S.uGArc, S.uCx + (S.uR + 34) * Math.cos(a), S.uCy + (S.uR + 34) * Math.sin(a) + 8, `${d < 0 ? "−" : ""}${Math.abs(d)}°`, "t-sous s-c", "middle", 22);
  });
  S.uR_ = E("g", {}, g);
  E("circle", { r: 15, class: "s-bg k-ink", "stroke-width": 5 }, S.uR_);
  E("circle", { r: 6, class: "s-a" }, S.uR_);
  S.uRL = lab(g, 0, 0, "R", "op-g s-ink", "middle", 30);
  /* l'oscilloscope et le profil d'amplitude */
  const ox = 540, oy = 135, ow = 420, oh = 175;
  E("rect", { x: ox, y: oy, width: ow, height: oh, class: "s-bg k-ink", "stroke-width": 4 }, g);
  for (let k = 1; k < 8; k++) line(g, ox + (ow * k) / 8, oy, ox + (ow * k) / 8, oy + oh, "k-line", 1.5);
  line(g, ox, oy + oh / 2, ox + ow, oy + oh / 2, "k-dim", 2);
  lab(g, ox + 12, oy + 30, "oscilloscope", "op-s s-c", "start", 22);
  S.uOsc = E("path", { class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g);
  S.uOx = ox; S.uOy = oy; S.uOw = ow; S.uOh = oh;
  const px = 590, py = 380, pw = 370, ph = 190;
  S.uGPro = E("g", {}, g);
  line(S.uGPro, px, py + ph, px + pw, py + ph, "k-dim", 2.5); line(S.uGPro, px, py + ph, px, py, "k-dim", 2.5);
  lab(S.uGPro, px + 4, py - 12, "amplitude reçue", "op-s s-c", "start", 22);
  [-90, -60, -30, 0, 30, 60, 90].forEach((d) => { const x = px + (pw * (d + 90)) / 180; line(S.uGPro, x, py + ph, x, py + ph + 8, "k-dim", 2.5); if (d % 60 === 0 || d === 0) lab(S.uGPro, x, py + ph + 34, `${d < 0 ? "−" : ""}${Math.abs(d)}°`, "t-sous s-c", "middle", 22); });
  S.uPr = E("path", { class: "k-a nofill", "stroke-width": 5, "stroke-linejoin": "round" }, g);
  S.uPx = px; S.uPy = py; S.uPw = pw; S.uPh = ph;
  S.uPt = E("circle", { r: 8, class: "s-a" }, g);
}

export function renderUs(S, p) {
  const sh = (el, o) => { el.style.opacity = o; };
  const deg = -80 + 160 * Math.max(0, p.bal), a = deg * (Math.PI / 180);   // R se pose au début de l'arc, puis le balaie
  const x = S.uCx + S.uR * Math.cos(a), y = S.uCy + S.uR * Math.sin(a);
  S.uR_.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
  S.uRL.setAttribute("x", (S.uCx + (S.uR - 34) * Math.cos(a)).toFixed(1)); S.uRL.setAttribute("y", (S.uCy + (S.uR - 34) * Math.sin(a) + 10).toFixed(1));
  sh(S.uR_, p.place); sh(S.uRL, p.place); sh(S.uGArc, p.place); sh(S.uGPro, p.place);
  const amp = (d) => enveloppe(US.a, US.lam, d * (Math.PI / 180));
  /* le signal : une sinusoïde dont l'amplitude suit celle reçue en R */
  const A = p.place > 0.01 ? amp(deg) * (S.uOh / 2 - 22) : 0, q = [];
  for (let k = 0; k <= 80; k++) { const u = k / 80; q.push([S.uOx + 16 + u * (S.uOw - 32), S.uOy + S.uOh / 2 - A * Math.sin(2 * Math.PI * 7 * u)]); }
  S.uOsc.setAttribute("d", pathD(q)); sh(S.uOsc, p.place > 0.01 ? 1 : 0.0);
  /* le profil, tracé point par point jusqu'à la position de R */
  const pr = []; for (let d = -80; d <= deg + 1e-9; d += 2) pr.push([S.uPx + (S.uPw * (d + 90)) / 180, S.uPy + S.uPh - amp(d) * (S.uPh - 20)]);
  S.uPr.setAttribute("d", pr.length > 1 ? pathD(pr) : ""); sh(S.uPr, p.bal > 0.01 ? 1 : 0);
  const last = pr[pr.length - 1];
  if (last) { S.uPt.setAttribute("cx", last[0]); S.uPt.setAttribute("cy", last[1]); }
  sh(S.uPt, p.bal > 0.01 ? 1 : 0);
  function pathD(pts) { return pts.map((pt, i) => `${i ? "L" : "M"}${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`).join(" "); }
}
