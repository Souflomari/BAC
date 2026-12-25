/* eslint-disable */
// @ts-nocheck
/**
 * « Ce qui fait varier une population » (evolution-populations, SVT, filières SVT et SM-A) : les nombres, les modèles et
 * l'écriture des scènes. Plan : docs/refonte/specs/evolution-populations.md.
 *
 * Toute valeur affichée ou comparée sort d'ici. Les données des sujets sont recopiées de docs/sujets/svt/ (transcriptions
 * comparées aux scans). Les populations « d'étude » sont inventées ; leurs tracés sont CALCULÉS, d'une graine fixe et écrite.
 */
export const NB = "\u00a0";
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
/** un nombre à la française, sans zéro inutile : 0,7 ; 2500 ; 70 000 */
export function fr(v, d = 3) {
  const s = String(Number(Number(v).toFixed(d))).replace("-", "−").replace(".", ",");
  const [e, f] = s.split(","), E = e.replace(/^−?/, "").length > 4 ? e.replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f") : e;
  return f ? `${E},${f}` : E;
}

/* ---------- les modèles ---------- */
/** un hasard à graine fixe */
export function graine(s) { let a = s >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** la dérive : à chaque génération, 2N gamètes tirés au hasard ; rend les G + 1 fréquences */
export function derive(p, N, G, s) { const r = graine(s), L = [p]; for (let g = 0; g < G; g++) { let k = 0; for (let i = 0; i < 2 * N; i++) if (r() < p) k++; p = k / (2 * N); L.push(p); } return L; }
/** aucun b//b ne se reproduit : q devient q / (1 + q) à chaque génération */
export function recessif(q, G) { const L = [q]; for (let g = 0; g < G; g++) { q = q / (1 + q); L.push(q); } return L; }
/** l'île reçoit à chaque génération une part m d'habitants du continent */
export function ile(p, pc, m, G) { const L = [p]; for (let g = 0; g < G; g++) { p = (1 - m) * p + m * pc; L.push(p); } return L; }
/** le tri en faveur d'un allèle (sans dominance), puis le tirage de 2N gamètes */
export function tri(p, s, N, G, gr) { const r = graine(gr), L = [p]; for (let g = 0; g < G; g++) { const w = 1 + s * p, e = Math.min(1, (p * (1 + s / 2 + (s / 2) * p)) / w); let k = 0; for (let i = 0; i < 2 * N; i++) if (r() < e) k++; p = k / (2 * N); L.push(p); } return L; }

/* ---------- les populations d'étude ---------- */
export const P0 = 0.7, PETITE = 20, GRANDE = 1000, NGEN = 10;
export const PLAT = Array(NGEN + 1).fill(P0);
export const RECESSIF = recessif(0.3, NGEN);
const GR = [2, 4, 5, 6, 7];
export const DERIVE = GR.map((s) => derive(P0, PETITE, NGEN, s));
export const SERRES = [1, 3, 6, 10, 13].map((s) => derive(P0, GRANDE, NGEN, s));
export const FIXES = GR.map((s) => derive(P0, PETITE, 100, s));
export const ILE = { p0: 0.2, pc: 0.9, m: 0.1, L: ile(0.2, 0.9, 0.1, 40) };
export const ILES_A = [1, 3, 6].map((s) => tri(0.5, 0.3, 2000, 20, s)), ILES_B = [3, 11, 1].map((s) => derive(0.5, PETITE, 20, s));
/** la mutation seule : un allèle B sur 100 000 change à chaque génération */
export const MUT = { u: 1e-5, demi: Math.log(2) / 1e-5 };
/** cent individus avant le tri, puis les reproducteurs */
export const TRI = { n: [49, 42, 9] };
TRI.b = TRI.n[1]; TRI.D = 2 * (TRI.n[0] + TRI.n[1]); TRI.avant = (TRI.n[1] + 2 * TRI.n[2]) / 200; TRI.q = TRI.b / TRI.D;
/** le goulot : six allèles d'un gène, dont trois rares, puis les quarante exemplaires de vingt survivants */
export const ALLELES = [["A1", 0.45], ["A2", 0.3], ["A3", 0.21], ["A4", 0.02], ["A5", 0.01], ["A6", 0.01]];
export function survivants(s, n = 2 * PETITE) { const r = graine(s), C = ALLELES.map(() => 0); for (let i = 0; i < n; i++) { let x = r(), k = 0; while (k < ALLELES.length - 1 && x >= ALLELES[k][1]) { x -= ALLELES[k][1]; k++; } C[k]++; } return C.map((c) => c / n); }
export const APRES = survivants(10);
export const perte = (f, n = 2 * PETITE) => (1 - f) ** n;

/* ---------- Pingelap ---------- */
export const PING = { an: 1775, n: 20, q: 1 / 40, monde: 30000 };
/** une trajectoire possible, choisie parce qu'elle monte : sur 20 000 tirages, l'allèle se perd en dix générations dans 83 % des cas */
export const ATOLL = derive(PING.q, PETITE, NGEN, 89);

/* ---------- les sujets ---------- */
/** SM-A 2023 rattrapage, exercice 3, documents 2 à 4 */
export const LUANGWA = { an: [1969, 1989, 1993], n: [35000, 2500, 6000], sans: [10, 38, 29] };
export const ADDO = { an: [1931, 2015], sans: [50, 98], n: 11, fin: 400 };
/** SVT 2022 normale, exercice 2, document 3 : lu sur la courbe ; 0,8 et 0,1 sont les valeurs du corrigé */
export const AILES = [[0, 0.8], [2, 0.6], [5, 0.39], [10, 0.3], [20, 0.21], [30, 0.155], [40, 0.12], [50, 0.09]];
/** SM-A 2026 normale, exercice 3, document 3 */
export const PALU = [["HbA//HbA", 3200, 15], ["HbA//HbS", 1700, 5], ["HbS//HbS", 100, 2]];
/** SVT 2022 rattrapage, exercice 3 : souris capturées */
export const SOURIS = { an: ["Décembre 1962", "Avril 1963"], tot: [58, 22], jaune: [27, 0] };

/** une courbe douce et sans rebond qui passe par les points (Hermite monotone) */
export function lisse(P, n = 12) {
  if (P.length < 3) return P;
  const d = P.slice(1).map((q, i) => (q[1] - P[i][1]) / (q[0] - P[i][0])), m = P.map((_, i) => (i === 0 ? d[0] : i === P.length - 1 ? d[i - 1] : d[i - 1] * d[i] <= 0 ? 0 : (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i])));
  const R = [];
  for (let i = 0; i < P.length - 1; i++) { const [a, u] = P[i], [b, v] = P[i + 1], h = b - a; for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; R.push([a + h * t, (2 * t3 - 3 * t2 + 1) * u + (t3 - 2 * t2 + t) * h * m[i] + (-2 * t3 + 3 * t2) * v + (t3 - t2) * h * m[i + 1]]); } }
  R.push(P[P.length - 1]); return R;
}

