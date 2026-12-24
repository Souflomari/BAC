// @ts-nocheck
/**
 * Les 7 gabarits d'exercices de la leçon « Propagation d'une onde lumineuse » (V3, plan : docs/refonte/specs/lumiere.md §8).
 * Chaque réponse est calculée par le code, à partir des valeurs imprimées dans l'énoncé ; les pièges sont comparés en valeur
 * (un piège à moins de deux tolérances de la réponse, ou d'un autre piège, est rejeté).
 *
 * Tolérances : 2 % pour un calcul depuis des valeurs imprimées ; 12 % pour une valeur lue sur une figure quadrillée (lecture au
 * téléphone), et toute question calculée depuis cette lecture hérite de la même tolérance. Aucune question ne redonne une valeur
 * qu'une question précédente fait trouver.
 *
 * Niveaux du cadre : R restitution, E application, P résolution de problème. Le poids de tirage par filière (plan §8) n'a pas
 * de support dans le format des gabarits (`modele.js`) : il reste une décision du plan, non appliquée ici.
 */
import { frTex, sciTex } from "./nombre.js";

/** identifiants du référentiel : 1.1.3.x, les mêmes dans les trois cadres */
const C = (...r) => r.flatMap((x) => [`pc-pc ${x}`, `pc-sm ${x}`, `pc-svt ${x}`]);
const TOL = { rel: 0.02 }, LU = { rel: 0.12 };
const TOLN = { abs: 0.005 };                        // un indice près de 1,5 : la correction dispersive (0,04 à 0,06) doit rester hors de la tolérance
const CL = 3.00e8;                                  // célérité de la lumière dans le vide, m·s⁻¹

function pieges(rep, tol, liste) {
  const seuil = tol.abs !== undefined ? tol.abs : Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= Math.max(2 * seuil, Math.abs(rep) * 0.02, 1e-300)) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= Math.max(Math.abs(q.v) * 0.02, 1e-300))) continue;
    garde.push(p);
  }
  return garde;
}
const m = (s) => `\\mathrm{${s}}`;
const fl = (x, d = 1) => frTex(x, d);
const nb = (x, d = 3) => frTex(Number(x.toFixed(d)), Math.min(d, (String(Number(x.toFixed(d))).split(".")[1] || "").length));
const tx = (x, d = 3) => String(Number(x.toFixed(d))).replace(".", ",");
const S2 = (x) => sciTex(x, 2);
const S3 = (x) => sciTex(x, 3);
const UV = m("m\\cdot s^{-1}");
const qcm = (h, q, ok, faux, sujet) => ({
  type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map((f) => ({ t: f.t, fb: f.fb, erreur: f.erreur }))]),
});
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pg, sujet });

