// @ts-nocheck
/**
 * Les exercices de la leçon « Le circuit RLC série : le régime sinusoïdal forcé » (V3), huit gabarits (plan :
 * docs/refonte/specs/rlc-force.md §8). Chaque réponse est calculée ici, à partir des fonctions de rlc-force-outils.js ;
 * le vérificateur (scripts/pilotes-exercices.mjs) rejoue des centaines de tirages. Un leurre calculé qui retombe sur la
 * bonne réponse (à deux tolérances près) est retiré du tirage (`pieges`), et les tirages où deux grandeurs de natures
 * différentes ont le même chiffre sont REJETÉS (`tire`) : la règle B3, « un leurre mène toujours à un résultat faux ».
 *
 * Filières : SM seulement (le régime forcé n'est ni au cadre PC ni au cadre SVT) ; capacités `pc-sm 1.3.3.15` à `1.3.3.26`.
 * Niveaux d'habileté SM (`pc-sm.yaml` p. 19) : R 45, E 15, P 40, répartis également entre les gabarits d'un niveau : le
 * format des gabarits n'a pas de poids de tirage, la répartition reste une décision du plan, non appliquée ici.
 *
 * Tirage : L de 1 mH à 1 H, C de 10 nF à 10 µF, gardés si N₀ est entre 50 Hz et 20 kHz ; R + r gardée si Q est entre 1,5 et
 * 10 ; U dans {1 ; 2 ; 5 ; 6 ; 10} V ; une fois sur deux, « On prend π² = 10 ».
 * Tolérances : 2 % pour un calcul depuis des valeurs imprimées ; 12 % pour une valeur lue sur une courbe quadrillée, et
 * toute question qui se calcule depuis cette lecture hérite de la même tolérance (aucune question ne redonne une valeur
 * qu'une précédente fait trouver).
 * Interdits (plan §8) : aucun gabarit ne teste le régime transitoire ; aucun ne demande de restituer « la bande passante est la
 * bande où P ≥ P₀/2 » ; aucun ne dit « faux » d'une méthode juste mais hors cadre.
 */
import { frTex } from "./nombre.js";
import { Q as facteurQ } from "../rlc-force-outils.js";

const CAP = (...ids) => ids.map((id) => `pc-sm ${id}`);
const TOL = { rel: 0.02 }, LU = { rel: 0.12 };

/** retire les pièges qui tombent dans la tolérance de la bonne réponse ou d'un autre piège */
function pieges(rep, tol, liste) {
  const seuil = tol.abs != null ? tol.abs : Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= 2 * seuil) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= Math.max(Math.abs(q.v) * 0.02, 1e-12))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) { let t = f(); for (let i = 0; i < 400 && !ok(t); i++) t = f(); return t; }
const num = (x, n = 3) => {
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e5 || a < 1e-3)) { const e = Math.floor(Math.log10(a)); return `${frTex(x / 10 ** e, n - 1)}\\times10^{${e}}`; }
  const e = Math.floor(Math.log10(a || 1));
  return frTex(x, Math.max(0, n - 1 - e));
};
/** l'axe des fréquences d'une figureI est gradué en kHz dès que N₀ ≥ 1 kHz ; l'énoncé et les réponses suivent le même test */
const axeKHz = (N0) => N0 >= 1000;
const QUAD = "en abscisse, chaque petite division vaut un cinquième de la graduation principale ; en ordonnée, elle en vaut la moitié";
const nb = (x) => String(Number(x.toPrecision(3))).replace(".", "{,}");
const hzU = (x) => (Math.abs(x) >= 1000 ? ["kHz", 1e3] : ["Hz", 1]);
const hzTex = (x, n = 3) => { const [u, f] = hzU(x); return `${num(x / f, n)}\\ \\text{${u}}`; };
const lTex = (l) => (l >= 1 ? `${num(l, 3)}\\ \\text{H}` : `${num(l * 1e3, 3)}\\ \\text{mH}`);
const cTex = (c) => (c >= 1e-6 ? `${num(c * 1e6, 3)}\\ \\mu\\text{F}` : `${num(c * 1e9, 3)}\\ \\text{nF}`);
const mA = (i) => `${num(i * 1e3, 3)}\\ \\text{mA}`;
const encre = "var(--color-text-primary)", gris = "var(--color-text-secondary)", accent = "var(--color-signal)";
const f1 = (v) => v.toFixed(1);
const qcm = (h, q, bonne, leurres, sujet) => ({ type: "qcm", q, sujet, options: h.melange([{ t: bonne, ok: true }, ...leurres.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) });
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pg, sujet });
const PIV = (h) => (h.r() < 0.5 ? { pi2: 10, note: "On prend $\\pi^2 = 10$." } : { pi2: Math.PI ** 2, note: "" });
const US = [1, 2, 5, 6, 10];
const LS = [1e-3, 2e-3, 5e-3, 1e-2, 2e-2, 5e-2, 0.1, 0.2, 0.5, 1], CS = [10e-9, 22e-9, 47e-9, 0.1e-6, 0.22e-6, 0.47e-6, 1e-6, 2.2e-6, 4.7e-6, 10e-6];
const RTS = [5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200, 300, 500, 800, 1000, 1500, 2000, 3000, 5000];
const N0de = (L, C, pi2) => 1 / (2 * Math.sqrt(pi2 * L * C));

/** un tirage L, C, R + r : N₀ entre 50 Hz et 20 kHz, Q entre 1,5 et 10 */
function circuit(h, pi2) {
  return tire(() => {
    const L = h.pick(LS), C = h.pick(CS), N0 = N0de(L, C, pi2), Z = Math.sqrt(L / C);
    const cand = RTS.filter((r) => Z / r >= 1.5 && Z / r <= 10);
    if (!cand.length) return { L, C, N0, Rt: NaN };
    return { L, C, N0, Rt: h.pick(cand), Z };
  }, (t) => Number.isFinite(t.Rt) && t.N0 >= 50 && t.N0 <= 20000);
}
/** I/I₀ d'une résonance de facteur de qualité Q, à la fréquence relative x = N/N₀ (la forme de la courbe : jamais écrite) */
const rap = (Q, x) => 1 / Math.sqrt(1 + Q * Q * (x - 1 / x) ** 2);
/** les deux fréquences où I = I₀/k : x₁ x₂ = 1, x₂ − x₁ = √(k² − 1)/Q  */
const bandeRel = (Q, k = Math.SQRT2) => { const w = Math.sqrt(k * k - 1) / Q, x2 = (w + Math.sqrt(w * w + 4)) / 2; return { x1: 1 / x2, x2 }; };

