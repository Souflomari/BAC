/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Nombres complexes, deuxième partie » (tourner et agrandir) : les outils et les données.
 *
 * Ce fichier ne dessine rien. Il donne au script et aux scènes TOUS les nombres que la leçon affiche :
 * chacun sort d'un calcul exact du corps de complexes-2-corps.js (réels a + b√2 + c√3 + d√6, angles en
 * multiples de π/12). Aucune valeur n'est écrite à la main ailleurs ; les contrôles « à la main » du plan
 * (docs/refonte/specs/nombres-complexes-2.md §9.1) sont refaits ici, et la leçon refuse de se charger
 * si l'un d'eux échoue.
 *
 * SOURCES — [V] lu sur la source citée ; « à vérifier » : ne s'affiche pas.
 *  1. [V] Sujets de bac, docs/sujets/maths/nombres-complexes-1.md : Sciences expérimentales (SVT et Sciences
 *     Physiques), 2018, session normale, exercice 2 (3 points), questions 2 et 3 (0,25 + 0,5 + 0,75 + 0,75 ;
 *     statut vérifié) ; 2019, session normale, exercice 2 (3 points), questions 3 et 4 (0,5 + 0,5 + 0,5 ;
 *     statut vérifié). Formes citées : 2021 Q2a (« Ecrire a sous forme algébrique »), 2024 Q2a (b/a de module
 *     (3 + √3)/3), 2024 Q3a (rotation z′ = ½(√3 + i)z).
 *  2. [V] Wessel : mémoire lu à l'Académie royale danoise le 10 mars 1797 (Dictionary of Scientific Biography,
 *     « Wessel, Caspar », Jones ; MacTutor, « Caspar Wessel »). À l'écran : « 1797 » seulement ; la date de
 *     publication (1798 ou 1799) n'est pas affichée.
 *  3. Ne s'affichent PAS (« à vérifier ») : la date de la formule d'Euler (source tertiaire), la
 *     formulation de la règle de Wessel prise dans le mémoire, le placement en classe.
 * Capacités du cadre 2025 : docs/referentiel/maths-sexp.yaml (2.4.1, 2.4.2, 2.4.4 à 2.4.7) et maths-sm.yaml
 * (2.2.1, 2.2.2, 2.2.3, 2.2.8 à 2.2.10).
 */
import { NB, fr, ent, M, TN, outilsScene } from "./complexes-outils";
import {
  Q, qnum, R, C, ci, cadd, csub, cneg, cconj, cmul, cscal, cpow, cdiv, ceq, cnum, cre, cim, cmodNum, cmod2, mod2Q,
  fromPolar, argK, angRed, angNum, zStr, rStr, angStr, modStr, expStr, polStr, rnum, rmul, sqrtInt,
} from "./complexes-2-corps.js";
export * from "./complexes-2-corps.js";
export { NB, fr, ent, M, TN, outilsScene };

/* ---------- écriture : html, svg (scène), tex ---------- */
export const H = (z) => zStr(z, "html");
export const S = (z) => zStr(z, "svg");
export const TX = (z) => zStr(z, "tex");
/** une formule rendue par KaTeX, avec son texte de repli */
export const MZ = (z) => M(TX(z), H(z));
/** un angle kπ/12 : en HTML, en scène, et en formule */
export const AH = (k) => angStr(k, "html");
export const AS = (k) => angStr(k, "svg");
export const MA = (k) => M(angStr(k, "tex"), angStr(k, "html"));
/** le module de z, ou de n'importe quel |z|² rationnel */
export const MOD = (z) => modStr(mod2Q(z), "html");
export const MODS = (z) => modStr(mod2Q(z), "svg");
/** un multiple de π de dénominateur quelconque : « 6π/5 », « −π/5 » (la fraction de π, mode html ou tex) */
export const piQ = (q, mode = "html") => {
  const [n, d] = Q(q[0], q[1]), N = Math.abs(n), neg = n < 0;
  if (n === 0) return "0";
  if (mode === "tex") return d === 1 ? `${neg ? "-" : ""}${N === 1 ? "" : N}\\pi` : `\\dfrac{${neg ? "-" : ""}${N === 1 ? "" : N}\\pi}{${d}}`;
  return `${neg ? "−" : ""}${N === 1 ? "" : N}π${d === 1 ? "" : `/${d}`}`;
};
export const MPI = (q) => M(piQ(q, "tex"), piQ(q, "html"));
export const angNumQ = (q) => Math.PI * qnum(q);

