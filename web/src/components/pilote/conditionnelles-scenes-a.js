/* eslint-disable */
// @ts-nocheck
/**
 * Scène `jeu` de « Sachant que… » : la figure-clé. Copie ADAPTÉE de `des` (radioactivite-scenes-b.js) : une grille d'objets, et
 * ceux qui ne conviennent plus sortent du jeu ; les boules, leurs rangées nommées et les lignes de calcul viennent de `urne`
 * (denombrement-scenes-b.js), la leçon d'avant.
 *
 *   pop    la population : une urne (dix, douze, r18, r22), « classe » (vingt élèves), « cent » (cent personnes), « portes »
 *   hors   les indices de ceux qui sortent ; sort, 0 à 1 : la sortie. À leur place reste un rond vide, en pointillé
 *   s, so  les cas entourés, et leur mise en valeur ; l, n : les lignes écrites dessous, dévoilées une à une ; res : place gardée
 *   sg     « cent » : les signes + des tests positifs ; cas, 0 à 4 : « portes », les trois cas l'un après l'autre (« ouverte » : la porte que l'animateur ouvre, toujours une chèvre)
 * Avant une réponse, sort, so, n et cas valent 0, sauf ce qu'une étape d'avant a déjà établi.
 */
import { CENT, CLASSE, U10, U12, U18R, U22R } from "./conditionnelles-outils";

