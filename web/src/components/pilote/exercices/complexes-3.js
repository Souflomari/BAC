// @ts-nocheck
/**
 * Les exercices de la leçon « Nombres complexes : Euler, linéarisation, ensembles de points » (V3).
 * Format : voir modele.js. Chaque réponse est calculée ici, en arithmétique exacte (le corps a + b√2 + c√3 + d√6 de
 * complexes-2-corps.js, la linéarisation de complexes-3-corps.js) : aucune tolérance numérique, les options sont des
 * expressions exactes. Une expression trigonométrique se compare par sa valeur en trois points tirés (0, π/5, 2π/7 :
 * aucun multiple de π/12, pour qu’une coïncidence aux valeurs remarquables ne passe pas). Un tirage est refait tant qu’un
 * leurre égale la bonne réponse ou un autre leurre ; le vérificateur (scripts/pilotes-exercices.mjs) rejoue des centaines
 * de tirages.
 *
 * Cinq gabarits, dans l’ordre de la leçon : les formules d’Euler (somme, différence, conjugué), linéariser cos²x, sin²x,
 * cos³x, sin³x (la ligne du regroupement, puis le résultat), la médiatrice, le cercle écrit avec un module, la valeur exacte
 * d’un cosinus, d’un sinus ou d’une tangente tirée de deux écritures d’un même nombre.
 * Le fichier est autonome : il ne lit que deux modules avec leur extension, parce qu’on le lance directement avec Node.
 * Capacités : cadre 2025, maths-sexp 2.4.1 à 2.4.4, 2.4.7 et maths-sm 2.2.1 à 2.2.4, 2.2.10.
 * Niveaux : un seul par gabarit dans le format (modele.js) ; les poids du cadre (50 / 35 / 15 en PC et SVT) ne s’obtiennent
 * donc que par le choix des gabarits : euler et lineariser nomment la technique (niveau 1), mediatrice, cercle-module et
 * valeur-exacte donnent la route d’un sujet sans la nommer (niveau 2).
 */
import {
  Q, R, C, cadd, csub, cneg, cconj, cmul, cscal, cdiv, ceq, cnum, mod2Q, fromPolar, argK, angStr, angRed, qadd, qmul, qdiv,
  zStr, rStr, modStr, polStr, rneg, radd, rnum, rmul, cosSin, rzero, sqrtInt, qnum,
} from "../complexes-2-corps.js";
import { lin, linVal, linStr, combi, exStr, mediatrice, droiteAB, eqDroite, qre, qim } from "../complexes-3-corps.js";

const PI = Math.PI;
const D = (s) => `$${s}$`;
const T = (z) => zStr(z, "tex");
const dz = (z) => D(T(z));
const K = (k) => angRed(k);
const A = (k) => D(angStr(K(k), "tex"));
const MD = (r2) => D(modStr(r2, "tex"));
const POL = (r2, k) => D(polStr(r2, K(k), "tex"));
const mod24 = (k) => ((k % 24) + 24) % 24;
const tirer = (h, f, bon) => {
  for (let i = 0; i < 600; i++) { let r = null; try { r = f(); } catch { r = null; } if (r && bon(r)) return r; }
  throw new Error("complexes-3 : aucun tirage valide");
};
const valide = (t) => t.questions.every((q) => q.type !== "qcm" || new Set(q.options.map((o) => o.t)).size === q.options.length);
const qcm = (h, q, bonne, fautes) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...fautes]) });
const faute = (t, fb, erreur) => ({ t, fb, erreur });
const gauss = (h, m = 3) => C(h.int(-m, m), h.int(-m, m));
const gaussNonNul = (h, m = 3) => { let z; do z = gauss(h, m); while (ceq(z, C(0))); return z; };
const POS = { 1: 0, 2: 1, 3: 2, 6: 3 };
const rmod = (r2) => { const [f, m] = sqrtInt(r2); const x = R(); x[POS[m]] = Q(f); return x; };
const simple = (s) => /^(\d+|i|\d*\\sqrt\{\d+\}|\\dfrac\{\d+\}\{\d+\}|\d*i)$/.test(s);
const par = (s) => (/\\d?frac/.test(s) ? `\\left(${s}\\right)` : `(${s})`);
/** z − o, écrit comme on l’écrit à la main : « z + 2 », « z - 3i », « z - 1 - 2i » (o : un entier de Gauss) */
const moins = (o) => {
  const re = -o.re[0][0], im = -o.im[0][0];
  return `${re === 0 ? "" : ` ${re < 0 ? "-" : "+"} ${Math.abs(re)}`}${im === 0 ? "" : ` ${im < 0 ? "-" : "+"} ${Math.abs(im) === 1 ? "" : Math.abs(im)}i`}`;
};
const diffZ = (o, v = "z") => `${v}${moins(o)}`;
const tests = [0, PI / 5, (2 * PI) / 7];
/** deux fonctions à valeurs complexes ([re, im]) sont égales en trois points */
const egales = (f, g) => tests.every((x) => { const a = f(x), b = g(x); return Math.abs(a[0] - b[0]) < 1e-9 && Math.abs(a[1] - b[1]) < 1e-9; });
const reel = (f) => (x) => [f(x), 0];
/** a + bi, chaque partie écrite comme dans les sujets : (\sqrt{3} - 1) - (\sqrt{3} + 1)i */
const zex = (z) => {
  const par1 = (t) => (/[+-]/.test(t.replace(/^-/, "")) && !t.includes("\\dfrac") ? `(${t})` : t);
  const re = exStr(z.re, "tex"), neg = rnum(z.im) < 0, im = exStr(neg ? rneg(z.im) : z.im, "tex");
  if (rzero(z.im)) return re;
  if (rzero(z.re)) return `${neg ? "-" : ""}${im === "1" ? "" : par1(im)}i`;
  return `${par1(re)} ${neg ? "-" : "+"} ${im === "1" ? "" : par1(im)}i`;
};
/** Les morceaux d’une équation de droite « y = 4x + \\dfrac{1}{2} » : la pente, puis le terme constant (avec son signe). */
const morceauxEq = (t) => { const m = t.replace(/^[xy]\s*=\s*/, "").match(/^(.*?x)\s*(?:([+-])\s*(.*))?$/); return m ? [m[1], m[2] ? m[2] + m[3] : ""] : [t]; };
/** Un vote majoritaire par morceaux (pente, constante) désigne-t-il la première équation ? Alors un élève qui compare les trois la devine. */
const votePiege = (bonne, ...fausses) => {
  const [mb, pb] = morceauxEq(bonne), autres = fausses.map(morceauxEq);
  return pb !== undefined && [mb, pb].every((x, i) => autres.some((o) => o[i] === x));
};
const cosK = (k) => { const [c, s] = cosSin(k); return { c: rStr(c, "tex"), s: rStr(s, "tex") }; };

