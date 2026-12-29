/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres complexes, troisième partie » (Euler, linéarisation, ensembles de points) : les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne au script et aux scènes TOUS les nombres que la leçon affiche : chacun sort d'un
 * calcul exact (corps a + b√2 + c√3 + d√6 de complexes-2-corps.js, linéarisation de complexes-3-corps.js). Aucune valeur
 * n'est écrite à la main ailleurs ; les contrôles « à la main » du plan (docs/refonte/specs/complexes-3.md §9.1) sont
 * refaits ici, et la leçon refuse de se charger si l'un d'eux échoue.
 *
 * SOURCES — [V] lu sur la source citée ; « à vérifier » : ne s'affiche pas.
 *  1. [V] Sujets de bac, docs/sujets/maths/nombres-complexes-1.md : Sciences expérimentales, 2020, session normale,
 *     exercice 2, question 2 b) et c) (0,5 + 0,5 ; statut vérifié). docs/sujets/maths/nombres-complexes-2.md : Sciences
 *     mathématiques, 2023, session normale, exercice 3, question 1 (0,5 + 0,25 + 0,25 ; statut vérifié) ;
 *     nombres-complexes-1.md encore : Sciences expérimentales, 2023, session normale, exercice 2, question 3 (0,25 + 0,5).
 *  2. [V] Euler, Introductio in analysin infinitorum, vol. 1, chap. VIII, § 138 (1748), lu dans la traduction anglaise
 *     d'Ian Bruce (17centurymaths.com), p. 214 : cos v = (e^{+v√−1} + e^{−v√−1})/2. À l'écran : « 1748 », « § 138 »,
 *     la formule et « √−1 » seulement ; le latin (E101) n'est pas lu.
 *  3. Ne s'affichent PAS (« à vérifier ») : le § 130 (la formule de cos²(v/2)), la place de la linéarisation dans les
 *     sujets (aucune question de linéarisation dans les seize sujets de complexes lus), le chapitre des intégrales.
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml (2.4.1 à 2.4.4, 2.4.7) et maths-sm.yaml (2.2.1 à 2.2.4, 2.2.10).
 */
import { NB, fr, ent, M, TN, outilsScene } from "./complexes-outils";
import {
  Q, qnum, qadd, qmul, qdiv, R, C, ci, cadd, csub, cneg, cconj, cmul, cscal, cdiv, ceq, cnum, cre, cim, cmodNum, mod2Q,
  fromPolar, argK, zStr, rStr, angStr, modStr, expStr, polStr, cosSin, cpow, rmul, rscal, rnum,
} from "./complexes-2-corps.js";
import { lin, linVal, linStr, periodeK, perStr, morceau, exStr, combi, mediatrice, droiteAB, eqDroite, qre, qim } from "./complexes-3-corps.js";
export * from "./complexes-2-corps.js";
export * from "./complexes-3-corps.js";
export { NB, fr, ent, M, TN, outilsScene };

/* ---------- écriture : html, svg (scène), tex ---------- */
export const H = (z) => zStr(z, "html");
export const S = (z) => zStr(z, "svg");
export const TX = (z) => zStr(z, "tex");
export const AH = (k) => angStr(k, "html");
export const AS = (k) => angStr(k, "svg");
export const MA = (k) => M(angStr(k, "tex"), angStr(k, "html"));
export const MOD = (z) => modStr(mod2Q(z), "html");
export const EX = (r, mode = "html") => exStr(r, mode);
/** une formule rendue par KaTeX, avec son texte de repli : le repli est le texte brut, sans balise */
export const MX = (tex, alt) => M(tex, alt);

const check = (cond, quoi) => { if (!cond) throw new Error(`complexes-3 : contrôle raté (${quoi})`); };
const PI = Math.PI, PI12 = PI / 12;
const presque = (a, b, e = 1e-9) => Math.abs(a - b) < e;

/* ---------- partie 1 : le test et les rappels ---------- */
export const SAV = { k: 4 };                                                  // e^{iπ/3}
SAV.z = fromPolar(1, SAV.k);
SAV.ok = -SAV.k;                                                              // e^{−iπ/3} : le conjugué
SAV.oppose = argK(cneg(SAV.z));                                               // −e^{iπ/3} = e^{−i2π/3}
SAV.pimoins = 12 - SAV.k;                                                     // e^{i2π/3} : π − θ, c'est −z̄
SAV.cos = rStr(cosSin(SAV.k)[0], "html");                                     // ½ : la partie réelle
check(ceq(cconj(SAV.z), fromPolar(1, SAV.ok)) && ceq(cneg(SAV.z), fromPolar(1, SAV.oppose)) && ceq(cneg(cconj(SAV.z)), fromPolar(1, SAV.pimoins)), "sav-test");
check(new Set([SAV.ok, SAV.oppose, SAV.pimoins]).size === 3 && SAV.oppose === -8 && SAV.pimoins === 8, "sav-test : trois valeurs distinctes");