const check = (cond, quoi) => { if (!cond) throw new Error(`complexes-2 : contrôle raté (${quoi})`); };
const PI = Math.PI, PI12 = PI / 12;

/* ---------- partie 1 : le test et les rappels ---------- */
export const SAV = { k: 21 };                                            // 7π/4
SAV.ok = angRed(SAV.k);                                                  // −π/4 : 7π/4 − 2π
SAV.moinsPi = SAV.k - 12;                                                // 3π/4 : on a retranché π
SAV.inverse = 24 - SAV.k;                                                // π/4 : 2π − 7π/4, la soustraction à l'envers
check(SAV.ok === -3 && SAV.moinsPi === 9 && SAV.inverse === 3, "sav-test");
export const REMARQ = [2, 3, 4].map((k) => ({ k, c: rStr(fromPolar(1, k).re, "html"), s: rStr(fromPolar(1, k).im, "html") }));   // π/6, π/4, π/3

/* ---------- partie 0 : l'énigme, z = 3 + 2i multiplié par 1 + i ---------- */
export const Z0 = C(3, 2);
export const W1 = C(1, 1);
export const K_W1 = argK(W1);                                            // π/4
export const P0 = cmul(W1, Z0);                                          // 1 + 5i
export const IZ0 = cmul(ci, Z0);                                         // −2 + 3i : le quart de tour de ×i
export const T0 = cadd(Z0, W1);                                          // 4 + 3i : la translation de 1 + i
export const OM0 = modStr(mod2Q(Z0), "svg"), OMP0 = modStr(mod2Q(P0), "svg");     // √13 ; √26
export const OM0H = modStr(mod2Q(Z0), "html"), OMP0H = modStr(mod2Q(P0), "html");
export const THETA0 = Math.atan2(cim(Z0), cre(Z0));
check(ceq(P0, C(1, 5)) && ceq(IZ0, C(-2, 3)) && ceq(T0, C(4, 3)), "énigme");
check(K_W1 === 3 && mod2Q(P0)[0] === 2 * mod2Q(Z0)[0], "énigme : OM′² = 2·OM²");
// l'argument de (1 + i)z est celui de z plus π/4 (le point M′ est bien à θ + π/4)
check(Math.abs(Math.atan2(cim(P0), cre(P0)) - THETA0 - PI / 4) < 1e-9, "énigme : arg(1 + 5i) − arg(3 + 2i) = π/4");

/* ---------- partie 2 : l'argument ---------- */
export const ARGC = { z: C(R(0, 0, -1), -1) };                           // −√3 − i
ARGC.mod2 = mod2Q(ARGC.z);                                                // |z|² = 4
ARGC.r = Math.sqrt(qnum(ARGC.mod2));                                      // 2
ARGC.k = argK(ARGC.z);                                                    // −5π/6
ARGC.arccos = Math.round(Math.acos(cre(ARGC.z) / ARGC.r) / PI12);         // 5π/6 : le cosinus seul
ARGC.arctan = Math.round(Math.atan(cim(ARGC.z) / cre(ARGC.z)) / PI12);    // π/6 : la tangente seule
check(ARGC.k === -10 && ARGC.arccos === 10 && ARGC.arctan === 2 && new Set([ARGC.k, ARGC.arccos, ARGC.arctan]).size === 3, "arg-calc");
export const VALG = { k: 9, r2: 4 };                                      // z = 2e^{i3π/4}
VALG.z = fromPolar(VALG.r2, VALG.k);                                      // −√2 + i√2
VALG.m = modStr(Q(VALG.r2, 1), "html");                                   // le module écrit : 2
VALG.inverse = C(VALG.z.im, VALG.z.re);                                   // cos et sin intervertis : √2 − i√2
VALG.quadrant = fromPolar(VALG.r2, 12 - VALG.k);                          // le signe du quadrant perdu : √2 + i√2
check(ceq(VALG.z, C(R(0, -1), R(0, 1))) && !ceq(VALG.inverse, VALG.z) && !ceq(VALG.quadrant, VALG.z) && !ceq(VALG.quadrant, VALG.inverse), "vers-alg");

