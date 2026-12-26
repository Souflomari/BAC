/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L’électrolyse » (V3, route /pilote/electrolyse) : les données sourcées et les calculs.
 *
 * Aucun nombre affiché dans la leçon n’est écrit à la main : il vient de ce fichier (donnée sourcée, choix d’auteur,
 * ou valeur CALCULÉE à partir d’elles). Les scènes, le script et les gabarits d’exercices importent d’ici.
 *
 * SOURCES : [V] lu sur le scan du sujet (alloschool) le 2026-12-26 ; « choix d’auteur » : valeur de la leçon.
 *
 *  1. [V] Bac PC 2022, normale, exercice 1, partie 1 (chromage), element/136621 : I = 2 A, Δt = 2 h,
 *     M(Cr) = 52 g.mol⁻¹, 1F = 96500 C.mol⁻¹ ; barème 0,5 ; 0,5 ; 0,5 ; 0,75.
 *  2. [V] Bac PC 2022, rattrapage, exercice 1, partie 1 (dorure), element/136624 : I = 50 mA, m(Au) = 0,031 g,
 *     M(Au) = 197 g.mol⁻¹, 1F = 9,65.10⁴ C.mol⁻¹ ; barème 0,75 chacune.
 *  3. [V] Bac PC 2011, normale, chimie, seconde partie (argenture), element/94445 : I = 0,5 A, Δt = 45 min,
 *     V = 0,5 L, C₁ = 1,8.10⁻², C₂ = 3.10⁻² mol.L⁻¹, M(Ag) = 108 g.mol⁻¹, 1F = 96500 C.mol⁻¹ ; q3 : 0,5.
 *  4. [V] Bac PC 2015, normale, exercice 1, première partie (NaCl), element/94472 : I = 3 A, Δt = 25 min,
 *     V_m = 25,0 L.mol⁻¹, F = 9,65.10⁴ ; q3 : 1 point.
 *  5. [V] Bac PC 2018, normale, exercice I, partie I (bromure de plomb), element/57726 : Δt = 3600 s, m = 20,72 g,
 *     M(Pb) = 207,2 g.mol⁻¹, F = 9,65.10⁴ ; q3 (I) : 0,5 point. Réponse écrite de la leçon.
 *  6. Davy, sodium par électrolyse de la soude fondue, 1807 : https://en.wikipedia.org/wiki/Humphry_Davy (lue le 26-12-2026).
 *  7. Choix d’auteur : la cuve de la leçon (chlorure d’étain II, I = 0,50 A, 40 min, M(Sn) = 118,7 g·mol⁻¹,
 *     V_m = 24,0 L·mol⁻¹, 100 mL à 0,020 mol·L⁻¹) ; les mesures du TP (I = 0,50 A, 24 min, 0,237 g de cuivre) sont
 *     construites, et la leçon le dit. Aucun résultat de la leçon n’est la réponse d’un sujet cité.
 */
import { NB, fr, ent, sig3, sciH, sciF, TN, TS, outilsScene } from "./radioactivite-outils.js";
export { NB, fr, ent, sig3, sciH, sciF, TN, TS };

export const F = 9.65e4;                                        // C·mol⁻¹
export const M = { Sn: 118.7, Cu: 63.5, Cr: 52, Au: 197, Ag: 108, Pb: 207.2 }; // g·mol⁻¹

/* ---------- le rappel du début ---------- */
export const SAV = { Q: 386 };
SAV.ne = SAV.Q / F;                                             // 4,0 × 10⁻³ mol

/* ---------- la cuve de la leçon : chlorure d’étain II ---------- */
export const CUVE = { I: 0.5, min: 40, Vm: 24.0, z: 2, V: 0.100, c: 0.020 };
CUVE.dt = CUVE.min * 60;                                        // 2400 s
CUVE.Q = CUVE.I * CUVE.dt;                                      // 1200 C
CUVE.ne = CUVE.Q / F;                                           // 1,244 × 10⁻² mol
CUVE.nSn = CUVE.ne / 2;                                         // 6,22 × 10⁻³ mol
CUVE.mSn = CUVE.nSn * M.Sn;                                     // 0,738 g
CUVE.mSansZ = CUVE.ne * M.Sn;                                   // sans le 2 : 1,48 g
CUVE.mMin = (CUVE.I * CUVE.min * M.Sn) / (2 * F);               // en minutes : 1,23 × 10⁻² g
CUVE.VCl2 = (CUVE.ne / 2) * CUVE.Vm;                            // 0,149 L
CUVE.VCl2SansZ = CUVE.ne * CUVE.Vm;                             // 0,30 L
CUVE.VDiv = (CUVE.ne / 2) / CUVE.Vm;                            // n / Vm : 2,6 × 10⁻⁴ L
CUVE.nDispo = CUVE.V * CUVE.c;                                  // 2,0 × 10⁻³ mol
CUVE.mDispo = CUVE.nDispo * M.Sn;                               // 0,237 g

/* ---------- la mesure de F (données construites) ---------- */
export const TP = { I: 0.5, min: 24, m: 0.237 };
TP.Q = TP.I * TP.min * 60;                                      // 720 C
TP.n = TP.m / M.Cu;                                             // 3,732 × 10⁻³ mol
TP.F = TP.Q / (2 * TP.n);                                       // 9,646 × 10⁴, affiché 9,6 × 10⁴

