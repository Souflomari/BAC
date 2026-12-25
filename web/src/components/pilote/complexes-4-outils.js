/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres complexes : compléments SM » (zⁿ = a, calcul trigonométrique, composées, angles et cocyclicité) : les
 * outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne au script et aux scènes TOUS les nombres que la leçon affiche : chacun sort d'un
 * calcul exact (corps a + b√2 + c√3 + d√6 de complexes-2-corps.js) ou d'un calcul numérique contrôlé. Aucune valeur n'est
 * écrite à la main ailleurs ; les contrôles « à la main » du plan (docs/refonte/specs/complexes-4.md §9.1) sont refaits
 * ici, et la leçon refuse de se charger si l'un d'eux échoue.
 *
 * SOURCES — [V] lu sur la source citée ; « à vérifier » : ne s'affiche pas.
 *  1. [V] Sujets de bac, docs/sujets/maths/nombres-complexes-2.md : Sciences mathématiques, 2021, session normale,
 *     exercice 2, questions 2) et 3) (statut vérifié) ; 2022, I.1 (« Vérifier que : j³ = 1 et 1 + j + j² = 0 ») ; 2023,
 *     exercice 3, 1)d) et 3)a) (u = (√6 − √2)e^{iπ/12}, O, A₀ et A_n alignés ; le symbole de N est « à confirmer » dans la
 *     note de lecture : le texte cité écrit « entier naturel » en toutes lettres).
 *  2. [V] docs/sujets/_incoming/maths-sm-2024-r.md : Sciences mathématiques, 2024, session de rattrapage, exercice 3,
 *     partie II (statut « vérifié », conversion en banque `bk-2024-r-x3` ; le fichier n'a pas encore passé la règle du
 *     2026-08-27 : plan §9.3 point 1, décision 3).
 *  3. À vérifier, NON affiché : Gauss et le polygone à 17 côtés (fiche de mot masquée), la classe où l'angle orienté « à π
 *     près » est enseigné (plan §9.3 point 6), les corrigés officiels des sujets (aucun lu).
 * Capacités du cadre 2025 : docs/referentiel/maths-sm.yaml (2.2.1 à 2.2.4, 2.2.7 à 2.2.10).
 */
import { NB, fr, ent, M, TN, outilsScene } from "./complexes-outils";
import {
  Q, qnum, qadd, qmul, qdiv, R, C, ci, cadd, csub, cneg, cconj, cmul, cscal, cdiv, ceq, cnum, cre, cim, cmodNum, mod2Q,
  fromPolar, argK, zStr, rStr, angStr, modStr, expStr, polStr, cosSin, cpow, rmul, rscal, rnum, radd, rsub, rzero,
} from "./complexes-2-corps.js";
import { exStr } from "./complexes-3-corps.js";
export * from "./complexes-2-corps.js";
export { exStr };
export { NB, fr, ent, M, TN, outilsScene };

const check = (cond, quoi) => { if (!cond) throw new Error(`complexes-4 : contrôle raté (${quoi})`); };
const PI = Math.PI;
const presque = (a, b, e = 1e-9) => Math.abs(a - b) < e;
export const cn = (z) => (z && z.re ? cnum(z) : z);                                  // un complexe exact ou {x, y}
const mod = (z) => Math.hypot(cn(z).x, cn(z).y);
const dist = (a, b) => Math.hypot(cn(a).x - cn(b).x, cn(a).y - cn(b).y);
const cpres = (a, b, e = 1e-9) => presque(cn(a).x, cn(b).x, e) && presque(cn(a).y, cn(b).y, e);

/* ---------- écriture : « 1 + √3 i » (le i après la racine, comme dans les sujets), en html, svg et tex ---------- */
const swH = (s) => s.replace(/(\d*)<i>i<\/i>√(\d)/g, (m, a, b) => `${a}√${b} <i>i</i>`);
const swS = (s) => s.replace(/(\d*)\*i\*√(\d)/g, (m, a, b) => `${a}√${b} *i*`);
const swT = (s) => s.replace(/(\d*)i\\sqrt\{(\d)\}/g, (m, a, b) => `${a}\\sqrt{${b}}\\,i`);
export const H = (z) => swH(zStr(z, "html"));
export const S = (z) => swS(zStr(z, "svg"));
export const TX = (z) => swT(zStr(z, "tex"));
export const MZ = (z) => M(TX(z), H(z));
export const EK = (k, mode = "html") => expStr(k, mode);                       // e^{ikπ/12}
export const AH = (k) => angStr(k, "html");
export const AS = (k) => angStr(k, "svg");
/** un nombre rationnel de π : [n, d] → « π/24 », « −5π/6 », « 2π » ; mode html, svg ou tex */
export function piS(q, mode = "html") {
  q = Q(q[0], q[1]);
  const [n, d] = q, N = Math.abs(n), neg = n < 0;
  if (n === 0) return "0";
  if (mode === "tex") return `${neg ? "-" : ""}${d === 1 ? `${N === 1 ? "" : N}\\pi` : `\\dfrac{${N === 1 ? "" : N}\\pi}{${d}}`}`;
  return `${neg ? "−" : ""}${N === 1 ? "" : N}π${d === 1 ? "" : `/${d}`}`;
}
/** e^{iqπ} pour une fraction q : html, svg ou tex */
export function expQ(q, mode = "html") {
  q = Q(q[0], q[1]);
  const [n, d] = q, N = Math.abs(n), neg = n < 0, a = `${N === 1 ? "" : N}π${d === 1 ? "" : `/${d}`}`;
  if (mode === "tex") return `e^{${neg ? "-" : ""}i${d === 1 ? `${N === 1 ? "" : N}\\pi` : `\\frac{${N === 1 ? "" : N}\\pi}{${d}}`}}`;
  if (mode === "svg") return `*e*^{${neg ? "−" : ""}*i*${a}}`;
  return `<i>e</i><sup>${neg ? "−" : ""}<i>i</i>${a}</sup>`;
}
/** (a + bi)/d : « (3 − i)/2 », « 5/3 » ; pour des parties rationnelles de même dénominateur */
export function fracC(z, mode = "html") {
  const pg = (x, y) => (y ? pg(y, x % y) : Math.abs(x));
  const [rn, rd] = z.re[0], [inn, id] = z.im[0], d = (rd * id) / pg(rd, id);
  const a = (rn * d) / rd, b = (inn * d) / id, I = mode === "tex" ? "i" : mode === "svg" ? "*i*" : "<i>i</i>", MOINS = mode === "tex" ? "-" : "−";
  const im = b === 0 ? "" : `${Math.abs(b) === 1 ? "" : Math.abs(b)}${I}`;
  const t = a === 0 ? `${b < 0 ? MOINS : ""}${im}` : b === 0 ? String(a).replace("-", MOINS) : `${String(a).replace("-", MOINS)} ${b < 0 ? MOINS : "+"} ${im}`;
  if (d === 1) return t;
  if (mode === "tex") return `\\dfrac{${t}}{${d}}`;
  return a === 0 || b === 0 ? `${t}/${d}` : `(${t})/${d}`;
}
/** n au pluriel de lettres de la leçon : zⁿ, en html, svg et tex */
export const ZN = { html: "<i>z</i><sup><i>n</i></sup>", svg: "*z*^{*n*}", tex: "z^{n}" };

/* ---------- partie 1 : le test de Moivre ---------- */
export const SAV = { n: 4, k: 2 };                                              // (e^{iπ/6})⁴
SAV.ok = SAV.n * SAV.k;                                                         // e^{i2π/3}
SAV.z = fromPolar(1, SAV.k);
SAV.div = Q(SAV.k, 12 * SAV.n);                                                 // π/24 : l'argument divisé par 4
SAV.divS = expQ(SAV.div, "html");
SAV.prod = `${SAV.n}${EK(SAV.k)}`;                                              // 4e^{iπ/6}
check(ceq(cpow(SAV.z, SAV.n), fromPolar(1, SAV.ok)) && SAV.ok === 8, "sav-test : (e^{iπ/6})⁴ = e^{i2π/3}");
check(!ceq(cscal(SAV.n, SAV.z), fromPolar(1, SAV.ok)) && presque(mod(cscal(SAV.n, SAV.z)), 4), "sav-test : 4e^{iπ/6} ≠ e^{i2π/3}");
check(SAV.div[0] === 1 && SAV.div[1] === 24, "sav-test : π/24");

