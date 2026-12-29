/* eslint-disable */
// @ts-nocheck
/** « Deux granites, deux histoires » : les figures posées dans le texte, hors de la scène (un énoncé qui a deux documents). */
import { PAL_EXO as C } from "./cycles-outils.js";
import { BAC25 } from "./geologie-granites-outils.js";

const f1 = (v) => Number(v).toFixed(1);
const txt = (x, y, s, { a = "middle", p = 400, c = C.ink, t = 13 } = {}) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-size="${t}" font-weight="${p}" fill="${c}" stroke="${C.bg}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${s}</text>`;

/** 2025 rattrapage, Sciences Physiques, exercice 4, document 6 : le trajet PTt, en trois étapes */
export function doc6() {
  const X = (t) => 44 + ((t - 100) * 262) / 760, Y = (p) => 48 + (p * 222) / 1.2, L = (P) => P.map(([t, p], i) => `${i ? "L" : "M"}${f1(X(t))} ${f1(Y(p))}`).join(" ");
  const grille = [200, 400, 600, 800].map((t) => `<path d="M${f1(X(t))} 48 V270" stroke="${C.line}"/>${txt(X(t), 42, t)}`).join("") + [0, 0.2, 0.4, 0.6, 0.8, 1].map((p) => `<path d="M44 ${f1(Y(p))} H306" stroke="${C.line}"/>${txt(39, Y(p) + 4, p ? String(p).replace(".", ",") : "0", { a: "end" })}`).join("");
  const tr = (P, i, x, y) => `<path d="${L(P)}" fill="none" stroke="${C.a}" stroke-width="3.2" stroke-linejoin="round" marker-end="url(#ge-d6)"/><circle cx="${f1(X(x))}" cy="${f1(Y(y))}" r="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="1.6"/>${txt(X(x), Y(y) + 4.5, i, { p: 700 })}`;
  const [a, b, c] = BAC25.trajet;
  return `<svg class="ge-fig" viewBox="0 0 330 330" role="img" aria-label="Document 6 : le trajet en trois étapes d’une roche, avec le solidus et le géotherme continental. La température est en haut, la pression descend."><defs><marker id="ge-d6" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="${C.a}"/></marker></defs>`
    + `${grille}${txt(326, 18, "température (°C)", { a: "end" })}${txt(4, 18, "pression (GPa)", { a: "start" })}<path d="M44 270 V48 H306" fill="none" stroke="${C.ink}" stroke-width="2"/>`
    + `<path d="${L(BAC25.solidus)}" fill="none" stroke="${C.ink}" stroke-width="2.4"/><path d="${L(BAC25.geotherme)}" fill="none" stroke="${C.ink}" stroke-width="1.8" stroke-dasharray="6 4"/>`
    + `${tr(a, 1, 290, 0.92)}${tr(b, 2, 640, 0.72)}${tr(c, 3, 395, 0.09)}`
    + `${txt(X(588), Y(0.52), "solide", { a: "middle" })}${txt(X(780), Y(0.78), "solide", {})}${txt(X(780), Y(0.86), "+ liquide", {})}${txt(X(700), Y(1.1), "solidus", { a: "start", p: 700 })}`
    + `<path d="M46 296 h26" stroke="${C.a}" stroke-width="3.2"/>${txt(78, 300, "trajet PTt", { a: "start" })}<path d="M160 296 h26" stroke="${C.ink}" stroke-width="1.8" stroke-dasharray="6 4"/>${txt(192, 300, "géotherme continental", { a: "start", t: 12.5 })}</svg>`;
}