/* ---------- partie 3 : multiplier ---------- */
export const FA = { r2: 4, k: 4 };                                        // a = 2e^{iπ/3}
FA.a = fromPolar(FA.r2, FA.k);                                            // 1 + i√3
FA.z = W1;
FA.az = cmul(FA.a, FA.z);                                                 // (1 − √3) + (1 + √3)i
FA.tourne = cmul(fromPolar(1, FA.k), FA.z);                               // A : tourné de π/3, même distance
FA.agrandi = cscal(2, FA.z);                                              // B : deux fois plus loin, sans tourner
check(FA.k === 4 && Math.abs(cmodNum(FA.az) - 2 * Math.SQRT2) < 1e-9, "fois-a");
check(argK(FA.az) === 7, "fois-a : arg az = π/4 + π/3 = 7π/12");
export const CRAN_R = [Q(1, 2), Q(1), Q(2)];                              // les modules du curseur
export const CRAN_K = [2, 4, 6, 8];                                       // π/6, π/3, π/2, 2π/3
export const CRAN_RK = ["r05", "1", "2"];                                 // les clés de rapport de la scène
export const CRAN_AK = CRAN_K.map((k) => `a${k}`);
/** a = re^{iα} et az : module r√2, argument α + π/4 */
export const curseur = (i, j) => {
  const r2 = Q(CRAN_R[i][0] ** 2, CRAN_R[i][1] ** 2), k = CRAN_K[j];
  const az = { r2: Q(r2[0] * 2, r2[1]), k: k + K_W1 };
  const a = { r2, k }, ex = (p, mode) => polStr(p.r2, p.k, mode);
  return { a, az, ts: `*a* : module ${modStr(r2, "svg")}, argument ${AS(k)}`, ta: `*a* = ${ex(a, "svg")}`, taz: `*az* = ${ex(az, "svg")}`, ha: ex(a, "html"), haz: ex(az, "html") };
};
export const SG = { z: C(R(0, 0, 1), 1) };                                // √3 + i
SG.k = argK(SG.z);                                                        // π/6
SG.somme = 0 + 6;                                                         // arg √3 + arg i = 0 + π/2 : la somme des arguments
SG.inverse = argK(C(1, R(0, 0, 1)));                                      // π/3 : cos et sin intervertis
check(SG.k === 2 && SG.somme === 6 && SG.inverse === 4, "somme-arg");
export const CONJ = { zb: cconj(Z0), nzb: cneg(cconj(Z0)) };
CONJ.theta = THETA0;
CONJ.pimoins = PI - THETA0;                                               // arg(−z̄)
check(Math.abs(Math.atan2(cim(CONJ.nzb), cre(CONJ.nzb)) - CONJ.pimoins) < 1e-9, "conj-arg");

