/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Les piles » (V3, route /pilote/piles) : les données sourcées et les calculs.
 *
 * Aucun nombre affiché dans la leçon n’est écrit à la main : il vient de ce fichier (donnée sourcée, ou valeur
 * CALCULÉE à partir d’elle). Les scènes, le script et les gabarits d’exercices importent d’ici.
 *
 * SOURCES : [V] lu sur le scan du sujet le 2026-12-25 ; « choix d’auteur » : valeur de la leçon, pas une donnée.
 *
 *  1. [V] Bac PC 2024, rattrapage, exercice 1, partie 1 (pile fer-zinc) : I = 500 mA, Δt = 10 min, M(Fe) = 56 g.mol⁻¹,
 *     1F = 9,65.10⁴ C.mol⁻¹ ; COM relié au zinc. docs/sujets/_incoming/pc-spc-2024-r.md.
 *  2. [V] Bac PC 2021, rattrapage, exercice 1, partie 2 (pile nickel-argent) : V = 600 mL, [Ni²⁺]₀ = 0,2 mol.L⁻¹, m = 0,587 g,
 *     I = 60 mA, M(Ni) = 58,7 g.mol⁻¹, 1F = 96500 C.mol⁻¹. docs/sujets/_incoming/pc-spc-2021-r.md.
 *  3. [V] Bac PC 2017, normale, exercice I, partie I (pile aluminium-cuivre) : V = 65 mL, [Cu²⁺]ᵢ = 6,5.10⁻¹ mol.L⁻¹, puis
 *     1,6.10⁻¹ mol.L⁻¹. 1F = 9,65.10⁴ C.mol⁻¹. docs/sujets/_incoming/pc-2017-n.md.
 *  4. [V] Bac PC 2012, normale, chimie, deuxième partie (pile cuivre-zinc) : K = 5.10³⁶, V = 200 mL, les deux ions à
 *     10⁻² mol.L⁻¹, I = 75 mA, ℱ = 9,65.10⁴ C.mol⁻¹. docs/sujets/pc/evolution-spontanee.md.
 *  5. [V] Bac PC 2011, rattrapage, chimie, partie II (pile nickel-zinc) : K = 10¹⁸. docs/sujets/_incoming/pc-2011-r.md.
 *  6. Volta, lettre à la Royal Society du 20 mars 1800, disques de zinc et de cuivre (ou d’argent) séparés par du carton ou du
 *     tissu trempé dans de l’eau salée : https://en.wikipedia.org/wiki/Voltaic_pile. Pile Daniell, 1836, 1,10 V :
 *     https://en.wikipedia.org/wiki/Daniell_cell.
 *  7. Choix d’auteur : la pile zinc-cuivre de la leçon (50 mL de chaque solution à 0,10 mol·L⁻¹, I = 50 mA, lame de 1,31 g).
 *     M(Zn) = 65,4 et M(Cu) = 63,5 g·mol⁻¹ : valeurs usuelles des énoncés.
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS };

export const F = 9.65e4;                                       // C·mol⁻¹ (sources 1, 4) ; 96500 dans le sujet 2
export const M = { Zn: 65.4, Cu: 63.5, Fe: 56, Ni: 58.7 };     // g·mol⁻¹
export const K = { znCu: 5e36, znNi: 1e18 };                   // sources 4 et 5

/* ---------- la pile de la leçon : zinc-cuivre ---------- */
export const PILE = { V: 0.050, c: 0.10, I: 0.050, mZn: 1.31, qi: 1 };
/** une heure de fonctionnement */
export const HEURE = { dt: 3600 };
HEURE.Q = PILE.I * HEURE.dt;                                   // 180 C
HEURE.ne = HEURE.Q / F;                                        // 1,865 × 10⁻³ mol
HEURE.nZn = HEURE.ne / 2;                                      // 9,33 × 10⁻⁴ mol
HEURE.dmZn = -HEURE.nZn * M.Zn * 1000;                         // −61,0 mg
HEURE.dmCu = HEURE.nZn * M.Cu * 1000;                          // +59,2 mg
/** jusqu’à l’épuisement */
export const USURE = { nZn: PILE.mZn / M.Zn, nCu: PILE.V * PILE.c };   // 2,00 × 10⁻² et 5,0 × 10⁻³ mol
USURE.Q = 2 * USURE.nCu * F;                                   // 965 C
USURE.dt = USURE.Q / PILE.I;                                   // 19 300 s
USURE.h = USURE.dt / 3600;                                     // 5,36 h
USURE.hLame = (2 * USURE.nZn * F) / PILE.I / 3600;             // 21,5 h : le calcul fait sur la lame