/* ---------- parties 0 et 2 : les racines de l'unité ---------- */
export const NS = [2, 3, 4, 6, 8, 12];                                          // les crans du curseur
export const NCRAN = NS.length;
/** les n solutions de zⁿ = 1 : e^{i2kπ/n}, k de 0 à n − 1 (angles en π/12) */
export const racines = (n) => Array.from({ length: n }, (_, k) => fromPolar(1, (24 * k) / n));
NS.forEach((n) => {
  check(24 % n === 0, `racines : 24/${n} entier`);
  check(racines(n).every((z) => ceq(cpow(z, n), C(1))) && new Set(racines(n).map((z) => zStr(z))).size === n, `racines : les ${n} solutions de zⁿ = 1 sont distinctes`);
});
export const POLY = { n: 3 };                                                   // z³ = 1
POLY.r = racines(POLY.n);                                                       // 1, e^{i2π/3}, e^{i4π/3}
POLY.k1 = 24 / POLY.n; POLY.k2 = 2 * POLY.k1;                                   // 8 et 16
check(POLY.r.length === 3 && ceq(cpow(C(-1), POLY.n), C(-1)) && !ceq(cpow(C(-1), POLY.n), C(1)), "polygone-pari : (−1)³ = −1");
check(ceq(cmul(POLY.r[1], cmul(POLY.r[1], POLY.r[1])), C(1)) && ceq(cmul(POLY.r[2], POLY.r[1]), C(1)), "polygone-pari : trois pas de 2π/3 ramènent à 1");
check(POLY.r.every((z, k) => ceq(z, fromPolar(1, POLY.k1 * (k + POLY.n)))), "polygone-pari : k = 3, 4, 5 redonnent k = 0, 1, 2");
export const UNITE = { n: 6 };
UNITE.r = racines(UNITE.n);
UNITE.t = { n: 3, k: 1 };                                                       // le test de l'indice : (e^{iπ/3})³ = −1
UNITE.pas = Q(2, UNITE.n);                                                      // 2π/n, en fraction de π
/** les trois listes du pari : exposant (2 ou rien) et borne haute de k (n − 1 ou n) */
const KN = "<i>k</i>", NN = "<i>n</i>";
export const liste = (deux, haut) => `<i>e</i><sup><i>i</i>${deux ? "2" : ""}${KN}π/${NN}</sup>, ${KN} ∈ {0, …, ${haut === "n-1" ? `${NN} − 1` : NN}}`;
UNITE.opts = [liste(true, "n-1"), liste(false, "n-1"), liste(false, "n")];
{
  // le leurre principal : e^{ikπ/n}, n = 3, k = 1 ; la borne haute : k = n donne e^{iπ}
  const n = 3, z = fromPolar(1, 12 / n);
  check(ceq(cpow(z, n), C(-1)) && !ceq(cpow(z, n), C(1)), "racines-unite : (e^{iπ/3})³ = −1 ≠ 1");
  // le pas π/n : le point de k = 1 n'est jamais solution (z^n = e^{iπ} = −1), et k = n donne e^{iπ} = −1
  check(NS.every((nn) => presque(Math.cos(nn * (PI / nn)), -1)), "racines-unite : (e^{iπ/n})ⁿ = e^{iπ} = −1 ≠ 1");
  check(ceq(fromPolar(1, 12), C(-1)) && ceq(cpow(fromPolar(1, 12), 4), C(1)) && ceq(cpow(fromPolar(1, 12), 3), C(-1)), "racines-unite : k = n donne e^{iπ} = −1");
  check(ceq(fromPolar(1, 24 * UNITE.n / UNITE.n), C(1)) && ceq(UNITE.r[0], C(1)), "racines-unite : z₆ retombe sur z₀");
}
export const J = { k: 8 };                                                      // j = e^{i2π/3}
J.j = fromPolar(1, J.k); J.j2 = cmul(J.j, J.j);
J.somme = cadd(C(1), cadd(J.j, J.j2));                                          // 0
J.jj2 = cadd(J.j, J.j2);                                                        // −1
J.mal = cadd(C(1), C(rscal(-2, cosSin(J.k)[0])));                               // cos(2π/3) pris pour +½ : j + j̄ = 1, total 2
J.diff = cadd(C(1), csub(J.j, cconj(J.j)));                                     // 1 + √3 i : somme et différence confondues
check(ceq(J.j2, cconj(J.j)) && ceq(J.somme, C(0)) && ceq(J.jj2, C(-1)) && ceq(cmul(J.j, cmul(J.j, J.j)), C(1)), "racines-j : j³ = 1, j² = j̄, 1 + j + j² = 0");
check(ceq(J.mal, C(2)) && ceq(J.diff, C(1, R(0, 0, 1))) && new Set([zStr(J.somme), zStr(J.mal), zStr(J.diff)]).size === 3, "racines-j : 0, 2, 1 + √3 i");
check(ceq(csub(J.j, cconj(J.j)), C(0, R(0, 0, 1))), "racines-j : j − j̄ = 2i sin(2π/3) = √3 i");
export const RA = { n: 3, R: 8, Phi: 6 };                                       // z³ = 8i : 8i = 8e^{iπ/2}
RA.a = C(0, RA.R);
RA.rho = Math.round(Math.cbrt(RA.R));                                           // 2
RA.k0 = RA.Phi / RA.n;                                                          // π/6 (en π/12 : 2)
RA.r = Array.from({ length: RA.n }, (_, k) => fromPolar(RA.rho ** 2, RA.k0 + (24 * k) / RA.n));   // 2e^{iπ/6}, 2e^{i5π/6}, 2e^{i3π/2}
RA.fausse = { phiNonDivise: Q(RA.Phi, 12), phi: Q(RA.k0, 12), pas: Q(2, RA.n) };
const racA = (mod, phi) => `${mod}<i>e</i><sup><i>i</i>(${piS(phi)} + ${piS(RA.fausse.pas).replace(/^/, "").replace("2π/3", "2<i>k</i>π/3")})</sup>, <i>k</i> ∈ {${Array.from({ length: RA.n }, (_, k) => k).join(", ")}}`;
RA.opts = [racA(RA.rho, RA.fausse.phi), racA(RA.rho, RA.fausse.phiNonDivise), racA(RA.R, RA.fausse.phiNonDivise)];
check(RA.rho ** RA.n === RA.R && RA.r.every((z) => ceq(cpow(z, RA.n), RA.a)), "racines-a : 2³ = 8 et chaque solution a pour cube 8i");
check(ceq(RA.r[0], C(R(0, 0, 1), 1)) && ceq(RA.r[1], C(R(0, 0, -1), 1)) && ceq(RA.r[2], C(0, -2)), "racines-a : √3 + i, −√3 + i, −2i");
check(ceq(cpow(cscal(RA.rho, ci), 3), C(0, -8)) && !ceq(cpow(cscal(RA.rho, ci), 3), RA.a) && ceq(cpow(cscal(RA.R, ci), 3), C(0, -512)), "racines-a : les leurres donnent −8i et −512i");
check(ceq(cpow(C(0, -2), 3), RA.a), "racines-a : (−2i)³ = 8i");
RA.nom = RA.r.map((z, k) => `${RA.rho}${EK(RA.k0 + (24 * k) / RA.n, "svg")}`);

/* ---------- partie 3 : le calcul trigonométrique ---------- */
export const DEV = {
  ok: (x) => Math.cos(x) ** 3 - 3 * Math.cos(x) * Math.sin(x) ** 2,
  d1: (x) => Math.cos(x) ** 3 + 3 * Math.cos(x) * Math.sin(x) ** 2,
  pc: (x) => Math.cos(x) ** 3,
  dev3: (x) => 4 * Math.cos(x) ** 3 - 3 * Math.cos(x),
  s3: (x) => 3 * Math.sin(x) - 4 * Math.sin(x) ** 3,
  c4: (x) => 8 * Math.cos(x) ** 4 - 8 * Math.cos(x) ** 2 + 1,
  n: 3,
};
check([0.3, 1.1, 2.2].every((x) => presque(DEV.ok(x), Math.cos(3 * x)) && presque(DEV.dev3(x), Math.cos(3 * x)) && presque(DEV.s3(x), Math.sin(3 * x)) && presque(DEV.c4(x), Math.cos(4 * x))), "developper : cos 3x, sin 3x, cos 4x");
check([0.3, 1.1, 2.2].every((x) => !presque(DEV.d1(x), Math.cos(3 * x)) && !presque(DEV.pc(x), Math.cos(3 * x))), "developper : les deux leurres sont faux");
check([0, PI / 2].every((x) => presque(DEV.d1(x), DEV.ok(x)) && presque(DEV.pc(x), DEV.ok(x))), "developper : en 0 et π/2 les trois options valent cos 3x (l'indice teste en π/3)");
DEV.x = Q(1, 3);                                                                // x = π/3
check(presque(DEV.ok(PI / 3), -1) && presque(DEV.d1(PI / 3), 5 / 4) && presque(DEV.pc(PI / 3), 1 / 8) && presque(DEV.dev3(PI / 3), -1), "developper : en π/3 : −1, 5/4, 1/8");
DEV.val = { ok: -1, d1: "5/4", pc: "1/8" };
export const FN = {
  c3x: { nom: "cos 3*x*", f: (x) => Math.cos(3 * x) },
  dev3: { nom: "4cos^{3}*x* − 3cos *x*", f: DEV.dev3 },
};
check([0.2, 1.4, 2.6].every((x) => presque(FN.c3x.f(x), FN.dev3.f(x))), "onde : la courbe posée recouvre cos 3x");

