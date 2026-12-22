// @ts-nocheck
/**
 * Les 7 gabarits d'exercices de la leçon « Les lois de Newton » (V3, plan : docs/refonte/specs/lois-de-newton.md §8).
 * Chaque réponse est calculée par le code ; les pièges sont comparés en valeur (un piège à moins de deux tolérances de la
 * réponse, ou d'un autre piège, est rejeté). g = 10 m·s⁻². Tolérance : 2 % pour un calcul depuis des valeurs imprimées,
 * 12 % pour ce qui se lit sur une figure (la figure porte un quadrillage, les points utiles tombent sur des nœuds) ; une
 * force déduite d'une différence reçoit une tolérance propagée. Aucune question ne redonne une valeur qu'une question
 * précédente fait trouver : « Calculer », jamais « Montrer que ».
 *
 * Niveaux du cadre : R ressources, E démarche expérimentale, P problème (le poids de tirage par filière est dans le plan §8 ;
 * le gabarit gen(h) ne connaît pas la filière : il est le même pour les trois).
 */
import { frTex, sciTex } from "./nombre.js";

const G = 10;
const rad = (d) => (d * Math.PI) / 180;
const sinD = (d) => Math.sin(rad(d));
const cosD = (d) => Math.cos(rad(d));

/** identifiants du référentiel : 1.4.1.x identiques ; chapitre « Applications » : SVT 1.4.2.6 / 1.4.2.3 / 1.4.2.4 */
const C1 = (...r) => r.flatMap((x) => [`pc-pc 1.4.1.${x}`, `pc-sm 1.4.1.${x}`, `pc-svt 1.4.1.${x}`]);
const PLAN_ID = ["pc-pc 1.4.2.10", "pc-sm 1.4.2.10", "pc-svt 1.4.2.6"];
const MRUV_ID = ["pc-pc 1.4.2.7", "pc-sm 1.4.2.7", "pc-svt 1.4.2.3"];
const VT_ID = ["pc-pc 1.4.2.8", "pc-sm 1.4.2.8", "pc-svt 1.4.2.4"];

const TOL = { rel: 0.02 }, LU = { rel: 0.12 };

function pieges(rep, tol, liste) {
  const seuil = tol.abs !== undefined ? tol.abs : Math.abs(rep) * tol.rel;
  const garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v)) continue;
    if (Math.abs(p.v - rep) <= Math.max(2 * seuil, Math.abs(rep) * 0.02, 1e-9)) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= Math.max(seuil, Math.abs(q.v) * 0.02, 1e-9))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) {
  let t = f();
  for (let i = 0; i < 300 && !ok(t); i++) t = f();
  return t;
}
const m = (s) => `\\mathrm{${s}}`;
const fl = (x, d = 1) => frTex(x, d);
/** un nombre à d décimales, sans zéros inutiles : 2,5 ; 12 ; 0,25 */
const nb = (x, d = 3) => frTex(Number(x.toFixed(d)), Math.min(d, (String(Number(x.toFixed(d))).split(".")[1] || "").length));
const UA = m("m\\cdot s^{-2}"), UV = m("m\\cdot s^{-1}");

/** QCM : une bonne option, des leurres {t, fb, erreur} ; les options sont mélangées par le tirage */
const qcm = (h, q, ok, faux, sujet) => ({
  type: "qcm", q, sujet, options: h.melange([{ t: ok, ok: true }, ...faux.map((f) => ({ t: f.t, fb: f.fb, erreur: f.erreur }))]),
});
const nombre = (q, reponse, tol, unite, indice, pg, sujet) => ({ type: "nombre", q, reponse, tol, unite, indice, pieges: pg, sujet });

/** Figure : une droite sur un quadrillage, deux nœuds marqués ; la figure ne porte aucune valeur lue */
function svgDroite({ xmax, xs, ymax, ys, xl, yl, pts, ligne, aria, sx = 1, sy = 1 }) {
  const X0 = 64, X1 = 440, Y0 = 226, Y1 = 22;
  const X = (t) => X0 + (t / xmax) * (X1 - X0), Y = (y) => Y0 - (y / ymax) * (Y0 - Y1);
  const ln = (x1, y1, x2, y2, o, w) => `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--color-text-secondary)" stroke-opacity="${o}" stroke-width="${w}"/>`;
  let grid = "", ticks = "";
  const nx = Math.round(xmax / xs), ny = Math.round(ymax / ys);
  for (let i = 1; i <= nx; i++) grid += ln(X(i * xs), Y1, X(i * xs), Y0, 0.22, 1);
  for (let j = 1; j <= ny; j++) grid += ln(X0, Y(j * ys), X1, Y(j * ys), 0.22, 1);
  const f = (v, d) => Number(v.toFixed(d)).toString().replace(".", ",");
  for (let i = 0; i <= nx; i += sx) ticks += `${ln(X(i * xs), Y0, X(i * xs), Y0 + 5, 1, 1)}<text x="${X(i * xs).toFixed(1)}" y="${Y0 + 21}" text-anchor="middle" font-size="17" fill="var(--color-text-secondary)">${f(i * xs, 2)}</text>`;
  for (let j = 0; j <= ny; j += sy) ticks += `${ln(X0 - 5, Y(j * ys), X0, Y(j * ys), 1, 1)}<text x="${X0 - 9}" y="${(Y(j * ys) + 6).toFixed(1)}" text-anchor="end" font-size="17" fill="var(--color-text-secondary)">${f(j * ys, 2)}</text>`;
  let [[a0, b0], [a1, b1]] = ligne;
  if (b1 > ymax) { a1 = a0 + ((a1 - a0) * (ymax - b0)) / (b1 - b0); b1 = ymax; }
  const lab = (o) => `<tspan font-style="italic">${o.l.replace(/_(\w)/, '</tspan><tspan font-style="italic" font-size="13" dy="4">$1</tspan><tspan dy="-4">')}</tspan> (${o.u})`;
  return `<svg viewBox="0 0 470 278" width="100%" role="img" aria-label="${aria}" style="max-width:470px;display:block;margin:8px 0">
    ${grid}
    <line x1="${X0}" y1="${Y0}" x2="${X1 + 10}" y2="${Y0}" stroke="var(--color-text-secondary)" stroke-width="1.5"/>
    <line x1="${X0}" y1="${Y0}" x2="${X0}" y2="${Y1 - 10}" stroke="var(--color-text-secondary)" stroke-width="1.5"/>
    ${ticks}
    <text x="${X1 + 8}" y="${Y0 + 45}" text-anchor="end" font-size="18" fill="var(--color-text-primary)">${lab(xl)}</text>
    <text x="${X0 + 8}" y="${Y1 - 6}" text-anchor="start" font-size="18" fill="var(--color-text-primary)">${lab(yl)}</text>
    <line x1="${X(a0).toFixed(1)}" y1="${Y(b0).toFixed(1)}" x2="${X(a1).toFixed(1)}" y2="${Y(b1).toFixed(1)}" stroke="var(--color-text-primary)" stroke-width="2.2"/>
    ${pts.map(([a, b]) => `<circle cx="${X(a).toFixed(1)}" cy="${Y(b).toFixed(1)}" r="4.5" fill="var(--color-signal)"/>`).join("")}
  </svg>`;
}