/* ---------- partie 4 : les puissances ---------- */
export const SPIR = Array.from({ length: 9 }, (_, k) => cpow(W1, k));      // (1 + i)^k, k = 0 … 8
export const MOIVRE = { n: 8, ok: SPIR[8] };                               // 16
MOIVRE.r2 = Q(2 ** MOIVRE.n, 1);                                          // ((√2)^8)² = 256, pour le module au carré ; le leurre : (8√2)² = 128
MOIVRE.fauxR2 = Q(2 * MOIVRE.n ** 2, 1);                                  // 8√2 : le module multiplié par 8
MOIVRE.mot = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"][MOIVRE.n];   // « huit »
MOIVRE.tour = angStr(MOIVRE.n * K_W1, "html");                            // n × π/4 = 2π
check(ceq(MOIVRE.ok, C(16)) && ceq(SPIR[2], C(0, 2)) && ceq(SPIR[4], C(-4)) && ceq(SPIR[6], C(0, -8)) && MOIVRE.n * K_W1 === 24, "moivre");
export const RAPP = { z: C(1, R(0, 0, -1)) };                              // 1 − i√3
RAPP.k = argK(RAPP.z);                                                    // −π/3
RAPP.arccos = Math.round(Math.acos(cre(RAPP.z) / Math.sqrt(qnum(mod2Q(RAPP.z)))) / PI12);   // π/3
RAPP.pi = RAPP.k + 12;                                                    // 2π/3 : π ajouté
check(RAPP.k === -4 && RAPP.arccos === 4 && RAPP.pi === 8 && new Set([RAPP.k, RAPP.arccos, RAPP.pi]).size === 3, "rappel");

/* ---------- partie 5 : retour à l'énigme ---------- */
export const RET = { z: Z0, w: W1 };
RET.mod = mod2Q(W1);                                                      // |1 + i|² = 2
RET.pt = cmul(P0, C(R(0, Q(1, 2)), 0));                                   // e^{iπ/4}z = (1 + 5i)/√2, sur [OM′) à la distance √13
check(Math.abs(cmodNum(RET.pt) - cmodNum(Z0)) < 1e-9 && Math.abs(Math.atan2(cim(RET.pt), cre(RET.pt)) - Math.atan2(cim(P0), cre(P0))) < 1e-9, "retour");

/* ---------- partie 6 : les transformations ---------- */
export const ROT = { om: C(1), z: Z0, k: 6 };                              // Ω(1), θ = π/2, M(3 + 2i)
ROT.e = fromPolar(1, ROT.k);                                               // e^{iπ/2} = i
ROT.v = csub(ROT.z, ROT.om);                                               // z − ω = 2 + 2i
ROT.ok = cadd(ROT.om, cmul(ROT.e, ROT.v));                                 // −1 + 2i
ROT.sansOm = cmul(ROT.e, ROT.v);                                           // −2 + 2i : le + ω oublié
ROT.sens = cadd(ROT.om, cmul(fromPolar(1, -ROT.k), ROT.v));                // 3 − 2i : le sens inverse
check(ceq(ROT.e, ci) && ceq(ROT.ok, C(-1, 2)) && ceq(ROT.sansOm, C(-2, 2)) && ceq(ROT.sens, C(3, -2)), "rotation");
check(!ceq(ROT.sansOm, IZ0) && mod2Q(ROT.v)[0] === mod2Q(csub(ROT.ok, ROT.om))[0], "rotation : ΩM = ΩM′");
export const RECO = { k: -2 };                                             // z′ = ½(√3 − i)z
RECO.a = fromPolar(1, RECO.k);
RECO.f = 2;                                                                // z′ = (1/f)(√3 − i)z
RECO.deux = cscal(RECO.f, RECO.a);                                         // √3 − i
RECO.inv = Q(1, RECO.f);                                                   // ½ : le facteur devant la parenthèse
RECO.invH = rStr(R(RECO.inv), "html");
RECO.invT = rStr(R(RECO.inv), "tex");
RECO.ecrit = `${RECO.invH}(${H(RECO.deux)})`;
RECO.tex = `${RECO.invT}(${TX(RECO.deux)})`;
RECO.mod = mod2Q(RECO.a);                                                  // 1
check(RECO.mod[0] === 1 && ceq(RECO.deux, C(R(0, 0, 1), -1)) && argK(RECO.a) === -2, "reconnaitre");
export const CENT = { a: ci, b: C(2, -2), m: C(4) };
CENT.om = cdiv(CENT.b, csub(C(1), CENT.a));                                // ω = b/(1 − a) = 2
CENT.faux1 = CENT.b;                                                       // 2 − 2i : le centre lu sur b
CENT.faux2 = cdiv(CENT.b, csub(CENT.a, C(1)));                             // −2 : le signe perdu
CENT.im = cadd(cmul(CENT.a, CENT.m), CENT.b);                              // l'image de M(4) : 2 + 2i
check(ceq(CENT.om, C(2)) && ceq(CENT.faux2, C(-2)) && ceq(cadd(cmul(CENT.a, CENT.om), CENT.b), CENT.om) && ceq(CENT.im, C(2, 2)), "centre");
export const HOMO = { a: C(-2), b: C(0, 3), m: C(2, 1) };
HOMO.om = cdiv(HOMO.b, csub(C(1), HOMO.a));                                // 3i/3 = i
HOMO.faux1 = HOMO.b;                                                       // 3i : le centre lu sur b
HOMO.faux2 = cdiv(HOMO.b, csub(C(1), C(2)));                               // −3i : rapport 2, centre recalculé
HOMO.im = cadd(cmul(HOMO.a, HOMO.m), HOMO.b);                              // −4 + i
check(ceq(HOMO.om, ci) && ceq(HOMO.faux2, C(0, -3)) && ceq(cadd(cmul(HOMO.a, HOMO.om), HOMO.b), HOMO.om) && ceq(HOMO.im, C(-4, 1)), "homothetie");

