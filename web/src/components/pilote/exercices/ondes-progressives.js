// @ts-nocheck
/**
 * Les 6 gabarits d'exercices de la leçon « Les ondes mécaniques progressives » (V3, plan :
 * docs/refonte/specs/ondes-progressives.md §8). Chaque réponse est calculée par le code ; les pièges sont comparés en
 * valeur (un piège à moins de deux tolérances de la réponse, ou d'un autre piège, est rejeté).
 *
 * Tolérances : 2 % pour un calcul depuis des valeurs imprimées ; lecture d'un écran à divisions, les débuts de salve
 * tombent sur des traits (lecture exacte, 2 % aussi) ; lecture d'une photo ou d'un film, les valeurs lues tombent sur des
 * graduations, 12 %, et toute question calculée depuis cette lecture hérite de la même tolérance. Aucune question ne
 * redonne une valeur qu'une question précédente fait trouver.
 *
 * Niveaux du cadre : R ressources, E application d'une solution expérimentale, P résolution de problème (le poids de
 * tirage par filière est dans le plan §8 ; le gabarit gen(h) ne connaît pas la filière : il est le même pour les trois).
 */
import { frTex } from "./nombre.js";

/** identifiants du référentiel : 1.1.1.x, les mêmes dans les trois cadres */
const C = (...r) => r.flatMap((x) => [`pc-pc 1.1.1.${x}`, `pc-sm 1.1.1.${x}`, `pc-svt 1.1.1.${x}`]);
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
const UV = m("m\\cdot s^{-1}");
/** deux chiffres significatifs, jamais un `toFixed` sur une demi-unité */
const ar = (x, c = 2) => Number((x * (1 + 1e-9)).toPrecision(c));

const qcm = (h, q, ok, faux, sujet) => ({
  type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map((f) => ({ t: f.t, fb: f.fb, erreur: f.erreur }))]),
});
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pg, sujet });

/* ---------- les figures ---------- */
const GRIS = "var(--color-text-secondary)", ENCRE = "var(--color-text-primary)", SIGNAL = "var(--color-signal)";
const ln = (x1, y1, x2, y2, o = 1, w = 1, c = GRIS) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}"/>`;
const sal = (x, y, w, a) => { let d = ""; for (let k = 0; k <= 48; k++) { const u = k / 48; d += `${k ? "L" : "M"}${(x + u * w).toFixed(1)} ${(y - a * Math.sin(2 * Math.PI * 3 * u) * Math.sin(Math.PI * u)).toFixed(1)}`; } return `<path d="${d}" fill="none" stroke="${ENCRE}" stroke-width="2"/>`; };
const f1 = (x) => Number(x.toFixed(1)).toString().replace(".", ",");

/** un écran d'oscilloscope 10 × 8 : la salve (A) commence au trait `a0`, la salve (B) au trait `b0`, larges de `w` divisions */
function svgEcran({ a0, b0, w, aria }) {
  const X0 = 36, Y0 = 16, cw = 36, ch = 32;
  let g = "";
  for (let i = 0; i <= 10; i++) g += ln(X0 + i * cw, Y0, X0 + i * cw, Y0 + 8 * ch, i % 10 ? 0.25 : 1, i % 10 ? 1 : 1.5);
  for (let j = 0; j <= 8; j++) g += ln(X0, Y0 + j * ch, X0 + 10 * cw, Y0 + j * ch, j % 8 ? 0.25 : 1, j % 8 ? 1 : 1.5);
  const yA = Y0 + 2 * ch, yB = Y0 + 6 * ch;
  return `<svg viewBox="0 0 410 290" width="100%" role="img" aria-label="${aria}" style="max-width:410px;display:block;margin:8px 0">${g}
    ${ln(X0, yA, X0 + 10 * cw, yA, 0.6, 1.2)}${ln(X0, yB, X0 + 10 * cw, yB, 0.6, 1.2)}
    <text x="${X0 - 8}" y="${yA + 6}" text-anchor="end" font-size="18" fill="${ENCRE}">A</text><text x="${X0 - 8}" y="${yB + 6}" text-anchor="end" font-size="18" fill="${ENCRE}">B</text>
    ${sal(X0 + a0 * cw, yA, w * cw, 12)}${sal(X0 + b0 * cw, yB, w * cw, 12)}</svg>`;
}
/** deux photos d'une corde : le front (pied droit de la bosse) est à `xi` puis `xj` mètres, règle de 1,2 m */
function svgPhotos({ i, j, xi, xj }) {
  const X = (mm) => 30 + (mm * 390) / 1.2, Y1 = 62, Y2 = 142, YR = 196;
  let g = "";
  for (let k = 0; k <= 12; k++) { g += ln(X(k / 10), 24, X(k / 10), YR, 0.18, 1); g += ln(X(k / 10), YR, X(k / 10), YR + (k % 2 ? 6 : 10), 1, 1.2); if (k % 2 === 0) g += `<text x="${X(k / 10).toFixed(1)}" y="${YR + 28}" text-anchor="middle" font-size="17" fill="${GRIS}">${f1(k / 10)}</text>`; }
  const bosse = (y, xf) => `<polyline points="${X(0)},${y} ${X(xf - 0.12).toFixed(1)},${y} ${X(xf - 0.06).toFixed(1)},${y - 26} ${X(xf).toFixed(1)},${y} ${X(1.2)},${y}" fill="none" stroke="${ENCRE}" stroke-width="2.2"/>`;
  return `<svg viewBox="0 0 462 240" width="100%" role="img" aria-label="Deux photos d’une corde, la règle graduée en mètres" style="max-width:462px;display:block;margin:8px 0">${g}
    ${bosse(Y1, xi)}${bosse(Y2, xj)}
    <text x="30" y="${Y1 - 30}" font-size="17" fill="${ENCRE}">photo n° ${i}</text><text x="30" y="${Y2 - 30}" font-size="17" fill="${ENCRE}">photo n° ${j}</text>
    <text x="${X(1.2) + 18}" y="${YR + 28}" font-size="17" fill="${GRIS}">m</text></svg>`;
}
/** le film d'un point M : une bosse de `deb` à `fin` (ms), 3 cm, axes gradués */
function svgFilm({ deb, fin, tmax, pas }) {
  const X0 = 40, Y0 = 130, W = 390, X = (t) => X0 + (t / tmax) * W;
  let g = "";
  for (let t = 0; t <= tmax + 1e-9; t += pas) { g += ln(X(t), 20, X(t), Y0, 0.2, 1); g += ln(X(t), Y0, X(t), Y0 + 6, 1, 1.2); g += `<text x="${X(t).toFixed(1)}" y="${Y0 + 26}" text-anchor="middle" font-size="17" fill="${GRIS}">${f1(t)}</text>`; }
  g += ln(X0, Y0, X0 + W + 8, Y0, 1, 1.5) + ln(X0, Y0, X0, 14, 1, 1.5);
  const mid = (deb + fin) / 2;
  return `<svg viewBox="0 0 460 200" width="100%" role="img" aria-label="Le film du point M : élongation en fonction du temps, en millisecondes" style="max-width:460px;display:block;margin:8px 0">${g}
    <polyline points="${X0},${Y0} ${X(deb).toFixed(1)},${Y0} ${X(mid).toFixed(1)},${Y0 - 70} ${X(fin).toFixed(1)},${Y0} ${X0 + W},${Y0}" fill="none" stroke="${SIGNAL}" stroke-width="2.6"/>
    <text x="${X0 + W + 8}" y="${Y0 + 48}" text-anchor="end" font-size="17" fill="${ENCRE}">t (ms)</text><text x="${X0 + 8}" y="22" font-size="17" fill="${ENCRE}">y<tspan baseline-shift="sub" font-size="12">M</tspan></text></svg>`;
}
/** une droite Δt = f(d) par l'origine, un nœud marqué */
function svgDroite({ dmax, ds, tmax, ts, p1, pente }) {
  const X0 = 60, X1 = 430, Y0 = 220, Y1 = 22, X = (d) => X0 + (d / dmax) * (X1 - X0), Y = (t) => Y0 - (t / tmax) * (Y0 - Y1);
  let g = "";
  for (let d = ds; d <= dmax + 1e-9; d += ds) g += ln(X(d), Y1, X(d), Y0, 0.22, 1);
  for (let t = ts; t <= tmax + 1e-9; t += ts) g += ln(X0, Y(t), X1, Y(t), 0.22, 1);
  const fg = (x) => String(Number(x.toFixed(3))).replace(".", ",");
  for (let d = 0; d <= dmax + 1e-9; d += ds * 2) g += `<text x="${X(d).toFixed(1)}" y="${Y0 + 20}" text-anchor="middle" font-size="17" fill="${GRIS}">${fg(d)}</text>`;
  for (let t = 0; t <= tmax + 1e-9; t += ts * 2) g += `<text x="${X0 - 8}" y="${(Y(t) + 6).toFixed(1)}" text-anchor="end" font-size="17" fill="${GRIS}">${fg(t)}</text>`;
  const dEnd = Math.min(dmax, tmax / pente);
  return `<svg viewBox="0 0 470 270" width="100%" role="img" aria-label="Retard Δt en fonction de la distance d entre les capteurs" style="max-width:470px;display:block;margin:8px 0">${g}
    ${ln(X0, Y0, X1 + 8, Y0, 1, 1.5)}${ln(X0, Y0, X0, Y1 - 8, 1, 1.5)}
    <text x="${X1 + 8}" y="${Y0 + 42}" text-anchor="end" font-size="18" fill="${ENCRE}">d (m)</text><text x="${X0 + 8}" y="${Y1 - 8}" font-size="18" fill="${ENCRE}">Δt (ms)</text>
    ${ln(X(0), Y(0), X(dEnd), Y(dEnd * pente), 1, 2.2, ENCRE)}
    ${[p1].map(([d, t]) => `<circle cx="${X(d).toFixed(1)}" cy="${Y(t).toFixed(1)}" r="4.5" fill="${SIGNAL}"/>`).join("")}</svg>`;
}

