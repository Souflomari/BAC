/* eslint-disable */
// @ts-nocheck
/**
 * Les lieux de la scène `coupe` (patron : `chaine` de « Une Terre à −18 °C »), première moitié : la montagne de l'énigme, plier, casser,
 * poser du vieux sur du jeune. Un lieu à la fois ; `r` : ce que la réponse révèle ; `s` : le raccourcissement ; `n` : les paires ou les cartes posées.
 * Chaque lieu est une fonction qui dessine dans `g` et rend, si besoin, sa fonction de mise à jour (p) => void.
 */
import { SUJETS } from "./geologie-chaines-sujets.js";
import { amplitude, clamp, epaisseur, f1, fr, lerp, longueur, NB } from "./geologie-chaines-outils.js";

export function lieuxA(ctx, O) {
  const { E } = ctx;
  const { fx, setFx, show, fleche, bloc, zone, trait, bande, plaques, repere } = O;
  const cos = Math.cos, PI = Math.PI;
  const MOT = ["argile", "calc", "sable", "hach", "sed"];           // cinq couches, de la plus ancienne à la plus récente
  const demi = (g, x, y, a, sens, cls = "ink", l = 84) => { // une demi-flèche le long d'une faille d'angle a
    const gg = E("g", { transform: `translate(${x} ${y}) rotate(${a}) scale(${sens} 1)` }, g); E("path", { d: `M${-l / 2} 0 H${l / 2} L${l / 2 - 26} -17`, class: `k-${cls} nofill`, "stroke-width": 7, "stroke-linejoin": "round", "stroke-linecap": "round" }, gg); return gg; };

  return {
    /* l'énigme : une montagne, une lave en coussins */
    chenaillet(g) {
      zone(g, "M40 610 L40 540 L190 470 L300 500 L430 330 L520 214 L590 262 L690 380 L800 450 L960 520 L960 610 Z", "vide", 6);
      zone(g, "M430 330 L520 214 L590 262 L690 380 L560 372 Z", "cous", 4);
      E("line", { x1: 40, y1: 610, x2: 960, y2: 610, class: "k-dim", "stroke-width": 4, "stroke-dasharray": "14 10" }, g); fx(g, 60, 656, "niveau de la mer", "ge-p s-dim");
      fx(g, 520, 190, `2${NB}634${NB}m`, "ge-g s-ink", "middle");
      const L = E("g", {}, g); E("circle", { cx: 800, cy: 250, r: 132, class: "s-bg k-ink", "stroke-width": 5 }, L); E("line", { x1: 616, y1: 312, x2: 674, y2: 286, class: "k-ink", "stroke-width": 4 }, L);
      [[740, 212, 44, 27], [832, 196, 48, 28], [700, 262, 30, 21], [776, 270, 46, 28], [868, 256, 40, 25], [742, 324, 42, 25], [832, 324, 46, 26]].forEach(([cx, cy, rx, ry]) => { E("ellipse", { cx, cy, rx, ry, class: "ge-oph k-ink", "stroke-width": 4 }, L); E("ellipse", { cx, cy, rx: rx - 11, ry: ry - 9, class: "nofill ge-clair", "stroke-width": 3 }, L); });
      fx(g, 800, 104, "basalte en coussins", "ge-n s-ink", "middle");
    },
    /* cinq couches à plat, au fond d'une mer */
    pile(g) {
      E("path", { d: "M60 150 H940 V240 H60 Z", style: "fill:url(#ge-m-eau)" }, g); E("line", { x1: 60, y1: 150, x2: 940, y2: 150, class: "k-dim", "stroke-width": 4 }, g); fx(g, 500, 206, "la mer", "ge-p s-dim", "middle");
      [70, 96, 64, 78, 82].reduce((y, h, i) => { zone(g, `M60 ${y} H940 V${y + h} H60 Z`, MOT[4 - i], 4); return y + h; }, 240);
      const R = E("g", {}, g); fleche(R, 500, 300, 500, 600, "a", 8); fx(R, 530, 460, "de plus en plus ancien", "ge-n s-a"); return (p) => show(R, p.r);
    },
    /* deux plaques qui se rapprochent */
    plaques(g) {
      const A = E("g", {}, g), B = E("g", {}, g); plaques(A, "ocean", 30, 210, 0.94); plaques(B, "subduction", 30, 210, 0.94);
      fleche(g, 130, 236, 250, 236, "ink", 9); fleche(g, 872, 236, 752, 236, "ink", 9); fx(g, 500, 240, "océan", "ge-n s-ink", "middle");
      fx(g, 300, 560, "plaque de gauche", "ge-n s-ink", "middle"); fx(g, 300, 598, "elle porte aussi un océan", "ge-p s-dim", "middle"); fx(g, 790, 620, "plaque de droite", "ge-n s-ink", "middle"); fx(g, 790, 658, "elle porte un continent", "ge-p s-dim", "middle");
      return (p) => { show(A, 1 - 2 * p.r); show(B, 2 * p.r - 1); };
    },
    /* les étoffes de James Hall */
    etoffes(g) {
      const N = 5, ep = 26, L0 = 720, P = Array.from({ length: N }, (_, i) => E("path", { class: `${i % 2 ? "s-bg" : "ge-bande"} k-ink`, "stroke-width": 4, "stroke-linejoin": "round" }, g));
      const poids = E("g", {}, g); E("rect", { x: -225, y: -42, width: 450, height: 42, class: "ge-oph k-ink", "stroke-width": 4 }, poids); fx(poids, 0, -58, "une porte, chargée de poids", "ge-p s-ink", "middle");
      const G = E("g", {}, g), D = E("g", {}, g); [G, D].forEach((x) => E("rect", { x: -13, y: -250, width: 26, height: 250, class: "s-ink" }, x)); fleche(G, -110, -130, -26, -130, "a", 9); fleche(D, 110, -130, 26, -130, "a", 9);
      E("line", { x1: 40, y1: 560, x2: 960, y2: 560, class: "k-ink", "stroke-width": 6 }, g);
      return (p) => {
        const l = L0 * (1 - 0.3 * p.r), A = p.r < 0.01 ? 0 : amplitude(L0, l, 2), x0 = 500 - l / 2, x1 = 500 + l / 2, bas = 556 - ep / 2;
        const mi = (i) => (x) => bas - i * ep - A * (1 + cos((2 * PI * 2 * (x - x0)) / l + PI)) / 1;
        P.forEach((e, i) => e.setAttribute("d", bande((x) => mi(i)(x) - ep / 2, (x) => mi(i)(x) + ep / 2, x0, x1, 80)));
        poids.setAttribute("transform", `translate(500 ${f1(bas - 4 * ep - ep / 2 - 2 * A)})`); G.setAttribute("transform", `translate(${f1(x0 - 14)} 560)`); D.setAttribute("transform", `translate(${f1(x1 + 14)} 560)`);
      };
    },
    /* une bande que l'on raccourcit, à surface constante */
    bande(g) {
      const P = [0, 1, 2, 3].map((i) => { const gg = E("g", {}, g); return [E("path", { class: "s-bg k-ink", "stroke-width": 4 }, gg), E("path", { style: `fill:url(#ge-m-${MOT[i]})` }, gg)]; });
      const c1 = E("path", { class: "k-ink nofill", "stroke-width": 4 }, g), t1 = fx(g, 500, 652, "", "ge-n s-ink", "middle"), c2 = E("path", { class: "k-a nofill", "stroke-width": 5 }, g), t2 = fx(g, 0, 0, "", "ge-n s-a", "middle"), F = [E("g", {}, g), E("g", {}, g)];
      fleche(F[0], -104, 0, -14, 0, "ink", 10); fleche(F[1], 104, 0, 14, 0, "ink", 10); fx(g, 500, 700, "épaisseur agrandie, hors échelle", "ge-p s-dim", "middle");
      return (p) => {
        const l = 7.2 * longueur(p.s), e = 17 * epaisseur(p.s), x0 = 500 - l / 2, x1 = 500 + l / 2, bas = 560, A = 46 * Math.sqrt(clamp(p.s / 0.3, 0, 1)), v = (x) => A * (cos((2 * PI * 3 * (x - x0)) / l) - 0) * 0.5;
        P.forEach((L, i) => { const y = (k) => (x) => bas - (e * k) / 4 - (v(x) * k) / 4; const d = bande(y(i + 1), y(i), x0, x1, 72); L.forEach((q) => q.setAttribute("d", d)); });
        c1.setAttribute("d", `M${f1(x0)} 590 V610 H${f1(x1)} V590`); setFx(t1, `${fr(longueur(p.s), 0)} km de long`);
        const ym = bas - e / 2, xm = 500 + l / 12; c2.setAttribute("d", `M${f1(xm)} ${f1(bas - e)} V${bas}`); // là où l'ondulation passe par zéro : l'épaisseur moyenne
        setFx(t2, `${fr(epaisseur(p.s), 1)} km`); t2.setAttribute("x", f1(xm + 78)); t2.setAttribute("y", f1(ym + 11));
        F[0].setAttribute("transform", `translate(${f1(x0)} ${f1(ym)})`); F[1].setAttribute("transform", `translate(${f1(x1)} ${f1(ym)})`);
      };
    },
    /* un anticlinal et un synclinal, sol aplani */
    pli(g) {
      const A = 130, ys = [150, 210, 270, 330, 390, 900], Y = (m) => (x) => m - A * cos((2 * PI * (x - 270)) / 920), sol = 325, id = "ge-c-pli";
      E("rect", { x: 40, y: sol, width: 920, height: 295 }, E("clipPath", { id }, g)); const C = E("g", { "clip-path": `url(#${id})` }, g);
      for (let i = 0; i < 5; i++) zone(C, bande(Y(ys[i] + 45), Y(ys[i + 1] + 45), 40, 960, 90), MOT[4 - i], 4);
      E("rect", { x: 40, y: sol, width: 920, height: 295, class: "nofill k-ink", "stroke-width": 5 }, g);
      [[270, 420, 1], [66, 382, 2], [474, 382, 2], [730, 355, 5], [730, 415, 4], [730, 475, 3], [730, 535, 2], [730, 592, 1]].forEach(([x, y, n]) => { E("circle", { cx: x, cy: y, r: 23, class: "s-bg k-ink", "stroke-width": 4 }, g); fx(g, x, y + 11, String(n), "ge-n s-ink", "middle"); });
      fx(g, 270, 306, "anticlinal", "ge-ti s-ink", "middle"); fx(g, 730, 306, "synclinal", "ge-ti s-ink", "middle"); fx(g, 500, 668, "couche 1 : déposée en premier ; couche 5 : en dernier", "ge-p s-dim", "middle");
      const V = E("g", {}, g); E("path", { d: `M${Array.from({ length: 41 }, (_, i) => { const x = lerp(60, 480, i / 40); return `${f1(x)} ${f1(Y(300)(x))}`; }).join(" L")}`, class: "k-a nofill", "stroke-width": 5, "stroke-dasharray": "14 10" }, V); fx(V, 500, 178, "le pli, avant l’érosion", "ge-p s-a");
      return (p) => show(V, p.r);
    },
    /* le schéma de 2023, rattrapage : quatre repères à nommer */
    mots(g) {
      SUJETS.mots.forEach(([k, d]) => (k === "trait" || k === "tiret" ? trait(g, d, "k-ink", k === "tiret" ? 4 : 5, k === "tiret" ? "14 9" : "") : zone(g, d, k, 4)));
      trait(g, "M200.7 580.7 q1.5 11.6 13 11.6 H323 q8.7 0 10.2 11.6 q1.5 -11.6 10.2 -11.6 H453.5 q11.6 0 13 -11.6", "k-ink", 5);
      [[332, 632], [78, 290], [182, 118], [876, 170]].forEach(([x, y], i) => { E("circle", { cx: x, cy: y, r: 28, class: "s-bg k-ink", "stroke-width": 5 }, g); fx(g, x, y + 11, String(i + 1), "ge-n s-ink", "middle"); });
      this.on = [[332, 632], [78, 290], [182, 118], [876, 170]].map(([x, y]) => E("circle", { cx: x, cy: y, r: 34, class: "nofill k-a", "stroke-width": 6 }, g));
      const N = [["pli anticlinal", 376, 643, "start"], ["charnière", 40, 246, "start"], ["plan axial", 40, 76, "start"], ["flanc", 876, 122, "middle"]].map(([t, x, y, a]) => fx(g, x, y, t, "ge-ti s-a", a));
      return (p) => { N.forEach((t, i) => show(t, clamp(p.n - i, 0, 1))); this.on.forEach((c, i) => show(c, Math.round(p.n) === i ? 1 : 0)); };
    },
    /* trois plis, leur plan axial */
    types(g) {
      const F = [{ x: 172, y: 420, a: 0, b: 0, A: 150, w: 62, t: "droit" }, { x: 514, y: 420, a: 46, b: 30, A: 108, w: 42, t: "déversé" }, { x: 830, y: 390, a: 88, b: 84, A: 90, w: 58, t: "couché" }];
      const N = F.map((f, i) => {
        const a = (f.a * PI) / 180, vx = Math.sin(a), vy = -cos(a), b = (f.b * PI) / 180, ux = cos(b), uy = Math.sin(b), pt = (t, d) => { const u = f.w * t, v = f.A * cos(t * 0.86) - d; return `${f1(f.x + u * ux + v * vx)} ${f1(f.y + u * uy + v * vy)}`; };
        const T = Array.from({ length: 41 }, (_, k) => lerp(-1.95, 1.95, k / 40)), arc = (d) => T.map((t) => pt(t, d));
        [0, 38, 76].forEach((d, j) => zone(g, `M${arc(d).join(" L")} L${arc(d + 38).reverse().join(" L")} Z`, ["sed", "hach", "sable"][j], 4));
        const x1 = f.x + (f.A + 46) * vx, y1 = f.y + (f.A + 46) * vy, x2 = f.x - 60 * vx, y2 = f.y - 60 * vy; E("line", { x1, y1, x2, y2, class: "k-a", "stroke-width": 6, "stroke-dasharray": "16 10" }, g);
        const c = [170, 500, 830][i]; bloc(g, c, 612, ["plan axial vertical", "plan axial penché", "plan axial presque à plat"][i], 15, "ge-p s-ink");
        return fx(g, c, 180, `pli ${f.t}`, "ge-ti s-ink", "middle");
      });
      const on = [0, 1, 2].map((i) => E("rect", { x: 12 + i * 328, y: 130, width: 320, height: 556, rx: 12, class: "nofill k-ink", "stroke-width": 5 }, g));
      return (p) => { N.forEach((t, i) => show(t, clamp(p.n - i, 0, 1))); on.forEach((c, i) => show(c, Math.round(p.n) === i ? 1 : 0)); };
    },
    /* trois blocs cassés */
    failles(g) {
      const N = [0, 1, 2].map((i) => {
        const x = 24 + i * 326, w = 300, gg = E("g", {}, g), R = E("g", {}, g), c = x + w / 2;
        if (i < 2) { const d = i ? 58 : -58, bas = 560, F = (y) => x + 104 + ((y - 250) * 100) / 310; // plan incliné : le bloc de droite repose dessus
          [["M", F, "g"], ["M", F, "d"]].forEach(([, f, c2]) => { const dy = c2 === "g" ? 0 : d; [[300, 370, "hach"], [370, 440, "calc"], [440, bas, "argile"]].forEach(([a, b, m]) => { const A = clamp(a + dy, 210, bas), B = clamp(b + dy, 210, bas) === bas ? bas : b === bas ? bas : b + dy; zone(gg, c2 === "g" ? `M${x} ${A} H${f1(f(A))} L${f1(f(B))} ${B} H${x} Z` : `M${x + w} ${A} H${f1(f(A))} L${f1(f(B))} ${B} H${x + w} Z`, m, 4); }); });
          trait(gg, `M${f1(F(224))} 224 L${f1(F(590))} 590`, "k-ink", 8); fx(gg, c, 216 - 14, "vu en coupe", "ge-p s-dim", "middle"); demi(gg, F(400) + 66, 400, 72, i ? 1 : -1, "ink", 92);
          if (!i) { fleche(R, x + 6, 640, x + 96, 640, "a", 10); fleche(R, x + w - 6, 640, x + w - 96, 640, "a", 10); } else { fleche(R, x + 100, 640, x + 10, 640, "a", 10); fleche(R, x + w - 100, 640, x + w - 10, 640, "a", 10); }
          fx(R, c, 700, i ? "faille normale" : "faille inverse", "ge-n s-ink", "middle");
        } else {
          [["M", 250, 404, 0], ["M", 406, 560, 74]].forEach(([, a, b, dx]) => { zone(gg, `M${x} ${a} H${x + w} V${b} H${x} Z`, "vide", 4); zone(gg, `M${x + 66 + dx} ${a} H${x + 146 + dx} V${b} H${x + 66 + dx} Z`, "hach", 4); });
          trait(gg, `M${x - 6} 405 H${x + w + 6}`, "k-ink", 8); fx(gg, c, 202, "vu de dessus", "ge-p s-dim", "middle"); demi(gg, c + 70, 384, 0, -1, "ink", 92); demi(gg, c - 70, 426, 180, -1, "ink", 92);
          fleche(R, c + 60, 624, c - 60, 624, "a", 9); fleche(R, c - 60, 654, c + 60, 654, "a", 9); fx(R, c, 700, "décrochement", "ge-n s-ink", "middle");
        }
        const on = E("rect", { x: x - 12, y: 158, width: w + 24, height: 446, rx: 12, class: "nofill k-ink", "stroke-width": 5 }, g); return { R, on };
      });
      return (p) => N.forEach((q, i) => { show(q.R, clamp(p.n - i, 0, 1)); show(q.on, Math.round(p.n) === i ? 1 : 0); });
    },
    /* un forage qui traverse deux fois la même couche */
    forage(g) {
      const F = (y) => 250 + (y - 200) * 1.15, bas = 620, top = 230, y0 = [230, 330, 430, 500, 620], M = ["sed", "calc", "hach", "argile"], id = "ge-c-for";
      E("path", { d: `M40 ${top} H960 V${bas} H40 Z` }, E("clipPath", { id }, g));
      const C = E("g", { "clip-path": `url(#${id})` }, g), G = [130, 230, 400, 480, 560, 700], cou = ["sed", "calc", "oph", "hach", "argile"];
      for (let i = 0; i < 5; i++) { const a = G[i], b = G[i + 1]; zone(C, `M0 ${a} H${f1(F(a))} L${f1(F(b))} ${b} H0 Z`, cou[i], 4); const A = a - 175, B = b - 175 + (i === 4 ? 200 : 0); zone(C, `M1000 ${A} H${f1(F(A))} L${f1(F(B))} ${B} H1000 Z`, cou[i], 4); }
      void y0; void M; E("rect", { x: 40, y: top, width: 920, height: bas - top, class: "nofill k-ink", "stroke-width": 5 }, g); trait(g, `M${f1(F(top))} ${top} L${f1(F(bas))} ${bas}`, "k-ink", 9);
      E("path", { d: "M456 230 L480 150 L504 230 M466 196 H494", class: "k-ink nofill", "stroke-width": 6, "stroke-linejoin": "round" }, g); E("line", { x1: 480, y1: 230, x2: 480, y2: 600, class: "ge-halo", "stroke-width": 18 }, g); E("line", { x1: 480, y1: 230, x2: 480, y2: 600, class: "k-a", "stroke-width": 9 }, g);
      fx(g, 520, 176, "le forage", "ge-n s-a"); repere(g, 850, 668, 705, 596, "faille"); fx(g, 170, 452, "couche C", "ge-n s-ink", "middle"); fx(g, 800, 276, "couche C", "ge-n s-ink", "middle");
      const V = E("g", {}, g); demi(V, 650, 470, 41, -1, "a", 120); fx(V, 800, 440, "bloc monté", "ge-n s-a", "middle");
      return (p) => show(V, p.r);
    },
    /* un même calcaire, en haut et en bas */
    profil(g) {
      fleche(g, 70, 150, 70, 690, "dim", 6); fx(g, 100, 172, "surface : froid", "ge-n s-ink"); fx(g, 100, 452, "10 km plus bas : chaud, et serré de tous côtés", "ge-n s-ink");
      const B = [200, 480].map((y) => { const a = E("g", {}, g), b = E("g", {}, g); [0, 1, 2].forEach((i) => zone(a, `M250 ${y + 24 + i * 50} H750 V${y + 74 + i * 50} H250 Z`, "calc", 4)); fleche(g, 130, y + 98, 226, y + 98, "ink", 11); fleche(g, 900, y + 98, 804, y + 98, "ink", 11); return { a, b, y }; });
      const H = B[0], y = H.y; [0, 1, 2].forEach((i) => { const a = y + 24 + i * 50, F = (yy) => 420 + (yy - y) * 0.9; zone(H.b, `M290 ${a} H${f1(F(a))} L${f1(F(a + 50))} ${a + 50} H290 Z`, "calc", 4); zone(H.b, `M760 ${a - 34} H${f1(F(a - 34))} L${f1(F(a + 16))} ${a + 16} H760 Z`, "calc", 4); }); trait(H.b, `M${420 - 9} ${y - 12} L${420 + 176} ${y + 184}`, "k-a", 8);
      const D = B[1], Y = (m) => (x) => m - 34 * cos((2 * PI * 2 * (x - 290)) / 420 + PI); [0, 1, 2].forEach((i) => zone(D.b, bande(Y(D.y + 24 + i * 50), Y(D.y + 74 + i * 50), 290, 710, 70), "calc", 4));
      return (p) => B.forEach((q) => { show(q.a, 1 - 2 * p.r); show(q.b, 2 * p.r - 1); });
    },
    /* la naissance d'un pli-faille, en quatre images */
    plifaille(g) {
      const id = (i) => `ge-c-pf${i}`, K = ["les couches sont à plat", "un pli se forme", "un flanc s’étire, puis casse", "le dessus avance sur le dessous"];
      const V = [0, 1, 2, 3].map((i) => { const v = E("g", {}, g); E("rect", { x: 40, y: 120 + i * 146, width: 440, height: 130, class: "nofill k-dim", "stroke-width": 3, "stroke-dasharray": "12 8" }, v); fx(v, 260, 196 + i * 146, String(i + 1), "ge-n s-dim", "middle"); return v; });
      const R = [0, 1, 2, 3].map((i) => {
        const gg = E("g", {}, g), y = 120 + i * 146; E("rect", { x: 40, y, width: 440, height: 130 }, E("clipPath", { id: id(i) }, gg)); const C = E("g", { "clip-path": `url(#${id(i)})` }, gg);
        const S = i === 0 ? () => 0 : i === 1 ? (x) => 46 * Math.exp(-(((x - 260) / 90) ** 2)) : null;
        if (S) [0, 1, 2].forEach((k) => zone(C, bande((x) => y + 52 + k * 34 - S(x), (x) => y + 86 + k * 34 - S(x), 30, 490, 60), ["sed", "hach", "calc"][k], 4));
        else { const dx = i === 2 ? 0 : 74; // dessous, puis le bloc du dessus, coupé par une faille inclinée
          [0, 1, 2].forEach((k) => zone(C, `M30 ${y + 66 + k * 30} H490 V${y + 96 + k * 30} H30 Z`, ["sed", "hach", "calc"][k], 4));
          const h = (k) => { const P = []; for (let u = 0; u <= 30; u++) { const x = lerp(490, 200 - dx, u / 30), c = 300 - dx; P.push(`${f1(x)} ${f1(y + 40 + k * 30 - 36 * Math.exp(-(((x - c) / 62) ** 2)) + (x < c ? ((c - x) / 100) ** 2 * 46 : 0))}`); } return P; };
          const cid = `ge-c-pg${i}`; E("path", { d: `M${190 - dx} ${y - 10} H500 V${y + 140} H${330 - dx} Q${270 - dx} ${y + 96} ${190 - dx} ${y + 74} Z` }, E("clipPath", { id: cid }, gg)); const D = E("g", { "clip-path": `url(#${cid})` }, C); E("rect", { x: 30, y, width: 470, height: 140, class: "s-bg" }, D);
          [0, 1, 2].forEach((k) => zone(D, `M${h(k).join(" L")} L${h(k + 1).reverse().join(" L")} Z`, ["sed", "hach", "calc"][k], 4)); trait(C, `M${190 - dx} ${y + 74} Q${270 - dx} ${y + 96} ${330 - dx} ${y + 140}`, "k-a", 8);
        }
        E("rect", { x: 40, y, width: 440, height: 130, class: "nofill k-ink", "stroke-width": 4 }, gg); bloc(gg, 520, y + 65, K[i], 26, "ge-p s-ink", "start"); return gg;
      });
      return (p) => R.forEach((x, i) => { const k = clamp(p.n - i, 0, 1); show(x, k); show(V[i], 1 - k); });
    },
  };
}
