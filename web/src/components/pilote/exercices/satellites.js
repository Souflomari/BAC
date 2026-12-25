// @ts-nocheck
/**
 * Les 8 gabarits d'exercices de la leçon « Satellites et planètes » (plan : docs/refonte/specs/satellites.md §7).
 * Chaque réponse est calculée par le code ; si une erreur classique tombe dans la tolérance de la réponse, le tirage entier
 * est refait (`trop`) : elle ne peut pas être notée juste. Tolérance : 2 % pour un calcul, 12 % pour ce qui se lit sur une
 * figure, 15 % pour ce qui se calcule depuis cette lecture. Une période donnée est calculée, puis arrondie à trois chiffres :
 * les réponses partent de la valeur arrondie, celle que l'élève a sous les yeux.
 *
 * Capacités : 1.4.2.9 partout, puis 1.4.2.15 à 21 en PC et 1.4.2.17 à 23 en SM (deux de plus). Rien en SVT.
 */
import { frTex } from "./nombre.js";
import { GU, orbite, masse } from "../satellites-outils.js";

const TOL = { rel: 0.02 }, LU = { rel: 0.12 }, CL = { rel: 0.15 };
const PI = Math.PI;
/** les numéros du cadre PC ; en SM, les mêmes capacités sont deux numéros plus loin, sauf la 9 */
const capa = (...n) => n.flatMap((k) => [`pc-sm 1.4.2.${k === 9 ? 9 : k + 2}`, `pc-pc 1.4.2.${k}`]);

const u = (s) => `\\ \\mathrm{${s}}`;
const MS = u("m\\cdot s^{-1}"), MS2 = u("m\\cdot s^{-2}"), KG = u("kg"), KM = u("km"), M = u("m"), SEC = u("s"), HR = u("h"), MIN = u("min"), JR = u("jours"), N = u("N"), PEN = u("s^2\\cdot m^{-3}");
const uMS = "m·s⁻¹", uMS2 = "m·s⁻²";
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
/** une valeur en écriture scientifique, sans signe devant : c chiffres significatifs, 1 × 10ⁿ s'écrit 1,00 × 10ⁿ */
const sc = (x, c = 3) => { let e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; if (Number(m.toFixed(c - 1)) >= 10) { e++; m /= 10; } return `${frTex(m, c - 1)}\\times10^{${e}}`; };
const ap = (x, c = 3) => `\\approx ${sc(x, c)}`;
/** arrondi à c chiffres significatifs : la valeur que l'élève lit */
const arr = (x, c = 3) => Number(x.toPrecision(c));
/** un entier avec ses milliers séparés */
const mil = (x) => String(Math.round(x)).replace(/(\d)(?=(\d{3})+$)/g, "$1\\,");
const G_ = `G=${sc(GU)}${u("N\\cdot m^2\\cdot kg^{-2}")}`;

/** les astres : trois vrais (masse et rayon moyens), ou un astre imaginaire */
const ASTRES = [
  { nom: "la Terre", de: "de la Terre", M: 5.97e24, R: 6.38e6 },
  { nom: "Mars", de: "de Mars", M: 6.42e23, R: 3.39e6 },
  { nom: "Jupiter", de: "de Jupiter", M: 1.9e27, R: 6.99e7 },
];
const imaginaire = (h) => { const R = h.int(20, 95) / 10 * 1e6, d = h.int(35, 60) * 100; return { nom: "une planète imaginaire", de: "de cette planète", M: arr(4 / 3 * PI * R ** 3 * d, 3), R, im: true }; };
const astre = (h) => (h.pick([true, false]) ? h.pick(ASTRES) : imaginaire(h));
const carte = (a) => `masse $M=${sc(a.M)}${KG}$, rayon $R=${mil(a.R / 1e3)}${KM}$`;
/** astre et altitude : le satellite est assez haut pour que h, R et r ne se confondent pas ; jamais la Terre à 1000 km (étape bac-redige) */
const tirage = (h, bas = 0.05, haut = 6) => tire(() => { const a = astre(h); return { a, h: h.pick([h.int(2, 20), h.int(20, 360), h.int(20, 360)]) * 1e5 }; }, (s) => s.h > bas * s.a.R && s.h < haut * s.a.R && !(s.a.nom === "la Terre" && s.h === 1e6));

const RAY = "altitude et distance au centre confondues", MOINS = "force vers l’extérieur", CARRE = "carré de r oublié", RAC = "racine oubliée", PI2 = "2π ou son carré perdu", EXPO = "exposants de la troisième loi", UNI = "unités non converties", RET = "la même constante autour de tout astre";