/* ---------- les courbes de la scène `onde` : la liste fermée ---------- */
const L = { c1: lin("cos", 1), c2: lin("cos", 2), c3: lin("cos", 3), c4: lin("cos", 4), s2: lin("sin", 2) };
const rond = (v) => { const r = Math.round(v * 1000) / 1000; return r === 0 ? 0 : r; };
const mkFn = (nom, f, l, o = {}) => {
  let lo = Infinity, hi = -Infinity;
  for (let i = 0; i <= 4000; i++) { const y = f((2 * PI * i) / 4000); lo = Math.min(lo, y); hi = Math.max(hi, y); }
  return { nom, f, lin: l, per: periodeK(l), lo: rond(lo), hi: rond(hi), ...o };
};
export const FN = {
  cos: mkFn("cos *x*", (x) => Math.cos(x), L.c1),
  cos2: mkFn("cos^{2}*x*", (x) => Math.cos(x) ** 2, L.c2),
  cos3: mkFn("cos^{3}*x*", (x) => Math.cos(x) ** 3, L.c3),
  cos4: mkFn("cos^{4}*x*", (x) => Math.cos(x) ** 4, L.c4),
  sin2: mkFn("sin^{2}*x*", (x) => Math.sin(x) ** 2, L.s2),
  lin2: mkFn(linStr(L.c2, "svg"), (x) => linVal(L.c2, x), L.c2),
  lin2s: mkFn(linStr(L.s2, "svg"), (x) => linVal(L.s2, x), L.s2),
  c3a: mkFn(linStr(morceau(L.c3, "c", 3), "svg"), (x) => linVal(morceau(L.c3, "c", 3), x), morceau(L.c3, "c", 3), { dim: true }),
  c3b: mkFn(linStr(morceau(L.c3, "c", 1), "svg"), (x) => linVal(morceau(L.c3, "c", 1), x), morceau(L.c3, "c", 1), { dim: true }),
  lin3: mkFn(linStr(L.c3, "svg"), (x) => linVal(L.c3, x), L.c3),
};
for (const [k, a] of [["lin2", "cos2"], ["lin2s", "sin2"], ["lin3", "cos3"]]) {
  for (let i = 0; i <= 60; i++) { const x = -PI + (3 * PI * i) / 60; check(presque(FN[k].f(x), FN[a].f(x), 1e-12), `onde : ${k} recouvre ${a}`); }
}
check(FN.cos3.f(0) === 1 && presque(FN.c3a.f(0) + FN.c3b.f(0), 1), "onde : cos³ 0 = ¼ + ¾");
/** la lecture d'une courbe de la liste : période et bornes, calculées */
export const lecture = (k) => {
  const f = FN[k], per = perStr(f.per);
  return { per, lo: f.lo, hi: f.hi, tPer: `période ${per}`, tLect: `plus petite période ${per}`, tVal: `valeurs entre ${fr(f.lo, 0)} et ${fr(f.hi, 0)}`, hPer: `période ${per}`, hVal: `valeurs entre ${fr(f.lo, 0)} et ${fr(f.hi, 0)}` };
};
export const POW = ["cos", "cos2", "cos3", "cos4"];                           // le curseur : n de 1 à 4
export const PER = Object.fromEntries(Object.keys(FN).map((k) => [k, lecture(k)]));
check(PER.cos.per === "2π" && PER.cos2.per === "π" && PER.cos3.per === "2π" && PER.cos4.per === "π", "onde : périodes");
check(PER.cos2.lo === 0 && PER.cos2.hi === 1 && PER.cos.lo === -1 && PER.cos.hi === 1 && PER.cos3.lo === -1, "onde : bornes");
check(PER.c3a.per === "2π/3" && PER.c3b.per === "2π", "onde : les périodes de ¼cos 3x et ¾cos x");
/** le pari de l'énigme : période et bornes, les quatre combinaisons ; la juste est celle de cos²x */
export const PARI = [
  { per: PER.cos.per, v: PER.cos2.tVal, lo: PER.cos2.lo },                    // période 2π, entre 0 et 1
  { per: PER.cos2.per, v: PER.cos.tVal, lo: PER.cos.lo },                     // période π, entre −1 et 1
  { per: PER.cos2.per, v: PER.cos2.tVal, lo: PER.cos2.lo },                   // période π, entre 0 et 1 : la juste
  { per: PER.cos.per, v: PER.cos.tVal, lo: PER.cos.lo },                      // période 2π, entre −1 et 1
];
PARI.forEach((o) => { o.t = `plus petite période ${o.per}, ${o.v}`; });
check(new Set(PARI.map((o) => o.t)).size === 4 && PARI[2].t === `plus petite période ${PER.cos2.per}, ${PER.cos2.tVal}`, "onde-pari : quatre options distinctes");
/** la constante de cos²x : la droite en pointillés de `carre` */
export const ASY = { v: qnum(L.c2.c0), txt: `*y* = ${linStr({ c0: L.c2.c0, cos: [], sin: [] }, "svg")}` };
export const NCRAN = 4;