/* ---------- partie 7 : la géométrie par les complexes ---------- */
export const ANG = { A: C(1), B: C(R(1, 0, 1), 1), C: C(1, 2) };           // A(1), B(1 + √3 + i), C(1 + 2i)
ANG.u = csub(ANG.B, ANG.A); ANG.v = csub(ANG.C, ANG.A);                    // √3 + i ; 2i
ANG.ku = argK(ANG.u); ANG.kv = argK(ANG.v);                                // π/6 ; π/2
ANG.ok = ANG.kv - ANG.ku;                                                  // π/3
ANG.somme = ANG.kv + ANG.ku;                                               // 2π/3
ANG.inverse = ANG.ku - ANG.kv;                                             // −π/3
check(ANG.ku === 2 && ANG.kv === 6 && ANG.ok === 4 && ANG.somme === 8 && ANG.inverse === -4, "angle-calc");
export const NAT = { A: C(1, 1), B: C(3, 2), C: C(0, 3) };                 // A(1 + i), B(3 + 2i), C(3i)
NAT.u = csub(NAT.B, NAT.A); NAT.v = csub(NAT.C, NAT.A);                    // 2 + i ; −1 + 2i
NAT.ok = cdiv(NAT.v, NAT.u);                                               // i
NAT.faux1 = cdiv(NAT.u, NAT.v);                                            // −i : la fraction renversée
NAT.faux2 = cmul(NAT.v, cconj(NAT.u));                                     // 5i : sans diviser par |2 + i|²
NAT.d = mod2Q(NAT.u)[0];                                                   // |2 + i|² = 5
check(ceq(NAT.ok, ci) && ceq(NAT.faux1, C(0, -1)) && ceq(NAT.faux2, C(0, 5)) && NAT.d === 5, "nature");
export const ALG = { A: C(-1), B: C(1, 1), C: C(3, 2) };                   // alignés
ALG.ok = cdiv(csub(ALG.C, ALG.A), csub(ALG.B, ALG.A));                     // 2
check(ceq(ALG.ok, C(2)), "aligne");