export const MO = { k: 8 };                                                     // θ = 2π/3 : 1 + e^{i2π/3}
MO.z = cadd(C(1), fromPolar(1, MO.k));
MO.arg = argK(MO.z); MO.mod = Math.sqrt(qnum(mod2Q(MO.z)));                     // π/3, 1
MO.faux = { somme: { mod: 1 + 1, arg: MO.k }, arg: MO.k };                      // module 2, argument 2π/3 (somme des modules et des arguments) ; module 1, argument θ
check(MO.arg === 4 && MO.mod === 1 && ceq(MO.z, fromPolar(1, 4)), "moitie : 1 + e^{i2π/3} = e^{iπ/3}");
check(presque(2 * Math.cos(PI / 3), 1) && !ceq(MO.z, cscal(2, fromPolar(1, MO.k))) && !ceq(MO.z, fromPolar(1, MO.k)) && ceq(cscal(2, fromPolar(1, MO.k)), C(-1, R(0, 0, 1))), "moitie : trois valeurs distinctes");
check(ceq(cadd(C(1), fromPolar(1, 8)), cmul(fromPolar(1, 4), C(1))) && ceq(fromPolar(1, 4), cneg(cmul(fromPolar(1, 8), fromPolar(1, 8)))), "moitie : 1 + j = e^{iπ/3} = −j²");
export const MS = { k: 16 };                                                    // θ = 4π/3 : 1 + e^{i4π/3}
MS.z = cadd(C(1), fromPolar(1, MS.k));
MS.arg = argK(MS.z);                                                            // −π/3
MS.demi = fromPolar(1, MS.k / 2);                                               // e^{i2π/3}
MS.coef = 2 * Math.cos(((MS.k / 2) * PI) / 12);                                 // 2cos(2π/3) = −1
MS.fauxArg = -MS.k / 2;                                                         // −2π/3 : −z pris pour z̄
check(MS.arg === -4 && presque(MS.coef, -1) && ceq(MS.z, cneg(MS.demi)) && ceq(MS.z, fromPolar(1, -4)), "moitie-signe : 1 + e^{i4π/3} = −e^{i2π/3} = e^{−iπ/3}");
check(ceq(fromPolar(1, MS.fauxArg), fromPolar(1, MS.k)) && !ceq(fromPolar(1, MS.fauxArg), MS.z) && !ceq(fromPolar(1, MS.k / 2), MS.z), "moitie-signe : e^{−i2π/3} est le second terme, e^{i2π/3} n'est pas la somme");
export const TR = { x: 6, y: 2 };                                               // x = π/2, y = π/6
TR.m = (TR.x + TR.y) / 2; TR.d = (TR.x - TR.y) / 2;                             // π/3, π/6
TR.z = cadd(fromPolar(1, TR.x), fromPolar(1, TR.y));
TR.ok = (x, y) => Math.cos(x) + Math.cos(y) === 0 ? 0 : 2 * Math.cos((x + y) / 2) * Math.cos((x - y) / 2);
TR.mp = (x, y) => 2 * Math.cos((x + y) / 2) * Math.sin((x - y) / 2);          // le leurre : le sinus pris au second facteur
TR.sin = (x, y) => 2 * Math.sin((x + y) / 2) * Math.cos((x - y) / 2);
{
  const xs = [[PI / 2, PI / 6], [0.7, 1.9], [2.3, 0.4]];
  check(xs.every(([x, y]) => presque(TR.ok(x, y), Math.cos(x) + Math.cos(y)) && presque(TR.sin(x, y), Math.sin(x) + Math.sin(y))), "transformation : les deux formules de somme");
  check(xs.every(([x, y]) => !presque(TR.mp(x, y), Math.cos(x) + Math.cos(y)) && !presque(TR.sin(x, y), Math.cos(x) + Math.cos(y))), "transformation : les leurres sont faux");
  const [x, y] = [PI / 2, PI / 6];
  check(presque(TR.ok(x, y), Math.sqrt(3) / 2) && presque(TR.sin(x, y), 1.5) && presque(TR.mp(x, y), 0.5), "transformation : √3/2, 3/2, 1/2");
}
{
  const z = TR.z, m = fromPolar(3, TR.m);
  check(ceq(z, m) && ceq(cscal(1, z), C(R(0, 0, Q(1, 2)), Q(3, 2))), "transformation : e^{iπ/2} + e^{iπ/6} = √3 e^{iπ/3}");
}
TR.cos = rmul(R(2), rmul(cosSin(TR.m)[0], cosSin(TR.d)[0]));                    // 2cos(π/3)cos(π/6) = √3/2
check(rStr(radd(cosSin(TR.x)[0], cosSin(TR.y)[0])) === rStr(TR.cos) && rStr(TR.cos) === "√3/2", "transformation : cos(π/2) + cos(π/6) = 2cos(π/3)cos(π/6) = √3/2");
export const DI = { x: 6, y: 4 };                                               // x = π/2, y = π/3
DI.m = (DI.x + DI.y) / 2; DI.d = (DI.x - DI.y) / 2;                             // 5π/12, π/12
DI.z = csub(fromPolar(1, DI.x), fromPolar(1, DI.y));
DI.ok = (x, y) => [-2 * Math.sin((x - y) / 2) * Math.sin((x + y) / 2), 2 * Math.sin((x - y) / 2) * Math.cos((x + y) / 2)];     // 2i sin d e^{is}
DI.e2 = (x, y) => [2 * Math.sin((x - y) / 2) * Math.cos((x + y) / 2), 2 * Math.sin((x - y) / 2) * Math.sin((x + y) / 2)];       // sans le i
DI.e1 = (x, y) => [Math.cos(x) + Math.cos(y), Math.sin(x) + Math.sin(y)];                                                      // la somme, 2cos d e^{is}
{
  const [x, y] = [PI / 2, PI / 3], z = cnum(DI.z), o = DI.ok(x, y), a = DI.e2(x, y), b = DI.e1(x, y);
  check(presque(o[0], z.x) && presque(o[1], z.y) && presque(o[0], -0.5) && presque(o[1], 1 - Math.sqrt(3) / 2), "difference : i − e^{iπ/3} = −½ + (1 − √3/2)i");
  check(!presque(a[0], z.x) && !presque(b[1], z.y) && presque(Math.hypot(a[0], a[1]), Math.hypot(o[0], o[1])) && !presque(Math.hypot(b[0], b[1]), Math.hypot(o[0], o[1])), "difference : les leurres");
  check(presque(Math.atan2(o[1], o[0]), (11 * PI) / 12) && presque(Math.atan2(b[1], b[0]), (5 * PI) / 12), "difference : arguments 11π/12 et 5π/12");
  check(presque(Math.atan2(o[1], o[0]) - Math.atan2(b[1], b[0]), PI / 2), "difference : la différence est perpendiculaire à la somme");
  check(presque(Math.hypot(...o), 2 * Math.sin(PI / 12)) && presque(Math.sin(PI / 12) > 0, true), "difference : module 2sin(π/12)");
  // cos x − cos y et sin x − sin y ; 1 − e^{iθ}
  check([[0.4, 1.7], [2.2, 0.3]].every(([x, y]) => presque(Math.cos(x) - Math.cos(y), -2 * Math.sin((x + y) / 2) * Math.sin((x - y) / 2)) && presque(Math.sin(x) - Math.sin(y), 2 * Math.cos((x + y) / 2) * Math.sin((x - y) / 2))), "difference : cos x − cos y, sin x − sin y");
  check([0.4, 2.3].every((t) => { const l = [1 - Math.cos(t), -Math.sin(t)], r = [2 * Math.sin(t / 2) * Math.sin(t / 2), -2 * Math.sin(t / 2) * Math.cos(t / 2)]; return presque(l[0], r[0]) && presque(l[1], r[1]); }), "difference : 1 − e^{iθ} = −2i sin(θ/2)e^{iθ/2}");
}
DI.dir = DI.m;                                                                  // la direction de la somme : e^{i5π/12}

/* ---------- partie 4 : le rappel et le retour ---------- */
export const RP = { n: 8 };                                                     // z⁸ = 1
RP.r = racines(RP.n);
RP.pas = Q(2, RP.n);                                                            // π/4
RP.faux = { pas: Q(1, RP.n), nbReel: 2, pasReel: Q(1, 1) };
check(RP.r.length === 8 && RP.r.every((z) => ceq(cpow(z, 8), C(1))) && RP.r.filter((z) => z.im.every((q) => q[0] === 0)).length === 2, "rappel : 8 solutions, deux réelles seulement");
check(presque(8 * PI * RP.faux.pas[0] / RP.faux.pas[1], PI) && presque(RP.n * PI * RP.pas[0] / RP.pas[1], 2 * PI), "rappel : huit pas de π/4 font 2π ; huit pas de π/8 ne font que π");
export const U = { u: C(1, R(2, 0, -1)), k: 1 };                                // u = 1 + (2 − √3) i = (√6 − √2)e^{iπ/12}
U.mod2 = cmodNum(U.u) ** 2; U.rho = Math.sqrt(U.mod2);
U.arg = argK(U.u);
check(U.arg === 1 && presque(U.rho, Math.sqrt(6) - Math.sqrt(2)) && presque(U.mod2, 8 - 4 * Math.sqrt(3)), "retour : u = (√6 − √2)e^{iπ/12}");
check(presque(Math.tan(PI / 12), 2 - Math.sqrt(3)), "retour : tan(π/12) = 2 − √3");
/** uⁿ : { x, y } */
export const up = (n) => ({ x: U.rho ** n * Math.cos((n * PI) / 12), y: U.rho ** n * Math.sin((n * PI) / 12) });
export const SPIR = Array.from({ length: 13 }, (_, k) => up(k));
U.pas = 12;                                                                     // π = 12 × π/12
U.mult = { demi: 2 * U.pas, bon: U.pas, tiers: U.pas / 2 };                     // 24, 12, 6
check(Array.from({ length: 49 }, (_, n) => n).every((n) => (n % U.mult.bon === U.mult.tiers) === (Math.abs(up(n).x) < 1e-6 * U.rho ** n)), "retour : uⁿ imaginaire pur ⇔ n = 12k + 6");
check(Array.from({ length: 49 }, (_, n) => n).every((n) => (Math.abs(up(n).y) < 1e-6 * U.rho ** n) === (n % U.mult.bon === 0)), "retour : uⁿ réel ⇔ n multiple de 12");
check(Math.abs(up(6).x) < 1e-9 && up(6).y > 0 && up(12).x < 0 && presque(up(12).x, -(U.rho ** 12)) && presque(U.rho ** 12, 1.5166, 1e-3), "retour : u⁶ imaginaire pur, u¹² ≈ −1,52");
check(!Array.from({ length: 25 }, (_, n) => n).filter((n) => n % 12 === 0).every((n) => n % 24 === 0), "retour : les multiples de 24 ne sont qu'une partie des multiples de 12");

