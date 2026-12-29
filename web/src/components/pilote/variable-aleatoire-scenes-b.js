/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « La variable aléatoire », seconde partie. Copies ADAPTÉES :
 *   `des`     la grille de dés de `des` (radioactivite-scenes-b.js) : les six faces, ce que chacune rapporte (g), des lignes (l, n).
 *   `places`  la ligne de cases de `places` (denombrement-scenes-b.js) : quatre lancers, puis les six choix de deux rangs (six).
 *   `arbre`   l'arbre de « Sachant que… » : ses nœuds sont ici placés un à un. a : l'arbre ; v : les cadres écrits ; w, wo : ceux qui
 *             s'écrivent ; ch, cho : les chemins mis en valeur ; l, lo : une ligne de calcul.
 *   `table`   le tableau de `table` (biometrie-scenes-b.js) : R, les rangées ; une cellule « ?x » reste vide jusqu'à wo ; hl : les
 *             colonnes mises en valeur ; k, ko : une conclusion ; f : une feuille de lignes au lieu d'un tableau, n lignes écrites.
 *   `urne`    denombrement-scenes-b.js : les boules rangées par couleur ; s, so : les boules encerclées ; l, n : les lignes dessous.
 *   `end`     complexes-3-scenes-c.js.
 * Rien de ce qui répond à une question n'est visible avant : wo, cho, lo, so, six et ko valent 0 jusqu'à la réponse.
 * L'échec s'écrit S surmonté d'une barre : la barre est un trait, elle ne dépend pas de la police.
 */
import { tirages } from "./variable-aleatoire-outils";

const T3 = Array.from({ length: 8 }, (_, i) => [i & 4 ? 0 : 1, i & 2 ? 0 : 1, i & 1 ? 0 : 1]); // SSS d'abord
/** les feuilles de l'arbre de trois répétitions qui ont k succès */
export const feuilles = (k) => T3.map((t, i) => (t[0] + t[1] + t[2] === k ? `f${i}` : "")).filter(Boolean);

/** un arbre : N, les nœuds [id, x, y, texte] (« - » devant : barre) ; B, les branches [id, de, à, fraction] ; F, les bouts [id, nœud, x, texte] */
export const ARBRES = (() => {
  const trois = () => {
    const N = [["r", 60, 352, ""]], B = [], F = [], y3 = (i) => 156 + i * 62;
    [0, 1].forEach((a) => {
      N.push([`a${a}`, 270, (y3(a * 4) + y3(a * 4 + 3)) / 2, a ? "-S" : "S"]); B.push([`a${a}`, "r", `a${a}`, ""]);
      [0, 1].forEach((b) => {
        const q = a * 2 + b; N.push([`b${q}`, 490, (y3(q * 2) + y3(q * 2 + 1)) / 2, b ? "-S" : "S"]); B.push([`b${q}`, `a${a}`, `b${q}`, ""]);
        [0, 1].forEach((c) => { const f = q * 2 + c; N.push([`f${f}`, 710, y3(f), c ? "-S" : "S"]); B.push([`f${f}`, `b${q}`, `f${f}`, ""]); });
      });
    });
    return { N, B, F, r: 27, fs: 32 };
  };
  const bouts = (A, k, t) => ({ ...A, F: feuilles(k).map((f) => [`t${f}`, f, 850, t]) });
  const chemin = (S, p, q) => {
    const n = S.length, dx = 760 / n, N = [["r", 100, 330, ""]], B = [];
    S.forEach((s, i) => { N.push([`n${i}`, 100 + dx * (i + 1), s ? 250 : 420, s ? "S" : "-S"]); B.push([`n${i}`, i ? `n${i - 1}` : "r", `n${i}`, s ? p : q]); });
    return { N, B, F: [], r: 40, fs: 42 };
  };
  return {
    trois: bouts(trois(), 1, "4/27"), "trois-2": bouts(trois(), 2, "5/216"),
    chemin: chemin([1, 0, 0], "1/3", "2/3"), quatre: chemin([1, 0, 1, 0], "1/3", "2/3"),
    arret: { N: [["r", 70, 330, ""], ["b1", 300, 190, "B"], ["n1", 300, 430, "N"], ["b2", 560, 310, "B"], ["n2", 560, 530, "N"], ["b3", 820, 530, "B"]],
      B: [["b1", "r", "b1", "4/6"], ["n1", "r", "n1", "2/6"], ["b2", "n1", "b2", "4/5"], ["n2", "n1", "n2", "1/5"], ["b3", "n2", "b3", "1"]],
      F: [["x1", "b1", 430, "*X* = 1"], ["x2", "b2", 690, "*X* = 2"], ["x3", "b3", 820, "*X* = 3"]], r: 36, fs: 36 },
    n23: { N: [["r", 66, 352, ""], ["a0", 330, 160, "0"], ["a1", 330, 312, "1"], ["a2", 330, 536, "2"], ["b0", 680, 236, "1"], ["b1", 680, 366, "2"], ["b2", 680, 466, "1"], ["b3", 680, 596, "2"]],
      B: [["a0", "r", "a0", "2/6"], ["a1", "r", "a1", "3/6"], ["a2", "r", "a2", "1/6"], ["b0", "a1", "b0", "4/6"], ["b1", "a1", "b1", "2/6"], ["b2", "a2", "b2", "3/6"], ["b3", "a2", "b3", "3/6"]],
      F: [["x0", "a0", 500, "*X* = 0"], ["x1", "b0", 836, "*X* = 1"], ["x2", "b1", 836, "*X* = 2"], ["x3", "b2", 836, "*X* = 2"], ["x4", "b3", 836, "*X* = 4"]], r: 34, fs: 36 },
  };
})();

