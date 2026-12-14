/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Propagation d'une onde lumineuse », deuxième partie : le jeu `prisme` de la scène `corde`.
 * Un prisme, un faisceau de lumière blanche, un écran ; sept radiations de 800 à 400 nm dont les angles suivent n(λ)
 * (lumière-outils : `nDe`), calculés ici par la loi de la réfraction, jamais affichés ; aucune couleur peinte.
 *
 *   jeu 'prisme'
 *        ray   0 → 1 : les rayons émergents s'étalent jusqu'à l'écran (ou à la planche)
 *        ecr   0 → 1 : le spectre sur l'écran, « rouge » (à l'accent) et « violet » (en noir, plus épais) nommés
 *        p2    0 → 1 : la planche percée qui ne laisse passer que le rouge, le second prisme (inversé), le second écran
 *        axe   0/1 : la bande de 300 à 900 nm graduée tous les 100 nm, sans couleur ; axeR 0 → 1 : les bornes, l'ordre des
 *              couleurs et les repères sourcés
 */
import { fr, nm, nDe, PRISME, SPECTRE, NEWTON } from "./lumiere-outils";

export const DEFP = { ecr: 0, p2: 0, axe: 0, axeR: 0, src: "blanc" };

const rad = (d) => (d * Math.PI) / 180;
/** un prisme d'angle au sommet A, la lumière entrant perpendiculairement à sa première face, au point E, selon l'angle phi
 *  (degrés, ày vers le haut) ; flip : le prisme à l'envers. Rend le polygone (pixels), le point de sortie Q et, pour un indice
 *  n, la direction de sortie (degrés) */
export function prismeGeom(E0, phi, A, t, sb, flip = false, iso = false) {
  const s = flip ? -1 : 1, cp = Math.cos(rad(phi)), sp = Math.sin(rad(phi));
  const W = (u, v) => [E0[0] + u * cp - s * v * sp, E0[1] - (u * sp + s * v * cp)];   // repère local → pixels (y vers le bas)
  // iso : le dessin du prisme à l'envers pose l'arête (le sommet entre la face d'entrée et la face de sortie) en bas et la base en
  // haut, horizontale à l'écran. La face d'entrée et la face de sortie, donc la marche des rayons, sont les mêmes ; seul le
  // troisième côté change : il est horizontal et passe par B1.
  const len = (t + sb) / Math.cos(rad(A)), P = [0, t], B1 = [0, -sb];
  let B2 = [len * Math.sin(rad(A)), -sb];
  if (iso) {
    const Pp = W(P[0], P[1]), Bp = W(B1[0], B1[1]), Qp = W(t * Math.tan(rad(A)), 0);
    const k = (Bp[1] - Pp[1]) / (Qp[1] - Pp[1]);                       // le point de la face de sortie à la hauteur de B1
    const X = [Pp[0] + k * (Qp[0] - Pp[0]), Bp[1]];
    return {
      poly: [Pp, Bp, X],
      Q: Qp,
      sortie: (n) => phi + s * (A - (Math.asin(n * Math.sin(rad(A))) * 180) / Math.PI),
    };
  }
  return {
    poly: [P, B1, B2].map((q) => W(q[0], q[1])),
    Q: W(t * Math.tan(rad(A)), 0),
    sortie: (n) => phi + s * (A - (Math.asin(n * Math.sin(rad(A))) * 180) / Math.PI),
  };
}