/* ---------- partie 2 : un nombre et son miroir, x = π/4 ---------- */
export const EUL = { k: 3 };
EUL.z = fromPolar(1, EUL.k); EUL.zb = cconj(EUL.z);
EUL.somme = cadd(EUL.z, EUL.zb);                                              // √2 = 2cos(π/4)
EUL.diff = csub(EUL.z, EUL.zb);                                               // i√2 = 2i sin(π/4)
EUL.bug = fromPolar(1, EUL.k - EUL.k);                                        // e^{i(π/4 − π/4)} = 1 : la règle du produit appliquée à la somme
EUL.moinsMiroir = cneg(EUL.zb);                                               // −e^{−iπ/4}
check(ceq(EUL.somme, C(R(0, 1), 0)) && ceq(EUL.diff, C(0, R(0, 1))) && ceq(EUL.bug, C(1)), "euler : √2, i√2, 1");
check(!ceq(EUL.bug, EUL.somme) && !ceq(EUL.somme, EUL.diff) && !ceq(EUL.bug, EUL.diff), "euler-somme : trois options distinctes (B-1 : 1 ≠ √2)");
check(presque(cre(EUL.somme), 2 * Math.cos(PI / 4)) && presque(cim(EUL.diff), 2 * Math.sin(PI / 4)), "euler : 2cos et 2i sin");
check(ceq(csub(EUL.z, EUL.zb), cadd(EUL.z, EUL.moinsMiroir)) && ceq(cscal(-1, C(0, R(0, -1))), C(0, R(0, 1))), "euler-diff : la différence est la somme avec −e^{−iπ/4}");
EUL.sdemi = rStr(EUL.z.re, "html");                                           // √2/2 : e^{iπ/4} = √2/2 + i√2/2
export const EK = (k, mode = "html") => expStr(k, mode);                      // e^{ikπ/12}
export const DIFF = { fx: `2<i>i</i> sin <i>x</i>`, e2: `−2 sin <i>x</i>`, e3: `−2<i>i</i> sin <i>x</i>` };
// en x = π/4 : 2i sin x = i√2, −2 sin x = −√2 (le i perdu ET l'ordre inversé), −2i sin x = −i√2 : trois points distincts
check(!ceq(EUL.diff, EUL.somme) && ceq(cneg(EUL.diff), C(0, R(0, -1))) && ceq(cneg(EUL.somme), C(R(0, -1, 0, 0))), "euler-diff : trois options distinctes");

/* ---------- partie 3 : linéariser ---------- */
export const CARRE = { l: L.c2 };
// les trois lignes de `carre`, en x = 0 : 1, ¾, ½ (les leurres concluent faux)
CARRE.ok = (x) => (2 + 2 * Math.cos(2 * x)) / 4; CARRE.f1 = (x) => (2 + Math.cos(2 * x)) / 4; CARRE.f2 = (x) => Math.cos(2 * x) / 4;   // f2 : deux erreurs (le 2 d'Euler et e^{ix}e^{−ix} pris pour 0)
check(presque(CARRE.ok(0), Math.cos(0) ** 2) && presque(CARRE.f1(0), 0.75) && presque(CARRE.f2(0), 0.25), "carre : 1, ¾, ¼ en x = 0");
check([0.3, 1.1, 2].every((x) => presque(CARRE.ok(x), Math.cos(x) ** 2) && !presque(CARRE.f1(x), Math.cos(x) ** 2) && !presque(CARRE.f2(x), Math.cos(x) ** 2)), "carre : seule la première ligne est cos²x");
export const SINC = { l: L.s2, den: cpow(C(0, 2), 2) };                       // (2i)² = −4
SINC.dnum = qre(SINC.den)[0];                                                  // −4
SINC.ok = (x) => (2 * Math.cos(2 * x) - 2) / -4; SINC.f1 = (x) => (2 * Math.cos(2 * x) - 2) / 4; SINC.f2 = (x) => (2 * Math.cos(2 * x) + 2) / 4;
check(SINC.dnum === -4 && ceq(cpow(C(0, 2), 2), C(-4)), "sin-carre : (2i)² = −4");
check([0.4, 1.3, 2.2].every((x) => presque(SINC.ok(x), Math.sin(x) ** 2) && !presque(SINC.f1(x), Math.sin(x) ** 2) && !presque(SINC.f2(x), Math.sin(x) ** 2)), "sin-carre : seule la première ligne est sin²x");
// en x = π/2 : ✓ 1, I-lin −1, +e6 0 ; en x = 0 : ✓ 0, I-lin 0 (coïncidence, l'indice teste en π/2), +e6 1
check(presque(SINC.ok(PI / 2), 1) && presque(SINC.f1(PI / 2), -1) && presque(SINC.f2(PI / 2), 0), "sin-carre : en π/2 : 1, −1, 0");
check(presque(SINC.ok(0), 0) && presque(SINC.f1(0), 0) && presque(SINC.f2(0), 1), "sin-carre : en 0 : 0, 0, 1");
export const CUBE = { l: L.c3 };
CUBE.ok = (x) => (2 * Math.cos(3 * x) + 6 * Math.cos(x)) / 8; CUBE.f1 = (x) => (Math.cos(3 * x) + 3 * Math.cos(x)) / 8; CUBE.f2 = (x) => Math.cos(3 * x) + 3 * Math.cos(x);
check(presque(CUBE.ok(0), 1) && presque(CUBE.f1(0), 0.5) && presque(CUBE.f2(0), 4), "retour-cube : 1, ½, 4 en x = 0");
check([0.5, 1.2, 2.4].every((x) => presque(CUBE.ok(x), Math.cos(x) ** 3) && !presque(CUBE.f1(x), Math.cos(x) ** 3) && !presque(CUBE.f2(x), Math.cos(x) ** 3)), "retour-cube : seule la première ligne est cos³x");
// le contrôle écrit à l'écran : en x = π/3, cos³ = 1/8 et ¼cos π + ¾cos(π/3) = −¼ + 3/8
CUBE.ctl = { cos3: Q(1, 8), a: qmul(L.c3.cos.find(([, k]) => k === 3)[0], Q(-1)), b: qmul(L.c3.cos.find(([, k]) => k === 1)[0], Q(1, 2)) };
CUBE.ctl.somme = qadd(CUBE.ctl.a, CUBE.ctl.b);
check(presque(Math.cos(PI / 3) ** 3, 1 / 8) && CUBE.ctl.somme[0] === 1 && CUBE.ctl.somme[1] === 8 && presque(linVal(L.c3, PI / 3), 1 / 8), "retour-cube : contrôle en π/3");
export const frQ = (q) => (q[1] === 1 ? String(q[0]).replace("-", "−") : `${q[0] < 0 ? "−" : ""}${Math.abs(q[0])}/${q[1]}`);
// le rappel : e^{3ix} − e^{−3ix} = 2i sin 3x ; les leurres 2i sin³x et 2 sin³x (le i perdu ET l'angle lu comme un cube) (nombres complexes [re, im])
export const RAPP = { ok: (x) => [0, 2 * Math.sin(3 * x)], f1: (x) => [0, 2 * Math.sin(x) ** 3], f2: (x) => [2 * Math.sin(x) ** 3, 0] };
const memeC = (a, b) => Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9;
check([0.2, 0.9, 1.6].every((x) => !memeC(RAPP.ok(x), RAPP.f1(x)) && !memeC(RAPP.ok(x), RAPP.f2(x)) && !memeC(RAPP.f1(x), RAPP.f2(x))), "rappel : trois valeurs distinctes");

