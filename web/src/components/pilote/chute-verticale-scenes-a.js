/**
 * Scènes de « La chute verticale », première partie : l'énigme (`pluie`), la figure-clé (`chute` : la colonne, l'objet,
 * ses flèches, et à côté la courbe liée par le même t), les cartes de texte (`note`) et la fin (`end`).
 * Positions et longueurs de flèches calculées par les lois de chute-verticale-outils.js ; couleurs par classes seulement.
 */
import {
  G, V0, T_VOL, H_SOMMET, BILLE, T_COURBE, NUAGE, V_GOUTTE, vVide, kmh, zLibre, vLibre, vF, zF, limite, BAC22, BAC23, BAC18,
  EULER, AB, BAC24,
} from "./chute-verticale-outils";

/* Le lecteur amortit ses transitions (départ et arrivée lents) : une vitesse constante aurait l'air d'accélérer puis de
   freiner. `lin` défait cet amorti, l'avancée redevient proportionnelle au temps (particule-chargee-scenes-a.js). */
const inverse = (k) => (k < 0.5 ? Math.cbrt(k / 4) : 1 - Math.cbrt(2 * (1 - k)) / 2);
export const lin = (x) => inverse(Math.max(0, Math.min(1, x)));

export function dessin(ctx, O) {
  const { E } = ctx;
  const ligne = (g, cls, w, x1, y1, x2, y2, dash) => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": w, "stroke-linecap": "round", ...(dash ? { "stroke-dasharray": dash } : {}) }, g);
  const poser = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };
  /** une flèche : couleur "ink", "a" (accent) ou "b" ; sous 6 px de long, elle disparaît */
  function fleche(g, c, w = 5) {
    const gr = E("g", {}, g), l = ligne(gr, `k-${c}`, w, 0, 0, 0, 0), t = E("path", { class: `s-${c}` }, gr);
    return {
      g: gr,
      set(x1, y1, x2, y2, o = 1) {
        const L = Math.hypot(x2 - x1, y2 - y1);
        gr.style.opacity = L < 6 ? 0 : o;
        if (L < 6) return;
        const ux = (x2 - x1) / L, uy = (y2 - y1) / L, h = Math.min(18, L * 0.6), bx = x2 - ux * h, by = y2 - uy * h;
        poser(l, x1, y1, bx, by);
        t.setAttribute("d", `M${x2.toFixed(1)} ${y2.toFixed(1)}L${(bx - uy * h * 0.55).toFixed(1)} ${(by + ux * h * 0.55).toFixed(1)}L${(bx + uy * h * 0.55).toFixed(1)} ${(by - ux * h * 0.55).toFixed(1)}Z`);
      },
    };
  }
  /** un repère quadrillé dans `boite` = [x0, y0, x1, y1] (y0 en haut) ; rend X et Y */
  function repere(g, { boite, x: [xa, xb, xs], y: [ya, yb, ys], xl, yl, dx = 2, dy = 0, lire = 1 }) {
    g.textContent = "";
    const [x0, y0, x1, y1] = boite, X = (v) => x0 + ((v - xa) / (xb - xa)) * (x1 - x0), Y = (v) => y1 - ((v - ya) / (yb - ya)) * (y1 - y0);
    const nb = (v) => String(Number(v.toFixed(3))).replace(".", ",").replace("-", "−");
    for (let i = 0, v = xa; v <= xb + 1e-9; i++, v = xa + i * xs) {
      ligne(g, "k-dim", 1, X(v), y0, X(v), y1).style.opacity = 0.28;
      if (lire && i % dx === 0 && i > 0) O.fx(g, X(v), Y(Math.max(0, ya)) + 27, nb(v), "t-sous", "middle");
    }
    for (let j = 0, v = ya; v <= yb + 1e-9; j++, v = ya + j * ys) {
      ligne(g, "k-dim", 1, x0, Y(v), x1, Y(v)).style.opacity = 0.28;
      if (lire && (dy ? j % dy === 0 : true)) O.fx(g, x0 - 14, Y(v) + 6, nb(v), "t-sous", "end");
    }
    ligne(g, "k-ink", 2, x0, Y(Math.max(0, ya)), x1 + 8, Y(Math.max(0, ya)));
    ligne(g, "k-ink", 2, x0, y1, x0, y0 - 10);
    if (xl) O.fx(g, x1 + 8, Y(Math.max(0, ya)) + 58, xl, "t-lab s-ink", "end");
    if (yl) O.fx(g, x0 - 4, y0 - 22, yl, "t-lab s-ink", "start");
    return { X, Y };
  }
  const trace = (fn, a, b, X, Y, n = 120) => {
    let d = "";
    if (!(b > a + 1e-9)) return d;
    for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n; d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(fn(t)).toFixed(1); }
    return d;
  };
  return { ligne, poser, fleche, repere, trace };
}