/* ---------- partie 5 : composer ---------- */
export const CR = { a: ci, a2: C(2), M: C(2) };                                 // z′ = iz, z″ = 2z′
CR.M1 = cmul(CR.a, CR.M); CR.M2 = cmul(CR.a2, CR.M1);                           // 2i, 4i
check(ceq(CR.M1, C(0, 2)) && ceq(CR.M2, C(0, 4)) && ceq(cmul(CR.a2, CR.a), C(0, 2)) && ceq(cmul(cmul(CR.a2, CR.a), CR.M), CR.M2), "composee-regle : z″ = 2iz, M(2) → 2i → 4i");
export const RR = { A: C(2), k1: 4, k2: -4 };                                   // r₁ : O, π/3 ; r₂ : A(2), −π/3
RR.g = (z) => cadd(cmul(fromPolar(1, RR.k2), csub(cmul(fromPolar(1, RR.k1), z), RR.A)), RR.A);                  // r₂ ∘ r₁
RR.v = csub(RR.A, cmul(RR.A, fromPolar(1, RR.k2)));                             // 2 − 2e^{−iπ/3}
RR.faux = { sens: csub(RR.A, cmul(RR.A, fromPolar(1, RR.k1))), nul: C(0) };     // 2 − 2e^{iπ/3} ; 0
RR.O1 = cmul(fromPolar(1, RR.k1), C(0)); RR.O2 = RR.g(C(0)); RR.A1 = cmul(fromPolar(1, RR.k1), RR.A); RR.A2 = RR.g(RR.A);
check(ceq(RR.v, C(1, R(0, 0, 1))) && ceq(RR.g(C(0)), RR.v) && ceq(RR.g(C(5, 1)), cadd(C(5, 1), RR.v)) && ceq(RR.A2, C(3, R(0, 0, 1))) && ceq(RR.A1, C(1, R(0, 0, 1))), "composee-rot : translation de vecteur 1 + √3 i");
check(ceq(RR.faux.sens, C(1, R(0, 0, -1))) && !ceq(RR.faux.sens, RR.v) && !ceq(RR.faux.nul, RR.v) && !ceq(RR.faux.nul, RR.faux.sens), "composee-rot : trois vecteurs distincts");
check(RR.k1 + RR.k2 === 0 && ceq(cmul(fromPolar(1, RR.k2), fromPolar(1, RR.k1)), C(1)), "composee-rot : les angles s'annulent");
export const CT = { a: ci, b: C(2) };                                           // t ∘ r : z″ = iz + 2
CT.w = cdiv(CT.b, csub(C(1), CT.a));                                            // 2/(1 − i) = 1 + i
CT.ex = { a: C(2), b: C(3) };                                                   // z″ = 2z + 3
CT.ex.w = cdiv(CT.ex.b, csub(C(1), CT.ex.a));                                   // −3
check(ceq(CT.w, C(1, 1)) && ceq(cadd(cmul(CT.a, CT.w), CT.b), CT.w) && ceq(cadd(cmul(CT.a, C(0)), CT.b), CT.b), "composee-trans : centre 1 + i, O n'est pas fixe");
check(ceq(cadd(cmul(CT.a, cadd(CT.w, cmul(CT.a, C(0)))), C(0)), cmul(CT.a, CT.w)) && ceq(cadd(cmul(CT.a, csub(C(0), CT.w)), CT.w), C(2)), "composee-trans : la rotation de centre 1 + i envoie O sur 2");
check(ceq(CT.ex.w, C(-3)) && ceq(cadd(cmul(CT.ex.a, CT.ex.w), CT.ex.b), CT.ex.w), "composee-trans : z″ = 2z + 3 a pour centre −3");
export const CH = { w: C(1), k: -2, a1: ci };                                   // h : Ω(1), −2 ; r : Ω, π/2
CH.a = cscal(CH.k, CH.a1);                                                      // −2i
CH.b = cmul(csub(C(1), CH.a), CH.w);                                            // (1 − a)·1 = 1 + 2i
CH.f = (z) => cadd(cmul(CH.a, z), CH.b);
CH.Mz = C(2); CH.M2 = CH.f(CH.Mz);                                              // 1 − 2i
CH.faux = { signe: cscal(2, CH.a1), somme: cadd(C(CH.k), CH.a1) };              // 2i ; −2 + i
CH.arg = argK(CH.a); CH.rap = mod(CH.a);                                        // −π/2, 2
check(ceq(CH.a, C(0, -2)) && ceq(CH.b, C(1, 2)) && ceq(CH.M2, C(1, -2)) && CH.arg === -6 && CH.rap === 2, "composee-homo : −2i, 1 + 2i, M″(1 − 2i)");
check(ceq(CH.f(CH.w), CH.w) && ceq(cscal(2, cmul(fromPolar(1, CH.arg), C(1))), CH.a), "composee-homo : Ω fixe, −2i = 2e^{−iπ/2}");
check(ceq(CH.faux.signe, C(0, 2)) && ceq(CH.faux.somme, C(-2, 1)) && new Set([zStr(CH.a), zStr(CH.faux.signe), zStr(CH.faux.somme)]).size === 3, "composee-homo : trois coefficients distincts");
CH.ex = { h: C(2), a: ci, w: C(1) };                                            // h : O, rapport 2 ; r : centre 1, π/2
CH.ex.A = cmul(CH.ex.a, CH.ex.h);                                               // 2i
CH.ex.B = cadd(C(1), cneg(cmul(CH.ex.a, C(1))));                                // 1 − i
CH.ex.om = cdiv(CH.ex.B, csub(C(1), CH.ex.A));                                  // (3 + i)/5
check(ceq(CH.ex.A, C(0, 2)) && ceq(CH.ex.B, C(1, -1)) && ceq(CH.ex.om, C(Q(3, 5), Q(1, 5))) && ceq(cadd(cmul(CH.ex.A, CH.ex.om), CH.ex.B), CH.ex.om), "composee-homo : z″ = 2iz + 1 − i, centre (3 + i)/5");
export const CP = { A: C(1, 3), B: C(3, 1), th: 6 };                            // rotation d'angle π/2 qui envoie B sur A
CP.i = fromPolar(1, CP.th);
CP.P = cdiv(csub(CP.A, cmul(CP.i, CP.B)), csub(C(1), CP.i));                    // (a − ib)/(1 − i)
CP.fausse = cdiv(csub(CP.B, cmul(CP.i, CP.A)), csub(C(1), CP.i));               // b − p = i(a − p)
CP.const = cadd(CP.B, cmul(CP.i, CP.A));                                        // a = i(b − p)
check(ceq(CP.P, C(1, 1)) && ceq(csub(CP.A, CP.P), cmul(CP.i, csub(CP.B, CP.P))) && mod(csub(CP.A, CP.P)) === 2 && mod(csub(CP.B, CP.P)) === 2, "centre-deux-points : p = 1 + i, PA = PB = 2");
check(ceq(CP.fausse, C(3, 3)) && ceq(csub(CP.B, CP.fausse), cmul(CP.i, csub(CP.A, CP.fausse))) && ceq(CP.const, C(0, 2)) && ceq(CP.A, cmul(CP.i, csub(CP.B, CP.const))), "centre-deux-points : les centres des deux leurres (3 + 3i et 2i)");
check(new Set([zStr(CP.P), zStr(CP.fausse), zStr(CP.const)]).size === 3, "centre-deux-points : trois centres distincts");
check(ceq(cdiv(cadd(CP.A, cmul(CP.i, CP.B)), cadd(C(1), CP.i)), CP.fausse), "centre-deux-points : a − p = −i(b − p) donne le centre de b − p = i(a − p) : la même relation, écartée");
check(ceq(cscal(Q(1, 2), cadd(cadd(CP.A, CP.B), cmul(CP.i, csub(CP.A, CP.B)))), CP.P), "centre-deux-points : 2p = a + b + (a − b)i");

