/* eslint-disable */
// @ts-nocheck
/**
 * Les outils de la leçon « Le muscle strié squelettique » : TOUS les nombres de la leçon, des figures et des
 * exercices sortent d'ici. Plan : docs/refonte/specs/muscle.md §3.4.
 *
 * Chaque constante porte sa source ou le mot « modèle ». Les valeurs de modèle sont des choix de dessin, dits
 * tels : aucune n'est une grandeur physiologique (le plan §1.3 les écarte). Rien de ce qui est sous verrou
 * (sujets non transcrits : DOC26, PLUS26, TAB24R, MILIEUX, le détail 2 + 2 + 34) n'est écrit ici.
 */

export const NB = " ";
export const fr = (x, d = 0) => Number(x).toFixed(d).replace(".", ",").replace("-", "−");
export const arrondi = (x) => Math.round(x * 1e9) / 1e9;

/* ---------- le sarcomère : un modèle, en graduations de la règle ---------- */
// modèle : longueur d'un filament de myosine M, d'un filament d'actine a (d'un côté), longueur relâchée L0.
// Choisies pour que H > 0 au repos, que les trois bandes soient lisibles à 390 px, que 2·ΔL reste plus petit que H au repos.
export const MODELE = { M: 24, a: 13, L0: 36 };
export const DLMAX = MODELE.L0 - 2 * MODELE.a;               // H atteint 0 : limite du MODÈLE, pas un fait physiologique
export const C_CONTRACTE = 0.4;                               // l'état « contracté » des comparaisons : ΔL = 4 graduations

/** le sarcomère au degré de contraction c (0 relâché, 1 : H vaut 0), tout en graduations ; les filaments ne changent jamais de longueur */
export function sarcomere(c) {
  const dL = arrondi(c * DLMAX), { M, a, L0 } = MODELE, L = arrondi(L0 - dL);
  return {
    c, dL, L, A: M, I: arrondi(L - M), H: arrondi(Math.max(0, L - 2 * a)),
    zg: -L / 2, zd: L / 2,                  // les stries Z, par rapport au centre du sarcomère
    mg: -M / 2, md: M / 2,                  // les extrémités d'un filament de myosine
    ag: -L / 2 + a, ad: L / 2 - a,          // les pointes des filaments d'actine
  };
}
export const REPOS = sarcomere(0), CONTRACTE = sarcomere(C_CONTRACTE);

/** le test du modèle : liste de défauts (vide = sain). A constante ; ΔI = ΔH = ΔL tant que H > 0 ; aucune longueur de filament ne change. */
export function invariants() {
  const d = [], r = sarcomere(0);
  for (let k = 0; k <= 10; k++) {
    const s = sarcomere(k / 10);
    if (s.A !== r.A) d.push(`A change à c=${k / 10}`);
    if (arrondi(s.ad - s.zd) !== arrondi(r.ad - r.zd) || arrondi(s.ag - s.zg) !== arrondi(r.ag - r.zg)) d.push(`une actine change de longueur à c=${k / 10}`);
    if (arrondi(s.md - s.mg) !== MODELE.M) d.push(`une myosine change de longueur à c=${k / 10}`);
    if (s.H > 0 && (arrondi(r.I - s.I) !== s.dL || arrondi(r.H - s.H) !== s.dL)) d.push(`ΔI ou ΔH ≠ ΔL à c=${k / 10}`);
    if (s.H < 0 || s.L < MODELE.M) d.push(`modèle franchi à c=${k / 10}`);
  }
  return d;
}

/** la mesure de H connaissant ΔL : la bonne valeur et deux leurres (2 ΔL, ΔL / 2) ; les trois sont distinctes et entières */
export function mesureH(dL) {
  const r = { juste: dL, leurres: [2 * dL, dL / 2] };
  const v = [r.juste, ...r.leurres];
  if (new Set(v).size !== 3 || v.some((x) => !Number.isInteger(x))) throw new Error(`mesureH(${dL}) : valeurs non distinctes ou non entières`);
  return r;
}

/** de la mesure sur l'image à la grandeur réelle : mesureCm / barreCm × barreValeur ; le leurre « multiplier au lieu de diviser » */
export function echelle(mesureCm, barreCm, barreValeur) {
  return { juste: (mesureCm / barreCm) * barreValeur, leurre: mesureCm * barreCm * barreValeur };
}

