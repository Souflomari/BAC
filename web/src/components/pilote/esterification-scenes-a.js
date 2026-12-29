/* eslint-disable */
// @ts-nocheck
/**
 * Scènes d'« Estérification et hydrolyse », première partie :
 *   - `courbe` : n(ester) en fonction du temps. Jeu `est` (la courbe de la leçon, un MODÈLE, la figure le dit), jeux
 *     `b23` et `b13` (les courbes des sujets 2023 N et 2013 R, redessinées) ;
 *   - `leviers` : le ballon du parfumeur et ses quatre gestes, rangés ensuite en « plus tôt » et « plus loin ».
 */
import {
  N0, X_EQ, T_FIN, B_EXCES, xt, xCata, xChaud, xExces, xEau, nEsterHydro, xEq, xModele, KV, T_FROID, T_CHAUD,
  R_CURSEUR, B23, B13, fr,
} from "./esterification-outils";

export function scenesA(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;

  const X0 = 120, X1 = 930, Y0 = 590, Y1 = 150;
  const L = (parent, cls, w, x1, y1, x2, y2, extra = {}) => E("line", { class: cls, "stroke-width": w, "stroke-linecap": "round", x1, y1, x2, y2, ...extra }, parent);
  const chemin = (fn, a, b, X, Y, n = 150) => { let d = ""; for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n; d += (i ? "L" : "M") + X(t).toFixed(1) + " " + Y(fn(t)).toFixed(1); } return d; };

  /** une flèche horizontale : la pointe, petite, a la couleur du trait */
  const fleche = (parent, c, x1, x2, y) => { const s = x2 > x1 ? 1 : -1; L(parent, `k-${c}`, 5, x1, y, x2 - 14 * s, y); E("path", { d: `M${x2} ${y}l${-18 * s} -9v18z`, class: `s-${c}` }, parent); };

  scene("courbe", {
    p: {
      jeu: "est", tit: "", sub: "",
      t: 0, pal: 0, pts: 0, b2: 0, dyn: 0, eg: 0, ghost: 0, tr: 0, cat: 0, tc: 0, ch: 0, exc: 0, xv: 0, bx: 2, cur: 0, eau: 0,
      lect: 0, deux: 0, xq: 0,
    },
    build(g) {
      this.ti = titre(g, "", "");

      /* ================= jeu est ================= */
      const A = this.A = E("g", {}, g);
      const X = this.X = (t) => X0 + (t / T_FIN) * (X1 - X0), Y = this.Y = (n) => Y0 - n * (Y0 - Y1);
      for (let t = 0; t <= T_FIN; t++) { const l = L(A, "k-dim", 1.1, X(t), Y0, X(t), Y1); l.style.opacity = 0.28; }
      for (let i = 0; i <= 10; i++) { const l = L(A, "k-dim", i % 5 ? 0.9 : 1.6, X0, Y(i / 10), X1, Y(i / 10)); l.style.opacity = i % 5 ? 0.22 : 0.4; }
      L(A, "k-dim", 2.5, X0, Y0, X1 + 14, Y0); L(A, "k-dim", 2.5, X0, Y0, X0, Y1 - 14);
      for (let t = 1; t <= T_FIN; t++) lab(A, X(t), Y0 + 30, fr(t, 0), "eh-s s-c", "middle", 24);
      for (const v of [0, 0.5, 1]) lab(A, X0 - 14, Y(v) + 8, fr(v, v === 0.5 ? 1 : 0), "eh-s s-c", "end", 24);
      lab(A, X1 + 10, Y0 + 62, "temps (mois)", "eh-s s-c", "end", 24);
      lab(A, X0 - 40, Y1 - 24, "ester (mol)", "eh-s s-c", "start", 24);
      this.note = lab(A, X0, Y0 + 62, "courbe de la leçon (modèle)", "eh-s s-c", "start", 22);

      /* la zone où le doigt trace */
      this.zone = E("rect", { x: X0 - 20, y: Y1 - 10, width: X1 - X0 + 40, height: Y0 - Y1 + 20, class: "eh-zone" }, A);

      this.pal = E("g", {}, A);
      L(this.pal, "k-a", 2.5, X0, Y(X_EQ), X1, Y(X_EQ), { "stroke-dasharray": "10 7" });
      this.palT = lab(this.pal, X1 - 6, Y(X_EQ) - 14, `${fr(X_EQ, 2)} mol`, "eh-l s-a", "end", 28);

      this.main = E("path", { class: "k-ink nofill", "stroke-width": 5, "stroke-linejoin": "round" }, A);
      this.mainT = lab(A, X(2.3), Y(X_EQ) + 46, "", "eh-s s-ink", "start", 24);
      this.p1 = E("circle", { r: 8, class: "s-ink" }, A);
      this.p1T = lab(A, X0 + 24, Y(0.05) - 24, "un jour : 0,05 mol", "eh-s s-ink", "start", 24);

      /* le second ballon */
      this.h = E("path", { class: "k-a nofill", "stroke-width": 5 }, A);
      this.hT = lab(A, X(1.3), Y(0.93), "départ : ester + eau", "eh-s s-a", "start", 24);

      /* la courbe de l'élève et les variantes */
      this.tr = E("path", { class: "eh-trace" }, A);
      this.trT = lab(A, X(3.4), Y(0.24), "en points : ta courbe", "eh-s s-c", "start", 24);
      this.ghT = lab(A, X(3.4), Y(0.13), "en tirets : sans catalyseur", "eh-s s-c", "start", 24);
      this.cat = E("path", { class: "k-a nofill", "stroke-width": 5 }, A);
      this.catT = lab(A, X(1.05), Y(0.4), "en trait plein : avec acide sulfurique", "eh-s s-a", "start", 24);
      this.ch = E("path", { class: "k-a nofill", "stroke-width": 5 }, A);
      this.chT = lab(A, X(1.2), Y(0.82), `à ${fr(T_CHAUD, 0)} °C`, "eh-l s-a", "start", 28);
      this.frT = lab(A, X(1.6), Y(0.36), `à ${fr(T_FROID, 0)} °C`, "eh-l s-ink", "start", 28);
      this.exc = E("path", { class: "k-a nofill", "stroke-width": 5 }, A);
      this.excL = L(A, "k-a", 2, X0, 0, X1, 0, { "stroke-dasharray": "4 8" });
      this.excT = lab(A, X1 - 6, 0, "", "eh-l s-a", "end", 28);
      this.eau = E("path", { class: "k-a nofill", "stroke-width": 5 }, A);
      this.eauT = lab(A, X(0.5), Y(0.9), "eau retirée à mesure", "eh-s s-a", "start", 24);
      this.un = L(A, "k-dim", 2, X0, Y(1), X1, Y(1), { "stroke-dasharray": "3 6" });

      /* les deux sens au palier */
      this.dyn = E("g", {}, A);
      fleche(this.dyn, "ink", X(3.4), X(5.2), Y(X_EQ) - 56);
      fleche(this.dyn, "a", X(5.2), X(3.4), Y(X_EQ) + 56);
      lab(this.dyn, X(4.3), Y(X_EQ) - 88, "estérification", "eh-l s-ink", "middle", 28);
      lab(this.dyn, X(4.3), Y(X_EQ) + 96, "hydrolyse", "eh-l s-a", "middle", 28);
      this.egT = lab(A, X(3.9), Y(0.2), "même vitesse : quantités constantes", "eh-l s-ink", "middle", 28);

      /* ================= jeu b23 ================= */
      const B = this.B = E("g", {}, g);
      const Xb = (t) => X0 + (t / B23.cadre) * (X1 - X0), Yb = (n) => Y0 - n * (Y0 - Y1);
      for (let t = 0; t <= B23.cadre; t += 1) { const maj = t % 5 === 0, l = L(B, "k-dim", maj ? 1.4 : 0.7, Xb(t), Y0, Xb(t), Y1); l.style.opacity = maj ? 0.4 : 0.16; }
      for (let i = 0; i <= 20; i++) { const maj = i % 4 === 0, l = L(B, "k-dim", maj ? 1.4 : 0.7, X0, Yb(i * 0.05), X1, Yb(i * 0.05)); l.style.opacity = maj ? 0.4 : 0.16; }
      L(B, "k-dim", 2.5, X0, Y0, X1 + 14, Y0); L(B, "k-dim", 2.5, X0, Y0, X0, Y1 - 14);
      for (let t = 5; t <= B23.cadre; t += 5) lab(B, Xb(t), Y0 + 30, fr(t, 0), "eh-s s-c", "middle", 24);
      for (const v of [0, 0.2, 0.4, 0.6, 0.8, 1]) lab(B, X0 - 14, Yb(v) + 8, fr(v, v % 1 ? 1 : 0), "eh-s s-c", "end", 24);
      lab(B, X1 + 10, Y0 + 62, "*t* (h)", "eh-s s-c", "end", 24);
      lab(B, X0 - 40, Y1 - 24, "*n*_{a} (mol)", "eh-s s-c", "start", 24);
      E("path", { d: chemin((t) => B23.na(t, B23.T1), 0, B23.cadre, Xb, Yb, 200), class: "k-ink nofill", "stroke-width": 4 }, B);
      E("path", { d: chemin((t) => B23.na(t, B23.T2), 0, B23.cadre, Xb, Yb, 200), class: "k-ink nofill", "stroke-width": 4 }, B);
      lab(B, Xb(2.2), Yb(B23.na(2.2, B23.T1)) + 36, "C_{1}", "eh-l s-ink", "end", 28);
      lab(B, Xb(7), Yb(B23.na(7, B23.T2)) - 12, "C_{2}", "eh-l s-ink", "start", 28);
      this.bP = E("g", {}, B);
      L(this.bP, "k-a", 2.5, X0, Yb(B23.neq), X1, Yb(B23.neq), { "stroke-dasharray": "10 7" });
      lab(this.bP, X1 - 6, Yb(B23.neq) + 34, `palier : ${fr(B23.neq, 2)} mol d’acide`, "eh-l s-a", "end", 28);
      this.bC = E("g", {}, B);
      lab(this.bC, Xb(10), Yb(0.7), "C_{1} : palier atteint d’abord", "eh-l s-a", "start", 28);
      lab(this.bC, Xb(10), Yb(0.6), "mêmes paliers", "eh-l s-a", "start", 28);

      /* ================= jeu b13 ================= */
      const C = this.C = E("g", {}, g);
      const Xc = (t) => X0 + (t / B13.tmax) * (X1 - X0), Yc = (x) => Y0 - (x / B13.xmax) * (Y0 - Y1);
      for (let t = 0; t <= B13.tmax; t += 5) { const maj = t % 20 === 0, l = L(C, "k-dim", maj ? 1.4 : 0.7, Xc(t), Y0, Xc(t), Y1); l.style.opacity = maj ? 0.4 : 0.18; }
      for (let x = 0; x <= B13.xmax; x += 2) { const maj = x % 10 === 0, l = L(C, "k-dim", maj ? 1.4 : 0.7, X0, Yc(x), X1, Yc(x)); l.style.opacity = maj ? 0.4 : 0.14; }
      L(C, "k-dim", 2.5, X0, Y0, X1 + 14, Y0); L(C, "k-dim", 2.5, X0, Y0, X0, Y1 - 14);
      for (let t = 20; t <= 80; t += 20) lab(C, Xc(t), Y0 + 30, fr(t, 0), "eh-s s-c", "middle", 24);
      for (let x = 0; x <= B13.xmax; x += 20) lab(C, X0 - 14, Yc(x) + 8, fr(x, 0), "eh-s s-c", "end", 24);
      lab(C, X1 + 10, Y0 + 62, "*t* (min)", "eh-s s-c", "end", 24);
      lab(C, X0 - 40, Y1 - 24, "*x* (mmol)", "eh-s s-c", "start", 24);
      let d = ""; B13.pts.forEach(([t, x], i) => { d += (i ? "L" : "M") + Xc(t).toFixed(1) + " " + Yc(x).toFixed(1); });
      E("path", { d, class: "k-ink nofill", "stroke-width": 4, "stroke-linejoin": "round" }, C);
      this.cP = E("g", {}, C);
      L(this.cP, "k-a", 2.5, X0, Yc(B13.xf), X1, Yc(B13.xf), { "stroke-dasharray": "10 7" });
      lab(this.cP, X1 - 6, Yc(B13.xf) - 14, `*x*_{éq} = ${fr(B13.xf, 0)} mmol`, "eh-l s-a", "end", 28);
    },
    render() {
      const p = this.p, X = this.X, Y = this.Y;
      show(this.A, p.jeu === "est" ? 1 : 0); show(this.B, p.jeu === "b23" ? 1 : 0); show(this.C, p.jeu === "b13" ? 1 : 0);
      this.ti.set(p.tit, p.sub);
      show(this.bP, clamp(p.lect, 0, 1)); show(this.cP, clamp(p.lect, 0, 1)); show(this.bC, clamp(p.deux, 0, 1));
      if (p.jeu !== "est") return;
      const u = clamp(p.t, 0, 1);
      // une courbe tracée jusqu'à la date u (0 à 1) ; `vide` : aucun chemin
      const trace = (el, fn, v) => { el.setAttribute("d", v > 0.001 ? chemin(fn, 0, T_FIN * clamp(v, 0, 1), X, Y) : ""); show(el, v > 0.001 ? 1 : 0); };
      trace(this.main, xt, u);
      this.main.setAttribute("class", p.ghost > 0.5 ? "eh-fantome nofill" : "k-ink nofill");
      show(this.ghT, p.ghost > 0.5 && p.tr > 0.5 ? 1 : 0);
      show(this.pal, clamp(p.pal, 0, 1));
      this.mainT.textContent = "";
      show(this.p1, clamp(p.pts, 0, 1)); show(this.p1T, clamp(p.pts, 0, 1));
      this.p1.setAttribute("cx", X(1 / 30).toFixed(1)); this.p1.setAttribute("cy", Y(xt(1 / 30)).toFixed(1));
      trace(this.h, nEsterHydro, p.b2); show(this.hT, clamp(p.b2 * 3 - 2, 0, 1));
      // la courbe de l'élève
      const v = this.trVals;
      let d = "";
      if (v && p.tr > 0.01) { let leve = true; v.forEach((w, i) => { if (w == null) { leve = true; return; } d += (leve ? "M" : "L") + X((T_FIN * i) / (v.length - 1)).toFixed(1) + " " + Y(w).toFixed(1); leve = false; }); }
      this.tr.setAttribute("d", d); show(this.tr, clamp(p.tr, 0, 1)); show(this.trT, d && p.cat > 0.9 ? 1 : 0);
      trace(this.cat, xCata, p.cat); show(this.catT, clamp(p.cat * 3 - 2, 0, 1));
      trace(this.ch, xChaud, p.ch); show(this.chT, clamp(p.ch * 3 - 2, 0, 1)); show(this.frT, clamp(p.tc, 0, 1));
      const b = p.bx;
      const xb = (t) => xModele(t, KV, N0, b);
      trace(this.exc, xb, p.exc);
      const yb = Y(xEq(N0, b));
      this.excL.setAttribute("y1", yb.toFixed(1)); this.excL.setAttribute("y2", yb.toFixed(1)); show(this.excL, p.exc > 0.95 ? 1 : 0);
      // près du haut de la grille, l’étiquette passe sous la courbe
      this.excT.setAttribute("y", (xEq(N0, b) > 0.85 ? yb + 40 : yb - 14).toFixed(1));
      const excNom = `${fr(b, b % 1 ? 1 : 0)} mol d’alcool`;
      setFx(this.excT, p.xv > 0.5 ? `${excNom} : ${fr(xEq(N0, b), 2)} mol` : excNom);
      show(this.excT, p.exc > 0.95 ? 1 : 0);
      trace(this.eau, xEau, p.eau); show(this.eauT, clamp(p.eau * 3 - 2, 0, 1)); show(this.un, clamp(p.eau, 0, 1));
      show(this.dyn, clamp(p.dyn, 0, 1)); show(this.egT, clamp(p.eg, 0, 1));
      // le zéro du palier cède sa place quand une autre courbe passe dessus
      show(this.palT, p.exc > 0.5 || p.dyn > 0.5 ? 0 : 1);
      // la courbe rouge monte plus haut : l'ancien palier passe au noir
      this.palT.setAttribute("class", p.eau > 0.5 ? "eh-l s-ink" : "eh-l s-a");
    },
  });

  /* ---------- le ballon du parfumeur et ses quatre gestes ---------- */
  const GESTES = [
    ["chauffer", 0],
    ["ajouter un catalyseur", 0],
    ["doubler l’alcool", 1],
    ["enlever l’eau", 1],
  ];
  scene("leviers", {
    p: { rang: 0, mois: 1 },
    build(g) {
      this.ti = titre(g, "", "");
      E("path", { d: "M448 128 h104 v10 h-10 v54 a78 78 0 1 1 -84 0 v-54 h-10 z", class: "eh-verre" }, g);
      E("path", { d: "M430 290 a78 78 0 0 0 140 0 z", class: "f-a reg" }, g);
      lab(g, 30, 190, `${fr(N0, 2)} mol d’acide`, "eh-l s-ink", "start", 30);
      lab(g, 30, 236, `${fr(N0, 2)} mol d’alcool`, "eh-l s-ink", "start", 30);
      this.apres = lab(g, 970, 190, "des mois plus tard :", "eh-s s-c", "end", 26);
      this.res = lab(g, 970, 236, `${fr(X_EQ, 2)} mol d’ester`, "eh-l s-a", "end", 30);
      this.res2 = lab(g, 970, 278, "et plus rien ne bouge", "eh-s s-c", "end", 26);
      this.colG = E("g", {}, g);
      lab(this.colG, 250, 420, "arriver plus tôt", "eh-t s-ink", "middle", 30);
      lab(this.colG, 750, 420, "aller plus loin", "eh-t s-a", "middle", 30);
      fleche(this.colG, "ink", 160, 340, 446);
      fleche(this.colG, "a", 660, 840, 446);
      this.c = GESTES.map(([nom, col], i) => {
        const gg = E("g", {}, g);
        E("rect", { x: -200, y: -38, width: 400, height: 76, rx: 6, class: "cell" }, gg);
        lab(gg, 0, 11, nom, "eh-l s-ink", "middle", 30);
        // au départ, une seule pile, mêlée : rien n'y range les gestes avant le verdict
        const depart = [424, 584, 504, 664][i], fin = [col ? 750 : 250, 500 + (i % 2) * 96];
        return { gg, depart, fin };
      });
    },
    render() {
      const k = clamp(this.p.rang, 0, 1);
      this.ti.set("Le ballon du parfumeur", "");
      show(this.colG, clamp(k * 5 - 4, 0, 1)); // une fois les cartes posées
      this.c.forEach(({ gg, depart, fin }, i) => {
        // pendant le rangement, les cartes passent par deux rangées distinctes : aucune n'en couvre une autre
        // d'abord on écarte (les hauteurs restent distinctes), puis on aligne : aucune carte n'en couvre une autre
        const a = clamp(k * 2, 0, 1), b = clamp(k * 2 - 1, 0, 1);
        const x = 500 + (fin[0] - 500) * a, y = depart + (fin[1] - depart) * b;
        gg.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      });
    },
  });
}
