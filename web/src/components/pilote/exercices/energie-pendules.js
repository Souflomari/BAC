// @ts-nocheck
/**
 * Les 8 gabarits d'exercices de la leçon « L'énergie des pendules » (plan : docs/refonte/specs/energie-pendules.md §7).
 * Chaque réponse est calculée par le code ; si une erreur classique tombe dans la tolérance de la réponse, le tirage entier est
 * refait (`trop`) : elle ne peut pas être notée juste. Tolérance : 2 % pour un calcul, 12 % pour ce qui se lit sur une figure,
 * 15 % pour ce qui se calcule depuis cette lecture.
 *
 * Capacités : 1.4.5.7 à 14 en SM et en PC, mêmes numéros. Rien en SVT.
 */
import { frTex } from "./nombre.js";

const TOL = { rel: 0.02 }, LU = { rel: 0.12 }, CL = { rel: 0.15 };
const PI = Math.PI, G = 9.8;
const capa = (...n) => n.flatMap((k) => [`pc-sm 1.4.5.${k}`, `pc-pc 1.4.5.${k}`]);

const u = (s) => `\\ \\mathrm{${s}}`;
/** écriture scientifique, avec « = » ou « ≈ » */
const sci = (x) => { const e = Math.floor(Math.log10(Number(x.toPrecision(3))) + 1e-9), m = x / 10 ** e; if (e === 0) return eg(x); return `${eg(m)}\\times10^{${e}}`; };
const NMR = u("N\\cdot m\\cdot rad^{-1}"), NPM = u("N\\cdot m^{-1}"), S2 = u("s^{-2}");
const RS = u("rad\\cdot s^{-1}"), RS2 = u("rad\\cdot s^{-2}"), MS = u("m\\cdot s^{-1}"), MS2 = u("m\\cdot s^{-2}"), NM = u("N\\cdot m"), KG = u("kg"), KM2 = u("kg\\cdot m^2"), N = u("N"), M = u("m"), SEC = u("s"), RAD = u("rad"), CM = u("cm");
const uRS = "rad·s⁻¹", uRS2 = "rad·s⁻²", uMS2 = "m·s⁻²", uKM2 = "kg·m²", uNM = "N·m";
const TP = "\\dot\\theta", TPP = "\\ddot\\theta", JD = "J_\\Delta", MD = "\\sum M_\\Delta";
/** c chiffres significatifs, en écriture ordinaire */
/* le facteur remet au bon arrondi les produits qui finissent par un 5 (1,575 stocké 1,57499…) */
const nb = (x, c = 3) => frTex(x * (1 + 1e-12), Math.max(0, c - 1 - Math.floor(Math.log10(Math.abs(Number(x.toPrecision(c))) || 1) + 1e-9)));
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
    const q = garde.find((g) => Math.abs(g.v - p.v) <= 1.05 * tol.rel * Math.abs(g.v));
    if (q) { if (q.erreur !== p.erreur) trop++; continue; }                          // deux erreurs différentes, une seule valeur : on retire au sort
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
const cell = "border:1px solid var(--color-border-soft);padding:5px 4px;text-align:center";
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
/** d décimales, avec la virgule */
const fx = (x, d) => x.toFixed(d).replace(".", ",");
/** 2,0·10⁻³ : un moment d'inertie écrit comme dans un énoncé */
const pj = (m, e) => `${netT(m)}\\times10^{${e}}`;
const MJ = u("mJ"), JO = u("J");
const TZ = "T_0", EPT = "E_{pt}", EPP = "E_{pp}", EM = "E_m", EC = "E_c", WC = "W_C";
const nE = (i) => `${it("E")}<tspan font-size="13" dy="5">${i}</tspan><tspan dy="-5">&#8203;</tspan>`;      // E_c, E_pt dans une figure
const demi = (k, a) => 0.5 * k * a * a;

