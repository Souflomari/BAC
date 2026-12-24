/* eslint-disable */
// @ts-nocheck
/**
 * « Des tonnes de poissons morts » (eaux, SVT, Sciences Physiques) : les nombres, le modèle de rivière et l'écriture des scènes.
 *
 * Toute valeur affichée ou comparée sort d'ici : la leçon, ses scènes et ses exercices lisent les mêmes données. Les tableaux des
 * sujets sont recopiés de docs/sujets/svt/matieres-organiques-pc.md (second lecteur passé). « lu » : valeur lue sur une courbe ou une barre.
 *
 * La rivière : modèle simplifié de Streeter et Phelps (1925), constantes choisies par nous et annoncées comme telles à l'écran.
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
export const fr1 = (v) => Number(v).toFixed(1).replace(".", ",");

/* ---------- la rivière ---------- */
export const RIV = { sat: 9, k1: 0.3, k2: 0.6, vit: 20, xmax: 200, rejetMax: 30, limite: 5 };
/** la matière organique qui reste à oxyder, à x km du tuyau (mg/L) */
export const mo = (L, x) => L * Math.exp((-RIV.k1 * x) / RIV.vit);
/** le dioxygène dissous, à x km du tuyau (mg/L) */
export const o2 = (L, x) => { const t = x / RIV.vit; return RIV.sat - ((RIV.k1 * L) / (RIV.k2 - RIV.k1)) * (Math.exp(-RIV.k1 * t) - Math.exp(-RIV.k2 * t)); };
/** le creux : sa place ne dépend pas du rejet */
export const X_CREUX = (Math.log(RIV.k2 / RIV.k1) / (RIV.k2 - RIV.k1)) * RIV.vit;
export const creux = (L) => ({ x: X_CREUX, o2: o2(L, X_CREUX) });
/** le plus gros rejet entier qui garde l'eau à `lim` ou plus, partout */
export const rejetMax = (lim = RIV.limite) => { let L = 0; while (L < RIV.rejetMax && creux(L + 1).o2 >= lim - 1e-9) L++; return L; };

/* ---------- les stations ---------- */
/** 2018 normale, document 2 */
export const MOULOUYA = [
  { cle: "dbo", nom: "DBO₅ (mg/L)", v: [1, 881.6, 8] },
  { cle: "o2", nom: "O₂ dissous (mg/L)", v: [8.46, 0.1, 7.13] },
  { cle: "mes", nom: "En suspension (mg/L)", v: [125, 3530, 212] },
  { cle: "nh4", nom: "NH₄⁺ (mg/L)", v: [0.109, 7.852, 0.133], d: 3 },
];
/** 2018 normale, document 5 : juillet 2011 */
export const POISSONS = [
  { nom: "En suspension (mg/L)", v: [13.5, 1350, 548] },
  { nom: "O₂ dissous (mg/L)", v: [9.2, 0, 1.2] },
  { nom: "DBO₅ (mg/L)", v: [0.8, 3650, 280] },
];
/** 2022 rattrapage, document 1 : la grille et les deux stations */
export const QUALITES = ["excellente", "bonne", "moyenne", "mauvaise", "très mauvaise"];
export const GRILLE = {
  o2: { nom: "O₂", bornes: [7, 5, 3, 1], monte: false },
  dbo: { nom: "DBO₅", bornes: [3, 5, 10, 25], monte: true },
  dco: { nom: "DCO", bornes: [20, 25, 40, 80], monte: true },
};
export const BOUFEKRANE = { S1: { o2: 4.5, dbo: 8, dco: 30 }, S2: { o2: 0.5, dbo: 300, dco: 900 } };
/** la classe d'une mesure dans la grille 2022 (0 : excellente … 4 : très mauvaise) */
export function classe(param, v) { const g = GRILLE[param]; const i = g.bornes.findIndex((b) => (g.monte ? v < b : v > b)); return i < 0 ? 4 : i; }
/** les cases de la grille, écrites comme sur le document */
export const caseGrille = (param, i) => { const g = GRILLE[param], b = g.bornes; return i === 0 ? `${g.monte ? "<" : ">"} ${b[0]}` : i === 4 ? `${g.monte ? ">" : "<"} ${b[3]}` : g.monte ? `${b[i - 1]} à ${b[i]}` : `${b[i]} à ${b[i - 1]}`; };
/** une mesure dépasse-t-elle la norme ? sens « <= » : la limite est permise ; sens « < » : la limite est déjà interdite */
export const depasse = (v, norme, sens = "<=") => (sens === "<=" ? v > norme : v >= norme);