export const EXERCICES = [
  /* 1 : nature d'une onde, définitions */
  {
    id: "ondes-nature",
    titre: "Nature d’une onde : ce qui voyage, comment elle bouge",
    niveau: 1,
    capacites: C(1, 2, 3),
    erreurs: ["l’onde transporte la matière", "l’onde ne transporte pas d’énergie", "une onde mécanique dans le vide", "transversale et longitudinale mal classées", "le son transversal", "la célérité dépend de la source", "la célérité est la vitesse d’un point", "cm non convertis", "amortissement confondu avec la direction"],
    gen(h) {
      const POOL = [
        { q: "Au passage d’une onde le long d’une corde, que transporte-t-elle d’un point à l’autre ?", ok: "de l’énergie, sans transport de matière",
          faux: [{ t: "de la matière et de l’énergie", fb: "Les points de la corde ne font que monter et descendre sur place : la matière ne voyage pas.", erreur: "l’onde transporte la matière" }, { t: "de la matière, sans énergie", fb: "L’onde transporte de l’énergie : elle peut soulever un objet posé sur la corde. La matière, elle, reste sur place.", erreur: "l’onde transporte la matière" }], sujet: "ce qui voyage" },
        { q: "Une onde mécanique progressive…", ok: "ne se propage pas dans le vide",
          faux: [{ t: "se propage dans le vide comme dans l’air", fb: "Une onde mécanique est la propagation d’une perturbation dans un milieu matériel : sans milieu, pas d’onde.", erreur: "une onde mécanique dans le vide" }, { t: "se propage mieux dans le vide, où rien ne la freine", fb: "C’est l’inverse : sans matière, la perturbation n’a rien à quoi se transmettre.", erreur: "une onde mécanique dans le vide" }], sujet: "le milieu matériel" },
        { q: "Une onde est dite transversale si…", ok: "la perturbation se fait perpendiculairement à la direction de la propagation",
          faux: [{ t: "la perturbation se fait dans la même direction que celle de la propagation", fb: "C’est la définition d’une onde longitudinale.", erreur: "transversale et longitudinale mal classées" }, { t: "elle se propage sans amortissement", fb: "L’amortissement ne dit rien de la direction de la perturbation.", erreur: "amortissement confondu avec la direction" }], sujet: "transversale, longitudinale" },
        { q: "Le son dans l’air est une onde…", ok: "mécanique et longitudinale",
          faux: [{ t: "transversale et mécanique", fb: "L’air se comprime et se dilate dans la direction où le son avance : l’onde est longitudinale.", erreur: "le son transversal" }, { t: "électromagnétique et transversale", fb: "Le son a besoin d’un milieu matériel : c’est une onde mécanique, et longitudinale.", erreur: "une onde mécanique dans le vide" }], sujet: "le son" },
        { q: "Un ressort est comprimé puis lâché : la compression le parcourt. L’onde est…", ok: "longitudinale : les spires vont et viennent le long du ressort",
          faux: [{ t: "transversale : les spires montent et descendent", fb: "Les spires bougent dans la direction de propagation : l’onde est longitudinale.", erreur: "transversale et longitudinale mal classées" }, { t: "un transport de matière : les spires partent avec la compression", fb: "Chaque spire va et vient autour de sa place : la matière ne suit pas la compression.", erreur: "l’onde transporte la matière" }], sujet: "ressort et spires" },
        { q: "On double la hauteur du geste de la main sur une corde. La célérité de la perturbation…", ok: "ne change pas : elle dépend de la corde",
          faux: [{ t: "double : un geste plus ample va plus vite", fb: "La célérité dépend du milieu, pas de la source ni de l’amplitude.", erreur: "la célérité dépend de la source" }, { t: "diminue : une grosse bosse est plus lourde", fb: "La célérité dépend du milieu, pas de la forme de la perturbation.", erreur: "la célérité dépend de la source" }], sujet: "la célérité ne dépend pas de la source" },
        { q: "Un point de la corde monte de 3 cm en 0,1 s au passage d’une bosse qui avance à 4 m·s⁻¹. La vitesse du point en montant est…", ok: "0,3 m·s⁻¹", calc: "$\\dfrac{0{,}03}{0{,}1}=0{,}3\\ \\mathrm{m\\cdot s^{-1}}$ : 3 cm font 0,03 m, et cette vitesse est sans rapport avec la célérité.",
          faux: [{ t: "4 m·s⁻¹", fb: "Tu as donné la célérité. Elle est la vitesse de la perturbation le long de la corde. Le point, lui, va et vient sur place.", erreur: "la célérité est la vitesse d’un point" }, { t: "30 m·s⁻¹", fb: "Tu as lu les centimètres comme des mètres. 3 cm en 0,1 s font 0,3 m·s⁻¹ : convertis les centimètres en mètres.", erreur: "cm non convertis" }], sujet: "deux vitesses" },
        { q: "Une barre métallique est frappée à une extrémité. Le choc se propage le long de la barre. C’est…", ok: "une onde mécanique : la perturbation passe de proche en proche",
          faux: [{ t: "un déplacement de matière : les atomes vont d’un bout à l’autre", fb: "Chaque atome ne fait que vibrer autour de sa place : seule la perturbation avance.", erreur: "l’onde transporte la matière" }, { t: "un phénomène sans énergie : le choc s’éteint sur place", fb: "Le choc transporte de l’énergie, qu’on retrouve à l’autre bout.", erreur: "l’onde ne transporte pas d’énergie" }], sujet: "onde mécanique dans une barre" },
      ];
      const ch = h.melange(POOL).slice(0, 3);
      return {
        enonce: "<p>Trois questions sur la nature d’une onde mécanique progressive.</p>",
        questions: ch.map((c) => qcm(h, c.q, c.ok, c.faux, c.sujet)),
        correction: ch.map((c) => ({ t: c.calc ? `${c.q} ${c.ok}. ${c.calc}` : `${c.q} ${c.ok}.` })),
      };
    },
  },

  /* 2 : le retard, la distance, la célérité */
  {
    id: "ondes-retard",
    titre: "Retard, distance et célérité",
    niveau: 1,
    capacites: C(5, 6),
    erreurs: ["v/d et d·v au lieu de d/v", "cm, ms, µs non convertis", "bornes mêlées : r₂/(t₂ − t₁)", "le diamètre pris pour la distance parcourue", "distance non proportionnelle à la durée"],
    gen(h) {
      if (h.int(0, 3) === 3) {
        /* forme 2024 N : deux rayons du front d'onde circulaire */
        const t = tire(() => {
          const v = h.pick([2, 3, 4, 5, 6, 8]), t1 = h.pick([0.5, 1, 1.5, 2]), t2 = t1 + h.pick([1, 1.5, 2, 2.5]), r3 = v * (t2 + h.pick([1, 2, 3]));
          return { v, t1, t2, r1: v * t1, r2: v * t2, r3 };
        }, (s) => Number.isInteger(s.r1) && Number.isInteger(s.r2) && Number.isInteger(s.r3));  // rayons entiers : ce qui est affiché est exact
        const { v, t1, t2, r1, r2, r3 } = t, ru = "cm·s⁻¹";
        const q1 = nombre("Déterminer la célérité $v$ de l’onde, en $\\mathrm{cm\\cdot s^{-1}}$.", v, TOL, ru, "$v=\\dfrac{r_2-r_1}{t_2-t_1}$ : la distance parcourue est l’accroissement du rayon.",
          pieges(v, TOL, [
            { v: r2 / (t2 - t1), fb: "Tu as divisé $r_2$, la distance depuis la source, par la durée entre les deux instants. Prends l’accroissement du rayon.", erreur: "bornes mêlées : r₂/(t₂ − t₁)" },
            { v: 2 * v, fb: "Tu as pris le diamètre du cercle pour la distance parcourue. Le front avance d’un rayon à la fois.", erreur: "le diamètre pris pour la distance parcourue" },
          ]), "v = Δr/Δt");
        const t3 = r3 / v;
        const q2 = nombre(`En déduire l’instant $t_3$ où le rayon du front vaut $r_3=${fl(r3, 0)}\\ \\mathrm{cm}$.`, t3, TOL, "s", "$t_3=\\dfrac{r_3}{v}$, le front étant parti de la source à $t=0$.",
          pieges(t3, TOL, [{ v: r3 * v, fb: "Tu as multiplié le rayon par la célérité. Une durée est une distance divisée par une vitesse.", erreur: "v/d et d·v au lieu de d/v" }, { v: t3 - t2, fb: "Tu as donné la durée écoulée depuis $t_2$ : l’instant se compte depuis le début, comme $t_1$ et $t_2$.", erreur: "bornes mêlées : r₂/(t₂ − t₁)" }]), "t = r/v");
        return {
          enonce: `<p>Un caillou tombe en $O$ à la surface de l’eau à $t=0$. Une onde circulaire part de $O$. À $t_1=${fl(t1, 1)}\\ \\mathrm{s}$, le front d’onde est un cercle de rayon $r_1=${fl(r1, 0)}\\ \\mathrm{cm}$ ; à $t_2=${fl(t2, 1)}\\ \\mathrm{s}$, de rayon $r_2=${fl(r2, 0)}\\ \\mathrm{cm}$.</p>`,
          questions: [q1, q2],
          correction: [{ tex: `v=\\dfrac{r_2-r_1}{t_2-t_1}=\\dfrac{${fl(r2 - r1, 0)}}{${fl(t2 - t1, 1)}}=${nb(v, 2)}\\ ${m("cm\\cdot s^{-1}")}`, r: "la distance parcourue est l’accroissement du rayon" }, { tex: `t_3=\\dfrac{r_3}{v}=\\dfrac{${fl(r3, 0)}}{${nb(v, 2)}}=${nb(t3, 2)}\\ ${m("s")}`, r: "le front est parti de la source à $t=0$" }],
        };
      }
      const MIL = [
        { v: 1.5, tau: [0.2, 0.4, 0.5, 1, 2], u: "s", k: 1 }, { v: 4, tau: [0.05, 0.1, 0.25, 0.5, 1], u: "s", k: 1 }, { v: 340, tau: [2, 5, 10, 25, 50], u: "ms", k: 1e-3 },
        { v: 1450, tau: [1, 2, 4, 5, 10], u: "ms", k: 1e-3 }, { v: 5000, tau: [20, 50, 100, 200, 500], u: "µs", k: 1e-6 },
      ];
      const mi = h.pick(MIL), tau = h.pick(mi.tau), taus = tau * mi.k, d = mi.v * taus, cm = d < 1 && h.int(0, 1) === 0;
      const dTxt = cm ? `${fl(d * 100, 1)}\\ \\mathrm{cm}` : `${fl(d, 2)}\\ \\mathrm{m}`;
      const ask = h.pick(["tau", "d", "v"]);
      const un = mi.u === "µs" ? "\\mu\\mathrm{s}" : m(mi.u);
      let q1, corr;
      if (ask === "tau") {
        q1 = nombre(`Une perturbation se propage à la célérité $v=${nb(mi.v, 1)}\\ ${UV}$. Calculer le retard $\\tau$ d’un point situé à $d=${dTxt}$ de la source, en ${mi.u === "µs" ? "microsecondes" : mi.u === "ms" ? "millisecondes" : "secondes"}.`, tau, TOL, mi.u, "$\\tau=\\dfrac{d}{v}$, avec $d$ en mètres.",
          pieges(tau, TOL, [
            { v: mi.v / d / mi.k, fb: "Tu as divisé la célérité par la distance. Un retard est une durée : $\\tau=d/v$.", erreur: "v/d et d·v au lieu de d/v" },
            { v: (d * mi.v) / mi.k, fb: "Tu as multiplié la distance par la célérité. Un retard est une durée : $\\tau=d/v$.", erreur: "v/d et d·v au lieu de d/v" },
            ...(cm ? [{ v: (d * 100) / mi.v / mi.k, fb: "Tu as gardé la distance en centimètres : convertis-la en mètres avant de diviser.", erreur: "cm, ms, µs non convertis" }] : [{ v: d / mi.v, fb: "Tu as donné le retard en secondes alors que l’unité demandée est différente : convertis-le.", erreur: "cm, ms, µs non convertis" }]),
          ]), "τ = d/v");
        corr = [{ tex: `\\tau=\\dfrac{d}{v}=\\dfrac{${fl(d, 3)}}{${nb(mi.v, 1)}}=${nb(taus, 6)}\\ ${m("s")}${mi.u === "s" ? "" : `=${nb(tau, 3)}\\ ${un}`}`, r: "la distance en mètres, la célérité en m·s⁻¹, le retard en secondes" }];
      } else if (ask === "d") {
        q1 = nombre(`Une perturbation se propage à la célérité $v=${nb(mi.v, 1)}\\ ${UV}$. Un point reçoit la perturbation avec un retard $\\tau=${nb(tau, 3)}\\ ${un}$. Calculer sa distance à la source, en mètres.`, d, TOL, "m", "$d=v\\cdot\\tau$, avec $\\tau$ en secondes.",
          pieges(d, TOL, [
            { v: mi.v / taus, fb: "Tu as divisé la célérité par le retard. Une distance est une vitesse multipliée par une durée.", erreur: "v/d et d·v au lieu de d/v" },
            { v: mi.v * tau, fb: "Tu as gardé le retard dans son unité : convertis-le en secondes avant de multiplier.", erreur: "cm, ms, µs non convertis" },
          ]), "d = v·τ");
        corr = [{ tex: `d=v\\,\\tau=${nb(mi.v, 1)}\\times${nb(taus, 6)}=${nb(d, 4)}\\ ${m("m")}`, r: "le retard en secondes" }];
      } else {
        q1 = nombre(`Un point situé à $d=${dTxt}$ de la source reçoit la perturbation avec un retard $\\tau=${nb(tau, 3)}\\ ${un}$. Calculer la célérité $v$, en $\\mathrm{m\\cdot s^{-1}}$.`, mi.v, TOL, "m·s⁻¹", "$v=\\dfrac{d}{\\tau}$, avec $d$ en mètres et $\\tau$ en secondes.",
          pieges(mi.v, TOL, [
            { v: taus / d, fb: "Tu as divisé le retard par la distance. Une célérité est une distance divisée par une durée.", erreur: "v/d et d·v au lieu de d/v" },
            { v: d / tau, fb: "Tu as gardé le retard dans son unité : convertis-le en secondes avant de diviser.", erreur: "cm, ms, µs non convertis" },
            ...(cm ? [{ v: (d * 100) / taus, fb: "Tu as gardé la distance en centimètres : convertis-la en mètres.", erreur: "cm, ms, µs non convertis" }] : []),
          ]), "v = d/τ");
        corr = [{ tex: `v=\\dfrac{d}{\\tau}=\\dfrac{${fl(d, 3)}}{${nb(taus, 6)}}=${nb(mi.v, 1)}\\ ${UV}`, r: "la distance en mètres, le retard en secondes" }];
      }
      const q2 = nombre(`À l’instant $t=2\\tau$, jusqu’où la perturbation s’est-elle propagée depuis la source, en mètres ?`, 2 * d, TOL, "m", "La perturbation avance à vitesse constante : en deux fois plus de temps, deux fois plus loin.",
        pieges(2 * d, TOL, [{ v: d, fb: "Tu as donné la distance atteinte à l’instant $\\tau$. À $2\\tau$, la perturbation est deux fois plus loin.", erreur: "distance non proportionnelle à la durée" }, { v: d / 2, fb: "La perturbation ne ralentit pas : à $2\\tau$, elle est plus loin qu’à $\\tau$.", erreur: "distance non proportionnelle à la durée" }]), "vitesse constante");
      return {
        enonce: "<p>Une perturbation unique se propage le long d’un milieu, à la célérité $v$, sans se déformer.</p>",
        questions: [q1, q2],
        correction: [...corr, { tex: `2d=${nb(2 * d, 4)}\\ ${m("m")}`, r: "à vitesse constante, la distance est proportionnelle à la durée" }],
      };
    },
  },

  /* 3 : y_M(t) = y_S(t − τ), le film d'un point */
  {
    id: "ondes-relation",
    titre: "Le mouvement d’un point et celui de la source",
    niveau: 2,
    capacites: C(6, 5, 4),
    erreurs: ["y_S(t + τ) et y_S(t) − τ", "τ en puissance de dix fausse", "v/d ou d·v au lieu de d/v", "retard oublié", "τ lu à la fin du mouvement de M, ou v = τ/L"],
    gen(h) {
      const forme = h.int(0, 3);
      if (forme === 0) {
        /* forme 2017 N / 2011 R : y_B(t) en fonction de y_A, avec τ chiffré */
        const t = tire(() => {
          const v = h.pick([2, 4, 5, 10, 20]), d = h.pick([0.6, 1, 1.2, 1.5, 2, 3, 6]);
          return { v, d, tau: d / v };
        }, (s) => s.tau >= 0.05 && s.tau <= 3 && Number.isInteger(Math.round(s.tau * 1000)));
        const { v, d, tau } = t, ts = nb(tau, 3);
        const q1 = nombre(`Le point B est à $d=${fl(d, 2)}\\ \\mathrm{m}$ de la source A. La célérité est $v=${fl(v, 0)}\\ ${UV}$. Calculer le retard $\\tau$ de B.`, tau, TOL, "s", "$\\tau=\\dfrac{d}{v}$.", pieges(tau, TOL, [{ v: v / d, fb: "Tu as divisé la célérité par la distance : $\\tau=d/v$.", erreur: "v/d ou d·v au lieu de d/v" }, { v: d * v, fb: "Tu as multiplié la distance par la célérité : $\\tau=d/v$.", erreur: "v/d ou d·v au lieu de d/v" }]), "τ = d/v");
        const q2 = qcm(h, "L’élongation de B s’écrit, en fonction de celle de A :", "$y_B(t)=y_A(t-\\tau)$",
          [{ t: "$y_B(t)=y_A(t+\\tau)$", fb: "Tu as pris B en avance sur A. B refait le geste de A plus tard : on retranche le retard à l’instant.", erreur: "y_S(t + τ) et y_S(t) − τ" },
            { t: "$y_B(t)=y_A(t)-\\tau$", fb: "Tu as retranché le retard à l’élongation. Le retard est une durée : il se place dans la parenthèse.", erreur: "y_S(t + τ) et y_S(t) − τ" },
            { t: "$y_B(t)=y_A(t-d\\,v)$", fb: "Tu as multiplié la distance par la célérité : le retard est $d/v$.", erreur: "v/d ou d·v au lieu de d/v" }], "y_B(t) = y_A(t − τ)");
        return {
          enonce: `<p>Une source A donne une secousse unique. La perturbation se propage le long d’une corde, sans amortissement, jusqu’au point B.</p>`,
          questions: [q1, q2],
          correction: [{ tex: `\\tau=\\dfrac{d}{v}=\\dfrac{${fl(d, 2)}}{${fl(v, 0)}}=${ts}\\ ${m("s")}`, r: "le retard est la durée du trajet de A à B" }, { tex: `y_B(t)=y_A(t-\\tau)`, r: "B refait le geste de A, plus tard de $\\tau$" }],
        };
      }
      if (forme === 1) {
        /* l'instant où M démarre et s'arrête */
        const t = tire(() => {
          const v = h.pick([2, 4, 5, 10]), d = h.pick([0.5, 1, 1.5, 2, 3]), tm = h.pick([50, 100, 200]);
          return { v, d, tm, dur: 2 * tm };
        }, (s) => (s.d / s.v) * 1000 >= 40);
        const { v, d, tm, dur } = t, deb = (d / v) * 1000, fin = deb + dur;
        const q1 = nombre(`À partir de quel instant le point M, à $d=${fl(d, 2)}\\ \\mathrm{m}$ de la main, se met-il en mouvement, en millisecondes ? La célérité est $v=${fl(v, 0)}\\ ${UV}$.`, deb, TOL, "ms", "M démarre quand la perturbation l’atteint : $\\tau=d/v$.",
          pieges(deb, TOL, [{ v: 0, fb: "M ne démarre pas en même temps que la main : la perturbation met du temps à l’atteindre.", erreur: "retard oublié" }, { v: (v / d) * 1000, fb: "Tu as divisé la célérité par la distance : $\\tau=d/v$.", erreur: "v/d ou d·v au lieu de d/v" }]), "τ = d/v");
        const q2 = nombre("À quel instant M s’arrête-t-il, en millisecondes ?", fin, TOL, "ms", "M refait le geste de la main, qui dure ce temps-là, à partir de son retard.",
          pieges(fin, TOL, [{ v: dur, fb: "Tu as donné la durée du geste, sans le retard : M le commence à $\\tau$.", erreur: "retard oublié" }, { v: deb, fb: "C’est l’instant où M démarre : le geste dure encore.", erreur: "retard oublié" }]), "fin = τ + durée du geste");
        return {
          enonce: `<p>La main donne une secousse unique à $t=0$ : elle monte pendant $${fl(tm, 0)}\\ \\mathrm{ms}$, puis redescend pendant $${fl(tm, 0)}\\ \\mathrm{ms}$. La perturbation se propage le long d’une corde sans se déformer.</p>`,
          questions: [q1, q2],
          correction: [{ tex: `\\tau=\\dfrac{d}{v}=\\dfrac{${fl(d, 2)}}{${fl(v, 0)}}=${nb(deb / 1000, 4)}\\ ${m("s")}=${nb(deb, 1)}\\ ${m("ms")}`, r: "M démarre quand la perturbation l’atteint" }, { tex: `t_{\\text{fin}}=\\tau+${fl(dur, 0)}\\ ${m("ms")}=${nb(fin, 1)}\\ ${m("ms")}`, r: "M refait le geste de la main : il dure autant" }],
        };
      }
      if (forme === 2) {
        /* le sens du mouvement de M à un instant donné, et son élongation */
        const t = tire(() => {
          const v = h.pick([2, 4, 5]), d = h.pick([0.4, 0.8, 1, 1.2, 1.6]), tm = h.pick([100, 200]), hh = h.pick([2, 3, 4]);
          const tau = (d / v) * 1000, u = h.pick([0.3, 0.5, 0.7, 1.3, 1.5, 1.7]) * tm, T = tau + u;
          return { v, d, tm, hh, tau, u, T };
        }, (s) => s.tau > 20 && (s.T < s.tm ? "monte" : s.T < 2 * s.tm ? "descend" : "repos") !== (s.u < s.tm ? "monte" : "descend"));
        const { v, d, tm, hh, tau, u, T } = t, monte = u < tm;
        const rep = monte ? "monte" : "descend";
        const y = monte ? (hh * u) / tm : (hh * (2 * tm - u)) / tm;
        const faux = ["monte", "descend", "est au repos"].filter((x) => x !== rep);
        const yS = T < tm ? (hh * T) / tm : T < 2 * tm ? (hh * (2 * tm - T)) / tm : 0;   // la main, sans le retard
        const q1 = qcm(h, `À l’instant $t=${fl(T, 0)}\\ \\mathrm{ms}$, le point M…`, rep,
          faux.map((x) => ({ t: x, fb: x === "est au repos" ? "Tu as regardé la main à l’instant $t$ : elle a peut-être fini son geste, mais M le refait avec le retard $\\tau$ et il est en plein mouvement." : "Tu as lu le geste de la main à l’instant $t$ au lieu de $t-\\tau$, ou inversé le sens : M refait ce que la main faisait $\\tau$ plus tôt.", erreur: "retard oublié" })), "le sens du mouvement avec le retard");
        const q2 = nombre(`Quelle est alors l’élongation de M, en centimètres ?`, y, TOL, "cm", "$y_M(t)=y_S(t-\\tau)$ : cherche l’élongation de la main à l’instant $t-\\tau$.",
          pieges(y, TOL, [{ v: yS, fb: "Tu as lu l’élongation de la main à l’instant $t$, sans le retard.", erreur: "retard oublié" }, { v: hh, fb: "C’est l’élongation maximale : M n’y est pas à cet instant.", erreur: "retard oublié" }]), "y_M(t) = y_S(t − τ)");
        return {
          enonce: `<p>La main secoue une corde à $t=0$ : elle monte de $0$ à $${fl(hh, 0)}\\ \\mathrm{cm}$ en $${fl(tm, 0)}\\ \\mathrm{ms}$, puis redescend à $0$ en $${fl(tm, 0)}\\ \\mathrm{ms}$. M est à $d=${fl(d, 2)}\\ \\mathrm{m}$ de la main, la célérité est $v=${fl(v, 0)}\\ ${UV}$.</p>`,
          questions: [q1, q2],
          correction: [{ tex: `\\tau=\\dfrac{d}{v}=${nb(tau, 1)}\\ ${m("ms")}`, r: "le retard de M" }, { tex: `t-\\tau=${nb(T, 1)}-${nb(tau, 1)}=${nb(u, 1)}\\ ${m("ms")}`, r: monte ? "à cet instant, la main montait : M monte" : "à cet instant, la main redescendait : M descend" }, { tex: `y_M=${nb(y, 2)}\\ ${m("cm")}`, r: "l’élongation de la main à l’instant $t-\\tau$" }],
        };
      }
      /* forme 2022 R : le film de M est donné ; τ se lit au début de son mouvement, puis v */
      const t = tire(() => {
        const L = h.pick([1, 1.5, 2, 3, 4, 5]) , pas = h.pick([2, 5]), deb = pas * h.int(2, 5), dur = pas * h.int(2, 3);
        return { L, pas, deb, dur, tmax: pas * 10 };
      }, (s) => s.deb + s.dur <= s.tmax - s.pas);
      const { L, deb, dur, pas, tmax } = t, v = L / (deb / 1000);
      const q1 = nombre("Lire sur le film le retard $\\tau$ du point M par rapport à la source, en millisecondes.", deb, LU, "ms", "$\\tau$ est la date où M commence à bouger, depuis $t=0$ où la source a secoué.",
        pieges(deb, LU, [{ v: deb + dur, fb: "Tu as lu la fin du mouvement de M. Le retard est la date où il commence.", erreur: "τ lu à la fin du mouvement de M, ou v = τ/L" }, { v: dur, fb: "Tu as lu la durée du mouvement de M. Le retard est la date où il commence.", erreur: "τ lu à la fin du mouvement de M, ou v = τ/L" }]), "τ lu au début du mouvement de M");
      const q2 = nombre(`En déduire la célérité $v$, en $\\mathrm{m\\cdot s^{-1}}$.`, v, LU, "m·s⁻¹", "$v=\\dfrac{L}{\\tau}$ : $\\tau$ en secondes.",
        pieges(v, LU, [{ v: deb / 1000 / L, fb: "Tu as divisé le retard par la distance : $v=L/\\tau$.", erreur: "τ lu à la fin du mouvement de M, ou v = τ/L" }, { v: L / deb, fb: "Tu as gardé le retard en millisecondes : convertis-le en secondes.", erreur: "τ en puissance de dix fausse" }]), "v = L/τ");
      return {
        enonce: `<p>La source S donne une secousse unique à $t=0$. Le point M est à $L=${fl(L, 1)}\\ \\mathrm{m}$ de S. On enregistre le mouvement de M.</p>`,
        figure: svgFilm({ deb, fin: deb + dur, tmax, pas }),
        questions: [q1, q2],
        correction: [{ tex: `\\tau=${nb(deb, 1)}\\ ${m("ms")}`, r: "M commence à bouger à cette date" }, { tex: `v=\\dfrac{L}{\\tau}=\\dfrac{${fl(L, 1)}}{${nb(deb / 1000, 4)}}=${nb(v, 1)}\\ ${UV}`, r: "le retard en secondes" }],
      };
    },
  },

  /* 4 : photos d'une corde */
  {
    id: "ondes-photos",
    titre: "Photos d’une corde : distance, durée, célérité",
    niveau: 2,
    capacites: C(3, 5, 6),
    erreurs: ["(j − i + 1)/N : photos comptées au lieu des intervalles", "nombre d’images non divisé par la fréquence", "distance depuis la source au lieu du déplacement", "photo recopiée du geste", "montée sans longueur, t/v"],
    gen(h) {
      if (h.int(0, 1) === 0) {
        /* forme 2015 R : deux photos d'une corde filmée */
        const t = tire(() => {
          const N = h.pick([20, 25, 50]), i = h.int(2, 8), n = h.int(2, 5), xi = h.pick([0.2, 0.3, 0.4]), d = h.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
          return { N, i, j: i + n, n, xi, xj: xi + d, d };
        }, (s) => s.xj <= 1.1 && s.d / (s.n / s.N) >= 0.5);
        const { N, i, j, n, xi, xj, d } = t, dt = n / N, v = d / dt;
        const q1 = nombre("Quelle durée sépare les deux photos, en secondes ?", dt, TOL, "s", `La corde est filmée à $${N}$ images par seconde : combien d’intervalles entre les photos n° $${i}$ et $${j}$ ?`,
          pieges(dt, TOL, [{ v: (n + 1) / N, fb: "Tu as compté les photos au lieu des intervalles : de la photo n° $i$ à la photo n° $j$, il y a $j-i$ intervalles.", erreur: "(j − i + 1)/N : photos comptées au lieu des intervalles" }, { v: n, fb: "Tu as donné le nombre d’intervalles. Divise-le par le nombre d’images par seconde.", erreur: "nombre d’images non divisé par la fréquence" }]), "durée entre deux photos");
        const q2 = nombre("Quelle distance le front a-t-il parcourue entre les deux photos, en mètres ?", d, LU, "m", "Lis la position du front sur la règle à chaque photo, puis fais la différence.",
          pieges(d, LU, [{ v: xj, fb: "Tu as lu la position du front sur la deuxième photo : c’est la distance depuis la source, pas le déplacement entre les photos.", erreur: "distance depuis la source au lieu du déplacement" }]), "déplacement du front");
        const q3 = nombre("En déduire la célérité de l’onde, en $\\mathrm{m\\cdot s^{-1}}$.", v, LU, "m·s⁻¹", "$v=\\dfrac{d}{\\Delta t}$.",
          pieges(v, LU, [{ v: xj / dt, fb: "Tu as divisé la position du front, depuis la source, par la durée entre les photos. Prends son déplacement.", erreur: "distance depuis la source au lieu du déplacement" }, { v: d / ((n + 1) / N), fb: "Tu as compté les photos au lieu des intervalles dans la durée.", erreur: "(j − i + 1)/N : photos comptées au lieu des intervalles" }]), "v = d/Δt");
        return {
          enonce: `<p>On filme à $${N}$ images par seconde une corde sur laquelle une bosse se propage. Les photos n° $${i}$ et n° $${j}$ sont reproduites ci-dessous, avec une règle graduée en mètres. La source est à l’origine de la règle.</p>`,
          figure: svgPhotos({ i, j, xi, xj }),
          questions: [q1, q2, q3],
          correction: [{ tex: `\\Delta t=\\dfrac{${j}-${i}}{${N}}=${nb(dt, 3)}\\ ${m("s")}`, r: "il y a $j-i$ intervalles entre les photos" }, { tex: `d=${fl(xj, 1)}-${fl(xi, 1)}=${nb(d, 2)}\\ ${m("m")}`, r: "le déplacement du front" }, { tex: `v=\\dfrac{d}{\\Delta t}=\\dfrac{${nb(d, 2)}}{${nb(dt, 3)}}=${nb(v, 2)}\\ ${UV}`, r: "distance divisée par durée" }],
        };
      }
      /* une photo à l'instant t₁ et le geste de la source (rampe : monte en tm, puis reste en haut) */
      const t = tire(() => {
        const v = h.pick([2, 4, 5, 8]), tm = h.pick([0.05, 0.1, 0.2]), t1 = tm * h.pick(tm === 0.05 ? [3, 4, 5] : [2.5, 3, 4, 5]);   // 2,5 × 0,05 = 0,125 s ne s’affiche pas exactement à deux décimales
        return { v, tm, t1, hh: h.pick([2, 3, 4]) };
      }, (s) => s.v * s.t1 <= 4);
      const { v, tm, t1, hh } = t, front = v * t1, pente = v * tm;
      const q1 = nombre(`Où est le front de la perturbation à $t_1=${fl(t1, 2)}\\ \\mathrm{s}$, en mètres, la célérité étant $v=${fl(v, 0)}\\ ${UV}$ ?`, front, TOL, "m", "Le front est parti de la source à $t=0$ et avance à vitesse constante.",
        pieges(front, TOL, [{ v: t1 / v, fb: "Tu as divisé la durée par la célérité. Une distance est une vitesse multipliée par une durée.", erreur: "montée sans longueur, t/v" }]), "x = v·t");
      const q2 = nombre("Quelle longueur de corde la montée du geste occupe-t-elle, en mètres ?", pente, TOL, "m", "La montée dure ce temps-là : la perturbation avance pendant la montée.",
        pieges(pente, TOL, [{ v: 0, fb: "Tu penses que la montée arrive partout à la fois. Elle dure un certain temps : la perturbation a le temps d’avancer.", erreur: "montée sans longueur, t/v" }, { v: pente / v, fb: "Tu as divisé par la célérité. La longueur de la pente est la célérité multipliée par la durée de la montée.", erreur: "montée sans longueur, t/v" }]), "longueur de la montée");
      const q3 = qcm(h, "L’aspect de la corde à l’instant $t_1$ est…", "haute près de la source, puis descendante jusqu’au front",
        [{ t: "montante près de la source, puis haute jusqu’au front", fb: "Tu as recopié le graphe du geste. Sur la photo, l’axe est une distance : le début du geste est au front.", erreur: "photo recopiée du geste" },
          { t: "haute de la source jusqu’au front, sans pente", fb: "La montée dure un certain temps : pendant ce temps, la perturbation avance et la corde est en pente.", erreur: "montée sans longueur, t/v" }], "la photo est le geste retourné");
      return {
        enonce: `<p>La main donne à une corde, à $t=0$, le geste suivant : elle monte de $0$ à $${fl(hh, 0)}\\ \\mathrm{cm}$ en $${fl(tm, 2)}\\ \\mathrm{s}$, puis reste en haut. La perturbation se propage à la célérité $v=${fl(v, 0)}\\ ${UV}$. On photographie la corde à l’instant $t_1=${fl(t1, 2)}\\ \\mathrm{s}$.</p>`,
        questions: [q1, q2, q3],
        correction: [{ tex: `x_{\\text{front}}=v\\,t_1=${fl(v, 0)}\\times${fl(t1, 2)}=${nb(front, 3)}\\ ${m("m")}`, r: "distance parcourue à vitesse constante" }, { tex: `\\ell=v\\,t_m=${fl(v, 0)}\\times${fl(tm, 2)}=${nb(pente, 3)}\\ ${m("m")}`, r: "pendant la montée, la perturbation avance" }, { t: "Près de la source, la main est déjà en haut ; en allant vers le front, on remonte le temps du geste : la photo est le geste retourné." }],
      };
    },
  },

  /* 5 : oscillogramme et montage */
  {
    id: "ondes-oscillo",
    titre: "Lire un oscillogramme, proposer un montage",
    niveau: 2,
    capacites: C(5, 6, 7),
    erreurs: ["largeur de salve, début et fin, étalonnage pris pour une durée", "pente prise pour v", "ms et cm non convertis", "capteurs de part et d’autre de l’émetteur", "capteurs à la même distance de la source", "distance prise depuis l’émetteur"],
    gen(h) {
      const forme = h.int(0, 5);
      if (forme === 0) {
        /* forme 2021 R : la droite Δt = f(d) par l'origine */
        const MAT = [{ n: "l’aluminium", de: "de l’aluminium", s: "aluminium", v: 5000 }, { n: "le verre", de: "du verre", s: "verre", v: 4000 }, { n: "le PVC", de: "du PVC", s: "PVC", v: 2500 }, { n: "le polystyrène", de: "du polystyrène", s: "polystyrène", v: 2000 }];
        const mat = h.pick(MAT), pente = 1000 / mat.v;          // ms par mètre
        const dmax = 4, ds = 0.5, ts = pente * ds, tmax = pente * dmax, d1 = h.pick([1, 1.5, 2, 2.5]);
        const p1 = [d1, d1 * pente], v = mat.v;
        const q1 = nombre("Lire sur la droite le retard $\\Delta t$ du point marqué en rouge, en millisecondes.", p1[1], LU, "ms", "Lis l’ordonnée du point marqué sur la droite.", [], "lecture d’un graphe");
        const q2 = nombre("Déterminer la célérité de l’onde dans la barre, en $\\mathrm{m\\cdot s^{-1}}$.", v, LU, "m·s⁻¹", "La célérité est $d/\\Delta t$, avec $\\Delta t$ en secondes : c’est l’inverse de la pente de la droite.",
          pieges(v, LU, [{ v: pente, fb: "Tu as pris la pente de la droite pour la célérité. La pente vaut $\\Delta t/d$ : la célérité est son inverse.", erreur: "pente prise pour v" }, { v: v / 1000, fb: "Tu as gardé le retard en millisecondes : convertis-le en secondes.", erreur: "ms et cm non convertis" }]), "v = 1/pente");
        const q3 = qcm(h, `On donne les célérités du son (en m·s⁻¹) : ${MAT.map((x) => `${x.s} ${fr0(x.v)}`).join(", ")}. La barre est en…`, mat.s,
          MAT.filter((x) => x.s !== mat.s).map((x) => ({ t: x.s, fb: `La célérité mesurée est celle ${mat.de} (${fr0(mat.v)} m·s⁻¹), pas celle ${x.de} (${fr0(x.v)} m·s⁻¹).`, erreur: "pente prise pour v" })), "identifier un milieu par sa célérité");
        return {
          enonce: `<p>On frappe l’extrémité d’une barre. Deux capteurs, distants de $d$, détectent le passage de l’onde. On mesure le retard $\\Delta t$ du second capteur sur le premier pour plusieurs valeurs de $d$ : la droite ci-dessous passe par l’origine.</p>`,
          figure: svgDroite({ dmax, ds, tmax, ts, p1, pente }),
          questions: [q1, q2, q3],
          correction: [{ tex: `\\Delta t=${nb(p1[1], 3)}\\ ${m("ms")}\\ \\text{pour}\\ d=${nb(p1[0], 1)}\\ ${m("m")}`, r: "lecture sur la droite" }, { tex: `v=\\dfrac{d}{\\Delta t}=\\dfrac{${nb(p1[0], 1)}}{${nb(p1[1] / 1000, 6)}}=${fl(v, 0)}\\ ${UV}`, r: "le retard en secondes ; c’est l’inverse de la pente" }, { t: `Cette célérité est celle ${mat.de}.` }],
        };
      }
      if (forme === 1) {
        /* le montage : où placer les deux récepteurs ? */
        const q = qcm(h, "On veut mesurer la célérité du son dans l’air avec un émetteur, deux microphones et un oscilloscope à deux voies. Les microphones sont placés…", "alignés avec l’émetteur, du même côté, à des distances différentes",
          [{ t: "alignés avec l’émetteur, de chaque côté, à des distances différentes", fb: "Chaque microphone aurait alors son propre trajet : la distance entre eux ne donne pas le trajet en plus.", erreur: "capteurs de part et d’autre de l’émetteur" },
            { t: "alignés avec l’émetteur, de chaque côté, à la même distance de lui", fb: "À la même distance, le son arrive en même temps : le retard est nul. Et de chaque côté, chaque microphone aurait son propre trajet.", erreur: "capteurs à la même distance de la source" }], "le schéma du montage");
        const q2 = qcm(h, "On mesure alors…", "la distance $d$ entre le premier et le second microphone, et le décalage $\\tau$ entre le début d’une salve et le début de l’autre",
          [{ t: "la distance $d$ entre l’émetteur et le premier microphone, et le décalage $\\tau$ entre le début d’une salve et le début de l’autre", fb: "Le trajet en plus du son est la distance entre les deux microphones : celle de l’émetteur au premier ne le donne pas.", erreur: "distance prise depuis l’émetteur" },
            { t: "la distance $d$ entre l’émetteur et le second microphone, et le décalage $\\tau$ entre le début d’une salve et la fin de l’autre", fb: "Le trajet en plus du son est la distance entre les deux microphones, pas celle de l’émetteur à l’un d’eux. Et on compare deux débuts, jamais un début et une fin.", erreur: "largeur de salve, début et fin, étalonnage pris pour une durée" }], "quoi mesurer");
        return {
          enonce: "<p>Un émetteur produit des salves de son. Deux microphones, M₁ et M₂, sont reliés aux voies A et B d’un oscilloscope.</p>",
          questions: [q, q2],
          correction: [{ t: "Les microphones sont alignés avec l’émetteur, du même côté : le son passe par le premier avant le second, et le trajet en plus est la distance $d$ entre eux." }, { tex: "v=\\dfrac{d}{\\tau}", r: "$\\tau$ se mesure entre les débuts des deux salves" }],
        };
      }
      /* un écran à divisions : τ, puis v */
      const t = tire(() => {
        const sens = h.pick([0.1, 0.2, 0.5, 1, 2]), n = h.int(2, 6), w = h.pick([1, 2]), a0 = h.int(0, 2), v = h.pick([340, 1450]);
        const tau = n * sens, d = (v * tau) / 1000;
        return { sens, n, w, a0, b0: a0 + n, v, tau, d };
      }, (s) => s.b0 + s.w <= 10 && s.d >= 0.05 && s.d <= 12);
      const { sens, n, w, a0, b0, v, tau, d } = t;
      const sensTxt = fl(sens, sens < 1 ? 1 : 0);
      const dTxt = d < 1 ? `${fl(d * 100, 1)}\\ \\mathrm{cm}` : `${fl(d, 2)}\\ \\mathrm{m}`;
      const q1 = nombre("Déterminer le retard $\\tau$ de la salve (B) sur la salve (A), en millisecondes.", tau, TOL, "ms", "Compare le début de (A) et le début de (B), en divisions, puis convertis avec la sensibilité horizontale.",
        pieges(tau, TOL, [{ v: (n + w) * sens, fb: "Tu as pris le début de (A) et la fin de (B). Compare deux débuts.", erreur: "largeur de salve, début et fin, étalonnage pris pour une durée" }, { v: sens, fb: "Tu as pris la durée d’une division, l’étalonnage. Le retard compte les divisions entre les deux débuts.", erreur: "largeur de salve, début et fin, étalonnage pris pour une durée" }, { v: w * sens, fb: "Tu as lu la largeur d’une salve. Le retard compte les divisions entre les deux débuts.", erreur: "largeur de salve, début et fin, étalonnage pris pour une durée" }]), "τ entre deux débuts");
      const q2 = nombre(`Les microphones sont distants de $d=${dTxt}$. Calculer la célérité $v$ du son, en $\\mathrm{m\\cdot s^{-1}}$.`, v, TOL, "m·s⁻¹", "$v=\\dfrac{d}{\\tau}$, avec $d$ en mètres et $\\tau$ en secondes.",
        pieges(v, TOL, [{ v: (d / tau), fb: "Tu as gardé le retard en millisecondes : convertis-le en secondes.", erreur: "ms et cm non convertis" }, ...(d < 1 ? [{ v: (d * 100) / (tau / 1000), fb: "Tu as gardé la distance en centimètres : convertis-la en mètres.", erreur: "ms et cm non convertis" }] : [])]), "v = d/τ");
      return {
        enonce: `<p>Deux microphones M₁ et M₂, alignés avec l’émetteur et du même côté, sont reliés aux voies A et B d’un oscilloscope. L’émetteur produit une salve. La sensibilité horizontale est réglée à $${sensTxt}\\ \\mathrm{ms}$ par division.</p>`,
        figure: svgEcran({ a0, b0, w, aria: "Écran d’oscilloscope de 10 divisions sur 8 : la salve (A) sur la voie A, la salve (B) sur la voie B" }),
        questions: [q1, q2],
        correction: [{ tex: `\\tau=${n}\\times${sensTxt}=${nb(tau, 2)}\\ ${m("ms")}`, r: `${n} divisions séparent les deux débuts` }, { tex: `v=\\dfrac{d}{\\tau}=\\dfrac{${nb(d, 3)}}{${nb(tau / 1000, 5)}}=${fl(v, 0)}\\ ${UV}`, r: "la distance en mètres, le retard en secondes" }],
      };
    },
  },

  /* 6 : deux trajets : deux micros, deux milieux, écho */
  {
    id: "ondes-deux-trajets",
    titre: "Deux trajets : deux micros, deux milieux, un écho",
    niveau: 3,
    capacites: C(5, 6),
    erreurs: ["un seul trajet, facteur 2 oublié ou inversé", "retard pris dans le mauvais sens", "durées additionnées au lieu d’être soustraites", "isolation fausse", "largeur de salve, début et fin, étalonnage pris pour une durée", "émetteur supposé au milieu des micros"],
    gen(h) {
      const forme = h.int(0, 2);
      if (forme === 0) {
        /* forme 2024 R : l'émetteur entre deux micros */
        const t = tire(() => {
          const sens = h.pick([0.5, 1, 2]), n = h.int(2, 6), v = 340, d = h.pick([2.5, 2.85, 3.4, 4, 5, 6.8]);
          const tau = n * sens, l = (d - (v * tau) / 1000) / 2;
          return { sens, n, v, d, tau, l, a0: h.int(0, 2) };
        }, (s) => s.l > 0.2 && s.a0 + s.n + 1 <= 10);
        const { sens, n, v, d, tau, l, a0 } = t, ls = ar(l, 3);
        const q1 = nombre("Déterminer le retard $\\tau$ avec lequel le son arrive en M₂ par rapport à M₁, en millisecondes.", tau, TOL, "ms", "Compare le début de (A) et le début de (B), en divisions.",
          pieges(tau, TOL, [{ v: (n + 1) * sens, fb: "Tu as pris le début de A et la fin de B. Compare deux débuts.", erreur: "largeur de salve, début et fin, étalonnage pris pour une durée" }, { v: sens, fb: "Tu as lu l’étalonnage, une division. Le retard compte les divisions entre les deux débuts.", erreur: "largeur de salve, début et fin, étalonnage pris pour une durée" }]), "τ entre deux débuts");
        const q2 = nombre(`Déterminer la valeur de $\\ell$, distance de l’émetteur à M₁, en mètres.`, l, TOL, "m", "Le son atteint M₁ en $\\ell/v$ et M₂ en $(d-\\ell)/v$ : le retard est la différence.",
          pieges(l, TOL, [{ v: (d + (v * tau) / 1000) / 2, fb: "Tu as ajouté $v\\tau$ à $d$ au lieu de le retrancher : de $2\\ell=d-v\\tau$ on tire $\\ell$.", erreur: "isolation fausse" }, { v: d - (v * tau) / 1000, fb: "Tu as oublié de diviser par 2 : on trouve $2\\ell$, pas $\\ell$.", erreur: "isolation fausse" }, { v: ((v * tau) / 1000 - d) / 2, fb: "Tu as pris le retard de M₁ sur M₂ : M₁, plus proche, reçoit le son en premier.", erreur: "retard pris dans le mauvais sens" }, { v: d / 2, fb: "Tu as placé l’émetteur au milieu des deux micros. Sa position se déduit du retard : $2\\ell=d-v\\tau$.", erreur: "émetteur supposé au milieu des micros" }]), "ℓ = (d − v·τ)/2");
        return {
          enonce: `<p>Deux microphones M₁ et M₂, distants de $d=${fl(d, 2)}\\ \\mathrm{m}$, sont reliés aux voies A et B d’un oscilloscope. Entre eux, alignés avec eux, un émetteur produit des salves ; il est à la distance $\\ell$ de M₁. La sensibilité horizontale est $${fl(sens, sens < 1 ? 1 : 0)}\\ \\mathrm{ms}$ par division. La célérité du son est $v=${fl(v, 0)}\\ ${UV}$.</p>`,
          figure: svgEcran({ a0, b0: a0 + n, w: 1, aria: "Écran d’oscilloscope de 10 divisions sur 8 : la salve (A) sur la voie A, la salve (B) sur la voie B" }),
          questions: [q1, q2],
          correction: [{ tex: `\\tau=${n}\\times${fl(sens, sens < 1 ? 1 : 0)}=${nb(tau, 2)}\\ ${m("ms")}`, r: "deux débuts de salve" }, { tex: `\\tau=\\dfrac{d-2\\ell}{v}`, r: "le trajet en plus vers M₂ est $d-\\ell$, vers M₁ il est $\\ell$" }, { tex: `\\ell=\\dfrac{d-v\\tau}{2}=\\dfrac{${fl(d, 2)}-${nb((v * tau) / 1000, 3)}}{2}=${nb(ls, 3)}\\ ${m("m")}`, r: "on isole $\\ell$ ; contrôle : $0<\\ell<d/2$" }],
        };
      }
      if (forme === 1) {
        /* forme 2018 N : même distance L dans deux milieux */
        const t = tire(() => {
          const V1 = 340, LIQ = [1000, 1250, 1300, 1450, 1500], V2 = h.pick(LIQ), L = h.pick([0.85, 1.2, 1.5, 1.84, 2.5]);
          const V3 = h.pick(LIQ.filter((x) => x !== V2)), L3 = h.pick([0.6, 0.9, 1.1, 1.6, 2, 3].filter((x) => x !== L));   // q3 : un autre liquide, une autre distance
          return { V1, V2, L, V3, L3, tau: L * (1 / V1 - 1 / V2), tau3: L3 * (1 / V1 - 1 / V3) };
        }, (s) => s.tau * 1000 >= 0.5 && s.tau3 * 1000 >= 0.5);
        const { V1, V2, L, V3, L3, tau } = t, tms = tau * 1000, tms3 = Number((t.tau3 * 1000).toFixed(2)), tau3 = tms3 / 1000;
        const q1 = qcm(h, "Deux ondes sonores partent en même temps de deux émetteurs et parcourent la même distance $L$, l’une dans l’air (célérité $V_1$), l’autre dans un liquide (célérité $V_2$, plus grande). Le retard $\\tau$ de l’onde dans l’air sur l’onde dans le liquide vaut…", "$\\tau=L\\left(\\dfrac{1}{V_1}-\\dfrac{1}{V_2}\\right)$",
          [{ t: "$\\tau=L\\left(\\dfrac{1}{V_2}-\\dfrac{1}{V_1}\\right)$", fb: "Tu as pris le retard de l’onde dans le liquide sur l’onde dans l’air. C’est l’onde dans l’air, la plus lente, qui arrive en retard : $\\tau$ est positif avec $1/V_1-1/V_2$.", erreur: "retard pris dans le mauvais sens" },
            { t: "$\\tau=L\\left(\\dfrac{1}{V_2}+\\dfrac{1}{V_1}\\right)$", fb: "Les deux durées de trajet ne s’additionnent pas : on cherche leur différence.", erreur: "durées additionnées au lieu d’être soustraites" }], "τ comme différence de deux durées");
        const q2 = nombre(`Calculer ce retard pour $L=${fl(L, 2)}\\ \\mathrm{m}$, $V_1=${fl(V1, 0)}\\ ${UV}$ et $V_2=${fl(V2, 0)}\\ ${UV}$, en millisecondes.`, tms, TOL, "ms", "Calcule la durée du trajet dans chaque milieu, puis fais la différence.",
          pieges(tms, TOL, [{ v: (L * (1 / V1 + 1 / V2)) * 1000, fb: "Tu as additionné les deux durées. Le retard est leur différence.", erreur: "durées additionnées au lieu d’être soustraites" }, { v: ((L * 1000) / V1), fb: "Tu as donné la durée du trajet dans l’air seul. Le retard est la différence des deux durées.", erreur: "un seul trajet, facteur 2 oublié ou inversé" }]), "τ = L(1/V₁ − 1/V₂)");
        const V2b = L3 / (L3 / V1 - tau3);
        const q3 = nombre(`Avec un autre liquide, une mesure donne, pour $L=${fl(L3, 2)}\\ \\mathrm{m}$ dans l’air et dans ce liquide, un retard de l’onde dans l’air sur l’onde dans le liquide $\\tau=${nb(tms3, 2)}\\ \\mathrm{ms}$. Calculer la célérité $V_3$ dans le liquide, en $\\mathrm{m\\cdot s^{-1}}$.`, V2b, { rel: 0.03 }, "m·s⁻¹", "Isole $1/V_3$ : $\\dfrac{1}{V_3}=\\dfrac{1}{V_1}-\\dfrac{\\tau}{L}$.",
          pieges(V2b, { rel: 0.03 }, [{ v: L3 / tau3, fb: "Tu as divisé $L$ par le retard : ce n’est pas la célérité dans le liquide. Le retard est une différence de deux durées.", erreur: "isolation fausse" }, { v: L3 / (L3 / V1 + tau3), fb: "Tu as ajouté le retard à la durée dans l’air. L’onde dans le liquide arrive plus tôt : sa durée est $L/V_1-\\tau$.", erreur: "isolation fausse" }]), "isoler V₃");
        return {
          enonce: "<p>Deux émetteurs produisent une salve au même instant. L’une se propage dans l’air jusqu’à un récepteur, l’autre dans un liquide jusqu’à un second récepteur, à la même distance $L$.</p>",
          questions: [q1, q2, q3],
          correction: [{ tex: "\\tau=\\dfrac{L}{V_1}-\\dfrac{L}{V_2}", r: "la durée dans l’air moins la durée dans le liquide : l’onde dans l’air arrive la dernière" }, { tex: `\\tau=${fl(L, 2)}\\left(\\dfrac{1}{${fl(V1, 0)}}-\\dfrac{1}{${fl(V2, 0)}}\\right)=${nb(tms, 3)}\\ ${m("ms")}`, r: "distance en mètres, célérités en m·s⁻¹" }, { tex: `V_3=\\dfrac{L}{L/V_1-\\tau}=\\dfrac{${fl(L3, 2)}}{${fl(L3, 2)}/${fl(V1, 0)}-${nb(tau3, 5)}}=${nb(V2b, 0)}\\ ${UV}`, r: "on isole $V_3$ (autre liquide, autre distance)" }],
        };
      }
      /* l'écho : sondeur, échographie, forme 2011 R (deux réflexions) */
      const t = tire(() => {
        const CTX = [
          { v: 1500, Ls: [30, 45, 60, 75, 120], q: (d) => `Un sondeur émet une salve vers le fond de la mer et reçoit l’écho $${d}$ plus tard.`, nom: "la profondeur" },
          { v: 1450, Ls: [30, 45, 60, 75, 120], q: (d) => `Un sondeur émet une salve vers le fond d’un lac et reçoit l’écho $${d}$ plus tard.`, nom: "la profondeur" },
          { v: 340, Ls: [30, 45, 60, 75, 120], q: (d) => `Un promeneur frappe dans ses mains face à une falaise et entend l’écho $${d}$ plus tard.`, nom: "la distance à la falaise" },
          { v: 5900, Ls: [0.3, 0.45, 0.6, 1.2], q: (d) => `Pour contrôler une pièce d’acier, une sonde émet une salve et reçoit l’écho du fond de la pièce $${d}$ plus tard.`, nom: "l’épaisseur de la pièce" },
        ];
        const c = h.pick(CTX), v = c.v, L = h.pick(c.Ls);
        return { v, L, dt: (2 * L) / v, c };
      }, (s) => s.dt > 0.0001);
      const { v, L, dt, c } = t;
      const ms = dt * 1000, petit = ms < 5;
      const dtAff = petit ? Number((dt * 1e6).toFixed(0)) : Number(ms.toFixed(1)), dtp = petit ? dtAff * 1e-6 : dtAff * 1e-3;   // la durée affichée, en secondes
      const dtTxt = petit ? `${nb(dtAff, 0)}\\ \\mu\\mathrm{s}` : `${nb(dtAff, 1)}\\ \\mathrm{ms}`;
      const q1 = nombre(`${c.q(dtTxt)} La célérité est $v=${fl(v, 0)}\\ ${UV}$. Calculer ${c.nom}, en mètres.`, L, TOL, "m", "Entre l’émission et l’écho, la salve fait l’aller et le retour.",
        pieges(L, TOL, [{ v: v * dtp, fb: "Tu as compté un seul trajet. La salve va jusqu’à l’obstacle, se réfléchit et revient : la distance parcourue est le double de la distance cherchée.", erreur: "un seul trajet, facteur 2 oublié ou inversé" }, { v: 2 * v * dtp, fb: "Tu as multiplié par 2 au lieu de diviser : la distance parcourue est le double de la distance cherchée.", erreur: "un seul trajet, facteur 2 oublié ou inversé" }]), "L = v·Δt/2");
      const e1 = h.pick([20, 30, 40, 60]), e2 = e1 + h.pick([10, 20, 30]), v2 = h.pick([1500, 1450, 3000]), ep = (v2 * (e2 - e1) * 1e-6) / 2;
      const q2 = nombre(`Une autre salve se réfléchit sur deux interfaces. Les échos reviennent aux instants $t_1=${fl(e1, 0)}\\ \\mu\\mathrm{s}$ et $t_2=${fl(e2, 0)}\\ \\mu\\mathrm{s}$ ; la célérité entre les deux interfaces est $v=${fl(v2, 0)}\\ ${UV}$. Calculer l’épaisseur de la couche, en millimètres.`, ep * 1000, TOL, "mm", "Entre les deux échos, la salve a fait l’aller et le retour dans la couche : seule leur différence compte.",
        pieges(ep * 1000, TOL, [{ v: v2 * (e2 - e1) * 1e-3, fb: "Tu as compté un seul trajet dans la couche : la salve y fait l’aller et le retour.", erreur: "un seul trajet, facteur 2 oublié ou inversé" }, { v: (v2 * e2 * 1e-6 * 1000) / 2, fb: "Tu as pris l’instant du second écho seul. L’épaisseur de la couche se déduit de la différence des deux instants.", erreur: "durées additionnées au lieu d’être soustraites" }]), "épaisseur = v(t₂ − t₁)/2");
      return {
        enonce: "<p>Un écho est la salve renvoyée par une surface : elle a fait l’aller et le retour.</p>",
        questions: [q1, q2],
        correction: [{ tex: `2L=v\\,\\Delta t\\ ;\\ L=\\dfrac{${fl(v, 0)}\\times${nb(dtp, 6)}}{2}=${nb((v * dtp) / 2, 2)}\\ ${m("m")}`, r: "la distance parcourue est le double de la distance cherchée" }, { tex: `e=\\dfrac{v\\,(t_2-t_1)}{2}=${nb(ep * 1000, 3)}\\ ${m("mm")}`, r: "la différence des instants est la durée de l’aller et retour dans la couche" }],
      };
    },
  },
];

function fr0(x) { return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0"); }

/* Une formule en ligne courte ($t_1=0{,}15\ \mathrm{s}$) ne se coupe pas après « = » au téléphone : KaTeX coupe aux signes
   de relation du niveau supérieur, et l’accolade en fait un seul bloc. Les formules longues (une fraction à parenthèses, dans une
   option) gardent leurs coupures. */
const insecable = (x) => (typeof x === "string" ? x.replace(/\$([^$]+)\$/g, (m0, t) => (t.length <= 48 && !t.startsWith("{") ? "$" + "{" + t + "}" + "$" : m0)) : Array.isArray(x) ? x.map(insecable) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, insecable(v)])) : x);
EXERCICES.forEach((ex) => { const gen = ex.gen; ex.gen = (h) => insecable(gen(h)); });
