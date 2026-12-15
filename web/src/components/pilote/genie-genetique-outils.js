/* eslint-disable */
// @ts-nocheck
/**
 * Les données et les calculs de la leçon « Le génie génétique » (SVT, 2ᵉ Bac, filière SVT).
 * Plan d'auteur : docs/refonte/specs/genie-genetique.md (§3 : séquences et fonctions de la figure-clé).
 *
 * RÈGLE — aucune lettre de séquence n'est tapée dans un texte ni dans une scène : tout sort d'ici.
 * Les séquences de cette page sont des DONNÉES de la leçon (un fragment construit pour la figure, les
 * sites de reconnaissance des enzymes) ; ce qu'on en dit (bouts collants, paires fausses, nombre de
 * morceaux) est calculé.
 *
 * FAITS ET SOURCES — [V] vérifié (voir le plan, §9), [C] construit pour la leçon, dit tel à l'écran.
 *  1. [V] EcoRI : site 5′-GAATTC-3′, coupure G↓AATTC, bouts collants AATT (5′ sortants).
 *     BamHI : site 5′-GGATCC-3′, coupe « just after the 5'-guanine on each strand » : bout GATC (calculé).
 *  2. [V] Insulines : bovine 3 acides aminés de différence avec l'humaine, porcine 1.
 *  3. [C] Le tableau de la protéine Bt (insecte A, insecte B, mammifère), le document des trois lots
 *     (exemple 2 du bac), la carte du fragment (exemple 1) : exercices construits, sur la forme des sujets.
 *  4. [C] La part de bactéries qui portent le plasmide dans la scène « boîtes » : schéma, proportion non réelle.
 */

/* ---------- l'alphabet ---------- */
export const COMP = { A: "T", T: "A", G: "C", C: "G" };
export const compl = (s) => [...s].map((c) => COMP[c] || c).join("");
export const rev = (s) => [...s].reverse().join("");
export const revcomp = (s) => rev(compl(s));
export const toARN = (s) => String(s).replace(/T/g, "U");

/* ---------- les enzymes : le site, et la coupure (entre seq[cut - 1] et seq[cut], sur chaque brin lu de 5′ vers 3′) ---------- */
export const SITES = {
  EcoRI: { seq: "GAATTC", cut: 1 },
  BamHI: { seq: "GGATCC", cut: 1 },
};
export const ENZ = Object.keys(SITES);
/** Le bout collant d'une enzyme : les bases qui restent libres de chaque côté de la coupure, lues de 5′ vers 3′. */
export const bouts = (enz) => {
  const s = SITES[enz];
  return s.seq.slice(s.cut, s.seq.length - s.cut);
};
/**
 * Deux bouts mis face à face. `a` est le bout du morceau de gauche (porté par son brin du bas, lu de 5′ vers 3′),
 * `b` celui du morceau de droite (porté par son brin du haut, lu de 5′ vers 3′). On rend, de gauche à droite,
 * la base du bas, la base du haut, et `ok` : sont-elles complémentaires ?
 */
export const apparie = (a, b) => {
  const bas = rev(a);
  return [...bas].map((x, k) => ({ bas: x, haut: b[k], ok: COMP[x] === b[k] }));
};
/** « T en face de G, A en face de C » : les paires fausses, dites avec les lettres du calcul. */
export const decrit = (paires) => paires.filter((p) => !p.ok).map((p) => `${p.bas} en face de ${p.haut}`).join(", ");
/** Les bouts de deux enzymes se rejoignent-ils base à base ? */
export const compatibles = (e1, e2) => apparie(bouts(e1), bouts(e2)).every((p) => p.ok);

/* ---------- le fragment A : 16 bases, un seul site EcoRI, aucun site BamHI ---------- */
const FL5 = "ACTGC", FL3 = "GTAGC";
export const FRAG_A = FL5 + SITES.EcoRI.seq + FL3;
export const SITE_A = FRAG_A.indexOf(SITES.EcoRI.seq);                       // 5 : colonne du premier nucléotide du site
/** Le brin du bas, lu de 5′ vers 3′. */
export const bas = (frag) => revcomp(frag);
/** Six bases du brin du bas lues avec un décalage d'une position par rapport au site (leurre de `palindrome`). */
export const decale = (brin, i) => brin.slice(SITE_A + i, SITE_A + i + 6);
/** Le site lu sur le brin du bas de gauche à droite, c'est-à-dire de 3′ vers 5′ : le complémentaire du site. */
export const siteGaucheDroite = compl(SITES.EcoRI.seq);

