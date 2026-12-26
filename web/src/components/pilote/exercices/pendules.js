// @ts-nocheck
/**
 * Les 8 gabarits d'exercices de la leçon « Les pendules : torsion, pesant et simple » (plan : docs/refonte/specs/pendules.md §7).
 * Chaque réponse est calculée par le code ; si une erreur classique tombe dans la
 * tolérance de la réponse, le tirage entier est refait (`trop`) : elle ne peut pas être notée juste. Tolérance : 2 % pour un calcul,
 * 12 % pour ce qui se lit sur une figure, 15 % pour ce qui se calcule depuis cette lecture, 5 % pour une moyenne de mesures.
 *
 * Capacités : 1.4.4.x en SM et en PC, mêmes numéros. Rien en SVT.
 */
import { frTex } from "./nombre.js";
import { periode, simple, thSolide } from "../pendules-outils.js";

const TOL = { rel: 0.02 }, LU = { rel: 0.12 }, CL = { rel: 0.15 };
const PI = Math.PI;
const capa = (...n) => n.flatMap((k) => [`pc-sm 1.4.4.${k}`, `pc-pc 1.4.4.${k}`]);

const u = (s) => `\\ \\mathrm{${s}}`;
/** écriture scientifique, avec « = » ou « ≈ » */
const sci = (x) => { const e = Math.floor(Math.log10(Number(x.toPrecision(3))) + 1e-9), m = x / 10 ** e; if (e === 0) return eg(x); return `${eg(m)}\\times10^{${e}}`; };
/** un coefficient devant une lettre : 1 ne s’écrit pas */
const co = (x) => (x === 1 ? "" : `${netT(x)}\\,`);
const NMR = u("N\\cdot m\\cdot rad^{-1}"), NPM = u("N\\cdot m^{-1}"), S2 = u("s^{-2}");
const RS = u("rad\\cdot s^{-1}"), RS2 = u("rad\\cdot s^{-2}"), MS = u("m\\cdot s^{-1}"), MS2 = u("m\\cdot s^{-2}"), NM = u("N\\cdot m"), KG = u("kg"), KM2 = u("kg\\cdot m^2"), N = u("N"), M = u("m"), SEC = u("s"), RAD = u("rad"), CM = u("cm");
const uRS = "rad·s⁻¹", uRS2 = "rad·s⁻²", uMS2 = "m·s⁻²", uKM2 = "kg·m²", uNM = "N·m";
const TP = "\\dot\\theta", TPP = "\\ddot\\theta", JD = "J_\\Delta", MD = "\\sum M_\\Delta";
/** c chiffres significatifs, en écriture ordinaire */
const nb = (x, c = 3) => frTex(x, Math.max(0, c - 1 - Math.floor(Math.log10(Math.abs(Number(x.toPrecision(c))) || 1) + 1e-9)));
const net = (x) => String(+x.toFixed(4)).replace(".", ",").replace("-", "−");      // 0,25 ; 2 : un nombre rond, pour une figure
const netT = (x) => net(x).replace(",", "{,}").replace("−", "-");
const exT = (x) => String(+x.toFixed(6)).replace(".", "{,}");                       // toutes les décimales : 26,25 mJ et 0,02625 J vont ensemble
/** « = » si la valeur écrite est exacte, « ≈ » si elle est arrondie, ou si un nombre déjà écrit dans le calcul (avant, à ca chiffres) l’était */
const rond = (x, c) => Math.abs(Number(nb(x, c).replace("{,}", ".").replace(",", ".").replace(/[^0-9.-]/g, "")) - x) < 1e-9 * Math.max(1, Math.abs(x));
const eg = (x, c = 3, avant = [], ca = 3) => `${rond(x, c) && avant.every((y) => rond(y, ca)) ? "=" : "\\approx "}${nb(x, c)}`;

let trop = 0;                                                                       // des erreurs trop proches de la réponse, dans le tirage en cours
function pieges(rep, tol, liste) {
  const seuil = Math.abs(rep) * tol.rel, garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= 1.15 * seuil) { trop++; continue; }
    if (garde.some((q) => Math.abs(q.v - p.v) <= 1.05 * tol.rel * Math.abs(q.v))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) { let t = f(); for (let i = 0; i < 800 && !ok(t); i++) t = f(); return t; }
const qcm = (h, q, ok, faux, sujet) => ({ type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) });
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pieges(reponse, tol, pg.map(([v, fb, erreur]) => ({ v, fb, erreur }))), sujet });

/* ---------- les figures ---------- */
const ENC = "var(--color-text-primary)", GRIS = "var(--color-text-secondary)", ACC = "var(--color-signal)";
const ln = (x1, y1, x2, y2, c = ENC, w = 2.5, plus = "") => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-width="${w}"${plus}/>`;
const txt = (x, y, s, a = "middle", c = ENC, t = 18) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" font-size="${t}" fill="${c}">${s}</text>`;
const it = (s) => `<tspan font-style="italic">${s}</tspan>`;
const svg = (W, H, alt, g) => `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${alt}" style="max-width:${W}px;display:block;margin:8px 0">${g}</svg>`;
function fl(x1, y1, x2, y2, c = ENC, w = 3) {
  const l = Math.hypot(x2 - x1, y2 - y1), a = (x2 - x1) / l, b = (y2 - y1) / l, X = x2 - a * 12, Y = y2 - b * 12;
  return ln(x1, y1, X, Y, c, w) + `<path d="M${x2.toFixed(1)} ${y2.toFixed(1)}L${(X - b * 5).toFixed(1)} ${(Y + a * 5).toFixed(1)}L${(X + b * 5).toFixed(1)} ${(Y - a * 5).toFixed(1)}Z" fill="${c}"/>`;
}
/**
 * un graphe sur quadrillage : de i0 à i1 carreaux de du en largeur, de j0 à j1 carreaux de dv en hauteur.
 * nu, nv : les carreaux où un nombre est écrit ; courbes : { fn, a, b, tirets, nom, en } ; points : [u, v]
 */
function figure({ i0 = 0, i1, du, j0 = 0, j1, dv, nu, nv, nomU, nomV, courbes = [], points = [], alt }) {
  const W = 400, xg = 58, k = 286 / (i1 - i0), kv = Math.min(34, 200 / (j1 - j0)), y1 = 38 + (j1 - j0) * kv, H = y1 + 48;
  const X = (a) => xg + (a / du - i0) * k, Y = (v) => y1 - (v / dv - j0) * kv; let g = "";
  for (let i = i0; i <= i1; i++) g += ln(X(i * du), 38, X(i * du), y1, GRIS, 0.9, ' stroke-opacity="0.5"');
  for (let j = j0; j <= j1; j++) g += ln(xg, Y(j * dv), xg + 286, Y(j * dv), GRIS, 0.9, ' stroke-opacity="0.5"');
  g += fl(X(0), y1, X(0), 14, ENC, 2) + fl(xg, Y(0), 357, Y(0), ENC, 2);
  for (const j of nv) g += ln(X(0) - 5, Y(j * dv), X(0) + 5, Y(j * dv), ENC, 2) + `<text x="${(X(0) - 10).toFixed(1)}" y="${(Y(j * dv) + 6).toFixed(1)}" text-anchor="end" font-size="16" fill="${GRIS}" stroke="var(--color-surface-base)" stroke-width="5" paint-order="stroke">${net(j * dv)}</text>`;
  for (const i of nu) g += txt(X(i * du), y1 + 19, net(i * du), "middle", GRIS, 16);
  g += txt(X(0) + 12, 24, nomV, "start") + txt(392, y1 + 42, nomU, "end");
  for (const c of courbes) {
    let d = ""; for (let n = 0; n <= 300; n++) { const a = c.a + ((c.b - c.a) * n) / 300; d += `${n ? "L" : "M"}${X(a).toFixed(1)} ${Y(c.fn(a)).toFixed(1)}`; }
    g += `<path d="${d}" fill="none" stroke="${ENC}" stroke-width="3" stroke-linejoin="round"${c.tirets ? ' stroke-dasharray="9 6"' : ""}/>`;
    if (c.nom) g += txt(X(c.en), Y(c.fn(c.en)) - 9, c.nom, "middle", ENC, 20);
  }
  for (const [a, v] of points) g += `<circle cx="${X(a).toFixed(1)}" cy="${Y(v).toFixed(1)}" r="5" fill="${ACC}"/>`;
  return svg(W, Math.round(H), alt, g);
}
const cell = "border:1px solid var(--color-border-soft);padding:5px 3px;text-align:center";
const tableau = (L) => `<table style="border-collapse:collapse;margin:8px 0;font-variant-numeric:tabular-nums"><tbody>${L.map((l) => `<tr>${l.map((c, i) => `<t${i ? "d" : "h"} style="${cell}${i ? "" : ";text-align:left"}">${c}</t${i ? "d" : "h"}>`).join("")}</tr>`).join("")}</tbody></table>`;
/** une formule courte ne se coupe pas en fin de ligne, dans l'énoncé, les questions, les retours et la correction */
const insecable = (v) => (typeof v === "string" ? v.replace(/\$([^$]+)\$/g, (m, f) => (f.length <= 72 && !f.startsWith("{") ? "${" + f + "}$" : m)) : Array.isArray(v) ? v.map(insecable) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, insecable(x)])) : v);
/** dans la correction, une ligne trop longue ne se coupe qu’après « = », « ≈ » ou « ⇒ » : chaque membre reste entier */
function groupe(tex) {
  let n = 0, m = "", r = ""; const pose = () => { r += m.trim() ? `{${m}}` : m; m = ""; };
  for (const x of tex.match(/\\(?:approx|Rightarrow|qquad|[a-zA-Z]+|.)|[^\\]/g)) {
    if (x === "{") n++; if (x === "}") n--;
    if (!n && (x === "=" || x === "\\approx" || x === "\\Rightarrow" || x === "\\qquad")) { pose(); r += x; } else m += x;
  }
  pose(); return r;
}
const TPT = `<tspan font-style="italic">θ</tspan><tspan dx="-7.5" dy="-15" font-size="17" font-weight="700">.</tspan><tspan dx="1" dy="15">&#8203;</tspan>`;   // θ̇ dans une figure : le point est dessiné, il manque à beaucoup de polices
/** d décimales, avec la virgule */
const fx = (x, d) => x.toFixed(d).replace(".", ",");
const TZ = "T_0", OM2 = "\\left(\\dfrac{2\\pi}{T_0}\\right)^2";
/** 2,0·10⁻³ : un moment d'inertie écrit comme dans un énoncé */
const pj = (m, e) => `${netT(m)}\\times10^{${e}}`;
/** la vraie période d'un pendule lâché de a (rad), par rapport à celle des petits angles : moyenne arithmético-géométrique */
const allonge = (a) => { let x = 1, y = Math.cos(a / 2); for (let i = 0; i < 6; i++) [x, y] = [(x + y) / 2, Math.sqrt(x * y)]; return 1 / x; };

