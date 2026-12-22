/* eslint-disable */
// @ts-nocheck
/**
 * Scène `echiquier` de « Hérédité liée au sexe et codominance » : copie adaptée de celle de `transmission`
 * (transmission-scenes-b.js). Trois visages, un seul à la fois :
 *   · `crx` : le schéma d'un croisement (♀ × ♂, puis la génération obtenue). Le résultat s'écrit par sexe
 *     (`res = { f: [...], m: [...] }`, une ligne ♀ et une ligne ♂) ou sans sexe (`res = [...]`), d'une à trois
 *     classes ; une classe attendue et absente se dessine en pointillé. AVANT la réponse (`fcnt` 0), une seule
 *     case « ? » : deux lignes vides souffleraient que le sexe compte. `cr.duo` range deux croisements côte à côte ;
 *     `cr.tab` compare deux caractères, chacun par ses deux croisements réciproques ;
 *   · `grille` : l'échiquier à deux entrées, de 2 × 2 à 2 × 4, les entêtes en texte libre (rien sur le Y) ;
 *   · `gros` : le gros plan sur le pelage d'un veau.
 * Les caractères se dessinent : un œil plein (rouge) ou vide (blanc), une touffe de poils pleins ou vides ;
 * la robe rouanne mêle les deux, poil par poil, jamais une teinte moyenne. Aucune couleur écrite en dur.
 */
const TEL = typeof matchMedia === "function" ? matchMedia("(max-width: 899px)") : { matches: false };
const POIL = { rouge: "s-a", blanc: "hs-blanc k-dim", gris: "s-dim" };
/** le poil n° k d'une robe : la rouanne alterne sans motif régulier (suite fixe, la même à chaque tracé) */
const MELE = [0, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1, 0, 1, 1, 0];
const poil = (robe, k) => (robe === "rouan" ? (MELE[k % MELE.length] ? "blanc" : "rouge") : robe);

