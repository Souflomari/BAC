// @ts-nocheck
/**
 * Les 8 gabarits d'exercices de la leçon « Les ondes mécaniques progressives périodiques » (V3, plan :
 * docs/refonte/specs/ondes-periodiques.md §8). Chaque réponse est calculée par le code ; les pièges sont comparés en
 * valeur (un piège à moins de deux tolérances de la réponse, ou d'un autre piège, est rejeté).
 *
 * Tolérances : 2 % pour un calcul depuis des valeurs imprimées ; lecture d'un film ou d'une cote tracée sur une figure,
 * les valeurs lues tombent sur des graduations, 12 %, et toute question calculée depuis cette lecture hérite de la même
 * tolérance. Aucune question ne redonne une valeur qu'une question précédente fait trouver.
 *
 * Niveaux du cadre : R restitution, E application, P résolution de problème. Le poids de tirage par filière (plan §8 :
 * PC 50 / 15 / 35, SM 45 / 15 / 40, SVT 60 / 15 / 25) n'a pas de support dans le format des gabarits (`modele.js`) : il
 * reste une décision du plan, non appliquée ici. Le gabarit 7 est réservé à la SVT (`filieres: ["SVT"]`).
 */
import { frTex } from "./nombre.js";
import { enveloppe } from "../ondes-periodiques-outils.js";

/** identifiants du référentiel : 1.1.1.x ou 1.1.2.x, les mêmes dans les trois cadres */
const C = (...r) => r.flatMap((x) => [`pc-pc ${x}`, `pc-sm ${x}`, `pc-svt ${x}`]);
const TOL = { rel: 0.02 }, LU = { rel: 0.12 };

function pieges(rep, tol, liste) {
  const seuil = tol.abs !== undefined ? tol.abs : Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= Math.max(2 * seuil, Math.abs(rep) * 0.02, 1e-9)) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= Math.max(Math.abs(q.v) * 0.02, 1e-9))) continue;  // entre pièges, chacun garde sa propre échelle
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) {
  let t = f();
  for (let i = 0; i < 400 && !ok(t); i++) t = f();
  return t;
}
const m = (s) => `\\mathrm{${s}}`;
const fl = (x, d = 1) => frTex(x, d);
/** un nombre à d décimales au plus, sans zéros inutiles : 2,5 ; 12 ; 0,25 */
const nb = (x, d = 3) => frTex(Number(x.toFixed(d)), Math.min(d, (String(Number(x.toFixed(d))).split(".")[1] || "").length));
/** le même, pour un texte hors formule */
const tx = (x, d = 3) => String(Number(x.toFixed(d))).replace(".", ",");
const UV = m("m\\cdot s^{-1}");
const qcm = (h, q, ok, faux, sujet) => ({
  type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map((f) => ({ t: f.t, fb: f.fb, erreur: f.erreur }))]),
});
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pg, sujet });

/* ---------- les figures ---------- */
const GRIS = "var(--color-text-secondary)", ENCRE = "var(--color-text-primary)", SIGNAL = "var(--color-signal)";
const ln = (x1, y1, x2, y2, o = 1, w = 1, c = GRIS, extra = "") => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" ${extra}/>`;
const txt = (x, y, s, a = "middle", c = ENCRE, fs = 17) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" font-size="${fs}" fill="${c}">${s}</text>`;
const f1 = (x) => Number(x.toFixed(2)).toString().replace(".", ",");
const svg = (w, h, aria, corps) => `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}" style="max-width:${w}px;display:block;margin:8px 0">${corps}</svg>`;
/** une double flèche horizontale cotée */
const cote = (x1, x2, y, s, c = ENCRE) => `${ln(x1, y, x2, y, 1, 1.8, c)}${ln(x1, y - 6, x1, y + 6, 1, 1.8, c)}${ln(x2, y - 6, x2, y + 6, 1, 1.8, c)}${txt((x1 + x2) / 2, y - 9, s, "middle", c).replace("<text ", '<text style="stroke:var(--color-surface-base,#fff);stroke-width:4px;paint-order:stroke" ')}`;

/** une coupe verticale de la surface de l'eau : le front M est à m longueurs d'onde de S ; la cote couvre k intervalles entre crêtes */
function svgCoupe({ m: mm, a, k, texte, ech }) {
  const X0 = 40, LP = 72, W = 470, YC = 120, A = 40, F = X0 + mm * LP;
  const pts = []; for (let x = X0; x <= F + 0.01; x += 3) pts.push(`${x.toFixed(1)},${(YC - A * Math.sin(2 * Math.PI * (mm - (x - X0) / LP))).toFixed(1)}`);
  const crete = (j) => X0 + (mm - 0.25 - j) * LP;
  const cs = []; for (let j = 0; mm - 0.25 - j >= -1e-9; j++) cs.push(crete(j)); cs.sort((p, q) => p - q);
  const xa = cs[a], xb = cs[a + k];
  return svg(W, 205, "Coupe verticale de la surface de l’eau, de la source S au point M, avec une cote tracée entre deux crêtes",
    `${ln(X0, YC, F + 30, YC, 0.4, 1)}<polyline points="${pts.join(" ")}" fill="none" stroke="${ENCRE}" stroke-width="2.4"/>
    ${[xa, xb].map((x) => ln(x, 38, x, YC - A + 2, 0.7, 1.2, GRIS, 'stroke-dasharray="4 4"')).join("")}${cote(xa, xb, 40, texte)}
    <circle cx="${X0}" cy="${YC}" r="4" fill="${ENCRE}"/>${txt(X0, YC + 30, "S")}<circle cx="${F}" cy="${YC}" r="4" fill="${SIGNAL}"/>${txt(F, YC + 30, "M")}
    ${ech ? txt(W - 8, 196, ech, "end", GRIS, 16) : ""}`);
}
/** l'aspect de la surface de l'eau vue de dessus : n crêtes circulaires autour de S ; la cote part de la crête a et couvre k intervalles */
function svgCuve({ n, a, k, texte, ech }) {
  const CX = 150, CY = 96, LP = 22, W = 470;
  const xa = CX + a * LP, xb = CX + (a + k) * LP;
  return svg(W, 235, "Aspect de la surface de l’eau vue de dessus : des crêtes circulaires autour de S, avec une cote tracée sous deux crêtes",
    `${Array.from({ length: n }, (_, j) => `<circle cx="${CX}" cy="${CY}" r="${(j + 1) * LP}" fill="none" stroke="${ENCRE}" stroke-width="2.2"/>`).join("")}
    <circle cx="${CX}" cy="${CY}" r="4" fill="${ENCRE}"/>${txt(CX, CY - 10, "S")}
    ${[xa, xb].map((x) => ln(x, CY, x, 204, 0.7, 1.2, GRIS, 'stroke-dasharray="4 4"')).join("")}${cote(xa, xb, 205, texte)}
    ${ech ? txt(W - 8, 226, ech, "end", GRIS, 16) : ""}`);
}
/** le film y_M(t) d'un point M : nul jusqu'à `tau`, puis sinusoïdal de période `T` (ms), amplitude 6 mm ; graduations tous les 5 ms */
function svgFilm({ tau, T, tmax }) {
  const X0 = 52, Y0 = 100, W = 390, A = 60, X = (t) => X0 + (t / tmax) * W;
  let g = "";
  for (let t = 0; t <= tmax + 1e-9; t += 5) { g += ln(X(t), 20, X(t), 180, 0.22, 1); g += ln(X(t), Y0, X(t), Y0 + 6, 1, 1.2); if (t % 10 === 0) g += txt(X(t), 200, String(t), "middle", GRIS); }
  for (const y of [-6, -3, 0, 3, 6]) { const Y = Y0 - (y / 6) * A; g += ln(X0, Y, X0 + W, Y, y === 0 ? 0.7 : 0.22, y === 0 ? 1.5 : 1); g += txt(X0 - 8, Y + 6, String(y).replace("-", "−"), "end", GRIS); }
  const pts = []; for (let t = 0; t <= tmax + 1e-9; t += 0.5) pts.push(`${X(t).toFixed(1)},${(Y0 - (t <= tau ? 0 : A * Math.sin((2 * Math.PI * (t - tau)) / T))).toFixed(1)}`);
  return svg(470, 230, "Le film du point M : élongation en millimètres en fonction du temps en millisecondes",
    `${g}<polyline points="${pts.join(" ")}" fill="none" stroke="${SIGNAL}" stroke-width="2.6"/>${txt(X0 + W + 6, 222, "<tspan font-style=\"italic\">t</tspan> (ms)", "end")}${txt(X0 + 8, 16, "<tspan font-style=\"italic\">y</tspan><tspan baseline-shift=\"sub\" font-size=\"12\">M</tspan> (mm)", "start")}`);
}
/** trois profils d'amplitude selon l'angle, pour les fentes `as` (mm) à la longueur d'onde `lam` (mm) */
function svgProfils({ as, lam, noms }) {
  const W = 470, w = 130, y0 = 30, h = 120, yb = y0 + h;
  let g = "";
  as.forEach((a, i) => {
    const x0 = 24 + i * 150, q = [];
    for (let d = -90; d <= 90; d += 3) q.push(`${(x0 + (w * (d + 90)) / 180).toFixed(1)},${(yb - enveloppe(a, lam, (d * Math.PI) / 180) * h * 0.92).toFixed(1)}`);
    g += ln(x0, yb, x0 + w, yb, 1, 1.5) + ln(x0, yb, x0, y0 - 6, 1, 1.5) + `<polyline points="${q.join(" ")}" fill="none" stroke="${SIGNAL}" stroke-width="2.4"/>`;
    g += txt(x0 + w / 2, 16, `(${"ABC"[i]})`, "middle", ENCRE, 18) + txt(x0, yb + 20, "−90°", "start", GRIS, 15) + txt(x0 + w / 2, yb + 20, "0°", "middle", GRIS, 15) + txt(x0 + w, yb + 20, "90°", "end", GRIS, 15);
    if (noms) g += txt(x0 + w / 2, yb + 44, noms[i], "middle", ENCRE, 16);
  });
  return svg(W, noms ? 205 : 185, "Trois profils d’amplitude reçue en fonction de l’angle, pour trois fentes", g);
}
/** la cuve à paroi percée : des crêtes droites, l'ouverture, des arcs derrière ; deux cotes (avant et après) */
function svgParoi({ a, lam, k1, k2, texte1, texte2 }) {
  const W = 470, wx = 190, yc = 100, aP = Math.max(6, a * 20), LP = lam * 40;
  let g = `<rect x="6" y="12" width="${W - 12}" height="176" fill="none" stroke="${GRIS}" stroke-opacity="0.5"/>`;
  g += `<rect x="${wx - 6}" y="12" width="12" height="${yc - aP - 12}" fill="${ENCRE}"/><rect x="${wx - 6}" y="${yc + aP}" width="12" height="${188 - yc - aP}" fill="${ENCRE}"/>`;
  const av = []; for (let x = wx - 0.5 * LP; x > 16; x -= LP) av.push(x);
  av.forEach((x) => { g += ln(x, 14, x, 186, 1, 2, ENCRE); });
  for (let j = 0; j < 5; j++) {
    const r = (j + 0.5) * LP; if (wx + r > W - 12) break;
    let d = ""; for (let t = -1.2; t <= 1.2; t += 0.08) d += `${d ? "L" : "M"}${(wx + r * Math.cos(t)).toFixed(1)} ${(yc + r * Math.sin(t)).toFixed(1)}`;
    g += `<path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="2"/>`;
  }
  const x1 = av[0], x2 = av[k1], xc = wx + 1.5 * LP, xd = wx + (k2 + 1.5) * LP;
  g += cote(x2, x1, 178, texte1);
  g += cote(xc, xd, yc - 0 + 0, texte2, SIGNAL);
  return svg(W, 200, "Cuve à ondes vue de dessus : des crêtes droites devant une paroi percée, des arcs derrière, avec une cote de chaque côté", g);
}

