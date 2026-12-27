// @ts-nocheck
/**
 * Les 6 gabarits d'exercices de la leçon « L'atome et la mécanique de Newton » (plan : docs/refonte/specs/atome.md §7).
 * Chaque réponse est calculée par le code ; si une erreur classique tombe dans la tolérance de la réponse, le tirage entier est refait
 * (`trop`) : elle ne peut pas être notée juste. Tolérance : 2 % pour un calcul, 5 nm pour ce qui se lit sur le spectre gradué, 4 % pour ce
 * qui se calcule depuis cette lecture. Un écart d'énergie se donne à 1 % : deux niveaux voisins ne doivent pas se confondre.
 *
 * Capacités : 1.4.6.x en SM et en PC, mêmes numéros. Rien en SVT.
 * Niveaux : l'hydrogène (E_n = −13,6/n², arrondis au centième) et le néon du sujet SM 2017 N. Aucun autre élément : pas de source.
 */
import { frTex } from "./nombre.js";
import { NIV, S17, RAIES, lamDe, eDe } from "../atome-outils.js";

const TOL = { rel: 0.02 }, FIN = { rel: 0.01 }, CL = { rel: 0.04 };
const capa = (...n) => n.flatMap((k) => [`pc-sm 1.4.6.${k}`, `pc-pc 1.4.6.${k}`]);
const H = 6.63e-34, C = 3.0e8, EV = 1.602e-19;

const u = (s) => `\\ \\mathrm{${s}}`;
/** écriture scientifique, avec « = » ou « ≈ » */
const sci = (x) => { const e = Math.floor(Math.log10(x) + 1e-9), m = x / 10 ** e; return `${eg(m)}\\times10^{${e}}`; };
/** un coefficient devant une lettre : 1 ne s’écrit pas */
const co = (x) => (x === 1 ? "" : `${netT(x)}\\,`);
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
  const seuil = tol.abs ?? Math.abs(rep) * tol.rel, garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= 1.15 * seuil) { trop++; continue; }
    if (garde.some((q) => Math.abs(q.v - p.v) <= 1.05 * (tol.abs ?? tol.rel * Math.abs(q.v)))) continue;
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

const EVu = u("eV"), J = u("J"), NM = u("nm"), HZ = u("Hz"), N = u("N"), M = u("m");
const DON = "Données : $h=6{,}63\\times10^{-34}\\ \\mathrm{J\\cdot s}$ ; $c=3{,}00\\times10^{8}\\ \\mathrm{m\\cdot s^{-1}}$ ; $1\\ \\mathrm{eV}=1{,}602\\times10^{-19}\\ \\mathrm{J}$.";
/** sci() sans son signe « = » ou « ≈ » */
const nu0 = (x) => sci(x).replace("\\approx ", "").replace(/^=/, "");
const r2 = (x) => Math.round(x * 100) / 100;
const f2 = (x, d = 2) => frTex(x, d);
const HY = NIV.map((l) => l.E);                                                    // −13,6 … −0,38
const eT = (E) => f2(E, E === -13.6 ? 1 : 2);
const frN = (E, d = 2) => (E < 0 ? "−" : "") + Math.abs(E).toFixed(d).replace(".", ",");
const nmDe = (E) => lamDe(E) * 1e9;

/** une échelle de niveaux : { nom, E } du bas vers le haut ; écarts non à l'échelle */
function echelle(L, alt, note = "écarts non à l’échelle") {
  const W = 360, pas = 40, y0 = 34, Hh = y0 + (L.length - 1) * pas + 52; let g = "";
  L.forEach((l, i) => { const y = y0 + (L.length - 1 - i) * pas; g += ln(86, y, 250, y, ENC, 3) + (l.nom ? txt(76, y + 6, l.nom, "end") : "") + txt(260, y + 6, l.t, "start"); });
  return svg(W, Hh, alt, g + txt(168, Hh - 12, note, "middle", GRIS, 16));
}
const echH = () => echelle(NIV.map((l) => ({ nom: `${it("n")} = ${l.n}`, t: l.t })), `Niveaux d’énergie de l’hydrogène : ${NIV.map((l) => `n = ${l.n}, ${l.t}`).join(" ; ")}`);
const echNe = () => echelle(S17.niv.map((l) => ({ nom: "", t: l.t })), `Niveaux d’énergie du néon : ${S17.niv.map((l) => l.t).join(" ; ")}`);