/* ---------- au bac ---------- */
export const B24 = { I: 0.5, dt: 600, M: M.Fe, F: 9.65e4, bar: [0.5, 0.75, 1] };
B24.Q = B24.I * B24.dt;                                        // 300 C
B24.ne = B24.Q / B24.F;                                        // 3,109 × 10⁻³ mol
B24.dm = (B24.I * B24.dt * B24.M) / (2 * B24.F);               // 8,70 × 10⁻² g
export const B21 = { V: 0.6, c0: 0.2, m: 0.587, I: 0.060, M: M.Ni, F: 96500, bar: 0.5 };
B21.n = B21.m / B21.M;                                         // 1,00 × 10⁻² mol
B21.Q = 2 * B21.n * B21.F;                                     // 1930 C
B21.dt = B21.Q / B21.I;                                        // 32 167 s
B21.h = B21.dt / 3600;                                         // 8,94 h
B21.c = B21.c0 + B21.n / B21.V;                                // 0,217 mol·L⁻¹
export const B17 = { V: 0.065, ci: 6.5e-1, cf: 1.6e-1, F: 96500, bar: 0.75 };
B17.dc = B17.ci - B17.cf;                                      // 0,49
B17.n = B17.dc * B17.V;                                        // 3,185 × 10⁻² mol
B17.q = 2 * B17.n * B17.F;                                     // 6147 C
export const B12 = { V: 0.2, c: 1e-2, I: 0.075, F: 9.65e4, bar: 1 };
B12.n = B12.V * B12.c;                                         // 2,0 × 10⁻³ mol
B12.Q = 2 * B12.n * B12.F;                                     // 386 C
B12.dt = B12.Q / B12.I;                                        // 5147 s
B12.min = B12.dt / 60;                                         // 85,8 min

/* ---------- l’axe des quotients ---------- */
export const AXES = {
  ni: { lo: -2, hi: 20, pas: 4, K: K.znNi },
  cu: { lo: -4, hi: 40, pas: 8, K: K.znCu },
};

/* ---------- Contrôles au montage : valeurs recalculées à la main dans le plan (§8), leurres assez loin ---------- */
export const VERIF_DEFAUTS = (() => {
  const f = [], pres = (nom, v, ref, rel = 0.006) => { if (Math.abs(v - ref) > Math.abs(ref) * rel) f.push(`${nom} : ${v} au lieu de ${ref}`); };
  pres("n(e⁻) en 1 h", HEURE.ne, 1.865e-3);
  pres("Δm zinc", HEURE.dmZn, -61.0);
  pres("Δm cuivre", HEURE.dmCu, 59.2);
  pres("Q_max", USURE.Q, 965);
  pres("Δt_max", USURE.h, 5.36);
  pres("Δm 2024", B24.dm, 8.71e-2);
  pres("Δt 2021", B21.h, 8.94);
  pres("[Ni²⁺] 2021", B21.c, 0.217);
  pres("q 2017", B17.q, 6147);
  pres("Δt_max 2012", B12.dt, 5147);
  if (!(USURE.nZn > 3 * USURE.nCu)) f.push("la lame de zinc doit être en grand excès");
  return f;
})();

/* ---------- Outils de scène de la leçon ---------- */
export function outilsPi(ctx) {
  const O = outilsScene(ctx);
  const { fx, setFx } = O;
  function lab(parent, x, y, str, cls, anchor, fs = 26) {
    const t = fx(parent, x, y, "", cls, anchor);
    t.__fs = fs; t.__s = null; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 54, t || "", "pi-t s-ink", "middle", 28);
    const S = lab(g, x, 88, s || "", "pi-s s-c", "middle", 24);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { ...O, lab, titre };
}
