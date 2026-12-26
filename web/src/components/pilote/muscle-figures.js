// @ts-nocheck
/**
 * Les figures des exercices de la leçon « Le muscle strié squelettique » : des SVG en chaîne, dessinés d'après
 * les nombres de `muscle-outils.js` (rien n'est placé à l'œil). Couleurs : les jetons du site, jamais une couleur écrite.
 * Plusieurs petits dessins : une rangée `<div class="exos-rang">` d'un `<svg>` par dessin (elle passe à la ligne au téléphone).
 */
import { MODELE, sarcomere, secouseP, tension, trace, stimulations, T0, DUREE_MYO, DUREE_RES, reserves, recuperation, plus, TABLES, ATP_GLUCOSE } from "./muscle-outils.js";

export const C = {
  encre: "var(--color-text-primary)", gris: "var(--color-text-secondary)", fond: "var(--color-surface-base)", acc: "var(--color-signal)",
  soft: "var(--color-border-soft)", clair: "var(--color-surface-container-low)",
};
const f1 = (v) => Number(v).toFixed(1);
const svg = (w, h, inner, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${inner}</svg>`;
const txt = (x, y, s, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${o.size || 28}" ${o.bold ? 'font-weight="700"' : ""} text-anchor="${o.anchor || "start"}" fill="${o.fill || C.encre}">${s}</text>`;
export const rang = (...figs) => `<div class="exos-rang">${figs.join("")}</div>`;

/* ---------- un myogramme quadrillé : y(t), les traits de stimulation, une lettre ---------- */
export function svgMyo({ lettre, T, ymax, pas, fn, stims, legende = "" }) {
  const X0 = 70, W = 890, Y0 = 36, H = 260, X = (t) => X0 + (t / T) * W, Y = (v) => Y0 + H - (v / ymax) * H;
  let g = `<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="${C.fond}" stroke="${C.soft}" stroke-width="2"/>`;
  for (let t = pas; t < T - 1e-9; t += pas) g += `<line x1="${f1(X(t))}" y1="${Y0}" x2="${f1(X(t))}" y2="${Y0 + H}" stroke="${C.soft}" stroke-width="1.4"/>`;
  for (let v = ymax / 4; v < ymax - 1e-9; v += ymax / 4) g += `<line x1="${X0}" y1="${f1(Y(v))}" x2="${X0 + W}" y2="${f1(Y(v))}" stroke="${C.soft}" stroke-width="1.4"/>`;
  let d = ""; for (let i = 0; i <= 320; i++) { const t = (T * i) / 320; d += `${i ? "L" : "M"}${f1(X(t))} ${f1(Y(fn(t)))}`; }
  g += `<path d="${d}" fill="none" stroke="${C.encre}" stroke-width="4" stroke-linejoin="round"/>`;
  stims.forEach((t) => { g += `<line x1="${f1(X(t))}" y1="${Y0 + H + 12}" x2="${f1(X(t))}" y2="${Y0 + H + 44}" stroke="${C.encre}" stroke-width="4"/>`; });
  g += txt(10, Y0 + 34, `(${lettre})`, { bold: true }) + txt(X0, Y0 + H + 80, "stimulations", { size: 24, fill: C.gris }) + (legende ? txt(X0 + W, Y0 + H + 80, legende, { size: 24, fill: C.gris, anchor: "end" }) : "");
  return svg(1000, Y0 + H + 96, g, `Un myogramme (${lettre}) : la tension d'un muscle au cours du temps, sur un quadrillage, avec les traits de stimulation`);
}
/** une secousse isolée à latence et montée tirées, en carreaux de `pas` */
export function figSecousse(lettre, tlCarreaux, tpCarreaux, pas = 0.25, T = DUREE_MYO) {
  const t0 = 2 * pas;
  return svgMyo({ lettre, T, ymax: 1.25, pas, fn: (t) => secouseP(t - t0, tlCarreaux * pas, tpCarreaux * pas), stims: [t0] });
}
/** un tracé de stimulations répétées à la fréquence f (modèle) */
export function figRepete(lettre, f) {
  return svgMyo({ lettre, T: DUREE_MYO, ymax: 3, pas: 1, fn: (t) => tension(t, stimulations(f, DUREE_MYO)), stims: stimulations(f, DUREE_MYO) });
}

/* ---------- un sarcomère à l'échelle du modèle, avec sa barre d'échelle ---------- */
const ROWS = [["a", -66], ["m", -44], ["a", -22], ["m", 0], ["a", 22], ["m", 44], ["a", 66]];
export function svgSarc(c, { nom, barre }) {
  const s = sarcomere(c), S = 19.5, CX = 500, CY = 120, X = (g) => CX + g * S;
  let g = txt(30, 40, nom, { bold: true });
  s.zg; ROWS.forEach(([k, y]) => {
    if (k === "a") { g += `<line x1="${f1(X(s.zg))}" y1="${CY + y}" x2="${f1(X(s.ag))}" y2="${CY + y}" stroke="${C.gris}" stroke-width="3.4" stroke-linecap="round"/><line x1="${f1(X(s.ad))}" y1="${CY + y}" x2="${f1(X(s.zd))}" y2="${CY + y}" stroke="${C.gris}" stroke-width="3.4" stroke-linecap="round"/>`; }
    else g += `<line x1="${f1(X(s.mg))}" y1="${CY + y}" x2="${f1(X(s.md))}" y2="${CY + y}" stroke="${C.encre}" stroke-width="9"/>`;
  });
  [s.zg, s.zd].forEach((z) => { g += `<line x1="${f1(X(z))}" y1="${CY - 78}" x2="${f1(X(z))}" y2="${CY + 78}" stroke="${C.encre}" stroke-width="6" stroke-linecap="round"/>`; });
  // la barre d'échelle : `barre.grad` graduations, étiquetée de sa valeur
  const x1 = 70, x2 = x1 + barre.grad * S;
  g += `<line x1="${f1(x1)}" y1="236" x2="${f1(x2)}" y2="236" stroke="${C.encre}" stroke-width="5"/><line x1="${f1(x1)}" y1="226" x2="${f1(x1)}" y2="246" stroke="${C.encre}" stroke-width="3"/><line x1="${f1(x2)}" y1="226" x2="${f1(x2)}" y2="246" stroke="${C.encre}" stroke-width="3"/>`;
  g += txt((x1 + x2) / 2, 278, barre.etiquette, { size: 26, anchor: "middle" });
  return svg(1000, 296, g, `Un sarcomère ${nom} : strie Z, filaments d'actine fins, filaments de myosine épais, avec une barre d'échelle`);
}

/* ---------- les deux myofilaments, avec des repères numérotés ---------- */
export function svgMyofil(reperes) {
  const P = reperes.reduce((a, r) => ({ ...a, [r.id]: r.n }), {});
  let g = "";
  // le filament fin : un chapelet, la tropomyosine, la troponine
  for (let j = 0; j < 22; j++) g += `<circle cx="${60 + j * 40}" cy="110" r="16" fill="${C.clair}" stroke="${C.encre}" stroke-width="2.4"/>`;
  g += `<path d="M44 132${Array.from({ length: 44 }, (_, i) => `L${44 + i * 20} ${132 + 4 * Math.sin(i / 2)}`).join("")}" fill="none" stroke="${C.gris}" stroke-width="6" stroke-linecap="round"/>`;
  [4, 11, 18].forEach((j) => { g += `<rect x="${60 + j * 40 - 14}" y="62" width="28" height="26" rx="7" fill="${C.soft}" stroke="${C.encre}" stroke-width="2.4"/>`; });
  // le filament épais : une barre, des molécules dont la tête dépasse
  g += `<rect x="40" y="300" width="920" height="36" rx="8" fill="${C.clair}" stroke="${C.encre}" stroke-width="2.4"/>`;
  [200, 480, 760].forEach((x) => { g += `<line x1="${x}" y1="300" x2="${x + 14}" y2="236" stroke="${C.gris}" stroke-width="5" stroke-linecap="round"/><line x1="${x + 14}" y1="236" x2="${x + 34}" y2="188" stroke="${C.encre}" stroke-width="17" stroke-linecap="round"/>`; });
  const rep = (id, x, y, x2, y2) => { if (P[id] == null) return ""; const dx = x2 - x, dy = y2 - y, L = Math.hypot(dx, dy) || 1; return `<line x1="${f1(x + (dx * 18) / L)}" y1="${f1(y + (dy * 18) / L)}" x2="${x2}" y2="${y2}" stroke="${C.gris}" stroke-width="2" stroke-dasharray="4 4"/><circle cx="${x}" cy="${y}" r="18" fill="${C.fond}" stroke="${C.encre}" stroke-width="2.4"/>${txt(x, y + 9, P[id], { size: 26, bold: true, anchor: "middle" })}`; };
  g += rep("actine", 460, 36, 460, 96) + rep("tropo", 140, 190, 240, 134) + rep("trop", 520, 36, 500, 62) + (P.mol == null ? "" : `<path d="M196 184H178V326H196" fill="none" stroke="${C.gris}" stroke-width="3"/>`) + rep("mol", 120, 254, 178, 254) + rep("tete", 580, 200, 514, 206);
  return svg(1000, 360, g, "Le filament fin (une chaîne de molécules d'actine, la tropomyosine, la troponine) et le filament épais (des molécules de myosine dont la tête dépasse), avec des repères numérotés");
}

/* ---------- le schéma de synthèse, un repère caché ---------- */
export function svgBilan(cache) {
  const B = { glucose: [30, 120, 170, 64, "glucose"], ferm: [300, 30, 230, 64, "fermentation lactique"], resp: [300, 210, 230, 64, "respiration cellulaire"], atp: [640, 120, 130, 64, "ATP"], contr: [830, 120, 150, 64, "contraction"] };
  let g = "";
  const fl = (x1, y1, x2, y2) => { const L = Math.hypot(x2 - x1, y2 - y1), u = (x2 - x1) / L, v = (y2 - y1) / L, bx = x2 - 15 * u, by = y2 - 15 * v; return `<line x1="${x1}" y1="${y1}" x2="${f1(bx)}" y2="${f1(by)}" stroke="${C.encre}" stroke-width="3.4"/><path d="M${x2} ${y2}L${f1(bx - 7 * v)} ${f1(by + 7 * u)}L${f1(bx + 7 * v)} ${f1(by - 7 * u)}Z" fill="${C.encre}"/>`; };
  g += fl(200, 140, 300, 66) + fl(200, 172, 300, 240) + fl(530, 70, 640, 140) + fl(530, 242, 640, 172) + fl(770, 152, 830, 152) + fl(415, 312, 415, 276);
  Object.entries(B).forEach(([k, [x, y, w, h, nom]]) => {
    g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.clair}" stroke="${C.encre}" stroke-width="2.6"/>`;
    g += k === cache ? txt(x + w / 2, y + 44, "?", { size: 40, bold: true, anchor: "middle" }) : nom.split(" ").length > 1 && w > 200 ? txt(x + w / 2, y + 40, nom, { size: 24, anchor: "middle" }) : txt(x + w / 2, y + 42, nom, { size: 26, anchor: "middle" });
  });
  if (cache !== "atp") g += txt(545, 56, `${ATP_GLUCOSE.fermentation} ATP`, { size: 24, fill: C.gris }) + txt(545, 266, `${ATP_GLUCOSE.respiration} ATP`, { size: 24, fill: C.gris });      // « ATP » caché : les bilans l’écriraient
  g += txt(415, 340, "O₂", { size: 26, anchor: "middle" });
  return svg(1000, 356, g, "Un schéma de synthèse, du glucose à la contraction, avec une case à nommer marquée d'un point d'interrogation");
}