export const EXERCICES = [
  /* 1 — les formules d’Euler : somme, différence, conjugué, et l’expression de cos x ou de sin x */
  {
    id: "euler",
    titre: "Les formules d’Euler : la somme, la différence et le conjugué",
    niveau: 1,
    capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.3", "maths-sm 2.2.1", "maths-sm 2.2.4"],
    erreurs: ["règle du produit appliquée à la somme", "somme et différence échangées", "i perdu dans la différence", "différence prise dans l’autre ordre", "opposé pris pour le conjugué", "opposé du conjugué pris pour le conjugué", "dénominateur 2i de sin utilisé pour cos", "2 d’Euler oublié", "2i oublié dans la formule du sinus", "formule du cosinus prise pour celle du sinus"],
    gen(h) {
      return tirer(h, () => {
        const k = h.pick([2, -2, 3, -3, 8, -8, 9, -9, 10, -10]);                       // x = ±π/6, ±π/4, ±2π/3, ±3π/4, ±5π/6 : 2cos x ≠ 1
        const z = fromPolar(1, k), zb = cconj(z), S = cadd(z, zb), Df = csub(z, zb), im2s = C(Df.im);
        const fn = h.pick(["cos", "sin"]);
        const cosF = fn === "cos";
        const leurreSomme = h.pick([true, false])
          ? faute(dz(Df), "Tu as calculé la différence : la somme d’un nombre et de son conjugué est réelle, la différence est imaginaire pure.", "somme et différence échangées")
          : faute(dz(cscal(Q(1, 2), S)), "Tu as donné $\\cos x$ : la somme $e^{ix} + e^{-ix}$ vaut $2\\cos x$, le double de la partie réelle.", "2 d’Euler oublié");
        const eul = cosF
          ? { bon: "\\dfrac{e^{ix} + e^{-ix}}{2}", f: [["\\dfrac{e^{ix} + e^{-ix}}{2i}", "Tu as pris le dénominateur $2i$ du sinus pour le cosinus : $\\cos x = \\dfrac{e^{ix} + e^{-ix}}{2}$.", "dénominateur 2i de sin utilisé pour cos"], ["e^{ix} + e^{-ix}", "Tu as oublié le 2 : $e^{ix} + e^{-ix} = 2\\cos x$, donc $\\cos x$ est la moitié de la somme.", "2 d’Euler oublié"]] }
          : { bon: "\\dfrac{e^{ix} - e^{-ix}}{2i}", f: [["\\dfrac{e^{ix} - e^{-ix}}{2}", "Tu as oublié le $i$ du dénominateur : $e^{ix} - e^{-ix} = 2i\\sin x$, donc $\\sin x = \\dfrac{e^{ix} - e^{-ix}}{2i}$.", "2i oublié dans la formule du sinus"], ["\\dfrac{e^{ix} + e^{-ix}}{2}", "Tu as pris la formule du cosinus : la somme $e^{ix} + e^{-ix}$ est réelle, elle donne le cosinus. Le sinus se lit dans la différence, divisée par $2i$.", "formule du cosinus prise pour celle du sinus"]] };
        return {
          enonce: `<p>Soit $x = ${angStr(K(k), "tex")}$. On rappelle que $e^{ix} = ${T(z)}$.</p>`,
          questions: [
            qcm(h, "Quel est le conjugué de $e^{ix}$ ?", dz(zb), [
              faute(dz(cneg(z)), "Tu as pris l’opposé : $-z$ est le demi-tour autour de $O$. Le conjugué garde la partie réelle et change le signe de la partie imaginaire.", "opposé pris pour le conjugué"),
              faute(dz(cneg(zb)), "Tu as pris l’opposé du conjugué : $-\\bar z$ a pour argument $\\pi - x$. Le conjugué de $e^{ix}$ est $e^{-ix}$.", "opposé du conjugué pris pour le conjugué")]),
            qcm(h, "Que vaut $e^{ix} + e^{-ix}$ ?", dz(S), [
              faute(dz(C(1)), "Tu as appliqué la règle du produit à une somme : $e^{ia} \\times e^{ib} = e^{i(a+b)}$, mais $e^{ix} + e^{-ix}$ n’est pas $e^{i(x - x)} = 1$.", "règle du produit appliquée à la somme"),
              // le deuxième leurre varie : tantôt la différence (la bonne réponse de la question suivante), tantôt le cosinus seul
              leurreSomme]),
            qcm(h, "Que vaut $e^{ix} - e^{-ix}$ ?", dz(Df), [
              faute(dz(im2s), "Tu as perdu le $i$ : la différence d’un nombre et de son conjugué est imaginaire pure, $2i\\sin x$.", "i perdu dans la différence"),
              faute(dz(cneg(Df)), "Tu as retranché dans l’autre ordre : la différence est $e^{ix} - e^{-ix}$, pas $e^{-ix} - e^{ix}$.", "différence prise dans l’autre ordre")]),
            qcm(h, `Quelle est l’expression de $\\${fn} x$ donnée par les formules d’Euler ?`, D(eul.bon), eul.f.map(([t, fb, e]) => faute(D(t), fb, e))),
          ],
          correction: [
            { tex: `\\overline{e^{ix}} = e^{-ix} = ${T(zb)}`, r: "Le conjugué change le signe de la partie imaginaire." },
            { tex: `e^{ix} = ${T(z)}, \\quad e^{-ix} = ${T(zb)}`, r: "Un nombre et son conjugué : même partie réelle, parties imaginaires opposées." },
            { tex: `e^{ix} + e^{-ix} = ${T(S)} = 2\\cos x`, r: "La somme est réelle : les parties imaginaires s’annulent." },
            { tex: `e^{ix} - e^{-ix} = ${T(Df)} = 2i\\sin x`, r: "La différence est imaginaire pure : les parties réelles s’annulent." },
            { tex: `\\${fn} x = ${eul.bon}`, r: cosF ? "La somme est $2\\cos x$ : on divise par 2." : "La différence est $2i\\sin x$ : on divise par $2i$." },
          ],
        };
      }, valide);
    },
  },

  /* 2 — linéariser cos², sin², cos³, sin³ : la ligne du regroupement, puis le résultat */
  {
    id: "lineariser",
    titre: "Linéariser cos², sin², cos³ ou sin³",
    niveau: 1,
    capacites: ["maths-sexp 2.4.3", "maths-sm 2.2.4"],
    erreurs: ["2 d’Euler oublié en regroupant", "$e^{ix}e^{-ix}$ pris pour 0", "$(2i)^n$ pris pour $2^n$ dans un sinus", "dénominateur $2^n$ oublié", "i perdu dans 2i sin kx", "puissance lue comme un angle multiplié", "formule de cos² recopiée pour sin²", "signe de (2i)³ perdu"],
    gen(h) {
      return tirer(h, () => {
        const f = h.pick(["cos2", "sin2", "cos3", "sin3"]);
        const n = +f.slice(3), kind = f.slice(0, 3), L = lin(kind, n), fonc = (x) => (kind === "cos" ? Math.cos(x) : Math.sin(x)) ** n;
        const val = (x) => linVal(L, x);
        // chaque ligne : le tex, sa valeur [re, im], et l’erreur qu’elle porte
        const cx = (g) => (x) => g(x);
        const c = (x, k) => Math.cos(k * x), s = (x, k) => Math.sin(k * x);
        const T0 = {
          cos2: {
            exp: "\\dfrac{e^{2ix} + 2e^{ix}e^{-ix} + e^{-2ix}}{4}",
            ok: ["\\dfrac{2\\cos 2x + 2}{4}", (x) => [(2 * c(x, 2) + 2) / 4, 0]],
            l1: ["\\dfrac{\\cos 2x + 2}{4}", (x) => [(c(x, 2) + 2) / 4, 0], "Tu as regroupé $e^{2ix} + e^{-2ix}$ en $\\cos 2x$ : c’est $2\\cos 2x$.", "2 d’Euler oublié en regroupant"],
            l2: ["\\dfrac{\\cos 2x}{4}", (x) => [c(x, 2) / 4, 0], "Deux erreurs : tu as pris $e^{ix}e^{-ix}$ pour 0, alors qu’il vaut $e^{i(x - x)} = 1$, et tu as regroupé $e^{2ix} + e^{-2ix}$ en $\\cos 2x$ : c’est $2\\cos 2x$.", "$e^{ix}e^{-ix}$ pris pour 0"],
            r1: [`\\cos 2x`, (x) => [c(x, 2), 0], "Tu as lu $\\cos^2 x$ comme $\\cos 2x$ : le carré ne multiplie pas l’angle. En $x = 0$, $\\cos^2 0 = 1$ et $\\cos 0 = 1$ ; en $x = \\pi/2$, $\\cos^2(\\pi/2) = 0$ et $\\cos \\pi = -1$.", "puissance lue comme un angle multiplié"],
            r2: [linStr(combi([1, 2], L.cos.map(([q, k]) => [Q(q[0], 2 * q[1]), k])), "tex"), (x) => [0.5 + 0.25 * c(x, 2), 0], "Tu as oublié le 2 d’Euler en regroupant : le coefficient de $\\cos 2x$ est deux fois trop petit.", "2 d’Euler oublié en regroupant"],
          },
          sin2: {
            exp: "\\dfrac{e^{2ix} - 2e^{ix}e^{-ix} + e^{-2ix}}{(2i)^2}",
            ok: ["\\dfrac{2\\cos 2x - 2}{-4}", (x) => [(2 * c(x, 2) - 2) / -4, 0]],
            l1: ["\\dfrac{2\\cos 2x - 2}{4}", (x) => [(2 * c(x, 2) - 2) / 4, 0], "Tu as pris $(2i)^2$ pour 4 : $i^2 = -1$, donc $(2i)^2 = -4$.", "$(2i)^n$ pris pour $2^n$ dans un sinus"],
            l2: ["\\dfrac{2\\cos 2x + 2}{4}", (x) => [(2 * c(x, 2) + 2) / 4, 0], "Tu as recopié la ligne de $\\cos^2 x$ : ici le terme du milieu est $-2$, pas $+2$.", "formule de cos² recopiée pour sin²"],
            r1: [`\\sin 2x`, (x) => [s(x, 2), 0], "Tu as lu $\\sin^2 x$ comme $\\sin 2x$ : le carré ne multiplie pas l’angle. En $x = \\pi/2$, $\\sin^2(\\pi/2) = 1$ et $\\sin\\pi = 0$.", "puissance lue comme un angle multiplié"],
            r2: [linStr(lin("cos", 2), "tex"), (x) => [0.5 + 0.5 * c(x, 2), 0], "Tu as recopié la linéarisation de $\\cos^2 x$ : celle de $\\sin^2 x$ a un signe moins devant $\\cos 2x$. En $x = 0$, $\\sin^2 0 = 0$.", "formule de cos² recopiée pour sin²"],
          },
          cos3: {
            exp: "\\dfrac{e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix}}{8}",
            ok: ["\\dfrac{2\\cos 3x + 6\\cos x}{8}", (x) => [(2 * c(x, 3) + 6 * c(x, 1)) / 8, 0]],
            l1: ["\\dfrac{\\cos 3x + 3\\cos x}{8}", (x) => [(c(x, 3) + 3 * c(x, 1)) / 8, 0], "Tu as regroupé $e^{3ix} + e^{-3ix}$ en $\\cos 3x$ : c’est $2\\cos 3x$.", "2 d’Euler oublié en regroupant"],
            l2: ["\\cos 3x + 3\\cos x", (x) => [c(x, 3) + 3 * c(x, 1), 0], "Deux erreurs : tu as perdu le dénominateur 8, et regroupé $e^{3ix} + e^{-3ix}$ en $\\cos 3x$ : c’est $2\\cos 3x$.", "dénominateur $2^n$ oublié"],
            r1: [`\\cos 3x`, (x) => [c(x, 3), 0], "Tu as lu $\\cos^3 x$ comme $\\cos 3x$ : une puissance ne multiplie pas l’angle. En $x = \\pi/3$, $\\cos^3(\\pi/3) = 1/8$ et $\\cos\\pi = -1$.", "puissance lue comme un angle multiplié"],
            r2: ["\\dfrac{1}{8}\\cos 3x + \\dfrac{3}{8}\\cos x", (x) => [0.125 * c(x, 3) + 0.375 * c(x, 1), 0], "Tu as oublié le 2 d’Euler en regroupant : chaque coefficient est deux fois trop petit.", "2 d’Euler oublié en regroupant"],
          },
          sin3: {
            exp: "\\dfrac{e^{3ix} - 3e^{ix} + 3e^{-ix} - e^{-3ix}}{(2i)^3}",
            ok: ["\\dfrac{2i\\sin 3x - 6i\\sin x}{-8i}", (x) => [(2 * s(x, 3) - 6 * s(x, 1)) / -8, 0]],
            l1: ["\\dfrac{2\\sin 3x - 6\\sin x}{-8i}", (x) => [0, (2 * s(x, 3) - 6 * s(x, 1)) / 8], "Tu as perdu le $i$ : $e^{3ix} - e^{-3ix} = 2i\\sin 3x$, pas $2\\sin 3x$.", "i perdu dans 2i sin kx"],
            l2: ["\\dfrac{2\\sin 3x - 6\\sin x}{8i}", (x) => [0, -(2 * s(x, 3) - 6 * s(x, 1)) / 8], "Deux erreurs : tu as perdu le $i$ du numérateur ($e^{3ix} - e^{-3ix} = 2i\\sin 3x$), et pris $(2i)^3$ pour $8i$ : $(2i)^3 = 8i^3 = -8i$, car $i^3 = -i$.", "signe de (2i)³ perdu"],
            r1: [`\\sin 3x`, (x) => [s(x, 3), 0], "Tu as lu $\\sin^3 x$ comme $\\sin 3x$ : une puissance ne multiplie pas l’angle. En $x = \\pi/2$, $\\sin^3(\\pi/2) = 1$ et $\\sin(3\\pi/2) = -1$.", "puissance lue comme un angle multiplié"],
            r2: ["\\dfrac{1}{4}\\sin 3x - \\dfrac{3}{4}\\sin x", (x) => [0.25 * s(x, 3) - 0.75 * s(x, 1), 0], "Tu as perdu le signe de $(2i)^3 = -8i$ : le résultat est l’opposé du bon.", "signe de (2i)³ perdu"],
          },
        }[f];
        const lignes = [T0.l1, T0.l2];
        const lignesOk = [T0.ok, ...lignes];
        const resOk = [linStr(L, "tex"), (x) => [val(x), 0]], resF = [T0.r1, T0.r2];
        // la bonne ligne est exacte ; les leurres ne la recoupent en aucun point d’essai ; les résultats non plus
        if (!egales(T0.ok[1], reel(fonc)) ) throw new Error("ligne du regroupement fausse");
        if (!egales(resOk[1], reel(fonc))) throw new Error("linéarisation fausse");
        if (lignes.some((l) => egales(l[1], T0.ok[1]) || egales(l[1], reel(fonc)))) throw new Error("un leurre égale la ligne juste");
        if (egales(T0.l1[1], T0.l2[1])) throw new Error("deux leurres égaux");
        if (resF.some((r) => egales(r[1], reel(fonc)))) throw new Error("un résultat faux égale la linéarisation");
        if (egales(resF[0][1], resF[1][1])) throw new Error("deux résultats faux égaux");
        const nom = `${kind === "cos" ? "\\cos" : "\\sin"}^${n} x`;
        return {
          enonce: `<p>On linéarise $f(x) = ${nom}$ avec les formules d’Euler. Après le développement, on trouve : $$f(x) = ${T0.exp}$$</p>`,
          questions: [
            qcm(h, "Quelle est la ligne suivante, en regroupant les exponentielles deux par deux ?", D(`f(x) = ${T0.ok[0]}`), lignes.map(([t, , fb, e]) => faute(D(`f(x) = ${t}`), fb, e))),
            qcm(h, "Quelle est la linéarisation de $f$ ?", D(`f(x) = ${resOk[0]}`), resF.map(([t, , fb, e]) => faute(D(`f(x) = ${t}`), fb, e))),
          ],
          correction: [
            { tex: `${nom} = \\left(\\dfrac{e^{ix} ${kind === "cos" ? "+" : "-"} e^{-ix}}{${kind === "cos" ? "2" : "2i"}}\\right)^${n}`, r: kind === "cos" ? "Les formules d’Euler : $\\cos x = \\dfrac{e^{ix} + e^{-ix}}{2}$." : "Les formules d’Euler : $\\sin x = \\dfrac{e^{ix} - e^{-ix}}{2i}$." },
            { tex: `f(x) = ${T0.exp}`, r: "On développe avec le binôme, et $e^{ix}e^{-ix} = 1$." },
            ...(kind === "sin" ? [{ tex: n === 2 ? "(2i)^2 = 4i^2 = -4" : "(2i)^3 = 8i^3 = -8i", r: n === 2 ? "Le dénominateur : $i^2 = -1$." : "Le dénominateur : $i^2 = -1$ et $i^3 = i^2 \\times i = -i$." }] : []),
            { tex: `f(x) = ${T0.ok[0]}`, r: n % 2 === 0 ? "On regroupe un nombre et son miroir : $e^{ikx} + e^{-ikx} = 2\\cos kx$." : kind === "cos" ? "On regroupe un nombre et son miroir : $e^{ikx} + e^{-ikx} = 2\\cos kx$." : "On regroupe un nombre et son miroir : $e^{ikx} - e^{-ikx} = 2i\\sin kx$." },
            ...(f === "sin3" ? [{ tex: "f(x) = \\dfrac{i\\,(2\\sin 3x - 6\\sin x)}{-8i} = \\dfrac{2\\sin 3x - 6\\sin x}{-8}", r: "On simplifie par $i$, en facteur au numérateur et au dénominateur." }] : []),
            { tex: `f(x) = ${resOk[0]}`, r: "On simplifie par le dénominateur." },
            { t: kind === "cos" ? "Contrôle en $x = 0$ : $f(0) = 1$ et la formule donne la même valeur." : "Contrôle en $x = \\pi/2$ : $f(\\pi/2) = 1$ et la formule donne la même valeur (en $x = 0$, tout sinus vaut 0 : le contrôle ne verrait rien)." },
          ],
        };
      }, valide);
    },
  },

  /* 3 — |z − a| = |z − b| : la médiatrice */
  {
    id: "mediatrice",
    titre: "Une égalité de deux modules et son ensemble de points",
    niveau: 2,
    capacites: ["maths-sexp 2.4.4", "maths-sexp 2.4.7", "maths-sm 2.2.2", "maths-sm 2.2.3", "maths-sm 2.2.10"],
    erreurs: ["signe de l’affixe lu à l’envers", "signe corrigé sur la seule partie réelle", "parties réelle et imaginaire échangées", "cercle de diamètre confondu avec la médiatrice", "droite (AB) confondue avec la médiatrice", "médiatrice du segment aux affixes de signe changé"],
    gen(h) {
      return tirer(h, () => {
        const a = gauss(h, 3), b = gauss(h, 3);
        if (ceq(a, b) || ceq(cneg(a), cneg(b))) throw new Error("A = B");
        // |z − p| : p est l’affixe de A ; une écriture avec un signe « + » cache l’affixe opposée
        const l = mediatrice(a, b), lf = mediatrice(cneg(a), cneg(b)), lab = droiteAB(a, b);
        const e = (x) => eqDroite(x, "tex"), eq = e(l), ef = e(lf), eab = e(lab);
        if (new Set([eq, ef, eab]).size < 3) throw new Error("deux droites égales");
        if (votePiege(eq, ef, eab)) throw new Error("la bonne équation se devine par un vote sur la pente et la constante");
        const m = cscal(Q(1, 2), cadd(a, b));
        // le troisième choix de la question 1 : un seul signe lu à l’envers (a a deux parties), sinon les deux parties échangées
        const mixte = qre(a)[0] !== 0 && qim(a)[0] !== 0
          ? faute(dz(cconj(a)), `Tu n’as corrigé que le signe de la partie réelle : dans $${diffZ(a)} = z - (${T(a)})$, la partie imaginaire change de signe elle aussi quand on enlève la parenthèse.`, "signe corrigé sur la seule partie réelle")
          : faute(dz(C(qim(a), qre(a))), `Tu as échangé les deux parties de l’affixe : dans $${diffZ(a)} = z - (${T(a)})$, l’affixe de $A$ est $${T(a)}$, chaque partie à sa place.`, "parties réelle et imaginaire échangées");
        // la démarche, avec les valeurs du tirage : coefficient directeur de (AB), celui de la perpendiculaire, passage par le milieu I
        const xa = qre(a), ya = qim(a), xb = qre(b), yb = qim(b), xi = qre(m), yi = qim(m);
        const dx = qadd(xb, qmul(-1, xa)), dy = qadd(yb, qmul(-1, ya));
        const fq = (q) => (q[1] === 1 ? String(q[0]) : `${q[0] < 0 ? "-" : ""}\\dfrac{${Math.abs(q[0])}}{${q[1]}}`);
        const pq = (q) => (q[0] < 0 ? `(${fq(q)})` : fq(q));
        const sous = (v, q) => (q[0] === 0 ? v : q[0] < 0 ? `${v} + ${fq([-q[0], q[1]])}` : `${v} - ${fq(q)}`);
        const derive = [];
        if (dx[0] === 0) derive.push({ tex: `x_A = x_B = ${fq(xa)}`, r: "$A$ et $B$ ont la même abscisse : $(AB)$ est verticale, donc $E$, perpendiculaire à $(AB)$, est horizontale." }, { tex: `y_I = ${fq(yi)} \\implies y = ${fq(yi)}`, r: "$E$ passe par le milieu $I$ de $[AB]$." });
        else if (dy[0] === 0) derive.push({ tex: `y_A = y_B = ${fq(ya)}`, r: "$A$ et $B$ ont la même ordonnée : $(AB)$ est horizontale, donc $E$, perpendiculaire à $(AB)$, est verticale." }, { tex: `x_I = ${fq(xi)} \\implies x = ${fq(xi)}`, r: "$E$ passe par le milieu $I$ de $[AB]$." });
        else {
          const mab = qdiv(dy, dx), mp = qdiv(qmul(-1, dx), dy);
          derive.push(
            { tex: `m_{(AB)} = \\dfrac{y_B - y_A}{x_B - x_A} = \\dfrac{${fq(yb)} - ${pq(ya)}}{${fq(xb)} - ${pq(xa)}} = ${fq(mab)}`, r: "Le coefficient directeur de $(AB)$." },
            { tex: `m_E = -\\dfrac{1}{m_{(AB)}} = ${fq(mp)}`, r: "Deux droites perpendiculaires ont des coefficients directeurs opposés et inverses." },
            { tex: `${sous("y", yi)} = ${fq(mp)}\\left(${sous("x", xi)}\\right)`, r: `$E$ passe par le milieu $I(${T(m)})$ de $[AB]$.` },
          );
        }
        return {
          enonce: `<p>Soit $E$ l’ensemble des points $M$ d’affixe $z$ tels que $|${diffZ(a)}| = |${diffZ(b)}|$.</p>`,
          questions: [
            qcm(h, `Dans $|${diffZ(a)}|$, quelle est l’affixe du point $A$ tel que $|${diffZ(a)}| = AM$ ?`, dz(a), [
              faute(dz(cneg(a)), `Tu as lu le signe à l’envers : $|z - p|$ est la distance de $M$ au point d’affixe $p$, et ici $${diffZ(a)} = z - (${T(a)})$ : l’affixe de $A$ est $${T(a)}$.`, "signe de l’affixe lu à l’envers"),
              mixte]),
            qcm(h, "Quelle est la nature de $E$ ?", "la médiatrice du segment $[AB]$", [
              faute("le cercle de diamètre $[AB]$", "Tu as pris le cercle de diamètre $[AB]$ : l’égalité des distances $AM = BM$ décrit la médiatrice.", "cercle de diamètre confondu avec la médiatrice"),
              faute("la droite $(AB)$", "Tu as pris la droite $(AB)$ : sur $(AB)$, hors du milieu, $M$ est plus près d’un point que de l’autre.", "droite (AB) confondue avec la médiatrice")]),
            qcm(h, "Quelle est une équation de $E$ ?", D(eq), [
              faute(D(ef), "Tu as lu un signe à l’envers : tu as cherché la médiatrice des points dont les affixes sont les opposées de celles de $A$ et de $B$.", "médiatrice du segment aux affixes de signe changé"),
              faute(D(eab), "Tu as écrit la droite $(AB)$ : l’ensemble cherché est la médiatrice, perpendiculaire à $(AB)$ en son milieu.", "droite (AB) confondue avec la médiatrice")]),
          ],
          correction: [
            { tex: `|${diffZ(a)}| = |${ceq(a, C(0)) ? "z" : `z - (${T(a)})`}| = AM, \\quad |${diffZ(b)}| = |${ceq(b, C(0)) ? "z" : `z - (${T(b)})`}| = BM`, r: "$|z - p|$ est la distance de $M$ au point d’affixe $p$." },
            { t: `$E$ est la médiatrice de $[AB]$, avec $A(${T(a)})$ et $B(${T(b)})$ : la droite des points tels que $AM = BM$.` },
            ...derive,
            { tex: `E : ${eq}`, r: `Elle passe par le milieu $I(${T(m)})$ de $[AB]$ et est perpendiculaire à $(AB)$.` },
          ],
        };
      }, valide);
    },
  },

  /* 4 — |kz − w| = r : un cercle, son centre et son rayon, et la traduction centre-rayon → module */
  {
    id: "cercle-module",
    titre: "Un cercle écrit avec un module : centre et rayon",
    niveau: 2,
    capacites: ["maths-sexp 2.4.4", "maths-sexp 2.4.7", "maths-sm 2.2.3", "maths-sm 2.2.10"],
    erreurs: ["rayon non divisé par le facteur", "facteur divisé deux fois", "rayon multiplié par le facteur", "rayon pris dans l’affixe du centre", "centre de signe faux", "facteur non divisé dans le centre", "centre et rayon échangés"],
    gen(h) {
      const cible = h.int(0, 2);                                                   // combien de leurres du rayon sont plus petits que le bon : 0, 1 ou 2
      return tirer(h, () => {
        const k = h.pick([2, 3]), c0 = gaussNonNul(h, 3), rho = h.int(1, 4), w = cscal(k, c0), r = k * rho;      // le facteur k est positif : |k| = k
        // la traduction d’un cercle donné par son centre et son rayon (la forme de SExp 2022, question 4)
        const om = gaussNonNul(h, 3), r0 = h.int(1, 4);
        if (r0 * r0 === qnum(mod2Q(om))) throw new Error("rayon = |ω|");
        const kztex = (() => { const re = -w.re[0][0], im = -w.im[0][0]; return `${k === 1 ? "" : k}z${re === 0 ? "" : ` ${re < 0 ? "-" : "+"} ${Math.abs(re)}`}${im === 0 ? "" : ` ${im < 0 ? "-" : "+"} ${Math.abs(im) === 1 ? "" : Math.abs(im)}i`}`; })();
        const q1 = qcm(h, "Quel est le centre de ce cercle ?", dz(c0), [
            faute(dz(cneg(c0)), `Tu as lu le signe à l’envers : $${kztex} = ${k}(z${moins(c0)})$, le centre est le point d’affixe $${T(c0)}$.`, "centre de signe faux"),
            faute(dz(w), `Tu as gardé $${T(w)}$ : en mettant $${k}$ en facteur, on divise aussi $${T(w)}$ par $${k}$, ce qui donne $${T(c0)}$.`, "facteur non divisé dans le centre")]);
        // le rayon : le bon, et deux leurres dont l’un est plus petit (le facteur divisé deux fois)
        const frTex = (q) => (q[1] === 1 ? String(q[0]) : `\\dfrac{${q[0]}}{${q[1]}}`);
        const deuxFois = Q(rho, Math.abs(k)), deuxFoisTex = frTex(deuxFois);
        if (deuxFois[0] === deuxFois[1] * rho) throw new Error("rayon divisé deux fois : confondu");
        const q2 = (() => {
            const ak = k, zc0 = `z${moins(c0)}`;
            const sansDiviser = faute(D(String(r)), `Tu as sorti le facteur ${ak} sans diviser le rayon : $|${k}|\\,|${zc0}| = ${r}$ donne $|${zc0}| = ${rho}$.`, "rayon non divisé par le facteur");
            const deuxF = faute(D(deuxFoisTex), `Tu as divisé deux fois par ${ak} : $|${k}|\\,|${zc0}| = ${r}$ donne déjà $|${zc0}| = ${rho}$, et ${rho} ne se divise plus.`, "facteur divisé deux fois");
            const multiplie = faute(D(String(r * ak)), `Tu as multiplié par ${ak} au lieu de diviser : $|${k}|\\,|${zc0}| = ${r}$ donne $|${zc0}| = ${rho}$.`, "rayon multiplié par le facteur");
            // une coordonnée du centre prise pour le rayon : centre et rayon confondus (la partie réelle ou la partie imaginaire de l’affixe du centre)
            const coord = (v, nom) => faute(D(String(v)), `Tu as pris ${nom} du centre $${T(c0)}$ pour le rayon : le centre est le point d’affixe $${T(c0)}$, et le rayon est le second membre divisé par ${ak}, ici $${rho}$.`, "rayon pris dans l’affixe du centre");
            const cr = Math.abs(c0.re[0][0]), ci = Math.abs(c0.im[0][0]);
            const pool = [[sansDiviser, r], [multiplie, r * ak], [deuxF, rho / ak]];
            if (cr > 0) pool.push([coord(cr, "la partie réelle"), cr]);
            if (ci > 0) pool.push([coord(ci, "la partie imaginaire"), ci]);
            // le bon rayon est tantôt le plus petit (deux leurres au-dessus), tantôt celui du milieu, tantôt le plus grand (deux leurres au-dessous) : sa place ne le désigne pas
            const paires = [];
            for (let i = 0; i < pool.length; i++) for (let j = i + 1; j < pool.length; j++) {
              const [u, v] = [pool[i], pool[j]];
              if ([u[1], v[1]].some((x) => Math.abs(x - rho) < 1e-9) || Math.abs(u[1] - v[1]) < 1e-9) continue;
              if (u[0].erreur === v[0].erreur && u[0].erreur === "rayon pris dans l’affixe du centre") continue;
              if (((u[1] < rho) + (v[1] < rho)) === cible) paires.push([u[0], v[0]]);
            }
            if (!paires.length) throw new Error("aucune paire de leurres à cette place");
            return qcm(h, "Quel est le rayon de ce cercle ?", D(String(rho)), h.pick(paires));
          })();
        const q3 = qcm(h, `Le cercle de centre $\\Omega'$ d’affixe $${T(om)}$ et de rayon $${r0}$ s’écrit…`, D(`|z${moins(om)}| = ${r0}`), [
          faute(D(`|z${moins(cneg(om))}| = ${r0}`), "Tu as lu le signe à l’envers : $|z - \\omega|$ est la distance de $M$ au point d’affixe $\\omega$.", "centre de signe faux"),
          faute(D(`|z - ${r0}| = ${modStr(mod2Q(om), "tex")}`), "Tu as échangé le centre et le rayon : dans $|z - \\omega| = r$, $\\omega$ est le centre et $r$ le rayon.", "centre et rayon échangés")]);
        return {
          enonce: `<p>On considère l’ensemble $\\Gamma$ des points $M$ d’affixe $z$ tels que $|${kztex}| = ${r}$.</p>`,
          questions: [q1, q2, q3],
          correction: [
              { tex: `${kztex} = ${k}\\left(z${moins(c0)}\\right)`, r: `On met $${k}$ en facteur : $${kztex}$ est $${k}$ fois $z$ moins l’affixe du centre.` },
              { tex: `|${k}|\\,|z${moins(c0)}| = ${r} \\iff |z${moins(c0)}| = ${rho}`, r: `Le module d’un produit est le produit des modules : on divise le rayon par ${k}.` },
              { tex: `|z${moins(om)}| = ${r0}`, r: `Le cercle de centre $\\Omega'$ et de rayon $${r0}$ : $\\Omega' M = ${r0}$, soit $|z - \\omega'| = ${r0}$, où $\\omega'$ est l’affixe de $\\Omega'$.` }],
        };
      }, valide);
    },
  },

  /* 5 — la valeur exacte de cos, sin ou tan de π/12, 5π/12 ou 7π/12, par deux écritures d’un même nombre */
  {
    id: "valeur-exacte",
    titre: "Une valeur exacte tirée de deux écritures d’un même nombre",
    niveau: 2,
    capacites: ["maths-sexp 2.4.1", "maths-sexp 2.4.2", "maths-sm 2.2.1", "maths-sm 2.2.4"],
    erreurs: ["modules additionnés dans un produit", "modules retranchés dans un quotient", "module de a + ib pris pour |a| + |b|", "opération fausse sur les arguments", "quadrant confondu avec son symétrique (π − θ)", "module oublié à l’identification", "cos et sin intervertis", "cos seul pris pour tan", "tangente prise à l’envers"],
    gen(h) {
      return tirer(h, () => {
        const BASE = [[2, 3], [2, -3], [4, 4], [4, -4], [4, 2], [4, -2]];            // 1 + i, 1 − i, 1 + √3 i, 1 − √3 i, √3 + i, √3 − i : [|z|², k]
        const ia = h.int(0, 5), ib = h.int(0, 5);
        if (ia === ib) throw new Error("deux fois le même nombre");
        const [ra, ka] = BASE[ia], [rb, kb] = BASE[ib], prod = h.pick([true, false]);
        const za = fromPolar(ra, ka), zb = fromPolar(rb, kb);
        const kz = K(prod ? ka + kb : ka - kb);
        if (![1, 5, 7].includes(Math.abs(kz))) throw new Error("angle non voulu");
        const z = prod ? cmul(za, zb) : cdiv(za, zb);
        const r2z = prod ? Q(ra * rb, 1) : Q(ra, rb);
        if (argK(z) !== kz) throw new Error("argument incohérent");
        const fn = h.pick(["cos", "sin", "tan"]), [c, s] = cosSin(kz);
        const exv = (r) => exStr(r, "tex");
        // tan(kπ/12) = a + b√3 avec a = ±2, b = ±1 (norme 1) : l’inverse est a − b√3
        const tg = Math.tan((kz * PI) / 12);
        const cand = [[2, -1], [2, 1], [-2, -1], [-2, 1]].find(([a, b]) => Math.abs(a + b * Math.sqrt(3) - tg) < 1e-9);
        const ab = (a, b) => (a < 0 && b > 0 ? `${b === 1 ? "" : b}\\sqrt{3} - ${-a}` : `${a} ${b < 0 ? "-" : "+"} ${Math.abs(b) === 1 ? "" : Math.abs(b)}\\sqrt{3}`);
        const bonne = fn === "cos" ? exv(c) : fn === "sin" ? exv(s) : ab(...cand);
        const fx = fn === "cos"
          ? [[exv(z.re), "Tu as oublié le module : $z = |z|(\\cos\\theta + i\\sin\\theta)$, la partie réelle de $z$ est $|z|\\cos\\theta$.", "module oublié à l’identification"], [exv(s), "Tu as pris le sinus pour le cosinus : la partie réelle est $|z|\\cos\\theta$, la partie imaginaire $|z|\\sin\\theta$.", "cos et sin intervertis"]]
          : fn === "sin"
            ? [[exv(z.im), "Tu as oublié le module : la partie imaginaire de $z$ est $|z|\\sin\\theta$.", "module oublié à l’identification"], [exv(c), "Tu as pris le cosinus pour le sinus : la partie imaginaire est $|z|\\sin\\theta$, la partie réelle $|z|\\cos\\theta$.", "cos et sin intervertis"]]
            : [[ab(cand[0], -cand[1]), "Tu as pris la tangente à l’envers : $\\tan\\theta = \\sin\\theta/\\cos\\theta$, la partie imaginaire sur la partie réelle.", "tangente prise à l’envers"], [exv(c), "Tu as écrit le cosinus : la tangente est le quotient du sinus par le cosinus, le module se simplifie.", "cos seul pris pour tan"]];
        const num = fn === "cos" ? [rnum(c), rnum(z.re), rnum(s)] : fn === "sin" ? [rnum(s), rnum(z.im), rnum(c)] : [tg, 1 / tg, rnum(c)];
        if (num.some((a, i) => num.some((b, j) => i !== j && Math.abs(a - b) < 1e-9))) throw new Error("valeurs confondues");
        const mTrue = Math.sqrt(qnum(r2z)), ma = rmod(ra), mb = rmod(rb);
        const abs = (r) => (rnum(r) < 0 ? rneg(r) : r);
        const f1 = prod ? radd(ma, mb) : abs(radd(ma, rneg(mb))), f2 = radd(abs(z.re), abs(z.im));   // quotient : l’écart des modules dans un sens ou dans l’autre (|z₁| = √2 et |z₂| = 2 donne 2 − √2)
        if (rnum(f1) <= 0 || [rnum(f1), rnum(f2)].some((v) => Math.abs(v - mTrue) < 1e-9) || Math.abs(rnum(f1) - rnum(f2)) < 1e-9) throw new Error("modules confondus");
        const modOk = MD(r2z), modF1 = D(exStr(f1, "tex")), modF2 = D(exStr(f2, "tex"));
        const argOk = A(kz), argF1 = A(prod ? ka - kb : ka + kb), argF2 = A(12 - kz);                                            // π − θ : l’argument de −z̄ (le quadrant voisin)
        if (new Set([argOk, argF1, argF2]).size < 3) throw new Error("arguments confondus");
        const sgn = prod ? "+" : "-", op = prod ? "z_1 z_2" : "\\dfrac{z_1}{z_2}", nom = fn === "tan" ? "\\tan" : fn === "cos" ? "\\cos" : "\\sin";
        // la ligne de calcul : cos θ = Re z / |z|, sin θ = Im z / |z| ; tan θ = Im z / Re z, mis sur un dénominateur commun entier puis rationalisé
        const conj3 = (r) => r.map((q, i) => (i === 2 ? Q(-q[0], q[1]) : q));
        const pgcd2 = (x, y) => (y ? pgcd2(y, x % y) : Math.abs(x));
        const dcom = [...z.re, ...z.im].reduce((m, q) => (m * q[1]) / pgcd2(m, q[1]), 1);
        const ent = (r) => rmul(r, R(dcom));
        let ligne;
        if (fn === "tan") {
          const N = ent(z.im), Dn = ent(z.re), num = rmul(N, conj3(Dn)), den = rmul(Dn, conj3(Dn));
          ligne = `\\tan\\theta = \\dfrac{\\operatorname{Im} z}{\\operatorname{Re} z} = \\dfrac{${exv(N)}}{${exv(Dn)}} = \\dfrac{${exv(num)}}{${exv(den)}}`;
        } else {
          ligne = `${nom}\\theta = \\dfrac{\\operatorname{${fn === "cos" ? "Re" : "Im"}} z}{|z|} = \\dfrac{${exv(fn === "cos" ? z.re : z.im)}}{${modStr(r2z, "tex")}}`;
        }
        return {
          enonce: `<p>On pose $z_1 = ${T(za)}$ et $z_2 = ${T(zb)}$, et $z = ${op}$. On trouve $z = ${zex(z)}$. On veut la valeur exacte de $${nom}\\theta$, où $\\theta$ est un argument de $z$.</p>`,
          questions: [
            qcm(h, "Quel est le module de $z$ ?", modOk, [
              faute(modF1, prod ? "Tu as additionné les modules : dans un produit, ils se multiplient." : "Tu as retranché les modules : dans un quotient, ils se divisent.", prod ? "modules additionnés dans un produit" : "modules retranchés dans un quotient"),
              faute(modF2, "Tu as pris $|a| + |b|$ pour le module de $a + ib$ : le module est $\\sqrt{a^2 + b^2}$.", "module de a + ib pris pour |a| + |b|")]),
            qcm(h, "Quel est un argument de $z$ ?", argOk, [
              faute(argF1, prod ? "Tu as retranché les arguments : c’est la règle du quotient. Un produit additionne les arguments." : "Tu as ajouté les arguments : c’est la règle du produit. Un quotient retranche l’argument du dénominateur.", "opération fausse sur les arguments"),
              faute(argF2, "Tu as pris l’argument du symétrique de $z$ par rapport à l’axe des imaginaires, $\\pi - \\theta$ : les signes de la partie réelle et de la partie imaginaire de $z$ donnent le bon quadrant.", "quadrant confondu avec son symétrique (π − θ)")]),
            qcm(h, `Quelle est la valeur exacte de $${nom}\\theta$ ?`, D(bonne), fx.map(([t, fb, e]) => faute(D(t), fb, e))),
          ],
          correction: [
            { tex: `|z| = ${prod ? "|z_1||z_2|" : "\\dfrac{|z_1|}{|z_2|}"} = ${modStr(r2z, "tex")}`, r: prod ? "Dans un produit, les modules se multiplient." : "Dans un quotient, les modules se divisent." },
            { tex: `\\arg z \\equiv \\arg z_1 ${sgn} \\arg z_2 \\equiv ${angStr(kz, "tex")}\\ [2\\pi]`, r: prod ? "Dans un produit, les arguments s’ajoutent." : "Dans un quotient, on retranche l’argument du dénominateur." },
            { tex: `z = ${modStr(r2z, "tex")}\\left(\\cos\\theta + i\\sin\\theta\\right) = ${zex(z)}`, r: "Deux écritures d’un même nombre : on identifie les parties réelles, puis les parties imaginaires." },
            { tex: ligne, r: fn === "tan" ? "Le quotient de la partie imaginaire par la partie réelle ; on multiplie en haut et en bas par le conjugué du dénominateur : il devient rationnel." : "On divise la partie par le module." },
            { tex: `${nom}\\theta = ${bonne}`, r: fn === "tan" ? "On simplifie le quotient : le module se simplifie dans la tangente." : fn === "cos" ? "La partie réelle est $|z|\\cos\\theta$ : on divise par le module, et on rend le dénominateur rationnel." : "La partie imaginaire est $|z|\\sin\\theta$ : on divise par le module, et on rend le dénominateur rationnel." },
          ],
        };
      }, valide);
    },
  },
];