/* ---------- le myogramme : un modèle de secousse, sans unité ---------- */
export const TL = 0.15;       // latence (modèle)
export const TP = 0.2;        // durée de la montée (modèle)
export const T0 = 0.1;        // la première stimulation
export const SATUR = 2.5;     // saturation douce : le plateau du tétanos parfait est plus haut que la secousse
const NORME = 1 / (SATUR * (1 - Math.exp(-1 / SATUR)));
/** une secousse isolée, amplitude 1, t depuis la stimulation : latence, montée, descente lisses (forme α) */
export function secousse(t) {
  const u = t - TL;
  return u <= 0 ? 0 : (u / TP) * Math.exp(1 - u / TP);
}
/** une secousse de latence `tl` et de durée de montée `tp` tirées (exercices), amplitude 1 : mêmes formes que `secousse` */
export const secouseP = (t, tl, tp) => { const u = t - tl; return u <= 0 ? 0 : (u / tp) * Math.exp(1 - u / tp); };
/** la tension au temps t pour des stimulations aux instants ts (somme des secousses, puis saturation douce) */
export const tension = (t, ts, amp = null) => NORME * SATUR * (1 - Math.exp(-ts.reduce((a, s, k) => a + (amp ? amp[k] : 1) * secousse(t - s), 0) / SATUR));
/** les instants de stimulation à la fréquence f (modèle, sans unité) sur une durée */
export const stimulations = (f, duree, t0 = T0) => { const o = []; for (let k = 0; t0 + k / f < duree; k++) o.push(t0 + k / f); return o; };
/** la trace : n points de (t, y) de 0 à `duree` */
export function trace(f, n, duree) {
  const ts = stimulations(f, duree), o = [];
  for (let i = 0; i <= n; i++) { const t = (duree * i) / n; o.push([t, tension(t, ts)]); }
  return o;
}
/** le régime d'une fréquence : « isolées » (la trace revient à 0 entre deux stimulations), « imparfait », « parfait » (ondulation sous 2 % du plateau) */
export function regime(f) {
  const ts = stimulations(f, 14 / f + T0), a = ts[ts.length - 3], b = ts[ts.length - 2];
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i <= 400; i++) { const v = tension(a + ((b - a) * i) / 400, ts); lo = Math.min(lo, v); hi = Math.max(hi, v); }
  if (lo < 0.05 * hi) return "isolées";
  return (hi - lo) / hi < 0.012 ? "parfait" : "imparfait";      // sous 1,2 % d'ondulation, le plateau paraît lisse au rendu (à 8, 1,9 % : encore des festons nets)
}
export const REGIMES = ["isolées", "imparfait", "parfait"];
export const FREQS = [0.5, 0.8, 1.3, 2, 3, 4, 6, 8, 12, 16];            // les fréquences du curseur (modèle, affichées sans unité)
export const F3 = { a: 0.6, b: 3, c: 12 };                                 // les trois tracés de `tetanos`
export const DUREE_MYO = 5;                                                // la fenêtre de temps des tracés
export const DECALAGE_DEUX = 0.6;                                          // la seconde stimulation, pendant le relâchement
export const phases = () => ({ stim: T0, debut: T0 + TL, pic: T0 + TL + TP, fin: T0 + TL + 8 * TP });
/** l'amplitude de la k-ième secousse d'une série isolée : fibre I (rouge) et fibre II (pâle), décroissance de modèle, II plus rapide */
export const fatigue = (type, k) => Math.pow(type === "I" ? 0.97 : 0.78, k);
export const N_FATIGUE = 10, F_FATIGUE = 0.9;