/* ---------- les tableaux de la scène `table` ; « ¤ » : la case reste « ? » jusqu'à la réponse ---------- */
const V = (n) => fr(n);
export const TABLES = {
  enigme: { ti: "Ne voir aucune couleur", su: "le monde visible en noir, blanc et gris", cols: ["Où ?", "Combien de personnes ?"], rows: [{ l: "dans le monde", c: [`environ 1 sur ${V(PING.monde)}`] }, { l: "à Pingelap", c: ["entre 5 et 10 sur 100"] }] },
  seule: { ti: "La mutation, seule", su: "une très grande population d’étude", cols: ["", "f(B)"], rows: [{ l: "au départ", c: [V(P0)] }, { l: "1 génération plus tard", c: ["¤" + fr(P0 * (1 - MUT.u), 6)] }, { l: "¤70 000 générations plus tard", c: ["¤environ 0,35"] }] },
  phalene: { ti: "Des papillons sur des troncs", su: "les oiseaux mangent surtout…", cols: ["Lieu", "Les troncs", "Mangés surtout"], rows: [{ l: "Birmingham", c: ["noircis par la suie", "les clairs"] }, { l: "Dorset", c: ["clairs", "¤les sombres"] }] },
  tri: { ti: "Cent individus d’étude", su: "b est récessif", cols: ["Génotype", "Effectif", "Se reproduit ?"], rows: [{ l: "B//B", c: [V(TRI.n[0]), "oui"] }, { l: "B//b", c: [V(TRI.n[1]), "oui"] }, { l: "b//b", c: [V(TRI.n[2]), "non"] }] },
  moustiques: { ti: "Un insecticide, un an après l’autre", su: "cas d’étude", cols: ["Quand ?", "Après le traitement"], rows: [{ l: "première année", c: ["presque tous les moustiques meurent"] }, { l: "troisième année", c: ["presque tous survivent"] }] },
  fondateurs: { ti: "Une île vide se peuple", su: "population d’étude, un gène à deux allèles", cols: ["Fréquence de b", "au départ"], rows: [{ l: "sur le continent", c: ["0,3"] }, { l: "chez les 8 oiseaux partis", c: ["0,5"] }] },
  mulet: { ti: "Une jument, un âne, un mulet", su: "", cols: ["Animal", "Chromosomes", "¤A des petits ?"], rows: [{ l: "cheval", c: ["64", "¤oui"] }, { l: "âne", c: ["62", "¤oui"] }, { l: "mulet", c: ["63", "¤presque jamais"] }] },
  item: { ti: "L’item du sujet", su: "SM-A 2022, rattrapage, III-d", cols: ["Groupe", "Ce qui le délimite"], rows: [{ l: "la population", c: ["¤des individus d’une espèce, qui se croisent dans un même lieu"] }, { l: "¤l’espèce", c: ["¤tous ceux qui peuvent avoir ensemble des petits fertiles"] }] },
  luangwa: { ti: "Les éléphants de Zambie", su: "document 2 du sujet", cols: ["Années", ...LUANGWA.an.map(String)], rows: [{ l: "Nombre d’individus", c: LUANGWA.n.map(String) }, { l: "Femelles sans défenses (%)", c: LUANGWA.sans.map(String) }] },
  addo: { ti: "Les éléphants d’Addo", su: "Afrique du Sud, données du sujet", cols: ["Date", "Ce que dit le sujet"], rows: [{ l: "1920", c: [`${ADDO.n} individus, dont la moitié sans défenses`] }, { l: "1931", c: [`création du parc ; femelles sans défenses : ${ADDO.sans[0]} %`] }, { l: "2015", c: [`${ADDO.fin} individus ; femelles sans défenses : ${ADDO.sans[1]} %`] }] },
  palu: { ti: "5000 enfants, Afrique équatoriale", su: "document 3 du sujet", cols: ["Génotype", "Nombre d’enfants", "Taux d’infection (%)"], rows: PALU.map(([g, n, t]) => ({ l: g, c: [n >= 1000 ? `${Math.floor(n / 1000)} ${String(n % 1000).padStart(3, "0")}` : String(n), String(t)] })) },
  souris: { ti: "Les souris du grenier", su: "", cols: ["Souris", ...SOURIS.an.map((a) => a.replace("Décembre", "Déc."))], rows: [{ l: "En tout", c: SOURIS.tot.map(String) }, { l: "Jaune pâle", c: SOURIS.jaune.map(String) }] },
};

