/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La génétique humaine : arbres généalogiques, hérédité liée au sexe, caryotypes » : les outils
 * et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes, au script et aux exercices : les familles (la famille
 * d'étude A, les deux familles de la partie « Une autre famille », les deux arbres des sujets du bac),
 * l'ÉNUMÉRATION des génotypes qui dit quels modes de transmission une famille, ou un morceau de famille,
 * permet encore (aucun mode n'est affirmé sans ce calcul), la disposition des symboles (calculée : largeur
 * de fratrie, centrage des unions), les échiquiers (autosomes et gonosomes), les caryotypes, la
 * non-disjonction, les formules chromosomiques. Aucune valeur affichée n'est écrite ailleurs.
 *
 * SOURCES : [V] vérifié sur la source citée ; [S] source secondaire ; « corrigé » : imprimé au corrigé
 * officiel transcrit dans docs/sujets/svt/.
 *  1. [V] Victoria et l'hémophilie : Leopold (1853-1884), premier de la famille à manifester la maladie ;
 *     ses trois frères aînés ne l'ont pas ; Alice et Béatrice, conductrices confirmées ; maladie liée à
 *     l'X, récessive (Wikipedia, « Haemophilia in European royalty », relu le 2026-12-03). Albert non
 *     hémophile : déduit (page : « the first member of the family to manifest ») ; À RELIRE avant la mise en
 *     ligne. L'arbre est simplifié (deux filles sur cinq) et le dit. Les prénoms des trois fils aînés ne sont
 *     pas écrits.
 *  2. [V] Garrod, 1902 : alcaptonurie plus fréquente chez les enfants de cousins germains, mode autosomique
 *     récessif (Wikipedia, « Archibald Garrod »).
 *  3. [V] Marthe Gautier, mai 1958 : un chromosome supplémentaire dans les cellules d'un garçon trisomique ;
 *     publication en janvier 1959 (Wikipedia, « Marthe Gautier »). 47 = 46 + 1, calculé.
 *  4. [V] Trisomie 21, Klinefelter (47,XXY, « phenotypically male »), Turner (45,X), translocation
 *     réciproque équilibrée (Wikipedia, pages homonymes). Aucun pourcentage n'est affiché.
 *  5. Les deux arbres du bac : docs/sujets/svt/expression-information-genetique.md, SVT 2022 N Ex. 1
 *     (Document 4) et SVT 2024 N Ex. 2 (Document 5), statut « vérifié, second lecteur », redessinés d'après
 *     la description transcrite.
 *  6. À VÉRIFIER, jamais affiché comme exigence : l'écriture d'un génotype lié à l'X (X^H X^h) et d'une
 *     formule (44A + XY) ; la formule de la trisomie 21 (non affichée) ; le terme marocain du prélèvement.
 * Capacités du cadre 2025 : svt-svt 3.3.1 à 3.3.3, 3.1.2, 3.2.1 ; svt-sma 1.3.1 à 1.3.3, 1.1.2, 1.2.1.
 */
import { fr, ent, NB, ESPECES, longueursPaires } from "./meiose-outils.js";
export { fr, ent, NB, ESPECES, longueursPaires };

/* ---------- les fractions ---------- */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
/** « ½ », « ¼ », « ¾ », « ⅔ », « ⅓ », « ⅙ » ; sinon n/d réduit */
export function fLab(n, d) {
  const g = pgcd(n, d); n /= g; d /= g;
  if (d === 1) return String(n);
  const T = { "1/2": "½", "1/4": "¼", "3/4": "¾", "2/3": "⅔", "1/3": "⅓", "1/6": "⅙" };
  return T[`${n}/${d}`] || `${n}/${d}`;
}

/* ---------- l'écriture des individus et des gonosomes ---------- */
const SUB = "₀₁₂₃₄₅₆₇₈₉";
/** « III4 » → « III₄ » (la forme des sujets) */
export const lab = (id) => String(id).replace(/^([IV]+)(\d+)$/, (_, r, n) => r + [...n].map((c) => SUB[+c]).join(""));
/** un gène de l'X, en texte de scène : X^{H} X^{h} ; en HTML : X<sup>H</sup> X<sup>h</sup> */
export const xs = (...a) => a.map((t) => (t === "Y" ? "Y" : `X^{${t}}`)).join(" ");
export const xh = (...a) => a.map((t) => (t === "Y" ? "Y" : `X<sup>${t}</sup>`)).join(" ");

/* ---------- les familles ---------- */
const P = (id, sx, ill, g, par, nom) => ({ id, sx, ill, g, par: par || null, nom: nom || null });
const sexe = (x) => (x === "M" ? "homme" : "femme");

/**
 * Une famille : `pers` (id, sexe M/F, malade 0/1, génération, parents [père, mère], nom éventuel),
 * `unions` ([a, b, consanguine?]), `rows` (l'ordre de chaque génération, de gauche à droite : une donnée de
 * topologie, pas une coordonnée), `q` (les individus dessinés « ? » tant que `q` est trop petit : [id, de,
 * révélé à]), `info` (ce que l'énoncé donne en plus : hétérozygote, homozygote).
 */
export const FAM = {
  // la famille d'étude : aucune maladie nommée ; allèles N (sain) et n
  A: {
    pers: [P("I1", "M", 1, 0), P("I2", "F", 0, 0),
      P("II1", "F", 0, 1, ["I1", "I2"]), P("II2", "M", 0, 1), P("II3", "M", 0, 1, ["I1", "I2"]), P("II4", "F", 0, 1),
      P("III1", "F", 1, 2, ["II2", "II1"]), P("III2", "M", 1, 2, ["II3", "II4"]), P("III3", "F", 0, 2, ["II3", "II4"]),
      P("III4", "M", 1, 2, ["II3", "II4"]), P("N2", "F", 0, 2, ["II3", "II4"])],
    unions: [["I1", "I2"], ["II1", "II2"], ["II3", "II4"]],
    rows: [["I1", "I2"], ["II1", "II2", "II3", "II4"], ["III1", "III2", "III3", "III4", "N2"]],
    q: { III4: [1, 2], N2: [2, 99] },
  },
  // la famille de la reine Victoria : arbre simplifié (deux des cinq filles)
  victoria: {
    pers: [P("Alb", "M", 0, 0, null, "Albert"), P("Vic", "F", 0, 0, null, "Victoria"),
      P("K1", "M", 0, 1, ["Alb", "Vic"], "fils"), P("K2", "M", 0, 1, ["Alb", "Vic"], "fils"), P("K3", "M", 0, 1, ["Alb", "Vic"], "fils"),
      P("Leo", "M", 1, 1, ["Alb", "Vic"], "Leopold"), P("Ali", "F", 0, 1, ["Alb", "Vic"], "Alice"), P("Bea", "F", 0, 1, ["Alb", "Vic"], "Béatrice")],
    unions: [["Alb", "Vic"]],
    rows: [["Alb", "Vic"], ["K1", "K2", "K3", "Leo", "Ali", "Bea"]],
    porteuses: ["Ali", "Bea"], porteuses2: ["Vic"],
    q: {},
  },
  // Garrod : des cousins germains (union consanguine) et leur enfant attendu
  garrod: {
    pers: [P("I1", "M", 0, 0), P("I2", "F", 0, 0),
      P("II1", "F", 0, 1, ["I1", "I2"]), P("II2", "M", 0, 1), P("II3", "M", 0, 1, ["I1", "I2"]), P("II4", "F", 0, 1),
      P("III1", "M", 0, 2, ["II2", "II1"]), P("III2", "F", 0, 2, ["II3", "II4"]), P("E1", "M", 0, 3, ["III1", "III2"])],
    unions: [["I1", "I2"], ["II2", "II1"], ["II3", "II4"], ["III1", "III2", true]],
    rows: [["I1", "I2"], ["II2", "II1", "II3", "II4"], ["III1", "III2"], ["E1"]],
    cadre: { haut: 160, bas: 505 }, gtCote: { I1: -1 },
    q: { E1: [0, 99] },
  },
  // la famille B (dominant) : on donne II3 hétérozygote et II2 homozygote
  B: {
    pers: [P("I1", "M", 1, 0), P("I2", "F", 0, 0),
      P("II1", "F", 0, 1, ["I1", "I2"]), P("II2", "F", 0, 1), P("II3", "M", 1, 1, ["I1", "I2"]),
      P("III1", "M", 1, 2, ["II3", "II2"]), P("III2", "F", 0, 2, ["II3", "II2"])],
    unions: [["I1", "I2"], ["II3", "II2"]],
    rows: [["I1", "I2"], ["II1", "II2", "II3"], ["III1", "III2"]],
    q: {},
    gtCote: { II2: -1, II3: 1, III1: -1 },
    info: { het: ["II3"], hom: ["II2"] },
  },
  // la famille C (dominant, test du chromosome) : un père malade et sa fille saine, une mère saine et son fils malade
  C: {
    pers: [P("I1", "M", 0, 0), P("I2", "F", 1, 0),
      P("II1", "M", 1, 1, ["I1", "I2"]), P("II2", "F", 0, 1),
      P("III1", "F", 0, 2, ["II1", "II2"]), P("III2", "M", 1, 2, ["II1", "II2"])],
    unions: [["I1", "I2"], ["II1", "II2"]],
    rows: [["I1", "I2"], ["II1", "II2"], ["III1", "III2"]],
    q: {},
  },
  // la famille Y : seul le père est connu ; ses enfants sont dessinés « ? » (phénotype caché)
  Y: {
    pers: [P("I1", "M", 1, 0), P("I2", "F", 0, 0),
      P("II1", "M", 1, 1, ["I1", "I2"]), P("II2", "M", 1, 1, ["I1", "I2"]), P("II3", "F", 0, 1, ["I1", "I2"]), P("II4", "F", 0, 1, ["I1", "I2"])],
    unions: [["I1", "I2"]],
    rows: [["I1", "I2"], ["II1", "II2", "II3", "II4"]],
    q: {},
  },
  // SVT 2024, session normale, Exercice 2, Document 5 (maladie de Charcot), d'après la description transcrite
  bac24: {
    pers: [P("I1", "F", 1, 0), P("I2", "M", 0, 0),
      P("II1", "M", 0, 1), P("II2", "F", 1, 1, ["I2", "I1"]), P("II3", "M", 1, 1, ["I2", "I1"]), P("II4", "F", 0, 1), P("II5", "M", 1, 1, ["I2", "I1"]), P("II6", "F", 0, 1),
      P("III1", "F", 0, 2), P("III2", "M", 1, 2, ["II1", "II2"]), P("III3", "M", 0, 2), P("III4", "F", 0, 2, ["II3", "II4"]), P("III5", "M", 1, 2, ["II3", "II4"]), P("III6", "F", 0, 2), P("III7", "F", 1, 2, ["II5", "II6"]), P("III8", "M", 0, 2),
      P("Q1", "M", 0, 3, ["III2", "III1"]), P("IV1", "F", 0, 3, ["III3", "III4"]), P("IV2", "F", 0, 3, ["III3", "III4"]), P("IV3", "M", 0, 3, ["III5", "III6"]), P("IV4", "F", 1, 3, ["III5", "III6"]), P("IV5", "F", 0, 3, ["III8", "III7"]), P("IV6", "M", 0, 3, ["III8", "III7"])],
    unions: [["I2", "I1"], ["II1", "II2"], ["II3", "II4"], ["II5", "II6"], ["III2", "III1"], ["III3", "III4"], ["III5", "III6"], ["III8", "III7"]],
    rows: [["I2", "I1"], ["II1", "II2", "II3", "II4", "II5", "II6"], ["III1", "III2", "III3", "III4", "III5", "III6", "III7", "III8"], ["Q1", "IV1", "IV2", "IV3", "IV4", "IV5", "IV6"]],
    q: { Q1: [0, 99] },
    info: { het: ["IV4"] },
  },
  // SVT 2022, session normale, Exercice 1, Document 4 (maladie de Blackfan-Diamond), d'après la description transcrite
  bac22: {
    pers: [P("I1", "M", 1, 0), P("I2", "F", 0, 0), P("I3", "M", 0, 0), P("I4", "F", 0, 0),
      P("II1", "M", 1, 1, ["I1", "I2"]), P("II2", "F", 0, 1), P("II3", "F", 1, 1, ["I1", "I2"]), P("II4", "F", 1, 1, ["I1", "I2"]), P("II5", "M", 1, 1, ["I1", "I2"]),
      P("II6", "F", 0, 1, ["I3", "I4"]), P("II7", "M", 0, 1, ["I3", "I4"]),
      P("III1", "M", 0, 2, ["II1", "II2"]), P("III2", "M", 1, 2, ["II1", "II2"]), P("III3", "M", 0, 2, ["II1", "II2"]), P("III4", "F", 1, 2, ["II5", "II6"]), P("III5", "M", 1, 2, ["II5", "II6"])],
    unions: [["I1", "I2"], ["I3", "I4"], ["II1", "II2"], ["II5", "II6"]],
    rows: [["I1", "I2", "I3", "I4"], ["II1", "II2", "II3", "II4", "II5", "II6", "II7"], ["III1", "III2", "III3", "III4", "III5"]],
    q: {},
    info: { hom: ["I2", "II2", "II6"] },
  },
  // SM-A 2024, session normale, Exercice 2, Document 1 (favisme) ; le fœtus est attendu
  bac24sma: {
    pers: [P("I1", "M", 0, 0), P("I2", "F", 0, 0),
      P("II1", "F", 0, 1), P("II2", "M", 0, 1, ["I1", "I2"]), P("II3", "M", 1, 1, ["I1", "I2"]), P("II4", "F", 0, 1, ["I1", "I2"]), P("II5", "M", 0, 1),
      P("III1", "F", 0, 2, ["II2", "II1"]), P("III2", "M", 0, 2, ["II2", "II1"]), P("III3", "F", 0, 2, ["II5", "II4"]), P("III4", "F", 0, 2, ["II5", "II4"]), P("III5", "M", 1, 2, ["II5", "II4"]),
      P("F1", "M", 0, 3, ["III2", "III3"], "fœtus")],
    unions: [["I1", "I2"], ["II1", "II2"], ["II4", "II5"], ["III2", "III3"]],
    rows: [["I1", "I2"], ["II1", "II2", "II3", "II4", "II5"], ["III1", "III2", "III3", "III4", "III5"], ["F1"]],
    q: { F1: [0, 99] },
    info: { sans: ["II5"] },
  },
};
Object.values(FAM).forEach((f) => { f.par = Object.fromEntries(f.pers.map((p) => [p.id, p])); });
const person = (fam, id) => fam.par[id];
/** un individu dont le phénotype est connu au départ de l'étude (ni « ? », ni né plus tard) */
const connu = (fam, p) => !(fam.q[p.id] && (fam.q[p.id][0] > 0 || fam.q[p.id][1] >= 99));

/** les malades d'une famille, comptés par sexe */
export function compte(fam) {
  const m = fam.pers.filter((p) => p.ill && connu(fam, p));
  return { h: m.filter((p) => p.sx === "M").length, f: m.filter((p) => p.sx === "F").length };
}

/* ---------- l'énumération des génotypes : quels modes une famille permet-elle encore ? ---------- */
export const MODES = ["AR", "AD", "XR", "XD", "Y"];
export const NOM_MODE = { AR: "autosomique récessif", AD: "autosomique dominant", XR: "récessif lié à l'X", XD: "dominant lié à l'X", Y: "lié à Y" };
// un génotype : autosome [a, b] ; X : femme [a, b], homme [a] ; Y : homme [a], femme []. 1 = l'allèle de la maladie, 0 = l'allèle normal
const etats = (mode, sx) => {
  if (mode === "AR" || mode === "AD") return [[0, 0], [0, 1], [1, 1]];
  if (mode === "XR" || mode === "XD") return sx === "F" ? [[0, 0], [0, 1], [1, 1]] : [[0], [1]];
  return sx === "M" ? [[0], [1]] : [[]];
};
const malade = (mode, sx, g) => {
  if (mode === "AR") return g[0] === 1 && g[1] === 1;
  if (mode === "AD") return g[0] + g[1] > 0;
  if (mode === "XR") return sx === "F" ? g[0] + g[1] === 2 : g[0] === 1;
  if (mode === "XD") return sx === "F" ? g[0] + g[1] > 0 : g[0] === 1;
  return sx === "M" && g[0] === 1;
};
/**
 * ce que l'énoncé donne en plus d'un individu : `het` (deux allèles différents), `hom` (un seul allèle, deux fois
 * le même : un homme n'a qu'un X), `sans` (ne porte aucun allèle de la maladie)
 */
const conforme = (inf, id, g) => {
  if (inf.het && inf.het.includes(id) && !(g.length === 2 && g[0] !== g[1])) return false;
  if (inf.hom && inf.hom.includes(id) && !(g.length < 2 || g[0] === g[1])) return false;
  if (inf.sans && inf.sans.includes(id) && g.some((x) => x === 1)) return false;
  return true;
};
/** l'enfant (sexe, génotype) peut-il venir de ce père et de cette mère ? `null` : parent hors de l'étude, libre */
function transmis(mode, sxEnfant, ge, gp, gm) {
  const has = (g, x) => g.includes(x);
  if (mode === "AR" || mode === "AD") {
    // chaque allèle de l'enfant vient d'un parent : on essaie les deux répartitions
    const parts = (g) => (g ? [...new Set(g)] : [0, 1]);
    for (const a of parts(gp)) for (const b of parts(gm)) { const s = [a, b].sort(); if (s[0] === ge[0] && s[1] === ge[1]) return true; }
    return false;
  }
  if (mode === "XR" || mode === "XD") {
    if (sxEnfant === "M") return gm ? has(gm, ge[0]) : true;           // son X vient de sa mère, son Y de son père
    const dp = gp ? gp[0] : null;                                      // une fille : le X de son père, un X de sa mère
    for (const a of dp == null ? [0, 1] : [dp]) for (const b of gm ? [...new Set(gm)] : [0, 1]) { const s = [a, b].sort(); if (s[0] === ge[0] && s[1] === ge[1]) return true; }
    return false;
  }
  // Y : le Y d'un fils est celui de son père
  if (sxEnfant === "M") return gp ? gp[0] === ge[0] : true;
  return true;
}
/**
 * Le mode `mode` est-il compatible avec la famille, ou avec le morceau `ids` (les parents hors du morceau sont
 * libres) ? `info` : { het: [ids], hom: [ids] }, ce que l'énoncé donne en plus (autosome seulement).
 */
export function compatible(mode, fam, ids = null, info = null) {
  const inf = info || fam.info || {};
  const L = (ids ? fam.pers.filter((p) => ids.includes(p.id)) : fam.pers.filter((p) => connu(fam, p))).sort((a, b) => a.g - b.g);
  const dans = new Set(L.map((p) => p.id));
  const G = {};
  const rec = (i) => {
    if (i === L.length) return true;
    const p = L[i];
    for (const g of etats(mode, p.sx)) {
      if (malade(mode, p.sx, g) !== !!p.ill) continue;
      if (!conforme(inf, p.id, g)) continue;
      if (p.par) {
        const gp = dans.has(p.par[0]) ? G[p.par[0]] : null, gm = dans.has(p.par[1]) ? G[p.par[1]] : null;
        if (!transmis(mode, p.sx, g, gp, gm)) continue;
      }
      G[p.id] = g;
      if (rec(i + 1)) return true;
    }
    delete G[p.id];
    return false;
  };
  return rec(0);
}
/** les modes compatibles avec la famille entière, ou avec un morceau */
export const modesPossibles = (fam, ids = null, info = null) => MODES.filter((m) => compatible(m, fam, ids, info));
/** la seule famille de génotypes d'un mode : le génotype de chaque individu s'il est forcé, sinon null */
export function genotypesCertains(mode, fam, ids = null) {
  const L = (ids ? fam.pers.filter((p) => ids.includes(p.id)) : fam.pers.filter((p) => connu(fam, p))).slice();
  const out = {};
  L.forEach((p) => {
    const vus = new Set();
    for (const g of etats(mode, p.sx)) {
      if (malade(mode, p.sx, g) !== !!p.ill) continue;
      if (compatibleForce(mode, fam, p.id, g)) vus.add(g.join(""));
    }
    out[p.id] = [...vus];
  });
  return out;
}
function compatibleForce(mode, fam, idF, gF) {
  const L = fam.pers.filter((p) => connu(fam, p)).sort((a, b) => a.g - b.g), G = {}, dans = new Set(L.map((p) => p.id)), inf = fam.info || {};
  const rec = (i) => {
    if (i === L.length) return true;
    const p = L[i];
    for (const g of etats(mode, p.sx)) {
      if (p.id === idF && g.join("") !== gF.join("")) continue;
      if (malade(mode, p.sx, g) !== !!p.ill) continue;
      if (!conforme(inf, p.id, g)) continue;
      if (p.par && !transmis(mode, p.sx, g, dans.has(p.par[0]) ? G[p.par[0]] : null, dans.has(p.par[1]) ? G[p.par[1]] : null)) continue;
      G[p.id] = g;
      if (rec(i + 1)) return true;
    }
    delete G[p.id];
    return false;
  };
  return rec(0);
}

/* ---------- ce que l'énumération établit pour les familles de la leçon ---------- */
const A = FAM.A;
// le trio décisif : deux parents sains, un fils malade ; la paire qui teste X : père sain, fille malade
export const TRIO = ["II3", "II4", "III2"];
export const PAIRE_X = ["II2", "III1"];
export const COUPLE_FAUX_1 = ["II3", "III2"];     // père sain, fils malade : ne teste pas X
export const COUPLE_FAUX_2 = ["I1", "II1"];       // père malade, fille saine : test d'un allèle dominant
export const VERIF = {
  A: { tout: modesPossibles(A), trio: modesPossibles(A, TRIO), paire: modesPossibles(A, PAIRE_X), fauxFils: modesPossibles(A, COUPLE_FAUX_1), fauxPere: modesPossibles(A, COUPLE_FAUX_2), parentsMalades: MODES.filter((m) => compatible(m, A, ["II3", "III2"])) },
  B: { tout: modesPossibles(FAM.B), sansInfo: modesPossibles(FAM.B, null, {}) },
  C: { tout: modesPossibles(FAM.C, null, {}), pere: modesPossibles(FAM.C, ["II1", "III1"], {}), mere: modesPossibles(FAM.C, ["II2", "III2"], {}) },
  bac24: { tout: modesPossibles(FAM.bac24), pere: modesPossibles(FAM.bac24, ["II3", "III4"], {}) },
  bac22: { tout: modesPossibles(FAM.bac22) },
  bac24sma: { tout: modesPossibles(FAM.bac24sma), sansInfo: modesPossibles(FAM.bac24sma, null, {}) },
};
// la famille A : seul l'autosomique récessif reste ; le trio laisse X ouvert ; la paire père sain, fille malade l'écarte
const tient = (c, m) => { if (!c) throw new Error("genetique-humaine-outils : " + m); };
tient(VERIF.A.tout.length === 1 && VERIF.A.tout[0] === "AR", "famille A : un seul mode attendu");
tient(VERIF.A.trio.includes("AR") && VERIF.A.trio.includes("XR") && !VERIF.A.trio.includes("AD") && !VERIF.A.trio.includes("XD"), "le trio laisse X récessif ouvert et écarte le dominant");
tient(!VERIF.A.paire.includes("XR") && VERIF.A.paire.includes("AR"), "la paire père sain, fille malade écarte X récessif");
tient(VERIF.A.fauxFils.includes("XR"), "père sain, fils malade ne teste pas X");
tient(VERIF.A.fauxPere.includes("XR"), "père malade, fille saine ne teste pas X récessif");
tient(VERIF.B.tout.length === 1 && VERIF.B.tout[0] === "AD" && VERIF.B.sansInfo.includes("AR"), "famille B : l'information donnée tranche le dominant");
tient(!VERIF.C.pere.includes("XD") && !VERIF.C.mere.includes("XD"), "famille C : père malade, fille saine ; mère saine, fils malade : pas sur X");
tient(VERIF.bac24.pere.includes("AD") && !VERIF.bac24.pere.includes("XD"), "bac 2024 : père malade, fille saine écarte X dominant");
tient(VERIF.bac24.tout.length === 1 && VERIF.bac24.tout[0] === "AD", "bac 2024 : autosomique dominant seul");
tient(VERIF.bac22.tout.length === 1 && VERIF.bac22.tout[0] === "AD", "bac 2022 : autosomique dominant seul");
tient(VERIF.bac24sma.tout.length === 1 && VERIF.bac24sma.tout[0] === "XR" && VERIF.bac24sma.sansInfo.includes("AR"), "bac 2024 SM-A : récessif lié à l'X seul, grâce à l'information sur II5");

/** le premier couple (père, fille saine) d'une famille où le père est malade : [père, fille] */
export function pereMaladeFilleSaine(fam) {
  const f = fam.pers.find((p) => p.sx === "F" && !p.ill && p.par && person(fam, p.par[0]).ill && !(fam.q[p.id]));
  return f ? [f.par[0], f.id] : null;
}
/** le premier couple (mère saine, fils malade) */
export function mereSaineFilsMalade(fam) {
  const f = fam.pers.find((p) => p.sx === "M" && p.ill && p.par && !person(fam, p.par[1]).ill && !(fam.q[p.id]));
  return f ? [f.par[1], f.id] : null;
}

/* ---------- la disposition d'un arbre : des blocs (un couple, ou un individu seul), centrés sur leurs enfants ---------- */
/**
 * Rend { pos: { id: {x, y} }, unions: [{a, b, cons, kids, xm, y}], S, dy, gens }. Les positions sont calculées : les
 * blocs d'une génération partent tassés, chaque couple se centre sur ses enfants (de bas en haut), les
 * chevauchements se résolvent en écartant deux blocs voisins de la même longueur. Repère de scène : 1000 × 650.
 */
export function disposer(fam, { gauche = 78, droite = 972, haut = 190, bas = 440 } = {}) {
  const nG = fam.rows.length;
  const U = fam.unions.map(([a, b, cons]) => ({ a, b, cons: !!cons, kids: fam.pers.filter((p) => p.par && ((p.par[0] === a && p.par[1] === b) || (p.par[0] === b && p.par[1] === a))).map((p) => p.id) }));
  // les blocs de chaque génération
  const R = fam.rows.map((ids) => {
    const B = [];
    for (let i = 0; i < ids.length; i++) {
      const u = U.find((x) => ids[i + 1] && ((x.a === ids[i] && x.b === ids[i + 1]) || (x.a === ids[i + 1] && x.b === ids[i])));
      if (u) { B.push({ ids: [ids[i], ids[i + 1]], w: 2, u }); i++; }
      else B.push({ ids: [ids[i]], w: 1, u: null });
    }
    return B;
  });
  const bloc = {}; R.forEach((B) => B.forEach((b) => b.ids.forEach((id) => (bloc[id] = b))));
  R.forEach((B) => { let s = 0; B.forEach((b) => { b.c = s + b.w / 2; s += b.w + 0.2; }); });
  const px = (id) => { const b = bloc[id]; return b.ids.length === 2 ? b.c + (b.ids[0] === id ? -0.5 : 0.5) : b.c; };
  const ecarte = (B) => {
    for (let t = 0; t < 60; t++) {
      let bouge = false;
      for (let i = 0; i + 1 < B.length; i++) {
        const min = (B[i].w + B[i + 1].w) / 2 + 0.2, d = B[i + 1].c - B[i].c;
        if (d < min - 1e-6) { const m = (min - d) / 2; B[i].c -= m; B[i + 1].c += m; bouge = true; }
      }
      if (!bouge) break;
    }
  };
  for (let tour = 0; tour < 30; tour++) {
    for (let g = nG - 2; g >= 0; g--) {
      R[g].forEach((b) => {
        const kids = b.u ? b.u.kids : [];
        if (kids.length) b.c = kids.reduce((a, id) => a + px(id), 0) / kids.length;
      });
      ecarte(R[g]);
    }
  }
  let x0 = Infinity, x1 = -Infinity;
  fam.pers.forEach((p) => { x0 = Math.min(x0, px(p.id) - 0.5); x1 = Math.max(x1, px(p.id) + 0.5); });
  const larg = x1 - x0, slot = Math.min(150, (droite - gauche) / larg), cx = (gauche + droite) / 2 - ((x0 + x1) / 2) * slot;
  const dy = nG > 1 ? Math.min(150, (bas - haut) / (nG - 1)) : 0;
  const S = Math.max(36, Math.min(56, slot * 0.46));
  const pos = {};
  fam.pers.forEach((p) => { pos[p.id] = { x: cx + px(p.id) * slot, y: haut + p.g * dy }; });
  const unions = U.map((u) => ({ ...u, xm: (pos[u.a].x + pos[u.b].x) / 2, y: pos[u.a].y }));
  return { pos, unions, S, dy, gens: nG, slot };
}

/* ---------- les échiquiers ---------- */
/** l'échiquier d'un gène autosomique : N//n × N//n ; `cols`, `rows` : les gamètes ['N', 'n'] ; rend les cases */
export function grilleAuto(cols, rows, dom, rec) {
  const cells = [];
  rows.forEach((r, ri) => cols.forEach((c, ci) => {
    const geno = c === dom && r === dom ? `${dom}//${dom}` : c === rec && r === rec ? `${rec}//${rec}` : `${dom}//${rec}`;
    const ill = c === rec && r === rec;
    cells.push({ ri, ci, geno, phe: `[${ill ? rec : dom}]`, ill, hetero: geno === `${dom}//${rec}` });
  }));
  return cells;
}
/** gamètes d'un génotype autosomique « N//n » : ['N', 'n'] ou ['n'] pour n//n, à égalité */
export const gametesAuto = (geno) => geno.split("//");

/**
 * L'échiquier d'un gène de l'X : `mere` ['H','h'] (les deux X), `pere` ['H','Y'] (un X et le Y). Chaque case : le
 * génotype (l'allèle dominant d'abord), le phénotype, le sexe, la conductrice (une femme saine qui porte h).
 * `dom` : l'allèle normal (dominant), `rec` : l'allèle de la maladie.
 */
export function grilleX(mere, pere, dom, rec) {
  const cells = [];
  mere.forEach((m, ri) => pere.forEach((f, ci) => {
    if (f === "Y") { cells.push({ ri, ci, sx: "M", a: [m], y: true, geno: xs(m, "Y"), genoH: xh(m, "Y"), phe: `[${m}]`, ill: m === rec, cond: false }); return; }
    const a = [m, f].sort((x, y) => (x === dom ? (y === dom ? 0 : -1) : y === dom ? 1 : 0));
    const ill = a[0] === rec;
    cells.push({ ri, ci, sx: "F", a, y: false, geno: xs(...a), genoH: xh(...a), phe: `[${ill ? rec : dom}]`, ill, cond: a[0] !== a[1] });
  }));
  return cells;
}

/* ---------- les caryotypes et les formules ---------- */
/** l'écriture diploïde d'un total : « 2n » n'est écrit que pour un nombre normal, « 2n + 1 » ou « 2n − 1 » sinon */
export const diploide = (total) => { const d = total - ESPECES.homme46.n2; return `2n${d ? ` ${d > 0 ? "+" : "−"} ${Math.abs(d)}` : ""} = ${total}`; };
/** { auto, total, formule } pour un caryotype humain : sx « XY », « XXY », « X »… ; t21 : un 21 de plus */
export function caryo(sx, t21 = false) {
  const auto = ESPECES.homme46.auto * 2 + (t21 ? 1 : 0), total = auto + sx.length;
  // le compte seul : « 2n = N » pour un nombre normal, « N chromosomes » pour une anomalie du nombre
  return { auto, total, sx, formule: `${diploide(total)} = ${auto}A + ${sx}`, cnt: total !== ESPECES.homme46.n2 ? `${total} chromosomes` : diploide(total) };
}
export const CARYO = {
  normal: caryo("XY"), fille: caryo("XX"), klinefelter: caryo("XXY"), turner: caryo("X"),
  t21: caryo("XY", true),
};
// la liste des sujets de caryotype tirés par les exercices, avec le sexe de la personne et son nom
export const SYNDROMES = [
  { cle: "normal-h", sx: "XY", t21: false, nom: null, sexe: "homme" },
  { cle: "normal-f", sx: "XX", t21: false, nom: null, sexe: "femme" },
  { cle: "t21-h", sx: "XY", t21: true, nom: "trisomie 21", sexe: "homme" },
  { cle: "t21-f", sx: "XX", t21: true, nom: "trisomie 21", sexe: "femme" },
  { cle: "turner", sx: "X", t21: false, nom: "syndrome de Turner", sexe: "femme" },
  { cle: "klinefelter", sx: "XXY", t21: false, nom: "syndrome de Klinefelter", sexe: "homme" },
];
export const sexeDe = (sx) => (sx.includes("Y") ? "homme" : "femme");

/* ---------- la non-disjonction ---------- */
/**
 * Les quatre gamètes (de gauche à droite) d'une méiose où une paire se comporte mal : le nombre d'exemplaires
 * de la paire que chacun reçoit. `nd` 0 : normale ; 1 : à l'anaphase I, les deux homologues partent au même
 * pôle ; 2 : anaphase I normale, puis à l'anaphase II les deux chromatides sœurs partent ensemble, dans la
 * cellule de gauche seulement.
 */
export const gametesNd = (nd) => (nd === 1 ? [2, 2, 0, 0] : nd === 2 ? [2, 0, 1, 1] : [1, 1, 1, 1]);
export const etiqN = (c) => (c === 2 ? "n\u00A0+\u00A01" : c === 0 ? "n\u00A0−\u00A01" : "n");
export const exemplaires = (c) => (c === 0 ? "aucun exemplaire" : c === 1 ? "1 exemplaire" : `${c} exemplaires`);
/** l'étiquette d'un gamète de la paire gonosomique de la mère : « 22A + XX », « 22A + X », « 22A » */
export const etiqGamete = (c) => `${ESPECES.homme46.auto}A${c ? " + " + "X".repeat(c) : ""}`;
/** l'œuf d'un gamète de la mère (c exemplaires de X) et d'un gamète du père (« X » ou « Y ») */
export function oeufX(c, pere) {
  const sx = "X".repeat(c) + pere, A = ESPECES.homme46.auto * 2;
  const t = A + sx.length, d = diploide(t);
  // formule : texte brut ; formuleH : pour une option (HTML) ; formuleS : pour une scène (2*n* : italique)
  return { A, sx, total: t, formule: `${d} = ${A}A + ${sx}`, formuleH: `${d.replace("2n", "2<i>n</i>")} = ${A}A + ${sx}`, formuleS: `${d.replace("2n", "2*n*")} = ${A}A + ${sx}` };
}
/** l'œuf quand c'est la paire 21 : le gamète porte c exemplaires, le partenaire en porte un */
export const oeuf21 = (c) => ({ n21: c + 1, total: ESPECES.homme46.n2 + (c - 1) });

/* ---------- le bilan et les renvois ---------- */
// la fraction du frère sain, lue sur l'échiquier N//n × N//n (cases saines, dont les hétérozygotes)
const FRERE_SAIN = (() => { const s = grilleAuto(["N", "n"], ["N", "n"], "N", "n").filter((c) => !c.ill); return fLab(s.filter((c) => c.hetero).length, s.length); })();
export const PIEGES_FIN = [
  ["Un couple et son enfant tranchent : un test par question.", "Dominance d’abord, chromosome ensuite : deux questions."],
  ["Allèle récessif : une fille malade d’un père sain, donc pas sur X.", "Des femmes malades : pas sur Y ; alors seulement, l’autosome."],
  [`Récessif, parents sains : ${FRERE_SAIN} de chances d’être porteur.`, "Frère ou sœur sains d’un malade ; un nouvel enfant garde son risque."],
  ["Une non-disjonction fait des gamètes n + 1 et n − 1.", "Une erreur de division I ou de division II : on compte les gamètes."],
  ["Un caryotype compte les chromosomes, pas les allèles.", "Une substitution dans un gène ne se voit pas au microscope."],
];

/* ---------- les arbres des exercices : construits par le code, gardés seulement si un seul mode reste possible ---------- */
const ROM = ["I", "II", "III", "IV"];
export const LETTRES = [["B", "b"], ["M", "m"], ["N", "n"], ["A", "a"]];
/**
 * Construit un arbre de trois générations pour le mode `mode` ('AR', 'AD', 'XR') et le vérifie : l'énumération
 * des génotypes doit ne laisser que ce mode (Y et X dominant ne sont jamais tirés : aucun arbre ne les isole
 * seul, l'énumération le montre). Rend { fam, mode, ev } où `ev` donne les individus décisifs.
 * `h` : le hasard d'un tirage (pick, melange, r).
 */
export function arbreExo(h, mode) {
  // des « emplacements » nommés, renumérotés à la fin selon leur rang dans la génération
  const pers = [], unions = [];
  const nv = (cle, sexe, ill, g, par) => { const p = { cle, sx: sexe, ill, g, par, id: null, nom: null }; pers.push(p); return p; };
  const opp = (s) => (s === "M" ? "F" : "M");
  let rows, info = {}, ev = {};
  const f0 = nv("f0", "M", mode === "AD" ? 1 : 0, 0, null), m0 = nv("m0", "F", 0, 0, null);
  unions.push([f0, m0]);
  let kids, k0;
  if (mode === "AR") kids = h.melange([{ sx: "F", ill: 1 }, { sx: h.pick(["M", "F"]), ill: 0 }, { sx: h.pick(["M", "F"]), ill: 0 }]);
  else if (mode === "AD") kids = h.melange([{ sx: "M", ill: 1 }, { sx: "F", ill: 0 }, { sx: "F", ill: 1 }]);
  else kids = h.melange([{ sx: "M", ill: 1 }, { sx: "M", ill: 0 }, { sx: "F", ill: 0 }]);
  const C = kids.map((k, i) => nv("c" + i, k.sx, k.ill, 1, [f0, m0]));
  // un enfant se met en couple ; ses enfants forment la troisième génération
  const choix = mode === "AD" ? C.find((c) => c.sx === "F" && c.ill) : C.find((c) => c.sx === "F" && !c.ill) || C.find((c) => !c.ill);
  const sp = nv("sp", opp(choix.sx), 0, 1, null);
  unions.push([choix, sp]);
  let pe = [];
  if (mode === "AD") pe = h.melange([1, 0]);
  else if (mode === "XR" && choix.sx === "F" && h.r() < 0.5) pe = [1, 0];
  else pe = [0, 0];
  const gk = pe.map((ill, i) => nv("g" + i, i === 0 ? "M" : "F", ill, 2, choix.sx === "M" ? [choix, sp] : [sp, choix]));
  // les rangs : le conjoint à côté de l'enfant qui l'épouse
  const r1 = []; C.forEach((c) => { if (c === choix) { r1.push(c, sp); } else r1.push(c); });
  rows = [[f0, m0], r1, gk];
  rows.forEach((r, gi) => r.forEach((p, i) => { p.id = ROM[gi] + (i + 1); }));
  const ids = (p) => p.id;
  const pere = (p) => p.par && (p.par[0].sx === "M" ? p.par[0] : p.par[1]), mere = (p) => p.par && (p.par[0].sx === "F" ? p.par[0] : p.par[1]);
  if (mode === "AD") { info = { hom: [m0.id] }; }
  if (mode === "XR") { info = { sans: [f0.id] }; }
  const fam = {
    pers: pers.map((p) => ({ id: p.id, sx: p.sx, ill: p.ill, g: p.g, par: p.par ? [p.par.find((q) => q.sx === "M").id, p.par.find((q) => q.sx === "F").id] : null, nom: null })),
    unions: unions.map((u) => { const m = u.find((q) => q.sx === "M"), f = u.find((q) => q.sx === "F"); return [m.id, f.id]; }),
    rows: rows.map((r) => r.map(ids)), q: {}, info,
  };
  fam.par = Object.fromEntries(fam.pers.map((p) => [p.id, p]));
  // les individus décisifs
  const malades = C.filter((c) => c.ill);
  if (mode === "AR") { const s = malades[0]; ev = { enfant: s.id, parents: [f0.id, m0.id], fille: s.id, pere: f0.id, mere: m0.id }; }
  if (mode === "AD") {
    const sFils = C.find((c) => c.sx === "M" && c.ill), fSaine = C.find((c) => c.sx === "F" && !c.ill);
    ev = { homo: m0.id, enfant: sFils.id, pere: f0.id, filleSaine: fSaine.id, filsMalade: sFils.id, mere: m0.id, malades: compte(fam) };
  }
  if (mode === "XR") { const s = malades[0]; ev = { enfant: s.id, parents: [f0.id, m0.id], pere: f0.id, mere: m0.id, fils: s.id }; }
  const modes = modesPossibles(fam);
  if (modes.length !== 1 || modes[0] !== mode) throw new Error(`arbreExo : ${mode} non isolé (${modes.join(",")})`);
  return { fam, mode, ev };
}

/** l'arbre en SVG (jetons de couleur), pour la figure d'un exercice ; `hl` : individus encadrés */
export function svgArbre(fam, hl = []) {
  const n = fam.rows.length, D = disposer(fam, { gauche: 90, droite: 960, haut: 70, bas: 70 + (n - 1) * 130 });
  const yb = (y) => y + Math.min(D.S / 2 + 48, D.dy - D.S / 2 - 12);
  const f1 = (v) => v.toFixed(1), h = D.S / 2, encre = "var(--color-text-primary)", fond = "var(--color-surface-base)", gris = "var(--color-text-secondary)", acc = "var(--color-signal)";
  let g = "";
  fam.rows.forEach((r, gi) => { g += `<text x="20" y="${f1(D.pos[r[0]].y + 8)}" font-size="28" font-weight="700" fill="${gris}">${ROM[gi]}</text>`; });
  D.unions.forEach((u) => {
    const a = D.pos[u.a], b = D.pos[u.b], xa = Math.min(a.x, b.x) + h, xb = Math.max(a.x, b.x) - h;
    g += `<line x1="${f1(xa)}" y1="${f1(a.y)}" x2="${f1(xb)}" y2="${f1(a.y)}" stroke="${encre}" stroke-width="2.5"/>`;
    if (u.kids.length) g += `<line x1="${f1(u.xm)}" y1="${f1(a.y)}" x2="${f1(u.xm)}" y2="${f1(yb(a.y))}" stroke="${encre}" stroke-width="2.5"/>`;
    u.kids.forEach((id) => { const k = D.pos[id]; g += `<path d="M${f1(u.xm)} ${f1(yb(a.y))}H${f1(k.x)}V${f1(k.y - h)}" fill="none" stroke="${encre}" stroke-width="2.5" stroke-linejoin="round"/>`; });
  });
  fam.pers.forEach((p) => {
    const { x, y } = D.pos[p.id], fill = p.ill ? encre : fond;
    g += p.sx === "M" ? `<rect x="${f1(x - h)}" y="${f1(y - h)}" width="${f1(D.S)}" height="${f1(D.S)}" fill="${fill}" stroke="${encre}" stroke-width="3"/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(h)}" fill="${fill}" stroke="${encre}" stroke-width="3"/>`;
    g += `<text x="${f1(x)}" y="${f1(y + h + 30)}" text-anchor="middle" font-size="28" fill="${encre}">${lab(p.id)}</text>`;
    if (hl.includes(p.id)) g += `<rect x="${f1(x - h - 8)}" y="${f1(y - h - 8)}" width="${f1(D.S + 16)}" height="${f1(D.S + 54)}" rx="10" fill="none" stroke="${acc}" stroke-width="4"/>`;
  });
  const H = 70 + (n - 1) * 130 + 80;
  return `<svg viewBox="0 0 1000 ${H}" role="img" aria-label="Un arbre généalogique sur ${n} générations : carré, un homme ; cercle, une femme ; symbole plein, une personne malade">${g}</svg>`;
}

/* ---------- les fractions d'un croisement (exercices) ---------- */
export const frac = (a, b) => ({ a, b, v: a / b, l: fLab(a, b) });
/** les cases d'un croisement chez l'Homme, pour un gène autosomique ou de l'X (`type` : 'A' ou 'X') */
export function croisement(type, mere, pere, dom, rec) {
  const cells = type === "A" ? grilleAuto(gametesAuto(mere), gametesAuto(pere), dom, rec).map((c) => ({ ...c, sx: null })) : grilleX(mere, pere, dom, rec);
  return cells;
}

/* ---------- les outils de scène (liés au noyau) ---------- */
export function outilsGh(ctx) {
  const { E } = ctx;
  const ty = (s) => ctx.ty(s).replace(/ %/g, NB + "%");
  // texte SVG à mini-balisage : *x* italique, ^{…} exposant, _{…} indice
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
    // au téléphone le noyau relève le texte parent à 11 px réels mais pas ses tspans : un exposant en taille fixe tombe à 4 px.
    // On le dessine alors en em (0,82 du parent), avec des décalages en em du tspan lui-même.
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
  /** fx(parent, x, y, texte, classes, ancre, taille?) : `taille` impose la taille (attribut font-size) */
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
