/* eslint-disable */
// @ts-nocheck
/**
 * Les outils de la leçon « Le muscle strié squelettique » : TOUS les nombres de la leçon, des figures et des
 * exercices sortent d'ici. Plan : docs/refonte/specs/muscle.md §3.4.
 *
 * Chaque constante porte sa source ou le mot « modèle ». Les valeurs de modèle sont des choix de dessin, dits
 * tels : aucune n'est une grandeur physiologique (le plan §1.3 les écarte). Les documents du bac redessinés (DOC2, COUPES26,
 * les tableaux bac20 et bac26) disent d'où ils viennent.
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
/** le régime d'un tracé quelconque, entre deux instants : « isolées » (il y revient à 0), « imparfait » (il ondule), « parfait » (sous 1,2 %
 *  d'ondulation, le plateau paraît lisse au rendu ; à la fréquence 8, 1,9 % : encore des festons nets) */
export function regimeEntre(ts, a, b) {
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i <= 400; i++) { const v = tension(a + ((b - a) * i) / 400, ts); lo = Math.min(lo, v); hi = Math.max(hi, v); }
  return lo < 0.05 * hi ? "isolées" : (hi - lo) / hi < 0.012 ? "parfait" : "imparfait";
}
/** le régime d'une fréquence régulière */
export function regime(f) {
  const ts = stimulations(f, 14 / f + T0);
  return regimeEntre(ts, ts[ts.length - 3], ts[ts.length - 2]);
}
export const REGIMES = ["isolées", "imparfait", "parfait"];
export const F3 = { a: 0.6, b: 3, c: 12 };                                 // les trois tracés de `tetanos`
export const FREQS = [0.5, 0.8, 1.3, 2, 3, 4, 6, 8, 12, 16];            // les fréquences des tracés des exercices (modèle, affichées sans unité)
export const DUREE_MYO = 5;                                                // la fenêtre de temps des tracés des exercices
export const DECALAGE_DEUX = 0.6;                                          // la seconde stimulation, pendant le relâchement
export const phases = () => ({ stim: T0, debut: T0 + TL, pic: T0 + TL + TP, fin: T0 + TL + 8 * TP });
/** l'amplitude de la k-ième secousse d'une série isolée : fibre I (rouge) et fibre II (pâle), décroissance de modèle, II plus rapide */
export const fatigue = (type, k) => Math.pow(type === "I" ? 0.97 : 0.78, k);
export const N_FATIGUE = 10, F_FATIGUE = 0.9;

/* ---------- le pouce est le nerf : ce que l'élève obtient avec ses appuis ---------- */
export const REPOS_MYO = 1.9;                                              // après ce délai sans appui, la courbe est revenue à zéro : le papier s'arrête
/** deux appuis : « isolées » (retour à zéro entre les deux), « touche » (deux bosses, sans retour à zéro), « loin » (elles se touchent, mais la seconde ne monte pas visiblement plus haut), « une » (trop serrés : une seule bosse) */
export function lirePaire(gap) {
  const ts = [0, gap], pas = 0.01; let p1 = 0, creux = Infinity, p2 = 0;
  for (let t = 0; t <= gap + TL; t += pas) { const v = tension(t, ts); if (v > p1) { p1 = v; creux = v; } else creux = Math.min(creux, v); }
  for (let t = gap + TL; t <= gap + TL + 1; t += pas) p2 = Math.max(p2, tension(t, ts));
  const hi = Math.max(p1, p2);
  return creux < 0.05 * hi ? "isolées" : (p1 - creux) / hi < 0.06 ? "une" : p2 < 1.05 * p1 ? "loin" : "touche";
}
/** le dernier paquet d'appuis : ceux qui se suivent à moins de 1,3 s (au-delà, la courbe est revenue à zéro) */
export function paquet(ts) { let i = ts.length - 1; while (i > 0 && ts[i] - ts[i - 1] < 1.3) i--; return ts.slice(Math.max(0, i)); }
export const DUREE_TRI = 2.6;                                              // la fenêtre des trois tracés de l'élève
/** des appuis rapides qui tiennent le poids en l'air : assez longs pour remplir la fenêtre, sans retour à zéro */
export function tremble(ts) { const q = paquet(ts), n = q.length; return n > 4 && q[n - 1] - q[0] >= DUREE_TRI - 0.15 && regimeEntre(q, q[0] + 0.5, q[n - 1]) === "imparfait" ? q.map((t) => t - q[0] + T0) : null; }
/** la machine : ses stimulations, de plus en plus rapprochées */
export const cadence = (t) => Math.min(16, 4 + t * 5.5);