export function buildPrisme(ctx, O, g, sc) {
  const { E } = ctx;
  const { lab, line, pathD } = O;
  sc.O = O;
  const b = (sc.pr = {});
  b.g = E("g", {}, g);
  b.P1 = E("polygon", { class: "k-ink s-bg", "stroke-width": 4.5, "stroke-linejoin": "round" }, b.g);
  b.P1.style.fillOpacity = ".0";
  b.in = line(b.g, 0, 0, 0, 0, "k-ink", 6);
  b.inP = line(b.g, 0, 0, 0, 0, "k-ink", 6);
  b.srcL = lab(b.g, 0, 0, "", "op-s s-c", "start", 22);
  b.rays = [0, 1, 2, 3, 4, 5, 6].map(() => line(b.g, 0, 0, 0, 0, "k-dim", 3.2));
  b.band = line(b.g, 0, 0, 0, 0, "k-ink", 14); b.band.style.strokeOpacity = ".45";
  b.scr = line(b.g, 0, 0, 0, 0, "k-ink", 8);
  b.scrL = lab(b.g, 0, 0, "écran", "op-s s-c", "middle", 22);
  b.lR = lab(b.g, 0, 0, "rouge", "op-l s-a op-halo", "start", 26);
  b.lV = lab(b.g, 0, 0, "violet", "op-l s-ink op-halo", "start", 26);
  /* Newton : la planche percée, le second prisme, le second écran */
  b.N = E("g", {}, g);
  b.pl = [0, 1].map(() => E("rect", { width: 12, class: "s-ink" }, b.N));
  b.plL = lab(b.N, 0, 0, "planche percée", "op-s s-c", "middle", 22);
  b.P2 = E("polygon", { class: "k-ink s-bg", "stroke-width": 4.5, "stroke-linejoin": "round" }, b.N); b.P2.style.fillOpacity = ".0";
  b.r1 = line(b.N, 0, 0, 0, 0, "k-a", 4.5); b.r2 = line(b.N, 0, 0, 0, 0, "k-a", 4.5);
  b.s2 = line(b.N, 0, 0, 0, 0, "k-ink", 8);
  b.s2L = lab(b.N, 0, 0, "second écran", "op-s s-c", "middle", 22);
  b.sp = E("circle", { r: 13, class: "s-a" }, b.N);
  b.spL = lab(b.N, 0, 0, "rouge", "op-l s-a op-halo", "end", 26);
  b.n2 = lab(b.N, 0, 0, "second prisme", "op-s s-c", "middle", 22);
  /* la bande de 300 à 900 nm */
  b.X = E("g", {}, g);
  b.xAx = line(b.X, 100, 330, 900, 330, "k-ink", 5);
  b.xT = []; for (let k = 0; k <= 6; k++) b.xT.push([line(b.X, 0, 0, 0, 0, "k-ink", 3), lab(b.X, 0, 0, String(300 + k * 100), "t-sous s-c", "middle", 22)]);
  b.xU = lab(b.X, 500, 410, "longueur d’onde dans le vide, *λ*_{0} (nm)", "op-s s-c", "middle", 22);
  b.xR = E("g", {}, b.X);
  b.xB = [SPECTRE.bas, SPECTRE.haut].map(() => ({ l: line(b.xR, 0, 0, 0, 0, "k-a", 4, { "stroke-dasharray": "8 6" }), t: lab(b.xR, 0, 0, "", "op-l s-a op-halo", "middle", 26) }));
  b.xC = lab(b.xR, 0, 0, "", "op-s s-ink", "middle", 22);   // l'ordre des couleurs, en une ligne : aucune frontière chiffrée
  b.xUV = lab(b.xR, 0, 0, "ultraviolet", "op-s s-c", "middle", 22);
  b.xIR = lab(b.xR, 0, 0, "infrarouge", "op-s s-c", "middle", 22);
  b.xJ = [SPECTRE.jaune21, SPECTRE.jaune23].map((x, i) => ({ m: E("circle", { r: 8, class: "s-ink" }, b.xR), t: lab(b.xR, 0, 0, `jaune, ${fr(nm(x), 0)} nm (${i ? "2023 R" : "2021 N"})`, "op-s s-ink", "start", 22) }));
  b.g.appendChild(b.rays[0]);   // le rayon rouge est tracé en dernier : il reste lisible au-dessus des rayons gris
}