/* ---------- le gène : une partie codante entre deux sites EcoRI, un site BamHI en son milieu ---------- */
const DOTS = "…";
const G_SEGS = [
  { s: "TC" }, { s: SITES.EcoRI.seq, site: "EcoRI" }, { s: DOTS, cod: 1 }, { s: SITES.BamHI.seq, site: "BamHI", cod: 1 },
  { s: DOTS, cod: 1 }, { s: SITES.EcoRI.seq, site: "EcoRI" }, { s: "GA" },
];
/** Les colonnes du gène : lettre du haut, lettre du bas (complémentaire), appartenance à la partie codante. */
export const GENE = (() => {
  const cols = [], sites = [];
  for (const g of G_SEGS) {
    if (g.site) sites.push({ enz: g.site, i: cols.length, cod: !!g.cod });
    for (const c of g.s) cols.push({ h: c, b: c === DOTS ? DOTS : COMP[c], cod: !!g.cod });
  }
  const cod = [cols.findIndex((c) => c.cod), cols.length - 1 - [...cols].reverse().findIndex((c) => c.cod)];
  return { cols, sites, cod };
})();
export const FRAGMENTS = {
  A: { cols: [...FRAG_A].map((c) => ({ h: c, b: COMP[c] })), sites: [{ enz: "EcoRI", i: SITE_A }] },
  G: GENE,
};
/** Les coupures d'une enzyme sur un fragment : les frontières de colonnes, sur le brin du haut et sur le brin du bas. */
export const coupures = (frag, enz) => {
  const F = FRAGMENTS[frag], S = SITES[enz], tb = [], bb = [];
  F.sites.filter((x) => x.enz === enz).forEach((x) => { tb.push(x.i + S.cut); bb.push(x.i + S.seq.length - S.cut); });
  return { tb, bb };
};
/** Combien de sites d'une enzyme sur un fragment ? */
export const nbSites = (frag, enz) => FRAGMENTS[frag].sites.filter((x) => x.enz === enz).length;
/** Les sites d'une enzyme tombent-ils dans la partie codante du gène ? */
export const siteDansCodante = (enz) => GENE.sites.some((x) => x.enz === enz && x.cod);
/** Les sites d'une enzyme encadrent-ils la partie codante, sans la couper ? */
export const encadre = (enz) => {
  const s = GENE.sites.filter((x) => x.enz === enz);
  return s.length >= 2 && s.every((x) => !x.cod) && s.some((x) => x.i < GENE.cod[0]) && s.some((x) => x.i > GENE.cod[1]);
};

/* ---------- la jonction de `autre-enzyme` : le bout droit du gène (e1) en face d'un bout de plasmide (e2) ---------- */
const FLJ_G = "CTA", FLJ_D = "TGC";
export const jonction = (e1, e2) => {
  const S1 = SITES[e1], S2 = SITES[e2], N = bouts(e1).length;
  const gauche = FLJ_G + S1.seq.slice(0, S1.cut);                           // le haut du morceau de gauche s'arrête ici
  const droite = S2.seq.slice(S2.cut) + FLJ_D;                              // le haut du morceau de droite commence ici
  const nL = gauche.length;
  const cols = [];
  // colonnes : le haut du morceau de gauche, puis (en dessous) le bas qui dépasse ; le haut du morceau de droite
  const hautG = gauche, basG = compl(FLJ_G + S1.seq.slice(0, S1.seq.length - S1.cut));   // le bas du gauche : N bases de plus
  const nb = basG.length;
  for (let i = 0; i < Math.max(nb, nL + droite.length - 0); i++) cols.push({ h: null, b: null, tp: 0, bp: 0 });
  for (let i = 0; i < hautG.length; i++) { cols[i].h = hautG[i]; cols[i].tp = 0; }
  for (let i = 0; i < nb; i++) { cols[i].b = basG[i]; cols[i].bp = 0; }
  for (let k = 0; k < droite.length; k++) { cols[nL + k].h = droite[k]; cols[nL + k].tp = 1; }
  // le bas du morceau de droite commence après les N bases libres du haut
  const basD = compl(droite.slice(N));
  for (let k = 0; k < basD.length; k++) { cols[nL + N + k].b = basD[k]; cols[nL + N + k].bp = 1; }
  const paires = apparie(bouts(e1), bouts(e2));
  return { cols, nL, N, paires, libres: [nL, nL + N - 1] };
};


