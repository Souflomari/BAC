/* eslint-disable */
// @ts-nocheck
/**
 * Outils de « Le gaz du marais » (les ordures ménagères, SVT, filière Sciences Physiques).
 * Les tableaux et les courbes des sujets RS 34F 2018 (exercice 2) et RS 34F 2022 (exercice 3), les produits d'un bac avec
 * ou sans dioxygène, les chaînes à construire, dans l'ordre. Tout nombre affiché par la leçon, ses scènes et ses exercices sort d'ici.
 * Sources mot pour mot : docs/sujets/svt/matieres-organiques-pc.md. Les courbes de 2018 sont lues sur l'image (valeurs approchées).
 */
export const NB = "\u00a0";
const FINE = "\u202f";
/** un nombre à la française : 0,3 ; 44 000 */
export const fr = (v) => { const [e, d] = String(v).split("."); return e.replace(/\B(?=(\d{3})+(?!\d))/g, FINE) + (d ? "," + d : ""); };
export const pc = (v) => `${fr(v)}${NB}%`;

/* ---------- 2018 rattrapage, document 1 ---------- */
export const ANNEES = [1960, 1999, 2004, 2013];
export const COMPOSANTES = [
  { id: "mo", nom: "Matières organiques", v: [75, 70, 65, 70], duree: "3 à 6 mois" },
  { id: "pl", nom: "Plastique", v: [0.3, 3, 9, 10], duree: "450 ans" },
  { id: "me", nom: "Métaux", v: [0.4, 3, 4, 2], duree: "200 à 500 ans" },
  { id: "pa", nom: "Papier - Carton", v: [20, 20, 10, 7], duree: "3 à 12 mois" },
];
export const compo = (id) => COMPOSANTES.find((c) => c.id === id);
/** la part d'une composante, une année */
export const part = (id, an) => compo(id).v[ANNEES.indexOf(an)];

/* ---------- 2018 rattrapage, document 2 (valeurs du corrigé) ---------- */
export const PAYS = [{ nom: "Maroc", mo: 80, hu: 60 }, { nom: "France", mo: 30, hu: 35 }, { nom: "USA", mo: 18, hu: 33 }];

/* ---------- 2018 rattrapage, document 4 (mg/L, lu sur l'image) ---------- */
export const COURBES = {
  dbo: { nom: "DBO₅", max: 50000, pas: 10000,
    aere: [[0, 44000], [10, 25000], [20, 6000], [30, 1300], [60, 700]], temoin: [[0, 44000], [10, 36000], [20, 32000], [30, 10000], [40, 9700], [50, 8900], [60, 7500]] },
  dco: { nom: "DCO", max: 80000, pas: 20000,
    aere: [[0, 71000], [10, 28000], [20, 11500], [25, 8000], [30, 8000], [40, 4300], [60, 800]], temoin: [[0, 71000], [10, 58000], [20, 54000], [30, 52700], [40, 51000], [60, 47000]] },
};
/** lecture d'une courbe à une date, par interpolation */
export function lire(k, qui, t) {
  const P = COURBES[k][qui]; if (t <= P[0][0]) return P[0][1];
  for (let i = 1; i < P.length; i++) if (t <= P[i][0]) { const [a, u] = P[i - 1], [b, v] = P[i]; return u + ((v - u) * (t - a)) / (b - a); }
  return P[P.length - 1][1];
}
export const DBO0 = lire("dbo", "aere", 0), J = 20, DBO20 = { aere: lire("dbo", "aere", J), temoin: lire("dbo", "temoin", J) };

/* ---------- 2022 rattrapage, document 2 (ppm) ---------- */
export const METAUX = [["Zinc", "Zn", 690, 3], ["Cuivre", "Cu", 1570, 8], ["Nickel", "Ni", 300, 91], ["Chrome", "Cr", 420, 65], ["Arsenic", "As", 700, 34]]
  .map(([nom, s, marrakech, rabat]) => ({ nom, s, marrakech, rabat }));
export const metal = (s) => METAUX.find((m) => m.s === s);

/* ---------- deux sacs inventés (étape `lequel`) ---------- */
export const SACS = [{ nom: "A", ce: "épluchures, restes", eau: 60 }, { nom: "B", ce: "bois, papier sale, chiffons", eau: 15 }];

/* ---------- les produits, selon le dioxygène ---------- */
export const produits = (o2) => (o2
  ? { milieu: "aérobie", gaz: "du CO₂ et de la vapeur d’eau", reste: "un reste émietté, comme un terreau", technique: "compostage", brule: false }
  : { milieu: "anaérobie", gaz: "un gaz qui brûle", reste: "un reste liquide et pâteux", technique: "méthanisation", brule: true });

/* ---------- les chaînes, dans l'ordre ---------- */
export const CHAINES = {
  puits: ["le lixiviat s’infiltre dans le sol", "la nappe reçoit le lixiviat", "l’eau du puits contient microbes et métaux", "les habitants qui boivent l’eau du puits peuvent tomber malades", "il faut traiter l’eau : cela coûte cher"],
  aeration: ["des aérateurs envoient de l’air", "le lixiviat s’enrichit en dioxygène", "les microbes aérobies deviennent plus actifs", "la matière organique est oxydée", "la DBO₅ diminue"],
};
export const VALEURS = [
  ["le compostage", "un engrais pour l’agriculture"],
  ["la production du biogaz", "du méthane pour l’énergie"],
  ["l’incinération", "de la chaleur, donc de l’énergie"],
  ["le recyclage", "une matière première pour refaire des objets"],
];