/* le tracé prédit : deux stimulations rapprochées, dans un cadre de DEUX.T sur DEUX.v */
export const DEUX = { T: 2.4, v: 1.9, ts: [T0, T0 + DECALAGE_DEUX] };
/** ce que l'élève a dessiné : combien de bosses, la seconde plus haute ou non, la courbe revient-elle à zéro entre les deux */
export function formeDeux(v) {
  const V = v.map((_, i) => ((v[Math.max(0, i - 1)] + v[i] + v[Math.min(v.length - 1, i + 1)]) / 3) * DEUX.v), S = [], C = [];
  let sens = 1, m = V[0], c = V[0];
  for (const x of V) {
    if (sens > 0) { if (x > m) m = x; else if (m - x > 0.12) { if (m > 0.18) S.push(m); sens = -1; c = x; } }
    else if (x < c) c = x; else if (x - c > 0.12) { C.push(c); sens = 1; m = x; }
  }
  if (sens > 0 && m > 0.18 && m - (C[C.length - 1] ?? 0) > 0.12) S.push(m);
  if (!S.length) return "plate";
  if (S.length === 1) return "une";
  if (S.length > 2) return "vagues";
  if (S[1] < S[0] - 0.12) return "basse";
  const zero = C[0] < 0.15;
  return S[1] > S[0] + 0.12 ? (zero ? "haute-zero" : "juste") : zero ? "egales-zero" : "egales";
}

/* ---------- la machine : l'élève apporte le Ca²⁺ et l'ATP ---------- */
export const BUT_CRANS = 3;
export const crans = (m) => m.n + (m.k === 2 ? 1 : 0);
/** m = { k: 0 (armée, détachée) ou 2 (accrochée, pivotée), ca, n } ; rend l'état d'après, ce qui bouge, et ce qu'on en dit */
export function apporter(m, quoi) {
  if (quoi === "ca") {
    if (m.ca) return { m, fait: "", dit: "ca-deja" };
    return { m: { k: 2, ca: 1, n: m.n }, fait: "accroche", dit: "accroche" };
  }
  if (m.k === 0) return { m, fait: "", dit: "atp-inutile" };
  return { m: { k: 2, ca: 1, n: m.n + 1 }, fait: "cycle", dit: "cycle" };
}

/* ---------- le document 2 du sujet 2020 N : la tension d'une fibre, en fraction de la largeur et du palier ---------- */
// points relevés sur les tracés vectoriels du PDF (médias de la banque, 2020-n-x1-document-2.svg) ; aucun axe n'est gradué
export const DOC2 = [[0.0,0],[0.0096,0],[0.0237,0],[0.0372,0.012],[0.0451,0.083],[0.056,0.175],[0.0681,0.265],[0.08,0.342],[0.0931,0.417],[0.1089,0.495],[0.1285,0.586],[0.1507,0.68],[0.1747,0.763],[0.2008,0.828],[0.2285,0.882],[0.2532,0.925],[0.2712,0.952],[0.2859,0.966],[0.3028,0.977],[0.3194,0.984],[0.3382,0.988],[0.3704,0.991],[0.4215,0.994],[0.4857,0.998],[0.5567,1],[0.5645,0.805],[0.5726,0.634],[0.581,0.495],[0.5902,0.403],[0.5999,0.343],[0.6101,0.288],[0.6198,0.23],[0.6299,0.178],[0.6415,0.132],[0.655,0.093],[0.67,0.061],[0.6853,0.036],[0.6995,0.02],[0.7139,0.012],[0.7319,0.007],[0.7553,0.002],[0.7823,0.0],[0.8111,0],[0.8146,0.078],[0.8205,0.19],[0.8304,0.303],[0.8456,0.409],[0.8647,0.514],[0.8838,0.608],[0.9025,0.683],[0.9214,0.746],[0.9392,0.8],[0.9558,0.844],[0.9713,0.88],[0.9863,0.911]];
export const DOC2_PH = { a0: 0.0314, a: 0.3342, b: 0.5567, c: 0.8111 };      // début de A, fins de A, B, C
export function tensionDoc2(x) { const i = DOC2.findIndex((q) => q[0] >= x); if (i <= 0) return i < 0 ? DOC2[DOC2.length - 1][1] : DOC2[0][1]; const [a, u] = DOC2[i - 1], [b, w] = DOC2[i]; return b === a ? w : u + ((w - u) * (x - a)) / (b - a); }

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
  // SVT 2020 N, filière SVT, exercice 1, document 1 : les substances et les résultats du sujet
  bac20: { key: "", tete: "Milieu : substances ajoutées", cols: ["Résultat"], rows: [["1 : Ca⁺⁺ et ATP", ["Contraction"]], ["2 : Ca⁺⁺ , ATP et Salyrgan", ["Pas de contraction"]], ["3 : Ca⁺⁺ , ATP et EGTA", ["Pas de contraction"]]] },
  // SVT 2026 N, filière SVT, exercice 1, document 1 : les lignes et les valeurs du sujet
  bac26: { key: "+++ élevé ; + faible", cols: ["Type I", "Type II"], rows: [["MDH, SDH*", ["+++", "+"]], ["LDH*", ["+", "+++"]], ["Nombre de mitochondries", ["+++", "+"]], ["Vitesse de contraction", ["Lente", "Rapide"]], ["Résistance à la fatigue", ["+++", "+"]], ["Production d’énergie", ["+++", "+"]]] },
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