/* ---------- une coupe transversale de fibres ---------- */
export function svgCoupe(K, titre) {
  const sc = 78, ox = (1000 - K.largeur * sc) / 2, oy = 70;
  let g = txt(500, 40, titre, { size: 28, bold: true, anchor: "middle" });
  K.fibres.forEach((f) => { g += `<polygon points="${f.pts.map(([x, y]) => `${f1(ox + x * sc)},${f1(oy + y * sc)}`).join(" ")}" fill="${f.type === "I" ? C.encre : C.clair}" stroke="${C.encre}" stroke-width="2"/>`; });
  const yl = oy + K.hauteur * sc + 44;
  g += `<rect x="250" y="${yl - 20}" width="30" height="24" fill="${C.encre}" stroke="${C.encre}" stroke-width="2"/>${txt(292, yl, "type I", { size: 26 })}<rect x="560" y="${yl - 20}" width="30" height="24" fill="${C.clair}" stroke="${C.encre}" stroke-width="2"/>${txt(602, yl, "type II", { size: 26 })}`;
  return svg(1000, yl + 24, g, `${titre} : des fibres de type I et de type II, en coupe transversale, la légende donne la teinte de chaque type`);
}

/* ---------- un tableau « + / +++ » en HTML (styles en ligne : la page d'exercices n'a pas de feuille pour les tableaux) ---------- */
const CELLULE = `border:1px solid ${C.soft};padding:6px 10px;text-align:center;font-size:1rem;line-height:1.35`;
export function tableHTML(cols, lignes) {
  const tete = `<tr><th style="${CELLULE}"></th>${cols.map((c) => `<th scope="col" style="${CELLULE};font-weight:700">${c}</th>`).join("")}</tr>`;
  const corps = lignes.map(([nom, v]) => `<tr><th scope="row" style="${CELLULE};text-align:left;font-weight:600">${nom}</th>${v.map((x) => `<td style="${CELLULE}">${typeof x === "number" ? plus(x) : x}</td>`).join("")}</tr>`).join("");
  return `<table style="border-collapse:collapse;margin:8px 0;max-width:100%"><thead>${tete}</thead><tbody>${corps}</tbody></table>`;
}