/* ---------- les réserves d'ATP et de phosphocréatine : des allures, jamais des quantités ---------- */
export const T_PCR = 15;       // s : « for about 15 seconds » (Wikipedia, Skeletal muscle) ; repère « pour aller plus loin », jamais évalué
export const T_EGAL = 75;      // s : Gastin, Sports Med 2001, 31(10) : 725-741 (résumé) ; énergie TOTALE d'un effort maximal ; « pour aller plus loin », jamais évalué
export const T_REC = 6;        // modèle : la constante de remontée de la PCr après l'effort
export const DUREE_RES = 20;   // la fenêtre de temps du tracé (modèle)
/** ATP et PCr, en % de la valeur de repos, au temps t d'un effort maximal ; l'ATP est refait à mesure : presque constant */
export function reserves(t) {
  return { atp: 100 - 8 * (1 - Math.exp(-t / 2)), pcr: 100 * Math.max(0, 1 - t / T_PCR) };
}
/** la PCr après l'effort : avec O₂ elle remonte ; sans O₂ elle reste à 0 (allure de modèle) */
export const recuperation = (t, o2) => (o2 ? 100 * (1 - Math.exp(-t / T_REC)) : 0);
/** la ligne de contractions d'un muscle dont la fermentation est bloquée : des instants (modèle), sans nombre affiché */
export const CONTRACTIONS = Array.from({ length: 9 }, (_, k) => 0.8 + k * 1.2);

/* ---------- les voies et le type d'effort ---------- */
export const ATP_GLUCOSE = { fermentation: 2, respiration: 38 };   // aligné sur respiration-fermentation (§1.2) : voir verifierAlignement
/** compare ATP_GLUCOSE aux nombres de l'outil de l'autre leçon ; liste de défauts (vide = aligné) */
export function verifierAlignement(autre) {
  const d = [];
  if (autre && autre.fermentation != null && autre.fermentation !== ATP_GLUCOSE.fermentation) d.push(`fermentation : ${ATP_GLUCOSE.fermentation} ici, ${autre.fermentation} là-bas`);
  if (autre && autre.respiration != null && autre.respiration !== ATP_GLUCOSE.respiration) d.push(`respiration : ${ATP_GLUCOSE.respiration} ici, ${autre.respiration} là-bas`);
  return d;
}
export const AXE_DUREES = [[1, "1 s"], [10, "10 s"], [60, "1 min"], [600, "10 min"], [3600, "1 h"], [10800, "3 h"]];
export const D_MAX = 10800, D_MIN = 1;
export const logPos = (s) => Math.log10(Math.max(D_MIN, s)) / Math.log10(D_MAX);       // 0 à 1 le long de l'axe
// les trois types d'effort : QUALITATIFS. Les bornes (en position le long de l'axe) servent au dessin seul : aucun seuil n'est affiché.
export const TYPES_EFFORT = [
  { id: "bref", nom: ["effort bref", "et intense"], voie: "phosphocréatine", de: 0, a: 0.25 },
  { id: "moyen", nom: ["effort intense", "de durée moyenne"], voie: "plusieurs voies, aux parts qui changent", de: 0.25, a: 0.58 },
  { id: "long", nom: ["effort modéré", "et prolongé"], voie: "respiration", de: 0.58, a: 1 },
];
// la voie dominante de la catégorie « moyen » n'est pas sourcée (plan §9.3) : aucun gabarit ne la tire comme réponse.
export const DOMINANTE_TIREE = TYPES_EFFORT.filter((t) => t.id !== "moyen");

/* ---------- les tableaux qualitatifs ---------- */
export const plus = (n) => "+".repeat(n);
export const TABLES = {
  chaleur: { cols: ["repos", "contraction"], rows: [["chaleur dégagée", [1, 3]]] },
  consommation: { cols: ["repos", "contraction"], rows: [["O₂ consommé", [1, 3]], ["glucose consommé", [1, 3]]] },
  // une expérience écrite pour la leçon (partie « Au bac ») : trois milieux, la tension de myofibrilles isolées
  milieux: { cols: ["tension"], rows: [["ATP et Ca²⁺", ["présente"]], ["ATP, Ca²⁺ et poison de l’hydrolyse", ["nulle"]], ["ATP, Ca²⁺ et substance qui fixe le Ca²⁺", ["nulle"]]] },
  fibres: {
    cols: ["fibres de type I", "fibres de type II"],
    rows: [
      ["mitochondries", [3, 1]], ["myoglobine", [3, 1]], ["capillaires", [3, 1]], ["enzymes du cycle de Krebs", [3, 1]],
      ["LDH", [1, 3]], ["vitesse de contraction", [1, 3], "vf"], ["fatigue", [1, 3], "vf"],
    ],
  },
};
/** de la ligne d'un tableau de fibres à la voie dominante de chaque type : calculé, pas écrit */
export function voieDominante(type) {
  const j = type === "I" ? 0 : 1, krebs = TABLES.fibres.rows.find((r) => r[0].startsWith("enzymes")), ldh = TABLES.fibres.rows.find((r) => r[0].startsWith("LDH"));
  return krebs[1][j] > ldh[1][j] ? "respiration cellulaire (voie aérobie)" : "fermentation lactique (voie anaérobie)";
}

