// @ts-nocheck
/**
 * Les 7 gabarits d'exercices de la leçon « L'énergie de l'oscillateur solide-ressort » (plan : docs/refonte/specs/energie-ressort.md §7).
 * Chaque réponse est calculée par le code ; un piège à moins de deux tolérances de la réponse, ou d'un autre piège, est
 * rejeté. Tolérance : 3 % pour un calcul depuis des valeurs imprimées, 12 % pour ce qui se lit sur une figure (elle porte un
 * quadrillage et les points utiles tombent sur des nœuds) et pour ce qui se calcule depuis cette lecture.
 *
 * Capacités : l'énergie est 1.4.5.x en SM et PC, 1.4.4.x en SVT ; les oscillateurs, 1.4.4.x et 1.4.3.x.
 */
import { frTex } from "./nombre.js";
import { epe, vitesse, periode, amorti } from "../energie-ressort-outils.js";

const TOL = { rel: 0.03 }, LU = { rel: 0.12 };
const PI = Math.PI;
const capa = (...n) => n.flatMap((k) => [`pc-sm 1.4.5.${k}`, `pc-pc 1.4.5.${k}`, `pc-svt 1.4.4.${k}`]);
const osc = (...n) => n.flatMap((k) => [`pc-sm 1.4.4.${k}`, `pc-pc 1.4.4.${k}`, `pc-svt 1.4.3.${k}`]);

const u = (s) => `\\ \\mathrm{${s}}`;
const NM = u("N\\cdot m^{-1}"), MS = u("m\\cdot s^{-1}"), MJ = u("mJ");
/** c chiffres significatifs, en écriture ordinaire */
const nb = (x, c = 3) => frTex(x, Math.max(0, c - 1 - Math.floor(Math.log10(Math.abs(x) || 1))));
const net = (x) => String(+x.toFixed(4)).replace(".", ",").replace("-", "−");      // 0,25 ; 2 : un nombre rond, pour une figure
const netT = (x) => net(x).replace(",", "{,}").replace("−", "-");
const exT = (x) => String(+x.toFixed(6)).replace(".", "{,}");                       // toutes les décimales : 26,25 mJ et 0,02625 J vont ensemble
/** « = » si la valeur écrite est exacte, « ≈ » si elle est arrondie */
const eg = (x, c = 3) => { const t = nb(x, c); return `${Math.abs(Number(t.replace("{,}", ".").replace(",", ".").replace(/[^0-9.-]/g, "")) - x) < 1e-9 * Math.max(1, Math.abs(x)) ? "=" : "\\approx "}${t}`; };
const cmT = (x) => netT(x / 100);                                                  // un écart en cm, écrit en mètres
const mjT = (x) => `$${netT(x)}${MJ}$`;

function pieges(rep, tol, liste) {
  const seuil = Math.abs(rep) * tol.rel, garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= 2 * seuil) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= 2 * tol.rel * Math.abs(q.v))) continue;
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
const insecable = (v) => (typeof v === "string" ? v.replace(/\$([^$]+)\$/g, (m, f) => (f.length <= 48 && !f.startsWith("{") ? "${" + f + "}$" : m)) : Array.isArray(v) ? v.map(insecable) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, insecable(x)])) : v);
/** la masse que supposent K et T : ordinaire, de 50 g à 1 kg */
const masseOk = (K, T) => { const m = (K * T * T) / (4 * PI * PI); return m >= 0.05 && m <= 1; };
const PROPRE = "Les frottements sont négligeables.";
const EPE = `${it("E")}<tspan dy="5" font-size="13">pe</tspan><tspan dy="-5">&#8203;</tspan>`, EC = `${it("E")}<tspan dy="5" font-size="13">c</tspan><tspan dy="-5">&#8203;</tspan>`;