/* ---------- partie 8 : le bac ---------- */
export const BAC18 = { a: C(Q(-1, 2), Q(3, 2)), K: 8 };                    // a = −½ + (3/2)i ; R d'angle 2π/3
BAC18.d = fromPolar(1, BAC18.K);                                           // d = −½ + (√3/2)i
BAC18.b = cmul(BAC18.d, BAC18.a);                                          // b = da
BAC18.c = cadd(BAC18.b, BAC18.a);                                          // c = b + a
BAC18.d1 = cadd(BAC18.d, C(1));                                            // d + 1 = ½ + (√3/2)i
BAC18.q = cdiv(BAC18.c, BAC18.a);                                          // c/a = ½ + (√3/2)i
BAC18.re2 = rmul(BAC18.d.re, BAC18.d.re)[0];                                // (−½)² = ¼
BAC18.im2 = rmul(BAC18.d.im, BAC18.d.im)[0];                                // (√3/2)² = ¾
BAC18.mod2 = mod2Q(BAC18.q);                                              // |c/a|² = 1
BAC18.kq = argK(BAC18.q);                                                  // π/3
BAC18.swap = 6 - BAC18.kq;                                                 // π/6 : cos et sin intervertis
check(ceq(BAC18.d, C(Q(-1, 2), R(0, 0, Q(1, 2)))) && ceq(BAC18.c, cmul(BAC18.a, BAC18.d1)) && ceq(BAC18.q, BAC18.d1) && BAC18.mod2[0] === 1 && BAC18.kq === 4, "bac 2018");
check(Math.abs(cmodNum(BAC18.b) - cmodNum(BAC18.a)) < 1e-9 && Math.abs(cmodNum(BAC18.c) - cmodNum(BAC18.a)) < 1e-9, "bac 2018 : OA = OB = OC");
BAC18.kd = argK(BAC18.d);                                                  // l'argument de d : 2π/3
check(BAC18.kd === BAC18.K, "bac 2018 : arg d");
export const BAC19 = { a: C(1, R(0, 0, -1)), b: C(2, 2), c: C(R(0, 0, 1), 1), K: -4 };   // a = 1 − i√3, b = 2 + 2i, c = √3 + i ; R d'angle −π/3
BAC19.e = fromPolar(1, BAC19.K);                                           // e^{−iπ/3} = ½ − (√3/2)i
BAC19.demi = Q(1, 2);                                                      // le ½ de « z′ = ½az » (sujet 2019)
BAC19.demiH = rStr(R(BAC19.demi), "html");
BAC19.demiA = cscal(BAC19.demi, BAC19.a);                                  // ½a
BAC19.h = cmul(BAC19.demiA, BAC19.b);                                      // h = ½ab
BAC19.p = csub(BAC19.a, BAC19.c);                                          // p = a − c
BAC19.ip = cmul(ci, BAC19.p);                                              // ip = h
BAC19.hp = cdiv(BAC19.h, BAC19.p);                                         // h/p = i
check(ceq(BAC19.e, BAC19.demiA) && ceq(BAC19.h, BAC19.ip) && ceq(BAC19.hp, ci) && BAC19.hp.im[0][0] === 1, "bac 2019");
check(!ceq(cmul(fromPolar(1, 4), BAC19.b), BAC19.h) && !ceq(cadd(BAC19.demiA, BAC19.b), BAC19.h), "bac 2019 : les leurres de bac-2-b ne sont pas h");

/* ---------- partie 9 : le bilan ---------- */
export const Q1 = { q: C(0, 2) };                                          // (c − a)/(b − a) = 2i
Q1.m = MOD(Q1.q);                                                          // |2i| = 2 : AC = 2AB
Q1.k = argK(Q1.q);                                                         // arg 2i = π/2 : l'angle droit en A
check(Q1.m === "2", "q1");
export const Q2 = { a: ci, b: C(4) };                                      // z′ = iz + 4
Q2.om = cdiv(Q2.b, csub(C(1), Q2.a));                                      // 2 + 2i
check(ceq(Q2.om, C(2, 2)) && ceq(cadd(cmul(Q2.a, Q2.om), Q2.b), Q2.om), "q2");
export const Q3 = { r: -2, al: Q(1, 5) };                                  // −2(cos(π/5) + i sin(π/5))
Q3.ok = Q(Q3.al[0] + Q3.al[1], Q3.al[1]);                                  // π/5 + π = 6π/5
Q3.neg = Q(-Q3.al[0], Q3.al[1]);                                           // −π/5 : l'opposé traité comme le conjugué
Q3.reduit = Q(Q3.ok[0] - 2 * Q3.ok[1], Q3.ok[1]);                          // 6π/5 − 2π = −4π/5
check(Q3.ok[0] === 6 && Q3.reduit[0] === -4, "q3");

