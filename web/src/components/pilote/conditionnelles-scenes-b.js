/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Sachant que… », seconde partie. Copies ADAPTÉES :
 *   `arbre`  le jeu « synthese » de `schema` (respiration-fermentation-scenes-b.js) : des cadres à remplir et des liaisons ; ici les
 *            blocs sont les fractions de l'arbre. a : l'arbre (ARBRES, conditionnelles-outils.js) ; v : les cadres écrits ; w, wo : ceux
 *            qui s'écrivent, de 0 à 1 ; pl : ce que l'élève a posé ; cur : le cadre à remplir ; ch, cho : les chemins mis en valeur ;
 *            ho, hoo : les chemins qui sortent du jeu ; l, lo : la ligne de calcul ; z : la note « ici, le produit vaut 0 » de 2023.
 *            Cadres : a0, a1… au premier étage ; b0, b1… au second ; c0, c1… au bout de chaque chemin.
 *   `table`  le tableau de la même leçon : des lignes dans une feuille (l, n lignes écrites), et une conclusion (k, ko).
 *   `end`    complexes-3-scenes-c.js.
 * Un cadre sans nombre reste vide. Rien de ce qui répond à une question n'est visible avant : wo, cho, hoo, lo et ko valent 0.
 */
import { ARBRES, arbre, ecr } from "./conditionnelles-outils";

/** ce qui est écrit dans chaque cadre d'un arbre */
export const CADRES = Object.fromEntries(Object.entries(ARBRES).map(([k, def]) => {
  const C = {}; let b = 0, c = 0;
  def.forEach(([, f, L], i) => { C[`a${i}`] = ecr(f); (L || []).forEach(([, g]) => { C[`b${b++}`] = ecr(g); }); });
  arbre(def).filter((x) => x[1] !== null).forEach(([, , f]) => { C[`c${c++}`] = ecr(f); });
  return [k, C];
}));