/** un spectre gradué tous les 10 nm, nombres tous les 40 nm ; raies : [nom, λ en nm] ; sombre : raies vides dans une bande pleine */
function spectre(raies, sombre, alt) {
  const W = 400, a = 400, b = 700, X = (l) => 14 + ((l - a) / (b - a)) * 372; let g = "";
  g += `<rect x="14" y="40" width="372" height="58" fill="${sombre ? ENC : "none"}" fill-opacity="0.5" stroke="${ENC}" stroke-width="2"/>`;
  for (const [nom, l] of raies) g += ln(X(l), 40, X(l), 98, sombre ? "var(--color-surface-base)" : ENC, 3.5) + txt(X(l), 28, nom, "middle", ENC, 20);
  for (let l = a; l <= b; l += 10) { const gr = (l - 400) % 40 === 0, mo = l % 20 === 0; g += ln(X(l), 98, X(l), gr ? 114 : mo ? 109 : 105, ENC, gr ? 2 : 1.2); if (gr) g += txt(X(l), 134, String(l), "middle", GRIS, 16); }
  return svg(W, 166, alt, g + txt(386, 158, `${it("λ")} (nm)`, "end"));
}

/** le tableau des phrases sur Newton et l'atome : [question, juste, [faux, retour, erreur]…] */
const COURS = [
  ["Selon la mécanique de Newton, l’énergie d’un atome pourrait…", "prendre toutes les valeurs", [["prendre certaines valeurs", "C’est ce qu’on observe, pas ce que Newton prévoit.", "Newton prévoirait déjà des niveaux"], ["garder une seule valeur", "À chaque distance de l’électron, Newton associe une énergie.", "Newton prévoirait déjà des niveaux"]], "ce que Newton prévoit pour l’atome"],
  ["Le spectre d’une lampe à hydrogène est fait de raies, car l’énergie de l’atome…", "prend certaines valeurs", [["prend toutes les valeurs", "Alors toutes les couleurs seraient émises, sans trou.", "énergie de l’atome supposée continue"], ["dépend du prisme utilisé", "Le prisme sépare les couleurs, il ne les choisit pas.", "le prisme choisirait les couleurs"]], "pourquoi un spectre de raies"],
  ["Pour décrire un satellite, puis un atome, la mécanique de Newton convient…", "au satellite, pas à l’atome", [["à l’atome, pas au satellite", "C’est l’inverse : elle prévoit bien le satellite, mais pas les niveaux de l’atome.", "domaines échangés"], ["ni au satellite, ni à l’atome", "Le mouvement d’un satellite suit très bien les lois de Newton.", "mécanique de Newton jugée fausse partout"], ["au satellite et à l’atome", "Elle n’explique pas les niveaux d’énergie de l’atome.", "Newton prévoirait déjà des niveaux"]], "le domaine de la mécanique de Newton"],
];
const DOM = { uv: "ultraviolet", vis: "visible", ir: "infrarouge" };
const domaine = (l) => (l < 400 ? "uv" : l > 800 ? "ir" : "vis");

