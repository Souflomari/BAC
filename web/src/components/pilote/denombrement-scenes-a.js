/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Compter un tirage », première partie : la figure-clé. Copie ADAPTÉE de `rencontre`
 * (genetique-populations-scenes-a.js) : l'échiquier 2 × 2 devient une grille 5 × 5, la rencontre de deux gamètes
 * devient celle du premier choix (la ligne) et du second (la colonne).
 *
 * `grille` :
 *   lab   « fils » (R, O, V, J, N) ou « boules » (R₁ R₂ R₃ B₁ B₂)
 *   fill  0 à 25 : les cases se remplissent dans l'ordre ; diag 0 à 1 : la diagonale pâlit et sort
 *   pli   0 à 1 : la moitié sous la diagonale se rabat sur l'autre : OR rejoint RO d'abord, seule, puis les neuf autres une à une ;
 *         une case ne s'efface qu'une fois posée sur sa symétrique
 *   sel   la case choisie par l'élève (« RO ») : encadrée, et son pompon noué à côté
 *   ev, evo   les cases d'un événement (indices de V5) et leur mise en valeur, de 0 à 1 ; k, ko : le compte sous la grille
 * `trois` : la même grille en petit, pleine, sans diagonale, repliée ; ou deux grilles de boules, pour comparer deux comptes.
 * Avant une réponse, `k` est caché (ko 0), aucune case n'est mise en valeur (evo 0) et `pli` ne bouge qu'à la réponse de `ordre`.
 */
import { FILS } from "./denombrement-outils";

export const BOULES = ["R_{1}", "R_{2}", "R_{3}", "B_{1}", "B_{2}"];
/** les cases de la grille, ligne par ligne */
export const CASES = Array.from({ length: 25 }, (_, i) => ({ r: Math.floor(i / 5), c: i % 5 }));
const roug = (i) => i < 3;
/** un événement sur la grille : les cases qui ont n rouges */
export const avecRouges = (...n) => CASES.map((x, i) => (n.includes(Number(roug(x.r)) + Number(roug(x.c))) ? i : -1)).filter((i) => i >= 0);