/* ---------- les puits de Triffa, 2025 normale ---------- */
/** nitrates (mg/L), lus sur les barres ; le corrigé écrit 40, 45, et « entre 90 et 140 » pour P2 à P5 */
export const PUITS = [["P1", 40], ["P2", 125], ["P3", 115], ["P4", 135], ["P5", 95], ["P6", 45]];
export const SEUIL_NO3 = 50;
export const BACTERIES = [["P1", "0", "0"], ["P2", "1 à 1000", "1 à 1000"], ["P3", "1001 à 2000", "1001 à 2000"], ["P4", "1001 à 2000", "1001 à 2000"], ["P5", "1 à 1000", "1 à 1000"], ["P6", "0", "0"]];
export const STEP = [
  { nom: "DBO₅ (mg/L)", e: 455, s: 73, n: 10 },
  { nom: "DCO (mg/L)", e: 792, s: 100, n: 40 },
  { nom: "Coliformes (/100 mL)", e: 1e7, s: 2e4, n: 1e3, t: ["10⁷", "2·10⁴", "≤ 10³"] },
  { nom: "Streptocoques (/100 mL)", e: 1e7, s: 1e3, n: 1e3, t: ["10⁷", "10³", "≤ 10³"] },
];

/* ---------- ce qui s'accumule ---------- */
export const CLEAR = { plancton: 5, grebe: 1600 };
export const GOELAND = [["phytoplancton", 0.0025], ["zooplancton", 0.123], ["petit poisson", 1.04], ["truite", 4.83], ["œuf de goéland", 124]];
export const ANZA = { ete: { eau: 0.8, moule: 1920 }, automne: { eau: 0.32, moule: 985 } };
export const ANGUILLE = [["Mercure (Hg)", 0.58, 0.5], ["Plomb (Pb)", 0.51, 0.4], ["Cadmium (Cd)", 0.16, 0.1]];
export const OUALIDIA = { moule: 1.44, eau: 0.0006 };
/** concentration dans les tissus, divisée par concentration dans l'eau */
export const fbc = (tissus, eau) => tissus / eau;
export const FBC_CLASSES = ["non bioaccumulable", "bioaccumulable", "très bioaccumulable"];
export const classeFbc = (f) => (f < 2000 ? 0 : f < 5000 ? 1 : 2);
/** 2026 rattrapage, document 2 : cadmium des moules (mg/kg), lu ; été, automne, hiver, printemps */
export const JORF = { S1: [0.35, 0.2, 0.35, 0.2], S2: [4.5, 4.5, 7.1, 5.6], S3: [0.65, 0.25, 0.95, 0.65] };
export const LIMITE_CD = 2;

/* ---------- les courbes et les barres ---------- */
/** 2024 rattrapage, document 1 (b) : mois depuis novembre 1996, degré d'eutrophisation (UA), allure relevée sur le tracé */
export const SAHLA = { bornes: [0, 5, 12, 17, 24], pts: [[0, 0.4], [2.5, 0.2], [5, 0.1], [6, 0.9], [7.4, 3.6], [8.4, 4.9], [9.4, 3.9], [10.6, 1.3], [12, 0.1], [14.5, 0.15], [17, 0.3], [18, 1.2], [19.4, 3.9], [20.3, 5], [21.3, 3.9], [22.6, 0.8]] };
/** 2024 rattrapage, document 2 : réactifs de la station M'kansa (mg/L), hors activité puis pendant l'activité des huileries */
export const MKANSA = [["sulfate d’alumine", 60, 125], ["chlore", 15, 35], ["chaux", 10, 90]];
export const COUT_EAU = [0.87, 5.12];
/** 2019 normale, document 4 : cochenilles par arbre, lues ; l'axe du sujet est coupé, celui de la leçon est régulier */
export const COCHENILLES = {
  coupe: 1966.16,
  ddt: [[1964.5, 1400], [1964.86, 20], [1965.35, 95], [1965.5, 65], [1965.74, 65], [1965.95, 88], [1966.16, 40], [1966.33, 105], [1966.5, 335], [1966.64, 305], [1966.8, 140], [1967, 97], [1967.16, 168], [1967.43, 312], [1967.57, 280], [1967.65, 335], [1967.78, 250], [1968.13, 1400], [1968.43, 950], [1968.52, 1080], [1968.6, 830], [1968.72, 1120], [1968.84, 960], [1968.94, 1240], [1969.5, 1310]],
  lutte: [[1964.5, 1400], [1964.94, 1000], [1965.14, 610], [1965.23, 290], [1965.7, 190], [1966.16, 38], [1966.25, 97], [1966.36, 60], [1966.52, 108], [1966.7, 38], [1967, 58], [1967.43, 8], [1967.5, 43], [1967.77, 10], [1968.1, 8], [1969, 25], [1969.5, 25]],
};
/** la valeur d'une ligne brisée en x */
export const surLigne = (P, x) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, u] = P[i - 1], [b, v] = P[i]; return b === a ? v : lerp(u, v, (x - a) / (b - a)); } return P[P.length - 1][1]; };