const GABARITS = [
  /* 1 : le pendule de torsion */
  {
    id: "pen-torsion",
    titre: "Une barre pendue à un fil",
    niveau: 1,
    capacites: capa(13, 17, 18),
    erreurs: ["fraction retournée", "racine oubliée", "2π oublié", "carré oublié", "4π² oublié", "période et fréquence confondues", "période liée à l’amplitude", "effet inversé", "signe d’un moment", "moment non proportionnel à l’angle"],
    gen(h) {
      const direct = h.pick([true, false]);
      const t = tire(() => { const j = h.int(4, 60) / 4, c = h.int(4, 90); return { j, c, T: periode(j * 1e-3, c * 1e-3) }; }, (s) => s.T >= 0.5 && s.T <= 6 && Math.abs(s.T - 1) > 0.1 && s.j !== s.c);
      const J = t.j * 1e-3, C = t.c * 1e-3, k = h.pick([4, 9]), rk = Math.sqrt(k), quoi = h.pick(["J", "C", "a"]);
      const T2 = Number(t.T.toFixed(2)), Cc = (4 * PI * PI * J) / (T2 * T2);
      const effet = quoi === "a"
        ? qcm(h, "On lâche la barre d’un angle deux fois plus grand. Le fil reste élastique. La période…", "reste la même", [["devient plus grande", `L’angle est plus grand, mais le rappel aussi. L’amplitude n’est pas dans $${TZ}$.`, "période liée à l’amplitude"], ["devient plus petite", `Le rappel est plus fort, mais le chemin est plus long. L’amplitude n’est pas dans $${TZ}$.`, "période liée à l’amplitude"]], "l’effet de l’amplitude")
        : qcm(h, quoi === "J" ? `On alourdit la barre : $${JD}$ est multiplié par ${k}. La période est…` : `On prend un fil plus dur : $C$ est multipliée par ${k}. La période est…`, quoi === "J" ? `multipliée par ${rk}` : `divisée par ${rk}`, [
          [quoi === "J" ? `multipliée par ${k}` : `divisée par ${k}`, "Il y a une racine dans la formule.", "racine oubliée"],
          [quoi === "J" ? `divisée par ${rk}` : `multipliée par ${rk}`, quoi === "J" ? "Une barre plus difficile à lancer va plus lentement." : "Un fil plus dur ramène plus fort, donc plus vite.", "effet inversé"]], quoi === "J" ? "l’effet du moment d’inertie" : "l’effet de la constante de torsion");
      if (direct) return {
        enonce: `<p>Une barre pend par son centre à un fil d’acier vertical. Son moment d’inertie par rapport au fil est $${JD}=${pj(t.j, -3)}${KM2}$. La constante de torsion du fil est $C=${pj(t.c, -3)}${NMR}$. On néglige les frottements.</p>`,
        questions: [
          nombre(`Calculer la période propre $${TZ}$.`, t.T, TOL, "s", "En haut, ce qui résiste ; en bas, ce qui ramène.", [[periode(C, J), "La fraction est retournée.", "fraction retournée"], [2 * PI * (J / C), "Tu as oublié la racine.", "racine oubliée"], [t.T / (2 * PI), "Tu as oublié $2\\pi$.", "2π oublié"]], "la période propre d’un pendule de torsion"),
          nombre("Calculer la fréquence propre $f_0$.", 1 / t.T, TOL, "Hz", "C’est le nombre d’oscillations par seconde.", [[t.T, `C’est $${TZ}$. La fréquence est son inverse.`, "période et fréquence confondues"], [(2 * PI) / t.T, `C’est $\\dfrac{2\\pi}{${TZ}}$, en $\\mathrm{rad\\cdot s^{-1}}$.`, "2π oublié"]], "la fréquence propre"),
          effet,
        ],
        correction: [
          { tex: `${TZ}=2\\pi\\sqrt{\\dfrac{${JD}}{C}}=2\\pi\\sqrt{\\dfrac{${pj(t.j, -3)}}{${pj(t.c, -3)}}}${eg(t.T)}${SEC}` },
          { tex: `f_0=\\dfrac{1}{${TZ}}${eg(1 / t.T, 3, [t.T])}${u("Hz")}` },
          quoi === "a" ? { t: `L’amplitude n’est pas dans $${TZ}$ : la période ne change pas.` } : { t: `$${TZ}$ suit $\\sqrt{${quoi === "J" ? JD : "1/C"}}$, et $\\sqrt{${k}}=${rk}$ : la période est ${quoi === "J" ? "multipliée" : "divisée"} par ${rk}.` },
        ],
      };
      return {
        enonce: `<p>Une barre pend par son centre à un fil vertical. Son moment d’inertie par rapport au fil est $${JD}=${pj(t.j, -3)}${KM2}$. On mesure sa période propre : $${TZ}=${netT(T2)}${SEC}$. On néglige les frottements.</p>`,
        questions: [
          nombre("Calculer la constante de torsion $C$ du fil.", Cc, TOL, "N·m·rad⁻¹", `Élève au carré l’expression de $${TZ}$, puis isole $C$.`, [[(4 * PI * PI * J) / T2, `$${TZ}$ doit être au carré.`, "carré oublié"], [J / (T2 * T2), "Il manque $4\\pi^2$.", "4π² oublié"], [(2 * PI * J) / (T2 * T2), "$2\\pi$ doit être au carré.", "carré oublié"], [(4 * PI * PI * J) * T2 * T2, `On divise par $${TZ}^2$.`, "fraction retournée"], [1 / Cc, "La fraction est retournée.", "fraction retournée"]], "la constante de torsion"),
          qcm(h, "Le moment du couple de rappel du fil est…", "$-C\\,\\theta$", [["$+C\\,\\theta$", "Le fil ramène : son moment est de signe opposé à $\\theta$.", "signe d’un moment"], ["$-\\dfrac{C}{\\theta}$", "Plus le fil est tordu, plus il ramène : le moment est proportionnel à l’angle.", "moment non proportionnel à l’angle"]], "le couple de rappel"),
          effet,
        ],
        correction: [
          { tex: `${TZ}=2\\pi\\sqrt{\\dfrac{${JD}}{C}}\\ \\Rightarrow\\ C=\\dfrac{4\\pi^2\\,${JD}}{${TZ}^2}` },
          { tex: `C=\\dfrac{4\\pi^2\\times${pj(t.j, -3)}}{${netT(T2)}^2}${sci(Cc)}${NMR}` },
          { t: "$\\mathcal M=-C\\,\\theta$ : le moment est proportionnel à l’angle, et de signe opposé." },
          quoi === "a" ? { t: `L’amplitude n’est pas dans $${TZ}$ : la période ne change pas.` } : { t: `$${TZ}$ suit $\\sqrt{${quoi === "J" ? JD : "1/C"}}$, et $\\sqrt{${k}}=${rk}$ : la période est ${quoi === "J" ? "multipliée" : "divisée"} par ${rk}.` },
        ],
      };
    },
  },

  /* 2 : le pendule simple */
  {
    id: "pen-simple",
    titre: "Une bille au bout d’un fil",
    niveau: 1,
    capacites: capa(28),
    erreurs: ["fraction retournée", "2π oublié", "carré oublié", "4π² oublié", "racine oubliée", "durée totale prise pour la période", "période liée à la masse", "période liée à l’amplitude", "effet inversé"],
    gen(h) {
      const direct = h.pick([true, false]), quoi = h.pick(["m", "a", "L", "g"]);
      const effet = quoi === "m"
        ? qcm(h, "On remplace la bille par une bille quatre fois plus lourde, de même taille. La période…", "reste la même", [["devient plus grande", "La bille résiste plus, mais son poids la ramène plus fort aussi.", "période liée à la masse"], ["devient plus petite", "Le poids tire plus fort, mais la bille résiste plus aussi.", "période liée à la masse"]], "l’effet de la masse")
        : quoi === "a"
          ? qcm(h, "On lâche la bille de 0,10 rad au lieu de 0,05 rad. La période…", "reste la même", [["devient plus grande", "Aux petits angles, l’amplitude n’est pas dans la formule.", "période liée à l’amplitude"], ["devient plus petite", "Aux petits angles, l’amplitude n’est pas dans la formule.", "période liée à l’amplitude"]], "l’effet de l’amplitude")
          : qcm(h, quoi === "L" ? "On prend un fil quatre fois plus long. La période est…" : "Sur un astre où $g$ serait quatre fois plus grande, la période serait…", quoi === "L" ? "multipliée par 2" : "divisée par 2", [[quoi === "L" ? "multipliée par 4" : "divisée par 4", "Il y a une racine dans la formule.", "racine oubliée"], [quoi === "L" ? "divisée par 2" : "multipliée par 2", quoi === "L" ? "Un fil plus long bat plus lentement." : "Un poids plus fort ramène plus vite.", "effet inversé"]], quoi === "L" ? "l’effet de la longueur" : "l’effet de la pesanteur");
      const rEffet = { t: quoi === "m" ? "La masse n’est pas dans la formule : la période ne change pas." : quoi === "a" ? "Pour de petits angles, l’amplitude n’est pas dans la formule : la période ne change pas." : `$${TZ}$ suit $\\sqrt{L/g}$, et $\\sqrt4=2$ : la période est ${quoi === "L" ? "multipliée" : "divisée"} par 2.` };
      if (direct) {
        const [astre, g] = h.pick([["sur Terre", 9.8], ["sur la Lune", 1.6], ["sur Mars", 3.7]]);
        const t = tire(() => { const L = h.int(4, 40) / 20; return { L, T: simple(L, g) }; }, (s) => Math.abs(s.T - 1) > 0.08 && s.T <= 6);
        return {
          enonce: `<p>Une bille ponctuelle pend au bout d’un fil inextensible, sans masse, de longueur $L=${netT(t.L)}${M}$. Elle fait de petites oscillations ${astre}, où $g=${netT(g)}${MS2}$.</p>`,
          questions: [
            nombre(`Calculer la période propre $${TZ}$.`, t.T, TOL, "s", "Vérifie ta formule avec les unités : le résultat doit être en secondes.", [[2 * PI * Math.sqrt(g / t.L), "La fraction est retournée.", "fraction retournée"], [t.T / (2 * PI), "Tu as oublié $2\\pi$.", "2π oublié"], [(2 * PI * t.L) / g, "Tu as oublié la racine.", "racine oubliée"]], "la période du pendule simple"),
            effet,
            nombre("Quelle durée faut-il pour 10 oscillations ?", 10 * t.T, TOL, "s", "Une oscillation est un aller-retour complet.", [[5 * t.T, "Une oscillation, c’est l’aller et le retour.", "durée totale prise pour la période"], [20 * t.T, "Tu as compté deux fois chaque oscillation.", "durée totale prise pour la période"], [t.T, "C’est la durée d’une seule oscillation.", "durée totale prise pour la période"]], "la durée de plusieurs oscillations"),
          ],
          correction: [{ tex: `${TZ}=2\\pi\\sqrt{\\dfrac Lg}=2\\pi\\sqrt{\\dfrac{${netT(t.L)}}{${netT(g)}}}${eg(t.T)}${SEC}` }, rEffet, { tex: `10\\,${TZ}${eg(10 * t.T, 3, [t.T])}${SEC}` }],
        };
      }
      const t = tire(() => { const L = h.int(4, 30) / 20, g = h.pick([9.8, 3.7, 1.6, 8.9]), n = h.pick([10, 20]); const D = Number((n * simple(L, g)).toFixed(1)); return { L, n, D, g }; }, (s) => s.D >= 10 && s.D <= 6 * s.n);
      const T = t.D / t.n, gg = (4 * PI * PI * t.L) / (T * T);
      return {
        enonce: `<p>Sur un astre, une bille ponctuelle pend au bout d’un fil inextensible, sans masse, de longueur $L=${netT(t.L)}${M}$. On chronomètre ${t.n} petites oscillations : elles durent $${netT(t.D)}${SEC}$.</p>`,
        questions: [
          nombre(`Calculer la période propre $${TZ}$.`, T, TOL, "s", "C’est la durée d’une seule oscillation.", [[t.D, "C’est la durée totale.", "durée totale prise pour la période"], [t.n / t.D, "C’est le nombre d’oscillations par seconde.", "fraction retournée"], [T / 2, "Une oscillation, c’est l’aller et le retour.", "durée totale prise pour la période"]], "tirer une période d’une mesure"),
          nombre("Calculer l’intensité de la pesanteur $g$ sur cet astre.", gg, TOL, "m·s⁻²", `Élève au carré l’expression de $${TZ}$, puis isole $g$.`, [[(4 * PI * PI * t.L) / T, `$${TZ}$ doit être au carré.`, "carré oublié"], [t.L / (T * T), "Il manque $4\\pi^2$.", "4π² oublié"], [(2 * PI * t.L) / (T * T), "$2\\pi$ doit être au carré.", "carré oublié"], [1 / gg, "La fraction est retournée.", "fraction retournée"]], "trouver g avec un pendule"),
          effet,
        ],
        correction: [{ tex: `${TZ}=\\dfrac{${netT(t.D)}}{${t.n}}=${exT(T)}${SEC}` }, { tex: `${TZ}^2=4\\pi^2\\,\\dfrac Lg\\ \\Rightarrow\\ g=\\dfrac{4\\pi^2\\,L}{${TZ}^2}=\\dfrac{4\\pi^2\\times${netT(t.L)}}{${exT(T)}^2}${eg(gg)}${MS2}` }, rEffet],
      };
    },
  },

  /* 3 : un tableau de mesures */
  {
    id: "pen-mesures",
    titre: "Un tableau de mesures",
    niveau: 2,
    capacites: capa(18, 25),
    erreurs: ["carré oublié", "durée totale prise pour la période", "4π² oublié", "fraction retournée", "période liée à l’amplitude", "grand angle traité comme un petit", "effet inversé", "puissance de 10 oubliée"],
    gen(h) {
      const tor = h.pick([true, false]), s4 = [1.006, 0.995, 1.004, 0.994];
      const base = tor ? h.pick([1, 1.5, 2, 2.5]) : h.pick([0.2, 0.25, 0.3]), C = h.int(8, 40) * 1e-3, g = h.pick([9.8, 3.7]);
      const xs = [1, 2, 3, 4].map((k) => +(k * base).toFixed(2)), br = h.melange(s4);
      const Ds = xs.map((x, i) => Number((10 * br[i] * (tor ? periode(x * 1e-3, C) : simple(x, g))).toFixed(1)));
      const i = h.int(0, 3), T = Ds[i] / 10, T2 = T * T;
      const pente = xs.reduce((n, x, k) => n + (Ds[k] / 10) ** 2 / x, 0) / 4, val = tor ? (4 * PI * PI * 1e-3) / pente : (4 * PI * PI) / pente;
      const nomX = tor ? `$${JD}$<br><small>($10^{-3}\\ \\mathrm{kg\\cdot m^2}$)</small>` : "$L$ (m)";
      const Tr = tor ? 1.8 + h.int(0, 8) / 10 : 1.2 + h.int(0, 6) / 10, am = tor ? [0.2, 0.6, 1.0, 1.4] : [0.1, 0.5, 1.0, 1.4], b2 = h.pick([[0, 1, -1, 0], [1, -1, 0, 1], [-1, 1, 0, -1], [0, -1, 1, 0]]);
      const Ta = am.map((a, k) => tor ? Tr + b2[k] / 100 : Tr * allonge(a));
      return {
        enonce: `<p>${tor ? "Une barre pend par son centre à un fil. On change son moment d’inertie en déplaçant des masselottes" : "Une bille pend au bout d’un fil sans masse. On change la longueur du fil"}, et on mesure la durée $\\Delta t$ de 10 petites oscillations.</p>` + tableau([[nomX, ...xs.map((x) => net(x))], ["$\\Delta t$ (s)", ...Ds.map((x) => fx(x, 1))]]) + `<p>Puis on prend un autre pendule du même type, et on change l’angle de départ $\\theta_m$.</p>` + tableau([["$\\theta_m$ (rad)", ...am.map((x) => fx(x, 1))], [`Période (s)`, ...Ta.map((x) => fx(x, 2))]]),
        questions: [
          nombre(`Calculer $${TZ}^2$ pour ${tor ? `$${JD}=${pj(xs[i], -3)}${KM2}$` : `$L=${netT(xs[i])}${M}$`}.`, T2, TOL, "s²", `Trouve d’abord la durée d’une seule oscillation.`, [[T, `C’est $${TZ}$. Il reste à l’élever au carré.`, "carré oublié"], [Ds[i] * Ds[i], "Divise d’abord par 10 : tu as pris la durée de toutes les oscillations.", "durée totale prise pour la période"], [T2 * 10, "Tu as élevé $\\Delta t$ au carré, puis divisé par 10. Fais l’inverse.", "durée totale prise pour la période"], [2 * T, "Le carré n’est pas le double.", "carré oublié"]], "tirer T₀² d’une mesure"),
          nombre(tor ? `$${TZ}^2$ est proportionnel à $${JD}$. En déduire la constante de torsion $C$ du fil.` : `$${TZ}^2$ est proportionnel à $L$. En déduire $g$ là où l’on fait la mesure.`, val, { rel: 0.05 }, tor ? "N·m·rad⁻¹" : "m·s⁻²", `Écris $${TZ}^2$ avec la formule. Quel est le nombre devant $${tor ? JD : "L"}$ ?`, [
            [val / (4 * PI * PI), "Il manque $4\\pi^2$.", "4π² oublié"], [val / (2 * PI), "$2\\pi$ doit être au carré.", "carré oublié"], [1 / val, "La fraction est retournée.", "fraction retournée"], ...(tor ? [[val * 1000, `$${JD}$ est en $10^{-3}${KM2}$.`, "puissance de 10 oubliée"]] : []), [val / 100, "Tu as pris la durée de 10 oscillations pour la période.", "durée totale prise pour la période"]], tor ? "la constante de torsion par les mesures" : "g par les mesures"),
          tor
            ? qcm(h, "Que montre le deuxième tableau ?", "La période ne dépend pas de l’amplitude.", [["La période augmente avec l’amplitude.", "Les écarts sont d’un centième de seconde, dans les deux sens : ce sont ceux de la mesure.", "période liée à l’amplitude"], ["La période diminue avec l’amplitude.", "Les écarts sont d’un centième de seconde, dans les deux sens : ce sont ceux de la mesure.", "période liée à l’amplitude"]], "conclure d’un tableau de mesures")
            : qcm(h, "Que montre le deuxième tableau ?", "La période augmente aux grands angles.", [["La période ne dépend jamais de l’angle.", "Compare la première et la dernière colonne : l’écart dépasse 10 %.", "grand angle traité comme un petit"], ["La période diminue aux grands angles.", "Lis les périodes de gauche à droite.", "effet inversé"]], "conclure d’un tableau de mesures"),
        ],
        correction: [
          { tex: `${TZ}=\\dfrac{${fx(Ds[i], 1).replace(",", "{,}")}}{10}=${exT(T)}${SEC}\\ \\Rightarrow\\ ${TZ}^2${eg(T2)}${u("s^2")}` },
          { tex: tor ? `${TZ}^2=\\dfrac{4\\pi^2}{C}\\,${JD}` : `${TZ}^2=\\dfrac{4\\pi^2}{g}\\,L`, r: "le quotient est le même dans chaque colonne, aux erreurs de mesure près" },
          { tex: tor ? `C=4\\pi^2\\,\\dfrac{${JD}}{${TZ}^2}=4\\pi^2\\times\\dfrac{${pj(xs[i], -3)}}{${nb(T2)}}${sci((4 * PI * PI * xs[i] * 1e-3) / T2)}${NMR}` : `g=4\\pi^2\\,\\dfrac{L}{${TZ}^2}=4\\pi^2\\times\\dfrac{${netT(xs[i])}}{${nb(T2)}}${eg((4 * PI * PI * xs[i]) / T2)}${MS2}`, r: `avec la colonne choisie ; en moyenne sur les quatre colonnes, on trouve $${tor ? sci(val).replace(/^=/, "") : eg(val).replace(/^=/, "")}$` },
          { t: tor ? "Pour un fil élastique, le rappel est $-C\\,\\theta$ à tout angle : la période ne dépend pas de l’amplitude." : "La formule $2\\pi\\sqrt{L/g}$ vaut pour les petits angles. Au-delà, le rappel en $\\sin\\theta$ est plus faible, et la période s’allonge." },
        ],
      };
    },
  },

  /* 4 : lire une courbe */
  {
    id: "pen-lire",
    titre: "Lire une courbe",
    niveau: 3,
    capacites: capa(16, 15, 19, 20, 22, 23, 26),
    erreurs: ["demi-période prise pour la période", "signe de la phase", "vitesse maximale prise pour l’amplitude", "2π oublié", "racine oubliée", "carré oublié", "4π² oublié", "fraction retournée", "type de frottement", "amplitude crête à crête", "facteur oublié"],
    gen(h) {
      const genre = h.pick(["theta", "theta", "vitesse", "vitesse", "accel", "accel", "amorti"]);
      const du = h.pick([0.1, 0.2, 0.25, 0.5]), q = h.pick([1, 2]), T = 4 * q * du, n1 = q === 1 ? 10 : 18, nu = q === 1 ? [5, 10] : [5, 10, 15];
      const J = h.int(2, 40) / 2, C = (4 * PI * PI * J * 1e-3) / (T * T);
      const lireT = nombre(`Lire la ${genre === "amorti" ? "pseudo-période $T$" : `période propre $${TZ}$`}.`, T, LU, "s", "C’est la durée entre deux crêtes qui se suivent.", [[T / 2, "Tu as mesuré d’une crête à un creux.", "demi-période prise pour la période"], [2 * T, "Tu as compté deux oscillations.", "demi-période prise pour la période"], [T / 4, "Tu as mesuré de la crête à l’axe.", "demi-période prise pour la période"]], "lire une période");
      const qC = nombre(`C’est un pendule de torsion, avec $${JD}=${pj(J, -3)}${KM2}$. Calculer la constante de torsion $C$.`, C, { rel: 0.25 }, "N·m·rad⁻¹", `Élève au carré l’expression de $${TZ}$, puis isole $C$.`, [[C * T, `$${TZ}$ doit être au carré.`, "carré oublié"], [C / (4 * PI * PI), "Il manque $4\\pi^2$.", "4π² oublié"], [C * T ** 4, `On divise par $${TZ}^2$.`, "fraction retournée"], [C / (2 * PI), "$2\\pi$ doit être au carré.", "carré oublié"]], "la constante de torsion depuis une courbe");
      const cC = { tex: `C=\\dfrac{4\\pi^2\\,${JD}}{${TZ}^2}=\\dfrac{4\\pi^2\\times${pj(J, -3)}}{${netT(T)}^2}${sci(C)}${NMR}` };
      if (genre === "theta") {
        const dv = h.pick([0.05, 0.1]), j = h.int(2, 4), X = j * dv, ph = h.pick([[0, "$0$"], [PI, "$\\pi$"], [-PI / 2, "$-\\dfrac{\\pi}{2}$"], [PI / 2, "$+\\dfrac{\\pi}{2}$"]]);
        const nul = Math.abs(Math.cos(ph[0])) < 0.1, f = (x) => X * Math.cos((2 * PI * x) / T + ph[0]);
        const faux = nul ? [[ph[0] < 0 ? "$+\\dfrac{\\pi}{2}$" : "$-\\dfrac{\\pi}{2}$", "$\\cos\\varphi$ est bon, mais la courbe partirait dans l’autre sens.", "signe de la phase"], [h.pick(["$0$", "$\\pi$"]), "La courbe partirait d’une crête ou d’un creux.", "signe de la phase"]] : [[ph[0] ? "$0$" : "$\\pi$", "La courbe partirait de l’autre côté de l’axe.", "signe de la phase"], [h.pick(["$-\\dfrac{\\pi}{2}$", "$+\\dfrac{\\pi}{2}$"]), "La courbe partirait de zéro.", "signe de la phase"]];
        return {
          enonce: `<p>Voici l’abscisse angulaire d’un pendule sans frottement. On écrit $\\theta(t)=\\theta_m\\cos\\left(\\dfrac{2\\pi}{${TZ}}t+\\varphi\\right)$.</p>` + figure({ i1: n1, du, j0: -j - 1, j1: j + 1, dv, nu, nv: [-j - 1, 0, j + 1], nomU: `${it("t")} (s)`, nomV: `${it("θ")} (rad)`, courbes: [{ fn: f, a: 0, b: n1 * du }], alt: "Une sinusoïde : l’abscisse angulaire en radians, en fonction du temps en secondes." }),
          questions: [lireT, nombre("Lire l’amplitude $\\theta_m$.", X, LU, "rad", "C’est la hauteur d’une crête, comptée depuis l’axe.", [[2 * X, "Tu as mesuré d’une crête à un creux.", "amplitude crête à crête"]], "lire une amplitude"), qcm(h, "La phase à l’origine $\\varphi$ vaut…", ph[1], faux, "la phase à l’origine"), qC],
          correction: [{ t: `De crête à crête : $${TZ}=${netT(T)}${SEC}$. Hauteur d’une crête : $\\theta_m=${netT(X)}${RAD}$.` }, { t: nul ? `$\\theta(0)=0$, donc $\\cos\\varphi=0$. La courbe ${ph[0] < 0 ? "monte" : "descend"} au départ : $\\varphi=$ ${ph[1]}.` : `$\\theta(0)=${ph[0] ? "-" : ""}\\theta_m$, donc $\\cos\\varphi=${ph[0] ? "-1" : "1"}$ et $\\varphi=$ ${ph[1]}.` }, cC],
        };
      }
      if (genre === "vitesse") {
        const dv = h.pick([0.1, 0.2, 0.25]), j = h.int(2, 4), V = j * dv, X = (V * T) / (2 * PI), sg = h.pick([1, -1]), f = (x) => sg * V * Math.sin((2 * PI * x) / T);
        return {
          enonce: `<p>Voici la vitesse angulaire $${TP}$ d’un pendule sans frottement, en fonction du temps. Il oscille avec une amplitude $\\theta_m$.</p>` + figure({ i1: n1, du, j0: -j - 1, j1: j + 1, dv, nu, nv: [-j - 1, 0, j + 1], nomU: `${it("t")} (s)`, nomV: `${TPT} (rad·s⁻¹)`, courbes: [{ fn: f, a: 0, b: n1 * du }], alt: "Une sinusoïde partie de zéro : la vitesse angulaire en radians par seconde, en fonction du temps en secondes." }),
          questions: [lireT, nombre("Calculer l’amplitude $\\theta_m$ des oscillations.", X, CL, "rad", `Dérive $\\theta_m\\cos\\left(\\dfrac{2\\pi}{${TZ}}t+\\varphi\\right)$. Quel facteur sort ?`, [[V, "C’est la hauteur lue sur la courbe : une vitesse angulaire.", "vitesse maximale prise pour l’amplitude"], [(V * 2 * PI) / T, `On divise par $\\dfrac{2\\pi}{${TZ}}$.`, "fraction retournée"], [V * T, "Il manque $2\\pi$.", "2π oublié"]], "l’amplitude depuis la vitesse angulaire"),
            qcm(h, "À $t=0$, le pendule est…", sg < 0 ? "à l’extrémité du côté positif" : "à l’extrémité du côté négatif", [[sg < 0 ? "à l’extrémité du côté négatif" : "à l’extrémité du côté positif", `Regarde le signe de $${TP}$ juste après le départ : le pendule revient vers l’équilibre.`, "signe de la phase"], ["à sa position d’équilibre", `$${TP}=0$ : le pendule est arrêté. À l’équilibre, il va le plus vite.`, "vitesse maximale prise pour l’amplitude"]], "la position de départ"), qC],
          correction: [{ t: `De crête à crête : $${TZ}=${netT(T)}${SEC}$. Hauteur d’une crête : $${TP}_{max}=${netT(V)}${RS}$.` }, { tex: `${TP}_{max}=\\dfrac{2\\pi}{${TZ}}\\,\\theta_m\\ \\Rightarrow\\ \\theta_m=\\dfrac{${netT(V)}\\times${netT(T)}}{2\\pi}${eg(X)}${RAD}` }, { t: `Au départ, $${TP}=0$ : le pendule est à une extrémité. Ensuite $${TP}$ est ${sg < 0 ? "négative" : "positive"} : il part vers les $\\theta$ ${sg < 0 ? "négatifs, donc il était du côté positif" : "positifs, donc il était du côté négatif"}.` }, cC],
        };
      }
      if (genre === "accel") {
        const dx = h.pick([0.05, 0.1, 0.2]), dy = h.pick([1, 2, 5]), a = h.int(2, 4), b = h.int(2, 5), X = a * dx, A = b * dy, w2 = A / X, Tz = (2 * PI) / Math.sqrt(w2), Cz = J * 1e-3 * w2;
        return {
          enonce: `<p>Un pendule de torsion oscille sans frottement. On a tracé son accélération angulaire $${TPP}$ en fonction de $\\theta$, d’une extrémité à l’autre. Son moment d’inertie est $${JD}=${pj(J, -3)}${KM2}$.</p>` + figure({ i0: -5, i1: 5, du: dx, j0: -b - 1, j1: b + 1, dv: dy, nu: [-5, 5], nv: [-b - 1, b + 1], nomU: `${it("θ")} (rad)`, nomV: `${TPT.replace("dx=\"-7.5\"", "dx=\"-10\"").replace(">.<", ">..<")} (rad·s⁻²)`, courbes: [{ fn: (x) => -w2 * x, a: -X, b: X }], alt: "Un segment de droite qui descend et passe par l’origine : l’accélération angulaire en fonction de l’angle." }),
          questions: [
            nombre("Lire l’amplitude $\\theta_m$.", X, LU, "rad", "Jusqu’où va le segment, compté depuis l’origine ?", [[2 * X, "Tu as pris toute la largeur du segment.", "amplitude crête à crête"]], "lire une amplitude"),
            nombre(`Calculer la période propre $${TZ}$.`, Tz, CL, "s", `$${TPP}=-${OM2}\\theta$ : que vaut $-${TPP}/\\theta$ ?`, [[(2 * PI) / w2, "Tu as oublié la racine.", "racine oubliée"], [2 * PI * Math.sqrt(w2), "La fraction est retournée.", "fraction retournée"], [1 / Math.sqrt(w2), "Il manque $2\\pi$.", "2π oublié"]], "la période depuis l’accélération"),
            nombre("Calculer la constante de torsion $C$.", Cz, CL, "N·m·rad⁻¹", `$${JD}\\,${TPP}=-C\\,\\theta$ : relie $C$ à la droite.`, [[(J * 1e-3) / w2, "La fraction est retournée.", "fraction retournée"], [J * 1e-3 * A, "Il reste à diviser par l’angle.", "facteur oublié"], [w2, `C’est $C/${JD}$.`, "facteur oublié"]], "la constante de torsion depuis une courbe"),
          ],
          correction: [{ t: `Le segment va jusqu’à $\\theta=${netT(X)}${RAD}$ : c’est $\\theta_m$. Là, $${TPP}=-${netT(A)}${RS2}$.` }, { tex: `${OM2}=-\\dfrac{${TPP}}{\\theta}=\\dfrac{${netT(A)}}{${netT(X)}}${eg(w2)}${S2}\\ \\Rightarrow\\ ${TZ}${eg(Tz)}${SEC}` }, { tex: `C=${JD}\\times\\left(-\\dfrac{${TPP}}{\\theta}\\right)=${pj(J, -3)}\\times${nb(w2)}${sci(Cz)}${NMR}` }],
        };
      }
      const sol = h.pick([true, false]), cr = sol ? [0.5, 0.4, 0.3] : [0.5, 0.3, 0.18];
      const f = (x) => (sol ? thSolide(x / T) : 0.5 * 0.6 ** (x / T) * Math.cos((2 * PI * x) / T)), suite = sol ? 0.2 : 0.108;
      return {
        enonce: `<p>Voici l’abscisse angulaire d’un pendule amorti. Ses trois premières crêtes valent ${cr.map((c) => fx(c, 2)).join(" ; ")} rad.</p>` + figure({ i1: n1, du, j0: -5, j1: 6, dv: 0.1, nu, nv: [-5, 0, 5], nomU: `${it("t")} (s)`, nomV: `${it("θ")} (rad)`, courbes: [{ fn: f, a: 0, b: n1 * du }], alt: "Des oscillations dont les crêtes baissent : l’abscisse angulaire en radians, en fonction du temps en secondes." }),
        questions: [lireT,
          qcm(h, "Ce pendule subit…", sol ? "un frottement solide" : "un frottement fluide", [[sol ? "un frottement fluide" : "un frottement solide", sol ? "Compare les pertes : d’une crête à l’autre, elles sont égales." : "Compare les pertes : d’une crête à l’autre, elles diminuent.", "type de frottement"], ["un frottement nul", "Sans frottement, toutes les crêtes auraient la même hauteur.", "type de frottement"]], "le type de frottement"),
          nombre("Prévoir la hauteur de la quatrième crête.", suite, TOL, "rad", "Cherche d’abord la règle qui mène de chaque crête à la suivante.", [[sol ? 0.3 * 0.75 : 0.06, sol ? "Tu as gardé le même rapport. Regarde plutôt les différences." : "Tu as gardé la même perte que juste avant. Regarde plutôt les rapports.", "type de frottement"], [cr[2], "C’est la troisième crête.", "type de frottement"]], "prévoir une amplitude")],
        correction: [{ t: `De crête à crête : $T=${netT(T)}${SEC}$.` }, { t: sol ? "Chaque crête perd 0,10 rad : la différence est constante, le frottement est solide." : "Chaque crête vaut 0,6 fois la précédente : le rapport est constant, le frottement est fluide." }, { tex: sol ? `0{,}30-0{,}10=0{,}20${RAD}` : `0{,}18\\times0{,}6=0{,}108${RAD}` }],
      };
    },
  },

  /* 5 : le pendule simple synchrone */
  {
    id: "pen-synchrone",
    titre: "Le fil qui bat avec un pendule pesant",
    niveau: 2,
    capacites: capa(25, 27),
    erreurs: ["toute la masse placée en G", "dimension du corps prise pour L", "fraction retournée", "racine oubliée", "2π oublié", "masse oubliée", "coefficient de J_Δ oublié", "g gardé en trop", "carré oublié", "période liée à la masse", "effet inversé"],
    gen(h) {
      const corps = h.pick([
        { nom: "Une barre homogène, de longueur $\\ell=X$, pend par son bout. Son centre G est au milieu.", lit: "\\tfrac13\\,m\\,\\ell^2", num: "\\tfrac13", J: 1 / 3, d: 1 / 2, x: "\\ell" },
        { nom: "Un disque homogène, de rayon $r=X$, est percé au bord et pend à un clou. Son centre G est au centre du disque.", lit: "\\tfrac32\\,m\\,r^2", num: "\\tfrac32", J: 3 / 2, d: 1, x: "r" },
        { nom: "Un cerceau, de rayon $r=X$, est posé sur un clou qui touche son bord. Son centre G est au centre du cerceau.", lit: "2\\,m\\,r^2", num: "2", J: 2, d: 1, x: "r" },
      ]);
      const t = tire(() => { const x = 5 * h.int(3, 24) / 100, m = h.int(4, 40) / 20; return { x, m, L: (corps.J / corps.d) * x }; }, (s) => s.L <= 1.4 && Math.abs(s.m - 1) > 0.06);
      const J = corps.J * t.m * t.x * t.x, d = corps.d * t.x, T = simple(t.L), g = 9.8, plus = h.pick([true, false]);
      return {
        enonce: `<p>${corps.nom.replace("X", `${netT(t.x)}${M}`)} Sa masse est $m=${netT(t.m)}${KG}$, et son moment d’inertie par rapport à l’axe est $${JD}=${corps.lit}$.</p><p>On note $d$ la distance de l’axe à G. Ce pendule fait de petites oscillations, sans frottement. $g=${netT(g)}${MS2}$.</p>`,
        questions: [
          nombre(`Calculer $${JD}$.`, J, TOL, "kg·m²", `Remplace dans l’expression donnée. Attention au carré.`, [[corps.J * t.m * t.x, `$${corps.x}$ est au carré.`, "carré oublié"], [t.m * t.x * t.x, `Le nombre devant $m\\,${corps.x}^2$ a disparu.`, "coefficient de J_Δ oublié"], [corps.J * t.x * t.x, "Il manque la masse.", "masse oubliée"]], "un moment d’inertie"),
          nombre(`Calculer la période propre $${TZ}$.`, T, TOL, "s", "Il faut aussi la distance $d$ de l’axe à G.", [[simple(d), "Tu as fait comme si toute la masse était en G.", "toute la masse placée en G"], [2 * PI * Math.sqrt((t.m * g * d) / J), "La fraction est retournée.", "fraction retournée"], [T / (2 * PI), "Il manque $2\\pi$.", "2π oublié"], [(2 * PI * J) / (t.m * g * d), "Tu as oublié la racine.", "racine oubliée"], ...(corps.d !== 1 ? [[2 * PI * Math.sqrt(J / (t.m * g * t.x)), `$d$ est la distance de l’axe à G, pas toute la longueur.`, "dimension du corps prise pour L"]] : [])], "la période d’un pendule pesant"),
          nombre("Calculer la longueur $L$ du pendule simple synchrone.", t.L, TOL, "m", "Écris que les deux périodes sont égales, puis isole $L$.", [[d, "C’est la distance de l’axe à G.", "toute la masse placée en G"], [t.x, "C’est la dimension du corps.", "dimension du corps prise pour L"], [(t.m * d) / J, "La fraction est retournée.", "fraction retournée"], [J / d, "Il manque la masse.", "masse oubliée"], [J / (t.m * g * d), "$g$ se simplifie entre les deux périodes.", "g gardé en trop"]], "la longueur synchrone"),
          plus
            ? qcm(h, "On remplace ce pendule par un pendule simple de longueur $d$. Il bat…", "plus vite", [["plus lentement", "Compare $d$ et $L$ : un fil plus court bat-il plus lentement ?", "effet inversé"], ["au même rythme", "Le corps a sa matière répartie autour de G : cela le ralentit.", "toute la masse placée en G"]], "comparer deux pendules")
            : qcm(h, "On garde la même forme et la même taille, avec un matériau deux fois plus lourd. Le pendule bat…", "au même rythme", [["plus lentement", `La masse est dans $${JD}$ et dans $m\\,g\\,d$ : elle se simplifie.`, "période liée à la masse"], ["plus vite", `La masse est dans $${JD}$ et dans $m\\,g\\,d$ : elle se simplifie.`, "période liée à la masse"]], "l’effet de la masse"),
        ],
        correction: [
          { tex: `${JD}=${corps.lit}=${corps.num}\\times${netT(t.m)}\\times${netT(t.x)}^2${eg(J)}${KM2}` },
          { tex: `d=${netT(d)}${M}\\ \\Rightarrow\\ ${TZ}=2\\pi\\sqrt{\\dfrac{${JD}}{m\\,g\\,d}}=2\\pi\\sqrt{\\dfrac{${nb(J)}}{${netT(t.m)}\\times${netT(g)}\\times${netT(d)}}}${eg(T)}${SEC}` },
          { tex: `2\\pi\\sqrt{\\dfrac Lg}=${TZ}\\ \\Rightarrow\\ L=\\dfrac{${JD}}{m\\,d}=\\dfrac{${nb(J, 4)}}{${netT(t.m)}\\times${netT(d)}}${eg(t.L, 3, [J])}${M}` },
          { t: plus ? "$d$ est plus petite que $L$ : ce pendule simple, plus court, bat plus vite." : `$m$ se simplifie dans $${JD}/(m\\,g\\,d)$ : le rythme ne change pas.` },
        ],
      };
    },
  },

  /* 6 : la masse au-dessus de l'axe et le ressort spiral */
  {
    id: "pen-spiral",
    titre: "Une masse au-dessus de l’axe",
    niveau: 3,
    capacites: capa(14, 21),
    erreurs: ["signe d’un moment", "rappel du poids oublié", "fraction retournée", "racine oubliée", "2π oublié", "dimension mal lue", "longueur oubliée"],
    gen(h) {
      const t = tire(() => { const m = h.int(2, 20) / 100, L = h.int(4, 16) / 20, C = h.int(4, 80) / 20; return { m, L, C, w: C / (m * L * L) - 10 / L }; }, (s) => s.C > 1.3 * s.m * 10 * s.L && s.C < 5 * s.m * 10 * s.L && s.w > 4 && Math.abs(s.w - 1) > 0.2);
      const Cm = t.m * 10 * t.L, T = (2 * PI) / Math.sqrt(t.w), A = "\\dfrac{C}{m\\,L^2}", B = "\\dfrac{g}{L}";
      const q1 = h.pick([true, false]);
      return {
        enonce: `<p>Une tige sans masse, de longueur $L=${netT(t.L)}${M}$, tourne autour d’un axe horizontal placé à son bout du bas. Elle porte à son bout du haut une masse ponctuelle $m=${netT(t.m)}${KG}$. $\\theta$ est son écart à la verticale.</p><p>Un ressort spiral exerce un couple de rappel $-C\\,\\theta$, avec $C=${netT(t.C)}${NMR}$. Les angles restent petits. $${JD}=m\\,L^2$, $g=10${MS2}$, aucun frottement.</p>`,
        questions: [
          q1
            ? qcm(h, "Le mouvement vérifie…", `$${TPP}+\\left(${A}-${B}\\right)\\theta=0$`, [[`$${TPP}+\\left(${A}+${B}\\right)\\theta=0$`, "La masse est au-dessus de l’axe : son poids écarte la tige, il ne la ramène pas.", "signe d’un moment"], [`$${TPP}-\\left(${A}-${B}\\right)\\theta=0$`, "Avec ce signe, le ressort écarterait la tige.", "signe d’un moment"]], "l’équation du mouvement")
            : qcm(h, "Quand $\\theta>0$, le moment du poids est…", "positif : il écarte la tige", [["négatif : il ramène la tige", "Ce serait vrai avec la masse sous l’axe. Ici, elle est au-dessus.", "signe d’un moment"], ["nul : il passe par l’axe", "C’est vrai seulement quand la tige est verticale.", "rappel du poids oublié"]], "le signe du moment du poids"),
          nombre("Au-dessous de quelle valeur de $C$ la tige n’oscille-t-elle plus ?", Cm, TOL, "N·m·rad⁻¹", "Le nombre devant $\\theta$ doit être positif. Quand s’annule-t-il ?", [[(t.m * 10) / t.L, "Tu as divisé par $L$. Un moment, c’est une force fois une distance.", "longueur oubliée"], [t.m * 10, "Il manque la longueur.", "longueur oubliée"], [Cm * t.L, "$L$ n’est pas au carré ici.", "longueur oubliée"], [10 / t.L, `C’est $\\dfrac gL$. Compare $C$ à $m\\,g\\,L$.`, "longueur oubliée"]], "la constante minimale"),
          nombre(`Calculer la période propre $${TZ}$.`, T, TOL, "s", `Calcule d’abord le nombre devant $\\theta$ : il vaut $${OM2}$.`, [[(2 * PI) / Math.sqrt(t.C / (t.m * t.L * t.L)), "Tu as oublié le poids.", "rappel du poids oublié"], [(2 * PI) / Math.sqrt(t.C / (t.m * t.L * t.L) + 10 / t.L), "Le poids s’oppose au ressort : les deux termes se retranchent.", "signe d’un moment"], [(2 * PI) / t.w, "Tu as oublié la racine.", "racine oubliée"], [1 / Math.sqrt(t.w), "Il manque $2\\pi$.", "2π oublié"], [2 * PI * Math.sqrt(t.w), "La fraction est retournée.", "fraction retournée"]], "la période avec deux rappels"),
          qcm(h, `$${A}$ s’exprime en…`, "$\\mathrm{s^{-2}}$", [["$\\mathrm{s^{-1}}$", "Un newton vaut $1\\ \\mathrm{kg\\cdot m\\cdot s^{-2}}$. Remplace, puis simplifie.", "dimension mal lue"], ["$\\mathrm{s^{2}}$", "Un newton vaut $1\\ \\mathrm{kg\\cdot m\\cdot s^{-2}}$. Remplace, puis simplifie.", "dimension mal lue"]], "la dimension d’un terme"),
        ],
        correction: [
          { tex: `m\\,L^2\\,${TPP}=-C\\,\\theta+m\\,g\\,L\\,\\theta\\ \\Rightarrow\\ ${TPP}+\\left(${A}-${B}\\right)\\theta=0`, r: "le ressort ramène, le poids écarte" },
          { tex: `C_{min}=m\\,g\\,L=${netT(t.m)}\\times10\\times${netT(t.L)}=${exT(Cm)}${NMR}` },
          { tex: `${A}-${B}=\\dfrac{${netT(t.C)}}{${netT(t.m)}\\times${netT(t.L)}^2}-\\dfrac{10}{${netT(t.L)}}${eg(t.w)}${S2}\\ \\Rightarrow\\ ${TZ}${eg(T, 3, [t.w])}${SEC}` },
          { tex: `\\dfrac{\\mathrm{kg\\cdot m^2\\cdot s^{-2}}}{\\mathrm{kg\\cdot m^2}}=\\mathrm{s^{-2}}`, r: "$C$ est en $\\mathrm{N\\cdot m}$, le radian n’a pas de dimension" },
        ],
      };
    },
  },

  /* 7 : un ressort, une poulie, une charge */
  {
    id: "pen-compose",
    titre: "Un ressort, une poulie, une charge",
    niveau: 3,
    capacites: capa(31),
    erreurs: ["inertie de la poulie oubliée", "signe en regroupant", "R mal placé", "racine oubliée", "2π oublié", "fraction retournée", "raideur retournée", "effet inversé", "poids oublié", "cm non convertis"],
    gen(h) {
      const t = tire(() => { const m = h.int(2, 20) / 10, K = 10 * h.int(2, 15), r = 5 * h.int(1, 4), q = h.int(2, 40) / 10; return { m, K, r, q, J: +(q * (r / 100) ** 2).toFixed(6) }; }, (s) => s.q / s.m > 0.4 && s.q / s.m < 3 && Math.abs(s.J * 1e4 - Math.round(s.J * 1e4)) < 1e-6 && periode(s.m + s.q, s.K) > 0.4 && Math.abs(s.m - 1) > 0.05 && (s.m * 1000) / s.K >= 2 && (s.m * 10) / s.K <= 0.4);
      const R = t.r / 100, T = periode(t.m + t.q, t.K), dl = (t.m * 10) / t.K, tot = `m+\\dfrac{${JD}}{R^2}`, eq = h.pick([true, false]), lourde = h.pick([true, false]);
      return {
        enonce: `<p>Un fil passe sur une poulie, sans glisser. À gauche, il est attaché à un ressort vertical fixé au sol, de raideur $K=${t.K}${NPM}$. À droite, il porte une charge de masse $m=${netT(t.m)}${KG}$.</p><p>La poulie a un rayon $R=${t.r}${CM}$ et un moment d’inertie $${JD}=${exT(t.J)}${KM2}$. $z$ est la descente de la charge depuis l’équilibre. $g=10${MS2}$, aucun frottement.</p>`,
        questions: [
          nombre("Calculer l’allongement du ressort à l’équilibre.", dl, TOL, "m", "À l’équilibre, la tension du ressort est égale au poids de la charge.", [[t.K / (t.m * 10), "La fraction est retournée.", "raideur retournée"], [t.m / t.K, "Le poids vaut $m\\,g$.", "poids oublié"], [100 * dl, "La réponse est demandée en mètres.", "cm non convertis"]], "l’allongement à l’équilibre"),
          eq
            ? qcm(h, "Le mouvement de la charge vérifie…", `$\\ddot z+\\dfrac{K}{m+${JD}/R^2}\\,z=0$`, [[`$\\ddot z+\\dfrac{K}{m-${JD}/R^2}\\,z=0$`, "La poulie ajoute son inertie, elle n’en retire pas.", "signe en regroupant"], [`$\\ddot z+\\dfrac{K}{m+${JD}\\,R^2}\\,z=0$`, `$${TPP}=\\ddot z/R$, et la force agit au bord : on divise deux fois par $R$.`, "R mal placé"]], "l’équation du mouvement")
            : qcm(h, "$T_1$ est la tension côté ressort, $T_2$ côté charge. Quand la charge accélère vers le bas…", "$T_2>T_1$", [["$T_2=T_1$", "La poulie a une inertie : il faut un moment pour la faire tourner.", "inertie de la poulie oubliée"], ["$T_2<T_1$", "La poulie tournerait alors dans l’autre sens.", "signe en regroupant"]], "les deux tensions"),
          nombre(`Calculer la période propre $${TZ}$.`, T, TOL, "s", "Calcule d’abord l’inertie totale, en kilogrammes.", [[periode(t.m, t.K), Math.abs(periode(t.m + t.J, t.K) / periode(t.m, t.K) - 1) < 0.03 ? `L’inertie de la poulie manque presque entièrement : c’est $${JD}/R^2$ qui s’ajoute à $m$, pas $${JD}$.` : "Tu as oublié l’inertie de la poulie.", "inertie de la poulie oubliée"], [periode(t.m + t.J, t.K), `$${JD}$ n’est pas une masse. C’est $${JD}/R^2$ qui s’ajoute à $m$.`, "R mal placé"], [t.q >= t.m ? NaN : periode(t.m - t.q, t.K), "Les deux inerties s’ajoutent.", "signe en regroupant"], [T / (2 * PI), "Il manque $2\\pi$.", "2π oublié"], [(2 * PI * (t.m + t.q)) / t.K, "Tu as oublié la racine.", "racine oubliée"], [periode(t.K, t.m + t.q), "La fraction est retournée.", "fraction retournée"]], "la période d’un système composé"),
          qcm(h, `On prend une poulie de même rayon, plus ${lourde ? "lourde" : "légère"} et de même forme. La charge oscille…`, lourde ? "plus lentement" : "plus vite", [[lourde ? "plus vite" : "plus lentement", "Moins il y a d’inertie, plus le mouvement est rapide.", "effet inversé"], ["au même rythme", "La poulie tourne avec le fil : son inertie compte.", "inertie de la poulie oubliée"]], "l’effet de la poulie"),
        ],
        correction: [
          { tex: `K\\,\\Delta\\ell_0=m\\,g\\ \\Rightarrow\\ \\Delta\\ell_0=\\dfrac{${netT(t.m)}\\times10}{${t.K}}${eg(dl)}${M}` },
          { tex: `{\\begin{aligned} T_1&=m\\,g+K\\,z \\\\ m\\,g-T_2&=m\\,\\ddot z \\\\ (T_2-T_1)\\,R&=${JD}\\,\\dfrac{\\ddot z}{R} \\end{aligned}}`, r: "le ressort, la charge, la poulie" },
          { tex: `\\ddot z+\\dfrac{K}{${tot}}\\,z=0` },
          { tex: `${tot}=${netT(t.m)}+${netT(t.q)}=${netT(t.m + t.q)}${KG}\\ \\Rightarrow\\ ${TZ}=2\\pi\\sqrt{\\dfrac{${netT(t.m + t.q)}}{${t.K}}}${eg(T)}${SEC}` },
          { t: `Une poulie plus ${lourde ? "lourde a plus" : "légère a moins"} d’inertie : la charge oscille ${lourde ? "plus lentement" : "plus vite"}.` },
        ],
      };
    },
  },

  /* 8 : établir l'équation d'un pendule pesant */
  {
    id: "pen-pesant-ed",
    titre: "Établir l’équation d’un pendule pesant",
    niveau: 2,
    capacites: capa(21, 24),
    erreurs: ["bras de levier faux", "signe d’un moment", "toute la masse placée en G", "fraction retournée", "racine oubliée", "2π oublié", "grand angle traité comme un petit", "toute la masse placée au bout"],
    gen(h) {
      const c = h.pick([{ n: "elle pend par son bout", lit: "\\tfrac13\\,m\\,\\ell^2", J: 1 / 3, d: 1 / 2, dl: "\\dfrac{\\ell}{2}" }, { n: "elle pend par un point situé au quart de sa longueur", lit: "\\tfrac{7}{48}\\,m\\,\\ell^2", J: 7 / 48, d: 1 / 4, dl: "\\dfrac{\\ell}{4}" }]);
      const t = tire(() => ({ l: h.int(4, 40) / 20 }), (s) => Math.abs(s.l - 1) > 0.05);
      const g = 9.8, k = c.d / c.J, A = (k * g) / t.l, T = (2 * PI) / Math.sqrt(A), signe = h.pick([true, false]), s = "\\sin\\theta";
      return {
        enonce: `<p>Une barre homogène, de masse $m$ et de longueur $\\ell=${netT(t.l)}${M}$, tourne autour d’un axe horizontal (Δ) : ${c.n}. Son centre G est à la distance $d=${c.dl}$ de l’axe, et $${JD}=${c.lit}$.</p><p>On l’écarte d’un petit angle et on la lâche. $\\theta$ est son angle avec la verticale, compté dans le sens positif des moments. Aucun frottement, $g=${netT(g)}${MS2}$.</p>`,
        questions: [
          signe
            ? qcm(h, "Le moment du poids par rapport à (Δ) est…", `$-m\\,g\\,d\\,${s}$`, [[`$+m\\,g\\,d\\,${s}$`, "Le poids ramène la barre : son moment est de signe opposé à $\\theta$.", "signe d’un moment"], ["$-m\\,g\\,d\\,\\cos\\theta$", "Quand la barre est verticale, le poids ne la fait pas tourner.", "bras de levier faux"]], "le moment du poids")
            : qcm(h, "La distance de l’axe à la droite du poids est…", `$d\\,${s}$`, [["$d\\,\\cos\\theta$", "Quand la barre est verticale, cette distance est nulle.", "bras de levier faux"], ["$d\\,\\tan\\theta$", "Dessine le triangle : $d$ est son plus grand côté.", "bras de levier faux"]], "le bras de levier du poids"),
          qcm(h, `Pour obtenir une équation en $${TPP}$ et $\\theta$ seuls, on utilise…`, `$${s}\\approx\\theta$`, [["$\\cos\\theta\\approx\\theta$", "Quand $\\theta$ est proche de 0, le cosinus est proche de 1.", "grand angle traité comme un petit"], [`$${s}\\approx1$`, "Aux petits angles, le sinus est proche de 0, pas de 1.", "grand angle traité comme un petit"]], "l’approximation des petits angles"),
          nombre(`L’équation s’écrit $${TPP}+A\\,\\theta=0$. Calculer $A$.`, A, TOL, "s⁻²", `Divise le nombre devant $\\theta$ par celui devant $${TPP}$ : la masse disparaît.`, [[g / (c.d * t.l), "Tu as fait comme si toute la masse était en G.", "toute la masse placée en G"], [1 / A, "La fraction est retournée.", "fraction retournée"], [g / t.l, "Tu as fait comme si toute la masse était au bout.", "toute la masse placée au bout"], [g / (c.J * t.l), "Tu as oublié la fraction dans $d$.", "bras de levier faux"]], "le nombre devant θ"),
          nombre(`Calculer la période propre $${TZ}$.`, T, TOL, "s", `$A$ vaut $${OM2}$.`, [[(2 * PI) / A, "Tu as oublié la racine.", "racine oubliée"], [2 * PI * Math.sqrt(A), "La fraction est retournée.", "fraction retournée"], [1 / Math.sqrt(A), "Il manque $2\\pi$.", "2π oublié"]], "la période d’un pendule pesant"),
        ],
        correction: [
          { tex: `\\sum\\mathcal M_\\Delta=${JD}\\,${TPP}\\ \\Rightarrow\\ -m\\,g\\,d\\,${s}=${JD}\\,${TPP}`, r: "l’axe exerce un moment nul" },
          { tex: `${TPP}+\\dfrac{m\\,g\\,d}{${JD}}\\,\\theta=0`, r: `petits angles : $${s}\\approx\\theta$` },
          { tex: `A=\\dfrac{m\\,g\\,d}{${JD}}=\\dfrac{${c.J === 1 / 3 ? "3\\,g}{2\\,\\ell" : "12\\,g}{7\\,\\ell"}}${eg(A)}${S2}` },
          { tex: `${TZ}=\\dfrac{2\\pi}{\\sqrt A}${eg(T)}${SEC}` },
        ],
      };
    },
  },
];

export const EXERCICES = GABARITS.map((e) => ({ ...e, gen(h) { let x; for (let i = 0; i < 400; i++) { trop = 0; x = e.gen(h); if (!trop) break; } return insecable({ ...x, correction: x.correction.map((c) => (c.tex ? { ...c, tex: groupe(c.tex) } : c)) }); } }));
