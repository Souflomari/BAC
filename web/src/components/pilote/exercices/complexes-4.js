// @ts-nocheck
/**
 * Les exercices de la leçon « Nombres complexes : compléments SM » (V3), tous réservés à la filière SM.
 * Format : voir modele.js. Chaque réponse est calculée ici, en arithmétique exacte (le corps a + b√2 + c√3 + d√6 de
 * complexes-2-corps.js) : aucune tolérance numérique, les options sont des expressions exactes. Une expression
 * trigonométrique se compare par sa valeur en trois points tirés (0, π/5, 2π/7 : aucun multiple de π/12, pour qu'une
 * coïncidence aux valeurs remarquables ne passe pas). Un tirage est refait tant qu'un leurre égale la bonne réponse ou un
 * autre leurre ; le vérificateur (scripts/pilotes-exercices.mjs) rejoue des centaines de tirages.
 *
 * Cinq gabarits, dans l'ordre de la leçon : résoudre zⁿ = a ; développer cos nx et les formules de transformation (la somme
 * 1 + e^{iθ} et sa différence, e^{ix} ± e^{iy}, cos x ± cos y) ; les composées de transformations et le centre d'une rotation ;
 * un lieu défini par un argument, puis quatre points cocycliques ; le barycentre.
 * Niveaux (un par gabarit dans le format, classés par le libellé des habiletés du cadre SM) : `racines-n` et `barycentre` nomment
 * la technique (niveau 1), `developper-transformer` et `composees` donnent la forme d'un sujet sans nommer la technique
 * (niveau 2), `cercle-cocyclicite` demande de traduire sans route (niveau 3) : 40 / 40 / 20, les poids du cadre SM.
 * Le fichier est autonome : il ne lit que deux modules avec leur extension, parce qu'on le lance directement avec Node.
 * Capacités : cadre 2025, maths-sm 2.2.1 à 2.2.4 et 2.2.7 à 2.2.10.
 */
import {
  Q, R, C, ci, cadd, csub, cneg, cconj, cmul, cscal, cdiv, ceq, cnum, mod2Q, fromPolar, argK, angStr, angRed,
  zStr, rStr, polStr, rneg, radd, rnum, rmul, rscal, cosSin, rzero, sqrtInt, qnum, cpow, cmodNum,
} from "../complexes-2-corps.js";
import { exStr } from "../complexes-3-corps.js";

const PI = Math.PI;
const D = (s) => `$${s}$`;
const T = (z) => zStr(z, "tex");
const dz = (z) => D(T(z));
const K = (k) => angRed(k);
const A = (k) => piK(K(k));
const tirer = (h, f, bon) => {
  for (let i = 0; i < 600; i++) { let r = null; try { r = f(); } catch (e) { r = null; if (typeof process !== "undefined" && process.env && process.env.DEBUG_TIRER) console.error(String(e.message).slice(0, 120)); } if (r && bon(r)) return r; }
  throw new Error("complexes-4 : aucun tirage valide");
};
const valide = (t) => t.questions.every((q) => q.type !== "qcm" || new Set(q.options.map((o) => o.t)).size === q.options.length);
const qcm = (h, q, bonne, fautes) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...fautes]) });
const faute = (t, fb, erreur) => ({ t, fb, erreur });
const gauss = (h, m = 3) => C(h.int(-m, m), h.int(-m, m));
const gaussNonNul = (h, m = 3) => { let z; do z = gauss(h, m); while (ceq(z, C(0))); return z; };
/** z − o, écrit comme on l'écrit à la main : « z + 2 », « z - 3i », « z - 1 - 2i » (o : un entier de Gauss) */
const moins = (o) => {
  const re = -o.re[0][0], im = -o.im[0][0];
  return `${re === 0 ? "" : ` ${re < 0 ? "-" : "+"} ${Math.abs(re)}`}${im === 0 ? "" : ` ${im < 0 ? "-" : "+"} ${Math.abs(im) === 1 ? "" : Math.abs(im)}i`}`;
};
const diffZ = (o) => `z${moins(o)}`;
const tests = [0, PI / 5, (2 * PI) / 7];
const egalesR = (f, g) => tests.every((x) => Math.abs(f(x) - g(x)) < 1e-9);
/** une fraction de π : [n, d] → « \dfrac{5\pi}{6} », « -\dfrac{\pi}{4} », « \pi » */
const piQ = (q) => {
  q = Q(q[0], q[1]);
  const [n, d] = q, N = Math.abs(n), neg = n < 0;
  if (n === 0) return "0";
  return `${neg ? "-" : ""}${d === 1 ? `${N === 1 ? "" : N}\\pi` : `\\dfrac{${N === 1 ? "" : N}\\pi}{${d}}`}`;
};
const piK = (k) => piQ([k, 12]);
const eK = (k) => `e^{${k < 0 ? "-" : ""}i${piK(Math.abs(k)).replace(/\\dfrac/g, "\\frac")}}`;
/** un module quelconque k√m sous forme tex */
const racMod = (r2) => { const [f, m] = sqrtInt(r2); return m === 1 ? String(f) : `${f === 1 ? "" : f}\\sqrt{${m}}`; };
const POS = { 1: 0, 2: 1, 3: 2, 6: 3 };
const modR = (r2) => { const [f, m] = sqrtInt(r2); const x = R(); x[POS[m]] = Q(f); return x; };
/** la forme exponentielle de z (module et argument exacts) : { k, r2 } ou null */
const polaire = (z) => { const k = argK(z); return k == null ? null : { k, r2: mod2Q(z) }; };