/* ---------- la geste : on compte les électrons ---------- */
export const GESTE = { atomes: 6, z: 2 };
GESTE.ne = GESTE.atomes * GESTE.z;                              // 12 électrons pour 6 atomes

/* ---------- l’erreur à trouver : électrolyse d’un sel de cuivre II ---------- */
export const ERR = { I: 0.40, min: 30 };
ERR.dt = ERR.min * 60;
ERR.Q = ERR.I * ERR.dt;                                         // 720 C
ERR.ne = ERR.Q / F;                                             // 7,46 × 10⁻³ mol
ERR.mFaux = ERR.ne * M.Cu;                                      // 0,47 g (ligne fausse reprise)
ERR.m = (ERR.ne / 2) * M.Cu;                                    // 0,237 g

/* ---------- au bac ---------- */
export const C22 = { I: 2, h: 2, M: M.Cr, F: 96500, bar: [0.5, 0.5, 0.5, 0.75] };
C22.dt = C22.h * 3600;                                          // 7200 s
C22.ne = (C22.I * C22.dt) / C22.F;                              // 0,1492 mol
C22.n = C22.ne / 3;
C22.m = C22.n * C22.M;                                          // 2,59 g
C22.mSansZ = C22.ne * C22.M;                                    // 7,76 g
C22.mMin = (C22.I * C22.h * 60 * C22.M) / (3 * C22.F);          // en minutes : 4,3 × 10⁻² g
export const R22 = { I: 0.050, m: 0.031, M: M.Au, F: 9.65e4, bar: 0.75 };
R22.n = R22.m / R22.M;                                          // 1,574 × 10⁻⁴ mol
R22.Q = 3 * R22.n * R22.F;                                      // 45,6 C
R22.dt = R22.Q / R22.I;                                         // 911 s
R22.min = R22.dt / 60;                                          // 15,2 min
R22.min1 = R22.min / 3;                                         // 5,1 min
R22.min2 = (R22.min * 2) / 3;                                   // 10,1 min
export const N11 = { I: 0.5, min: 45, V: 0.5, c1: 1.8e-2, c2: 3e-2, M: M.Ag, F: 96500, bar: [1, 1, 0.5] };
N11.ne = (N11.I * N11.min * 60) / N11.F;                        // 1,399 × 10⁻² mol
N11.m = N11.ne * N11.M;                                         // 1,51 g
N11.n1 = N11.c1 * N11.V;                                        // 9,0 × 10⁻³
N11.n2 = N11.c2 * N11.V;                                        // 1,5 × 10⁻²
export const S15 = { I: 3, min: 25, Vm: 25.0, F: 9.65e4, bar: 1 };
S15.Q = S15.I * S15.min * 60;                                   // 4500 C
S15.ne = S15.Q / S15.F;                                         // 4,66 × 10⁻²
S15.n = S15.ne / 2;                                             // 2,33 × 10⁻²
S15.V = S15.n * S15.Vm;                                         // 0,583 L
S15.VSansZ = S15.ne * S15.Vm;                                   // 1,17 L
S15.VMin = (S15.I * S15.min * S15.Vm) / (2 * S15.F);            // 9,7 × 10⁻³ L
export const P18 = { dt: 3600, m: 20.72, M: M.Pb, F: 9.65e4, bar: 0.5 };
P18.n = P18.m / P18.M;                                          // 0,100 mol
P18.I = (2 * P18.n * P18.F) / P18.dt;                           // 5,36 A

/* ---------- Contrôles au montage : valeurs recalculées à la main dans le plan (§8) ---------- */
export const VERIF_DEFAUTS = (() => {
  const f = [], pres = (nom, v, ref, rel = 0.006) => { if (Math.abs(v - ref) > Math.abs(ref) * rel) f.push(`${nom} : ${v} au lieu de ${ref}`); };
  pres("n(e⁻) du rappel", SAV.ne, 4.0e-3);
  pres("m(Sn)", CUVE.mSn, 0.738);
  pres("V(Cl₂)", CUVE.VCl2, 0.149);
  pres("n disponible", CUVE.nDispo, 2.0e-3);
  pres("F du TP", TP.F, 9.646e4);
  pres("m(Cr) 2022", C22.m, 2.59);
  pres("Δt 2022 R", R22.min, 15.19);
  pres("m(Ag) 2011", N11.m, 1.51);
  pres("V 2015", S15.V, 0.583);
  pres("I 2018", P18.I, 5.36);
  if (!(N11.n1 < N11.ne && N11.n2 > N11.ne)) f.push("2011 : seule S₂ doit suffire");
  if (!(CUVE.nDispo < CUVE.nSn)) f.push("les 100 mL ne doivent pas suffire");
  return f;
})();

/* ---------- Outils de scène de la leçon ---------- */
export function outilsEly(ctx) {
  const O = outilsScene(ctx);
  const { fx, setFx } = O;
  function lab(parent, x, y, str, cls, anchor, fs = 28) {
    const t = fx(parent, x, y, "", cls, anchor);
    t.__fs = fs; t.__s = null; setFx(t, str);
    return t;
  }
  function titre(g, t, s, x = 500) {
    const T = lab(g, x, 54, t || "", "el-t s-ink", "middle", 30);
    const S = lab(g, x, 92, s || "", "el-s s-c t-sous", "middle", 25);
    return { T, S, set(a, b) { setFx(T, a || ""); setFx(S, b || ""); } };
  }
  return { ...O, lab, titre };
}