/* ---------- partie 5 : le module et les ensembles de points ---------- */
export const surDroite = (l, y) => C(qdiv(qadd(l.c, qmul(-1, qmul(l.b, y))), l.a), y);       // le point d'ordonnée y de la droite (a ≠ 0)
const dist2 = (m, p) => mod2Q(csub(m, p));
export const MED = { a: C(-1), b: C(3) };                                     // |z + 1| = |z − 3|
MED.l = mediatrice(MED.a, MED.b);                                              // x = 1
MED.ys = [Q(-1), Q(1), Q(5, 2)];                                                 // aucun des trois points n'est sur le cercle de diamètre [AB] (centre 1, rayon 2)
MED.ms = MED.ys.map((y) => surDroite(MED.l, y));
MED.milieu = cscal(Q(1, 2), cadd(MED.a, MED.b));
MED.ab = droiteAB(MED.a, MED.b);                                               // y = 0 : (AB)
check(eqDroite(MED.l, "tex") === "x = 1" && qre(MED.milieu)[0] === 1 && MED.ms.every((m) => ceq(csub(m, MED.milieu), C(0, qim(m)))), "mediatrice : x = 1");
check(MED.ms.every((m) => dist2(m, MED.a)[0] === dist2(m, MED.b)[0]), "mediatrice : AM = BM aux trois points");
check(ceq(csub(C(0), MED.a), cadd(C(0), C(1))) && ceq(csub(C(1, 2), MED.a), cadd(C(1, 2), C(1))), "mediatrice : |z + 1| = |z − (−1)|, A a pour affixe −1");
export const MED2 = { a: C(0, 2), b: C(-2) };                                  // |z − 2i| = |z + 2|
MED2.l = mediatrice(MED2.a, MED2.b);                                            // y = −x
MED2.bf = cneg(MED2.b);                                                        // B′(2) : |z + 2| lu comme la distance au point 2
MED2.lf = mediatrice(MED2.a, MED2.bf);                                          // y = x
MED2.ab = droiteAB(MED2.a, MED2.b);                                             // y = x + 2
MED2.milieu = cscal(Q(1, 2), cadd(MED2.a, MED2.b));                             // −1 + i
MED2.d0 = dist2(C(0), MED2.a);                                                  // OA² = 4 = OB²
check(eqDroite(MED2.l, "tex") === "y = -x" && eqDroite(MED2.lf, "tex") === "y = x" && eqDroite(MED2.ab, "tex") === "y = x + 2", "mediatrice-calc : trois droites");
check(new Set([eqDroite(MED2.l), eqDroite(MED2.lf), eqDroite(MED2.ab)]).size === 3, "mediatrice-calc : trois droites distinctes");
check(ceq(MED2.milieu, C(-1, 1)) && MED2.d0[0] === dist2(C(0), MED2.b)[0] && MED2.d0[0] === 4, "mediatrice-calc : O à 2 de A et de B, milieu −1 + i");
check(ceq(csub(C(0), MED2.b), cadd(C(0), C(2))) && ceq(csub(C(3, 1), MED2.b), cadd(C(3, 1), C(2))), "mediatrice-calc : |z + 2| = |z − (−2)|, B a pour affixe −2");
check(MED2.milieu && ceq(C(qre(MED2.milieu), qim(MED2.milieu)), C(-1, 1)), "mediatrice-calc : le milieu est sur la médiatrice");
export const OA = Math.sqrt(qnum(MED2.d0));                                    // 2