/* ---------- partie 6 : angles et barycentre ---------- */
export const AD = { A: C(-1), B: C(3) };                                        // (z + 1)/(z − 3) imaginaire pur
AD.c = cscal(Q(1, 2), cadd(AD.A, AD.B)); AD.r = dist(AD.A, AD.B) / 2;           // centre 1, rayon 2
AD.Ms = [C(R(1, 1), R(0, 1)), C(R(1, -1), R(0, 1)), C(R(1, 0, 1), -1)];          // 1 + 2e^{iπ/4}, 1 + 2e^{i3π/4}, 1 + 2e^{−iπ/6}
AD.q = (z) => { const a = cn(csub(z, AD.A)), b = cn(csub(z, AD.B)), d = b.x * b.x + b.y * b.y; return { x: (a.x * b.x + a.y * b.y) / d, y: (a.y * b.x - a.x * b.y) / d }; };
check(ceq(AD.c, C(1)) && AD.r === 2 && AD.Ms.every((m) => presque(dist(m, AD.c), 2) && presque(AD.q(m).x, 0) && Math.abs(AD.q(m).y) > 0.1), "angle-droit : trois points du cercle de diamètre [AB], quotient imaginaire pur");
check(AD.Ms.every((m) => Math.abs(cn(m).x - 1) > 0.1 && Math.abs(cn(m).y) > 0.1), "angle-droit : aucun point sur la médiatrice ni sur la droite (AB)");
check(presque(AD.q(cscal(1, C(1))).x, -1) && presque(AD.q(C(1)).y, 0) && presque(AD.q(C(1, 2)).y, -1), "angle-droit : au milieu le quotient vaut −1 ; en 1 + 2i, −i");
AD.eq = AD.Ms.map((m) => { const a = cn(csub(AD.A, m)), b = cn(csub(AD.B, m)); return [Math.atan2(a.y, a.x), Math.atan2(b.y, b.x)]; });
export const CC = { A: C(-1), B: C(1, 2), C: C(3), D: C(1, -2), E: C(2, 2) };    // quatre points sur le cercle de centre 1, rayon 2
const qt = (a, b, p) => cdiv(csub(a, p), csub(b, p));
CC.qc = qt(CC.A, CC.B, CC.C); CC.qd = qt(CC.A, CC.B, CC.D);                     // 1 + i ; (1 + i)/2
CC.rap = cdiv(CC.qd, CC.qc);                                                    // 1/2
check(ceq(CC.qc, C(1, 1)) && ceq(CC.qd, C(Q(1, 2), Q(1, 2))) && ceq(CC.rap, C(Q(1, 2))) && [CC.A, CC.B, CC.C, CC.D].every((z) => presque(dist(z, C(1)), 2)), "cocyclique : quotients 1 + i et (1 + i)/2, rapport ½");
check(!rzero(cdiv(qt(CC.A, CC.B, CC.E), CC.qc).im), "cocyclique : E n'est pas sur le cercle, le rapport n'est pas réel");
check(presque(Math.atan2(cim(CC.qc), cre(CC.qc)), PI / 4) && presque(Math.atan2(cim(CC.qd), cre(CC.qd)), PI / 4), "cocyclique : angles π/4 en C et en D");
CC.arcs = [CC.C, CC.D].map((p) => { const a = cn(csub(CC.A, p)), b = cn(csub(CC.B, p)); return [Math.atan2(b.y, b.x), Math.atan2(a.y, a.x)]; });   // de CB à CA
check(CC.arcs.every(([a0, a1]) => presque(a1 - a0, PI / 4)), "cocyclique : les arcs mesurent π/4");
export const BA = { A: C(0, 2), B: C(4), pa: 1, pb: 3 };                        // G : (A, 1), (B, 3)
BA.g = cscal(Q(1, BA.pa + BA.pb), cadd(cscal(BA.pa, BA.A), cscal(BA.pb, BA.B)));// 3 + ½i
BA.faux = { echange: cscal(Q(1, BA.pa + BA.pb), cadd(cscal(BA.pb, BA.A), cscal(BA.pa, BA.B))), moitie: cscal(Q(1, 2), cadd(cscal(BA.pa, BA.A), cscal(BA.pb, BA.B))) };
BA.somme = BA.pa + BA.pb;
check(ceq(BA.g, C(3, Q(1, 2))) && ceq(cadd(csub(BA.A, BA.g), cscal(BA.pb, csub(BA.B, BA.g))), C(0)) && ceq(csub(BA.g, BA.A), cscal(Q(BA.pb, BA.somme), csub(BA.B, BA.A))), "barycentre : g = 3 + ½i, AG = ¾AB");
check(ceq(BA.faux.echange, C(1, Q(3, 2))) && ceq(BA.faux.moitie, C(6, 1)) && new Set([zStr(BA.g), zStr(BA.faux.echange), zStr(BA.faux.moitie)]).size === 3, "barycentre : 1 + (3/2)i et 6 + i");
check(ceq(cscal(Q(1, 3), cadd(C(1), cadd(J.j, J.j2))), C(0)), "barycentre : le centre du triangle des racines cubiques est O");

/* ---------- partie 7 : au bac ---------- */
/** SM 2021, exercice 2 : a = 1 + 3i, b = −2, c = 2 (la figure du sujet n'existe pas : on la trace pour ces valeurs) */
export const B21 = { a: C(1, 3), b: C(-2), c: C(2) };
const i2 = (z) => cmul(ci, z);
B21.p = cscal(Q(1, 2), cadd(cadd(B21.b, B21.a), i2(csub(B21.a, B21.b))));       // 2p = b + a + (a − b)i
B21.q = cscal(Q(1, 2), cadd(cadd(B21.c, B21.a), i2(csub(B21.c, B21.a))));       // 2q = c + a + (c − a)i
B21.d = cscal(Q(1, 2), cadd(B21.b, B21.c));
B21.k = cadd(B21.a, cscal(Q(1, 2), i2(csub(B21.c, B21.b))));                    // k = a + (i/2)(c − b)
B21.qd = cdiv(csub(B21.p, B21.d), csub(B21.q, B21.d));                          // i
B21.qk = cdiv(csub(B21.p, B21.k), csub(B21.q, B21.k));                          // −i
B21.rap = cdiv(B21.qk, B21.qd);                                                 // −1
B21.E = csub(cscal(2, B21.p), B21.b); B21.F = csub(cscal(2, B21.q), B21.c);
B21.mal = csub(B21.qk, B21.qd);                                                 // −2i : le leurre « deux quotients égaux »
check(ceq(B21.p, C(-2, 3)) && ceq(B21.q, C(3, 2)) && ceq(B21.d, C(0)) && ceq(B21.k, C(1, 5)) && ceq(B21.qd, ci) && ceq(B21.qk, cneg(ci)) && ceq(B21.rap, C(-1)), "bac 2021 : p, q, d, k et les quotients");
check(ceq(cscal(Q(1, 2), cadd(B21.E, B21.F)), B21.k) && ceq(B21.mal, C(0, -2)) && !ceq(B21.mal, C(0)), "bac 2021 : K milieu de [EF], le leurre −2i ≠ 0");
check(ceq(cmul(ci, cscal(2, csub(B21.q, B21.d))), cscal(2, csub(B21.p, B21.d))) && ceq(cmul(ci, cscal(2, csub(B21.p, B21.k))), cscal(2, csub(B21.q, B21.k))), "bac 2021 : le cas général, i × 2(q − d) = 2(p − d)");
B21.c2 = cscal(Q(1, 2), cadd(B21.p, B21.q));                                    // centre du cercle de diamètre [PQ]
B21.r2 = dist(B21.p, B21.q) / 2;
check(presque(dist(B21.d, B21.c2), B21.r2) && presque(dist(B21.k, B21.c2), B21.r2) && presque(B21.r2, Math.sqrt(26) / 2), "bac 2021 : D et K sur le cercle de diamètre [PQ]");
check(ceq(B21.d, C(0)) && B21.d.re[0][0] === 0, "bac 2021 : D est l'origine");
/** SM 2024 rattrapage, exercice 3, partie II : m = 1 pour la figure, k = −2 */
export const B24 = { m: C(1), k: -2, mR: C(1) };
B24.z1 = B24.m; B24.z2 = cmul(C(1, 1), B24.m);
B24.z3 = cadd(B24.z2, cmul(fromPolar(1, -6), csub(C(0), B24.z2)));              // rotation de centre M₂, d'angle −π/2, de O
B24.z4 = cscal(B24.k, B24.m);
B24.coef = { ok: C(0, 2), sens: C(2), const: C(-1, 1) };                        // z₃ = 2im, 2m, (−1 + i)m
B24.faux = { sens: cadd(B24.z2, cmul(fromPolar(1, 6), csub(C(0), B24.z2))), const: cmul(ci, B24.z2) };
check(ceq(B24.z2, C(1, 1)) && ceq(B24.z3, C(0, 2)) && ceq(B24.z3, cmul(B24.coef.ok, B24.m)) && ceq(B24.z4, C(-2)), "bac 2024 : z₂ = (1 + i)m, z₃ = 2im, z₄ = km");
check(ceq(B24.faux.sens, C(2)) && ceq(B24.faux.const, C(-1, 1)) && ceq(B24.faux.sens, cmul(B24.coef.sens, B24.m)) && ceq(B24.faux.const, cmul(B24.coef.const, B24.m)), "bac 2024 : les leurres 2m et (−1 + i)m");
B24.f2 = cdiv(csub(C(0, 2), B24.z1), csub(C(0, 2), B24.z2));                    // (2i − 1)/(i − 1) = (3 − i)/2
B24.f2faux = { sansDiv: cmul(csub(C(0, 2), B24.z1), cconj(csub(C(0, 2), B24.z2))), renverse: cdiv(csub(C(0, 2), B24.z2), csub(C(0, 2), B24.z1)) };
check(ceq(B24.f2, C(Q(3, 2), Q(-1, 2))) && ceq(B24.f2faux.sansDiv, C(3, -1)) && ceq(B24.f2faux.renverse, C(Q(3, 5), Q(1, 5))), "bac 2024 : (3 − i)/2, 3 − i, (3 + i)/5");
/** R(k) = ((3k − 4) − i(k + 2))/(2(k − 1)) : le produit du sujet, en k réel (≠ 1) */
export const Rk = (k) => { const a = [(k - 1), -1], b = [3 / 2, -1 / 2], den = k - 1; const r = [(a[0] * b[0] - a[1] * b[1]) / den, (a[0] * b[1] + a[1] * b[0]) / den]; return { x: r[0], y: r[1] }; };
check([-2, 0.5, 3].every((k) => presque(Rk(k).x, (3 * k - 4) / (2 * (k - 1))) && presque(Rk(k).y, -(k + 2) / (2 * (k - 1)))), "bac 2024 : R(k) = ((3k − 4) − i(k + 2))/(2(k − 1))");
check(presque(Rk(-2).y, 0) && presque(Rk(-2).x, 5 / 3) && presque(Rk(4 / 3).x, 0) && !presque(Rk(-2).x ** 2 + Rk(-2).y ** 2, 1), "bac 2024 : R réel ⇔ k = −2, R(−2) = 5/3, imaginaire pur en 4/3, |R(−2)| ≠ 1");
B24.NA = cdiv(csub(C(0, 2), B24.z1), csub(B24.z2, B24.z1));                      // (z₃ − z₁)/(z₂ − z₁) = 2 + i
check(ceq(B24.NA, C(2, 1)) && cim(B24.NA) !== 0, "bac 2024 : M₁, M₂, M₃ non alignés (2 + i)");
/** le cercle par trois points, et le test du quatrième (numérique) */
export function cercle3(a, b, c) {
  a = cn(a); b = cn(b); c = cn(c);
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y));
  const ux = ((a.x ** 2 + a.y ** 2) * (b.y - c.y) + (b.x ** 2 + b.y ** 2) * (c.y - a.y) + (c.x ** 2 + c.y ** 2) * (a.y - b.y)) / d;
  const uy = ((a.x ** 2 + a.y ** 2) * (c.x - b.x) + (b.x ** 2 + b.y ** 2) * (a.x - c.x) + (c.x ** 2 + c.y ** 2) * (b.x - a.x)) / d;
  return { c: { x: ux, y: uy }, r: Math.hypot(a.x - ux, a.y - uy) };
}
B24.cercle = cercle3(B24.z1, B24.z2, B24.z3);
check(presque(B24.cercle.c.x, -0.5) && presque(B24.cercle.c.y, 0.5) && presque(B24.cercle.r, Math.sqrt(10) / 2) && presque(dist(B24.z4, B24.cercle.c), B24.cercle.r), "bac 2024 : k = −2, les quatre points sur le cercle de centre −½ + ½i, de rayon √10/2");
check(!presque(dist(cscal(3, B24.m), B24.cercle.c), B24.cercle.r), "bac 2024 : k = 3 ne convient pas");