/* ---------- le document 2 du sujet 2026 N : deux coupes, contours relevés sur le scan (médias de la banque) ---------- */
export const COUPES26 = {
  l: 291.6, h: 179,
  athlete: { fond: "II", plus: [[6.8,16.2,20.2,16.2,35.1,1.4,35.1,8.1,47.2,37.8,31,56.7,13.5,58.1,2.7,43.2],[63.5,39.2,75.6,24.3,104,54,108,2.7,112.1,8.1,121.5,13.5,151.2,10.8,153.9,40.5,136.4,51.3,129.6,91.8,91.8,97.2,64.8,72.9],[174.2,45.9,199.8,54,197.1,93.2,183.6,108,170.1,91.8],[216,0,261.9,0,261.9,21.6,228.2,32.4],[233.6,93.2,278.1,81,291.6,64.8,291.6,136.4,272.7,148.5,264.6,122.9,230.9,126.9]], traits: [[24.3,0,32.4,5.4,47.2,37.8,64.8,36.5,72.9,23,64.8,0],[2.7,59.4,31,56.7,32.4,102.6,2.7,103.9],[32.4,102.6,47.2,101.2,50,83.7,67.5,75.6,89.1,99.9,75.6,140.4,48.6,135,47.2,101.2],[47.2,37.8,31,56.7],[64.8,36.5,64.8,75.6],[2.7,103.9,32.4,102.6,10.8,148.5,2.7,148.5],[10.8,148.5,27,149.9,48.6,135,75.6,140.4,89.1,143.1,120.2,131,129.6,93.2],[27,149.9,25.7,178.2],[48.6,178.2,62.1,137.7],[89.1,143.1,90.5,178.2],[120.2,131,147.2,132.3,148.5,158,118.8,178.2],[147.2,132.3,166.1,121.5,183.6,108],[148.5,158,171.5,159.3,191.7,129.6,183.6,108],[170.1,91.8,129.6,91.8],[191.7,129.6,217.4,128.2,230.9,126.9],[171.5,159.3,176.9,178.2],[176.9,178.2,213.3,166.1,230.9,170.1,264.6,153.9,272.7,148.5],[217.4,128.2,213.3,166.1],[230.9,170.1,229.5,178.2],[264.6,153.9,272.7,178.2],[272.7,168.8,291.6,168.8],[197.1,93.2,230.9,91.8,228.2,66.2,226.8,48.6,199.8,54],[226.8,48.6,228.2,32.4,216,0],[230.9,91.8,278.1,81],[230.9,91.8,230.9,126.9],[226.8,48.6,267.3,44.6,291.6,64.8],[267.3,44.6,270,27,261.9,21.6],[270,27,291.6,21.6],[174.2,45.9,180.9,33.8,194.4,21.6,189,0],[194.4,21.6,216,8.1],[153.9,40.5,174.2,45.9],[180.9,33.8,199.8,54],[136.4,51.3,129.6,91.8,170.1,91.8,174.2,45.9],[75.6,24.3,104,54,108,2.7]] },
  marathonien: { fond: "I", plus: [[32.4,56.7,45.9,40.5,59.4,39.1,63.5,76.9,47.2,83.7,44.6,101.2,31,101.2],[109.4,9.4,121.5,13.5,120.2,49.9,99.9,55.4,108,29.7],[124.2,13.5,147.2,9.4,148.5,40.5,131,49.9,124.2,43.2],[213.3,0,260.6,1.4,259.2,20.2,229.5,29.7],[172.8,44.6,197.1,59.4,193.1,97.2,182.2,106.6,164.7,93.1],[174.2,162,193.1,133.6,214.7,136.4,216,160.6,199.8,178.2,176.9,176.9],[236.2,168.8,272.7,152.6,274.1,179.6,236.2,178.2],[267.3,122.9,290.2,106.6,290.2,140.4,272.7,147.1]], traits: [] },
};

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