/** « k z + c » avec k entier et c entier de Gauss : « 2z − 2 + 4i » (c = −w) ; mode html */
export function kz(k, w) {
  const re = -qre(w)[0], im = -qim(w)[0];
  const a = re === 0 ? "" : ` ${re < 0 ? "−" : "+"} ${Math.abs(re)}`, b = im === 0 ? "" : ` ${im < 0 ? "−" : "+"} ${Math.abs(im) === 1 ? "" : Math.abs(im)}<i>i</i>`;
  return `${k === 1 ? "" : k}<i>z</i>${a}${b}`;
}
/** |kz − w| = r : le cercle de centre w/k et de rayon r/|k| (k entier non nul, w entier de Gauss divisible par k) */
export function cercleKz(k, w, r) {
  const centre = C(Q(qre(w)[0], k), Q(qim(w)[0], k)), rayon = Q(r, Math.abs(k));
  return { k, w, r, centre, rayon, r1: rayon[0] / rayon[1] };
}
export const CM = cercleKz(2, C(2, -4), 6);                                    // |2z − 2 + 4i| = 6 : centre 1 − 2i, rayon 3
CM.faux = { rayon: CM.r, centreOppose: cneg(CM.centre) };                     // rayon 6 (le facteur sorti sans diviser) ; −1 + 2i
check(ceq(CM.centre, C(1, -2)) && CM.rayon[0] === 3 && CM.rayon[1] === 1 && kz(2, C(2, -4)) === "2<i>z</i> − 2 + 4<i>i</i>", "cercle-module : centre 1 − 2i, rayon 3");
// 2z − 2 + 4i = 2(z − (1 − 2i))
check(ceq(cadd(cscal(2, C(0, 0)), C(-2, 4)), cscal(2, cneg(CM.centre))) && ceq(cscal(2, csub(C(0), CM.centre)), C(-2, 4)), "cercle-module : 2z − 2 + 4i = 2(z − (1 − 2i))");
export const CM_S = { a: CM.centre, r: CM.r1 };

