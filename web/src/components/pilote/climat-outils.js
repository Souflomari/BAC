/* eslint-disable */
// @ts-nocheck
/**
 * « Une Terre à −18 °C » (climat, SVT, Sciences Physiques) : les nombres, le modèle de température et l'écriture des scènes.
 *
 * Toute valeur affichée ou comparée sort d'ici : la leçon, ses scènes et ses exercices lisent les mêmes données. Les données des
 * sujets sont recopiées de docs/sujets/svt/matieres-organiques-pc.md (second lecteur passé). « lu » : valeur lue sur une courbe ou une barre ;
 * quand le corrigé imprime une valeur, c'est elle qui est gardée.
 *
 * La température : modèle à une couche, annoncé à l'écran comme un modèle simplifié. Il montre un sens de variation, jamais une prévision.
 */
export const NB = "\u00a0";
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
/** un nombre à la française : 0,5 ; 3530 ; 10 000 */
export function fr(v, d = 2) {
  const s = String(Number(Number(v).toFixed(d))).replace("-", "−").replace(".", ",");
  const [e, f] = s.split(",");
  const E = e.replace(/^−?/, "").length > 4 ? e.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") : e;
  return f ? `${E},${f}` : E;
}
export const fr1 = (v) => Number(v).toFixed(1).replace("-", "−").replace(".", ",");

/* ---------- la température ---------- */
/** albédo 0,294 : voisin de 0,3, arrêté par nous pour retrouver les −18 °C du calcul classique */
export const TERRE = { S: 1361, A: 0.294, sigma: 5.670374e-8, vue: 15, nue: -18 };
/** a : la part des infrarouges du sol que l'atmosphère absorbe, de 0 à 1 ; rend des °C */
export const temperature = (a) => ((TERRE.S * (1 - TERRE.A)) / (4 * TERRE.sigma * (1 - a / 2))) ** 0.25 - 273.15;
export const degres = (t) => `${fr(Math.round(t), 0)}${NB}°C`;

/* ---------- les rizières, 2022 normale ---------- */
export const METHANE_HA = 0.6;
export const RIZIERES = { 1950: { ha: 200000, riz: 300000 }, 1986: { ha: 2000000, riz: 8000000 } };
/** tonnes de méthane par an */
export const methane = (ha) => ha * METHANE_HA;
/** le méthane de l'air (UA) : allure relevée sur le document 1a ; le corrigé écrit 650 et 1600 */
export const CH4 = [[1600, 650], [1700, 648], [1800, 650], [1860, 670], [1900, 725], [1925, 830], [1950, 1000], [1970, 1180], [1985, 1370], [2000, 1600]];
export const SOURCES_CH4 = [["industrie", 32], ["rizières", 31], ["élevage", 18], ["marécages", 13], ["autres", 6]];
export const PART_GES = [["CO₂", 49], ["méthane", 18], ["CFC", 14], ["autres gaz", 13], ["oxyde d’azote", 5]];
export const SOL_RIZ = [["sol sous l’eau", 700], ["drainé, puis irrigué", 100]];
export const MANGEURS = { avec: [200, 200], sans: [200, 1600] };

/* ---------- l'océan, 2024 normale ---------- */
export const OCEAN = { emis: [[1995, 25], [2000, 31], [2015, 45]], absorbe: [[1995, 15], [2015, 20]], chaud: [0.2, 0.8] };
export const ecart = (emis, absorbe) => emis - absorbe;
/** la part absorbée, en % */
export const part = (absorbe, emis) => Math.round((100 * absorbe) / emis);
/** CO₂ dissous (mol/L) selon la température de l'eau, document 3b (lu entre les graduations) */
export const DISSOUS = [[0, 1.2], [10, 0.8], [20, 0.5], [30, 0.2], [40, 0.02]];
export const SCENARIOS = [["scénario 1", 1.5], ["scénario 2", 2.5], ["scénario 3", 4.5]];

/* ---------- le pergélisol, 2026 normale ---------- */
export const ARCTIQUE = [[1940, 1.5], [1980, 0], [2020, 3]];
export const PERGELISOL = {
  sol: { nom: "pergélisol", u: "millions de km²", max: 10, pts: [[2020, 10], [2040, 9.2], [2060, 7], [2080, 3.2], [2100, 1.5]] },
  co2: { nom: "CO₂ libéré", u: "Gt/an", max: 10, pts: [[2020, 0.8], [2040, 1.8], [2060, 3.2], [2080, 5], [2100, 7]] },
  ch4: { nom: "CH₄ libéré", u: "Gt/an", max: 0.03, pts: [[2020, 0.01], [2040, 0.0195], [2060, 0.0235], [2080, 0.027], [2100, 0.03]] },
};

