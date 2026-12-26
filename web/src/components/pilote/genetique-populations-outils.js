/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Génétique des populations : l'équilibre de Hardy-Weinberg » : les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne aux scènes, au script et aux exercices : les populations d'étude
 * (les escargots, l'énigme, le rappel, la population de `une-generation`, les trois populations de
 * `equilibre-def`), les calculs (fréquences alléliques sur 2N, effectifs théoriques, génération suivante),
 * les deux exercices du bac (SVT 2026 N, II-2 ; SM-A 2026 N, II-3), les tableaux que montre la scène
 * `effectifs`, les échiquiers de la scène `rencontre`. Aucune valeur affichée n'est écrite ailleurs.
 *
 * SOURCES.
 *  1. Populations d'étude : INVENTÉES et dites telles à l'écran (plan §9.2). Les nombres sont choisis pour
 *     que chaque leurre donne une valeur fausse et distincte de la bonne.
 *  2. SVT 2026 N, exercice II-2, Donnée 5 et question 7 : docs/sujets/svt/genetique-populations.md (premier
 *     lecteur, 2026-12-11) ; corrigé RB 32F : q = 0,00707 ; p = 0,99293 ; 2pq = 0,01404 ; consigne « cinq
 *     chiffres après la virgule ».
 *  3. SM-A 2026 N, exercice II-3, question 3 : même fichier ; corrigé RA 36F : p = 0,81 ; q = 0,19 ;
 *     effectifs théoriques 3 280 / 1 539 / 181 (le corrigé n'énonce aucune règle d'arrondi : 0,6561 × 5 000 =
 *     3 280,5 devient 3 280 et 0,0361 × 5 000 = 180,5 devient 181).
 *  4. Histoire (Yule 1902, Punnett, Hardy et Weinberg 1908) : plan §9.1, Wikipédia (« Hardy–Weinberg
 *     principle », « Udny Yule »), lue le 2026-12-11.
 *  5. À VÉRIFIER, jamais affiché comme exigence : la notation des fréquences (f(B//b), p², 2pq) et des
 *     effectifs (« effectifs théoriques ») dans les corrigés ; la définition attendue d'une population et d'un
 *     pool génique ; le nombre et l'ordre des conditions de l'équilibre.
 * Capacités du cadre 2025 : svt-svt 4.1.1 à 4.1.3 ; svt-sma 2.2.1 à 2.2.3.
 */
import { fr, NB } from "./meiose-outils.js";
export { fr, NB };

/* ---------- les nombres à la française ---------- */
/** le nombre de décimales d'un nombre de la leçon : au plus 6, sans zéro final (0,7 ; 0,49 ; 0,0198) */
const nd = (x) => { for (let k = 0; k <= 6; k++) if (Math.abs(x - Number(x.toFixed(k))) < 1e-9 * Math.max(1, Math.abs(x))) return k; return 6; };
export const fl = (x) => fr(x, nd(x));
export const ent = (x) => fr(x, 0);
/** arr(x, k) : l'arrondi du corrigé, une seule fois, à k chiffres après la virgule */
export const arr = (x, k) => Math.round(x * 10 ** k) / 10 ** k;
/** la précision demandée par un énoncé, zéros compris : « 0,00707 » */
export const frk = (x, k) => fr(arr(x, k), k);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
/** « 99 sur 100 » : la fraction réduite d'un compte */
export const surN = (a, b) => { const g = pgcd(a, b); return `${ent(a / g)} sur ${ent(b / g)}`; };
/** « ½ », « ¼ », « ¾ » ; sinon a/b réduit */
export function fLab(n, d) {
  const g = pgcd(n, d); n /= g; d /= g;
  if (d === 1) return String(n);
  const T = { "1/2": "½", "1/4": "¼", "3/4": "¾" };
  return T[`${n}/${d}`] || `${n}/${d}`;
}

/* ---------- une population à deux allèles : les calculs ---------- */
/**
 * n = [effectif B//B, effectif B//b, effectif b//b]. Les fréquences alléliques se comptent sur 2N ; les
 * effectifs théoriques se calculent en entiers (N p² = a² / 4N, 2pq N = a b / 2N, N q² = b² / 4N, avec a et b les
 * nombres d'exemplaires de B et de b) : aucun flottant n'intervient avant l'arrondi. Un effectif théorique
 * s'arrondit à l'unité au plus proche ; si la somme diffère de N, l'écart va à la classe la plus nombreuse
 * (cette règle redonne 3 280 / 1 539 / 181 ; elle n'est pas lue sur le corrigé : plan, décision 7).
 */
export function pop(n) {
  const N = n[0] + n[1] + n[2], D = 2 * N, a = 2 * n[0] + n[1], b = n[1] + 2 * n[2];
  const brut = [(a * a) / (4 * N), (a * b) / (2 * N), (b * b) / (4 * N)];
  const th = brut.map((x) => Math.round(x));
  const ecart = N - th.reduce((s, x) => s + x, 0);
  if (ecart) th[th.indexOf(Math.max(...th))] += ecart;
  return { N, D, n, a, b, p: a / D, q: b / D, f: n.map((x) => x / N), brut, th, exB: [2 * n[0], n[1], 0], exb: [0, n[1], 2 * n[2]] };
}
/** la génération suivante, unions au hasard : les fréquences génotypiques [BB, Bb, bb] de p et q */
export function suivante(f) {
  const p = f[0] + f[1] / 2, q = 1 - p;
  return [p * p, 2 * p * q, q * q];
}
/** les fréquences génotypiques des générations 0 à g */
export function generations(f0, g) {
  const L = [f0];
  for (let i = 1; i <= g; i++) L.push(suivante(L[i - 1]));
  return L;
}

/* ---------- les populations ---------- */
export const ESC = pop([580, 240, 180]);          // les escargots d'étude : p = 0,7 ; q = 0,3
export const RAP = pop([36, 48, 16]);             // le rappel : p = 0,6
export const GEN = ["B//B", "B//b", "b//b"];

// la population de `une-generation` : 80 % de B//B, 20 % de b//b, aucun B//b
export const UNE = (() => {
  const f0 = [0.8, 0, 0.2], L = generations(f0, 10), nGen = 10;
  return { f0, L, nGen, serieQ: L.map((f) => f[2]), serieP: L.map((f) => f[0] + f[1] / 2 ), p: f0[0] + f0[1] / 2, q: 1 - (f0[0] + f0[1] / 2) };
})();

// les trois populations de `equilibre-def` : fréquences de B//B, B//b, b//b
export const EQ = [["A", [0.81, 0.18, 0.01]], ["B", [0.4, 0.2, 0.4]], ["C", [0.33, 0.34, 0.33]]].map(([nom, f]) => {
  const p = f[0] + f[1] / 2;
  return { nom, f, p, p2: p * p, equilibre: Math.abs(f[0] - p * p) < 1e-9 && Math.abs(f[1] - 2 * p * (1 - p)) < 1e-9 };
});

// l'énigme : une maladie récessive, 1 naissance sur 10 000 (population d'étude, inventée)
export const ENIG = (() => {
  const N = 10000, f = 1 / N, q = Math.sqrt(f), p = 1 - q, dpq = 2 * p * q;
  const malades = Math.round(N * f), porteurs = Math.round(N * dpq);
  return { N, f, q, p, dpq, malades, porteurs, parMalade: Math.round(dpq / f), exaMalade: 2 * malades, exaPorteurs: porteurs, exa: 2 * malades + porteurs };
})();

// SVT 2026 N, II-2 (épidermolyse bulleuse) : 1 personne sur 20 000, population équilibrée, cinq chiffres
export const SV26 = (() => {
  const k = 5, n = 20000, f = 1 / n, qE = Math.sqrt(f);
  const q = arr(qE, k), p = arr(1 - q, k), dpq = arr(2 * p * q, k);
  return { n, f, k, q, p, dpq, dpqEntier: arr(2 * (1 - qE) * qE, k),
    // les leurres : 1 − q² ; quatre chiffres ; pq ; 2q
    p1q2: arr(1 - f, k), p4: arr(p, 4), pq: arr(p * q, k), q2: arr(2 * q, k), qDemi: arr(f / 2, k) };
})();

// SM-A 2026 N, II-3 (drépanocytose, 5 000 enfants) : 3 200 HbA//HbA, 1 700 HbA//HbS, 100 HbS//HbS
export const SM26 = (() => {
  const P = pop([3200, 1700, 100]);
  return { ...P, obs: P.n, pIndividus: P.f[0], pHeteroEntier: (P.n[0] + P.n[1]) / P.N, qN: Math.round(P.q * P.N) };
})();

/* ---------- les tableaux de la scène `effectifs` ---------- */
const L3 = GEN;
// une colonne : [les deux lignes de l'en-tête] ; une ligne : { l: libellé (mini-balisage), <colonne>: texte }
export const TAB = {
  vide: { cols: {}, rows: [] },
  // l'énigme : deux lignes, puis la troisième au dévoilement
  enig: {
    cols: { n: ["sur " + ent(ENIG.N), "naissances"] },
    rows: [{ l: "malades a//a", n: ent(ENIG.malades) }, { l: "sains", n: ent(ENIG.N - ENIG.malades) }, { l: "A//A ou A//a ?", n: "on ne les distingue pas" }],
  },
  // les escargots d'étude
  esc: {
    cols: { eff: ["effectif"], freq: ["fréquence"], exB: ["exemplaires", "de B"], exb: ["exemplaires", "de b"], obs: ["observé"], theo: ["théorique"] },
    rows: [...L3.map((g, i) => ({ l: g, eff: ent(ESC.n[i]), freq: fl(ESC.f[i]), exB: ent(ESC.exB[i]), exb: ent(ESC.exb[i]), obs: ent(ESC.n[i]), theo: ent(ESC.th[i]) })),
      { l: "total", eff: ent(ESC.N), freq: "1", exB: ent(ESC.a), exb: ent(ESC.b), obs: ent(ESC.N), theo: ent(ESC.th.reduce((s, x) => s + x, 0)) }],
  },
  // le rappel
  rap: {
    cols: { eff: ["effectif"] },
    rows: [...L3.map((g, i) => ({ l: g, eff: ent(RAP.n[i]) })), { l: "total", eff: ent(RAP.N) }],
  },
  // les trois populations de `equilibre-def`
  eq: {
    cols: Object.fromEntries(EQ.map((e) => [e.nom, ["population", e.nom]])),
    rows: [...L3.map((g, i) => ({ l: `f(${g})`, ...Object.fromEntries(EQ.map((e) => [e.nom, fr(e.f[i], 2)])) })),
      { l: "*p*", ...Object.fromEntries(EQ.map((e) => [e.nom, fl(e.p)])) },
      { l: "*p*^{2} attendu", ...Object.fromEntries(EQ.map((e) => [e.nom, fl(e.p2)])) }],
  },
  // de l'énigme aux porteurs (q, p, 2pq, porteurs par malade)
  mal: {
    cols: { v: ["valeur"] },
    rows: [{ l: "f(a//a)", v: fl(ENIG.f) }, { l: "*q*", v: fl(ENIG.q) }, { l: "*p*", v: fl(ENIG.p) }, { l: "f(A//a) = 2*pq*", v: fl(ENIG.dpq) }, { l: "porteurs par malade", v: ent(ENIG.parMalade) }],
  },
  // 10 000 naissances : où sont les allèles a
  nais: {
    cols: { n: ["naissances"], exa: ["exemplaires", "de a"] },
    rows: [{ l: "malades a//a", n: ent(ENIG.malades), exa: ent(ENIG.exaMalade) }, { l: "porteurs A//a", n: ent(ENIG.porteurs), exa: ent(ENIG.exaPorteurs) }, { l: "tous les a", n: "", exa: ent(ENIG.exa) }],
  },
  // SVT 2026 N, II-2 : le calcul de la copie
  sv26: {
    cols: { v: ["valeur"] },
    rows: [{ l: "malades (m//m)", v: `1 sur ${ent(SV26.n)}` }, { l: "f(m//m) = *q*^{2}", v: frk(SV26.f, SV26.k) }, { l: "*q*", v: frk(SV26.q, SV26.k) }, { l: "*p*", v: frk(SV26.p, SV26.k) }, { l: "f(M//m) = 2*pq*", v: frk(SV26.dpq, SV26.k) }],
  },
  // SM-A 2026 N, II-3 : observés, théoriques
  sm26: {
    cols: { obs: ["observé"], theo: ["théorique"] },
    rows: [...["HbA//HbA", "HbA//HbS", "HbS//HbS"].map((g, i) => ({ l: g, obs: ent(SM26.n[i]), theo: ent(SM26.th[i]) })), { l: "total", obs: ent(SM26.N), theo: ent(SM26.th.reduce((s, x) => s + x, 0)) }],
    foot: `*p* = ${fl(SM26.p)}  ·  *q* = ${fl(SM26.q)}`,
  },
  // SM-A 2023 N, exercice 4, document 4 (léopards) : observés ; théoriques, arrondis du corrigé officiel (f prises à 3 chiffres)
  leo23: {
    cols: { obs: ["observé"], theo: ["théorique"] },
    rows: [{ l: "C//C", obs: "112", theo: "≈ 120" }, { l: "C//f", obs: "98", theo: "≈ 83" }, { l: "f//f", obs: "7", theo: "≈ 14" }, { l: "total", obs: "217", theo: "217" }],
  },
};

/* ---------- les échiquiers de la scène `rencontre` ---------- */
const L2 = ["B", "b"];
const cellule = (ri, ci, w, wl) => ({ ri, ci, geno: ri === ci ? `${L2[ri]}//${L2[ri]}` : `${L2[0]}//${L2[1]}`, k: ri === ci ? (ri === 0 ? 0 : 2) : 1, w, wl });
export const ECH = (() => {
  const P = [ESC.p, ESC.q];
  const mendel = { entetes: [fLab(1, 2), fLab(1, 2)], cells: [[0, 0], [0, 1], [1, 0], [1, 1]].map(([r, c]) => cellule(r, c, 0.25, fLab(1, 4))) };
  const pop_ = { entetes: P.map(fl), cells: [[0, 0], [0, 1], [1, 0], [1, 1]].map(([r, c]) => cellule(r, c, P[r] * P[c], fl(P[r] * P[c]))) };
  // la barre de la génération 1 : p², 2pq, q² (somme des cases) ; ses en-têtes, quand on les dévoile : p' = f(B//B) + ½ f(B//b)
  const barre = [0, 1, 2].map((k) => pop_.cells.filter((c) => c.k === k).reduce((s, c) => s + c.w, 0));
  const pPrime = barre[0] + barre[1] / 2;
  const gen1 = { entetes: [fl(pPrime), fl(1 - pPrime)], cells: pop_.cells.map((c) => ({ ...c })), barre, pPrime };
  const iBB = pop_.cells.findIndex((c) => c.geno === "b//b"), iHet = pop_.cells.map((c, i) => (c.k === 1 ? i : -1)).filter((i) => i >= 0), iHomo = pop_.cells.findIndex((c) => c.geno === "B//B");
  return { mendel, pop: pop_, gen1, iBB, iHet, iHomo, hdQ: ["?", "?"], lettres: L2 };
})();
/** les fréquences de [B] et [b] sur la barre de la génération 1 : B est dominant */
export const PHENO = { B: ECH.gen1.barre[0] + ECH.gen1.barre[1], b: ECH.gen1.barre[2] };

/* ---------- la fin ---------- */
export const FIN = [
  ["Un allèle se compte sur 2N.", "Un génotype : N individus ; un allèle : 2N exemplaires."],
  ["L’échiquier de la population : p et q.", "q², 2pq, p² prennent la place de ¼, ½, ¼."],
  ["Une génération suffit : p ne bouge pas.", "Les génotypes se figent dès la génération 1."],
  ["Tester : observés contre théoriques.", "p, puis N p², 2pq N, N q², classe par classe."],
  [`${ent(ENIG.parMalade)} porteurs pour un malade.`, "q = √f(a//a), l’équilibre étant écrit."],
];
export const PIEGES_FIN = FIN;

/* ---------- le texte de scène à mini-balisage (*x* italique, ^{2} exposant, _{0} indice) ---------- */
export function outilsGp(ctx) {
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