/* ---------- partie 6 : au bac ---------- */
/** SExp 2020, exercice 2, question 2 : a = (√6 + √2) + i(√6 − √2), b = 1 + i√3, c = √2 + i√2 */
export const B20 = { a: C(R(0, 1, 0, 1), R(0, -1, 0, 1)), b: C(1, R(0, 0, 1)), c: C(R(0, 1), R(0, 1)) };
B20.kb = argK(B20.b); B20.kc = argK(B20.c);                                    // π/3 ; π/4
B20.rb = Math.sqrt(qnum(mod2Q(B20.b))); B20.rc = Math.sqrt(qnum(mod2Q(B20.c)));  // 2 ; 2
B20.ka = argK(B20.a);                                                          // π/12
B20.ra = Math.sqrt(qnum(mod2Q(B20.a)));                                        // 4
B20.cos = cosSin(B20.ka)[0]; B20.sin = cosSin(B20.ka)[1];                      // (√6 + √2)/4 ; (√6 − √2)/4
B20.k0 = B20.kb - B20.kc;                                                      // π/3 − π/4 = π/12
check(ceq(cmul(B20.b, cconj(B20.c)), B20.a) && ceq(cmul(B20.a, B20.c), cscal(4, B20.b)), "bac 2020 : b c̄ = a et ac = 4b");
check(B20.kb === 4 && B20.kc === 3 && B20.ka === 1 && B20.k0 === B20.ka && B20.rb === 2 && B20.rc === 2 && B20.ra === 4, "bac 2020 : b = 2e^{iπ/3}, c = 2e^{iπ/4}, a = 4e^{iπ/12}");
check(ceq(B20.a, fromPolar(16, 1)) && ceq(cdiv(cscal(4, B20.b), B20.c), B20.a), "bac 2020 : a = 4b/c = 4e^{iπ/12}");
check(presque(cre(B20.a) / 4, Math.cos(PI12)) && presque(cim(B20.a) / 4, Math.sin(PI12)), "bac 2020 : cos et sin de π/12 par identification");
B20.leurre = { inverse: B20.sin, huit: cscal(Q(1, 4), C(B20.sin)).re };       // (√6 − √2)/4 : cos et sin intervertis ; (√6 − √2)/16 : sin pris pour cos, puis divisé par |a|² = 16 au lieu de |a| = 4
check(exStr(B20.leurre.inverse) === "(√6 − √2)/4" && exStr(B20.leurre.huit) === "(√6 − √2)/16", "bac 2020 : les leurres de bac-b s'écrivent comme la bonne réponse, avec une barre de fraction");
check([B20.leurre.inverse, B20.leurre.huit].every((r) => cmodNum(C(r)) < 1 && Math.abs(cmodNum(C(r)) - Math.cos(PI12)) > 1e-6), "bac 2020 : les leurres de bac-b sont des valeurs possibles d'un cosinus (< 1), et ne sont pas cos π/12");
B20.lignes = { moduleB: MOD(B20.b), cosB: rStr(B20.b.re, "html"), sinB: rStr(B20.b.im, "html") };
/** SM 2023, exercice 3, question 1 : (1 − i)(1 + √3 i)/(2√2) = e^{iπ/12} ; tan(π/12) = 2 − √3 */
export const B23 = { u: C(1, -1), v: C(1, R(0, 0, 1)) };
B23.ku = argK(B23.u); B23.kv = argK(B23.v);                                    // −π/4 ; π/3
B23.p = cmul(B23.u, B23.v);                                                    // (1 + √3) + (√3 − 1)i
B23.den = modStr(Q(8, 1), "html");                                             // 2√2
B23.kp = argK(B23.p);                                                          // π/12
B23.tanTex = `\\dfrac{${exStr(B23.p.im, "tex")}}{${exStr(B23.p.re, "tex")}}`; B23.tanHtml = `(${exStr(B23.p.im)})/(${exStr(B23.p.re)})`;
B23.inv = `(${exStr(B23.p.re)})/(${exStr(B23.p.im)})`; B23.invTex = `\\dfrac{${exStr(B23.p.re, "tex")}}{${exStr(B23.p.im, "tex")}}`;
B23.cosHtml = `(${exStr(B23.p.re)})/(${B23.den})`; B23.cosTex = `\\dfrac{${exStr(B23.p.re, "tex")}}{${modStr(Q(8, 1), "tex")}}`;
B23.val = 2 - Math.sqrt(3);
// la chaîne (√3 − 1)/(√3 + 1) = (√3 − 1)²/2 = (4 − 2√3)/2 = 2 − √3 : (√3 + 1)(√3 − 1) = 2, le dénominateur devient rationnel
{
  const sq = rmul(B23.p.im, B23.p.im), den = rmul(B23.p.re, B23.p.im), dn = qnum(den[0]);
  check(den.slice(1).every((q) => q[0] === 0) && dn === 2, "bac SM 2023 : (√3 + 1)(√3 − 1) = 2");
  const par = (r, tex) => `${qnum(r[0])} ${qnum(r[2]) < 0 ? (tex ? "-" : "−") : "+"} ${Math.abs(qnum(r[2]))}${tex ? "\\sqrt{3}" : "√3"}`;
  const fin = rscal(Q(1, dn), sq);
  check(presque(rnum(fin), B23.val) && qnum(fin[0]) === 2 && qnum(fin[2]) === -1, "bac SM 2023 : (4 − 2√3)/2 = 2 − √3");
  const tx = (r) => `${qnum(r[0])}${qnum(r[2]) < 0 ? "-" : "+"}${Math.abs(qnum(r[2])) === 1 ? "" : Math.abs(qnum(r[2]))}\\sqrt{3}`;
  B23.chaine = {
    tex: `\\dfrac{${exStr(B23.p.im, "tex")}}{${exStr(B23.p.re, "tex")}}=\\dfrac{\\left(${exStr(B23.p.im, "tex")}\\right)^2}{${dn}}=\\dfrac{${tx(sq)}}{${dn}}=${tx(fin).replace("1\\sqrt{3}", "\\sqrt{3}")}`,
    alt: `(${exStr(B23.p.im)})/(${exStr(B23.p.re)}) = (${exStr(B23.p.im)})²/${dn} = (${par(sq)})/${dn} = ${par(fin)}`.replace("1√3", "√3"),
  };
}
check(ceq(B23.u, fromPolar(2, -3)) && ceq(B23.v, fromPolar(4, 4)) && ceq(B23.p, fromPolar(8, 1)) && B23.kp === 1, "bac SM 2023 : 1 − i = √2e^{−iπ/4}, 1 + √3 i = 2e^{iπ/3}, produit 2√2e^{iπ/12}");
check(ceq(B23.p, C(R(1, 0, 1), R(-1, 0, 1))), "bac SM 2023 : (1 + √3) + i(√3 − 1)");
check(presque(cim(B23.p) / cre(B23.p), B23.val) && presque(Math.tan(PI12), B23.val), "bac SM 2023 : tan(π/12) = 2 − √3");
check(presque((Math.sqrt(3) - 1) ** 2 / 2, B23.val) && presque((4 - 2 * Math.sqrt(3)) / 2, B23.val), "bac SM 2023 : (√3 − 1)²/2 = (4 − 2√3)/2 = 2 − √3");
check(!presque(cre(B23.p) / cim(B23.p), B23.val) && !presque(cre(B23.p) / (2 * Math.SQRT2), B23.val) && presque(cre(B23.p) / (2 * Math.SQRT2), Math.cos(PI12)), "bac SM 2023 : les leurres de bac-2-b");
B23.leurres = { module: C(1, 1), moduleDeux: fromPolar(4, 3) };                // √2e^{iπ/4} = 1 + i ; 2e^{iπ/4} = √2 + i√2
check(!ceq(B23.leurres.module, B23.u) && !ceq(B23.leurres.moduleDeux, B23.u) && ceq(B23.leurres.module, fromPolar(2, 3)), "bac SM 2023 : les leurres de bac-2 ne sont pas 1 − i");
check(mod2Q(B23.u)[0] === 2 && 1 ** 2 + (-1) ** 2 === 2, "bac SM 2023 : |1 − i|² = 2");