export const EXERCICES = [
  /* 1 : définitions, formes 2020 N I-4, 2024 N Q1, 2024 R Q2-b */
  {
    id: "per-definitions",
    titre: "Période, fréquence, onde sinusoïdale, diffraction, milieu dispersif",
    niveau: 1,
    capacites: C("1.1.2.1", "1.1.2.2", "1.1.2.4", "1.1.2.5", "1.1.2.6"),
    erreurs: ["condition de diffraction inversée", "amplitude prise pour la longueur d’onde", "forme de l’onde diffractée mal décrite", "la diffraction change λ, N ou v", "dispersif pris pour amortissant", "la fréquence change dans un milieu dispersif", "toute onde périodique prise pour sinusoïdale", "toute répétition prise pour périodique", "T et λ confondues", "N et T confondues", "période prise pour une grandeur qui change avec la distance", "N prise pour un nombre de crêtes par mètre", "distance parcourue depuis la source prise pour λ"],
    gen(h) {
      const POOL = [
        { q: "Une onde progressive périodique est une onde dont la source…", ok: "répète le même mouvement à intervalles de temps égaux",
          faux: [{ t: "a une élongation sinusoïdale en fonction du temps", fb: "Tu as pris périodique pour sinusoïdal. Une source qui répète une bosse à intervalles égaux donne aussi une onde périodique.", erreur: "toute onde périodique prise pour sinusoïdale" }, { t: "répète un mouvement quelconque, même irrégulier", fb: "Tu as pris toute répétition pour périodique. Les durées entre deux répétitions doivent être égales.", erreur: "toute répétition prise pour périodique" }], corr: "Une onde est périodique quand sa source répète le même mouvement à intervalles de temps égaux ; elle n’est pas forcément sinusoïdale.", sujet: "onde périodique", g: "definition" },
        { q: "Une onde progressive sinusoïdale est…", ok: "une onde dont la source a une élongation sinusoïdale",
          faux: [{ t: "toute onde dont la source répète un mouvement", fb: "Tu as pris toute onde périodique pour sinusoïdale. Il faut de plus que l’élongation de la source soit sinusoïdale.", erreur: "toute onde périodique prise pour sinusoïdale" }, { t: "une onde dont la période change avec la distance", fb: "La période est celle de la source : elle ne change pas avec la distance.", erreur: "période prise pour une grandeur qui change avec la distance" }], corr: "Une onde est sinusoïdale quand l’élongation de la source est une fonction sinusoïdale du temps : toute onde sinusoïdale est périodique, l’inverse est faux.", sujet: "onde sinusoïdale", g: "definition" },
        { q: "La période $T$ d’une onde est…", ok: "la plus petite durée au bout de laquelle le mouvement de la source se répète",
          faux: [{ t: "la plus petite distance au bout de laquelle l’aspect de l’onde se répète", fb: "Tu as décrit la longueur d’onde $\\lambda$. La période est une durée.", erreur: "T et λ confondues" }, { t: "le nombre de fois où le mouvement de la source se répète en une seconde", fb: "Tu as décrit la fréquence $N$. La période est l’inverse : une durée.", erreur: "N et T confondues" }], corr: "La période $T$ est une durée : la plus petite au bout de laquelle le mouvement de la source se répète. La distance entre deux crêtes est $\\lambda$, le nombre de répétitions par seconde est $N$.", sujet: "période", g: "TN" },
        { q: "La fréquence $N$ d’une onde périodique est…", ok: "le nombre de périodes par seconde, en hertz",
          faux: [{ t: "la durée d’une période, en secondes", fb: "Tu as décrit la période $T$. La fréquence est son inverse.", erreur: "N et T confondues" }, { t: "le nombre de crêtes par mètre, en hertz", fb: "Un nombre de crêtes par mètre est l’inverse d’une longueur d’onde, pas une fréquence.", erreur: "N prise pour un nombre de crêtes par mètre" }], corr: "La fréquence est le nombre de périodes par seconde, en hertz : $N=1/T$. La période est une durée, la longueur d’onde une distance.", sujet: "fréquence", g: "TN" },
        { q: "La longueur d’onde est…", ok: "la distance parcourue par l’onde pendant une période",
          faux: [{ t: "la durée entre deux crêtes consécutives en un point", fb: "Tu as décrit la période $T$. La longueur d’onde est une distance.", erreur: "T et λ confondues" }, { t: "la distance parcourue par l’onde depuis la source", fb: "Tu as pris la distance déjà parcourue pour la longueur d’onde. Elle se mesure pendant une seule période.", erreur: "distance parcourue depuis la source prise pour λ" }], corr: "La longueur d’onde est la distance parcourue pendant une seule période, pas la distance déjà parcourue depuis la source.", sujet: "longueur d’onde" },
        { q: "Lors de la diffraction d’une onde, la fréquence, la longueur d’onde et la célérité…", ok: "ne sont pas modifiées",
          faux: [{ t: "sont toutes modifiées", fb: "La diffraction change la forme de l’onde, pas ses grandeurs : $N$, $\\lambda$ et $v$ restent ce qu’elles étaient.", erreur: "la diffraction change λ, N ou v" }, { t: "ne changent pas, sauf la longueur d’onde", fb: "La longueur d’onde ne change pas non plus : $\\lambda = v/N$ avec $v$ et $N$ inchangées.", erreur: "la diffraction change λ, N ou v" }], corr: "La diffraction change la forme de l’onde, pas ses grandeurs : $N$ est fixée par la source, $v$ par le milieu, et $\\lambda=v/N$ reste la même.", sujet: "onde diffractée", g: "invariants" },
        { q: "Une onde de longueur d’onde $\\lambda$ rencontre une ouverture de largeur $a$. La diffraction est nette quand…", ok: "$a$ est inférieure ou égale à $\\lambda$",
          faux: [{ t: "$a$ est supérieure à $\\lambda$", fb: "C’est l’inverse : plus l’ouverture est large devant $\\lambda$, plus l’onde passe presque tout droit. La condition est $a \\leqslant \\lambda$.", erreur: "condition de diffraction inversée" }, { t: "$a$ est supérieure à l’amplitude de l’onde", fb: "Tu as comparé $a$ à l’amplitude, et dans le mauvais sens. La diffraction dépend de la longueur d’onde : la condition est $a \\leqslant \\lambda$.", erreur: "amplitude prise pour la longueur d’onde" }], corr: "La diffraction est nette quand $a \\leqslant \\lambda$ : plus l’ouverture est étroite devant la longueur d’onde, plus l’onde s’étale. L’amplitude n’intervient pas.", sujet: "condition de diffraction" },
        { q: "« Dans un même milieu, la diffraction modifie la longueur d’onde. » Cette affirmation est…", ok: "fausse : $\\lambda$ garde la même valeur",
          faux: [{ t: "vraie : l’onde ressort plus serrée de la fente", fb: "L’onde ne ressort pas plus serrée : ses crêtes restent espacées de $\\lambda = v/N$, avec $v$ et $N$ inchangées.", erreur: "la diffraction change λ, N ou v" }, { t: "vraie : la célérité augmente dans la fente", fb: "La célérité dépend du milieu, le même des deux côtés de la fente.", erreur: "la diffraction change λ, N ou v" }, { t: "fausse : seule la fréquence change", fb: "L’affirmation est bien fausse, mais pas pour cette raison : la source fixe la fréquence, qui ne change pas non plus.", erreur: "la diffraction change λ, N ou v" }], corr: "L’affirmation est fausse : dans un même milieu, la diffraction ne modifie ni $N$, ni $\\lambda$, ni $v$, donc $\\lambda=v/N$ ne change pas.", sujet: "la diffraction ne change pas λ", g: "invariants" },
        { q: "Un milieu est dispersif si…", ok: "la célérité de l’onde y dépend de sa période",
          faux: [{ t: "l’onde y est amortie au cours de sa propagation", fb: "Tu confonds dispersif et amortissant. Dispersif parle de la célérité, pas de l’amplitude.", erreur: "dispersif pris pour amortissant" }, { t: "la fréquence de l’onde y change en chemin", fb: "La fréquence est fixée par la source : elle ne change pas en chemin, même dans un milieu dispersif.", erreur: "la fréquence change dans un milieu dispersif" }], corr: "Dans un milieu dispersif, la célérité dépend de la fréquence ; cela ne dit rien de l’amplitude, et la fréquence reste celle de la source.", sujet: "milieu dispersif" },
        { q: "Derrière une ouverture étroite, les crêtes de l’onde diffractée sont…", ok: "des arcs de cercle centrés sur l’ouverture",
          faux: [{ t: "des droites parallèles à la paroi", fb: "Tu as gardé la forme de l’onde incidente. Derrière une ouverture étroite, l’onde diffractée est circulaire.", erreur: "forme de l’onde diffractée mal décrite" }, { t: "des arcs de cercle centrés sur la source", fb: "Les arcs sont centrés sur l’ouverture, qui joue le rôle d’une nouvelle source.", erreur: "forme de l’onde diffractée mal décrite" }], corr: "Derrière une ouverture étroite, l’ouverture joue le rôle d’une nouvelle source : les crêtes sont des arcs de cercle centrés sur elle.", sujet: "onde diffractée circulaire" },
      ];
      /* une seule question par groupe de notions : l'une ne doit pas donner la réponse de l'autre */
      const ch = [], vus = new Set();
      for (const c of h.melange(POOL)) { if (c.g && vus.has(c.g)) continue; if (c.g) vus.add(c.g); ch.push(c); if (ch.length === 3) break; }
      return {
        enonce: "<p>Trois questions de cours sur les ondes progressives périodiques.</p>",
        questions: ch.map((c) => qcm(h, c.q, c.ok, c.faux, c.sujet)),
        correction: ch.map((c) => ({ t: c.corr })),
      };
    },
  },

  /* 2 : λ = v·T = v/N, avec les unités */
  {
    id: "per-lambda",
    titre: "Longueur d’onde, célérité, fréquence",
    niveau: 1,
    capacites: C("1.1.2.3", "1.1.2.2"),
    erreurs: ["λ = v·N au lieu de v/N", "λ = v/T au lieu de v·T", "kHz, ms ou cm non convertis", "λ inchangée d’un milieu à l’autre", "N et T confondues"],
    gen(h) {
      const MILIEUX = [
        { n: "à la surface de l’eau d’une cuve à ondes", v: 0.25, Ns: [10, 25, 50], lu: "cm", fu: 100 },
        { n: "le long d’une corde", v: 4.0, Ns: [2, 4, 5, 8, 10], lu: "m", fu: 1 },
        { n: "dans l’air (son)", v: 340, Ns: [200, 500, 1000, 2000], lu: "m", fu: 1 },
        { n: "dans l’air (ultrasons)", v: 340, Ns: [20000, 40000], lu: "mm", fu: 1000 },
        { n: "dans l’eau (son)", v: 1500, Ns: [1000, 2000, 5000], lu: "m", fu: 1 },
      ];
      const mi = h.pick(MILIEUX), N = h.pick(mi.Ns), T = 1 / N, lam = mi.v / N, lamU = lam * mi.fu, fU = (x) => x >= 1000 ? `${tx(x / 1000, 0)}\\ ${m("kHz")}` : `${tx(x, 0)}\\ ${m("Hz")}`;
      const parT = h.int(0, 1) === 1, Tms = T * 1000;
      const don = parT ? `une période $T=${nb(Tms, 3)}\\ ${m("ms")}$` : `une fréquence $N=${fU(N)}$`;
      const unite = `$${m(mi.lu)}$`;
      const lamErr = parT ? mi.v / T : mi.v * N;      // v/T au lieu de v·T ; v·N au lieu de v/N
      const q1 = nombre(`Calculer la longueur d’onde $\\lambda$, en ${mi.lu}.`, lamU, TOL, mi.lu, parT ? "$\\lambda=v\\,T$, avec $T$ en secondes." : "$\\lambda=\\dfrac{v}{N}$, avec $N$ en hertz.",
        pieges(lamU, TOL, [
          { v: lamErr * mi.fu, fb: parT ? "Tu as divisé la célérité par la période. Pendant une période, l’onde parcourt $v\\times T$." : "Tu as multiplié la célérité par la fréquence. Une longueur d’onde est la célérité divisée par la fréquence.", erreur: parT ? "λ = v/T au lieu de v·T" : "λ = v·N au lieu de v/N" },
          { v: lam, fb: `Tu as laissé $\\lambda$ en mètres. La question demande des ${mi.lu}.`, erreur: "kHz, ms ou cm non convertis" },
          { v: parT ? mi.v * Tms * mi.fu : lamU * (N >= 1000 ? 1000 : 1), fb: parT ? "Tu as gardé la période en millisecondes : convertis-la en secondes." : "Tu as gardé la fréquence en kilohertz : convertis-la en hertz.", erreur: "kHz, ms ou cm non convertis" },
        ]), "λ = v/N");
      const v2 = h.pick([0.5, 2, 4]);
      /* la question 2 ne redemande ni la grandeur donnée, ni la longueur d'onde de la question 1 */
      const forme = parT ? h.pick([0, 2]) : h.pick([0, 1]);
      let q2, corr2;
      if (forme === 0) {
        /* la même source dans un autre milieu */
        const lam2 = (mi.v * v2) / N * mi.fu;
        q2 = nombre(`La même source est maintenant plongée dans un autre milieu où la célérité est $${nb(v2, 1)}$ fois celle d’avant. Que vaut $\\lambda$, en ${mi.lu} ?`, lam2, TOL, mi.lu, "La fréquence est celle de la source : elle ne change pas d’un milieu à l’autre.",
          pieges(lam2, TOL, [{ v: lamU, fb: "Tu as gardé la longueur d’onde d’avant. Elle dépend du milieu : $\\lambda=v/N$ avec une autre célérité.", erreur: "λ inchangée d’un milieu à l’autre" }, { v: lamU / v2, fb: "Tu as divisé par le facteur au lieu de multiplier : $\\lambda$ est proportionnelle à $v$ à $N$ fixée.", erreur: "λ = v·N au lieu de v/N" }]), "λ change avec le milieu, N ne change pas");
        corr2 = [{ tex: `\\lambda'=\\dfrac{v'}{N}=\\dfrac{${nb(mi.v * v2, 3)}}{${nb(N, 0)}}=${nb(lam2 / mi.fu, 6)}\\ ${m("m")}${mi.lu !== "m" ? `=${nb(lam2, 3)}\\ ${m(mi.lu)}` : ""}`, r: "la fréquence est celle de la source, la célérité est celle du nouveau milieu" }];
      } else if (forme === 1) {
        q2 = nombre("Quelle est la période $T$ de la source, en millisecondes ?", Tms, TOL, "ms", "$T=\\dfrac{1}{N}$, avec $N$ en hertz.",
          pieges(Tms, TOL, [{ v: T, fb: "Tu as laissé la période en secondes. La question demande des millisecondes.", erreur: "kHz, ms ou cm non convertis" }, { v: N, fb: "Tu as recopié la fréquence comme une période. La période est l’inverse de la fréquence.", erreur: "N et T confondues" }]), "T = 1/N");
        corr2 = [{ tex: `T=\\dfrac{1}{N}=\\dfrac{1}{${nb(N, 0)}}=${nb(T, 6)}\\ ${m("s")}=${nb(Tms, 3)}\\ ${m("ms")}`, r: "$N$ en hertz, puis des millisecondes" }];
      } else {
        q2 = nombre("Quelle est la fréquence $N$ de la source, en hertz ?", N, TOL, "Hz", "$N=\\dfrac{1}{T}$, avec $T$ en secondes.",
          pieges(N, TOL, [{ v: 1 / Tms, fb: "Tu as pris l’inverse de la période en millisecondes sans convertir. $T$ doit être en secondes.", erreur: "kHz, ms ou cm non convertis" }, { v: T, fb: "Tu as recopié la période en secondes comme une fréquence. La fréquence est l’inverse de la période.", erreur: "N et T confondues" }]), "N = 1/T");
        corr2 = [{ tex: `N=\\dfrac{1}{T}=\\dfrac{1}{${nb(T, 6)}}=${nb(N, 0)}\\ ${m("Hz")}`, r: "$T$ en secondes" }];
      }
      return {
        enonce: `<p>Une source émet une onde progressive sinusoïdale ${mi.n}, de célérité $v=${nb(mi.v, 3)}\\ ${UV}$, avec ${don}.</p>`,
        questions: [q1, q2],
        correction: [
          parT ? { tex: `\\lambda=v\\,T=${nb(mi.v, 3)}\\times${nb(T, 6)}=${nb(lam, 6)}\\ ${m("m")}`, r: "pendant une période, l’onde avance d’une longueur d’onde" } : { tex: `\\lambda=\\dfrac{v}{N}=\\dfrac{${nb(mi.v, 3)}}{${nb(N, 0)}}=${nb(lam, 6)}\\ ${m("m")}`, r: "avec $N$ en hertz" },
          { t: `Soit $\\lambda=${nb(lamU, 3)}\\ ${m(mi.lu)}$.` },
          ...corr2,
        ],
      };
    },
  },

  /* 3 : une photo de l'onde (document) : λ, v, retard */
  {
    id: "per-photo",
    titre: "Lire une photo de l’onde : λ, v, retard",
    niveau: 3,
    capacites: [...C("1.1.2.2", "1.1.2.3"), ...C("1.1.1.6")],
    erreurs: ["crêtes comptées au lieu des intervalles", "cote non divisée", "échelle oubliée", "τ/T pris pour τ", "d/T au lieu de d/λ", "kHz, ms ou cm non convertis", "v = λ/N au lieu de λ·N", "v/d au lieu de d/v"],
    gen(h) {
      const forme = h.int(0, 1);   // 0 : coupe verticale (2017 N, 2019 N) ; 1 : aspect de la cuve (2020 N)
      const t = tire(() => {
        const lam = h.pick([0.4, 0.5, 0.6, 0.8, 1.0, 1.2, 1.5, 2.0]), k = h.int(2, 4), N = h.pick([10, 20, 25, 40, 50]), mm = h.pick([2.5, 3.0, 3.5]), fe = h.pick([1, 1, 2, 0.5]);
        return { lam, k, N, mm, fe, n: Math.floor(mm - 0.25) + 1 };
      }, (s) => s.n >= s.k + 1 && Math.abs(s.lam * s.N / 100 * 1000 - Math.round(s.lam * s.N / 100 * 1000)) < 1e-9 && (s.fe === 1 || (s.lam * s.k / s.fe * 100) % 1 === 0));
      const { lam, k, N, mm, fe, n } = t;
      const fig = (lam * k) / fe;                       // la cote sur la figure, en cm
      const ech = fe === 1 ? "" : fe === 2 ? "échelle 1/2 : 1 cm sur la figure représente 2 cm" : "échelle 2/1 : 2 cm sur la figure représentent 1 cm";
      const texte = `${tx(fig, 2)} cm`;
      const svgf = forme === 0 ? svgCoupe({ m: mm, a: 0, k, texte, ech }) : svgCuve({ n: 4, a: 1, k: Math.min(k, 3), texte: `${tx((lam * Math.min(k, 3)) / fe, 2)} cm`, ech });
      const kk = forme === 0 ? k : Math.min(k, 3), figc = forme === 0 ? fig : (lam * kk) / fe;
      const v = (lam / 100) * N;
      const q1 = nombre("Déterminer la longueur d’onde $\\lambda$, en centimètres.", lam, TOL, "cm", "Combien d’intervalles entre deux crêtes la cote couvre-t-elle ?",
        pieges(lam, TOL, [
          { v: figc / (kk + 1) * fe, fb: "Tu as compté les crêtes au lieu des intervalles : entre deux crêtes extrêmes, il y a une crête de plus que d’intervalles.", erreur: "crêtes comptées au lieu des intervalles" },
          { v: figc * fe, fb: "Tu as pris la cote entière pour $\\lambda$. Elle couvre plusieurs intervalles : il faut la diviser par leur nombre.", erreur: "cote non divisée" },
          ...(fe === 1 ? [] : [{ v: figc / kk, fb: "Tu as oublié l’échelle de la figure : ce que tu lis sur la figure n’est pas la longueur réelle.", erreur: "échelle oubliée" }]),
        ]), "λ sur plusieurs intervalles, puis échelle");
      const q2 = nombre(`En déduire la célérité $v$ de l’onde, en $${UV}$.`, v, LU, "m·s⁻¹", "$v=\\lambda\\,N$, avec $\\lambda$ en mètres.",
        pieges(v, LU, [{ v: (lam / 100) / N, fb: "Tu as divisé la longueur d’onde par la fréquence. La célérité est $\\lambda\\times N$.", erreur: "v = λ/N au lieu de λ·N" }, { v: lam * N, fb: "Tu as gardé $\\lambda$ en centimètres : cela donne des $\\mathrm{cm\\cdot s^{-1}}$. Convertis en mètres.", erreur: "kHz, ms ou cm non convertis" }]), "v = λ·N");
      let q3, q4, corr;
      if (forme === 0) {
        /* M est le front de l'onde : τ en fonction de T, puis en millisecondes */
        q3 = nombre("Le point M est le front de l’onde. Exprimer le retard $\\tau$ de M sur S sous la forme $\\tau=x\\,T$ : que vaut $x$ ?", mm, { abs: 0.1 }, "", "Combien de longueurs d’onde y a-t-il entre S et M ? Chaque longueur d’onde représente une période de retard.",
          pieges(mm, { abs: 0.1 }, [{ v: mm * lam / 100 / (1 / N), fb: "Tu as calculé la distance SM divisée par la période : il faut la diviser par la longueur d’onde.", erreur: "d/T au lieu de d/λ" }, { v: mm / N * 1000, fb: "Tu as donné le retard en millisecondes à la place du nombre de périodes.", erreur: "τ/T pris pour τ" }]), "τ = (d/λ)·T");
        q4 = nombre("Calculer ce retard $\\tau$, en millisecondes.", (mm / N) * 1000, { rel: 0.04 }, "ms", "$\\tau=x\\,T$, avec $T=1/N$.",
          pieges((mm / N) * 1000, { rel: 0.04 }, [{ v: mm * 1000 / N / 1000, fb: "Tu as laissé le retard en secondes : la question demande des millisecondes.", erreur: "kHz, ms ou cm non convertis" }, { v: (1000 / N), fb: "Tu as donné une seule période. Le retard vaut $x$ périodes.", erreur: "τ/T pris pour τ" }]), "τ en millisecondes");
        corr = [{ tex: `\\lambda=\\dfrac{${nb(fig, 2)}\\times${nb(fe, 1)}}{${nb(k, 0)}}=${nb(lam, 2)}\\ ${m("cm")}`, r: `la cote couvre ${k} intervalles ; on applique l’échelle` }, { tex: `v=\\lambda\\,N=${nb(lam / 100, 4)}\\times${nb(N, 0)}=${nb(v, 3)}\\ ${UV}`, r: "$\\lambda$ en mètres" }, { tex: `\\tau=\\dfrac{SM}{v}=\\dfrac{SM}{\\lambda}\\,T=${nb(mm, 2)}\\,T=${nb((mm / N) * 1000, 1)}\\ ${m("ms")}`, r: "M est à $SM/\\lambda$ longueurs d’onde de S" }];
        return { enonce: `<p>On crée en un point S de la surface de l’eau une onde progressive sinusoïdale de fréquence $N=${nb(N, 0)}\\ ${m("Hz")}$. La figure représente une coupe verticale de la surface de l’eau à un instant $t$ ; le point M est le front de l’onde.${fe === 1 ? "" : " La cote indique la longueur mesurée sur la figure."}</p>`, figure: svgf, questions: [q1, q2, q3, q4], correction: corr };
      }
      const d = h.pick([2, 3, 4, 5]), vv = v, tau = d / 100 / vv, enT = (d / lam);
      q3 = nombre(`On considère un point M à la distance $d=${nb(d, 0)}\\ ${m("cm")}$ de S. Calculer le retard $\\tau$ de M sur S, en secondes.`, tau, LU, "s", "$\\tau=\\dfrac{d}{v}$, avec $d$ en mètres.",
        pieges(tau, LU, [{ v: d / vv, fb: "Tu as gardé $d$ en centimètres : convertis-le en mètres.", erreur: "kHz, ms ou cm non convertis" }, { v: vv / (d / 100), fb: "Tu as divisé la célérité par la distance. Un retard est la distance divisée par la célérité.", erreur: "v/d au lieu de d/v" }]), "τ = d/v");
      q4 = nombre("Exprimer ce retard en nombre de périodes : $\\tau=x\\,T$. Que vaut $x$ ?", enT, LU, "", "$x=\\dfrac{\\tau}{T}=\\dfrac{d}{\\lambda}$.",
        pieges(enT, LU, [{ v: tau, fb: "Tu as redonné le retard en secondes. Il faut le diviser par la période.", erreur: "τ/T pris pour τ" }, { v: d / 100 * N, fb: "Tu as multiplié $d$ par la fréquence sans diviser par la célérité. Pense à $d/\\lambda$.", erreur: "d/T au lieu de d/λ" }]), "τ en périodes");
      corr = [{ tex: `\\lambda=\\dfrac{${nb(figc, 2)}\\times${nb(fe, 1)}}{${nb(kk, 0)}}=${nb(lam, 2)}\\ ${m("cm")}`, r: `la cote couvre ${kk} intervalles ; on applique l’échelle` }, { tex: `v=\\lambda\\,N=${nb(lam / 100, 4)}\\times${nb(N, 0)}=${nb(v, 3)}\\ ${UV}`, r: "$\\lambda$ en mètres" }, { tex: `\\tau=\\dfrac{d}{v}=\\dfrac{${nb(d / 100, 3)}}{${nb(v, 3)}}=${nb(tau, 4)}\\ ${m("s")}`, r: "$d$ en mètres" }, { tex: `x=\\dfrac{d}{\\lambda}=\\dfrac{${nb(d, 0)}}{${nb(lam, 2)}}=${nb(enT, 2)}`, r: "le retard en périodes" }];
      return { enonce: `<p>Une pointe S crée à la surface de l’eau une onde progressive sinusoïdale de fréquence $N=${nb(N, 0)}\\ ${m("Hz")}$. La figure reproduit l’aspect de la surface de l’eau à un instant $t_1$ ; les lignes circulaires représentent les crêtes.${fe === 1 ? "" : " La cote indique la longueur mesurée sur la figure."}</p>`, figure: svgf, questions: [q1, q2, q3, q4], correction: corr };
    },
  },

  /* 4 : le film d'un point (forme 2022 R) */
  {
    id: "per-film",
    titre: "Le film d’un point : T, N, retard, célérité, longueur d’onde",
    niveau: 3,
    capacites: C("1.1.2.1", "1.1.2.3", "1.1.1.5"),
    erreurs: ["demi-période prise pour la période", "deux périodes prises pour une", "retard lu au premier maximum", "distance L prise pour λ", "kHz, ms ou cm non convertis", "rapport inversé"],
    gen(h) {
      const t = tire(() => {
        const T = h.pick([10, 20, 20, 40]), tau = h.pick([5, 10, 15]), L = h.pick([1.5, 2.0, 2.5, 3.0, 5.0]);
        return { T, tau, L };
      }, (s) => { const v = (s.L / 100) / (s.tau / 1000); return s.T !== s.tau && v <= 6 && v >= 0.2 && Math.abs(v * 4 - Math.round(v * 4)) < 1e-9; });
      const { T, tau, L } = t, tmax = Math.max(50, Math.ceil((tau + 1.25 * T + 5) / 10) * 10);   // le second maximum (τ + 5T/4) tient dans le cadre, avec une marge
      const N = 1000 / T, v = (L / 100) / (tau / 1000), lam = v * (T / 1000) * 100;
      const q1 = nombre("Déterminer la période $T$ de l’onde, en millisecondes.", T, LU, "ms", "Compare deux instants où M est dans le même état, par exemple deux maximums consécutifs.",
        pieges(T, LU, [{ v: T / 2, fb: "Tu as pris la durée d’un maximum au minimum, une demi-période. $T$ va d’un maximum au maximum suivant.", erreur: "demi-période prise pour la période" }, { v: 2 * T, fb: "Tu as pris deux périodes pour une. Une période va d’un maximum au maximum suivant.", erreur: "deux périodes prises pour une" }]), "T lue d’un maximum au suivant");
      const q2 = nombre("En déduire la fréquence $N$ de l’onde, en hertz.", N, LU, "Hz", "$N=\\dfrac{1}{T}$, avec $T$ en secondes.",
        pieges(N, LU, [{ v: N / 1000, fb: "Tu as pris l’inverse de $T$ en millisecondes sans convertir. $T$ doit être en secondes.", erreur: "kHz, ms ou cm non convertis" }]), "N = 1/T");
      const q3 = nombre("Lire sur la courbe le retard temporel $\\tau$ de M par rapport à S, en millisecondes.", tau, LU, "ms", "Le retard est la durée pendant laquelle M reste immobile avant de bouger.",
        pieges(tau, LU, [{ v: tau + T / 4, fb: "Tu as lu l’instant du premier maximum. Le retard est l’instant où M se met à bouger, le début du mouvement.", erreur: "retard lu au premier maximum" }]), "τ lu au début du mouvement");
      const q4 = nombre(`$L=${nb(L, 1)}\\ ${m("cm")}$ est la distance de M à la source. Calculer la célérité $v$, en $${UV}$.`, v, LU, "m·s⁻¹", "$v=\\dfrac{L}{\\tau}$, avec $L$ en mètres et $\\tau$ en secondes.",
        pieges(v, LU, [{ v: L / tau, fb: "Tu as écrit $L$ en centimètres divisés par des millisecondes sans convertir. Convertis en mètres et en secondes.", erreur: "kHz, ms ou cm non convertis" }, { v: (tau / 1000) / (L / 100), fb: "Tu as divisé le retard par la distance. Une célérité est une distance divisée par une durée.", erreur: "rapport inversé" }]), "v = L/τ");
      const q5 = nombre("Calculer la longueur d’onde $\\lambda$, en centimètres.", lam, LU, "cm", "$\\lambda=v\\,T$ : la distance parcourue pendant une période.",
        pieges(lam, LU, [{ v: L, fb: "Tu as pris la distance de M à la source pour la longueur d’onde. $\\lambda$ est la distance parcourue pendant une période : $v\\,T$.", erreur: "distance L prise pour λ" }, { v: lam * 10, fb: "Tu as écrit la période avec une puissance de dix fausse. Convertis $T$ en secondes avec soin.", erreur: "kHz, ms ou cm non convertis" }]), "λ = v·T");
      return {
        enonce: `<p>On crée à un instant choisi comme origine des dates $t=0$, en un point S de la surface de l’eau, une onde mécanique progressive sinusoïdale. La courbe représente les variations en fonction du temps de l’élongation $y_M$ d’un point M situé à la distance $L=${nb(L, 1)}\\ ${m("cm")}$ de S.</p>`,
        figure: svgFilm({ tau, T, tmax }),
        questions: [q1, q2, q3, q4, q5],
        correction: [
          { t: `La période se lit d’un maximum au suivant : $T=${nb(T, 0)}\\ ${m("ms")}$.` },
          { tex: `N=\\dfrac{1}{T}=\\dfrac{1}{${nb(T / 1000, 3)}}=${nb(N, 1)}\\ ${m("Hz")}`, r: "$T$ en secondes" },
          { tex: `\\tau=${nb(tau, 0)}\\ ${m("ms")}`, r: "M est immobile jusqu’à cet instant" },
          { tex: `v=\\dfrac{L}{\\tau}=\\dfrac{${nb(L / 100, 3)}}{${nb(tau / 1000, 3)}}=${nb(v, 2)}\\ ${UV}`, r: "$L$ en mètres, $\\tau$ en secondes" },
          { tex: `\\lambda=v\\,T=${nb(v, 2)}\\times${nb(T / 1000, 3)}=${nb(lam / 100, 4)}\\ ${m("m")}=${nb(lam, 2)}\\ ${m("cm")}`, r: "la distance parcourue pendant une période" },
        ],
      };
    },
  },

  /* 5 : la diffraction : condition, même ouverture, profils, document, montage */
  {
    id: "per-diffraction",
    titre: "Diffraction : condition, document, montage",
    niveau: 2,
    capacites: C("1.1.2.4", "1.1.2.5", "1.1.2.7", "1.1.2.8"),
    erreurs: ["condition de diffraction inversée", "petite ouverture, faisceau fin", "l’ouverture décide seule", "la diffraction change λ, N ou v", "récepteur sur l’axe ou devant l’ouverture", "étalement maximal quand a est proche de λ", "crêtes comptées au lieu des intervalles"],
    gen(h) {
      const forme = h.int(0, 4);
      if (forme === 0) {
        /* a et λ tirés (ou N et v) : la diffraction est-elle nette ? */
        const lamv = h.int(0, 1) === 1;
        /* seuls les cas nets (a ≤ λ) ou nettement larges (a ≥ 4 λ) : la leçon montre un étalement marqué jusqu'à 2,35 λ */
        const net = (u) => u.a <= u.lam + 1e-9 || u.a / u.lam >= 4 - 1e-9;
        const c = lamv ? h.pick([{ a: 2.0, lam: 0.5 }, { a: 4.0, lam: 0.5 }, { a: 0.5, lam: 2.0 }, { a: 1.0, lam: 2.0 }, { a: 3.0, lam: 3.0 }, { a: 5.0, lam: 1.0 }, { a: 1.0, lam: 1.0 }].filter(net))
          : tire(() => { const N = h.pick([10, 25, 50]), lam = (0.25 / N) * 100; return { N, lam, a: h.pick([0.5, 1.0, 2.0, 2.5, 4.0]) }; }, net);
        const nette = c.a <= c.lam;
        const ok = nette ? "l’onde s’étale nettement derrière l’ouverture" : "l’onde traverse l’ouverture en s’étalant peu";
        const faux = nette
          ? [{ t: "l’onde traverse l’ouverture en s’étalant peu", fb: "C’est l’inverse : $a \\leqslant \\lambda$ est la condition d’une diffraction nette.", erreur: "condition de diffraction inversée" }, { t: "l’onde se resserre en un mince faisceau", fb: "Une petite ouverture n’affine pas le faisceau d’une onde : elle l’étale, comme une source ponctuelle.", erreur: "petite ouverture, faisceau fin" }]
          : [{ t: "l’onde s’étale nettement derrière l’ouverture", fb: "L’ouverture est large devant $\\lambda$ : la condition $a \\leqslant \\lambda$ n’est pas remplie.", erreur: "condition de diffraction inversée" }, { t: "l’onde se resserre en un mince faisceau", fb: "L’onde ne se resserre pas : elle traverse l’ouverture sans changer beaucoup de largeur.", erreur: "petite ouverture, faisceau fin" }];
        const don = lamv ? `une ouverture de largeur $a=${nb(c.a, 1)}\\ ${m("cm")}$ et des crêtes espacées de $${nb(c.lam, 2)}\\ ${m("cm")}$` : `une ouverture de largeur $a=${nb(c.a, 1)}\\ ${m("cm")}$ ; la fréquence est $N=${nb(c.N, 0)}\\ ${m("Hz")}$ et la célérité $v=${nb(0.25, 2)}\\ ${UV}$`;
        return {
          enonce: `<p>Une onde progressive sinusoïdale arrive sur une paroi percée d’une ouverture. On donne ${don}.</p>`,
          questions: [qcm(h, lamv ? "Derrière l’ouverture…" : "On commence par calculer $\\lambda$. Derrière l’ouverture…", ok, faux, "condition a ≤ λ")],
          correction: [{ t: lamv ? `$a=${nb(c.a, 1)}\\ ${m("cm")}$ est ${nette ? "inférieure ou égale" : "supérieure"} à $\\lambda=${nb(c.lam, 2)}\\ ${m("cm")}$.` : `$\\lambda=\\dfrac{v}{N}=${nb(c.lam, 2)}\\ ${m("cm")}$ : $a=${nb(c.a, 1)}\\ ${m("cm")}$ est ${nette ? "inférieure ou égale" : "supérieure"} à $\\lambda$.` }, { t: `Donc ${ok}.` }],
        };
      }
      if (forme === 1) {
        /* la même ouverture, deux longueurs d'onde */
        /* a ≠ λ2 : sinon « devient égale à la largeur de l'ouverture » serait aussi vrai que « reste égale à λ2 » */
        const { a, l1, l2 } = tire(() => ({ a: h.pick([1.0, 2.0, 3.0]), l1: h.pick([0.5, 1.0]), l2: h.pick([2.0, 3.0, 4.0]) }), (u) => u.a !== u.l2);
        return {
          enonce: `<p>Une même ouverture de largeur $a=${nb(a, 1)}\\ ${m("cm")}$ est éclairée successivement par deux ondes à la surface de l’eau : la première a des crêtes espacées de $${nb(l1, 2)}\\ ${m("cm")}$, la seconde de $${nb(l2, 2)}\\ ${m("cm")}$.</p>`,
          questions: [qcm(h, "Quelle onde est la plus diffractée par cette ouverture ?", "la seconde, de longueur d’onde $" + nb(l2, 2) + "\\ " + m("cm") + "$",
            [{ t: "la première, de longueur d’onde $" + nb(l1, 2) + "\\ " + m("cm") + "$", fb: "L’ouverture est plus étroite devant la seconde onde : c’est elle que la diffraction étale le plus.", erreur: "petite ouverture, faisceau fin" }, { t: "les deux autant : l’ouverture est la même", fb: "Tu fais décider l’ouverture seule. La condition compare $a$ et $\\lambda$ : ce qui compte, c’est le rapport $a/\\lambda$.", erreur: "l’ouverture décide seule" }], "a/λ décide de l’étalement"),
          qcm(h, "Derrière l’ouverture, la longueur d’onde de la seconde onde…", `reste égale à $${nb(l2, 2)}\\ ${m("cm")}$`,
            [{ t: "devient plus petite, car l’onde passe par une ouverture étroite", fb: "La longueur d’onde ne change pas : $\\lambda=v/N$, avec la célérité et la fréquence inchangées.", erreur: "la diffraction change λ, N ou v" }, { t: `devient égale à la largeur de l’ouverture, $${nb(a, 1)}\\ ${m("cm")}$`, fb: "Tu fais décider l’ouverture seule. L’ouverture change la forme de l’onde, pas sa longueur d’onde.", erreur: "l’ouverture décide seule" }], "l’onde diffractée garde λ")],
          correction: [{ tex: `\\dfrac{a}{\\lambda_1}=${nb(a / l1, 2)}\\qquad \\dfrac{a}{\\lambda_2}=${nb(a / l2, 2)}`, r: "la diffraction est d’autant plus marquée que ce rapport est petit" }, { t: "La fréquence, la longueur d’onde et la célérité d’une onde diffractée sont celles de l’onde incidente." }],
        };
      }
      if (forme === 2) {
        /* profils d'amplitude à apparier aux fentes */
        const as = h.melange([5, 10, 20]), lam = 8.5;
        const ix = [0, 1, 2], cl = h.pick(["la fente la plus étroite", "la fente la plus large"]);
        const aCible = cl === "la fente la plus étroite" ? 5 : 20, pc = as.indexOf(aCible);
        return {
          enonce: `<p>On étudie la diffraction d’ultrasons de longueur d’onde $\\lambda=${nb(lam, 1)}\\ ${m("mm")}$ par trois fentes de largeurs $5$, $10$ et $20\\ ${m("mm")}$. Les trois profils d’amplitude reçue en fonction de l’angle sont tracés dans un ordre quelconque.</p>`,
          figure: svgProfils({ as, lam }),
          questions: [qcm(h, `Quel profil correspond à ${cl}, de ${aCible} mm ?`, `le profil (${"ABC"[pc]})`,
            ix.filter((j) => j !== pc).map((j) => ({ t: `le profil (${"ABC"[j]})`, fb: `Le profil (${"ABC"[j]}) est celui de la fente de ${as[j]} mm. Le profil le plus large est celui de la fente la plus étroite devant $\\lambda$ ; le plus resserré, celui de la plus large.`, erreur: cl === "la fente la plus étroite" ? "petite ouverture, faisceau fin" : "étalement maximal quand a est proche de λ" })), "profil et largeur de fente")],
          correction: [{ t: `Plus la fente est étroite devant $\\lambda$, plus le profil est large ; avec $a=${aCible}\\ ${m("mm")}$ et $\\lambda=${nb(lam, 1)}\\ ${m("mm")}$, c’est le profil (${"ABC"[pc]}).` }],
        };
      }
      if (forme === 3) {
        /* un document : la cuve, la longueur d'onde avant et après la paroi */
        const lam = h.pick([0.5, 1.0, 1.5]), a = lam * h.pick([0.5, 1.0]), k1 = lam >= 1.5 ? 2 : h.int(2, 3), k2 = lam === 0.5 ? h.int(2, 3) : h.int(1, 2);   // λ = 0,5 : une cote de 1 intervalle ferait 20 px, moins que son étiquette
        const t1 = `${nb(k1 * lam, 2).replace("{,}", ",")} cm`, t2 = `${nb(k2 * lam, 2).replace("{,}", ",")} cm`;
        const l1 = (k1 * lam) / k1, l2 = (k2 * lam) / k2;
        return {
          enonce: `<p>La photo montre une cuve à ondes vue de dessus : des crêtes droites arrivent sur une paroi percée d’une ouverture de largeur $a=${nb(a, 2)}\\ ${m("cm")}$. Une cote est tracée devant la paroi, une autre derrière.</p>`,
          figure: svgParoi({ a, lam, k1, k2, texte1: t1, texte2: t2 }),
          questions: [
            nombre("Déterminer la longueur d’onde $\\lambda_1$ avant la paroi, en centimètres.", l1, TOL, "cm", "Divise la cote par le nombre d’intervalles qu’elle couvre.", pieges(l1, TOL, [{ v: k1 * lam / (k1 + 1), fb: "Tu as compté les crêtes au lieu des intervalles.", erreur: "crêtes comptées au lieu des intervalles" }]), "λ avant la paroi"),
            nombre("Déterminer la longueur d’onde $\\lambda_2$ derrière la paroi, en centimètres.", l2, TOL, "cm", "Même geste, avec la cote de derrière, mesurée le long de l’axe.", pieges(l2, TOL, [{ v: a, fb: "Tu as pris la largeur de l’ouverture pour la longueur d’onde derrière la paroi.", erreur: "l’ouverture décide seule" }]), "λ après la paroi"),
            qcm(h, "En comparant $\\lambda_1$ et $\\lambda_2$ :", "la longueur d’onde est la même des deux côtés",
              [{ t: "la longueur d’onde est plus petite derrière la paroi", fb: "Les deux longueurs d’onde sont égales : la diffraction ne change pas $\\lambda$.", erreur: "la diffraction change λ, N ou v" }, { t: "la longueur d’onde est plus grande derrière la paroi", fb: "Les deux longueurs d’onde sont égales : la diffraction ne change pas $\\lambda$.", erreur: "la diffraction change λ, N ou v" }], "l’onde diffractée garde λ")],
          correction: [{ tex: `\\lambda_1=\\dfrac{${t1.replace(",", "{,}").replace(" cm", "")}}{${k1}}=${nb(l1, 2)}\\ ${m("cm")}`, r: `la cote couvre ${k1} intervalles` }, { tex: `\\lambda_2=\\dfrac{${t2.replace(",", "{,}").replace(" cm", "")}}{${k2}}=${nb(l2, 2)}\\ ${m("cm")}`, r: "même longueur d’onde derrière la paroi" }, { t: "La diffraction ne modifie ni la fréquence, ni la longueur d’onde, ni la célérité." }],
        };
      }
      /* le montage : ultrasons ou son */
      const us = h.int(0, 1) === 0;
      const N = us ? 40000 : h.pick([2000, 4000]), v = 340, lam = v / N, lamMm = lam * 1000;
      const sources = us ? { e: "un émetteur d’ultrasons", r: "un récepteur d’ultrasons", o: "un oscilloscope" } : { e: "un haut-parleur", r: "un microphone", o: "un oscilloscope" };
      const fentes = us ? [5, 20, 40] : [5, 30, 60], unit = us ? "mm" : "cm", fOk = fentes[0];
      return {
        enonce: `<p>On veut mettre en évidence la diffraction ${us ? "d’ultrasons" : "d’un son"} de fréquence $N=${nb(N / 1000, 0)}\\ ${m("kHz")}$ par une fente, avec ${sources.e}, ${sources.r} et ${sources.o}. La célérité vaut $v=${nb(v, 0)}\\ ${UV}$.</p>`,
        questions: [
          qcm(h, "Pour comparer plusieurs directions derrière la fente, on place le récepteur…", "sur un arc de cercle derrière la fente",
            [{ t: "sur l’axe derrière la fente", fb: "Une seule direction ne montre pas l’étalement : il faut comparer plusieurs directions.", erreur: "récepteur sur l’axe ou devant l’ouverture" }, { t: "contre la fente, face à la source", fb: "Devant la fente, face à la source, le récepteur mesure l’onde incidente, pas l’onde diffractée.", erreur: "récepteur sur l’axe ou devant l’ouverture" }], "placer le récepteur"),
          qcm(h, "Quelle largeur de fente choisir pour observer nettement la diffraction ?", `une fente de $${nb(fOk, 0)}\\ ${m(unit)}$`,
            fentes.slice(1).map((f) => ({ t: `une fente de $${nb(f, 0)}\\ ${m(unit)}$`, fb: `La fente de $${nb(f, 0)}\\ ${m(unit)}$ est plus large que la longueur d’onde : la condition $a \\leqslant \\lambda$ n’est pas remplie.`, erreur: "condition de diffraction inversée" })), "choisir la fente"),
        ],
        correction: [{ tex: `\\lambda=\\dfrac{v}{N}=\\dfrac{${nb(v, 0)}}{${nb(N, 0)}}=${nb(lam, 5)}\\ ${m("m")}=${nb(us ? lamMm : lamMm / 10, 1)}\\ ${m(unit)}`, r: "la longueur d’onde de l’onde" }, { t: "Le récepteur se déplace sur un arc de cercle derrière la fente, et la fente doit être inférieure ou égale à $\\lambda$." }],
      };
    },
  },

  /* 6 : milieu dispersif */
  {
    id: "per-dispersif",
    titre: "Un milieu, deux fréquences",
    niveau: 1,
    capacites: C("1.1.2.6"),
    erreurs: ["la fréquence change dans un milieu dispersif", "v constante du milieu, quelle que soit N", "longueur d’onde qui change prise pour dispersion", "kHz, ms ou cm non convertis"],
    gen(h) {
      const disp = h.int(0, 1) === 1, c = h.pick([[10, 20], [10, 40], [20, 40]]), N1 = c[0], N2 = c[1];
      const v1 = 0.20, v2 = disp ? Number((v1 * h.pick([1.2, 1.5])).toFixed(3)) : v1;
      const l1 = (v1 / N1) * 100, l2 = (v2 / N2) * 100;
      const qa = nombre(`Calculer la célérité $v_1$ à $${nb(N1, 0)}\\ ${m("Hz")}$, en $${UV}$.`, v1, TOL, "m·s⁻¹", "$v=\\lambda\\,N$, avec $\\lambda$ en mètres.", pieges(v1, TOL, [{ v: l1 * N1, fb: "Tu as gardé la longueur d’onde en centimètres : cela donne des $\\mathrm{cm\\cdot s^{-1}}$.", erreur: "kHz, ms ou cm non convertis" }]), "v = λ·N");
      const qb = nombre(`Calculer la célérité $v_2$ à $${nb(N2, 0)}\\ ${m("Hz")}$, en $${UV}$.`, v2, TOL, "m·s⁻¹", "Même relation, avec la seconde mesure.", pieges(v2, TOL, [{ v: l2 * N2, fb: "Tu as gardé la longueur d’onde en centimètres : cela donne des $\\mathrm{cm\\cdot s^{-1}}$.", erreur: "kHz, ms ou cm non convertis" }, ...(disp ? [{ v: v1, fb: "Tu as recopié la célérité de la première mesure. Calcule-la avec la seconde longueur d’onde.", erreur: "v constante du milieu, quelle que soit N" }] : [])]), "v = λ·N");
      const q3 = disp
        ? qcm(h, "Ce milieu est…", "dispersif : la célérité dépend de la fréquence",
          [{ t: "non dispersif : la célérité est la même", fb: "Les deux célérités sont différentes : la célérité dépend de la fréquence, le milieu est dispersif.", erreur: "v constante du milieu, quelle que soit N" }, { t: "non dispersif : la fréquence est celle de la source", fb: "La fréquence est celle de la source dans tout milieu, dispersif ou non : elle ne dit rien de la célérité. Ce qui décide, c’est la célérité aux deux fréquences : elle a changé.", erreur: "v constante du milieu, quelle que soit N" }], "reconnaître un milieu dispersif")
        : qcm(h, "Ce milieu est…", "non dispersif : la célérité est la même aux deux fréquences",
          [{ t: "dispersif : la longueur d’onde change avec la fréquence", fb: "La longueur d’onde change dans tout milieu quand la fréquence change : $\\lambda=v/N$. Ce qui définit un milieu dispersif, c’est une célérité qui change.", erreur: "longueur d’onde qui change prise pour dispersion" }, { t: "dispersif : la fréquence a changé en chemin", fb: "La fréquence est fixée par la source : elle ne change pas en chemin.", erreur: "la fréquence change dans un milieu dispersif" }], "reconnaître un milieu non dispersif");
      return {
        enonce: `<p>Dans une même cuve, on mesure la longueur d’onde de l’onde créée par un vibreur : $\\lambda_1=${nb(l1, 2)}\\ ${m("cm")}$ à la fréquence $N_1=${nb(N1, 0)}\\ ${m("Hz")}$, puis $\\lambda_2=${nb(l2, 2)}\\ ${m("cm")}$ à $N_2=${nb(N2, 0)}\\ ${m("Hz")}$.</p>`,
        questions: [qa, qb, q3],
        correction: [{ tex: `v_1=\\lambda_1\\,N_1=${nb(l1 / 100, 4)}\\times${nb(N1, 0)}=${nb(v1, 3)}\\ ${UV}`, r: "$\\lambda$ en mètres" }, { tex: `v_2=\\lambda_2\\,N_2=${nb(l2 / 100, 4)}\\times${nb(N2, 0)}=${nb(v2, 3)}\\ ${UV}`, r: "$\\lambda$ en mètres" }, { t: disp ? "Les célérités sont différentes : un milieu où la célérité dépend de la fréquence est dispersif." : "Les célérités sont égales : la célérité ne dépend pas de la fréquence, le milieu est non dispersif." }],
      };
    },
  },

  /* 7 : état de vibration de deux points (SVT) */
  {
    id: "per-phase",
    titre: "Deux points de la corde : en phase, en opposition de phase ?",
    niveau: 1,
    filieres: ["SVT"],
    capacites: ["pc-svt 1.1.1.6"],
    erreurs: ["entier plus demi pris pour la concordance", "aucun cas particulier", "quart de longueur d’onde pris pour l’opposition", "nombre entier de λ pris pour l’opposition", "quart de longueur d’onde pris pour la concordance"],
    gen(h) {
      const parTau = h.int(0, 1) === 1, v = 4.0;
      const t = tire(() => {
        const lam = h.pick([0.5, 1.0, 1.5, 2.0, 4.0]), type = h.int(0, 2), k = h.int(1, 4);
        const d = type === 0 ? k * lam : type === 1 ? (2 * k + 1) * lam / 2 : (k + 0.25) * lam;
        return { lam, type, k, d };
      }, (s) => s.d <= 12 && (s.d * 100) % 1 === 0 && (!parTau || Math.abs((s.d / v) * 10000 - Math.round((s.d / v) * 10000)) < 1e-6));   // τ s'affiche en quatre décimales au plus : d = v·τ exactement
      const { lam, type, d } = t;
      const don = parTau ? `Une onde progressive sinusoïdale se propage le long d’une corde, à la célérité $v=${nb(v, 1)}\\ ${UV}$ ; sa longueur d’onde est $\\lambda=${nb(lam, 2)}\\ ${m("m")}$. Deux points M et N de la corde sont atteints par l’onde à $${nb(d / v, 4)}\\ ${m("s")}$ d’écart.` : `Une onde progressive sinusoïdale se propage le long d’une corde ; sa longueur d’onde est $\\lambda=${nb(lam, 2)}\\ ${m("m")}$. Deux points M et N de la corde sont distants de $d=${nb(d, 2)}\\ ${m("m")}$.`;
      const ok = type === 0 ? "en phase" : type === 1 ? "en opposition de phase" : "ni en phase, ni en opposition de phase";
      const faux = ["en phase", "en opposition de phase", "ni en phase, ni en opposition de phase"].filter((x) => x !== ok).map((x) => ({
        t: x,
        fb: type === 1 && x === "en phase" ? "Tu as pris un entier plus une demie pour une concordance. En phase, $d$ est un nombre entier de $\\lambda$."
          : type === 0 && x === "en opposition de phase" ? "Tu as pris un nombre entier de $\\lambda$ pour une opposition. En opposition, $d=(2k+1)\\lambda/2$."
          : type === 2 ? "Ici $d/\\lambda$ n’est ni un entier, ni un entier plus une demie : aucun des deux cas particuliers."
            : "Un cas particulier s’applique : calcule $d/\\lambda$ et compare-le à un entier, puis à un entier plus une demie.",
        erreur: type === 2 ? (x === "en phase" ? "quart de longueur d’onde pris pour la concordance" : "quart de longueur d’onde pris pour l’opposition")
          : x === "ni en phase, ni en opposition de phase" ? "aucun cas particulier"
            : type === 1 ? "entier plus demi pris pour la concordance" : "nombre entier de λ pris pour l’opposition",
      }));
      return {
        enonce: `<p>${don}</p>`,
        questions: [qcm(h, "Les points M et N vibrent…", ok, faux, "en phase ou en opposition de phase")],
        correction: [...(parTau ? [{ tex: `d=v\\,\\tau=${nb(v, 1)}\\times${nb(d / v, 4)}=${nb(d, 2)}\\ ${m("m")}`, r: "la distance se déduit du retard" }] : []), { tex: `\\dfrac{d}{\\lambda}=\\dfrac{${nb(d, 2)}}{${nb(lam, 2)}}=${nb(d / lam, 2)}`, r: "on compare la distance à $\\lambda$" }, { t: `Donc les points M et N vibrent ${ok}.` }],
      };
    },
  },

  /* 8 : un problème sur la diffraction */
  {
    id: "per-probleme",
    titre: "Problème : ultrasons et fente",
    niveau: 3,
    capacites: C("1.1.2.3", "1.1.2.4"),
    erreurs: ["inégalité retournée", "v·a au lieu de v/a", "kHz, ms ou cm non convertis", "τ/T pris pour τ"],
    gen(h) {
      const a = h.pick([4, 5, 8, 10]), v = 340, Nmax = v / (a / 1000), Nrf = h.pick([20000, 40000]), d = h.pick([0.17, 0.34, 0.51]);
      const lam = v / Nrf, enT = d / lam;
      const q1 = qcm(h, "La diffraction est nette si $a \\leqslant \\lambda$. En écrivant $\\lambda=v/N$, la fréquence $N$ doit vérifier…", "$N \\leqslant \\dfrac{v}{a}$",
        [{ t: "$N \\geqslant \\dfrac{v}{a}$", fb: "Tu as retourné l’inégalité : $\\lambda=v/N$ grandit quand $N$ diminue, donc $a \\leqslant v/N$ donne $N \\leqslant v/a$.", erreur: "inégalité retournée" }, { t: "$N \\geqslant v \\times a$", fb: "Tu as multiplié $v$ par $a$, et l’inégalité est retournée. De $a \\leqslant v/N$, on tire $N \\leqslant v/a$.", erreur: "v·a au lieu de v/a" }], "condition sur la fréquence");
      const q2 = nombre(`Calculer la valeur limite de $N$, en kilohertz, pour une fente de largeur $a=${nb(a, 0)}\\ ${m("mm")}$ et $v=${nb(v, 0)}\\ ${UV}$.`, Nmax / 1000, TOL, "kHz", "Utilise la condition trouvée, avec $a$ en mètres.",
        pieges(Nmax / 1000, TOL, [{ v: Nmax, fb: "Tu as gardé la fréquence en hertz : la question demande des kilohertz.", erreur: "kHz, ms ou cm non convertis" }, { v: (v * a / 1000) / 1000, fb: "Tu as multiplié la célérité par la largeur. La fréquence maximale est $v/a$.", erreur: "v·a au lieu de v/a" }, { v: v / a / 1000, fb: "Tu as gardé $a$ en millimètres. Convertis-la en mètres.", erreur: "kHz, ms ou cm non convertis" }]), "N max = v/a");
      const q3 = nombre(`Un récepteur est placé à $d=${nb(d, 2)}\\ ${m("m")}$ de l’émetteur, qui émet à $N=${nb(Nrf / 1000, 0)}\\ ${m("kHz")}$. Quel est le retard $\\tau$ du récepteur, en nombre de périodes ?`, enT, TOL, "", "$\\tau=\\dfrac{d}{\\lambda}\\,T$ : combien de longueurs d’onde entre l’émetteur et le récepteur ?",
        pieges(enT, TOL, [{ v: d / v, fb: "Tu as donné le retard en secondes. La question demande un nombre de périodes : $d/\\lambda$.", erreur: "τ/T pris pour τ" }, { v: d * Nrf / 1000 / v, fb: "Tu as gardé la fréquence en kilohertz dans $d\\,N/v$. Convertis-la en hertz.", erreur: "kHz, ms ou cm non convertis" }]), "τ en périodes");
      return {
        enonce: `<p>Un émetteur d’ultrasons éclaire une fente de largeur $a=${nb(a, 0)}\\ ${m("mm")}$. La célérité des ultrasons dans l’air est $v=${nb(v, 0)}\\ ${UV}$.</p>`,
        questions: [q1, q2, q3],
        correction: [{ tex: `a\\leqslant\\lambda=\\dfrac{v}{N}\\ \\Rightarrow\\ N\\leqslant\\dfrac{v}{a}`, r: "la condition de diffraction, écrite avec la fréquence" }, { tex: `N_{\\max}=\\dfrac{${nb(v, 0)}}{${nb(a / 1000, 3)}}=${nb(Nmax, 0)}\\ ${m("Hz")}=${nb(Nmax / 1000, 1)}\\ ${m("kHz")}`, r: "$a$ en mètres" }, { tex: `\\lambda=\\dfrac{v}{N}=${nb(lam, 5)}\\ ${m("m")}\\quad\\Rightarrow\\quad \\dfrac{\\tau}{T}=\\dfrac{d}{\\lambda}=${nb(enT, 1)}`, r: "le retard compté en périodes" }],
      };
    },
  },
];