/* ---------- le bac 2021 (SExp, session normale, exercice 3, question 4) : rotation de centre A, losange ADIO ---------- */
export const BAC21 = { a: fromPolar(1, 2), i: C(1) };                      // a = e^{iπ/6} = √3/2 + i/2
BAC21.c = cconj(BAC21.a);
BAC21.d = cadd(cmul(ci, csub(BAC21.c, BAC21.a)), BAC21.a);               // d = i(ā − a) + a
check(ceq(BAC21.d, cadd(BAC21.a, C(1))) && ceq(csub(BAC21.d, BAC21.a), BAC21.i) && Math.abs(cmodNum(BAC21.a) - 1) < 1e-9, "bac 2021 : d = a + 1, ADIO losange");

/* ---------- la scène `plan` : les listes fermées ---------- */
/** le point principal : une clé → son affixe exacte */
export const ZS = { z0: Z0, fa: W1, argc: ARGC.z, valg: VALG.z, rap: RAPP.z, sg: SG.z, cm: CENT.m, hm: HOMO.m, a18: BAC18.a, w1: W1, un: C(1), sg1: C(R(0, 0, 1)), i1: ci };
/** les centres, les angles (clé « a<k » = kπ/12) et les rapports */
export const CENTRES = { O: C(0), "1": ROT.om, "2": CENT.om, i: HOMO.om };
export const ANGS = Object.fromEntries(Array.from({ length: 49 }, (_, i) => [`a${i - 24}`, (i - 24) * PI12]));
export const RAPS = { "1": 1, "2": 2, r2: Math.SQRT2, m2: -2, r05: 0.5 };
/** les trois emplacements candidats, dans l'ordre A, B, C */
export const OPTS = { ouva: [IZ0, P0, T0], foisa: [FA.tourne, FA.agrandi, FA.az] };
export const ABC = ["A", "B", "C"];
/** les points supplémentaires : clé → [{ z, nom?, g? }] ; g : le groupe (visible quand pv ≥ g) */
export const PTS = {
  w1: [{ z: W1, pos: "m", ray: true }],
  om1: [{ z: ROT.om, nom: `Ω(${S(ROT.om)})`, pos: "B" }],
  om2: [{ z: CENT.om, nom: `Ω(${S(CENT.om)})`, pos: "B" }],
  omi: [{ z: HOMO.om, nom: `Ω(${S(HOMO.om)})` }],
  moiv: [{ z: C(1) }, { z: W1 }],
  sg0: [{ z: ZS.sg1 }, { z: ci }],
  ret: [{ z: RET.pt, nom: `(${S(W1)})*z*/${modStr(RET.mod, "svg")}`, g: 1, pos: "a" }],
  bac1: [{ z: BAC18.b, nom: "B", g: 1 }, { z: BAC18.c, nom: "C", g: 2, pos: "g" }],
  bac21: [{ z: BAC21.a, nom: "A", g: 1 }, { z: BAC21.c, nom: "C", g: 1 }, { z: BAC21.d, nom: "D", g: 2 }, { z: BAC21.i, nom: "I", g: 2 }],
  bac2: [{ z: BAC19.a, nom: "A", g: 1 }, { z: BAC19.b, nom: "B", g: 1 }, { z: BAC19.c, nom: "C", g: 1 }, { z: BAC19.h, nom: "H", g: 2 }, { z: BAC19.p, nom: "P", g: 2 }],
};
/** les triangles : sommets, angle droit, côtés égaux, vecteurs, simple droite */
export const TRI = {
  nat: { P: { A: NAT.A, B: NAT.B, C: NAT.C }, droit: "A", egal: [["A", "B"], ["A", "C"]] },
  ang: { P: { A: ANG.A, B: ANG.B, C: ANG.C }, vec: true, lab: { A: [-24, -16] } },
  alg: { P: { A: ALG.A, B: ALG.B, C: ALG.C }, ligne: true, lab: { A: [-22, -26], B: [-16, -26] } },
  bac21: { P: { A: BAC21.a, D: BAC21.d, I: BAC21.i, O: C(0) }, egal: [["O", "A"], ["O", "I"]], sans: true },
  bacc: { P: { O: C(0), A: BAC18.a, C: BAC18.c }, egal: [["O", "A"], ["O", "C"]], sans: true },
};
const ang = (z) => Math.atan2(cim(z), cre(z));
/** les arcs d'angle : { c : centre exact, a0, a1 : radians, r : rayon (unités de scène), g : 0 toujours là, 1 à la révélation,
 *  l0 : étiquette avant, l1 : étiquette après }. Une mesure négative se trace dans le sens indirect. */