/* ---------- l'énergie, 2017 rattrapage ---------- */
/** part de l'électricité mondiale en 2006 (%), et CO₂ émis (g/kWh, lu) */
export const ELEC = [["charbon", 41, 1055], ["gaz", 21, 820], ["pétrole", 6, 960], ["hydraulique", 16, 50], ["nucléaire", 13, 35], ["autres renouvelables", 3, null]];
export const fossiles = () => ELEC[0][1] + ELEC[1][1] + ELEC[2][1];
export const REJETS = [["Iode", 4260, 408], ["Césium", 168, 85]];
export const CANCERS = [["Goitre", 137000, 13700], ["Sang", 12000, 8040], ["Autres", 123000, 71340]];
export const MAROC = { 2015: 62, 2020: 58 };

/* ---------- l'ozone, 2020 rattrapage ---------- */
export const WALLONIE = { 1995: 450, 2004: 120 };
export const REMPLACANTS = [["CFC", 100, 1], ["HFC", 28, 0], ["HCFC", 1.6, 0.01]];

/* ---------- ce qui reste ---------- */
/** la part qui reste après un temps t, pour une demi-vie T (même unité) */
export const reste = (t, T) => 2 ** (-t / T);
export const CESIUM = 30;
/** demi-vies en années */
export const FUTS = [["iode 131", 8 / 365.25, "8 jours"], ["césium 137", 30, "30 ans"], ["plutonium 239", 24100, "24\u202f100 ans"]];
export const GARDE = 300;