const GABARITS = [
  /* 1 : l'énergie potentielle élastique */
  {
    id: "er-epe",
    titre: "L’énergie d’un ressort",
    niveau: 1,
    capacites: capa(2),
    erreurs: ["½ oublié", "carré oublié", "énergie de pesanteur calculée", "écart double, énergie double", "carré mal calculé", "K mis au carré", "Eₚₑ dépend de la masse", "sens inversé", "racine oubliée", "cm non convertis"],
    gen(h) {
      const t = tire(() => { const K = 5 * h.int(2, 16), x = h.int(2, 9), m = 50 * h.int(2, 10), y = h.int(2, 9); return { K, x, m, y, E: epe(K, x), F: epe(K, y) }; }, (s) => s.y !== s.x && [1, 2].every((n) => Math.abs((s.m * s.x) / 10 / (n * s.E) - 1) > 0.07) && s.E >= 4 && s.F >= 4 && s.E <= 200 && s.F <= 200);
      const k = h.pick([2, 3, 4]), haut = h.pick([true, false]), dit = (n, up = haut) => `${up ? "multipliée" : "divisée"} par ${n}`;
      const surM = h.pick([true, false]), kk = h.pick([2, 3]), plus = h.pick([true, false]);
      const leurre2 = h.pick([dit(2 * k * (k === 2 ? 2 : 1)), dit(k * k, !haut)]);
      return {
        enonce: `<p>Un solide de masse $m=${t.m}${u("g")}$ est accroché à un ressort horizontal de raideur $K=${t.K}${NM}$. On écarte le solide de $${t.x}${u("cm")}$ depuis sa position d’équilibre.</p><p>L’énergie potentielle élastique $E_{pe}$ est nulle quand le ressort n’est pas déformé.</p>`,
        questions: [
          nombre("Calculer $E_{pe}$, en millijoules.", t.E, TOL, "mJ", "Quelle formule donne l’énergie d’un ressort ? L’écart s’y met en mètres, et le résultat est en joules.", [
            [2 * t.E, "Tu as oublié le facteur $\\dfrac12$.", "½ oublié"],
            [10 * t.E, "L’écart doit être en mètres : 1 cm, c’est 0,01 m, et il est au carré.", "cm non convertis"],
            [5 * t.K * t.x, "Tu as oublié d’élever l’écart au carré.", "carré oublié"],
            [t.m * t.x / 10, "Tu as calculé $m g x$, une énergie de pesanteur. Ici, c’est le ressort qui garde l’énergie.", "énergie de pesanteur calculée"]], "E_pe = ½·K·x²"),
          qcm(h, `Si l’écart est ${haut ? "multiplié" : "divisé"} par ${k}, l’énergie $E_{pe}$ est…`, dit(k * k), [
            [dit(k), `L’écart est au carré : ${k} × ${k}.`, "écart double, énergie double"],
            leurre2 === dit(k * k, !haut) ? [leurre2, "Tu as inversé le sens : plus le ressort est déformé, plus il garde d’énergie.", "sens inversé"] : [leurre2, k === 2 ? "Le carré de 2, c’est 2 × 2, pas 2 × 2 × 2." : `Le carré de ${k}, c’est ${k} × ${k}, pas ${k} × 2.`, "carré mal calculé"]], "l’effet de l’écart"),
          surM
            ? qcm(h, `On garde le même écart, mais le solide est ${kk === 2 ? "deux" : "trois"} fois plus lourd. $E_{pe}$ est…`, "inchangée", [
              ["plus grande", "La masse n’est pas dans $\\dfrac12 K x^2$.", "Eₚₑ dépend de la masse"], ["plus petite", "Le solide ira moins vite, mais le ressort est étiré d’autant.", "Eₚₑ dépend de la masse"]], "l’effet de la masse")
            : qcm(h, `On garde le même écart, avec un ressort ${kk === 2 ? "deux" : "trois"} fois plus ${plus ? "raide" : "souple"}. $E_{pe}$ est…`, dit(kk, plus), [
              [dit(kk * kk, plus), "Dans $\\dfrac12 K x^2$, c’est $x$ qui est au carré, pas $K$.", "K mis au carré"], [dit(kk, !plus), "À écart égal, un ressort plus raide garde plus d’énergie.", "sens inversé"]], "l’effet de la raideur"),
          nombre(`Pour quel écart, en centimètres, le ressort garde-t-il $${exT(t.F)}${MJ}$ ?`, t.y, { rel: 0.03 }, "cm", "Isole $x^2$, puis prends la racine carrée. L’énergie se met en joules.", [
            [t.y / Math.SQRT2, "Tu as oublié le facteur $2$ : $x^2=\\dfrac{2E_{pe}}{K}$.", "½ oublié"],
            [(2 * t.F) / 10 / t.K, "C’est $x^2$. Il manque la racine carrée.", "racine oubliée"]], "x = √(2·E_pe/K)"),
        ],
        correction: [
          { tex: `E_{pe}=\\dfrac12 K x^2=0{,}5\\times${t.K}\\times${cmT(t.x)}^2=${exT(t.E / 1000)}${u("J")}=${exT(t.E)}${MJ}` },
          { t: `L’écart est au carré : un facteur ${k} sur $x$ donne un facteur $${k}^2=${k * k}$ sur $E_{pe}$.` },
          { t: surM ? "La masse n’entre pas dans $E_{pe}$ : rien ne change." : `$K$ n’est pas au carré : $E_{pe}$ est ${dit(kk, plus)}.` },
          { tex: `x=\\sqrt{\\dfrac{2E_{pe}}{K}}=\\sqrt{\\dfrac{2\\times${exT(t.F / 1000)}}{${t.K}}}=${cmT(t.y)}${u("m")}=${t.y}${u("cm")}` },
        ],
      };
    },
  },

  /* 2 : le travail de la force du ressort */
  {
    id: "er-travail",
    titre: "Le travail du ressort",
    niveau: 2,
    capacites: capa(1, 3),
    erreurs: ["signe du travail", "½ oublié", "carré de la différence", "la moitié du trajet comptée", "cm non convertis"],
    gen(h) {
      const K = 5 * h.int(2, 16);
      if (h.int(1, 5) === 1) {
        const X = h.int(2, 6), s = h.pick([1, -1]), E = epe(K, X);
        return {
          enonce: `<p>Un solide accroché à un ressort horizontal de raideur $K=${K}${NM}$ oscille entre $-${X}${u("cm")}$ et $${X}${u("cm")}$. ${PROPRE}</p><p>Il va d’un bout à l’autre : de $x_1=${s * X}${u("cm")}$ à $x_2=${-s * X}${u("cm")}$.</p>`,
          questions: [
            qcm(h, "Sur tout ce trajet, le travail de la force $\\vec F$ du ressort est…", "nul", [
              ["positif", "Jusqu’à O, oui. Après O, la force freine le solide : son travail devient négatif.", "la moitié du trajet comptée"],
              ["négatif", "Après O, oui. Avant O, la force tire dans le sens du mouvement.", "la moitié du trajet comptée"]], "un trajet entre deux positions symétriques"),
            nombre("Calculer le travail de $\\vec F$ de $x_1$ jusqu’à O, en millijoules.", E, TOL, "mJ", "Combien d’énergie le ressort garde-t-il en $x_1$ ? Et en O ?", [
              [-E, "Vers O, la force et le déplacement ont le même sens.", "signe du travail"], [2 * E, "Tu as oublié le facteur $\\dfrac12$.", "½ oublié"]], "le travail vers O"),
          ],
          correction: [
            { tex: `W(\\vec F)=\\dfrac12 K\\left(x_1^2-x_2^2\\right)`, r: "la même expression pour les deux trajets" },
            { t: `D’un bout à l’autre, $x_1^2=x_2^2$ : le travail est nul. Le ressort rend ${mjT(E)} jusqu’à O, puis les reprend.` },
            { tex: `W_{x_1\\to O}(\\vec F)=0{,}5\\times${K}\\times${cmT(X)}^2=${exT(E / 1000)}${u("J")}=${exT(E)}${MJ}` },
          ],
        };
      }
      const t = tire(() => { const a = h.pick([-1, 1]) * h.int(0, 8), b = h.pick([-1, 1]) * h.int(0, 8); return { a, b, z: h.int(1, 4) === 1, W: epe(K, a) - epe(K, b) }; }, (s) => Math.abs(s.a) !== Math.abs(s.b) && ((s.a && s.b) || s.z) && Math.abs(epe(K, s.b - s.a) / Math.abs(s.W) - 2) > 0.15 && Math.abs(s.W) >= 3 && Math.abs(s.W) <= 200);
      const D = epe(K, t.b - t.a) * Math.sign(t.W), loin = t.W < 0;
      return {
        enonce: `<p>Un solide est accroché à un ressort horizontal de raideur $K=${K}${NM}$. Son abscisse $x$ est comptée depuis O, la position d’équilibre.</p><p>Il va de $x_1=${t.a || 0}${u("cm")}$ à $x_2=${t.b || 0}${u("cm")}$.</p>`,
        questions: [
          nombre("Calculer le travail $W(\\vec F)$ de la force du ressort, en millijoules, avec son signe.", t.W, TOL, "mJ", "Calcule $E_{pe}$ au départ, puis à l’arrivée, avec des mètres. Que donne le ressort ?", [
            [-t.W, "La valeur est bonne, pas le signe. Le ressort est-il plus déformé au départ ou à l’arrivée ?", "signe du travail"],
            [2 * t.W, "Tu as oublié le facteur $\\dfrac12$ : la force n’est pas constante.", "½ oublié"],
            [10 * t.W, "L’écart doit être en mètres : 1 cm, c’est 0,01 m, et il est au carré.", "cm non convertis"],
            [D, "Tu as élevé au carré la différence des positions. Il faut la différence des carrés.", "carré de la différence"],
            [-D, "Tu as élevé au carré la différence des positions, et le signe est à revoir.", "carré de la différence"]], "W(F⃗) = ½·K·(x₁² − x₂²)"),
          nombre("En déduire la variation $\\Delta E_{pe}$ de l’énergie potentielle élastique, en millijoules.", -t.W, TOL, "mJ", "Quelle relation lie $W(\\vec F)$ et $\\Delta E_{pe}$ ?", [[t.W, "Ce que le ressort donne, il le perd : les deux signes sont opposés.", "signe du travail"]], "W(F⃗) = −ΔE_pe"),
        ],
        correction: [
          { tex: `W(\\vec F)=\\dfrac12 K\\left(x_1^2-x_2^2\\right)=0{,}5\\times${K}\\times\\left(${cmT(Math.abs(t.a))}^2-${cmT(Math.abs(t.b))}^2\\right)=${exT(t.W / 1000)}${u("J")}=${exT(t.W)}${MJ}` },
          { t: loin ? "À l’arrivée, le ressort est plus déformé : il a pris de l’énergie. Le travail est négatif." : "À l’arrivée, le ressort est moins déformé : il a donné de l’énergie. Le travail est positif." },
          { tex: `\\Delta E_{pe}=-W(\\vec F)=${exT(-t.W)}${MJ}` },
        ],
      };
    },
  },

  /* 3 : une vitesse par l'énergie */
  {
    id: "er-vitesse",
    titre: "Une vitesse par l’énergie",
    niveau: 2,
    capacites: capa(4, 5),
    erreurs: ["½ oublié", "grammes non convertis", "vitesse proportionnelle à la distance", "Eₘ prise pour E_c", "E_c et Eₚₑ échangées", "partage mal posé", "différence mise au carré", "soustraction mal posée"],
    gen(h) {
      const t = tire(() => { const K = 5 * h.int(2, 16), m = 50 * h.int(2, 12), X = h.int(3, 9), x = h.int(1, 8); const E = epe(K, X), p = epe(K, x); return { K, m, X, x, E, p, V: vitesse(E, m / 1000), v: x < X ? vitesse(E - p, m / 1000) : 9 }; }, (s) => s.x / s.X > 0.35 && s.x / s.X < 0.9 && Math.abs(s.x / s.X - Math.SQRT1_2) > 0.03 && Math.abs(s.p / (s.E - s.p) - 0.5) > 0.06 && s.V <= 2 && s.V >= 0.15);
      const kg = t.m / 1000;
      const P = [["$\\dfrac{X_m}{\\sqrt2}$", "E_c=E_{pe}", "\\dfrac12", "À cette distance, $E_{pe}$ vaut la moitié de $E_m$."], ["$\\dfrac{X_m}{2}$", "E_c=3\\,E_{pe}", "\\dfrac14", "À mi-chemin, $E_{pe}$ ne vaut qu’un quart de $E_m$."], ["$\\dfrac{\\sqrt3}{2}X_m$", "E_{pe}=3\\,E_c", "\\dfrac34", "À cette distance, $E_{pe}$ vaut déjà les trois quarts de $E_m$."]], c = h.int(0, 2);
      return {
        enonce: `<p>Un solide de masse $m=${t.m}${u("g")}$ est accroché à un ressort horizontal de raideur $K=${t.K}${NM}$. On l’écarte de $X_m=${t.X}${u("cm")}$ et on le lâche sans vitesse. ${PROPRE}</p>`,
        questions: [
          nombre("Calculer la vitesse maximale du solide.", t.V, TOL, "m·s⁻¹", "Au passage en O, toute l’énergie mécanique est cinétique.", [
            [t.V / Math.SQRT2, "Le facteur $\\dfrac12$ est des deux côtés : il se simplifie.", "½ oublié"],
            [vitesse(t.E, t.m), "Tu as laissé la masse en grammes.", "grammes non convertis"]], "la vitesse au passage en O"),
          nombre(`Calculer sa vitesse quand il passe à $${t.x}${u("cm")}$ de O.`, t.v, TOL, "m·s⁻¹", "Calcule d’abord $E_m$ et $E_{pe}$. Que reste-t-il pour $E_c$ ?", [
            [t.V, "C’est la vitesse en O. Ici, le ressort garde une partie de l’énergie.", "Eₘ prise pour E_c"],
            [t.V * (1 - t.x / t.X), "Tu as soustrait les distances. Ce sont les énergies qu’on soustrait : elles vont avec $X_m^2$ et $x^2$.", "vitesse proportionnelle à la distance"],
            [vitesse(t.p, kg), "Tu as mis $E_{pe}$ à la place de $E_c$.", "E_c et Eₚₑ échangées"],
            [t.v / Math.SQRT2, "Tu as oublié le facteur $\\dfrac12$ de $E_c$.", "½ oublié"]], "la vitesse en un point"),
          qcm(h, `À quelle distance de O a-t-on $${P[c][1]}$ ?`, P[c][0], P.map(([o, , , fb], i) => [o, fb, c === 0 && i === 1 ? "vitesse proportionnelle à la distance" : c && i ? "E_c et Eₚₑ échangées" : "partage mal posé"]).filter((_, i) => i !== c), "le partage de l’énergie"),
          qcm(h, "À l’abscisse $x$, l’énergie cinétique s’écrit…", "$\\dfrac12 K\\left(X_m^2-x^2\\right)$", [
            ["$\\dfrac12 K\\left(X_m-x\\right)^2$", "On soustrait deux énergies : la différence des carrés n’est pas le carré de la différence.", "différence mise au carré"],
            h.pick([["$\\dfrac12 K\\left(X_m^2+x^2\\right)$", "$E_c$ est ce qui reste quand on retire $E_{pe}$ de $E_m$.", "soustraction mal posée"], ["$\\dfrac12 K\\left(x^2-X_m^2\\right)$", "Cette expression est négative. Une énergie cinétique ne l’est jamais.", "soustraction mal posée"]])], "l’expression de E_c"),
        ],
        correction: [
          { tex: `E_m=\\dfrac12 K X_m^2=\\dfrac12 m V_{max}^2\\ \\Rightarrow\\ V_{max}=X_m\\sqrt{\\dfrac{K}{m}}=${cmT(t.X)}\\times\\sqrt{\\dfrac{${t.K}}{${netT(kg)}}}${eg(t.V)}${MS}` },
          { tex: `E_c=E_m-E_{pe}=${exT(t.E)}-${exT(t.p)}=${exT(t.E - t.p)}${MJ}`, r: "sans frottement, $E_m$ se conserve" },
          { tex: `v=\\sqrt{\\dfrac{2E_c}{m}}=\\sqrt{\\dfrac{2\\times${exT((t.E - t.p) / 1000)}}{${netT(kg)}}}${eg(t.v)}${MS}`, r: "énergie en joules, masse en kilogrammes" },
          { tex: `${P[c][1]}\\ \\Rightarrow\\ E_{pe}=${P[c][2]}\\,E_m\\ \\Rightarrow\\ x^2=${P[c][2]}\\,X_m^2\\ \\Rightarrow\\ x=${P[c][0].replace(/\$/g, "")}` },
          { tex: "E_c=\\dfrac12 K X_m^2-\\dfrac12 K x^2=\\dfrac12 K\\left(X_m^2-x^2\\right)" },
        ],
      };
    },
  },

  /* 4 : un diagramme en fonction de x */
  {
    id: "er-diagramme-x",
    titre: "Un diagramme d’énergie",
    niveau: 3,
    capacites: capa(2, 4, 5, 6),
    erreurs: ["nombre imprimé pris pour la valeur lue", "largeur totale prise pour Xₘ", "½ oublié", "unités non converties", "E_c et Eₚₑ échangées", "moitié du chemin, moitié de l’énergie", "Eₘ supposée variable", "chaque énergie supposée constante"],
    gen(h) {
      const cin = h.pick([true, false]);
      const t = tire(() => { const X = h.pick([2, 4, 6]), dv = h.pick([2, 5, 10, 20]), n = h.pick([4, 8]), E = n * dv, m = 50 * h.int(2, 10); return { X, dv, n, E, m, K: (20 * E) / (X * X), V: vitesse(E, m / 1000) }; }, (s) => s.K >= 8 && s.K <= 120 && s.V <= 2);
      const fn = cin ? (x) => t.E - epe(t.K, x) : (x) => epe(t.K, x), c = h.pick([true, false]), demi = c ? 0.75 * t.E : 0.25 * t.E, imp = t.n === 8 ? h.pick([3, 5]) : 2;   // le nombre écrit sur l'axe n'est jamais une réponse
      return {
        enonce: `<p>Un solide accroché à un ressort horizontal oscille sans frottement. La figure donne son énergie ${cin ? "<b>cinétique</b> $E_c$" : "<b>potentielle élastique</b> $E_{pe}$"} en fonction de son abscisse $x$. L’origine O est la position d’équilibre.</p>`,
        figure: figure({ i0: -t.X - 2, i1: t.X + 2, du: 1, j1: t.n + 1, dv: t.dv, nu: Array.from({ length: t.X + 3 }, (_, i) => 2 * i - t.X - 2), nv: [imp], nomU: `${it("x")} (cm)`, nomV: `${cin ? EC : EPE} (mJ)`, courbes: [{ fn, a: -t.X, b: t.X }], alt: `${cin ? "Parabole ouverte vers le bas, énergie cinétique" : "Parabole ouverte vers le haut, énergie potentielle élastique"} en fonction de x, sur quadrillage : un carreau vaut 1 cm en largeur et ${net(t.dv)} mJ en hauteur` }),
        questions: [
          nombre("Déterminer l’énergie mécanique $E_m$, en millijoules.", t.E, LU, "mJ", cin ? "Où l’énergie est-elle tout entière cinétique ?" : "Où l’énergie est-elle tout entière dans le ressort ?", [[imp * t.dv, "Ce nombre donne l’échelle. Compte les carreaux jusqu’au plus haut de la courbe.", "nombre imprimé pris pour la valeur lue"], [t.n * imp * t.dv, `Un carreau ne vaut pas ce nombre : il est écrit à ${imp} carreaux de l’axe.`, "nombre imprimé pris pour la valeur lue"]], "lire E_m"),
          nombre("Lire l’amplitude $X_m$, en centimètres.", t.X, LU, "cm", "L’amplitude se compte depuis O.", [[2 * t.X, "C’est toute la largeur de la courbe. L’amplitude part de O.", "largeur totale prise pour Xₘ"]], "lire Xₘ"),
          nombre("Calculer la raideur $K$ du ressort.", t.K, { rel: 0.12 }, "N·m⁻¹", "$E_m=\\dfrac12 K X_m^2$ : isole $K$, avec des joules et des mètres.", [
            [t.K / 2, "Tu as oublié le facteur $2$ : $K=\\dfrac{2E_m}{X_m^2}$.", "½ oublié"],
            [t.K / 4, "Tu as pris toute la largeur de la courbe pour $X_m$.", "largeur totale prise pour Xₘ"],
            [t.K / 10, "Vérifie tes unités : des joules et des mètres.", "unités non converties"],
            [1000 * t.K, "Tu as laissé l’énergie en millijoules.", "unités non converties"],
            [t.K / 10000, "Tu as laissé $X_m$ en centimètres.", "unités non converties"]], "K = 2·E_m/Xₘ²"),
          nombre(`Donner l’énergie ${c ? "cinétique" : "potentielle élastique"} en $x=${t.X / 2}${u("cm")}$, en millijoules.`, demi, LU, "mJ", c === cin ? "Cette énergie se lit directement sur la courbe." : "La courbe donne l’autre énergie. Que vaut leur somme ?", [
            [t.E - demi, "C’est l’autre énergie. Relis le nom de l’axe.", "E_c et Eₚₑ échangées"], [t.E / 2, "À mi-chemin, les deux énergies ne sont pas égales : l’écart est au carré.", "moitié du chemin, moitié de l’énergie"]], "l’énergie en un point"),
          qcm(h, "Pendant ce mouvement, $E_m$…", "se conserve : seul le ressort travaille", [
            [`change : ${cin ? "$E_c$" : "$E_{pe}$"} varie avec $x$`, "L’une varie, l’autre aussi, en sens contraire. Leur somme ne bouge pas.", "Eₘ supposée variable"],
            ["se conserve : $E_c$ et $E_{pe}$ aussi", "Regarde la figure : cette énergie-là change avec $x$.", "chaque énergie supposée constante"]], "la conservation de E_m"),
        ],
        correction: [
          { t: `Le nombre ${net(imp * t.dv)} est à ${imp} carreaux de l’axe : un carreau vaut ${net(t.dv)} mJ. ${cin ? "En O, $E_{pe}=0$" : "Aux bords, $E_c=0$"} : $E_m=${t.n}\\times${netT(t.dv)}=${netT(t.E)}${MJ}$.` },
          { t: `La courbe s’arrête à ${t.X} cm de O : $X_m=${t.X}${u("cm")}$.` },
          { tex: `K=\\dfrac{2E_m}{X_m^2}=\\dfrac{2\\times${netT(t.E / 1000)}}{${cmT(t.X)}^2}${eg(t.K)}${NM}` },
          { t: `À mi-chemin, $E_{pe}=\\dfrac14E_m=${netT(t.E / 4)}${MJ}$ et $E_c=\\dfrac34E_m=${netT(0.75 * t.E)}${MJ}$.` },
          { t: "Le poids et la réaction du support ne travaillent pas : le mouvement est horizontal. Sans frottement, $E_m$ se conserve." },
        ],
      };
    },
  },

  /* 5 : des mesures en fonction de x² */
  {
    id: "er-diagramme-x2",
    titre: "Des mesures en x²",
    niveau: 2,
    capacites: [...capa(2, 4, 6), ...osc(11)],
    erreurs: ["½ oublié", "pente divisée au lieu de doublée", "unités de la pente", "carré oublié", "2π oublié", "cm non convertis"],
    gen(h) {
      const t = tire(() => {
        const K = h.pick([10, 12, 14, 15, 20, 25, 30, 35, 40, 50, 60]), xs = [2, 6, 10, 14, 18], E = xs.map((a) => +(0.05 * K * a * (1 + h.int(-5, 5) / 1000)).toFixed(1)), X = h.pick([3, 5, 6]), m = 50 * h.int(2, 10), v = +(vitesse(epe(K, X), m / 1000)).toFixed(2);
        return { K, xs, E, X, m, v, T: (2 * PI * X) / 100 / v };
      }, (s) => s.v >= 0.2 && s.v <= 1.5 && s.E[0] >= 1);
      const p = t.K / 2, dv = [1, 2, 5, 10].find((d) => d * 7 >= t.K), j1 = Math.ceil(t.K / dv) + 1;   // la droite passe par le nœud (20 cm² ; K mJ)
      return {
        enonce: `<p>On mesure l’énergie potentielle élastique d’un ressort horizontal pour plusieurs écarts $x$. On place les points en fonction de $x^2$. La droite tracée part de l’origine et passe au plus près des points.</p>${tableau([["$x^2$ (cm²)", ...t.xs.map(String)], ["$E_{pe}$ (mJ)", ...t.E.map((e) => e.toFixed(1).replace(".", ","))]])}`,
        figure: figure({ i1: 11, du: 2, j1, dv, nu: [2, 4, 6, 8, 10], nv: Array.from({ length: Math.floor((j1 - 1) / 2) }, (_, i) => 2 * i + 2), nomU: `${it("x")}² (cm²)`, nomV: `${EPE} (mJ)`, courbes: [{ fn: (a) => 0.05 * t.K * a, a: 0, b: 21 }], points: t.xs.map((a, i) => [a, t.E[i]]), alt: `Cinq points de mesure presque alignés sur une droite qui passe par l’origine : énergie potentielle élastique en fonction de x au carré` }),
        questions: [
          nombre("Calculer la pente de la droite, en $\\mathrm{J\\cdot m^{-2}}$.", p, { rel: 0.08 }, "J·m⁻²", "Convertis : $1\\ \\mathrm{mJ}=10^{-3}\\ \\mathrm{J}$ et $1\\ \\mathrm{cm^2}=10^{-4}\\ \\mathrm{m^2}$.", [
            [p / 10, "C’est la pente en $\\mathrm{mJ\\cdot cm^{-2}}$. Convertis les deux unités.", "unités de la pente"], [p / 100, "Vérifie les surfaces : $1\\ \\mathrm{cm^2}$ vaut $10^{-4}\\ \\mathrm{m^2}$, pas $10^{-2}$.", "unités de la pente"],
            [1000 * p, "Tu as laissé l’énergie en millijoules.", "unités de la pente"], [p / 10000, "Tu as laissé $x^2$ en centimètres carrés.", "unités de la pente"]], "la pente de la droite"),
          nombre("En déduire la raideur $K$ du ressort.", t.K, { rel: 0.08 }, "N·m⁻¹", "$E_{pe}=\\dfrac12 K\\times x^2$ : la pente est $\\dfrac12 K$.", [
            [p, "C’est la pente. Elle vaut $\\dfrac12 K$, pas $K$.", "½ oublié"], [p / 2, "Tu as pris la moitié de la pente. C’est la pente qui est la moitié de $K$.", "pente divisée au lieu de doublée"]], "K à partir de la pente"),
          nombre(`On accroche un solide et on le lâche à $X_m=${t.X}${u("cm")}$, sans frottement. Calculer l’énergie mécanique, en millijoules.`, epe(t.K, t.X), { rel: 0.08 }, "mJ", "Au moment du lâcher, toute l’énergie est dans le ressort.", [
            [2 * epe(t.K, t.X), "Tu as oublié le facteur $\\dfrac12$.", "½ oublié"], [5 * t.K * t.X, "Tu as oublié d’élever $X_m$ au carré.", "carré oublié"]], "E_m = ½·K·Xₘ²"),
          nombre(`La vitesse maximale mesurée est $${netT(t.v)}${MS}$. Calculer la période propre $T_0$.`, t.T, TOL, "s", "Quelle relation lie $V_{max}$, $X_m$ et $T_0$ ? Isole $T_0$.", [
            [t.T / (2 * PI), "Tu as oublié le facteur $2\\pi$.", "2π oublié"], [100 * t.T, "Tu as laissé $X_m$ en centimètres.", "cm non convertis"]], "T₀ = 2πXₘ/v_max"),
        ],
        correction: [
          { t: "On prend un point de la droite, pas un point mesuré : la droite passe au milieu des points et corrige les petits écarts de mesure." },
          { tex: `\\text{pente}=\\dfrac{${t.K}\\times10^{-3}}{20\\times10^{-4}}=${exT(p)}${u("J\\cdot m^{-2}")}`, r: `par exemple, la droite passe par $x^2=20${u("cm^2")}$ et $${t.K}${MJ}$` },
          { tex: `\\dfrac12 K=${exT(p)}\\ \\Rightarrow\\ K=${t.K}${NM}` },
          { tex: `E_m=\\dfrac12 K X_m^2=0{,}5\\times${t.K}\\times${cmT(t.X)}^2=${exT(epe(t.K, t.X) / 1000)}${u("J")}=${exT(epe(t.K, t.X))}${MJ}` },
          { tex: `T_0=\\dfrac{2\\pi X_m}{V_{max}}=\\dfrac{2\\pi\\times${cmT(t.X)}}{${netT(t.v)}}${eg(t.T)}${u("s")}` },
        ],
      };
    },
  },

  /* 6 : deux énergies en fonction du temps */
  {
    id: "er-diagramme-t",
    titre: "Deux énergies au cours du temps",
    niveau: 3,
    capacites: capa(3, 4, 6),
    erreurs: ["E_c et Eₚₑ échangées", "Eₘ prise pour E_c", "croisement pris pour Eₘ", "période de l’énergie prise pour T₀", "½ oublié", "signe du travail"],
    gen(h) {
      const bout = h.pick([true, false]), inv = h.pick([true, false]);
      const t = tire(() => { const X = h.int(2, 6), K = 5 * h.int(2, 16), E = epe(K, X), dt = h.pick([0.05, 0.1, 0.2]), dv = E / 4; return { X, K, E, dt, dv, T: 8 * dt }; }, (s) => masseOk(s.K, s.T) && [1, 2, 2.5, 5, 10, 20].includes(+s.dv.toFixed(3)));
      // Ec : nulle à t = 0 si le solide part d'un bout ; A est tantôt E_c, tantôt E_pe
      const s2 = (a) => t.E * Math.sin((2 * PI * a) / t.T) ** 2, c2 = (a) => t.E - s2(a), Ec = bout ? s2 : c2, Ep = bout ? c2 : s2;
      const ecA = inv, fA = ecA ? Ec : Ep, fB = ecA ? Ep : Ec, W = bout ? t.E : -t.E;
      const haut = (f) => (f(0) < 1e-6 ? t.T / 4 : t.T / 2);
      return {
        enonce: `<p>Un solide accroché à un ressort horizontal de raideur $K=${t.K}${NM}$ oscille sans frottement. À $t=0$, ${bout ? "on le lâche sans vitesse, à l’écart maximal" : "il passe par sa position d’équilibre"}.</p><p>La figure donne $E_c$ et $E_{pe}$ au cours du temps. Les courbes A (trait plein) et B (tirets) ne sont pas nommées.</p>`,
        figure: figure({ i1: 10, du: t.dt, j1: 5, dv: t.dv, nu: [2, 4, 6, 8, 10], nv: [2, 4], nomU: `${it("t")} (s)`, nomV: "énergie (mJ)", courbes: [{ fn: fA, a: 0, b: 10 * t.dt, nom: "A", en: haut(fA) }, { fn: fB, a: 0, b: 10 * t.dt, tirets: 1, nom: "B", en: haut(fB) }], alt: `Deux courbes d’énergie opposées, A en trait plein et B en tirets. À t = 0, ${fA(0) > 1e-6 ? "A est au plus haut et B vaut zéro" : "B est au plus haut et A vaut zéro"}. Un carreau vaut ${net(t.dt)} s en largeur et ${net(t.dv)} mJ en hauteur` }),
        questions: [
          qcm(h, "L’énergie cinétique est donnée par…", `la courbe ${ecA ? "A" : "B"}`, [
            [`la courbe ${ecA ? "B" : "A"}`, bout ? "Lâché sans vitesse, le solide a une énergie cinétique nulle à $t=0$." : "En O, le ressort n’est pas déformé : c’est $E_{pe}$ qui est nulle à $t=0$.", "E_c et Eₚₑ échangées"],
            ["la somme de A et de B", "Cette somme est l’énergie mécanique.", "Eₘ prise pour E_c"]], "reconnaître E_c"),
          nombre("Déterminer l’énergie mécanique $E_m$, en millijoules.", t.E, LU, "mJ", "Quand une des deux énergies est nulle, l’autre vaut toute l’énergie.", [[t.E / 2, "C’est la valeur où les courbes se croisent. À cet instant, il faut les ajouter.", "croisement pris pour Eₘ"]], "lire E_m"),
          nombre("Déterminer la période propre $T_0$ du mouvement.", t.T, LU, "s", "Pendant une oscillation, combien de fois le solide passe-t-il en O ?", [[t.T / 2, "C’est la période des énergies. Elle est deux fois plus courte que celle du mouvement.", "période de l’énergie prise pour T₀"], [2 * t.T, "Tu as doublé une fois de trop.", "période de l’énergie prise pour T₀"]], "la période du mouvement"),
          nombre("Calculer l’amplitude $X_m$, en centimètres.", t.X, LU, "cm", "$E_m=\\dfrac12 K X_m^2$, avec des joules.", [[t.X / Math.SQRT2, "Tu as oublié le facteur $2$ : $X_m=\\sqrt{\\dfrac{2E_m}{K}}$.", "½ oublié"]], "Xₘ = √(2·E_m/K)"),
          nombre(`Calculer le travail de la force du ressort entre $t=0$ et $t=${netT(t.T / 4)}${u("s")}$, en millijoules, avec son signe.`, W, LU, "mJ", "$W(\\vec F)=-\\Delta E_{pe}$ : que devient $E_{pe}$ entre ces deux instants ?", [[-W, "La valeur est bonne, pas le signe. Quand le ressort perd de l’énergie, son travail est positif.", "signe du travail"], [W / 2, "Lis bien $E_{pe}$ aux deux instants, au départ et à l’arrivée.", "croisement pris pour Eₘ"]], "un travail lu sur un diagramme"),
        ],
        correction: [
          { t: `À $t=0$, ${bout ? "la vitesse est nulle, donc $E_c=0$" : "le ressort n’est pas déformé, donc $E_{pe}=0$"}. $E_c$ est la courbe ${ecA ? "A" : "B"}.` },
          { t: `Le plus haut de chaque courbe donne $E_m=${netT(t.E)}${MJ}$.` },
          { t: `Les énergies se répètent toutes les $${netT(t.T / 2)}${u("s")}$. Une oscillation en contient deux : $T_0=${netT(t.T)}${u("s")}$.` },
          { tex: `X_m=\\sqrt{\\dfrac{2E_m}{K}}=\\sqrt{\\dfrac{2\\times${netT(t.E / 1000)}}{${t.K}}}=${cmT(t.X)}${u("m")}=${t.X}${u("cm")}` },
          { tex: `W(\\vec F)=-\\Delta E_{pe}=${bout ? `-(0-${netT(t.E)})` : `-(${netT(t.E)}-0)`}=${netT(W)}${MJ}` },
        ],
      };
    },
  },

  /* 7 : un mouvement amorti */
  {
    id: "er-amorti",
    titre: "Des crêtes qui baissent",
    niveau: 3,
    capacites: [...capa(3, 5), ...osc(3)],
    erreurs: ["régime apériodique mal reconnu", "le frottement oublié", "signe du travail", "carré de la différence", "½ oublié", "le frottement rend de l’énergie", "le travail mal attribué", "cm non convertis"],
    gen(h) {
      const t = tire(() => { const [a, b, k] = h.pick([[4, 2, 1], [6, 3, 1], [5, 3, 1], [4, 3, 1], [5, 4, 1], [6, 4, 1], [4, 2, 2], [5, 2, 2], [6, 3, 2], [5, 3, 2], [6, 2, 2]]), K = 5 * h.int(2, 12), dt = h.pick([0.05, 0.1, 0.2]), n = h.pick([4, 5]); return { a, b, k, K, dt, n, T: n * dt, W: epe(K, a) - epe(K, b) }; }, (s) => masseOk(s.K, s.T) && s.W >= 3 && s.W <= 120 && (s.k === 1 || s.n === 4));
      const S = amorti(t.a, t.T, (t.b / t.a) ** (1 / t.k)), t1 = t.k * t.T, nt = t.k === 1 ? 2 * t.n + 2 : 10, d = epe(t.K, t.a - t.b);
      const cause = h.pick([
        ["Pendant ce mouvement, le travail du frottement est…", "négatif", [["positif", "Le frottement freine le solide : il lui prend de l’énergie.", "le frottement rend de l’énergie"], ["nul", "Un travail nul laisserait les crêtes à la même hauteur.", "le frottement oublié"]]],
        ["Ici, $\\Delta E_m$ est égale au travail…", "du frottement", [["du ressort", "Le travail du ressort est déjà compté, dans $E_{pe}$.", "le travail mal attribué"], ["du poids", "Le mouvement est horizontal : le poids ne travaille pas.", "le travail mal attribué"]]],
      ]);
      return {
        enonce: `<p>Un solide accroché à un ressort horizontal de raideur $K=${t.K}${NM}$ est lâché sans vitesse à $t_0=0$. Un liquide le freine. La figure donne sa position $x$. On s’intéresse à l’instant $t_1=${netT(t1)}${u("s")}$, sur une crête.</p>`,
        figure: figure({ i1: nt, du: t.dt, j0: -t.a, j1: t.a + 1, dv: 1, nu: Array.from({ length: Math.floor(nt / 2) }, (_, i) => 2 * i + 2), nv: Array.from({ length: 2 * t.a + 1 }, (_, i) => i - t.a).filter((j) => j % 2 === 0), nomU: `${it("t")} (s)`, nomV: `${it("x")} (cm)`, courbes: [{ fn: S.x, a: 0, b: nt * t.dt }], points: [[0, t.a], [t1, t.b]], alt: `Courbe x(t) dont les crêtes baissent, sur quadrillage : ${t.a} cm à t = 0, puis ${t.b} cm à t₁` }),
        questions: [
          qcm(h, "Le régime de ces oscillations est…", "pseudo-périodique", [["périodique", "En régime périodique, toutes les crêtes ont la même hauteur.", "le frottement oublié"], ["apériodique", "Apériodique veut dire sans oscillation. Ici, le solide repasse par O.", "régime apériodique mal reconnu"]], "reconnaître le régime"),
          nombre("Calculer le travail $W(\\vec F)$ de la force du ressort entre $t_0$ et $t_1$, en millijoules, avec son signe.", t.W, { rel: 0.08 }, "mJ", "$W(\\vec F)=-\\Delta E_{pe}$ : lis $x$ aux deux instants.", [
            [-t.W, "C’est $\\Delta E_{pe}$. Le travail du ressort est son opposé.", "signe du travail"],
            [d, "Tu as élevé au carré la différence des écarts. Il faut la différence des carrés.", "carré de la différence"],
            [2 * t.W, "Tu as oublié le facteur $\\dfrac12$.", "½ oublié"], [10 * t.W, "L’écart doit être en mètres : 1 cm, c’est 0,01 m, et il est au carré.", "cm non convertis"]], "W(F⃗) = −ΔE_pe"),
          nombre("Calculer la variation $\\Delta E_m$ de l’énergie mécanique entre $t_0$ et $t_1$, en millijoules, avec son signe.", -t.W, { rel: 0.08 }, "mJ", "Sur une crête, la vitesse est nulle : que vaut $\\Delta E_c$ ?", [
            [0, "$E_m$ ne se conserve pas : les crêtes baissent.", "le frottement oublié"],
            [t.W, "Le frottement enlève de l’énergie au système : la variation est négative.", "le frottement rend de l’énergie"],
            [-d, "Tu as élevé au carré la différence des écarts.", "carré de la différence"],
            [-2 * t.W, "Tu as oublié le facteur $\\dfrac12$.", "½ oublié"], [-10 * t.W, "L’écart doit être en mètres : 1 cm, c’est 0,01 m, et il est au carré.", "cm non convertis"]], "ΔE_m entre deux crêtes"),
          qcm(h, cause[0], cause[1], cause[2], "le rôle du frottement"),
        ],
        correction: [
          { t: "Le solide oscille et ses crêtes baissent : le régime est pseudo-périodique." },
          { tex: `\\Delta E_{pe}=\\dfrac12 K\\left(x_1^2-x_0^2\\right)=0{,}5\\times${t.K}\\times\\left(${cmT(t.b)}^2-${cmT(t.a)}^2\\right)=${exT(-t.W / 1000)}${u("J")}=${exT(-t.W)}${MJ}` },
          { tex: `W(\\vec F)=-\\Delta E_{pe}=${exT(t.W)}${MJ}`, r: "le ressort a rendu cette énergie" },
          { tex: `\\Delta E_m=\\Delta E_c+\\Delta E_{pe}=0+\\Delta E_{pe}=${exT(-t.W)}${MJ}`, r: "la vitesse est nulle aux deux instants" },
          { t: "$E_m$ diminue : les frottements en ont dissipé une partie sous forme de chaleur." },
        ],
      };
    },
  },
];

export const EXERCICES = GABARITS.map((e) => ({ ...e, gen(h) { return insecable(e.gen(h)); } }));