/** SM 2025 normale, exercice 2, partie II, question 1 a) : a = 1, λ = 2 pour la figure ; 1/h = 1/a + 1/b */
export const B25 = { a: C(1), l: 2 };
B25.b = cmul(C(0, B25.l), B25.a);
B25.h = cdiv(cmul(B25.a, B25.b), cadd(B25.a, B25.b));
B25.q = cdiv(B25.h, csub(B25.b, B25.a));
check(ceq(B25.h, C(Q(4, 5), Q(2, 5))) && ceq(B25.q, C(Q(0), Q(-B25.l, B25.l ** 2 + 1))), "bac 2025 : h = (4 + 2i)/5 et h/(b − a) = −λi/(λ² + 1)");
{ // l'équerre en H, entre (OH) et (AB)
  const H = cn(B25.h), s = 0.11 / Math.sqrt(5), u = { x: -2 * s, y: -s }, v = { x: -s, y: 2 * s }, plus = (...w) => w.reduce((p, q) => ({ x: p.x + q.x, y: p.y + q.y }), H);
  B25.eq = [[plus(u), plus(u, v)], [plus(u, v), plus(v)]];
}

/* ---------- partie 8 : le bilan ---------- */
export const Q1 = { rap: 2 };                                                   // la copie : le quotient de quotients vaut 2, réel
export const Q2 = { w: ci, k: 3 };                                              // z′ − i = 3i(z − i)
Q2.coef = cscal(Q2.k, Q2.w);
check(ceq(Q2.coef, C(0, 3)) && argK(Q2.coef) === 6 && mod(Q2.coef) === 3 && ceq(cadd(cmul(Q2.coef, cadd(Q2.w, C(0))), cneg(cmul(Q2.coef, Q2.w))), C(0)), "q2 : 3i = 3e^{iπ/2}");
check(ceq(cmul(Q2.coef, Q2.w), C(-3)) && !ceq(cmul(Q2.coef, Q2.w), Q2.w), "q2 : le leurre « centre O » enverrait i sur −3 ≠ i");
export const Q4 = { k: 18 };                                                    // θ = 3π/2
Q4.demi = Q4.k / 2;                                                             // 3π/4
Q4.z = cadd(C(1), fromPolar(1, Q4.k));
Q4.coef = 2 * Math.cos((Q4.demi * PI) / 12);                                    // 2cos(3π/4) = −√2
Q4.ok = argK(Q4.z);                                                             // −π/4
Q4.faux = { modUn: fromPolar(2, Q4.demi), modDeux: fromPolar(4, Q4.demi) };
check(ceq(Q4.z, C(1, -1)) && Q4.ok === -3 && presque(Q4.coef, -Math.SQRT2) && ceq(Q4.z, cneg(cscal(1, fromPolar(2, Q4.demi)))), "q4 : 1 + e^{i3π/2} = 1 − i = √2e^{−iπ/4}");
check(!ceq(Q4.faux.modUn, Q4.z) && !ceq(Q4.faux.modDeux, Q4.z) && !ceq(Q4.faux.modUn, Q4.faux.modDeux) && ceq(Q4.faux.modUn, C(-1, 1)), "q4 : trois valeurs distinctes");
check(ceq(cmul(fromPolar(1, 18 / 2), cscal(1, C(1))), fromPolar(1, 9)) && presque(mod(cscal(1, C(1))) + mod(fromPolar(1, Q4.k)), 2), "q4 : la somme des modules vaut 2, le module de la somme √2");
Q4.alignes = { A: C(0), B: C(1), C: C(2), D: C(3) };
Q4.alignes.rap = cdiv(qt(Q4.alignes.A, Q4.alignes.B, Q4.alignes.D), qt(Q4.alignes.A, Q4.alignes.B, Q4.alignes.C));
check(ceq(Q4.alignes.rap, C(Q(3, 4))), "q1 : quatre points alignés donnent un rapport réel ¾ sans cercle");