/* ---------- partie 7 : le bilan ---------- */
export const Q1 = { k: 2, w: C(-4, 2), r: 8 };                                 // |2z + 4 − 2i| = 8
Q1.c = cercleKz(Q1.k, Q1.w, Q1.r);                                              // centre −2 + i, rayon 4
Q1.exp = kz(Q1.k, Q1.w);
check(ceq(Q1.c.centre, C(-2, 1)) && Q1.c.r1 === 4 && Q1.exp === "2<i>z</i> + 4 − 2<i>i</i>", "q1 : centre −2 + i, rayon 4");
Q1.faux = { centre: cneg(Q1.c.centre), rayon: Q1.r * Q1.k };                   // 2 − i ; 16
export const Q2 = { a: C(1), b: cneg(ci) };                                     // |z − 1| = |z + i|, A(1), B(−i) : la copie est juste
Q2.l = mediatrice(Q2.a, Q2.b);
check(ceq(csub(C(0), Q2.b), cadd(C(0), ci)) && ceq(csub(C(2, 1), Q2.b), cadd(C(2, 1), ci)) && eqDroite(Q2.l, "tex") === "y = -x", "q2 : |z + i| = |z − (−i)|, la copie est juste");
export const Q3 = { l: L.s2 };                                                  // sin²x = (e^{2ix} − 2 + e^{−2ix})/4 = ½cos 2x − ½ : la copie
Q3.copie = (x) => 0.5 * Math.cos(2 * x) - 0.5;
Q3.x = PI / 2; Q3.val = Math.round(Q3.copie(Q3.x)); Q3.vrai = Math.round(Math.sin(Q3.x) ** 2);
check(Q3.val === -1 && Q3.vrai === 1 && !presque(Q3.copie(0.3), Math.sin(0.3) ** 2), "q3 : en π/2 la copie donne −1, sin²(π/2) = 1");
Q3.faux = { plus: lin("cos", 2), cos: combi([-1, 2], [[Q(1, 4), 2]]) };         // ½ + ½cos 2x ; ¼cos 2x − ½
export const Q4 = { a: fromPolar(4, 1) };                                       // a = 2e^{iπ/12}
Q4.re = Q4.a.re; Q4.im = Q4.a.im;                                               // (√6 + √2)/2 ; (√6 − √2)/2
Q4.cos = cosSin(1)[0];
Q4.faux = { sans: Q4.re, huit: cscal(Q(1, 4), C(Q4.re)).re, sin: Q4.im };
check(exStr(Q4.re) === "(√6 + √2)/2" && exStr(Q4.cos) === "(√6 + √2)/4" && exStr(Q4.faux.huit) === "(√6 + √2)/8" && presque(cre(Q4.a) / 2, Math.cos(PI12)), "q4 : (√6 + √2)/2, /4, /8");

/** SExp 2023 normale, exercice 2, question 3 : a = √2 + i√2, b = 1 + √2 + i, c le conjugué de b ; ac = 2b */
export const B23S = { a: C(R(0, 1), R(0, 1)), b: C(R(1, 1), R(1)) };
B23S.c = cconj(B23S.b);
check(ceq(B23S.a, fromPolar(4, 3)) && ceq(cmul(B23S.a, B23S.c), cscal(2, B23S.b)) && presque(2 * Math.atan2(cim(B23S.b), cre(B23S.b)), Math.PI / 4), "bac SExp 2023 : a = 2e^{iπ/4}, ac = 2b, 2arg b = π/4");