/* ---------- l'ATP et la phosphocréatine pendant un effort maximal, ou la phosphocréatine après l'effort ---------- */
export function svgReserves(jeu) {
  const X0 = 90, W = 860, Y0 = 36, H = 260, X = (t) => X0 + (t / DUREE_RES) * W, Y = (v) => Y0 + H - (v / 100) * H;
  let g = `<rect x="${X0}" y="${Y0}" width="${W}" height="${H}" fill="${C.fond}" stroke="${C.soft}" stroke-width="2"/>`;
  [25, 50, 75].forEach((v) => { g += `<line x1="${X0}" y1="${f1(Y(v))}" x2="${X0 + W}" y2="${f1(Y(v))}" stroke="${C.soft}" stroke-width="1.4"/>`; });
  const courbe = (fn, col, dash = "") => { let d = ""; for (let i = 0; i <= 120; i++) { const t = (DUREE_RES * i) / 120; d += `${i ? "L" : "M"}${f1(X(t))} ${f1(Y(fn(t)))}`; } return `<path d="${d}" fill="none" stroke="${col}" stroke-width="4.4" stroke-linecap="round" ${dash ? `stroke-dasharray="${dash}"` : ""}/>`; };
  if (jeu === "sprint") g += courbe((t) => reserves(t).atp, C.encre) + courbe((t) => reserves(t).pcr, C.acc) + txt(X(14), Y(94) - 8, "ATP", { size: 26, bold: true }) + txt(X(5.5), Y(78), "phosphocréatine", { size: 26, bold: true, fill: C.acc });
  else g += courbe((t) => recuperation(t, true), C.acc) + courbe((t) => recuperation(t, false), C.encre, "2 10") + txt(X(14), Y(96) - 8, "avec O₂", { size: 26, bold: true, fill: C.acc }) + txt(X(14), Y(0) - 14, "sans O₂", { size: 26, bold: true });
  [0, 50, 100].forEach((v) => { g += txt(X0 - 12, Y(v) + 9, `${v} %`, { size: 24, anchor: "end", fill: C.gris }); });
  g += txt(X0 + W, Y0 + H + (44), jeu === "sprint" ? "temps pendant l’effort" : "temps après l’effort", { size: 24, anchor: "end", fill: C.gris });
  return svg(1000, Y0 + H + 62, g, jeu === "sprint" ? "L'ATP et la phosphocréatine du muscle pendant un effort maximal, en pourcentage de la valeur de repos" : "La phosphocréatine du muscle après l'effort, avec et sans dioxygène, en pourcentage de la valeur de repos");
}
export { TABLES, MODELE, trace };