export function scenesA(ctx, O) {
  const { E, lerp, clamp, show, scene } = ctx;
  const { fx, setFx, titre } = O;
  const f1 = (v) => v.toFixed(1), u01 = (v) => clamp(v, 0, 1);

  const rang = (u, c, lettre) => u.filter((b) => b.c === c).map((b) => (lettre ? c : String(b.n)));
  const POP = {
    dix: [["rouges", rang(U10, "R")], ["bleues", rang(U10, "B")]],
    douze: [["rouges", rang(U12, "R")], ["bleues", rang(U12, "B")]],
    r18: [["rouges", rang(U18R, "R")], ["vertes", rang(U18R, "V")]],
    r22: [["blanches", rang(U22R, "B", true)], ["rouges", rang(U22R, "R", true)], ["vertes", rang(U22R, "V", true)]],
    classe: [0, 1, 2, 3].map((i) => ["", CLASSE.slice(i * 5, i * 5 + 5).map((x) => x.t || " ")]),
  };
  const NR = 4, NM = 6, RA = 38, DX = 96, DY = 98, PAS = 44;
  scene("jeu", {
    p: { pop: "dix", hors: [], sort: 0, s: [], so: 0, l: [], n: 0, res: 0, sg: 0, cas: 0, ti: "", su: "" },
    build(g) {
      this.T = titre(g, "", "");
      // une urne, ou une classe
      this.U = E("g", {}, g);
      this.vase = E("path", { class: "k-dim nofill", "stroke-width": 4, "stroke-linejoin": "round" }, this.U);
      this.nm = Array.from({ length: NR }, () => fx(this.U, 0, 0, "", "s-ink cd-f", "end", 33));
      this.b = Array.from({ length: NR * NM }, () => {
        const P = E("g", {}, this.U), v = E("circle", { r: RA - 4, class: "k-dim nofill", "stroke-width": 2.5, "stroke-dasharray": "6 8" }, P), G = E("g", {}, P);
        return { P, v, G, c: E("circle", { r: RA, class: "cell cd-boule" }, G), o: E("circle", { r: RA + 8, class: "k-a nofill", "stroke-width": 5 }, G), t: fx(G, 0, 12, "", "s-ink cd-f", "middle", 36) };
      });
      // cent personnes
      this.C = E("g", {}, g);
      this.h = CENT.map((x, i) => {
        const P = E("g", { transform: `translate(${500 + (i % 10 - 4.5) * PAS} ${152 + Math.floor(i / 10) * PAS})` }, this.C), v = E("circle", { r: 4, class: "s-dim" }, P), G = E("g", {}, P);
        return { v, G, c: E("circle", { r: 18, class: "cell cd-pers" }, G), o: E("circle", { r: 18, class: "k-a nofill", "stroke-width": 6 }, G), t: x.positif ? fx(G, 0, 11, "+", "s-ink cd-f", "middle", 34) : null };
      });
      // trois portes, puis les trois cas de même chance
      this.D = E("g", {}, g); this.D1 = E("g", {}, this.D);
      [0, 1, 2].forEach((i) => {
        const x = 130 + i * 280; E("rect", { x, y: 160, width: 180, height: 290, rx: 6, class: "cell cd-boule" }, this.D1);
        E("circle", { cx: x + 152, cy: 310, r: 8, class: "s-ink" }, this.D1);
        fx(this.D1, x + 90, 500, `porte ${i + 1}`, "s-ink cd-f", "middle", 34);
      });
      fx(this.D1, 220, 546, "la tienne", "s-dim cd-f", "middle", 32); fx(this.D1, 640, 546, "il ouvre l’une des deux", "s-dim cd-f", "middle", 32);
      this.D2 = E("g", {}, this.D);
      ["la tienne", "porte 2", "porte 3"].forEach((t, i) => fx(this.D2, 130 + i * 178, 160, t, "s-dim cd-f", "middle", 32));
      this.k = [0, 1, 2].map((r) => {
        const G = E("g", {}, this.D), y = 184 + r * 132;
        [0, 1, 2].forEach((c) => { const x = 48 + c * 178, on = c === r; E("rect", { x, y, width: 164, height: 104, rx: 6, class: `cell${on ? " hl-a" : ""}`, "stroke-width": 3 }, G); fx(G, x + 82, y + 63, on ? "voiture" : r && c ? "ouverte" : "chèvre", `${on ? "s-ink" : "s-dim"} cd-f`, "middle", 34); });
        fx(G, 604, y + 63, r ? "changer gagne" : "garder gagne", `${r ? "s-a" : "s-ink"} cd-f`, "start", 36);
        return G;
      });
      this.L = Array.from({ length: 4 }, () => fx(g, 500, 0, "", "s-ink cd-f", "middle", 34));
    },
    render() {
      const p = this.p, rows = POP[p.pop], cent = p.pop === "cent", portes = p.pop === "portes", st = u01(p.sort), so = u01(p.so);
      this.T.set(p.ti, p.su);
      show(this.U, rows ? 1 : 0); show(this.C, cent ? 1 : 0); show(this.D, portes ? 1 : 0);
      let yl = 612, pas = 46;
      if (rows) {
        const nr = rows.length, nommee = !!rows[0][0], max = Math.max(...rows.map(([, r]) => r.length)), nl = p.l.length ? 1 : u01(p.res); // la place des lignes est gardée dès l’entrée : l’urne ne saute pas
        const H = nr * DY + 40, y0 = nr > 3 ? 132 : lerp(170 + (3 - nr) * 40, 134, nl), W = max * DX + 44 + (nommee ? 170 : 0), x0 = 500 - W / 2;
        this.vase.setAttribute("d", nommee ? `M${f1(x0)} ${f1(y0)} V${f1(y0 + H - 26)} Q${f1(x0)} ${f1(y0 + H)} ${f1(x0 + 26)} ${f1(y0 + H)} H${f1(x0 + W - 26)} Q${f1(x0 + W)} ${f1(y0 + H)} ${f1(x0 + W)} ${f1(y0 + H - 26)} V${f1(y0)}` : "M0 0");
        let k = 0;
        this.b.forEach((b, i) => {
          const r = Math.floor(i / NM), q = i % NM, t = rows[r] && rows[r][1][q];
          show(b.P, t ? 1 : 0); if (!t) return;
          const j = k++, out = p.hors.includes(j) ? st : 0, len = rows[r][1].length;
          const X = nommee ? x0 + 192 + 48 + q * DX : x0 + W / 2 + (q - (len - 1) / 2) * DX;
          b.P.setAttribute("transform", `translate(${f1(X)} ${f1(y0 + 66 + r * DY)})`);
          b.G.setAttribute("transform", `scale(${(1 - 0.4 * out).toFixed(3)})`); show(b.G, 1 - out); show(b.v, out);
          setFx(b.t, t.trim()); show(b.o, p.s.includes(j) ? so : 0);
        });
        this.nm.forEach((t, r) => { setFx(t, nommee && rows[r] ? rows[r][0] : ""); t.setAttribute("x", f1(x0 + 184)); t.setAttribute("y", f1(y0 + 78 + r * DY)); });
        yl = y0 + H + 60; pas = p.l.some((x) => /[_^]/.test(x)) ? 64 : 50;
      }
      if (cent) this.h.forEach((h, i) => {
        const out = p.hors.includes(i) ? st : 0;
        h.G.setAttribute("transform", `scale(${(1 - 0.6 * out).toFixed(3)})`); show(h.G, 1 - out); show(h.v, 0.45 * out);
        show(h.o, p.s.includes(i) ? so : 0); if (h.t) show(h.t, u01(p.sg));
      });
      if (portes) { show(this.D1, 1 - u01(p.cas)); show(this.D2, u01(p.cas - 1)); this.k.forEach((G, r) => show(G, u01(p.cas - 1 - r))); }
      this.L.forEach((t, i) => { setFx(t, p.l[i] || ""); t.setAttribute("y", f1(yl + i * pas)); show(t, p.l[i] ? u01(p.n - i) : 0); });
    },
  });
}