export function scenesA(ctx, O) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1);

  /** un pompon : un nœud, des brins, une lettre au bout de chacun */
  function pompon(g, x, y, n, pas = 74) {
    const G = E("g", {}, g), L = Array.from({ length: n }, (_, i) => {
      const X = x + (i - (n - 1) / 2) * pas;
      E("path", { d: `M${x} ${y + 14} C ${x} ${y + 60}, ${X} ${y + 60}, ${X} ${y + 118}`, class: "k-ink nofill", "stroke-width": 6, "stroke-linecap": "round" }, G);
      return fx(G, X, y + 158, "", "s-ink dn-f", "middle", 36);
    });
    E("line", { x1: x, y1: y - 50, x2: x, y2: y - 14, class: "k-ink", "stroke-width": 4 }, G);
    E("circle", { cx: x, cy: y, r: 20, class: "s-ink" }, G);
    return { G, set: (T) => L.forEach((t, i) => setFx(t, T[i] ?? "")) };
  }
  O.pompon = pompon;

  const CW = 106, CH = 82, GY = 172;
  /** le trajet (de 0 à 1) et l'effacement (de 0 à 1) de la case du dessous de rang q pendant le pli */
  const SOUS = CASES.map((x, i) => (x.r > x.c ? i : -1)).filter((i) => i >= 0);
  const vol = (i, pli) => { const q = SOUS.indexOf(i), t0 = q ? 0.33 + (q - 1) * 0.062 : 0, d = q ? 0.11 : 0.2, x = u01((pli - t0) / d); return [x * x * (3 - 2 * x), u01((pli - t0 - d - 0.01) / 0.05)]; };
  scene("grille", {
    p: { lab: "fils", fill: 0, diag: 0, pli: 0, gx: 235, sel: "", ev: [], evo: 0, k: "", ko: 0, ti: "", su: "" },
    onCell: null, onPli: null,
    build(g) {
      this.T = titre(g, "", "");
      this.G = E("g", {}, g);
      this.hc = FILS.map((_, i) => fx(this.G, i * CW + CW / 2, GY - 18, "", "s-dim dn-f", "middle", 34));
      this.hr = FILS.map((_, i) => fx(this.G, -20, GY + i * CH + CH / 2 + 12, "", "s-dim dn-f", "end", 34));
      this.C = CASES.map((x, i) => {
        const cg = E("g", {}, this.G);
        const r = E("rect", { x: 3, y: 3, width: CW - 6, height: CH - 6, rx: 6, class: "cell" }, cg);
        const t = fx(cg, CW / 2, CH / 2 + 12, "", "s-ink dn-f", "middle", 34);
        cg.addEventListener("click", () => this.onCell && this.onCell(i));
        return { cg, r, t };
      });
      // les cases du dessous passent devant quand elles se rabattent
      CASES.forEach((x, i) => { if (x.r > x.c) this.G.appendChild(this.C[i].cg); });
      this.K = fx(this.G, CW * 2.5, GY + 5 * CH + 44, "", "s-ink dn-f", "middle", 34);
      this.P = pompon(g, 835, 330, 2, 96);
      this.pl = fx(g, 835, 236, "", "s-ink dn-f", "middle", 34);
    },
    render() {
      const p = this.p, N = p.lab === "boules" ? BOULES : FILS, pli = u01(p.pli), dg = u01(p.diag), evo = u01(p.evo);
      this.T.set(p.ti, p.su); [this.T.T, this.T.S].forEach((t) => t.setAttribute("x", f1(p.gx + CW * 2.5))); // le titre reste au-dessus de la grille
      if (pli > 0 && this.onPli) { const f = this.onPli; this.onPli = null; f(); }
      this.G.setAttribute("transform", `translate(${f1(p.gx)} 0)`);
      N.forEach((t, i) => { setFx(this.hc[i], t); setFx(this.hr[i], t); show(this.hr[i], u01(p.fill - i * 5)); });
      const sel = p.lab === "fils" && p.sel ? [FILS.indexOf(p.sel[0]), FILS.indexOf(p.sel[1])] : null;
      this.C.forEach((c, i) => {
        const { r, c: q } = CASES[i], bas = r > q, [m, parti] = bas ? vol(i, pli) : [0, 0];
        const X = lerp(q, r, m) * CW, Y = GY + lerp(r, q, m) * CH;
        c.cg.setAttribute("transform", `translate(${f1(X)} ${f1(Y)})`);
        setFx(c.t, N[r] + N[q]);
        const a = u01(p.fill - i) * (r === q ? 1 - dg : 1) * (1 - parti);
        const on = p.ev.includes(i), choisi = sel && sel[0] === r && sel[1] === q;
        c.cg.style.opacity = a * (on || !p.ev.length ? 1 : 1 - 0.55 * evo);
        c.cg.style.pointerEvents = a > 0.5 ? "" : "none"; c.cg.style.cursor = this.onCell && a > 0.5 ? "pointer" : "";
        c.r.setAttribute("class", `cell${(on && evo > 0.02) || choisi ? " hl-a" : ""}`);
        c.r.setAttribute("stroke-width", 3); c.r.style.strokeWidth = choisi ? "5px" : on ? `${(1.5 + 2.5 * evo).toFixed(1)}px` : "";
      });
      setFx(this.K, p.k); show(this.K, u01(p.ko));
      const pp = sel && sel[0] !== sel[1];
      show(this.P.G, pp ? 1 : 0); setFx(this.pl, pp ? `case ${p.sel}` : "");
      if (pp) this.P.set([...sel].sort((a, b) => a - b).map((i) => FILS[i]));
    },
  });

  /** une petite grille : `genre` 0 pleine, 1 sans diagonale, 2 repliée */
  function mini(g, w, h, N, genre, fs) {
    const G = E("g", {}, g), L = [];
    CASES.forEach(({ r, c }, i) => {
      if ((genre > 0 && r === c) || (genre === 2 && r > c)) return;
      const q = E("rect", { x: c * w + 2, y: r * h + 2, width: w - 4, height: h - 4, rx: 4, class: "cell" }, G);
      fx(G, c * w + w / 2, r * h + h / 2 + fs * 0.35, N[r] + N[c], "s-ink dn-f", "middle", fs);
      L.push({ i, q });
    });
    return { G, L };
  }
  scene("trois", {
    p: { vue: "trois", mo: 0, evo: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.A = E("g", {}, g); this.B = E("g", {}, g);
      const w = 60, X = [22, 350, 678], nom = ["pleine", "sans diagonale", "repliée"];
      const mots = [["successivement", "et avec remise"], ["successivement", "et sans remise"], ["simultanément"]];
      this.mo = E("g", {}, g);
      X.forEach((x, k) => {
        const m = mini(this.A, w, w, FILS, k, 32); m.G.setAttribute("transform", `translate(${x} 170)`);
        fx(this.A, x + (k === 2 ? 180 : 150), 518, nom[k], "s-ink dn-f", "middle", 32);
        mots[k].forEach((t, j) => fx(this.mo, x + 150, 566 + 38 * j, t, "s-a dn-f", "middle", 32));
      });
      const c = 92;
      this.b = [[20, 2], [520, 1]].map(([x, k]) => { const m = mini(this.B, c, 74, BOULES, k, 33); m.G.setAttribute("transform", `translate(${x} 160)`); return m; });
      this.bl = [[296, "sans ordre"], [750, "avec ordre"]].map(([x, t]) => fx(this.B, x, 576, t, "s-ink dn-f", "middle", 33));
      this.br = [[296, "3 cases sur 10"], [750, "6 cases sur 20"]].map(([x, t]) => fx(this.B, x, 620, t, "s-a dn-f", "middle", 33));
      this.rr = avecRouges(2);
    },
    render() {
      const p = this.p, d = p.vue === "deux", evo = u01(p.evo);
      this.T.set(p.ti, p.su); show(this.A, d ? 0 : 1); show(this.B, d ? 1 : 0); show(this.mo, d ? 0 : u01(p.mo));
      this.b.forEach((m) => m.L.forEach(({ i, q }) => q.setAttribute("class", `cell${evo > 0.02 && this.rr.includes(i) ? " hl-a" : ""}`)));
      this.br.forEach((t) => show(t, evo));
    },
  });
}
