// @ts-nocheck
/**
 * Les 7 gabarits d'exercices de la leçon « La rotation autour d'un axe fixe » (plan : docs/refonte/specs/rotation.md §7).
 * Chaque réponse est calculée par le code ; si une erreur classique tombe dans la
 * tolérance de la réponse, le tirage entier est refait (`trop`) : elle ne peut pas être notée juste. Tolérance : 2 % pour un calcul, 12 % pour ce qui se lit sur une figure, 15 % pour ce qui se calcule depuis cette lecture.
 *
 * Capacités : 1.4.3.x en SM et en PC, mêmes numéros. Rien en SVT.
 */
import { frTex } from "./nombre.js";
import { accCharge, G } from "../rotation-outils.js";

const TOL = { rel: 0.02 }, LU = { rel: 0.12 }, CL = { rel: 0.15 };
const PI = Math.PI;
const capa = (...n) => n.flatMap((k) => [`pc-sm 1.4.3.${k}`, `pc-pc 1.4.3.${k}`]);

const u = (s) => `\\ \\mathrm{${s}}`;
/** écriture scientifique, avec « = » ou « ≈ » */
const sci = (x) => { const e = Math.floor(Math.log10(x) + 1e-9), m = x / 10 ** e; return `${eg(m)}\\times10^{${e}}`; };
/** un coefficient devant une lettre : 1 ne s’écrit pas */
const co = (x) => (x === 1 ? "" : `${netT(x)}\\,`);
const RS = u("rad\\cdot s^{-1}"), RS2 = u("rad\\cdot s^{-2}"), MS = u("m\\cdot s^{-1}"), MS2 = u("m\\cdot s^{-2}"), NM = u("N\\cdot m"), KG = u("kg"), KM2 = u("kg\\cdot m^2"), N = u("N"), M = u("m"), SEC = u("s"), RAD = u("rad"), CM = u("cm");
const uRS = "rad·s⁻¹", uRS2 = "rad·s⁻²", uMS2 = "m·s⁻²", uKM2 = "kg·m²", uNM = "N·m";
const TP = "\\dot\\theta", TPP = "\\ddot\\theta", JD = "J_\\Delta", MD = "\\sum M_\\Delta";
/** c chiffres significatifs, en écriture ordinaire */
const nb = (x, c = 3) => frTex(x, Math.max(0, c - 1 - Math.floor(Math.log10(Math.abs(x) || 1))));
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
const cell = "border:1px solid var(--color-border-soft);padding:5px 5px;text-align:center";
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
const LIEN = "Le fil ne glisse pas : $a=R\\,\\ddot\\theta$.";

/** un disque et ses forces : des flèches nommées [x1, y1, x2, y2, nom, x, y] */
const disque = (forces, alt, plus = "") => svg(400, 270, alt, `<circle cx="200" cy="135" r="80" fill="none" stroke="${ENC}" stroke-width="3"/>${plus}<circle cx="200" cy="135" r="5" fill="${ENC}"/>` + txt(186, 160, "(Δ)", "end", GRIS, 16) + forces.map(([a, b, c, d, nom, x, y]) => fl(a, b, c, d) + txt(x, y, nom, "middle", ENC, 19) + `<path d="M${x - 9} ${y - 19}H${x + 9}M${x + 4} ${y - 23}L${x + 9} ${y - 19}L${x + 4} ${y - 15}" fill="none" stroke="${ENC}" stroke-width="1.6"/>`).join(""));
const vec = (nom, i) => `${it(nom)}${i ? `<tspan dy="5" font-size="13">${i}</tspan><tspan dy="-5">&#8203;</tspan>` : ""}`;