/* ---------- les tableaux montrés par la scène `table` ---------- */
const m3 = (r) => r.v.map((v) => fr(v, r.d || 2));
export const TABLES = {
  stations: { ti: "Trois stations, oued Za", su: "document 2 du sujet", cols: ["", "Station 1 (référence)", "Station 2", "Station 3"], rows: MOULOUYA.map((r) => ({ l: r.nom, c: m3(r) })) },
  poissons: { ti: "La Moulouya, juillet 2011", su: "document 5 du sujet, S₁ de référence", cols: ["", "S₁", "S₂", "S₃"], rows: POISSONS.map((r) => ({ l: r.nom, c: m3(r) })) },
  grille: { ti: "La grille du sujet", su: "en mg/L", cols: ["Qualité", "O₂", "DBO₅", "DCO"], rows: [...QUALITES.map((q, i) => ({ l: q, c: ["o2", "dbo", "dco"].map((p) => caseGrille(p, i)) })), { l: "mesures en S₁", c: ["o2", "dbo", "dco"].map((p) => fr(BOUFEKRANE.S1[p])), fort: 1 }], hl: classe("o2", BOUFEKRANE.S1.o2) },
  bact: { ti: "Bactéries fécales de six puits", su: "pour 100 mL d’eau", cols: ["Puits", "Coliformes", "Streptocoques"], rows: BACTERIES.map(([p, a, b]) => ({ l: p, c: [a, b] })) },
  step: { ti: "Une station d’épuration", su: "document 4 du sujet", cols: ["", "Entrée", "Sortie"], rows: STEP.map((r) => ({ l: r.nom, c: r.t ? r.t.slice(0, 2) : [fr(r.e), fr(r.s)] })) },
  stepn: { ti: "Une station d’épuration", su: "document 4 du sujet", cols: ["", "Entrée", "Sortie", "Norme d’irrigation"], rows: STEP.map((r) => ({ l: r.nom, c: r.t || [fr(r.e), fr(r.s), `≤ ${r.n}`] })) },
  anza: { ti: "Le même pesticide, dans l’eau et dans l’animal", su: "plage d’Anza, 2010", cols: ["", "Été", "Automne"], rows: [{ l: "dans l’eau (ng/L)", c: [ANZA.ete.eau.toFixed(2).replace(".", ","), fr(ANZA.automne.eau)] }, { l: "dans le mollusque (ng/kg)", c: [fr(ANZA.ete.moule), fr(ANZA.automne.moule)] }] },
  anguille: { ti: "Trois métaux dans l’anguille du Sebou", su: "en µg par g de poids frais", cols: ["", "Mesuré", "Norme OMS"], rows: ANGUILLE.map(([n, a, b]) => ({ l: n, c: [fr(a), fr(b)] })) },
  bio: { ti: "Deux plastiques", su: "document 5 du sujet", cols: ["", "Bioplastique", "Pétrochimique"], rows: [["Ressources", "renouvelables", "épuisables"], ["", "biodégradables", "polluantes"], ["Besoin en pétrole", "faible", "forte"], ["Gaz à effet de serre", "faible", "élevé"], ["Toxicité", "nulle", "élevée"], ["Coût de production", "élevé", "faible"]].map(([l, ...c]) => ({ l, c })) },
  fbc: { ti: "La lagune d’Oualidia", su: "cadmium, document 3 du sujet", cols: ["", "Concentration"], rows: [{ l: "dans les moules", c: [`${fr(OUALIDIA.moule)} mg/kg`] }, { l: "dans l’eau", c: [`${fr(OUALIDIA.eau, 4)} mg/L`] }, { l: "FBC sous 2000", c: ["non bioaccumulable"] }, { l: "FBC de 2000 à moins de 5000", c: ["bioaccumulable"] }, { l: "FBC à partir de 5000", c: ["très bioaccumulable"] }] },
  jorf: { ti: "Cadmium dans les moules (mg/kg)", su: "lu sur le document 2 du sujet", cols: ["", "Été", "Automne", "Hiver", "Printemps"], rows: ["S1", "S2", "S3"].map((s) => ({ l: s.replace("1", "₁").replace("2", "₂").replace("3", "₃"), c: JORF[s].map((v) => fr(v)) })) },
};