/* ---------- la molécule recombinée de `appariement` : un bras de plasmide, le gène, l'autre bras ---------- */
export const recombine = (enz = "EcoRI") => {
  const S = SITES[enz], L = "CT", R = "GA";
  const haut = [
    ...[...L + S.seq.slice(0, S.cut)].map((c) => ({ c, r: "bras" })),
    ...[...S.seq.slice(S.cut)].map((c) => ({ c, r: "gene" })),
    { c: DOTS, r: "gene" },
    ...[...S.seq.slice(0, S.cut)].map((c) => ({ c, r: "gene" })),
    ...[...S.seq.slice(S.cut) + R].map((c) => ({ c, r: "bras" })),
  ];
  const i1 = L.length, i2 = i1 + S.seq.length + 1;              // débuts des deux sites reformés
  const tb = [i1 + S.cut, i2 + S.cut], bb = [i1 + S.seq.length - S.cut, i2 + S.seq.length - S.cut];
  const pieceDe = (bornes, j) => bornes.filter((b) => b <= j).length;
  const cols = haut.map((x, j) => ({ h: x.c, b: x.c === DOTS ? DOTS : COMP[x.c], tp: pieceDe(tb, j), bp: pieceDe(bb, j) }));
  return { cols, tb, bb, sites: [i1, i2] };
};

/* ---------- le plasmide : un anneau (angles en fractions de tour), un site par enzyme, un gène de résistance ---------- */
export const PLASMIDE = { sites: { EcoRI: 0.08, BamHI: 0.58 }, resistance: [0.66, 0.9] };
/** Le plasmide Ti de la galle : l'ADN-T, et dedans les gènes de la galle. */
export const PLASMIDE_TI = { adnT: [0.5, 0.92], galle: [0.58, 0.84], bordG: 0.5, bordD: 0.92 };
/** Combien de sites d'une enzyme sur le plasmide dessiné ? */
export const nbSitesPlasmide = (enz) => (PLASMIDE.sites[enz] != null ? 1 : 0);
export const nbMorceaux = (nSites) => (nSites === 0 ? 1 : nSites);          // un anneau coupé n fois, n >= 1 : n morceaux

/* ---------- les bactéries de la scène « boîtes » : une grille, et celles qui portent le plasmide ---------- */
export const BOITES = (() => {
  const cols = 8, rows = 5, n = cols * rows;
  let s = 20260312;
  const rnd = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  const idx = [...Array(n).keys()].sort(() => rnd() - 0.5);
  const pl = new Set(idx.slice(0, 11));
  return { cols, rows, n, pl };
})();

/* ---------- le tableau des insulines [V] ---------- */
export const INSULINES = [
  { cle: "boeuf", nom: "bœuf", diff: 3 },
  { cle: "porc", nom: "porc", diff: 1 },
  { cle: "bacterie", nom: "bactérie", diff: 0 },
];
const MOTS_NB = { 1: "un", 2: "deux", 3: "trois", 4: "quatre", 5: "cinq", 6: "six" };
export const nbMot = (n) => MOTS_NB[n] ?? String(n);
/* « d’un » / « de trois » : la préposition s’élide devant « un » */
export const deNb = (n) => (n === 1 ? "d’un" : `de ${nbMot(n)}`);
/* « aucun » pour zéro, sinon le nombre en toutes lettres */
export const nbOuAucun = (n) => (n === 0 ? "aucun" : nbMot(n));

/* ---------- le tableau de la protéine Bt [C] : construit d'après la règle « elle n'agit que si le récepteur est là » ---------- */
export const CRY = [
  { nom: "insecte A", detail: "ravageur du maïs", recepteur: true },
  { nom: "insecte B", detail: "non visé, petit", recepteur: false },
  { nom: "mammifère", detail: "", recepteur: false },
].map((r) => ({ ...r, effet: r.recepteur ? "mort" : "aucun" }));

