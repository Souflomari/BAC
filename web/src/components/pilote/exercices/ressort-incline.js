// @ts-nocheck
/**
 * Les 7 gabarits d'exercices de la leçon « Le ressort vertical ou incliné » (plan : docs/refonte/specs/ressort-incline.md §7).
 * Chaque réponse est calculée par le code ; un piège à moins de deux tolérances de la réponse, ou d'un autre piège, est
 * rejeté. Tolérance : 3 % pour un calcul depuis des valeurs imprimées, 12 % pour ce qui se lit sur une figure (elle porte un
 * quadrillage), 4 % pour ce qui se calcule depuis des points lus sur des nœuds : à 12 %, un carré oublié passerait pour juste.
 *
 * Le sens de l'axe et la place du ressort sont tirés au sort et dits dans l'énoncé : aucun signe ne s'apprend par cœur.
 */
import { frTex } from "./nombre.js";
import { epe, periode, rad } from "../ressort-incline-outils.js";

const TOL = { rel: 0.03 }, LU = { rel: 0.12 }, NOEUD = { rel: 0.04 };
const PI = Math.PI;
const osc = (...n) => n.flatMap((k) => [`pc-sm 1.4.4.${k}`, `pc-pc 1.4.4.${k}`]);
const ene = (...n) => n.flatMap((k) => [`pc-sm 1.4.5.${k}`, `pc-pc 1.4.5.${k}`]);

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
  const large = (x) => tol.abs ?? Math.abs(x) * tol.rel, seuil = large(rep), garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= 2 * seuil) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= 2 * large(q.v))) continue;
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
  for (const j of nv) g += ln(X(0) - 5, Y(j * dv), X(0) + 5, Y(j * dv), ENC, 2) + `<text x="${xg - 10}" y="${(Y(j * dv) + 6).toFixed(1)}" text-anchor="end" font-size="16" fill="${GRIS}" stroke="var(--color-surface-base)" stroke-width="5" paint-order="stroke">${net(j * dv)}</text>`;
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
const DL = "\\Delta\\ell_0", CM = u("cm"), SEC = u("s"), GK = u("N\\cdot kg^{-1}"), NEW = u("N");
const g = 10;
/** la part du poids le long de la pente : 90° est la verticale */
const SIN = (al) => (al === 90 ? "" : `\\sin ${al}^\\circ`);
const parSin = (al) => (al === 90 ? "" : `\\times\\sin ${al}^\\circ`);

/** le montage : `al` la pente (90 : vertical), `bas` le ressort est fixé en bas, `sens` 1 si l'axe descend, `nom` la lettre de l'axe (vide : pas d'axe) */
function montage({ al, bas, sens = 1, nom = "", alt }) {
  const a = rad(al), W = 400, H = al === 90 ? 250 : 230, d = [-Math.cos(a), Math.sin(a)], w = bas ? [-d[0], -d[1]] : d, n = [-Math.sin(a), -Math.cos(a)];
  const l = al === 90 ? 118 : 150, X0 = al === 90 ? 190 : bas ? 70 : 340, Y0 = al === 90 ? (bas ? 224 : 26) : bas ? 184 : (al > 35 ? 28 : 58);
  const at = (k, q = 0) => [X0 + w[0] * k + n[0] * q, Y0 + w[1] * k + n[1] * q], G = at(l + 20);
  let s = "", path = "";
  const N = 9, pas = (l - 20) / N, P = (k, q) => at(k, q).map((v) => v.toFixed(1)).join(" ");
  path = `M${P(0, 0)}L${P(10, 0)}`;
  for (let i = 0; i < N; i++) path += `L${P(10 + (i + 0.25) * pas, 11)}L${P(10 + (i + 0.75) * pas, -11)}`;
  path += `L${P(l - 10, 0)}L${P(l, 0)}`;
  s += `<path d="${path}" fill="none" stroke="${ENC}" stroke-width="2.2" stroke-linejoin="round"/>`;
  s += ln(...at(0, -20), ...at(0, 20), ENC, 4);
  s += `<path d="M${P(l, 17)}L${P(l + 40, 17)}L${P(l + 40, -17)}L${P(l, -17)}Z" fill="var(--color-surface-base)" stroke="${ENC}" stroke-width="2.6"/><circle cx="${G[0].toFixed(1)}" cy="${G[1].toFixed(1)}" r="3.5" fill="${ENC}"/>`;
  if (al !== 90) {
    const p0 = at(bas ? 0 : 260, -18), p1 = at(bas ? 270 : 0, -18);
    s += ln(...p0, ...p1, ENC, 2.4) + ln(...p0, p0[0] + 150, p0[1], GRIS, 1.8, ' stroke-dasharray="6 5"');
    const R = 62, e = [p0[0] - d[0] * R, p0[1] - d[1] * R]; s += `<path d="M${(p0[0] + R).toFixed(1)} ${p0[1].toFixed(1)}A${R} ${R} 0 0 0 ${e[0].toFixed(1)} ${e[1].toFixed(1)}" fill="none" stroke="${ENC}" stroke-width="1.8"/>`;
    s += txt(p0[0] + Math.cos(a / 2) * 80, p0[1] - Math.sin(a / 2) * 80 + 6, it("α"));
  }
  if (nom) {
    const c = (k) => (al === 90 ? [G[0] + 74, G[1] + k] : [G[0] + n[0] * 46 + d[0] * k, G[1] + n[1] * 46 + d[1] * k]), t = c(sens * 58);
    s += fl(...c(-sens * 44), ...t, ACC, 2.5) + ln(...G, ...c(0), GRIS, 1.5, ' stroke-dasharray="4 5"') + `<circle cx="${c(0)[0].toFixed(1)}" cy="${c(0)[1].toFixed(1)}" r="3.5" fill="${ENC}"/>`;
    s += al === 90 ? txt(c(0)[0] + 12, c(0)[1] + 6, "O", "start") + txt(t[0] + 12, t[1] + 4, it(nom), "start") : txt(c(0)[0] + n[0] * 14, c(0)[1] + n[1] * 14 + 4, "O") + txt(t[0] + n[0] * 16, t[1] + n[1] * 16 + 4, it(nom));
  }
  return svg(W, H, alt, s);
}
const dit = (al, bas) => (al === 90 ? (bas ? "Un ressort vertical est fixé au sol. On attache un solide sur son extrémité libre." : "Un ressort vertical est fixé au plafond. On accroche un solide à son extrémité libre.") : `Un solide, accroché à un ressort, peut glisser sans frottement sur une pente d’angle $\\alpha=${al}^\\circ$ avec l’horizontale. Le ressort est fixé en ${bas ? "bas" : "haut"} de la pente.`);
const altM = (al, bas) => (al === 90 ? `Un ressort vertical, fixé en ${bas ? "bas" : "haut"}, et un solide` : `Une pente, un solide et un ressort fixé en ${bas ? "bas" : "haut"} de la pente`);
const axeDit = (al, sens, nom) => `L’axe $${nom}$ est orienté vers le ${sens > 0 ? "bas" : "haut"}${al === 90 ? "" : " de la pente"}. Son origine O est la position d’équilibre de G.`;

