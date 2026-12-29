/* eslint-disable */
// @ts-nocheck
/**
 * Scènes de « L'atome et la mécanique de Newton », deuxième partie : `niveaux`, l'échelle des énergies, puis `end`.
 *
 * `niveaux` : jeu "hydro" (six niveaux de la leçon), "sm13" (les sept niveaux du sujet), "neon" (SM 2017 N, à l'échelle),
 *             "continu" (aucun niveau : toutes les énergies)
 *     lv   0 → n : les niveaux apparaissent un à un, du bas vers le haut ; v 0/1 leurs valeurs ; ze 0/1 la ligne 0 eV
 *     fl   les flèches, "3-2;4-2" (niveau de départ - niveau d'arrivée), kf 0 → n leur tracé, l'une après l'autre ; ac la flèche à l'accent (−1 : aucune, 9 : la dernière)
 *     ph   des photons absorbés ou non, "5;10,2;11" en eV, depuis n = 1 ; kp 0 → 1 leur montée : pleine si elle tombe sur un niveau, tiretée sinon
 *     bd   0/1 la bande du spectre, dessous ; bg son genre, bk son contenu (en "raies" : une raie par unité) ; ba la raie à l'accent
 *     pa pb pk : un atome, sur le niveau pa, qui passe à pb quand pk dépasse ½ : jamais entre les deux
 * Les hauteurs de l'hydrogène ne sont pas à l'échelle (le sous-titre le dit) : l'ordre est juste, les écarts serrés sont dilatés.
 */
import { NIV, S13, S17, bande, fr } from "./atome-outils";
import { outilsDessin } from "./lois-de-newton-dessin";

