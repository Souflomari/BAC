/* eslint-disable */
// @ts-nocheck
/**
 * Deux scènes de « Hérédité liée au sexe et codominance » :
 *   · `rencontre` : copie de celle de `transmission` (transmission-scenes-d.js), le cas reçu en paramètre : la
 *     femelle X^R X^r et le mâle X^R Y ; chaque case naît de la rencontre de deux gamètes qui glissent de leurs bords ;
 *   · `fecond` : les gonosomes en bâtonnets (copie adaptée du panneau de fécondation de `genetique-humaine`),
 *     X long, Y court. `u` 0 → 1 : une copie de chaque gonosome glisse des parents vers la fille et vers le fils.
 *     `seul` : un mâle seul ; `al` 0 → 1 : la lettre se pose sur son X et le génotype s'écrit ; `deux` 0 → 1 : le
 *     mâle glisse à gauche, un second, porteur de l'autre allèle, apparaît à droite.
 * Rien n'est écrit en dur : génotypes et phénotypes viennent de heredite-sexe-outils.js.
 */
export function scenesB(ctx, O, D) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const lisse = (t) => t * t * (3 - 2 * t);
  const f1 = (v) => Number(v).toFixed(1);

  /* ---------- la rencontre des gamètes ---------- */
  const GX = 230, GY = 226, CW = 360, CH = 190, HX = 214, YG = 206;
  const cxOf = (ci) => GX + ci * CW + CW / 2, cyOf = (ri) => GY + ri * CH + CH / 2;
  scene("rencontre", {
    p: { c0: 0, c1: 0, c2: 0, c3: 0, man: 0 },
    manual: new Set(), onCell: null,
    build(g) {
      this.ti = titre(g, "Échiquier de croisement", "les mouches de la F₁, croisées entre elles"); this.ti.T.setAttribute("y", 72); this.ti.S.setAttribute("y", 104);
      fx(g, cxOf(0) + CW / 2, 142, "gamètes du mâle ♂", "t-lab s-dim", "middle", 29);
      fx(g, HX, YG - 2, "femelle ♀", "t-lab s-dim", "end", 29);
      this.colH = D.cols.map((c, ci) => fx(g, cxOf(ci), YG, `${c.pl} ${c.t}`, "t-lab2 s-ink", "middle", 38));
      this.rowH = D.rows.map((r, ri) => fx(g, HX, cyOf(ri) + 14, `${r.pl} ${r.t}`, "t-lab2 s-ink", "end", 38));
      this.cells = D.cells.map((x, i) => {
        const cg = E("g", { style: "cursor:pointer" }, g), cx = cxOf(x.ci), cy = cyOf(x.ri);
        E("rect", { x: f1(GX + x.ci * CW + 3), y: f1(GY + x.ri * CH + 3), width: CW - 6, height: CH - 6, rx: 8, class: "cell" }, cg);
        cg.addEventListener("click", () => { this.onCell && this.onCell(i); });
        return { geno: fx(cg, cx, cy - 6, `${x.sexe === "F" ? "♀" : "♂"} ${x.geno}`, "t-big2 s-ink", "middle", 40), phe: fx(cg, cx, cy + 48, x.phe, "t-lab2 s-c", "middle", 38) };
      });
      this.fl = D.cells.map((x) => ({ c: fx(g, 0, 0, D.cols[x.ci].t, "t-big2 s-a", "middle", 42), r: fx(g, 0, 0, D.rows[x.ri].t, "t-big2 s-a", "middle", 42) }));
    },
    render() {
      const p = this.p, man = clamp(p.man, 0, 1), actC = new Set(), actR = new Set();
      const vole = D.cells.some((x, i) => { const t = Math.max(clamp(p["c" + i], 0, 1), this.manual.has(i) ? man : 0); return t > 0.02 && t < 0.8; });
      D.cells.forEach((x, i) => {
        const t = Math.max(clamp(p["c" + i], 0, 1), this.manual.has(i) ? man : 0), c = this.cells[i], f = this.fl[i];
        const glide = lisse(clamp(t / 0.62, 0, 1)), merge = lisse(clamp((t - 0.62) / 0.2, 0, 1)), born = lisse(clamp((t - 0.82) / 0.18, 0, 1));
        const cx = cxOf(x.ci), cy = cyOf(x.ri), ecart = lerp(74, 44, merge);
        // les deux gamètes finissent côte à côte, celui de la mère à gauche (l'ordre du génotype), puis s'effacent
        f.c.setAttribute("x", f1(lerp(cx, cx + ecart, glide))); f.c.setAttribute("y", f1(lerp(YG, cy + 8, glide)));
        f.r.setAttribute("x", f1(lerp(HX - 40, cx - ecart, glide))); f.r.setAttribute("y", f1(lerp(cy + 14, cy + 8, glide)));
        const vol = clamp((glide - 0.08) * 8, 0, 1) * clamp(1 - born * 2, 0, 1);   // invisible tant qu’il double son entête
        show(f.c, vol); show(f.r, vol);
        if (t > 0.001 && t < 0.85) { actC.add(x.ci); actR.add(x.ri); }
        const ne = clamp(born * 2 - 1, 0, 1) * (vole ? 0.15 : 1); show(c.geno, ne); show(c.phe, ne);   // les cases remplies s’estompent sous un gamète en vol
      });
      this.colH.forEach((h, i) => h.setAttribute("class", `t-lab2 ${actC.has(i) ? "s-a" : "s-ink"}`));
      this.rowH.forEach((h, i) => h.setAttribute("class", `t-lab2 ${actR.has(i) ? "s-a" : "s-ink"}`));
    },
  });

  /* ---------- les gonosomes ---------- */
  const LX = 58, LY = 30;
  // un bâtonnet : X long, Y court, et sa lettre dessous
  const baton = (parent, type, k) => {
    const g = E("g", {}, parent), L = type === "X" ? LX : LY;
    E("line", { x1: 0, x2: 0, y1: -L, y2: L, class: k, "stroke-width": 13, "stroke-linecap": "round" }, g);
    E("circle", { cx: 0, cy: type === "X" ? -10 : -6, r: 8, class: `s-bg ${k}`, "stroke-width": 3 }, g);
    fx(g, 0, LX + 38, type, "t-lab2 s-ink", "middle", 34);
    return g;
  };
  const place = (g, x, y) => g.setAttribute("transform", `translate(${f1(x)} ${f1(y)})`);
  const P = { mere: { x: 250, y: 236 }, pere: { x: 750, y: 236 }, fille: { x: 250, y: 516 }, fils: { x: 750, y: 516 } };
  scene("fecond", {
    p: { u: 0, seul: 0, al: 0, deux: 0, male: null },
    build(g) {
      this.ti = titre(g, "", ""); this.ti.T.setAttribute("y", 76); this.ti.S.setAttribute("y", 110);   // sous l’étiquette, au téléphone
      this.C = E("g", {}, g); this.M = E("g", {}, g);
      const rond = (q, nom) => { E("ellipse", { cx: q.x, cy: q.y + 10, rx: 150, ry: 116, class: "cell" }, this.C); fx(this.C, q.x + (q.x < 500 ? -164 : 164), q.y - 110, nom, "t-lab2 s-ink", q.x < 500 ? "start" : "end", 34); };
      rond(P.mere, "mère ♀"); rond(P.pere, "père ♂"); rond(P.fille, "fille ♀"); rond(P.fils, "fils ♂");
      // ceux des parents restent ; une copie voyage
      const dep = { m1: [P.mere.x - 48, P.mere.y, "X", "k-a"], m2: [P.mere.x + 48, P.mere.y, "X", "k-a"], pX: [P.pere.x - 48, P.pere.y, "X", "k-ink"], pY: [P.pere.x + 48, P.pere.y, "Y", "k-ink"] };
      Object.values(dep).forEach(([x, y, t, k]) => place(baton(this.C, t, k), x, y));
      this.vol = [[dep.m1, P.fille.x - 48, P.fille.y], [dep.pX, P.fille.x + 48, P.fille.y], [dep.m2, P.fils.x - 48, P.fils.y], [dep.pY, P.fils.x + 48, P.fils.y]].map(([d, x, y]) => ({ g: baton(this.C, d[2], d[3]), a: [d[0], d[1]], b: [x, y] }));
      this.leg = fx(this.C, 500, 400, "", "t-lab s-dim", "middle", 29);
      // le mâle seul, puis un second
      this.ms = [0, 1].map(() => {
        const q = E("g", {}, this.M);
        E("ellipse", { cx: 0, cy: 0, rx: 205, ry: 170, class: "cell" }, q);
        const X = baton(q, "X", "k-ink"), Y = baton(q, "Y", "k-ink"); place(X, -66, -22); place(Y, 66, -22);
        E("line", { x1: -20, x2: 20, y1: -22, y2: -22, class: "k-a", "stroke-width": 7 }, X);
        const loc = X.lastChild, let1 = fx(q, -122, -10, "", "t-big2 s-a", "middle", 46);
        const geno = fx(q, 0, 232, "", "t-big2 s-ink", "middle", 48), phe = fx(q, 0, 290, "", "t-lab2 s-c", "middle", 38);
        return { q, loc, let1, geno, phe };
      });
    },
    render() {
      const p = this.p, s = p.seul > 0.5, u = lisse(clamp(p.u, 0, 1)), al = clamp(p.al, 0, 1), dx = lisse(clamp(p.deux, 0, 1)), M = p.male || { titre: "", l: [] };
      show(this.C, s ? 0 : 1); show(this.M, s ? 1 : 0);
      this.ti.T.setAttribute("y", s ? 100 : 76);
      this.ti.set(s ? M.titre : "Les gonosomes, des parents aux enfants", s ? "" : "schéma : X dessiné long, Y dessiné court");
      this.vol.forEach((v) => { place(v.g, lerp(v.a[0], v.b[0], u), lerp(v.a[1], v.b[1], u)); show(v.g, clamp(u * 8, 0, 1)); });
      this.ms.forEach((m, i) => {
        const d = M.l[i]; place(m.q, i ? 740 : lerp(500, 260, dx), 322);
        show(m.q, i ? clamp(dx * 2 - 1, 0, 1) : 1);
        setFx(m.let1, d ? d.a : ""); setFx(m.geno, d ? d.geno : ""); setFx(m.phe, d ? d.phe : "");
        show(m.loc, al); show(m.let1, al); show(m.geno, al); show(m.phe, al);
      });
    },
  });
}
