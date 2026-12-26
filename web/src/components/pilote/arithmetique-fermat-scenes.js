/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Nombres premiers et théorème de Fermat ».
 *
 *   `horloge` la figure-clé (copie adaptée de `plan`, complexes-4-scenes-b.js : un cercle, des points nommés, des segments
 *             fléchés) : `md` les cases, de 0 à md − 1 (un texte : il ne se mélange pas d'une étape à l'autre) ; `S` la suite des
 *             restes, `f` combien de flèches sont tracées ; `k` la place du pion sur cette suite (après un tour, il continue),
 *             `pi` sa présence ; `P` les pions de départ, `m` 0 à 1 : chacun glisse vers `a` fois son nombre ; `z` estompe les flèches après la quatrième ;
 *             `L`, `n` : des lignes à droite.
 *   `lignes`, `copie` des lignes dévoilées une à une (copies adaptées de arithmetique-bezout-scenes-b.js) : L les lignes, n combien
 *             sont écrites ; une ligne qui commence par « ! » est mise en valeur.
 *   `end`     le bilan.
 * Avant une réponse, f, m et n s'arrêtent avant ce qu'on cherche.
 */
/** les six pions, modulo 7 : tous tournent dans le même sens ; les trois derniers passent à l’intérieur du cercle, sinon des pions se cachent en route */
const CREUX = [0, 0, 0, 180, 120, 120];
const RANGS = 7, CX = 300, CY = 396, R = 200;
export function scenesAf(ctx, O) {
  const { E, clamp, lerp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1);

  scene("horloge", {
    p: { md: "7", S: [], f: 0, k: 0, pi: 0, P: [], a: 3, m: 0, z: 0, L: [], n: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      E("circle", { cx: CX, cy: CY, r: R, class: "k-dim nofill", "stroke-width": 2.5 }, g);
      this.A = Array.from({ length: 12 }, () => ({ l: E("line", { class: "k-a", "stroke-width": 4, "stroke-linecap": "round" }, g), h: E("path", { class: "s-a" }, g) }));
      this.C = Array.from({ length: 13 }, () => ({ c: E("circle", { r: 8, class: "s-ink" }, g), t: fx(g, 0, 0, "", "s-ink af-f", "middle", 34) }));
      this.P = Array.from({ length: 6 }, () => { const G = E("g", {}, g); E("circle", { r: 26, class: "cell" }, G); E("circle", { r: 26, class: "cell hl-a", "stroke-width": 3 }, G); return { G, t: fx(G, 0, 12, "", "s-ink af-f", "middle", 34) }; });
      this.pion = E("circle", { r: 17, class: "s-a" }, g);
      this.L = Array.from({ length: 6 }, (_, i) => fx(g, 620, 236 + i * 68, "", "s-ink af-f", "start", 36));
    },
    ou(v, N, r = R) { const a = (2 * Math.PI * v) / N - Math.PI / 2; return [CX + r * Math.cos(a), CY + r * Math.sin(a)]; },
    render() {
      const p = this.p, N = Number(p.md), S = p.S;
      this.T.set(p.ti, p.su);
      this.C.forEach((q, i) => {
        const on = i < N; show(q.c, on ? 1 : 0); show(q.t, on ? 1 : 0); if (!on) return;
        const [x, y] = this.ou(i, N), [u, v] = this.ou(i, N, R + (p.P.length ? 54 : 40));
        q.c.setAttribute("cx", f1(x)); q.c.setAttribute("cy", f1(y)); q.t.setAttribute("x", f1(u)); q.t.setAttribute("y", f1(v + 12)); setFx(q.t, String(i));
      });
      this.A.forEach((a, i) => {
        const t = i + 1 < S.length ? u01(p.f - i) : 0; [a.l, a.h].forEach((e) => show(e, t > 0.02 ? (i < 4 ? 1 : 1 - 0.85 * u01(p.z)) : 0)); if (t <= 0.02) return;
        const [x0, y0] = this.ou(S[i], N), [x1, y1] = this.ou(S[i + 1], N), D = Math.hypot(x1 - x0, y1 - y0) || 1, c = (x1 - x0) / D, s = (y1 - y0) / D;
        const b = lerp(12, D - 12, t), X = x0 + c * b, Y = y0 + s * b, z = Math.max(12, b - 12);
        a.l.setAttribute("x1", f1(x0 + c * 12)); a.l.setAttribute("y1", f1(y0 + s * 12)); a.l.setAttribute("x2", f1(x0 + c * z)); a.l.setAttribute("y2", f1(y0 + s * z));
        a.h.setAttribute("d", `M${f1(X)} ${f1(Y)}L${f1(X - 18 * c + 9 * s)} ${f1(Y - 18 * s - 9 * c)}L${f1(X - 18 * c - 9 * s)} ${f1(Y - 18 * s + 9 * c)}Z`);
      });
      this.P.forEach((q, i) => {
        const v = p.P[i], on = v != null; show(q.G, on ? 1 : 0); if (!on) return;
        const m = u01(p.m), pas = (((v * (p.a - 1)) % N) + N) % N, [x, y] = this.ou(v + pas * m, N, R - CREUX[i] * Math.sin(Math.PI * m));
        q.G.setAttribute("transform", `translate(${f1(x)} ${f1(y)})`); setFx(q.t, String(v));
      });
      const T = S.length - 1; show(this.pion, T > 0 ? u01(p.pi) : 0);
      if (T > 0) { const k = Math.max(0, p.k), i = Math.floor(k), [x0, y0] = this.ou(S[i % T], N), [x1, y1] = this.ou(S[(i % T) + 1], N); this.pion.setAttribute("cx", f1(lerp(x0, x1, k - i))); this.pion.setAttribute("cy", f1(lerp(y0, y1, k - i))); }
      this.L.forEach((t, i) => { const s = p.L[i] || "", fort = s[0] === "!"; t.setAttribute("class", `${fort ? "s-a" : "s-ink"} af-f`); setFx(t, fort ? s.slice(1) : s); show(t, u01(p.n - i)); });
    },
  });

  const feuille = (copie) => ({
    p: { L: [], n: 0, ti: "", su: "" },
    build(g) {
      this.T = copie ? titre(g, "", "", 122, "start") : titre(g, "", "");
      if (copie) this.M = E("line", { x1: 96, x2: 96, y1: 140, y2: 560, class: "k-a", "stroke-width": 2.5 }, g);
      this.L = Array.from({ length: RANGS }, () => fx(g, copie ? 122 : 500, 0, "", "s-ink af-f", copie ? "start" : "middle", 36));
    },
    render() {
      const p = this.p, N = p.L.length, pas = copie ? 72 : 80, y0 = copie ? 186 : Math.max(180, 326 - ((Math.max(N, 3) - 1) * pas) / 2);
      this.T.set(p.ti, p.su);
      if (copie) this.M.setAttribute("y2", y0 + (Math.max(N, 4) - 1) * pas + 34);
      this.L.forEach((t, i) => {
        const s = p.L[i] || "", o = u01(p.n - i), fort = s[0] === "!";
        t.setAttribute("y", f1(y0 + i * pas)); t.setAttribute("class", `${fort ? "s-a" : "s-ink"} af-f`); setFx(t, fort ? s.slice(1) : s);
        show(t, o); t.setAttribute("transform", `translate(${f1((1 - o) * -14)} 0)`);
      });
    },
  });
  scene("lignes", feuille(false));
  scene("copie", feuille(true));

  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 70, 92, "Ce que tu sais faire", "s-ink af-f", "start", 38);
      const I = [["Décomposer", "diviseurs, PGCD, PPCM : on lit les exposants"], ["Appliquer Fermat", "deux conditions à écrire, puis la congruence"],
        ["Prouver qu’il n’y a pas de solution", "une puissance, deux valeurs, une contradiction"], ["Réunir deux modules", "*m* ∧ *n* = 1 : modulo *m* et *n*, donc modulo *mn*"]];
      this.it = I.map(([a, b], i) => { const G = E("g", {}, g), y = 172 + i * 108; fx(G, 70, y, String(i + 1), "s-a af-f", "start", 40); fx(G, 124, y, a, "s-ink af-f", "start", 36); fx(G, 124, y + 42, b, "s-dim af-p", "start", 31); return G; });
    },
    render() { this.it.forEach((G, i) => { const o = u01(this.p.n - i); G.style.opacity = o; G.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