export function scenesB(ctx, O, FIN) {
  const { E, clamp, lerp, scene } = ctx;
  const { titre, lab, setFx } = O;
  const { L, fleche, ou } = outilsDessin(ctx);
  const X0 = 180, X1 = 750;
  const YH = [548, 386, 296, 236, 194, 154], YS = [636, 430, 334, 262, 216, 174, 134];

  const JEUX = {
    hydro: { niv: NIV.map((l, i) => ({ ...l, nom: `*n* = ${l.n}`, y: YH[i] })), y0: 112 },
    sm13: { niv: S13.niv.map((l, i) => ({ ...l, nom: `*n* = ${l.n}`, y: YS[i] })), y0: 0 },
    neon: { niv: S17.niv.map((l) => ({ ...l, nom: "", y: 610 - ((l.E - 18.37) / 2.29) * 440 })), y0: 0 },
    continu: { niv: [], y0: 112, bas: 548 },
  };
  /** la hauteur d'une énergie quelconque, entre deux niveaux */
  const hauteur = (J, e) => {
    const N = J.niv; for (let i = 0; i < N.length - 1; i++) if (e <= N[i + 1].E) return lerp(N[i].y, N[i + 1].y, (e - N[i].E) / (N[i + 1].E - N[i].E));
    return N[N.length - 1].y;
  };

  scene("niveaux", {
    p: { jeu: "hydro", tit: "", sub: "", lv: 6, v: 1, ze: 1, fl: "", kf: 0, ac: -1, ph: "", kp: 0, bd: 0, bg: "vide", bk: 0, ba: -1, pa: 0, pb: 0, pk: 0 },
    build(g) { this.ti = titre(g, "", ""); this.ti.S.classList.add("sous-titre"); this.dyn = E("g", {}, g); this.bdG = E("g", {}, g); this.bd = bande(ctx, O, this.bdG, { x0: X0, x1: X1, y: 590, h: 56 }); this.cle = null; },
    monter(p) {
      const d = this.dyn, J = JEUX[p.jeu]; d.textContent = ""; this.J = J;
      this.zG = E("g", {}, d);
      if (J.y0) { L(this.zG, "k-dim", 3, X0, J.y0, X1, J.y0, { "stroke-dasharray": "10 8" }); lab(this.zG, X1 + 16, J.y0 + 10, "0 eV", "nw-s s-ink", "start"); }
      this.co = null;
      if (p.jeu === "continu") {
        E("rect", { x: X0, y: J.y0, width: X1 - X0, height: J.bas - J.y0, class: "s-dim", opacity: 0.28 }, d);
        L(d, "k-ink", 3.5, X0, J.bas, X0, J.y0 - 4); lab(d, X0 - 16, 340, "énergie", "nw-s s-ink", "end");
        this.co = [[250, 180, 500], [420, 300, 390], [590, 210, 440]].map(([x, y1, y2]) => ({ f: fleche(d, "ink", 5), x, y1, y2 }));
      }
      this.N = J.niv.map((l) => {
        const h = E("g", {}, d); L(h, "k-ink", 4.5, X0, l.y, X1, l.y);
        if (l.nom) lab(h, X0 - 16, l.y + 10, l.nom, "nw-s s-ink", "end");
        const v = lab(h, X1 + 16, l.y + 10, l.t, "nw-s s-ink", "start"); return { h, v };
      });
      const M = p.fl ? p.fl.split(";").map((s) => s.split("-").map(Number)) : [];
      this.F = M.map(([a, b], i) => {
        const x = M.length === 1 ? 460 : X0 + 90 + (i * (X1 - X0 - 180)) / Math.max(1, M.length - 1);
        return { f: fleche(d, p.ac === i || p.ac === 9 && i === M.length - 1 ? "a" : "ink", 6), x, y1: J.niv[a - 1].y, y2: J.niv[b - 1].y };
      });
      const P = p.ph ? p.ph.split(";").map(Number) : [];
      this.P = P.map((e, i) => {
        const x = P.length === 1 ? 460 : X0 + 100 + (i * (X1 - X0 - 200)) / (P.length - 1), at = J.niv[0].E + e, ok = J.niv.some((l) => Math.abs(l.E - at) < 0.006), y = hauteur(J, at);
        const f = fleche(d, ok ? "a" : "dim", 6, ok ? "" : "12 9"), y1 = J.niv[0].y;
        const t = lab(d, x, y1 + 42, `${fr(e, Math.abs(e * 10 - Math.round(e * 10)) > 1e-6 ? 2 : 1)} eV`, "nw-s s-ink", "middle");
        // le verdict se lit sous l'énergie, ou à sa suite, dans le même texte, quand il n'y a qu'un photon : près de la flèche, il croisait la voisine
        const mot = ok ? "absorbé" : "refusé", seul = P.length === 1, val = t.textContent, c = seul ? null : lab(d, x, y1 + 80, mot, "nw-s s-ink", "middle");
        return { f, x, y1, y, t, c, val, mot };
      });
      this.at = E("circle", { cx: 640, r: 15, class: "s-ink" }, d);
    },
    render() {
      const p = this.p, cle = [p.jeu, p.fl, p.ph, p.ac].join("|");
      if (this.cle !== cle) { this.cle = cle; this.monter(p); }
      this.ti.set(p.tit, p.sub);
      this.zG.style.opacity = ou(p.ze);
      this.N.forEach((n, i) => { n.h.style.opacity = ou(p.lv - i); n.v.style.opacity = ou(p.v); });
      if (this.co) this.co.forEach((c, i) => { const k = clamp(p.kf - i, 0, 1); c.f.set(c.x, c.y1, c.x, lerp(c.y1, c.y2, k)); });
      this.F.forEach((c, i) => { const k = clamp(p.kf - i, 0, 1); c.f.set(c.x, c.y1, c.x, lerp(c.y1, c.y2, k)); });
      this.P.forEach((c) => { const k = ou(p.kp); c.f.set(c.x, c.y1, c.x, lerp(c.y1, c.y, k)); if (c.c) c.c.style.opacity = ou(p.kp * 4 - 3); else setFx(c.t, p.kp > 0.9 ? `${c.val} : ${c.mot}` : c.val); });
      this.at.style.display = Math.round(p.pa) ? "" : "none";
      const na = Math.round(p.pk > 0.5 ? p.pb : p.pa);
      if (na) this.at.setAttribute("cy", this.J.niv[na - 1].y);
      this.bdG.style.opacity = ou(p.bd);
      this.bd.set(p.bg, p.bk, { parRaie: p.bg === "raies", acc: p.ba, quest: p.bg === "plein" });
    },
  });

  scene("end", {
    p: { n: 0 },
    build(g) {
      titre(g, "Ce que tu as compris", "");
      this.items = FIN.map((l, i) => {
        const gg = E("g", {}, g), y = 122 + i * 92;   // la dernière ligne reste au-dessus de « Rejouer l’étape »
        lab(gg, 56, y + 8, String(i + 1), "nw-g s-ink", "start"); lab(gg, 100, y, l[0], "nw-l s-ink", "start"); lab(gg, 100, y + 38, l[1], "nw-s s-c", "start");
        return gg;
      });
    },
    render() { this.items.forEach((g, i) => { const o = clamp(this.p.n - i, 0, 1); g.style.opacity = o; g.setAttribute("transform", `translate(${((1 - o) * -16).toFixed(1)} 0)`); }); },
  });
}
