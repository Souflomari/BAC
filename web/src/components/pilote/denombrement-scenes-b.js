/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « Compter un tirage », seconde partie. Copies ADAPTÉES :
 *   `urne`    la grille d'objets de `des` (radioactivite-scenes-b.js) : les dés deviennent des boules marquées d'une lettre ou
 *             d'un numéro, rangées par couleur dans l'urne. `u` : l'urne ; s, so : les boules encerclées ; n : les lignes écrites
 *             dessous (l), dévoilées une à une ; dix bobines et le pompon à trois brins pour l'énigme.
 *   `places`  une ligne de cases vides de `table` (respiration-fermentation-scenes-a.js) : une case par choix qui se suit.
 *   `listes`  les 60 listes de trois fils, en petit : tri 0 (rangées par ordre) à 1 (rangées en paquets), lit : le paquet
 *             rouge-orange-vert, tout : les dix paquets ; suites 1 : seulement les suites de RO.
 *   `table`   le tableau de la même leçon : des phrases et leurs nombres, une rangée de nombres, une copie.
 *   `end`     complexes-3-scenes-c.js.
 * Rien de ce qui répond à une question n'est visible avant : so, co, n, lit, tout, enc et dv valent 0 jusqu'à la réponse.
 */
import { FILS, U18, U19, U22, U24N, U24R, tirages } from "./denombrement-outils";