/* ---------- une coupe de fibres : polygones sans chevauchement, types tirés, comptes calculés ---------- */
export const pct = (n, N) => Math.round((100 * n) / N);
/** h : un hasard(graine) ; pI : la proportion visée de fibres de type I (0 à 1) ; rend la coupe et ses comptes */
export function coupe(h, pI, lignes = 6, colonnes = 8) {
  const N = lignes * colonnes, nI = Math.round(pI * N), ordre = h.melange(Array.from({ length: N }, (_, i) => i)), estI = new Set(ordre.slice(0, nI));
  const R = 0.5;                                  // rayon d'une cellule d'un pavage hexagonal, dans une boîte de colonnes × lignes
  const fibres = [];
  for (let l = 0; l < lignes; l++) for (let c = 0; c < colonnes; c++) {
    const i = l * colonnes + c, cx = (c + 0.5 + (l % 2 ? 0.5 : 0)) * 1, cy = (l + 0.5) * 0.866;
    const r = R * (0.80 + 0.12 * h.r());          // un jitter de taille : les polygones ne se touchent jamais
    const pts = Array.from({ length: 6 }, (_, k) => { const t = (Math.PI / 3) * k + Math.PI / 6 + 0.1 * (h.r() - 0.5); return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; });
    fibres.push({ i, cx, cy, pts, type: estI.has(i) ? "I" : "II" });
  }
  return { fibres, N, nI, nII: N - nI, pI: pct(nI, N), pII: pct(N - nI, N), largeur: colonnes + 0.5, hauteur: lignes * 0.866 + 0.2 };
}

/* ---------- les repères à légender (manipulations) : la légende juste, et un indice qui ne la donne pas ---------- */
export const LEG_SARC = [
  { t: "strie Z", i: "Le trait épais où s’ancrent les filaments fins, à chaque bout du sarcomère." },
  { t: "bande claire", i: "La zone où il n’y a que des filaments fins, entre une strie et la bande voisine." },
  { t: "bande sombre", i: "La zone qui contient les filaments épais, d’un bout à l’autre." },
  { t: "zone H", i: "Au centre, la zone que les filaments fins n’atteignent pas." },
  { t: "filament d’actine", i: "Le filament fin, ancré à la strie Z." },
  { t: "filament de myosine", i: "Le filament épais, qui porte des têtes." },
];
export const LEG_MYOF = [
  { t: "molécule d’actine", i: "Une des petites billes qui forment le filament fin, en chapelet." },
  { t: "tropomyosine", i: "Le long fil enroulé le long du chapelet, qui peut couvrir les sites." },
  { t: "troponine", i: "Le petit complexe fixé sur le filament fin, qui porte le site de liaison du Ca²⁺." },
  { t: "molécule de myosine", i: "Une des tiges du filament épais, dont l’extrémité dépasse." },
  { t: "tête de myosine", i: "L’extrémité renflée d’une molécule de myosine, qui dépasse du filament." },
];
export const LEG_BILAN = [
  { t: "glucose", i: "La molécule de départ des deux voies de dégradation." },
  { t: "fermentation lactique", i: "La voie qui se passe de dioxygène et rapporte peu d’ATP." },
  { t: "respiration cellulaire", i: "La voie qui consomme du dioxygène et rapporte beaucoup d’ATP." },
  { t: "ATP", i: "La molécule que la contraction consomme et que les trois voies refont." },
  { t: "phosphocréatine", i: "La réserve qui donne un phosphate à l’ADP, sans dioxygène." },
  { t: "contraction", i: "Ce que fait la tête de myosine en consommant de l’ATP." },
];
// les quatre temps du cycle, dans l'ordre vrai ; la manipulation les présente dans un autre ordre
// `c` : la forme courte, écrite dans les cases de la scène
export const ORDRE = [
  { t: "la tête s’accroche à l’actine", c: "accrochage", i: "La tête commence le cycle armée, au bord de l’actine." },
  { t: "la tête pivote : l’actine avance d’un cran", c: "pivot", i: "Une fois accrochée, la tête change d’angle." },
  { t: "un ATP se fixe : la tête lâche l’actine", c: "fixation d’un ATP", i: "Après le pivot, la tête est encore accrochée." },
  { t: "l’ATP est hydrolysé : la tête se redresse", c: "hydrolyse", i: "La tête a lâché l’actine et n’est pas encore prête à repartir." },
];
export const ORDRE_AFFICHE = [2, 0, 3, 1];     // l'ordre des boutons (indices dans ORDRE), figé