/* ---------- les listes fermées de la scène `plan` ---------- */
/** les fenêtres : x0, x1, y0, y1 (la scène garde le repère orthonormé) */
export const VUES = {
  u: { x0: -2.1, x1: 2.4, y0: -1.7, y1: 1.8 },
  r2: { x0: -2.6, x1: 2.6, y0: -2.6, y1: 2.6 },
  sp: { x0: -1.8, x1: 1.8, y0: -1.8, y1: 1.8 },
  tr: { x0: -2.5, x1: 5, y0: -1.6, y1: 4.8 },
  cr: { x0: -1.6, x1: 4.8, y0: -1.4, y1: 2.8 },
  ct: { x0: -1.6, x1: 3.4, y0: -1.4, y1: 2.4 },
  ch: { x0: -1.6, x1: 3.6, y0: -2.8, y1: 1.6 },
  cp: { x0: -1.4, x1: 4.4, y0: -1.2, y1: 4 },
  med: { x0: -3.5, x1: 5.5, y0: -3.2, y1: 3.4 },
  bar: { x0: -1.2, x1: 5.2, y0: -1.2, y1: 3.2 },
  b21: { x0: -3, x1: 4.5, y0: -1, y1: 6.5 },
  b25: { x0: -0.9, x1: 1.9, y0: -0.4, y1: 2.3 },
  b24: { x0: -2.6, x1: 1.8, y0: -1.4, y1: 2.6 },
};
const e = (k, mode = "svg") => expStr(k, mode);
const P = (z, nom = "", g = 1, pos = "r") => ({ z, nom, g, pos });
/** les points : { z, nom, g, pos, noms: [[g, nom]] } ; g : le groupe (le point paraît quand pv ≥ g) */
const polyPts = (n) => racines(n).map((z) => P(z, "", 1, "r"));
const polySegs = (n, g = 1) => (n === 2 ? [{ a: racines(2)[0], b: racines(2)[1], g, cls: "k-ink" }] : racines(n).map((z, k, t) => ({ a: z, b: t[(k + 1) % n], g, cls: "k-ink" })));
const zn = (k) => `*z*_{${k}}`;
export const PTS = {
  z3: [P(POLY.r[0], "1", 1, "dr"), P(POLY.r[1], e(POLY.k1), 2, "ul"), P(POLY.r[2], e(POLY.k2), 3, "dl")],
  z6: UNITE.r.map((z, k) => ({ ...P(z, k === 0 ? "1" : zn(k), k === 0 ? 1 : k + 1, ["dr", "ur", "ul", "l", "dl", "dr"][k]), ...(k === 0 ? { noms: [[2, zn(0)], [7, `${zn(6)} = ${zn(0)}`]] } : {}) })),
  j: [P(C(1), "1", 1, "dr"), P(J.j, `*j* = ${e(J.k)}`, 1, "ul"), P(J.j2, "*j*^{2}", 1, "dl"), P(J.jj2, `*j* + *j*^{2} = ${S(J.jj2)}`, 2, "dl"), P(C(0), "", 3)],
  a: [P(RA.r[0], RA.nom[0], 3, "ur"), P(RA.r[1], RA.nom[1], 4, "ul"), P(RA.r[2], RA.nom[2], 5, "dr")],
  mo1: [P(C(1), "1", 1, "dr"), P(fromPolar(1, MO.k), e(MO.k), 1, "ul"), P(MO.z, e(MO.arg), 2, "ur")],
  ms1: [P(C(1), "1", 1, "ur"), P(fromPolar(1, MS.k), e(MS.k), 1, "dl"), P(MS.z, e(MS.arg), 2, "dr"), P(MS.demi, e(MS.k / 2), 3, "ul")],
  tr1: [P(fromPolar(1, TR.x), e(TR.x), 1, "ul"), P(fromPolar(1, TR.y), e(TR.y), 1, "dr"), P(TR.z, `√3${e(TR.m)}`, 2, "ur")],
  di1: [P(fromPolar(1, DI.x), e(DI.x), 1, "ul"), P(fromPolar(1, DI.y), e(DI.y), 1, "r"), P(DI.z, "*i* − " + e(DI.y), 3, "u"), P(fromPolar(1, DI.m), e(DI.m), 4, "uur")],
  z8: RP.r.map((z) => P(z, "", 2, "r")),
  a0: [P(C(1), "A_{0}", 1, "dr")],
  cr0: [P(CR.M, "*M*(2)", 1, "dr"), P(CR.M1, "*M*′(2*i*)", 2, "ul"), P(CR.M2, "*M*″(4*i*)", 3, "ul")],
  rr: [P(C(0), "", 1), P(RR.A, `*A*(2)`, 1, "dr")],
  ct: [P(CT.w, S(CT.w), 2, "ur")],
  ch: [P(CH.w, `Ω(${S(CH.w)})`, 1, "ul"), P(CH.Mz, `*M*(${S(CH.Mz)})`, 1, "ur"), P(CH.M2, `*M*″(${S(CH.M2)})`, 3, "dr")],
  cp: [P(CP.A, `*A*(${S(CP.A)})`, 1, "r"), P(CP.B, `*B*(${S(CP.B)})`, 1, "dr"), P(CP.P, `*P*(${S(CP.P)})`, 2, "dr")],
  ad: [P(AD.A, `*A*(${S(AD.A)})`, 1, "ul"), P(AD.B, `*B*(${S(AD.B)})`, 1, "ur"), ...AD.Ms.map((m, i) => P(m, "*M*", 2 + i, ["ur", "ul", "dr"][i]))],
  cc: [P(CC.A, `*A*`, 1, "ul"), P(CC.B, `*B*`, 1, "ur"), P(CC.C, `*C*`, 1, "dr"), P(CC.D, `*D*`, 1, "dr")],
  bar: [P(BA.A, `*A*(${S(BA.A)})`, 1, "ul"), P(BA.B, `*B*(${S(BA.B)})`, 1, "ur"), P(BA.g, `*G*`, 2, "u")],
  b21a: [P(B21.a, "*A*", 1, "ur"), P(B21.b, "*B*", 1, "ul"), P(B21.c, "*C*", 1, "ur")],
  b21b: [P(B21.a, "*A*", 1, "ur"), P(B21.b, "*B*", 1, "ul"), P(B21.c, "*C*", 1, "ur"), P(B21.d, "*D*", 2, "dl"), P(B21.p, "*P*", 2, "ul"), P(B21.q, "*Q*", 2, "ur")],
  b21c: [P(B21.a, "*A*", 1, "ur"), P(B21.b, "*B*", 1, "ul"), P(B21.c, "*C*", 1, "ur"), P(B21.d, "*D*", 1, "dl"), P(B21.p, "*P*", 1, "ul"), P(B21.q, "*Q*", 1, "ur"), P(B21.k, "*K*", 2, "ur")],
  b25: [P(B25.a, "*A*", 1, "ur"), P(B25.b, "*B*", 1, "ur"), P(B25.h, "*H*", 2, "ur")],
  b24a: [P(B24.z1, "*M*_{1}", 1, "ur"), P(B24.z2, "*M*_{2}", 1, "ur")],
  b24b: [P(B24.z1, "*M*_{1}", 1, "ur"), P(B24.z2, "*M*_{2}", 1, "ur"), P(B24.z3, "*M*_{3}", 1, "ur")],
  b24c: [P(B24.z1, "*M*_{1}", 1, "ur"), P(B24.z2, "*M*_{2}", 1, "ur"), P(B24.z3, "*M*_{3}", 1, "ur"), P(B24.z4, "*M*_{4}", 2, "dl")],
};
NS.forEach((n) => { PTS[`r${n}`] = polyPts(n); });
/** les segments : { a, b, g, cls, dash, fl } */
const ray = (z, g = 1, o = {}) => ({ a: C(0), b: z, g, cls: "k-dim", ...o });
export const SEGS = {
  z3: polySegs(3, 4),
  z6: polySegs(6, 8),
  j: [ray(J.j), ray(J.j2), { a: J.j, b: J.jj2, g: 2, cls: "k-ink", dash: "5 6" }, { a: J.j2, b: J.jj2, g: 2, cls: "k-ink", dash: "5 6" }, { a: C(1), b: J.j, g: 1, cls: "k-ink" }, { a: J.j, b: J.j2, g: 1, cls: "k-ink" }, { a: J.j2, b: C(1), g: 1, cls: "k-ink" }],
  a: RA.r.map((z, k, t) => ({ a: z, b: t[(k + 1) % t.length], g: 6, cls: "k-ink" })),
  mo1: [ray(C(1)), ray(fromPolar(1, MO.k)), { a: C(1), b: MO.z, g: 2, cls: "k-ink" }, { a: fromPolar(1, MO.k), b: MO.z, g: 2, cls: "k-ink" }, ray(MO.z, 2, { cls: "k-a" })],
  ms1: [ray(C(1)), ray(fromPolar(1, MS.k)), { a: C(1), b: MS.z, g: 2, cls: "k-ink" }, { a: fromPolar(1, MS.k), b: MS.z, g: 2, cls: "k-ink" }, ray(MS.z, 2, { cls: "k-a" }), ray(MS.demi, 3, { dash: "5 6" })],
  tr1: [ray(fromPolar(1, TR.x)), ray(fromPolar(1, TR.y)), { a: fromPolar(1, TR.x), b: TR.z, g: 2, cls: "k-ink" }, { a: fromPolar(1, TR.y), b: TR.z, g: 2, cls: "k-ink" }, ray(TR.z, 2, { cls: "k-a" })],
  di1: [ray(fromPolar(1, DI.x)), ray(fromPolar(1, DI.y)), { a: fromPolar(1, DI.y), b: fromPolar(1, DI.x), g: 2, cls: "k-ink" }, ray(DI.z, 3, { cls: "k-a" }), ray(fromPolar(1, DI.m), 4, { dash: "5 6" })],
  z8: polySegs(8, 2),
  cr: [{ a: C(0), b: RR.v, g: 2, cls: "k-a", fl: 1 }, { a: RR.A, b: RR.A2, g: 2, cls: "k-a", fl: 1 }],
  ad: AD.Ms.flatMap((m, i) => [{ a: AD.A, b: m, g: 2 + i, cls: "k-dim", dash: "5 6" }, { a: AD.B, b: m, g: 2 + i, cls: "k-dim", dash: "5 6" }]),
  cc: [{ a: CC.C, b: CC.A, g: 1, cls: "k-dim" }, { a: CC.C, b: CC.B, g: 1, cls: "k-dim" }, { a: CC.D, b: CC.A, g: 1, cls: "k-dim" }, { a: CC.D, b: CC.B, g: 1, cls: "k-dim" }],
  bar: [{ a: BA.A, b: BA.B, g: 1, cls: "k-ink" }],
  b21a: [{ a: B21.a, b: B21.b, g: 1, cls: "k-ink" }, { a: B21.b, b: B21.c, g: 1, cls: "k-ink" }, { a: B21.c, b: B21.a, g: 1, cls: "k-ink" }],
  b21b: [{ a: B21.a, b: B21.b, g: 1, cls: "k-dim" }, { a: B21.b, b: B21.c, g: 1, cls: "k-dim" }, { a: B21.c, b: B21.a, g: 1, cls: "k-dim" }, { a: B21.p, b: B21.d, g: 2, cls: "k-ink" }, { a: B21.d, b: B21.q, g: 2, cls: "k-ink" }, { a: B21.p, b: B21.q, g: 2, cls: "k-ink" }],
  b21c: [{ a: B21.a, b: B21.b, g: 1, cls: "k-dim" }, { a: B21.b, b: B21.c, g: 1, cls: "k-dim" }, { a: B21.c, b: B21.a, g: 1, cls: "k-dim" }, { a: B21.p, b: B21.d, g: 1, cls: "k-ink" }, { a: B21.d, b: B21.q, g: 1, cls: "k-ink" }, { a: B21.p, b: B21.q, g: 1, cls: "k-ink" }],
  b25: [{ a: B25.a, b: B25.b, g: 1, cls: "k-ink" }, { a: C(0), b: B25.h, g: 2, cls: "k-a" }, ...B25.eq.map(([a, b]) => ({ a, b, g: 3, cls: "k-ink" }))],
  b24a: [{ a: C(0), b: B24.z1, g: 1, cls: "k-dim" }, { a: C(0), b: B24.z2, g: 1, cls: "k-dim" }],
  b24b: [{ a: C(0), b: B24.z1, g: 1, cls: "k-dim" }, { a: C(0), b: B24.z2, g: 1, cls: "k-dim" }, { a: B24.z2, b: B24.z3, g: 1, cls: "k-dim" }],
};
NS.forEach((n) => { SEGS[`r${n}`] = polySegs(n, 1); });
/** les droites : { l: { a, b, c } en fractions, g, tag, dash } : a x + b y = c */
export const LINES = {
  oa0: [{ l: { a: Q(0), b: Q(1), c: Q(0) }, g: 2, tag: "(*OA*_{0})", dash: "9 8", bord: 0.04 }],
};
/** les cercles : { c, r, g, arc } */
export const CIRCS = {
  u1: [{ c: C(0), r: 1, g: 0 }],
  r2: [{ c: C(0), r: 1, g: 0 }, { c: C(0), r: RA.rho, g: 2 }],
  ad: [{ c: AD.c, r: AD.r, g: 5 }],
  cc: [{ c: C(1), r: 2, g: 3 }],
  b21: [{ c: B21.c2, r: B21.r2, g: 3 }],
  b24: [{ c: B24.cercle.c, r: B24.cercle.r, g: 3 }],
};
/**
 * les arcs d'angle et les équerres : { c, r, a0, a1, g, l, lr, fl, eq } ; r en unités du plan ; g absent : l'arc suit `ar`
 * (il se trace de 0 à 1) ; g présent : il paraît avec le groupe g de `pv`. `eq` : l'équerre (deux directions a0 et a1).
 */