/* ---------- les tableaux affichés ---------- */
const lig = (id, x = {}) => ({ l: compo(id).nom, c: compo(id).v.map(pc), ...x });
export const TABLES = {
  plastique: { ti: "Ordures ménagères au Maroc", su: "Part du plastique, document 1 (2018)", cols: ["", ...ANNEES], rows: [lig("pl")] },
  metaux: { ti: "Ordures ménagères au Maroc", su: "Parts en %, document 1 (2018)", cols: ["", ...ANNEES], rows: [lig("pl"), lig("me")] },
  entier: { ti: "Ordures ménagères au Maroc", su: "Document 1 : part de chaque composante, et durée de décomposition dans la nature", cols: ["", ...ANNEES, "Durée"], rows: COMPOSANTES.map((c) => ({ l: c.nom, c: [...c.v.map(pc), c.duree] })) },
  lourds: { ti: "Métaux dans deux lixiviats (ppm)", su: "Document 2 : étude de 1999", cols: ["", "Marrakech", "Rabat"], rows: METAUX.map((m) => ({ l: `${m.nom} (${m.s})`, c: [fr(m.marrakech), fr(m.rabat)] })) },
};

/* ---------- le bilan ---------- */
export const FIN = [
  ["Avec dioxygène : le compost.", "Les microbes respirent et rejettent du CO₂."],
  ["Sans dioxygène : le biogaz.", "Les microbes fermentent et font du méthane."],
  ["Rien ne disparaît.", "Il reste des cendres, des fumées, un lixiviat."],
  ["La technique dépend du sac.", "Humide pour les microbes, sec pour le four."],
];

/** découpe un texte en lignes de `max` caractères au plus, aux espaces */
export function coupe(s, max) {
  const out = []; let cur = "";
  String(s).split(" ").forEach((w) => { if ((cur + " " + w).trim().length > max && cur) { out.push(cur); cur = w; } else cur = (cur + " " + w).trim(); });
  if (cur) out.push(cur);
  return out;
}

/* ---------- le texte des scènes (copie de outilsGh : *x* italique, ^{2} exposant, _{0} indice) ---------- */
export function outilsDe(ctx) {
  const { E } = ctx;
  const ty = (s) => ctx.ty(s).replace(/ %/g, NB + "%");
  function fill(t, str) {
    const fs = t.__fs; t.__s = str; t.textContent = ""; let shift = 0; const items = [];
    const ital = (txt, dy, small) => String(txt).split(/(\*[^*\s][^*]*\*)/).forEach((q) => {
      if (!q) return;
      const it = q[0] === "*" && q.length > 2 && q.endsWith("*");
      items.push({ txt: it ? q.slice(1, -1) : q, dy, small, it });
    });
    String(str).split(/(\^\{[^}]*\}|_\{[^}]*\})/).forEach((part) => {
      if (!part) return;
      if (part.startsWith("^{")) ital(part.slice(2, -1), -0.42 * fs, true);
      else if (part.startsWith("_{")) ital(part.slice(2, -1), 0.24 * fs, true);
      else ital(part, 0, false);
    });
    const tel = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches, R = 0.82;
    items.forEach(({ txt, dy, small, it }) => {
      const a = { text: txt };
      if (tel) {
        const s = small ? R : 1, d = (dy - shift) / fs / s;
        if (Math.abs(d) > 0.001) a.dy = `${d.toFixed(3)}em`;
        shift = dy;
        if (small) a["font-size"] = `${R}em`;
        if (it) a["font-style"] = "italic";
        E("tspan", a, t);
        return;
      }
      const d = dy - shift;
      if (Math.abs(d) > 0.01) a.dy = d.toFixed(1);
      shift = dy;
      if (small) a["font-size"] = (0.7 * fs).toFixed(1);
      if (it) a["font-style"] = "italic";
      E("tspan", a, t);
    });
  }
  const TAILLE = { "t-titre": 18, "t-sous": 16, "t-lab": 18, "t-lab2": 20, "t-cle": 26, "t-big": 30, "t-big2": 30, "t-huge": 60, "t-tick": 15 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 18; };
  function fx(parent, x, y, str, cls, anchor, size) {
    const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent);
    t.__fs = size || taille(cls); if (size) t.style.fontSize = `${size}px`;
    fill(t, ty(str)); return t;
  }
  function setFx(t, str, size) {
    const s = ty(str);
    if (size && t.__fs !== size) { t.__fs = size; t.style.fontSize = `${size}px`; t.__s = null; }
    if (t.__s !== s) fill(t, s);
  }
  function titre(g, t, s, x = 500, anchor = "middle") {
    const T = fx(g, x, 64, t || "", "t-titre s-ink", anchor), S = fx(g, x, 92, s || "", "t-sous", anchor);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { fx, setFx, titre, ty };
}
