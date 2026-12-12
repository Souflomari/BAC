/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Mouvement plan : le projectile », deuxième partie : `droite`, copiée de celle de « Les lois de Newton »
 * (le tracé d'une grille et de droites), avec UN jeu nouveau : `vxvy`, deux panneaux côte à côte, v_x(t) et v_y(t)
 * d'un même tir, sur un quadrillage de 0,2 s × 3 m·s⁻¹. Les jeux `banc`, `xt2`, `bac24`, `bac22` ne sont pas copiés.
 * La disposition est celle d'un document de bac (deux courbes de v_x et v_y) ; elle n'est attribuée à aucun sujet.
 *
 * Paramètres : pt (les points lus : (0 ; v_x), (0 ; v_y) et le zéro de v_y) · tri (le triangle de la pente de v_y) ·
 * tit, sub (titre, sous-titre) · lect (texte sous la figure).
 */
import { fr, GR, GR_T0 } from "./mouvement-plan-outils";
import { outilsDessin } from "./mouvement-plan-dessin";

export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;
  const D = outilsDessin(ctx);
  const { L } = D;
  const TMAX = 1.4, VMAX = 15;
  const PAN = [{ x0: 95, x1: 470, nom: "*v*_{x} (m·s^{−1})" }, { x0: 585, x1: 960, nom: "*v*_{y} (m·s^{−1})" }];
  const Y0 = 560, Y1 = 190;
  const dash = (g, x1, y1, x2, y2) => E("line", { x1, y1, x2, y2, class: "k-a", "stroke-width": 3.2, "stroke-dasharray": "8 7", "stroke-linecap": "round" }, g);

  scene("droite", {
    p: { jeu: "vxvy", tit: "", sub: "", pt: 0, tri: 0, lect: "" },
    build(g) {
      this.ti = titre(g, "", "");
      const cadre = PAN.map((P, k) => {
        const X = (t) => P.x0 + (t / TMAX) * (P.x1 - P.x0), Y = (v) => Y0 - (v / VMAX) * (Y0 - Y1);
        const gg = E("g", {}, g);
        for (let i = 1; i <= Math.round(TMAX / GR.ptT); i++) L(gg, "k-ink", 1.3, X(i * GR.ptT), Y0, X(i * GR.ptT), Y1).style.opacity = 0.28;
        for (let j = 1; j <= VMAX / GR.ptV; j++) L(gg, "k-ink", 1.3, P.x0, Y(j * GR.ptV), P.x1, Y(j * GR.ptV)).style.opacity = 0.28;
        L(gg, "k-ink", 3, P.x0, Y0, P.x1 + 12, Y0); L(gg, "k-ink", 3, P.x0, Y0, P.x0, Y1 - 12);
        for (let i = 0; i <= Math.round(TMAX / GR.ptT); i += 2) { const v = i * GR.ptT; L(gg, "k-ink", 2.5, X(v), Y0, X(v), Y0 + 8); lab(gg, X(v), Y0 + 34, fr(v, v % 1 ? 1 : 0), "nw-s s-ink", "middle", 22); }
        for (let j = 0; j <= VMAX / GR.ptV; j++) { const v = j * GR.ptV; L(gg, "k-ink", 2.5, P.x0 - 8, Y(v), P.x0, Y(v)); lab(gg, P.x0 - 14, Y(v) + 7, fr(v, 0), "nw-s s-ink", "end", 22); }
        lab(gg, P.x1 + 6, Y0 + 66, "*t* (s)", "nw-l s-ink", "end", 24);
        lab(gg, P.x0 - 4, Y1 - 26, P.nom, "nw-l s-ink", "start", 24);
        return { X, Y };
      });
      this.cadre = cadre;
      const [A, B] = cadre;
      L(this.g0 = E("g", {}, g), "k-ink", 5, A.X(0), A.Y(GR.vx), A.X(GR_T0 + 0.2), A.Y(GR.vx));
      L(this.g0, "k-ink", 5, B.X(0), B.Y(GR.vy0), B.X(GR_T0), B.Y(0));
      this.pts = E("g", {}, g);
      [[A, 0, GR.vx], [B, 0, GR.vy0], [B, GR_T0, 0]].forEach(([c, t, v]) => E("circle", { cx: c.X(t), cy: c.Y(v), r: 10, class: "s-a" }, this.pts));
      this.tri = E("g", {}, g);
      dash(this.tri, B.X(0), B.Y(GR.vy0), B.X(GR_T0), B.Y(GR.vy0)); dash(this.tri, B.X(GR_T0), B.Y(GR.vy0), B.X(GR_T0), B.Y(0));
      lab(this.tri, B.X(GR_T0 / 2), B.Y(GR.vy0) - 14, `Δ*t* = ${fr(GR_T0, 1)} s`, "nw-l s-ink", "middle", 24);
      lab(this.tri, B.X(GR_T0) + 12, B.Y(GR.vy0 / 2) + 8, `Δ*v*_{y} = ${fr(-GR.vy0, 0)} m·s^{−1}`, "nw-l s-ink", "start", 24);
      this.lect = lab(g, 500, 668, "", "nw-g s-ink", "middle", 28);
    },
    render() {
      const p = this.p;
      show(this.pts, p.pt); show(this.tri, p.tri);
      setFx(this.lect, p.lect || ""); this.lect.style.opacity = p.lect ? 1 : 0;
      this.ti.set(p.tit, p.sub);
    },
  });
}