/* ---------- le document 2 du bac [C] : trois lots, avec et sans antibiotique ---------- */
export const LOTS = [
  { n: 1, plasmide: "plasmide recombiné", resiste: true, gene: true },
  { n: 2, plasmide: "plasmide non coupé", resiste: true, gene: false },
  { n: 3, plasmide: "aucun plasmide", resiste: false, gene: false },
].map((l) => ({ ...l, sans: true, avec: l.resiste, proteine: l.gene }));
export const poussent = (lots, avec) => lots.filter((l) => (avec ? l.avec : l.sans)).map((l) => l.n);

/* ---------- le document 1 du bac [C] : la carte d'un fragment et d'un plasmide (positions en paires de bases) ---------- */
export const CARTE = {
  fragment: { long: 1200, codante: [400, 800], sites: { EcoRI: [250, 950], BamHI: [600] } },
  plasmide: { long: 3000, resistance: [1800, 2400], sites: { EcoRI: [500], BamHI: [1200] } },
};
/** Les enzymes dont les sites encadrent la partie codante sans la couper. */
export const enzymesQuiEncadrent = (c = CARTE) => Object.keys(c.fragment.sites).filter((e) => {
  const p = c.fragment.sites[e], [a, b] = c.fragment.codante;
  return p.length >= 2 && p.every((x) => x < a || x > b) && p.some((x) => x < a) && p.some((x) => x > b);
});
/** Les enzymes qui coupent à l'intérieur de la partie codante. */
export const enzymesQuiCoupent = (c = CARTE) => Object.keys(c.fragment.sites).filter((e) => c.fragment.sites[e].some((x) => x >= c.fragment.codante[0] && x <= c.fragment.codante[1]));

/* ---------- les six étapes du schéma ---------- */
export const ETAPES = [
  "isoler le gène",
  "ouvrir le plasmide",
  "relier gène et plasmide",
  "faire entrer le plasmide",
  "trier sur antibiotique",
  "fabriquer la protéine",
];
export const ETAPES_LONGUES = [
  "isoler la partie codante du gène, avec une enzyme de restriction",
  "ouvrir le plasmide avec la même enzyme",
  "relier gène et plasmide avec une ligase : l’ADN recombiné",
  "faire entrer le plasmide dans la bactérie : la transformation",
  "trier sur antibiotique : seules les bactéries à plasmide poussent",
  "la bactérie lit le gène et fabrique la protéine",
];
/** Une suite d'étapes dans un ordre donné (les indices d'ETAPES), pour une option. */
export const suite = (ordre) => ordre.map((i) => ETAPES[i]).join(" → ");

/* ---------- le brin d'en face, pour le « Ce qu'il faut savoir » ---------- */
export const BRIN_SAVOIR = "ATGCC";

/* ---------- la typographie de la leçon ---------- */
export const ty = (s) => String(s).replace(/ ([?!;:»])/g, " $1").replace(/« /g, "« ");

/* ---------- pour les exercices : un fragment tiré, avec le nombre de sites voulu ---------- */
const ACGT = "ACGT";
const compteSite = (s, enz) => { let n = 0, i = -1; while ((i = s.indexOf(SITES[enz].seq, i + 1)) >= 0) n++; return n; };
/** Un fragment de brin du haut : des flancs tirés, `n` sites de `enz`, et aucun autre site d'EcoRI ni de BamHI. */
export function fragTire(h, enz, n) {
  for (let essai = 0; essai < 200; essai++) {
    const flanc = (k) => Array.from({ length: k }, () => h.pick([...ACGT])).join("");
    let s = flanc(h.int(3, 5));
    for (let i = 0; i < n; i++) s += SITES[enz].seq + flanc(h.int(3, 5));
    if (s.length <= 22 && compteSite(s, enz) === n && ENZ.every((e) => e === enz || compteSite(s, e) === 0)) return s;
  }
  return FRAG_A;
}
/** Les morceaux du brin du haut après la coupure d'une enzyme (le brin du bas se coupe 4 colonnes plus loin). */
export function morceauxHaut(s, enz) {
  const S = SITES[enz], cuts = [];
  let i = -1;
  while ((i = s.indexOf(S.seq, i + 1)) >= 0) cuts.push(i + S.cut);
  const m = []; let a = 0;
  for (const c of cuts) { m.push(s.slice(a, c)); a = c; }
  m.push(s.slice(a));
  return m;
}
export const nbMorceauxLineaire = (s, enz) => compteSite(s, enz) + 1;
export const nSitesDans = compteSite;