export function renderPrisme(sc, p) {
  const b = sc.pr;
  const O = sc.O, setL = O.setL, setT = O.setT, setFx = O.setFx, pathD = O.pathD;
  const sh = (e, o) => { e.style.opacity = o; };
  const axe = p.axe > 0.5;
  sh(b.N, 0);                                                   // la planche de Newton : jamais dans la bande des longueurs d'onde
  sh(b.g, axe ? 0 : 1); sh(b.X, axe ? 1 : 0);
  if (axe) {
    const X = (lam) => 100 + ((lam - SPECTRE.axeMin) / (SPECTRE.axeMax - SPECTRE.axeMin)) * 800, yb = 330;
    b.xT.forEach(([t, l], k) => { const x = X(SPECTRE.axeMin + k * 100e-9); setL(t, x, yb - 9, x, yb + 9); setT(l, x, yb + 40); });
    const r = p.axeR; sh(b.xR, r);
    b.xB.forEach((q, i) => { const x = X(i ? SPECTRE.haut : SPECTRE.bas); setL(q.l, x, yb - 70, x, yb + 6); setT(q.t, x, yb - 84); setFx(q.t, `${fr(nm(i ? SPECTRE.haut : SPECTRE.bas), 0)} nm`); });
    setT(b.xC, (X(SPECTRE.bas) + X(SPECTRE.haut)) / 2, yb - 122); setFx(b.xC, "ordre des couleurs : " + SPECTRE.couleurs.join(", "));
    setT(b.xUV, (X(SPECTRE.axeMin) + X(SPECTRE.bas)) / 2, yb + 78); setT(b.xIR, (X(SPECTRE.haut) + X(SPECTRE.axeMax)) / 2 + 6, yb + 78);
    b.xJ.forEach((q, i) => { const x = X(i ? SPECTRE.jaune23 : SPECTRE.jaune21); q.m.setAttribute("cx", x.toFixed(1)); q.m.setAttribute("cy", yb); setT(q.t, x - 4, yb + 130 + i * 36); });
    return;
  }
  /* le prisme, la lumière entrante */
  const A = PRISME.A, phi = PRISME.phi, E0 = [290, 200];
  const g1 = prismeGeom(E0, phi, A, 70, 70);
  b.P1.setAttribute("points", g1.poly.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" ")); sh(b.P1, 1);
  const cp = Math.cos(rad(phi)), sp = Math.sin(rad(phi)), S0 = [E0[0] - 226 * cp, E0[1] + 226 * sp];
  setL(b.in, S0[0], S0[1], E0[0], E0[1]); setL(b.inP, E0[0], E0[1], g1.Q[0], g1.Q[1]);
  setT(b.srcL, S0[0] - 4, S0[1] - 24); setFx(b.srcL, "lumière blanche"); 
  /* les rayons émergents : sept radiations, du rouge (800 nm) au violet (400 nm) */
  const lams = [0, 1, 2, 3, 4, 5, 6].map((k) => PRISME.lamR + ((PRISME.lamV - PRISME.lamR) * k) / 6);
  const N2 = p.p2 > 0.5;
  const red = rad(prismeGeom(E0, phi, A, 70, 70).sortie(nDe(lams[0])));
  const xEnd = N2 ? g1.Q[0] + 100 : g1.Q[0] + (560 - g1.Q[1]) / Math.tan(-red);   // la planche, ou l'écran où le rouge arrive à y = 560
  const xScr = g1.Q[0] + (520 - g1.Q[1]) / Math.tan(-red);
  const XE = N2 ? xEnd : xScr;
  const hit = lams.map((l) => { const a = rad(g1.sortie(nDe(l))); return [XE, g1.Q[1] - (XE - g1.Q[0]) * Math.tan(a)]; });
  b.rays.forEach((r, k) => {
    const f = N2 && k > 0 ? Math.min(p.ray, 1) : p.ray;
    setL(r, g1.Q[0], g1.Q[1], g1.Q[0] + (hit[k][0] - g1.Q[0]) * f, g1.Q[1] + (hit[k][1] - g1.Q[1]) * f);
    sh(r, p.ray > 0.001 ? 1 : 0);
    /* le code de couleur est le même d'une étape à l'autre : l'accent (rouge) désigne le rouge, jamais le violet */
    const rouge = k === 0 && (N2 || p.ecr > 0.5), violet = k === 6 && p.ecr > 0.5 && !N2;
    r.setAttribute("class", rouge ? "k-a" : violet ? "k-ink" : "k-dim"); r.setAttribute("stroke-width", rouge || violet ? 5 : 3.2);
  });
  if (!N2) {
    setL(b.scr, XE, 440, XE, 635); sh(b.scr, 1); setT(b.scrL, XE, 424); sh(b.scrL, 1);
    setL(b.band, XE, hit[0][1], XE, hit[6][1]); sh(b.band, p.ecr);
    setT(b.lR, XE + 22, hit[0][1] + 8); setT(b.lV, XE + 22, hit[6][1] + 8); sh(b.lR, p.ecr); sh(b.lV, p.ecr);
  } else { sh(b.scr, 0); sh(b.scrL, 0); sh(b.band, 0); sh(b.lR, 0); sh(b.lV, 0); }
  /* Newton : la planche percée au rouge, le second prisme à l'envers, le second écran */
  sh(b.N, N2 ? 1 : 0);
  if (N2) {
    const yr = hit[0][1], trou = 8;
    b.pl[0].setAttribute("x", (XE - 6).toFixed(1)); b.pl[0].setAttribute("y", (yr - 150).toFixed(1)); b.pl[0].setAttribute("height", (150 - trou).toFixed(1));
    b.pl[1].setAttribute("x", (XE - 6).toFixed(1)); b.pl[1].setAttribute("y", (yr + trou).toFixed(1)); b.pl[1].setAttribute("height", 130);
    setT(b.plL, XE, yr - 164);
    const dir = g1.sortie(nDe(NEWTON.lam)), dr = rad(dir);
    const E2 = [XE + 120 * Math.cos(dr), yr - 120 * Math.sin(dr)];
    const g2 = prismeGeom(E2, dir, A, 50, 50, true, true);
    b.P2.setAttribute("points", g2.poly.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" "));
    setT(b.n2, E2[0] + 20, E2[1] - 100);
    setL(b.r1, XE, yr, g2.Q[0], g2.Q[1]);
    const d2 = rad(g2.sortie(nDe(NEWTON.lam))), X2 = 880, y2 = g2.Q[1] - (X2 - g2.Q[0]) * Math.tan(d2);
    const f = p.ecr;
    setL(b.r2, g2.Q[0], g2.Q[1], g2.Q[0] + (X2 - g2.Q[0]) * f, g2.Q[1] + (y2 - g2.Q[1]) * f);
    setL(b.s2, X2, y2 - 90, X2, y2 + 90); setT(b.s2L, X2 - 30, y2 - 106);
    b.sp.setAttribute("cx", X2); b.sp.setAttribute("cy", y2.toFixed(1)); setT(b.spL, X2 - 24, y2 + 44);
    sh(b.r2, f > 0.001 ? 1 : 0); sh(b.sp, f > 0.99 ? 1 : 0); sh(b.spL, f > 0.99 ? 1 : 0);
  }
}