export function scenesB(ctx, O) {
  const { E, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1);

  /* ============================== arbre ============================== */
  const X0 = 66, X1 = 330, X2 = 680, XB = 836, CW = 112, CH = 54;
  const Y2 = { deux: { r: 352, a: [227, 477], b: [165, 290, 415, 540] }, trois: { r: 352, a: [160, 312, 536], b: [236, 366, 466, 596] } };
  scene("arbre", {
    p: { a: "sans", v: [], w: [], wo: 0, pl: {}, cur: "", ch: [], cho: 0, ho: [], hoo: 0, l: "", lo: 0, z: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      const trait = () => E("line", { class: "k-ink", "stroke-width": 3.5 }, g);
      this.la = [0, 1, 2].map(trait); this.lb = [0, 1, 2, 3].map(trait); this.lc = [0, 1, 2, 3].map(() => E("line", { class: "k-dim", "stroke-width": 2.5, "stroke-dasharray": "5 7" }, g));
      E("circle", { cx: X0, cy: 352, r: 9, class: "s-ink" }, g);
      const noeud = () => { const G = E("g", {}, g); E("circle", { r: 34, class: "cell cd-boule" }, G); return { G, t: fx(G, 0, 12, "", "s-ink cd-f", "middle", 36) }; };
      this.na = [0, 1, 2].map(noeud); this.nb = [0, 1, 2, 3].map(noeud);
      const cadre = () => { const G = E("g", {}, g); E("rect", { x: -CW / 2, y: -CH / 2, width: CW, height: CH, rx: 6, class: "cd-fond" }, G); return { G, r: E("rect", { x: -CW / 2, y: -CH / 2, width: CW, height: CH, rx: 6, class: "cell cd-cadre" }, G), t: fx(G, 0, 12, "", "s-ink cd-f", "middle", 36) }; };
      this.c = {}; [["a", 3], ["b", 4], ["c", 4]].forEach(([k, n]) => { for (let i = 0; i < n; i++) this.c[k + i] = cadre(); });
      this.z = fx(g, X1 + 54, 172, "ici, le produit vaut 0", "s-dim cd-f", "start", 32);
      this.K = fx(g, 500, 632, "", "s-ink cd-f", "middle", 36);
    },
    render() {
      const p = this.p, def = ARBRES[p.a] || ARBRES.sans, trois = def.length === 3, Y = trois ? Y2.trois : Y2.deux, C = CADRES[p.a] || CADRES.sans;
      this.T.set(p.ti, p.su); show(this.z, trois ? u01(p.z) * (p.ho.length ? 1 - u01(p.hoo) : 1) : 0); setFx(this.K, p.l); show(this.K, u01(p.lo));
      const cho = u01(p.cho), hoo = u01(p.hoo), parent = [], noms = []; let k = 0;
      def.forEach(([, , L], i) => (L || []).forEach(([nom]) => { parent[k] = i; noms[k++] = nom; }));
      const dans = (L, i) => L.some((j) => parent[j] === i);
      const seg = (l, x1, y1, x2, y2, on, o) => { ["x1", "y1", "x2", "y2"].forEach((a, i) => l.setAttribute(a, f1([x1, y1, x2, y2][i]))); l.setAttribute("class", on ? "k-a" : l.getAttribute("stroke-dasharray") ? "k-dim" : "k-ink"); l.style.strokeWidth = on ? f1(3.5 + 3 * cho) : ""; show(l, o); };
      const poser = (id, x, y, on, o) => {
        const c = this.c[id], pose = p.pl[id], t = pose || C[id] || "", vu = pose || p.v.includes(id) ? 1 : p.w.includes(id) ? u01(p.wo) : 0;
        c.G.setAttribute("transform", `translate(${f1(x)} ${f1(y)})`); show(c.G, o); setFx(c.t, t); show(c.t, vu);
        c.r.setAttribute("class", `cell cd-cadre${on || p.cur === id ? " hl-a" : ""}`); c.r.setAttribute("stroke-dasharray", vu ? "0" : "7 6");
      };
      this.na.forEach((n, i) => {
        const d = def[i], y = Y.a[i]; show(n.G, d ? 1 : 0); show(this.la[i], 0); show(this.c[`a${i}`].G, 0); if (!d) return;
        const o = !(d[2] || []).length && p.ho.length ? 1 - hoo : 1; show(n.G, o); // une branche sans suite sort avec les autres
        const on = cho > 0.02 && dans(p.ch, i);
        n.G.setAttribute("transform", `translate(${X1} ${y})`); setFx(n.t, d[0]);
        seg(this.la[i], X0, Y.r, X1 - 34, y, on, o); poser(`a${i}`, (X0 + X1) / 2 + 6, (Y.r + y) / 2, false, o);
      });
      this.nb.forEach((n, j) => {
        const i = parent[j], y = Y.b[j], on = cho > 0.02 && p.ch.includes(j), o = p.ho.includes(j) ? 1 - hoo : 1;
        n.G.setAttribute("transform", `translate(${X2} ${y})`); setFx(n.t, noms[j]); show(n.G, o);
        seg(this.lb[j], X1 + 34, Y.a[i], X2 - 34, y, on, o); poser(`b${j}`, (X1 + X2) / 2, (Y.a[i] + y) / 2, false, o);
        seg(this.lc[j], X2 + 34, y, XB - CW / 2, y, false, o); poser(`c${j}`, XB, y, on, o);
      });
    },
  });

  /* ============================== table ============================== */
  scene("table", {
    p: { l: [], n: 0, k: "", ko: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.r = E("rect", { x: 60, y: 140, width: 880, height: 100, rx: 8, class: "cell" }, g);
      this.L = Array.from({ length: 5 }, () => fx(g, 500, 0, "", "s-ink cd-f", "middle", 37));
      this.K = fx(g, 500, 0, "", "s-a cd-f", "middle", 37);
    },
    render() {
      const p = this.p, H = Math.max(1, p.l.length) * 78 + 40; this.T.set(p.ti, p.su); this.r.setAttribute("height", H);
      this.L.forEach((t, i) => { setFx(t, p.l[i] || ""); t.setAttribute("y", 212 + i * 78); show(t, p.l[i] ? u01(p.n - i) : 0); });
      setFx(this.K, p.k); this.K.setAttribute("y", 140 + H + 66); show(this.K, u01(p.ko));
    },
  });

  /* ============================== la fin ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 70, 92, "Une information, quatre gestes", "s-ink cd-f", "start", 38);
      const I = [["Sachant B", ["on ne garde que B, puis on recompte"]], ["Deux temps : un arbre", ["le long d’un chemin, on multiplie", "entre les chemins, on ajoute"]],
        ["À rebours", ["le chemin voulu, divisé par", "tous ceux qui restent possibles"]], ["Indépendants ?", ["on compare *p*(A∩B) et *p*(A) × *p*(B)"]]];
      this.it = I.map(([a, B], i) => {
        const G = E("g", {}, g), y = [170, 278, 424, 570][i];
        fx(G, 70, y, String(i + 1), "s-a cd-f", "start", 40); fx(G, 124, y, a, "s-ink cd-f", "start", 36);
        B.forEach((b, k) => fx(G, 124, y + 42 + k * 40, b, "s-dim cd-p", "start", 32));
        return G;
      });
    },
    render() { this.it.forEach((G, i) => { const o = u01(this.p.n - i); G.style.opacity = o; G.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