/* ---------- l'écriture dans les scènes ---------- */
const BAS = "₀₁₂₃₄₅₆₇₈₉", HAUT = "⁰¹²³⁴⁵⁶⁷⁸⁹⁺";
export function outilsEaux(ctx) {
  const { E } = ctx, ty = ctx.ty;
  const TAILLE = { "ea-ti": 32, "ea-su": 28, "ea-p": 30, "ea-n": 30, "ea-g": 44 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 30; };
  // un indice ou un exposant : un vrai chiffre décalé, lisible au téléphone ; *mot* passe en italique
  function rempl(t, str) {
    t.__s = str; t.textContent = "";
    String(str).split(/(\*[^*\s][^*]*\*)/).forEach((q) => {
      if (!q) return; const it = q[0] === "*" && q.length > 2, T = it ? q.slice(1, -1) : q; let dec = 0;
      T.split(/([₀-₉]+|[⁰¹²³⁴-⁹⁺]+)/).forEach((x) => {
        if (!x) return; const b = BAS.includes(x[0]), h = HAUT.includes(x[0]), d = b ? 0.2 : h ? -0.38 : 0, k = b || h ? 0.76 : 1;
        const txt = b ? [...x].map((c) => BAS.indexOf(c)).join("") : h ? [...x].map((c) => (c === "⁺" ? "+" : HAUT.indexOf(c))).join("") : x;
        const dy = d - dec; dec = d;
        E("tspan", { text: txt, ...(it ? { "font-style": "italic" } : {}), ...(k < 1 ? { "font-size": `${k}em` } : {}), ...(Math.abs(dy) > 0.001 ? { dy: `${(dy / k).toFixed(3)}em` } : {}) }, t);
      });
    });
  }
  function fx(parent, x, y, str, cls, anchor) { const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent); t.__fs = taille(cls); rempl(t, ty(str)); return t; }
  function setFx(t, str) { const s = ty(str); if (t.__s !== s) rempl(t, s); }
  function titre(g) { const T = fx(g, 500, 46, "", "ea-ti s-ink", "middle"), S = fx(g, 500, 84, "", "ea-su s-dim", "middle"); return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } }; }
  const show = (el, o) => { el.style.opacity = clamp(o, 0, 1); el.style.visibility = o > 0.004 ? "" : "hidden"; };
  /** une flèche droite */
  function fleche(g, x1, y1, x2, y2, cls = "ink", w = 5) {
    const gg = E("g", {}, g), a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), h = 9 + w * 2;
    E("line", { x1, y1, x2: x2 - c * h * 0.8, y2: y2 - s * h * 0.8, class: `k-${cls}`, "stroke-width": w }, gg);
    E("path", { d: `M${x2} ${y2} L${x2 - c * h - s * h * 0.55} ${y2 - s * h + c * h * 0.55} L${x2 - c * h + s * h * 0.55} ${y2 - s * h - c * h * 0.55} Z`, class: `s-${cls}` }, gg);
    return gg;
  }
  /** un hasard à graine fixe : les points sont toujours aux mêmes places */
  function graine(s) { let x = s; return () => { x = (x * 1664525 + 1013904223) % 4294967296; return x / 4294967296; }; }
  /** couper une phrase en lignes d'au plus `n` caractères */
  function coupe(s, n) { const L = []; let l = ""; String(s).split(" ").forEach((m) => { if (l && (l + " " + m).length > n) { L.push(l); l = m; } else l = l ? `${l} ${m}` : m; }); if (l) L.push(l); return L; }
  return { fx, setFx, titre, ty, show, fleche, graine, coupe };
}