export const EXERCICES = [
  /* 1 — résoudre zⁿ = a : le module, le nombre, la liste des arguments, l'interprétation */
  {
    id: "racines-n",
    titre: "Résoudre une équation zⁿ = a",
    niveau: 1,
    capacites: ["maths-sm 2.2.7", "maths-sm 2.2.1", "maths-sm 2.2.3"],
    erreurs: ["module gardé à R au lieu de sa racine n-ième", "module divisé par n au lieu de sa racine n-ième", "racine carrée prise pour la racine n-ième", "argument non divisé par n", "écart π/n au lieu de 2π/n", "nombre de solutions diminué de 1", "nombre de solutions augmenté de 1", "nombre de solutions doublé", "une seule solution comptée", "rayon du polygone pris égal à |a|", "centre du polygone pris en a"],
    gen(h) {
      return tirer(h, () => {
        const n = h.pick([2, 3, 4, 6]);
        const rho = h.pick({ 2: [4, 8, 9], 3: [2, 3, 4], 4: [2, 3], 6: [2] }[n]), Rr = rho ** n;
        const q = h.pick([1, 2, 3, 4, 5, 6, -1, -2, -3, -4, -5, -6]);
        const Phi = angRed(n * q);
        if (Phi === 0) throw new Error("Φ = 0 : le leurre « argument non divisé » égale la bonne réponse");
        if (angRed((n - 1) * Phi) === 0) throw new Error("(n − 1)Φ ≡ 0 : le leurre « argument non divisé » donne les mêmes arguments que la bonne réponse");
        const a = polStr(Q(Rr * Rr), Phi, "tex");
        const pasQ = Q(2, n), Phin = Q(Phi, 12 * n), PhiQ = Q(Phi, 12);
        const gcd = (u, v) => (v ? gcd(v, u % v) : u);
        const pas = (m) => { const g0 = gcd(m, n), nu = m / g0, de = n / g0, t = `${nu === 1 ? "" : nu}k\\pi`; return de === 1 ? t : `\\dfrac{${t}}{${de}}`; };
        const ok = `\\alpha_k = ${piQ(Phin)} + ${pas(2)}`, f1 = `\\alpha_k = ${piQ(PhiQ)} + ${pas(2)}`, f2 = `\\alpha_k = ${piQ(Phin)} + ${pas(1)}`;
        const mauvaisMod = n === 2 ? (Rr % 2 === 0 ? String(Rr / 2) : `\\dfrac{${Rr}}{${n}}`) : racMod(Rr);
        // ni la valeur du rayon ni le nombre de points : toutes les questions sont à l'écran ensemble, elles donneraient les réponses des deux premières
        const cercleTxt = (centre, rayon) => `le cercle de centre ${centre} et de rayon $${rayon}$`;
        const nbPaires = [[n - 1, n + 1], [n + 1, 2 * n], [1, 2 * n], [1, n - 1]];
        const nbFaux = h.pick(nbPaires);
        const nbFb = { [n - 1]: [`Tu t’es arrêté trop tôt : $k$ va de $0$ à $${n - 1}$, soit ${n} valeurs distinctes.`, "nombre de solutions diminué de 1"], [n + 1]: [`Tu as compté $k = ${n}$ en plus : il redonne $k = 0$, et il y a ${n} solutions.`, "nombre de solutions augmenté de 1"], [2 * n]: [`Tu as compté chaque solution deux fois : $\\alpha$ n’est défini qu’à $2\\pi$ près, il y a ${n} solutions, pas $${2 * n}$.`, "nombre de solutions doublé"], 1: [`Tu as compté une seule solution : $\\rho$ est unique, mais $\\alpha$ prend ${n} valeurs distinctes modulo $2\\pi$.`, "une seule solution comptée"] };
        if (new Set([n, ...nbFaux]).size < 3) throw new Error("nombres de solutions égaux");
        if (n === 2 && Rr / 2 === rho) throw new Error("R/2 = ρ");
        const lst = Array.from({ length: n }, (_, k) => cscal(rho, fromPolar(1, (Phi + 24 * k) / n)));
        if (lst.some((z, k) => !ceq(cpow(z, n), polaireVers(Rr, Phi)))) throw new Error("une solution fausse");
        return {
          enonce: `<p>On pose $a = ${a}$ et on considère dans $\\mathbb{C}$ l’équation $z^{${n}} = a$.</p>`,
          questions: [
            qcm(h, `On cherche les solutions sous la forme $z = \\rho e^{i\\alpha}$, avec $\\rho > 0$. Quelle est la valeur de $\\rho$ ?`, D(String(rho)), [
              faute(D(String(Rr)), `Tu as gardé le module de $a$ : $\\rho^{${n}} = ${Rr}$ donne $\\rho = ${rho}$, la racine ${n}-ième de ${Rr}.`, "module gardé à R au lieu de sa racine n-ième"),
              faute(D(mauvaisMod), n === 2 ? `Tu as divisé par ${n} au lieu de prendre une racine : $\\rho^{${n}} = ${Rr}$ donne $\\rho = ${rho}$.` : `Tu as pris la racine carrée : il faut la racine ${n}-ième, $\\rho^{${n}} = ${Rr}$ donne $\\rho = ${rho}$.`, n === 2 ? "module divisé par n au lieu de sa racine n-ième" : "racine carrée prise pour la racine n-ième")]),
            qcm(h, `Combien l’équation a-t-elle de solutions dans $\\mathbb{C}$ ?`, D(String(n)), [
              ...nbFaux.map((v) => faute(D(String(v)), nbFb[v][0], nbFb[v][1]))]),
            qcm(h, `Quels sont les arguments $\\alpha_k$ des solutions ($k$ entier) ?`, D(ok), [
              faute(D(f1), `Tu n’as pas divisé l’argument de $a$ par ${n} : $${n}\\alpha \\equiv ${piQ(PhiQ)}\\ [2\\pi]$ donne $\\alpha = ${piQ(Phin)} + ${pas(2)}$.`, "argument non divisé par n"),
              faute(D(f2), `Tu as pris l’écart $\\dfrac{\\pi}{${n}}$ : l’écart entre deux solutions voisines est $\\dfrac{2\\pi}{${n}}$.`, "écart π/n au lieu de 2π/n")]),
            qcm(h, "Les points dont les affixes sont les solutions sont régulièrement répartis sur…", cercleTxt("$O$", "\\rho"), [
              faute(cercleTxt("$O$", "|a|"), `Tu as pris le module de $a$ pour le rayon : le rayon est $\\rho = ${rho}$.`, "rayon du polygone pris égal à |a|"),
              faute(cercleTxt("le point d’affixe $a$", "\\rho"), "Tu as pris $a$ pour le centre : toutes les solutions sont à la même distance de $O$.", "centre du polygone pris en a")]),
          ],
          correction: [
            { tex: `z = \\rho e^{i\\alpha} \\Rightarrow z^{${n}} = \\rho^{${n}} e^{i${n}\\alpha}`, r: "La formule de Moivre." },
            { tex: `\\rho^{${n}} = ${Rr} \\Rightarrow \\rho = ${rho}, \\qquad ${n}\\alpha \\equiv ${piQ(PhiQ)}\\ [2\\pi]`, r: "Deux complexes non nuls égaux ont même module et même argument, à $2\\pi$ près." },
            { tex: ok, r: `On divise par ${n} : l’écart entre deux solutions est $${piQ(pasQ)}$ et $k$ va de $0$ à $${n - 1}$.` },
            { tex: `\\begin{aligned} S = \\{ & ${lst.map((z) => T(z)).reduce((acc, z, i) => acc + (i === 0 ? "" : i % (lst.some((z) => T(z).length > 22) ? 1 : 2) === 0 ? ", \\\\ & " : ", \\; ") + z, "")} \\} \\end{aligned}`, r: `${n} solutions : ${n === 2 ? `deux points diamétralement opposés du cercle de centre $O$ et de rayon $${rho}$` : `les sommets d’un polygone régulier de centre $O$ et de rayon $${rho}$`}.` },
          ],
        };
      }, valide);
    },
  },

  /* 2 — développer cos nx, l'angle moitié et son signe, les formules de transformation */
  {
    id: "developper-transformer",
    titre: "Développer, ou transformer une somme ou une différence",
    niveau: 2,
    capacites: ["maths-sm 2.2.4", "maths-sm 2.2.1", "maths-sm 2.2.3"],
    erreurs: ["i² oublié en développant", "partie réelle d’une puissance prise pour la puissance de la partie réelle", "i³ pris pour i", "terme en i³ oublié", "partie réelle prise pour la partie imaginaire", "angle moitié perdu", "signe de 2cos(θ/2) non corrigé", "arg(−z) pris pour −arg z", "somme traitée comme un produit", "cos et sin intervertis", "i oublié dans une différence", "différence traitée comme une somme"],
    gen(h) {
      return tirer(h, () => {
        const type = h.pick(["dev", "dev", "somme", "difference", "produit"]);
        if (type === "dev") {
          const f = h.pick(["cos2", "cos3", "sin3"]);
          const c = (x) => Math.cos(x), s = (x) => Math.sin(x);
          const T0 = {
            cos2: { nom: "\\cos 2x", ok: ["\\cos^2 x - \\sin^2 x", (x) => c(x) ** 2 - s(x) ** 2], f1: ["\\cos^2 x + \\sin^2 x", (x) => c(x) ** 2 + s(x) ** 2, "Tu as oublié que $i^2 = -1$ : le terme $i^2\\sin^2 x$ vaut $-\\sin^2 x$.", "i² oublié en développant"], f2: ["\\cos^2 x", (x) => c(x) ** 2, "Tu as pris la partie réelle d’un carré pour le carré de la partie réelle : le terme en $i^2$ est réel aussi.", "partie réelle d’une puissance prise pour la puissance de la partie réelle"], exp: "(\\cos x + i\\sin x)^2", ligne: "\\cos^2 x + 2i\\cos x\\sin x + i^2\\sin^2 x", part: "réelle", p: "Re" },
            cos3: { nom: "\\cos 3x", ok: ["\\cos^3 x - 3\\cos x\\sin^2 x", (x) => c(x) ** 3 - 3 * c(x) * s(x) ** 2], f1: ["\\cos^3 x + 3\\cos x\\sin^2 x", (x) => c(x) ** 3 + 3 * c(x) * s(x) ** 2, "Tu as oublié que $i^2 = -1$ : le terme $3i^2\\cos x\\sin^2 x$ vaut $-3\\cos x\\sin^2 x$.", "i² oublié en développant"], f2: ["\\cos^3 x", (x) => c(x) ** 3, "Tu as pris la partie réelle d’un cube pour le cube de la partie réelle : le terme en $i^2$ est réel aussi.", "partie réelle d’une puissance prise pour la puissance de la partie réelle"], exp: "(\\cos x + i\\sin x)^3", ligne: "\\cos^3 x + 3i\\cos^2 x\\sin x + 3i^2\\cos x\\sin^2 x + i^3\\sin^3 x", part: "réelle", p: "Re" },
            sin3: { nom: "\\sin 3x", ok: ["3\\cos^2 x\\sin x - \\sin^3 x", (x) => 3 * c(x) ** 2 * s(x) - s(x) ** 3], f1: ["3\\cos^2 x\\sin x + \\sin^3 x", (x) => 3 * c(x) ** 2 * s(x) + s(x) ** 3, "Tu as oublié que $i^3 = -i$ : le terme $i^3\\sin^3 x$ vaut $-i\\sin^3 x$.", "i³ pris pour i"], f2: ["3\\cos^2 x\\sin x", (x) => 3 * c(x) ** 2 * s(x), "Tu as gardé un seul terme de la partie imaginaire : le terme en $i^3$ est imaginaire aussi.", "terme en i³ oublié"], exp: "(\\cos x + i\\sin x)^3", ligne: "\\cos^3 x + 3i\\cos^2 x\\sin x + 3i^2\\cos x\\sin^2 x + i^3\\sin^3 x", part: "imaginaire", p: "Im" },
          }[f];
          const cible = f === "cos2" ? (x) => Math.cos(2 * x) : f === "cos3" ? (x) => Math.cos(3 * x) : (x) => Math.sin(3 * x);
          if (!egalesR(T0.ok[1], cible)) throw new Error("développement faux");
          if (egalesR(T0.f1[1], cible) || egalesR(T0.f2[1], cible) || egalesR(T0.f1[1], T0.f2[1])) throw new Error("un leurre égale la bonne réponse");
          return {
            enonce: `<p>Pour tout réel $x$, la formule de Moivre donne $\\cos ${f === "cos2" ? 2 : 3}x + i\\sin ${f === "cos2" ? 2 : 3}x = ${T0.exp}$.</p>`,
            questions: [qcm(h, `En développant, quelle est l’expression de $${T0.nom}$ ?`, D(T0.ok[0]), [faute(D(T0.f1[0]), T0.f1[2], T0.f1[3]), faute(D(T0.f2[0]), T0.f2[2], T0.f2[3])])],
            correction: [
              { tex: `${T0.exp} = ${T0.ligne}`, r: "On développe avec le binôme." },
              { tex: `${T0.nom} = ${T0.ok[0]}`, r: `On garde la partie ${T0.part} du développement, avec $i^2 = -1$ et $i^3 = -i$.` },
            ],
          };
        }
        if (type === "somme" || type === "difference") {
          const som = type === "somme";
          const kt = h.pick([2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22].filter((k) => (som ? k !== 12 : true)));   // θ = kπ/12, pair : θ/2 est un multiple de π/12
          const th = kt, dm = th / 2;
          const z = som ? cadd(C(1), fromPolar(1, th)) : csub(C(1), fromPolar(1, th));
          const cdm = cosSin(dm)[0], sdm = cosSin(dm)[1];
          const vraiMod = som ? rscal(2, cdm) : rscal(2, sdm);                     // 2cos(θ/2) ou 2sin(θ/2) (signés)
          const neg = rnum(vraiMod) < 0;
          const modOk = neg ? rneg(vraiMod) : vraiMod;
          // 1 − e^{iθ} = −2i sin(θ/2)e^{iθ/2} = 2 sin(θ/2) e^{i(θ/2 − π/2)} (sin(θ/2) > 0 pour 0 < θ < 2π)
          const argOk = som ? (neg ? dm + 12 : dm) : dm - 6 + (neg ? 12 : 0);
          const P = polaire(z);
          if (!P || K(P.k) !== K(argOk) || !(Math.abs(rnum(modOk) - Math.sqrt(qnum(P.r2))) < 1e-9)) throw new Error("module et argument faux");
          const mod = (r) => exStr(r, "tex");
          const fmt = (m, a) => `module $${m}$, argument $${A(a)}$`;
          const ok = fmt(mod(modOk), argOk);
          const faux = som
            ? [
              neg
                ? [fmt(mod(modOk), dm), "Tu as pris la valeur absolue pour le module, mais tu as gardé l’argument $\\dfrac{\\theta}{2}$ : le signe négatif de $2\\cos\\dfrac{\\theta}{2}$ est un demi-tour, il ajoute $\\pi$ à l’argument.", "signe de 2cos(θ/2) non corrigé"]
                : [fmt("2", th), "Tu as additionné les modules et les arguments, comme si une somme suivait la règle du produit : la somme est la diagonale d’un losange.", "somme traitée comme un produit"],
              neg
                ? [fmt(mod(modOk), -dm), "Tu as pris $-z$ pour le conjugué : $\\arg(-z) = \\arg z + \\pi$, et non $-\\arg z$.", "arg(−z) pris pour −arg z"]
                : [fmt(mod(modOk), th), "Tu as perdu l’angle moitié : l’argument de $1 + e^{i\\theta}$ est $\\dfrac{\\theta}{2}$, pas $\\theta$.", "angle moitié perdu"],
            ]
            : [
              [fmt(mod(modOk), dm), "Tu as oublié le facteur $-i$ de $1 - e^{i\\theta} = -2i\\sin\\dfrac{\\theta}{2}\\,e^{i\\theta/2}$ : il ajoute $-\\dfrac{\\pi}{2}$ à l’argument.", "i oublié dans une différence"],
              [fmt(mod(rnum(rscal(2, cdm)) < 0 ? rneg(rscal(2, cdm)) : rscal(2, cdm)), argOk), "Tu as pris le cosinus pour le sinus : la différence donne $2\\sin\\dfrac{\\theta}{2}$, la somme $2\\cos\\dfrac{\\theta}{2}$.", "différence traitée comme une somme"],
            ];
          if (!som && rzero(rscal(2, cdm))) throw new Error("module nul");
          const textes = [ok, ...faux.map((f) => f[0])];
          if (new Set(textes).size < 3) throw new Error("options égales");
          const nom = som ? "1 + e^{i\\theta}" : "1 - e^{i\\theta}";
          return {
            enonce: `<p>On pose $\\theta = ${piK(th)}$ et $z = ${nom}$. On écrit $z$ sous forme exponentielle.</p>`,
            questions: [qcm(h, `Quels sont le module et l’argument de $z$ (l’argument dans $]-\\pi\\,;\\pi]$) ?`, ok, faux.map(([t, fb, e]) => faute(t, fb, e)))],
            correction: som
              ? [
                { tex: "1 + e^{i\\theta} = e^{i\\theta/2}\\left(e^{-i\\theta/2} + e^{i\\theta/2}\\right) = 2\\cos\\dfrac{\\theta}{2}\\, e^{i\\theta/2}", r: "On met $e^{i\\theta/2}$ en facteur, puis Euler à l’angle $\\theta/2$." },
                { tex: `2\\cos ${A(dm)} = ${rStr(vraiMod, "tex")}`, r: neg ? "Ce nombre est négatif : ce n’est pas le module, le demi-tour ajoute $\\pi$ à l’argument." : "Ce nombre est positif : c’est le module." },
                { tex: `z = ${mod(modOk) === "1" ? "" : `${mod(modOk)}\\, `}${eK(K(argOk))}`, r: "Module et argument." },
              ]
              : [
                { tex: "1 - e^{i\\theta} = e^{i\\theta/2}\\left(e^{-i\\theta/2} - e^{i\\theta/2}\\right) = -2i\\sin\\dfrac{\\theta}{2}\\, e^{i\\theta/2}", r: "$e^{ia} - e^{-ia} = 2i\\sin a$, donc $e^{-ia} - e^{ia} = -2i\\sin a$." },
                { tex: `-i = e^{-i\\pi/2}, \\quad 2\\sin ${A(dm)} = ${rStr(vraiMod, "tex")} > 0`, r: "Le facteur $-i$ ajoute $-\\dfrac{\\pi}{2}$ à l’argument, et le sinus est positif." },
                { tex: `z = ${mod(modOk) === "1" ? "" : `${mod(modOk)}\\, `}${eK(K(argOk))}`, r: "Module et argument." },
              ],
          };
        }
        // « produit » : cos x ± cos y, sin x ± sin y comme produit de deux facteurs
        const x = h.pick([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]) * 2, y = h.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]) * 2;
        if (x === y) throw new Error("x = y");
        const forme = h.pick(["cos+", "cos-", "sin+", "sin-"]);
        const [fn, sg] = [forme.slice(0, 3), forme[3]];
        const S1 = (x + y) / 2, S2 = (x - y) / 2;
        const g = (k) => (PI * k) / 12;
        const val = { "cos+": Math.cos(g(x)) + Math.cos(g(y)), "cos-": Math.cos(g(x)) - Math.cos(g(y)), "sin+": Math.sin(g(x)) + Math.sin(g(y)), "sin-": Math.sin(g(x)) - Math.sin(g(y)) }[forme];
        const a = `\\dfrac{x + y}{2}`, b = `\\dfrac{x - y}{2}`;
        const ab = `, où $a = ${a}$ et $b = ${b}$`;
        if (Math.abs(val) < 1e-9) throw new Error("somme nulle : le contrôle ne contrôle rien");
        const bonnes = { "cos+": [`2\\cos ${a}\\cos ${b}`, 2 * Math.cos(g(S1)) * Math.cos(g(S2))], "cos-": [`-2\\sin ${a}\\sin ${b}`, -2 * Math.sin(g(S1)) * Math.sin(g(S2))], "sin+": [`2\\sin ${a}\\cos ${b}`, 2 * Math.sin(g(S1)) * Math.cos(g(S2))], "sin-": [`2\\cos ${a}\\sin ${b}`, 2 * Math.cos(g(S1)) * Math.sin(g(S2))] };
        const fautes = {
          "cos+": [[`2\\cos (x + y)\\cos (x - y)`, 2 * Math.cos(g(x + y)) * Math.cos(g(x - y)), "Tu as perdu l’angle moitié : le facteur commun est $e^{i(x+y)/2}$.", "angle moitié perdu"], [`2\\sin ${a}\\cos ${b}`, 2 * Math.sin(g(S1)) * Math.cos(g(S2)), "Tu as pris la partie imaginaire : la partie réelle de $e^{i(x+y)/2}$ est un cosinus.", "cos et sin intervertis"]],
          "cos-": [[`2\\sin ${a}\\sin ${b}`, 2 * Math.sin(g(S1)) * Math.sin(g(S2)), "Tu as perdu le signe : la partie réelle de $2i\\sin b\\,e^{ia}$ est $-2\\sin a\\sin b$, à cause du facteur $i$" + ab + ".", "i oublié dans une différence"], [`-2\\cos ${a}\\cos ${b}`, -2 * Math.cos(g(S1)) * Math.cos(g(S2)), "Tu as traité la différence comme la somme : la différence porte le facteur $2i\\sin b$, pas $2\\cos b$" + ab + ".", "différence traitée comme une somme"]],
          "sin+": [[`2\\cos ${a}\\cos ${b}`, 2 * Math.cos(g(S1)) * Math.cos(g(S2)), "Tu as pris la partie réelle : la partie imaginaire de $e^{i(x+y)/2}$ est un sinus.", "cos et sin intervertis"], [`2\\sin (x + y)\\cos (x - y)`, 2 * Math.sin(g(x + y)) * Math.cos(g(x - y)), "Tu as perdu l’angle moitié : le facteur commun est $e^{i(x+y)/2}$.", "angle moitié perdu"]],
          "sin-": [[`-2\\sin ${a}\\sin ${b}`, -2 * Math.sin(g(S1)) * Math.sin(g(S2)), "Tu as pris la partie réelle : celle de $2i\\sin b\\,e^{ia}$ est $-2\\sin a\\sin b$, alors qu’on demande la partie imaginaire, $2\\sin b\\cos a$" + ab + ".", "partie réelle prise pour la partie imaginaire"], [`2\\sin ${a}\\cos ${b}`, 2 * Math.sin(g(S1)) * Math.cos(g(S2)), "Tu as pris la formule de la somme : pour une différence, le facteur est $2i\\sin b$, et sa partie imaginaire $2\\sin b\\cos a$" + ab + ".", "différence traitée comme une somme"]],
        }[forme];
        const [bonne, bv] = bonnes[forme];
        if (Math.abs(bv - val) > 1e-9) throw new Error("formule fausse");
        if (fautes.some(([, v]) => Math.abs(v - val) < 1e-9) || Math.abs(fautes[0][1] - fautes[1][1]) < 1e-9) throw new Error("un leurre égale la bonne réponse");
        const nomF = `\\${fn} x ${sg === "+" ? "+" : "-"} \\${fn} y`;
        return {
          enonce: `<p>Pour tous réels $x$ et $y$, on transforme $e^{ix} ${sg === "+" ? "+" : "-"} e^{iy}$ en mettant une exponentielle en facteur, puis avec les formules d’Euler.</p>`,
          questions: [qcm(h, `En prenant la partie ${fn === "cos" ? "réelle" : "imaginaire"}, que vaut $${nomF}$ ?`, D(bonne), fautes.map(([t, , fb, e]) => faute(D(t), fb, e)))],
          correction: [
            { tex: `e^{ix} ${sg === "+" ? "+" : "-"} e^{iy} = e^{i\\frac{x+y}{2}}\\left(e^{i\\frac{x-y}{2}} ${sg === "+" ? "+" : "-"} e^{-i\\frac{x-y}{2}}\\right) = ${sg === "+" ? "2\\cos" : "2i\\sin"}\\dfrac{x-y}{2}\\, e^{i\\frac{x+y}{2}}`, r: "On met l’angle moyen en facteur, puis Euler." },
            { tex: `${nomF} = ${bonne}`, r: `On prend la partie ${fn === "cos" ? "réelle" : "imaginaire"}.` },
            { t: `Contrôle avec $x = ${A(x)}$ et $y = ${A(y)}$ : les deux membres valent $${rStrFloat(val)}$${Math.abs(val * 1000 - Math.round(val * 1000)) < 1e-6 ? "" : " environ"}.` },
          ],
        };
      }, valide);
    },
  },

  /* 3 — composées de transformations, et le centre d'une rotation qui envoie B sur A */
  {
    id: "composees",
    titre: "Composer des transformations, trouver un centre",
    niveau: 2,
    capacites: ["maths-sm 2.2.8", "maths-sm 2.2.9"],
    erreurs: ["centre d’une des transformations pris pour celui de la composée", "nature de la dernière transformation", "coefficients additionnés", "image et antécédent échangés", "terme constant oublié", "signe du terme constant inversé", "vecteur de la translation opposé"],
    gen(h) {
      return tirer(h, () => {
        const type = h.pick(["compo", "compo", "centre"]);
        if (type === "centre") {
          const a = gaussNonNul(h, 3), b = gaussNonNul(h, 3);
          if (ceq(a, b)) throw new Error("A = B");
          const sg = h.pick([6, -6]);                                                   // angle π/2 ou −π/2
          const e = fromPolar(1, sg), un = csub(C(1), e);
          const p = cdiv(csub(a, cmul(e, b)), un);
          const pg1 = cdiv(csub(b, cmul(e, a)), csub(C(1), e));                         // image et antécédent échangés
          const pconst = csub(b, cdiv(a, e));                                           // a = e(b − p) : p = b − a/e
          // la rotation d’angle opposé donne le même centre que « image et antécédent échangés » : a − p = −i(b − p) équivaut à b − p = i(a − p)
          const centres = [p, pg1, pconst];
          if (new Set(centres.map((z) => zStr(z))).size < 3 || centres.some((z) => ceq(z, a) || ceq(z, b))) throw new Error("centres confondus");
          // pconst est toujours entier : un centre à demi-entiers se reconnaîtrait à sa forme
          if (p.re[0][1] !== 1 || p.im[0][1] !== 1) throw new Error("centre non entier");
          const ang = sg === 6 ? "\\dfrac{\\pi}{2}" : "-\\dfrac{\\pi}{2}", ei = sg === 6 ? "i" : "(-i)";
          const rel = (x, y, z) => `${x} - p = ${ei}(${y} - p)`;
          return {
            enonce: `<p>Soient $A(${T(a)})$ et $B(${T(b)})$. Soit $P(p)$ le centre de la rotation d’angle $${ang}$ qui transforme $B$ en $A$.</p>`,
            questions: [
              qcm(h, "Quelle égalité traduit cette rotation ?", D(rel("a", "b")), [
                faute(D(rel("b", "a")), "Tu as échangé l’image et l’antécédent : la rotation transforme $B$ en $A$, donc $A$ est l’image.", "image et antécédent échangés"),
                faute(D(`a = ${ei}(b - p)`), "Tu as oublié le centre dans le membre de gauche : l’écriture est $z' - \\omega = e^{i\\theta}(z - \\omega)$.", "terme constant oublié")]),
              qcm(h, "Quelle est l’affixe de $P$ ?", dz(p), [
                faute(dz(pg1), `Tu as échangé l’image et l’antécédent : tu as résolu $b - p = ${ei}(a - p)$.`, "image et antécédent échangés"),
                faute(dz(pconst), `Tu as oublié le centre dans le membre de gauche : $a = ${ei}(b - p)$ donne $p = b - \\dfrac{a}{${ei}} = ${T(pconst)}$, pas le centre.`, "terme constant oublié")]),
            ],
            correction: [
              { tex: rel("a", "b"), r: "$A$ est l’image de $B$ : $z' - \\omega = e^{i\\theta}(z - \\omega)$ avec $\\omega = p$." },
              { tex: `p = \\dfrac{a - ${ei}\\,b}{1 - ${ei}} = ${T(p)}`, r: "On isole $p$." },
              { t: `Contrôle : $PA = PB$, soit $|${T(csub(a, p))}| = |${T(csub(b, p))}|$.` },
            ],
          };
        }
        // deux transformations à la suite : f puis g (rotations d'angle ±π/2 ou π, homothéties de rapport entier, translations : tout reste dans les entiers de Gauss)
        const isRe = (z) => rzero(z.im), isIm = (z) => rzero(z.re);
        const entier = (q) => q[1] === 1;
        const gaussEntier = (z) => entier(z.re[0]) && entier(z.im[0]);
        const cz = (A) => ceq(A, C(1)) ? "z" : ceq(A, C(-1)) ? "-z" : ceq(A, ci) ? "iz" : ceq(A, cneg(ci)) ? "-iz" : isRe(A) ? `${A.re[0][0]}z` : isIm(A) ? `${A.im[0][0]}iz` : `(${T(A)})z`;
        const tb = (B) => ceq(B, C(0)) ? "" : !gaussEntier(B) ? ` + (${T(B)})` : isRe(B) ? (B.re[0][0] > 0 ? ` + ${B.re[0][0]}` : ` - ${-B.re[0][0]}`) : isIm(B) ? ` ${B.im[0][0] > 0 ? "+" : "-"} ${Math.abs(B.im[0][0]) === 1 ? "" : Math.abs(B.im[0][0])}i` : ` + (${T(B)})`;
        const aff = (A, B) => `${cz(A)}${tb(B)}`;
        const angTex = (k) => piK(k);
        const rot = (w, k) => ({ kind: "rot", w, k });
        const homo = (w, r) => ({ kind: "homo", w, r });
        const trans = (v) => ({ kind: "trans", v });
        const coefOf = (t) => (t.kind === "rot" ? fromPolar(1, t.k) : t.kind === "homo" ? C(t.r) : C(1));
        const constOf = (t) => (t.kind === "trans" ? t.v : cmul(csub(C(1), coefOf(t)), t.w));
        const mk = () => { const w = gauss(h, 2), kind = h.pick(["rot", "rot", "homo", "trans"]); return kind === "rot" ? rot(w, h.pick([6, -6, 12])) : kind === "homo" ? homo(w, h.pick([-3, -2, 2, 3])) : trans(gaussNonNul(h, 3)); };
        const f = mk(), g = mk();
        if (f.kind === "trans" && g.kind === "trans") throw new Error("deux translations");
        const mixte = f.kind === "trans" || g.kind === "trans";
        const A1 = coefOf(f), B1 = constOf(f), A2 = coefOf(g), B2 = constOf(g);
        const Ac = cmul(A2, A1), Bc = cadd(cmul(A2, B1), B2);
        const dcr = (t) => (t.kind === "rot" ? `la rotation de centre le point d’affixe $${T(t.w)}$ et d’angle $${angTex(t.k)}$` : t.kind === "homo" ? `l’homothétie de centre le point d’affixe $${T(t.w)}$ et de rapport $${t.r}$` : `la translation de vecteur d’affixe $${T(t.v)}$`);
        // la nature de h = g ∘ f : une translation si le coefficient vaut 1, sinon un point fixe ω = β/(1 − α)
        let txt, centreFaux, om = null, centreTrans = false;
        if (ceq(Ac, C(1))) {
          if (ceq(Bc, C(0))) throw new Error("identité");
          txt = `la translation de vecteur d’affixe $${T(Bc)}$`;
          centreFaux = `la translation de vecteur d’affixe $${T(cneg(Bc))}$`;
        } else {
          om = cdiv(Bc, csub(C(1), Ac));
          if (![om.re[0], om.im[0]].every(([, d]) => d <= 5)) throw new Error("centre trop compliqué");
          const kk = argK(Ac), rr = mod2Q(Ac)[0] / mod2Q(Ac)[1];
          if (kk == null) throw new Error("argument hors du corps");
          if (rr === 1) txt = `la rotation de centre le point d’affixe $${T(om)}$ et d’angle $${angTex(kk)}$`;
          else if (isRe(Ac)) txt = `l’homothétie de centre le point d’affixe $${T(om)}$ et de rapport $${Ac.re[0][0]}$`;
          else txt = `la composée de la rotation de centre le point d’affixe $${T(om)}$ et d’angle $${angTex(kk)}$ et de l’homothétie de même centre et de rapport $${Math.sqrt(rr)}$`;
          const alt = f.kind === "trans" ? cneg(om) : f.w;
          if (ceq(alt, om)) throw new Error("centre confondu");
          centreFaux = txt.replace(`$${T(om)}$`, `$${T(alt)}$`);
          centreTrans = f.kind === "trans";
        }
        const derniere = dcr(g);
        const leurres = [
          [derniere, "Tu as pris la dernière transformation seule : la composée a un coefficient $a'a$ et un terme constant $a'b + b'$.", "nature de la dernière transformation"],
          [centreFaux, om ? (centreTrans ? "Tu as changé le signe du terme constant : le centre de la composée est le point fixe $\\omega = \\dfrac{\\beta}{1 - \\alpha}$, avec $\\beta = a'b + b'$." : "Tu as pris le centre d’une des deux transformations : le centre de la composée est le point fixe $\\omega = \\dfrac{\\beta}{1 - \\alpha}$.") : "Tu as pris le vecteur opposé : le terme constant de $z'' = a'(az + b) + b'$ est $a'b + b'$.", om ? (centreTrans ? "signe du terme constant inversé" : "centre d’une des transformations pris pour celui de la composée") : "vecteur de la translation opposé"],
        ];
        if (new Set([txt, ...leurres.map((l) => l[0])]).size < 3) throw new Error("options égales");
        let questions = [qcm(h, "Quelle est la nature de $h$ ?", txt, leurres.map(([t, fb, e]) => faute(t, fb, e)))];
        // l'écriture complexe OU la nature, jamais les deux à la fois : l'angle et le rapport des natures proposées donneraient α
        if (!mixte && h.pick([true, false])) {
          const b1 = cmul(A2, B1);
          if ([b1, B2].some((z) => ceq(z, Bc)) || ceq(b1, B2)) throw new Error("options égales (β)");
          const somme = cadd(A1, A2);
          if (ceq(somme, Ac) || ceq(A2, Ac) || ceq(somme, A2)) throw new Error("options égales (α)");
          questions = [qcm(h, "On écrit $h$ sous la forme $z'' = \\alpha z + \\beta$. Que vaut $\\alpha$ ?", dz(Ac), [
            faute(dz(somme), "Tu as additionné les coefficients : composer, c’est remplacer $z'$ de $f$ dans $g$, donc multiplier.", "coefficients additionnés"),
            faute(dz(A2), "Tu as pris le coefficient de $g$ seul : il faut aussi celui de $f$, $\\alpha = a'a$.", "nature de la dernière transformation")]),
          qcm(h, "Et que vaut $\\beta$ ?", dz(Bc), [
            faute(dz(B2), "Tu as gardé le terme constant de $g$ seul : celui de $f$ compte aussi, multiplié par le coefficient de $g$, $\\beta = a'b + b'$.", "nature de la dernière transformation"),
            faute(dz(b1), "Tu as oublié le terme constant de $g$ : on remplace $z'$ dans $a'z' + b'$, donc $\\beta = a'b + b'$.", "terme constant oublié")])];
        }
        return {
          enonce: `<p>Soit $f$ : ${dcr(f)}, et $g$ : ${dcr(g)}. On note $h = g \\circ f$ : $h(M)$ s’obtient en appliquant $f$, puis $g$.</p>`,
          questions,
          correction: [
            { tex: `z' = ${aff(A1, B1)}`, r: "L’écriture complexe de $f$." },
            { tex: `z'' = ${aff(A2, B2).replace(/z/g, "z'")} = ${aff(Ac, Bc)}`, r: "On remplace $z'$ dans l’écriture de $g$." },
            { t: ceq(Ac, C(1)) ? "Le coefficient vaut $1$ : $h$ est une translation." : `Le coefficient $${T(Ac)}$ n’est pas $1$ : $h$ a un point fixe, $\\omega = \\dfrac{\\beta}{1 - \\alpha} = ${T(om)}$.` },
            { t: `Nature de $h$ : ${txt}.` },
          ],
        };
      }, valide);
    },
  },

  /* 4 — un lieu défini par un argument, puis quatre points cocycliques */
  {
    id: "cercle-cocyclicite",
    titre: "Un lieu, quatre points",
    niveau: 3,
    capacites: ["maths-sm 2.2.2", "maths-sm 2.2.3", "maths-sm 2.2.10"],
    erreurs: ["cercle et droite confondus", "module lu à la place de l’argument", "réel et imaginaire pur confondus", "conclusion inversée", "quotient renversé", "différence au lieu du quotient"],
    gen(h) {
      return tirer(h, () => {
        const a = gauss(h, 3), b = gauss(h, 3);
        if (ceq(a, b)) throw new Error("A = B");
        const reel = h.pick([false, true]);
        const lieu = reel ? "la droite $(UV)$, privée de $U$ et de $V$" : "le cercle de diamètre $[UV]$, privé de $U$ et de $V$";
        // quatre points entiers sur un cercle de centre entier : rayon² 5 ou 25
        const O1 = gauss(h, 2), r2 = h.pick([5, 25]);
        const pts = r2 === 5 ? [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]] : [[3, 4], [4, 3], [-3, 4], [-4, 3], [3, -4], [4, -3], [-3, -4], [-4, -3], [5, 0], [-5, 0], [0, 5], [0, -5]];
        const tire = h.melange(pts.slice()).slice(0, 4).map(([x, y]) => cadd(O1, C(x, y)));
        let [A_, B_, C_, D_] = tire;
        const cocy = h.pick([true, true, false]);
        if (!cocy) D_ = cadd(D_, C(h.pick([1, -1]), 0));
        const qt = (p) => cdiv(csub(A_, p), csub(B_, p));
        const num = cdiv(qt(D_), qt(C_));
        const reelNum = rzero(num.im);
        if (reelNum !== cocy) throw new Error("rapport incohérent");
        if (!reelNum && rzero(num.re)) throw new Error("imaginaire pur");
        // le leurre « quotient renversé » doit se distinguer du bon
        const inv = cdiv(C(1), num);
        const dif = csub(qt(D_), qt(C_));
        if (ceq(inv, num) || ceq(dif, num) || ceq(inv, dif)) throw new Error("leurre égal au nombre");
        const valeur = h.pick([true, false]);
        const opts = [
          [`A, B, C, D sont cocycliques, car ce nombre est réel`, true],
          [`A, B, C, D ne sont pas cocycliques, car ce nombre n’est pas réel`, false],
          [`A, B, C, D sont cocycliques, car ce nombre est un imaginaire pur`, false],
        ];
        const bon = reelNum ? 0 : 1;
        const fb = [null, "Tu as lu le résultat à l’envers : ce nombre est réel, donc les quatre points sont cocycliques (les trois premiers ne sont pas alignés).", "Tu as confondu réel et imaginaire pur : deux angles égaux à $\\pi$ près donnent un quotient réel, un angle droit un imaginaire pur."];
        const fb2 = ["Tu as conclu à la cocyclicité : ce nombre n’est pas réel, donc les angles ne sont pas égaux à $\\pi$ près.", null, "Ce nombre n’est pas un imaginaire pur, et ce n’est pas le critère : la cocyclicité demande un nombre réel."];
        const fbs = reelNum ? fb : fb2;
        const e1 = [null, "conclusion inversée", "réel et imaginaire pur confondus"], e2 = ["conclusion inversée", null, "réel et imaginaire pur confondus"];
        const es = reelNum ? e1 : e2;
        const lieuQ = qcm(h, `Les points $M$ d’affixe $z$ tels que $\\dfrac{${diffZ(a)}}{${diffZ(b)}}$ soit ${reel ? "un réel non nul" : "un imaginaire pur non nul"} forment…`.replace(/\(([^()]*)\)/g, "($1)"), lieu, [
          faute(reel ? "le cercle de diamètre $[UV]$, privé de $U$ et de $V$" : "la droite $(UV)$, privée de $U$ et de $V$", reel ? "Tu as pris un angle droit : un quotient réel donne un angle nul ou plat, $M$ est alors sur la droite $(UV)$." : "Tu as pris un angle nul : un imaginaire pur donne un angle droit en $M$, donc le cercle de diamètre $[UV]$.", "cercle et droite confondus"),
          faute("la médiatrice de $[UV]$, privée du milieu de $[UV]$", "Tu as lu le module à la place de l’argument : l’égalité $UM = VM$ donne la médiatrice, pas un argument.", "module lu à la place de l’argument")]);
        return {
          enonce: `<p>Le plan est rapporté à un repère orthonormé direct. On donne $U(${T(a)})$ et $V(${T(b)})$ pour la première question. Pour la seconde : $A(${T(A_)})$, $B(${T(B_)})$, $C(${T(C_)})$ et $D(${T(D_)})$, avec $A$, $B$, $C$ non alignés.</p>`,
          questions: [
            lieuQ,
            // la valeur OU la conclusion, jamais les deux à la fois : des valeurs toutes non réelles donneraient la conclusion
            valeur ? qcm(h, `Quelle est la valeur de $\\dfrac{a - d}{b - d} \\div \\dfrac{a - c}{b - c}$ ?`, dz(num), [
              faute(dz(inv), "Tu as renversé le quotient : l’ordre est $\\dfrac{a - d}{b - d}$ divisé par $\\dfrac{a - c}{b - c}$.", "quotient renversé"),
              faute(dz(dif), "Tu as retranché les deux quotients au lieu de les diviser : deux angles égaux se comparent par un quotient.", "différence au lieu du quotient")].filter((x) => x.t !== dz(num)))
            : qcm(h, `On calcule $\\dfrac{a - d}{b - d} \\div \\dfrac{a - c}{b - c}$. Que peut-on conclure ?`, opts[bon][0], opts.map((o, i) => [o, i]).filter(([, i]) => i !== bon).map(([[t], i]) => faute(t, fbs[i], es[i]))),
          ],
          correction: [
            { tex: `\\dfrac{${diffZ(a)}}{${diffZ(b)}} ${reel ? "\\in \\mathbb{R}^*" : "\\in i\\mathbb{R}^*"} \\iff (\\overrightarrow{MV}, \\overrightarrow{MU}) \\equiv ${reel ? "0" : "\\dfrac{\\pi}{2}"}\\ [\\pi]`, r: "L’argument du quotient mesure l’angle $(\\overrightarrow{MV}, \\overrightarrow{MU})$." },
            { t: `Les points $M$ forment ${lieu}.` },
            { tex: `\\dfrac{a - d}{b - d} \\div \\dfrac{a - c}{b - c} = \\dfrac{${T(qt(D_))}}{${T(qt(C_))}} = ${T(num)}`, r: "Quatre points $A$, $B$, $C$, $D$, avec $A$, $B$, $C$ non alignés, sont cocycliques si et seulement si ce nombre est réel." },
            { t: reelNum ? "Ce nombre est réel : les quatre points sont cocycliques." : "Ce nombre n’est pas réel : les quatre points ne sont pas cocycliques." },
          ],
        };
      }, valide);
    },
  },

  /* 5 — le barycentre */
  {
    id: "barycentre",
    titre: "Le barycentre de points pondérés",
    niveau: 1,
    capacites: ["maths-sm 2.2.2"],
    erreurs: ["poids échangés", "division par le nombre de points", "signe d’un poids négatif perdu", "poids oublié"],
    gen(h) {
      return tirer(h, () => {
        const m = h.pick([2, 2, 3]);
        const pts = Array.from({ length: m }, () => gauss(h, 4));
        const w = Array.from({ length: m }, () => h.pick([1, 2, 3, 4, -1, -2]));
        if (w.reduce((s, x) => s + x, 0) <= 0) throw new Error("somme nulle ou négative");
        if (pts.some((z, i) => pts.some((u, j) => j > i && ceq(z, u)))) throw new Error("deux points confondus");
        const L = ["A", "B", "C"].slice(0, m), S = w.reduce((s, x) => s + x, 0);
        const num = pts.reduce((acc, z, i) => cadd(acc, cscal(w[i], z)), C(0));
        const g = cscal(Q(1, S), num);
        // leurres : poids décalés d'un cran (échangés), division par le nombre de points, poids pris en valeur absolue
        const dec = pts.reduce((acc, z, i) => cadd(acc, cscal(w[(i + 1) % m], z)), C(0));
        const echange = cscal(Q(1, S), dec);
        const parM = cscal(Q(1, m), num);
        const absW = w.map(Math.abs), SA = absW.reduce((s, x) => s + x, 0);
        const absG = cscal(Q(1, SA), pts.reduce((acc, z, i) => cadd(acc, cscal(absW[i], z)), C(0)));
        const neg = w.some((x) => x < 0);
        const autres = [[echange, "Tu as échangé les poids : chaque poids est celui du point dont il porte le nom.", "poids échangés"], [parM, `Tu as divisé par ${m}, le nombre de points : c’est la règle de l’isobarycentre, pas celle de poids quelconques.`, "division par le nombre de points"], ...(neg ? [[absG, "Tu as perdu le signe d’un poids négatif : le poids compte avec son signe.", "signe d’un poids négatif perdu"]] : [])];
        const bons = [g.re.concat(g.im)];
        const fautes = autres.filter(([z]) => !ceq(z, g)).filter((x, i, t) => t.findIndex((y) => ceq(y[0], x[0])) === i);
        const choix = h.melange(fautes).slice(0, 2);
        if (choix.length < 2) throw new Error("moins de deux leurres");
        const nom = (i) => `${L[i]}`;
        const coefTxt = (x, t) => (Math.abs(x) === 1 ? t : `${Math.abs(x)}${t}`);
        const somme = (f) => w.map((x, i) => `${i === 0 ? (x < 0 ? "-" : "") : x < 0 ? " - " : " + "}${coefTxt(x, f(i))}`).join("");
        const poids = L.map((l, i) => `(${l}, ${w[i]})`).join(", ");
        const aff = L.map((l, i) => `$${l}(${T(pts[i])})$`).join(", ");
        const vect = somme((i) => `\\overrightarrow{G${L[i]}}`);
        const egal0 = w.map((x, i) => `${i === 0 ? (x < 0 ? "-" : "") : x < 0 ? " - " : " + "}${Math.abs(x) === 1 ? "" : Math.abs(x)}(${L[i].toLowerCase()} - g)`).join("");
        const denom = w.map((x, i) => `${i === 0 ? (x < 0 ? "-" : "") : x < 0 ? " - " : " + "}${Math.abs(x)}`).join("");
        const oublie = S - w[0];                                                        // tous les poids positifs : jamais nul ni négatif
        return {
          enonce: `<p>Soient ${aff}. Soit $G$ le barycentre des points pondérés $${poids}$ : $${vect} = \\overrightarrow{0}$.</p>`,
          questions: [
            qcm(h, "Quelle est l’affixe de $G$ ?", dz(g), choix.map(([z, fb, e]) => faute(dz(z), fb, e))),
            qcm(h, "Par quel nombre divise-t-on la somme pondérée des affixes ?", D(String(S)), [
              faute(D(String(m)), `Tu as divisé par le nombre de points, $${m}$ : on divise par la somme des poids.`, "division par le nombre de points"),
              // avec un poids négatif, oublier un poids donnerait 0 ou un diviseur négatif, écarté d'un coup d'œil
              neg ? faute(D(String(SA)), "Tu as perdu le signe d’un poids négatif : chaque poids s’ajoute avec son signe.", "signe d’un poids négatif perdu")
                : faute(D(String(oublie)), `Tu as oublié le poids du premier point : la somme des poids les compte tous.`, "poids oublié")]),
          ],
          correction: [
            { tex: `${vect} = \\overrightarrow{0} \\iff ${egal0} = 0`, r: "L’affixe d’un vecteur est l’extrémité moins l’origine." },
            { tex: `g = \\dfrac{${somme((i) => L[i].toLowerCase())}}{${denom}} = \\dfrac{${T(num)}}{${S}} = ${T(g)}`, r: "La somme des poids n’est pas nulle." },
          ],
        };
      }, valide);
    },
  },
];

function polaireVers(Rr, Phi) { return cscal(Rr, fromPolar(1, Phi)); }
function rStrFloat(v) { return String(Math.round(v * 1000) / 1000).replace(".", "{,}").replace("-", "-"); }

/**
 * Une formule courte, dans une phrase, ne se coupe pas entre deux lignes : KaTeX coupe après un signe d'égalité ou d'opération
 * au niveau supérieur, alors on met la formule dans un groupe `{…}`. Les formules longues (plus de 40 caractères) restent coupables.
 */
const insecable = (v, cle) => {
  if (typeof v === "string") return cle === "tex" ? v : v.replace(/\$([^$]+)\$/g, (tout, f) => (f.length > 40 ? tout : `\${${f}}$`));
  if (Array.isArray(v)) return v.map((x) => insecable(x, cle));
  if (v && typeof v === "object") return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, insecable(x, k)]));
  return v;
};
for (const ex of EXERCICES) { const gen = ex.gen; ex.gen = (h) => insecable(gen(h)); }