const GABARITS = [
  /* 1 : l'allongement au repos, avec son signe */
  {
    id: "ri-equilibre",
    titre: "Le solide au repos",
    niveau: 1,
    capacites: osc(7),
    erreurs: ["sinus et cosinus échangés", "pente oubliée", "sens de la déformation", "signe de l’allongement", "grammes non convertis", "longueur et allongement confondus"],
    gen(h) {
      const t = tire(() => { const al = h.pick([90, 90, 30, 30, 20, 40]), bas = h.pick([true, false]), m = 50 * h.int(1, 10), K = 5 * h.int(2, 20), l0 = h.int(12, 30); const D = (m / 1000) * g * Math.sin(rad(al)) / K * 100 * (bas ? -1 : 1); return { al, bas, m, K, l0, D }; }, (s) => Math.abs(s.D) >= 1.5 && Math.abs(s.D) <= 0.55 * s.l0);
      const { al, bas, m, K, l0, D } = t, s = bas ? -1 : 1, sin = Math.sin(rad(al)), kg = m / 1000;
      const cos = al === 90 ? NaN : (D * Math.cos(rad(al))) / sin, tout = al === 90 ? NaN : D / sin;
      return {
        enonce: `<p>${dit(al, bas)}</p>${montage({ al, bas, alt: altM(al, bas) })}<p>Données : $m=${m}${u("g")}$, $K=${K}${NM}$, $g=${g}${GK}$. À vide, le ressort mesure $\\ell_0=${l0}${CM}$. L’allongement est la longueur du ressort moins $\\ell_0$. Le solide est au repos.</p>`,
        questions: [
          qcm(h, "Dans cet état, le ressort est…", bas ? "comprimé" : "étiré", [[bas ? "étiré" : "comprimé", bas ? "Le solide est au-dessus du ressort : il l’écrase." : "Le solide est au-dessous du point d’attache : il tire sur le ressort.", "sens de la déformation"], ["à vide", "Un ressort à vide n’exerce aucune force : le solide ne tiendrait pas.", "sens de la déformation"]], "l’état du ressort au repos"),
          nombre(`Calculer l’allongement $${DL}$, en centimètres, avec son signe.`, D, TOL, "cm", "Écris que la force du ressort compense la part du poids dirigée le long du ressort. Puis choisis le signe.", [
            [-D, "La valeur est bonne, pas le signe. Le ressort est-il plus long ou plus court qu’à vide ?", "signe de l’allongement"],
            [cos, "Tu as pris le cosinus. Le long de la pente, le poids tire avec $m g\\sin\\alpha$.", "sinus et cosinus échangés"],
            [tout, "Tu as pris le poids entier. Sur la pente, seule une partie tire.", "pente oubliée"],
            [1000 * D, "La masse doit être en kilogrammes.", "grammes non convertis"]], "l’allongement au repos"),
          nombre("Calculer la longueur du ressort, en centimètres.", l0 + D, TOL, "cm", "Pars de la longueur à vide, puis ajoute l’allongement avec son signe.", [
            [l0 - D, "Le signe de l’allongement est à revoir.", "signe de l’allongement"], [Math.abs(D), "C’est l’allongement. On demande la longueur entière du ressort.", "longueur et allongement confondus"]], "la longueur du ressort"),
        ],
        correction: [
          { t: `Le long ${al === 90 ? "de la verticale" : "de la pente"}, la force du ressort compense ${al === 90 ? "le poids" : "$m g\\sin\\alpha$"} : $K\\,|${DL}|=m g${al === 90 ? "" : "\\sin\\alpha"}$.` },
          { tex: `|${DL}|=\\dfrac{${exT(kg)}\\times${g}${parSin(al)}}{${K}}${eg(Math.abs(D) / 100)}${u("m")}` },
          { t: bas ? `Le ressort est sous le solide : il est comprimé, donc $${DL}$ est négatif.` : `Le solide pend au ressort : il est étiré, donc $${DL}$ est positif.` },
          { tex: `\\ell=\\ell_0+${DL}=${l0}${s > 0 ? "+" : "-"}${nb(Math.abs(D))}${eg(l0 + D)}${CM}` },
        ],
      };
    },
  },

  /* 2 : l'équation, ligne par ligne */
  {
    id: "ri-ed",
    titre: "L’équation, ligne par ligne",
    niveau: 2,
    capacites: osc(7, 10, 11),
    erreurs: ["écart pris pour l’allongement", "signe de l’écart", "signe d’une projection", "sinus et cosinus échangés", "pesanteur comptée deux fois", "racine oubliée", "fraction retournée", "2π oublié", "grammes non convertis"],
    gen(h) {
      const al = h.pick([90, 30, 30, 20]), bas = h.pick([true, false]), sens = h.pick([1, -1]), v = al === 90 ? "z" : "x", K = 5 * h.int(2, 20), m = 50 * h.int(2, 10), T = periode(m / 1000, K);
      const plus = bas ? sens < 0 : sens > 0, S = al === 90 ? "" : "\\sin\\alpha";
      const A = (p) => `$${DL}${p ? "+" : "-"}${v}$`, mg = (p) => `$${p ? "" : "-"}m g${S}$`, bon = `$-K ${v}$`;
      return {
        enonce: `<p>${dit(al, bas)}</p>${montage({ al, bas, sens, nom: v, alt: `${altM(al, bas)}, avec un axe orienté vers le ${sens > 0 ? "bas" : "haut"}` })}<p>${axeDit(al, sens, v)} Au repos, l’allongement du ressort est $${DL}$, avec son signe. On écarte le solide, puis on le lâche. Les frottements sont négligeables.</p><p>Données : $m=${m}${u("g")}$ et $K=${K}${NM}$.</p>`,
        questions: [
          qcm(h, `Quand G est en $${v}$, l’allongement du ressort est…`, A(plus), [[A(!plus), `Place le solide en un point où $${v}$ est positif. Le ressort est-il plus long ou plus court qu’au repos ?`, "signe de l’écart"], [`$${plus ? "" : "-"}${v}$`, `En O, $${v}=0$, et pourtant le ressort est déjà déformé.`, "écart pris pour l’allongement"]], "l’allongement en un point"),
          qcm(h, `Sur l’axe $${v}$, le poids a pour projection…`, mg(sens > 0), [[mg(sens < 0), `Le poids tire vers le bas. L’axe est orienté vers le ${sens > 0 ? "bas" : "haut"}.`, "signe d’une projection"], al === 90 ? ["$0$", "Le poids est vertical, comme l’axe : il se projette en entier.", "signe d’une projection"] : [`$${sens > 0 ? "" : "-"}m g\\cos\\alpha$`, "Le cosinus donne la part qui appuie sur la pente.", "sinus et cosinus échangés"]], "la projection du poids"),
          qcm(h, "Après simplification avec la relation d’équilibre, la somme des forces sur l’axe vaut…", bon, [[`$K ${v}$`, "Avec ce signe, le solide s’éloignerait de O de plus en plus vite.", "signe d’une projection"], [`$-K ${v}${sens > 0 ? "+" : "-"}m g${S}$`, `Le poids a déjà compensé $K${DL}$ : il n’en reste rien.`, "pesanteur comptée deux fois"]], "la somme des forces"),
          nombre("Calculer la période propre $T_0$ des oscillations, en secondes.", T, TOL, "s", "L’équation est la même qu’à plat. Quelle période lui correspond ?", [
            [2 * PI * Math.sqrt(K / (m / 1000)), "Tu as retourné la fraction : c’est $\\dfrac mK$.", "fraction retournée"], [(2 * PI * m) / 1000 / K, "Tu as oublié la racine carrée.", "racine oubliée"], [T / (2 * PI), "Il manque $2\\pi$.", "2π oublié"], [periode(m, K), "La masse doit être en kilogrammes.", "grammes non convertis"]], "la période propre"),
        ],
        correction: [
          { t: `Quand $${v}$ augmente, le solide va vers le ${sens > 0 ? "bas" : "haut"}. Le ressort, fixé en ${bas ? "bas" : "haut"}, devient plus ${plus ? "long" : "court"} : l’allongement est ${A(plus)}.` },
          { t: `Le poids tire vers le bas : sa projection est ${mg(sens > 0)}. La force du ressort se projette en $${plus ? "-" : ""}K\\,(${DL}${plus ? "+" : "-"}${v})$.` },
          { tex: `m\\ddot ${v}=${sens > 0 ? "" : "-"}m g${S}${plus ? "-" : "+"}K\\,(${DL}${plus ? "+" : "-"}${v})`, r: "la deuxième loi de Newton" },
          { t: `Au repos, $${sens > 0 ? "" : "-"}m g${S}${plus ? "-" : "+"}K${DL}=0$. Il reste $m\\ddot ${v}=-K${v}$, donc $\\ddot ${v}+\\dfrac Km${v}=0$.` },
          { tex: `T_0=2\\pi\\sqrt{\\dfrac mK}=2\\pi\\sqrt{\\dfrac{${exT(m / 1000)}}{${K}}}${eg(T)}${SEC}` },
        ],
      };
    },
  },

  /* 3 : la force du ressort en un point (forme SM 2013 R) */
  {
    id: "ri-tension",
    titre: "La force du ressort en un point",
    niveau: 1,
    capacites: osc(5, 7),
    erreurs: ["force toujours égale au poids", "sens de la variation inversé", "écart pris pour l’allongement", "somme prise pour la force du ressort", "signe de l’écart", "signe d’une projection"],
    gen(h) {
      const t = tire(() => { const m = 50 * h.int(2, 10), K = 5 * h.int(2, 12), z = h.pick([-1, 1]) * h.int(1, 5), sens = h.pick([1, -1]); return { m, K, z, sens, D: m / K }; }, (s) => s.D >= 1.4 * Math.abs(s.z) && s.D <= 25 && Math.abs(s.D / Math.abs(s.z) - 2) > 0.2);
      const { m, K, z, sens, D } = t, P = (m / 1000) * g, e = z * sens, F = (K * (D + e)) / 100, S = (-K * z) / 100, bas = e > 0;
      return {
        enonce: `<p>${dit(90, false)} Il oscille sans frottement.</p>${montage({ al: 90, bas: false, sens, nom: "z", alt: `Un ressort vertical fixé en haut, un solide, et un axe orienté vers le ${sens > 0 ? "bas" : "haut"}` })}<p>${axeDit(90, sens, "z")} Données : $m=${m}${u("g")}$, $K=${K}${NM}$, $g=${g}${GK}$.</p><p>La figure montre le solide au repos. À un instant du mouvement, G est en $z=${z}${CM}$.</p>`,
        questions: [
          qcm(h, "À cet instant, la force du ressort est…", bas ? "plus grande que le poids" : "plus petite que le poids", [[bas ? "plus petite que le poids" : "plus grande que le poids", `Le solide est ${bas ? "au-dessous" : "au-dessus"} de O. Le ressort est-il plus ou moins allongé qu’au repos ?`, "sens de la variation inversé"], ["égale au poids", "Elle est égale au poids en O seulement.", "force toujours égale au poids"]], "la force du ressort comparée au poids"),
          nombre("Calculer la valeur de la force du ressort, en newtons.", F, TOL, "N", "Calcule d’abord l’allongement au repos. Ajoute ou retire l’écart. Puis multiplie par $K$, en mètres.", [
            [(K * Math.abs(z)) / 100, "Tu as pris l’écart pour l’allongement. Au repos, le ressort est déjà allongé.", "écart pris pour l’allongement"], [P, "C’est sa valeur au repos. Ici, l’allongement a changé.", "force toujours égale au poids"], [(K * (D - e)) / 100, `Avec cet axe, $z=${netT(z)}${CM}$ est ${bas ? "au-dessous" : "au-dessus"} de O.`, "signe de l’écart"]], "la valeur de la force du ressort"),
          nombre("Calculer la somme des forces sur l’axe $z$, en newtons, avec son signe.", S, TOL, "N", "Combien vaut le poids ? Combien vaut la force du ressort ? Projette les deux sur l’axe.", [
            [-S, "La valeur est bonne, pas le signe. La somme ramène toujours vers O.", "signe d’une projection"], [F, "C’est la force du ressort. Il faut compter aussi le poids.", "somme prise pour la force du ressort"], [-F, "C’est la force du ressort. Il faut compter aussi le poids.", "somme prise pour la force du ressort"]], "la somme des forces"),
        ],
        correction: [
          { tex: `${DL}=\\dfrac{m g}{K}=\\dfrac{${netT(P)}}{${K}}${eg(D / 100)}${u("m")}` },
          { t: `G est ${bas ? "au-dessous" : "au-dessus"} de O : le ressort est ${bas ? "plus" : "moins"} allongé qu’au repos, de ${Math.abs(z)} cm. Il tire ${bas ? "plus" : "moins"} fort que le poids.` },
          { tex: `F=m g${bas ? "+" : "-"}K\\,|z|=${netT(P)}${bas ? "+" : "-"}${netT((K * Math.abs(z)) / 100)}=${netT(F)}${NEW}` },
          { tex: `-K z=-${K}\\times ${z < 0 ? `(${netT(z / 100)})` : netT(z / 100)}=${netT(S)}${NEW}`, r: "la somme des deux forces sur l’axe" },
        ],
      };
    },
  },

  /* 4 : lire z(t) (forme SM 2016 R) */
  {
    id: "ri-courbe",
    titre: "Lire une courbe",
    niveau: 3,
    capacites: osc(6, 8, 9, 11),
    erreurs: ["amplitude crête à crête", "demi-période prise pour la période", "signe de la phase", "carré oublié", "4π² oublié", "fraction retournée", "2π oublié", "pesanteur dans la période", "grammes non convertis", "cosinus mal lu", "centimètres non convertis"],
    gen(h) {
      const X = h.int(2, 5), n = h.pick([6, 12]), T = h.pick(n === 6 ? [0.6, 0.9, 1.2] : [0.6, 1.2]), du = T / n;
      const m = tire(() => 50 * h.int(2, 10), (x) => { const K = (4 * PI * PI * x) / 1000 / T ** 2; return K >= 3 && K <= 90; }), K = (4 * PI * PI * m) / 1000 / T ** 2;
      const F = [["0", 0], ["\\pi", PI], ["\\dfrac{\\pi}{2}", PI / 2], ["-\\dfrac{\\pi}{2}", -PI / 2], ["\\dfrac{\\pi}{3}", PI / 3], ["-\\dfrac{\\pi}{3}", -PI / 3]], k = h.int(0, 5), [ft, phi] = F[k];
      const fn = (t) => X * Math.cos((2 * PI * t) / T + phi), al = h.pick([90, 30]), v = al === 90 ? "z" : "x", A = al === 90 ? "Z_m" : "X_m", V = ((2 * PI) / T) * X / 100;
      const autres = [[1, 2], [0, 3], [3, 0], [2, 1], [5, 1], [4, 1]][k], fin = n === 6 ? 2 * T : 1.25 * T, i1 = Math.round(fin / du);
      const plat = h.pick([true, false]);
      return {
        enonce: `<p>${dit(al, false)} Les frottements sont négligeables. ${axeDit(al, 1, v)}</p><p>La figure donne $${v}(t)$. On cherche $${v}(t)=${A}\\cos\\left(\\dfrac{2\\pi}{T_0}t+\\varphi\\right)$. La masse du solide est $m=${m}${u("g")}$.</p>${figure({ i1, du, j0: -X - 1, j1: X + 1, dv: 1, nu: n === 6 ? [2, 4, 6, 8, 10, 12] : [4, 8, 12], nv: X > 3 ? [-4, -2, 2, 4] : [-2, -1, 1, 2], nomU: `${it("t")} (s)`, nomV: `${it(v)} (cm)`, courbes: [{ fn, a: 0, b: fin }], alt: `Une sinusoïde : la position ${v}, en centimètres, en fonction du temps, en secondes` })}`,
        questions: [
          nombre(`Lire l’amplitude $${A}$, en centimètres.`, X, LU, "cm", "Compte depuis zéro jusqu’à une crête.", [[2 * X, "Tu as compté de creux à crête. L’amplitude se compte depuis zéro.", "amplitude crête à crête"]], "l’amplitude lue sur la courbe"),
          nombre("Lire la période propre $T_0$, en secondes.", T, { rel: 0.06 }, "s", "Mesure la durée entre deux passages par zéro, dans le même sens.", [[T / 2, "C’est la durée d’une crête au creux suivant : la moitié d’une oscillation.", "demi-période prise pour la période"]], "la période lue sur la courbe"),
          qcm(h, "La phase à l’origine $\\varphi$ vaut…", `$${ft}$`, autres.map((j) => (Math.abs(Math.cos(F[j][1]) - Math.cos(phi)) > 1e-6 ? [`$${F[j][0]}$`, "Regarde la figure à $t=0$ : la valeur de départ, divisée par l’amplitude, donne $\\cos\\varphi$.", "cosinus mal lu"] : [`$${F[j][0]}$`, "La valeur de départ est bonne. Regarde si la courbe monte ou descend juste après $t=0$.", "signe de la phase"])), "la phase à l’origine"),
          nombre("Calculer la raideur $K$, en newtons par mètre.", K, NOEUD, "N·m⁻¹", "Élève $T_0=2\\pi\\sqrt{\\dfrac mK}$ au carré, puis isole $K$.", [
            [(4 * PI * PI * m) / 1000 / T, "Tu as oublié d’élever $T_0$ au carré.", "carré oublié"], [m / 1000 / T ** 2, "Il manque $4\\pi^2$.", "4π² oublié"], [T ** 2 / ((4 * PI * PI * m) / 1000), "Tu as retourné la fraction.", "fraction retournée"], [1000 * K, "La masse doit être en kilogrammes.", "grammes non convertis"]], "la raideur tirée de la période"),
          plat ? qcm(h, "On monte le même ressort et le même solide à plat, sans frottement. La période est…", "la même", [["plus grande", `La période vaut $2\\pi\\sqrt{\\dfrac mK}$ : ni la pente ni la pesanteur n’y entrent.`, "pesanteur dans la période"], ["plus petite", `La période vaut $2\\pi\\sqrt{\\dfrac mK}$ : ni la pente ni la pesanteur n’y entrent.`, "pesanteur dans la période"]], "la période d’un autre montage")
            : nombre("Calculer la vitesse maximale du solide, en mètres par seconde.", V, LU, "m·s⁻¹", "Dérive la position : quel facteur sort devant le sinus ?", [[V / (2 * PI), "Il manque $2\\pi$.", "2π oublié"], [((X / 100) * T) / (2 * PI), "Il faut multiplier par $\\dfrac{2\\pi}{T_0}$, pas diviser.", "fraction retournée"], [100 * V, "L’amplitude doit être en mètres.", "centimètres non convertis"]], "la vitesse maximale"),
        ],
        correction: [
          { t: `Sur la figure : $${A}=${X}${CM}$ et $T_0=${netT(T)}${SEC}$.` },
          { t: `À $t=0$, $${v}=${netT(+fn(0).toFixed(3)) === "-0" ? "0" : netT(+fn(0).toFixed(3))}${CM}$, donc $\\cos\\varphi=${{ 0: "1", 1: "-1", 2: "0", 3: "0", 4: "0{,}5", 5: "0{,}5" }[k]}$. ${k < 2 ? "Le solide part d’une extrémité." : `Juste après, $${v}$ ${phi > 0 ? "diminue" : "augmente"} : $\\sin\\varphi$ est ${phi > 0 ? "positif" : "négatif"}.`} Donc $\\varphi=${ft}$.` },
          { tex: `K=\\dfrac{4\\pi^2 m}{T_0^2}=\\dfrac{4\\pi^2\\times${exT(m / 1000)}}{${netT(T)}^2}${eg(K)}${NM}` },
          plat ? { t: "Ni la pente ni la pesanteur n’entrent dans $T_0$ : la période est la même à plat." } : { tex: `v_{max}=\\dfrac{2\\pi}{T_0}${A}${eg(V)}${MS}` },
        ],
      };
    },
  },

  /* 5 : l'énergie, lue sur E_p(z), ou perdue par frottement (formes SM 2017 R, 2014 R, 2016 R) */
  {
    id: "ri-energie",
    titre: "Les énergies du montage vertical",
    niveau: 3,
    capacites: ene(2, 4, 5, 6),
    erreurs: ["fond de la cuvette non retiré", "½ oublié", "carré oublié", "fond et bord confondus", "référence mal lue", "terme de l’équilibre oublié", "carré de la différence", "signe de la variation", "énergie finale mal comprise"],
    gen(h) {
      const bas = h.pick([true, false]), ou = bas ? "au sol, sous le solide" : "au plafond, au-dessus du solide";
      const debut = `<p>Un solide oscille à la verticale. Le ressort est fixé ${ou}. L’axe $z$ est orienté vers le bas, son origine O est l’équilibre. $E_{pe}$ est nulle quand le ressort est à vide, $E_{pp}$ est nulle en O. Le solide est attaché au ressort.</p>`;
      if (h.pick([true, true, false])) {
        const [D, Z, dbl] = h.pick([[2, 3, 1], [3, 2, 1], [4, 2, 2], [2, 4, 2]]), c = h.pick([1, 2, 3, 4, 5]), K = 20 * c, dv = c * dbl, B = c * D * D, top = B + c * Z * Z, m = K * D /* en g : au repos K·Δℓ₀ = m·g, la masse n’est pas libre */, v = Math.sqrt((2 * c * Z * Z) / m);
        const j1 = top / dv + 1, saut = j1 > 11 ? 4 : 2, nv = []; for (let j = saut; j <= j1; j += saut) nv.push(j);
        return {
          enonce: `${debut}<p>La figure donne l’énergie potentielle totale $E_p=E_{pe}+E_{pp}$. Le solide va d’un bord de la courbe à l’autre, sans frottement. Sa masse est $m=${m}${u("g")}$.</p>${figure({ i0: -Z, i1: Z, du: 1, j1, dv, nu: Array.from({ length: 2 * Z + 1 }, (_, i) => i - Z), nv, nomU: `${it("z")} (cm)`, nomV: `${it("E")}<tspan dy="5" font-size="13">p</tspan><tspan dy="-5">&#8203;</tspan> (mJ)`, courbes: [{ fn: (z) => B + c * z * z, a: -Z, b: Z }], points: [[0, B], [Z, top]], alt: "Une parabole : l’énergie potentielle totale, en millijoules, en fonction de z, en centimètres" })}`,
          questions: [
            nombre("Calculer la raideur $K$, en newtons par mètre.", K, { rel: 0.06 }, "N·m⁻¹", "De combien la courbe monte-t-elle entre le fond et le bord ? Cette montée vaut $\\dfrac12Kz^2$.", [
              [(2 * top * 10) / Z ** 2, "Tu as pris la hauteur du bord en entier. Retire celle du fond.", "fond de la cuvette non retiré"], [K / 2, "Tu as oublié le facteur $2$ en isolant $K$.", "½ oublié"], [(2 * B * 10) / Z ** 2, "Tu as pris la hauteur du fond. Ce qui dépend de $z$, c’est ce qui dépasse du fond.", "fond et bord confondus"], [(K * Z) / 100, "$z$ doit être au carré.", "carré oublié"]], "la raideur lue sur une cuvette"),
            nombre(`Calculer la valeur absolue $|${DL}|$ de l’allongement au repos, en centimètres.`, D, NOEUD, "cm", "Que vaut l’énergie potentielle quand $z=0$ ? Quel terme reste-t-il ?", [
              [Math.sqrt(top / c), "Tu as pris la hauteur du bord. En O, on lit le fond.", "fond et bord confondus"], [D / Math.SQRT2, "Tu as oublié le facteur $2$.", "½ oublié"], [D * D, "Il manque la racine carrée.", "carré oublié"], [(D * D) / 100, "Il manque la racine carrée.", "carré oublié"]], "l’allongement lu au fond de la cuvette"),
            nombre("Calculer la vitesse du solide au passage en O, en mètres par seconde.", v, NOEUD, "m·s⁻¹", "Au bord, le solide est arrêté : que vaut $E_m$ ? En O, que reste-t-il pour $E_c$ ?", [
              [Math.sqrt((2 * top) / m), "En O, il reste de l’énergie potentielle : le fond de la courbe n’est pas à zéro.", "fond de la cuvette non retiré"], [v / Math.SQRT2, "Tu as oublié le facteur $\\dfrac12$ de $E_c$.", "½ oublié"]], "la vitesse au passage en O"),
            qcm(h, "On choisit maintenant $E_{pe}$ nulle à l’équilibre. La courbe…", "descend, sans changer de forme", [["se décale de côté, sans changer de forme", "Le minimum reste à l’équilibre, en O.", "référence mal lue"], ["devient plus large, sans descendre", "La largeur dépend de $K$, pas du choix de la référence.", "référence mal lue"]], "l’effet de l’état de référence"),
          ],
          correction: [
            { t: `Sur la figure : ${mjT(B)} au fond, ${mjT(top)} au bord. La formule est $E_p=\\dfrac12K\\left(z^2+${DL}^2\\right)$.` },
            { tex: `K=\\dfrac{2\\times(${netT(top)}-${netT(B)})\\times10^{-3}}{${cmT(Z)}^2}=${K}${NM}` },
            { tex: `|${DL}|=\\sqrt{\\dfrac{2\\times${exT(B / 1000)}}{${K}}}=${cmT(D)}${u("m")}=${D}${CM}` },
            { tex: `v=\\sqrt{\\dfrac{2\\,(E_m-E_p)}{m}}=\\sqrt{\\dfrac{2\\times${exT((top - B) / 1000)}}{${exT(m / 1000)}}}${eg(v)}${MS}` },
            { t: `Avec l’autre choix, on retire la constante $\\dfrac12K${DL}^2$ partout : la courbe descend, et son fond arrive à zéro.` },
          ],
        };
      }
      const t = tire(() => ({ K: 10 * h.int(2, 8), D: h.int(2, 8), a: h.int(3, 8), b: h.int(1, 6) }), (s) => s.b < s.a && s.a / s.b < 3.2 && epe(s.K, s.a) - epe(s.K, s.b) >= 5 && Math.abs(s.D - s.a) >= 1 && Math.abs(s.D - s.b) >= 1 && (bas || s.D >= s.a));
      const { K, D, a, b } = t, E1 = epe(K, a) + epe(K, D), dE = epe(K, b) - epe(K, a), f = epe(K, D);
      return {
        enonce: `${debut}<p>Un frottement freine le solide. On donne $K=${K}${NM}$ et $|${DL}|=${D}${CM}$.</p><p>Au départ, le solide est lâché sans vitesse en $z_1=${a}${CM}$. Une oscillation plus tard, il s’arrête un instant en $z_2=${b}${CM}$.</p>`,
        questions: [
          nombre("Calculer l’énergie mécanique au départ, en millijoules.", E1, TOL, "mJ", "La vitesse est nulle. L’énergie potentielle totale contient deux carrés.", [
            [epe(K, a), `Tu as oublié la constante $\\dfrac12K${DL}^2$ : $E_{pe}$ est nulle à vide, pas à l’équilibre.`, "terme de l’équilibre oublié"], [2 * E1, "Tu as oublié le facteur $\\dfrac12$.", "½ oublié"]], "l’énergie mécanique au départ"),
          nombre("Calculer la variation $\\Delta E_m$ de l’énergie mécanique pendant cette oscillation, en millijoules.", dE, TOL, "mJ", "Écris $E_m$ aux deux instants où le solide est arrêté, puis soustrais.", [
            [-dE, "Une variation est l’arrivée moins le départ. Le frottement enlève de l’énergie.", "signe de la variation"], [2 * dE, "Tu as oublié le facteur $\\dfrac12$.", "½ oublié"], [-epe(K, a - b), "Tu as élevé au carré la différence. Il faut la différence des carrés.", "carré de la différence"], [epe(K, a - b), "Tu as élevé au carré la différence. Il faut la différence des carrés.", "carré de la différence"]], "l’énergie perdue par frottement"),
          qcm(h, "Quand le solide est arrêté pour de bon, son énergie mécanique est…", "celle du ressort à l’équilibre", [["nulle", "Il est à l’équilibre, et le ressort y est encore déformé.", "énergie finale mal comprise"], ["la même qu’au moment du lâcher", "Le frottement en a enlevé à chaque trajet.", "énergie finale mal comprise"]], "l’énergie mécanique à la fin"),
        ],
        correction: [
          { tex: `E_m=\\dfrac12K\\left(z^2+${DL}^2\\right)`, r: "quand le solide est arrêté" },
          { tex: `E_{m,1}=0{,}5\\times${K}\\times\\left(${cmT(a)}^2+${cmT(D)}^2\\right)=${exT(E1 / 1000)}${u("J")}=${exT(E1)}${MJ}` },
          { tex: `\\Delta E_m=\\dfrac12K\\left(${cmT(b)}^2-${cmT(a)}^2\\right)=${exT(dE)}${MJ}`, r: "la constante disparaît dans la soustraction" },
          { t: `À la fin, le solide est en O : $z=0$. Il reste $\\dfrac12K${DL}^2=${exT(f)}${MJ}$.` },
        ],
      };
    },
  },

  /* 6 : le saut à l'élastique (forme SM 2025 N, valeurs neuves) */
  {
    id: "ri-saut",
    titre: "Un saut à l’élastique",
    niveau: 3,
    capacites: ene(4, 5),
    erreurs: ["pesanteur oubliée", "vitesse de départ oubliée", "racine oubliée", "taille oubliée", "longueur à vide oubliée", "allongement oublié", "conclusion inversée", "équilibre pris pour le point le plus bas"],
    gen(h) {
      const G = 9.8;
      const t = tire(() => { const m = h.int(50, 90), l0 = 5 * h.int(4, 12), L = h.pick([1.6, 1.65, 1.7, 1.75, 1.8]), K = 5 * h.int(8, 30), v0 = Math.round(Math.sqrt(2 * G * l0) * h.pick([0.9, 0.94, 0.98])), p = (m * G) / K, d = p + Math.sqrt(p * p + (m * v0 * v0) / K), hh = Math.round((l0 + L + d) * h.pick([0.86, 0.9, 1.1, 1.16])); return { m, l0, L, K, v0, p, d, hh, tot: l0 + L + d, dM: hh - l0 - L }; }, (s) => s.dM >= 12 && s.d <= 50 && s.d >= 12 && (s.K * s.d) / s.m - G <= 3 * G);
      const { m, l0, L, K, v0, p, d, hh, tot, dM } = t, KM = (m * (v0 * v0 + 2 * G * dM)) / dM ** 2, touche = tot > hh, k2 = (q) => (m * (v0 * v0 + 2 * G * q)) / q ** 2;
      return {
        enonce: `<p>Une personne de masse $m=${m}${u("kg")}$ et de taille $L=${netT(L)}${u("m")}$ saute d’un pont, attachée par les pieds à une corde élastique. Le pont est à $h=${hh}${u("m")}$ du sol. La corde agit comme un ressort de longueur à vide $\\ell_0=${l0}${u("m")}$ et de raideur $K=${K}${NM}$.</p><p>Quand la corde commence à se tendre, la personne descend à $v_0=${v0}${MS}$. Ensuite, les frottements sont négligeables. On prend $g=9{,}8${GK}$.</p>`,
        questions: [
          nombre("Calculer l’allongement maximal $d$ que la corde prendrait s’il n’y avait pas le sol, en mètres.", d, TOL, "m", "Prends les deux énergies potentielles nulles quand la corde commence à se tendre. Écris $E_m$ à ce moment, puis au point le plus bas : tu obtiens une équation du second degré.", [
            [Math.sqrt((m * v0 * v0) / K), "Tu as oublié la pesanteur : la personne descend encore de $d$.", "pesanteur oubliée"], [2 * p, "Tu as oublié la vitesse de départ.", "vitesse de départ oubliée"], [p, "C’est l’allongement à l’équilibre. La personne descend plus bas.", "équilibre pris pour le point le plus bas"], [p + p * p + (m * v0 * v0) / K, "Tu as oublié la racine carrée.", "racine oubliée"]], "l’allongement maximal"),
          nombre("À quelle distance sous le pont se trouve alors le sommet du crâne, en mètres ?", tot, { abs: 0.7 }, "m", "La personne a la tête en bas. Ajoute trois longueurs.", [
            [d + L, "Tu as oublié la longueur à vide de la corde.", "longueur à vide oubliée"], [l0 + L, "Tu as oublié l’allongement de la corde.", "allongement oublié"], [l0 + d, "Tu as oublié la taille de la personne : on cherche le sommet du crâne.", "taille oubliée"]], "la distance parcourue sous le pont"),
          qcm(h, "Avec cette corde, la personne…", touche ? "touche le sol" : "s’arrête au-dessus du sol", [[touche ? "s’arrête au-dessus du sol" : "touche le sol", "Compare la distance sous le pont avec la hauteur $h$.", "conclusion inversée"], ["s’arrête juste au ras du sol", "Compare la distance sous le pont avec la hauteur $h$ : elles ne sont pas égales.", "conclusion inversée"]], "la sécurité du saut"),
          nombre("Calculer la raideur minimale pour un saut sûr, en newtons par mètre.", KM, { rel: 0.015 }, "N·m⁻¹", "Quel est le plus grand allongement permis ? Mets-le dans ton équation, puis isole $K$.", [
            [(m * v0 * v0) / dM ** 2, "Tu as oublié la pesanteur.", "pesanteur oubliée"], [(2 * m * G) / dM, "Tu as oublié la vitesse de départ.", "vitesse de départ oubliée"], [k2(hh - l0), "Tu as oublié la taille de la personne : la tête passe en premier.", "taille oubliée"], [k2(hh - L), "Tu as oublié la longueur à vide de la corde.", "longueur à vide oubliée"]], "la raideur minimale"),
        ],
        correction: [
          { tex: `\\dfrac12 m v_0^2=\\dfrac12K d^2-m g d`, r: "$E_m$ quand la corde se tend, puis au point le plus bas" },
          { tex: "K d^2-2m g\\,d-m v_0^2=0", r: "deux solutions, de signes contraires : on garde la positive" },
          { tex: `\\begin{aligned}d&=\\dfrac{m g}{K}+\\sqrt{\\left(\\dfrac{m g}{K}\\right)^2+\\dfrac{m v_0^2}{K}}\\\\&${eg(d)}${u("m")}\\end{aligned}` },
          { tex: `\\ell_0+d+L=${l0}+${nb(d)}+${netT(L)}${eg(tot)}${u("m")}`, r: `${touche ? "plus" : "moins"} que $h=${hh}${u("m")}$ : la personne ${touche ? "touche le sol" : "s’arrête au-dessus du sol"}` },
          { tex: `d_{max}=h-\\ell_0-L=${netT(+dM.toFixed(2))}${u("m")}` },
          { tex: `\\begin{aligned}K_{min}&=\\dfrac{m\\left(v_0^2+2 g\\,d_{max}\\right)}{d_{max}^2}\\\\&${eg(KM)}${NM}\\end{aligned}` },
        ],
      };
    },
  },

  /* 7 : des mesures, une droite */
  {
    id: "ri-mesures",
    titre: "Des masses et un ressort",
    niveau: 2,
    capacites: osc(7, 11),
    erreurs: ["fraction retournée", "sinus oublié", "centimètres non convertis", "racine oubliée", "2π oublié", "grammes non convertis", "pente et période confondues", "effet de g inversé"],
    gen(h) {
      const al = h.pick([90, 90, 30]), sin = al === 90 ? 1 : 0.5, a = h.pick(al === 90 ? [1, 1.25, 2, 2.5, 4] : [0.5, 1, 1.25, 2]), K = (0.05 * g * sin * 100) / a, M = 10 * h.int(12, 60), T = periode(M / 1000, K), lune = h.pick([true, false]);
      const ms = [50, 100, 150, 200, 250], S = al === 90 ? "" : "\\sin\\alpha";
      const pente = `$\\dfrac{g${S}}{K}$`;
      return {
        enonce: `<p>${dit(al, false)} On change le solide, et on mesure à chaque fois l’allongement $${DL}$ du ressort au repos. On prend $g=${g}${GK}$.</p>${tableau([["<i>m</i> (g)", ...ms], ["Δ<i>ℓ</i><sub>0</sub> (cm)", ...ms.map((x) => net((a * x) / 50))]])}<p>On trace $${DL}$ en fonction de $m$ : les points sont sur une droite qui passe par l’origine.</p>`,
        questions: [
          qcm(h, "Le coefficient directeur de cette droite vaut…", pente, [[`$\\dfrac{K}{g${S}}$`, `C’est l’inverse. Isole $${DL}$ dans la relation d’équilibre, puis lis ce qui multiplie $m$.`, "fraction retournée"], ["$2\\pi\\sqrt{\\dfrac1K}$", "Ici, rien n’oscille. Écris la relation d’équilibre.", "pente et période confondues"]], "la pente de la droite"),
          nombre("Calculer la raideur $K$, en newtons par mètre.", K, TOL, "N·m⁻¹", "Choisis une colonne du tableau. Écris l’équilibre avec des kilogrammes et des mètres.", [
            [K / 100, "L’allongement doit être en mètres.", "centimètres non convertis"], [1000 * K, "La masse doit être en kilogrammes.", "grammes non convertis"], [al === 90 ? NaN : 2 * K, "Tu as oublié $\\sin\\alpha$ : sur la pente, seule une partie du poids tire.", "sinus oublié"], [1 / K, "Tu as retourné la fraction.", "fraction retournée"]], "la raideur tirée des mesures"),
          nombre(`On accroche un solide de $${M}${u("g")}$ et on le fait osciller sans frottement. Calculer la période propre $T_0$, en secondes.`, T, TOL, "s", "Reprends la raideur trouvée. Quelle formule donne la période ?", [
            [(2 * PI * M) / 1000 / K, "Tu as oublié la racine carrée.", "racine oubliée"], [T / (2 * PI), "Il manque $2\\pi$.", "2π oublié"], [2 * PI * Math.sqrt((1000 * K) / M), "Tu as retourné la fraction : c’est $\\dfrac mK$.", "fraction retournée"], [periode(M, K), "La masse doit être en kilogrammes.", "grammes non convertis"]], "la période propre"),
          lune
            ? qcm(h, "On refait les mesures sur la Lune, où $g$ est plus petite. La droite est…", "moins pentue", [["plus pentue", "Chaque solide y pèse moins : le ressort s’allonge moins.", "effet de g inversé"], ["la même", "L’allongement au repos dépend du poids, donc de $g$.", "effet de g inversé"]], "l’effet de g sur les mesures")
            : qcm(h, "On prend un ressort plus raide. La droite est…", "moins pentue", [["plus pentue", "Un ressort plus raide s’allonge moins pour la même masse.", "fraction retournée"], ["la même", "L’allongement au repos dépend de la raideur.", "fraction retournée"]], "l’effet de la raideur sur les mesures"),
        ],
        correction: [
          { tex: `K${DL}=m g${S}\\ \\Rightarrow\\ ${DL}=\\dfrac{g${S}}{K}\\,m`, r: "le coefficient directeur est ce qui multiplie $m$" },
          { tex: `K=\\dfrac{${exT(0.1)}\\times${g}${parSin(al)}}{${exT((2 * a) / 100)}}=${netT(K)}${NM}`, r: "avec la colonne 100 g" },
          { tex: `T_0=2\\pi\\sqrt{\\dfrac{${exT(M / 1000)}}{${netT(K)}}}${eg(T)}${SEC}` },
          { t: lune ? "Si $g$ diminue, le coefficient directeur diminue : la droite est moins pentue. La période, elle, ne changerait pas." : "$K$ est au dénominateur : un ressort plus raide donne une droite moins pentue." },
        ],
      };
    },
  },
];

export const EXERCICES = GABARITS.map((e) => ({ ...e, gen: (h) => insecable(e.gen(h)) }));
