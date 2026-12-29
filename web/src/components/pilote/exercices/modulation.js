// @ts-nocheck
/**
 * Les 7 gabarits d'exercices de la leçon « Ondes électromagnétiques et modulation d'amplitude » (V3, plan :
 * docs/refonte/specs/modulation.md §8). Format : voir modele.js. Chaque réponse est calculée ici ; le vérificateur
 * (scripts/pilotes-exercices.mjs) rejoue des centaines de tirages. Un leurre calculé qui retombe sur la bonne réponse
 * (à deux tolérances près) est retiré du tirage (`pieges`) ; les tirages où deux grandeurs de natures différentes ont le
 * même chiffre sont REJETÉS (`tire`) : la règle B3, « un leurre mène toujours à un résultat faux ».
 *
 * Capacités : les mêmes identifiants (1.3.4.1 à 1.3.4.19) en PC et en SM ; le cadre SVT n'a pas ce chapitre, aucun gabarit n'est
 * proposé en SVT. Tolérances : calcul depuis des valeurs imprimées 2 % (couvre π² = 10 contre 9,87 : 1,3 %) ; lecture d'un écran à
 * divisions : extrema et débuts de période sur des traits ou des demi-traits, donc exacte, et toute valeur calculée depuis une
 * lecture hérite de 5 %. Aucune question ne redonne une valeur qu'une question précédente fait trouver.
 *
 * Niveaux du cadre : R ressources (formules, relations), E démarche expérimentale (documents), P résolution de problème.
 * Notations : F_p, f_s, u_s ; une fois sur quatre la variante F, f, u_S des sujets 2015 N et 2025 R (gabarit 2).
 * Non repris des plans : l'écran « 1div » seul et la double flèche sur deux carreaux (gabarit 3) ; le dessin des quatre
 * dispositions de récepteur du gabarit 7 (les rôles se posent par les constituants, comme dans les sujets).
 */
import { frTex, sciTex } from "./nombre.js";
import { simulerUc, PI2 as PI2_LECON } from "../modulation-outils.js";

/** identifiants du référentiel : 1.3.4.x, les mêmes dans PC et SM */
const C = (...r) => r.flatMap((x) => [`pc-pc ${x}`, `pc-sm ${x}`]);
const TOL = { rel: 0.02 }, LU = { rel: 0.05 };

/** retire les pièges qui tombent dans la tolérance de la bonne réponse (ou qui se répètent) */
function pieges(rep, tol, liste) {
  const seuil = tol.abs !== undefined ? tol.abs : Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= Math.max(2 * seuil, Math.abs(rep) * 0.02, 1e-12)) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= Math.max(Math.abs(q.v) * 0.02, 1e-12))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) { let t = f(); for (let i = 0; i < 400 && !ok(t); i++) t = f(); return t; }
const m = (s) => `\\mathrm{${s}}`;
const sci = (x, c = 2) => sciTex(x, c);
/** un nombre à d décimales au plus, sans zéros inutiles : 2,5 ; 12 ; 0,25 */
const nb = (x, d = 3) => frTex(Number(x.toFixed(d)), Math.min(d, (String(Number(x.toFixed(d))).split(".")[1] || "").length));
/** le même, pour un texte hors formule */
const tx = (x, d = 3) => String(Number(x.toFixed(d))).replace(".", ",");
const qcm = (h, q, ok, faux, sujet) => ({ type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map((f) => ({ t: f.t, fb: f.fb, erreur: f.erreur }))]) });
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pg, sujet });
/** n chiffres significatifs, hors formule */
const sg = (x, n = 3) => String(Number(x.toPrecision(n))).replace(".", ",");
const sgM = (x, n = 3) => sg(x, n).replace(",", "{,}");   // dans une formule : la virgule décimale sans espace de KaTeX
const prox = (a, b, rel = 0.03) => Math.abs(a - b) <= rel * Math.max(Math.abs(a), Math.abs(b));
/** une valeur avec son préfixe : [valeur, unité] pour des hertz */
const fU = (x) => (x >= 1e6 ? `${nb(x / 1e6, 3)}\\ ${m("MHz")}` : x >= 1e3 ? `${nb(x / 1e3, 3)}\\ ${m("kHz")}` : `${nb(x, 3)}\\ ${m("Hz")}`);
const tU = (t) => (t >= 1 ? `${nb(t, 3)}\\ ${m("s")}` : t >= 1e-3 ? `${nb(t * 1e3, 3)}\\ ${m("ms")}` : `${nb(t * 1e6, 3)}\\ ${m("\\mu s")}`);
const cU = (c) => (c >= 1e-6 ? `${nb(c * 1e6, 3)}\\ ${m("\\mu F")}` : c >= 1e-9 ? `${nb(c * 1e9, 3)}\\ ${m("nF")}` : `${nb(c * 1e12, 3)}\\ ${m("pF")}`);
const lU = (l) => (l >= 1 ? `${nb(l, 3)}\\ ${m("H")}` : `${nb(l * 1e3, 3)}\\ ${m("mH")}`);
const rU = (r) => (r >= 1e6 ? `${nb(r / 1e6, 3)}\\ ${m("M\\Omega")}` : r >= 1e3 ? `${nb(r / 1e3, 3)}\\ ${m("k\\Omega")}` : `${nb(r, 3)}\\ ${m("\\Omega")}`);
const UV = m("m\\cdot s^{-1}");
/** la lettre d'une variante de notation : F_p, f_s, u_s (sujets 2017 N, 2021 N) ou F, f, u_S (2015 N, 2025 R) */
const NOT = (variante) => (variante ? { Fp: "F", fs: "f", us: "u_S", TpT: "T_F", TsT: "T_f" } : { Fp: "F_p", fs: "f_s", us: "u_s", TpT: "T_p", TsT: "T_s" });

/* ---------- les figures : des écrans à divisions, des jetons de couleur seulement ---------- */
const GRIS = "var(--color-text-secondary)", ENCRE = "var(--color-text-primary)", SIGNAL = "var(--color-signal)";
const f1 = (x) => Number(x.toFixed(2)).toString().replace(".", ",");
const ln = (x1, y1, x2, y2, o = 1, w = 1, c = GRIS, extra = "") => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" ${extra}/>`;
const txt = (x, y, s, a = "middle", c = ENCRE, fs = 15) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" font-size="${fs}" fill="${c}">${s}</text>`;
const svg = (w, h, aria, corps) => `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}" style="max-width:${w}px;display:block;margin:8px 0">${corps}</svg>`;
/** une grille nx × ny, centrée en hauteur, de côté dx × dy pixels, d'origine (x0, y0) */
function grille(x0, y0, nx, ny, dx, dy, milieu = true) {
  let g = `<rect x="${x0}" y="${y0}" width="${nx * dx}" height="${ny * dy}" fill="none" stroke="${GRIS}" stroke-width="1.6"/>`;
  for (let i = 1; i < nx; i++) g += ln(x0 + i * dx, y0, x0 + i * dx, y0 + ny * dy, 0.7, 0.8, GRIS, 'stroke-dasharray="2 4"');
  for (let j = 1; j < ny; j++) g += ln(x0, y0 + j * dy, x0 + nx * dx, y0 + j * dy, milieu && j === ny / 2 ? 1 : 0.7, milieu && j === ny / 2 ? 1.6 : 0.8, GRIS, milieu && j === ny / 2 ? "" : 'stroke-dasharray="2 4"');
  return g;
}
/** une trace : y(x) en divisions (x de 0 à nx), n points */
function trace(x0, yc, dx, dy, nx, f, n = 700, c = ENCRE, w = 1.8) {
  let d = "";
  for (let i = 0; i <= n; i++) { const x = (nx * i) / n; d += `${i ? "L" : "M"}${(x0 + x * dx).toFixed(1)} ${(yc - f(x) * dy).toFixed(1)}`; }
  return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
}
/** l'écran de la forme 2023 N (12 × 8, axes non chiffrés, repère en L) ou de la forme à coin d'étalonnage (10 × 8) */
function ecran({ L, f, Ts = 10, sensV, baseMs, aria, n = 900 }) {
  const nx = L ? 12 : 10, ny = 8, dx = L ? 46 : 56, dy = 34, x0 = 14, y0 = 14, yc = y0 + (ny * dy) / 2;
  let g = grille(x0, y0, nx, ny, dx, dy) + trace(x0, yc, dx, dy, nx, f, n);
  if (L) {
    // le repère : au-dessus d'un resserrement, à 3 divisions de l'axe, hors du tracé ; deux flèches d'une division
    const px = x0 + Math.floor(Ts <= 6 ? 1.5 * Ts : Ts / 2) * dx, py = yc - 3 * dy;
    g += ln(px, py, px, py - dy + 3, 1, 2.2, ENCRE) + ln(px, py, px + dx - 3, py, 1, 2.2, ENCRE);
    g += `<path d="M${px - 4} ${py - dy + 11} L${px} ${py - dy + 2} L${px + 4} ${py - dy + 11}" fill="none" stroke="${ENCRE}" stroke-width="2"/><path d="M${px + dx - 11} ${py - 4} L${px + dx - 2} ${py} L${px + dx - 11} ${py + 4}" fill="none" stroke="${ENCRE}" stroke-width="2"/>`;
    g += txt(px - 6, py - dy / 2 + 6, `${f1(sensV)} V`, "end", ENCRE, 19) + txt(px + 4, py - 8, `${f1(baseMs)} ms`, "start", ENCRE, 19);
    g += txt(x0 - 4, yc + 6, "0", "end", ENCRE, 18);
  } else g += txt(x0 + nx * dx, y0 + ny * dy + 24, `${f1(sensV)} V · ${f1(baseMs)} ms par division`, "end", ENCRE, 19);
  return svg(x0 + nx * dx + 8, y0 + ny * dy + 34, aria, g);
}

/* =====================================================================================================
   Les gabarits
   ===================================================================================================== */