export function scenesB(ctx, O) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1);

  /* ============================== urne ============================== */
  const rang = (u, c) => u.filter((b) => b.c === c).map((b) => String(b.n ?? c));
  const URNES = {
    cinq: { rows: [["", ["B", "B", "B", "R", "R"]]] },
    bobines: { rows: [["", ["1", "2", "3", "4", "5"]], ["", ["6", "7", "8", "9", "10"]]], pompon: ["2", "5", "9"] },
    dix: { rows: [["", ["1", "2", "3", "4", "5"]], ["", ["6", "7", "8", "9", "10"]]] },
    sept: { rows: [["", ["1", "2", "3", "4"]], ["", ["5", "6", "7"]]] },
    n18: { rows: [["rouges", rang(U18, "R")], ["blanches", rang(U18, "B")]] },
    n24: { rows: [["", U24N.slice(0, 4).map((b) => String(b.n))], ["", U24N.slice(4).map((b) => String(b.n))]] },
    n19: { rows: [["vertes", rang(U19, "V")], ["rouges", rang(U19, "R")], ["noire", rang(U19, "N")]] },
    n22: { rows: [["blanches", rang(U22, "B")], ["vertes", rang(U22, "V")], ["rouges", rang(U22, "R")]] },
    r24: { rows: [["blanches", rang(U24R, "B")], ["noires", rang(U24R, "N")], ["verte", rang(U24R, "V")]] },
  };
  const NR = 3, NB_MAX = 6, R = 38;
  scene("urne", {
    p: { u: "cinq", s: [], so: 0, l: [], n: 0, res: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.vase = E("path", { class: "k-dim nofill", "stroke-width": 4, "stroke-linejoin": "round" }, g);
      this.nm = Array.from({ length: NR }, () => fx(g, 0, 0, "", "s-ink dn-f", "end", 33));
      this.b = Array.from({ length: NR * NB_MAX }, () => {
        const G = E("g", {}, g);
        return { G, c: E("circle", { r: R, class: "cell dn-boule" }, G), o: E("circle", { r: R + 8, class: "k-a nofill", "stroke-width": 5 }, G), t: fx(G, 0, 12, "", "s-ink dn-f", "middle", 36) };
      });
      this.L = Array.from({ length: 4 }, () => fx(g, 500, 0, "", "s-ink dn-f", "middle", 33));
      this.P = O.pompon(g, 790, 260, 3, 80);
    },
    render() {
      const p = this.p, U = URNES[p.u] || URNES.cinq, nr = U.rows.length, nommee = !!U.rows[0][0], pm = !!U.pompon;
      this.T.set(p.ti, p.su);
      const max = Math.max(...U.rows.map(([, r]) => r.length)), DX = 96, DY = 98, nl = p.l.length ? 1 : u01(p.res); // la place des lignes est gardée dès l’entrée : l’urne ne saute pas
      const H = nr * DY + 40, y0 = lerp(170 + (3 - nr) * 40, 134, nl), W = max * DX + 44 + (nommee ? 170 : 0), x0 = pm ? 40 : 500 - W / 2;
      this.vase.setAttribute("d", `M${f1(x0)} ${f1(y0)} V${f1(y0 + H - 26)} Q${f1(x0)} ${f1(y0 + H)} ${f1(x0 + 26)} ${f1(y0 + H)} H${f1(x0 + W - 26)} Q${f1(x0 + W)} ${f1(y0 + H)} ${f1(x0 + W)} ${f1(y0 + H - 26)} V${f1(y0)}`);
      let k = 0;
      this.b.forEach((b, i) => {
        const r = Math.floor(i / NB_MAX), q = i % NB_MAX, t = U.rows[r] && U.rows[r][1][q];
        show(b.G, t ? 1 : 0); if (!t) return;
        const on = p.s.includes(k++), len = U.rows[r][1].length;
        const X = nommee ? x0 + 192 + 48 + q * DX : x0 + W / 2 + (q - (len - 1) / 2) * DX;
        b.G.setAttribute("transform", `translate(${f1(X)} ${f1(y0 + 66 + r * DY)})`);
        setFx(b.t, t); show(b.o, on ? u01(p.so) : 0);
      });
      this.nm.forEach((t, r) => { const x = nommee && U.rows[r]; setFx(t, x ? U.rows[r][0] : ""); t.setAttribute("x", f1(x0 + 184)); t.setAttribute("y", f1(y0 + 78 + r * DY)); });
      const yl = y0 + H + (pm ? 96 : 56); // sous les brins du pompon
      this.L.forEach((t, i) => { setFx(t, p.l[i] || ""); t.setAttribute("y", f1(yl + i * 46)); show(t, p.l[i] ? u01(p.n - i) : 0); });
      show(this.P.G, pm ? 1 : 0); if (pm) this.P.set(U.pompon);
    },
  });

  /* ============================== places ============================== */
  const PL = {
    fils: { h: ["1er fil", "2e fil", "3e fil"], stock: FILS, ch: ["5 choix", "5 choix", "5 choix"] },
    podium: { h: ["or", "argent", "bronze"], stock: ["1", "2", "3", "4", "5", "6", "7"], ch: ["7 choix", "6 choix", "5 choix"] },
    tirages: { h: ["1er tirage", "2e tirage", "3e tirage"], stock: ["B", "B", "N", "N", "N", "N"], ch: [], ord: ["BBN", "BNB", "NBB"].map((t) => [...t]), nb: { B: 2, N: 4 } },
  };
  scene("places", {
    p: { j: "fils", co: 0, od: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.B = [0, 1, 2].map((i) => { const x = 170 + i * 230; return { x, h: fx(g, x + 100, 176, "", "s-ink dn-f", "middle", 33), r: E("rect", { x, y: 196, width: 200, height: 110, rx: 8, class: "cell" }, g), t: fx(g, x + 100, 266, "", "s-a dn-f", "middle", 36) }; });
      this.S = E("g", {}, g);
      this.st = Array.from({ length: 7 }, () => { const G = E("g", {}, this.S); E("circle", { r: 38, class: "cell dn-boule" }, G); return { G, t: fx(G, 0, 12, "", "s-ink dn-f", "middle", 36) }; });
      this.O = [0, 1, 2].map((i) => { const G = E("g", {}, g), y = 366 + i * 78; const L = [0, 1, 2].map((c) => fx(G, 270 + c * 230, y, "", "s-ink dn-f", "middle", 38)); return { G, L, n: fx(G, 850, y, "", "s-a dn-f", "start", 38) }; });
    },
    render() {
      const p = this.p, D = PL[p.j] || PL.fils, n = D.stock.length, od = D.ord ? u01(p.od) : 0; // les boules descendent d’abord, les trois rangées s’écrivent ensuite
      this.T.set(p.ti, p.su);
      this.B.forEach((b, i) => { setFx(b.h, D.h[i]); setFx(b.t, D.ch[i] || ""); show(b.t, u01(p.co * 3 - i)); });
      this.st.forEach((s, i) => { const t = D.stock[i]; show(s.G, t ? 1 - 0.65 * od : 0); if (!t) return; s.G.setAttribute("transform", `translate(${f1(500 + (i - (n - 1) / 2) * 104)} ${f1(lerp(430, 604, od))})`); setFx(s.t, t); });
      this.O.forEach((o, i) => { show(o.G, D.ord ? u01(p.od - 1 - i) : 0); o.L.forEach((t, c) => setFx(t, D.ord ? `${D.ord[i][c]} : ${D.nb[D.ord[i][c]]} choix` : "")); setFx(o.n, D.ord ? `→ ${D.ord[i].reduce((x, c) => x * D.nb[c], 1)}` : ""); });
    },
  });

  /* ============================== listes ============================== */
  const LISTES = tirages(5, 3, "successif"), GROUPES = tirages(5, 3, "simultane").map((t) => t.join(""));
  const rangs = {};
  const PLACE = LISTES.map((t, i) => { const q = GROUPES.indexOf([...t].sort().join("")); const j = (rangs[q] = (rangs[q] ?? -1) + 1); return { t: t.map((k) => FILS[k]).join(""), q, i, j }; });
  scene("listes", {
    p: { suites: 0, tri: 0, un: 0, lit: 0, tout: 0, fin: 0, k: "", ko: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      this.A = E("g", {}, g); this.B = E("g", {}, g);
      // les suites de RO
      fx(this.A, 230, 352, "RO", "s-ink dn-f", "middle", 60);
      ["V", "J", "N"].forEach((c, i) => { const y = 220 + i * 120; E("line", { x1: 300, y1: 332, x2: 520, y2: y - 10, class: "k-ink", "stroke-width": 3 }, this.A); fx(this.A, 640, y + 6, `RO${c}`, "s-ink dn-f", "middle", 48); });
      this.fin = fx(this.A, 500, 586, "20 débuts, 3 suites chacun", "s-a dn-f", "middle", 34);
      const CW = 96, CH = 66;
      this.CW = CW; this.CH = CH;
      this.cad = GROUPES.map((_, q) => E("rect", { x: 20 + q * CW + 3, y: 142, width: CW - 6, height: 6 * CH + 8, rx: 8, class: "k-ink nofill", "stroke-width": 3 }, this.B));
      this.L = PLACE.map((x) => { const G = E("g", {}, this.B); return { G, b: E("rect", { x: -26, y: -4, width: 52, height: 8, rx: 4, class: "s-dim" }, G), t: fx(G, 0, 12, x.t, "s-ink dn-f", "middle", 33) }; });
      this.K = fx(this.B, 500, 604, "", "s-ink dn-f", "middle", 34);
    },
    render() {
      const p = this.p, s = p.suites > 0.5, tri = u01(p.tri);
      this.T.set(p.ti, p.su); show(this.A, s ? 1 : 0); show(this.B, s ? 0 : 1); show(this.fin, u01(p.fin));
      PLACE.forEach((x, i) => {
        const L = this.L[i], X = lerp(i % 10, x.q, tri), Y = lerp(Math.floor(i / 10), x.j, tri), rov = x.q === 0;
        L.G.setAttribute("transform", `translate(${f1(20 + (X + 0.5) * this.CW)} ${f1(150 + (Y + 0.5) * this.CH)})`);
        const v = Math.max(x.t === "ROV" ? u01(p.un) : 0, rov ? u01(p.lit) : 0, u01(p.tout * 10 - x.q));
        show(L.t, u01(1.6 * v - 0.6)); show(L.b, u01(1 - 2.6 * v) * 0.7); // le tiret part avant que les lettres arrivent
        L.t.setAttribute("class", `dn-f ${rov ? "s-a" : "s-ink"}`);
      });
      this.cad.forEach((c, q) => { c.setAttribute("class", `nofill ${q ? "k-ink" : "k-a"}`); show(c, q ? u01(p.tout * 10 - q) : Math.max(tri > 0.98 ? 1 : 0, 0)); });
      setFx(this.K, p.k); show(this.K, u01(p.ko));
    },
  });

  /* ============================== table ============================== */
  const LG = [["exactement deux rouges", "2"], ["au moins deux rouges", "2 ; 3"], ["au plus une rouge", "0 ; 1"], ["aucune rouge", "0"]];
  scene("table", {
    p: { T: "phrases", nl: 0, enc: 0, dv: 0, ti: "", su: "" },
    build(g) {
      this.Tt = titre(g, "", "");
      this.A = E("g", {}, g); this.B = E("g", {}, g); this.C = E("g", {}, g);
      this.l = LG.map(([a, b], i) => {
        const y = 200 + i * 96, h = E("rect", { x: 60, y: y - 34, width: 880, height: 88, class: "cell" }, this.A);
        fx(this.A, 90, y + 22, a, "s-ink dn-f", "start", 34);
        return { h, t: fx(this.A, 780, y + 22, b, "s-a dn-f", "middle", 38) };
      });
      fx(this.A, 780, 150, "nombre de rouges", "s-dim dn-f", "middle", 31);
      this.c = [0, 1, 2, 3].map((n) => { const x = 170 + n * 170; const r = E("rect", { x, y: 250, width: 150, height: 130, rx: 8, class: "cell" }, this.B); fx(this.B, x + 75, 334, String(n), "s-ink dn-f", "middle", 56); return r; });
      fx(this.B, 500, 210, "rouges parmi les trois boules", "s-ink dn-f", "middle", 33);
      this.a = fx(this.B, 585, 440, "A est réalisé", "s-a dn-f", "middle", 34);
      this.na = fx(this.B, 245, 440, "A échoue", "s-ink dn-f", "middle", 34);
      // la copie de 2022 : son calcul, puis les trois façons d'y compter le même trio
      fx(this.C, 500, 176, "3 blanches, 3 vertes, 4 rouges : on en tire trois", "s-ink dn-f", "middle", 33);
      E("rect", { x: 150, y: 206, width: 700, height: 150, rx: 8, class: "cell" }, this.C);
      fx(this.C, 190, 296, "*p*(D) =", "s-ink dn-f", "start", 38);
      fx(this.C, 575, 264, "C_{4}^{2} × C_{8}^{1}", "s-ink dn-f", "middle", 36);
      E("line", { x1: 340, y1: 284, x2: 810, y2: 284, class: "k-ink", "stroke-width": 3 }, this.C);
      fx(this.C, 575, 330, "120", "s-ink dn-f", "middle", 38);
      this.d = ["R_{1} R_{2}  puis  R_{3}", "R_{1} R_{3}  puis  R_{2}", "R_{2} R_{3}  puis  R_{1}"].map((t, i) => fx(this.C, 500, 420 + i * 58, t, "s-ink dn-f", "middle", 38));
      this.dt = fx(this.C, 500, 610, "le même trio, compté trois fois", "s-a dn-f", "middle", 34);
    },
    render() {
      const p = this.p, dv = p.dv; this.Tt.set(p.ti, p.su);
      show(this.A, p.T === "phrases" ? 1 : 0); show(this.B, p.T === "nombres" ? 1 : 0); show(this.C, p.T === "copie" ? 1 : 0);
      this.l.forEach((l, i) => { show(l.t, u01(p.nl - i)); });
      this.c.forEach((r, n) => r.setAttribute("class", `cell${n && p.enc > 0.02 ? " hl-a" : ""}`));
      show(this.a, u01(p.enc)); show(this.na, u01(p.enc));
      this.d.forEach((t, i) => show(t, u01(dv - i))); show(this.dt, u01(dv - 3));
    },
  });

  /* ============================== la fin ============================== */
  scene("end", {
    p: { n: 0 },
    build(g) {
      fx(g, 70, 92, "Devant un tirage, quatre questions", "s-ink dn-f", "start", 38);
      const I = [["Remet-on la boule ?", ["oui : toutes les cases ; non : sans la diagonale"]], ["L’ordre compte-t-il ?", ["non, et sans remise : on divise par le nombre d’ordres"]],
        ["Quel mot relie les conditions ?", ["« puis » : on multiplie", "« ou » : on ajoute, moins les communs", "« à la fois » : les communs", "« au moins » : on pense au contraire"]], ["Le haut est-il compté comme le bas ?", ["avec ordre des deux côtés, ou sans ordre"]]];
      this.it = I.map(([a, B], i) => {
        const G = E("g", {}, g), y = [160, 258, 356, 580][i];
        fx(G, 70, y, String(i + 1), "s-a dn-f", "start", 40); fx(G, 124, y, a, "s-ink dn-f", "start", 36);
        B.forEach((b, k) => fx(G, 124, y + 40 + k * 38, b, "s-dim dn-p", "start", 31));
        return G;
      });
    },
    render() { this.it.forEach((G, i) => { const o = u01(this.p.n - i); G.style.opacity = o; G.setAttribute("transform", `translate(${f1((1 - o) * -16)} 0)`); }); },
  });
}