/** où le cycle de la tête de myosine s'arrête, parti de l'état k0 (0 armée et détachée, 1 accrochée, 2 pivot, 3 ATP fixé : détachée, 4 réarmée) :
 *  sans Ca²⁺ les sites restent couverts (arrêt en 0) ; sans ATP la tête reste accrochée (2) ; sans hydrolyse elle reste détachée (3) */
export function arretCycle({ ca, atp, hyd }, k0 = 0) {
  let k = k0;
  while (k < 4) {
    if (k === 0 && !ca) return 0;
    if (k === 2 && !atp) return 2;
    if (k === 3 && !hyd) return 3;
    k++;
  }
  return 4;
}

/** les durées d'effort d'un exercice : trois catégories qualitatives, chacune décrite par un exemple (jamais par une durée) */
export const EFFORTS = {
  bref: ["un saut en hauteur", "un lancer de poids", "un départ de sprint"],
  moyen: ["un sprint maximal d’un demi-tour de piste", "un effort maximal d’une trentaine de secondes"],
  long: ["un marathon", "une randonnée à allure régulière", "un footing de plusieurs heures"],
};

/* ---------- les scènes : un texte SVG à mini-balisage, copie réduite de l'outil des autres leçons ---------- */
export function outilsMu(ctx) {
  const { E } = ctx;
  const ty = (s) => ctx.ty(s).replace(/ %/g, NB + "%");
  const TAILLE = { "t-titre": 18, "t-sous": 16, "t-lab": 18, "t-lab2": 20, "t-cle": 26, "t-big": 30, "t-tick": 15 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 18; };
  // *x* italique, ^{2} exposant, _{0} indice
  function fill(t, str) {
    const fs = t.__fs; t.__s = str; t.textContent = ""; let shift = 0;
    const tel = typeof matchMedia === "function" && matchMedia("(max-width: 639px)").matches, R = 0.82;
    const morceaux = [];
    String(str).split(/(\^\{[^}]*\}|_\{[^}]*\})/).forEach((part) => {
      if (!part) return;
      const dy = part.startsWith("^{") ? -0.42 * fs : part.startsWith("_{") ? 0.24 * fs : 0, petit = dy !== 0, txt = petit ? part.slice(2, -1) : part;
      txt.split(/(\*[^*\s][^*]*\*)/).forEach((q) => { if (!q) return; const it = q[0] === "*" && q.length > 2 && q.endsWith("*"); morceaux.push({ txt: it ? q.slice(1, -1) : q, dy, petit, it }); });
    });
    morceaux.forEach(({ txt, dy, petit, it }) => {
      const a = { text: txt };
      if (tel) { const s = petit ? R : 1, d = (dy - shift) / fs / s; if (Math.abs(d) > 0.001) a.dy = `${d.toFixed(3)}em`; shift = dy; if (petit) a["font-size"] = `${R}em`; }
      else { const d = dy - shift; if (Math.abs(d) > 0.01) a.dy = d.toFixed(1); shift = dy; if (petit) a["font-size"] = (0.7 * fs).toFixed(1); }
      if (it) a["font-style"] = "italic";
      E("tspan", a, t);
    });
  }
  function fx(parent, x, y, str, cls, anchor, size) {
    const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent);
    t.__fs = size || taille(cls); if (size) t.style.fontSize = `${size}px`;
    fill(t, ty(str)); return t;
  }
  function setFx(t, str) { const s = ty(str); if (t.__s !== s) fill(t, s); }
  function titre(g, t, s, x = 500, anchor = "middle") {
    const T = fx(g, x, 64, t || "", "t-titre s-ink", anchor), S = fx(g, x, 92, s || "", "t-sous", anchor);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { fx, setFx, titre, ty };
}
