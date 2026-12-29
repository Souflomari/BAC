/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Les lois de Newton » (V3), troisième partie : `droite` (les graphiques en ligne droite : le banc,
 * x en fonction de t², les figures 2 des sujets 2024 R et 2022 R redessinées), `quiz` (les pièges des copies, copie
 * adaptée de la scène du même nom de « Le dipôle RC ») et `end` (ce que l'élève a compris, six lignes).
 *
 * `droite`, paramètres : jeu (banc | xt2 | bac24 | bac22) · line (0 → 1 : la droite se trace) · pt (les points lus) ·
 * tri (le triangle de la pente) · tit, sub (titre et sous-titre) · lect (texte sous la figure).
 * Jeu `banc` : Fv (N), mv (kg) : la droite v = (F/m)·t, de 0 à 2 s ; ga : la pente d'une droite fantôme (0 : aucune) ;
 * lp : la lecture de la pente écrite sur la figure.
 * Les quadrillages et les graduations sont ceux des figures imprimées (docs/sujets/_incoming/pc-spc-2024-r.md et
 * pc-spc-2022-r.md) ; la droite du jeu xt2 est un choix de la leçon.
 */
import { fr, T_BANC, XT2, S24, S22, U } from "./lois-de-newton-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesC(ctx, O, QUIZ, FIN) {
  const { E, clamp, show, scene } = ctx;
  const { setFx, titre, lab } = O;
  const D = outilsDessin(ctx);
  const { L, fleche } = D;
  const X0 = 150, X1 = 900, Y0 = 580, Y1 = 140;

  /** une grille : { xmax, xs, ymax, ys, xl(v) → texte ou "", yl(v), xt, yt, alt } */
  function grille(parent, S) {
    const X = (v) => X0 + (v / S.xmax) * (X1 - X0), Y = (v) => Y0 - (v / S.ymax) * (Y0 - Y1);
    const gg = E("g", {}, parent);
    const nx = Math.round(S.xmax / S.xs), ny = Math.round(S.ymax / S.ys);
    for (let i = 1; i <= nx; i++) { const l = L(gg, S.alt && i % 2 ? "k-dim" : "k-ink", S.alt && i % 2 ? 1.3 : 1.3, X(i * S.xs), Y0, X(i * S.xs), Y1); l.style.opacity = S.alt && i % 2 ? 0.3 : 0.28; }
    for (let j = 1; j <= ny; j++) { const l = L(gg, S.alt && j % 2 ? "k-dim" : "k-ink", 1.3, X0, Y(j * S.ys), X1, Y(j * S.ys)); l.style.opacity = S.alt && j % 2 ? 0.3 : 0.28; }
    L(gg, "k-ink", 3, X0, Y0, X1 + 14, Y0); L(gg, "k-ink", 3, X0, Y0, X0, Y1 - 14);
    for (let i = 0; i <= nx; i++) { const v = i * S.xs, tx = S.xl(v); if (tx) { L(gg, "k-ink", 2.5, X(v), Y0, X(v), Y0 + 8); lab(gg, X(v), Y0 + 34, tx, "nw-s s-ink", "middle", 22); } }
    for (let j = 0; j <= ny; j++) { const v = j * S.ys, tx = S.yl(v); if (tx) { L(gg, "k-ink", 2.5, X0 - 8, Y(v), X0, Y(v)); lab(gg, X0 - 14, Y(v) + 7, tx, "nw-s s-ink", "end", 22); } }
    lab(gg, X1 + 10, Y0 + 70, S.xt, "nw-l s-ink", "end", 24);
    lab(gg, X0 - 4, Y1 - 28, S.yt, "nw-l s-ink", "start", 24);
    return { g: gg, X, Y };
  }
  const virg = (v, d) => fr(v, d);
  const dr = (parent) => E("line", { class: "k-ink", "stroke-width": 5, "stroke-linecap": "round", pathLength: 1000, "stroke-dasharray": "1000 1000" }, parent);
  const dash = (g, x1, y1, x2, y2, cls = "k-a") => E("line", { x1, y1, x2, y2, class: cls, "stroke-width": 3.2, "stroke-dasharray": "8 7", "stroke-linecap": "round" }, g);
  const pt = (g, x, y) => E("circle", { cx: x, cy: y, r: 10, class: "s-a" }, g);
  const setLn = (l, x1, y1, x2, y2) => { l.setAttribute("x1", x1.toFixed(1)); l.setAttribute("y1", y1.toFixed(1)); l.setAttribute("x2", x2.toFixed(1)); l.setAttribute("y2", y2.toFixed(1)); };

  scene("droite", {
    p: { jeu: "banc", tit: "", sub: "", line: 1, pt: 0, tri: 0, Fv: 0.6, mv: 0.5, ga: 0, lp: 1, lect: "" },
    build(g) {
      this.ti = titre(g, "", "");
      /* le banc : v(t), deux échelles verticales (de 0,4 en 0,4 jusqu'à 2,8 ; de 2 en 2 jusqu'à 10) */
      const B1 = this.B1 = E("g", {}, g), B2 = this.B2 = E("g", {}, g);
      this.gB1 = grille(B1, { xmax: 2, xs: 0.5, ymax: 2.8, ys: 0.4, xl: (v) => virg(v, v % 1 ? 1 : 0), yl: (v) => (Math.round(v / 0.4) % 2 === 0 ? virg(v, v % 1 ? 1 : 0) : ""), xt: "*t* (s)", yt: "*v* (m·s^{−1})" });
      this.gB2 = grille(B2, { xmax: 2, xs: 0.5, ymax: 10, ys: 2, xl: (v) => virg(v, v % 1 ? 1 : 0), yl: (v) => virg(v, 0), xt: "*t* (s)", yt: "*v* (m·s^{−1})" });
      this.lB = E("line", { class: "k-ink", "stroke-width": 5, "stroke-linecap": "round" }, g);
      this.gh = E("line", { class: "k-dim", "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": "10 8" }, g);
      this.lpl = lab(g, 0, 0, "", "nw-g s-ink", "end", 28);
      this.ghl = lab(g, 0, 0, "", "nw-l s-c", "end", 24);
      /* x en fonction de t² */
      const C = this.C = E("g", {}, g);
      this.gC = grille(C, { xmax: XT2.t2, xs: 1, ymax: XT2.x, ys: 0.5, xl: (v) => virg(v, 0), yl: (v) => virg(v, v % 1 ? 1 : 0), xt: "*t*² (s²)", yt: "*x* (m)" });
      this.lC = dr(C); setLn(this.lC, this.gC.X(0), this.gC.Y(0), this.gC.X(XT2.t2), this.gC.Y(XT2.x));
      const tm = XT2.t2 / 2, xm = XT2.x / 2;
      this.pC = E("g", {}, C); pt(this.pC, this.gC.X(tm), this.gC.Y(xm)); pt(this.pC, this.gC.X(XT2.t2), this.gC.Y(XT2.x));
      this.tC = E("g", {}, C);
      dash(this.tC, this.gC.X(tm), this.gC.Y(xm), this.gC.X(XT2.t2), this.gC.Y(xm)); dash(this.tC, this.gC.X(XT2.t2), this.gC.Y(xm), this.gC.X(XT2.t2), this.gC.Y(XT2.x));
      lab(this.tC, this.gC.X((tm + XT2.t2) / 2), this.gC.Y(xm) + 40, `Δ(*t*²) = ${virg(XT2.t2 - tm, 1)} s²`, "nw-l s-ink", "middle", 24);
      lab(this.tC, this.gC.X(XT2.t2) - 16, this.gC.Y((xm + XT2.x) / 2) + 8, `Δ*x* = ${virg(XT2.x - xm, 1)} m`, "nw-l s-ink", "end", 24);
      /* sujet 2024 R, figure 2 : v(t), traits tous les 0,1 s et 0,1 m·s⁻¹, chiffrés 0,1 et 0,2 */
      const Dd = this.D = E("g", {}, g);
      this.gD = grille(Dd, { xmax: 0.6, xs: 0.1, ymax: 0.5, ys: 0.1, xl: (v) => (Math.abs(v - 0.1) < 1e-6 || Math.abs(v - 0.2) < 1e-6 ? virg(v, 1) : ""), yl: (v) => (Math.abs(v - 0.1) < 1e-6 || Math.abs(v - 0.2) < 1e-6 ? virg(v, 1) : ""), xt: "*t* (s)", yt: "*V*_{x} (m·s^{−1})" });
      this.lD = E("line", { class: "k-ink", "stroke-width": 5, "stroke-linecap": "round" }, Dd);
      setLn(this.lD, this.gD.X(0), this.gD.Y(S24.v0), this.gD.X(0.6), this.gD.Y(S24.v0 + S24.a * 0.6));
      this.pD = E("g", {}, Dd); pt(this.pD, this.gD.X(0), this.gD.Y(S24.v0)); pt(this.pD, this.gD.X(S24.tLu), this.gD.Y(S24.vLu));
      lab(this.pD, this.gD.X(S24.tLu) - 18, this.gD.Y(S24.vLu) - 16, "entre deux traits", "nw-s s-c", "end", 22);   // à gauche du point : la droite monte vers la droite, le bord de la figure est à droite
      this.tD = E("g", {}, Dd);
      dash(this.tD, this.gD.X(0), this.gD.Y(S24.v0), this.gD.X(S24.tLu), this.gD.Y(S24.v0)); dash(this.tD, this.gD.X(S24.tLu), this.gD.Y(S24.v0), this.gD.X(S24.tLu), this.gD.Y(S24.vLu));
      /* sujet 2022 R, figure 2 : x en fonction de t², six intervalles de 2/3 par axe, traits alternés, chiffrés 2 et 4 */
      const Ee = this.Ee = E("g", {}, g);
      this.gE = grille(Ee, { xmax: 4, xs: 2 / 3, ymax: 4, ys: 2 / 3, alt: true, xl: (v) => (Math.abs(v - 2) < 1e-6 || Math.abs(v - 4) < 1e-6 ? virg(v, 0) : ""), yl: (v) => (Math.abs(v - 2) < 1e-6 || Math.abs(v - 4) < 1e-6 ? virg(v, 0) : ""), xt: "*t*² (s²)", yt: "*x* (m)" });
      this.lE = dr(Ee); setLn(this.lE, this.gE.X(0), this.gE.Y(0), this.gE.X(4), this.gE.Y(4));
      this.pE = E("g", {}, Ee); pt(this.pE, this.gE.X(2), this.gE.Y(2)); pt(this.pE, this.gE.X(4), this.gE.Y(4));
      this.lect = lab(g, 500, 668, "", "nw-g s-ink", "middle", 28);
    },
    render() {
      const p = this.p, j = p.jeu;
      show(this.B1, 0); show(this.B2, 0); show(this.C, j === "xt2" ? 1 : 0); show(this.D, j === "bac24" ? 1 : 0); show(this.Ee, j === "bac22" ? 1 : 0);
      const banc = j === "banc";
      const mq = Math.max(0.25, Math.round(p.mv * 4) / 4);   // la masse ne prend que des valeurs vraies (multiples de 0,25 kg) : la pente et la masse affichées vont toujours ensemble
      const a = p.Fv / mq, vm = Math.max(a, p.ga) * T_BANC, gr = vm > 2.8 + 1e-9 ? this.gB2 : this.gB1;
      show(this.B1, banc && gr === this.gB1 ? 1 : 0); show(this.B2, banc && gr === this.gB2 ? 1 : 0);
      this.lB.style.opacity = banc ? 1 : 0; this.gh.style.opacity = banc && p.ga > 0.001 ? 1 : 0;
      if (banc) {
        setLn(this.lB, gr.X(0), gr.Y(0), gr.X(T_BANC), gr.Y(a * T_BANC));
        setLn(this.gh, gr.X(0), gr.Y(0), gr.X(T_BANC), gr.Y(p.ga * T_BANC));
        this.lpl.setAttribute("x", (gr.X(T_BANC) - 6).toFixed(1)); this.lpl.setAttribute("y", (gr.Y(a * T_BANC) - 22).toFixed(1));
        setFx(this.lpl, p.lp ? `pente : ${fr(a, a < 1 ? 2 : 1)} ${U.a}` : "");
        this.ghl.setAttribute("x", (gr.X(T_BANC) - 6).toFixed(1)); this.ghl.setAttribute("y", (gr.Y(p.ga * T_BANC) - 22).toFixed(1));
        const separe = Math.abs(a - p.ga) > 0.04 * Math.max(a, p.ga);   // « avant » ne s'écrit qu'une fois les deux courbes séparées
        setFx(this.ghl, p.ga > 0.001 && p.lp && separe ? `avant : ${fr(p.ga, p.ga < 1 ? 2 : 1)} ${U.a}` : "");
        this.lpl.style.opacity = p.lp ? 1 : 0; this.ghl.style.opacity = p.ga > 0.001 && p.lp && separe ? 1 : 0;
      } else { this.lpl.style.opacity = 0; this.ghl.style.opacity = 0; }
      const tr = clamp(p.line, 0, 1);
      this.lC.style.strokeDashoffset = 1000 * (1 - tr); this.lE.style.strokeDashoffset = 1000 * (1 - tr);
      this.lD.style.opacity = tr;
      show(this.pC, p.pt); show(this.pD, p.pt); show(this.pE, p.pt); show(this.tC, p.tri); show(this.tD, p.tri);
      setFx(this.lect, p.lect || ""); this.lect.style.opacity = p.lect ? 1 : 0;
      /* la masse affichée ne passe jamais par une valeur intermédiaire : on la double, on ne la fait pas varier */
      this.ti.set(p.tit, String(p.sub).replace("{m}", fr(mq, 2)));
    },
  });

  /* ---------- les pièges des copies ---------- */
  scene("quiz", {
    p: { qi: 0, rv: 0 },
    build(g) {
      this.ti = titre(g, "", "");
      this.big = lab(g, 500, 290, "", "nw-g s-ink", "middle", 34);
      this.sub = lab(g, 500, 350, "", "nw-l s-ink", "middle", 28);
      this.r1 = lab(g, 500, 465, "", "nw-l s-ink", "middle", 26);
      this.r2 = lab(g, 500, 518, "", "nw-l s-a", "middle", 26);
    },
    render() {
      const i = clamp(Math.round(this.p.qi), 0, QUIZ.length - 1), q = QUIZ[i];
      this.ti.set(q.titre, q.tag);
      setFx(this.big, q.big); setFx(this.sub, q.sub); setFx(this.r1, q.r1); setFx(this.r2, q.r2);
      show(this.r1, this.p.rv); show(this.r2, clamp(this.p.rv * 2 - 1, 0, 1));
    },
  });

  /* ---------- la fin : ce que l'élève a compris ---------- */
  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 150 + i * 84;
        lab(gg, 56, y + 8, String(i + 1), "nw-g s-ink", "start", 30);
        lab(gg, 100, y, l[0], "nw-l s-ink", "start", 24);
        lab(gg, 100, y + 32, l[1], "nw-s s-c", "start", 22);
        return gg;
      });
    },
    render() {
      this.items.forEach((g, i) => {
        const o = clamp(this.p.n - i, 0, 1);
        g.style.opacity = o;
        g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`);
      });
    },
  });
}