export function scenesA(ctx, O, D, FIN) {
  const { E, show, scene, clamp } = ctx;
  const { fx, setFx, titre } = O;
  const { ligne, poser, fleche, repere, trace } = D;
  const cercle = (g, r, cls, w) => E("circle", { r, class: cls, "stroke-width": w || 3 }, g);
  const place = (el, x, y) => el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);

  /* ---------- l'énigme : la goutte et son nuage ---------- */
  scene("pluie", {
    p: { h: NUAGE, num: 0, u: 0 },
    build(g) {
      this.ti = titre(g, "Une goutte de pluie", "");
      this.nuage = E("g", {}, g);
      E("path", { d: "M-95 20 a42 42 0 0 1 22 -76 a58 58 0 0 1 104 -12 a46 46 0 0 1 64 42 a30 30 0 0 1 -10 56 Z", class: "s-bg k-ink", "stroke-width": 3 }, this.nuage);
      this.alt = fx(g, 372, 190, "", "t-cle s-ink", "end");
      this.sol = E("g", {}, g);
      ligne(this.sol, "k-ink", 4, 120, 640, 880, 640);
      fx(this.sol, 330, 632, "sol", "t-lab s-ink", "end");
      this.axe = ligne(g, "k-dim", 2, 390, 200, 390, 640, "4 10");
      this.goutte = E("path", { d: "M0 -30 C 10 -14 17 -5 17 5 a17 17 0 0 1 -34 0 C -17 -5 -10 -14 0 -30 Z", class: "s-a" }, g);
      this.n1 = E("g", {}, g); fx(this.n1, 530, 350, "Avec le poids seul :", "t-lab s-ink"); fx(this.n1, 530, 394, "", "t-cle s-ink"); 
      this.n2 = E("g", {}, g); fx(this.n2, 530, 500, "Avec l’air :", "t-lab s-ink"); fx(this.n2, 530, 544, `environ ${V_GOUTTE} m·s^{−1}, soit ${Math.round(kmh(V_GOUTTE) / 10) * 10} km/h`, "t-cle s-a");
    },
    render() {
      const p = this.p;
      place(this.nuage, 390, 190);
      setFx(this.alt, "");
      setFx(this.alt, `${Math.round(p.h)} m`);
      this.alt.setAttribute("y", 248); this.alt.setAttribute("x", 280);
      this.goutte.setAttribute("transform", `translate(390 ${(300 + 318 * lin(p.u)).toFixed(1)})`);
      setFx(this.n1.lastChild, `${Math.round(vVide(p.h))} m·s^{−1}, soit ${Math.round(kmh(vVide(p.h)) / 10) * 10} km/h`);
      show(this.n1, p.num); show(this.n2, p.num);
    },
  });

  /* ---------- la figure-clé ---------- */
  scene("chute", {
    p: { jeu: "lune", tit: "", sub: "", t: 0, u: 0, T: 0, gr: 0, fP: 0, ff: 0, fA: 0, fv: 0, fa: 0, ax: 0, sens: 1, mid: 0, mem: 0, m: BILLE.m, k: BILLE.k, q: 0, v0: 0, nu: 0, deux: 0, ymax: 2.5 },
    build(g) {
      this.ti = titre(g, "", "");
      /* la Lune : un marteau et une plume */
      const L = (this.lune = E("g", {}, g));
      ligne(L, "k-ink", 4, 220, 620, 780, 620);
      this.mart = E("g", {}, L);
      E("rect", { x: -34, y: -38, width: 68, height: 30, rx: 4, class: "s-ink" }, this.mart);
      ligne(this.mart, "k-ink", 9, 0, -8, 0, 46);
      this.plume = E("g", {}, L);
      E("path", { d: "M0 46 C -4 24 -28 6 -18 -26 C -12 -44 2 -48 8 -40 C 26 -18 12 16 0 46 Z", class: "s-bg k-ink", "stroke-width": 3 }, this.plume);
      ligne(this.plume, "k-ink", 2.5, 0, 46, 0, -34);
      fx(L, 360, 668, "marteau", "t-lab s-ink", "middle"); fx(L, 640, 668, "plume", "t-lab s-ink", "middle");
      /* la colonne (la balle lancée, la bille dans un fluide) */
      const C = (this.col = E("g", {}, g));
      this.tube = E("rect", { y: 140, width: 190, height: 520, rx: 8, class: "nofill k-dim", "stroke-width": 3 }, C);
      this.liq = E("rect", { y: 170, width: 190, height: 490, rx: 6, class: "s-dim" }, C);
      this.liq.style.opacity = 0.12;
      this.solL = ligne(C, "k-ink", 4, 0, 0, 0, 0);
      this.axeG = E("g", {}, C); this.axe = fleche(this.axeG, "ink", 3); this.axeL = fx(this.axeG, 0, 0, "*z*", "t-lab s-ink", "middle");
      this.axeO = fx(this.axeG, 0, 0, "O", "t-lab s-ink", "middle");
      this.balle = E("g", {}, C); cercle(this.balle, 22, "s-ink", 0);
      this.fP = fleche(C, "ink", 6); this.ff = fleche(C, "a", 6); this.fA = fleche(C, "a", 6);
      /* la première longueur de a⃗, gardée en pointillés */
      this.memG = E("g", {}, C); this.memL = ligne(this.memG, "k-dim", 5, 0, 0, 0, 0, "7 8"); this.memT = fx(this.memG, 0, 0, "au départ", "t-sous", "start"); this.fv = fleche(C, "b", 4); this.fa = fleche(C, "a", 7);
      this.lP = fx(C, 0, 0, "*P⃗*", "t-cle s-ink"); this.lf = fx(C, 0, 0, "*f⃗*", "t-cle s-a"); this.lA = fx(C, 0, 0, "*F⃗*_{A}", "t-cle s-a"); this.lv = fx(C, 0, 0, "*v⃗*", "t-cle s-ink"); this.la = fx(C, 0, 0, "*a⃗*", "t-cle s-a");
      this.date = fx(C, 0, 690, "", "t-lab s-ink", "middle");
      /* la seconde bille */
      this.b2 = E("g", {}, C);
      this.tube2 = E("rect", { x: 270, y: 140, width: 130, height: 520, rx: 8, class: "nofill k-dim", "stroke-width": 3 }, this.b2);
      const liq2 = E("rect", { x: 205, y: 170, width: 130, height: 490, rx: 6, class: "s-dim" }, this.b2);
      liq2.style.opacity = 0.13;
      this.balle2 = E("g", {}, this.b2); cercle(this.balle2, 22, "s-a", 0);
      fx(this.b2, 120, 690, "masse *m*", "t-lab s-ink", "middle"); fx(this.b2, 270, 690, "masse 2*m*", "t-lab s-ink", "middle");
      /* la courbe liée */
      this.gr = E("g", {}, g); this.rep = E("g", {}, this.gr);
      this.mine = E("path", { class: "nofill k-a", "stroke-width": 3.5, "stroke-linejoin": "round" }, this.gr);
      this.mine.style.opacity = 0.7;
      this.c2 = E("path", { class: "nofill k-a", "stroke-width": 4 }, this.gr);
      this.c1 = E("path", { class: "nofill k-ink", "stroke-width": 4 }, this.gr);
      this.pt = E("circle", { r: 8, class: "s-a" }, this.gr);
      this.m1 = fx(this.gr, 0, 0, "*m*", "t-cle s-ink", "end"); this.m2 = fx(this.gr, 0, 0, "2*m*", "t-cle s-a", "end");
      this.key = ""; this.vals = null;
    },
    render() {
      const p = this.p, jeu = p.jeu, gr = p.gr > 0.01;
      this.ti.set(p.tit, p.sub);
      show(this.lune, jeu === "lune" ? 1 : 0); show(this.col, jeu === "lune" ? 0 : 1); show(this.gr, jeu === "lune" ? 0 : p.gr);
      if (jeu === "lune") {
        const f = lin(p.u), y = 220 + 354 * f * f;
        place(this.mart, 360, y); place(this.plume, 640, y);
        return;
      }
      const fluide = jeu === "fluide", balle = jeu === "balle";
      const cx = p.deux > 0.5 ? 120 : gr ? 190 : 500;
      const t = Math.max(0, p.t + lin(p.u) * p.T);
      const o = { m: p.m, k: p.k, q: p.q, v0: p.v0 };
      const tmax = balle ? T_VOL : T_COURBE;
      const s = p.deux > 0.5 ? 360 / zF(T_COURBE, { ...BILLE, m: 2 * BILLE.m }) : 365 / zF(T_COURBE, BILLE);
      const Ye = (tt) => (balle ? 620 - zLibre(tt) * (330 / H_SOMMET) : Math.min(600, 240 + zF(tt, p.deux > 0.5 ? { ...BILLE } : o) * s));
      const y = p.mid > 0.5 ? 290 + 150 * lin(p.u) : Ye(Math.min(t, tmax));
      this.tube.setAttribute("x", cx - (p.deux > 0.5 ? 65 : 95)); this.tube.setAttribute("width", p.deux > 0.5 ? 130 : 190);
      this.liq.setAttribute("x", cx - (p.deux > 0.5 ? 65 : 95)); this.liq.setAttribute("width", p.deux > 0.5 ? 130 : 190);
      show(this.tube, fluide ? 1 : 0); this.liq.style.opacity = fluide ? 0.13 : 0; show(this.solL, balle ? 1 : 0);
      poser(this.solL, cx - 110, 644, cx + 110, 644);
      place(this.balle, p.deux > 0.5 ? 175 - 0 : cx, y);
      const bx = p.deux > 0.5 ? 120 : cx;
      if (p.deux > 0.5) { place(this.balle, 120, y); this.tube2.setAttribute("x", 205); place(this.balle2, 270, Math.min(600, 240 + zF(t, { ...BILLE, m: 2 * BILLE.m }) * s)); }
      show(this.b2, p.deux);
      /* l'axe */
      show(this.axeG, p.ax);
      const axx = cx - (gr ? 135 : 170);
      if (p.sens > 0) { this.axe.set(axx, 620, axx, 190); this.axeL.setAttribute("y", 176); this.axeO.setAttribute("y", 650); }
      else { this.axe.set(axx, 190, axx, 620); this.axeL.setAttribute("y", 654); this.axeO.setAttribute("y", 176); }
      this.axeL.setAttribute("x", axx); this.axeO.setAttribute("x", axx);
      /* les flèches : une échelle par grandeur */
      const F = 240; // px par newton
      const v = balle ? vLibre(Math.min(t, tmax)) : vF(t, o); // vers le haut pour la balle, vers le bas dans le fluide
      const P = p.m * G * F, f = p.k * v * F, A = p.q * P;
      // dans le fluide, chaque force part d'un bord de la bille (le haut vers le haut, le bas vers le bas) : deux forces
      // égales se voient égales, et une petite reste visible
      const up = (fl, lab, L, dx, on, sens = -1, lx = 14) => {
        const y0 = fluide ? y + sens * 22 : y;
        fl.set(bx + dx, y0, bx + dx, y0 + sens * L, on);
        lab.setAttribute("x", bx + dx + lx); lab.setAttribute("y", y0 + sens * L + (sens > 0 ? -4 : 12));
        lab.style.opacity = on > 0.5 && L >= 6 ? 1 : 0;
      };
      up(this.fP, this.lP, P, 0, p.fP, 1);
      up(this.ff, this.lf, Math.abs(f), p.q > 0 && p.fA > 0 ? -12 : 0, p.ff, v >= 0 ? -1 : 1, p.q > 0 && p.fA > 0 ? -40 : 22);
      up(this.fA, this.lA, A, p.ff > 0 ? 12 : 0, p.fA, -1, 16);
      /* la vitesse, à gauche de l'objet ; l'accélération, à droite */
      const down = balle ? (v > 0 ? -1 : 1) : (v >= 0 ? 1 : -1), Lv = Math.abs(v) * (balle ? 16 : 36);
      this.fv.set(bx - 44, y, bx - 44, y + down * Lv, p.fv);
      this.lv.setAttribute("x", bx - 74); this.lv.setAttribute("y", y + down * Math.max(Lv / 2, 20) + 8); this.lv.style.opacity = p.fv > 0.5 && Lv >= 6 ? 1 : 0;
      const a = balle ? G : (G * (1 - p.q) - (p.k / p.m) * v);
      const Lab = balle ? 100 : a * 10;
      this.fa.set(bx + 56, y - Lab / 2, bx + 56, y + Lab / 2, p.fa);
      this.la.setAttribute("x", bx + 70); this.la.setAttribute("y", y + 8); this.la.style.opacity = p.fa > 0.5 && Math.abs(Lab) >= 6 ? 1 : 0;
      const L0 = (G * (1 - p.q) - (p.k / p.m) * vF(0.03, o)) * 10;
      poser(this.memL, bx + 112, y - L0 / 2, bx + 112, y + L0 / 2);
      this.memT.setAttribute("x", bx + 124); this.memT.setAttribute("y", y - L0 / 2 + 6);
      show(this.memG, p.mem);
      this.date.setAttribute("x", cx);
      // à mi-hauteur (vitesse limite), la descente montrée s'arrête au bout de trois secondes : on le dit
      setFx(this.date, p.mid > 0.5 && p.u > 0.999 ? "image arrêtée : la bille, elle, continue" : "");
      /* la courbe */
      if (!gr) return;
      const vz = balle, key = vz ? "vz" : `v${p.ymax.toFixed(1)}`;
      if (key !== this.key) {
        this.key = key;
        this.R = vz
          ? repere(this.rep, { boite: [470, 180, 930, 590], x: [0, 1.6, 0.4], y: [-8, 8, 4], xl: "*t* (s)", yl: "*v*_{z} (m·s^{−1})", dx: 1 })
          : repere(this.rep, { boite: [450, 180, 930, 590], x: [0, T_COURBE, 0.2], y: [0, p.ymax, p.ymax > 3 ? 1 : 0.5], xl: "*t* (s)", yl: "*v* (m·s^{−1})" });
      }
      const { X, Y } = this.R;
      const fn = vz ? (tt) => p.sens * vLibre(tt) : (tt) => vF(tt, o);
      const fin = Math.min(t, vz ? T_VOL : T_COURBE);
      this.c1.setAttribute("d", trace(fn, 0, fin, X, Y));
      this.c2.setAttribute("d", p.deux > 0.5 ? trace((tt) => vF(tt, { ...BILLE, m: 2 * BILLE.m }), 0, fin, X, Y) : "");
      let mien = "", pre = false;
      if (!vz && p.deux < 0.5 && this.vals) this.vals.forEach((v, i) => { if (v == null) { pre = false; return; } mien += `${pre ? "L" : "M"}${X((T_COURBE * i) / (this.vals.length - 1)).toFixed(1)} ${Y(v * 2.5).toFixed(1)}`; pre = true; });
      this.mine.setAttribute("d", mien);
      [[this.m1, BILLE.m], [this.m2, 2 * BILLE.m]].forEach(([el, m]) => { el.setAttribute("x", X(T_COURBE)); el.setAttribute("y", Y(limite({ ...BILLE, m })) - 14); el.style.opacity = p.deux > 0.5 && fin > 1 ? 1 : 0; });
      this.pt.setAttribute("cx", X(fin)); this.pt.setAttribute("cy", Y(fn(fin))); this.pt.style.opacity = p.deux > 0.5 ? 0 : 1;
    },
  });

  /* ---------- les cartes : ce qu'on écrit ---------- */
  const carte = (t, s, L) => ({ t, s, L });
  const nb = (v, d = 2) => String(Number(v.toFixed(d))).replace(".", ",").replace("-", "−");
  const nb2 = (v) => v.toFixed(2).replace(".", ",");
  const T_T = ["*t* (s)", "*v* (m·s^{−1})", "*a* (m·s^{−2})"];
  const CARTES = {
    chariot: carte("Ce qu’il faut savoir", "le mouvement à accélération constante", [["Un chariot, à la date 0 :"], ["*v*_{0} = 3,0 m·s^{−1}"], ["*a* = 2,0 m·s^{−2}"], ["*v* = *a t* + *v*_{0}", 1], ["*x* = ½ *a t*^{2} + *v*_{0} *t* + *x*_{0}", 1]]),
    taug: carte("Les deux formules", "poussée d’Archimède négligée", [["τ = *m*/*k*"], ["*v*_{ℓ} = *m g*/*k*"]]),
    copie: carte("La copie d’un élève", "même lancer, axe (O*z*) vers le bas", [["1.  J’oriente (O*z*) vers le bas."], ["2.  *P⃗* = *m a⃗*, donc *a*_{z} = *g*."], ["3.  La balle part vers le haut : *v*_{0z} = +8."], ["4.  Donc *v*_{z}(*t*) = 10 *t* + 8."]]),
    pc21: carte("Sujet PC 2021", "parachutiste, phase 1 (figure 2)", [["*v* en fonction de *t* : une droite"], ["points (1 s ; 10 m·s^{−1}), (2 s ; 20)"], ["et (3 s ; 30 m·s^{−1})"]]),
    pc23: carte("Sujet PC 2023", "balle lancée de O, vers le haut", [["*V*_{0} = 12 m·s^{−1}, chute libre"], ["axe (O*z*) vers le haut"], ["*v*_{z} = −10 *t* + 12"], ["*z* = −5 *t*^{2} + 12 *t*"], [`hauteur maximale : *h* = ${nb(BAC23.h, 1)} m`]]),
    modele: carte("Deux modèles de frottement", "*f⃗* est opposée à *v⃗*", [["faible vitesse :   *f* = *k v*"], ["vitesse plus grande :   *f* = *k v*^{2}"]]),
    experience: carte("Ton ami et toi", "quel modèle : *f* = *k v* ou *f* = *k v*^{2} ?", [["Au laboratoire : un long tube d’huile,"], ["un chronomètre, une règle graduée,"], ["une balance et une boîte"], ["de billes de toutes sortes."]]),
    euler1: carte("d*v*/d*t* = 10 − 5 *v*", "pas de calcul Δ*t* = 0,05 s", [[T_T], [["0", "0", "10"]], [["0,05", nb2(EULER[1].v), ["*a*_{1} = ?", nb(EULER[1].a)]]]]),
    euler2: carte("d*v*/d*t* = 10 − 5 *v*", "pas de calcul Δ*t* = 0,05 s", [[T_T], [["0", "0", "10"]], [["0,05", nb2(EULER[1].v), nb(EULER[1].a)]], [["0,10", ["*v*_{2} = ?", nb2(EULER[2].v)], ["", nb(EULER[2].a)]]], [["0,15", nb2(EULER[3].v), nb(EULER[3].a)], 1], [["0,20", nb2(EULER[4].v), nb(EULER[4].a)], 1]]),
    pc24: carte("Sujet PC 2024", "bille dans un liquide (L)", [["poids, frottement *f⃗* = −μ *v⃗*,"], ["poussée d’Archimède"], ["on la lâche sans vitesse, axe vers le bas"], ["*g* = 10 m·s^{−2} ; *m*_{B} = 5,0 g"], ["ρ_{B} = 5,526 × 10^{3} kg·m^{−3}"]]),
    pc18: carte("Sujet PC 2018", "d*v*_{G}/d*t* = 9,26 − 18,52 *v*_{G}", [[T_T], [["0,015", nb(BAC18.v3, 3), ["*a*_{3}", nb(BAC18.a3)]]], [["0,020", "*v*_{4}", "6,28"]], [["0,025", nb(BAC18.v5, 3), "5,70"]]]),
    pc18b: carte("Sujet PC 2018", "d*v*_{G}/d*t* = 9,26 − 18,52 *v*_{G}", [[T_T], [["0,015", nb(BAC18.v3, 3), nb(BAC18.a3)]], [["0,020", ["*v*_{4} = ?", nb(BAC18.v4, 3)], "6,28"]], [["0,025", nb(BAC18.v5, 3), "5,70"]]]),
    pc23e: carte("Sujet PC 2023, partie 2", "axe (O*z*) vers le haut", [["*f⃗* = −λ *v⃗* ; λ = 0,12 S.I."], ["*m* = 80 g ; *g* = 10 m·s^{−2}"], ["*a*_{i−1} = 5 m·s^{−2}"], ["pas de calcul Δ*t* = 66 ms"]]),
    pc22: carte("Sujet PC 2022", "bille d’acier dans l’huile de ricin", [["d*v*/d*t* + *v*/τ = *g*(1 − ρ_{r}/ρ_{a})"], ["lu à la question 3 :"], [`τ = ${BAC22.tau.toFixed(2).replace(".", ",")} s ; *V*_{ℓ} = ${BAC22.vl.toFixed(2).replace(".", ",")} m·s^{−1}`], ["ρ_{a} = 7,8 g·cm^{−3} ; *g* = 10 m·s^{−2}"]]),
  };
  scene("note", {
    p: { c: "chariot", n: 0, hl: 0 },
    build(g) {
      this.ti = titre(g, "", "", 98);
      this.z = E("g", {}, g);
      this.cle = "";
    },
    render() {
      const c = CARTES[this.p.c];
      this.ti.set(c.t, c.s);
      if (this.cle !== this.p.c) {
        this.cle = this.p.c; this.z.textContent = ""; this.echange = [];
        const h = Math.min(62, 440 / c.L.length), y0 = 320 - (h * (c.L.length - 1)) / 2;
        this.lig = c.L.map(([s, r], i) => {
          const gg = E("g", {}, this.z), y = y0 + i * h;
          /* une case [avant, après] : la réponse prend la place du « ? » à la révélation */
          if (Array.isArray(s)) s.forEach((v, j) => (Array.isArray(v) ? v : [v]).forEach((w, k) => {
            const el = fx(gg, 260 + 240 * j, y, w, "t-cle s-ink", "middle");
            if (Array.isArray(v)) this.echange.push([el, k]);
          }));
          else fx(gg, 500, y, s, "t-cle s-ink", "middle");
          return [gg, r || 0];
        });
      }
      this.lig.forEach(([gg, r]) => show(gg, r === 0 ? 1 : clamp(this.p.n - r + 1, 0, 1)));
      this.echange.forEach(([el, k]) => show(el, (this.p.n > 0.5) === (k === 1) ? 1 : 0));
    },
  });

  /* ---------- la fin ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      const liste = (L) => L.map((l, i) => { const gg = E("g", {}, g); fx(gg, 500, 175 + i * 74, `${i + 1}.  ${l}`, "t-cle s-ink", "middle"); return gg; });
      this.pc = liste(FIN.pc); this.svt = liste(FIN.svt);
    },
    render() {
      const n = this.p.n, svt = FIN.estSvt();
      this.pc.forEach((x, i) => show(x, svt ? 0 : clamp(n - i, 0, 1)));
      this.svt.forEach((x, i) => show(x, svt ? clamp(n - i, 0, 1) : 0));
    },
  });
}