/* ---------- la figure du gabarit 5 ---------- */
const GRIS = "var(--color-text-secondary)", ENCRE = "var(--color-text-primary)", SIGNAL = "var(--color-signal)";
const ln = (x1, y1, x2, y2, o = 1, w = 1, c = GRIS, extra = "") => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${c}" stroke-opacity="${o}" stroke-width="${w}" ${extra}/>`;
const txt = (x, y, s, a = "middle", c = ENCRE, fs = 17) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" font-size="${fs}" fill="${c}">${s}</text>`;
const svg = (w, h, aria, corps) => `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${aria}" style="max-width:${w}px;display:block;margin:8px 0">${corps}</svg>`;
const fx = (x, d = 0) => Number(x.toFixed(d)).toString().replace(".", ",");
/** points (x, y) autour d'une droite par l'origine de pente p ; axes gradués et quadrillés ; xmax, ymax ronds */
function svgDroite({ pts, p, xmax, ymax, px, py, xl, yl }) {
  const X0 = 64, Y0 = 220, W = 380, H = 190, X = (x) => X0 + (x / xmax) * W, Y = (y) => Y0 - (y / ymax) * H;
  let g = "";
  for (let x = 0; x <= xmax + 1e-9; x += px) { g += ln(X(x), Y0, X(x), Y0 - H, 0.2, 1) + ln(X(x), Y0, X(x), Y0 + 6, 1, 1.2) + txt(X(x), Y0 + 24, fx(x, px < 1 ? 1 : 0), "middle", GRIS, 15); }
  for (let y = 0; y <= ymax + 1e-9; y += py) { g += ln(X0, Y(y), X0 + W, Y(y), 0.2, 1) + ln(X0 - 6, Y(y), X0, Y(y), 1, 1.2) + txt(X0 - 10, Y(y) + 5, fx(y, py < 1 ? 1 : 0), "end", GRIS, 15); }
  g += ln(X0, Y0, X0 + W, Y0, 1, 1.6, ENCRE) + ln(X0, Y0, X0, Y0 - H, 1, 1.6, ENCRE);
  const xe = Math.min(xmax, ymax / p);
  g += ln(X(0), Y(0), X(xe), Y(p * xe), 0.9, 2, SIGNAL);
  g += pts.map(([x, y]) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="4.5" fill="${ENCRE}"/>`).join("");
  g += txt(X0 + W, Y0 + 48, xl, "end", ENCRE, 16) + txt(X0 + 4, 14, yl, "start", ENCRE, 16);
  return svg(470, 276, "Graphe de la largeur L de la tache centrale, avec cinq points de mesure et la droite qui passe par l’origine", g);
}

export const EXERCICES = [
  /* 1 : définitions, formes 2021 N 1), 2023 R Q1, 2025 R Q1 et 2-1, 2012 R Q1 */
  {
    id: "lum-definitions",
    titre: "Questions de cours sur la lumière",
    niveau: 1,
    capacites: C("1.1.3.1", "1.1.3.5", "1.1.3.6", "1.1.3.7", "1.1.3.8"),
    erreurs: ["lumière prise pour une onde mécanique", "la lumière nécessiterait un milieu", "monochromatique et polychromatique confondues", "unités du visible non converties", "ultraviolet et infrarouge échangés", "la fréquence change avec la célérité", "indice inférieur à 1", "indice pris pour une célérité", "dispersif pris pour absorbant", "dispersif lu à l’envers", "visible mal borné", "le rouge est le plus dévié", "tous les rayons autant déviés", "condition sur a lue à l’envers", "diffraction prise pour une ombre"],
    gen(h) {
      const uv = h.pick([250, 300, 350]), ir = h.pick([850, 900, 1000, 1200]);
      const nmForme = h.int(0, 1) === 0;
      const POOL = [
        { q: "Le phénomène de diffraction de la lumière par une fente met en évidence que la lumière a un aspect…", ok: "ondulatoire",
          faux: [{ t: "uniquement géométrique : des rayons rectilignes", fb: "Des rayons rectilignes donneraient l’ombre de la fente, qui rétrécirait avec elle. La diffraction étale la lumière : c’est un phénomène d’onde.", erreur: "diffraction prise pour une ombre" }, { t: "mécanique", fb: "Une onde mécanique a besoin d’un milieu matériel ; la lumière se propage dans le vide. Son aspect mis en évidence est ondulatoire.", erreur: "lumière prise pour une onde mécanique" }], sujet: "aspect ondulatoire", g: "aspect" },
        { q: "La lumière émise par un laser est…", ok: "une onde qui peut se propager dans le vide",
          faux: [{ t: "une onde mécanique, comme le son", fb: "Une onde mécanique a besoin d’un milieu matériel : le son ne se propage pas dans le vide, la lumière si.", erreur: "lumière prise pour une onde mécanique" }, { t: "une onde qui ne se propage que dans l’air", fb: "La lumière du Soleil traverse le vide jusqu’à la Terre : elle n’a pas besoin d’air.", erreur: "la lumière nécessiterait un milieu" }], sujet: "la lumière dans le vide", g: "aspect" },
        { q: "Une lumière monochromatique est…", ok: "constituée d’une seule radiation",
          faux: [{ t: "constituée de toutes les radiations visibles", fb: "C’est la lumière blanche, polychromatique. Une lumière monochromatique n’a qu’une radiation.", erreur: "monochromatique et polychromatique confondues" }, { t: "constituée de deux radiations différentes", fb: "Deux radiations font une lumière polychromatique : une lumière monochromatique n’en contient qu’une.", erreur: "monochromatique et polychromatique confondues" }], sujet: "monochromatique", g: "mono" },
        { q: "Un faisceau de lumière blanche traverse un prisme et donne un spectre sur un écran. Cette expérience montre que la lumière blanche…", ok: "est polychromatique",
          faux: [{ t: "est monochromatique", fb: "Une lumière monochromatique ne s’étalerait pas en plusieurs couleurs : le prisme sépare ici plusieurs radiations.", erreur: "monochromatique et polychromatique confondues" }, { t: "n’est formée que de deux radiations différentes", fb: "Le spectre contient toute une suite de radiations, pas seulement deux.", erreur: "monochromatique et polychromatique confondues" }], sujet: "lumière blanche polychromatique", g: "mono" },
        { q: "Les radiations du spectre visible ont, dans le vide, des longueurs d’onde comprises entre…",
          ok: nmForme ? "400 nm et 800 nm" : "0,4 µm et 0,8 µm",
          faux: nmForme
            ? [{ t: "0,4 nm et 0,8 nm", fb: "Tu as mal converti les unités : 400 nm font 0,4 µm, pas 0,4 nm.", erreur: "unités du visible non converties" }, { t: "400 µm et 800 µm", fb: "Tu as mal converti les unités : 400 µm font 0,4 mm, bien plus que le visible.", erreur: "unités du visible non converties" }]
            : [{ t: "0,4 nm et 0,8 nm", fb: "Tu as mal converti les unités : 0,4 µm font 400 nm, pas 0,4 nm.", erreur: "unités du visible non converties" }, { t: "400 µm et 800 µm", fb: "Tu as mal converti les unités : 0,4 µm font 400 nm, pas 400 µm.", erreur: "unités du visible non converties" }],
          sujet: "bornes du visible", g: "visible" },
        { q: `Une radiation a pour longueur d’onde dans le vide $\\lambda_0=${uv}\\ ${m("nm")}$. Elle est…`, ok: "ultraviolette",
          faux: [{ t: "infrarouge", fb: "L’infrarouge est au-delà du rouge, vers les grandes longueurs d’onde ; l’ultraviolet est en deçà du violet.", erreur: "ultraviolet et infrarouge échangés" }, { t: "visible", fb: "Tu as pris toute longueur d’onde de quelques centaines de nanomètres pour du visible. Le visible a ses bornes.", erreur: "visible mal borné" }], sujet: "ultraviolet ou infrarouge", g: "visible" },
        { q: `Une radiation a pour longueur d’onde dans le vide $\\lambda_0=${ir}\\ ${m("nm")}$. Elle est…`, ok: "infrarouge",
          faux: [{ t: "ultraviolette", fb: "Tu as lu « ultra » comme « au-delà » en longueur d’onde. L’ultraviolet est en deçà du violet : longueur d’onde plus petite.", erreur: "ultraviolet et infrarouge échangés" }, { t: "visible", fb: "Tu as pris toute longueur d’onde de quelques centaines de nanomètres pour du visible. Le visible a ses bornes.", erreur: "visible mal borné" }], sujet: "ultraviolet ou infrarouge", g: "visible" },
        { q: "Une radiation lumineuse passe de l’air dans l’eau. Sa fréquence…", ok: "reste la même, celle de la source",
          faux: [{ t: "diminue, comme sa célérité", fb: "La fréquence est celle de la source : elle ne change pas. Ce sont la célérité et la longueur d’onde qui diminuent.", erreur: "la fréquence change avec la célérité" }, { t: "augmente, pour compenser la célérité", fb: "La fréquence ne compense rien : elle est celle de la source et ne change pas d’un milieu à l’autre.", erreur: "la fréquence change avec la célérité" }], sujet: "la fréquence ne change pas", g: "freq" },
        { q: "L’indice de réfraction $n$ d’un milieu transparent vérifie…", ok: "$n \\geqslant 1$",
          faux: [{ t: "$n \\leqslant 1$", fb: "Comme $v < c$ dans un milieu matériel, $n = c/v$ est plus grand que 1.", erreur: "indice inférieur à 1" }, { t: "$n$ est une célérité, en $\\mathrm{m\\cdot s^{-1}}$", fb: "L’indice est un rapport $c/v$ : un nombre sans unité.", erreur: "indice pris pour une célérité" }], sujet: "l’indice est au moins 1", g: "indice" },
        { q: "Un milieu transparent est dit dispersif si…", ok: "la célérité de la lumière y dépend de sa fréquence",
          faux: [{ t: "il absorbe une partie de la lumière qui le traverse", fb: "Dispersif parle de la célérité, pas de l’absorption.", erreur: "dispersif pris pour absorbant" }, { t: "son indice est le même pour toutes les couleurs", fb: "C’est le contraire : dans un milieu dispersif, la célérité, donc l’indice, dépend de la fréquence, c’est-à-dire de la couleur.", erreur: "dispersif lu à l’envers" }], sujet: "milieu dispersif", g: "disp" },
        { q: "Un prisme en verre est éclairé par de la lumière blanche. On constate que la radiation la plus déviée est…", ok: "le violet",
          faux: [{ t: "le rouge", fb: "Tu associes grande longueur d’onde et grande déviation. On constate l’inverse : le violet est le plus dévié, le rouge le moins.", erreur: "le rouge est le plus dévié" }, { t: "aucune : toutes sont autant déviées", fb: "Le verre n’a pas le même indice pour toutes les radiations : elles ne sortent pas dans la même direction.", erreur: "tous les rayons autant déviés" }], sujet: "le violet est le plus dévié", g: "mono" },
        { q: "Pour observer la diffraction de la lumière par une fente de largeur $a$, il faut que $a$ soit…", ok: "petite, de l’ordre de la longueur d’onde",
          faux: [{ t: "très grande devant la longueur d’onde", fb: "Avec une fente très large devant $\\lambda$, la lumière passe presque tout droit : plus $a$ s’approche de $\\lambda$, plus l’étalement est fort.", erreur: "condition sur a lue à l’envers" }, { t: "sans importance : la tache est toujours la même", fb: "La tache s’élargit quand la fente se referme : la largeur $a$ compte.", erreur: "diffraction prise pour une ombre" }], sujet: "condition sur la largeur de la fente", g: "cond" },
      ];
      /* une phrase de raison par ligne de la correction */
      const POURQUOI = {
        "ondulatoire": "La diffraction est un phénomène d’onde : des rayons rectilignes ne s’étaleraient pas derrière la fente.",
        "une onde qui peut se propager dans le vide": "La lumière traverse le vide, ce que ne fait aucune onde mécanique.",
        "constituée d’une seule radiation": "Une seule radiation : une seule longueur d’onde dans le vide, une seule fréquence.",
        "est polychromatique": "Le prisme sépare le faisceau en plusieurs radiations : la lumière blanche en contient plusieurs.",
        "400 nm et 800 nm": "Le visible va du violet (400 nm) au rouge (800 nm) ; 400 nm font 0,4 µm.",
        "0,4 µm et 0,8 µm": "Le visible va du violet (400 nm) au rouge (800 nm) ; 400 nm font 0,4 µm.",
        "ultraviolette": `${uv} nm est en deçà de la borne du violet, 400 nm.`,
        "infrarouge": `${ir} nm est au-delà de la borne du rouge, 800 nm.`,
        "reste la même, celle de la source": "La fréquence est fixée par la source : seules la célérité et la longueur d’onde changent d’un milieu à l’autre.",
        "$n \\geqslant 1$": "Dans un milieu matériel $v<c$, donc $n=c/v\\geqslant 1$ : c’est un rapport, sans unité.",
        "la célérité de la lumière y dépend de sa fréquence": "Dans un milieu dispersif, l’indice, donc la célérité, change d’une radiation à l’autre.",
        "le violet": "Le violet a le plus grand indice, donc la plus faible célérité : il est le plus dévié.",
        "petite, de l’ordre de la longueur d’onde": "La diffraction est d’autant plus marquée que $a$ est proche de $\\lambda$ ; avec la lumière, quelques dixièmes de millimètre suffisent déjà à la voir.",
      };
      const pourquoi = (ok) => POURQUOI[ok] || "";
      const ch = [], vus = new Set();
      for (const c of h.melange(POOL)) { if (vus.has(c.g)) continue; vus.add(c.g); ch.push(c); if (ch.length === 3) break; }
      return {
        enonce: "<p>Trois questions de cours sur la propagation de la lumière.</p>",
        questions: ch.map((c) => qcm(h, c.q, c.ok, c.faux, c.sujet)),
        correction: ch.map((c) => ({ t: `${c.q} ${c.ok}. ${pourquoi(c.ok)}` })),
      };
    },
  },

  /* 2 : λ = c/ν, n = c/v, λ = λ₀/n */
  {
    id: "lum-relations",
    titre: "Fréquence, célérité et longueur d’onde dans un milieu",
    niveau: 1,
    capacites: C("1.1.3.4", "1.1.3.9", "1.1.3.7"),
    erreurs: ["c·λ au lieu de c/λ", "longueur d’onde en nanomètres non convertie", "v/c au lieu de c/v", "n·c au lieu de c/n", "n·λ₀ au lieu de λ₀/n", "λ inchangée d’un milieu à l’autre", "n/c au lieu de c/n"],
    gen(h) {
      const lam0 = h.pick([450, 500, 532, 589, 633, 650, 700]) * 1e-9, n = h.pick([1.33, 1.47, 1.50, 1.60, 2.42]);
      const parV = h.int(0, 1) === 1;
      const nu = CL / lam0, v = CL / n, lam = lam0 / n;
      const vP = Number(v.toPrecision(3));
      const nuE = nu / 1e14;
      const q1 = nombre(`Calculer la fréquence $\\nu$ de la radiation, en hertz.`, nu, TOL, "Hz", "$\\lambda_0=\\dfrac{c}{\\nu}$ ; écris $\\lambda_0$ en mètres.",
        pieges(nu, TOL, [{ v: CL * lam0, fb: "Tu as multiplié $c$ par $\\lambda_0$. La fréquence est $c$ divisé par $\\lambda_0$.", erreur: "c·λ au lieu de c/λ" }, { v: CL / (lam0 * 1e9), fb: "Tu as gardé $\\lambda_0$ en nanomètres. Écris-la en mètres avant de diviser.", erreur: "longueur d’onde en nanomètres non convertie" }]), "ν = c/λ₀");
      const q2 = parV
        ? nombre(`Calculer l’indice $n$ du milieu.`, CL / vP, TOL, "", "$n=\\dfrac{c}{v}$ : un nombre sans unité, plus grand que 1.",
          pieges(CL / vP, TOL, [{ v: vP / CL, fb: "Tu as divisé $v$ par $c$. Comme $v < c$, l’indice $c/v$ est plus grand que 1.", erreur: "v/c au lieu de c/v" }]), "n = c/v")
        : nombre(`Calculer la célérité $v$ de la radiation dans le milieu, en $${UV}$.`, v, TOL, "m·s⁻¹", "$n=\\dfrac{c}{v}$ : isole $v$.",
          pieges(v, TOL, [{ v: CL * n, fb: "Tu as multiplié $c$ par $n$. Dans un milieu matériel, la lumière va moins vite que dans le vide.", erreur: "n·c au lieu de c/n" }, { v: n / CL, fb: "Tu as inversé le rapport : $v = c/n$.", erreur: "n/c au lieu de c/n" }]), "v = c/n");
      const nUsed = parV ? CL / vP : n;
      const lamU = lam0 / nUsed;
      const q3 = nombre(`Calculer la longueur d’onde $\\lambda$ de la radiation dans le milieu, en nanomètres.`, lamU * 1e9, TOL, "nm", "La fréquence ne change pas ; la célérité diminue : $\\lambda=\\dfrac{v}{\\nu}=\\dfrac{\\lambda_0}{n}$.",
        pieges(lamU * 1e9, TOL, [{ v: lam0 * 1e9 * nUsed, fb: "Tu as multiplié $\\lambda_0$ par $n$. La célérité diminue, la fréquence reste : $\\lambda$ diminue.", erreur: "n·λ₀ au lieu de λ₀/n" }, { v: lam0 * 1e9, fb: "Tu as gardé la longueur d’onde du vide. La fréquence ne change pas, mais la célérité diminue : $\\lambda$ aussi.", erreur: "λ inchangée d’un milieu à l’autre" }]), "λ = λ₀/n");
      return {
        enonce: `<p>Une radiation monochromatique a pour longueur d’onde dans le vide $\\lambda_0=${nb(lam0 * 1e9, 0)}\\ ${m("nm")}$. Elle traverse un milieu transparent ${parV ? `dans lequel sa célérité est $v=${S3(vP)}\\ ${UV}$` : `d’indice $n=${fl(n, 2)}$`}. On donne $c=3{,}00\\times10^{8}\\ ${UV}$.</p>`,
        questions: [q1, q2, q3],
        correction: [
          { tex: `\\nu=\\dfrac{c}{\\lambda_0}=\\dfrac{3{,}00\\times10^{8}}{${S3(lam0)}}=${S3(nu)}\\ ${m("Hz")}`, r: "$\\lambda_0$ en mètres ; $\\nu$ ne change pas dans le milieu" },
          parV ? { tex: `n=\\dfrac{c}{v}=\\dfrac{3{,}00\\times10^{8}}{${S3(vP)}}=${fl(nUsed, 2)}`, r: "un indice est un rapport sans unité" } : { tex: `v=\\dfrac{c}{n}=\\dfrac{3{,}00\\times10^{8}}{${fl(n, 2)}}=${S3(v)}\\ ${UV}`, r: "la lumière va moins vite que dans le vide" },
          { tex: `\\lambda=\\dfrac{\\lambda_0}{n}=\\dfrac{${nb(lam0 * 1e9, 0)}}{${fl(nUsed, 2)}}=${nb(lamU * 1e9, 0)}\\ ${m("nm")}`, r: "$\\nu$ ne change pas, $v$ diminue : $\\lambda=v/\\nu$ diminue" },
        ],
      };
    },
  },

  /* 3 : θ = λ/a */
  {
    id: "lum-theta",
    titre: "L’écart angulaire d’une fente",
    niveau: 2,
    capacites: C("1.1.3.12", "1.1.3.2"),
    erreurs: ["a/λ au lieu de λ/a", "nanomètres et millimètres non convertis", "θ pris pour des degrés", "θ supposé indépendant de λ", "θ supposé dépendre de D", "la tache serait l’ombre de la fente"],
    gen(h) {
      const lam = h.pick([450, 532, 600, 633, 650]) * 1e-9, a = h.pick([0.040, 0.060, 0.080, 0.100, 0.150, 0.200, 0.300]) * 1e-3;
      const th = lam / a;
      const q1 = nombre(`Calculer l’écart angulaire $\\theta$ de cette fente, en radians.`, th, TOL, "rad", "$\\theta=\\dfrac{\\lambda}{a}$, avec $\\lambda$ et $a$ en mètres ; tu peux écrire 6e-3 ou $6\\times10^{-3}$.",
        pieges(th, TOL, [{ v: a / lam, fb: "Tu as divisé $a$ par $\\lambda$. L’écart angulaire est $\\lambda/a$ : la fente plus fine donne un angle plus grand.", erreur: "a/λ au lieu de λ/a" }, { v: (lam * 1e9) / (a * 1e3), fb: `Tu as divisé ${Math.round(lam * 1e9)} par ${tx(a * 1e3, 3)} : les nanomètres et les millimètres n’ont pas été convertis. Écris-les en mètres.`, erreur: "nanomètres et millimètres non convertis" }, { v: th * Math.PI / 180, fb: "Tu as pris ton résultat pour des degrés et tu l’as converti. $\\theta=\\lambda/a$ est déjà en radians.", erreur: "θ pris pour des degrés" }]), "θ = λ/a");
      const lam2 = h.pick([450, 532, 600, 633, 650].filter((x) => x * 1e-9 !== lam)) * 1e-9, sens = lam2 < lam;
      const rel = sens ? "court" : "long";
      const q2 = qcm(h, `On remplace ce laser par un laser de longueur d’onde ${sens ? "plus courte" : "plus grande"} (${nb(lam2 * 1e9, 0)} nm), avec la même fente. L’écart angulaire…`, sens ? "diminue" : "augmente",
        [{ t: "ne change pas", fb: "Tu penses que seule la fente compte. $\\theta=\\lambda/a$ : l’angle dépend aussi de $\\lambda$.", erreur: "θ supposé indépendant de λ" }, { t: sens ? "augmente" : "diminue", fb: sens ? "Une lumière de plus courte longueur d’onde s’étale moins : $\\theta=\\lambda/a$ diminue avec $\\lambda$." : "Une lumière de plus grande longueur d’onde s’étale davantage : $\\theta=\\lambda/a$ augmente avec $\\lambda$.", erreur: "a/λ au lieu de λ/a" }], `laser plus ${rel}`);
      const D1 = h.pick([1.0, 1.5]), D2 = D1 * 2;
      const q3 = qcm(h, `Avec la même fente et le même laser, on recule l’écran de ${tx(D1, 1)} m à ${tx(D2, 1)} m. L’écart angulaire…`, "ne change pas",
        [{ t: "double", fb: "La tache double, pas l’angle : $\\theta=\\lambda/a$ ne dépend ni de $D$ ni de la place de l’écran.", erreur: "θ supposé dépendre de D" }, { t: "est divisé par deux", fb: "La tache n’est pas un objet posé à la fente : c’est l’éventail coupé par l’écran, plus large plus loin. L’angle de l’éventail ne change pas.", erreur: "la tache serait l’ombre de la fente" }], "θ ne dépend pas de D");
      return {
        enonce: `<p>Un laser de longueur d’onde $\\lambda=${nb(lam * 1e9, 0)}\\ ${m("nm")}$ éclaire une fente de largeur $a=${nb(a * 1e3, 3)}\\ ${m("mm")}$.</p>`,
        questions: [q1, q2, q3],
        correction: [
          { tex: `\\theta=\\dfrac{\\lambda}{a}=\\dfrac{${S3(lam)}}{${S3(a)}}=${S3(th)}\\ ${m("rad")}`, r: "$\\lambda$ et $a$ en mètres : $\\theta$ sort en radians" },
          { t: `Avec une longueur d’onde ${sens ? "plus courte" : "plus grande"}, $\\theta=\\lambda/a$ ${sens ? "diminue" : "augmente"}.` },
          { t: "Reculer l’écran agrandit la tache, pas l’angle : $L=2D\\theta$ est proportionnelle à $D$." },
        ],
      };
    },
  },

  /* 4 : la largeur de la tache, L = 2λD/a, le fil */
  {
    id: "lum-tache",
    titre: "La largeur de la tache centrale",
    niveau: 3,
    capacites: C("1.1.3.12", "1.1.3.3", "1.1.3.2"),
    erreurs: ["L et L/2 confondues", "tangente inversée", "isolement inversé", "unités non converties", "a laissée en mètres", "L prise en centimètres", "proportionnalité prise pour une différence", "fente verticale lue horizontale", "taches alignées comme l’objet", "a/λ au lieu de λ/a", "une fente donnerait des anneaux", "rapport des largeurs inversé"],
    gen(h) {
      const forme = h.pick(["lam", "a", "fil", "lam2"]);
      const lam = h.pick([450, 532, 600, 633, 650]) * 1e-9, a = h.pick([0.040, 0.060, 0.080, 0.100]) * 1e-3, D = h.pick([1.0, 1.5, 2.0]);
      const L = Number(largeurCm(lam, a, D).toFixed(2)) / 100;   // L imprimée, en m
      const q1 = qcm(h, "Pour établir l’expression de $L$, la première ligne est $\\tan\\theta = \\dots$ (dans le triangle de l’axe au bord de la tache).", "$\\dfrac{L/2}{D}$",
        [{ t: "$\\dfrac{L}{D}$", fb: "Tu as pris la tache entière. $\\theta$ s’arrête au bord, sur l’axe d’un côté : le côté opposé ne mesure que la moitié de $L$.", erreur: "L et L/2 confondues" }, { t: "$\\dfrac{D}{L/2}$", fb: "Tu as inversé : la tangente est le côté opposé divisé par le côté adjacent, et le côté adjacent est $D$.", erreur: "tangente inversée" }], "tan θ = (L/2)/D");
      let q2, enonce, corr;
      const lc = nb(L * 100, 2), Dt = nb(D, 2);
      if (forme === "lam") {
        const rep = (a * L) / (2 * D) * 1e9;
        enonce = `<p>Un laser éclaire une fente de largeur $a=${nb(a * 1e3, 3)}\\ ${m("mm")}$. Sur un écran à $D=${Dt}\\ ${m("m")}$, la tache centrale mesure $L=${lc}\\ ${m("cm")}$.</p>`;
        q2 = nombre("Calculer la longueur d’onde $\\lambda$ du laser, en nanomètres.", rep, TOL, "nm", "$L=\\dfrac{2\\lambda D}{a}$ : isole $\\lambda$, avec $a$ et $L$ en mètres.",
          pieges(rep, TOL, [{ v: rep * 2, fb: "Tu as pris la tache entière pour la demi-largeur : il manque le facteur 2 de $L=2\\lambda D/a$.", erreur: "L et L/2 confondues" }, { v: (2 * D * a) / L * 1e9, fb: "Tu as écrit $\\theta=a/\\lambda$. L’écart angulaire est $\\lambda/a$ : c’est $\\lambda$ au numérateur.", erreur: "a/λ au lieu de λ/a" }, { v: (a * D) / (2 * L) * 1e9, fb: "Tu as inversé $L$ et $D$ dans l’isolement de $\\lambda$.", erreur: "isolement inversé" }, { v: rep * 1e3, fb: "Tu as gardé $a$ en millimètres : convertis les longueurs en mètres.", erreur: "unités non converties" }]), "λ = aL/(2D)");
        corr = [{ tex: `\\lambda=\\dfrac{aL}{2D}=\\dfrac{${S3(a)}\\times${S3(L)}}{2\\times${Dt}}=${S2(rep / 1e9)}\\ ${m("m")}=${nb(rep, 0)}\\ ${m("nm")}`, r: "$a$ et $L$ en mètres" }];
      } else if (forme === "a") {
        const rep = (2 * lam * D) / L * 1e3;
        enonce = `<p>Un laser de longueur d’onde $\\lambda=${nb(lam * 1e9, 0)}\\ ${m("nm")}$ éclaire une fente. Sur un écran à $D=${Dt}\\ ${m("m")}$, la tache centrale mesure $L=${lc}\\ ${m("cm")}$.</p>`;
        q2 = nombre("Calculer la largeur $a$ de la fente, en millimètres.", rep, TOL, "mm", "$L=\\dfrac{2\\lambda D}{a}$ : isole $a$, avec $L$ en mètres.",
          pieges(rep, TOL, [{ v: rep / 2, fb: "Tu as pris la tache entière pour la demi-largeur : il manque le facteur 2 de $L=2\\lambda D/a$.", erreur: "L et L/2 confondues" }, { v: L / (2 * lam * D), fb: "Tu as inversé le rapport : $a=2\\lambda D/L$, et non $L/(2\\lambda D)$.", erreur: "isolement inversé" }, { v: rep / 1e3, fb: "Tu as donné $a$ en mètres alors que la question la demande en millimètres.", erreur: "a laissée en mètres" }, { v: rep / 1e2, fb: "Tu as utilisé $L$ en centimètres, sans la convertir en mètres : $a$ sort cent fois trop petite.", erreur: "L prise en centimètres" }]), "a = 2λD/L");
        corr = [{ tex: `a=\\dfrac{2\\lambda D}{L}=\\dfrac{2\\times${S3(lam)}\\times${Dt}}{${S3(L)}}=${S2(rep / 1e3)}\\ ${m("m")}=${nb(rep, 3)}\\ ${m("mm")}`, r: "$L$ en mètres" }];
      } else if (forme === "fil") {
        const d = (2 * lam * D) / L * 1e3;
        enonce = `<p>On éclaire un cheveu de diamètre $d$ avec un laser de longueur d’onde $\\lambda=${nb(lam * 1e9, 0)}\\ ${m("nm")}$. Sur un écran à $D=${Dt}\\ ${m("m")}$, la tache centrale mesure $L=${lc}\\ ${m("cm")}$. Un fil diffracte la lumière comme une fente de même largeur.</p>`;
        q2 = nombre("Calculer le diamètre $d$ du cheveu, en millimètres.", d, TOL, "mm", "Le fil donne la même figure qu’une fente de largeur $a=d$ : $L=\\dfrac{2\\lambda D}{d}$.",
          pieges(d, TOL, [{ v: d / 2, fb: "Tu as pris la tache entière pour la demi-largeur : il manque le facteur 2 de $L=2\\lambda D/d$.", erreur: "L et L/2 confondues" }, { v: d / 1e3, fb: "Tu as donné $d$ en mètres alors que la question la demande en millimètres.", erreur: "a laissée en mètres" }, { v: d / 1e2, fb: "Tu as utilisé $L$ en centimètres, sans la convertir en mètres : $d$ sort cent fois trop petit.", erreur: "L prise en centimètres" }]), "d = 2λD/L");
        corr = [{ tex: `d=\\dfrac{2\\lambda D}{L}=\\dfrac{2\\times${S3(lam)}\\times${Dt}}{${S3(L)}}=${S2(d / 1e3)}\\ ${m("m")}=${nb(d, 3)}\\ ${m("mm")}`, r: "un fil diffracte comme une fente de largeur $d$" }];
      } else {
        const L2 = Number((L * h.pick([1.1, 1.2, 0.8])).toFixed(4)), lam2 = (lam * L2) / L * 1e9;
        enonce = `<p>Un laser de longueur d’onde $\\lambda_1=${nb(lam * 1e9, 0)}\\ ${m("nm")}$ éclaire une fente fine. Sur un écran à $D=${Dt}\\ ${m("m")}$, la tache centrale mesure $L_1=${lc}\\ ${m("cm")}$. Avec un second laser, la même fente et le même écran donnent $L_2=${nb(L2 * 100, 2)}\\ ${m("cm")}$.</p>`;
        q2 = nombre("Calculer la longueur d’onde $\\lambda_2$ du second laser, en nanomètres.", lam2, TOL, "nm", "$L$ est proportionnelle à $\\lambda$ quand $a$ et $D$ ne changent pas : $\\dfrac{L_2}{L_1}=\\dfrac{\\lambda_2}{\\lambda_1}$.",
          pieges(lam2, TOL, [{ v: (lam * L / L2) * 1e9, fb: "Tu as inversé le rapport des largeurs : une tache plus large vient d’une longueur d’onde plus grande.", erreur: "rapport des largeurs inversé" }, { v: (lam * 1e9) + (L2 - L) * 1e2 * 1e2, fb: "Tu as additionné l’écart de largeur à $\\lambda_1$. $L$ est proportionnelle à $\\lambda$ : on multiplie, on n’ajoute pas.", erreur: "proportionnalité prise pour une différence" }]), "λ₂ = λ₁·L₂/L₁");
        corr = [{ tex: `\\lambda_2=\\lambda_1\\dfrac{L_2}{L_1}=${nb(lam * 1e9, 0)}\\times\\dfrac{${nb(L2 * 100, 2)}}{${lc}}=${nb(lam2, 0)}\\ ${m("nm")}`, r: "$a$ et $D$ ne changent pas : $L\\propto\\lambda$" }];
      }
      const hor = h.int(0, 1) === 0;
      const sujetObj = forme === "fil" ? `Le fil est ${hor ? "horizontal" : "vertical"}` : `La fente est ${hor ? "horizontale" : "verticale"}`;
      const q3 = qcm(h, `${sujetObj}. Sur l’écran, les taches s’alignent…`, hor ? "verticalement" : "horizontalement",
        [{ t: hor ? "horizontalement" : "verticalement", fb: forme === "fil" ? "Tu fais suivre la tache au fil. La lumière s’étale perpendiculairement au fil, dans la direction où il est étroit." : "Tu fais suivre la tache à la fente. La lumière s’étale perpendiculairement à la fente, dans la direction où elle est étroite.", erreur: forme !== "fil" && !hor ? "fente verticale lue horizontale" : "taches alignées comme l’objet" }, { t: "en anneaux autour de l’axe", fb: `Les anneaux sont ceux d’un trou rond. ${forme === "fil" ? "Un fil est étroit" : "Une fente est étroite"} dans une seule direction : la lumière ne s’étale que dans celle-là.`, erreur: "une fente donnerait des anneaux" }], "direction des taches");
      return {
        enonce,
        questions: [q1, q2, q3],
        correction: [
          { tex: "\\tan\\theta=\\dfrac{L/2}{D}\\approx\\theta=\\dfrac{\\lambda}{a}\\ \\Rightarrow\\ L=\\dfrac{2\\lambda D}{a}", r: "$\\theta$ va de l’axe au bord : le côté opposé est la demi-largeur" },
          ...corr,
          { t: `${sujetObj} : la lumière s’étale ${hor ? "verticalement" : "horizontalement"}, perpendiculairement à ${forme === "fil" ? "lui" : "la fente"}.` },
        ],
      };
    },
  },

  /* 5 : un document, la droite de L */
  {
    id: "lum-droite",
    titre: "Exploiter une série de mesures",
    niveau: 2,
    capacites: C("1.1.3.13", "1.1.3.3"),
    erreurs: ["pente prise pour λ·D ou λ", "demi-largeur confondue avec la tache", "tache prise pour une ombre", "relation inversée", "unités non converties", "facteur 2 mal placé", "dépendance de θ en a oubliée"],
    gen(h) {
      const forme = h.int(0, 1) === 0 ? "invA" : "D";
      const lam = h.pick([532, 600, 633, 650]) * 1e-9;
      const bruit = () => 1 + (h.r() - 0.5) * 0.04;
      let fig, enonce, pente, qa, qb, corr;
      if (forme === "invA") {
        const D = h.pick([1.5, 2.0]);
        const as = [0.060, 0.080, 0.100, 0.150, 0.200];
        const pts = as.map((a) => [1 / a, ((2 * lam * D) / (a * 1e-3)) * 1e2 * bruit()]);   // x : mm⁻¹ ; y : L en cm
        pente = ((2 * lam * D) * 1e5);                                  // cm·mm
        const ymax = Math.ceil(Math.max(...pts.map((p) => p[1])) + 0.5);
        fig = svgDroite({ pts, p: pente, xmax: 18, ymax, px: 3, py: ymax > 6 ? 2 : 1, xl: "1/a (mm⁻¹)", yl: "L (cm)" });
        enonce = `<p>Un laser de longueur d’onde inconnue éclaire successivement cinq fentes de largeur $a$ ; l’écran est à $D=${nb(D, 2)}\\ ${m("m")}$. On mesure la largeur $L$ de la tache centrale et on trace $L$ en fonction de $1/a$. Les points sont alignés avec la droite qui passe par l’origine.</p>`;
        qa = nombre("Lire la pente $p$ de la droite, en $\\mathrm{cm\\cdot mm}$.", pente, LU, "cm·mm", "La pente est $L$ divisé par $1/a$ en un point de la droite.",
          pieges(pente, LU, [{ v: pente * 10, fb: "Tu as lu un point au lieu d’un rapport, ou mal compté les graduations de l’axe horizontal.", erreur: "unités non converties" }, { v: pente / 2, fb: "Tu as pris la demi-largeur : la droite donne $L$, la tache entière.", erreur: "demi-largeur confondue avec la tache" }]), "pente de L = f(1/a)");
        const pR = Number(pente.toFixed(3)), lamNm = (pente * 1e-5) / (2 * D) * 1e9, lamR = (pR * 1e-5) / (2 * D) * 1e9;
        qb = nombre("En déduire la longueur d’onde $\\lambda$ du laser, en nanomètres.", lamNm, LU, "nm", "$L=\\dfrac{2\\lambda D}{a}$ : la pente de $L=f(1/a)$ vaut $2\\lambda D$ ; $1\\ \\mathrm{cm\\cdot mm}=10^{-5}\\ \\mathrm{m^2}$.",
          pieges(lamNm, LU, [{ v: lamNm * 2, fb: "Tu as pris la pente pour $\\lambda D$ : la tache entière vaut deux fois la demi-largeur, il reste un facteur 2.", erreur: "pente prise pour λ·D ou λ" }, { v: (pente * 1e-5) * 1e9, fb: "Tu as pris la pente pour $\\lambda$. La pente est ce qui multiplie $1/a$ dans $L$ : $2\\lambda D$.", erreur: "pente prise pour λ·D ou λ" }]), "λ = pente/(2D)");
        corr = [{ t: "Les points sont alignés sur une droite qui passe par l’origine : $L$ est proportionnelle à $1/a$, ce que dit $\\theta=\\lambda/a$ avec $L=2D\\theta$." }, { tex: `p=\\dfrac{L}{1/a}\\approx${nb(pR, 3)}\\ ${m("cm\\cdot mm")}=${S3(pR * 1e-5)}\\ ${m("m^2")}`, r: "lecture sur la droite" }, { tex: `\\lambda=\\dfrac{p}{2D}=\\dfrac{${S3(pR * 1e-5)}}{2\\times${nb(D, 2)}}\\approx${nb(lamR, 0)}\\ ${m("nm")}`, r: "la pente de $L=f(1/a)$ vaut $2\\lambda D$" }];
      } else {
        const a = h.pick([0.040, 0.060, 0.080, 0.100]) * 1e-3;
        const Ds = [0.5, 1.0, 1.5, 2.0, 2.5];
        const pts = Ds.map((D) => [D, ((2 * lam * D) / a) * 1e2 * bruit()]);   // x : m ; y : L en cm
        pente = ((2 * lam) / a) * 1e2;                                       // cm par m
        const ymax = Math.ceil(Math.max(...pts.map((p) => p[1])) + 0.5);
        fig = svgDroite({ pts, p: pente, xmax: 3, ymax, px: 0.5, py: ymax > 8 ? 2 : 1, xl: "D (m)", yl: "L (cm)" });
        enonce = `<p>Un laser de longueur d’onde inconnue éclaire une fente de largeur $a=${nb(a * 1e3, 3)}\\ ${m("mm")}$. On mesure la largeur $L$ de la tache centrale pour cinq distances $D$ de l’écran, et on trace $L$ en fonction de $D$. Les points sont alignés avec la droite qui passe par l’origine.</p>`;
        qa = nombre("Lire la pente $p$ de la droite, en $\\mathrm{cm}$ par mètre.", pente, LU, "cm/m", "La pente est $L$ divisé par $D$ en un point de la droite.",
          pieges(pente, LU, [{ v: pente / 2, fb: "Tu as pris la demi-largeur : la droite donne $L$, la tache entière.", erreur: "demi-largeur confondue avec la tache" }, { v: pente * 10, fb: "Tu as mal compté les graduations de l’axe horizontal ou vertical.", erreur: "unités non converties" }]), "pente de L = f(D)");
        const pR = Number(pente.toFixed(2)), lamNm = (pente * 1e-2 * a) / 2 * 1e9, lamR = (pR * 1e-2 * a) / 2 * 1e9;
        qb = nombre("En déduire la longueur d’onde $\\lambda$ du laser, en nanomètres.", lamNm, LU, "nm", "$L=\\dfrac{2\\lambda}{a}\\,D$ : la pente vaut $\\dfrac{2\\lambda}{a}$ ; $1\\ \\mathrm{cm/m}=10^{-2}$.",
          pieges(lamNm, LU, [{ v: lamNm * 2, fb: "Tu as pris la pente pour $\\lambda/a$ : la tache entière vaut deux fois la demi-largeur, il reste un facteur 2.", erreur: "pente prise pour λ·D ou λ" }, { v: lamNm * 4, fb: "Tu as multiplié par 2 au lieu de diviser : la pente vaut $2\\lambda/a$, donc $\\lambda=p\\,a/2$, et non $2\\,p\\,a$.", erreur: "facteur 2 mal placé" }]), "λ = p·a/2");
        corr = [{ t: "Les points sont alignés sur une droite qui passe par l’origine : $L$ est proportionnelle à $D$, donc l’angle $\\theta$ ne dépend pas de $D$." }, { tex: `p\\approx${nb(pR, 2)}\\ ${m("cm/m")}=${nb(pR * 1e-2, 4)}`, r: "lecture sur la droite" }, { tex: `\\lambda=\\dfrac{p\\,a}{2}=\\dfrac{${nb(pR * 1e-2, 4)}\\times${S3(a)}}{2}\\approx${nb(lamR, 0)}\\ ${m("nm")}`, r: "la pente de $L=f(D)$ vaut $2\\lambda/a$" }];
      }
      const q1 = qcm(h, forme === "invA" ? "Les points sont alignés sur une droite qui passe par l’origine. On en conclut que…" : "Les points sont alignés sur une droite qui passe par l’origine. On en conclut que…",
        forme === "invA" ? "$L$ est proportionnelle à $1/a$, comme le prévoit $\\theta=\\lambda/a$" : "$L$ est proportionnelle à $D$ : l’angle $\\theta$ ne dépend pas de $D$",
        forme === "invA"
          ? [{ t: "$L$ est proportionnelle à $a$, comme le prévoit $\\theta=\\lambda/a$", fb: "Quand $a$ diminue, la tache s’élargit : $L$ est proportionnelle à $1/a$, pas à $a$.", erreur: "relation inversée" }, { t: "$L$ ne dépend pas de $a$, comme le prévoit $L=2D\\theta$", fb: "$a$ n’est pas écrit dans $L=2D\\theta$, mais $\\theta=\\lambda/a$ en dépend. Si $L$ ne dépendait pas de $a$, la droite serait horizontale.", erreur: "dépendance de θ en a oubliée" }]
          : [{ t: "$L$ est proportionnelle à $D$ : l’angle $\\theta$ double quand $D$ double", fb: "L’angle ne change pas : c’est la largeur de la tache qui est proportionnelle à $D$.", erreur: "relation inversée" }, { t: "$L$ ne dépend pas de $D$ : la tache est une ombre", fb: "La tache s’élargit quand $D$ augmente : ce n’est pas une ombre, c’est l’éventail de la diffraction.", erreur: "tache prise pour une ombre" }], "droite par l’origine");
      return { enonce, figure: fig, questions: [q1, qa, qb], correction: corr };
    },
  },

  /* 6 : le montage */
  {
    id: "lum-montage",
    titre: "Le montage de diffraction",
    niveau: 2,
    capacites: C("1.1.3.11"),
    erreurs: ["faisceau élargi pris pour un étalement", "élément indispensable jugé inutile", "ordre du montage inversé", "écran contre la fente", "une fente donnerait des anneaux", "tache alignée comme la fente", "laser dirigé vers un œil", "précaution confondue avec un confort d’observation"],
    gen(h) {
      const q1 = qcm(h, "Avec le même laser et le même écran, on veut une tache centrale plus large. Il faut…", "refermer un peu la fente",
        [{ t: "ouvrir un peu la fente", fb: "Tu prends la tache pour l’ombre de la fente. Une fente plus large étale moins la lumière : la tache rétrécit.", erreur: "faisceau élargi pris pour un étalement" }, { t: "retirer la fente du banc", fb: "Sans fente, rien ne diffracte : le faisceau garde presque sa largeur. C’est la fente étroite qui étale la lumière.", erreur: "élément indispensable jugé inutile" }], "régler la largeur de la tache");
      const q2 = qcm(h, "Le long du banc, en partant de la source, l’ordre est…", "laser, fente, écran loin de la fente",
        [{ t: "laser, écran, fente", fb: "L’écran doit recevoir la lumière après la fente : il vient en dernier.", erreur: "ordre du montage inversé" }, { t: "laser, fente, écran collé à la fente", fb: "Collé à la fente, l’écran ne montre pas l’étalement : l’éventail n’a pas la place de s’ouvrir. L’écran doit être loin.", erreur: "écran contre la fente" }], "l’ordre des éléments");
      const hor = h.int(0, 1) === 0, secu = h.int(0, 1) === 0;
      const q3 = secu
        ? qcm(h, "Quelle précaution prendre avec le laser ?", "garder le faisceau à l’écart des yeux",
          [{ t: "regarder le faisceau de face, mais brièvement", fb: "Même un instant, un faisceau laser peut blesser l’œil : on ne le regarde jamais de face.", erreur: "laser dirigé vers un œil" }, { t: "éteindre la salle, pour mieux voir le faisceau", fb: "Éteindre la salle ne protège pas les yeux : la précaution est de garder le faisceau à l’écart des yeux.", erreur: "précaution confondue avec un confort d’observation" }], "sécurité avec un laser")
        : qcm(h, `La fente est ${hor ? "horizontale" : "verticale"}. Sur l’écran, les taches s’alignent…`, hor ? "verticalement" : "horizontalement",
          [{ t: hor ? "horizontalement" : "verticalement", fb: "Tu fais suivre la tache à la fente. La lumière s’étale perpendiculairement à la fente, dans la direction où elle est étroite.", erreur: "tache alignée comme la fente" }, { t: "en anneaux autour de l’axe", fb: "Les anneaux sont ceux d’un trou rond. Une fente est étroite dans une seule direction : la lumière ne s’étale que dans celle-là.", erreur: "une fente donnerait des anneaux" }], "direction des taches");
      return {
        enonce: "<p>On veut réaliser le montage qui met en évidence la diffraction de la lumière par une fente.</p>",
        questions: [q1, q2, q3],
        correction: [
          { t: "$\\theta=\\lambda/a$ : à laser et écran inchangés, une fente plus étroite donne une tache plus large." },
          { t: "L’écran est placé loin de la fente, perpendiculairement à l’axe : l’éventail a la place de s’ouvrir." },
          { t: secu ? "Un faisceau laser peut blesser l’œil : on ne le dirige jamais vers un œil." : `La lumière s’étale perpendiculairement à la fente : fente ${hor ? "horizontale" : "verticale"}, taches ${hor ? "verticales" : "horizontales"}.` },
        ],
      };
    },
  },

  /* 7 : un problème dans un milieu transparent */
  {
    id: "lum-milieu",
    titre: "Problème : la lumière dans un milieu transparent",
    niveau: 3,
    capacites: C("1.1.3.4", "1.1.3.7", "1.1.3.8", "1.1.3.9", "1.1.3.10"),
    erreurs: ["v/c au lieu de c/v", "n·c au lieu de c/n", "n·λ₀ au lieu de λ₀/n", "λ inchangée d’un milieu à l’autre", "rapport L'/L au lieu de L/L'", "longueur d’onde du vide utilisée dans le milieu", "longueur d’onde du milieu utilisée pour le vide", "célérité du vide gardée", "produit au lieu du quotient", "durée non convertie", "durée divisée par la longueur", "célérité divisée par la longueur", "terme dispersif négligé", "dispersion niée", "dispersif pris pour absorbant", "n/c au lieu de c/n"],
    gen(h) {
      const forme = h.pick(["prisme", "liquide", "fibre", "fibre-disp"]);
      let enonce, qs, corr;
      if (forme === "prisme") {
        const l0 = 589e-9, l0r = 656e-9;
        const nj = h.pick([1.52, 1.54, 1.56]), nr = Number((nj - h.pick([0.02, 0.03])).toFixed(2));
        const lj = Number((l0 / nj * 1e9).toFixed(0)) * 1e-9, lr = Number((l0r / nr * 1e9).toFixed(0)) * 1e-9;
        const nuJ = CL / l0, nuR = CL / l0r, vJ = lj * nuJ, vR = lr * nuR;
        enonce = `<p>Un prisme en verre est éclairé successivement par une radiation jaune ($\\lambda_{0j}=${nb(l0 * 1e9, 0)}\\ ${m("nm")}$ dans le vide, $\\lambda_j=${nb(lj * 1e9, 0)}\\ ${m("nm")}$ dans le verre) et une radiation rouge ($\\lambda_{0r}=${nb(l0r * 1e9, 0)}\\ ${m("nm")}$ dans le vide, $\\lambda_r=${nb(lr * 1e9, 0)}\\ ${m("nm")}$ dans le verre). On donne $c=3{,}00\\times10^{8}\\ ${UV}$.</p>`;
        qs = [
          nombre("Calculer la fréquence $\\nu_j$ de la radiation jaune, en hertz.", nuJ, TOL, "Hz", "$\\lambda_0=\\dfrac{c}{\\nu}$ : la longueur d’onde dans le vide, en mètres.",
            pieges(nuJ, TOL, [{ v: CL / lj, fb: "Tu as pris la longueur d’onde dans le verre. La fréquence se calcule avec la longueur d’onde dans le vide : $\\nu=c/\\lambda_0$.", erreur: "longueur d’onde du milieu utilisée pour le vide" }, { v: CL * l0, fb: "Tu as multiplié $c$ par $\\lambda_0$. La fréquence est $c/\\lambda_0$.", erreur: "produit au lieu du quotient" }]), "ν = c/λ₀"),
          nombre("Calculer la célérité $v_j$ de la radiation jaune dans le verre, en $\\mathrm{m\\cdot s^{-1}}$.", vJ, TOL, "m·s⁻¹", "Dans le verre, la fréquence ne change pas : $v=\\lambda\\,\\nu$.",
            pieges(vJ, TOL, [{ v: CL, fb: "Tu as gardé la célérité du vide, ou pris la longueur d’onde du vide : dans le verre, $v=\\lambda\\nu$ avec $\\lambda$ dans le verre, et la lumière va moins vite.", erreur: "longueur d’onde du vide utilisée dans le milieu" }]), "v = λ·ν"),
          qcm(h, `Dans le verre, la radiation rouge a pour célérité $v_r=${S3(vR)}\\ ${UV}$. Comparée à la valeur de $v_j$ de la question précédente, cela met en évidence que le verre est…`, "dispersif : la célérité dépend de la fréquence",
            [{ t: "absorbant : il atténue la lumière", fb: "Dispersif parle de la célérité, pas de l’absorption.", erreur: "dispersif pris pour absorbant" }, { t: "non dispersif : la célérité est la même", fb: "Les deux célérités sont différentes : la célérité dépend de la fréquence.", erreur: "dispersion niée" }], "un prisme dispersif"),
        ];
        corr = [{ tex: `\\nu_j=\\dfrac{c}{\\lambda_{0j}}=\\dfrac{3{,}00\\times10^{8}}{${S3(l0)}}=${S3(nuJ)}\\ ${m("Hz")}`, r: "$\\lambda_0$ dans le vide, en mètres" }, { tex: `v_j=\\lambda_j\\,\\nu_j=${S3(lj)}\\times${S3(nuJ)}=${S3(vJ)}\\ ${UV}`, r: "$\\nu$ ne change pas dans le verre" }, { t: "Les deux célérités sont différentes : la célérité dépend de la fréquence, le verre est dispersif." }];
      } else if (forme === "liquide") {
        const n = h.pick([1.33, 1.36, 1.47]), L = h.pick([2.0, 2.4, 3.0]) * 1e-2, Lp = Number((L / n).toFixed(4)), nU = L / Lp;
        const v = CL / nU, lam0 = h.pick([532, 600, 633]) * 1e-9, lamL = lam0 / nU;
        enonce = `<p>Un laser éclaire une fente dans l’air : la tache centrale sur l’écran mesure $L=${nb(L * 100, 2)}\\ ${m("cm")}$. On refait l’expérience dans un liquide, avec la même fente et la même distance fente-écran : $L'=${nb(Lp * 100, 2)}\\ ${m("cm")}$. La longueur d’onde dans l’air est $\\lambda_a=${nb(lam0 * 1e9, 0)}\\ ${m("nm")}$ ; $c=3{,}00\\times10^{8}\\ ${UV}$.</p>`;
        qs = [
          nombre("Calculer l’indice $n$ du liquide, sachant que $L'=2\\lambda_aD/(n\\,a)$ dans le liquide.", nU, TOL, "", "Fais le rapport de $L$ sur $L'$ : $\\dfrac{L}{L'}=n$.",
            pieges(nU, TOL, [{ v: Lp / L, fb: "Tu as inversé le rapport. $L>L'$ et $n>1$ : $n=L/L'$.", erreur: "rapport L'/L au lieu de L/L'" }]), "n = L/L'"),
          nombre("Calculer la longueur d’onde $\\lambda$ de la lumière dans le liquide, en nanomètres.", lamL * 1e9, TOL, "nm", "La fréquence ne change pas : $\\lambda=\\lambda_a/n$.",
            pieges(lamL * 1e9, TOL, [{ v: lam0 * 1e9 * nU, fb: "Tu as multiplié par $n$. La célérité diminue, la fréquence reste : $\\lambda$ diminue.", erreur: "n·λ₀ au lieu de λ₀/n" }, { v: lam0 * 1e9, fb: "Tu as gardé la longueur d’onde de l’air. La célérité change, donc $\\lambda$ aussi.", erreur: "λ inchangée d’un milieu à l’autre" }]), "λ = λ_a/n"),
          nombre("Calculer la célérité $v$ de la lumière dans le liquide, en $\\mathrm{m\\cdot s^{-1}}$.", v, TOL, "m·s⁻¹", "$n=\\dfrac{c}{v}$ : isole $v$.",
            pieges(v, TOL, [{ v: CL * nU, fb: "Tu as multiplié $c$ par $n$. Dans un milieu matériel, la lumière va moins vite que dans le vide.", erreur: "n·c au lieu de c/n" }, { v: CL, fb: "Tu as gardé la célérité du vide. Dans le liquide, la lumière va moins vite.", erreur: "célérité du vide gardée" }]), "v = c/n"),
        ];
        corr = [{ tex: `n=\\dfrac{L}{L'}=\\dfrac{${nb(L * 100, 2)}}{${nb(Lp * 100, 2)}}=${fl(nU, 2)}`, r: "même fente, même $D$ : seule $\\lambda$ change" }, { tex: `\\lambda=\\dfrac{\\lambda_a}{n}=\\dfrac{${nb(lam0 * 1e9, 0)}}{${fl(nU, 2)}}=${nb(lamL * 1e9, 0)}\\ ${m("nm")}`, r: "la fréquence ne change pas" }, { tex: `v=\\dfrac{c}{n}=\\dfrac{3{,}00\\times10^{8}}{${fl(nU, 2)}}=${S3(v)}\\ ${UV}`, r: "$n=c/v$" }];
      } else if (forme === "fibre") {
        const n0 = h.pick([1.45, 1.48, 1.50, 1.55]), ell = h.pick([100, 200, 500]);
        const tau = Number(((ell * n0) / CL * 1e6).toPrecision(3)) * 1e-6;   // s, imprimée
        const lam0 = h.pick([600, 800, 1300]) * 1e-9;
        const v = ell / tau, n = CL / v, lam = lam0 / n;
        enonce = `<p>Une impulsion lumineuse traverse une fibre optique de longueur $\\ell=${nb(ell, 0)}\\ ${m("m")}$ en une durée $\\tau=${nb(tau * 1e6, 3)}\\ \\mu${m("s")}$ (on mesure un retard comme à la leçon sur les ondes progressives). La lumière a pour longueur d’onde dans le vide $\\lambda_0=${nb(lam0 * 1e9, 0)}\\ ${m("nm")}$ ; $c=3{,}00\\times10^{8}\\ ${UV}$.</p>`;
        qs = [
          nombre("Calculer la célérité $v$ de la lumière dans la fibre, en $\\mathrm{m\\cdot s^{-1}}$.", v, TOL, "m·s⁻¹", "$v=\\dfrac{\\ell}{\\tau}$, avec $\\tau$ en secondes.",
            pieges(v, TOL, [{ v: tau / ell, fb: "Tu as divisé la durée par la longueur. Une célérité est une distance divisée par une durée.", erreur: "durée divisée par la longueur" }, { v: ell / (tau * 1e6), fb: "Tu as gardé $\\tau$ en microsecondes : convertis-la en secondes.", erreur: "durée non convertie" }]), "v = ℓ/τ"),
          nombre("Calculer l’indice $n$ de la fibre.", n, TOL, "", "$n=\\dfrac{c}{v}$, sans unité.",
            pieges(n, TOL, [{ v: v / CL, fb: "Tu as divisé $v$ par $c$. Comme $v<c$, l’indice $c/v$ est plus grand que 1.", erreur: "v/c au lieu de c/v" }, { v: CL * v, fb: "Tu as multiplié $c$ par $v$. L’indice est le rapport $c/v$.", erreur: "produit au lieu du quotient" }]), "n = c/v"),
          nombre("Calculer la longueur d’onde $\\lambda$ de la lumière dans la fibre, en nanomètres.", lam * 1e9, TOL, "nm", "La fréquence ne change pas : $\\lambda=\\lambda_0/n$.",
            pieges(lam * 1e9, TOL, [{ v: lam0 * 1e9 * n, fb: "Tu as multiplié par $n$. La célérité diminue, la fréquence reste : $\\lambda$ diminue.", erreur: "n·λ₀ au lieu de λ₀/n" }, { v: lam0 * 1e9, fb: "Tu as gardé la longueur d’onde du vide ; dans la fibre, $\\lambda$ est plus petite.", erreur: "λ inchangée d’un milieu à l’autre" }]), "λ = λ₀/n"),
        ];
        corr = [{ tex: `v=\\dfrac{\\ell}{\\tau}=\\dfrac{${nb(ell, 0)}}{${S3(tau)}}=${S3(v)}\\ ${UV}`, r: "$\\tau$ en secondes" }, { tex: `n=\\dfrac{c}{v}=\\dfrac{3{,}00\\times10^{8}}{${S3(v)}}=${fl(n, 2)}`, r: "$n=c/v$" }, { tex: `\\lambda=\\dfrac{\\lambda_0}{n}=\\dfrac{${nb(lam0 * 1e9, 0)}}{${fl(n, 2)}}=${nb(lam * 1e9, 0)}\\ ${m("nm")}`, r: "la fréquence ne change pas" }];
      } else {
        const A = 1.484, Bc = 1.0e-14, ell = h.pick([100, 200, 400]), lam1 = 600e-9, lam2 = h.pick([400, 450, 500]) * 1e-9;
        const n2 = A + Bc / (lam2 * lam2), v2 = CL / n2, tau2 = (ell * n2) / CL;
        enonce = `<p>Dans une fibre optique de longueur $\\ell=${nb(ell, 0)}\\ ${m("m")}$, l’indice dépend de la longueur d’onde dans le vide : $n=${nb(A, 3)}+\\dfrac{${S2(Bc)}}{\\lambda_0^{2}}$, avec $\\lambda_0$ en mètres. On envoie une radiation de longueur d’onde dans le vide $\\lambda'_0=${nb(lam2 * 1e9, 0)}\\ ${m("nm")}$ ; $c=3{,}00\\times10^{8}\\ ${UV}$.</p>`;
        qs = [
          nombre("Calculer l’indice $n$ de la fibre pour cette radiation.", n2, TOLN, "", "Remplace $\\lambda_0$ par $\\lambda'_0$ en mètres dans la relation donnée.",
            pieges(n2, TOLN, [{ v: A, fb: "Tu as gardé le premier terme seul, ou laissé $\\lambda'_0$ en nanomètres, ce qui rend le second terme négligeable. Il dépend de $\\lambda'_0$ en mètres : il compte.", erreur: "terme dispersif négligé" }]), "n(λ'₀)"),
          nombre("Calculer la célérité $v$ de cette radiation dans la fibre, en $\\mathrm{m\\cdot s^{-1}}$.", v2, TOL, "m·s⁻¹", "$n=\\dfrac{c}{v}$ : isole $v$.",
            pieges(v2, TOL, [{ v: CL * n2, fb: "Tu as multiplié $c$ par $n$. Dans la fibre, la lumière va moins vite que dans le vide.", erreur: "n·c au lieu de c/n" }, { v: n2 / CL, fb: "Tu as inversé le rapport : $v=c/n$.", erreur: "n/c au lieu de c/n" }]), "v = c/n"),
          nombre("Calculer la durée $\\tau'$ que met cette radiation à traverser la fibre, en microsecondes.", tau2 * 1e6, TOL, "µs", "$\\tau'=\\dfrac{\\ell}{v}$.",
            pieges(tau2 * 1e6, TOL, [{ v: (v2 / ell) * 1e6, fb: "Tu as divisé $v$ par $\\ell$. Une durée est la distance divisée par la célérité.", erreur: "célérité divisée par la longueur" }, { v: tau2 * 1e3, fb: "Tu as donné la durée en millisecondes : la question demande des microsecondes.", erreur: "durée non convertie" }]), "τ' = ℓ/v"),
        ];
        corr = [{ tex: `n=${nb(A, 3)}+\\dfrac{${S2(Bc)}}{(${S3(lam2)})^{2}}=${fl(n2, 3)}`, r: "$\\lambda'_0$ en mètres" }, { tex: `v=\\dfrac{c}{n}=\\dfrac{3{,}00\\times10^{8}}{${fl(n2, 3)}}=${S3(v2)}\\ ${UV}`, r: "$n=c/v$" }, { tex: `\\tau'=\\dfrac{\\ell}{v}=\\dfrac{${nb(ell, 0)}}{${S3(v2)}}=${nb(tau2 * 1e6, 3)}\\ \\mu${m("s")}`, r: "une durée est une distance divisée par une célérité" }];
      }
      return { enonce, questions: qs, correction: corr };
    },
  },
];

/** L = 2λD/a, en cm (l'énoncé imprime cette valeur arrondie ; la réponse se calcule depuis la valeur imprimée) */
function largeurCm(lam, a, D) { return ((2 * lam * D) / a) * 100; }