const GABARITS = [
  /* 1 : les équations horaires */
  {
    id: "rot-cinematique",
    titre: "Un angle au cours du temps",
    niveau: 1,
    capacites: capa(1, 2, 6),
    erreurs: ["½ mal compté", "radians comptés comme des tours", "θ, θ̇ et θ̈ confondues", "vitesse de départ oubliée"],
    gen(h) {
      const t = tire(() => ({ a: h.int(1, 12), w: h.int(0, 10), T: h.int(2, 10) }), (s) => s.a * s.T !== s.w && (s.w === 0 || s.w * s.T > 0.15 * 0.5 * s.a * s.T * s.T) && s.a * s.T + s.w <= 120);
      const angle = 0.5 * t.a * t.T * t.T + t.w * t.T, wf = t.a * t.T + t.w, n = angle / (2 * PI), parTheta = h.pick([true, false]);
      const plusW = t.w ? `+${co(t.w)}t` : "", eqT = `\\theta(t)=${co(t.a / 2)}t^2${plusW}`, eqW = `${TP}(t)=${co(t.a)}t${t.w ? `+${t.w}` : ""}`;
      const nature = h.pick([true, false]);
      return {
        enonce: `<p>Un disque tourne autour d’un axe fixe. ${parTheta ? `L’abscisse angulaire d’un de ses points est $${eqT}$` : `Sa vitesse angulaire est $${eqW}$`}, avec ${parTheta ? "$\\theta$ en radians" : `$${TP}$ en $\\mathrm{rad\\cdot s^{-1}}$`} et $t$ en secondes.${parTheta ? "" : " À $t=0$, $\\theta=0$."}</p>`,
        questions: [
          nombre(`Calculer l’accélération angulaire $${TPP}$.`, t.a, TOL, uRS2, parTheta ? "Combien de fois faut-il dériver $\\theta$ ?" : `$${TPP}$ est la dérivée de $${TP}$.`, [
            [parTheta ? t.a / 2 : 2 * t.a, parTheta ? `Le nombre devant $t^2$ vaut $\\dfrac12${TPP}$, pas $${TPP}$.` : `$${TP}(t)$ est déjà une dérivée : on la dérive une fois, sans facteur 2.`, "½ mal compté"],
            [t.w, `C’est la vitesse angulaire à $t=0$.`, "θ, θ̇ et θ̈ confondues"], [wf, `C’est $${TP}$ à $t=${t.T}${SEC}$, pas $${TPP}$.`, "θ, θ̇ et θ̈ confondues"]], "l’accélération angulaire"),
          nature
            ? qcm(h, "Ce mouvement de rotation est…", `uniformément varié, car $${TPP}$ est constante`, [
              [`uniforme, car $${TPP}$ est constante`, `Uniforme veut dire : $${TP}$ constante, donc $${TPP}=0$.`, "θ, θ̇ et θ̈ confondues"],
              [`uniformément varié, car $${TP}$ est constante`, `Regarde $${TP}(t)$ : elle change avec $t$.`, "θ, θ̇ et θ̈ confondues"],
              [`uniforme, car $${TP}$ est constante`, `$${TP}$ dépend de $t$ : elle n’est pas constante.`, "θ, θ̇ et θ̈ confondues"]], "la nature du mouvement")
            : qcm(h, `Pendant chaque seconde, la vitesse angulaire augmente…`, "d’une quantité constante", [
              ["d’une quantité croissante", `C’est l’angle parcouru en une seconde qui grandit. $${TPP}$, elle, est constante.`, "θ, θ̇ et θ̈ confondues"],
              ["d’une quantité décroissante", `$${TPP}$ dit de combien $${TP}$ augmente chaque seconde. Dépend-elle de $t$ ?`, "θ, θ̇ et θ̈ confondues"]], "ce que dit θ̈ constante"),
          parTheta
            ? nombre(`Calculer la vitesse angulaire à $t=${t.T}${SEC}$.`, wf, TOL, uRS, "Dérive $\\theta(t)$, puis remplace $t$.", [
              ...(t.w ? [[t.a * t.T, "Tu as oublié le terme constant de la dérivée.", "vitesse de départ oubliée"]] : []),
              [t.a * t.T / 2 + t.w, "La dérivée de $t^2$ est $2t$.", "½ mal compté"], [angle, "C’est l’angle $\\theta$, pas la vitesse angulaire.", "θ, θ̇ et θ̈ confondues"]], "la vitesse angulaire")
            : nombre(`Calculer l’angle parcouru à $t=${t.T}${SEC}$, en radians.`, angle, TOL, "rad", `Quelle fonction a pour dérivée $${TP}(t)$, et vaut 0 à $t=0$ ?`, [
              ...(t.w ? [[0.5 * t.a * t.T * t.T, "Tu as oublié la vitesse angulaire de départ.", "vitesse de départ oubliée"]] : []),
              [t.a * t.T * t.T + t.w * t.T, "Tu as oublié le facteur $\\dfrac12$.", "½ mal compté"], [wf, `C’est $${TP}$, pas l’angle.`, "θ, θ̇ et θ̈ confondues"]], "l’angle parcouru"),
          nombre(`Combien de tours le disque a-t-il faits entre $t=0$ et $t=${t.T}${SEC}$ ?`, n, TOL, "tours", "Calcule l’angle parcouru, puis compare-le à un tour en radians.", [
            [angle, "C’est l’angle en radians. Un tour fait $2\\pi$ radians.", "radians comptés comme des tours"], ...(t.w ? [[(0.5 * t.a * t.T * t.T) / (2 * PI), "Tu as oublié la vitesse angulaire de départ dans l’angle.", "vitesse de départ oubliée"]] : []), [(t.a * t.T * t.T + t.w * t.T) / (2 * PI), t.w ? "Tu as oublié le facteur $\\dfrac12$ dans l’angle." : "C’est deux fois trop. Vérifie le facteur $\\dfrac12$ dans l’angle, puis ce que vaut un tour en radians.", "½ mal compté"], [angle / PI, "Un tour fait $2\\pi$ radians, pas $\\pi$.", "radians comptés comme des tours"]], "le nombre de tours"),
        ],
        correction: [
          { tex: parTheta ? `${eqT}\\ \\Rightarrow\\ ${eqW}\\ \\Rightarrow\\ ${TPP}=${t.a}${RS2}` : `${eqW}\\ \\Rightarrow\\ ${TPP}=${t.a}${RS2}`, r: "on dérive par rapport au temps" },
          { t: `$${TPP}$ est constante et non nulle : la rotation est uniformément variée.` },
          parTheta ? { tex: `${TP}(${t.T})=${t.a}\\times${t.T}${t.w ? `+${t.w}` : ""}=${wf}${RS}` } : { tex: `${eqT}`, r: "une primitive, nulle à $t=0$" },
          { tex: `\\theta(${t.T})=${netT(t.a / 2)}\\times${t.T}^2${t.w ? `+${t.w}\\times${t.T}` : ""}=${netT(angle)}${RAD}` },
          { tex: `n=\\dfrac{\\theta}{2\\pi}=\\dfrac{${netT(angle)}}{2\\pi}${eg(n)}${u("tours")}` },
        ],
      };
    },
  },

  /* 2 : v, a_T, a_N d'un point */
  {
    id: "rot-acceleration",
    titre: "L’accélération d’un point",
    niveau: 1,
    capacites: capa(3),
    erreurs: ["carré oublié", "cm non convertis", "a_T et a_N échangées", "rayon oublié", "vitesse prise pour l’accélération", "même valeur en tout point", "carré sur le rayon", "vitesse angulaire prise pour la vitesse"],
    gen(h) {
      const t = tire(() => ({ r: 5 * h.int(1, 10), w: h.int(2, 20), al: h.int(1, 20) }), (s) => { const R = s.r / 100, n = R * s.w * s.w; return Math.abs(n / (R * s.al) - 1) > 0.08 && s.w !== s.al && n <= 60 && n >= 0.3; });
      const R = t.r / 100, v = R * t.w, at = R * t.al, an = R * t.w * t.w, k = h.pick([2, 3]), mot = k === 2 ? "deux" : "trois", surW = h.pick([true, false]);
      return {
        enonce: `<p>Un disque de rayon $R=${t.r}${CM}$ tourne autour de son axe. À un instant donné, $${TP}=${t.w}${RS}$ et $${TPP}=${t.al}${RS2}$.</p><p>M est un point de son bord.</p>`,
        questions: [
          nombre("Calculer la vitesse de M.", v, TOL, "m·s⁻¹", "Quel arc M parcourt-il quand le disque tourne d’un radian ?", [[100 * v, "Le rayon doit être en mètres.", "cm non convertis"], [t.w, "C’est la vitesse angulaire. Il manque le rayon.", "vitesse angulaire prise pour la vitesse"], [an, `Pas de carré ici : $v=R\\,${TP}$.`, "vitesse prise pour l’accélération"]], "v = R·θ̇"),
          nombre("Calculer l’accélération tangentielle $a_T$ de M.", at, TOL, uMS2, "$a_T$ est la dérivée de $v$.", [[an, "C’est $a_N$. $a_T$ mesure le changement de la valeur de $v$.", "a_T et a_N échangées"], [t.al, `C’est $${TPP}$. Il manque le rayon.`, "rayon oublié"], [100 * at, "Le rayon doit être en mètres.", "cm non convertis"]], "a_T = R·θ̈"),
          nombre("Calculer l’accélération normale $a_N$ de M.", an, TOL, uMS2, "$a_N=\\dfrac{v^2}{R}$ : écris-la avec la vitesse angulaire.", [[v, "Tu as oublié le carré : c’est la vitesse.", "carré oublié"], [at, "C’est $a_T$. $a_N$ dépend de la vitesse angulaire.", "a_T et a_N échangées"], [t.w * t.w, "Il manque le rayon.", "rayon oublié"], [R * R * t.w * t.w, "C’est $v^2$. Il reste à diviser par $R$.", "carré sur le rayon"], [100 * an, "Le rayon doit être en mètres.", "cm non convertis"]], "a_N = R·θ̇²"),
          surW
            ? qcm(h, `Si $${TP}$ était ${mot} fois plus grande, $a_N$ serait multipliée par…`, `${k * k}`, [[`${k}`, `$${TP}$ est au carré dans $a_N$.`, "carré oublié"], [`${k * k * k}`, "Le carré ne porte que sur la vitesse angulaire. Le rayon n’a pas changé.", "carré sur le rayon"]], "l’effet de θ̇ sur a_N")
            : qcm(h, `Un point P est ${mot} fois plus près de l’axe que M. Comparée à celle de M, son accélération normale est…`, `divisée par ${k}`, [["la même", `$${TP}$ est la même, mais pas la distance à l’axe.`, "même valeur en tout point"], [`divisée par ${k * k}`, `Le carré porte sur $${TP}$, qui est la même pour les deux points.`, "carré sur le rayon"]], "l’effet de la distance à l’axe"),
        ],
        correction: [
          { tex: `v=R\\,${TP}=${netT(R)}\\times${t.w}=${exT(v)}${MS}` },
          { tex: `a_T=R\\,${TPP}=${netT(R)}\\times${t.al}=${exT(at)}${MS2}` },
          { tex: `a_N=R\\,${TP}^{\\,2}=${netT(R)}\\times${t.w}^2=${exT(an)}${MS2}` },
          { t: surW ? `$a_N$ suit le carré de $${TP}$ : elle est multipliée par $${k}^2=${k * k}$.` : `Tous les points ont la même vitesse angulaire. $a_N$ est donc proportionnelle à la distance à l’axe : elle est divisée par ${k}.` },
        ],
      };
    },
  },

  /* 3 : les moments, la relation fondamentale, le moment d'inertie */
  {
    id: "rot-moments",
    titre: "Ce qui fait tourner, ce qui résiste",
    niveau: 2,
    capacites: capa(4, 5),
    erreurs: ["moment d’une force qui passe par l’axe", "force prise pour un moment", "frottement oublié", "signe d’un moment", "carré de la distance oublié", "masselotte ou disque oublié", "unité de J_Δ", "seule la masse compte", "relation inversée", "cm non convertis"],
    gen(h) {
      const unite = () => qcm(h, `$${JD}$ se mesure en $\\mathrm{kg\\cdot m^2}$, car on additionne…`, "la masse de chaque point × (sa distance à l’axe)²", [["la masse de chaque point × l’aire de tout le disque", "L’aire est la même pour tous les points. Ce qui compte, c’est où chaque point se trouve.", "seule la masse compte"], ["la masse de chaque point × (sa vitesse)²", "Des kilogrammes par des $\\mathrm{m^2\\cdot s^{-2}}$ : ce sont des joules. L’inertie ne dépend pas de la vitesse.", "unité de J_Δ"]], "ce que mesure J_Δ");
      if (h.pick([true, false])) {
        const t = tire(() => { const F = h.int(2, 20), r = 5 * h.int(2, 6), f = h.int(1, 20) / 20, J = h.pick([0.01, 0.02, 0.04, 0.05, 0.08, 0.1, 0.2]); return { F, r, f, J, S: (F * r) / 100 - f }; }, (s) => s.f >= 0.1 * s.F * s.r / 100 && s.S >= 0.2 && s.S / s.J <= 100 && s.S / s.J >= 1 && s.r !== 10);
        const m = (t.F * t.r) / 100, al = t.S / t.J, rad = h.pick([true, false]);
        const autre = rad ? "$\\vec F_2$" : "$\\vec P$";
        return {
          enonce: `<p>Un disque de rayon $R=${t.r}${CM}$ tourne autour de son axe (Δ), dans le sens de $\\vec F_1$. La force $\\vec F_1$, tangente au bord, vaut $${t.F}${N}$. ${rad ? "La force $\\vec F_2$ est appliquée au bord, dirigée vers l’axe." : "$\\vec P$ est le poids du disque, appliqué en son centre."}</p><p>Un frottement exerce un moment de valeur $${netT(t.f)}${NM}$, qui freine le disque. $${JD}=${netT(t.J)}${KM2}$.</p>`,
          figure: disque([[280, 135, 280, 225, vec("F", 1), 306, 206], rad ? [143.4, 78.4, 180, 115, vec("F", 2), 126, 70] : [200, 135, 200, 215, vec("P"), 180, 206]], `Un disque sur son axe ; F1 tangente au bord droit, vers le bas ; ${rad ? "F2 au bord, pointée vers l’axe" : "le poids P au centre, vers le bas"}`),
          questions: [
            qcm(h, `Parmi $\\vec F_1$ et ${autre}, a un moment non nul par rapport à (Δ)…`, "$\\vec F_1$ seule", [[`${autre} seule`, `La droite de ${autre} passe par l’axe : son moment est nul.`, "moment d’une force qui passe par l’axe"], ["les deux forces", `La droite de ${autre} passe par l’axe : son moment est nul.`, "moment d’une force qui passe par l’axe"]], "les forces qui ont un moment"),
            nombre("Calculer la somme des moments, comptée positivement dans le sens de $\\vec F_1$.", t.S, TOL, uNM, "Moment de $\\vec F_1$ : force × distance à l’axe. Le frottement freine.", [[m, "Tu as oublié le frottement.", "frottement oublié"], [m + t.f, "Le frottement freine : son moment est négatif.", "signe d’un moment"], [t.F * t.r - t.f, "Le rayon doit être en mètres.", "cm non convertis"], [t.F, "C’est la force. Son moment est la force multipliée par le rayon.", "force prise pour un moment"], [t.F - t.f, "Tu as soustrait un moment d’une force. Calcule d’abord le moment de $\\vec F_1$.", "force prise pour un moment"]], "la somme des moments"),
            nombre(`Calculer l’accélération angulaire $${TPP}$.`, al, TOL, uRS2, "Quelle relation lie la somme des moments et l’accélération angulaire ?", [[m / t.J, "Tu as oublié le frottement.", "frottement oublié"], [(m + t.f) / t.J, "Le frottement freine : son moment est négatif.", "signe d’un moment"], [t.S * t.J, "Tu as multiplié par $J_\\Delta$. Plus il est grand, plus le disque est lent à lancer.", "relation inversée"], [t.J / t.S, "Tu as divisé dans l’autre sens.", "relation inversée"]], "la relation fondamentale"),
            unite(),
          ],
          correction: [
            { t: `La droite de ${autre} passe par l’axe : son moment est nul. Seule $\\vec F_1$ a un moment.` },
            { tex: `${MD}=F_1\\,R-${netT(t.f)}=${t.F}\\times${netT(t.r / 100)}-${netT(t.f)}=${exT(t.S)}${NM}` },
            { tex: `${MD}=${JD}\\,${TPP}\\ \\Rightarrow\\ ${TPP}=\\dfrac{${exT(t.S)}}{${netT(t.J)}}${eg(al)}${RS2}` },
            { t: `$${JD}$ additionne, pour chaque point, sa masse multipliée par le carré de sa distance à l’axe : d’où les $\\mathrm{kg\\cdot m^2}$.` },
          ],
        };
      }
      const t = tire(() => { const J0 = h.pick([0.01, 0.02, 0.03, 0.04, 0.05]), m = h.int(1, 10) / 10, d = 5 * h.int(2, 8), Mo = h.int(1, 20) / 10; return { J0, m, d, Mo, J: J0 + 2 * m * (d / 100) ** 2 }; }, (s) => { const p = 2 * s.m * (s.d / 100) ** 2; return p / s.J > 0.2 && p / s.J < 0.85 && s.Mo / s.J >= 1 && s.Mo / s.J <= 60; });
      const p = t.m * (t.d / 100) ** 2, al = t.Mo / t.J, loin = h.pick([true, false]);
      return {
        enonce: `<p>Un disque de moment d’inertie $J_0=${netT(t.J0)}${KM2}$ porte deux petites masselottes identiques, de masse $m=${netT(t.m)}${KG}$, à la distance $d=${t.d}${CM}$ de l’axe.</p><p>Le moment d’inertie de l’ensemble est $${JD}=J_0+2\\,m\\,d^2$. Un moteur exerce un moment $${netT(t.Mo)}${NM}$. Les frottements sont négligeables.</p>`,
        questions: [
          nombre(`Calculer $${JD}$.`, t.J, TOL, uKM2, "La distance se met en mètres, puis au carré.", [[t.J0 + p, "Il y a deux masselottes.", "masselotte ou disque oublié"], [2 * p, "Tu as oublié le disque lui-même.", "masselotte ou disque oublié"], [t.J0 + 2 * t.m * t.d / 100, "Tu as oublié le carré de la distance.", "carré de la distance oublié"], [t.J0 + 2 * t.m, "La distance à l’axe compte aussi.", "seule la masse compte"]], "le moment d’inertie de l’ensemble"),
          nombre(`Calculer l’accélération angulaire $${TPP}$.`, al, TOL, uRS2, "Quelle relation lie la somme des moments et l’accélération angulaire ?", [[t.Mo / t.J0, "Tu as oublié les masselottes : elles résistent aussi.", "masselotte ou disque oublié"], [t.Mo * t.J, `Tu as multiplié par $${JD}$. Plus il est grand, plus le démarrage est lent.`, "relation inversée"], [t.J / t.Mo, "Tu as divisé dans l’autre sens.", "relation inversée"]], "la relation fondamentale"),
          qcm(h, `On ${loin ? "éloigne" : "rapproche"} les masselottes de l’axe, avec le même moment moteur. $${TPP}$ est…`, loin ? "plus petite" : "plus grande", [[loin ? "plus grande" : "plus petite", loin ? "Plus la matière est loin de l’axe, plus elle résiste." : "Plus la matière est près de l’axe, moins elle résiste.", "relation inversée"], ["inchangée", "La masse n’a pas changé, mais sa place, oui.", "seule la masse compte"]], "l’effet de la place des masses"),
        ],
        correction: [
          { tex: `${JD}=${netT(t.J0)}+2\\times${netT(t.m)}\\times${netT(t.d / 100)}^2=${exT(t.J)}${KM2}` },
          { tex: `${TPP}=\\dfrac{${netT(t.Mo)}}{${exT(t.J)}}${eg(al)}${RS2}`, r: "le moteur est seul à agir" },
          { t: loin ? `$d$ augmente, donc $${JD}$ augmente : $${TPP}$ diminue.` : `$d$ diminue, donc $${JD}$ diminue : $${TPP}$ augmente.` },
        ],
      };
    },
  },

  /* 4 : un enregistrement (TP 4) */
  {
    id: "rot-frein",
    titre: "Un enregistrement de la vitesse",
    niveau: 2,
    capacites: capa(4, 6),
    erreurs: ["pente inversée", "variation mal lue", "frottement oublié", "signe d’un moment", "½ mal compté", "radians comptés comme des tours", "expérience mal conçue"],
    gen(h) {
      const t = tire(() => { const t1 = h.pick([2, 3, 4]), w = h.pick([8, 12, 16, 20, 24]), t2 = h.pick([4, 5, 6, 8]), a1 = w / t1, a2 = w / t2, J = h.pick([0.01, 0.02, 0.03, 0.04, 0.05]); return { t1, t2, w, a1, a2, J, Mo: J * (a1 + a2), f: J * a2 }; }, (s) => s.t1 !== s.t2 && s.t1 + s.t2 <= 11 && Math.abs(s.Mo * 1000 - Math.round(s.Mo * 1000)) < 1e-9);
      const T = t.t1 + t.t2, dv = t.w <= 12 ? 2 : 4, fn = (x) => (x <= t.t1 ? t.a1 * x : t.w - t.a2 * (x - t.t1)), jeu = [0.35, -0.3, 0.25, -0.35, 0.3, -0.25, 0.3, -0.3, 0.2, -0.3, 0.25];
      const angle = 0.5 * t.w * t.t2, n = angle / (2 * PI), tours = h.pick([true, false]), Ja = t.Mo / t.a1;
      return {
        enonce: `<p>On enregistre la vitesse angulaire d’une poulie. De 0 à ${t.t1} s, un moteur exerce un moment constant $M_m=${exT(t.Mo)}${NM}$. On coupe ensuite le moteur.</p><p>Le frottement exerce tout le temps le même moment, de valeur $M_f$ inconnue. Les points sont les mesures, les traits les droites qui passent au plus près.</p>`,
        figure: figure({ i1: T + 1, du: 1, j1: Math.round(t.w / dv) + 1, dv, nu: Array.from({ length: Math.floor((T + 1) / 2) + 1 }, (_, i) => 2 * i), nv: Array.from({ length: Math.floor(t.w / dv / 2) + 1 }, (_, i) => 2 * i), nomU: `${it("t")} (s)`, nomV: `${TPT} (rad·s⁻¹)`, courbes: [{ fn, a: 0, b: T }], points: Array.from({ length: T - 1 }, (_, i) => [i + 1, fn(i + 1) + jeu[i % jeu.length] * dv * 0.3]), alt: `Vitesse angulaire en fonction du temps, sur quadrillage : une droite monte de 0 à ${t.t1} s, puis une autre descend jusqu’à zéro à ${T} s` }),
        questions: [
          nombre(`Déterminer $${TPP}_1$, l’accélération angulaire quand le moteur tourne.`, t.a1, LU, uRS2, "C’est la pente de la première droite.", [[t.t1 / t.w, "Tu as divisé la durée par la variation.", "pente inversée"], [t.w, "C’est la variation de vitesse. Il reste à diviser par la durée.", "variation mal lue"]], "la pente au démarrage"),
          nombre(`Déterminer $${TPP}_2$, l’accélération angulaire une fois le moteur coupé, avec son signe.`, -t.a2, LU, uRS2, "La droite descend. Compte la durée depuis la coupure.", [[t.a2, `La vitesse angulaire diminue : $${TPP}_2$ est négative.`, "signe d’un moment"], [-t.w / T, "Compte la durée depuis la coupure du moteur, pas depuis $t=0$.", "variation mal lue"], [-t.t2 / t.w, "Tu as divisé la durée par la variation.", "pente inversée"]], "la pente au freinage"),
          nombre(`Calculer le moment d’inertie $${JD}$ de la poulie.`, t.J, CL, uKM2, `Écris la relation fondamentale pour chaque phase, puis soustrais.`, [[Ja, "Tu as oublié le frottement pendant le démarrage.", "frottement oublié"], [t.Mo / Math.abs(t.a1 - t.a2), "En soustrayant, fais attention aux signes : $" + TPP + "_2$ est négative.", "signe d’un moment"]], "le moment d’inertie"),
          tours
            ? nombre("Combien de tours la poulie fait-elle entre la coupure du moteur et l’arrêt ?", n, CL, "tours", "L’angle est l’aire sous la droite.", [[2 * n, "La vitesse angulaire n’est pas constante : l’aire est celle d’un triangle.", "½ mal compté"], [angle, "C’est l’angle en radians.", "radians comptés comme des tours"]], "les tours jusqu’à l’arrêt")
            : nombre("Calculer la valeur $M_f$ du moment de frottement, en N·m.", t.f, CL, uNM, "Une fois le moteur coupé, le frottement agit seul.", [[t.J * t.a1, "Pendant le démarrage, le frottement n’est pas seul à agir.", "variation mal lue"], [t.Mo, "C’est le moment du moteur.", "frottement oublié"]], "le moment de frottement"),
          qcm(h, `Pour vérifier la relation $${MD}=${JD}\\,${TPP}$, on garde la même poulie, on change…`, `le moment moteur, et on mesure $${TPP}$`, [[`la durée, et on mesure $${TPP}$`, "La durée n’est pas dans la relation à vérifier.", "expérience mal conçue"], ["la durée, et on mesure la masse", "Ni la durée ni la masse ne sont dans cette relation.", "expérience mal conçue"], ["le moment moteur, et on mesure la masse", "C’est la même poulie : sa masse ne change pas.", "expérience mal conçue"]], "vérifier la relation par l’expérience"),
        ],
        correction: [
          { tex: `${TPP}_1=\\dfrac{${t.w}-0}{${t.t1}}${eg(t.a1)}${RS2}`, r: "pendant que le moteur tourne" },
          { tex: `${TPP}_2=\\dfrac{0-${t.w}}{${t.t2}}${eg(-t.a2)}${RS2}`, r: "après la coupure" },
          { tex: `M_m-M_f=${JD}\\,${TPP}_1\\qquad -M_f=${JD}\\,${TPP}_2` },
          { tex: `${JD}=\\dfrac{M_m}{${TPP}_1-${TPP}_2}=\\dfrac{${exT(t.Mo)}}{${nb(t.a1)}+${nb(t.a2)}}${eg(t.J, 3, [t.a1, t.a2])}${KM2}`, r: "la différence des deux lignes" },
          tours ? { tex: `\\theta=\\dfrac12\\times${t.w}\\times${t.t2}=${netT(angle)}${RAD}\\ \\Rightarrow\\ n=\\dfrac{${netT(angle)}}{2\\pi}${eg(n)}${u("tours")}`, r: "l’aire du triangle, de la coupure à l’arrêt" } : { tex: `M_f=-${JD}\\,${TPP}_2${eg(t.f)}${NM}` },
          { t: `On change le moment moteur et on mesure $${TPP}$ à chaque fois. Si la relation est vraie, $${TPP}$ en fonction de la somme des moments donne une droite qui passe par l’origine.` },
        ],
      };
    },
  },

  /* 5 : une charge et un cylindre */
  {
    id: "rot-charge",
    titre: "Une charge qui descend",
    niveau: 3,
    capacites: capa(6, 7),
    erreurs: ["tension prise égale au poids", "inertie de la charge oubliée", "inertie du cylindre oubliée", "signe dans la loi de la charge", "a et θ̈ confondues", "cm non convertis", "pente inversée", "départ non nul oublié", "R mal placé", "½ mal compté", "signe en regroupant", "résultante prise pour la tension", "racine oubliée"],
    gen(h) {
      const loi = (obj, R) => qcm(h, `La relation fondamentale, appliquée ${obj === "poulie" ? "à la poulie" : "au cylindre"}, s’écrit…`, `$T\\,${R}=${JD}\\,${TPP}$`, [[`$m\\,g\\,${R}=${JD}\\,${TPP}$`, `Le poids de la charge agit sur la charge. ${obj === "poulie" ? "La poulie, elle, est tirée" : "Le cylindre, lui, est tiré"} par le fil.`, "tension prise égale au poids"], [`$(m\\,g-T)\\,${R}=${JD}\\,${TPP}$`, `$m\\,g-T$ est la somme des forces sur la charge. ${obj === "poulie" ? "La poulie" : "Le cylindre"} est un autre solide.`, "tension prise égale au poids"]], "la loi du cylindre");
      if (h.pick([true, false])) {
        const t = tire(() => { const m = h.int(1, 20) / 10, r = 5 * h.int(1, 6), M0 = h.int(1, 30) / 10, J = +(M0 * (r / 100) ** 2).toFixed(6); return { m, r, J, M0, a: accCharge(m, J, r / 100), H: h.int(2, 12) / 4 }; }, (s) => s.a >= 1.5 && s.a <= 8.5 && Math.abs(s.a - 5) > 0.3 && Math.abs(s.M0 - s.m) > 0.15 && s.J >= 1e-4 && Number(s.J.toPrecision(3)) === s.J);
        const Te = t.m * (G - t.a), tC = Math.sqrt((2 * t.H) / t.a), al = t.a / (t.r / 100);
        return {
          enonce: `<p>Un fil inextensible, de masse négligeable, est enroulé sur un cylindre de rayon $R=${t.r}${CM}$ et de moment d’inertie $${JD}=${exT(t.J)}${KM2}$. Il porte une charge de masse $m=${netT(t.m)}${KG}$.</p><p>On lâche la charge sans vitesse. Le fil ne glisse pas, les frottements sont négligeables, $g=10${MS2}$.</p>`,
          questions: [
            loi("cylindre", "R"),
            nombre("Calculer l’accélération $a$ de la charge.", t.a, TOL, uMS2, `Écris la loi de chaque solide, puis $a=R\\,${TPP}$. Élimine $T$.`, [[G, "Ce serait une chute libre. Le cylindre résiste.", "inertie du cylindre oubliée"], [(t.m * G) / t.M0, "Tu as pris $T=m g$ : la charge, elle aussi, doit être accélérée.", "inertie de la charge oubliée"], [(t.m * G) / (t.m - t.M0), "En rassemblant les termes en $a$, un signe a changé.", "signe en regroupant"], [al, `C’est $${TPP}$, l’accélération angulaire.`, "a et θ̈ confondues"], [(t.m * G) / (t.m + t.J), `Il manque le rayon : c’est $\\dfrac{${JD}}{R^2}$ qui s’ajoute à $m$.`, "R mal placé"]], "l’accélération de la charge"),
            nombre("Calculer la tension $T$ du fil.", Te, TOL, "N", "Reprends la loi de la charge.", [[t.m * G, "C’est le poids. Avec $T=P$, la charge n’accélérerait pas.", "tension prise égale au poids"], [t.m * (G + t.a), "La charge accélère vers le bas : la tension est plus petite que le poids.", "signe dans la loi de la charge"], [t.m * t.a, "C’est la somme des forces, pas la tension.", "résultante prise pour la tension"]], "la tension du fil"),
            nombre(`Combien de temps la charge met-elle à descendre de $${netT(t.H)}${M}$ ? Garde trois chiffres.`, tC, TOL, "s", "Le mouvement est uniformément varié, sans vitesse de départ.", [[Math.sqrt(t.H / t.a), "Dans $z=\\dfrac12 a t^2$, il y a un facteur $\\dfrac12$.", "½ mal compté"], [Math.sqrt((2 * t.H) / G), "Tu as pris $g$ au lieu de $a$.", "inertie du cylindre oubliée"], [(2 * t.H) / t.a, "C’est $t^2$. Il manque la racine carrée.", "racine oubliée"]], "la durée de la descente"),
          ],
          correction: [
            { tex: `m\\,g-T=m\\,a\\qquad T\\,R=${JD}\\,${TPP}\\qquad a=R\\,${TPP}` },
            { tex: `T=\\dfrac{${JD}\\,a}{R^2}\\ \\Rightarrow\\ a=\\dfrac{m\\,g}{m+\\dfrac{${JD}}{R^2}}=\\dfrac{${netT(t.m * G)}}{${netT(t.m)}+${netT(t.M0)}}${eg(t.a)}${MS2}` },
            { tex: `T=m\\,(g-a)=${netT(t.m)}\\times(10-${nb(t.a, 4)})${eg(Te, 3, [t.a], 4)}${N}`, r: "plus petite que le poids : la charge accélère vers le bas" },
            { tex: `z=\\dfrac12 a\\,t^2\\ \\Rightarrow\\ t=\\sqrt{\\dfrac{2z}{a}}=\\sqrt{\\dfrac{2\\times${netT(t.H)}}{${nb(t.a, 4)}}}${eg(tC, 3, [t.a], 4)}${SEC}` },
          ],
        };
      }
      const t = tire(() => { const du = h.pick([0.1, 0.2, 0.5]), dv = h.pick([5, 10, 20]), k = h.pick([1, 2]), n0 = h.pick([0, 0, 1, 2]), al = (k * dv) / du, r = h.pick([2, 4, 5, 6, 8, 10]), m = h.pick([0.1, 0.2, 0.25, 0.4, 0.5]); return { du, dv, k, n0, al, r, m, a: (al * r) / 100 }; }, (s) => s.a >= 1.8 && s.a <= 6.5 && (s.a < 4.4 || s.a > 5.5));
      const Te = t.m * (G - t.a), J = (Te * t.r) / 100 / t.al, w0 = t.n0 * t.dv, nU = t.k === 1 ? 5 : 3, fin = nU * t.k + t.n0;
      return {
        enonce: `<p>Un fil inextensible, de masse négligeable, est enroulé sur une poulie de rayon $r=${t.r}${CM}$. Il porte une charge de masse $m=${netT(1000 * t.m)}${u("g")}$. La charge descend. Le fil ne glisse pas, les frottements sont négligeables, $g=10${MS2}$.</p><p>La figure donne la vitesse angulaire de la poulie.</p>`,
        figure: figure({ i1: nU + 1, du: t.du, j1: fin + 1, dv: t.dv, nu: [0, 1, 2], nv: [0, 1, 2], nomU: `${it("t")} (s)`, nomV: `${TPT} (rad·s⁻¹)`, courbes: [{ fn: (x) => w0 + t.al * x, a: 0, b: nU * t.du }], alt: `Vitesse angulaire en fonction du temps : une droite sur quadrillage, un carreau vaut ${net(t.du)} s en largeur et ${net(t.dv)} rad/s en hauteur` }),
        questions: [
          nombre(`Déterminer l’accélération angulaire $${TPP}$ de la poulie.`, t.al, LU, uRS2, "C’est la pente de la droite : une variation divisée par une durée.", [[1 / t.al, "Tu as divisé la durée par la variation.", "pente inversée"], ...(t.n0 ? [[(w0 + t.al * nU * t.du) / (nU * t.du), `La droite ne part pas de zéro : prends la variation de $${TP}$.`, "départ non nul oublié"]] : [])], "la pente de θ̇(t)"),
          loi("poulie", "r"),
          nombre("Calculer la tension $T$ du fil.", Te, CL, "N", LIEN.replace("R", "r") + " Écris ensuite la loi de la charge.", [[t.m * G, "C’est le poids. Avec $T=P$, la charge n’accélérerait pas.", "tension prise égale au poids"], [t.m * (G + t.a), "La charge accélère vers le bas : la tension est plus petite que le poids.", "signe dans la loi de la charge"], [t.m * t.a, "C’est la somme des forces, pas la tension.", "résultante prise pour la tension"], [t.m * (G - t.al), `$${TPP}$ n’est pas l’accélération de la charge : il manque le rayon.`, "a et θ̈ confondues"]], "la tension du fil"),
          nombre(`Calculer le moment d’inertie $${JD}$ de la poulie.`, J, { rel: 0.2 }, uKM2, `Reprends la loi de la poulie, avec la tension trouvée.`, [[(t.m * G * t.r) / 100 / t.al, "Tu as mis le poids à la place de la tension.", "tension prise égale au poids"], [(Te * t.r) / t.al, "Le rayon doit être en mètres.", "cm non convertis"], [Te / t.al, "Le moment du fil est $T\\,r$ : il manque le rayon.", "R mal placé"]], "le moment d’inertie"),
        ],
        correction: [
          { tex: `${TPP}=\\dfrac{${netT(t.al * nU * t.du)}}{${netT(nU * t.du)}}${eg(t.al)}${RS2}`, r: `la variation de $${TP}$ divisée par la durée` },
          { tex: `a=r\\,${TPP}=${netT(t.r / 100)}\\times${netT(t.al)}=${netT(t.a)}${MS2}` },
          { tex: `m\\,g-T=m\\,a\\ \\Rightarrow\\ T=m\\,(g-a)=${netT(t.m)}\\times(10-${netT(t.a)})=${exT(Te)}${N}` },
          { tex: `T\\,r=${JD}\\,${TPP}\\ \\Rightarrow\\ ${JD}=\\dfrac{${exT(Te)}\\times${netT(t.r / 100)}}{${netT(t.al)}}${sci(J)}${KM2}` },
        ],
      };
    },
  },

  /* 6 : un moteur qui hisse */
  {
    id: "rot-treuil",
    titre: "Un moteur qui hisse une charge",
    niveau: 3,
    capacites: capa(7),
    erreurs: ["signe dans la loi de la charge", "tension prise égale au poids", "inertie du cylindre oubliée", "pente mal projetée", "a et θ̈ confondues", "½ mal compté", "inertie de la charge oubliée"],
    gen(h) {
      const t = tire(() => { const al = h.pick([0, 0, 30]), m = 10 * h.int(2, 15), r = h.pick([10, 15, 20, 25]), k = h.int(1, 8) / 10, J = h.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1, 1.5, 2]); return { al, m, r, k, a: 2 * k, J }; }, (s) => { const T = s.m * (s.a + G * (s.al ? 0.5 : 1)), M1 = (T * s.r) / 100, M2 = (s.J * s.a * 100) / s.r; return s.J / (s.r / 100) ** 2 <= 100 && M2 / M1 > 0.05 && M2 / M1 < 1.5 && s.a / G > 0.05; });
      const pente = t.al > 0, R = t.r / 100, p = t.m * G * (pente ? 0.5 : 1), Te = p + t.m * t.a, tpp = t.a / R, Mo = Te * R + t.J * tpp;
      const PS = pente ? "m\\,g\\sin\\alpha" : "m\\,g", axe = pente ? "x" : "z";
      return {
        enonce: `<p>Un moteur fait tourner un cylindre de rayon $r=${t.r}${CM}$ et de moment d’inertie $${JD}=${netT(t.J)}${KM2}$. Un câble de masse négligeable, qui ne glisse pas, hisse une charge de masse $m=${t.m}${KG}$ ${pente ? `le long d’une pente inclinée de $\\alpha=30^\\circ$` : "à la verticale"}.</p><p>La position de la charge, comptée vers le haut${pente ? " de la pente" : ""}, est $${axe}(t)=${netT(t.k)}\\,t^2$, en mètres. On néglige les frottements. $g=10${MS2}$.${pente ? " $\\sin 30^\\circ=0{,}50$ et $\\cos 30^\\circ=0{,}87$." : ""}</p>`,
        questions: [
          nombre("Calculer l’accélération $a$ de la charge.", t.a, TOL, uMS2, `Dérive $${axe}(t)$ deux fois.`, [[t.k, "Le nombre devant $t^2$ vaut $\\dfrac12 a$.", "½ mal compté"]], "l’accélération de la charge"),
          qcm(h, "Pour la charge, la deuxième loi de Newton s’écrit…", `$T-${PS}=m\\,a$`, [[`$${PS}-T=m\\,a$`, "La charge accélère vers le haut : c’est la tension qui l’emporte.", "signe dans la loi de la charge"], pente ? [`$T-m\\,g\\cos\\alpha=m\\,a$`, "Le long de la pente, la composante du poids est $m\\,g\\sin\\alpha$.", "pente mal projetée"] : [`$T+m\\,g=m\\,a$`, "Le poids tire vers le bas : il est compté en négatif.", "signe dans la loi de la charge"], pente ? ["$m\\,g\\cos\\alpha-T=m\\,a$", "La charge accélère vers le haut, et la composante du poids le long de la pente est $m\\,g\\sin\\alpha$.", "pente mal projetée"] : ["$-T-m\\,g=m\\,a$", "Le câble tire vers le haut : $T$ est comptée en positif.", "signe dans la loi de la charge"]], "la loi de la charge"),
          nombre("Calculer la tension $T$ du câble.", Te, TOL, "N", "Isole $T$ dans la loi de la charge.", [[p, "C’est la tension d’une charge immobile. Ici, elle accélère.", "tension prise égale au poids"], [p - t.m * t.a, "La charge accélère vers le haut : la tension dépasse ce qui la retient.", "signe dans la loi de la charge"], ...(pente ? [[t.m * (G + t.a), "Sur une pente, seule la composante $m\\,g\\sin\\alpha$ retient la charge.", "pente mal projetée"], [t.m * (0.87 * G + t.a), "Le long de la pente, c’est le sinus qui compte.", "pente mal projetée"]] : [])], "la tension du câble"),
          nombre("Calculer le moment $\\mathcal M$ exercé par le moteur.", Mo, TOL, uNM, `Cylindre : $\\mathcal M-T\\,r=${JD}\\,${TPP}$, avec $a=r\\,${TPP}$.`, [[Te * R, "Tu as oublié l’inertie du cylindre.", "inertie du cylindre oubliée"], [Te * R + t.J * t.a, `Tu as pris $${TPP}=a$. Il manque le rayon.`, "a et θ̈ confondues"], [Te * R - t.J * tpp, "Le câble freine le cylindre : isole $\\mathcal M$ pas à pas.", "signe dans la loi de la charge"], [p * R + t.J * tpp, "Tu as pris la tension d’une charge immobile.", "inertie de la charge oubliée"], [Te * R + t.J * t.a * R, `$${TPP}=\\dfrac ar$, et non $a\\,r$.`, "a et θ̈ confondues"]], "le moment du moteur"),
        ],
        correction: [
          { tex: `a=\\ddot ${axe}=2\\times${netT(t.k)}=${netT(t.a)}${MS2}` },
          { tex: `T-${PS}=m\\,a\\ \\Rightarrow\\ T=${netT(p)}+${t.m}\\times${netT(t.a)}=${netT(Te)}${N}` },
          { tex: `${TPP}=\\dfrac ar=\\dfrac{${netT(t.a)}}{${netT(R)}}${eg(tpp)}${RS2}`, r: "le câble ne glisse pas" },
          { tex: `\\mathcal M=T\\,r+${JD}\\,${TPP}=${netT(Te)}\\times${netT(R)}+${netT(t.J)}\\times\\dfrac{${netT(t.a)}}{${netT(R)}}${eg(Mo, 4)}${NM}` },
        ],
      };
    },
  },

  /* 7 : la résistance de l'air (SM) */
  {
    id: "rot-air",
    titre: "Un cylindre freiné par l’air",
    niveau: 3,
    capacites: capa(4, 7),
    filieres: ["SM"],
    erreurs: ["inertie du cylindre oubliée", "tension supposée plus grande que le poids", "inertie de la charge oubliée", "signe en regroupant", "régime permanent mal posé", "τ inversé", "tension prise égale au poids", "R mal placé"],
    gen(h) {
      const t = tire(() => { const m = h.int(1, 20) / 10, r = 5 * h.int(1, 4), M0 = h.int(2, 30) / 10, k = h.pick([1, 2, 4, 5, 8, 10, 20, 25, 40, 50, 80, 100]) / 1000; return { m, r, M0, k, J: +(M0 * (r / 100) ** 2).toFixed(6) }; }, (s) => { const R = s.r / 100, w = (s.m * G * R) / s.k, ta = ((s.m + s.M0) * R * R) / s.k, q = s.M0 / s.m; /* la charge tombe d'environ R·ω·4τ avant le régime permanent : une hauteur d'immeuble au plus */ return R * w * 4 * ta <= 12 && w <= 200 && w >= 10 && ta >= 0.3 && ta <= 2 && q > 0.25 && q < 4 && Math.abs(q - 1) > 0.15 && Math.abs(s.J * 1e4 - Math.round(s.J * 1e4)) < 1e-6; });
      const R = t.r / 100, w = (t.m * G * R) / t.k, Jt = t.J + t.m * R * R, tau = Jt / t.k, tot = `${JD}+m\\,R^2`, fin = h.pick([true, false]);
      return {
        enonce: `<p>Une charge de masse $m=${netT(t.m)}${KG}$ descend au bout d’un fil enroulé sur un cylindre de rayon $R=${t.r}${CM}$ et de moment d’inertie $${JD}=${exT(t.J)}${KM2}$. Le fil, inextensible et de masse négligeable, ne glisse pas. On lâche la charge sans vitesse.</p><p>L’air exerce sur le cylindre un moment $-k\\,${TP}$, avec $k=${exT(t.k)}${u("N\\cdot m\\cdot s\\cdot rad^{-1}")}$. Les autres frottements sont négligeables. $g=10${MS2}$.</p>`,
        questions: [
          qcm(h, `L’équation du mouvement s’écrit $m\\,g\\,R-k\\,${TP}=\\dots$`, `$\\left(${tot}\\right)${TPP}$`, [[`$m\\,R^2\\,${TPP}$`, "Le cylindre aussi doit être mis en mouvement.", "inertie du cylindre oubliée"], [`$${JD}\\,${TPP}$`, "Tu as pris $T=m\\,g$. La charge aussi doit être accélérée.", "inertie de la charge oubliée"], [`$\\left(${JD}-m\\,R^2\\right)${TPP}$`, `Le terme $-m\\,R^2\\,${TPP}$ change de signe en changeant de côté.`, "signe en regroupant"]], "l’équation du mouvement"),
          nombre(`L’équation s’écrit aussi $${TPP}+\\dfrac{${TP}}{\\tau}=A$. Calculer $\\tau$.`, tau, TOL, "s", `Divise l’équation de la question d’avant pour que $${TPP}$ soit seule.`, [[t.J / t.k, "Tu as oublié l’inertie de la charge.", "inertie de la charge oubliée"], [(t.J - t.m * R * R) / t.k, "Les deux inerties s’ajoutent.", "signe en regroupant"], [1 / tau, "C’est $\\dfrac1\\tau$.", "τ inversé"], [(t.J + t.m * R) / t.k, "La charge compte pour $m\\,R^2$.", "R mal placé"]], "le temps caractéristique"),
          nombre("Calculer la vitesse angulaire limite $\\omega$.", w, TOL, uRS, `Quand $${TP}$ ne change plus, que vaut $${TPP}$ ?`, [[(t.m * G * R) / Jt, `C’est $${TPP}$ au départ, quand $${TP}=0$.`, "régime permanent mal posé"], [(t.m * G) / t.k, "Il manque le rayon : c’est un moment qu’il faut compenser.", "R mal placé"]], "la vitesse angulaire limite"),
          fin
            ? qcm(h, "Quand la vitesse angulaire est devenue constante, la tension du fil est…", "égale au poids", [["plus petite que le poids", "C’est vrai tant que la charge accélère. Ici, elle descend à vitesse constante.", "régime permanent mal posé"], ["plus grande que le poids", "Alors la charge ralentirait. Sa vitesse est constante.", "régime permanent mal posé"]], "la tension en régime permanent")
            : qcm(h, "Juste après le lâcher, la tension du fil est…", "plus petite que le poids", [["égale au poids", "Alors la charge n’accélérerait pas. Or elle démarre.", "tension prise égale au poids"], ["plus grande que le poids", "Alors la charge monterait.", "tension supposée plus grande que le poids"]], "la tension au départ"),
        ],
        correction: [
          { tex: `T=m\\,(g-R\\,${TPP})\\qquad T\\,R-k\\,${TP}=${JD}\\,${TPP}`, r: "la charge, puis le cylindre" },
          { tex: `m\\,g\\,R-k\\,${TP}=\\left(${tot}\\right)${TPP}` },
          { tex: `\\tau=\\dfrac{${tot}}{k}=\\dfrac{${exT(t.J)}+${exT(t.m * R * R)}}{${exT(t.k)}}${eg(tau)}${SEC}` },
          { tex: `${TPP}=0\\ \\Rightarrow\\ \\omega=\\dfrac{m\\,g\\,R}{k}=\\dfrac{${exT(t.m * G * R)}}{${exT(t.k)}}${eg(w)}${RS}` },
          { t: fin ? "Vitesse constante : la charge n’accélère plus, donc $T=m\\,g$." : "Au départ, la charge accélère vers le bas : le poids l’emporte sur la tension." },
        ],
      };
    },
  },
];

export const EXERCICES = GABARITS.map((e) => ({ ...e, gen(h) { let x; for (let i = 0; i < 400; i++) { trop = 0; x = e.gen(h); if (!trop) break; } return insecable({ ...x, correction: x.correction.map((c) => (c.tex ? { ...c, tex: groupe(c.tex) } : c)) }); } }));