/* ---------- les figures : un quadrillage, des jetons de couleur seulement ---------- */
const trait = (x1, y1, x2, y2, c, w, op = 1, extra = "") => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}" stroke-opacity="${op}" ${extra}/>`;
const texte = (x, y, s, a = "middle", c = encre, fs = 18) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-size="${fs}" fill="${c}">${s}</text>`;
const tspanIndice = (base, ind) => `${base}<tspan dy="4" font-size="12">${ind}</tspan><tspan dy="-4">\u200b</tspan>`;
/** une courbe I(N) sur un quadrillage fin : sous-graduations, un axe N de a à b */
function figureI({ N0, courbes, aria }) {
  const W = 640, L = 62, R = 622, T = 20, B = 270, H = B - T;
  const Imax = Math.max(...courbes.map((c) => c.I0));
  const pas = [50, 100, 200, 250, 500, 1000, 2000, 5000].find((s) => { const a = Math.floor((0.5 * N0) / s) * s, b = Math.ceil((1.5 * N0) / s) * s; const n = (b - a) / s; return n >= 4 && n <= 8; }) || 1000;
  const a = Math.floor((0.5 * N0) / pas) * pas, b = Math.ceil((1.5 * N0) / pas) * pas, kHz = axeKHz(N0);
  const X = (n) => L + ((n - a) / (b - a)) * (R - L), Y = (i) => B - (i / (Imax * 1.1)) * H;
  let g = "";
  const mineur = pas / 5;
  for (let n = a; n <= b + 1e-6; n += mineur) { const maj = Math.abs(((n - a) / pas) - Math.round((n - a) / pas)) < 1e-6; g += trait(X(n), T, X(n), B, gris, maj ? 1.2 : 0.6, maj ? 0.9 : 0.5); if (maj) g += texte(X(n), B + 24, kHz ? String(+(n / 1000).toFixed(2)).replace(".", ",") : String(Math.round(n)), "middle", encre, 17); }
  const pasI = Imax / 10;
  for (let j = 0; j <= 11; j++) { const v = pasI * j, maj = j % 2 === 0; g += trait(L, Y(v), R, Y(v), gris, maj ? 1.2 : 0.6, maj ? 0.9 : 0.5); if (maj && j <= 10) g += texte(L - 8, Y(v) + 6, String(+(v * 1e3).toPrecision(3)).replace(".", ","), "end", encre, 17); }
  g += trait(L, T, L, B, encre, 1.8) + trait(L, B, R, B, encre, 1.8);
  courbes.forEach((c, k) => {
    let d = "";
    for (let i = 0; i <= 240; i++) { const n = a + ((b - a) * i) / 240; d += `${i ? "L" : "M"}${f1(X(n))} ${f1(Y(c.I0 * rap(c.Q, n / N0)))}`; }
    g += `<path d="${d}" fill="none" stroke="${k === 0 ? encre : accent}" stroke-width="3"/>`;
    if (c.nom) g += texte(X(N0) + 14, Y(c.I0) - 6 + (k ? 0 : 0), c.nom, "start", k === 0 ? encre : accent, 19);
  });
  g += texte(R, B + 50, kHz ? "N (kHz)" : "N (Hz)", "end", encre, 18) + texte(L + 6, T - 4, "I (mA)", "start", encre, 18);
  return `<svg viewBox="0 0 ${W} ${B + 62}" role="img" aria-label="${aria}">${g}</svg>`;
}
/** un écran à deux voies : 10 × 8 divisions, deux sinusoïdes de 3 divisions d'amplitude ; la voie `meneuse` passe la première */
function figureEcran({ nT, tau, meneuse, sens }) {
  const W = 640, L = 30, T = 14, dx = 56, dy = 28, H = dy * 8, xc = T + H / 2;
  const X = (d) => L + dx * d, Y = (v) => xc - v * dy;
  let g = "";
  for (let i = 0; i <= 10; i++) g += trait(X(i), T, X(i), T + H, gris, i === 0 || i === 10 ? 1.4 : 0.7, i === 0 || i === 10 ? 1 : 0.55);
  for (let j = 0; j <= 8; j++) g += trait(L, T + j * dy, L + 10 * dx, T + j * dy, gris, j === 4 ? 1.4 : 0.7, j === 4 ? 1 : 0.55);
  const x1 = 1.5, voie = (k, c) => {
    const xm = k === meneuse ? x1 : x1 + tau;
    let d = ""; for (let i = 0; i <= 300; i++) { const x = (10 * i) / 300; d += `${i ? "L" : "M"}${f1(X(x))} ${f1(Y(3 * Math.cos((2 * Math.PI * (x - xm)) / nT)))}`; }
    return `<path d="${d}" fill="none" stroke="${c}" stroke-width="3"/>`;
  };
  g += voie(1, encre) + voie(2, accent);
  g += texte(L + 10 * dx, T + H + 22, `${String(sens).replace(".", ",")} ms/div`, "end", encre, 18);
  // un trait par voie, pas un nom de couleur : l'encre est noire en clair et blanche en sombre
  [[L, "1", encre], [L + 100, "2", accent]].forEach(([x, k, c]) => {
    g += trait(x, T + H + 16, x + 34, T + H + 16, c, 3, 1);
    g += `<text x="${x + 42}" y="${T + H + 22}" font-size="18" fill="${encre}">${tspanIndice("Y", k)}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${T + H + 34}" role="img" aria-label="Un écran d’oscilloscope à deux voies, dix divisions en abscisse">${g}</svg>`;
}