export const EXERCICES = [
  /* 1 : l'onde électromagnétique (R, niveau 1) : le vide, l'énergie, c, la fréquence d'une antenne à l'autre, la lumière */
  {
    id: "em-onde",
    titre: "Une onde électromagnétique : milieu, vitesse, fréquence",
    niveau: 1,
    capacites: C("1.3.4.2", "1.3.4.3", "1.3.4.4", "1.3.4.5", "1.3.4.7", "1.3.4.8"),
    erreurs: ["l’onde électromagnétique supposée avoir besoin d’un milieu", "le son supposé se propager dans le vide", "l’onde électromagnétique supposée sans énergie, ou porteuse de matière", "célérité du son prise pour celle d’une onde électromagnétique", "c écrite en km·s⁻¹ au lieu de m·s⁻¹", "fréquence et amplitude confondues", "le récepteur ou l’antenne supposé imposer sa fréquence", "antenne supposée seulement émettrice ou réceptrice", "la lumière supposée non électromagnétique", "km, kHz ou MHz non convertis", "relation du retard renversée (c/d)", "λ = c·F au lieu de c/F"],
    gen(h) {
      const F = h.pick([162e3, 540e3, 1.0e6, 100e6]);
      const POOL = [
        { g: "milieu", sujet: "le milieu de propagation d’une onde électromagnétique", q: "Une onde électromagnétique se propage…", ok: "dans le vide, comme dans l’air",
          faux: [{ t: "seulement dans un milieu matériel", fb: "Tu penses qu’une onde a toujours besoin d’un milieu. Une onde mécanique en a besoin ; une onde électromagnétique se propage aussi dans le vide.", erreur: "l’onde électromagnétique supposée avoir besoin d’un milieu" }, { t: "seulement dans l’air", fb: "L’air n’est pas nécessaire : la lumière du Soleil traverse le vide et nous parvient.", erreur: "l’onde électromagnétique supposée avoir besoin d’un milieu" }] },
        { g: "son", sujet: "le son et le vide", q: "« Le son, comme la lumière, se propage dans le vide. » Cette affirmation est…", ok: "fausse : le son est une onde mécanique",
          faux: [{ t: "vraie : toutes les ondes se propagent dans le vide", fb: "Seules les ondes électromagnétiques se propagent sans milieu. Une onde mécanique a besoin d’un milieu matériel.", erreur: "le son supposé se propager dans le vide" }, { t: "vraie, mais le son y est plus lent", fb: "Sans milieu, il n’y a rien pour transmettre la perturbation sonore : le son ne se propage pas du tout.", erreur: "le son supposé se propager dans le vide" }] },
        { g: "transport", sujet: "ce que transporte une onde électromagnétique", q: "Une onde électromagnétique transporte…", ok: "de l’énergie, mais pas de matière",
          faux: [{ t: "de l’énergie et de la matière", fb: "Aucune matière ne voyage avec l’onde : l’antenne réceptrice ne reçoit que de l’énergie.", erreur: "l’onde électromagnétique supposée sans énergie, ou porteuse de matière" }, { t: "de la matière, mais pas d’énergie", fb: "L’onde apporte de l’énergie à l’antenne réceptrice, pas de matière.", erreur: "l’onde électromagnétique supposée sans énergie, ou porteuse de matière" }] },
        { g: "c", sujet: "la célérité d’une onde électromagnétique", q: "Dans le vide, la célérité d’une onde électromagnétique est…", ok: `$3{,}00\\times10^{8}\\ ${UV}$`,
          faux: [{ t: `$340\\ ${UV}$`, fb: "C’est la célérité du son dans l’air. Une onde électromagnétique va bien plus vite.", erreur: "célérité du son prise pour celle d’une onde électromagnétique" }, { t: `$3{,}00\\times10^{5}\\ ${UV}$`, fb: "Tu as écrit la valeur en km·s⁻¹ : $c=3{,}00\\times10^{5}\\ \\mathrm{km\\cdot s^{-1}}=3{,}00\\times10^{8}\\ \\mathrm{m\\cdot s^{-1}}$.", erreur: "c écrite en km·s⁻¹ au lieu de m·s⁻¹" }] },
        { g: "freq", sujet: "la fréquence d’une onde et celle de la tension de l’antenne", q: `Une antenne émettrice est alimentée par une tension sinusoïdale de fréquence $${fU(F)}$. L’onde émise a la fréquence…`, ok: `$${fU(F)}$, la même que celle de la tension`,
          faux: [{ t: `inférieure à $${fU(F)}$, car l’onde s’affaiblit`, fb: "Tu as confondu fréquence et amplitude. En s’éloignant, l’onde s’affaiblit : son amplitude baisse, sa fréquence reste la même.", erreur: "fréquence et amplitude confondues" }, { t: "fixée par l’antenne émettrice seule, quelle que soit la tension", fb: "L’onde émise a la fréquence de la tension qui alimente l’antenne, pas une fréquence propre à l’antenne.", erreur: "le récepteur ou l’antenne supposé imposer sa fréquence" }] },
        { g: "freqrec", sujet: "la tension créée dans une antenne réceptrice", q: "Dans une antenne réceptrice, une onde électromagnétique de fréquence $f$ crée une tension…", ok: "de même fréquence $f$",
          faux: [{ t: "de fréquence propre à l’antenne réceptrice", fb: "C’est l’onde qui impose sa fréquence à la tension créée, pas l’antenne.", erreur: "le récepteur ou l’antenne supposé imposer sa fréquence" }, { t: "de fréquence plus faible, car l’énergie diminue", fb: "L’énergie reçue est plus faible, pas la fréquence : la tension créée a la même fréquence que l’onde.", erreur: "fréquence et amplitude confondues" }] },
        { g: "ant", sujet: "l’émission et la réception par une même antenne", q: "L’antenne d’un téléphone portable…", ok: "peut émettre et recevoir",
          faux: [{ t: "peut seulement émettre", fb: "Une même antenne peut émettre et recevoir : le téléphone fait les deux.", erreur: "antenne supposée seulement émettrice ou réceptrice" }, { t: "peut seulement recevoir", fb: "Le téléphone émet aussi, avec la même antenne : une antenne peut servir d’émetteur et de récepteur.", erreur: "antenne supposée seulement émettrice ou réceptrice" }] },
        { g: "lum", sujet: "la lumière, onde électromagnétique", q: "La lumière visible est…", ok: "une onde électromagnétique, dans un domaine étroit de fréquences",
          faux: [{ t: "une onde mécanique, comme le son, dans un domaine étroit de fréquences", fb: "La lumière se propage dans le vide : ce n’est pas une onde mécanique. C’est une onde électromagnétique.", erreur: "la lumière supposée non électromagnétique" }, { t: "une onde électromagnétique, présente à toutes les fréquences", fb: "La lumière visible n’occupe qu’un domaine étroit de fréquences : les ondes radio, par exemple, sont aussi électromagnétiques, mais à d’autres fréquences.", erreur: "la lumière supposée non électromagnétique" }] },
      ];
      // une seule question par thème : deux questions voisines se donneraient la réponse (« la lumière se propage dans le vide »)
      const THEMES = [["milieu", "son", "lum", "c"], ["freq", "freqrec"], ["transport"], ["ant"]];
      const ch = h.melange(THEMES).slice(0, 2).map((g) => { const k = h.pick(g); return POOL.find((x) => x.g === k); });
      // l'énoncé donne c, sauf quand une question la demande
      const donneC = !ch.some((x) => x.g === "c");
      // la troisième question : une durée t = d/c, ou une longueur d’onde λ = c/F
      const forme = h.int(0, 1);
      let q3, corr3, enonce;
      if (forme === 0) {
        const D = h.pick([{ d: 3.0e3, t: "d’une antenne relais", u: "µs", k: 1e6 }, { d: 3.6e7, t: "d’un satellite géostationnaire", u: "ms", k: 1e3 }, { d: 3.84e8, t: "de la Lune", u: "s", k: 1 }]);
        const t = D.d / 3.0e8, rep = t * D.k;
        enonce = `<p>Un signal radio parcourt la distance $d=${sci(D.d, 3)}\\ ${m("m")}$ qui nous sépare ${D.t}${donneC ? `, à la célérité $c=3{,}00\\times10^{8}\\ ${UV}$` : ""}.</p>`;
        q3 = nombre(`Calculer la durée du trajet, en ${D.u}.`, rep, TOL, D.u, "$t=\\dfrac{d}{c}$, avec $d$ en mètres.",
          pieges(rep, TOL, [{ v: (3.0e8 / D.d) * D.k, fb: "Tu as divisé $c$ par $d$ : c’est l’inverse d’une durée. La durée est $d/c$.", erreur: "relation du retard renversée (c/d)" }, { v: (D.d / 340) * D.k, fb: "Tu as pris la célérité du son. Une onde électromagnétique se propage à $c=3{,}00\\times10^{8}\\ \\mathrm{m\\cdot s^{-1}}$.", erreur: "célérité du son prise pour celle d’une onde électromagnétique" }]), "t = d/c");
        corr3 = [{ tex: `t=\\dfrac{d}{c}=\\dfrac{${sci(D.d, 3)}}{${sci(3.0e8, 3)}}=${sci(t, 3)}\\ ${m("s")}`, r: "$d$ en mètres, $c$ en mètres par seconde" }, { t: `Soit ${sg(rep, 3)} ${D.u}.` }];
      } else {
        const lam = 3.0e8 / F, [lu, fu] = lam >= 1e3 ? ["km", 1e-3] : ["m", 1];
        enonce = `<p>Une station émet une onde radio de fréquence $F=${fU(F)}$${donneC ? ` ; la célérité de l’onde est $c=3{,}00\\times10^{8}\\ ${UV}$` : ""}.</p>`;
        const rep = lam * fu;
        q3 = nombre(`Calculer la longueur d’onde $\\lambda$, en ${lu}.`, rep, TOL, lu, "$\\lambda=\\dfrac{c}{F}$, avec $F$ en hertz.",
          pieges(rep, TOL, [{ v: 3.0e8 * F * fu, fb: "Tu as multiplié $c$ par $F$. La longueur d’onde est $c/F$.", erreur: "λ = c·F au lieu de c/F" }, { v: ((3.0e8 / (F / (F >= 1e6 ? 1e6 : 1e3))) * fu), fb: "Tu as gardé la fréquence en kilohertz ou en mégahertz. Convertis-la en hertz.", erreur: "km, kHz ou MHz non convertis" }, { v: (340 / F) * fu, fb: "Tu as pris la célérité du son. Une onde électromagnétique se propage à $c=3{,}00\\times10^{8}\\ \\mathrm{m\\cdot s^{-1}}$.", erreur: "célérité du son prise pour celle d’une onde électromagnétique" }]), "λ = c/F");
        corr3 = [{ tex: `\\lambda=\\dfrac{c}{F}=\\dfrac{${sci(3.0e8, 3)}}{${sci(F, 3)}}=${sci(lam, 3)}\\ ${m("m")}`, r: "$F$ en hertz" }, { t: `Soit ${sg(rep, 3)} ${lu}.` }];
      }
      return {
        enonce: `${enonce}<p>Deux questions de cours, puis un calcul.</p>`,
        questions: [...ch.map((c) => qcm(h, c.q, c.ok, c.faux, c.sujet)), q3],
        correction: [...ch.map((c) => ({ t: `${c.q} ${c.ok}.` })), ...corr3],
      };
    },
  },

  /* 2 : l'expression de la tension modulée (R, niveau 2) : formes 2017 N, 2021 N, 2015 N, 2025 R */
  {
    id: "am-expression",
    titre: "La tension modulée : A, m et la qualité de la modulation",
    niveau: 2,
    capacites: C("1.3.4.6", "1.3.4.9", "1.3.4.10", "1.3.4.11"),
    erreurs: ["A pris pour U₀", "constante k oubliée", "m = U₀/S_m", "m = S_m/P_m", "S_m non divisé par U₀", "surmodulation jugée bonne ou réparable", "pulsation prise pour fréquence", "définition de la modulation avec la fréquence", "définition de la modulation avec une amplitude proportionnelle", "condition F_p ≫ f_s mal jugée"],
    gen(h) {
      const v = h.r() < 0.25 ? 1 : 0, N = NOT(v);
      const t = tire(() => {
        const k = h.pick([0.1, 0.2, 0.25, 0.5]), Pm = h.pick([1, 2, 3, 4, 5]), U0 = h.pick([1, 1.5, 2, 3, 4, 5]);
        const sur = h.r() < 0.25, Sm = sur ? h.pick([0.5, 1, 1.5, 2, 3, 4].filter((x) => x > U0)) : h.pick([0.5, 1, 1.5, 2, 3].filter((x) => x < U0));
        const fs = h.pick([0.5, 1, 2, 5]) * 1e3, lent = h.r() < 0.25, ratio = lent ? h.pick([2, 3, 4, 5]) : h.pick([20, 50, 100, 200]);
        return { k, Pm, U0, Sm: Sm ?? 0, fs, Fp: fs * ratio, sur, lent };
      }, (x) => x.Sm > 0 && !(x.sur && x.lent) && Math.abs(x.k * x.Pm - 1) > 1e-9 && x.Pm !== x.U0 && x.Sm !== x.U0 && x.Fp <= 2e6);
      const { k, Pm, U0, Sm, fs, Fp } = t, A = k * Pm * U0, mm = Sm / U0;
      const ve = v ? "(2015 N, 2025 R)" : "(2017 N, 2021 N)";
      const kV = nb(k, 2);
      const entrees = v
        ? `$u_1(t)=U_0+S_m\\cos(2\\pi f t)$ sur l’entrée $E_1$ (avec $U_0=${nb(U0, 1)}\\ ${m("V")}$ et $S_m=${nb(Sm, 1)}\\ ${m("V")}$, $f=${fU(fs)}$) et $u_2(t)=P_m\\cos(2\\pi F t)$ sur $E_2$ (avec $P_m=${nb(Pm, 1)}\\ ${m("V")}$, $F=${fU(Fp)}$)`
        : `$p(t)=P_m\\cos(2\\pi F_p t)$ sur l’entrée $E_1$ (avec $P_m=${nb(Pm, 1)}\\ ${m("V")}$, $F_p=${fU(Fp)}$) et $u(t)=U_0+S_m\\cos(2\\pi f_s t)$ sur $E_2$ (avec $U_0=${nb(U0, 1)}\\ ${m("V")}$ et $S_m=${nb(Sm, 1)}\\ ${m("V")}$, $f_s=${fU(fs)}$)`;
      const enonce = `<p>Un multiplieur, de constante $k=${kV}\\ ${m("V^{-1}")}$, reçoit ${entrees}. Sa sortie est $${N.us}(t)=k\\times ${v ? "u_1(t)" : "p(t)"}\\times ${v ? "u_2(t)" : "u(t)"}$ ${ve}.</p><p>On l’écrit $${N.us}(t)=A\\,[\\,1+m\\cos(2\\pi ${N.fs}\\,t)\\,]\\cos(2\\pi ${N.Fp}\\,t)$.</p>`;
      const forme = h.r();
      const qs = [], corr = [];
      /* la première question : la mise en facteur, ou la fréquence lue dans une expression, ou la définition */
      if (forme < 0.1) {
        qs.push(qcm(h, "Moduler en amplitude, c’est…", "rendre l’amplitude du signal modulé fonction affine de la tension modulante",
          [{ t: "rendre la fréquence du signal modulé fonction affine de la tension modulante", fb: "Tu as décrit une modulation de fréquence. Ici, c’est l’amplitude qui suit le message ; la fréquence de la porteuse reste la même.", erreur: "définition de la modulation avec la fréquence" },
           { t: "rendre l’amplitude du signal modulé proportionnelle à la tension modulante", fb: "Proportionnelle serait trop fort : l’amplitude est une fonction affine, $A\\,(1+m\\cos(\\dots))$, avec un terme constant.", erreur: "définition de la modulation avec une amplitude proportionnelle" }], "la définition de la modulation d’amplitude"));
        corr.push({ t: "La modulation d’amplitude rend l’amplitude du signal modulé fonction affine de la tension modulante." });
      } else if (forme < 0.43) {
        const a = h.pick([1, 2, 4]), Fq = (a * 1e5) / 2;
        qs.push(nombre(`Une autre porteuse s’écrit $p(t)=P_m\\cos(\\omega t)$ avec $\\omega=${a}\\times10^{5}\\,\\pi\\ ${m("rad\\cdot s^{-1}")}$. Quelle est sa fréquence, en kilohertz ?`, Fq / 1e3, TOL, "kHz", "$\\omega=2\\pi F$.",
          pieges(Fq / 1e3, TOL, [{ v: (2 * Fq) / 1e3, fb: "Tu as oublié le facteur 2 : $\\omega=2\\pi F$, donc $F=\\omega/2\\pi$.", erreur: "pulsation prise pour fréquence" }, { v: (2 * Math.PI * Fq) / 1e3, fb: "Tu as pris la pulsation, en rad/s, pour une fréquence. $F=\\omega/2\\pi$.", erreur: "pulsation prise pour fréquence" }]), "ω = 2πF"));
        corr.push({ tex: `F=\\dfrac{\\omega}{2\\pi}=\\dfrac{${a}\\times10^{5}\\,\\pi}{2\\pi}=${nb(Fq, 0)}\\ ${m("Hz")}=${nb(Fq / 1e3, 3)}\\ ${m("kHz")}`, r: "$\\omega=2\\pi F$" });
      } else {
        qs.push(qcm(h, `On met $k\\,P_m\\,U_0$ en facteur. Le crochet est…`, `$1+\\dfrac{S_m}{U_0}\\cos(2\\pi ${N.fs}\\,t)$`,
          [{ t: `$1+\\dfrac{U_0}{S_m}\\cos(2\\pi ${N.fs}\\,t)$`, fb: "Tu as renversé le rapport. Mettre $U_0$ en facteur divise $S_m$ par $U_0$.", erreur: "m = U₀/S_m" }, { t: `$1+S_m\\cos(2\\pi ${N.fs}\\,t)$`, fb: "Tu as oublié de diviser $S_m$ par $U_0$ en mettant $U_0$ en facteur.", erreur: "S_m non divisé par U₀" }], "la mise en facteur de l’amplitude"));
        corr.push({ tex: `\\begin{aligned}${N.us}&=k\\,P_m\\,U_0\\Bigl[1+\\dfrac{S_m}{U_0}\\cos(2\\pi ${N.fs}\\,t)\\Bigr]\\\\ &\\quad\\times\\cos(2\\pi ${N.Fp}\\,t)\\end{aligned}`, r: "on met $k\\,P_m\\,U_0$ en facteur" });
      }
      qs.push(nombre(`Calculer $A$, en volts.`, A, TOL, "V", "$A=k\\,P_m\\,U_0$.",
        pieges(A, TOL, [{ v: U0, fb: "Tu as pris $A$ pour $U_0$. Le multiplieur donne $A=k\\,P_m\\,U_0$, avec sa constante $k$ et la porteuse $P_m$.", erreur: "A pris pour U₀" }, { v: Pm * U0, fb: "Tu as oublié la constante $k$ du multiplieur : $A=k\\,P_m\\,U_0$.", erreur: "constante k oubliée" }]), "l’amplitude de la tension modulée"));
      qs.push(nombre("Calculer le taux de modulation $m$.", mm, TOL, "", "$m=\\dfrac{S_m}{U_0}$.",
        pieges(mm, TOL, [{ v: U0 / Sm, fb: "Tu as renversé le rapport. Le taux est $m=S_m/U_0$, pas $U_0/S_m$.", erreur: "m = U₀/S_m" }, { v: Sm / Pm, fb: `Tu as divisé par l’amplitude de la porteuse. Le taux compare $S_m$ à $U_0$, les deux grandeurs de ${v ? "$u_1(t)$" : "$u(t)$"}.`, erreur: "m = S_m/P_m" }, { v: Sm, fb: "Tu as oublié de diviser $S_m$ par $U_0$ : $m=S_m/U_0$.", erreur: "S_m non divisé par U₀" }]), "le taux de modulation, d’après les tensions d’entrée"));
      const bonne = mm < 1 && Fp / fs >= 10, sourcem = mm >= 1;
      const rep = bonne ? "de bonne qualité : $m<1$ et la porteuse est très rapide devant le message" : sourcem ? "surmodulée : $m>1$, l’enveloppe se replie" : "de mauvaise qualité : la porteuse n’est pas assez rapide devant le message";
      const autres = [
        { t: "de bonne qualité : $m<1$ et la porteuse est très rapide devant le message", fb: sourcem ? "Ici $m>1$ : $U_0+s(t)$ devient négative et l’enveloppe se replie." : "Ici la fréquence de la porteuse n’est pas très grande devant celle du message : les sommets ne dessinent plus l’enveloppe.", erreur: sourcem ? "surmodulation jugée bonne ou réparable" : "condition F_p ≫ f_s mal jugée" },
        { t: "surmodulée : $m>1$, l’enveloppe se replie", fb: sourcem ? "" : `Ici $m=${nb(mm, 2)}<1$ : $U_0+s(t)$ reste positive, l’enveloppe ne se replie pas.`, erreur: "surmodulation jugée bonne ou réparable" },
        { t: "de mauvaise qualité : la porteuse n’est pas assez rapide devant le message", fb: `Ici $${N.Fp}/${N.fs}=${nb(Fp / fs, 0)}$ : la porteuse est très rapide devant le message.`, erreur: "condition F_p ≫ f_s mal jugée" },
      ].filter((o) => o.t !== rep);
      qs.push(qcm(h, "La modulation est…", rep, autres, "les conditions d’une modulation de bonne qualité"));
      corr.push({ tex: `A=k\\,P_m\\,U_0=${nb(k, 2)}\\times${nb(Pm, 1)}\\times${nb(U0, 1)}=${nb(A, 3)}\\ ${m("V")}`, r: "la mise en facteur" }, { tex: `m=\\dfrac{S_m}{U_0}=\\dfrac{${nb(Sm, 1)}}{${nb(U0, 1)}}=${nb(mm, 3)}`, r: "le taux de modulation" }, { t: `$${N.Fp}/${N.fs}=${nb(Fp / fs, 0)}$. La réponse : ${rep}.` });
      return { enonce, questions: qs, correction: corr };
    },
  },

  /* 3 : lire un oscillogramme de tension modulée (E, niveau 2) : formes 2023 N, 2021 N ; une fois sur cinq, enveloppe repliée */
  {
    id: "am-oscillo",
    titre: "Lire une tension modulée sur l’écran d’un oscilloscope",
    niveau: 2,
    capacites: C("1.3.4.12", "1.3.4.10", "1.3.4.17"),
    erreurs: ["une division prise pour la période", "demi-période prise pour la période", "sensibilité verticale ou base de temps oubliée", "écart crête à crête pris pour l’amplitude", "maximum pris pour la valeur moyenne", "fréquence de la porteuse et du message échangées", "m avec U_max seul au dénominateur", "m inversé ou rapport des extrema", "enveloppe repliée lue comme une enveloppe juste", "enveloppe juste lue comme une enveloppe repliée", "condition F_p ≫ f_s mal jugée"],
    gen(h) {
      const forme = h.r();
      if (forme < 0.34) {
        /* la forme 2021 N : les deux entrées, chacune avec son zéro */
        const Ts = h.pick([5, 10]), ratio = h.pick([6, 8, 10]), base = h.pick([0.1, 0.2, 0.5, 1]), sP = h.pick([1, 2]), sU = h.pick([1, 2]);
        const t = tire(() => { const U0 = h.pick([1, 1.5, 2, 2.5, 3]) * sU, Sm = h.pick([0.5, 1, 1.5, 2, 2.5]) * sU, Pm = h.pick([0.5, 1, 1.5]) * sP; return { U0, Sm, Pm }; }, (x) => x.Sm < x.U0 && x.U0 + x.Sm <= 3.5 * sU);
        const { U0, Sm, Pm } = t, dtp = (Ts * base) / ratio, Tsms = Ts * base, fsH = 1000 / Tsms, FpK = 1 / dtp, FpH = FpK * 1000;
        const nx = 10, dx = 56, dy = 26, x0 = 14, y0 = 12, h2 = 4 * dy;
        const fig = `<g>${grille(x0, y0, nx, 4, dx, dy)}${trace(x0, y0 + 2 * dy, dx, dy, nx, (x) => (Pm / sP) * Math.cos(2 * Math.PI * x * (ratio / Ts)), 800)}${grille(x0, y0 + h2 + 24, nx, 4, dx, dy, false)}${ln(x0, y0 + 2 * h2 + 24, x0 + nx * dx, y0 + 2 * h2 + 24, 1, 1.8, GRIS)}${trace(x0, y0 + 2 * h2 + 24, dx, dy, nx, (x) => (U0 + Sm * Math.cos((2 * Math.PI * x) / Ts)) / sU, 400)}${txt(x0 - 2, y0 + 2 * dy + 6, "0", "end", ENCRE, 17)}${txt(x0 - 2, y0 + 2 * h2 + 24 + 6, "0", "end", ENCRE, 17)}${txt(x0 + 8, y0 + 20, "entrée 1", "start", ENCRE, 18)}${txt(x0 + 8, y0 + h2 + 44, "entrée 2", "start", ENCRE, 18)}</g>`;
        // la deuxième trace est posée de façon que son zéro soit sur la ligne médiane de sa grille
        const figure = svg(x0 + nx * dx + 8, y0 + 2 * h2 + 34, "Deux entrées du multiplieur, chacune sur son écran", fig);
        const mm = Sm / U0;
        const qs = [
          nombre("Quelle est la fréquence $F_p$ de la porteuse, en kilohertz ?", FpK, LU, "kHz", "Combien d’oscillations de l’entrée 1 tiennent sur tout l’écran, et quelle est la durée de l’écran ?",
            pieges(FpK, LU, [{ v: fsH / 1e3, fb: "Tu as lu la fréquence de l’entrée 2. La porteuse est l’entrée la plus rapide : l’entrée 1.", erreur: "fréquence de la porteuse et du message échangées" }, { v: FpK / 2, fb: "Tu as lu une demi-période pour la période. Compte les oscillations complètes.", erreur: "demi-période prise pour la période" }, { v: FpK * base, fb: "Tu as oublié la base de temps : une division vaut " + f1(base) + " ms.", erreur: "sensibilité verticale ou base de temps oubliée" }]), "la fréquence de la porteuse lue sur l’entrée 1"),
          nombre("Quelle est la fréquence $f_s$ du message, en hertz ?", fsH, LU, "Hz", "Quelle est la durée d’une période de l’entrée 2 ?",
            pieges(fsH, LU, [{ v: FpH, fb: "Tu as lu la fréquence de la porteuse. Le message est l’entrée la plus lente : l’entrée 2.", erreur: "fréquence de la porteuse et du message échangées" }, { v: 2 * fsH, fb: "Tu as pris une demi-période pour la période. La période va d’un maximum au maximum suivant.", erreur: "demi-période prise pour la période" }, { v: fsH * base, fb: "Tu as oublié la base de temps : " + f1(base) + " ms par division.", erreur: "sensibilité verticale ou base de temps oubliée" }]), "la fréquence du message lue sur l’entrée 2"),
          nombre("Quelle est la valeur de $S_m$, en volts ?", Sm, LU, "V", "$S_m$ est la hauteur au-dessus du niveau moyen de l’entrée 2.",
            pieges(Sm, LU, [{ v: 2 * Sm, fb: "Tu as lu l’écart crête à crête, double de $S_m$.", erreur: "écart crête à crête pris pour l’amplitude" }, { v: Sm / sU, fb: "Tu as oublié la sensibilité de l’entrée : " + f1(sU) + " V par division.", erreur: "sensibilité verticale ou base de temps oubliée" }]), "l’amplitude du message lue sur l’entrée 2"),
          nombre("Quelle est la valeur de $U_0$, en volts ?", U0, LU, "V", "$U_0$ est le niveau moyen de l’entrée 2, au-dessus de son zéro.",
            pieges(U0, LU, [{ v: U0 + Sm, fb: "Tu as lu le maximum de l’entrée 2. $U_0$ est son niveau moyen.", erreur: "maximum pris pour la valeur moyenne" }, { v: U0 / sU, fb: "Tu as oublié la sensibilité de l’entrée : " + f1(sU) + " V par division.", erreur: "sensibilité verticale ou base de temps oubliée" }]), "U₀ lue sur l’entrée 2"),
        ];
        return { enonce: `<p>L’oscilloscope montre les deux tensions envoyées sur le multiplieur : la porteuse $p(t)$ sur l’entrée 1, et $u(t)=U_0+S_m\\cos(2\\pi f_s t)$ sur l’entrée 2. Chaque entrée a son zéro. Sensibilités verticales : ${f1(sP)} V par division sur l’entrée 1 et ${f1(sU)} V par division sur l’entrée 2 ; base de temps : ${f1(base)} ms par division.</p>${figure}`,
          questions: [...qs.slice(0, 3), qs[3], nombre("Calculer le taux de modulation $m$.", mm, LU, "", "$m=\\dfrac{S_m}{U_0}$.", pieges(mm, LU, [{ v: U0 / Sm, fb: "Tu as renversé le rapport : $m=S_m/U_0$.", erreur: "m inversé ou rapport des extrema" }, { v: Sm / (U0 + Sm), fb: "Tu as divisé par le maximum de l’entrée 2. Le taux est $S_m/U_0$.", erreur: "m avec U_max seul au dénominateur" }]), "le taux de modulation, d’après les tensions d’entrée")],
          correction: [{ t: `Entrée 1 : $T_p=${sgM(dtp, 3)}\\ \\mathrm{ms}$, donc $F_p=${nb(FpK, 2)}\\ \\mathrm{kHz}$. Entrée 2 : $T_s=${nb(Tsms, 3)}\\ \\mathrm{ms}$, donc $f_s=${nb(fsH, 1)}\\ \\mathrm{Hz}$.` }, { tex: `U_0=${nb(U0, 2)}\\ ${m("V")}\\ ;\\ S_m=${nb(Sm, 2)}\\ ${m("V")}`, r: "niveau moyen et hauteur au-dessus de ce niveau, avec la sensibilité" }, { tex: `m=\\dfrac{S_m}{U_0}=${nb(mm, 3)}`, r: "le taux de modulation" }] };
      }
      /* la sortie u_s sur un écran : forme 2023 N (12 × 8, repère en L) ou écran à coin d'étalonnage (10 × 8) */
      // deux formes : calculer m par les extrema, ou juger la modulation (repliée une fois sur deux, mêmes questions et mêmes options)
      const L = h.r() < 0.5, juger = h.r() < 0.4, sur = juger && h.r() < 0.5;
      const Ts = h.pick([5, 6, 8, 10]), ratio = h.pick([10, 12]);
      const base = h.pick([0.1, 0.2, 0.5, 1, 2]), sens = h.pick([0.5, 1, 2]);
      const t = tire(() => {
        if (sur) { const mm = h.pick([1.2, 1.5, 2.0]), A = h.pick([1, 1.5, 2]); return { A, mm, Umax: A * (1 + mm), Umin: A * (mm - 1) }; }
        const Umax = h.pick([2, 2.5, 3, 3.5]), Umin = h.pick([0.5, 1, 1.5]); return { Umax, Umin, A: (Umax + Umin) / 2, mm: (Umax - Umin) / (Umax + Umin) };
      }, (x) => x.Umax <= 3.5 && (sur ? Number.isInteger(2 * x.Umax) && Number.isInteger(2 * x.Umin) : x.Umin < x.Umax && x.mm >= 0.2 && x.mm <= 0.8));
      const Tsms = Ts * base, fsH = 1000 / Tsms, FpK = ratio / Tsms, FpH = FpK * 1000, nOscDiv = ratio / Ts;
      const f = (x) => {
        const env = t.A * (1 + t.mm * Math.cos((2 * Math.PI * x) / Ts));
        return env * Math.cos(2 * Math.PI * x * (ratio / Ts));
      };
      const fig = ecran({ L, f, Ts, sensV: sens, baseMs: base, aria: "Une tension modulée en amplitude sur l’écran d’un oscilloscope" });
      const Umax = t.Umax * sens, Umin = Math.abs(t.Umin) * sens, mm = t.mm;
      const qs = [
        nombre("Quelle est la fréquence $f_s$ du signal modulant, en hertz ?", fsH, LU, "Hz", "L’enveloppe se répète d’un renflement au suivant : combien de divisions, et combien de millisecondes ?",
          pieges(fsH, LU, [{ v: FpH, fb: "Tu as lu la porteuse. Le signal modulant est l’enveloppe, la plus lente.", erreur: "fréquence de la porteuse et du message échangées" }, { v: 2 * fsH, fb: "Tu as pris une demi-période pour la période : d’un renflement à un resserrement, il n’y a que la moitié.", erreur: "demi-période prise pour la période" }, L ? { v: 1000 / base, fb: "Tu as pris une division, celle de la flèche du repère, pour la période de l’enveloppe. Elle donne seulement l’échelle : la période compte plusieurs divisions.", erreur: "une division prise pour la période" } : { v: fsH * base, fb: "Tu as oublié la base de temps.", erreur: "sensibilité verticale ou base de temps oubliée" }]), "la fréquence du message lue sur l’enveloppe"),
        nombre("Quelle est la fréquence $F_p$ de la porteuse, en kilohertz ?", FpK, LU, "kHz", "Combien d’oscillations rapides tiennent dans la période de l’enveloppe ?",
          pieges(FpK, LU, [{ v: fsH / 1e3, fb: "Tu as lu le signal modulant. La porteuse est l’oscillation rapide.", erreur: "fréquence de la porteuse et du message échangées" }, { v: FpK / 2, fb: "Tu as compté des demi-oscillations. Compte les oscillations complètes.", erreur: "demi-période prise pour la période" }]), "la fréquence de la porteuse lue sur les oscillations"),
      ];
      qs.push(nombre("Quelle est la valeur de $U_{\\max}$, en volts ?", Umax, LU, "V", "$U_{\\max}$ est la hauteur des renflements.",
        pieges(Umax, LU, [{ v: t.Umax, fb: "Tu as oublié la sensibilité verticale.", erreur: "sensibilité verticale ou base de temps oubliée" }, { v: 2 * Umax, fb: "Tu as lu l’écart crête à crête.", erreur: "écart crête à crête pris pour l’amplitude" }]), "le maximum de l’enveloppe lu sur la figure"));
      if (juger) {
        const rep = sur ? "surmodulée : l’enveloppe se replie sur elle-même" : "de bonne qualité : l’enveloppe a la forme du message";
        qs.push(qcm(h, "La modulation est…", rep, [
          { t: "de bonne qualité : l’enveloppe a la forme du message", fb: "Regarde les resserrements : l’enveloppe touche zéro puis remonte. Elle ne reproduit plus le message.", erreur: "enveloppe repliée lue comme une enveloppe juste" },
          { t: "surmodulée : l’enveloppe se replie sur elle-même", fb: "Regarde les resserrements : l’enveloppe ne touche pas zéro, elle ne se replie pas.", erreur: "enveloppe juste lue comme une enveloppe repliée" },
          { t: "de mauvaise qualité : la porteuse est trop lente", fb: `Ici $F_p/f_s=${nb(ratio, 0)}$ : les sommets sont assez nombreux pour dessiner l’enveloppe.`, erreur: "condition F_p ≫ f_s mal jugée" },
        ].filter((o) => o.t !== rep), "la qualité de la modulation lue sur un écran"));
      }
      if (sur) {
        return { enonce: `<p>L’écran d’un oscilloscope montre la tension modulée $u_s(t)$ à la sortie d’un multiplieur${L ? " ; le repère en L donne la valeur d’une division, en volts et en millisecondes" : ""}.</p>${fig}`, questions: qs,
          correction: [{ t: `$T_s=${nb(Tsms, 3)}\\ \\mathrm{ms}$ donc $f_s=${nb(fsH, 1)}\\ \\mathrm{Hz}$ ; $${nb(ratio, 0)}$ oscillations par période de l’enveloppe, donc $F_p=${nb(FpK, 2)}\\ \\mathrm{kHz}$.` }, { t: `Les renflements montent à $${nb(Umax, 2)}\\ \\mathrm{V}$. Les resserrements touchent zéro puis remontent : l’enveloppe est repliée, c’est la surmodulation ($m>1$).` }] };
      }
      if (!juger) qs.push(nombre("Calculer le taux de modulation $m$.", mm, LU, "", "$m=\\dfrac{U_{\\max}-U_{\\min}}{U_{\\max}+U_{\\min}}$.",
        pieges(mm, LU, [{ v: (Umax - Umin) / Umax, fb: "Tu as divisé par $U_{\\max}$ seul. Le dénominateur est $U_{\\max}+U_{\\min}$.", erreur: "m avec U_max seul au dénominateur" }, { v: Umin / Umax, fb: "Tu as pris le rapport des extrema. Le taux compare l’écart des extrema à leur somme, pas l’un à l’autre.", erreur: "m inversé ou rapport des extrema" }]), "m par les extrema"));
      const Aval = (Umax + Umin) / 2;
      return { enonce: `<p>L’écran d’un oscilloscope montre la tension modulée $u_s(t)$ à la sortie d’un multiplieur${L ? " ; le repère en L donne la valeur d’une division, en volts et en millisecondes" : ""}.</p>${fig}`, questions: qs,
        correction: [{ t: `$T_s=${nb(Ts, 0)}$ divisions $\\times ${nb(base, 1)}\\ \\mathrm{ms}=${nb(Tsms, 3)}\\ \\mathrm{ms}$, donc $f_s=${nb(fsH, 1)}\\ \\mathrm{Hz}$ ; $${nb(ratio, 0)}$ oscillations par période de l’enveloppe, donc $F_p=${nb(FpK, 2)}\\ \\mathrm{kHz}$.` }, { tex: `m=\\dfrac{U_{\\max}-U_{\\min}}{U_{\\max}+U_{\\min}}=\\dfrac{${nb(Umax, 2)}-${nb(Umin, 2)}}{${nb(Umax, 2)}+${nb(Umin, 2)}}=${nb(mm, 3)}`, r: `$U_{\\max}=${nb(t.Umax, 1)}\\times${nb(sens, 1)}$ V et $U_{\\min}=${nb(t.Umin, 1)}\\times${nb(sens, 1)}$ V` }, { t: `Ici $m<1$ et $F_p/f_s=${nb(ratio, 0)}$ : la modulation est de bonne qualité. (Pour information, $A=${nb(Aval, 2)}\\ \\mathrm{V}$.)` }] };
    },
  },

  /* 4 : le spectre (R, niveau 2) : forme 2023 N, forme inverse, stations voisines (une fois sur dix) */
  {
    id: "am-spectre",
    titre: "Le spectre d’une tension modulée en amplitude",
    niveau: 2,
    capacites: C("1.3.4.15"),
    erreurs: ["raie lue à f_s au lieu de F_p ± f_s", "raie latérale prise pour la porteuse", "demi-largeur prise pour la largeur", "raies à F_p ± 2 f_s", "A·m au lieu de A·m/2 sur les côtés", "A(1 + m) au centre", "f_s ≤ écart des porteuses au lieu de la moitié", "facteur 2 du mauvais côté"],
    gen(h) {
      const forme = h.r();
      if (forme < 0.1) {
        const dF = h.pick([9, 10, 20]) * 1e3, rep = dF / 2;
        return { enonce: `<p>Deux stations émettent en modulation d’amplitude sur des porteuses voisines, de fréquences $F_{p1}$ et $F_{p2}=F_{p1}+${fU(dF)}$. Chaque station occupe la bande de $F_p-f_s$ à $F_p+f_s$, et les deux bandes ne doivent pas se recouvrir.</p>`,
          questions: [nombre("Quelle est la plus grande fréquence $f_s$ de la voix, en kilohertz ?", rep / 1e3, TOL, "kHz", "Les deux bandes se touchent au milieu des deux porteuses.",
            pieges(rep / 1e3, TOL, [{ v: dF / 1e3, fb: "Tu as compté un seul côté de chaque bande. Chaque bande s’étend de $f_s$ de chaque côté de sa porteuse : la condition est $2f_s\\le\\Delta F$.", erreur: "f_s ≤ écart des porteuses au lieu de la moitié" }, { v: (2 * dF) / 1e3, fb: "Tu as mis le facteur 2 du mauvais côté : $f_s$ est plus petite que l’écart des porteuses.", erreur: "facteur 2 du mauvais côté" }]), "la plus grande fréquence de voix de deux stations voisines")],
          correction: [{ tex: `F_{p1}+f_s\\le F_{p2}-f_s\\ \\Rightarrow\\ f_s\\le\\dfrac{\\Delta F}{2}=\\dfrac{${nb(dF / 1e3, 0)}\\ ${m("kHz")}}{2}=${nb(rep / 1e3, 1)}\\ ${m("kHz")}`, r: "les bandes se touchent au milieu des deux porteuses" }] };
      }
      // F_p, f_s, A et m sont tirés ensemble : un tirage où F_p/f_s < 10 est refait (sinon une raie tombe à fréquence négative ou proche de zéro)
      const t = tire(() => ({ Fp: h.pick([4, 5, 10, 20, 162, 540, 1000]) * 1e3, fs: h.pick([0.1, 0.2, 0.5, 1, 2, 4.5]) * 1e3, A: h.pick([1, 2, 4, 5]), mm: h.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.8]) }), (x) => x.Fp / x.fs >= 10);
      const { Fp, fs, A, mm } = t, lat = (A * mm) / 2;
      const kHzS = (x) => nb(x / 1e3, 3);
      if (forme < 0.55) {
        const bonne = `raies à $${kHzS(Fp - fs)}$, $${kHzS(Fp)}$ et $${kHzS(Fp + fs)}\\ ${m("kHz")}$, de hauteurs $${nb(lat, 2)}$, $${nb(A, 2)}$ et $${nb(lat, 2)}\\ ${m("V")}$`;
        const q1 = qcm(h, `Une tension modulée a pour amplitude $A=${nb(A, 1)}\\ ${m("V")}$, pour taux $m=${nb(mm, 1)}$, pour porteuse $F_p=${fU(Fp)}$ et pour message $f_s=${fU(fs)}$. Son spectre est…`, bonne,
          [{ t: `raies à $${kHzS(fs)}$ et $${kHzS(Fp)}\\ ${m("kHz")}$, de hauteurs $${nb(A * mm, 2)}$ et $${nb(A, 2)}\\ ${m("V")}$`, fb: "Tu as cru que le message garde sa fréquence $f_s$ dans la tension modulée. Le produit des cosinus la déplace autour de $F_p$.", erreur: "raie lue à f_s au lieu de F_p ± f_s" },
           { t: `raies à $${kHzS(Fp - fs)}$, $${kHzS(Fp)}$ et $${kHzS(Fp + fs)}\\ ${m("kHz")}$, de hauteurs $${nb(A * mm, 2)}$, $${nb(A, 2)}$ et $${nb(A * mm, 2)}\\ ${m("V")}$`, fb: "Tu as oublié le ½ : les raies latérales ont pour hauteur $A\\,m/2$, pas $A\\,m$.", erreur: "A·m au lieu de A·m/2 sur les côtés" },
           { t: `raies à $${kHzS(Fp - 2 * fs)}$, $${kHzS(Fp)}$ et $${kHzS(Fp + 2 * fs)}\\ ${m("kHz")}$, de hauteurs $${nb(lat, 2)}$, $${nb(A, 2)}$ et $${nb(lat, 2)}\\ ${m("V")}$`, fb: "Tu as doublé l’écart des raies latérales. Elles sont à $F_p\\pm f_s$.", erreur: "raies à F_p ± 2 f_s" }].filter((o, i, a) => a.findIndex((p) => p.t === o.t) === i && o.t !== bonne), "l’allure du spectre d’une tension modulée");
        const q2 = nombre("Quelle est la largeur de la bande occupée par le signal, en kilohertz ?", (2 * fs) / 1e3, TOL, "kHz", "La bande va de la raie la plus basse à la raie la plus haute.",
          pieges((2 * fs) / 1e3, TOL, [{ v: fs / 1e3, fb: "Tu as pris la moitié de la bande. Elle va de $F_p-f_s$ à $F_p+f_s$ : sa largeur est $2f_s$.", erreur: "demi-largeur prise pour la largeur" }, { v: (4 * fs) / 1e3, fb: "Tu as compté $F_p\\pm 2f_s$. Les raies latérales sont à $F_p\\pm f_s$.", erreur: "raies à F_p ± 2 f_s" }]), "la largeur de bande d’un signal modulé");
        return { enonce: "<p>On donne l’expression $u_s(t)=A\\,[\\,1+m\\cos(2\\pi f_s t)\\,]\\cos(2\\pi F_p t)$ et la relation $\\cos a\\cos b=\\dfrac{1}{2}[\\cos(a-b)+\\cos(a+b)]$.</p>", questions: [q1, q2],
          correction: [{ tex: `\\begin{aligned}u_s&=A\\cos(2\\pi F_p t)\\\\ &\\quad+\\dfrac{A\\,m}{2}\\cos 2\\pi(F_p-f_s)t\\\\ &\\quad+\\dfrac{A\\,m}{2}\\cos 2\\pi(F_p+f_s)t\\end{aligned}`, r: "on développe le produit des deux cosinus" }, { t: `Hauteur au centre $A=${nb(A, 2)}\\ \\mathrm{V}$ ; sur les côtés $A\\,m/2=${nb(lat, 2)}\\ \\mathrm{V}$. Largeur : $2f_s=${nb((2 * fs) / 1e3, 2)}\\ \\mathrm{kHz}$.` }] };
      }
      /* forme inverse : un spectre à trois raies, à lire */
      const x0 = 40, y0 = 20, W = 520, H = 170, f0 = Fp - 3 * fs, f1_ = Fp + 3 * fs, X = (f) => x0 + (W * (f - f0)) / (f1_ - f0), yb = y0 + H, hy = (v) => (H - 20) * (v / A);
      let g = ln(x0, yb, x0 + W, yb, 1, 1.8, ENCRE);
      [[Fp - fs, lat], [Fp, A], [Fp + fs, lat]].forEach(([f, v]) => { g += ln(X(f), yb, X(f), yb - hy(v), 1, 4, ENCRE) + txt(X(f), yb + 20, tx(f / 1e3, 3), "middle", ENCRE, 14) + txt(X(f), yb - hy(v) - 6, `${tx(v, 2)} V`, "middle", ENCRE, 14); });
      g += txt(x0 + W, yb + 40, "f (kHz)", "end", ENCRE, 14);
      const fig = svg(x0 + W + 20, yb + 50, "Un spectre à trois raies", g);
      const qs = [
        nombre("Quelle est la fréquence $F_p$ de la porteuse, en kilohertz ?", Fp / 1e3, TOL, "kHz", "La porteuse est la raie du milieu, la plus haute.",
          pieges(Fp / 1e3, TOL, [{ v: (Fp - fs) / 1e3, fb: "Tu as pris une raie latérale. La porteuse est la raie centrale.", erreur: "raie latérale prise pour la porteuse" }]), "la fréquence de la porteuse lue sur le spectre"),
        nombre("Quelle est la fréquence $f_s$ du signal modulant, en kilohertz ?", fs / 1e3, TOL, "kHz", "$f_s$ est l’écart entre la raie centrale et une raie latérale.",
          pieges(fs / 1e3, TOL, [{ v: (2 * fs) / 1e3, fb: "Tu as pris l’écart entre les deux raies latérales, qui vaut $2f_s$.", erreur: "raies à F_p ± 2 f_s" }, { v: Fp / 1e3, fb: "Tu as lu la porteuse. Le signal modulant est l’écart des raies latérales à la porteuse.", erreur: "raie lue à f_s au lieu de F_p ± f_s" }]), "la fréquence du message lue comme un écart de raies"),
        nombre("Quel est le taux de modulation $m$ ?", mm, TOL, "", "Les raies latérales ont pour hauteur $A\\,m/2$, la raie centrale $A$.",
          pieges(mm, TOL, [{ v: mm / 2, fb: "Tu as pris la hauteur latérale pour $A\\,m$ : elle vaut $A\\,m/2$.", erreur: "A·m au lieu de A·m/2 sur les côtés" }, { v: lat / (A + lat), fb: "Tu as ajouté la hauteur latérale à celle du centre. Le centre vaut $A$, tout seul.", erreur: "A(1 + m) au centre" }]), "m par les hauteurs des raies"),
      ];
      return { enonce: `<p>Le spectre d’une tension modulée en amplitude a trois raies, comme sur la figure.</p>${fig}`, questions: qs,
        correction: [{ t: `La porteuse est la raie du milieu : $F_p=${kHzS(Fp)}\\ \\mathrm{kHz}$. Les raies latérales sont à $F_p\\pm f_s$ : $f_s=${nb(fs / 1e3, 3)}\\ \\mathrm{kHz}$.` }, { tex: `\\dfrac{A\\,m}{2}=${nb(lat, 2)}\\ ${m("V")},\\ A=${nb(A, 2)}\\ ${m("V")}\\ \\Rightarrow\\ m=\\dfrac{2\\times${nb(lat, 2)}}{${nb(A, 2)}}=${nb(mm, 2)}`, r: "la hauteur d’une raie latérale est $A\\,m/2$" }] };
    },
  },

  /* 5 : l'accord du circuit bouchon (R, formes directes ; P, formes à plusieurs étapes) : 2025 N, 2022 R, 2012 R, 2023 R, 2010 N */
  {
    id: "accord",
    titre: "Accorder un circuit bouchon sur une station",
    niveau: 2,
    capacites: C("1.3.4.18", "1.3.4.14"),
    erreurs: ["capacité nécessaire non comparée à la plage", "comparaison à la plage inversée", "4π² oublié dans la formule de l’accord", "fréquence non élevée au carré", "C et L multipliés au lieu d’être inversés", "C₁ et C₂ échangés", "pF, nF, kHz ou mH non convertis", "le circuit bouchon supposé démoduler ou garder la plus forte"],
    gen(h) {
      const pi2 = h.r() < 0.5 ? PI2_LECON : Math.PI ** 2;
      const note = pi2 === PI2_LECON ? " On prend $\\pi^2=10$." : "";
      const Cc = (Lh, F) => 1 / (4 * pi2 * Lh * F * F);
      const forme = h.r();
      const bouchon = (q0) => qcm(h, q0, "sélectionner une station par sa fréquence", [{ t: "démoduler le signal reçu par l’antenne", fb: "Le circuit bouchon ne démodule pas : la diode et le condensateur du détecteur le font, après lui.", erreur: "le circuit bouchon supposé démoduler ou garder la plus forte" }, { t: "garder la station reçue la plus forte", fb: "Le circuit choisit par la fréquence, pas par l’amplitude : il garde la station de sa fréquence propre, même plus faible.", erreur: "le circuit bouchon supposé démoduler ou garder la plus forte" }], "le rôle du circuit bouchon");
      if (forme < 0.45) {
        const { L, F } = tire(() => ({ L: h.pick([2, 5, 10, 100]) * 1e-3, F: h.pick([150, 162, 200, 250, 540, 1000, 1600]) * 1e3 }), (x) => { const c = Cc(x.L, x.F); return c >= 1e-12 && c <= 1e-8; });
        const C0 = Cc(L, F), direct = h.r() < 0.5;
        const cu = C0 >= 1e-9 ? ["nF", 1e9] : ["pF", 1e12];
        const q = direct
          ? nombre(`Quelle valeur faut-il donner à la capacité $C$ pour capter la station, en ${cu[0]} ?`, C0 * cu[1], TOL, cu[0], "$F=\\dfrac{1}{2\\pi\\sqrt{LC}}$, donc $C=\\dots$ ; $L$ en henrys, $F$ en hertz.",
            pieges(C0 * cu[1], TOL, [{ v: (1 / (L * F * F)) * cu[1], fb: "Tu as oublié $4\\pi^2$ : $C=\\dfrac{1}{4\\pi^2LF^2}$.", erreur: "4π² oublié dans la formule de l’accord" }, { v: (1 / (4 * pi2 * L * F)) * cu[1], fb: "Tu as laissé la fréquence à la puissance 1. Elle est au carré : $N_0^2=\\dfrac{1}{4\\pi^2LC}$.", erreur: "fréquence non élevée au carré" }, { v: 4 * pi2 * L * F * F * cu[1], fb: "Tu as multiplié au lieu d’inverser : $C$ est dans le dénominateur de $N_0^2$, donc $C=\\dfrac{1}{4\\pi^2LN_0^2}$.", erreur: "C et L multipliés au lieu d’être inversés" }, { v: C0 * cu[1] * 1000, fb: "Tu as une puissance de dix de trop : convertis $L$ en henrys et $F$ en hertz.", erreur: "pF, nF, kHz ou mH non convertis" }]), "C d’accord")
          : null;
        if (direct) return { enonce: `<p>Un circuit bouchon de bobine $L=${lU(L)}$ doit capter la station de porteuse $F=${fU(F)}$.${note}</p>`, questions: [q, bouchon("Le rôle du circuit bouchon est de…")], correction: [{ tex: `C=\\dfrac{1}{4\\pi^{2}L\\,F^{2}}=${sci(C0, 3)}\\ ${m("F")}`, r: `avec $F$ en hertz et $L$ en henrys${pi2 === PI2_LECON ? ", $\\pi^2=10$" : ""}` }, { t: `Soit ${sg(C0 * cu[1], 3)} ${cu[0]}.` }] };
        const Cf = C0, qL = nombre(`On règle la capacité sur $C=${cU(Cf)}$ pour capter la station de porteuse $F=${fU(F)}$. Quelle est la valeur de la bobine $L$, en millihenrys ?`, L * 1e3, TOL, "mH", "$L=\\dfrac{1}{4\\pi^2C\\,F^2}$.",
          pieges(L * 1e3, TOL, [{ v: (1 / (Cf * F * F)) * 1e3, fb: "Tu as oublié $4\\pi^2$ : $L=\\dfrac{1}{4\\pi^2CF^2}$.", erreur: "4π² oublié dans la formule de l’accord" }, { v: (1 / (4 * pi2 * Cf * F)) * 1e3, fb: "Tu as laissé la fréquence à la puissance 1 : elle est au carré.", erreur: "fréquence non élevée au carré" }, { v: L, fb: "Tu as gardé $L$ en henrys. La question demande des millihenrys.", erreur: "pF, nF, kHz ou mH non convertis" }]), "L d’accord");
        return { enonce: `<p>Un circuit bouchon doit capter une station.${note}</p>`, questions: [qL, bouchon("Le rôle du circuit bouchon est de…")], correction: [{ tex: `L=\\dfrac{1}{4\\pi^{2}C\\,F^{2}}=${sci(L, 3)}\\ ${m("H")}`, r: "avec $F$ en hertz et $C$ en farads" }, { t: `Soit ${sg(L * 1e3, 3)} mH.` }] };
      }
      if (forme < 0.8) {
        /* forme 2023 R : les deux valeurs limites de la capacité pour une plage de fréquences */
        const { L, f1, f2 } = tire(() => ({ L: h.pick([0.5, 1, 2, 5, 10]) * 1e-3, f1: h.pick([150, 200, 300, 540]) * 1e3, f2: h.pick([280, 600, 1000, 1600]) * 1e3 }), (x) => x.f2 > 1.5 * x.f1 && Cc(x.L, x.f2) >= 1e-12 && Cc(x.L, x.f1) <= 5e-9);
        const Cmax = Cc(L, f1), Cmin = Cc(L, f2), cu = Cmax >= 1e-9 ? ["nF", 1e9] : ["pF", 1e12];
        const qa = nombre(`Quelle valeur maximale de la capacité capte la fréquence la plus basse, en ${cu[0]} ?`, Cmax * cu[1], TOL, cu[0], "La plus petite fréquence demande la plus grande capacité.",
          pieges(Cmax * cu[1], TOL, [{ v: Cmin * cu[1], fb: "Tu as échangé les deux capacités : la plus petite fréquence demande la plus grande capacité, puisque $C=\\dfrac{1}{4\\pi^2LF^2}$.", erreur: "C₁ et C₂ échangés" }, { v: (1 / (4 * pi2 * L * f1)) * cu[1], fb: "Tu as laissé la fréquence à la puissance 1 : elle est au carré.", erreur: "fréquence non élevée au carré" }, { v: Cmax * cu[1] * 1000, fb: "Tu as une puissance de dix de trop : convertis les kilohertz en hertz.", erreur: "pF, nF, kHz ou mH non convertis" }]), "C₁ pour la plus petite fréquence");
        const cu2 = Cmin >= 1e-9 ? ["nF", 1e9] : ["pF", 1e12];
        const qb = nombre(`Quelle valeur minimale de la capacité capte la fréquence la plus haute, en ${cu2[0]} ?`, Cmin * cu2[1], TOL, cu2[0], "La plus grande fréquence demande la plus petite capacité.",
          pieges(Cmin * cu2[1], TOL, [{ v: Cmax * cu2[1], fb: "Tu as échangé les deux capacités : la plus grande fréquence demande la plus petite capacité.", erreur: "C₁ et C₂ échangés" }, { v: (1 / (4 * pi2 * L * f2)) * cu2[1], fb: "Tu as laissé la fréquence à la puissance 1 : elle est au carré.", erreur: "fréquence non élevée au carré" }]), "C₂ pour la plus grande fréquence");
        return { enonce: `<p>Un circuit bouchon de bobine $L=${lU(L)}$ doit balayer la plage de fréquences de $f_1=${fU(f1)}$ à $f_2=${fU(f2)}$ en modulation d’amplitude, en réglant sa capacité.${note}</p>`, questions: [qa, qb],
          correction: [{ tex: `C_{\\max}=\\dfrac{1}{4\\pi^{2}L\\,f_1^{2}}=${sci(Cmax, 3)}\\ ${m("F")}`, r: "la plus petite fréquence" }, { tex: `C_{\\min}=\\dfrac{1}{4\\pi^{2}L\\,f_2^{2}}=${sci(Cmin, 3)}\\ ${m("F")}`, r: "la plus grande fréquence" }, { t: `Soit $C_{\\max}=${sgM(Cmax * cu[1], 3)}\\ \\mathrm{${cu[0]}}$ et $C_{\\min}=${sgM(Cmin * cu2[1], 3)}\\ \\mathrm{${cu2[0]}}$.` }] };
      }
      /* forme 2010 N : la bobine et la plage de capacité sont données ; la station est-elle captée ? */
      const cible = h.int(0, 2);   // la station captée, ou manquée au-dessus, ou au-dessous de la plage : le cas est tiré d’abord
      const { L, Ca, Cb, F } = tire(() => { const L = h.pick([2, 5, 10]) * 1e-3, Ca = h.pick([20, 50, 100]) * 1e-12, Cb = Ca * h.pick([3, 4]); const F = h.pick([150, 200, 300, 400, 540, 700, 900, 1200]) * 1e3; return { L, Ca, Cb, F }; }, (x) => { const c = Cc(x.L, x.F); const cas = c > x.Cb ? 2 : c >= x.Ca ? 0 : 1; return cas === cible && c > 0 && !prox(c, x.Ca, 0.06) && !prox(c, x.Cb, 0.06) && c >= 5e-12 && c <= 5e-9; });
      const Creq = Cc(L, F), dedans = Creq >= Ca && Creq <= Cb, cu = Creq >= 1e-9 ? ["nF", 1e9] : ["pF", 1e12];
      const rep = dedans ? "captée : $C$ est dans la plage" : Creq > Cb ? "manquée : $C$ est au-dessus de la plage" : "manquée : $C$ est au-dessous de la plage";
      const tous = ["captée : $C$ est dans la plage", "manquée : $C$ est au-dessus de la plage", "manquée : $C$ est au-dessous de la plage"];
      const Cs = `${sg(Creq * cu[1], 3)} ${cu[0]}`, plage = `[${sg(Ca * cu[1], 3)} ; ${sg(Cb * cu[1], 3)}] ${cu[0]}`;
      // un retour par option, écrit d'après les valeurs tirées
      const fbDe = (t) => t === tous[0] ? { fb: `Ici C = ${Cs} est hors de la plage ${plage} : la station n’est pas captée.`, erreur: "capacité nécessaire non comparée à la plage" }
        : dedans ? { fb: `Ici C = ${Cs} est dans la plage ${plage} : la station est captée.`, erreur: "comparaison à la plage inversée" }
        : { fb: `Ici C = ${Cs} est ${Creq > Cb ? "au-dessus" : "au-dessous"} de la plage, pas ${Creq > Cb ? "au-dessous" : "au-dessus"}.`, erreur: "comparaison à la plage inversée" };
      const q1 = nombre(`Quelle capacité $C$ faut-il pour capter la station de porteuse $F=${fU(F)}$, en ${cu[0]} ?`, Creq * cu[1], TOL, cu[0], "$C=\\dfrac{1}{4\\pi^2LF^2}$.",
        pieges(Creq * cu[1], TOL, [{ v: (1 / (L * F * F)) * cu[1], fb: "Tu as oublié $4\\pi^2$ : $C=\\dfrac{1}{4\\pi^2LF^2}$.", erreur: "4π² oublié dans la formule de l’accord" }, { v: (1 / (4 * pi2 * L * F)) * cu[1], fb: "Tu as laissé la fréquence à la puissance 1 : elle est au carré.", erreur: "fréquence non élevée au carré" }]), "C d’accord pour une station");
      const q2 = qcm(h, "La station est…", rep, tous.filter((x) => x !== rep).map((t) => ({ t, ...fbDe(t) })), "la station captée ou non par le circuit bouchon");
      return { enonce: `<p>Le circuit bouchon d’un récepteur a une bobine $L=${lU(L)}$ et un condensateur variable, réglable de $${cU(Ca)}$ à $${cU(Cb)}$.${note}</p>`, questions: [q1, q2],
        correction: [{ tex: `C=\\dfrac{1}{4\\pi^{2}L\\,F^{2}}=${sci(Creq, 3)}\\ ${m("F")}`, r: "la capacité d’accord" }, { t: `Plage : de ${sg(Ca * cu[1], 3)} à ${sg(Cb * cu[1], 3)} ${cu[0]}. Réponse : ${rep}.` }] };
    },
  },

  /* 6 : le détecteur d'enveloppe (P, niveau 3) : forme 2025 N, choix de R, tracés de u_C */
  {
    id: "detection",
    titre: "Le détecteur d’enveloppe : constante de temps et périodes",
    niveau: 3,
    capacites: C("1.3.4.17", "1.3.4.19", "1.3.4.16", "1.3.4.12"),
    erreurs: ["condition inversée : τ ≪ T_p", "plus grand, c’est mieux : τ ≥ T_s", "T_p et T_s échangés", "kΩ, nF, kHz ou µF non convertis", "tracé de u_C associé au mauvais τ"],
    gen(h) {
      const forme = h.r();
      if (forme < 0.55) {
        const cas = h.pick(["bonne", "grand", "petit"]);
        const t = tire(() => {
          const fp = h.pick([100, 162, 200, 540, 1000]) * 1e3, ratio = h.pick([30, 40, 100]), fs = fp / ratio;
          const fsr = h.pick([0.1, 0.2, 0.5, 1, 2, 5]) * 1e3;
          const Cc = h.pick([1e-9, 10e-9, 100e-9, 1e-6]), Tp = 1 / fp, Ts = 1 / fsr;
          const tau = cas === "bonne" ? Math.sqrt(10 * Tp * (Ts / 3)) : cas === "grand" ? h.pick([1.2, 2, 5]) * Ts : h.pick([0.2, 0.5, 1]) * Tp;
          const R = tau / Cc;
          return { fp, fs: fsr, Cc, R, Tp, Ts };
        }, (x) => { const R = Math.round(x.R / (10 ** Math.floor(Math.log10(x.R) - 1))) * 10 ** Math.floor(Math.log10(x.R) - 1), tau = R * x.Cc; x.R = R; const ok = cas === "bonne" ? tau >= 10 * x.Tp && tau <= x.Ts / 3 : cas === "grand" ? tau >= x.Ts : tau <= x.Tp; return ok && x.R >= 50 && x.R <= 5e6 && x.Ts >= 30 * x.Tp; });
        const { fp, fs, Cc, R, Tp, Ts } = t, tau = R * Cc;
        const rep = cas === "bonne" ? "de bonne qualité : $T_p\\ll\\tau<T_s$" : cas === "grand" ? "de mauvaise qualité : $\\tau$ dépasse $T_s$" : "de mauvaise qualité : $\\tau$ n’est pas assez grand devant $T_p$";
        const tous = [["de bonne qualité : $T_p\\ll\\tau<T_s$", "Ici $\\tau$ ne remplit pas toute la condition : regarde sa valeur par rapport à $T_p$ et à $T_s$.", cas === "grand" ? "plus grand, c’est mieux : τ ≥ T_s" : "condition inversée : τ ≪ T_p"], ["de mauvaise qualité : $\\tau$ dépasse $T_s$", `Ici $\\tau=${tU(tau)}$ ne dépasse pas $T_s=${tU(Ts)}$.`, "plus grand, c’est mieux : τ ≥ T_s"], ["de mauvaise qualité : $\\tau$ n’est pas assez grand devant $T_p$", `Ici $\\tau=${tU(tau)}$ est bien plus grand que $T_p=${tU(Tp)}$.`, "condition inversée : τ ≪ T_p"]];
        const qv = qcm(h, "La démodulation est…", rep, tous.filter((x) => x[0] !== rep).map(([t0, fb, erreur]) => ({ t: t0, fb, erreur })), "la qualité du détecteur d’enveloppe");
        const qs = [
          nombre("Calculer la constante de temps $\\tau=RC$, en microsecondes.", tau * 1e6, TOL, "µs", "$R$ en ohms, $C$ en farads, $\\tau$ en secondes.",
            pieges(tau * 1e6, TOL, [{ v: tau * 1e3, fb: "Tu as donné $\\tau$ en millisecondes : la question demande des microsecondes.", erreur: "kΩ, nF, kHz ou µF non convertis" }, { v: tau, fb: "Tu as laissé $\\tau$ en secondes : la question demande des microsecondes.", erreur: "kΩ, nF, kHz ou µF non convertis" }]), "τ = RC"),
          nombre("Calculer la période de la porteuse $T_p$, en microsecondes.", Tp * 1e6, TOL, "µs", "$T_p=\\dfrac{1}{F_p}$, avec $F_p$ en hertz.",
            pieges(Tp * 1e6, TOL, [{ v: Tp * 1e6 * 1000, fb: "Tu as gardé $F_p$ en kilohertz dans l’inverse : convertis-la en hertz.", erreur: "kΩ, nF, kHz ou µF non convertis" }, { v: Ts * 1e6, fb: "Tu as calculé la période du message. La porteuse est la plus rapide : $T_p=1/F_p$.", erreur: "T_p et T_s échangés" }]), "la période de la porteuse"),
          nombre("Calculer la période du signal modulant $T_s$, en millisecondes.", Ts * 1e3, TOL, "ms", "$T_s=\\dfrac{1}{f_s}$, avec $f_s$ en hertz.",
            pieges(Ts * 1e3, TOL, [{ v: Ts * 1e3 * 1000, fb: "Tu as gardé $f_s$ en kilohertz dans l’inverse : convertis-la en hertz.", erreur: "kΩ, nF, kHz ou µF non convertis" }, { v: Tp * 1e3, fb: "Tu as calculé la période de la porteuse. Le message est le plus lent : $T_s=1/f_s$.", erreur: "T_p et T_s échangés" }]), "la période du signal modulant"),
          qv];
        return { enonce: `<p>Dans un récepteur, le détecteur d’enveloppe comprend une diode idéale, un conducteur ohmique de résistance $R=${rU(R)}$ et un condensateur de capacité $C=${cU(Cc)}$ en parallèle. Le signal modulé a pour porteuse $F_p=${fU(fp)}$ et pour signal modulant $f_s=${fU(fs)}$.</p>`, questions: qs,
          correction: [{ tex: `\\tau=RC=${sci(tau, 3)}\\ ${m("s")}`, r: "$R$ en ohms, $C$ en farads" }, { tex: `T_p=\\dfrac{1}{F_p}=${sci(Tp, 3)}\\ ${m("s")}`, r: "$F_p$ en hertz" }, { tex: `T_s=\\dfrac{1}{f_s}=${sci(Ts, 3)}\\ ${m("s")}`, r: "$f_s$ en hertz" }, { t: `Conclusion : ${rep}.` }] };
      }
      if (forme < 0.8) {
        /* choisir R, parmi quatre valeurs, pour une bonne détection */
        const t = tire(() => { const fp = h.pick([100, 200, 500, 1000]) * 1e3, fs = h.pick([0.5, 1, 2, 5]) * 1e3, Cc = h.pick([1e-9, 10e-9, 100e-9]); return { fp, fs, Cc }; }, (x) => x.fp / x.fs >= 40);
        const { fp, fs, Cc } = t, Tp = 1 / fp, Ts = 1 / fs, tauB = Math.sqrt(10 * Tp * (Ts / 3));
        const arr = (x) => { const e = 10 ** Math.floor(Math.log10(x) - 1); return Math.round(x / e) * e; };
        const Rb = arr(tauB / Cc), tb = Rb * Cc;
        // deux ou trois valeurs trop petites ou trop grandes, en nombre tiré : le bon R n'est pas toujours le deuxième en valeur
        const nPetits = h.pick([1, 2]), jit = () => h.pick([1, 1.3, 1.7]);
        const petits = h.melange([0.03, 0.1, 0.3]).slice(0, nPetits).map((k) => ({ R: arr((k * jit() * Tp) / Cc), petit: true }));
        const grands = h.melange([1.5, 3, 10, 30]).slice(0, 3 - nPetits).map((k) => ({ R: arr((k * jit() * Ts) / Cc), petit: false }));
        if (!(tb >= 10 * Tp && tb <= Ts / 3)) return EXERCICES[5].gen(h);
        const lib = (R) => `$R=${rU(R)}$`;
        const q = qcm(h, "Quelle résistance donne une bonne détection d’enveloppe ?", lib(Rb), [...petits, ...grands].map((o) => o.petit
          ? { t: lib(o.R), fb: "Avec cette valeur, $\\tau$ est plus court que $T_p$ : le condensateur se décharge entre deux sommets et $u_C$ suit la porteuse.", erreur: "condition inversée : τ ≪ T_p" }
          : { t: lib(o.R), fb: "Avec cette valeur, $\\tau$ dépasse $T_s$ : le condensateur ne se décharge pas assez et $u_C$ rate les creux de l’enveloppe.", erreur: "plus grand, c’est mieux : τ ≥ T_s" }), "le choix de R pour un détecteur d’enveloppe");
        return { enonce: `<p>Un détecteur d’enveloppe a un condensateur $C=${cU(Cc)}$. Le signal modulé a pour porteuse $F_p=${fU(fp)}$ et pour signal modulant $f_s=${fU(fs)}$. Pour une bonne détection, il faut $T_p\\ll\\tau<T_s$.</p>`, questions: [q],
          correction: [{ tex: `T_p=${sci(Tp, 3)}\\ ${m("s")}\\ ;\\ T_s=${sci(Ts, 3)}\\ ${m("s")}`, r: "les périodes à comparer" }, { tex: `\\tau=RC=${sci(tb, 3)}\\ ${m("s")}\\ \\Rightarrow\\ T_p\\ll\\tau<T_s`, r: `pour $R=${rU(Rb)}$` }] };
      }
      /* trois tracés de u_C à associer à trois valeurs de R */
      const r = h.pick([40, 50]), Fp = 10e3, fs = Fp / r, Cc = 10e-9, Tp = 1 / Fp, Ts = 1 / fs;
      const arr = (x) => { const e = 10 ** Math.floor(Math.log10(x) - 1); return Math.round(x / e) * e; };
      const Rs = arr((0.3 * Tp) / Cc), Rb = arr(Math.sqrt(Tp * Ts) / Cc), Rg = arr((1.5 * Ts) / Cc);
      const ordre = h.melange([0, 1, 2]), Rl = [Rs, Rb, Rg], noms = ["suit la porteuse", "suit l’enveloppe", "rate les creux"];
      const x0 = 12, dxp = 188, W = 3 * dxp + 24, Hh = 110;
      const fig = `<div class="exos-rang" role="group" aria-label="Trois tracés de la tension aux bornes du condensateur, a, b et c">${ordre.map((k, pos) => {
        const sim = simulerUc(Rl[k], 1.5 * Ts, { fp: Fp, fs, u0: 4, sm: 2, C: Cc }), n = sim.ts.length, tmax = sim.ts[n - 1];
        let d = "", e1 = "";
        for (let i = 0; i < n; i += 2) d += `${i ? "L" : "M"}${(10 + (200 * sim.ts[i]) / tmax).toFixed(1)} ${(120 - (sim.uc[i] / 3.6) * 100).toFixed(1)}`;
        for (let i = 0; i <= 100; i++) { const tt = (tmax * i) / 100; e1 += `${i ? "L" : "M"}${(10 + (200 * tt) / tmax).toFixed(1)} ${(120 - ((0.5 * (4 + 2 * Math.cos(2 * Math.PI * fs * tt))) / 3.6) * 100).toFixed(1)}`; }
        return `<svg viewBox="0 0 220 150" role="img" aria-label="Le tracé (${"abc"[pos]})"><rect x="10" y="12" width="200" height="108" fill="none" stroke="${GRIS}" stroke-width="1.2"/><path d="${e1}" fill="none" stroke="${GRIS}" stroke-width="1.4" stroke-dasharray="4 4"/><path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="1.8"/><text x="110" y="142" text-anchor="middle" font-size="16" fill="${ENCRE}">(${"abc"[pos]})</text></svg>`;
      }).join("")}</div>`;
      const cible = h.int(0, 2), lettre = "abc"[ordre.indexOf(cible)];
      const q = qcm(h, `Le tracé (${lettre}) correspond à…`, `$R=${rU(Rl[cible])}$`, [0, 1, 2].filter((k) => k !== cible).map((k) => ({ t: `$R=${rU(Rl[k])}$`, fb: k === 0 ? "Avec cette valeur, $\\tau$ est plus court que $T_p$ : $u_C$ suivrait la porteuse, avec des dents profondes." : k === 2 ? "Avec cette valeur, $\\tau$ dépasse $T_s$ : $u_C$ resterait haute et raterait les creux de l’enveloppe." : "Avec cette valeur, $\\tau$ est entre $T_p$ et $T_s$ : $u_C$ suivrait l’enveloppe, sans dents ni creux ratés.", erreur: "tracé de u_C associé au mauvais τ" })), "associer un tracé de la tension du condensateur à la valeur de R");
      return { enonce: `<p>On visualise la tension $u_C$ aux bornes du condensateur d’un détecteur d’enveloppe, de capacité $C=${cU(Cc)}$, pour trois valeurs de $R$ : $${rU(Rs)}$, $${rU(Rb)}$ et $${rU(Rg)}$. La porteuse a pour fréquence $F_p=${fU(Fp)}$ et le message $f_s=${fU(fs)}$. Les pointillés donnent l’enveloppe.</p>${fig}`, questions: [q],
        correction: [{ tex: `T_p=${sci(Tp, 3)}\\ ${m("s")}\\ ;\\ T_s=${sci(Ts, 3)}\\ ${m("s")}`, r: "les périodes à comparer à $\\tau=RC$" }, { t: `Le tracé (${lettre}) ${noms[cible]} : $\\tau=${tU(Rl[cible] * Cc)}$, soit ${cible === 0 ? "plus court que $T_p$" : cible === 1 ? "bien plus long que $T_p$ et plus court que $T_s$" : "plus long que $T_s$"}.` }] };
    },
  },

  /* 7 : le récepteur, les étages et la chaîne (E, niveau 2) : rôles, composants, ordre, oscillogrammes de la forme 2012 R */
  {
    id: "recepteur",
    titre: "Les étages d’un récepteur radio AM",
    niveau: 2,
    capacites: C("1.3.4.1", "1.3.4.11", "1.3.4.13", "1.3.4.14", "1.3.4.16", "1.3.4.19", "1.3.4.12"),
    erreurs: ["le circuit bouchon supposé démoduler", "rôle du condensateur en série donné au circuit bouchon", "les rôles de la diode et du condensateur en série échangés", "la modulation placée après l’émission", "l’accord et la détection échangés", "un condensateur en série supposé bloquer toute tension", "diode bloquée supposée conduire", "la composante continue prise pour le message", "tracés de tensions mal associés"],
    gen(h) {
      const POOL = [
        { g: "bouchon", sujet: "le rôle du circuit bouchon", q: "Un étage contient une bobine et un condensateur variable en parallèle, reliés à l’antenne. Son rôle est de…", ok: "sélectionner la station voulue",
          faux: [{ t: "démoduler le signal reçu", fb: "Le circuit bouchon trie par la fréquence ; la démodulation se fait après lui, avec la diode et le condensateur.", erreur: "le circuit bouchon supposé démoduler" }, { t: "ôter la composante continue", fb: "C’est le rôle du condensateur en série, plus loin dans la chaîne. Le circuit bouchon choisit la station.", erreur: "rôle du condensateur en série donné au circuit bouchon" }] },
        { g: "detect", sujet: "le rôle de la diode et du condensateur en parallèle sur R", q: "Un étage contient une diode, puis un conducteur ohmique et un condensateur en parallèle. Son rôle est de…", ok: "détecter l’enveloppe du signal modulé",
          faux: [{ t: "sélectionner la station voulue", fb: "La sélection se fait par le circuit bouchon, avant la détection.", erreur: "le circuit bouchon supposé démoduler" }, { t: "ôter la composante continue du signal", fb: "La diode et le condensateur suivent l’enveloppe. La composante continue est ôtée ensuite, par un condensateur en série.", erreur: "les rôles de la diode et du condensateur en série échangés" }] },
        { g: "serie", sujet: "le rôle du condensateur en série", q: "Un étage contient un condensateur placé en série dans la ligne, suivi d’un conducteur ohmique vers la masse. Son rôle est de…", ok: "ôter la composante continue",
          faux: [{ t: "bloquer toute tension", fb: "Tu as vu le condensateur comme un interrupteur ouvert, comme en régime permanent. Une tension qui varie le traverse : seule la partie constante est arrêtée.", erreur: "un condensateur en série supposé bloquer toute tension" }, { t: "retrouver l’enveloppe", fb: "L’enveloppe est retrouvée avant, par la diode et le condensateur en parallèle. Ce condensateur-ci ôte la composante continue.", erreur: "les rôles de la diode et du condensateur en série échangés" }] },
        { g: "diode", sujet: "la diode bloquée", q: "Dans le détecteur d’enveloppe, quand la tension d’entrée devient inférieure à celle du condensateur, la diode est…", ok: "bloquée, et le condensateur se décharge dans la résistance",
          faux: [{ t: "passante, et le condensateur se décharge dans la source", fb: "Tu as fait conduire la diode dans le mauvais cas. Elle ne conduit que quand la tension d’entrée dépasse celle du condensateur.", erreur: "diode bloquée supposée conduire" }, { t: "passante, et le condensateur reste chargé", fb: "La diode est bloquée dans ce cas, et le condensateur se décharge dans la résistance.", erreur: "diode bloquée supposée conduire" }] },
        { g: "chaine", sujet: "l’ordre des opérations de l’émission à la réception", q: "Dans l’ordre, de la voix au haut-parleur, on trouve…", ok: "la modulation, l’émission, l’accord, la détection",
          faux: [{ t: "l’émission, la modulation, l’accord, la détection", fb: "On module avant d’émettre : l’antenne émet déjà l’onde modulée.", erreur: "la modulation placée après l’émission" }, { t: "la modulation, l’émission, la détection, l’accord", fb: "On sélectionne la station avant de démoduler : l’accord précède la détection.", erreur: "l’accord et la détection échangés" }] },
        { g: "moy", sujet: "la composante continue d’un signal démodulé", q: "À la sortie du détecteur d’enveloppe, la tension…", ok: "a la forme du message, mais reste positive",
          faux: [{ t: "est le message seul, centré sur zéro", fb: "Le détecteur suit l’enveloppe, qui est toujours positive : il reste une composante continue, ôtée par le condensateur en série.", erreur: "la composante continue prise pour le message" }, { t: "est la composante continue, sans le message", fb: "Elle contient aussi la partie variable, qui est le message : seule la partie constante est inutile.", erreur: "la composante continue prise pour le message" }] },
      ];
      const forme = h.r();
      if (forme < 0.35) {
        /* forme 2012 R, question 3 : associer trois oscillogrammes aux tensions de sortie des parties */
        const fs = h.pick([2, 4, 5]), r = h.pick([14, 18, 20]), x0 = 10, W = 200, T = 3;
        const courbes = [
          { n: "la tension modulée", f: (x) => (0.45 + 0.35 * Math.cos(2 * Math.PI * x * T)) * Math.cos(2 * Math.PI * x * T * r) },
          { n: "l’enveloppe, toujours positive", f: (x) => 0.5 + 0.38 * Math.cos(2 * Math.PI * x * T) },
          { n: "le message, centré sur zéro", f: (x) => 0.5 * Math.cos(2 * Math.PI * x * T) },
        ];
        const ordre = h.melange([0, 1, 2]);
        const fig = `<div class="exos-rang" role="group" aria-label="Trois oscillogrammes, a, b et c">${ordre.map((k, pos) => {
          let d = ""; for (let i = 0; i <= 500; i++) { const x = i / 500; d += `${i ? "L" : "M"}${(x0 + W * x).toFixed(1)} ${(66 - courbes[k].f(x) * 56).toFixed(1)}`; }
          return `<svg viewBox="0 0 220 150" role="img" aria-label="L’oscillogramme (${"abc"[pos]})"><line x1="10" y1="66" x2="210" y2="66" stroke="${GRIS}" stroke-width="1.4"/><path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="1.6"/><text x="110" y="142" text-anchor="middle" font-size="16" fill="${ENCRE}">(${"abc"[pos]})</text></svg>`;
        }).join("")}</div>`;
        const qs = [0, 1, 2].map((pos) => qcm(h, `L’oscillogramme (${"abc"[pos]}) montre…`, courbes[ordre[pos]].n,
          [0, 1, 2].filter((k) => k !== ordre[pos]).map((k) => ({ t: courbes[k].n, fb: `Regarde le tracé : il n’est pas ${courbes[k].n}. Compare avec l’axe de zéro et avec les oscillations rapides.`, erreur: "tracés de tensions mal associés" })), "associer un tracé à la tension d’une partie du récepteur"));
        return { enonce: `<p>Dans un récepteur radio, trois tensions sont visualisées : à la sortie du circuit d’accord, à la sortie du détecteur d’enveloppe et à la sortie du condensateur en série. Les trois oscillogrammes sont ci-dessous, dans un ordre quelconque ; la ligne continue est le zéro.</p>${fig}`, questions: qs,
          correction: ordre.map((k, pos) => ({ t: `(${"abc"[pos]}) : ${courbes[k].n}.` })) };
      }
      const ch = h.melange(POOL).slice(0, 3);
      return { enonce: "<p>Trois questions sur les étages d’un récepteur radio AM.</p>", questions: ch.map((c) => qcm(h, c.q, c.ok, c.faux, c.sujet)), correction: ch.map((c) => ({ t: `${c.q} ${c.ok}.` })) };
    },
  },
];