export const ARCS = {
  wessel: [
    { c: C(0), a0: 0, a1: K_W1 * PI12, r: 38, la: 0.27, lr: 70, g: 0, l0: AS(K_W1), l1: AS(K_W1) },
    { c: C(0), a0: 0, a1: THETA0, r: 100, g: 0, l0: "", l1: "θ" },
    { c: C(0), a0: 0, a1: THETA0 + PI / 4, r: 140, la: 0.82, g: 0, l0: "", l1: "θ + π/4" },
    { c: C(0), a0: THETA0, a1: THETA0 + PI / 4, r: 196, la: 0.85, lr: 222, g: 1, l0: "", l1: AS(K_W1) },
  ],
  argz: [{ c: C(0), a0: 0, a1: THETA0, r: 84, g: 0, l0: "arg *z*", l1: "arg *z*" }],
  trigo: [{ c: C(0), a0: 0, a1: THETA0, r: 84, g: 0, l0: "θ", l1: "θ" }],
  argc: [{ c: C(0), a0: 0, a1: angNum(ARGC.k), r: 70, la: 0.3, g: 1, l0: "", l1: AS(ARGC.k) }],
  valg: [{ c: C(0), a0: 0, a1: angNum(VALG.k), r: 56, la: 0.25, g: 1, l0: "", l1: AS(VALG.k) }],
  rap: [{ c: C(0), a0: 0, a1: angNum(RAPP.k), r: 70, lr: 104, g: 1, l0: "", l1: AS(RAPP.k) }],
  sg: [{ c: C(0), a0: 0, a1: angNum(SG.k), r: 50, la: 1.5, lr: 98, g: 1, l0: "", l1: AS(SG.k) }],
  fois: [{ c: C(0), a0: K_W1 * PI12, a1: K_W1 * PI12 + angNum(FA.k), r: 70, lr: 86, g: 1, l0: "", l1: AS(FA.k) }],
  conj: [{ c: C(0), a0: 0, a1: THETA0, r: 84, g: 0, l0: "arg *z*", l1: "arg *z*" }, { c: C(0), a0: 0, a1: CONJ.pimoins, r: 140, g: 1, l0: "", l1: "π − θ" }],
  ang1: [{ c: ANG.A, a0: ANG.ku * PI12, a1: ANG.kv * PI12, r: 34, g: 1, l0: "", l1: "" }],
  ang2: [{ c: ANG.A, a0: ANG.ku * PI12, a1: ANG.kv * PI12, r: 34, lr: 62, g: 1, l0: "", l1: AS(ANG.ok) }],
  bacc: [{ c: C(0), a0: ang(BAC18.a), a1: ang(BAC18.c), r: 50, g: 1, l0: "", l1: AS(BAC18.kq) }],
};