const arcTo = (c, a0, a1, o = {}) => ({ c, a0, a1, ...o });
export const ARCS = {
  z3: [0, 1, 2].map((k) => arcTo(C(0), (2 * k * PI) / POLY.n, (2 * (k + 1) * PI) / POLY.n, { r: 0.8, l: `× ${e(POLY.k1)}`, lr: k === 1 ? 1.5 : 1.28, fl: 1, la: k === 1 ? -0.3 : 0 })),
  mo1: [arcTo(C(0), 0, PI / 3, { r: 0.42, l: "θ/2", lr: 0.62 }), arcTo(C(0), PI / 3, (2 * PI) / 3, { r: 0.42, l: "θ/2", lr: 0.62 })],
  tr1: [arcTo(C(0), (TR.y * PI) / 12, (TR.m * PI) / 12, { r: 0.55, l: "(*x* − *y*)/2", lr: 0.84 })],
  di1: [arcTo(C(0), (DI.m * PI) / 12, (DI.m * PI) / 12 + PI / 2, { eq: 1, g: 4 })],
  cr0: [arcTo(C(0), 0, PI / 2, { r: 1.1, l: piS([1, 2]), lr: 1.5, fl: 0 })],
  ad: AD.Ms.map((m, i) => ({ c: m, eq: 1, a0: AD.eq[i][0], a1: AD.eq[i][1], g: 2 + i })),
  cc: [CC.C, CC.D].map((p, i) => arcTo(p, CC.arcs[i][0], CC.arcs[i][1], { r: 0.8, l: piS([1, 4]), lr: 1.15, g: 2 })),
  b21d: [arcTo(B21.d, 0, 0, { eq: 1, a0: Math.atan2(cn(B21.p).y - cn(B21.d).y, cn(B21.p).x - cn(B21.d).x), a1: Math.atan2(cn(B21.q).y - cn(B21.d).y, cn(B21.q).x - cn(B21.d).x), g: 1 })],
  b21: [arcTo(B21.d, 0, 0, { eq: 1, a0: Math.atan2(cn(B21.p).y - cn(B21.d).y, cn(B21.p).x - cn(B21.d).x), a1: Math.atan2(cn(B21.q).y - cn(B21.d).y, cn(B21.q).x - cn(B21.d).x), g: 3 })],
};
/**
 * les gestes : un point (ou deux) qui tourne autour d'un centre, d'un angle et d'un rapport donnés ; u va de 0 à la
 * longueur de la liste (une rotation après l'autre). { w : centre, th : angle (rad), k : rapport } ; `eq` : l'équerre.
 */
const geste = (w, th, k = 1) => ({ w: cn(w), th, k });
const suite = (m0, seq) => { const P = [cn(m0)]; seq.forEach(({ w, th, k }) => { const p = P[P.length - 1], v = { x: p.x - w.x, y: p.y - w.y }, c = Math.cos(th), s = Math.sin(th); P.push({ x: w.x + k * (c * v.x - s * v.y), y: w.y + k * (s * v.x + c * v.y) }); }); return P; };
const mover = (m0, seq, o = {}) => ({ m0: cn(m0), seq, P: suite(m0, seq), ...o });
export const ROTS = {
  cr0: { rad: true, movers: [mover(CR.M, [geste(C(0), PI / 2), geste(C(0), 0, 2)], { l1: "", cls: "s-a" })] },
  rr: { rad: false, movers: [mover(C(0), [geste(C(0), PI / 3), geste(RR.A, -PI / 3)], { l1: "*O*″", lp: "ul" }), mover(RR.A, [geste(C(0), PI / 3), geste(RR.A, -PI / 3)], { l1: "*A*″", lp: "ur" })] },
  ct: { rad: true, movers: [mover(C(0), [geste(CT.w, PI / 2)], { l1: "*O*″" })] },
  ch: { rad: true, movers: [mover(CH.Mz, [geste(CH.w, CH.arg * PI / 12, CH.rap)], { l1: "" })] },
  cp: { rad: true, movers: [mover(CP.B, [geste(CP.P, PI / 2)], { l1: "" })] },
  b24: { rad: true, movers: [mover(C(0), [geste(B24.z2, -PI / 2)], { l1: "*M*_{3}", lp: "u" })] },
};
check(cpres(ROTS.rr.movers[0].P[1], C(0)) && cpres(ROTS.rr.movers[0].P[2], RR.v) && cpres(ROTS.rr.movers[1].P[1], RR.A1) && cpres(ROTS.rr.movers[1].P[2], RR.A2), "scène : O → O → 1 + √3 i ; A → 1 + √3 i → 3 + √3 i");
check(cpres(ROTS.cr0.movers[0].P[1], CR.M1) && cpres(ROTS.cr0.movers[0].P[2], CR.M2), "scène : M → 2i → 4i");
check(cpres(ROTS.ct.movers[0].P[1], C(2)) && cpres(ROTS.ch.movers[0].P[1], CH.M2) && cpres(ROTS.cp.movers[0].P[1], CP.A) && cpres(ROTS.b24.movers[0].P[1], B24.z3), "scène : les images des gestes");
export const NOTES = { cp: `*PA* = *PB* = ${dist(CP.A, CP.P)}` };
check(dist(CP.A, CP.P) === 2, "scène : PA = PB = 2");
/** le curseur : la lecture « n = 6 : 6 points » (aucun angle, aucune formule) */
export const LECT = Object.fromEntries(NS.map((n) => [n, `*n* = ${n} : ${n} points`]));
export const SUBS = { z3: `*z*^{${POLY.n}} = 1`, ra: `*z*^{${RA.n}} = ${S(RA.a)}`, ms: `1 + ${e(MS.k)}`, mo: `1 + ${e(MO.k)}` };