/* ---------- l'écriture dans les scènes (copie adaptée de climat-outils.js) ---------- */
export function outilsEp(ctx) {
  const { E } = ctx, ty = ctx.ty, TAILLE = { "ep-ti": 32, "ep-su": 28, "ep-p": 30, "ep-n": 30, "ep-g": 44 };
  function fx(parent, x, y, str, cls = "ep-p s-ink", anchor = "start") { const t = E("text", { x, y, class: cls, "text-anchor": anchor }, parent); t.__s = ty(str); t.textContent = t.__s; t.__fs = TAILLE[cls.split(" ")[0]] || 30; return t; }
  function setFx(t, str) { const s = ty(str); if (t.__s !== s) { t.__s = s; t.textContent = s; } }
  function titre(g) { const T = fx(g, 500, 46, "", "ep-ti s-ink", "middle"), S = fx(g, 500, 84, "", "ep-su s-dim", "middle"); return { set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } }; }
  const show = (el, o) => { el.style.opacity = clamp(o, 0, 1); el.style.visibility = o > 0.004 ? "" : "hidden"; };
  function fleche(g, x1, y1, x2, y2, cls = "ink", w = 5) {
    const gg = E("g", {}, g), a = Math.atan2(y2 - y1, x2 - x1), c = Math.cos(a), s = Math.sin(a), h = 9 + w * 2;
    E("line", { x1, y1, x2: x2 - c * h * 0.8, y2: y2 - s * h * 0.8, class: `k-${cls}`, "stroke-width": w }, gg);
    E("path", { d: `M${x2} ${y2} L${x2 - c * h - s * h * 0.55} ${y2 - s * h + c * h * 0.55} L${x2 - c * h + s * h * 0.55} ${y2 - s * h - c * h * 0.55} Z`, class: `s-${cls}` }, gg);
    return gg;
  }
  function coupe(s, n) { const L = []; let l = ""; String(s).split(" ").forEach((m) => { if (l && (l + " " + m).length > n) { L.push(l); l = m; } else l = l ? `${l} ${m}` : m; }); if (l) L.push(l); return L; }
  function bloc(g, x, y, str, n, cls = "ep-p s-ink", anchor = "middle", pas = 36) { const M = coupe(str, n); return M.map((l, j) => fx(g, x, y + 11 + (j - (M.length - 1) / 2) * pas, l, cls, anchor)); }
  return { fx, setFx, titre, ty, show, fleche, coupe, bloc };
}