/** la valeur d'une ligne brisée en x */
export const surLigne = (P, x) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, u] = P[i - 1], [b, v] = P[i]; return b === a ? v : lerp(u, v, (x - a) / (b - a)); } return P[P.length - 1][1]; };
/** une courbe douce et sans rebond qui passe par les points (Hermite monotone) */
export function lisse(P, n = 12) {
  if (P.length < 3) return P;
  const d = P.slice(1).map((q, i) => (q[1] - P[i][1]) / (q[0] - P[i][0])), m = P.map((_, i) => (i === 0 ? d[0] : i === P.length - 1 ? d[i - 1] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
  const R = [];
  for (let i = 0; i < P.length - 1; i++) { const [a, u] = P[i], [b, v] = P[i + 1], h = b - a; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; R.push([a + h * t, (2 * t3 - 3 * t2 + 1) * u + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * v + (t3 - t2) * h * m[i + 1]]); } }
  R.push(P[P.length - 1]); return R;
}

/* ---------- les tableaux montrés par la scène `table` ---------- */
export const TABLES = {
  rizieres: { ti: "Les rizières, dans le sujet", su: "document 2, figure b", cols: ["", "1950", "1986"], rows: [{ l: "Surface (ha)", c: [fr(RIZIERES[1950].ha), fr(RIZIERES[1986].ha)] }, { l: "Riz produit (t/an)", c: [fr(RIZIERES[1950].riz), fr(RIZIERES[1986].riz)] }] },
  accident: { ti: "Deux accidents nucléaires", su: "document 3 du sujet", cols: ["Rejets (PBq)", "Tchernobyl", "Fukushima"], rows: [...REJETS.map(([n, a, b]) => ({ l: n, c: [fr(a), fr(b)] })), { l: "Cancers (Tchernobyl)", c: ["Cas estimés", "Décès estimés"], tete: 1 }, ...CANCERS.map(([n, a, b]) => ({ l: n, c: [fr(a), fr(b)] }))] },
  cfc: { ti: "Après l’accord de Copenhague", su: "documents 4 et 5 du sujet", cols: ["Wallonie, en tonnes", "1995", "2004"], rows: [{ l: "Émissions de CFC", c: [fr(WALLONIE[1995]), fr(WALLONIE[2004])] }, { l: "Composé", c: ["Durée de vie (ans)", "Destruction de l’ozone (UA)"], tete: 1 }, ...REMPLACANTS.map(([n, a, b]) => ({ l: n, c: [fr(a), fr(b)] }))] },
  reservoirs: { ti: "Le carbone stocké, en Gt", su: "document 2 (b)", cols: ["Réservoir", "Contenu", "Carbone (Gt)"], rows: [{ l: "Lithosphère", c: ["sédiments", "50 000 000"] }, { l: "Hydrosphère", c: ["eau", "39 000"] }, { l: "Atmosphère", c: ["air", "760"] }, { l: "Biosphère", c: ["êtres vivants", "610"] }] },
  choix: { ti: "Les trois documents", su: "ce que tu peux citer", cols: ["Document", "Ce qu’il montre"], rows: [
    { l: "1. Le monde", c: [`${fossiles()} % d’électricité fossile, très émettrice de CO₂`] },
    { l: "1. Le nucléaire", c: [`${ELEC[4][2]} g de CO₂ par kWh ; charbon : ${ELEC[0][2]}`] },
    { l: "2. Le Maroc", c: [`fossile : ${MAROC[2015]} % en 2015, ${MAROC[2020]} % attendus en 2020`] },
    { l: "2. Ses projets", c: ["soleil, vent et eau"] },
    { l: "3. Des accidents", c: ["iode et césium rejetés, cancers et décès"] }] },
};

/* ---------- l'écriture dans les scènes ---------- */
const BAS = "₀₁₂₃₄₅₆₇₈₉", HAUT = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺";
export function outilsClimat(ctx) {
  const { E } = ctx, ty = ctx.ty;
  const TAILLE = { "cl-ti": 32, "cl-su": 28, "cl-p": 30, "cl-n": 30, "cl-g": 44 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 30; };
  // un indice ou un exposant : un vrai chiffre décalé, lisible au téléphone
  function rempl(t, str) {
    t.__s = str; t.textContent = ""; let dec = 0;
    String(str).split(/([₀-₉]+|[⁰¹²³⁴-⁹⁺]+)/).forEach((x) => {
      if (!x) return; const b = BAS.includes(x[0]), h = HAUT.includes(x[0]), d = b ? 0.2 : h ? -0.38 : 0, k = b || h ? 0.76 : 1;
      const txt = b ? [...x].map((c) => BAS.indexOf(c)).join("") : h ? [...x].map((c) => (c === "⁺" ? "+" : HAUT.indexOf(c))).join("") : x;
      const dy = d - dec; dec = d;
      E("tspan", { text: txt, ...(k < 1 ? { "font-size": `${k}em` } : {}), ...(Math.abs(dy) > 0.001 ? { dy: `${(dy / k).toFixed(3)}em` } : {}) }, t);
    });
  }
  function fx(parent, x, y, str, cls, anchor) { const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent); t.__fs = taille(cls); rempl(t, ty(str)); return t; }
  function setFx(t, str) { const s = ty(str); if (t.__s !== s) rempl(t, s); }
  function titre(g) { const T = fx(g, 500, 46, "", "cl-ti s-ink", "middle"), S = fx(g, 500, 84, "", "cl-su s-dim", "middle"); return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } }; }
  const show = (el, o) => { el.style.opacity = clamp(o, 0, 1); el.style.visibility = o > 0.004 ? "" : "hidden"; };
  /** une flèche droite */
  function fleche(g, x1, y1, x2, y2, cls = "ink", w = 5) {
    const gg = E("g", {}, g), a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), h = 9 + w * 2;
    E("line", { x1, y1, x2: x2 - c * h * 0.8, y2: y2 - s * h * 0.8, class: `k-${cls}`, "stroke-width": w }, gg);
    E("path", { d: `M${x2} ${y2} L${x2 - c * h - s * h * 0.55} ${y2 - s * h + c * h * 0.55} L${x2 - c * h + s * h * 0.55} ${y2 - s * h - c * h * 0.55} Z`, class: `s-${cls}` }, gg);
    return gg;
  }
  /** une flèche ondulée : un rayonnement que l'œil ne voit pas */
  function onde(g, x1, y1, x2, y2, cls = "ink", w = 5, amp = 11, pas = 34) {
    const gg = E("g", {}, g), L = Math.hypot(x2 - x1, y2 - y1), c = (x2 - x1) / L, s = (y2 - y1) / L, h = 9 + w * 2, fin = L - h * 0.9, n = Math.max(2, Math.round(fin / 5)), P = [];
    for (let i = 0; i <= n; i++) { const d = (fin * i) / n, k = Math.min(1, d / 14, (fin - d) / 14), v = amp * k * Math.sin((2 * Math.PI * d) / pas); P.push(`${(x1 + c * d - s * v).toFixed(1)},${(y1 + s * d + c * v).toFixed(1)}`); }
    E("polyline", { points: P.join(" "), class: `k-${cls} nofill`, "stroke-width": w, "stroke-linejoin": "round", "stroke-linecap": "round" }, gg);
    E("path", { d: `M${x2} ${y2} L${x2 - c * h - s * h * 0.55} ${y2 - s * h + c * h * 0.55} L${x2 - c * h + s * h * 0.55} ${y2 - s * h - c * h * 0.55} Z`, class: `s-${cls}` }, gg);
    return gg;
  }
  /** un hasard à graine fixe : les points sont toujours aux mêmes places */
  function graine(s) { let x = s; return () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; }; }
  /** couper une phrase en lignes d'au plus `n` caractères */
  function coupe(s, n) { const L = []; let l = ""; String(s).split(" ").forEach((m) => { if (l && (l + " " + m).length > n) { L.push(l); l = m; } else l = l ? `${l} ${m}` : m; }); if (l) L.push(l); return L; }
  /** un texte sur plusieurs lignes, centré en hauteur sur y */
  function bloc(g, x, y, str, n, cls = "cl-p s-ink", anchor = "middle", pas = 37) { const M = coupe(str, n); return M.map((l, j) => fx(g, x, y + 11 + (j - (M.length - 1) / 2) * pas, l, cls, anchor)); }
  return { fx, setFx, titre, ty, show, fleche, onde, graine, coupe, bloc };
}