export function scenesB(ctx, O) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1);
  /** une lettre, avec sa barre quand le texte commence par « - » */
  function lettre(g, x, y, fs, cls = "s-ink va-f") {
    const t = fx(g, x, y + fs * 0.35, "", cls, "middle", fs), b = E("line", { x1: x - fs * 0.3, x2: x + fs * 0.3, y1: y - fs * 0.52, y2: y - fs * 0.52, class: "k-ink", "stroke-width": 3.5 }, g);
    return { t, b, set(s) { const e = String(s)[0] === "-"; setFx(t, e ? s.slice(1) : s); show(b, e ? 1 : 0); } };
  }

  /* ============================== des ============================== */
  const PIPS = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  scene("des", {
    p: { g: [], s: [], so: 0, l: [], n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.f = [1, 2, 3, 4, 5, 6].map((k, i) => {
        const x = 110 + i * 156, G = E("g", { transform: `translate(${x} 226)` }, g), r = E("rect", { x: -56, y: -56, width: 112, height: 112, rx: 16, class: "cell va-cadre" }, G);
        PIPS[k].forEach(([a, b]) => E("circle", { cx: a * 30, cy: b * 30, r: 10.5, class: "s-ink" }, G));
        return { r, t: fx(G, 0, 108, "", "s-ink va-f", "middle", 40) };
      });
      this.L = [0, 1, 2, 3].map((i) => fx(g, 500, 424 + i * 60, "", "s-ink va-f", "middle", 37));
    },
    render() {
      const p = this.p; this.T.set(p.ti, p.su);
      this.f.forEach((f, i) => { setFx(f.t, p.g[i] || ""); f.r.setAttribute("class", `cell va-cadre${p.so > 0.02 && p.s.includes(i) ? " hl-a" : ""}`); });
      this.L.forEach((t, i) => { setFx(t, p.l[i] || ""); show(t, p.l[i] ? u01(p.n - i) : 0); });
    },
  });

  /* ============================== places ============================== */
  const SIX = tirages(4, 2, "simultane");
  scene("places", {
    p: { six: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      ["1er", "2e", "3e", "4e"].forEach((t, i) => { const x = 140 + i * 184; fx(g, x + 84, 182, t, "s-ink va-f", "middle", 34); E("rect", { x, y: 202, width: 168, height: 104, rx: 8, class: "cell" }, g); });
      this.s = SIX.map((t, k) => {
        const G = E("g", {}, g), x0 = 60 + (k % 3) * 312, y = 410 + Math.floor(k / 3) * 120;
        E("rect", { x: x0, y: y - 42, width: 256, height: 84, rx: 8, class: "cell va-cadre" }, G);
        [0, 1, 2, 3].forEach((i) => lettre(G, x0 + 38 + i * 60, y + 4, 40, `va-f ${t.includes(i) ? "s-a" : "s-ink"}`).set(t.includes(i) ? "S" : "-S"));
        return G;
      });
    },
    render() { const p = this.p; this.T.set(p.ti, p.su); this.s.forEach((G, k) => show(G, u01(p.six - k))); },
  });

  /* ============================== arbre ============================== */
  const CW = 100, CH = 52;
  scene("arbre", {
    p: { a: "chemin", v: [], w: [], wo: 0, ch: [], cho: 0, l: "", lo: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", ""); this.A = {};
      Object.entries(ARBRES).forEach(([k, D]) => {
        const G = E("g", {}, g), P = Object.fromEntries(D.N.map((n) => [n[0], n])), pere = Object.fromEntries(D.B.map(([, a, b]) => [b, a]));
        const B = D.B.map(([id, a, b, f]) => {
          const [, x1, y1] = P[a], [, x2, y2] = P[b], q = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / q, v = (y2 - y1) / q, ra = a === "r" ? 8 : D.r;
          return { id, b, f, x: (x1 + x2) / 2, y: (y1 + y2) / 2, l: E("line", { x1: f1(x1 + u * ra), y1: f1(y1 + v * ra), x2: f1(x2 - u * D.r), y2: f1(y2 - v * D.r), class: "k-ink", "stroke-width": 3.5 }, G) };
        });
        D.N.forEach(([id, x, y, t]) => { if (id === "r") return E("circle", { cx: x, cy: y, r: 9, class: "s-ink" }, G); E("circle", { cx: x, cy: y, r: D.r, class: "cell va-boule" }, G); lettre(G, x, y + (t[0] === "-" ? 2 : 0), D.fs).set(t); });
        const C = B.filter((b) => b.f).map((b) => {
          const c = E("g", { transform: `translate(${f1(b.x)} ${f1(b.y)})` }, G); E("rect", { x: -CW / 2, y: -CH / 2, width: CW, height: CH, rx: 6, class: "va-fond" }, c);
          return { id: b.id, r: E("rect", { x: -CW / 2, y: -CH / 2, width: CW, height: CH, rx: 6, class: "cell va-cadre" }, c), t: fx(c, 0, 12, b.f, "s-ink va-f", "middle", 35) };
        });
        const F = D.F.map(([id, n, x, t]) => ({ id, t: fx(G, x, P[n][2] + (id === "x3" && k === "arret" ? 78 : 12), t, "s-a va-f", "middle", 36) }));
        const remonte = (n) => { const L = []; for (let c = n; c && c !== "r"; c = pere[c]) L.push(c); return L; };
        this.A[k] = { G, B, C, F, remonte };
      });
      this.K = fx(g, 500, 610, "", "s-ink va-f", "middle", 37);
    },
    render() {
      const p = this.p, wo = u01(p.wo), cho = u01(p.cho); this.T.set(p.ti, p.su);
      Object.entries(this.A).forEach(([k, A]) => {
        const la = k === p.a; show(A.G, la ? 1 : 0); if (!la) return;
        const on = new Set(cho > 0.02 ? p.ch.flatMap(A.remonte) : []);
        A.B.forEach((b) => { const o = on.has(b.b); b.l.setAttribute("class", o ? "k-a" : "k-ink"); b.l.style.strokeWidth = o ? f1(3.5 + 3 * cho) : ""; });
        const vu = (id) => (p.v.includes(id) ? 1 : p.w.includes(id) ? wo : 0);
        A.C.forEach((c) => { const o = vu(c.id); show(c.t, o); c.r.setAttribute("stroke-dasharray", o ? "0" : "7 6"); });
        A.F.forEach((f) => show(f.t, vu(f.id)));
      });
      setFx(this.K, p.l); show(this.K, u01(p.lo));
    },
  });

  /* ============================== table ============================== */
  const NL = 4, NC = 5, RH = 92, Y0 = 142;
  scene("table", {
    p: { R: [], wo: 0, hl: [], f: [], n: 0, k: "", ko: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.c = Array.from({ length: NL }, () => Array.from({ length: NC }, (_, j) => ({ r: E("rect", { height: RH, class: "cell va-cadre" }, g), t: fx(g, 0, 0, "", `${j ? "s-ink" : "s-dim"} va-f`, "middle", 35) })));
      this.fr = E("rect", { x: 40, y: Y0, width: 920, height: 100, rx: 8, class: "cell va-cadre" }, g);
      this.F = Array.from({ length: 5 }, () => fx(g, 500, 0, "", "s-ink va-f", "middle", 36));
      this.K = fx(g, 500, 0, "", "s-a va-f", "middle", 36);
    },
    render() {
      const p = this.p, nl = p.R.length, nc = nl ? p.R[0].length : 0, w0 = 220, w = nc ? (900 - w0) / (nc - 1) : 0; this.T.set(p.ti, p.su);
      this.c.forEach((row, i) => row.forEach(({ r, t }, j) => {
        const a = i < nl && j < nc; show(r, a ? 1 : 0); show(t, a ? 1 : 0); if (!a) return;
        const s = String(p.R[i][j]), q = s[0] === "?", x = 50 + (j ? w0 + (j - 1) * w : 0), W = j ? w : w0;
        r.setAttribute("x", f1(x)); r.setAttribute("y", Y0 + i * RH); r.setAttribute("width", f1(W)); r.setAttribute("class", `cell va-cadre${p.hl.includes(j) && i ? " hl-a" : ""}`);
        setFx(t, q ? s.slice(1) : s); t.setAttribute("x", f1(x + W / 2)); t.setAttribute("y", Y0 + i * RH + RH / 2 + 12); show(t, q ? u01(p.wo) : 1); t.setAttribute("class", `${q ? "s-a" : j ? "s-ink" : "s-dim"} va-f`);
      }));
      const nf = p.f.length, y1 = Y0 + nl * RH + (nl ? 36 : 0), H = nf * 74 + 34; show(this.fr, nf && !nl ? 1 : 0); this.fr.setAttribute("height", Math.max(1, H));
      this.F.forEach((t, i) => { setFx(t, p.f[i] || ""); t.setAttribute("y", y1 + (nl ? 22 : 64) + i * (nl ? 56 : 74)); show(t, p.f[i] ? u01(p.n - i) : 0); });
      setFx(this.K, p.k); this.K.setAttribute("y", nl ? y1 + 26 + nf * 56 : y1 + H + 60); show(this.K, u01(p.ko));
    },
  });

  /* ============================== urne ============================== */
  const URNES = {
    r17: [["blanches", "BBBBB"], ["rouges", "RRR"], ["vertes", "VV"]],
    r22: [["blanches", "BBB"], ["rouges", "RRRR"], ["vertes", "VVVVV"]],
    r23: [["blanches", "    "], ["noires", "  "]], n25: [["blanches", "0111"], ["noires", "01"]],
  };
  scene("urne", {
    p: { u: "r17", s: [], so: 0, l: [], n: 0, res: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.vase = E("path", { class: "k-dim nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g);
      this.nm = [0, 1, 2].map(() => fx(g, 0, 0, "", "s-ink va-f", "end", 34));
      this.b = Array.from({ length: 18 }, () => { const G = E("g", {}, g); return { G, c: E("circle", { r: 38, class: "cell va-boule" }, G), o: E("circle", { r: 46, class: "k-a nofill", "stroke-width": 5 }, G), t: fx(G, 0, 13, "", "s-ink va-f", "middle", 36) }; });
      this.L = [0, 1, 2, 3].map(() => fx(g, 500, 0, "", "s-ink va-f", "middle", 36));
    },
    render() {
      const p = this.p, U = URNES[p.u] || URNES.r17, nr = U.length, DX = 98, DY = 100; this.T.set(p.ti, p.su);
      const haut = p.l.length || p.res ? 1 : 0, H = nr * DY + 34, y0 = haut ? 134 : 330 - H / 2 + 20, max = Math.max(...U.map(([, r]) => r.length)), W = max * DX + 220, x0 = 500 - W / 2;
      this.vase.setAttribute("d", `M${f1(x0)} ${f1(y0)} V${f1(y0 + H - 26)} Q${f1(x0)} ${f1(y0 + H)} ${f1(x0 + 26)} ${f1(y0 + H)} H${f1(x0 + W - 26)} Q${f1(x0 + W)} ${f1(y0 + H)} ${f1(x0 + W)} ${f1(y0 + H - 26)} V${f1(y0)}`);
      let k = 0;
      this.b.forEach((b, i) => {
        const r = Math.floor(i / 6), q = i % 6, t = U[r] && U[r][1][q]; show(b.G, t ? 1 : 0); if (!t) return;
        const on = p.s.includes(k++); b.G.setAttribute("transform", `translate(${f1(x0 + 244 + q * DX)} ${f1(y0 + 62 + r * DY)})`); setFx(b.t, t); show(b.o, on ? u01(p.so) : 0);
      });
      this.nm.forEach((t, r) => { setFx(t, U[r] ? U[r][0] : ""); t.setAttribute("x", f1(x0 + 184)); t.setAttribute("y", f1(y0 + 74 + r * DY)); });
      this.L.forEach((t, i) => { setFx(t, p.l[i] || ""); t.setAttribute("y", f1(y0 + H + 58 + i * 54)); show(t, p.l[i] ? u01(p.n - i) : 0); });
    },
  });

  /* ============================== la fin ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 70, 92, "Un nombre au hasard, quatre gestes", "s-ink va-f", "start", 38);
      const I = [["Les valeurs d’abord", ["sans la liste, on en oublie une"]], ["La somme fait 1", ["un contrôle gratuit, à chaque tableau"]],
        ["L’espérance", ["chaque valeur fois sa probabilité, puis on ajoute"]], ["Répété à l’identique, *n* fois ?", ["oui : loi binomiale", "non : compter les tirages, ou suivre les chemins"]]];
      this.it = I.map(([a, B], i) => {
        const G = E("g", {}, g), y = [170, 280, 390, 500][i];
        fx(G, 70, y, String(i + 1), "s-a va-f", "start", 40); fx(G, 124, y, a, "s-ink va-f", "start", 36);
        B.forEach((b, k) => fx(G, 124, y + 42 + k * 40, b, "s-dim va-p", "start", 32));
        return G;
      });
    },
    render() { this.it.forEach((G, i) => { const o = u01(this.p.n - i); G.style.opacity = o; G.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
