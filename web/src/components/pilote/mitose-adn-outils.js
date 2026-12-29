/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'information génétique : mitose, ADN, réplication » : les outils et les données.
 *
 * Ce fichier ne dessine rien par lui-même (sauf `dessinCellule`, des primitives sans DOM). Il donne aux
 * scènes, au script et aux exercices les nombres à la française, le texte de scène à mini-balisage et TOUS
 * les nombres que la leçon affiche : comptes de chromosomes et de chromatides, quantités d'ADN, fractions
 * de Meselson-Stahl, séquences. Aucune valeur n'est écrite à la main ailleurs : chacune sort d'un calcul d'ici.
 *
 * SOURCES — [V] vérifié sur la source citée, [S] source secondaire, « à sourcer » sinon.
 *  1. [V] Griffith 1928 et Avery, MacLeod, McCarty 1944 : https://en.wikipedia.org/wiki/Griffith%27s_experiment ,
 *     https://en.wikipedia.org/wiki/Avery%E2%80%93MacLeod%E2%80%93McCarty_experiment (relus le 2026-12-12).
 *  2. [V] Hershey et Chase 1952 : ³²P dans l'ADN, ³⁵S dans les protéines ; pour le ³²P, « only about 20% remained
 *     outside » (https://en.wikipedia.org/wiki/Hershey%E2%80%93Chase_experiment). La valeur de 80 % dans le
 *     culot est illustrative : la leçon la dit telle.
 *  3. [V] Meselson et Stahl 1958 : après une copie, une densité intermédiaire (le conservatif est écarté) ;
 *     à la deuxième génération, deux densités en parts égales (le dispersif est écarté)
 *     (https://en.wikipedia.org/wiki/Meselson%E2%80%93Stahl_experiment).
 *  4. [S] Acétabulaire : une seule cellule, un seul noyau dans le pied ; échange de chapeaux ; transfert de
 *     noyau (https://en.wikipedia.org/wiki/Acetabularia). Seconde source à trouver avant la mise en ligne.
 *  5. [S] Réactif de Feulgen, spécifique de l'ADN (https://en.wikipedia.org/wiki/Feulgen_stain) ; chromatine =
 *     ADN + protéines (https://en.wikipedia.org/wiki/Chromatin).
 *  6. [S] Convention de quantité d'ADN : celle de la leçon `meiose` (décision 3, 2026-11-23) : un gamète vaut
 *     q ; une cellule 2n vaut 2q en G₁, 4q en G₂. À aligner sur un corrigé de courbe d'ADN.
 *  7. Au bac : trois QCM de Partie I, cités sans reformulation (apostrophe droite de la source), de
 *     docs/sujets/svt/meiose-fecondation-brassages.md (vérifié, second lecteur, 2026-11-24) : PC rattrapage 2024,
 *     Première partie II, propositions 2 et 4 ; SVT rattrapage 2020, Partie I, II, donnée 4. Les deux exercices
 *     longs sont des EXERCICES TYPES, dits tels, au barème « indicatif ».
 *  8. Le document `caryo` est un « document type » : aucune source lue.
 * Capacités du cadre 2025 : svt-svt 2.1.1 à 2.1.7 et 2.1.10 ; svt-pc, mêmes numéros (docs/referentiel/).
 */

/* ---------- les nombres ---------- */
export const NB = " ";
const grp = (s) => s.replace(/\B(?=(\d{3})+(?!\d))/g, NB);
export function fr(x, d = 2) {
  const s = Math.abs(x).toFixed(d), p = s.split(".");
  return (x < 0 && Number(s) !== 0 ? "−" : "") + (p[0].length >= 4 ? grp(p[0]) : p[0]) + (p[1] ? "," + p[1] : "");
}
export const ent = (x) => fr(x, 0);
/** une formule en ligne dans le panneau (rendue par KaTeX) avec son texte de repli */
export const M = (tex, alt) => `<span class="m" data-tex="${String(tex).replace(/"/g, "&quot;")}">${alt ?? tex}</span>`;
export const puis = (b, n) => `${b}<sup>${n}</sup>`;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- la figure-clé : une cellule 2n = 4, les paliers nommés de `mitose` et de `cycle` ---------- */
export const N2 = 4, N = 2;
export const PALIERS = ["G₁", "fin de la phase S", "G₂", "prophase", "métaphase", "anaphase", "télophase", "G₁ des deux cellules filles"];
/**
 * Ce que compte une cellule au palier u (0 à 7). `chrom` : chromosomes de la cellule (à l'anaphase : vers chaque
 * pôle) ; `par` : chromatides par chromosome ; `chromatides` : celles de la cellule entière ; `adn` : en q, un
 * gamète = N chromatides = q (convention de la leçon `meiose`).
 */
/** palier du compteur : « cellule fille » seulement quand le partage a commencé (u ≥ 5,65, comme s1 de la scène) */
const palier = (u) => { const k = clamp(Math.round(u), 0, 7); return k === 6 && u < 5.65 ? 5 : k; };
export function etatMitose(u, n2 = N2) {
  const k = palier(u), n = n2 / 2;
  const par = [1, 2, 2, 2, 2, 1, 1, 1][k];
  const chrom = n2;
  const chromatides = [1, 2, 2, 2, 2, 2, 1, 1][k] * n2;
  return { cellules: k >= 6 ? 2 : 1, chrom, par, chromatides, adn: chromatides / n };
}
const s = (x, mot) => `${x} ${mot}${x > 1 ? "s" : ""}`;
/** les quatre lignes du compteur de la scène `mitose` : titre, chromosomes, chromatides, ADN (mini-balisage de scène) */
export function lignesCompteur(u, n2 = N2) {
  const k = palier(u), e = etatMitose(u, n2);
  if (k === 5) return ["vers chaque pôle", s(e.chrom, "chromosome"), "à 1 chromatide", `ADN de la cellule : ${e.adn}*q*`];
  return [k >= 6 ? "dans chaque cellule" : "dans la cellule", s(e.chrom, "chromosome"), s(e.chromatides, "chromatide"), `ADN : ${e.adn}*q*`];
}
export const ADN_G1 = etatMitose(0).adn, ADN_S = etatMitose(1).adn, ADN_G2 = etatMitose(2).adn, ADN_FILLE = etatMitose(7).adn;
export const CHROMATIDES_G2 = etatMitose(2).chromatides;
export const CHROMATIDES_G1 = etatMitose(0).chromatides;

/* ---------- le bac : un animal à 2n = 6, la courbe en UA ---------- */
export const BAC_N2 = 6, BAC_N = 3;
export const UA_G1 = 10, UA_G2 = 2 * UA_G1;
/** le second exercice : des bactéries ¹⁵N transférées sur ¹⁴N, les générations lues */
export const GENS = [0, 1, 2, 3];

/* ---------- Hershey et Chase : valeur illustrative [V : « only about 20% remained outside »] ---------- */
export const HC_P32_CULOT = 80;

/* ---------- Meselson et Stahl : les bandes, calculées ---------- */
/** part des molécules hybrides (un brin lourd, un brin léger) à la génération n, réplication semi-conservative : 2/2ⁿ */
export const partHybride = (n) => (n === 0 ? 0 : 2 / 2 ** n);
/**
 * Les bandes d'une génération n sous un modèle : une liste { pos, part } avec pos 0 (léger), 0,5 (intermédiaire),
 * 1 (lourd). Conservatif : une lourde 1/2ⁿ, une légère le reste ; dispersif : une seule bande, de plus en plus légère.
 */
export function bandes(n, modele = "semi") {
  if (n === 0) return [{ pos: 1, part: 1 }];
  if (modele === "semi") { const h = partHybride(n); return [{ pos: 0.5, part: h }, ...(h < 1 ? [{ pos: 0, part: 1 - h }] : [])]; }
  if (modele === "conservatif") return [{ pos: 1, part: 1 / 2 ** n }, { pos: 0, part: 1 - 1 / 2 ** n }];
  return [{ pos: 1 / 2 ** n, part: 1 }];
}
const VULG = { "1/2": "½", "1/4": "¼", "3/4": "¾", "1/8": "⅛", "7/8": "⅞", "1/1": "1" };
const pgcd = (a, b) => (b ? pgcd(b, a % b) : a);
/** une fraction écrite à la française (¼, ¾, ⅛ ; sinon a/b) */
export function fracTxt(a, b) { const g = pgcd(a, b), k = `${a / g}/${b / g}`; return VULG[k] || k; }
export const partHybrideTxt = (n) => fracTxt(2, 2 ** n);
export const partLegereTxt = (n) => fracTxt(2 ** n - 2, 2 ** n);

/* ---------- les séquences : 12 paires de bases, A-T et G-C ---------- */
export const COMPL = { A: "T", T: "A", G: "C", C: "G" };
/** la règle fausse du leurre : A en face de G, T en face de C */
export const FAUSSE = { A: "G", T: "C", G: "A", C: "T" };
export const SEQ = ["A", "T", "G", "C", "C", "A", "T", "G", "G", "C", "A", "T"];
export const NSEQ = SEQ.length;
export const SEQ6 = SEQ.slice(0, 6);
export const comp = (b) => COMPL[b];
export const compl = (arr) => arr.map(comp);
export const mot = (arr) => arr.join("");

/* ---------- les documents de la scène `table`, en lignes courtes : a = ce qu'on fait, b = ce qu'on voit ---------- */
const P32 = "^{32}P", S35 = "^{35}S";
export const DOCS = {
  acet: { titre: "Une algue d’une seule cellule", sous: "un seul noyau, dans le pied", ha: "on prend", hb: "le chapeau qui repousse",
    rows: [
      { a: ["espèce 1 entière"], b: ["en disque"] },
      { a: ["espèce 2 entière"], b: ["découpé"] },
      { a: ["pied de l’espèce 1,", "tige de l’espèce 2"], b: ["forme de l’espèce 1", "(disque)"] },
      { a: ["pied de l’espèce 2,", "tige de l’espèce 1"], b: ["forme de l’espèce 2", "(découpé)"] },
      { a: ["algue entière 1 + un", "noyau de l’espèce 2"], b: ["caractères des", "deux espèces"] },
    ] },
  griffith: { titre: "Souris et bactéries", sous: "deux souches, R et S", ha: "on injecte", hb: "la souris",
    rows: [
      { a: ["des R vivantes"], b: ["vit"] },
      { a: ["des S vivantes"], b: ["meurt"] },
      { a: ["des S tuées", "par la chaleur"], b: ["vit"] },
      { a: ["des S tuées", "+ des R vivantes"], b: ["meurt, des S", "vivantes dans le sang"] },
    ] },
  avery: { titre: "Un extrait de bactéries S tuées", sous: "mélangé à des R vivantes", ha: "on mélange aux R", hb: "les R",
    rows: [
      { a: ["l’extrait entier"], b: ["transformées en S"] },
      { a: ["l’extrait, sans", "ses protéines"], b: ["transformées en S"] },
      { a: ["l’extrait, sans", "son ADN"], b: ["restent R"] },
    ] },
  hc: { titre: "Un virus et une bactérie", sous: "après mixeur et centrifugation · valeurs illustratives", ha: "lot marqué", hb: "radioactivité",
    rows: [
      { a: [`protéines : ${S35}`], b: ["dans le", "surnageant"] },
      { a: [`ADN : ${P32}`], b: [`surtout dans le`, `culot (${HC_P32_CULOT} %)`] },
    ] },
  feulgen: { titre: "Le réactif de Feulgen", sous: "il ne colore que l’ADN", ha: "dans la racine", hb: "après coloration",
    rows: [
      { a: ["cellule en division"], b: ["chromosomes colorés"] },
      { a: ["cellule qui", "ne se divise pas"], b: ["noyau coloré"] },
      { a: ["le cytoplasme"], b: ["incolore"] },
    ] },
};

/* ---------- les outils de scène (liés au noyau) ---------- */
export function outilsScene(ctx) {
  const { E } = ctx;
  const ty = (s) => ctx.ty(s).replace(/ %/g, NB + "%");
  // Texte SVG à mini-balisage : *x* italique, ^{…} exposant, _{…} indice (tspan décalé, jamais un caractère Unicode).
  function fxFill(t, str) {
    const fs = t.__fs; t.__s = str; t.textContent = ""; let shift = 0;
    const items = [];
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
    items.forEach(({ txt, dy, small, it }) => {
      const a = { text: txt }, d = dy - shift;
      if (Math.abs(d) > 0.01) a.dy = d.toFixed(1);
      shift = dy;
      if (small) a["font-size"] = (0.7 * fs).toFixed(1);
      if (it) a["font-style"] = "italic";
      E("tspan", a, t);
    });
  }
  const TAILLE = { "t-titre": 18, "t-sous": 16, "t-lab": 18, "t-lab2": 20, "t-cle": 26, "t-big": 30, "t-big2": 30, "t-huge": 60, "t-tick": 15, "ma-cnt": 21, "ma-tb-h": 20, "ma-tb-b": 24, "ma-tb-big": 30, "ma-f1": 22, "ma-f2": 20, "ma-let": 30, "ma-nom": 22 };
  const taille = (cls) => { for (const c of String(cls).split(/\s+/)) if (TAILLE[c]) return TAILLE[c]; return 18; };
  function fx(parent, x, y, str, cls, anchor) {
    const t = E("text", { x, y, class: cls, "text-anchor": anchor || "start" }, parent);
    t.__fs = taille(cls); fxFill(t, ty(str)); return t;
  }
  function setFx(t, str) { const s = ty(str); if (t.__s !== s) fxFill(t, s); }
  /** le titre de scène commun (t-titre, t-sous), centré en haut (ou ancré, avec `anchor`) */
  function titre(g, t, s, x = 500, anchor = "middle") {
    const T = fx(g, x, 64, t || "", "t-titre s-ink", anchor), S = fx(g, x, 92, s || "", "t-sous", anchor);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { fx, setFx, titre, ty };
}

/* ---------- les bandes de densité : la position d'une bande dans une bande de lecture horizontale x0..x0+w ---------- */
/** pos : 0 léger (à gauche), 0,5 intermédiaire, 1 lourd (à droite) */
export function posBande(pos, x0, w) { return x0 + 0.14 * w + 0.72 * w * pos; }

/* ---------- des cellules dessinées : primitives sans DOM ----------
   Une cellule en division, dans une boîte W × H, en primitives { t, … } que les scènes (E) et les exercices
   (chaîne SVG) dessinent. Les chromosomes sont des tiges horizontales (l'axe du fuseau est horizontal) :
   paternel en `a`, maternel en `ink`. n paires, donc 2n chromosomes. */
const PHI = 0.19;
const tige = (it, x, y, L, th, k, nb, w) => {
  const h = L / 2;
  const ang = nb === 2 ? [PHI, -PHI] : [0];
  ang.forEach((a) => it.push({ t: "line", x1: x - h * Math.cos(th + a), y1: y - h * Math.sin(th + a), x2: x + h * Math.cos(th + a), y2: y + h * Math.sin(th + a), k, w }));
  it.push({ t: "circle", cx: x, cy: y, r: w * 0.62, k });
};
/** Un chromosome de métaphase : ses deux chromatides debout, chacune face à un pôle, jointes au centromère sur la plaque. */
const tigePlaque = (it, x, y, L, k, w) => {
  const h = L / 2, d = Math.max(w * 0.95, h * 0.5);
  [-1, 1].forEach((sg) => [-1, 1].forEach((v) => it.push({ t: "line", x1: x + sg * w * 0.35, y1: y, x2: x + sg * d, y2: y + v * h, k, w })));
  it.push({ t: "circle", cx: x, cy: y, r: w * 0.62, k });
};
/** Les longueurs des n paires, de la plus grande à la plus petite, pour tenir dans la hauteur H. */
export function longueursCellule(n, H) {
  const s = Array.from({ length: n }, (_, i) => 1 - 0.18 * i), gap = 0.07 * H;
  const Lmax = Math.min(H * 0.42, (0.74 * H - (n - 1) * gap) / s.reduce((a, b) => a + b, 0));
  return s.map((f) => f * Lmax);
}
/**
 * phase : "prophase" "metaphase" "anaphase" "telophase" ; n : nombre de PAIRES (2n chromosomes) ;
 * veg : cellule végétale (paroi épaisse, cloison à la télophase).
 */
export function dessinCellule(phase, n, { W = 300, H = 220, w: wImp, veg = false } = {}) {
  const it = [], w = wImp || Math.max(3.5, Math.min(9, (H / 22) * (n > 3 ? 0.65 : 1))), L = longueursCellule(n, H);
  const cx = W / 2, rows = 2 * n, hh = H / (rows + 1), col = (r) => (r % 2 ? "ink" : "a");
  const cell = (x, y, ww, hh2) => it.push({ t: "rect", x, y, w: ww, h: hh2, rx: veg ? 5 : Math.min(hh2, ww) * 0.3, k: "cell" });
  const plaque = (x) => it.push({ t: "line", x1: x, y1: H * 0.06, x2: x, y2: H * 0.94, k: "dim", w: 1.5, dash: "5 5" });
  if (phase === "prophase") {
    cell(4, 4, W - 8, H - 8);
    it.push({ t: "rect", x: W * 0.12, y: H * 0.1, w: W * 0.76, h: H * 0.8, rx: Math.min(W, H) * 0.3, k: "dim", dash: "5 4" });
    for (let r = 0; r < rows; r++) {
      const ang = r * 2.4 + 0.4, f = Math.sqrt((r + 0.5) / rows) * 0.62;
      const x = cx + W * 0.36 * f * Math.cos(ang) * 1.05, y = H / 2 + H * 0.36 * f * Math.sin(ang);
      tige(it, x, y, Math.min(L[Math.floor(r / 2)] * 0.62, W * 0.2), ((r % 3) - 1) * 0.7 + 0.5, col(r), 2, w);
    }
    return { W, H, items: it };
  }
  if (phase === "metaphase") {
    cell(4, 4, W - 8, H - 8); plaque(cx);
    const wp = Math.min(w, hh * 0.2);
    for (let r = 0; r < rows; r++) tigePlaque(it, cx, hh * (r + 1), hh * 0.72 * (1 - 0.12 * Math.floor(r / 2)), col(r), wp);
    return { W, H, items: it };
  }
  if (phase === "anaphase") {
    cell(4, 4, W - 8, H - 8);
    for (let r = 0; r < rows; r++) {
      const Li = Math.min(L[Math.floor(r / 2)], W * 0.3);
      tige(it, W * 0.2, hh * (r + 1), Li, 0, col(r), 1, w); tige(it, W * 0.8, hh * (r + 1), Li, 0, col(r), 1, w);
    }
    return { W, H, items: it };
  }
  // télophase : deux cellules (ou une, cloisonnée), 2n chromosomes à une chromatide dans chacune
  if (veg) { cell(4, 4, W - 8, H - 8); it.push({ t: "line", x1: cx, y1: 4, x2: cx, y2: H - 4, k: "ink", w: 3.5 }); }
  else { const hw = (W - 12) / 2; cell(4, 4, hw, H - 8); cell(8 + hw, 4, hw, H - 8); }
  const gxs = [W * 0.25, W * 0.75];
  for (let r = 0; r < rows; r++) gxs.forEach((gx) => tige(it, gx, hh * (r + 1), Math.min(L[Math.floor(r / 2)], W * 0.3), 0, col(r), 1, w));
  return { W, H, items: it };
}
/**
 * Un schéma composé par trois choix : `chrom` chromosomes dessinés (par pôle si `pos` est "poles"), `chrmt` chromatides
 * chacun (1 ou 2), `pos` : "epars", "plaque" ou "poles".
 */
export function dessinCompose({ chrom, chrmt, pos }, { W = 300, H = 220, w = 6 } = {}) {
  const it = [], cx = W / 2, hh = H / (chrom + 1), L = Math.min(W * 0.28, hh * 3.4);
  it.push({ t: "rect", x: 4, y: 4, w: W - 8, h: H - 8, rx: Math.min(W, H) * 0.3, k: "cell" });
  const k = (r) => (r % 2 ? "ink" : "a");
  if (pos === "plaque") { it.push({ t: "line", x1: cx, y1: H * 0.06, x2: cx, y2: H * 0.94, k: "dim", w: 1.5, dash: "5 5" }); for (let r = 0; r < chrom; r++) tige(it, cx, hh * (r + 1), L * 1.4, 0, k(r), chrmt, w); }
  else if (pos === "poles") { for (let r = 0; r < chrom; r++) { tige(it, W * 0.2, hh * (r + 1), L, 0, k(r), chrmt, w); tige(it, W * 0.8, hh * (r + 1), L, 0, k(r), chrmt, w); } }
  else for (let r = 0; r < chrom; r++) { const ang = r * 2.4 + 0.4, f = Math.sqrt((r + 0.5) / chrom) * 0.62; tige(it, cx + W * 0.38 * f * Math.cos(ang), H / 2 + H * 0.38 * f * Math.sin(ang), L, ((r % 3) - 1) * 0.7 + 0.5, k(r), chrmt, w); }
  return { W, H, items: it };
}

/** Les primitives de `dessinCellule` posées dans un groupe SVG (x, y : coin haut-gauche ; s : échelle). */
export function poser(E, g, d, x = 0, y = 0, s = 1) {
  const cls = (k) => ({ a: "k-a", ink: "k-ink", dim: "k-dim" })[k];
  const gg = E("g", { transform: `translate(${x} ${y}) scale(${s})` }, g);
  d.items.forEach((p) => {
    if (p.t === "rect") E("rect", { x: p.x, y: p.y, width: p.w, height: p.h, rx: p.rx, class: p.k === "cell" ? "cell" : `${cls(p.k)} nofill`, "stroke-width": 1.8, ...(p.dash ? { "stroke-dasharray": p.dash } : {}) }, gg);
    else if (p.t === "line") E("line", { x1: p.x1.toFixed(1), y1: p.y1.toFixed(1), x2: p.x2.toFixed(1), y2: p.y2.toFixed(1), class: cls(p.k), "stroke-width": p.w, "stroke-linecap": "round", ...(p.dash ? { "stroke-dasharray": p.dash } : {}) }, gg);
    else E("circle", { cx: p.cx.toFixed(1), cy: p.cy.toFixed(1), r: p.r.toFixed(1), class: `s-bg ${cls(p.k)}`, "stroke-width": 2.5 }, gg);
  });
  return gg;
}

/** Les mêmes primitives en chaîne SVG, dans un groupe (jetons de couleur seulement), pour les exercices. */
export function svgGroupe(d, x = 0, y = 0, sc = 1) {
  const col = { a: "var(--color-signal)", ink: "var(--color-text-primary)", dim: "var(--color-text-tertiary)" };
  const f = (v) => Number(v).toFixed(1);
  let s = "";
  d.items.forEach((p) => {
    if (p.t === "rect") s += p.k === "cell"
      ? `<rect x="${f(p.x)}" y="${f(p.y)}" width="${f(p.w)}" height="${f(p.h)}" rx="${f(p.rx)}" fill="var(--color-surface-raised)" stroke="var(--color-border-soft)" stroke-width="1.8"/>`
      : `<rect x="${f(p.x)}" y="${f(p.y)}" width="${f(p.w)}" height="${f(p.h)}" rx="${f(p.rx)}" fill="none" stroke="${col[p.k]}" stroke-width="1.8" stroke-dasharray="${p.dash || ""}"/>`;
    else if (p.t === "line") s += `<line x1="${f(p.x1)}" y1="${f(p.y1)}" x2="${f(p.x2)}" y2="${f(p.y2)}" stroke="${col[p.k]}" stroke-width="${p.w}" stroke-linecap="round"${p.dash ? ` stroke-dasharray="${p.dash}"` : ""}/>`;
    else s += `<circle cx="${f(p.cx)}" cy="${f(p.cy)}" r="${f(p.r)}" fill="var(--color-surface-base)" stroke="${col[p.k]}" stroke-width="2.5"/>`;
  });
  return `<g transform="translate(${x} ${y}) scale(${sc})">${s}</g>`;
}
/** Une cellule seule, en SVG. */
export function svgCellule(d, { aria = "" } = {}) {
  return `<svg viewBox="0 0 ${d.W} ${d.H}" role="img" aria-label="${aria}">${svgGroupe(d)}</svg>`;
}

/* ---------- ce que montre une cellule dessinée (l'exercice type du bac) ---------- */
/** Les trois observations qui décident d'une phase : le nombre, la position, les chromatides (2n = 2·n). */
export function decrit(phase, n = N) {
  if (phase === "prophase") return { nb: `${2 * n} chromosomes`, pos: "épars", chromatides: "2 chromatides" };
  if (phase === "metaphase") return { nb: `${2 * n} chromosomes`, pos: "sur la plaque", chromatides: "2 chromatides" };
  if (phase === "anaphase") return { nb: `${2 * n} par pôle`, pos: "vers les pôles", chromatides: "1 chromatide" };
  return { nb: `${2 * n} par cellule`, pos: "dans deux cellules", chromatides: "1 chromatide" };
}