/* ---------- les listes fermées de la scène `plan` ---------- */
/** les fenêtres : x0, x1, y0, y1 (la scène garde le repère orthonormé) */
export const VUES = {
  u: { x0: -2.1, x1: 2.4, y0: -1.7, y1: 1.8 },
  med: { x0: -3.5, x1: 5.5, y0: -3.2, y1: 3.4 },
  med2: { x0: -4.2, x1: 4.2, y0: -3.2, y1: 4.2 },
  cm: { x0: -6.1, x1: 6.1, y0: -6.1, y1: 6.1 },  // symétrique autour de O : ne dépend pas de la réponse ; le cercle (centre 1 − 2i, rayon 3) y tient ; plus de 12 de large : une graduation sur deux
  bac20: { x0: -1.2, x1: 5.2, y0: -1.2, y1: 4.8 },
  bac23s: { x0: -0.7, x1: 3.4, y0: -1.5, y1: 1.9 },
  bac23: { x0: -1.5, x1: 4.2, y0: -2.2, y1: 2.8 },
};
const e = (k, mode = "svg") => expStr(k, mode);
/** les points : { z, nom, g, pos } ; g : le groupe (le point paraît quand pv ≥ g) ; pos : r, l, u, d */
export const PTS = {
  eul: [{ z: EUL.z, nom: e(EUL.k), g: 1, pos: "ur" }, { z: EUL.zb, nom: e(-EUL.k), g: 1, pos: "dr" }, { z: EUL.somme, nom: `2cos(${AS(EUL.k)})`, g: 3, pos: "r" }],
  eul2: [{ z: EUL.z, nom: e(EUL.k), g: 1, pos: "ur" }, { z: EUL.zb, nom: e(-EUL.k), g: 1, pos: "dr" }, { z: EUL.somme, nom: `2cos(${AS(EUL.k)})`, g: 1, pos: "r" },
    { z: EUL.moinsMiroir, nom: `−${e(-EUL.k)}`, g: 2, pos: "l" }, { z: EUL.diff, nom: S(EUL.diff), g: 4, pos: "r" }],
  eul3: [{ z: EUL.z, nom: e(EUL.k), g: 1, pos: "ur" }, { z: EUL.zb, nom: e(-EUL.k), g: 1, pos: "dr" }, { z: EUL.somme, nom: `2cos(${AS(EUL.k)})`, g: 1, pos: "r" }, { z: EUL.diff, nom: `2*i* sin(${AS(EUL.k)})`, g: 1, pos: "r" }],
  med: [{ z: MED.a, nom: `A(${S(MED.a)})`, g: 1, pos: "l" }, { z: MED.b, nom: `B(${S(MED.b)})`, g: 1, pos: "r" },
    ...MED.ms.map((m, i) => ({ z: m, nom: i === 0 ? "M" : "", g: 2 + i, pos: "dr" }))],
  med2: [{ z: MED2.a, nom: `A(${S(MED2.a)})`, g: 2, pos: "r" }, { z: MED2.b, nom: `B(${S(MED2.b)})`, g: 2, pos: "u" }, { z: MED2.milieu, nom: "", g: 3 }],
  cm: [{ z: CM.centre, nom: `Ω(${S(CM.centre)})`, g: 2, pos: "ds" }],
  bac1: [{ z: B20.b, nom: "*b*", g: 1, pos: "u" }, { z: B20.c, nom: "*c*", g: 1, pos: "r" }],
  bac2: [{ z: B20.b, nom: "*b*", g: 1, pos: "u" }, { z: B20.c, nom: "*c*", g: 1, pos: "r" }, { z: B20.a, nom: "*a*", g: 2, pos: "u" }],
  bac23s: [{ z: B23S.a, nom: "A", g: 1, pos: "u" }, { z: B23S.b, nom: "B", g: 1, pos: "u" }, { z: B23S.c, nom: "C", g: 1, pos: "d" }],
  b23: [{ z: B23.u, nom: S(B23.u), g: 2, pos: "r" }, { z: B23.v, nom: "1 + √3\u2009*i*", g: 2, pos: "u" }],
  b23b: [{ z: B23.u, nom: S(B23.u), g: 1, pos: "r" }, { z: B23.v, nom: "1 + √3\u2009*i*", g: 1, pos: "u" }, { z: B23.p, nom: `(${exStr(B23.p.re)}) + (${exStr(B23.p.im)})\u2009*i*`, g: 2, pos: "u" }],
};
/** les segments : { a, b, g, cls, dash } */
const rayon = (z, g, o = {}) => ({ a: C(0), b: z, g, cls: "k-dim", ...o });
export const SEGS = {
  eul: [rayon(EUL.z, 2), rayon(EUL.zb, 2), { a: EUL.zb, b: EUL.somme, g: 2, cls: "k-ink" }, { a: EUL.z, b: EUL.somme, g: 2, cls: "k-ink" }],
  eul2: [rayon(EUL.moinsMiroir, 2), rayon(EUL.z, 3), { a: EUL.z, b: EUL.diff, g: 3, cls: "k-ink" }, { a: EUL.moinsMiroir, b: EUL.diff, g: 3, cls: "k-ink" }],
  med: MED.ms.flatMap((m, i) => [{ a: MED.a, b: m, g: 2 + i, cls: "k-dim", dash: "5 6" }, { a: MED.b, b: m, g: 2 + i, cls: "k-dim", dash: "5 6" }]),
  bac2: [rayon(B20.a, 2, { cls: "k-dim" })],
  bac23s: [rayon(B23S.a, 2, { cls: "k-ink" }), rayon(B23S.b, 2, { cls: "k-ink" }), rayon(B23S.c, 2, { cls: "k-ink" })],
  b23: [rayon(B23.u, 2), rayon(B23.v, 2)],
};
/** les droites : { l, g, tag } */
export const LINES = {
  med: [{ l: MED.l, g: 5, tag: eqDroite(MED.l, "svg") }],
  med2: [{ l: MED2.l, g: 3, tag: eqDroite(MED2.l, "svg") }],
};
/** les cercles : { c, r, g } */
export const CIRCS = {
  u1: [{ c: C(0), r: 1, g: 0 }],
  cm: [{ c: CM.centre, r: CM.rayon[0] / CM.rayon[1], g: 3 }],
  bac2: [{ c: C(0), r: B20.ra, g: 2, arc: [0, Math.PI / 2] }],      // le quart de cercle du premier quadrant : a, b et c y sont
};
/** les segments de rayon avec étiquette (cercle-module) */
export const RAYS = { cm: { a: CM.centre, b: cadd(CM.centre, C(CM.rayon[0] / CM.rayon[1])), g: 3, nom: ent(CM.rayon[0] / CM.rayon[1]) } };