const GABARITS = [
  /* 1 : les deux forces, et ce que Newton prévoit */
  {
    id: "at-cours",
    titre: "Deux forces dans l’atome",
    niveau: 1,
    capacites: capa(1, 2, 3),
    erreurs: ["sens de la force électrostatique", "1/r pris pour 1/r²", "charges ajoutées", "charge sans son carré", "rapport des forces lié à la distance", "Newton prévoirait déjà des niveaux", "énergie de l’atome supposée continue", "le prisme choisirait les couleurs", "mécanique de Newton jugée fausse partout", "domaines échangés"],
    gen(h) {
      const paire = h.pick([["deux protons", 1], ["deux électrons", 1], ["un proton et un électron", -1]]), rep = paire[1] > 0, r = h.int(4, 19) / 2, k = h.pick([2, 3, 4, 5]);
      const F = (9e9 * 1.6e-19 ** 2) / (r * 1e-11) ** 2, S = rep ? "répulsive" : "attractive", A = rep ? "attractive" : "répulsive", c = h.pick(COURS);
      return {
        enonce: `<p>On étudie ${paire[0]}, à la distance $r=${f2(r, 1)}\\times10^{-11}${M}$.</p><p>Données : $k=9{,}0\\times10^{9}$ (SI) ; $e=1{,}60\\times10^{-19}${u("C")}$.</p>`,
        questions: [
          qcm(h, "La force électrostatique entre ces deux particules est…", `${S}, de valeur $k\\,\\dfrac{e^2}{r^2}$`, [
            [`${A}, de valeur $k\\,\\dfrac{e^2}{r^2}$`, "L’expression est juste. Compare les signes des deux charges.", "sens de la force électrostatique"],
            [`${S}, de valeur $k\\,\\dfrac{e^2}{r}$`, "Le sens est juste. La distance est au carré.", "1/r pris pour 1/r²"],
            [`${A}, de valeur $k\\,\\dfrac{2e}{r^2}$`, "Compare les signes des deux charges. Et les charges se multiplient, elles ne s’ajoutent pas.", "charges ajoutées"]], "la force électrostatique"),
          nombre("Calculer la valeur de cette force.", F, TOL, "N", "Mets $e$ au carré, et $r$ aussi.", [[(9e9 * 1.6e-19 ** 2) / (r * 1e-11), "Tu as oublié le carré de la distance.", "1/r pris pour 1/r²"], [(9e9 * 1.6e-19) / (r * 1e-11) ** 2, "Tu as oublié le carré de la charge.", "charge sans son carré"]], "la valeur de la force électrostatique"),
          qcm(h, `On multiplie la distance entre un proton et un électron par ${k}. La force électrostatique et la gravitation sont divisées…`, `par ${k * k} toutes les deux`, [
            [`par ${k} toutes les deux`, "Les deux forces dépendent du carré de la distance.", "1/r pris pour 1/r²"], [`par ${k * k} et par ${k}, dans cet ordre`, "La gravitation dépend aussi du carré de la distance. Le rapport des deux forces ne change donc pas.", "rapport des forces lié à la distance"], [`par ${k} et par ${k * k}, dans cet ordre`, "La force électrostatique dépend aussi du carré de la distance. Le rapport des deux forces ne change donc pas.", "rapport des forces lié à la distance"]], "les deux forces quand la distance change"),
          qcm(h, c[0], c[1], c[2], c[3]),
        ],
        correction: [
          { t: `Deux charges ${rep ? "de même signe se repoussent" : "de signes contraires s’attirent"}.` },
          { tex: `F=k\\,\\dfrac{e^2}{r^2}=\\dfrac{9{,}0\\times10^{9}\\times(1{,}60\\times10^{-19})^2}{(${f2(r, 1)}\\times10^{-11})^2}${sci(F)}${N}` },
          { t: `Les deux forces sont en $\\dfrac{1}{r^2}$ : elles sont toutes les deux divisées par ${k * k}, et leur rapport ne change pas.` },
          { t: "Newton permet toutes les distances, donc toutes les énergies. L’atome, lui, n’a que certains niveaux : d’où les raies. La mécanique de Newton reste juste pour un satellite." },
        ],
      };
    },
  },

  /* 2 : l'énergie d'un photon (formes : PC 2013 N, PC 2015 N, SM 2015 R, SM 2017 N) */
  {
    id: "at-planck",
    titre: "L’énergie d’un photon",
    niveau: 1,
    capacites: capa(4),
    erreurs: ["nm non convertis", "relation de Planck retournée", "eV et J confondus", "ν et λ confondues"],
    gen(h) {
      const depuisL = h.pick([true, false]);
      if (depuisL) {
        const l = h.int(30, 160) * 5, lam = l * 1e-9, nu = C / lam, E = H * nu, e = E / EV;
        return {
          enonce: `<p>Une source émet une lumière de longueur d’onde $\\lambda=${l}${NM}$ dans le vide.</p><p>${DON}</p>`,
          questions: [
            nombre("Calculer la fréquence $\\nu$ de cette lumière.", nu, TOL, "Hz", "Quelle relation lie $\\lambda$, $\\nu$ et $c$ ? Mets $\\lambda$ en mètres.", [[C / l, "Mets $\\lambda$ en mètres : $1\\ \\mathrm{nm}=10^{-9}\\ \\mathrm{m}$.", "nm non convertis"], [C * lam, "On divise $c$ par $\\lambda$.", "ν et λ confondues"], [lam / C, "C’est l’inverse de la fréquence.", "ν et λ confondues"]], "la fréquence d’une lumière"),
            nombre("Calculer l’énergie d’un photon, en joules.", E, TOL, "J", "Utilise la fréquence trouvée.", [[H * lam, "Tu as multiplié $h$ par $\\lambda$ : c’est la fréquence qu’il faut.", "ν et λ confondues"], [H / nu, "On multiplie $h$ par $\\nu$.", "relation de Planck retournée"], [E * 1e-9, "Mets $\\lambda$ en mètres.", "nm non convertis"], [e, "C’est la valeur en électronvolts.", "eV et J confondus"]], "l’énergie d’un photon, en joules"),
            nombre("Exprimer cette énergie en électronvolts.", e, TOL, "eV", "Combien de joules vaut un électronvolt ?", [[E * EV, "Pour passer des joules aux électronvolts, on divise.", "eV et J confondus"], [E, "C’est la valeur en joules.", "eV et J confondus"]], "passer des joules aux électronvolts"),
          ],
          correction: [
            { tex: `\\nu=\\dfrac{c}{\\lambda}=\\dfrac{3{,}00\\times10^{8}}{${l}\\times10^{-9}}${sci(nu)}${HZ}` },
            { tex: `E=h\\,\\nu=\\dfrac{h\\,c}{\\lambda}${sci(E)}${J}` },
            { tex: `E=\\dfrac{${nu0(E)}}{1{,}602\\times10^{-19}}${eg(e)}${EVu}`, r: "$1\\ \\mathrm{eV}=1{,}602\\times10^{-19}\\ \\mathrm{J}$" },
          ],
        };
      }
      const e = h.int(16, 124) / 10, E = e * EV, nu = E / H, lam = C / nu;
      return {
        enonce: `<p>Un atome émet un photon d’énergie $\\Delta E=${f2(e, 1)}${EVu}$.</p><p>${DON}</p>`,
        questions: [
          nombre("Exprimer cette énergie en joules.", E, TOL, "J", "Combien de joules vaut un électronvolt ?", [[e / EV, "Pour passer des électronvolts aux joules, on multiplie.", "eV et J confondus"], [e, "C’est la valeur en électronvolts.", "eV et J confondus"]], "passer des électronvolts aux joules"),
          nombre("Calculer la fréquence du rayonnement.", nu, TOL, "Hz", "Utilise l’énergie en joules.", [[e / H, "Mets l’énergie en joules.", "eV et J confondus"], [H / E, "On divise l’énergie par $h$.", "relation de Planck retournée"], [E * H, "On divise l’énergie par $h$.", "relation de Planck retournée"]], "la fréquence d’un photon"),
          nombre("Calculer sa longueur d’onde dans le vide, en nanomètres.", lam * 1e9, TOL, "nm", "$\\lambda$ sort d’abord en mètres.", [[lam, "C’est la valeur en mètres.", "nm non convertis"], [1e9 * nu / C, "On divise $c$ par $\\nu$.", "ν et λ confondues"], [(H * C) / e * 1e9, "Mets l’énergie en joules.", "eV et J confondus"]], "la longueur d’onde d’un photon"),
        ],
        correction: [
          { tex: `\\Delta E=${f2(e, 1)}\\times1{,}602\\times10^{-19}${sci(E)}${J}` },
          { tex: `\\nu=\\dfrac{\\Delta E}{h}${sci(nu)}${HZ}` },
          { tex: `\\lambda=\\dfrac{c}{\\nu}${sci(lam)}${M}`, r: `soit environ ${String(Number((lam * 1e9).toPrecision(3))).replace(".", ",")} nm` },
        ],
      };
    },
  },

  /* 3 : une transition de l'hydrogène */
  {
    id: "at-transition",
    titre: "Une transition de l’hydrogène",
    niveau: 2,
    capacites: capa(4, 5),
    erreurs: ["énergies ajoutées", "énergie d’un niveau prise pour un écart", "eV et J confondus", "nm non convertis", "domaine mal placé", "émission et absorption échangées", "signe de l’écart"],
    gen(h) {
      const n = h.pick([1, 1, 2, 2, 3]), m = h.int(n + 1, 6), dE = r2(HY[m - 1] - HY[n - 1]), lam = nmDe(dE), d = domaine(lam), monte = h.pick([true, false]), dep = monte ? n : m, arr = monte ? m : n, inv = "émission et absorption échangées";
      const SENS = [["émet un photon : son énergie diminue", false], ["absorbe un photon : son énergie augmente", true], ["émet un photon : son énergie augmente", null], ["absorbe un photon : son énergie diminue", null]];
      const FB = { uv: "La longueur d’onde est plus petite que 400 nm.", vis: "La longueur d’onde est entre 400 nm et 800 nm.", ir: "La longueur d’onde est plus grande que 800 nm." };
      return {
        enonce: `<p>Un atome d’hydrogène passe du niveau $n=${dep}$ au niveau $n=${arr}$. Voici ses premiers niveaux d’énergie.</p>${echH()}<p>${DON} Le visible va de 400 nm à 800 nm ; en dessous, c’est l’ultraviolet, au-dessus, l’infrarouge.</p>`,
        questions: [
          qcm(h, "Pendant cette transition, l’atome…", SENS.find((x) => x[1] === monte)[0], SENS.filter((x) => x[1] !== monte).map(([t, k]) => [t, k === null ? "Émettre un photon, c’est perdre son énergie. L’absorber, c’est la gagner." : "Compare l’énergie de départ et l’énergie d’arrivée, avec leurs signes.", inv]), "émission ou absorption"),
          nombre("Calculer l’énergie de ce photon, en électronvolts.", dE, FIN, "eV", "Soustrais les deux énergies, avec leurs signes.", [[-HY[m - 1] - HY[n - 1], "Tu as ajouté les deux énergies : il faut leur écart.", "énergies ajoutées"], [-HY[n - 1], "C’est l’énergie d’un seul niveau : il faut l’écart entre les deux.", "énergie d’un niveau prise pour un écart"], [-HY[m - 1], "C’est l’énergie d’un seul niveau : il faut l’écart entre les deux.", "énergie d’un niveau prise pour un écart"], [-dE, "Le bon écart. Mais l’énergie du photon est positive.", "signe de l’écart"]], "l’énergie du photon d’une transition"),
          nombre("Calculer la longueur d’onde de ce photon, en nanomètres.", lam, TOL, "nm", "Mets l’énergie en joules avant de diviser.", [[lam * 1e-9, "C’est la valeur en mètres.", "nm non convertis"], [((H * C) / dE) * 1e9, "Mets l’énergie en joules.", "eV et J confondus"], [(H * C) / dE, "Mets l’énergie en joules.", "eV et J confondus"], [nmDe(-HY[m - 1] - HY[n - 1]), "Tu as ajouté les deux énergies.", "énergies ajoutées"], [nmDe(-HY[n - 1]), "Tu as pris l’énergie d’un seul niveau.", "énergie d’un niveau prise pour un écart"]], "la longueur d’onde d’une transition"),
          qcm(h, "Ce rayonnement est dans le domaine…", DOM[d], Object.keys(DOM).filter((x) => x !== d).map((x) => [DOM[x], FB[d], "domaine mal placé"]), "le domaine d’un rayonnement"),
        ],
        correction: [
          { t: monte ? "L’énergie de l’atome augmente : il absorbe un photon." : "L’énergie de l’atome diminue : il émet un photon." },
          { tex: `\\Delta E=${eT(HY[m - 1])}-(${eT(HY[n - 1])})=${f2(dE)}${EVu}`, r: "l’écart entre les deux niveaux" },
          { tex: `\\lambda=\\dfrac{h\\,c}{\\Delta E}=\\dfrac{6{,}63\\times10^{-34}\\times3{,}00\\times10^{8}}{${f2(dE)}\\times1{,}602\\times10^{-19}}${sci(lam * 1e-9)}${M}`, r: `soit environ ${String(Number(lam.toPrecision(3))).replace(".", ",")} nm` },
          { t: `${FB[d]} C’est le domaine ${DOM[d]}.` },
        ],
      };
    },
  },

  /* 4 : un photon absorbé ou non (forme : SM 2013 R, question 1) */
  {
    id: "at-photon",
    titre: "Un photon arrive sur un atome",
    niveau: 2,
    capacites: capa(2, 4),
    erreurs: ["énergie ajoutée avec le mauvais signe", "énergie du photon prise pour un niveau", "photon trop riche absorbé", "photon trop pauvre absorbé", "photon absorbé sans changer de niveau", "niveau mal lu", "absorption refusée à tort", "énergie d’un niveau prise pour un écart", "énergies ajoutées"],
    gen(h) {
      const oui = h.pick([true, false]), k = h.int(2, 5);
      const e = oui ? r2(HY[k - 1] - HY[0]) : h.pick([1.51, 3.4, 9, 9.8, 10.8, 11, 11.5, 12.4]), at = r2(HY[0] + e), sous = HY.filter((x) => x < at - 0.005).length;
      const abs1 = "Il est absorbé, l’atome reste à $n=1$.", non = "Il n’est pas absorbé, l’atome reste à $n=1$.", va = (n) => `Il est absorbé, l’atome passe à $n=${n}$.`;
      const nv = NIV.find((l) => Math.abs(-l.E - e) < 0.006), leurre = nv ? nv.n : sous >= 2 ? sous : 2, pauvre = !nv && sous < 2;
      const faux = oui
        ? [[va(k === 2 ? 3 : k - 1), "Compare l’énergie atteinte à celle de chaque niveau.", "niveau mal lu"], [non, "L’énergie atteinte est celle d’un niveau : l’absorption est possible.", "absorption refusée à tort"], [abs1, "Absorber un photon, c’est gagner son énergie : l’atome change de niveau.", "photon absorbé sans changer de niveau"]]
        : [[va(leurre), nv ? `${frN(-e)} eV est l’énergie du niveau ${leurre}, pas l’énergie qu’il faut pour y monter.` : pauvre ? "Il manque de l’énergie pour atteindre ce niveau." : "L’énergie atteinte n’est pas celle de ce niveau. L’atome ne garde pas une partie du photon.", nv ? "énergie du photon prise pour un niveau" : pauvre ? "photon trop pauvre absorbé" : "photon trop riche absorbé"], [va(leurre + 1), "L’énergie atteinte n’est pas celle de ce niveau.", "niveau mal lu"], [abs1, "Absorber un photon, c’est gagner son énergie : l’atome change de niveau.", "photon absorbé sans changer de niveau"]];
      const a = h.pick([2, 3]), b = h.int(a + 1, 6), d = r2(HY[b - 1] - HY[a - 1]);
      return {
        enonce: `<p>Un atome d’hydrogène est dans son état fondamental. Il reçoit un photon d’énergie $${f2(e)}${EVu}$.</p>${echH()}`,
        questions: [
          nombre("Si l’atome absorbait ce photon, quelle serait l’énergie de l’atome ?", at, { abs: 0.02 }, "eV", "L’atome gagne toute l’énergie du photon. De quelle valeur part-il ?", [[-13.6 - e, "L’atome gagne de l’énergie : son énergie augmente.", "énergie ajoutée avec le mauvais signe"], [-at, "Attention au signe : cette énergie est encore négative.", "énergie ajoutée avec le mauvais signe"], [e, "C’est l’énergie du photon. Ajoute-la à celle de l’atome.", "énergie du photon prise pour un niveau"], [-e, "Ajoute l’énergie du photon à celle de l’état fondamental.", "énergie du photon prise pour un niveau"]], "l’énergie de l’atome après absorption"),
          qcm(h, "Que devient ce photon ?", oui ? va(k) : non, faux, "un photon absorbé ou non"),
          nombre(`Un autre atome est au niveau $n=${a}$. Quelle énergie doit avoir un photon pour le faire passer à $n=${b}$ ?`, d, FIN, "eV", "Quel est l’écart entre ces deux niveaux ?", [[-HY[b - 1] - HY[a - 1], "Tu as ajouté les deux énergies : il faut leur écart.", "énergies ajoutées"], [-HY[b - 1], "C’est l’énergie d’un seul niveau : il faut l’écart.", "énergie d’un niveau prise pour un écart"], [-HY[a - 1], "C’est l’énergie d’un seul niveau : il faut l’écart.", "énergie d’un niveau prise pour un écart"], [r2(HY[b - 1] - HY[0]), "Cet atome ne part pas de l’état fondamental.", "niveau mal lu"]], "l’énergie qu’il faut pour monter"),
        ],
        correction: [
          { tex: `-13{,}6+${f2(e)}=${f2(at)}${EVu}` },
          { t: oui ? `C’est l’énergie du niveau $n=${k}$ : l’atome absorbe le photon et passe de $n=1$ à $n=${k}$.` : "Aucun niveau n’a cette énergie : le photon n’est pas absorbé, l’atome reste dans son état fondamental." },
          { tex: `${eT(HY[b - 1])}-(${eT(HY[a - 1])})=${f2(d)}${EVu}`, r: `de $n=${a}$ à $n=${b}$` },
        ],
      };
    },
  },

  /* 5 : retrouver les deux niveaux (formes : SM 2013 R question 3, SM 2017 N) */
  {
    id: "at-identifier",
    titre: "Retrouver une transition",
    niveau: 3,
    capacites: capa(2, 4, 5),
    erreurs: ["nm non convertis", "eV et J confondus", "émission qui monte", "écart voisin"],
    gen(h) {
      const neon = h.pick([true, false]), L = neon ? S17.niv.map((l) => l.E) : HY, prs = [];
      for (let a = 0; a < L.length; a++) for (let b = a + 1; b < L.length; b++) prs.push({ a, b, d: r2(L[b] - L[a]) });
      const seul = (p) => prs.every((q) => q === p || Math.abs(q.d / p.d - 1) > 0.015);
      const p = h.pick(prs.filter((q) => seul(q) && (neon ? q.d > 1 : q.a < 3 && q.d > 0.6))), l = Math.round(nmDe(p.d) * (nmDe(p.d) < 200 ? 10 : 1)) / (nmDe(p.d) < 200 ? 10 : 1);
      const e = eDe(l * 1e-9), nom = (b, a) => (neon ? `de $${f2(L[b])}${EVu}$ à $${f2(L[a])}${EVu}$` : `de $n=${b + 1}$ à $n=${a + 1}$`);
      const autres = prs.filter((q) => q !== p), proche = [...autres].sort((x, y) => Math.abs(x.d - p.d) - Math.abs(y.d - p.d))[0], x = h.pick([proche, h.pick(autres.filter((q) => q !== proche && (q.b === p.b || q.a === p.a)))]);
      return {
        enonce: `<p>${neon ? "Un atome de néon" : "Un atome d’hydrogène"} émet un rayonnement de longueur d’onde $\\lambda=${netT(l)}${NM}$ dans le vide.</p>${neon ? echNe() : echH()}<p>${DON}</p>`,
        questions: [
          nombre("Calculer l’énergie du photon, en électronvolts, avec deux décimales.", e, FIN, "eV", "Calcule-la d’abord en joules, avec $\\lambda$ en mètres.", [[e * EV, "C’est la valeur en joules.", "eV et J confondus"], [e * EV * EV, "Pour passer des joules aux électronvolts, on divise.", "eV et J confondus"], [e * 1e-9, "Mets $\\lambda$ en mètres.", "nm non convertis"]], "l’énergie d’un photon, en électronvolts"),
          qcm(h, "L’atome est passé…", nom(p.b, p.a), [
            [nom(p.a, p.b), "L’écart est le bon. Mais l’atome émet : son énergie diminue.", "émission qui monte"],
            [nom(x.b, x.a), `Cet écart vaut $${f2(x.d)}${EVu}$.`, "écart voisin"],
            [nom(x.a, x.b), `Cet écart vaut $${f2(x.d)}${EVu}$. Et l’atome émet : son énergie diminue.`, "écart voisin"]], "retrouver les deux niveaux"),
        ],
        correction: [
          { tex: `E=\\dfrac{h\\,c}{\\lambda}=\\dfrac{6{,}63\\times10^{-34}\\times3{,}00\\times10^{8}}{${netT(l)}\\times10^{-9}}${sci(e * EV)}${J}` },
          { tex: `E\\approx ${f2(e)}${EVu}`, r: "on divise par $1{,}602\\times10^{-19}$" },
          { tex: `${neon ? f2(L[p.b]) : eT(L[p.b])}-${neon ? f2(L[p.a]) : `(${eT(L[p.a])})`}=${f2(p.d)}${EVu}`, r: "le seul écart qui convient" },
          { t: `L’atome émet, donc il descend : il passe ${nom(p.b, p.a)}.` },
        ],
      };
    },
  },

  /* 6 : lire un spectre */
  {
    id: "at-spectre",
    titre: "Lire un spectre",
    niveau: 2,
    capacites: capa(2, 4, 5),
    erreurs: ["graduation mal lue", "eV et J confondus", "nm non convertis", "émission et absorption échangées", "raie attribuée sans comparer les écarts"],
    gen(h) {
      const sombre = h.pick([true, false]), hyd = RAIES.map((r) => Math.round(r.lam * 1e9)), autre = [463, 512, 526, 541, 557, 572, 588, 603, 617, 689];
      const cas = h.pick(["A", "B", "AB", "O"]), hs = h.melange(hyd), as = h.melange(autre), lA = cas === "B" || cas === "O" ? as[0] : hs[0], lB = cas === "A" ? as[0] : cas === "B" ? hs[0] : cas === "O" ? as[1] : hs[1];
      const eA = eDe(lA * 1e-9), eB = eDe(lB * 1e-9), T = { A: "la raie A seulement", B: "la raie B seulement", AB: "la raie A et la raie B", O: "aucune des deux raies" };
      const visE = [3, 4, 5, 6].map((m) => r2(HY[m - 1] - HY[1])), act = sombre ? "absorbe un photon et monte" : "émet un photon et descend";
      const F = [["émet un photon et descend", "Une raie sombre, c’est une lumière qui manque : où est-elle passée ?"], ["absorbe un photon et monte", "Une raie brillante, c’est une lumière qui sort du gaz."], ["émet un photon et monte", "Émettre, c’est perdre de l’énergie."], ["absorbe un photon et descend", "Absorber, c’est gagner de l’énergie."]].filter((x) => x[0] !== act);
      return {
        enonce: `<p>${sombre ? "Une lumière blanche traverse un gaz chaud. À la sortie, deux raies sombres apparaissent, A et B." : "Une lampe contient un gaz. Son spectre montre deux raies brillantes, A et B."} Valeurs calculées pour l’exercice.</p>${spectre([["A", lA], ["B", lB]], sombre, "Spectre gradué en nanomètres, de 400 à 700, avec deux raies A et B")}<p>Premiers niveaux de l’hydrogène : ${NIV.map((l) => `$${eT(l.E)}$`).join(" ; ")} (en eV).</p><p>${DON}</p>`,
        questions: [
          nombre("Lire la longueur d’onde de la raie A.", lA, { abs: 5 }, "nm", "Une petite graduation vaut 10 nm.", [[lB, "C’est la raie B.", "graduation mal lue"], [lA + 10, "Compte les petites graduations : chacune vaut 10 nm.", "graduation mal lue"], [lA - 10, "Compte les petites graduations : chacune vaut 10 nm.", "graduation mal lue"]], "lire une longueur d’onde"),
          nombre("En déduire l’énergie des photons de la raie A, en électronvolts.", eA, CL, "eV", "Mets la longueur d’onde en mètres, et passe par les joules.", [[eA * EV, "C’est la valeur en joules.", "eV et J confondus"], [eA * 1e-9, "Mets la longueur d’onde en mètres.", "nm non convertis"], [eB, "Tu as pris la raie B.", "graduation mal lue"]], "l’énergie d’un photon lu sur un spectre"),
          qcm(h, `Pour donner la raie A, un atome du gaz…`, act, F.map(([t, fb]) => [t, fb, "émission et absorption échangées"]), "raie sombre ou raie brillante"),
          qcm(h, "L’hydrogène peut donner…", T[cas], Object.keys(T).filter((x) => x !== cas).map((x) => [T[x], "Pour chaque raie, compare l’énergie du photon aux écarts avec le niveau $n=2$.", "raie attribuée sans comparer les écarts"]), "reconnaître l’hydrogène"),
        ],
        correction: [
          { tex: `\\lambda_A\\approx${lA}${NM}\\qquad E_A=\\dfrac{h\\,c}{\\lambda_A}\\approx ${nu0(eA * EV)}${J}`, r: `soit environ $${f2(eA)}${EVu}$, en divisant par $1{,}602\\times10^{-19}$` },
          { tex: `\\lambda_B\\approx${lB}${NM}\\qquad E_B=\\dfrac{h\\,c}{\\lambda_B}\\approx ${nu0(eB * EV)}${J}`, r: `soit environ $${f2(eB)}${EVu}$, en divisant par $1{,}602\\times10^{-19}$` },
          { t: sombre ? "Une raie sombre : la lumière est absorbée, l’atome gagne de l’énergie et monte." : "Une raie brillante : la lumière est émise, l’atome perd de l’énergie et descend." },
          { t: `Les écarts visibles de l’hydrogène, avec le niveau $n=2$ : ${visE.map((x) => `$${f2(x)}$`).join(" ; ")} (en eV). Aux erreurs de lecture près, l’hydrogène ${cas === "O" ? "ne peut" : "peut"} donner ${T[cas]}.` },
        ],
      };
    },
  },
];

export const EXERCICES = GABARITS.map((e) => ({ ...e, gen(h) { let x; for (let i = 0; i < 400; i++) { trop = 0; x = e.gen(h); if (!trop) break; } return insecable({ ...x, correction: x.correction.map((c) => (c.tex ? { ...c, tex: groupe(c.tex) } : c)) }); } }));