const GABARITS = [
  /* 1 : la force et g */
  {
    id: "sat-force",
    titre: "La force à une altitude donnée",
    niveau: 1,
    capacites: capa(18),
    erreurs: [RAY, MOINS, CARRE, "rayon pris pour r", UNI, "force prise pour g"],
    gen(h) {
      const { a, h: H } = tirage(h), m = h.int(2, 60) * 100, r = a.R + H, F = (GU * a.M * m) / r ** 2, g = (GU * a.M) / r ** 2, versE = h.pick([true, false]);
      const S = (sg, d) => `$${sg}\\dfrac{G\\,M\\,m}{${d}}\\,\\vec{${versE ? "e" : "n"}}$`, bon = versE ? "-" : "", faux = versE ? "" : "-";
      return {
        enonce: `<p>Un satellite de masse $m=${mil(m)}${KG}$ est à l’altitude $h=${mil(H / 1e3)}${KM}$ au-dessus ${a.im ? "d’une planète imaginaire" : a.de} (${carte(a)}). On donne $${G_}$.</p>`,
        questions: [
          nombre("Dans $F=\\dfrac{G\\,M\\,m}{r^2}$, combien vaut $r$, en km ?", r / 1e3, TOL, "km", "Entre quels deux points se compte $r$ ?", [
            [H / 1e3, "C’est l’altitude, comptée depuis le sol. $r$ part du centre de la planète.", RAY], [a.R / 1e3, "C’est le rayon de la planète. Le satellite est plus loin.", "rayon pris pour r"], [r, "C’est la bonne distance, mais en mètres. On la demande en km.", UNI]], "la distance r"),
          nombre("Calculer la valeur de la force.", F, TOL, "N", "Mets $r$ en mètres, puis au carré.", [
            [(GU * a.M * m) / H ** 2, "Tu as pris l’altitude pour $r$.", RAY], [(GU * a.M * m) / r, "Tu as oublié le carré de $r$.", CARRE], [(GU * a.M * m) / a.R ** 2, "C’est la force au sol : tu as pris le rayon de la planète.", "rayon pris pour r"], [F * 1e6, "Tu as laissé $r$ en kilomètres.", UNI]], "la valeur de la force"),
          qcm(h, versE ? "Le vecteur unitaire $\\vec{e}$ va de la planète vers le satellite. $\\vec{F}$, la force de la planète sur le satellite, s’écrit…" : "Le vecteur unitaire $\\vec{n}$ va du satellite vers la planète. $\\vec{F}$, la force de la planète sur le satellite, s’écrit…", S(bon, "(R+h)^2"), [
            [S(faux, "(R+h)^2"), "Cette force éloigne le satellite. Or la planète l’attire.", MOINS],
            [S(bon, "h^2"), "Le sens est juste. Mais la distance part du centre de la planète.", RAY],
            [S(faux, "h^2"), "Le sens et la distance sont à revoir : la planète attire, et la distance part de son centre.", RAY]], "la force, en vecteur"),
          nombre("Calculer l’intensité de la pesanteur $g$ à cette altitude.", g, TOL, uMS2, "Le poids $m\\,g$ est la force de gravitation.", [
            [(GU * a.M) / a.R ** 2, "C’est la valeur au sol. Prends la distance du satellite.", "rayon pris pour r"], [(GU * a.M) / H ** 2, "Tu as pris l’altitude pour $r$.", RAY], [(GU * a.M) / r, "Tu as oublié le carré de $r$.", CARRE], [F, "C’est la force, en newtons. Divise par la masse du satellite.", "force prise pour g"], [g * 1e6, "Tu as laissé $r$ en kilomètres.", UNI]], "g en altitude"),
        ],
        correction: [
          { tex: `r=R+h=${mil(a.R / 1e3)}+${mil(H / 1e3)}=${mil(r / 1e3)}${KM}`, r: "depuis le centre de la planète" },
          { tex: `F=\\dfrac{G\\,M\\,m}{r^2}=\\dfrac{${sc(GU)}\\times${sc(a.M)}\\times${mil(m)}}{(${sc(r, 4)})^2}${ap(F)}${N}` },
          { t: versE ? "La planète attire : $\\vec{F}$ est à l’opposé de $\\vec{e}$, d’où le signe moins." : "La planète attire : $\\vec{F}$ a le même sens que $\\vec{n}$, sans signe moins." },
          { tex: `g=\\dfrac{F}{m}=\\dfrac{G\\,M}{r^2}=\\dfrac{${sc(GU)}\\times${sc(a.M)}}{(${sc(r, 4)})^2}\\approx ${nb(g)}${MS2}` },
        ],
      };
    },
  },

  /* 2 : la vitesse et la période */
  {
    id: "sat-vitesse",
    titre: "Un tour complet",
    niveau: 2,
    capacites: capa(21),
    erreurs: [RAY, RAC, PI2, UNI, "rayon pris pour r", "accélération prise pour v²", "vitesse liée à la masse", "sens de variation de v"],
    gen(h) {
      const { a, h: H } = tirage(h), r = a.R + H, o = orbite(r, a.M), T = o.T / 60, q3 = h.pick([true, false]);
      return {
        enonce: `<p>Un satellite décrit un cercle à l’altitude $h=${mil(H / 1e3)}${KM}$ autour ${a.im ? "d’une planète imaginaire" : a.de} (${carte(a)}). Son mouvement est uniforme. On donne $${G_}$.</p>`,
        questions: [
          nombre("Calculer la vitesse du satellite.", o.v, TOL, uMS, "Projette la deuxième loi de Newton sur $\\vec{n}$, puis isole $v$.", [
            [o.v ** 2, "C’est $v^2$. Il reste à prendre la racine.", RAC], [Math.sqrt((GU * a.M) / H), "Tu as pris l’altitude pour le rayon du cercle.", RAY], [Math.sqrt((GU * a.M) / a.R), "Tu as pris le rayon de la planète. Le satellite est plus loin du centre.", "rayon pris pour r"], [Math.sqrt(o.g), "Tu as mis $r^2$ sous la racine. $\\dfrac{G\\,M}{r^2}$ est l’accélération.", "accélération prise pour v²"], [o.v / 1e3, "C’est la bonne vitesse, mais en km par seconde.", UNI], [o.v * Math.sqrt(1e3), "Tu as laissé $r$ en kilomètres.", UNI]], "la vitesse sur l’orbite"),
          nombre("Calculer la période de révolution, en minutes.", T, TOL, "min", "Quelle longueur le satellite parcourt-il en un tour ?", [
            [T * 60, "C’est la bonne durée, mais en secondes.", UNI], [T / 60, "C’est la bonne durée, mais en heures.", UNI], [T / (2 * PI), "Tu as divisé $r$ par $v$. Un tour mesure $2\\pi\\,r$.", PI2], [T / 2, "Tu as pris un demi-tour. Un tour mesure $2\\pi\\,r$.", PI2], [(2 * PI * H) / o.v / 60, "Tu as pris l’altitude pour le rayon du cercle.", RAY]], "la période"),
          q3
            ? qcm(h, "On place un satellite deux fois plus lourd sur la même orbite. Sa vitesse est…", "la même", [["deux fois plus grande", "La force est deux fois plus grande, mais la masse à faire tourner aussi.", "vitesse liée à la masse"], ["deux fois plus petite", "Il est plus lourd, mais la planète l’attire aussi deux fois plus fort.", "vitesse liée à la masse"]], "la masse et la vitesse")
            : qcm(h, "On déplace le satellite sur un cercle plus haut. Sa vitesse y est…", "plus petite", [["plus grande", "Le cercle est plus long, mais la planète attire moins fort : il faut moins de vitesse pour tourner.", "sens de variation de v"], ["la même", "$v$ dépend de $r$, qui a changé.", "sens de variation de v"]], "l’altitude et la vitesse"),
        ],
        correction: [
          { tex: `\\dfrac{G\\,M\\,m}{r^2}=m\\,\\dfrac{v^2}{r}\\ \\Rightarrow\\ v=\\sqrt{\\dfrac{G\\,M}{r}}`, r: "deuxième loi de Newton, sur $\\vec{n}$" },
          { tex: `r=R+h=${sc(r, 4)}${M}` },
          { tex: `v=\\sqrt{\\dfrac{${sc(GU)}\\times${sc(a.M)}}{${sc(r, 4)}}}${ap(o.v)}${MS}` },
          { tex: `T=\\dfrac{2\\pi\\,r}{v}${ap(o.T)}${SEC}\\approx ${T < 1000 ? nb(T) : mil(T)}${MIN}` },
          { t: q3 ? "$m$ ne figure pas dans $v=\\sqrt{G\\,M/r}$ : la vitesse ne change pas." : "Dans $v=\\sqrt{G\\,M/r}$, $r$ est au dénominateur : plus haut, plus lent." },
        ],
      };
    },
  },

  /* 3 : deux orbites du même astre */
  {
    id: "sat-comparer",
    titre: "Deux orbites de la même planète",
    niveau: 2,
    capacites: capa(17),
    erreurs: [EXPO, RAY, "période proportionnelle au rayon", "rapport retourné"],
    gen(h) {
      const versT = h.pick([true, false]);
      const t = tire(() => { const { a, h: h1 } = tirage(h, 0.05, 6); const h2 = h.int(4, 400) * 1e5; const T1 = arr(orbite(a.R + h1, a.M).T / 3600), T2 = arr(orbite(a.R + h2, a.M).T / 3600); return { a, h1, h2, T1, T2 }; },
        (s) => { const k = (s.a.R + s.h2) / (s.a.R + s.h1); return (k > 1.5 || k < 0.67) && s.h2 > (versT ? 0.05 : 1.2) * s.a.R && s.h2 < 8 * s.a.R && !(s.a.nom === "la Terre" && (s.h1 === 1e6 || Math.abs(s.T2 - 24) < 1)); });
      const { a, h1, h2, T1 } = t, r1 = a.R + h1, r2v = a.R + h2, k = r2v / r1, T2 = versT ? T1 * k ** 1.5 : t.T2, r2 = versT ? r2v : r1 * Math.cbrt((T2 / T1) ** 2), H2 = r2 - a.R;
      const L = (e, f, d1, d2) => `$\\dfrac{T_1^${e}}{${d1}^${f}}=\\dfrac{T_2^${e}}{${d2}^${f}}$`;
      const rel = qcm(h, "Quelle relation relie ces deux orbites ?", L(2, 3, "(R+h_1)", "(R+h_2)"), [
        [L(3, 2, "(R+h_1)", "(R+h_2)"), "Les exposants sont échangés : le carré porte sur $T$, le cube sur la distance.", EXPO],
        [L(2, 3, "h_1", "h_2"), "Les exposants sont justes. Mais la distance se compte depuis le centre de la planète.", RAY],
        [L(3, 2, "h_1", "h_2"), "Deux points à revoir : les exposants sont échangés, et la distance part du centre de la planète.", EXPO]], "la relation entre deux orbites");
      return {
        enonce: `<p>Deux satellites tournent sur des cercles autour ${a.im ? "d’une planète imaginaire" : a.de}. Le rayon de la planète est $R=${mil(a.R / 1e3)}${KM}$. Le premier est à l’altitude $h_1=${mil(h1 / 1e3)}${KM}$ ; sa période est $T_1=${netT(T1)}${HR}$.</p><p>${versT ? `Le second est à l’altitude $h_2=${mil(h2 / 1e3)}${KM}$.` : `Le second a pour période $T_2=${netT(T2)}${HR}$.`} La masse de la planète n’est pas donnée.</p>`,
        questions: versT ? [rel,
          nombre("Calculer la période $T_2$, en heures.", T2, TOL, "h", "Isole $T_2^2$, puis prends la racine.", [
            [T1 * (h2 / h1) ** 1.5, "Tu as pris les altitudes pour les distances au centre.", RAY], [T1 * k, "La période n’est pas proportionnelle à la distance.", "période proportionnelle au rayon"], [T1 * k ** (2 / 3), "Les exposants sont échangés.", EXPO], [T1 / k ** 1.5, "Le rapport est retourné. Le satellite le plus haut met le plus de temps.", "rapport retourné"], [T1 * k ** 3, "C’est $T_2^2/T_1$. Il reste une racine à prendre.", EXPO]], "la période du second satellite")]
          : [rel,
            nombre("Calculer la distance $r_2$ du second satellite au centre de la planète, en km.", r2 / 1e3, { rel: 0.01 }, "km", "Isole le cube, puis prends la racine cubique.", [
              [(r1 * T2) / T1 / 1e3, "La distance n’est pas proportionnelle à la période.", "période proportionnelle au rayon"], [(r1 * (T2 / T1) ** 1.5) / 1e3, "Les exposants sont échangés.", EXPO], [(r1 / Math.cbrt((T2 / T1) ** 2)) / 1e3, "Le rapport est retourné.", "rapport retourné"], [(h1 * Math.cbrt((T2 / T1) ** 2)) / 1e3, "Tu as pris l’altitude $h_1$ pour la distance au centre.", RAY]], "le rayon de la seconde orbite"),
            nombre("En déduire l’altitude $h_2$, en km.", H2 / 1e3, { rel: 0.03 }, "km", "D’où part l’altitude ? D’où part $r_2$ ?", [
              [r2 / 1e3, "C’est la distance au centre. L’altitude part du sol.", RAY], [(r2 + a.R) / 1e3, "Tu as ajouté le rayon. Le sol est entre le centre et le satellite.", RAY], [(h1 * Math.cbrt((T2 / T1) ** 2)) / 1e3, "Tu as appliqué la loi aux altitudes. Elle porte sur les distances au centre.", RAY]], "l’altitude du second satellite")],
        correction: [
          { tex: `\\dfrac{T_1^2}{(R+h_1)^3}=\\dfrac{T_2^2}{(R+h_2)^3}`, r: "troisième loi de Kepler : même astre au centre" },
          ...(versT ? [
            { tex: `T_2=T_1\\sqrt{\\left(\\dfrac{R+h_2}{R+h_1}\\right)^3}` },
            { tex: `T_2=${netT(T1)}\\times\\sqrt{\\left(\\dfrac{${mil(r2 / 1e3)}}{${mil(r1 / 1e3)}}\\right)^3}\\approx ${nb(T2)}${HR}` }]
            : [
              { tex: `r_2=(R+h_1)\\,\\sqrt[3]{\\left(\\dfrac{T_2}{T_1}\\right)^2}` },
              { tex: `r_2=${mil(r1 / 1e3)}\\times\\sqrt[3]{\\left(\\dfrac{${netT(T2)}}{${netT(T1)}}\\right)^2}${ap(r2 / 1e3)}${KM}` },
              { tex: `h_2=r_2-R${ap(H2 / 1e3)}${KM}`, r: "du centre au sol, il y a $R$" }]),
          { t: "Les périodes peuvent rester en heures et les distances en kilomètres : seuls des rapports comptent." },
        ],
      };
    },
  },

  /* 4 : la masse d'une planète */
  {
    id: "sat-masse",
    titre: "Peser une planète",
    niveau: 3,
    capacites: capa(17, 21),
    erreurs: [UNI, PI2, "rayon pris pour r", CARRE, RAY],
    gen(h) {
      const t = tire(() => { const a = h.pick([true, false]) ? imaginaire(h) : h.pick(ASTRES.slice(1)); const r = arr(a.R * h.int(30, 250) / 10, 3); return { a, r, T: arr(orbite(r, a.M).T / 86400) }; }, (s) => s.T > 0.3 && s.T < 20);
      const { a, r, T } = t, Ts = T * 86400, Mv = masse(r, Ts), g = (GU * Mv) / a.R ** 2, nom = a.im ? "une planète imaginaire" : a.nom;
      return {
        enonce: `<p>${a.im ? "Une lune tourne autour d’une planète imaginaire" : `Un satellite artificiel tourne autour ${a.de}`}, sur un cercle de rayon $r=${sc(r)}${M}$, d’un mouvement uniforme. Sa période est $T=${netT(T)}${JR}$. Le rayon ${a.de} est $R=${mil(a.R / 1e3)}${KM}$. On donne $${G_}$.</p>`,
        questions: [
          nombre("Convertir $T$ en secondes.", Ts, { rel: 0.005 }, "s", "Combien de secondes dans une heure ? Combien d’heures dans un jour ?", [
            [T * 1440, "Ce sont des minutes.", UNI], [T * 3600, "Tu as compté des heures. $T$ est en jours.", UNI], [T * 24, "Ce sont des heures.", UNI]], "la période en secondes"),
          nombre("Calculer la masse $M$ de la planète.", Mv, TOL, "kg", "Pars de $\\dfrac{T^2}{r^3}=\\dfrac{4\\pi^2}{G\\,M}$, puis isole $M$.", [
            [masse(r, T), "Tu as laissé $T$ en jours.", UNI], [masse(r, T * 24), "Tu as laissé $T$ en heures.", UNI], [Mv / (4 * PI * PI), "Tu as oublié $4\\pi^2$.", PI2], [Mv / (2 * PI), "Tu as pris $2\\pi$. Il est au carré.", PI2], [masse(a.R, Ts), "Tu as pris le rayon de la planète. Prends celui de l’orbite.", "rayon pris pour r"], [masse(r + a.R, Ts), "$r$ est déjà compté depuis le centre : on n’ajoute pas $R$.", RAY]], "la masse de la planète"),
          nombre("Calculer l’intensité de la pesanteur $g$ à la surface de la planète.", g, { rel: 0.03 }, uMS2, "À la surface, à quelle distance du centre est-on ?", [
            [(GU * Mv) / r ** 2, "Tu as pris le rayon de l’orbite. À la surface, on est à la distance $R$ du centre.", "rayon pris pour r"], [(GU * Mv) / a.R, "Tu as oublié le carré du rayon.", CARRE], [g * 1e6, "Tu as laissé $R$ en kilomètres.", UNI]], "g à la surface"),
        ],
        correction: [
          { tex: `T=${netT(T)}\\times24\\times3600${ap(Ts, 4)}${SEC}` },
          { tex: `\\dfrac{T^2}{r^3}=\\dfrac{4\\pi^2}{G\\,M}\\ \\Rightarrow\\ M=\\dfrac{4\\pi^2\\,r^3}{G\\,T^2}`, r: "troisième loi, avec la planète au centre" },
          { tex: `M=\\dfrac{4\\pi^2\\times(${sc(r)})^3}{${sc(GU)}\\times(${sc(Ts, 4)})^2}${ap(Mv, 4)}${KG}` },
          { tex: `g=\\dfrac{G\\,M}{R^2}=\\dfrac{${sc(GU)}\\times${sc(Mv, 4)}}{(${sc(a.R)})^2}\\approx ${nb(g)}${MS2}`, r: "à la surface, la distance au centre est $R$" },
        ],
      };
    },
  },

  /* 5 : la démonstration à trous */
  {
    id: "sat-demo",
    titre: "La démonstration, ligne par ligne",
    niveau: 2,
    capacites: capa(19, 20, 21),
    erreurs: ["force le long du mouvement", MOINS, "vecteur vitesse dit constant", "uniforme sans la projection", "accélération sur n⃗ prise sur u⃗", RAC, "accélération prise pour v²", EXPO, PI2],
    gen(h) {
      const alt = h.pick([true, false]), d = alt ? "(R+h)" : "r", D = alt ? "R+h" : "r", [corps, ctr] = alt ? ["Un satellite", "d’une planète"] : h.pick([["Un satellite", "d’une planète"], ["Une lune", "d’une planète"], ["Une planète", "d’une étoile"]]), rap = h.pick([true, false]);
      const F = `\\dfrac{G\\,M\\,m}{${d}^2}`;
      return {
        enonce: `<p>${corps} de masse $m$ tourne autour ${ctr} de masse $M$${alt ? ` et de rayon $R$, à l’altitude $h$` : `, à la distance $r$ de son centre`}. Sa trajectoire est un cercle. Le référentiel lié au centre ${ctr.replace("d’une", "de la").replace("de la étoile", "de l’étoile")} est supposé galiléen.</p><p>La base de Freinet : $\\vec{u}$ est dans le sens du mouvement, $\\vec{n}$ pointe vers le centre.</p>`,
        questions: [
          qcm(h, "La force d’attraction s’écrit…", `$${F}\\,\\vec{n}$`, [[`$-${F}\\,\\vec{n}$`, "$\\vec{n}$ pointe déjà vers le centre, comme la force.", MOINS], [`$${F}\\,\\vec{u}$`, "$\\vec{u}$ suit le mouvement. La force, elle, vise le centre.", "force le long du mouvement"], [`$-${F}\\,\\vec{u}$`, "$\\vec{u}$ suit le mouvement. La force ne freine rien : elle vise le centre.", "force le long du mouvement"]], "la force dans la base de Freinet"),
          qcm(h, "La projection de la deuxième loi sur $\\vec{u}$ donne…", "$0=m\\,\\dfrac{\\mathrm{d}v}{\\mathrm{d}t}$", [[`$${F}=m\\,\\dfrac{\\mathrm{d}v}{\\mathrm{d}t}$`, "La force n’a pas de composante sur $\\vec{u}$ : elle est perpendiculaire au mouvement.", "force le long du mouvement"], [`$0=m\\,\\dfrac{v^2}{${D}}$`, "$\\dfrac{v^2}{" + D + "}$ est l’accélération sur $\\vec{n}$, pas sur $\\vec{u}$.", "accélération sur n⃗ prise sur u⃗"], [`$${F}=m\\,\\dfrac{v^2}{${D}}$`, "Cette ligne est juste, mais c’est la projection sur $\\vec{n}$.", "accélération sur n⃗ prise sur u⃗"]], "la projection sur la tangente"),
          qcm(h, "On conclut que le mouvement est uniforme, parce que…", "la valeur $v$ ne change pas", [["le vecteur $\\vec{v}$ ne change pas", "Sa direction tourne sans cesse. Seule sa valeur est constante.", "vecteur vitesse dit constant"], ["la trajectoire est un cercle", "Une voiture peut freiner sur un cercle. Il faut une ligne sur $v$.", "uniforme sans la projection"], ["la force garde la même valeur", "Une force constante peut accélérer : le poids le fait pendant une chute. Il faut une ligne sur $v$.", "uniforme sans la projection"]], "pourquoi le mouvement est uniforme"),
          qcm(h, "La projection sur $\\vec{n}$ donne ensuite…", `$v=\\sqrt{\\dfrac{G\\,M}{${D}}}$`, [[`$v=\\dfrac{G\\,M}{${D}}$`, "C’est $v^2$. Il reste à prendre la racine.", RAC], [`$v=\\sqrt{\\dfrac{G\\,M}{${d}^2}}$`, `Multiplie les deux membres par $${D}$ : un seul des deux facteurs disparaît, il en reste un.`, "accélération prise pour v²"], [`$v=\\dfrac{G\\,M}{${d}^2}$`, "C’est l’accélération, pas la vitesse.", "accélération prise pour v²"]], "l’expression de v"),
          rap
            ? qcm(h, `Avec la période $T$, on obtient $\\dfrac{T^2}{${d}^3}=\\dots$`, "$\\dfrac{4\\pi^2}{G\\,M}$", [["$\\dfrac{G\\,M}{4\\pi^2}$", "C’est le rapport retourné.", EXPO], ["$\\dfrac{2\\pi}{G\\,M}$", "$2\\pi$ est au carré, comme la vitesse.", PI2], ["$\\dfrac{G\\,M}{2\\pi}$", "Le rapport est retourné, et $2\\pi$ a perdu son carré.", EXPO]], "la constante de la troisième loi")
            : qcm(h, "Avec la période $T$, on obtient $T^2=\\dots$", `$\\dfrac{4\\pi^2\\,${d}^3}{G\\,M}$`, [[`$\\dfrac{4\\pi^2\\,${d}^2}{G\\,M}$`, `$T^2=4\\pi^2\\,${d}^2/v^2$, et $1/v^2$ apporte un facteur de plus.`, EXPO], [`$\\dfrac{2\\pi\\,${d}^3}{G\\,M}$`, "$2\\pi$ est au carré, comme $T$.", PI2], [`$\\dfrac{2\\pi\\,${d}^2}{G\\,M}$`, "Deux points à revoir : $2\\pi$ est au carré, et la distance est au cube.", EXPO]], "T² en fonction de la distance"),
        ],
        correction: [
          { tex: `\\vec{F}=${F}\\,\\vec{n}=m\\,\\vec{a}`, r: "une seule force, deuxième loi de Newton" },
          { tex: "0=m\\,\\dfrac{\\mathrm{d}v}{\\mathrm{d}t}\\ \\Rightarrow\\ v=\\text{constante}", r: "sur $\\vec{u}$ : le mouvement est uniforme" },
          { tex: `${F}=m\\,\\dfrac{v^2}{${D}}\\ \\Rightarrow\\ v=\\sqrt{\\dfrac{G\\,M}{${D}}}`, r: "sur $\\vec{n}$" },
          { tex: `T=\\dfrac{2\\pi\\,${d}}{v}\\ \\Rightarrow\\ T^2=\\dfrac{4\\pi^2\\,${d}^2}{v^2}`, r: "un tour, à vitesse constante" },
          { tex: `v^2=\\dfrac{G\\,M}{${D}}\\ \\Rightarrow\\ T^2=\\dfrac{4\\pi^2\\,${d}^3}{G\\,M}`, r: "on remplace $v^2$" },
          { tex: `\\dfrac{T^2}{${d}^3}=\\dfrac{4\\pi^2}{G\\,M}`, r: "troisième loi de Kepler" },
        ],
      };
    },
  },

  /* 6 : la droite T²(r³) */
  {
    id: "sat-droite",
    titre: "Cinq lunes sur un graphe",
    niveau: 2,
    capacites: capa(16, 17),
    erreurs: ["période proportionnelle au rayon", "pente retournée", PI2, "puissances de dix oubliées", "la constante dépend du satellite", RET, EXPO],
    gen(h) {
      const pu = h.pick([0.5, 0.6, 0.75, 0.8, 1.2, 1.25, 1.5, 2]), p = pu * 1e-13, Mv = (4 * PI * PI) / (GU * p), dv = pu < 1 ? 1 : 2, xs = h.pick([[1.5, 3, 5, 6.5, 8], [2, 3.5, 5, 7, 8], [1, 2.5, 4, 6, 8]]), lourd = h.pick([true, false]);
      const X = [0.6, 0.8, 1.2].includes(pu) ? 5 : 8, Y = pu * 8, j1 = Math.ceil(Y / dv) + 1, prix = "10²⁴", rang = "10¹¹";
      return {
        enonce: `<p>Cinq lunes tournent autour de la même planète, sur des cercles. Pour chacune, on a mesuré la période $T$ et le rayon $r$ de son cercle, puis porté $T^2$ en fonction de $r^3$. On donne $${G_}$.</p>${figure({ i1: 9, du: 1, j1, dv, nu: [0, 2, 4, 6, 8], nv: Array.from({ length: Math.floor(j1 / 2) }, (_, i) => 2 * (i + 1)).filter((j) => j < j1), nomU: `${it("r")}³ (${prix} m³)`, nomV: `${it("T")}² (${rang} s²)`, courbes: [{ fn: (x) => pu * x, a: 0, b: 8.6 }], points: xs.map((x) => [x, pu * x]), alt: "T au carré en fonction de r au cube : cinq points alignés avec l’origine" })}`,
        questions: [
          qcm(h, "Les cinq points sont alignés avec l’origine. Pour ces lunes, on a donc…", "le même $\\dfrac{T^2}{r^3}$", [["le même $\\dfrac{T}{r}$", "Lis les axes : ce ne sont pas $T$ et $r$ qui sont portés.", "période proportionnelle au rayon"], ["le même $\\dfrac{T^3}{r^2}$", "Lis les axes : quel exposant porte sur $T$ ?", EXPO]], "ce que dit la droite"),
          nombre("Lire la pente de la droite, en $\\mathrm{s^2\\cdot m^{-3}}$.", p, LU, "s²·m⁻³", "Choisis un point de la droite loin de l’origine. N’oublie pas les puissances de dix des deux axes.", [
            [pu, "Tu as oublié les puissances de dix écrites sur les axes.", "puissances de dix oubliées"], [1 / p, "Tu as divisé $r^3$ par $T^2$.", "pente retournée"], [pu * 1e13, "Les puissances de dix se soustraient : $10^{11}$ est en haut, $10^{24}$ en bas.", "puissances de dix oubliées"]], "la pente de la droite"),
          nombre("En déduire la masse $M$ de la planète.", Mv, CL, "kg", "La pente est la constante de la troisième loi de Kepler.", [
            [1 / (GU * p), "Tu as oublié $4\\pi^2$.", PI2], [(2 * PI) / (GU * p), "Tu as pris $2\\pi$. Il est au carré.", PI2], [(4 * PI * PI * p) / GU, "La pente est au dénominateur de $M$.", "pente retournée"], [(4 * PI * PI) / (GU * pu), "Il manque les puissances de dix de la pente.", "puissances de dix oubliées"]], "la masse depuis la pente"),
          lourd
            ? qcm(h, "On ajoute une sixième lune, bien plus lourde que les autres. Son point se place…", "sur la même droite", [["sur une droite plus inclinée", "La masse de la lune n’est pas dans la pente $\\dfrac{4\\pi^2}{G\\,M}$.", "la constante dépend du satellite"], ["sur une droite moins inclinée", "La masse de la lune n’est pas dans la pente $\\dfrac{4\\pi^2}{G\\,M}$.", "la constante dépend du satellite"]], "une lune plus lourde")
            : qcm(h, "On refait ce graphe pour les lunes d’une planète deux fois plus lourde. La pente est…", "deux fois plus petite", [["deux fois plus grande", "$M$ est au dénominateur de la pente.", "pente retournée"], ["la même", "La pente dépend de la masse de la planète, qui est au centre.", RET]], "une planète plus lourde"),
        ],
        correction: [
          { t: "Une droite qui passe par l’origine : $T^2$ est proportionnel à $r^3$. C’est la troisième loi de Kepler." },
          { tex: `\\text{pente}=\\dfrac{${frTex(pu * X, 1)}\\times10^{11}}{${X}{,}0\\times10^{24}}=${sc(p, 3)}${PEN}`, r: `au point $r^3=${X}{,}0\\times10^{24}\\ \\mathrm{m^3}$` },
          { tex: `\\text{pente}=\\dfrac{4\\pi^2}{G\\,M}\\ \\Rightarrow\\ M=\\dfrac{4\\pi^2}{G\\times\\text{pente}}` },
          { tex: `M=\\dfrac{4\\pi^2}{${sc(GU)}\\times${sc(p, 3)}}${ap(Mv, 2)}${KG}` },
          { t: lourd ? "La pente ne contient que la masse de la planète : la sixième lune est sur la même droite." : "$M$ est au dénominateur : planète deux fois plus lourde, pente deux fois plus petite." },
        ],
      };
    },
  },

  /* 7 : le satellite qui paraît immobile */
  {
    id: "sat-jour",
    titre: "Au-dessus de la même ville",
    niveau: 3,
    capacites: capa(17),
    erreurs: ["le satellite est arrêté", "le satellite dépasse la planète", "toute altitude convient", "sens de variation de T", RAY, "racine carrée au lieu de cubique", UNI, PI2, "le jour de la Terre pris pour celui de la planète", "l’altitude dépend du satellite"],
    gen(h) {
      const t = tire(() => { const a = imaginaire(h), T = h.int(16, 80) / 2; return { a, T, r: Math.cbrt((GU * a.M * (T * 3600) ** 2) / (4 * PI * PI)) }; }, (s) => s.r > 2.2 * s.a.R && s.T !== 24);
      const { a, T, r } = t, H = r - a.R, Ts = T * 3600, lourd = h.pick([true, false]);
      return {
        enonce: `<p>Une planète imaginaire (${carte(a)}) fait un tour sur elle-même en $${netT(T)}${HR}$. Un satellite tourne au-dessus de son équateur, dans le même sens qu’elle. Vu d’une ville de l’équateur, il paraît immobile. On donne $${G_}$.</p>`,
        questions: [
          qcm(h, "Dans le référentiel lié au centre de la planète, avec des axes vers des étoiles lointaines, ce satellite…", "fait un tour pendant que la ville en fait un", [["reste arrêté au-dessus de la ville", "La ville tourne avec la planète. S’il était arrêté, il ne resterait pas au-dessus d’elle.", "le satellite est arrêté"], ["fait plusieurs tours pendant que la ville en fait un", "Il prendrait de l’avance, et on le verrait passer dans le ciel.", "le satellite dépasse la planète"]], "immobile vu d’où"),
          nombre("Calculer le rayon $r$ de son orbite, en km.", r / 1e3, TOL, "km", "Quelle est la période de ce satellite ? Mets-la en secondes dans la troisième loi.", [
            [Math.cbrt((GU * a.M * T * T) / (4 * PI * PI)) / 1e3, "Tu as laissé la période en heures.", UNI], [Math.cbrt((GU * a.M * (T * 60) ** 2) / (4 * PI * PI)) / 1e3, "Tu as laissé la période en minutes.", UNI], [Math.cbrt((GU * a.M * 86400 ** 2) / (4 * PI * PI)) / 1e3, "Tu as pris 24 h. C’est le jour de la Terre : prends celui de cette planète.", "le jour de la Terre pris pour celui de la planète"], [Math.cbrt(GU * a.M * Ts * Ts) / 1e3, "Tu as oublié $4\\pi^2$.", PI2], [Math.cbrt((GU * a.M * Ts * Ts) / (2 * PI)) / 1e3, "Tu as pris $2\\pi$. Il est au carré.", PI2], [Math.sqrt((GU * a.M * Ts * Ts) / (4 * PI * PI)) / 1e3, "Tu as pris la racine carrée. $r$ est au cube.", "racine carrée au lieu de cubique"], [r, "C’est la bonne distance, mais en mètres.", UNI], [H / 1e3, "C’est l’altitude. On demande le rayon de l’orbite.", RAY]], "le rayon de l’orbite"),
          nombre("En déduire son altitude $h$, en km.", H / 1e3, { rel: 0.03 }, "km", "L’altitude part du sol.", [
            [r / 1e3, "C’est la distance au centre. Enlève le rayon de la planète.", RAY], [(r + a.R) / 1e3, "Tu as ajouté le rayon. Le sol est entre le centre et le satellite.", RAY]], "l’altitude"),
          lourd
            ? qcm(h, "Un second satellite, deux fois plus lourd, doit lui aussi paraître immobile. Son altitude est…", "la même", [["deux fois plus grande", "La masse du satellite n’est pas dans la troisième loi.", "l’altitude dépend du satellite"], ["deux fois plus petite", "La masse du satellite n’est pas dans la troisième loi.", "l’altitude dépend du satellite"]], "une seule altitude")
            : qcm(h, "On place ce satellite un peu plus bas. Vu de la ville, il…", "prend de l’avance", [["prend du retard", "Plus bas, le cercle est plus court et la vitesse plus grande : le tour dure moins longtemps.", "sens de variation de T"], ["paraît toujours immobile", "Plus bas, sa période n’est plus celle de la planète.", "toute altitude convient"]], "un peu plus bas"),
        ],
        correction: [
          { t: `Il tourne avec la planète : sa période est $T=${netT(T)}${HR}=${mil(Ts)}${SEC}$.` },
          { tex: `\\dfrac{T^2}{r^3}=\\dfrac{4\\pi^2}{G\\,M}\\ \\Rightarrow\\ r=\\sqrt[3]{\\dfrac{G\\,M\\,T^2}{4\\pi^2}}`, r: "troisième loi de Kepler, $r^3$ isolé" },
          { tex: `T^2=(${sc(Ts)})^2${ap(Ts * Ts)}\\ \\mathrm{s^2}` },
          { tex: `r^3=\\dfrac{${sc(GU)}\\times${sc(a.M)}\\times${sc(Ts * Ts)}}{4\\pi^2}` },
          { tex: `r${ap(r)}${M}=${sc(r / 1e3)}${KM}` },
          { tex: `h=r-R${ap(H / 1e3)}${KM}` },
          { t: lourd ? "La masse du satellite n’entre pas dans le calcul : une période, une seule altitude." : "Plus bas, $r$ diminue, donc $T$ aussi : le satellite tourne en moins de temps que la planète." },
        ],
      };
    },
  },

  /* 8 : les idées, sans calcul */
  {
    id: "sat-idees",
    titre: "Vrai mouvement, fausses idées",
    niveau: 1,
    capacites: capa(9, 15, 16, 20),
    erreurs: ["plus de pesanteur en orbite", "force qui équilibre l’attraction", "force le long du mouvement", MOINS, "référentiel mal choisi", "Soleil au centre de l’ellipse", "vitesse constante sur l’ellipse", "sens de variation sur l’ellipse", "vitesse liée à la masse", RET],
    gen(h) {
      const POOL = [
        [() => { const [q, ok] = h.pick([["de la Lune autour de la Terre", "géocentrique"], ["de la station spatiale", "géocentrique"], ["de Mars autour du Soleil", "héliocentrique"], ["de Vénus autour du Soleil", "héliocentrique"]]); const F = ["terrestre", "géocentrique", "héliocentrique"].filter((x) => x !== ok); return qcm(h, `Pour étudier le mouvement ${q}, on choisit le référentiel…`, ok, F.map((x) => [x, x === "terrestre" ? "Il tourne avec le sol. Vu de là, la trajectoire n’est plus un cercle simple." : "Choisis le référentiel lié au centre de l’astre autour duquel ce corps tourne.", "référentiel mal choisi"]), "choisir le référentiel"); },
          "Le bon référentiel est lié au centre de l’astre autour duquel le corps tourne : la Terre pour la Lune et les satellites, le Soleil pour les planètes."],
        [() => qcm(h, "À bord d’un satellite à 500 km d’altitude, un objet lâché flotte. L’attraction de la Terre y est…", "un peu plus faible qu’au sol", [["nulle", "Alors le satellite partirait tout droit. C’est cette attraction qui courbe sa trajectoire.", "plus de pesanteur en orbite"], ["compensée par une autre force", "Il n’y a qu’une force. L’objet et le satellite tombent ensemble.", "force qui équilibre l’attraction"]], "l’attraction en orbite"),
          "À 500 km d’altitude, l’attraction est encore proche de celle du sol. L’objet flotte parce qu’il tombe avec le satellite."],
        [() => qcm(h, "Une lune fait le tour de sa planète depuis des milliards d’années. La force qui agit sur elle est dirigée…", "vers la planète", [["dans le sens du mouvement", "Aucune force ne la pousse. Une force le long du mouvement la ferait accélérer.", "force le long du mouvement"], ["vers l’extérieur du cercle", "La planète attire la lune, elle ne la repousse pas.", MOINS]], "le sens de la force"),
          "La seule force est l’attraction de la planète. Elle est perpendiculaire au mouvement : elle courbe la trajectoire sans changer la valeur de la vitesse."],
        [() => qcm(h, "D’après la première loi de Kepler, le Soleil occupe, sur l’orbite elliptique d’une planète…", "un des foyers", [["le centre", "C’est le cas d’un cercle. Dans une ellipse, le Soleil est décalé.", "Soleil au centre de l’ellipse"], ["un des sommets", "Un sommet est sur l’ellipse : c’est la planète qui y passe.", "Soleil au centre de l’ellipse"]], "la place du Soleil"),
          "Première loi de Kepler : la trajectoire est une ellipse, et le Soleil est à l’un de ses foyers."],
        [() => { const pres = h.pick([true, false]); return qcm(h, `Une comète suit une ellipse très allongée. Quand elle ${pres ? "s’approche du" : "s’éloigne du"} Soleil, sa vitesse…`, pres ? "augmente" : "diminue", [[pres ? "diminue" : "augmente", "Le segment Soleil-comète balaie la même aire pendant la même durée. Plus il est court, plus l’arc est long.", "sens de variation sur l’ellipse"], ["ne change pas", "C’est vrai sur un cercle. Ici, la distance au Soleil change.", "vitesse constante sur l’ellipse"]], "la vitesse sur une ellipse"); },
          "Deuxième loi de Kepler : des aires égales pendant des durées égales. Près du Soleil, la vitesse est plus grande."],
        [() => qcm(h, "Deux lunes de masses différentes suivent le même cercle autour de leur planète. La période de la plus lourde est…", "la même", [["plus longue", "La plus lourde est aussi attirée plus fort : l’accélération est la même.", "vitesse liée à la masse"], ["plus courte", "La force est plus grande, mais la masse à faire tourner aussi.", "vitesse liée à la masse"]], "la masse et la période"),
          "La masse du corps qui tourne se simplifie : elle ne change ni sa vitesse, ni sa période."],
        [() => qcm(h, "$\\dfrac{T^2}{r^3}$ a la même valeur pour…", "la Terre autour du Soleil, Mars autour du Soleil", [["la Terre autour du Soleil, la Lune autour de la Terre", "Ces deux corps n’ont pas le même astre au centre.", RET], ["la Lune autour de la Terre, Io autour de Jupiter", "Ces deux corps n’ont pas le même astre au centre.", RET]], "où la constante est la même"),
          "$T^2/r^3=4\\pi^2/(G\\,M)$ ne dépend que de l’astre au centre."],
      ];
      const L = h.melange(POOL).slice(0, 4);
      return {
        enonce: "<p>Quatre situations, sans calcul. Pour chacune, choisis la proposition juste.</p>",
        questions: L.map(([q]) => q()),
        correction: L.map(([, t]) => ({ t })),
      };
    },
  },
];

export const EXERCICES = GABARITS.map((e) => ({ ...e, gen(h) { let x; for (let i = 0; i < 400; i++) { trop = 0; x = e.gen(h); if (!trop) break; } return insecable({ ...x, correction: x.correction.map((c) => (c.tex ? { ...c, tex: groupe(c.tex) } : c)) }); } }));
