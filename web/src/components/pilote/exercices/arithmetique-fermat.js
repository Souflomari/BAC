// @ts-nocheck
/**
 * Les exercices de la leçon « Nombres premiers et théorème de Fermat » (arithmétique 2, Sciences mathématiques). Format : modele.js.
 * Chaque réponse est calculée, puis vérifiée d'une autre façon (`sur`) : un tirage où les deux ne s'accordent pas s'arrête, et le
 * vérificateur (scripts/pilotes-exercices.mjs) en rejoue des centaines.
 *
 * Neuf gabarits, dans l'ordre de la leçon : tester un nombre ; décomposer ; réduire une puissance ; les conditions de Fermat ; deux
 * modules ; une équation sans solution ; un carré ; la forme du bac (2021, avec d'autres nombres premiers) ; p en lettre.
 * Les questions d'un exercice sont à l'écran ensemble : aucune ne porte la valeur demandée par une autre.
 * Capacités : cadre 2025, maths-sm 2.1.1, 2.1.2, 2.1.7, 2.1.8.
 */
import { mod, pgcd, inverse } from "../arithmetique-bezout-outils.js";
import { puis, premier, facteurs, nbDiviseurs, ppcm } from "../arithmetique-fermat-outils.js";

const C = (...L) => L.map((n) => `maths-sm 2.1.${n}`), SM = ["SM"];
const E = {
  tot: "test de primalité arrêté trop tôt", tard: "test de primalité poussé trop loin", faux: "nombre composé pris pour un nombre premier", compose: "diviseur non premier essayé", facteur: "autre facteur donné à la place du plus petit", un: "1 compté comme un diviseur utile",
  zero: "exposant 0 oublié", ajoute: "choix additionnés au lieu d’être multipliés", pgcd: "PGCD et PPCM échangés", produit: "facteur commun compté deux fois", trois: "un des trois nombres oublié",
  expo: "exposant réduit modulo p au lieu de p − 1", reste: "facteurs restants oubliés", fact: "exposant pris pour un facteur", reduit: "résultat non réduit",
  module: "Fermat avec un module composé", divise: "Fermat quand p divise a", roles: "rôles de p et de a échangés", entre: "premier et premiers entre eux confondus", formes: "les deux formes de Fermat confondues",
  une: "une seule des deux congruences respectée", somme: "modules additionnés au lieu d’être multipliés", petite: "pas la plus petite solution", kx: "k donné à la place de x",
  puissance: "mauvaise puissance pour retrouver l’exposant de Fermat", contradiction: "mauvaise impossibilité", et: "« et » au lieu de « ou »", perdue: "une solution perdue", signe: "reste négatif", carre: "carré donné à la place de la solution",
  inverse: "nombre donné à la place de son inverse", plus: "exposants additionnés ou mal combinés", raison: "raison qui ne suffit pas",
  dernier: "dernier essai pris pour un diviseur", bords: "1 ou le nombre lui-même oublié", trop: "un nombre de trop dans le PGCD", arret: "exposant réduit donné à la place du reste", connue: "valeur connue donnée à la place du second calcul", oppose: "signe perdu", multiple: "un multiple du PPCM donné à la place du PPCM", ecart: "écart trop grand entre deux solutions",
};
const tirer = (f, bon = () => true) => { for (let i = 0; i < 4000; i++) { const r = f(); if (r && bon(r)) return r; } throw new Error("arithmetique-fermat : aucun tirage valide"); };
/** une valeur trouvée de deux façons */
const sur = (a, b) => { if (a !== b) throw new Error(`arithmetique-fermat : ${a} et ${b}`); return a; };
const qcm = (h, q, bonne, fautes, indice) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]), indice });
/** les pièges distincts de la réponse et entre eux */
const pieges = (rep, L) => L.reduce((a, [v, fb, erreur]) => (Number.isFinite(v) && v !== rep && a.every((p) => p.v !== v) ? [...a, { v, fb, erreur }] : a), []);
const entier = (q, reponse, L, indice) => ({ type: "nombre", q, reponse, tol: { abs: 0.01 }, indice, pieges: pieges(reponse, L) });
const P = Array.from({ length: 60 }, (_, i) => i).filter(premier); // les nombres premiers jusqu'à 59
const forme = (F) => F.filter(([, e]) => e > 0).map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join("\\times ");
const val = (F) => F.reduce((m, [p, e]) => m * p ** e, 1);
const suite = (...T) => T.map(String).filter((x, i, A) => i === 0 || x !== A[i - 1]).join("\\equiv ");
const cherche = (N, bon) => [...Array(N).keys()].filter(bon);

/** une formule courte ne se coupe pas en fin de ligne : on la met entre accolades (la longueur se compte sans les commandes) */
const longueur = (t) => t.replace(/\\[a-zA-Z]+ ?/g, "x").replace(/[{}^\\]/g, "").length;
const lier = (s) => (typeof s === "string" ? s.replace(/\$([^$]+)\$/g, (m, t) => (/^\{.*\}$/.test(t) || /cases|\\\\/.test(t) || !/[=<>+]|\\(equiv|times|wedge|le)/.test(t) || longueur(t) > 26 ? m : `$\{${t}}$`)) : s);
const lierTout = (t) => ({ ...t, enonce: lier(t.enonce), questions: t.questions.map((q) => ({ ...q, q: lier(q.q), indice: lier(q.indice),
  ...(q.options ? { options: q.options.map((o) => ({ ...o, t: lier(o.t), fb: lier(o.fb) })) } : { pieges: q.pieges.map((p) => ({ ...p, fb: lier(p.fb) })) }) })), correction: t.correction.map((l) => ({ ...l, r: lier(l.r) })) });