export const EXERCICES = [
  /* 1 : la fréquence propre, N₀ = 1/(2π√(LC)) */
  {
    id: "force-n0", titre: "La fréquence propre d’un circuit RLC", niveau: 1, cadre: "R", filieres: ["SM"],
    capacites: CAP("1.3.3.20"),
    erreurs: ["ω₀ pris pour N₀", "√(L/C) pris pour √(LC)", "préfixe non converti", "N₀ prise proportionnelle à 1/(LC)", "N₀ calculée avec R", "π² oublié", "N₀ prise proportionnelle à 1/L", "N₀ croissante avec L", "N₀ ne dépend pas de L"],
    gen(h) {
      const { pi2, note } = PIV(h);
      const T = circuit(h, pi2), N0 = T.N0, [uN, fN] = hzU(N0), tol = TOL, mode = h.pick(["calc", "inv"]);
      const [fC, uC] = T.C >= 1e-6 ? [1e-6, "µF"] : [1e-9, "nF"];
      const enonce = mode === "calc"
        ? `<p>Un circuit série comprend un condensateur de capacité $C = ${cTex(T.C)}$, une bobine d’inductance $L = ${lTex(T.L)}$ et une résistance totale $R + r = ${num(T.Rt, 3)}\\ \\Omega$. Un GBF le fait osciller. ${note}</p>`
        : `<p>Un circuit série comprend un condensateur de capacité $C = ${cTex(T.C)}$ et une bobine d’inductance $L$ inconnue. À la résonance d’intensité, la fréquence du GBF est $N_0 = ${hzTex(N0)}$. La résistance totale est $R + r = ${num(T.Rt, 3)}\\ \\Omega$. ${note}</p>`;
      const q1 = mode === "calc"
        ? nombre(`Calcule la fréquence propre $N_0$ du circuit, en ${uN}.`, N0 / fN, tol, uN, "$N_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$ : $L$ en henrys, $C$ en farads.",
          pieges(N0 / fN, tol, [{ v: (2 * Math.PI * N0) / fN, fb: "Tu as calculé $\\omega_0 = 2\\pi N_0$, la pulsation propre. La fréquence est $N_0 = 1/T_0$.", erreur: "ω₀ pris pour N₀" },
            { v: 1 / (2 * Math.PI * Math.sqrt(T.L / T.C)) / fN, fb: "Tu as pris $\\sqrt{L/C}$ : c’est une résistance, pas l’inverse d’une durée. C’est le produit $L\\,C$ qui fixe $N_0$.", erreur: "√(L/C) pris pour √(LC)" },
            { v: 1 / (2 * Math.sqrt(pi2 * T.L * (T.C / fC))) / fN, fb: `Tu as utilisé la valeur de $C$ en ${uC} comme si elle était en farads. Convertis $C$ en farads avant de calculer.`, erreur: "préfixe non converti" },
            { v: 1 / (2 * Math.PI * T.L * T.C) / fN, fb: "Tu as pris $N_0$ proportionnelle à $1/(LC)$. $L$ et $C$ sont sous une racine : $N_0 \\propto 1/\\sqrt{LC}$.", erreur: "N₀ prise proportionnelle à 1/(LC)" },
            { v: 1 / (2 * Math.PI * T.Rt * T.C) / fN, fb: "Tu as pris $(R + r)\\,C$, la durée du circuit RC, à la place de $\\sqrt{LC}$. $N_0$ ne dépend que de $L$ et $C$ ; la résistance baisse seulement le sommet.", erreur: "N₀ calculée avec R" }]), "la fréquence propre N₀ = 1/(2π√(LC))")
        : nombre("Calcule l’inductance $L$ de la bobine, en mH.", T.L * 1e3, tol, "mH", "Isole $L$ dans $N_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$ : $L = \\dfrac{1}{4\\pi^2 N_0^2\\,C}$, avec $C$ en farads.",
          pieges(T.L * 1e3, tol, [{ v: (1 / (4 * pi2 * N0 * N0 * (T.C / fC))) * 1e3, fb: `Tu as utilisé la valeur de $C$ en ${uC} comme si elle était en farads. Convertis $C$ en farads avant de calculer.`, erreur: "préfixe non converti" },
            { v: (1 / (4 * N0 * N0 * T.C)) * 1e3, fb: "Tu as oublié le carré de $\\pi$ : dans $L = 1/(4\\pi^2 N_0^2 C)$, le facteur est $4\\pi^2$.", erreur: "π² oublié" },
            { v: (1 / (4 * Math.PI * N0 * N0 * T.C)) * 1e3, fb: "Tu as écrit $\\pi$ au lieu de $\\pi^2$ : l’inductance vaut $1/(4\\pi^2 N_0^2 C)$.", erreur: "π² oublié" }]), "l’inductance déduite de N₀ = 1/(2π√(LC))");
      return {
        enonce,
        questions: [q1,
          qcm(h, "On double l’inductance $L$, sans changer $C$ ni $R + r$. La fréquence propre $N_0$ est alors…", "divisée par $\\sqrt{2}$",
            [["divisée par $2$", "Tu as supposé $N_0$ proportionnelle à $1/L$. $L$ est sous une racine : $N_0$ est divisée par $\\sqrt{2}$.", "N₀ prise proportionnelle à 1/L"], ["multipliée par $\\sqrt{2}$", "Tu as fait croître $N_0$ avec $L$. $T_0 = 2\\pi\\sqrt{LC}$ croît avec $L$ : $N_0 = 1/T_0$ décroît.", "N₀ croissante avec L"], ["inchangée", "Tu as pensé que seule la résistance compte. $N_0$ dépend de $L$ et de $C$.", "N₀ ne dépend pas de L"]], "la fréquence propre quand L change")],
        correction: [
          mode === "calc" ? { tex: `N_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} = ${hzTex(N0)}`, r: "$L$ en henrys, $C$ en farads : le résultat est en hertz." } : { tex: `L = \\dfrac{1}{4\\pi^2 N_0^2\\,C} = ${lTex(T.L)}`, r: "On isole $L$ dans $N_0 = 1/(2\\pi\\sqrt{LC})$, avec $C$ en farads." },
          { t: "$N_0$ ne dépend que de $L$ et de $C$ : la résistance $R + r$ abaisse le sommet de la courbe, sans le déplacer. Doubler $L$ divise $N_0$ par $\\sqrt{2}$." }],
      };
    },
  },

  /* 2 : le déphasage lu sur un écran à deux voies */
  {
    id: "force-phase", titre: "Le déphasage lu à l’oscilloscope", niveau: 2, cadre: "E", filieres: ["SM"],
    capacites: CAP("1.3.3.17"),
    erreurs: ["2π oublié", "τ/T inversé", "constante de temps prise pour le décalage horaire", "période lue sur une demi-période", "avance et retard confondus", "période non convertie", "décalage ignoré"],
    gen(h) {
      const sens = h.pick([0.1, 0.2, 0.5, 1, 2]), nT = h.pick([4, 5, 6]), tau = h.pick([0.5, 1, 1.5].filter((t) => t / nT < 0.25)), meneuse = h.pick([1, 2]), deg = h.r() < 0.5;
      const T = nT * sens * 1e-3, N = 1 / T, phi = (2 * Math.PI * tau) / nT, [uN, fN] = hzU(N);
      const Tcons = h.pick([3.5, 4.5, 6.5, 7.5]) * sens * 1e-3;
      const sortie = deg ? (phi * 180) / Math.PI : phi, usort = deg ? "°" : "rad";
      const pP = (v) => (deg ? (v * 180) / Math.PI : v);
      const yEnonce = (Tcons * 1e3).toFixed(2).replace(".", "{,}");
      return {
        enonce: `<p>Un GBF alimente un circuit RLC série. Sur l’écran d’un oscilloscope, la voie $Y_1$ donne la tension $u(t)$ du GBF ; la voie $Y_2$ donne la tension $u_R(t) = R\\,i(t)$, image de l’intensité. La sensibilité horizontale est de $${nb(sens)}\\ \\text{ms}$ par division. On donne aussi la constante de temps $L/(R + r) = ${yEnonce}\\ \\text{ms}$.</p>`,
        figure: figureEcran({ nT, tau, meneuse, sens }),
        questions: [
          nombre(`Détermine la fréquence $N$ du GBF, en ${uN}.`, N / fN, TOL, uN, "Mesure la période $T$ entre deux maxima voisins d’une même voie, en divisions, puis convertis en millisecondes.",
            pieges(N / fN, TOL, [{ v: (2 * N) / fN, fb: "Tu as lu la période sur une demi-période : entre un maximum et un minimum voisins. $T$ va d’un maximum au maximum suivant.", erreur: "période lue sur une demi-période" }, { v: 1 / (nT * sens) / fN, fb: "Tu as gardé $T$ en millisecondes : convertis-la en secondes avant de calculer $1/T$.", erreur: "période non convertie" }]), "la fréquence lue sur l’écran"),
          nombre(`Détermine la valeur absolue du déphasage, $|\\varphi|$, en ${deg ? "degrés" : "radians"}.`, sortie, TOL, usort, "$|\\varphi| = 2\\pi\\,\\dfrac{\\tau}{T}$, avec $\\tau$ le décalage horaire entre deux maxima voisins des deux voies.",
            pieges(sortie, TOL, [{ v: tau / nT, fb: "Tu as calculé $\\tau/T$. Le rapport donne une fraction de tour : multiplie par $2\\pi$.", erreur: "2π oublié" }, { v: pP((2 * Math.PI * nT) / tau), fb: "Tu as inversé le rapport : c’est $\\tau/T$, le décalage divisé par la période.", erreur: "τ/T inversé" }, { v: pP((2 * Math.PI * Tcons) / T), fb: "Tu as pris pour $\\tau$ la constante de temps $L/(R + r)$. Ici $\\tau$ est un décalage horaire lu sur l’écran.", erreur: "constante de temps prise pour le décalage horaire" }]), "le déphasage |φ| = 2πτ/T"),
          qcm(h, "L’intensité $i(t)$ est…", meneuse === 2 ? "en avance sur $u(t)$" : "en retard sur $u(t)$",
            [[meneuse === 2 ? "en retard sur $u(t)$" : "en avance sur $u(t)$", "Tu as confondu avance et retard. La voie dont le maximum arrive la première est en avance.", "avance et retard confondus"], ["en phase avec $u(t)$", "Les maxima des deux voies ne coïncident pas : les deux grandeurs sont décalées.", "décalage ignoré"]], "qui passe la première par son maximum")],
        correction: [
          { tex: `T = ${num(nT)}\\times ${nb(sens)}\\ \\text{ms} = ${num(T * 1e3, 3)}\\ \\text{ms}\\qquad N = \\dfrac{1}{T} = ${hzTex(N)}`, r: "On lit la période entre deux maxima voisins d’une même voie." },
          { tex: `|\\varphi| = 2\\pi\\,\\dfrac{\\tau}{T} = 2\\pi\\times\\dfrac{${num(tau, 2)}}{${num(nT)}} = ${num(sortie, 3)}\\ \\text{${deg ? "°" : "rad"}}`, r: `$\\tau = ${num(tau, 2)}$ division, $T = ${num(nT)}$ divisions.` },
          { t: `La voie ${meneuse === 2 ? "$Y_2$ (image de $i$)" : "$Y_1$ ($u$)"} passe la première : $i(t)$ est ${meneuse === 2 ? "en avance" : "en retard"} sur $u(t)$.` }],
      };
    },
  },

  /* 3 : l'impédance Z = U/I */
  {
    id: "force-impedance", titre: "L’impédance d’un circuit RLC", niveau: 1, cadre: "R", filieres: ["SM"],
    capacites: CAP("1.3.3.18", "1.3.3.19"),
    erreurs: ["valeurs maximale et efficace mêlées", "Z = R + r hors résonance", "impédance nulle à la résonance", "résistance de la bobine oubliée", "unité de l’impédance", "tension donnée pour l’impédance", "Z hors résonance reprise à la résonance"],
    gen(h) {
      const mode = h.pick(["Um", "Im"]);
      const { U, Ieff, R, r } = tire(() => ({ U: h.pick(US), Ieff: h.pick([10, 12, 15, 20, 25, 40, 50]) * 1e-3, R: h.pick([10, 20, 40, 50]), r: h.pick([5, 10, 20]) }), (x) => { const z = x.U / x.Ieff, rt = x.R + x.r; return z > 1.4 * rt && z < 8 * rt; });
      const Rt = R + r, Z = U / Ieff;
      const Um = U * Math.SQRT2, Imx = Ieff * Math.SQRT2;
      const donnee = mode === "Um" ? `la tension a pour amplitude $U_m = ${num(Um, 3)}\\ \\text{V}$ et l’ampèremètre indique $I = ${mA(Ieff)}$` : `la tension efficace est $U = ${nb(U)}\\ \\text{V}$ et l’intensité a pour amplitude $I_m = ${mA(Imx)}$`;
      const I0 = U / Rt, Z0 = Rt;
      const piegesZ = mode === "Um"
        ? [{ v: Um / Ieff, fb: "Tu as mêlé l’amplitude $U_m$ et une valeur efficace $I$. $Z = U/I$ demande deux valeurs efficaces : $U = U_m/\\sqrt{2}$.", erreur: "valeurs maximale et efficace mêlées" }]
        : [{ v: U / Imx, fb: "Tu as mêlé la valeur efficace $U$ et l’amplitude $I_m$. $Z = U/I$ demande deux valeurs efficaces : $I = I_m/\\sqrt{2}$.", erreur: "valeurs maximale et efficace mêlées" }];
      return {
        enonce: `<p>Un GBF alimente un circuit RLC série, de conducteur ohmique $R = ${nb(R)}\\ \\Omega$ et de bobine de résistance $r = ${nb(r)}\\ \\Omega$. À une fréquence donnée, ${donnee}.</p>`,
        questions: [
          nombre("Calcule l’impédance $Z$ du circuit, en Ω.", Z, TOL, "Ω", mode === "Um" ? "Passe de l’amplitude $U_m$ à la valeur efficace $U = U_m/\\sqrt{2}$ avant de diviser." : "Passe de l’amplitude $I_m$ à la valeur efficace $I = I_m/\\sqrt{2}$ avant de diviser.",
            pieges(Z, TOL, [...piegesZ, { v: Rt, fb: "Tu as pris $Z = R + r$. Ici, à la fréquence donnée, $Z$ se mesure avec $U/I$.", erreur: "Z = R + r hors résonance" }, ...(mode === "Um" ? [{ v: Um, fb: "Tu as donné l’amplitude de la tension : l’impédance est un rapport $U/I$.", erreur: "tension donnée pour l’impédance" }] : [])]), "l’impédance Z = U/I avec deux valeurs efficaces"),
          qcm(h, "L’unité de l’impédance est…", "l’ohm", [["le siemens", "Le siemens est l’unité de l’inverse d’une impédance. $Z = U/I$ est en volts par ampère : des ohms.", "unité de l’impédance"], ["le volt-ampère", "Le volt-ampère est une unité de puissance. $Z = U/I$ est en volts par ampère, c’est-à-dire des ohms.", "unité de l’impédance"]], "l’unité de l’impédance"),
          // une seule des deux : la seconde suppose une intensité finie et non nulle, ce qui écarterait un leurre de la première
          h.r() < 0.5 ? qcm(h, "À la résonance, l’impédance $Z_0$ du circuit est…", "égale à $R + r$", [["nulle : $L$ et $C$ se compensent", "Tu as pensé que $L$ et $C$ se compensent et que plus rien ne s’oppose au courant. $R$ et $r$ restent : $Z_0 = R + r$, et $I_0$ est finie.", "impédance nulle à la résonance"], ["égale à $R$ seule", "Tu as oublié la résistance de la bobine, en série avec $R$.", "résistance de la bobine oubliée"]], "pourquoi l’impédance n’est pas nulle à la résonance")
            : nombre(`À la résonance, la tension efficace du GBF est $U = ${nb(U)}\\ \\text{V}$. Calcule l’intensité efficace $I_0$, en mA.`, I0 * 1e3, TOL, "mA", "Que devient l’impédance du circuit à la résonance ? Utilise-la dans $I_0 = U/Z_0$.",
            pieges(I0 * 1e3, TOL, [{ v: (U / R) * 1e3, fb: "Tu as oublié la résistance de la bobine, en série avec $R$.", erreur: "résistance de la bobine oubliée" }, { v: (U / Z) * 1e3, fb: "Tu as gardé l’impédance de la question précédente. $Z$ change avec la fréquence : à la résonance, elle n’a plus la même valeur.", erreur: "Z hors résonance reprise à la résonance" }]), "l’impédance à la résonance, Z₀ = R + r")],
        correction: [
          { tex: mode === "Um" ? `U = \\dfrac{U_m}{\\sqrt{2}} = ${nb(U)}\\ \\text{V}\\qquad Z = \\dfrac{U}{I} = ${num(Z, 3)}\\ \\Omega` : `I = \\dfrac{I_m}{\\sqrt{2}} = ${mA(Ieff)}\\qquad Z = \\dfrac{U}{I} = ${num(Z, 3)}\\ \\Omega`, r: "Deux valeurs efficaces." },
          { t: "L’impédance se mesure en ohms : $Z = U/I$, en volts par ampère." },
          { tex: `I_0 = \\dfrac{U}{R + r} = \\dfrac{${nb(U)}}{${nb(Rt)}} = ${mA(I0)}`, r: "À la résonance, $Z_0 = R + r$." }],
      };
    },
  },

  /* 4 : vrai ou faux et QCM : libres, forcées, résonance, surtension */
  {
    id: "force-resonance", titre: "Le régime forcé et la résonance", niveau: 1, cadre: "R", filieres: ["SM"],
    capacites: CAP("1.3.3.15", "1.3.3.16", "1.3.3.20", "1.3.3.23"),
    erreurs: ["fréquence propre prise pour celle du courant", "les deux fréquences mêlées", "N₀ prise pour dépendante de R", "u et i en quadrature à la résonance", "intensité infinie à la résonance", "tensions efficaces additionnées", "excitateur et résonateur échangés", "opposition de phase à la résonance", "intensité nulle à la résonance", "surtension prise pour une erreur de mesure"],
    gen(h) {
      const N = h.pick([50, 100, 200, 400, 1000]), N0 = N * h.pick([2, 3, 4]) + h.pick([0, 10, 20]), U = h.pick(US), k = h.pick([3, 4, 5, 6]), UC = U * k;
      return {
        enonce: `<p>Un circuit RLC série, de fréquence propre $N_0 = ${hzTex(N0)}$, est alimenté par un GBF réglé à la fréquence $N = ${hzTex(N)}$, en régime permanent. À la résonance, la tension efficace du GBF est $U = ${nb(U)}\\ \\text{V}$.</p>`,
        questions: [
          qcm(h, "Le courant oscille à la fréquence…", `$${hzTex(N)}$`, [[`$${hzTex(N0)}$`, "Tu as pris la fréquence propre. Seul, le circuit oscille à $N_0$ ; en régime forcé, il prend la fréquence de l’excitateur.", "fréquence propre prise pour celle du courant"], [`$${hzTex(N)}$ et $${hzTex(N0)}$ mêlées`, "Tu as supposé que les deux rythmes se superposent. En régime permanent, il ne reste que celui du GBF.", "les deux fréquences mêlées"]], "la fréquence du courant en régime forcé"),
          qcm(h, "Dans cette expérience, l’excitateur est…", "le GBF", [["le circuit RLC", "Tu as échangé les rôles. L’excitateur impose ses oscillations ; le résonateur, ici le circuit, les reçoit.", "excitateur et résonateur échangés"], ["la bobine seule", "La bobine n’impose aucune fréquence : elle fait partie du résonateur.", "excitateur et résonateur échangés"]], "le rôle de l’excitateur et du résonateur"),
          qcm(h, "On double la résistance totale $R + r$ du circuit. La fréquence de résonance $N_0$…", "ne change pas", [["double", "Tu as supposé que $N_0$ dépend de $R$. Elle ne dépend que de $L$ et de $C$.", "N₀ prise pour dépendante de R"], ["est divisée par $2$", "Tu as supposé que $N_0$ dépend de $R$. Elle ne dépend que de $L$ et de $C$ ; la résistance abaisse le sommet.", "N₀ prise pour dépendante de R"]], "N₀ ne dépend pas de R"),
          qcm(h, "À la résonance, $u(t)$ et $i(t)$ sont…", "en phase", [["en quadrature", "Tu as repris la quadrature de $u_C$ et $i$ en oscillations libres. Ici ce sont $u$ et $i$ : elles sont en phase.", "u et i en quadrature à la résonance"], ["en opposition", "Une opposition de phase est un décalage d’une demi-période. À la résonance, il n’y a aucun décalage.", "opposition de phase à la résonance"]], "le déphasage à la résonance"),
          // une seule des deux : la seconde suppose une intensité finie et non nulle, ce qui écarterait un leurre de la première
          h.r() < 0.5 ? qcm(h, "À la résonance, l’intensité efficace du circuit est…", "finie : seules $R$ et $r$ la limitent", [["infinie : $L$ et $C$ se compensent", "Tu as pensé que $L$ et $C$ se compensent et que rien ne limite le courant. $R$ et $r$ le limitent : $I_0 = U/(R + r)$.", "intensité infinie à la résonance"], ["nulle : le circuit ne répond pas", "À la résonance, le circuit répond le plus fort : l’intensité est maximale, pas nulle.", "intensité nulle à la résonance"]], "l’intensité à la résonance est finie")
            : qcm(h, `À la résonance, on mesure aux bornes du condensateur $U_C = ${num(UC, 3)}\\ \\text{V}$, soit plus que $U$. Ce résultat est…`, "une surtension, possible", [["impossible : une tension partielle ne dépasse pas $U$", "Tu as additionné les tensions efficaces comme si elles s’ajoutaient. À la résonance, $u_C$ et $u_L$ se compensent à chaque instant, et chacune peut dépasser $U$.", "tensions efficaces additionnées"], ["une erreur de mesure du GBF", "La mesure est correcte : c’est le phénomène de surtension, propre à la résonance.", "surtension prise pour une erreur de mesure"]], "la surtension aux bornes du condensateur")],
        correction: [
          { t: `En régime forcé permanent, le courant a la fréquence de l’excitateur : $N = ${hzTex(N)}$, et non la fréquence propre $N_0 = ${hzTex(N0)}$.` },
          { t: "Le GBF est l’excitateur ; le circuit RLC est le résonateur." },
          { t: "$N_0 = 1/(2\\pi\\sqrt{LC})$ ne dépend pas de $R + r$ : la résistance abaisse le sommet de la courbe et l’élargit." },
          { t: "À la résonance, $u$ et $i$ sont en phase et $Z_0 = R + r$ : l’intensité $I_0 = U/(R + r)$ est finie." },
          { t: `$U_C = ${num(UC, 3)}\\ \\text{V}$ dépasse $U = ${nb(U)}\\ \\text{V}$ : c’est une surtension.` }],
      };
    },
  },

  /* 5 : la courbe de résonance : N₀, I₀, bande passante et facteur de qualité */
  {
    id: "force-bande", titre: "Lire une courbe de résonance : bande passante et facteur de qualité", niveau: 2, cadre: "E", filieres: ["SM"],
    capacites: CAP("1.3.3.20", "1.3.3.21", "1.3.3.22"),
    erreurs: ["bande lue à I₀/2", "demi-bande prise pour ΔN", "Q = ΔN/N₀", "résistance forte prise pour une résonance aiguë", "Q prise indépendante de R", "I₀ lue au mauvais endroit"],
    gen(h) {
      const t = tire(() => {
        const N0 = h.pick([800, 1000, 2000, 2500, 4000, 5000, 8000, 10000]), [U, I0m] = h.pick([[2, 100], [5, 50], [6, 40], [10, 200], [2, 40], [5, 100]]);
        const Q1 = h.pick([2, 2.5, 4]), k = h.pick([1.6, 2, 2.5]), Q2 = Q1 / k;
        return { N0, U, I0m, Q1, Q2, k: k, deux: h.r() < 0.5 };
      }, (x) => x.Q2 >= 1.2);
      const { N0, U, I0m, Q1: Qa, Q2: Qb, deux } = t, I0 = I0m * 1e-3, Rt = U / I0;
      const { x1, x2 } = bandeRel(Qa), dN = (x2 - x1) * N0, { x1: y1, x2: y2 } = bandeRel(Qa, 2), dNf = (y2 - y1) * N0;
      const [uN, fN] = hzU(N0), Qlu = N0 / dN;
      const I0b = deux ? I0 * (Qb / Qa) : null;   // même U : I₀ = U/(R + r), R + r ∝ 1/Q à L fixée : R₂ = R₁·(Q₁/Q₂)
      const courbes = deux ? [{ I0: I0m * 1e-3, Q: Qa, nom: "(a)" }, { I0: I0m * 1e-3 * (Qb / Qa), Q: Qb, nom: "(b)" }] : [{ I0: I0m * 1e-3, Q: Qa, nom: "" }];
      const qs = [
        nombre(`Détermine la fréquence de résonance $N_0$, en ${uN}.`, N0 / fN, LU, uN, `C’est la fréquence du sommet de la courbe${deux ? " (a)" : ""}.`, pieges(N0 / fN, LU, []), "la fréquence de résonance lue"),
        nombre(`Déduis du sommet de la courbe${deux ? " (a)" : ""} la résistance totale $R + r$, en Ω.`, Rt, LU, "Ω", "À la résonance, $Z_0 = U/I_0 = R + r$.",
          pieges(Rt, LU, [{ v: (U / (I0 / 2)), fb: "Tu as lu $I_0$ à la mauvaise hauteur : $I_0$ est l’intensité du sommet de la courbe.", erreur: "I₀ lue au mauvais endroit" }]), "la résistance totale par U/I₀ à la résonance"),
        nombre(`Détermine la largeur $\\Delta N$ de la bande passante à $-3\\ \\text{dB}$ de la courbe${deux ? " (a)" : ""}, en ${uN}.`, dN / fN, LU, uN, "Trace la droite $I = I_0/\\sqrt{2}$ ; la bande est l’ensemble des fréquences où la courbe est au-dessus.",
          pieges(dN / fN, LU, [{ v: dNf / fN, fb: "Tu as tracé la droite à $I_0/2$ au lieu de $I_0/\\sqrt{2}$ : la bande est plus large. Le critère est $I \\ge I_0/\\sqrt{2}$.", erreur: "bande lue à I₀/2" }, { v: dN / 2 / fN, fb: "Tu as mesuré la demi-bande, de $N_0$ à $N_2$. $\\Delta N$ va de $N_1$ à $N_2$.", erreur: "demi-bande prise pour ΔN" }]), "la largeur de la bande passante à −3 dB"),
        nombre(`Calcule le facteur de qualité $Q$ de la courbe${deux ? " (a)" : ""}.`, Qlu, { rel: 0.15 }, "", "$Q = \\dfrac{N_0}{\\Delta N}$ : un rapport de deux fréquences, sans unité.",
          pieges(Qlu, { rel: 0.15 }, [{ v: dN / N0, fb: "Tu as inversé le rapport. $Q = N_0/\\Delta N$ : la fréquence propre au numérateur.", erreur: "Q = ΔN/N₀" }, { v: N0 / dNf, fb: "Tu as calculé $Q$ avec la bande tracée à $I_0/2$. Le critère est $I_0/\\sqrt{2}$.", erreur: "bande lue à I₀/2" }]), "le facteur de qualité Q = N₀/ΔN")];
      if (deux) qs.push(qcm(h, "Laquelle des deux courbes correspond à la plus grande résistance totale ?", "la courbe (b), la moins aiguë", [["la courbe (a), la plus aiguë", "Tu as pensé que plus de résistance rend la résonance plus aiguë. Elle l’étale : la courbe la plus large a la plus grande résistance.", "résistance forte prise pour une résonance aiguë"], ["aucune : seule la hauteur change", "Tu as pensé que $R$ ne change que la hauteur. Le facteur de qualité baisse aussi quand $R$ augmente.", "Q prise indépendante de R"]], "l’influence de la résistance sur la résonance"));
      return {
        enonce: `<p>On trace la courbe $I(N)$ d’un circuit RLC série alimenté par un GBF de tension efficace constante $U = ${nb(U)}\\ \\text{V}$${deux ? ", pour deux valeurs de la résistance totale, (a) et (b)" : ""}. L’abscisse est la fréquence $N$ en ${axeKHz(N0) ? "kHz" : "Hz"} ; ${QUAD}.</p>`,
        figure: figureI({ N0, courbes, aria: `La courbe de résonance de l’intensité en fonction de la fréquence, sur un quadrillage${deux ? ", deux courbes (a) et (b)" : ""}` }),
        questions: qs,
        correction: [
          { tex: `N_0 = ${hzTex(N0)}`, r: "L’abscisse du sommet de la courbe." },
          { tex: `R + r = \\dfrac{U}{I_0} = \\dfrac{${nb(U)}\\ \\text{V}}{${nb(I0)}\\ \\text{A}} = ${nb(Rt)}\\ \\Omega`, r: "À la résonance, $Z_0 = U/I_0$." },
          { tex: `\\dfrac{I_0}{\\sqrt{2}} = ${mA(I0 / Math.SQRT2)}\\qquad \\Delta N = N_2 - N_1 \\approx ${hzTex(dN)}`, r: "On lit $N_1$ et $N_2$ où la courbe coupe la droite $I_0/\\sqrt{2}$." },
          { tex: `Q = \\dfrac{N_0}{\\Delta N} \\approx ${num(Qlu, 2)}`, r: "Sans unité : un rapport de deux fréquences." },
          ...(deux ? [{ t: "La courbe (b), plus large et plus basse, a la plus grande résistance : plus $R$ est grande, plus $Q$ est petit et plus la résonance est floue." }] : [])],
      };
    },
  },

  /* 6 : la puissance en courant alternatif sinusoïdal */
  {
    id: "force-puissance", titre: "La puissance moyenne et le facteur de puissance", niveau: 1, cadre: "R", filieres: ["SM"],
    capacites: CAP("1.3.3.24", "1.3.3.25", "1.3.3.26"),
    erreurs: ["cos φ oublié", "degrés et radians confondus", "valeurs maximales mêlées", "p(t) prise égale à (R + r)·i²", "p(t) prise égale à U·I", "½ du produit des cosinus oublié", "puissance moyenne prise pour nulle", "cos φ = 1/√2 pris à la résonance", "intensité d’une autre fréquence reprise"],
    gen(h) {
      // un seul circuit : cos φ = (R + r)·I/U, donc I = U·cos φ/(R + r) (3 chiffres significatifs, comme la figure l'affiche)
      const { U, deg, Rt } = tire(() => ({ U: h.pick(US), deg: h.pick([30, 45, 60, 36.9, 53.1]), Rt: h.pick([10, 20, 25, 40, 50]) }), (x) => { const i = (x.U * Math.cos((x.deg * Math.PI) / 180)) / x.Rt; return i >= 0.01 && i <= 0.5; });
      const rad = h.r() < 0.5, phi = (deg * Math.PI) / 180, I = Number(((U * Math.cos(phi)) / Rt).toPrecision(3));
      const P = U * I * Math.cos(phi), [uP, fP] = P >= 1 ? ["W", 1] : ["mW", 1e-3];
      const P0 = (U * U) / Rt;
      const angle = rad ? `${num(phi, 3)}\\ \\text{rad}` : `${num(deg, 3)}^\\circ`;
      const fauxAngle = rad ? U * I * Math.cos((phi * Math.PI) / 180) : U * I * Math.cos(deg);   // la calculatrice dans l'autre unité
      // deux formes : l'expression développée de p(t) donne la formule de P, elle ne paraît donc jamais à côté du calcul de P
      const calcul = h.r() < 0.6;
      return {
        enonce: !calcul ? `<p>Un circuit RLC série est alimenté par un GBF de tension efficace $U = ${nb(U)}\\ \\text{V}$. L’intensité efficace est $I$, et la tension est déphasée de $\\varphi$ par rapport à l’intensité ; la puissance instantanée reçue est $p(t)$.</p>` : `<p>Un circuit RLC série est alimenté par un GBF. La tension efficace est $U = ${nb(U)}\\ \\text{V}$, l’intensité efficace $I = ${mA(I)}$, et la tension est déphasée de $|\\varphi| = ${angle}$ par rapport à l’intensité.</p>`,
        questions: [
          ...(calcul ? [nombre(`Calcule la puissance moyenne $P$ reçue par le circuit, en ${uP}.`, P / fP, TOL, uP, "$P = U\\,I\\cos\\varphi$, avec $U$ et $I$ efficaces ; règle la calculatrice sur l’unité de l’angle.",
            pieges(P / fP, TOL, [{ v: (U * I) / fP, fb: "Tu as oublié $\\cos\\varphi$ : $P = U\\,I\\cos\\varphi$, pas $U\\,I$.", erreur: "cos φ oublié" }, { v: fauxAngle / fP, fb: `Tu as calculé le cosinus avec la calculatrice dans l’autre unité d’angle (${rad ? "des degrés" : "des radians"} au lieu de ${rad ? "des radians" : "des degrés"}). Vérifie le mode.`, erreur: "degrés et radians confondus" }, { v: (2 * U * I * Math.cos(phi)) / fP, fb: "Tu as multiplié les valeurs maximales $U_m$ et $I_m$ : $P = U\\,I\\cos\\varphi$ prend des valeurs efficaces.", erreur: "valeurs maximales mêlées" }]), "la puissance moyenne P = U·I·cos φ"),
          qcm(h, "La puissance instantanée reçue par le circuit est…", "$p(t) = u(t)\\,i(t)$", [["$p(t) = (R + r)\\,i(t)^2$", "Tu as compté la seule chaleur de $R$ et $r$. À chaque instant, $C$ et $L$ reçoivent ou rendent aussi de l’énergie : $p = u\\,i$.", "p(t) prise égale à (R + r)·i²"], ["$p(t) = U\\,I$", "Tu as pris des valeurs efficaces, constantes. La puissance instantanée varie avec $t$.", "p(t) prise égale à U·I"]], "la puissance instantanée p(t) = u(t)·i(t)")] : [
          qcm(h, "Dans $p(t) = U\\,I\\cos\\varphi + U\\,I\\cos(4\\pi N t + \\varphi)$, la moyenne de $p(t)$ sur une période est…", "$U\\,I\\cos\\varphi$", [["$2\\,U\\,I\\cos\\varphi$", "Tu as oublié le $\\tfrac12$ de la formule du produit de deux cosinus : le terme constant est déjà $U\\,I\\cos\\varphi$.", "½ du produit des cosinus oublié"], ["$0$", "Tu as pris la moyenne du terme qui oscille. Le terme constant $U\\,I\\cos\\varphi$ reste.", "puissance moyenne prise pour nulle"]], "la moyenne de p(t) sur une période")]),
          nombre(`À la résonance, avec $R + r = ${nb(Rt)}\\ \\Omega$ et ${calcul ? "la même tension" : "cette tension"} efficace $U$, calcule la puissance moyenne $P_0$, en W.`, P0, TOL, "W", "À la résonance, $\\varphi = 0$ et $I_0 = U/(R + r)$ : $P_0 = U\\,I_0 = (R + r)\\,I_0^2$.",
            pieges(P0, TOL, [{ v: 2 * P0, fb: "Tu as multiplié les valeurs maximales $U_m$ et $I_m$ : $P = U\\,I\\cos\\varphi$ prend des valeurs efficaces.", erreur: "valeurs maximales mêlées" }, { v: P0 * Math.SQRT1_2, fb: "Tu as pris $\\cos\\varphi = 1/\\sqrt{2}$. À la résonance, $\\varphi = 0$ et $\\cos\\varphi = 1$.", erreur: "cos φ = 1/√2 pris à la résonance" }, ...(calcul ? [{ v: U * I, fb: "Tu as repris l’intensité du début : à la résonance, $I_0 = U/(R + r)$.", erreur: "intensité d’une autre fréquence reprise" }] : [])]), "la puissance à la résonance")],
        correction: [
          ...(calcul ? [{ tex: `P = U\\,I\\cos\\varphi = ${nb(U)}\\times ${num(I, 3)}\\times\\cos ${angle} = ${num(P / fP, 3)}\\ \\text{${uP}}`, r: "Valeurs efficaces, calculatrice dans l’unité de l’angle." },
          { t: "La puissance instantanée est le produit de la tension par l’intensité : $p(t) = u(t)\\,i(t)$." }] : [
          { t: "Le terme en $\\cos(4\\pi N t + \\varphi)$ a une moyenne nulle sur une période : il reste $P = U\\,I\\cos\\varphi$." }]),
          { tex: `P_0 = \\dfrac{U^2}{R + r} = \\dfrac{${nb(U)}^2}{${nb(Rt)}} = ${num(P0, 3)}\\ \\text{W}`, r: "À la résonance, $\\cos\\varphi = 1$ et $I_0 = U/(R + r)$ ; contrôle : $(R + r)\\,I_0^2$." }],
      };
    },
  },

  /* 7 : un problème enchaîné, sur la forme décrite de SM 2026 */
  {
    id: "force-probleme", titre: "Un problème complet : résonance, bande passante et puissance", niveau: 3, cadre: "P", filieres: ["SM"],
    capacites: CAP("1.3.3.18", "1.3.3.20", "1.3.3.21", "1.3.3.22", "1.3.3.25"),
    erreurs: ["√(L/C) pris pour √(LC)", "Z = R + r lue hors résonance", "valeurs maximales mêlées", "bande lue à I₀/2", "Q = ΔN/N₀", "N₂ prise égale à ΔN", "N₀ prise pour N₁", "cos φ = 1/√2 pris à la résonance"],
    gen(h) {
      const { pi2, note } = PIV(h);
      const t = tire(() => { const T = circuit(h, pi2); const Q = Math.sqrt(T.L / T.C) / T.Rt; return { ...T, Q, U: h.pick([2, 5, 6, 10]) }; }, (x) => x.Q >= 2 && x.Q <= 5 && x.N0 >= 150);
      const { L, C, N0, Rt, Q, U } = t, I0 = U / Rt, I0m = I0 * 1e3, [uN, fN] = hzU(N0);
      const { x1, x2 } = bandeRel(Q), N1 = x1 * N0, N2 = x2 * N0, dN = N2 - N1;
      const Qlu = N0 / dN, P0 = U * I0, ptHors = 0.8 * N0, Zhors = U / (I0 * rap(Q, 0.8));
      const { x1: y1, x2: y2 } = bandeRel(Q, 2);
      // la question sur N₂ porte sur une autre résistance : ni N₁ ni N₂ de la figure ne sont donnés
      const Q2 = h.pick([6, 8, 10]), dN2 = N0 / Q2, pas = fN === 1e3 ? 10 : 1, N1b = Math.round((bandeRel(Q2).x1 * N0) / pas) * pas, N2deQ = N1b + dN2;
      const tolN2 = { rel: Math.min(TOL.rel ?? 0.02, (0.15 * dN2) / N2deQ) };
      return {
        enonce: `<p>On étudie un circuit RLC série alimenté par un GBF de tension efficace constante $U = ${nb(U)}\\ \\text{V}$, avec un condensateur $C = ${cTex(C)}$ et une bobine $L = ${lTex(L)}$. La figure donne l’intensité efficace $I$ en fonction de la fréquence $N$ ; ${QUAD}. ${note}</p>`,
        figure: figureI({ N0, courbes: [{ I0: I0, Q, nom: "" }], aria: "La courbe de résonance de l’intensité en fonction de la fréquence, sur un quadrillage" }),
        questions: [
          nombre(`Calcule la fréquence de résonance $N_0$, en ${uN}.`, N0 / fN, TOL, uN, "$N_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$ : $L$ en henrys, $C$ en farads. Le document sert à contrôler.",
            pieges(N0 / fN, TOL, [{ v: (1 / (2 * Math.PI * Math.sqrt(L / C))) / fN, fb: "Tu as pris $\\sqrt{L/C}$ : c’est une résistance. C’est le produit $L\\,C$ qui fixe $N_0$.", erreur: "√(L/C) pris pour √(LC)" }]), "la fréquence de résonance N₀ calculée"),
          nombre("Déduis de la figure la résistance totale $R + r$ du circuit, en Ω.", Rt, LU, "Ω", "À la résonance, $Z_0 = U/I_0 = R + r$ ; $I_0$ est l’intensité du sommet.",
            pieges(Rt, LU, [{ v: Zhors, fb: "Tu as lu l’intensité hors de la résonance. $Z = R + r$ n’est vraie qu’à $N_0$ : lis le sommet.", erreur: "Z = R + r lue hors résonance" }, { v: U / (I0 * Math.SQRT2), fb: "Tu as divisé par l’amplitude $I_m$ : $Z_0 = U/I_0$ prend la valeur efficace.", erreur: "valeurs maximales mêlées" }]), "la résistance totale par U/I₀"),
          nombre(`Détermine la largeur $\\Delta N$ de la bande passante à $-3\\ \\text{dB}$, en ${uN}.`, dN / fN, LU, uN, "Trace la droite $I = I_0/\\sqrt{2}$ sur la figure.",
            pieges(dN / fN, LU, [{ v: ((y2 - y1) * N0) / fN, fb: "Tu as tracé la droite à $I_0/2$ au lieu de $I_0/\\sqrt{2}$. Le critère de la bande à $-3\\ \\text{dB}$ est $I \\ge I_0/\\sqrt{2}$.", erreur: "bande lue à I₀/2" }]), "la largeur de la bande passante"),
          nombre("Calcule le facteur de qualité $Q$ du circuit.", Qlu, { rel: 0.15 }, "", "$Q = \\dfrac{N_0}{\\Delta N}$.",
            pieges(Qlu, { rel: 0.15 }, [{ v: dN / N0, fb: "Tu as inversé le rapport. $Q = N_0/\\Delta N$.", erreur: "Q = ΔN/N₀" }]), "le facteur de qualité Q = N₀/ΔN"),
          nombre(`On remplace le conducteur ohmique par un autre, sans changer $L$ ni $C$ : le facteur de qualité vaut alors $Q' = ${nb(Q2)}$ et la bande passante commence en $N'_1 = ${hzTex(N1b)}$. Calcule la fréquence $N'_2$ où elle finit, en ${uN}.`, N2deQ / fN, tolN2, uN, "Que vaut la nouvelle largeur de bande, avec $N_0$ et $Q'$ ?",
            pieges(N2deQ / fN, tolN2, [{ v: dN2 / fN, fb: "Tu as pris $\\Delta N' = N_0/Q'$ pour $N'_2$. $N'_2 = N'_1 + \\Delta N'$.", erreur: "N₂ prise égale à ΔN" }, { v: (N0 + dN2) / fN, fb: "Tu as ajouté $\\Delta N'$ à $N_0$ au lieu de $N'_1$. La bande commence en $N'_1$.", erreur: "N₀ prise pour N₁" }]), "N₂ à partir de Q et N₁"),
          nombre("Avec le premier conducteur ohmique, à la résonance, calcule la puissance moyenne $P_0$ reçue par le circuit, en W.", P0, LU, "W", "À la résonance, $\\cos\\varphi = 1$ : $P_0 = U\\,I_0$.",
            pieges(P0, LU, [{ v: 2 * P0, fb: "Tu as multiplié les valeurs maximales $U_m$ et $I_m$ : $P = U\\,I\\cos\\varphi$ prend des valeurs efficaces.", erreur: "valeurs maximales mêlées" }, { v: P0 * Math.SQRT1_2, fb: "Tu as pris $\\cos\\varphi = 1/\\sqrt{2}$. À la résonance, $\\varphi = 0$.", erreur: "cos φ = 1/√2 pris à la résonance" }]), "la puissance moyenne à la résonance")],
        correction: [
          { tex: `N_0 = \\dfrac{1}{2\\pi\\sqrt{LC}} = ${hzTex(N0)}`, r: "$L$ en henrys, $C$ en farads ; le sommet de la courbe le confirme." },
          { tex: `R + r = Z_0 = \\dfrac{U}{I_0} = \\dfrac{${nb(U)}\\ \\text{V}}{${nb(I0)}\\ \\text{A}} = ${nb(Rt)}\\ \\Omega`, r: "À la résonance seulement." },
          { tex: `\\dfrac{I_0}{\\sqrt{2}} = ${mA(I0 / Math.SQRT2)}\\qquad \\Delta N = N_2 - N_1 \\approx ${hzTex(dN)}`, r: "La droite coupe la courbe en $N_1$ et $N_2$." },
          { tex: `Q = \\dfrac{N_0}{\\Delta N} \\approx ${num(Qlu, 2)}`, r: "Sans unité." },
          { tex: `N'_2 = N'_1 + \\dfrac{N_0}{Q'} \\approx ${hzTex(N2deQ)}`, r: "Avec le nouveau conducteur ohmique : $\\Delta N' = N_0/Q'$." },
          { tex: `P_0 = U\\,I_0\\cos 0 = ${num(P0, 3)}\\ \\text{W}`, r: "Contrôle : $(R + r)\\,I_0^2$." }],
      };
    },
  },

  /* 8 : les caractéristiques d'une bobine */
  {
    id: "force-bobine", titre: "Les caractéristiques d’une bobine par la résonance", niveau: 3, cadre: "P", filieres: ["SM"],
    capacites: CAP("1.3.3.17", "1.3.3.18", "1.3.3.20", "1.3.3.21"),
    erreurs: ["résistance de la bobine oubliée", "préfixe non converti", "π² oublié", "u et i en quadrature à la résonance", "déphasage maximal à la résonance", "Q = ΔN/N₀", "Q prise indépendante de R", "résistance forte prise pour une résonance aiguë", "I₀ lue au mauvais endroit"],
    gen(h) {
      const { pi2, note } = PIV(h);
      const t = tire(() => { const L = h.pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), C = h.pick([0.1e-6, 0.22e-6, 0.47e-6, 1e-6, 2.2e-6, 4.7e-6]), r = h.pick([5, 10, 15, 20]), N0 = N0de(L, C, pi2), Z = Math.sqrt(L / C); const cand = [5, 10, 20, 25, 40, 50, 80, 100, 200, 400].filter((R) => Z / (R + r) >= 2 && Z / (R + r) <= 5); return { L, C, N0, R: cand.length ? h.pick(cand) : NaN, r, U: h.pick([2, 5, 6, 10]) }; }, (x) => Number.isFinite(x.R) && x.N0 >= 150 && x.N0 <= 20000);
      const { L, C, N0, R, r, U } = t, Rt = R + r, I0 = U / Rt, Q = Math.sqrt(L / C) / Rt, [uN, fN] = hzU(N0);
      const tolR = { abs: Math.min(Math.max(0.03 * Rt, 1), r / 2) };   // I₀ est l’étiquette de la ligne du haut : R + r se lit à ±1 % ; la tolérance reste sous r/2, donc r = 0 est refusé
      const { x1, x2 } = bandeRel(Q), dN = (x2 - x1) * N0, Qlu = N0 / dN, [fC, uC] = C >= 1e-6 ? [1e-6, "µF"] : [1e-9, "nF"];
      return {
        enonce: `<p>Pour déterminer les caractéristiques d’une bobine $(L, r)$, on la monte en série avec un condensateur de capacité $C = ${cTex(C)}$ et un conducteur ohmique $R = ${nb(R)}\\ \\Omega$. Un GBF de tension efficace constante $U = ${nb(U)}\\ \\text{V}$ alimente le montage. On trace $I(N)$ : la figure donne la courbe, sur un quadrillage où ${QUAD}. ${note}</p>`,
        figure: figureI({ N0, courbes: [{ I0, Q, nom: "" }], aria: "La courbe de résonance de l’intensité en fonction de la fréquence, sur un quadrillage" }),
        questions: [
          nombre("Déduis de la figure l’inductance $L$ de la bobine, en mH.", L * 1e3, { rel: 0.15 }, "mH", "Lis $N_0$ au sommet, puis isole $L$ dans $N_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}$ : $L = \\dfrac{1}{4\\pi^2 N_0^2\\,C}$, avec $C$ en farads.",
            pieges(L * 1e3, { rel: 0.15 }, [{ v: (1 / (4 * pi2 * N0 * N0 * (C / fC))) * 1e3, fb: `Tu as utilisé la valeur de $C$ en ${uC} comme si elle était en farads. Convertis $C$ en farads avant de calculer.`, erreur: "préfixe non converti" }, { v: (1 / (4 * N0 * N0 * C)) * 1e3, fb: "Tu as oublié le carré de $\\pi$ : dans $L = 1/(4\\pi^2 N_0^2 C)$, le facteur est $4\\pi^2$.", erreur: "π² oublié" }]), "l’inductance déduite de N₀"),
          nombre("Déduis de la figure la résistance $r$ de la bobine, en Ω.", r, tolR, "Ω", "À la résonance, $Z_0 = U/I_0 = R + r$ : retranche $R$.",
            pieges(r, tolR, [{ v: Rt, fb: "Tu as pris $U/I_0$ pour $r$. À la résonance, $U/I_0 = R + r$ : il faut retrancher $R$.", erreur: "résistance de la bobine oubliée" }, { v: 2 * Rt - R, fb: "Tu as lu $I_0$ à la mauvaise hauteur : $I_0$ est l’intensité du sommet de la courbe.", erreur: "I₀ lue au mauvais endroit" }]), "la résistance de la bobine, r = U/I₀ − R"),
          qcm(h, "Sur l’écran d’un oscilloscope, à la fréquence $N_0$, la voie $Y_1$ (tension du GBF) et la voie $Y_2$ (image de l’intensité) sont…", "en phase", [["en quadrature", "Tu as repris la quadrature de $u_C$ et $i$ en oscillations libres. À la résonance, $u$ et $i$ sont en phase.", "u et i en quadrature à la résonance"], ["décalées de l’angle $|\\varphi|$ le plus grand", "À la résonance, le décalage est nul, pas maximal.", "déphasage maximal à la résonance"]], "u et i en phase à N₀"),
          nombre("Détermine la largeur $\\Delta N$ de la bande passante à $-3\\ \\text{dB}$, en " + uN + ".", dN / fN, LU, uN, "Trace la droite $I = I_0/\\sqrt{2}$ sur la figure.", pieges(dN / fN, LU, []), "la largeur de la bande passante"),
          nombre("Calcule le facteur de qualité $Q$.", Qlu, { rel: 0.15 }, "", "$Q = \\dfrac{N_0}{\\Delta N}$.", pieges(Qlu, { rel: 0.15 }, [{ v: dN / N0, fb: "Tu as inversé le rapport. $Q = N_0/\\Delta N$.", erreur: "Q = ΔN/N₀" }]), "le facteur de qualité Q = N₀/ΔN"),
          qcm(h, "On remplace $R$ par une résistance plus grande, sans changer $L$ ni $C$. Le facteur de qualité $Q$…", "diminue", [["augmente", "Tu as pensé que plus de résistance rend la résonance plus aiguë. Elle l’étale : $Q$ diminue.", "résistance forte prise pour une résonance aiguë"], ["ne change pas", "Tu as pensé que $R$ ne change que la hauteur du pic. $\\Delta N$ augmente avec $R$, donc $Q$ diminue.", "Q prise indépendante de R"]], "l’influence de R sur Q")],
        correction: [
          { tex: `L = \\dfrac{1}{4\\pi^2 N_0^2\\,C} = ${lTex(L)}`, r: "$N_0$ lue au sommet ; $C$ en farads." },
          { tex: `r = \\dfrac{U}{I_0} - R = ${nb(Rt)} - ${nb(R)} = ${nb(r)}\\ \\Omega`, r: "À la résonance, $Z_0 = U/I_0 = R + r$." },
          { t: "À la résonance, $u$ et $i$ sont en phase : les deux voies passent ensemble par leur maximum." },
          { tex: `\\Delta N \\approx ${hzTex(dN)}\\qquad Q = \\dfrac{N_0}{\\Delta N} \\approx ${num(Qlu, 2)}`, r: "$\\Delta N$ se lit à $I_0/\\sqrt{2}$." },
          { t: "Une résistance plus grande étale la résonance : $\\Delta N$ augmente, $Q$ diminue." }],
      };
    },
  },
];