export const EXERCICES = [
  /* 1 : v⃗ et a⃗ sur une chronophotographie, ou à partir de x(t) */
  {
    id: "newton-cinematique",
    titre: "Vitesse et accélération : de la chronophotographie à x(t)",
    niveau: 1,
    capacites: [...C1(1, 2, 3, 4), ...MRUV_ID],
    erreurs: ["Mᵢ₋₁Mᵢ₊₁/τ au lieu de /2τ", "cm non convertis", "Δv sans ÷Δt", "coefficient de t² pris pour a", "v₀ oublié", "v₀ pris pour a", "nature lue sur le signe de a seul", "a⃗ ≠ 0 ignoré", "produit a·v mal lu", "v⃗ vers le centre de la courbure", "v⃗ perpendiculaire à la trajectoire"],
    gen(h) {
      if (h.int(0, 1) === 0) {
        /* (a) chronophotographie rectiligne à cotes imprimées : le palet reste en mouvement jusqu'en M6 */
        const t = tire(() => {
          const tau = h.pick([20, 40, 60, 80]) / 1000, v0 = h.pick([2, 3, 4, 5, 6, 7, 8, 9, 10]) / 10, a = h.pick([0.5, 1, 1.5, 2, 2.5, 3]) * h.pick([-1, 1]);
          const x = (k) => v0 * k * tau + 0.5 * a * (k * tau) ** 2;
          const d1 = 100 * (x(4) - x(2)), d2 = 100 * (x(6) - x(4));
          return { tau, v0, a, d1: Number(d1.toFixed(2)), d2: Number(d2.toFixed(2)), v6: v0 + a * 6 * tau };
        }, (s) => s.d1 > 0.05 && s.d2 > 0.05 && s.v6 > 0.05);
        const { tau, d1, d2 } = t, taums = Math.round(tau * 1000);
        const v3 = d1 / 100 / (2 * tau), v5 = d2 / 100 / (2 * tau), a = (v5 - v3) / (2 * tau);
        const q1 = nombre(`Calculer la valeur $v_3$ de la vitesse en $M_3$.`, v3, TOL, "m·s⁻¹", "$v_3=\\dfrac{M_2M_4}{2\\tau}$, avec $M_2M_4$ en mètres.",
          pieges(v3, TOL, [
            { v: d1 / 100 / tau, fb: "Tu as divisé par $\\tau$ : de $M_2$ à $M_4$, il s’écoule deux intervalles.", erreur: "Mᵢ₋₁Mᵢ₊₁/τ au lieu de /2τ" },
            { v: d1 / (2 * tau), fb: "Tu as gardé la distance en centimètres : convertis-la en mètres avant de diviser.", erreur: "cm non convertis" },
          ]), "v⃗ = Mᵢ₋₁Mᵢ₊₁/2τ");
        const q2 = nombre("Calculer la coordonnée $a_x$ de l’accélération moyenne entre $M_3$ et $M_5$.", a, TOL, "m·s⁻²", "$a_x=\\dfrac{v_5-v_3}{t_5-t_3}$ : $v_5$ se calcule avec $M_4M_6$, comme $v_3$ avec $M_2M_4$. Combien de temps entre $M_3$ et $M_5$ ?",
          pieges(a, TOL, [
            { v: v5 - v3, fb: "Tu as donné la variation de vitesse : divise-la par la durée qui sépare $M_3$ de $M_5$.", erreur: "Δv sans ÷Δt" },
            { v: (v5 - v3) / tau, fb: "Tu as divisé par $\\tau$ : entre $M_3$ et $M_5$, il s’écoule deux intervalles.", erreur: "Mᵢ₋₁Mᵢ₊₁/τ au lieu de /2τ" },
          ]), "a⃗ ≈ Δv⃗/Δt");
        const q3 = qcm(h, "Sur une autre chronophotographie, la trajectoire est courbe. Le vecteur vitesse $\\vec v_3$ est…", "tangent à la trajectoire en $M_3$",
          [{ t: "dirigé vers le centre de la courbure", fb: "Le vecteur vitesse est tangent à la trajectoire. Vers le centre de la courbure pointe la composante normale de l’accélération.", erreur: "v⃗ vers le centre de la courbure" },
            { t: "perpendiculaire à la trajectoire en $M_3$", fb: "Le vecteur vitesse est tangent à la trajectoire, pas perpendiculaire.", erreur: "v⃗ perpendiculaire à la trajectoire" }], "la direction de v⃗");
        return {
          enonce: `<p>Un palet glisse en ligne droite sur une table à coussin d’air ; il est soumis à une force constante, parallèle au mouvement. On marque sa position toutes les $\\tau=${taums}\\ \\mathrm{ms}$. On mesure $M_2M_4=${fl(d1, 2)}\\ \\mathrm{cm}$ et $M_4M_6=${fl(d2, 2)}\\ \\mathrm{cm}$. On oriente l’axe $Ox$ dans le sens du mouvement.</p>`,
          questions: [q1, q2, q3],
          correction: [
            { tex: `v_3=\\dfrac{M_2M_4}{2\\tau}=\\dfrac{${fl(d1 / 100, 4)}}{${fl(2 * tau, 3)}}=${nb(v3, 3)}\\ ${UV}`, r: "la vitesse en $M_3$ s’obtient avec les deux points qui l’encadrent, en mètres" },
            { tex: `v_5=\\dfrac{M_4M_6}{2\\tau}=\\dfrac{${fl(d2 / 100, 4)}}{${fl(2 * tau, 3)}}=${nb(v5, 3)}\\ ${UV}`, r: "même calcul avec $M_4M_6$ : les deux points qui encadrent $M_5$" },
            { tex: `a_x=\\dfrac{v_5-v_3}{2\\tau}=\\dfrac{${nb(v5 - v3, 3)}}{${fl(2 * tau, 3)}}=${nb(a, 2)}\\ ${UA}`, r: "deux intervalles séparent $M_3$ de $M_5$" },
          ],
        };
      }
      /* (b) x(t) = ½·a·t² + v₀·t + x₀ */
      const t = tire(() => {
        const a = h.pick([-4, -3, -2, -1, 1, 2, 3, 4]), v0 = h.int(-6, 6), x0 = h.int(0, 3), t0 = h.int(1, 3);
        return { a, v0, x0, t0, v: a * t0 + v0 };
      }, (s) => s.v !== 0 && Math.abs(s.a / 2) !== Math.abs(s.v0) && Math.abs(s.v0) !== Math.abs(s.a));
      const { a, v0, x0, t0, v } = t;
      /* un coefficient 1 ou −1 s'écrit sans le chiffre, un terme nul disparaît */
      const coef = (c) => (c === 1 ? "" : c === -1 ? "-" : String(c).replace(".", ","));
      const cs = a % 2 === 0 ? a / 2 : null;
      const terme2 = `${cs === null ? frTex(a / 2, 1) : coef(cs)}t^2`;
      const terme1 = v0 === 0 ? "" : `${v0 > 0 ? "+" : "-"}${coef(Math.abs(v0))}t`;
      const xe = `${terme2}${terme1}${x0 ? `+${x0}` : ""}`;
      const ve = `${coef(a)}t${v0 === 0 ? "" : `${v0 > 0 ? "+" : "-"}${Math.abs(v0)}`}`;
      const accel = a * v > 0;
      const q1 = nombre(`Quelle est la coordonnée $v_x$ de la vitesse à l’instant $t=${t0}\\ \\mathrm{s}$ ?`, v, { abs: 0.05 }, "m·s⁻¹", "$v_x=\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}$.",
        pieges(v, { rel: 0.02 }, [
          { v: a * t0, fb: "Tu as oublié $v_0$ : $v_x=\\dfrac{\\mathrm{d}x}{\\mathrm{d}t}=a\\,t+v_0$.", erreur: "v₀ oublié" },
          { v: a / 2 * t0 + v0, fb: "Tu as mal dérivé $\\tfrac12 a\\,t^2$ : sa dérivée est $a\\,t$.", erreur: "coefficient de t² pris pour a" },
        ]), "v_x = dx/dt");
      const q2 = nombre("Quelle est la coordonnée $a_x$ de l’accélération ?", a, { abs: 0.05 }, "m·s⁻²", "$a_x=\\dfrac{\\mathrm{d}v_x}{\\mathrm{d}t}=\\dfrac{\\mathrm{d}^2x}{\\mathrm{d}t^2}$.",
        pieges(a, { rel: 0.02 }, [
          { v: a / 2, fb: "Tu as pris le coefficient de $t^2$. Dérive deux fois : $\\tfrac12 a\\,t^2$ donne $a$.", erreur: "coefficient de t² pris pour a" },
          { v: v0, fb: "Tu as pris la vitesse initiale, coefficient de $t$ : elle disparaît à la seconde dérivée.", erreur: "v₀ pris pour a" },
        ]), "a_x = d²x/dt²");
      /* la lecture « signe de a seul » donne « accéléré » si a > 0, « retardé » sinon : on n'étiquette ainsi que le leurre qu'elle produit */
      const nature = accel ? "accéléré" : "retardé", oppose = accel ? "retardé" : "accéléré";
      const parSigneA = a > 0 ? "accéléré" : "retardé";
      const q3 = qcm(h, `À $t=${t0}\\ \\mathrm{s}$, le mouvement est…`, nature,
        [{ t: oppose, fb: `Le signe de $a_x$ seul ne suffit pas : on regarde le signe de $a_x\\,v_x=${nb(a * v, 0)}$, ${accel ? "positif : accéléré" : "négatif : retardé"}.`, erreur: oppose === parSigneA ? "nature lue sur le signe de a seul" : "produit a·v mal lu" },
          { t: "uniforme", fb: "Un mouvement uniforme a une vitesse constante : ici $a_x\\neq0$.", erreur: "a⃗ ≠ 0 ignoré" }], "le signe de a⃗·v⃗");
      return {
        enonce: `<p>Un mobile se déplace sur un axe $Ox$. Sa position est $x(t)=${xe}$, avec $x$ en mètres et $t$ en secondes.</p>`,
        questions: [q1, q2, q3],
        correction: [
          { tex: `v_x(t)=${ve}`, r: "la vitesse est la dérivée de la position" },
          { tex: `a_x=${nb(a, 0)}\\ ${UA}`, r: "l’accélération est la dérivée de la vitesse" },
          { tex: `a_x\\,v_x=${nb(a, 0)}\\times(${nb(v, 0)})=${nb(a * v, 0)}`, r: accel ? "produit positif : le mouvement est accéléré" : "produit négatif : le mouvement est retardé" },
        ],
      };
    },
  },

  /* 2 : le virage, la base de Freinet */
  {
    id: "newton-freinet",
    titre: "Le virage : accélération normale et tangentielle",
    niveau: 2,
    capacites: [...C1(3, 4, 10)],
    erreurs: ["v/ρ au lieu de v²/ρ", "v²·ρ au lieu de v²/ρ", "a_T + a_N au lieu de √(a_T² + a_N²)", "a⃗ vers l’extérieur", "a⃗ nulle à vitesse constante", "dimension de a_N confondue"],
    gen(h) {
      /* un véhicule : a_N de 2 à 10 m·s⁻², comparable à |a_T| (oublier a_T doit se voir) */
      const t = tire(() => ({ v: h.int(5, 20), rho: h.pick([10, 15, 20, 25, 30, 40, 50, 60, 80, 100]), aT: h.pick([-4, -2, 2, 4]) }), (s) => {
        const aN0 = s.v ** 2 / s.rho, an0 = Math.hypot(s.aT, aN0);
        return aN0 >= 2 && aN0 <= 10 && aN0 / Math.abs(s.aT) >= 1 && aN0 / Math.abs(s.aT) <= 3 && an0 - aN0 > 0.05 * an0;
      });
      const { v, rho, aT } = t;
      const aN = v * v / rho, an = Math.hypot(aT, aN);
      const q1 = nombre("Calculer $a_N$, la coordonnée normale de l’accélération.", aN, TOL, "m·s⁻²", "$a_N=\\dfrac{v^2}{\\rho}$.",
        pieges(aN, TOL, [
          { v: v / rho, fb: "Tu as pris $v/\\rho$ : $a_N$ dépend du carré de la vitesse.", erreur: "v/ρ au lieu de v²/ρ" },
          { v: v * v * rho, fb: "Tu as multiplié par $\\rho$ : $a_N=\\dfrac{v^2}{\\rho}$, on divise.", erreur: "v²·ρ au lieu de v²/ρ" },
        ]), "a_N = v²/ρ");
      const q2 = nombre(`La valeur de la vitesse varie : $a_T=${aT < 0 ? "-" : "+"}${Math.abs(aT)}\\ ${UA}$. Calculer la valeur de l’accélération $\\|\\vec a\\|$.`, an, TOL, "m·s⁻²", "$a_T$ et $a_N$ sont les coordonnées de $\\vec a$ dans une base orthonormée.",
        pieges(an, TOL, [
          { v: Math.abs(aT) + aN, fb: "Tu as additionné les deux coordonnées. Elles sont perpendiculaires : $\\|\\vec a\\|=\\sqrt{a_T^2+a_N^2}$.", erreur: "a_T + a_N au lieu de √(a_T² + a_N²)" },
          { v: aN, fb: "Tu as oublié $a_T$ : la vitesse varie, $a_T\\neq0$.", erreur: "a_T + a_N au lieu de √(a_T² + a_N²)" },
        ]), "‖a⃗‖ = √(a_T² + a_N²)");
      const q3 = qcm(h, "Dans un virage pris à vitesse constante, $\\vec a$ est…", "dirigée vers le centre de la courbure",
        [{ t: "nulle", fb: "La direction de $\\vec v$ change : $\\vec a=\\dfrac{\\mathrm{d}\\vec v}{\\mathrm{d}t}$ n’est pas nulle.", erreur: "a⃗ nulle à vitesse constante" },
          { t: "dirigée vers l’extérieur du virage", fb: "$\\vec v$ tourne vers l’intérieur : $\\vec a$ pointe vers le centre de la courbure.", erreur: "a⃗ vers l’extérieur" }], "a⃗ vers le centre");
      const q4 = qcm(h, "Quelle est la dimension de $\\dfrac{v^2}{\\rho}$ ?", "$\\mathrm{L\\cdot T^{-2}}$",
        [{ t: "$\\mathrm{L^2\\cdot T^{-2}}$", fb: "Tu as oublié de diviser par la longueur $\\rho$ : $\\dfrac{(\\mathrm{L\\cdot T^{-1}})^2}{\\mathrm{L}}=\\mathrm{L\\cdot T^{-2}}$.", erreur: "dimension de a_N confondue" },
          { t: "$\\mathrm{T^{-2}}$", fb: "Il reste une longueur : $\\dfrac{(\\mathrm{L\\cdot T^{-1}})^2}{\\mathrm{L}}=\\mathrm{L\\cdot T^{-2}}$.", erreur: "dimension de a_N confondue" }], "les équations aux dimensions");
      return {
        enonce: `<p>Un véhicule parcourt un arc de cercle de rayon $\\rho=${rho}\\ \\mathrm{m}$ à la vitesse $v=${v}\\ ${UV}$.</p>`,
        questions: [q1, q2, q3, q4],
        correction: [
          { tex: `a_N=\\dfrac{v^2}{\\rho}=\\dfrac{${v}^2}{${rho}}=${nb(aN, 2)}\\ ${UA}`, r: "la coordonnée normale pointe vers le centre de la courbure" },
          { tex: `\\|\\vec a\\|=\\sqrt{a_T^2+a_N^2}=\\sqrt{${Math.abs(aT)}^2+${nb(aN, 2)}^2}=${nb(an, 2)}\\ ${UA}`, r: "$a_T$ et $a_N$ sont perpendiculaires : Pythagore" },
          { tex: `\\left[\\dfrac{v^2}{\\rho}\\right]=\\dfrac{(\\mathrm{L\\cdot T^{-1}})^2}{\\mathrm{L}}=\\mathrm{L\\cdot T^{-2}}`, r: "c’est bien la dimension d’une accélération" },
        ],
      };
    },
  },

  /* 3 : les trois lois, en questions courtes */
  {
    id: "newton-lois",
    titre: "Les trois lois en questions courtes",
    niveau: 1,
    capacites: [...C1(5, 6, 7, 9, 10)],
    erreurs: ["le mouvement a besoin d’une force", "l’élan s’épuise", "sans frottement, il accélère", "mouvement absolu", "référentiel accéléré pris pour galiléen", "paire confondue avec un équilibre", "forces réciproques inégales", "forces réciproques de même sens", "réciproque cherchée dans une autre interaction", "a = F·m", "dimension confondue"],
    gen(h) {
      const Q = [];
      /* chaque entrée donne sa question et la ligne de correction qui lui répond (avec les nombres du tirage) */
      Q.push(() => ({
        q: qcm(h, "Un palet glisse sur une table à coussin d’air, sans frottement. Que devient sa vitesse après qu’on l’a lâché ?", "Elle reste constante",
          [{ t: "Elle diminue peu à peu", fb: "Rien ne consomme l’élan : sans force horizontale, la vitesse se conserve.", erreur: "l’élan s’épuise" },
            { t: "Elle augmente", fb: "Sans frottement ne veut pas dire avec une force motrice : sans force horizontale, la vitesse ne change pas.", erreur: "sans frottement, il accélère" }], "le principe d’inertie"),
        c: { t: "Palet : sans force horizontale (le poids et l’action de la table se compensent), sa vitesse reste constante ; c’est le principe d’inertie." },
      }));
      Q.push(() => {
        const cas = h.pick([
          { ok: "Une cabine d’ascenseur qui monte en ligne droite à vitesse constante", f1: "Un bus qui prend un virage à vitesse constante", f2: "Un manège qui tourne à vitesse constante" },
          { ok: "Un train qui roule en ligne droite à vitesse constante", f1: "Un train qui prend un virage à vitesse constante", f2: "Un manège qui tourne à vitesse constante" },
        ]);
        const fb = "La direction de la vitesse y change : ce référentiel accélère par rapport au sol, le principe d’inertie n’y est pas vérifié, il n’est pas galiléen.";
        return {
          q: qcm(h, "Dans lequel de ces référentiels le principe d’inertie est-il vérifié, en bonne approximation ?", cas.ok,
            [{ t: cas.f1, fb, erreur: "référentiel accéléré pris pour galiléen" }, { t: cas.f2, fb, erreur: "référentiel accéléré pris pour galiléen" }], "le référentiel galiléen"),
          c: { t: `Référentiel : « ${cas.ok.toLowerCase()} » se déplace en ligne droite à vitesse constante par rapport au sol ; il est galiléen. Un référentiel qui tourne ou qui accélère ne l’est pas.` },
        };
      });
      Q.push(() => ({
        q: qcm(h, "Un passager est assis dans un train qui roule à vitesse constante. Par rapport au sol, il…", "se déplace avec le train, car il y est assis",
          [{ t: "est immobile, car il ne bouge pas dans le train", fb: "Le mouvement dépend du référentiel : immobile dans le train, il se déplace par rapport au sol.", erreur: "mouvement absolu" },
            { t: "a une vitesse nulle, car aucune force n’agit sur lui", fb: "Une absence de force ne rend pas immobile : elle conserve la vitesse. Il garde celle du train.", erreur: "le mouvement a besoin d’une force" }], "le choix du référentiel"),
        c: { t: "Passager : immobile par rapport au train, il se déplace à la vitesse du train par rapport au sol. Le mouvement dépend du référentiel." },
      }));
      Q.push(() => {
        const F = h.int(2, 9);
        return {
          q: qcm(h, `Un aimant A attire un aimant B avec une force de ${F} N. La force exercée par B sur A est…`, `de ${F} N, de sens opposé`,
            [{ t: `plus petite que ${F} N`, fb: "Les deux forces ont la même intensité, quels que soient les deux corps : c’est la troisième loi.", erreur: "forces réciproques inégales" },
              { t: `de ${F} N, de même sens`, fb: "Les deux forces d’une paire réciproque ont des sens opposés : elles agissent sur deux corps différents, l’un vers l’autre.", erreur: "forces réciproques de même sens" }], "la troisième loi"),
          c: { t: `Aimants : la force de B sur A a la même intensité que celle de A sur B, ${F} N, et un sens opposé (troisième loi).` },
        };
      });
      Q.push(() => ({
        q: qcm(h, "Un livre est posé sur une table. La force réciproque de l’action de la table sur le livre est…", "l’action du livre sur la table",
          [{ t: "le poids du livre", fb: "Le poids et l’action de la table agissent sur le même corps : une réciproque agit sur l’autre corps.", erreur: "paire confondue avec un équilibre" },
            { t: "l’action du livre sur la Terre", fb: "Cette force est la réciproque du poids, pas de l’action de la table.", erreur: "réciproque cherchée dans une autre interaction" }], "les actions réciproques"),
        c: { t: "Livre : les deux forces d’une paire réciproque agissent sur deux corps différents ; la réciproque de l’action de la table sur le livre est l’action du livre sur la table." },
      }));
      Q.push(() => {
        const t = tire(() => ({ F: h.int(4, 24), mm: h.pick([0.5, 1, 2, 4, 5]) }), (s) => Number.isInteger(s.F / s.mm * 10));
        const a = t.F / t.mm;
        return {
          q: nombre(`Une force résultante $F=${t.F}\\ \\mathrm{N}$ agit sur un solide de masse $m=${fl(t.mm, 1)}\\ \\mathrm{kg}$. Calculer l’accélération.`, a, TOL, "m·s⁻²", "$\\Sigma\\vec F=m\\,\\vec a$ : divise par la masse.",
            pieges(a, TOL, [{ v: t.F * t.mm, fb: "Tu as multiplié par la masse : $a=\\dfrac{F}{m}$.", erreur: "a = F·m" }, { v: t.mm / t.F, fb: "Tu as inversé le rapport : $a=\\dfrac{F}{m}$.", erreur: "a = F·m" }]), "ΣF = m·a"),
          c: { tex: `a=\\dfrac{F}{m}=\\dfrac{${t.F}}{${fl(t.mm, 1)}}=${nb(a, 2)}\\ ${UA}`, r: "deuxième loi : à force donnée, l’accélération est inversement proportionnelle à la masse" },
        };
      });
      Q.push(() => ({
        q: qcm(h, "Quelle expression d’une accélération est homogène ($F$ force, $m$ masse, $\\beta$ angle) ?", "$a=\\dfrac{F}{m}+g\\sin\\beta$",
          [{ t: "$a=F\\,m+g\\sin\\beta\\cdot t$", fb: "$F\\,m$ n’a pas la dimension d’une accélération ($\\dfrac{F}{m}$ l’a), et $g\\sin\\beta\\cdot t$ est une vitesse : on ne l’ajoute pas à une accélération.", erreur: "dimension confondue" },
            { t: "$a=\\dfrac{F}{m}+g\\sin\\beta\\cdot t$", fb: "$g\\sin\\beta\\cdot t$ est une vitesse, on ne l’ajoute pas à une accélération.", erreur: "dimension confondue" }], "les équations aux dimensions"),
        c: { t: "Homogénéité : $\\dfrac{F}{m}$ et $g\\sin\\beta$ ont la dimension d’une accélération, $\\mathrm{L\\cdot T^{-2}}$ ; on peut les additionner." },
      }));
      const choix = h.melange(Q).slice(0, 4).map((f) => f());
      return {
        enonce: "<p>Quelques questions sur les lois de Newton.</p>",
        questions: choix.map((x) => x.q),
        correction: choix.map((x) => x.c),
      };
    },
  },

  /* 4 : plan horizontal, force coupée, distance sans durée */
  {
    id: "newton-horizontal",
    titre: "Un solide sur un plan horizontal",
    niveau: 2,
    capacites: [...C1(8), ...PLAN_ID, ...MRUV_ID],
    erreurs: ["(F + f)/m : frottement ajouté", "frottement oublié", "division par m·g", "R = R_N", "R = R_N + f", "R_N = F (force horizontale projetée sur Oy)", "a = 0 après la coupure", "v_C − v_B au lieu des carrés"],
    gen(h) {
      if (h.int(1, 4) === 1) {
        /* forme 2011 N 2-2 : f sans la durée */
        const t = tire(() => ({ mm: h.pick([0.5, 1, 2, 4]), L: h.pick([1, 2, 3, 5]), vB: h.pick([3, 4, 5, 6]), vC: h.pick([1, 2]) }), (s) => s.vC < s.vB && s.mm * (s.vB * s.vB - s.vC * s.vC) / (2 * s.L) <= 0.6 * s.mm * G);
        const { mm, L, vB, vC } = t;
        const f = mm * (vB * vB - vC * vC) / (2 * L);
        return {
          enonce: `<p>Un solide de masse $m=${fl(mm, 1)}\\ \\mathrm{kg}$ glisse sur un plan horizontal de $B$ à $C$, avec une force de frottement d’intensité constante $f$. Il passe en $B$ à $v_B=${vB}\\ ${UV}$ et en $C$ à $v_C=${vC}\\ ${UV}$, avec $BC=${L}\\ \\mathrm{m}$. On ne connaît pas la durée du trajet.</p>`,
          questions: [
            nombre("Calculer l’intensité $f$ de la force de frottement.", f, TOL, "N", "Élimine $t$ entre $v=a\\,t+v_B$ et $x=\\tfrac12 a\\,t^2+v_B\\,t$ : $v_C^2-v_B^2=2\\,a\\,L$.",
              pieges(f, TOL, [
                { v: mm * (vB - vC) / L, fb: "Tu as retranché les vitesses au lieu des carrés : $v_C^2-v_B^2=2\\,a\\,L$.", erreur: "v_C − v_B au lieu des carrés" },
                { v: mm * (vB * vB - vC * vC) / L, fb: "Il manque le facteur 2 : $v_C^2-v_B^2=2\\,a\\,L$.", erreur: "v_C − v_B au lieu des carrés" },
              ]), "v² − v₀² = 2·a·Δx"),
          ],
          correction: [
            { tex: `v_C^2-v_B^2=2\\,a_x\\,L`, r: "on élimine le temps entre $v(t)$ et $x(t)$" },
            { tex: `f=-m\\,a_x=\\dfrac{m\\,(v_B^2-v_C^2)}{2\\,L}=\\dfrac{${fl(mm, 1)}\\times(${vB}^2-${vC}^2)}{2\\times${L}}=${nb(f, 2)}\\ ${m("N")}`, r: "seul le frottement agit sur Ox : $m\\,a_x=-f$" },
          ],
        };
      }
      const t = tire(() => {
        /* le frottement vaut de 0,35 à 0,6 fois le poids : oublier f change R de plus de 5 % */
        const mm = h.pick([0.5, 1, 1.5, 2, 2.5, 3]), f = Math.round(mm * G * h.pick([0.35, 0.4, 0.5, 0.6]) * 2) / 2, a = h.pick([1, 2, 3]);
        return { mm, f, F: mm * a + f, v0: h.pick([2, 3, 4, 5, 6]) };
      }, (s) => s.F > s.f && Math.hypot(s.mm * G, s.f) - s.mm * G > 0.05 * Math.hypot(s.mm * G, s.f));
      const { mm, f, F, v0 } = t;
      const a = (F - f) / mm, RN = mm * G, R = Math.hypot(RN, f), a2 = -f / mm, tarr = v0 / Math.abs(a2), d = v0 * tarr / 2;
      return {
        enonce: `<p>Une caisse de masse $m=${fl(mm, 1)}\\ \\mathrm{kg}$ est tirée sur un plan horizontal par une force horizontale d’intensité $F=${fl(F, 1)}\\ \\mathrm{N}$. Le sol exerce un frottement d’intensité constante $f=${fl(f, 1)}\\ \\mathrm{N}$. On prend $g=10\\ ${UA}$.</p>`,
        questions: [
          nombre("Calculer l’accélération $a_x$ de la caisse.", a, TOL, "m·s⁻²", "Projette $\\Sigma\\vec F=m\\,\\vec a$ sur $Ox$ : $\\vec f$ s’oppose au mouvement.",
            pieges(a, TOL, [
              { v: (F + f) / mm, fb: "Tu as ajouté le frottement. Il s’oppose au mouvement : sa coordonnée sur $Ox$ est $-f$.", erreur: "(F + f)/m : frottement ajouté" },
              { v: (F - f) / (mm * G), fb: "Tu as divisé par $m\\,g$ au lieu de $m$ : $\\Sigma F_x=m\\,a_x$.", erreur: "division par m·g" },
              { v: F / mm, fb: "Tu as oublié le frottement : il agit sur $Ox$, comme $\\vec F$.", erreur: "frottement oublié" },
            ]), "la projection de la deuxième loi sur Ox"),
          nombre("Calculer l’intensité $R_N$ de la composante normale de l’action du plan.", RN, TOL, "N", "Sur $Oy$, la caisse ne bouge pas.",
            pieges(RN, TOL, [{ v: F, fb: "$R_N$ ne dépend pas de la force horizontale $F$ : sur $Oy$, elle compense le poids.", erreur: "R_N = F (force horizontale projetée sur Oy)" }]), "R_N sur un plan horizontal"),
          nombre("Calculer l’intensité $R$ de l’action du plan, somme de $\\vec R_N$ et de $\\vec f$.", R, TOL, "N", "$\\vec R_N$ et $\\vec f$ sont perpendiculaires.",
            pieges(R, TOL, [
              { v: RN, fb: "Tu as oublié le frottement dans l’action du plan : $R=\\sqrt{R_N^2+f^2}$.", erreur: "R = R_N" },
              { v: RN + f, fb: "Tu as additionné les intensités. $\\vec R_N$ et $\\vec f$ sont perpendiculaires : Pythagore.", erreur: "R = R_N + f" },
            ]), "R = √(R_N² + f²)"),
          nombre(`À un instant, la caisse a la vitesse $${v0}\\ ${UV}$ et la force $\\vec F$ disparaît. Calculer la distance parcourue avant l’arrêt.`, d, TOL, "m", "Sans $\\vec F$, $a_x=-\\dfrac{f}{m}$. Trouve la durée d’arrêt, puis la distance.",
            pieges(d, TOL, [
              { v: v0 * tarr, fb: "Tu as pris la vitesse initiale pendant toute la durée : elle diminue régulièrement, la distance est $\\tfrac12 v_0\\,t$.", erreur: "a = 0 après la coupure" },
            ]), "le mouvement après la coupure"),
        ],
        correction: [
          { tex: `a_x=\\dfrac{F-f}{m}=\\dfrac{${fl(F, 1)}-${fl(f, 1)}}{${fl(mm, 1)}}=${nb(a, 2)}\\ ${UA}`, r: "sur $Ox$ : $F-f=m\\,a_x$" },
          { tex: `R_N=m\\,g=${nb(RN, 1)}\\ ${m("N")}\\ ;\\ R=\\sqrt{R_N^2+f^2}=${nb(R, 2)}\\ ${m("N")}`, r: "sur $Oy$, $R_N-m\\,g=0$ ; $\\vec R_N$ et $\\vec f$ sont perpendiculaires" },
          { tex: `a_x=-\\dfrac{f}{m}=${nb(a2, 2)}\\ ${UA}\\ ;\\ t=\\dfrac{v_0}{|a_x|}=${nb(tarr, 2)}\\ ${m("s")}\\ ;\\ d=\\dfrac{v_0\\,t}{2}=${nb(d, 2)}\\ ${m("m")}`, r: "il reste $\\vec P$, $\\vec R_N$ et $\\vec f$ : la vitesse baisse régulièrement" },
        ],
      };
    },
  },

  /* 5 : plan incliné */
  {
    id: "newton-incline",
    titre: "Un solide sur un plan incliné",
    niveau: 2,
    capacites: [...C1(8), ...PLAN_ID, ...MRUV_ID],
    erreurs: ["cos au lieu de sin", "signe de P_x sur un axe montant", "frottement ajouté", "R_N = m·g", "R = R_N + f", "½ oublié", "t² pris pour t"],
    gen(h) {
      const mont = h.int(0, 1) === 1;
      /* pas d'angle sous 17,5° : cos α doit s'écarter de 1 de plus de 4 % (R_N = m·g reste une erreur visible) ;
         le frottement vaut de 0,35 à 0,5 fois R_N : oublier f change R de plus de 5 % */
      const al = h.pick(mont ? [17.5, 20, 25, 30] : [25, 30, 35]);
      const t = tire(() => {
        const mm = h.pick([0.5, 1, 1.5, 2, 3]), a = h.pick([1, 2, 3]);
        const f = Math.round(mm * G * cosD(al) * h.pick([0.35, 0.4, 0.5]) * 2) / 2;
        return { mm, f, a };
      }, (s) => {
        const rn = s.mm * G * cosD(al), r = Math.hypot(rn, s.f);
        return s.f > 0 && r - rn > 0.05 * r && (mont || s.mm * G * sinD(al) - s.f >= s.mm);
      });
      const { mm, f } = t;
      const gs = G * sinD(al);
      const F = mont ? mm * (t.a + gs) + f : 0;
      const a = mont ? t.a : gs - f / mm, RN = mm * G * cosD(al), R = Math.hypot(RN, f);
      const T = h.pick([2, 3, 4]), x = 0.5 * a * T * T;
      const A = `\\alpha`, ex = `a_x`;
      const ligne = mont
        ? qcm(h, "Quelle est la projection de $\\Sigma\\vec F=m\\,\\vec a$ sur l’axe $Ox$ dirigé vers le haut du plan ?", "$F-f-m\\,g\\sin\\alpha=m\\,a_x$",
          [{ t: "$F-f+m\\,g\\sin\\alpha=m\\,a_x$", fb: "$\\vec P$ descend alors que l’axe monte : $P_x=-m\\,g\\sin\\alpha$.", erreur: "signe de P_x sur un axe montant" },
            { t: "$F-f+m\\,g\\cos\\alpha=m\\,a_x$", fb: "$m\\,g\\cos\\alpha$ est la composante perpendiculaire au plan : le long du plan, c’est $m\\,g\\sin\\alpha$. Et $\\vec P$ descend alors que l’axe monte : $P_x$ est négative.", erreur: "cos au lieu de sin" }], "la projection sur Ox")
        : qcm(h, "Quelle est la projection de $\\Sigma\\vec F=m\\,\\vec a$ sur l’axe $Ox$ dirigé vers le bas du plan ?", "$m\\,g\\sin\\alpha-f=m\\,a_x$",
          [{ t: "$m\\,g\\cos\\alpha+f=m\\,a_x$", fb: "$m\\,g\\cos\\alpha$ est la composante perpendiculaire au plan : le long du plan, c’est $m\\,g\\sin\\alpha$. Et le frottement s’oppose au mouvement : sa coordonnée est $-f$.", erreur: "cos au lieu de sin" },
            { t: "$m\\,g\\sin\\alpha+f=m\\,a_x$", fb: "Tu as compté le frottement dans le sens de la descente. Il s’oppose au mouvement : sa coordonnée est $-f$.", erreur: "frottement ajouté" }], "la projection sur Ox");
      const sens = mont ? "monte" : "descend";
      const corpsA = mont ? `F-f-m\\,g\\sin\\alpha` : `m\\,g\\sin\\alpha-f`;
      return {
        enonce: `<p>Un solide de masse $m=${fl(mm, 1)}\\ \\mathrm{kg}$ ${sens} un plan incliné d’un angle $\\alpha=${fl(al, 1)}^\\circ$, avec un frottement d’intensité constante $f=${fl(f, 1)}\\ \\mathrm{N}$${mont ? `, tiré le long du plan par une force $\\vec F$ d’intensité $F=${fl(F, 2)}\\ \\mathrm{N}$` : ""}. Il part du repos. On prend $g=10\\ ${UA}$.</p>`,
        questions: [
          ligne,
          nombre("Calculer l’accélération $a_x$.", a, TOL, "m·s⁻²", "Divise la projection par $m$.",
            pieges(a, TOL, [
              { v: mont ? (F - f) / mm + gs : gs + f / mm, fb: mont ? "Tu as ajouté la composante du poids : sur un axe qui monte, $P_x=-m\\,g\\sin\\alpha$." : "Tu as ajouté le frottement : il s’oppose au mouvement.", erreur: mont ? "signe de P_x sur un axe montant" : "frottement ajouté" },
              { v: mont ? (F - f) / mm - G * cosD(al) : G * cosD(al) - f / mm, fb: "Tu as pris $\\cos\\alpha$ pour la composante le long du plan : c’est $\\sin\\alpha$.", erreur: "cos au lieu de sin" },
            ]), "la projection sur Ox"),
          nombre("Calculer l’intensité $R_N$ de la composante normale de l’action du plan.", RN, TOL, "N", "Sur $Oy$, perpendiculaire au plan, $a_y=0$.",
            pieges(RN, TOL, [{ v: mm * G, fb: "Tu as pris $R_N=m\\,g$. C’est vrai sur un plan horizontal ; ici, $R_N=m\\,g\\cos\\alpha$.", erreur: "R_N = m·g" }]), "R_N = m·g·cos α"),
          nombre("Calculer l’intensité $R$ de l’action du plan, somme de $\\vec R_N$ et de $\\vec f$.", R, TOL, "N", "$\\vec R_N$ et $\\vec f$ sont perpendiculaires.",
            pieges(R, TOL, [{ v: RN + f, fb: "Tu as additionné les intensités. $\\vec R_N$ et $\\vec f$ sont perpendiculaires : Pythagore.", erreur: "R = R_N + f" }]), "R = √(R_N² + f²)"),
          nombre(`Quelle distance parcourt-il en $t=${T}\\ \\mathrm{s}$ ?`, x, TOL, "m", "Parti du repos : $x=\\tfrac12 a\\,t^2$.",
            pieges(x, TOL, [
              { v: a * T * T, fb: "Tu as oublié le ½ : $x=\\tfrac12 a\\,t^2$.", erreur: "½ oublié" },
              { v: 0.5 * a * T, fb: "Tu as pris $t$ au lieu de $t^2$ : la position varie comme $t^2$.", erreur: "t² pris pour t" },
            ]), "x = ½·a·t²"),
        ],
        correction: [
          { tex: `${corpsA}=m\\,a_x`, r: mont ? "$\\vec P$ descend, l’axe monte : $P_x$ est négative ; $\\vec f$ descend aussi" : "$\\vec R_N$ est perpendiculaire à $Ox$ ; $\\vec f$ remonte la pente" },
          { tex: `a_x=${nb(a, 2)}\\ ${UA}`, r: "la valeur est constante : le mouvement est rectiligne uniformément varié" },
          { tex: `R_N=m\\,g\\cos\\alpha=${nb(RN, 2)}\\ ${m("N")}\\ ;\\ R=\\sqrt{R_N^2+f^2}=${nb(R, 2)}\\ ${m("N")}`, r: "sur $Oy$, $R_N$ compense la composante perpendiculaire du poids" },
          { tex: `x=\\tfrac12\\,a_x\\,t^2=\\tfrac12\\times${nb(a, 2)}\\times${T}^2=${nb(x, 2)}\\ ${m("m")}`, r: "$v_G=a_x\\,t$ et $x(0)=0$ : x est la fonction dont la dérivée vaut $v_G$" },
        ],
      };
    },
  },

  /* 6 : lire une pente (document), ou protocole */
  {
    id: "newton-graphe",
    titre: "Mesurer et lire une accélération",
    niveau: 3,
    capacites: [...C1(6, 8), ...PLAN_ID, ...MRUV_ID, ...VT_ID],
    erreurs: ["v₂/t₂ par l’origine", "Δv sans ÷Δt", "pente de x(t²) prise pour a", "pente divisée par 2", "signe de a dans f", "accélération oubliée", "m·a pris pour f", "signe de P_x", "P et f oubliés", "F et m changés ensemble", "mauvaise grandeur variée"],
    gen(h) {
      if (h.int(1, 4) === 1) {
        /* protocole : le TP de l'annexe, « Vérifier expérimentalement la deuxième loi de Newton » */
        const surM = h.int(0, 1) === 1;
        return {
          enonce: `<p>On veut vérifier expérimentalement la deuxième loi de Newton avec un mobile tiré sur un banc à coussin d’air, en mesurant son accélération.</p>`,
          questions: [
            qcm(h, surM ? "Pour tester que l’accélération est inversement proportionnelle à la masse, on…" : "Pour tester que l’accélération est proportionnelle à la force, on…",
              surM ? "garde la force constante, change la masse et mesure l’accélération" : "garde la masse constante, change la force et mesure l’accélération",
              [{ t: "change la force et la masse en même temps et mesure l’accélération", fb: "Si deux grandeurs changent ensemble, on ne sait plus laquelle agit : il faut n’en changer qu’une.", erreur: "F et m changés ensemble" },
                { t: surM ? "garde la masse constante, change la force et mesure l’accélération" : "garde la force constante, change la masse et mesure l’accélération", fb: surM ? "Garder la masse constante teste le rôle de la force. Ici, on veut celui de la masse : c’est elle qu’il faut changer." : "Garder la force constante teste le rôle de la masse. Ici, on veut celui de la force : c’est elle qu’il faut changer.", erreur: "mauvaise grandeur variée" }], "le protocole d’une vérification"),
          ],
          correction: [{ t: "On change une seule grandeur à la fois, les autres restant fixes, et on mesure l’accélération par la pente de $v(t)$." }],
        };
      }
      if (h.int(0, 1) === 0) {
        /* v(t), forme 2024 R : v0 ≠ 0, descente avec frottement */
        const t = tire(() => {
          const al = h.pick([15, 20, 25, 30]), mm = h.pick([0.1, 0.2, 0.5]), st = h.pick([0.1, 0.2]), sv = h.pick([0.1, 0.2, 0.5]), v0 = h.int(1, 2) * sv, q = h.int(3, 5), p = h.int(2, 5);
          const t1 = q * st, v1 = v0 + p * sv, a = (v1 - v0) / t1, gs = G * sinD(al), f = mm * (gs - a);
          return { al, mm, st, sv, v0, q, p, t1, v1, a, gs, f };
        }, (s) => s.a > 0 && s.v1 <= 6 * s.sv + 1e-9 && s.t1 <= 6 * s.st + 1e-9 && s.gs - s.a > 0.35 * s.a && Math.abs(s.gs - 2 * s.a) > 0.25 * s.a && s.f > 0.02);
        const { al, mm, st, sv, v0, t1, v1, a, gs, f } = t;
        const fig = svgDroite({ xmax: 6 * st, xs: st, ymax: 6 * sv, ys: sv, xl: { l: "t", u: "s" }, yl: { l: "V_x", u: "m·s⁻¹" }, pts: [[0, v0], [t1, v1]], ligne: [[0, v0], [6 * st, v0 + a * 6 * st]], aria: "Vitesse en fonction du temps : une droite qui ne part pas de zéro", sx: 1, sy: 1 });
        /* f = m·(g sin α − a_x) hérite de la lecture de a_x (12 %) : la tolérance absolue est celle de m·a_x, jamais moins de 4 % de f */
        const tolF = { abs: Math.max(mm * a * LU.rel, f * 0.04) };
        return {
          enonce: `<p>Un solide de masse $m=${fl(mm, 1)}\\ \\mathrm{kg}$ descend un plan incliné d’un angle $\\alpha=${al}^\\circ$, avec un frottement d’intensité constante $f$. La courbe donne sa vitesse en fonction du temps (deux points sur des nœuds du quadrillage). On prend $g=10\\ ${UA}$.</p>`,
          figure: fig,
          questions: [
            nombre("Déterminer graphiquement l’accélération $a_x$ du solide.", a, LU, "m·s⁻²", "$a_x$ est la pente de la droite $V_x(t)$ : prends deux points éloignés.",
              pieges(a, LU, [
                { v: v1 / t1, fb: "Tu as divisé $V_x$ par $t$ en partant de l’origine. La droite ne part pas de 0 : à $t=0$, $V_x\\neq0$.", erreur: "v₂/t₂ par l’origine" },
                { v: v1 - v0, fb: "Tu as donné la variation de $V_x$ sans la diviser par la durée.", erreur: "Δv sans ÷Δt" },
              ]), "lire a sur v(t) quand v₀ ≠ 0"),
            nombre("Calculer l’intensité $f$ de la force de frottement.", f, tolF, "N", "Projette la deuxième loi sur l’axe dirigé vers le bas : $m\\,g\\sin\\alpha-f=m\\,a_x$.",
              pieges(f, tolF, [
                { v: mm * (gs + a), fb: "Tu as ajouté $a_x$ à $g\\sin\\alpha$ : $f=m\\,(g\\sin\\alpha-a_x)$.", erreur: "signe de a dans f" },
                { v: mm * gs, fb: "Tu as oublié que le solide accélère : une partie de $m\\,g\\sin\\alpha$ sert à l’accélérer.", erreur: "accélération oubliée" },
                { v: mm * a, fb: "Tu as pris $f=m\\,a_x$. $m\\,a_x$ est la somme des forces sur l’axe : $m\\,g\\sin\\alpha-f=m\\,a_x$.", erreur: "m·a pris pour f" },
              ]), "f à partir de a"),
          ],
          correction: [
            { tex: `a_x=\\dfrac{V_x(${fl(t1, 1)})-V_x(0)}{${fl(t1, 1)}-0}=\\dfrac{${fl(v1, 1)}-${fl(v0, 1)}}{${fl(t1, 1)}}=${nb(a, 2)}\\ ${UA}`, r: "la pente de la droite, avec deux nœuds éloignés" },
            { tex: `f=m\\,(g\\sin\\alpha-a_x)=${fl(mm, 1)}\\times(${nb(gs, 2)}-${nb(a, 2)})=${nb(f, 2)}\\ ${m("N")}`, r: "sur l’axe dirigé vers le bas : $m\\,g\\sin\\alpha-f=m\\,a_x$" },
          ],
        };
      }
      /* x = f(t²), forme 2022 R : montée avec force motrice */
      const t = tire(() => {
        const al = h.pick([15, 17.5, 20, 30]), mm = h.pick([1, 2, 3]), f = h.pick([1, 2]), T2 = h.pick([4, 6, 8]), X2 = h.pick([2, 4, 6, 8]) / 2;
        const a = (2 * X2) / T2, gs = G * sinD(al), F = mm * (a + gs) + f;
        return { al, mm, f, T2, X2, a, gs, F };
      }, (s) => s.a >= 0.3 && s.a <= 3 && s.X2 <= 4 && s.F > 0);
      const { al, mm, f, T2, X2, a, gs, F } = t;
      const fig = svgDroite({ xmax: T2, xs: T2 / 4, ymax: Math.max(4, Math.ceil(X2)), ys: Math.max(4, Math.ceil(X2)) / 8, xl: { l: "t²", u: "s²" }, yl: { l: "x", u: "m" }, pts: [[T2 / 2, X2 / 2], [T2, X2]], ligne: [[0, 0], [T2, X2]], aria: "Position en fonction du carré du temps : une droite qui passe par l’origine", sx: 1, sy: 2 });
      /* F = m·(a_x + g sin α) + f hérite de la lecture de a_x (12 %) */
      const tolF = { abs: Math.max(mm * a * LU.rel, F * 0.04) };
      return {
        enonce: `<p>Un solide de masse $m=${fl(mm, 1)}\\ \\mathrm{kg}$ part du repos et monte un plan incliné d’un angle $\\alpha=${fl(al, 1)}^\\circ$, tiré le long du plan par une force $\\vec F$, avec un frottement d’intensité $f=${fl(f, 1)}\\ \\mathrm{N}$. La courbe donne la position $x$ en fonction de $t^2$ (deux points sur des nœuds du quadrillage). On prend $g=10\\ ${UA}$.</p>`,
        figure: fig,
        questions: [
          nombre("Déterminer graphiquement l’accélération $a_x$ du solide.", a, LU, "m·s⁻²", "Parti du repos, $x=\\tfrac12 a\\,t^2$ : que représente la pente de $x=f(t^2)$ ?",
            pieges(a, LU, [
              { v: a / 2, fb: "C’est la pente. Mais $x=\\tfrac12 a\\,t^2$ : la pente de $x=f(t^2)$ vaut $a/2$.", erreur: "pente de x(t²) prise pour a" },
              { v: a / 4, fb: "Tu as divisé la pente par 2 ; il fallait la doubler.", erreur: "pente divisée par 2" },
            ]), "la pente de x = f(t²) vaut a/2"),
          nombre("Calculer l’intensité $F$ de la force qui tire le solide.", F, tolF, "N", "Sur l’axe dirigé vers le haut : $F-f-m\\,g\\sin\\alpha=m\\,a_x$.",
            pieges(F, tolF, [
              { v: mm * (a - gs) + f, fb: "Tu as retranché le poids : $\\vec P$ descend alors que l’axe monte, $P_x=-m\\,g\\sin\\alpha$.", erreur: "signe de P_x" },
              { v: mm * a, fb: "Tu as oublié le poids et le frottement : $F=m\\,a_x+f+m\\,g\\sin\\alpha$.", erreur: "P et f oubliés" },
            ]), "F à partir de a"),
        ],
        correction: [
          { tex: `\\text{pente}=\\dfrac{${fl(X2, 1)}}{${fl(T2, 1)}}=${nb(X2 / T2, 3)}\\ ${m("m\\cdot s^{-2}")}\\ ;\\ a_x=2\\times\\text{pente}=${nb(a, 2)}\\ ${UA}`, r: "$x=\\tfrac12 a_x\\,t^2$ : la pente vaut $a_x/2$, on la double" },
          { tex: `F=m\\,(a_x+g\\sin\\alpha)+f=${fl(mm, 1)}\\times(${nb(a, 2)}+${nb(gs, 2)})+${fl(f, 1)}=${nb(F, 2)}\\ ${m("N")}`, r: "$\\vec P$ et $\\vec f$ s’opposent à la montée" },
        ],
      };
    },
  },

  /* 7 : un problème complet, forme 2019 N partie I */
  {
    id: "newton-probleme",
    titre: "Un problème : descente avec force motrice",
    niveau: 3,
    capacites: [...C1(8, 10), ...PLAN_ID, ...MRUV_ID, ...VT_ID],
    erreurs: ["cos au lieu de sin", "signe de P_x sur un axe descendant", "pente doublée", "F = m·a : composante du poids oubliée", "poids ajouté au lieu d’être retranché", "composante du poids prise pour F", "x = a·t²", "t_B = 2·AB/a"],
    gen(h) {
      const t = tire(() => {
        const be = h.pick([10, 15, 20, 30]), mm = h.pick([0.2, 0.5, 1, 2]), st = h.pick([0.5, 1]), sv = h.pick([1, 2]), q = h.int(3, 5), p = h.int(2, 5);
        const t1 = q * st, v1 = p * sv, a = v1 / t1, gs = G * sinD(be), F = mm * (a - gs), AB = h.pick([4, 6, 8, 10, 12]);
        return { be, mm, st, sv, q, p, t1, v1, a, gs, F, AB };
      }, (s) => s.a > s.gs * 1.3 && Math.abs(s.a - 2 * s.gs) > 0.25 * s.a && s.F > 0.3 && s.v1 <= 6 * s.sv + 1e-9 && s.t1 <= 6 * s.st + 1e-9 && s.a > 0.5);
      const { be, mm, st, sv, t1, v1, a, gs, F, AB } = t;
      const tB = Math.sqrt((2 * AB) / a), VB = a * tB, xt = 0.5 * a;
      const fig = svgDroite({ xmax: 6 * st, xs: st, ymax: 6 * sv, ys: sv, xl: { l: "t", u: "s" }, yl: { l: "V_G", u: "m·s⁻¹" }, pts: [[t1, v1]], ligne: [[0, 0], [6 * st, a * 6 * st]], aria: "Vitesse en fonction du temps : une droite qui passe par l’origine", sx: 1, sy: 1 });
      /* F = m·(a_G − g sin β) hérite de la lecture de a_G (12 %) */
      const tolF = { abs: Math.max(mm * a * LU.rel, F * 0.05) };
      return {
        enonce: `<p>Un solide de masse $m=${fl(mm, 1)}\\ \\mathrm{kg}$ descend, à partir du repos en $A$, un plan incliné d’un angle $\\beta=${be}^\\circ$ par rapport à l’horizontale, entraîné par une force $\\vec F$ parallèle au plan, de même sens que le mouvement. Les frottements sont négligés. On prend $g=10\\ ${UA}$. La courbe donne la vitesse $V_G$ en fonction du temps (un point sur un nœud du quadrillage). Le solide arrive en $B$ après avoir parcouru $AB=${AB}\\ \\mathrm{m}$.</p>`,
        figure: fig,
        questions: [
          qcm(h, "Quelle est la projection de la deuxième loi sur l’axe $Ox$ dirigé vers le bas du plan ?", "$F+m\\,g\\sin\\beta=m\\,a_G$",
            [{ t: "$F-m\\,g\\cos\\beta=m\\,a_G$", fb: "$m\\,g\\cos\\beta$ est la composante perpendiculaire au plan : le long du plan, c’est $m\\,g\\sin\\beta$. Et l’axe descend comme le poids : $P_x=+m\\,g\\sin\\beta$.", erreur: "cos au lieu de sin" },
              { t: "$F-m\\,g\\sin\\beta=m\\,a_G$", fb: "L’axe descend comme le poids : $P_x=+m\\,g\\sin\\beta$.", erreur: "signe de P_x sur un axe descendant" }], "la projection sur Ox"),
          nombre("Déterminer graphiquement l’accélération $a_G$.", a, LU, "m·s⁻²", "La droite passe par l’origine : $a_G$ est sa pente.",
            pieges(a, LU, [{ v: a * 2, fb: "Tu as doublé la pente : $a_G=\\dfrac{V_G}{t}$ à partir de l’origine, sans facteur.", erreur: "pente doublée" }]), "lire a sur v(t)"),
          nombre("Calculer l’intensité $F$ de la force.", F, tolF, "N", "$F=m\\,a_G-m\\,g\\sin\\beta$.",
            pieges(F, tolF, [
              { v: mm * a, fb: "Tu as oublié la composante du poids le long du plan : $F=m\\,a_G-m\\,g\\sin\\beta$.", erreur: "F = m·a : composante du poids oubliée" },
              { v: mm * (a + gs), fb: "Tu as additionné $g\\sin\\beta$ : le poids aide la descente, il faut le retrancher.", erreur: "poids ajouté au lieu d’être retranché" },
              { v: mm * gs, fb: "Tu as donné la composante du poids le long du plan, $m\\,g\\sin\\beta$. $F$ est ce qui manque pour atteindre $m\\,a_G$.", erreur: "composante du poids prise pour F" },
            ]), "F à partir de a"),
          nombre(`Écrire $x(t)$ sous la forme $x=k\\,t^2$ : calculer $k$.`, xt, LU, "m·s⁻²", "Parti du repos en $A$ : $x=\\tfrac12 a_G\\,t^2$.",
            pieges(xt, LU, [{ v: a, fb: "Tu as oublié le ½ : $x=\\tfrac12 a_G\\,t^2$.", erreur: "x = a·t²" }]), "x(t) numérique"),
          nombre("Calculer la durée $t_B$ du trajet $AB$.", tB, LU, "s", "$AB=\\tfrac12 a_G\\,t_B^2$.",
            pieges(tB, LU, [{ v: (2 * AB) / a, fb: "Tu as oublié la racine carrée : $t_B^2=\\dfrac{2\\,AB}{a_G}$.", erreur: "t_B = 2·AB/a" }]), "t_B à partir de x(t)"),
          nombre("Calculer la vitesse $V_B$ en $B$.", VB, LU, "m·s⁻¹", "$V_B=a_G\\,t_B$.", pieges(VB, LU, [{ v: a * ((2 * AB) / a), fb: "Tu as pris $t_B=\\dfrac{2\\,AB}{a_G}$ : il manque la racine carrée.", erreur: "t_B = 2·AB/a" }]), "V_B = a·t_B"),
        ],
        correction: [
          { tex: `F+m\\,g\\sin\\beta=m\\,a_G`, r: "sur $Ox$ vers le bas : $\\vec P$ et $\\vec F$ ont une coordonnée positive ; $\\vec R_N$ est perpendiculaire" },
          { tex: `a_G=\\dfrac{${fl(v1, 1)}}{${fl(t1, 1)}}=${nb(a, 2)}\\ ${UA}\\ ;\\ F=m\\,(a_G-g\\sin\\beta)=${fl(mm, 1)}\\times(${nb(a, 2)}-${nb(gs, 2)})=${nb(F, 2)}\\ ${m("N")}`, r: "la pente de la droite par l’origine, puis la deuxième loi" },
          { tex: `x=\\tfrac12\\,a_G\\,t^2=${nb(xt, 3)}\\,t^2\\ ;\\ t_B=\\sqrt{\\dfrac{2\\,AB}{a_G}}=${nb(tB, 2)}\\ ${m("s")}\\ ;\\ V_B=a_G\\,t_B=${nb(VB, 2)}\\ ${UV}`, r: "x est la fonction dont la dérivée vaut $V_G=a_G\\,t$" },
        ],
      };
    },
  },
];