export const EXERCICES = [
  /* 1 — tester un nombre */
  {
    id: "premier", titre: "Tester un nombre", niveau: 1, filieres: SM, capacites: C(8),
    erreurs: [E.tot, E.tard, E.compose, E.facteur, E.dernier, E.un, E.faux],
    gen(h) {
      const oui = h.r() < 0.5, n = tirer(() => h.int(150, 500), (x) => (oui ? premier(x) : facteurs(x).length === 2 && facteurs(x)[0][0] >= 11 && x !== 323) && x !== 211), d = facteurs(n)[0][0], R = Math.floor(Math.sqrt(n));
      const last = sur(P.filter((p) => p * p <= n).pop(), P.filter((p) => p <= R).pop()), suiv = P.find((p) => p > last), prec = P[P.indexOf(last) - 1];
      const b = tirer(() => h.int(60, 260), (x) => premier(x) && x !== n && x !== 211), faux = tirer(() => [h.pick([7, 11, 13]) * h.pick([7, 11, 13, 17, 19]), h.pick([7, 11, 13]) * h.pick([7, 11, 13, 17, 19])], ([x, y]) => x !== y && x !== n && y !== n && x > 60 && y > 60);
      return {
        enonce: `<p>On veut savoir si $${n}$ est un nombre premier. On essaie les nombres premiers dans l’ordre.</p>`,
        questions: [
          entier(`Si aucun essai ne réussit, quel est le dernier nombre premier à essayer pour $${n}$ ?`, last, [[suiv, `$${suiv}^2=${suiv * suiv}$ dépasse $${n}$ : cet essai ne sert à rien.`, E.tard], [prec, `$${last}^2=${last * last}$ ne dépasse pas $${n}$ : il reste un essai.`, E.tot], ...(premier(R) ? [] : [[R, `$${R}$ n’est pas premier.`, E.compose]]), [n - 1, "On s’arrête bien avant : le plus petit facteur a un carré qui ne dépasse pas le nombre.", E.tard]], `Calcule les carrés des nombres premiers : lequel dépasse $${n}$ le premier ?`),
          entier(`Quel est le plus petit diviseur de $${n}$ strictement supérieur à $1$ ?`, d, [[1, "On demande un diviseur strictement supérieur à $1$.", E.un], ...(oui ? [[last, `$${n}=${last}\\times ${Math.floor(n / last)}+${n % last}$ : $${last}$ ne divise pas $${n}$.`, E.dernier]] : [[n / d, "C’est un diviseur, mais il y en a un plus petit.", E.facteur], [n, `$${n}$ n’est pas premier : un nombre plus petit le divise.`, E.tot]])], `Fais tous les essais. Si aucun ne réussit, quel diviseur reste-t-il ?`),
          qcm(h, "Lequel de ces trois nombres est premier ?", `$${b}$`, faux.map((x) => [`$${x}$`, `$${x}=${facteurs(x)[0][0]}\\times ${x / facteurs(x)[0][0]}$.`, E.faux]), "Essaie $7$, puis $11$, puis $13$."),
        ],
        correction: [
          { tex: `${last}^2=${last * last}\\le ${n}<${suiv * suiv}=${suiv}^2`, r: `Le dernier essai utile est $${last}$.` },
          oui ? { tex: `${n}\\text{ est premier}`, r: `$${n}=7\\times ${Math.floor(n / 7)}+${n % 7}$, $${n}=11\\times ${Math.floor(n / 11)}+${n % 11}$… Aucun nombre premier jusqu’à $${last}$ ne divise $${n}$. Son plus petit diviseur supérieur à $1$ est donc $${n}$ lui-même.` } : { tex: `${n}=${d}\\times ${n / d}`, r: `Aucun nombre premier plus petit que $${d}$ ne divise $${n}$.` },
          { tex: faux.map((x) => `${x}=${facteurs(x)[0][0]}\\times ${x / facteurs(x)[0][0]}`).join(",\\quad "), r: `$${b}$ est premier : aucun nombre premier jusqu’à $${P.filter((p) => p * p <= b).pop()}$ ne le divise.` },
        ],
      };
    },
  },

  /* 2 — décomposer */
  {
    id: "facteurs", titre: "Décomposer pour compter et comparer", niveau: 1, filieres: SM, capacites: C(1, 2),
    erreurs: [E.zero, E.bords, E.ajoute, E.pgcd, E.produit, E.trois, E.trop],
    gen(h) {
      const T = tirer(() => { const [q, r] = h.melange([5, 7, 11]).slice(0, 2); return { q, r, a: h.int(1, 4), b: h.int(1, 3), c: h.int(1, 4), d: h.int(1, 3), e: h.int(1, 3), f: h.int(1, 2) }; },
        ({ q, a, b, c, d, e, f }) => { const A = 2 ** a * 3 ** b * q, g = [Math.min(a, c), Math.min(b, d)]; return a !== c && b !== d && (a > c) !== (b > d) && A >= 60 && A <= 1600 && A !== 504 && (e < g[0] || f < g[1]) && (a + 1) * (b + 1) * 2 !== a + b + 4; });
      const { q, r, a, b, c, d, e, f } = T, A = 2 ** a * 3 ** b * q, FB = [[2, c], [3, d], [r, 1]], B = val(FB), FC = [[2, e], [3, f], [13, 1]], K = val(FC);
      const nb = sur(nbDiviseurs(A), cherche(A + 1, (x) => x > 0 && A % x === 0).length), G = sur(pgcd(A, B), 2 ** Math.min(a, c) * 3 ** Math.min(b, d)), G3 = sur(pgcd(G, K), 2 ** Math.min(a, c, e) * 3 ** Math.min(b, d, f));
      const q2 = Math.min(q, r), r2 = Math.max(q, r), F = (x, y) => [[2, x], [3, y], [q2, 1], [r2, 1]], bon = F(Math.max(a, c), Math.max(b, d)); sur(val(bon), ppcm(A, B));
      return {
        enonce: `<p>On donne $A=${A}$, $B=${forme(FB)}$ et $C=${forme(FC)}$.</p><p>Commence par décomposer $A$.</p>`,
        questions: [
          entier("Combien $A$ a-t-il de diviseurs positifs ?", nb, [[a * b, "L’exposant $0$ compte aussi : ajoute $1$ à chaque exposant.", E.zero], [a + b + 4, "Pour chaque choix du premier exposant, tous les autres choix sont possibles : on multiplie.", E.ajoute], [nb - 1, "$1$ et $A$ comptent tous les deux.", E.bords], [nb - 2, "$1$ et $A$ comptent tous les deux.", E.bords]], "Pour chaque facteur premier, combien d’exposants sont possibles ?"),
          entier("Calcule $A\\wedge B$.", G, [[2 ** Math.max(a, c) * 3 ** Math.max(b, d), "Tu as pris les plus grands exposants. Un diviseur commun doit tenir dans les deux nombres.", E.pgcd], [val(bon), "C’est un multiple commun, pas un diviseur commun.", E.pgcd], [G3, "C’est le plus grand diviseur commun des trois nombres. Ici, on ne regarde que $A$ et $B$.", E.trop]], "Quels facteurs premiers les deux nombres ont-ils ? Combien de fois chacun ?"),
          qcm(h, "Quel est le plus petit multiple commun de $A$ et $B$ ?", `$${forme(bon)}$`, [[`$${forme(F(Math.min(a, c), Math.min(b, d)))}$`, "Avec les plus petits exposants, on n’obtient un multiple ni de l’un ni de l’autre.", E.pgcd], [`$${forme(F(a + c, b + d))}$`, "C’est le produit $A\\times B$ : les facteurs communs sont comptés deux fois.", E.produit]], "Il doit contenir toutes les briques de $A$, et toutes celles de $B$."),
          entier("Quel est le plus grand diviseur commun des trois nombres $A$, $B$ et $C$ ?", G3, [[G, "Ce nombre ne divise pas $C$.", E.trois], [pgcd(A, K), "Vérifie qu’il divise aussi $B$.", E.trois], [pgcd(B, K), "Vérifie qu’il divise aussi $A$.", E.trois]], "La règle est la même : le plus petit des trois exposants."),
        ],
        correction: [
          { tex: `A=${A}=${forme([[2, a], [3, b], [q, 1]])}`, r: "On divise par $2$ tant qu’on peut, puis par $3$, et ainsi de suite." },
          { tex: `(${a}+1)(${b}+1)(1+1)=${nb}`, r: "On ajoute $1$ à chaque exposant, puis on multiplie." },
          { tex: `A\\wedge B=${forme([[2, Math.min(a, c)], [3, Math.min(b, d)]])}=${G}`, r: "Les facteurs communs, avec le plus petit exposant." },
          { tex: `\\text{PPCM}=${forme(bon)}`, r: "Tous les facteurs, avec le plus grand exposant." },
          { tex: `${forme([[2, Math.min(a, c, e)], [3, Math.min(b, d, f)]])}=${G3}`, r: "Pour les trois nombres, le plus petit des trois exposants." },
        ],
      };
    },
  },

  /* 3 — réduire une grande puissance */
  {
    id: "puissance", titre: "Réduire une grande puissance", niveau: 1, filieres: SM, capacites: C(7, 8),
    erreurs: [E.expo, E.reste, E.arret, E.fact, E.reduit, E.signe],
    gen(h) {
      const tir = (evite) => tirer(() => { const p = h.pick([7, 11, 13, 17, 19, 23]), a = h.int(2, Math.min(p - 2, 9)), N = h.int(50, 500); return { p, a, N, r: N % (p - 1), v: puis(a, N, p) }; },
        ({ p, a, N, r, v }) => r >= 2 && r <= 5 && a ** r > p && a ** r <= 700 && v !== r && v !== a && v !== mod(a * r, p) && p !== evite && v !== 1 && v !== puis(a, N % p, p) && puis(a, N % p, p) !== 1 && v !== mod(a * N, p) && !(p === 13 && a === 2) && !(p === 11 && a === 3));
      const { p, a, N, r, v } = tir(0), U = tir(p), k = h.int(2, 5), c = k * U.p + U.a; sur(puis(a, r, p), v); sur(puis(c, U.N, U.p), U.v);
      const cor = (base, t) => ({ tex: `${base}^{${t.N}}=(${base}^{${t.p - 1}})^{${(t.N - t.r) / (t.p - 1)}}\\times ${base}^{${t.r}}\\equiv ${suite(t.a ** t.r, t.v)}\\ [${t.p}]`, r: `$${t.N}=${t.p - 1}\\times ${(t.N - t.r) / (t.p - 1)}+${t.r}$, et $${base}^{${t.p - 1}}\\equiv 1\\ [${t.p}]$ d’après Fermat.` });
      const pg = (t) => [[1, `Les tours complets donnent $1$, mais il reste des facteurs.`, E.reste], [puis(t.a, t.N % t.p, t.p), `Tu as divisé l’exposant par $${t.p}$. Quel exposant Fermat donne-t-il ?`, E.expo], [t.a ** t.r, `Le calcul est bon. Il reste à diviser ce nombre par $${t.p}$.`, E.reduit], [mod(t.a * t.N, t.p), "L’exposant n’est pas un facteur.", E.fact], [t.r, "C’est le reste de l’exposant. Il faut encore calculer la puissance.", E.arret], [mod(t.a * t.r, t.p), "L’exposant n’est pas un facteur : on élève à la puissance.", E.fact], [t.v - t.p, `C’est congru, mais un reste est entre $0$ et $${t.p - 1}$.`, E.signe]];
      return {
        enonce: "<p>Sans calculatrice. Les deux questions sont indépendantes.</p>",
        questions: [
          entier(`Quel est le reste de $${a}^{${N}}$ dans la division par $${p}$ ?`, v, pg({ p, a, N, r, v }), `Quel exposant Fermat donne-t-il pour $${p}$ ? Divise $${N}$ par cet exposant.`),
          entier(`Quel est le reste de $${c}^{${U.N}}$ dans la division par $${U.p}$ ?`, U.v, pg(U), `Remplace d’abord $${c}$ par son reste dans la division par $${U.p}$.`),
        ],
        correction: [
          cor(a, { p, a, N, r, v }),
          { tex: `${c}=${U.p}\\times ${k}+${U.a}\\equiv ${U.a}\\ [${U.p}]`, r: `On réduit d’abord la base : $\{${c}^{${U.N}}\\equiv ${U.a}^{${U.N}}\\ [${U.p}]}$.` },
          cor(U.a, U),
        ],
      };
    },
  },

  /* 4 — les conditions de Fermat */
  {
    id: "conditions", titre: "Vérifier les conditions de Fermat", niveau: 1, filieres: SM, capacites: C(8),
    erreurs: [E.module, E.divise, E.roles, E.entre, E.formes, E.fact, E.reduit],
    gen(h) {
      const p = h.pick([7, 11, 17, 19, 23]), [a, n] = tirer(() => [h.int(2, 30), h.pick([9, 15, 21, 25])], ([x, z]) => x % p !== 0 && pgcd(x, z) === 1 && puis(x, z - 1, z) !== 1), m = h.int(2, 4) * p;
      const s = h.pick([11, 13, 17, 19]), g = h.int(2, 5) * s, hors = (x) => x % s !== 0 && x !== g, t = tirer(() => h.int(s + 1, 6 * s), (x) => hors(x) && !premier(x)), u = tirer(() => h.int(s + 1, 6 * s), (x) => hors(x) && premier(x));
      const w = h.pick([5, 7, 11, 13]), b = tirer(() => h.int(w + 2, 5 * w), (x) => x % w > 1), y = h.pick([29, 31, 37, 41]);
      return {
        enonce: "<p>Les quatre questions sont indépendantes.</p>",
        questions: [
          qcm(h, "Quelle ligne le théorème de Fermat donne-t-il ?", `$${a}^{${p - 1}}\\equiv 1\\ [${p}]$`, [[`$${a}^{${n - 1}}\\equiv 1\\ [${n}]$`, `$${n}$ n’est pas premier : $${n}=${facteurs(n)[0][0]}\\times ${n / facteurs(n)[0][0]}$. En fait, le reste est $${puis(a, n - 1, n)}$.`, E.module], [`$${m}^{${p - 1}}\\equiv 1\\ [${p}]$`, `$${p}$ divise $${m}$ : la puissance est congrue à $0$.`, E.divise]], "Il y a deux conditions. Vérifie-les pour chaque ligne."),
          qcm(h, `$x$ est un entier. Quelle phrase écris-tu avant $x^{${y - 1}}\\equiv 1\\ [${y}]$ ?`, `$${y}$ est premier et ne divise pas $x$`, [[`$x$ est premier et ne divise pas $${y}$`, `C’est le module, $${y}$, qui doit être premier.`, E.roles], [`$${y}$ et $x$ sont tous les deux premiers`, `$x=${y}$ est premier, mais $${y}^{${y - 1}}\\equiv 0\\ [${y}]$. Et $x=4$ convient sans être premier.`, E.entre]], "Récite le théorème avec $a$ et $p$, puis remplace les lettres."),
          qcm(h, `Lequel de ces nombres n’est pas premier avec $${s}$ ?`, `$${g}$`, [[`$${t}$`, `$${t}$ n’est pas un nombre premier, mais $${t}\\wedge ${s}=1$.`, E.entre], [`$${u}$`, `$${u}\\wedge ${s}=1$ : ils n’ont que $1$ en commun.`, E.entre]], `$${s}$ n’a que deux diviseurs positifs.`),
          entier(`Quel est le reste de $${b}^{${w}}$ dans la division par $${w}$ ?`, sur(b % w, puis(b, w, w)), [[1, `C’est l’exposant $${w - 1}$ qui donne $1$. Ici, il y a un facteur de plus.`, E.formes], [0, `L’exposant n’est pas un facteur. Et $${w}$ ne divise pas $${b}$ : le reste n’est pas $0$.`, E.fact], [b, `$${b}$ est plus grand que $${w}$ : il reste à le réduire.`, E.reduit]], `Compare l’exposant et le module. Quelle forme de Fermat sert ici ?`),
        ],
        correction: [
          { tex: `${a}^{${p - 1}}\\equiv 1\\ [${p}]`, r: `$${p}$ est premier et ne divise pas $${a}$.` },
          { tex: `x^{${y - 1}}\\equiv 1\\ [${y}]`, r: `Les deux conditions : $${y}$ est premier, et $${y}$ ne divise pas $x$.` },
          { tex: `${g}=${s}\\times ${g / s}`, r: `$${s}$ est premier : seuls ses multiples ne sont pas premiers avec lui.` },
          { tex: `${b}^{${w}}\\equiv ${b}\\equiv ${b % w}\\ [${w}]`, r: `$${w}$ est premier, donc $a^{${w}}\\equiv a\\ [${w}]$ pour tout entier $a$.` },
        ],
      };
    },
  },

  /* 5 — deux modules à la fois */
  {
    id: "systeme", titre: "Réunir deux congruences", niveau: 2, filieres: SM, capacites: C(7, 8),
    erreurs: [E.une, E.somme, E.petite, E.kx, E.produit, E.signe, E.ecart, E.multiple],
    gen(h) {
      const { m, n, a, b, x } = tirer(() => { const m = h.int(4, 11), n = h.int(5, 13), a = h.int(1, m - 1), b = h.int(1, n - 1); return { m, n, a, b, x: pgcd(m, n) === 1 ? cherche(m * n, (t) => t % m === a && t % n === b)[0] : -1 }; },
        ({ m, n, a, b, x }) => m !== n && m % n !== 1 && a !== b && x > Math.max(m, n) && !(m === 5 && n === 7) && !(m === 7 && n === 5));
      const u = inverse(m, n), k = sur((x - a) / m, mod(u * (b - a), n)), S = (d) => `$\\{${x}+${d}k\\ /\\ {k\\in\\mathbb{Z}}\\}$`;
      const [c, d] = tirer(() => [h.int(4, 15), h.int(4, 15)], ([y, z]) => y < z && pgcd(y, z) > 1 && z % y !== 0 && ppcm(y, z) % (y + z) !== 0 && !(y === 6 && z === 10)), M = ppcm(c, d);
      return {
        enonce: `<p>On considère dans $\\mathbb{Z}$ le système $(S):\\ \\begin{cases}x\\equiv ${a}\\ [${m}]\\\\ x\\equiv ${b}\\ [${n}]\\end{cases}$</p>`,
        questions: [
          entier("Quelle est la plus petite solution positive de $(S)$ ?", x, [[k, `C’est peut-être la valeur de $k$ dans $x={${m}k+${a}}$. Calcule $x$.`, E.kx], [x + m * n, "C’est une solution, mais il y en a une plus petite.", E.petite], [x - m * n, "Cette solution est négative.", E.signe], ...cherche(m * n, (t) => t !== x && (t % m === a) !== (t % n === b)).map((t) => [t, "Ce nombre ne vérifie qu’une des deux congruences.", E.une])], `Écris $x={${m}k+${a}}$, puis porte cela dans la seconde congruence.`),
          qcm(h, `$x_0$ est cette solution. Que faut-il lui ajouter pour obtenir toutes les solutions ?`, `Les multiples de $${m * n}$`, h.melange([[`Les multiples de $${m + n}$`, `Ajouter $${m + n}$ change le reste dans la division par $${m}$.`, E.somme], [`Les multiples de $${Math.max(m, n)}$`, `Ajouter $${Math.max(m, n)}$ change le reste dans la division par $${Math.min(m, n)}$.`, E.une], [`Les multiples de $${2 * m * n}$`, "Tu perds une solution sur deux.", E.ecart]]).slice(0, 2), `L’écart entre deux solutions est divisible par $${m}$ et par $${n}$.`),
          qcm(h, `Une autre question : $${c}$ et $${d}$ divisent un entier non nul $N$. Quel nombre divise $N$ à coup sûr ?`, `$${M}$`, [[`$${c * d}$`, `$${c}\\wedge ${d}=${pgcd(c, d)}$ : ils ont un facteur commun. $N=${M}$ convient, et $${c * d}$ ne le divise pas.`, E.produit], h.r() < 0.5 ? [`$${c + d}$`, `$N=${M}$ convient, et $${c + d}$ ne le divise pas.`, E.somme] : [`$${(pgcd(c, d) === 2 ? 3 : 2) * M}$`, `$N=${M}$ convient, et ce nombre est plus grand que lui.`, E.multiple]], `$${c}$ et $${d}$ ont-ils un facteur commun ?`),
        ],
        correction: [
          { tex: `x=${m}k+${a},\\quad ${m}k\\equiv ${suite(b - a, mod(b - a, n))}\\ [${n}]`, r: "On porte la première congruence dans la seconde." },
          { tex: `${u}\\times ${m}=${u * m}\\equiv 1\\ [${n}],\\quad k\\equiv ${suite(`${u}\\times ${mod(b - a, n)}`, k)}\\ [${n}]`, r: `On multiplie par $${u}$, l’inverse de $${m}$ modulo $${n}$.` },
          { tex: `x=${m}\\times ${k}+${a}=${x}`, r: `Vérification : $${x}=${n}\\times ${(x - b) / n}+${b}$.` },
          { tex: `S=\\{${x}+${m * n}k\\ /\\ k\\in\\mathbb{Z}\\}`, r: `$${m}\\wedge ${n}=1$, donc $${m * n}$ divise $x-${x}$. Réciproquement, ajouter $${m * n}$ ne change aucun des deux restes.` },
          { tex: `${c}=${forme(facteurs(c))},\\quad ${d}=${forme(facteurs(d))}`, r: `Le PPCM est $${M}$. On ne multiplie les deux diviseurs que s’ils sont premiers entre eux.` },
        ],
      };
    },
  },

  /* 6 — une équation sans solution */
  {
    id: "sans-solution", titre: "Prouver qu’il n’y a pas de solution", niveau: 2, filieres: SM, capacites: C(8),
    erreurs: [E.contradiction, E.puissance, E.fact, E.reduit, E.connue, E.signe],
    gen(h) {
      const { p, k, c } = tirer(() => { const p = h.pick([7, 11, 13, 17, 19]); return { p, k: h.int(2, (p - 1) / 2), c: h.int(2, p - 1) }; },
        ({ p, k, c }) => (p - 1) % k === 0 && k !== (p - 1) / k && puis(c, (p - 1) / k, p) !== 1 && puis(c, (p - 1) / k, p) !== c && c !== k && c !== p - 1 && c ** ((p - 1) / k) <= 400 && puis(c, (p - 1) / k, p) !== mod(c * (p - 1) / k, p) && !(p === 7 && k === 2 && c === 3) && !(p === 13 && k === 3 && c === 10));
      const e = (p - 1) / k, v = puis(c, e, p); sur(cherche(p, (x) => puis(x, k, p) === c).length, 0);
      return {
        enonce: `<p>On veut montrer que l’équation $x^{${k}}\\equiv ${c}\\ [${p}]$ n’a aucune solution dans $\\mathbb{Z}$. On suppose que $x$ est une solution.</p>`,
        questions: [
          qcm(h, `Pourquoi $${p}$ ne divise-t-il pas $x$ ?`, `Sinon, $${p}$ diviserait $${c}$`, [[`Sinon, $${p}$ diviserait $${k}$`, `$${k}$ est l’exposant. Si $${p}$ divise $x$, alors $x^{${k}}\\equiv 0$.`, E.contradiction], [`Sinon, $${p}$ diviserait $${p - 1}$`, `$${p - 1}$ est l’exposant de Fermat, qu’on ne peut pas encore utiliser.`, E.contradiction]], `Si $${p}$ divise $x$, que devient $x^{${k}}$ modulo $${p}$ ?`),
          entier(`À quelle puissance élèves-tu $x^{${k}}$ pour obtenir l’exposant de Fermat ?`, e, [[p - 1, `Tu obtiens $x$ à la puissance $${k * (p - 1)}$. Les exposants se multiplient.`, E.puissance], [p - 1 - k, "Les exposants se multiplient, ils ne s’ajoutent pas.", E.puissance], [k, `$${k}\\times ${k}=${k * k}$. Quel exposant veux-tu ?`, E.puissance], [p, "L’exposant de Fermat est le nombre premier moins $1$.", E.puissance]], "Quel exposant Fermat donne-t-il ici ? Les exposants se multiplient."),
          entier(`Fermat donne $1$ pour la puissance que tu viens d’obtenir. En partant de $x^{${k}}\\equiv ${c}$, quel reste trouves-tu pour elle, dans la division par $${p}$ ?`, v, [[1, `C’est la valeur de Fermat. Calcule-la avec $x^{${k}}\\equiv ${c}$.`, E.connue], [c, `C’est la valeur de $x^{${k}}$. Élève-la aussi à la bonne puissance.`, E.connue], [v - p, `C’est congru, mais un reste est entre $0$ et $${p - 1}$.`, E.signe], [mod(c * e, p), "Tu as multiplié par l’exposant. Il faut élever à la puissance.", E.fact], [c ** e, `Le calcul est bon. Il reste à diviser ce nombre par $${p}$.`, E.reduit]], `Élève $${c}$ à la même puissance, puis réduis modulo $${p}$.`),
        ],
        correction: [
          { tex: `${p}\\mid x\\ \\Rightarrow\\ 0\\equiv ${c}\\ [${p}]`, r: `C’est faux. Donc $${p}$ ne divise pas $x$.` },
          { tex: `x^{${p - 1}}\\equiv 1\\ [${p}]`, r: `$${p}$ est premier et ne divise pas $x$ : théorème de Fermat.` },
          { tex: `x^{${p - 1}}=(x^{${k}})^{${e}}\\equiv ${suite(`${c}^{${e}}`, c ** e, v)}\\ [${p}]`, r: `$${k}\\times ${e}=${p - 1}$.` },
          { tex: `1\\equiv ${v}\\ [${p}]`, r: `C’est faux : $${p}$ ne divise pas $${v - 1}$. L’équation n’a donc aucune solution.` },
        ],
      };
    },
  },

  /* 7 — un carré modulo p */
  {
    id: "carre", titre: "Résoudre une équation avec un carré", niveau: 2, filieres: SM, capacites: C(8),
    erreurs: [E.et, E.perdue, E.signe, E.carre],
    gen(h) {
      const { p, c } = tirer(() => { const p = h.pick([11, 13, 17, 19, 23, 29, 31]); return { p, c: h.int(2, (p - 1) / 2) }; }, ({ c }) => c <= 9);
      const { q, e, d } = tirer(() => { const q = h.pick([11, 13, 17, 19, 23]), e = h.int(3, (q - 1) / 2); return { q, e, d: (e * e) % q }; }, ({ q, e, d }) => q !== p && e * e > q && e !== c && d !== e && !Number.isInteger(Math.sqrt(d)));
      sur(cherche(p, (y) => (y * y - c * c) % p === 0).join(), `${c},${p - c}`); sur(cherche(q, (y) => (y * y) % q === d)[0], e);
      return {
        enonce: `<p>On cherche les entiers $y$ tels que $y^2\\equiv ${c * c}\\ [${p}]$. Le nombre $${p}$ est premier, et il divise $(y-${c})(y+${c})$.</p>`,
        questions: [
          qcm(h, "Quelle est la ligne suivante ?", `$${p}$ divise l’un des deux facteurs`, [[`$${p}$ divise les deux facteurs`, `Il diviserait aussi leur différence, $${2 * c}$. Or $${p}$ ne divise pas $${2 * c}$.`, E.et], [`$${p}$ divise $y-${c}$`, `Tu perds des solutions : $${p}$ peut aussi diviser $y+${c}$.`, E.perdue]], "Que fait un nombre premier qui divise un produit ?"),
          entier(`$y=${c}$ est une solution. Quelle est l’autre solution comprise entre $0$ et $${p - 1}$ ?`, p - c, [[c, "C’est la solution déjà donnée.", E.perdue], [-c, `$-${c}$ convient, mais on demande un nombre entre $0$ et $${p - 1}$.`, E.signe], [c * c, "C’est le carré. On cherche $y$.", E.carre]], `Quel est le second facteur ? Pour quel $y$ est-il un multiple de $${p}$ ?`),
          entier(`Une autre équation : quelle est la plus petite solution positive de $\{y^2\\equiv ${d}\\ [${q}]}$ ?`, e, [[q - e, "C’est une solution, mais il y en a une plus petite.", E.perdue], [d, `Le carré de $${d}$ est $${d * d}$, congru à $${(d * d) % q}$.`, E.carre]], `Calcule les restes de $1^2$, $2^2$, $3^2$… dans la division par $${q}$.`),
        ],
        correction: [
          { tex: `y\\equiv ${c}\\ [${p}]\\ \\text{ ou }\\ y\\equiv -${c}\\ [${p}]`, r: `$${p}$ est premier et divise un produit : il divise l’un des deux facteurs.` },
          { tex: `-${c}\\equiv ${p - c}\\ [${p}]`, r: `Vérification : $${p - c}+${c}=${p}$.` },
          { tex: `${e}^2=${e * e}=${q}\\times ${Math.floor((e * e) / q)}+${d}`, r: `Les restes de $1^2$, $2^2$, $3^2$… sont ${Array.from({ length: e }, (_, i) => `$${((i + 1) * (i + 1)) % q}$`).join(", ")} : le premier qui convient est $${e}^2$. L’autre solution entre $0$ et $${q - 1}$ est $${q - e}$.` },
        ],
      };
    },
  },

  /* 8 — la forme du bac */
  {
    id: "type-bac", titre: "Deux équations, deux modules : la forme du bac", niveau: 3, filieres: SM, capacites: C(7, 8),
    erreurs: [E.plus, E.fact, E.inverse, E.signe, E.oppose, E.une, E.petite],
    gen(h) {
      const { p, q, a, b, c } = tirer(() => { const p = h.pick([11, 13, 17, 19, 23]), q = h.pick([5, 7, 11, 13]), a = h.int(2, p - 2); return { p, q, a, b: inverse(a, p), c: h.int(2, q - 1) }; }, ({ p, q, a, b, c }) => p > q && b !== a && b % q !== c && a * b < 6 * p);
      const bon = cherche(p * q, (x) => puis(x, p - 2, p) === a && puis(x, q, q) === c), x = sur(bon[0], cherche(p * q, (t) => t % p === b && t % q === c)[0]); sur(bon.length, 1);
      return {
        enonce: `<p>On considère dans $\\mathbb{Z}$ le système $(S):\\ \\begin{cases}x^{${p - 2}}\\equiv ${a}\\ [${p}]\\\\ x^{${q}}\\equiv ${c}\\ [${q}]\\end{cases}$. On a montré que $${p}$ ne divise pas $x$.</p>`,
        questions: [
          qcm(h, `Quelle ligne relie la première équation au théorème de Fermat ?`, `$x^{${p - 1}}=x\\times x^{${p - 2}}\\equiv ${a}x\\ [${p}]$`, [[`$x^{${p - 1}}=x+x^{${p - 2}}\\equiv x+${a}\\ [${p}]$`, "Augmenter l’exposant de $1$, c’est multiplier par $x$.", E.plus], [`$x^{${p - 1}}=${p - 1}\\times x\\equiv -x\\ [${p}]$`, "L’exposant n’est pas un facteur.", E.fact]], `Combien de facteurs $x$ dans $x^{${p - 1}}$ ?`),
          entier(`Quel est le reste de $x$ dans la division par $${p}$ ?`, b, [[a, `$${a}x\\equiv 1$ : on cherche l’inverse de $${a}$, pas $${a}$.`, E.inverse], [p - b, `$${a}\\times ${p - b}\\equiv -1\\ [${p}]$ : le signe est à revoir.`, E.oppose], [b - p, "Un reste n’est jamais négatif.", E.signe]], `Fermat donne la valeur de $x^{${p - 1}}$. Compare avec la ligne qui relie la première équation à Fermat.`),
          entier("Quelle est la plus petite solution positive de $(S)$ ?", x, [[b, `Ce nombre vérifie la première équation, pas la seconde : calcule son reste dans la division par $${q}$.`, E.une], [c, `Ce nombre vérifie la seconde équation, pas la première.`, E.une], [x + p * q, "C’est une solution, mais il y en a une plus petite.", E.petite], [x - p * q, "Cette solution est négative.", E.signe]], `$${q}$ est premier : que vaut $x^{${q}}$ modulo $${q}$ ? Puis réunis les deux congruences.`),
        ],
        correction: [
          { tex: `1\\equiv x^{${p - 1}}=x\\times x^{${p - 2}}\\equiv ${a}x\\ [${p}]`, r: `$${p}$ est premier et ne divise pas $x$ : théorème de Fermat.` },
          { tex: `${a}\\times ${b}=${a * b}\\equiv 1\\ [${p}]`, r: `$${b}$ est l’inverse de $${a}$, donc $x\\equiv ${b}\\ [${p}]$.` },
          { tex: `x\\equiv x^{${q}}\\equiv ${c}\\ [${q}]`, r: `$${q}$ est premier : $x^{${q}}\\equiv x\\ [${q}]$ pour tout entier $x$.` },
          { tex: `{${p}k+${b}\\equiv ${c}\\ [${q}]},\\quad ${p % q === 1 ? "" : `{${p % q}k\\equiv ${mod(c - b, q)}\\ [${q}]},\\quad `}{k\\equiv ${(x - b) / p}\\ [${q}]}`, r: `On écrit $x={${p}k+${b}}$, et on cherche $k$ modulo $${q}$.` },
          { tex: `${x}=${p}\\times ${(x - b) / p}+${b}=${q}\\times ${(x - c) / q}+${c}`, r: "Cette solution a les deux bons restes." },
          { tex: `S=\\{${x}+${p * q}k\\ /\\ k\\in\\mathbb{Z}\\}`, r: `$${p}$ et $${q}$ divisent $x-${x}$, et $${p}\\wedge ${q}=1$ : donc $${p * q}$ divise $x-${x}$.` },
          { tex: `${b}\\times ${b}^{${p - 2}}=${b}^{${p - 1}}\\equiv 1\\ [${p}]`, r: `Réciproquement, soit $x$ dans $S$. L’inverse de $${b}$ est $${a}$, donc $x^{${p - 2}}\\equiv ${a}\\ [${p}]$. Et $x^{${q}}\\equiv x\\equiv ${c}\\ [${q}]$.` },
        ],
      };
    },
  },

  /* 9 — p en lettre */
  {
    id: "en-lettres", titre: "Raisonner avec p en lettre", niveau: 3, filieres: SM, capacites: C(8),
    erreurs: [E.contradiction, E.puissance, E.fact, E.raison, E.plus],
    gen(h) {
      const k = h.int(2, 5), c = h.pick([6, 7, 10, 11, 14, 15]), deux = h.r() < 0.5;
      const { p, u, s } = tirer(() => { const p = h.pick([11, 13, 17, 19]), u = h.int(3, p - 2); return { p, u, s: pgcd(u, p - 1) === 1 ? inverse(u, p - 1) : 0 }; }, ({ p, u, s }) => s > 1 && s < 8 && !(p === 11 && u === 7)), M = sur(u * s, cherche(400, (x) => x > 0 && x % u === 0 && x % (p - 1) === 1)[0]), t = (M - 1) / (p - 1);
      return {
        enonce: `<p>$p$ est un nombre premier plus grand que $${c}$. $x$ et $y$ sont des entiers tels que $x^{${k}}+py=${c}$. La dernière question est indépendante.</p>`,
        questions: [
          qcm(h, "Pourquoi $p$ ne divise-t-il pas $x$ ?", `Sinon, $p$ diviserait $${c}$`, [["Sinon, $p$ diviserait $y$", "Rien n’empêche $p$ de diviser $y$ : ce n’est pas une impossibilité.", E.contradiction], [`Sinon, $p$ diviserait $${k}$`, `$${k}$ est l’exposant. Regarde les deux termes de la somme.`, E.contradiction]], `Si $p$ divise $x$, que divise-t-il dans $x^{${k}}+py$ ?`),
          qcm(h, `On suppose que $p-1={${k}m}$, avec $m$ entier. À partir de $x^{${k}}$, à quoi $x^{p-1}$ est-il congru modulo $p$ ?`, `$${c}^{m}$`, [[`$${c}m$`, "$m$ est un exposant : on élève à la puissance, on ne multiplie pas.", E.fact], [`$${c}+m$`, "$m$ est un exposant : on élève à la puissance, on n’ajoute pas.", E.plus]], `$x^{${k}}\\equiv ${c}\\ [p]$. Et $x^{${k}m}$, c’est $x^{${k}}$ à quelle puissance ?`),
          deux ? qcm(h, "$q$ est un autre nombre premier. $p$ et $q$ divisent un entier $N$. Quelle raison permet de dire que $pq$ divise $N$ ?", "$p\\wedge q=1$", [["$p\\wedge N=1$", "$p$ divise $N$ : c’est impossible.", E.raison], ["$pq\\le N$", "La taille ne dit rien des facteurs communs. Avec $4$ et $6$, qui divisent $36$ : $24\\le 36$, mais $24$ ne divise pas $36$.", E.raison]], "Quelle est la condition du résultat sur deux diviseurs ?")
            : qcm(h, "$q$ est un autre nombre premier, et $r$ un entier que $p$ ne divise pas. On sait que $r^{p-1}\\equiv 1\\ [p]$. Que fais-tu pour obtenir $r^{(p-1)(q-1)}\\equiv 1\\ [p]$ ?", "J’élève à la puissance $q-1$", [["J’élève à la puissance $q$", "Tu obtiens $r^{q(p-1)}$ : ce n’est pas l’exposant demandé.", E.puissance], ["Je multiplie par $r^{q-1}$", "Les exposants s’ajoutent : tu obtiens $r^{(p-1)+(q-1)}$.", E.plus]], "Que vaut l’exposant de $(r^2)^3$ ?"),
          entier(`On sait que $\{z^{${u}}\\equiv 1\\ [${p}]}$ et $\{z^{${p - 1}}\\equiv 1\\ [${p}]}$. On cherche un exposant $n$, avec $n>1$. $n$ est un multiple de $${u}$, et $n-1$ est un multiple de $${p - 1}$. Quel est le plus petit $n$ ?`, M, [[u * (p - 1), `C’est un multiple de $${p - 1}$ : il ne dépasse pas de $1$ un multiple de $${p - 1}$.`, E.plus], [u + p - 1, `Ce n’est pas un multiple de $${u}$.`, E.plus], [s, `C’est le nombre de fois qu’on prend $${u}$. On demande $n$.`, E.puissance], [p, `$${p}=${p - 1}+1$, mais ce n’est pas un multiple de $${u}$.`, E.plus]], `Écris les multiples de $${u}$, et regarde leur reste dans la division par $${p - 1}$.`),
        ],
        correction: [
          { tex: `p\\mid x\\ \\Rightarrow\\ p\\mid x^{${k}}+py=${c}`, r: `C’est faux : $p$ est plus grand que $${c}$, il ne le divise pas.` },
          { tex: `x^{p-1}=(x^{${k}})^{m}\\equiv ${c}^{m}\\ [p]`, r: "$py\\equiv 0\\ [p]$. Or Fermat donne $x^{p-1}\\equiv 1$ : les deux valeurs doivent être congrues." },
          deux ? { tex: "N=pj,\\quad q\\mid pj,\\quad q\\wedge p=1\\ \\Rightarrow\\ q\\mid j", r: "D’après Gauss. Donc $pq$ divise $N$. Deux nombres premiers différents sont premiers entre eux." } : { tex: "r^{(p-1)(q-1)}=(r^{p-1})^{q-1}\\equiv 1^{q-1}\\equiv 1\\ [p]", r: "Une puissance d’une puissance : les exposants se multiplient." },
          { tex: `${M}=${u}\\times ${s}=${p - 1}\\times ${t}+1`, r: "C’est le premier multiple qui convient." },
          { tex: `1\\equiv (z^{${u}})^{${s}}=z^{${M}}=(z^{${p - 1}})^{${t}}\\times z\\equiv z\\ [${p}]`, r: `Donc $z\\equiv 1\\ [${p}]$.` },
        ],
      };
    },
  },
].map((e) => ({ ...e, gen: (h) => lierTout(e.gen(h)) }));