export function scenesA(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { fx, titre } = O;
  const f1 = (v) => Number(v).toFixed(1);
  const clear = (g) => { while (g.firstChild) g.removeChild(g.firstChild); };
  const ln = (parent, k, w, a) => E("line", { class: k, "stroke-width": w, "stroke-linecap": "round", ...a }, parent);

  /* ---------- les caractères, dessinés ---------- */
  const oeil = (g, x, y, r, c) => E("ellipse", { cx: x, cy: y, rx: r * 0.8, ry: r, class: `${c === "rouge" ? "s-a" : "hs-blanc"} k-ink`, "stroke-width": 3 }, g);
  const robe = (g, x, y, L, H, c, nx, ny) => {
    const px = L / nx, py = H / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const cx = x - L / 2 + px * (i + 0.5) + (j % 2 ? px * 0.25 : -px * 0.25), cy = y - H / 2 + py * (j + 0.5);
      E("rect", { x: f1(cx - px * 0.26), y: f1(cy - py * 0.42), width: f1(px * 0.52), height: f1(py * 0.84), rx: f1(px * 0.24), class: POIL[poil(c, j * nx + i + j)], "stroke-width": 1.5, transform: `rotate(14 ${f1(cx)} ${f1(cy)})` }, g);
    }
  };
  // ic : « oeil:rouge », « robe:rouan »
  const icone = (g, x, y, r, ic) => { if (!ic) return; const [t, c] = ic.split(":"); if (t === "oeil") oeil(g, x, y, r, c); else robe(g, x, y, r * 2.5, r * 1.9, c, 6, 3); };

  scene("echiquier", {
    p: { crx: 1, cr: null, fcnt: 0, grille: 0, G: null, fill: 99, phe: 1, geno: 1, cls: "", leg: 0, gros: 0 },
    build(g) {
      this.ti = titre(g, "", ""); this.ti.T.setAttribute("y", 80); this.ti.S.setAttribute("y", 112);   // au téléphone : sous l'étiquette, et le sous-titre grossi ne touche pas le titre
      this.X = E("g", {}, g); this.R = E("g", {}, g); this.Z = E("g", {}, g);
      this._cr = undefined; this._G = undefined;
      // le gros plan : un disque de pelage, poil par poil
      robe(this.Z, 500, 350, 640, 420, "rouan", 9, 5);
      E("rect", { x: 150, y: 116, width: 700, height: 470, rx: 18, class: "k-ink nofill", "stroke-width": 3 }, this.Z);
      fx(this.Z, 500, 640, "le pelage d’un veau rouan, vu de très près", "t-lab s-ink", "middle", 32);
    },
    /* une classe de la descendance : dessin, phénotype, effectif ; en pointillé si elle est attendue et absente */
    classe(g, x, y, w, it) {
      const h = it.n != null ? 92 : 76;
      E("rect", { x: f1(x - w / 2), y: f1(y - h / 2), width: w, height: h, rx: 10, class: it.abs ? "k-dim nofill" : "cell", "stroke-width": it.abs ? 2.5 : 1.5, ...(it.abs ? { "stroke-dasharray": "9 8" } : {}) }, g);
      const xi = x - w / 2 + 46, xt = it.ic ? xi + 48 : x, an = it.ic ? "start" : "middle";
      if (it.ic) { const gg = E("g", {}, g); icone(gg, xi, y, 24, it.ic); if (it.abs) gg.style.opacity = 0.45; }
      if (it.n != null) { fx(g, xt, y - 6, it.n, "t-lab2 s-ink", an, 34); fx(g, xt, y + 30, it.t, `t-lab ${it.abs ? "s-dim" : "s-ink"}`, an, 29); }
      else fx(g, xt, y + 11, it.t, "t-lab2 s-ink", an, 31);
    },
    /* la génération obtenue, dans [x0, x1], à partir de y0 : « ? » d'abord, puis les lignes */
    resultat(g, cr, x0, x1, y0) {
      const q = E("g", {}, g), r = E("g", {}, g), par = !Array.isArray(cr.res), pas = 112;
      const haut = par ? pas * 2 - 12 : 120;
      E("rect", { x: x0, y: y0, width: x1 - x0, height: haut, rx: 12, class: "k-dim nofill", "stroke-width": 2.5, "stroke-dasharray": "9 8" }, q);
      fx(q, (x0 + x1) / 2, y0 + haut / 2 + 22, "?", "t-huge s-dim", "middle", 64);
      const ligne = (l, y, xa) => { const n = l.length, W = (x1 - xa - 16 * (n - 1)) / n; l.forEach((it, i) => this.classe(r, xa + W / 2 + i * (W + 16), y, W, it)); };
      if (par) [["♀", cr.res.f], ["♂", cr.res.m]].forEach(([s, l], j) => { const y = y0 + 50 + j * pas; fx(r, x0 + 22, y + 14, s, "t-big2 s-ink", "middle", 44); ligne(l, y, x0 + 56); });
      else ligne(cr.res, y0 + 60, x0);
      this.qs.push(q); this.rs.push(r);
    },
    /* les deux parents d'un croisement simple, ♀ à gauche, ♂ à droite */
    simple(X, cr) {
      const xs = [350, 770], y = cr.haut ? 236 : 176;
      if (cr.haut) { cr.haut.forEach((t, i) => fx(X, 500, 120 + i * 38, t, "t-lab s-ink", "middle", 30)); }
      fx(X, 40, y + 10, cr.gp || "Parents", "t-titre s-ink", "start", 30);
      cr.p.forEach((ph, i) => { icone(X, xs[i], y - 8, 34, cr.ic && cr.ic[i]); fx(X, xs[i], y + 74, ph, "t-lab2 s-ink", "middle", 34); if (cr.pn) fx(X, xs[i], y + 112, cr.pn[i], "t-lab s-dim", "middle", 29); });
      fx(X, 560, y + 10, "×", "t-big2 s-ink", "middle", 46);
      const yr = cr.haut ? 396 : 366;
      ln(X, "k-dim", 2.5, { x1: 560, x2: 560, y1: y + 60, y2: yr - 18, "marker-end": "url(#arw)" });
      fx(X, 40, yr + (Array.isArray(cr.res) ? 72 : 118), cr.gen, "t-cle s-ink", "start", 38);
      this.resultat(X, cr, 180, 960, yr);
      if (cr.note) [].concat(cr.note).forEach((t, i) => fx(X, 500, yr + 268 + i * 36, t, "t-lab s-dim", "middle", 29));
    },
    /* deux croisements côte à côte */
    duo(X, cr) {
      cr.duo.forEach((c, k) => {
        const x0 = k ? 520 : 30, x1 = x0 + 450, xm = (x0 + x1) / 2, g = E("g", {}, X);
        fx(g, xm, 142, c.nom, "t-titre s-ink", "middle", 30);
        c.p.forEach((ph, i) => { const y = 200 + i * 100; icone(g, x0 + 60, y, 28, c.ic && c.ic[i]); fx(g, x0 + 112, y + 11, ph, "t-lab2 s-ink", "start", 32); });
        fx(g, x0 + 60, 262, "×", "t-big2 s-ink", "middle", 36);
        ln(g, "k-dim", 2.5, { x1: xm, x2: xm, y1: 342, y2: 392, "marker-end": "url(#arw)" });
        fx(g, x0 + 2, 390, c.gen, "t-cle s-ink", "start", 34);
        if (c.vu) { const av = this.rs.length; this.resultat(g, c, x0, x1, 414); this.qs[av].remove(); this.qs.splice(av, 1); this.rs.splice(av, 1); }
        else this.resultat(g, c, x0, x1, 414);
      });
      ln(X, "k-line", 2, { x1: 500, x2: 500, y1: 116, y2: 640 });
    },
    /* deux caractères, chacun par ses deux croisements réciproques : dessins et mots, sans génotype */
    tab(X, cr) {
      cr.tab.forEach((c, k) => {
        const x0 = k ? 520 : 30, xm = x0 + 225;
        fx(X, xm, 142, c.nom, "t-titre s-ink", "middle", 30);
        c.l.forEach((l, j) => {
          const y = 226 + j * 240, xs = [x0 + 56, x0 + 182, x0 + 290, x0 + 400];
          E("rect", { x: x0, y: y - 60, width: 450, height: 208, rx: 12, class: "cell" }, X);
          fx(X, x0 + 120, y - 26, "parents", "t-lab s-dim", "middle", 28); fx(X, x0 + 348, y - 26, "F₁", "t-lab s-dim", "middle", 28);
          l.forEach(([s, ic, mot], i) => { icone(X, xs[i], y + 30, 24, ic); fx(X, xs[i], y + 92, s, "t-lab2 s-ink", "middle", 32); fx(X, xs[i], y + 128, mot, "t-lab s-ink", "middle", 28); });
          fx(X, x0 + 120, y + 42, "×", "t-lab2 s-ink", "middle", 34);
          ln(X, "k-dim", 2.5, { x1: x0 + 226, x2: x0 + 254, y1: y + 30, y2: y + 30, "marker-end": "url(#arw)" });
        });
      });
    },
    buildCrx(cr) {
      const X = this.X; clear(X); this.qs = []; this.rs = [];
      if (!cr) return;
      if (cr.tab) this.tab(X, cr); else if (cr.duo) this.duo(X, cr); else this.simple(X, cr);
    },
    /* ---------- l'échiquier : gamètes ♂ en colonnes, ♀ en lignes ---------- */
    buildGrille(G) {
      const R = this.R; clear(R); this.cells = []; this.bil = [];
      if (!G) return;
      const nc = G.cols.length, nr = G.rows.length, large = G.rows.some((r) => r.t.length > 9);
      const ix = large ? 250 : 210, iy = 236, iw = 960 - ix, ih = nr > 2 ? 372 : nr === 2 ? 320 : 170, cw = iw / nc, rh = ih / nr;
      fx(R, ix + iw / 2, 150, G.sexes === false ? "gamètes du taureau ♂" : "gamètes du mâle ♂", "t-lab s-dim", "middle", 29);
      fx(R, ix - 16, iy - 14, G.sexes === false ? "vache ♀" : "femelle ♀", "t-lab s-dim", "end", 29);
      G.cols.forEach((c, i) => fx(R, ix + cw * (i + 0.5), iy - 16, `${c.pl} ${c.t}`, "t-lab2 s-ink", "middle", 36));
      G.rows.forEach((r, i) => fx(R, ix - 16, iy + rh * (i + 0.5) + 12, `${r.pl} ${r.t}`, "t-lab2 s-ink", "end", large ? 33 : 36));
      G.cells.forEach((x) => {
        const g = E("g", {}, R), X0 = ix + cw * x.ci, Y0 = iy + rh * x.ri, xm = X0 + cw / 2, ym = Y0 + rh / 2;
        const r = E("rect", { x: f1(X0 + 3), y: f1(Y0 + 3), width: f1(cw - 6), height: f1(rh - 6), rx: 8, class: "cell" }, g);
        const s = x.sexe === "F" ? "♀ " : x.sexe === "M" ? "♂ " : "", bas = rh < 110;
        const a = fx(g, xm, bas ? ym - 7 : ym - 14, s + x.geno, "t-lab2 s-ink", "middle", bas ? 30 : 36);
        const b = fx(g, xm, bas ? ym + 31 : ym + 40, x.phe, "t-lab2 s-c", "middle", bas ? 32 : 36);
        const c = fx(g, xm, ym + 12, s + x.phe, "t-lab2 s-ink", "middle", 34);
        this.cells.push({ x, g, r, a, b, c });
      });
      this.bil = (G.bilan || []).map((t, i) => fx(R, 500, iy + ih + 54 + i * 42, t, "t-lab2 s-ink", "middle", 32));
    },
    render() {
      const p = this.p;
      if (p.cr !== this._cr) { this._cr = p.cr; this.buildCrx(p.cr); }
      if (p.G !== this._G) { this._G = p.G; this.buildGrille(p.G); }
      const gr = clamp(p.grille, 0, 1), gs = clamp(p.gros, 0, 1) * (1 - gr), cx = clamp(p.crx, 0, 1) * (1 - gr) * (1 - gs);
      // les trois visages ne se superposent jamais : l'un s'efface dans la première moitié, l'autre naît dans la seconde
      const moitie = (v) => clamp(v * 2 - 1, 0, 1);
      show(this.X, moitie(cx)); show(this.R, moitie(gr)); show(this.Z, moitie(gs));
      const c = p.cr || {}, G = p.G || {};
      this.ti.set(gr > 0.5 ? "Échiquier de croisement" : gs > 0.5 ? "" : c.titre || "", gr > 0.5 ? G.sub || "" : gs > 0.5 ? "" : c.sous || "");
      const v = clamp(p.fcnt, 0, 1);
      this.qs.forEach((q) => show(q, clamp(1 - v * 2, 0, 1))); this.rs.forEach((r) => show(r, clamp(v * 2 - 1, 0, 1)));
      const grande = this.cells.length >= 8 && TEL.matches;      // au téléphone, une grille de 8 cases n'affiche que les phénotypes
      this.cells.forEach((k, i) => {
        const o = clamp(p.fill - i, 0, 1), hl = p.cls && (p.cls === k.x.sexe || p.cls === `${k.x.sexe}${k.x.phe}`);
        k.r.setAttribute("class", `cell${hl ? " hl-a" : ""}`); k.r.setAttribute("stroke-width", hl ? 4 : 1.5);
        show(k.a, grande ? 0 : o * p.geno); show(k.b, grande ? 0 : o * p.phe); show(k.c, grande ? o * p.phe : 0);
      });
      this.bil.forEach((t) => show(t, clamp(p.leg, 0, 1)));
    },
  });
}
