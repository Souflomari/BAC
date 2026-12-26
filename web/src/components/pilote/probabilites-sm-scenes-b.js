/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Compléments pour les SM », seconde partie. Copies ADAPTÉES :
 *   `places`  la ligne de cases de `places` (denombrement-scenes-b.js, variable-aleatoire-scenes-b.js).
 *             j : « dix » (dix boules, trois attendues), « six » (six boules rangées ; de, vers : la place de chaque boule, m : 0 à 1, elles
 *             y vont ; bl : le bloc 1-2-3 encadré), « vide » (six places, la cinquième cerclée), « n » (n places : cases, leurs noms ;
 *             dans, ce qu'elles contiennent ; co : on le voit ; hk, kk : la case marquée).
 *             gr, six : six petites rangées, une à une ; l, n : les lignes écrites dessous.
 *   `table`, `urne`  variable-aleatoire-scenes-b.js. Une cellule « ?x » reste vide jusqu'à wo.
 *   `end`     complexes-3-scenes-c.js.
 * Rien de ce qui répond à une question n'est visible avant : six, co, wo, n et ko valent 0 jusqu'à la réponse.
 */
import { tirages } from "./probabilites-sm-outils";

/** les six ordres de 1, 2, 3 aux mêmes places ; les six choix où la dernière des trois sort en cinquième */
const LIGNES = {
  ordre: tirages(3, 3, "successif").map((t) => ["4", String(t[0] + 1), "6", String(t[1] + 1), String(t[2] + 1), "5"]),
  rang: tirages(4, 2, "simultane").map((t) => [0, 1, 2, 3, 4, 5].map((i) => (t.includes(i) || i === 4 ? "●" : "–"))),
};
const TROIS = ["1", "2", "3", "●"];

export function scenesB(ctx, O) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1);

  /* ============================== places ============================== */
  const PX = (i) => 140 + i * 144, NX = (i) => 80 + i * 140, PY = 236;
  scene("places", {
    p: { j: "six", de: [0, 1, 2, 3, 4, 5], vers: [0, 1, 2, 3, 4, 5], m: 1, bl: 0, cases: [], dans: [], co: 0, hk: -1, kk: 0, gr: "ordre", six: 0, l: [], n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      const boule = (p, t, on) => { const G = E("g", {}, p); return { G, c: E("circle", { r: 46, class: `cell ps-boule${on ? " hl-a" : ""}` }, G), t: fx(G, 0, 15, t, "s-ink ps-f", "middle", 42) }; };
      this.D = E("g", {}, g);
      for (let i = 0; i < 10; i++) boule(this.D, String(i + 1), i < 3).G.setAttribute("transform", `translate(${200 + (i % 5) * 150} ${220 + Math.floor(i / 5) * 130})`);
      this.C = E("g", {}, g);
      this.c = [0, 1, 2, 3, 4, 5].map((i) => { const r = E("rect", { x: PX(i) - 64, y: PY - 58, width: 128, height: 116, rx: 8, class: "cell" }, this.C); fx(this.C, PX(i), PY + 108, i ? `${i + 1}e` : "1er", "s-dim ps-f", "middle", 34); return r; });
      this.bl = E("rect", { y: PY - 70, width: 3 * 144 - 2, height: 140, rx: 12, class: "k-a nofill", "stroke-width": 6 }, this.C);
      this.b = [0, 1, 2, 3, 4, 5].map((i) => boule(this.C, String(i + 1), i < 3));
      this.V = E("rect", { x: PX(4) - 68, y: PY - 62, width: 136, height: 124, rx: 10, class: "k-a nofill", "stroke-width": 7 }, this.C);
      this.N = E("g", {}, g);
      this.nn = Array.from({ length: 7 }, (_, i) => ({ r: E("rect", { x: NX(i) - 62, y: PY - 58, width: 124, height: 116, rx: 8, class: "cell ps-cadre" }, this.N), h: fx(this.N, NX(i), PY + 96, "", "s-dim ps-f", "middle", 36), t: fx(this.N, NX(i), PY + 15, "", "s-a ps-f", "middle", 44) }));
      this.pr = [0, 1, 2, 3, 4, 5].map((k) => {
        const G = E("g", {}, g), x = 45 + (k % 3) * 312, y = 430 + Math.floor(k / 3) * 108; E("rect", { x, y: y - 40, width: 286, height: 82, rx: 8, class: "cell ps-cadre" }, G);
        return { G, t: Array.from({ length: 6 }, (_, i) => fx(G, x + 30 + i * 45, y + 14, "", "s-ink ps-f", "middle", 38)) };
      });
      this.L = [0, 1, 2].map((i) => fx(g, 500, 0, "", "s-ink ps-f", "middle", 36));
    },
    render() {
      const p = this.p, six = p.j === "six", vide = p.j === "vide", n = p.j === "n"; this.T.set(p.ti, p.su);
      show(this.D, p.j === "dix" ? 1 : 0); show(this.C, six || vide ? 1 : 0); show(this.N, n ? 1 : 0); show(this.V, vide ? 1 : 0); show(this.bl, six ? u01(p.bl) : 0);
      const m = u01(p.m);
      this.b.forEach((b, i) => {
        show(b.G, six ? 1 : 0); const a = p.de[i], z = p.vers[i], saute = a !== z ? Math.sin(Math.PI * m) * (i < 3 && p.bl > 0.5 ? 0 : 118) : 0; // hors du bloc, une boule passe dessous
        b.G.setAttribute("transform", `translate(${f1(lerp(PX(a), PX(z), m))} ${f1(PY + saute)})`);
      });
      this.bl.setAttribute("x", f1(lerp(PX(p.de[0]), PX(p.vers[0]), m) - 71));
      this.nn.forEach((e, i) => { const on = i < p.cases.length; [e.r, e.h].forEach((q) => show(q, on ? 1 : 0)); show(e.t, on ? u01(p.co) : 0); if (!on) return; setFx(e.h, p.cases[i]); setFx(e.t, p.dans[i] || ""); e.r.setAttribute("class", `cell ps-cadre${i === Math.round(p.hk) && p.kk > 0.02 ? " hl-a" : ""}`); });
      const G = LIGNES[p.gr];
      this.pr.forEach((e, k) => { show(e.G, u01(p.six - k)); e.t.forEach((t, i) => { const s = G[k][i]; setFx(t, s); t.setAttribute("class", `${TROIS.includes(s) ? "s-a" : "s-dim"} ps-f`); }); });
      this.L.forEach((t, i) => { setFx(t, p.l[i] || ""); t.setAttribute("y", (p.six ? 632 : 410) + i * 56); show(t, p.l[i] ? u01(p.n - i) : 0); });
    },
  });

  /* ============================== table ============================== */
  const NL = 4, NC = 5, RH = 92, Y0 = 142;
  scene("table", {
    p: { R: [], wo: 0, hl: [], f: [], n: 0, k: "", ko: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.c = Array.from({ length: NL }, () => Array.from({ length: NC }, (_, j) => ({ r: E("rect", { height: RH, class: "cell ps-cadre" }, g), t: fx(g, 0, 0, "", `${j ? "s-ink" : "s-dim"} ps-f`, "middle", 35) })));
      this.fr = E("rect", { x: 40, y: Y0, width: 920, height: 100, rx: 8, class: "cell ps-cadre" }, g);
      this.F = Array.from({ length: 5 }, () => fx(g, 500, 0, "", "s-ink ps-f", "middle", 36));
      this.K = fx(g, 500, 0, "", "s-a ps-f", "middle", 36);
    },
    render() {
      const p = this.p, nl = p.R.length, nc = nl ? p.R[0].length : 0, w0 = 220, w = nc ? (900 - w0) / (nc - 1) : 0; this.T.set(p.ti, p.su);
      this.c.forEach((row, i) => row.forEach(({ r, t }, j) => {
        const a = i < nl && j < nc; show(r, a ? 1 : 0); show(t, a ? 1 : 0); if (!a) return;
        const s = String(p.R[i][j]), q = s[0] === "?", x = 50 + (j ? w0 + (j - 1) * w : 0), W = j ? w : w0;
        r.setAttribute("x", f1(x)); r.setAttribute("y", Y0 + i * RH); r.setAttribute("width", f1(W)); r.setAttribute("class", `cell ps-cadre${p.hl.includes(j) && i ? " hl-a" : ""}`);
        setFx(t, q ? s.slice(1) : s); t.setAttribute("x", f1(x + W / 2)); t.setAttribute("y", Y0 + i * RH + RH / 2 + 12); show(t, q ? u01(p.wo) : 1); t.setAttribute("class", `${q ? "s-a" : j ? "s-ink" : "s-dim"} ps-f`);
      }));
      const nf = p.f.length, y1 = Y0 + nl * RH + (nl ? 36 : 0), H = nf * 74 + 34; show(this.fr, nf && !nl ? 1 : 0); this.fr.setAttribute("height", Math.max(1, H));
      this.F.forEach((t, i) => { setFx(t, p.f[i] || ""); t.setAttribute("y", y1 + (nl ? 22 : 64) + i * (nl ? 56 : 74)); show(t, p.f[i] ? u01(p.n - i) : 0); });
      setFx(this.K, p.k); this.K.setAttribute("y", nl ? y1 + 26 + nf * 56 : y1 + H + 60); show(this.K, u01(p.ko));
    },
  });

  /* ============================== urne ============================== */
  // « … » : les boules que l'on n'écrit pas ; le nombre de boules est dans le nom de la rangée
  const URNES = {
    n2: [["*n* blanches", "BBB…B"], ["2 noires", "NN"]],
    s17: [["*n* blanches", "BBB…B"], ["*n* noires", "NNN…N"]],
  };
  scene("urne", {
    p: { u: "n2", s: [], so: 0, l: [], n: 0, res: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.vase = E("path", { class: "k-dim nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g);
      this.nm = [0, 1, 2].map(() => fx(g, 0, 0, "", "s-ink ps-f", "end", 34));
      this.b = Array.from({ length: 18 }, () => { const G = E("g", {}, g); return { G, c: E("circle", { r: 38, class: "cell ps-boule" }, G), o: E("circle", { r: 46, class: "k-a nofill", "stroke-width": 5 }, G), t: fx(G, 0, 13, "", "s-ink ps-f", "middle", 36) }; });
      this.L = [0, 1, 2, 3].map(() => fx(g, 500, 0, "", "s-ink ps-f", "middle", 36));
    },
    render() {
      const p = this.p, U = URNES[p.u] || URNES.n2, nr = U.length, DX = 98, DY = 100; this.T.set(p.ti, p.su);
      const haut = p.l.length || p.res ? 1 : 0, H = nr * DY + 34, y0 = haut ? 134 : 330 - H / 2 + 20, max = Math.max(...U.map(([, r]) => r.length)), W = max * DX + 260, x0 = 500 - W / 2;
      this.vase.setAttribute("d", `M${f1(x0)} ${f1(y0)} V${f1(y0 + H - 26)} Q${f1(x0)} ${f1(y0 + H)} ${f1(x0 + 26)} ${f1(y0 + H)} H${f1(x0 + W - 26)} Q${f1(x0 + W)} ${f1(y0 + H)} ${f1(x0 + W)} ${f1(y0 + H - 26)} V${f1(y0)}`);
      let k = 0;
      this.b.forEach((b, i) => {
        const r = Math.floor(i / 6), q = i % 6, t = U[r] && U[r][1][q]; show(b.G, t ? 1 : 0); if (!t) return;
        const on = p.s.includes(k++); b.G.setAttribute("transform", `translate(${f1(x0 + 284 + q * DX)} ${f1(y0 + 62 + r * DY)})`); setFx(b.t, t); show(b.c, t === "…" ? 0 : 1); show(b.o, on ? u01(p.so) : 0);
      });
      this.nm.forEach((t, r) => { setFx(t, U[r] ? U[r][0] : ""); t.setAttribute("x", f1(x0 + 224)); t.setAttribute("y", f1(y0 + 74 + r * DY)); });
      this.L.forEach((t, i) => { setFx(t, p.l[i] || ""); t.setAttribute("y", f1(y0 + H + 58 + i * 54)); show(t, p.l[i] ? u01(p.n - i) : 0); });
    },
  });

  /* ============================== la fin ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 70, 92, "Quatre réflexes de plus", "s-ink ps-f", "start", 38);
      const I = [["La marche, ou la hauteur ?", "marche : *p*(*X* = *a*) ; hauteur : *F*(*a*)"], ["Au saut, le point du haut", "la valeur elle-même compte"],
        ["Avec *n*, compte comme avec 6", "les mêmes gestes, une lettre en plus"], ["Teste ta formule", "avec un petit *n*, mais pas le plus petit"]];
      this.it = I.map(([a, b], i) => {
        const G = E("g", {}, g), y = 170 + i * 112;
        fx(G, 70, y, String(i + 1), "s-a ps-f", "start", 40); fx(G, 124, y, a, "s-ink ps-f", "start", 36); fx(G, 124, y + 44, b, "s-dim ps-p", "start", 34);
        return G;
      });
    },
    render() { this.it.forEach((G, i) => { const o = u01(this.p.n - i); G.style.opacity = o; G.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