const GABARITS = [
  /* 1 : l'énergie et le travail d'un fil tordu */
  {
    id: "ep-torsion",
    titre: "Un fil qu’on tord",
    niveau: 1,
    capacites: capa(7, 8, 9),
    erreurs: ["moment du bout pour tout le trajet", "carré oublié", "degrés dans une formule en radians", "signe du travail", "carré de la différence", "½ oublié", "Eₚₜ dépend de la barre", "unités non converties"],
    gen(h) {
      const deg = h.pick([true, false]);
      const t = tire(() => ({ c: h.int(2, 40) / 2, a: deg ? 5 * h.int(4, 18) : h.int(4, 24) / 20, b: deg ? 5 * h.int(2, 16) : h.int(2, 22) / 20 }), (s) => { const k = deg ? PI / 180 : 1, x = s.a * k, y = s.b * k; return Math.abs(x - y) >= 0.15 && Math.abs(x - 1) > 0.05 && Math.abs(demi(s.c, x) - demi(s.c, y)) >= 0.3; });
      const C = t.c * 1e-3, k = deg ? PI / 180 : 1, a = t.a * k, b = t.b * k, E = 1000 * demi(C, a), F = 1000 * demi(C, b), W = E - F, ang = (x) => (deg ? `${netT(x)}^\\circ` : `${netT(x)}${RAD}`);
      return {
        enonce: `<p>Une barre pend par son centre à un fil d’acier, de constante de torsion $C=${pj(t.c, -3)}${NMR}$. On repère la barre par l’angle $\\theta$, nul quand le fil n’est pas tordu. On prend $${EPT}=0$ dans cette position.</p><p>La barre passe de $\\theta_1=${ang(t.a)}$ à $\\theta_2=${ang(t.b)}$.${deg ? " Garde quatre chiffres pour les angles en radians." : ""}</p>`,
        questions: [
          nombre(`Calculer l’énergie potentielle de torsion en $\\theta_1$, en millijoules.`, E, TOL, "mJ", deg ? "Commence par écrire l’angle en radians." : `Quelle formule donne $${EPT}$ ? Pense au triangle.`, [[E / 1000, "C’est l’énergie en joules. La question demande des millijoules.", "unités non converties"], [2 * E, "Le moment grandit avec l’angle : l’énergie est l’aire d’un triangle. Il manque le $\\dfrac12$.", "moment du bout pour tout le trajet"], [500 * C * a, "L’angle doit être au carré.", "carré oublié"], ...(deg ? [[1000 * demi(C, t.a), "L’angle doit être en radians : multiplie par $\\dfrac{\\pi}{180}$.", "degrés dans une formule en radians"]] : [])], "l’énergie potentielle de torsion"),
          nombre(`Calculer le travail $${WC}$ du couple de torsion de $\\theta_1$ à $\\theta_2$, en millijoules, avec son signe.`, W, { rel: 0.05 }, "mJ", `$${WC}=-\\Delta ${EPT}$ : calcule l’énergie du fil aux deux positions.`, [[-W, `C’est $\\Delta ${EPT}$. Le travail du couple est son opposé.`, "signe du travail"], [1000 * demi(C, a - b), "Tu as mis au carré la différence des angles. Il faut la différence des carrés.", "carré de la différence"], [-1000 * demi(C, a - b), "Tu as mis au carré la différence des angles. Il faut la différence des carrés.", "carré de la différence"], [2 * W, "Il manque le $\\dfrac12$.", "½ oublié"]], "le travail du couple de torsion"),
          qcm(h, `On remplace la barre par une autre, de moment d’inertie deux fois plus grand. Pour le même angle $\\theta_1$, $${EPT}$…`, "reste la même", [["devient plus grande", `Relis $${EPT}=\\dfrac12\\,C\\,\\theta^2$ : aucune grandeur de la barre n’y figure.`, "Eₚₜ dépend de la barre"], ["devient plus petite", `Relis $${EPT}=\\dfrac12\\,C\\,\\theta^2$ : aucune grandeur de la barre n’y figure.`, "Eₚₜ dépend de la barre"]], "ce dont dépend l’énergie du fil"),
        ],
        correction: [
          ...(deg ? [{ tex: `\\theta_1=${t.a}\\times\\dfrac{\\pi}{180}${eg(a, 4)}${RAD}\\qquad\\theta_2${eg(b, 4)}${RAD}` }] : []),
          { tex: `${EPT}(\\theta_1)=\\dfrac12\\,C\\,\\theta_1^2=0{,}5\\times${pj(t.c, -3)}\\times${deg ? nb(a, 4) : netT(t.a)}^2${eg(E, 4, [a], 4)}${MJ}` },
          { tex: `${EPT}(\\theta_2)=\\dfrac12\\,C\\,\\theta_2^2${eg(F, 4)}${MJ}` },
          { tex: `${WC}=${EPT}(\\theta_1)-${EPT}(\\theta_2)${eg(W, 3, [E, F])}${MJ}`, r: W > 0 ? "le fil se détord : il fournit de l’énergie" : "le fil se tord : il prend de l’énergie" },
          { t: `$${EPT}$ dépend du fil et de l’angle, pas de la barre.` },
        ],
      };
    },
  },
  /* 2 : la vitesse d'un pendule de torsion */
  {
    id: "ep-torsion-v",
    titre: "La vitesse d’un pendule de torsion",
    niveau: 2,
    capacites: capa(10, 11),
    erreurs: ["énergie cinétique de translation", "½ oublié", "carré oublié", "racine oubliée", "fraction retournée", "C·θₘ/J_Δ pris pour la vitesse", "Eₘ prise pour E_c", "E_c et Eₚₜ échangées", "vitesse proportionnelle à la distance", "unités non converties"],
    gen(h) {
      const t = tire(() => { const r = h.pick([0.4, 0.6, 0.8]), X = h.int(4, 16) / 20; return { j: h.int(2, 40) / 2, c: h.int(4, 90), X, x: Number((r * X).toFixed(3)) }; }, (s) => { const w = s.X * Math.sqrt(s.c / s.j); return w >= 0.3 && w <= 4 && Math.abs(w - 1) > 0.06 && Math.abs(s.c / s.j - 1) > 0.1; });
      const J = t.j * 1e-3, C = t.c * 1e-3, E = demi(C, t.X), W = t.X * Math.sqrt(C / J), P = demi(C, t.x), w = Math.sqrt((2 * (E - P)) / J), r = t.x / t.X;
      return {
        enonce: `<p>Une barre pendue à un fil de torsion oscille sans frottement. On l’a lâchée sans vitesse de $\\theta_m=${netT(t.X)}${RAD}$. Son moment d’inertie est $${JD}=${pj(t.j, -3)}${KM2}$, et la constante du fil est $C=${pj(t.c, -3)}${NMR}$.</p><p>L’énergie de pesanteur est nulle, et $${EPT}=0$ quand le fil n’est pas tordu.</p>`,
        questions: [
          qcm(h, "L’énergie cinétique du pendule s’écrit…", `$\\dfrac12\\,${JD}\\,${TP}^2$`, [[`$\\dfrac12\\,m\\,${TP}^2$`, `La barre tourne : il faut $${JD}$, pas sa masse.`, "énergie cinétique de translation"], [`$\\dfrac12\\,${JD}\\,${TP}$`, "La vitesse angulaire est au carré.", "carré oublié"]], "l’énergie cinétique d’un solide qui tourne"),
          nombre(`Calculer l’énergie mécanique $${EM}$, en millijoules.`, 1000 * E, TOL, "mJ", "Au départ, la barre est arrêtée. Où est toute l’énergie ?", [[E, "C’est l’énergie en joules. La question demande des millijoules.", "unités non converties"], [2000 * E, "Il manque le $\\dfrac12$.", "½ oublié"], [500 * C * t.X, "L’angle doit être au carré.", "carré oublié"]], "l’énergie mécanique d’un pendule de torsion"),
          nombre(`Calculer la vitesse angulaire maximale $${TP}_{max}$.`, W, TOL, uRS, `En $\\theta=0$, toute l’énergie est cinétique : isole $${TP}_{max}$.`, [[W * W, "C’est son carré. Il manque la racine.", "racine oubliée"], [t.X * Math.sqrt(J / C), "La fraction est retournée.", "fraction retournée"], [(C * t.X) / J, "Les deux carrés comptent : prends la racine de $C/J_\\Delta$.", "C·θₘ/J_Δ pris pour la vitesse"], [W / Math.SQRT2, `Dans $${EC}=\\dfrac12\\,${JD}\\,${TP}^2$, le $\\dfrac12$ compte aussi.`, "½ oublié"]], "la vitesse angulaire maximale"),
          nombre(`Calculer la valeur absolue de $${TP}$ quand la barre passe en $\\theta=${netT(t.x)}${RAD}$.`, w, TOL, uRS, `Calcule d’abord $${EC}=${EM}-${EPT}$ en ce point.`, [[W, `Tu as pris $${EC}=${EM}$. Une partie de l’énergie est encore dans le fil.`, "Eₘ prise pour E_c"], [W * r, `Tu as pris $${EPT}$ à la place de $${EC}$.`, "E_c et Eₚₜ échangées"], [W * (1 - r), "La vitesse n’est pas proportionnelle au chemin fait. Passe par les énergies.", "vitesse proportionnelle à la distance"], [w * w, "C’est son carré. Il manque la racine.", "racine oubliée"]], "la vitesse angulaire en un angle donné"),
        ],
        correction: [
          { tex: `${EM}=\\dfrac12\\,C\\,\\theta_m^2=0{,}5\\times${pj(t.c, -3)}\\times${netT(t.X)}^2${rond(1000 * E, 3) ? "=" : "\\approx "}${nb(1000 * E)}${MJ}`, r: "au départ, la vitesse est nulle" },
          { tex: `\\dfrac12\\,${JD}\\,${TP}_{max}^2=${EM}\\ \\Rightarrow\\ ${TP}_{max}=\\theta_m\\sqrt{\\dfrac{C}{${JD}}}${eg(W)}${RS}` },
          { tex: `${EC}=${EM}-\\dfrac12\\,C\\,\\theta^2${eg(1000 * (E - P), 3, [1000 * E])}${MJ}` },
          { tex: `|${TP}|=\\sqrt{\\dfrac{2\\,${EC}}{${JD}}}${eg(w)}${RS}` },
        ],
      };
    },
  },
  /* 3 : un pendule pesant, aux petits angles */
  {
    id: "ep-pesant",
    titre: "Un pendule lâché d’un petit angle",
    niveau: 2,
    capacites: capa(13, 14),
    erreurs: ["hauteur en cosinus", "arc pris pour la hauteur", "degrés dans une formule en radians", "½ oublié", "carré oublié", "racine oubliée", "toute la longueur prise pour d", "vitesse angulaire prise pour la vitesse", "un ½ perdu", "unités non converties"],
    gen(h) {
      const bar = h.pick([true, false]);
      const t = tire(() => ({ m: h.int(2, 20) / 20, l: h.int(6, 40) / 20, A: h.int(5, 16) }), (s) => { const v = (s.A * PI) / 180 * Math.sqrt(bar ? (1.5 * G) / s.l : G * s.l); return Math.abs(s.l - 1) > 0.05 && Math.abs(v - 1) > 0.06 && Math.abs(v - 0.5) > 0.03; });
      const a = (t.A * PI) / 180, d = bar ? t.l / 2 : t.l, dl = bar ? "\\dfrac{\\ell}{2}" : "\\ell", E = demi(t.m * G * d, a), w = a * Math.sqrt(bar ? (1.5 * G) / t.l : G / t.l), v = bar ? w : w * t.l, uv = bar ? uRS : "m·s⁻¹", nom = bar ? `${TP}_{max}` : "v_{max}";
      return {
        enonce: `<p>${bar ? `Une barre homogène de masse $m=${netT(t.m)}${KG}$ et de longueur $\\ell=${netT(t.l)}${M}$ tourne sans frottement autour d’un axe horizontal qui passe par son bout. $${JD}=\\dfrac13\\,m\\,\\ell^2$.` : `Une bille de masse $m=${netT(t.m)}${KG}$ pend à un fil de longueur $\\ell=${netT(t.l)}${M}$. On néglige les frottements. $${JD}=m\\,\\ell^2$.`}</p><p>On l’écarte de $\\theta_0=${t.A}^\\circ$, puis on la lâche sans vitesse. On prend $${EPP}=0$ au point le plus bas de ${bar ? "son centre G" : "la bille"}, $g=${netT(G)}${MS2}$ et $\\cos\\theta\\approx1-\\dfrac{\\theta^2}{2}$ ($\\theta$ en radians). Garde trois chiffres pour l’angle en radians.</p>`,
        questions: [
          qcm(h, `Entre le point le plus bas et l’angle $\\theta$, ${bar ? "G" : "la bille"} monte de…`, `$${dl}\\,(1-\\cos\\theta)$`, [[`$${dl}\\,\\cos\\theta$`, "C’est la distance verticale sous l’axe. Pour $\\theta=0$, la hauteur gagnée doit être nulle.", "hauteur en cosinus"], bar ? ["$\\ell\\,(1-\\cos\\theta)$", "C’est la hauteur gagnée par le bout de la barre. Le poids s’applique en G.", "toute la longueur prise pour d"] : ["$\\ell\\,(1-\\sin\\theta)$", "Pour $\\theta=0$, la hauteur gagnée doit être nulle.", "hauteur en cosinus"]], "la hauteur gagnée"),
          nombre(`Calculer l’énergie mécanique $${EM}$, en millijoules.`, 1000 * E, { rel: 0.04 }, "mJ", "Au départ, la vitesse est nulle. L’angle doit être en radians.", [[E, "C’est l’énergie en joules. La question demande des millijoules.", "unités non converties"], [1000 * demi(t.m * G * d, t.A), "L’angle doit être en radians : multiplie par $\\dfrac{\\pi}{180}$.", "degrés dans une formule en radians"], [2000 * E, bar ? "Il manque un facteur $\\dfrac12$ : celui de $\\theta^2/2$, ou celui de $\\ell/2$." : "Il manque le $\\dfrac12$ de $\\theta^2/2$.", bar ? "un ½ perdu" : "½ oublié"], [1000 * t.m * G * d * a, "Tu as pris l’arc pour la hauteur : le carré de l’angle a disparu.", "arc pris pour la hauteur"], [500 * t.m * G * d * a, "L’angle doit être au carré.", "carré oublié"]], "l’énergie mécanique aux petits angles"),
          nombre(`Calculer ${bar ? "la vitesse angulaire" : "la vitesse"} maximale $${nom}$.`, v, TOL, uv, "Au point le plus bas, toute l’énergie est cinétique.", [[v * v, "C’est son carré. Il manque la racine.", "racine oubliée"], [v / Math.SQRT2, "Tu as oublié le $\\dfrac12$ de l’énergie cinétique.", "½ oublié"], [v * (180 / PI), "L’angle doit être en radians.", "degrés dans une formule en radians"], ...(bar ? [[a * Math.sqrt((3 * G) / t.l), "Il manque un facteur $\\dfrac12$ dans l’énergie de départ : celui de $\\theta^2/2$, ou celui de $\\ell/2$.", "un ½ perdu"]] : [[w, "C’est la vitesse angulaire. Multiplie-la par $\\ell$ : $v=\\ell\\,\\dot\\theta$.", "vitesse angulaire prise pour la vitesse"]])], "la vitesse au point le plus bas"),
        ],
        correction: [
          { tex: `\\theta_0=${t.A}\\times\\dfrac{\\pi}{180}${eg(a)}${RAD}` },
          { tex: `${EPP}=m\\,g\\,${dl}\\,(1-\\cos\\theta)\\approx\\dfrac12\\,m\\,g\\,${dl}\\,\\theta^2` },
          { tex: `${EM}=\\dfrac12\\,m\\,g\\,${dl}\\,\\theta_0^2${eg(1000 * E)}${MJ}`, r: "au départ, la vitesse est nulle" },
          bar ? { tex: `\\dfrac12\\,${JD}\\,${TP}_{max}^2=${EM}\\ \\Rightarrow\\ ${TP}_{max}=\\theta_0\\sqrt{\\dfrac{3\\,g}{2\\,\\ell}}${eg(w)}${RS}` } : { tex: `\\dfrac12\\,m\\,v_{max}^2=${EM}\\ \\Rightarrow\\ v_{max}=\\theta_0\\sqrt{g\\,\\ell}${eg(v)}${MS}` },
        ],
      };
    },
  },
  /* 4 : l'énergie en fonction du temps */
  {
    id: "ep-diagramme-t",
    titre: "L’énergie du fil au cours du temps",
    niveau: 3,
    capacites: capa(7, 8, 9, 11, 12),
    erreurs: ["nombre imprimé pris pour la valeur lue", "période de l’énergie prise pour T₀", "½ oublié", "unités non converties", "E_c et Eₚₜ échangées", "Eₘ prise pour E_c", "signe du travail", "carré oublié", "un quart de période pris pour T₀", "énergie de départ oubliée"],
    gen(h) {
      const haut = h.pick([true, false]);                       // lâché d'un angle, ou lancé depuis l'équilibre
      const t = tire(() => { const n = h.pick([4, 8]), dv = h.pick([0.5, 1, 2, 5]), dt = h.pick([0.05, 0.1, 0.2]), X = h.int(4, 16) / 20; return { n, dv, dt, X, E: n * dv, T: 12 * dt, C: (2e-3 * n * dv) / (X * X) }; }, (s) => s.C >= 0.005 && s.C <= 0.4);
      const f = (x) => t.E * (haut ? Math.cos : Math.sin)((2 * PI * x) / t.T) ** 2, [i, j] = h.pick(haut ? [[1, 2], [2, 1], [5, 4], [4, 5]] : [[1, 5], [2, 4]]), a = i * t.dt, b = j * t.dt, Ec = t.E - f(a), W = f(0) - f(b), imp = t.n === 8 ? h.pick([3, 5]) : h.pick([2, 3]);
      return {
        enonce: `<p>Un pendule de torsion oscille sans frottement, avec une amplitude $\\theta_m=${netT(t.X)}${RAD}$. À $t=0$, ${haut ? "on le lâche sans vitesse" : "il passe par sa position d’équilibre"}. La figure donne son énergie potentielle de torsion $${EPT}$. Elle est nulle quand le fil n’est pas tordu.</p>`,
        figure: figure({ i1: 14, du: t.dt, j1: t.n + 1, dv: t.dv, nu: [2, 4, 6, 8, 10, 12], nv: [imp], nomU: `${it("t")} (s)`, nomV: `${nE("pt")} (mJ)`, courbes: [{ fn: f, a: 0, b: 14 * t.dt }], alt: `L’énergie potentielle de torsion en fonction du temps, sur quadrillage : elle varie entre zéro et un maximum, et part de ${haut ? "son maximum" : "zéro"}. Le maximum est à ${t.n} carreaux de haut, et deux maximums voisins sont à 6 carreaux l’un de l’autre. Un carreau vaut ${net(t.dt)} s en largeur et ${net(t.dv)} mJ en hauteur` }),
        questions: [
          nombre(`Déterminer l’énergie mécanique $${EM}$, en millijoules.`, t.E, { rel: 0.1 }, "mJ", `Quand $${EC}$ est nulle, que vaut $${EPT}$ ?`, [[imp * t.dv, "Ce nombre donne l’échelle. La courbe monte plus haut.", "nombre imprimé pris pour la valeur lue"], [t.n * imp * t.dv, `Un carreau ne vaut pas ce nombre : il est écrit à ${imp} carreaux de l’axe.`, "nombre imprimé pris pour la valeur lue"]], "lire E_m sur E_pt(t)"),
          nombre(`Donner la période propre $${TZ}$ du pendule.`, t.T, LU, "s", "Le fil est tordu au maximum deux fois par oscillation : d’un côté, puis de l’autre.", [[t.T / 2, "C’est la période de l’énergie. Le pendule n’a fait que la moitié d’une oscillation.", "période de l’énergie prise pour T₀"], [t.T / 4, "Tu as mesuré du maximum au zéro.", "un quart de période pris pour T₀"]], "la période du pendule, lue sur l’énergie"),
          nombre("Calculer la constante de torsion $C$.", t.C, CL, "N·m·rad⁻¹", `$${EM}=\\dfrac12\\,C\\,\\theta_m^2$ : isole $C$, avec des joules.`, [[t.C / 2, "Le facteur $2$ a disparu.", "½ oublié"], [1000 * t.C, "L’énergie doit être en joules.", "unités non converties"], [t.C * t.X, "L’angle doit être au carré.", "carré oublié"]], "la constante de torsion depuis un diagramme"),
          nombre(`Trouver l’énergie cinétique à l’instant $t_1=${netT(a)}${SEC}$, en millijoules.`, Ec, LU, "mJ", `La courbe donne $${EPT}$. Que faut-il ajouter pour atteindre $${EM}$ ?`, [[t.E - Ec, `C’est $${EPT}$, lue sur la courbe.`, "E_c et Eₚₜ échangées"], [t.E, `C’est $${EM}$. Une partie est dans le fil.`, "Eₘ prise pour E_c"]], "l’énergie cinétique à un instant"),
          nombre(`Trouver le travail $${WC}$ du couple de torsion entre $t=0$ et $t_2=${netT(b)}${SEC}$, en millijoules, avec son signe.`, W, LU, "mJ", `$${WC}=-\\Delta ${EPT}$ : lis la courbe aux deux instants.`, [[-W, `C’est $\\Delta ${EPT}$ : le signe est inversé.`, "signe du travail"], ...(haut ? [t.E - W, W - t.E].map((x) => [x, "Lis la courbe à $t=0$ aussi : le travail est une différence.", "énergie de départ oubliée"]) : [[t.E + W, `C’est $${EC}$ à $t_2$. Le travail se calcule avec $${EPT}$.`, "E_c et Eₚₜ échangées"]])], "le travail du couple entre deux instants"),
        ],
        correction: [
          { t: `Le nombre ${net(imp * t.dv)} est à ${imp} carreaux de l’axe : un carreau vaut ${net(t.dv)} mJ. Le maximum est à ${t.n} carreaux : $${EM}=${netT(t.E)}${MJ}$.` },
          { t: `D’un maximum au suivant, il y a ${net(t.T / 2)} s. C’est une demi-oscillation : $${TZ}=${netT(t.T)}${SEC}$.` },
          { tex: `C=\\dfrac{2\\,${EM}}{\\theta_m^2}=\\dfrac{2\\times${exT(t.E / 1000)}}{${netT(t.X)}^2}${eg(t.C)}${NMR}` },
          { tex: `${EC}(t_1)=${EM}-${EPT}(t_1)=${netT(t.E)}-${netT(f(a))}=${netT(Ec)}${MJ}` },
          { tex: `${WC}=${EPT}(0)-${EPT}(t_2)=${netT(f(0))}-${netT(f(b))}=${netT(W)}${MJ}` },
        ],
      };
    },
  },
  /* 5 : l'énergie en fonction de l'angle */
  {
    id: "ep-diagramme-theta",
    titre: "Un diagramme d’énergie",
    niveau: 3,
    capacites: capa(12, 10, 13, 14),
    erreurs: ["nombre imprimé pris pour la valeur lue", "largeur totale prise pour θₘ", "½ oublié", "racine oubliée", "unités non converties", "moitié de l’angle, moitié de l’énergie", "E_c et E_p échangées"],
    gen(h) {
      const cin = h.pick([true, false]), tors = h.pick([true, false]), Ep = tors ? EPT : EPP;
      const t = tire(() => { const n = h.pick([4, 8]), dv = h.pick([1, 2, 5, 10]), i = h.pick([4, 6]), du = tors ? h.pick([0.05, 0.1]) : 0.05, E = n * dv, X = i * du; return { n, dv, i, du, E, X, m: 50 * h.int(1, 10), K: (2e-3 * E) / (X * X) }; }, (s) => { const L = s.K / ((s.m / 1000) * G), v = Math.sqrt((2 * s.E) / s.m); return s.X <= 0.61 && (tors ? s.K >= 0.01 && s.K <= 0.8 : L >= 0.3 && L <= 2 && Math.abs(v - 1) > 0.2); });
      const fn = cin ? (x) => t.E - 1000 * demi(t.K, x) : (x) => 1000 * demi(t.K, x), imp = t.n === 8 ? h.pick([3, 5]) : h.pick([2, 3]), v = Math.sqrt((2 * t.E) / t.m), c = h.pick([true, false]), val = c ? 0.75 * t.E : 0.25 * t.E, eq = t.X / Math.SQRT2, lire = h.pick([true, false]);
      const nom = tors ? "potentielle de torsion" : "potentielle de pesanteur";
      return {
        enonce: `<p>${tors ? "Un pendule de torsion oscille sans frottement." : `Une bille de masse $m=${t.m}${u("g")}$, au bout d’un fil, oscille sans frottement, aux petits angles.`} La figure donne son énergie ${cin ? `<b>cinétique</b> $${EC}$` : `<b>${nom}</b> $${Ep}$`} en fonction de l’angle $\\theta$. L’énergie potentielle est nulle en $\\theta=0$.</p>`,
        figure: figure({ i0: -t.i - 1, i1: t.i + 1, du: t.du, j1: t.n + 1, dv: t.dv, nu: [-t.i, -t.i / 2, 0, t.i / 2, t.i], nv: [imp], nomU: `${it("θ")} (rad)`, nomV: `${nE(cin ? "c" : tors ? "pt" : "pp")} (mJ)`, courbes: [{ fn, a: -t.X, b: t.X }], alt: `${cin ? "Parabole ouverte vers le bas : l’énergie cinétique" : "Parabole ouverte vers le haut : l’énergie potentielle"} en fonction de l’angle, sur quadrillage. Elle s’étend de ${t.i} carreaux de chaque côté de zéro, et monte à ${t.n} carreaux. Un carreau vaut ${net(t.du)} rad en largeur et ${net(t.dv)} mJ en hauteur` }),
        questions: [
          nombre("Lire l’amplitude $\\theta_m$.", t.X, LU, "rad", "L’amplitude se compte depuis zéro.", [[2 * t.X, "C’est toute la largeur de la courbe. L’amplitude part de zéro.", "largeur totale prise pour θₘ"], [t.X / 2, "Va jusqu’au bout de la courbe : c’est là que le pendule fait demi-tour.", "nombre imprimé pris pour la valeur lue"]], "lire θₘ"),
          nombre(`Déterminer l’énergie mécanique $${EM}$, en millijoules.`, t.E, { rel: 0.1 }, "mJ", cin ? "Où l’énergie est-elle tout entière cinétique ?" : "Où la vitesse est-elle nulle ?", [[imp * t.dv, "Ce nombre donne l’échelle. La courbe monte plus haut.", "nombre imprimé pris pour la valeur lue"], [t.n * imp * t.dv, `Un carreau ne vaut pas ce nombre : il est écrit à ${imp} carreaux de l’axe.`, "nombre imprimé pris pour la valeur lue"]], "lire E_m sur un diagramme"),
          tors
            ? nombre("Calculer la constante de torsion $C$.", t.K, { rel: 0.2 }, "N·m·rad⁻¹", `$${EM}=\\dfrac12\\,C\\,\\theta_m^2$ : isole $C$, avec des joules.`, [[t.K / 2, "Le facteur $2$ a disparu.", "½ oublié"], [1000 * t.K, "L’énergie doit être en joules.", "unités non converties"], [t.K / 4, "Tu as pris toute la largeur de la courbe pour $\\theta_m$.", "largeur totale prise pour θₘ"]], "la constante de torsion depuis un diagramme")
            : nombre("Calculer la vitesse maximale $v_{max}$ de la bille.", v, CL, "m·s⁻¹", `En $\\theta=0$, $${EM}=\\dfrac12\\,m\\,v_{max}^2$. Écris tout en joules et en kilogrammes.`, [[v / Math.SQRT2, "Tu as oublié le $\\dfrac12$ de l’énergie cinétique.", "½ oublié"], [v * v, "C’est son carré. Il manque la racine.", "racine oubliée"], [v * Math.sqrt(1000), "L’énergie est en joules, la masse en kilogrammes.", "unités non converties"], [v / Math.sqrt(1000), "L’énergie est en joules, la masse en kilogrammes.", "unités non converties"]], "la vitesse maximale depuis un diagramme"),
          lire
            ? nombre(`Donner l’énergie ${c ? "cinétique" : nom} en $\\theta=${netT(t.X / 2)}${RAD}$, en millijoules.`, val, LU, "mJ", c === cin ? "Cette énergie se lit directement sur la courbe." : "La courbe donne l’autre énergie. Que vaut leur somme ?", [[t.E - val, "C’est l’autre énergie. Relis le nom de l’axe.", "E_c et E_p échangées"], [t.E / 2, "À la moitié de l’angle, l’énergie n’est pas partagée en deux : l’angle est au carré.", "moitié de l’angle, moitié de l’énergie"]], "l’énergie en un angle")
            : nombre(`Trouver l’angle positif pour lequel $${EC}=${Ep}$.`, eq, { rel: 0.08 }, "rad", `Si elles sont égales, chacune vaut la moitié de $${EM}$. Que devient $\\theta^2$ ?`, [[t.X / 2, "La moitié de l’énergie n’est pas la moitié de l’angle : l’angle est au carré.", "moitié de l’angle, moitié de l’énergie"], [(t.X * t.X) / 2, "C’est $\\theta^2$. Il manque la racine.", "racine oubliée"]], "l’angle où les deux énergies sont égales"),
        ],
        correction: [
          { t: `La courbe s’arrête à $${netT(t.X)}${RAD}$ : $\\theta_m=${netT(t.X)}${RAD}$.` },
          { t: `Le nombre ${net(imp * t.dv)} est à ${imp} carreaux de l’axe : un carreau vaut ${net(t.dv)} mJ. ${cin ? `En $\\theta=0$, $${Ep}=0$` : `En $\\theta_m$, $${EC}=0$`} : $${EM}=${t.n}\\times${netT(t.dv)}=${netT(t.E)}${MJ}$.` },
          tors ? { tex: `C=\\dfrac{2\\,${EM}}{\\theta_m^2}=\\dfrac{2\\times${exT(t.E / 1000)}}{${netT(t.X)}^2}${eg(t.K)}${NMR}` } : { tex: `v_{max}=\\sqrt{\\dfrac{2\\,${EM}}{m}}=\\sqrt{\\dfrac{2\\times${exT(t.E / 1000)}}{${exT(t.m / 1000)}}}${eg(v)}${MS}` },
          lire ? { t: `En $\\dfrac{\\theta_m}{2}$, $${Ep}=\\dfrac14${EM}=${netT(t.E / 4)}${MJ}$ et $${EC}=\\dfrac34${EM}=${netT(0.75 * t.E)}${MJ}$.` }
            : { tex: `${EC}=${Ep}\\ \\Rightarrow\\ \\theta^2=\\dfrac{\\theta_m^2}{2}\\ \\Rightarrow\\ \\theta=\\dfrac{\\theta_m}{\\sqrt2}${eg(eq)}${RAD}` },
        ],
      };
    },
  },
  /* 6 : osciller ou tourner */
  {
    id: "ep-tour",
    titre: "Osciller ou faire le tour",
    niveau: 3,
    capacites: capa(12),
    erreurs: ["la ligne et la courbe mal comparées", "largeur totale prise pour θₘ", "E_c et E_p échangées", "l’horizontale prise pour le sommet"],
    gen(h) {
      const tour = h.pick([true, false]), n = 4, dv = h.pick([0.5, 1, 2, 5]), s = n * dv, k = tour ? h.pick([5, 6]) : h.pick([1, 3]), E = k * dv, th = Math.acos(1 - (2 * k) / n) * (180 / PI), fn = (a) => (s / 2) * (1 - Math.cos((a * PI) / 180));
      return {
        enonce: `<p><b>Pour aller plus loin en PC : une situation tombée en SM (2010, rattrapage).</b> Une barre peut tourner sans frottement autour d’un axe horizontal qui passe par son bout. On la lance d’en bas. La courbe donne son énergie potentielle de pesanteur, le trait horizontal son énergie mécanique $${EM}$. L’angle $\\theta$ est en degrés. En $\\theta=180^\\circ$, la barre est debout, au-dessus de l’axe.</p>`,
        figure: figure({ i0: -7, i1: 7, du: 30, j1: 7, dv, nu: [-6, -3, 0, 3, 6], nv: [2], nomU: `${it("θ")} (°)`, nomV: `${nE("pp")}, ${nE("m")} (J)`, courbes: [{ fn, a: -210, b: 210 }, { fn: () => E, a: -210, b: 210, tirets: true }], alt: `Une courbe en vallée : l’énergie potentielle, nulle en 0°, et ses sommets à 4 carreaux de haut, en 180° et −180°. Un trait horizontal à ${k} ${k > 1 ? "carreaux" : "carreau"} de haut. Un carreau vaut 30° en largeur et ${net(dv)} J en hauteur` }),
        questions: [
          qcm(h, "La barre…", tour ? "tourne toujours dans le même sens" : "oscille autour de $\\theta=0$", tour ? [["oscille autour de $\\theta=0$", "Pour osciller, elle doit s’arrêter quelque part. Le trait ne touche pas la courbe.", "la ligne et la courbe mal comparées"], ["monte et reste debout, en haut", `En haut, il lui reste de l’énergie cinétique : compare $${EM}$ au sommet.`, "la ligne et la courbe mal comparées"]] : [["tourne toujours dans le même sens", "Pour passer en haut, il lui faudrait plus d’énergie que le sommet de la courbe.", "la ligne et la courbe mal comparées"], ["monte et reste penchée, arrêtée", "Elle s’arrête un instant, puis son poids la ramène.", "la ligne et la courbe mal comparées"]], "osciller ou tourner"),
          nombre(`Que vaut $${EC}$ quand la barre passe en bas, en joules ?`, E, LU, "J", `En $\\theta=0$, que vaut l’énergie potentielle ?`, [[s, "C’est la hauteur du sommet de la courbe.", "E_c et E_p échangées"], [0, "En bas, c’est l’énergie potentielle qui est nulle.", "E_c et E_p échangées"]], "l’énergie cinétique en bas"),
          nombre("Quelle énergie, au moins, faut-il donner à la barre en bas pour qu’elle fasse le tour, en joules ?", s, LU, "J", "Elle doit passer par la position la plus haute.", [[s / 2, "C’est l’énergie à l’horizontale. Il faut encore monter jusqu’en haut.", "l’horizontale prise pour le sommet"], [E, "C’est l’énergie qu’elle a ici. Regarde la hauteur du sommet.", "la ligne et la courbe mal comparées"]], "l’énergie pour faire le tour"),
          nombre("Quel est le plus grand angle atteint, en degrés ? Si la barre fait le tour, écris 180.", tour ? 180 : th, { rel: 0.06 }, "°", "Où le trait coupe-t-il la courbe ? Et s’il ne la coupe pas ?", [...(tour ? [] : [[2 * th, "C’est la largeur totale. L’angle se compte depuis zéro.", "largeur totale prise pour θₘ"], [180, "C’est le sommet. La barre s’arrête avant.", "la ligne et la courbe mal comparées"]]), [90, "C’est l’horizontale. Compare le trait et la courbe.", "la ligne et la courbe mal comparées"]], "l’angle maximal, lu sur un diagramme"),
        ],
        correction: [
          { t: tour ? `Le trait passe au-dessus de toute la courbe : $${EC}=${EM}-${EPP}$ n’est jamais nulle. La barre tourne.` : `Le trait coupe la courbe en $\\pm${netT(th)}^\\circ$ : là, $${EC}=0$, et la barre repart dans l’autre sens. Elle oscille.` },
          ...(tour ? [{ t: "Elle passe donc par tous les angles : on écrit 180." }] : []),
          { tex: `${EC}(0)=${EM}-0=${netT(E)}${JO}`, r: "en bas" },
          { t: `Pour faire le tour, il faut plus que l’énergie du sommet : $${netT(s)}${JO}$.` },
        ],
      };
    },
  },
  /* 7 : des crêtes qui baissent */
  {
    id: "ep-cretes",
    titre: "Un pendule qui s’épuise",
    niveau: 3,
    capacites: capa(13, 14),
    erreurs: ["le frottement oublié", "signe de la variation", "carré de la différence", "½ oublié", "carré oublié", "le travail mal attribué", "perte totale prise pour une oscillation", "unités non converties"],
    gen(h) {
      const t = tire(() => { const X = h.int(18, 28) / 100, q = h.int(70, 92) / 100, n = h.pick([10, 20]), b = [1, 2, 3].map(() => 1 + (h.int(-8, 8)) / 1000); const r = [X, ...[1, 2, 3].map((k) => Number((X * q ** k * b[k - 1]).toFixed(3)))]; return { m: h.int(4, 20) / 200, l: h.int(8, 36) / 20, n, r }; }, (s) => s.r[0] - s.r[3] >= 0.04 && s.r[3] >= 0.05 && demi(s.m * G * s.l, s.r[0]) * 1000 >= 3);
      const k = 1000 * t.m * G * t.l, E = demi(k, t.r[0]), F = demi(k, t.r[3]), D = F - E, N = 3 * t.n;
      const cause = [`$\\Delta ${EM}$ est égale au travail…`, "des frottements", [["du poids", `Le travail du poids est déjà compté, dans $${EPP}$.`, "le travail mal attribué"], ["de la tension du fil", "La tension est perpendiculaire à la vitesse : elle ne travaille pas.", "le travail mal attribué"]]];
      return {
        enonce: `<p>Une balle de masse $m=${netT(t.m)}${KG}$ oscille au bout d’un fil de longueur $\\ell=${netT(t.l)}${M}$. On relève l’angle maximal $\\theta$, du même côté, selon le nombre d’oscillations :</p>` + tableau([["nombre", 0, t.n, 2 * t.n, 3 * t.n], ["$\\theta$ (rad)", ...t.r.map((x) => fx(x, 3))]]) + `<p>On prend $${EPP}=0$ au point le plus bas, $${EPP}=\\dfrac12\\,m\\,g\\,\\ell\\,\\theta^2$ et $g=${netT(G)}${MS2}$.</p>`,
        questions: [
          nombre(`Calculer l’énergie mécanique au départ, en millijoules.`, E, TOL, "mJ", "À l’angle maximal, la vitesse est nulle.", [[E / 1000, "C’est l’énergie en joules. La question demande des millijoules.", "unités non converties"], [2 * E, "Il manque le $\\dfrac12$.", "½ oublié"], [(k * t.r[0]) / 2, "L’angle doit être au carré.", "carré oublié"]], "l’énergie mécanique sur une crête"),
          nombre(`Calculer la variation $\\Delta ${EM}$ entre la première et la dernière mesure, en millijoules, avec son signe.`, D, { rel: 0.03 }, "mJ", "Arrivée moins départ. La vitesse est nulle aux deux instants.", [[-D, "L’énergie diminue : sa variation est négative.", "signe de la variation"], [0, "Les crêtes baissent : l’énergie mécanique ne se conserve pas.", "le frottement oublié"], [-demi(k, t.r[0] - t.r[3]), "Tu as mis au carré la différence des angles.", "carré de la différence"], [2 * D, "Il manque le $\\dfrac12$.", "½ oublié"]], "ΔE_m entre deux crêtes"),
          nombre(`Diviser $|\\Delta ${EM}|$ par le nombre total d’oscillations. Donner le résultat en millijoules.`, -D / N, { rel: 0.04 }, "mJ", `Combien d’oscillations y a-t-il entre la première et la dernière mesure ?`, [[-D, `C’est la perte pour les ${N} oscillations.`, "perte totale prise pour une oscillation"], [-D / 3, `D’une mesure à la suivante, il y a ${t.n} oscillations.`, "perte totale prise pour une oscillation"]], "la perte moyenne par oscillation"),
          qcm(h, cause[0], cause[1], cause[2], "la cause de la perte d’énergie"),
        ],
        correction: [
          { tex: `${EM}=\\dfrac12\\,m\\,g\\,\\ell\\,\\theta^2=0{,}5\\times${netT(t.m)}\\times${netT(G)}\\times${netT(t.l)}\\times${netT(t.r[0])}^2${eg(E)}${MJ}`, r: "au départ" },
          { tex: `\\Delta ${EM}=\\dfrac12\\,m\\,g\\,\\ell\\,\\left(${netT(t.r[3])}^2-${netT(t.r[0])}^2\\right)${eg(D)}${MJ}` },
          { tex: `\\dfrac{${nb(-D, 4)}}{${N}}${eg(-D / N, 3, [D], 4)}${MJ}`, r: "par oscillation, en moyenne" },
          { t: "Le poids ne fait qu’échanger les deux énergies, et la tension ne travaille pas. L’énergie perdue passe dans l’air, en chaleur." },
        ],
      };
    },
  },
  /* 8 : démontrer */
  {
    id: "ep-demontre",
    titre: "Démontrer, ligne par ligne",
    niveau: 3,
    capacites: capa(14, 10, 11, 13),
    erreurs: ["½ oublié", "signe perdu", "énergie cinétique de translation", "carré oublié", "dérivée d’un carré", "fraction retournée", "racine oubliée", "2π oublié", "barre prise pour un pendule simple"],
    gen(h) {
      const c = h.pick(["barre", "bille", "torsion"]), l = tire(() => h.int(6, 40) / 20, (x) => Math.abs(x - 1) > 0.04), j = h.int(4, 40) / 2, cc = h.int(4, 60);
      const w2 = c === "barre" ? (1.5 * G) / l : c === "bille" ? G / l : cc / j, T = (2 * PI) / Math.sqrt(w2), d = c === "barre" ? "d" : "\\ell", Ep = c === "torsion" ? EPT : EPP;
      if (Math.abs(w2 - 1) < 0.1 || T > 8 || T < 0.4) return this.gen(h);
      const k = c === "torsion" ? "C" : `m\\,g\\,${d}`, premier = c === "torsion"
        ? qcm(h, `Première ligne : $${EPT}=$ …`, "$\\dfrac12\\,C\\,\\theta^2$", [["$C\\,\\theta^2$", "Le moment grandit peu à peu : l’énergie est l’aire d’un triangle.", "½ oublié"], ["$\\dfrac12\\,C\\,\\theta$", "L’angle est au carré.", "carré oublié"]], "l’énergie potentielle de torsion")
        : qcm(h, `On remplace $\\cos\\theta$ par $1-\\dfrac{\\theta^2}{2}$ dans $${EPP}=${k}\\,(1-\\cos\\theta)$. Il vient $${EPP}\\approx$ …`, `$\\dfrac12\\,${k}\\,\\theta^2$`, [[`$${k}\\,\\theta^2$`, "Le $2$ de $\\theta^2/2$ a disparu.", "½ oublié"], [`$-\\dfrac12\\,${k}\\,\\theta^2$`, "$1-(1-u)=u$ : le signe est positif.", "signe perdu"]], "l’énergie de pesanteur aux petits angles");
      return {
        enonce: `<p>${c === "torsion" ? `Un pendule de torsion oscille sans frottement. $${JD}=${pj(j, -3)}${KM2}$ et $C=${pj(cc, -3)}${NMR}$. On prend $${EPT}=0$ en $\\theta=0$.` : c === "barre" ? `Une barre homogène de longueur $\\ell=${netT(l)}${M}$ oscille sans frottement autour d’un axe horizontal qui passe par son bout. Son centre est à $d=\\dfrac{\\ell}{2}$ de l’axe, et $${JD}=\\dfrac13\\,m\\,\\ell^2$. On prend $${EPP}=0$ en $\\theta=0$ et $g=${netT(G)}${MS2}$.` : `Une bille oscille sans frottement au bout d’un fil de longueur $\\ell=${netT(l)}${M}$. $${JD}=m\\,\\ell^2$. On prend $${EPP}=0$ en $\\theta=0$ et $g=${netT(G)}${MS2}$.`}${c === "torsion" ? "" : " Les oscillations sont de faible amplitude."}</p><p>On veut établir l’équation du mouvement à partir de l’énergie.</p>`,
        questions: [
          premier,
          qcm(h, `Deuxième ligne : $${EM}=$ …`, `$\\dfrac12\\,${JD}\\,${TP}^2+${Ep}$`, [[`$\\dfrac12\\,m\\,${TP}^2+${Ep}$`, `Le solide tourne : il faut $${JD}$.`, "énergie cinétique de translation"], [`$\\dfrac12\\,${JD}\\,${TP}+${Ep}$`, "La vitesse angulaire est au carré.", "carré oublié"]], "l’énergie mécanique d’un pendule"),
          qcm(h, `Troisième ligne : $${EM}$ est constante, sa dérivée est nulle. La dérivée de $${TP}^2$ est…`, `$2\\,${TP}\\,${TPP}$`, [[`$2\\,\\theta\\,${TP}$`, `C’est la dérivée de $\\theta^2$. Ici, c’est $${TP}$ qui est au carré.`, "dérivée d’un carré"], [`$${TPP}^2$`, "La dérivée d’un carré n’est pas le carré de la dérivée.", "dérivée d’un carré"]], "dériver le carré de la vitesse angulaire"),
          qcm(h, `On simplifie par $${TP}$. Il reste…`, `$${JD}\\,${TPP}+${k}\\,\\theta=0$`, [[`$${JD}\\,${TPP}-${k}\\,\\theta=0$`, "Les deux termes de l’énergie s’ajoutent. Leurs dérivées aussi.", "signe perdu"], [`$${JD}\\,${TP}+${k}\\,\\theta=0$`, `La dérivée de $${TP}^2$ contient $${TPP}$.`, "dérivée d’un carré"]], "l’équation du mouvement, par l’énergie"),
          nombre(`En déduire la période propre $${TZ}$.`, T, TOL, "s", `Isole $${TPP}$ : le nombre devant $\\theta$ vaut $\\left(\\dfrac{2\\pi}{${TZ}}\\right)^2$.`, [[(2 * PI) / w2, "Tu as oublié la racine.", "racine oubliée"], [2 * PI * Math.sqrt(w2), "La fraction est retournée.", "fraction retournée"], [1 / Math.sqrt(w2), "Il manque $2\\pi$.", "2π oublié"], ...(c === "barre" ? [[2 * PI * Math.sqrt(l / G), `C’est la période d’un pendule simple. Pour la barre, $${JD}=\\dfrac13\\,m\\,\\ell^2$.`, "barre prise pour un pendule simple"]] : [])], "la période, à partir de l’équation"),
        ],
        correction: [
          c === "torsion" ? { tex: `${EPT}=\\dfrac12\\,C\\,\\theta^2` } : { tex: `${EPP}=${k}\\,(1-\\cos\\theta)\\approx\\dfrac12\\,${k}\\,\\theta^2` },
          { tex: `${EM}=\\dfrac12\\,${JD}\\,${TP}^2+\\dfrac12\\,${k}\\,\\theta^2` },
          { tex: `\\dfrac{d${EM}}{dt}=${TP}\\,\\left(${JD}\\,${TPP}+${k}\\,\\theta\\right)=0`, r: "aucun frottement" },
          { tex: `${JD}\\,${TPP}+${k}\\,\\theta=0`, r: `$${TP}$ n’est pas nulle à tout instant` },
          { tex: c === "torsion" ? `${TZ}=2\\pi\\sqrt{\\dfrac{${JD}}{C}}${eg(T)}${SEC}` : c === "barre" ? `${TZ}=2\\pi\\sqrt{\\dfrac{2\\,\\ell}{3\\,g}}${eg(T)}${SEC}` : `${TZ}=2\\pi\\sqrt{\\dfrac{\\ell}{g}}${eg(T)}${SEC}` },
        ],
      };
    },
  },
];

export const EXERCICES = GABARITS.map((e) => ({ ...e, gen(h) { let x; for (let i = 0; i < 400; i++) { trop = 0; x = e.gen(h); if (!trop) break; } return insecable({ ...x, correction: x.correction.map((c) => (c.tex ? { ...c, tex: groupe(c.tex) } : c)) }); } }));
