// @ts-nocheck
/**
 * Les exercices de la leçon « Diviser, Bézout, Gauss » (arithmétique 1, Sciences mathématiques). Format : voir modele.js.
 * Chaque réponse est calculée, puis vérifiée d'une autre façon (`sur`) : un tirage où les deux ne s'accordent pas s'arrête, et le
 * vérificateur (scripts/pilotes-exercices.mjs) en rejoue des centaines.
 *
 * Huit gabarits, dans l'ordre de la leçon : le reste ; une autre base ; les chiffres ; Euclide ; l'inverse ; Gauss ; l'équation ;
 * la forme du bac (2024, rattrapage, avec un autre nombre premier que 23).
 * Les questions d'un exercice sont à l'écran ensemble : aucune ne porte la valeur demandée par une autre.
 * Capacités : cadre 2025, maths-sm 2.1.3 à 2.1.9.
 */
import { mod, pgcd, bezout, inverse, enBase, deBase, divisions } from "../arithmetique-bezout-outils.js";

const C = (...L) => L.map((n) => `maths-sm 2.1.${n}`), SM = ["SM"];
const E = {
  negatif: "reste négatif", oppose: "reste du nombre opposé", quotient: "quotient pris pour le reste", terme: "un terme du calcul oublié", exposant: "exposant pris pour un facteur ou parité oubliée",
  envers: "restes lus dans le mauvais ordre", lettre: "chiffres lus comme en base 10", dix: "retenue faite à 10, comme en base 10", retenue: "retenue oubliée", dernier: "dernier chiffre pris pour le reste", alterne: "somme alternée au lieu de la somme", base10: "critère d’une autre base",
  avant: "arrêt trop tôt dans Euclide", zero: "reste nul pris pour le PGCD", commun: "un diviseur commun pris pour le plus grand", signe: "signe perdu en remontant", portee: "portée de Bézout mal lue", premier: "premier et premiers entre eux confondus",
  autre: "coefficient de l’autre nombre pris pour inverse", seul: "inverse donné à la place de la solution", divise: "congruence divisée comme une égalité", inversible: "inverse cherché sans vérifier le PGCD",
  hypothese: "Gauss sans son hypothèse", paire: "mauvaise paire de nombres premiers entre eux", contre: "contre-exemple qui n’en est pas un", taille: "taille prise pour une raison",
  existe: "existence mal jugée", unique: "une seule solution annoncée", echange: "coefficients échangés", sens: "signe de l’équation oublié", simplifie: "PGCD oublié dans le pas", naturel: "solution négative gardée dans ℕ", q: "q donné à la place de x", plus: "reste oublié dans x",
  reduit: "résultat non réduit", petite: "pas la plus petite solution", une: "une seule des deux congruences respectée", autreC: "coefficient de l’autre nombre donné",
};
const tirer = (f, bon = () => true) => { for (let i = 0; i < 4000; i++) { const r = f(); if (r && bon(r)) return r; } throw new Error("arithmetique-bezout : aucun tirage valide"); };
/** une valeur trouvée de deux façons */
const sur = (a, b) => { if (a !== b) throw new Error(`arithmetique-bezout : ${a} et ${b}`); return a; };
const qcm = (h, q, bonne, fautes, indice) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]), indice });
/** les pièges distincts de la réponse et entre eux */
const pieges = (rep, L) => L.reduce((a, [v, fb, erreur]) => (Number.isFinite(v) && v !== rep && a.every((p) => p.v !== v) ? [...a, { v, fb, erreur }] : a), []);
const entier = (q, reponse, L, indice) => ({ type: "nombre", q, reponse, tol: { abs: 0.01 }, indice, pieges: pieges(reponse, L) });
const pr = (x) => (x < 0 ? `(${x})` : String(x)); // un négatif après un signe : entre parenthèses
const sg = (x) => (x < 0 ? `-${-x}` : `+${x}`);
const cf = (k, x) => (k === 1 ? x : k === -1 ? `-${x}` : `${k}${x}`), scf = (k, x) => (k < 0 ? `-${cf(-k, x)}` : `+${cf(k, x)}`); // 3x, x, -x ; +3x, -x
const B = (n, b) => `\\overline{${enBase(n, b)}}_{(${b})}`;
const num = (n, b) => Number(enBase(n, b)); // l'écriture, lue comme un nombre tapé
const chiffres = (n, b) => enBase(n, b).split("").map(Number);
const palindrome = (n, b) => { const s = enBase(n, b); return s === s.split("").reverse().join(""); };
const restes = (n, b) => { const L = []; while (n > 0) { L.push([n, Math.floor(n / b), n % b]); n = Math.floor(n / b); } return L; };
/** la remontée d'Euclide, une ligne par substitution ; la dernière donne [u, v] avec au + bv = a ∧ b */
const combi = (s, x, t, y) => `${s === 1 ? x : s === -1 ? `-${x}` : `${s}\\times ${x}`}${t < 0 ? "-" : "+"}${Math.abs(t) === 1 ? "" : `${Math.abs(t)}\\times `}${y}`;
const remontee = (a, b) => {
  const D = divisions(a, b).filter((d) => d[3] > 0), g = D[D.length - 1][3]; let [x, y, q] = D[D.length - 1], s = 1, t = -q;
  const L = [{ tex: `${g}=${combi(1, x, t, y)}`, r: "On isole le dernier reste non nul." }];
  for (let i = D.length - 2; i >= 0; i--) {
    const [X, Y, Q, R] = D[i], par = `(${X}-${Q === 1 ? "" : `${Q}\\times `}${Y})`; [s, t] = [t, s - t * Q];
    L.push({ tex: `${g}=${combi(t + s * Q, Y, s, par)}=${combi(s, X, t, Y)}`, r: `On remplace $${R}$ par $${X}-${Q === 1 ? "" : `${Q}\\times `}${Y}$.` });
  }
  sur(a * s + b * t, g); return { L, u: s, v: t };
};
/** les termes d'une suite de congruences, sans répéter deux fois le même */
const suite = (...T) => T.map(String).filter((x, i, A) => i === 0 || x !== A[i - 1]).join("\\equiv ");
const somme = (L) => L.reduce((a, x) => a + x, 0);

export const EXERCICES = [
  /* 1 — le reste */
  {
    id: "reste", titre: "Trouver un reste", niveau: 1, filieres: SM, capacites: C(7, 8),
    erreurs: [E.negatif, E.oppose, E.quotient, E.terme, E.reduit, E.exposant],
    gen(h) {
      const n = h.int(5, 13), a = tirer(() => -h.int(20, 200), (x) => mod(x, n) !== 0 && mod(x, n) !== mod(-x, n)), r = mod(a, n), q = (a - r) / n;
      sur(q * n + r, a);
      const [s, k] = tirer(() => [h.int(2, n - 2), h.int(2, 5)], ([x, y]) => new Set([mod(x * x + y * x, n), mod(x * x, n), mod(y * x, n), mod(x * x + y, n)]).size === 4), R = sur(mod(s * s + k * s, n), mod((s + 3 * n) ** 2 + k * (s + 3 * n), n));
      const e = h.int(15, 60), P = e % 2 ? n - 1 : 1, c = h.int(3, 9) * n - 1;
      let v = 1; for (let i = 0; i < e; i++) v = (v * c) % n; sur(v, P);
      return {
        enonce: `<p>Les trois questions sont indépendantes. Un reste est toujours compris entre $0$ et le diviseur moins $1$.</p>`,
        questions: [
          entier(`Quel est le reste de $${a}$ dans la division par $${n}$ ?`, r, [[r - n, `$${a}=${n}\\times ${pr(q + 1)}-${n - r}$ est une égalité juste, mais un reste n’est jamais négatif.`, E.negatif], [mod(-a, n), `C’est le reste de $${-a}$. Pour $${a}$, pars du multiple de $${n}$ juste avant.`, E.oppose], [q, "C’est le quotient. On demande le reste.", E.quotient], [q + 1, "Ce nombre ressemble à un quotient. On demande le reste.", E.quotient]], `Quel multiple de $${n}$ vient juste avant $${a}$ ?`),
          entier(`On sait que $a\\equiv ${s}\\ [${n}]$. Quel est le reste de $a^2+${k}a$ dans la division par $${n}$ ?`, R, [[mod(s * s, n), `C’est le reste de $a^2$ seul. Il manque $${k}a$.`, E.terme], [mod(k * s, n), `C’est le reste de $${k}a$ seul. Il manque $a^2$.`, E.terme], [mod(s * s + k, n), `Dans $${k}a$ aussi, $a$ se remplace par $${s}$.`, E.terme], [s * s + k * s, `Le calcul est bon. Il reste à diviser ce nombre par $${n}$.`, E.reduit]], `Remplace $a$ par $${s}$ partout, puis réduis.`),
          entier(`Quel est le reste de $${c}^{${e}}$ dans la division par $${n}$ ?`, P, [[n - P, e % 2 ? `$${c}\\equiv -1\\ [${n}]$, et l’exposant $${e}$ est impair.` : `$${c}\\equiv -1\\ [${n}]$, et l’exposant $${e}$ est pair.`, E.exposant], [-1, e % 2 ? "$-1$ est congru à la réponse, mais un reste n’est jamais négatif." : `$(-1)^{${e}}=1$, car $${e}$ est pair.`, e % 2 ? E.negatif : E.exposant], [mod(-e, n), "L’exposant n’est pas un facteur : on multiplie le nombre par lui-même.", E.exposant]], `Compare $${c}$ au multiple de $${n}$ le plus proche.`),
        ],
        correction: [
          { tex: `${a}=${n}\\times ${pr(q)}+${r}`, r: `$${n * q}$ est le multiple de $${n}$ juste avant $${a}$.` },
          { tex: `a^2+${k}a\\equiv ${suite(`${s * s}+${k * s}`, s * s + k * s, R)}\\ [${n}]`, r: `On remplace $a$ par $${s}$ dans chaque terme.` },
          { tex: `${c}=${n}\\times ${(c + 1) / n}-1\\equiv -1\\ [${n}]`, r: "Une congruence avec $-1$ rend la puissance facile." },
          { tex: `${c}^{${e}}\\equiv (-1)^{${e}}\\equiv ${e % 2 ? `-1\\equiv ${n - 1}` : "1"}\\ [${n}]`, r: `$${e}$ est ${e % 2 ? "impair" : "pair"}.` },
        ],
      };
    },
  },

  /* 2 — une autre base */
  {
    id: "base", titre: "Écrire et calculer dans une autre base", niveau: 1, filieres: SM, capacites: C(4, 5),
    erreurs: [E.envers, E.lettre, E.dix, E.retenue],
    gen(h) {
      const b = h.int(3, 8), N = tirer(() => h.int(b * b + 1, Math.min(b ** 3 - 1, 260)), (x) => !palindrome(x, b) && x % b !== 0), env = Number(enBase(N, b).split("").reverse().join(""));
      const M = tirer(() => h.int(b * b + 1, b ** 3 - 1), (x) => x !== N && !palindrome(x, b) && x % b !== 0), dM = chiffres(M, b), envM = deBase(enBase(M, b).split("").reverse().join(""), b);
      sur(dM[0] * b * b + dM[1] * b + dM[2], M);
      const plus = h.r() < 0.5;
      // addition ou produit par un chiffre : au moins une retenue
      const [X, Y] = plus ? tirer(() => [h.int(b * b + 1, 2 * b * b), h.int(b + 1, b * b - 1)], ([x, y]) => (x % b) + (y % b) >= b && ![N, M].includes(x) && x % b && y % b)
        : tirer(() => [h.int(b + 1, b * b - 1), h.int(2, b - 1)], ([x, y]) => (x % b) * y >= b && x % b && ![N, M].includes(x));
      const T = plus ? X + Y : X * Y, op = plus ? "+" : "\\times", y = plus ? B(Y, b) : String(Y), dec = plus ? num(X, b) + num(Y, b) : num(X, b) * Y;
      const sansRet = plus ? num(T - b, b) : num(T - b * Math.floor(((X % b) * Y) / b), b); // la première retenue oubliée
      sur(deBase(enBase(T, b), b), T);
      // comparer : trois écritures dans trois bases ; la plus longue à l'œil n'est pas le plus grand nombre
      const [b2, b3] = tirer(() => [h.int(3, 9), h.int(3, 9)], ([u, v]) => u !== v && u !== b && v !== b);
      const perd = h.r() < 2 / 3, bmax = Math.max(b, b2, b3); // la plus grande base ne gagne pas toujours
      const L = tirer(() => [[h.int(20, 90), b], [h.int(20, 90), b2], [h.int(20, 90), b3]], (t) => {
        const v = t.map(([x]) => x), e = t.map(([x, c]) => num(x, c)); const iv = v.indexOf(Math.max(...v)), ie = e.indexOf(Math.max(...e));
        return new Set(v).size === 3 && new Set(e).size === 3 && iv !== ie && (t[iv][1] === bmax) === !perd && !v.includes(N) && !v.includes(M) && !e.some((x) => x === num(N, b));
      }), G = L.reduce((m, t) => (t[0] > m[0] ? t : m)), ecr = Math.max(...L.map(([x, c]) => num(x, c)));
      // le calcul posé, un rang après l'autre
      const pose = []; { const dx = chiffres(X, b).reverse(), dy = chiffres(Y, b).reverse(); let c = 0, ecrit = "";
        dx.forEach((x, i) => { const z = plus ? (dy[i] ?? 0) : Y, t = (plus ? x + z : x * z) + c, q = Math.floor(t / b), der = i === dx.length - 1;
          const calc = `${x}${op}${plus ? "" : " "}${z}${c ? `+${c}` : ""}`; ecrit = String(t % b) + ecrit;
          pose.push({ tex: `${calc}=${t}${q ? `=${q}\\times ${b}+${t % b}` : ""}`, r: `Je pose $${t % b}$${q ? (der ? `, puis j’écris $${q}$ devant` : `, je retiens $${q}$`) : ""}.` }); if (der && q) ecrit = String(q) + ecrit; c = q; });
        sur(ecrit, enBase(T, b)); }
      return {
        enonce: `<p>$\\overline{\\cdots}_{(${b})}$ désigne une écriture en base $${b}$. Pour donner une écriture, tape seulement ses chiffres. Les questions sont indépendantes.</p>`,
        questions: [
          entier(`Écris $${N}$ en base $${b}$.`, num(N, b), [[env, "Tu as lu les restes du premier au dernier. Le premier reste est le chiffre des unités.", E.envers], [N, `Ce sont les chiffres de la base 10. Divise par $${b}$, encore et encore.`, E.lettre]], `Divise par $${b}$ jusqu’au quotient $0$, puis lis les restes du dernier au premier.`),
          entier(`Quel nombre s’écrit $${B(M, b)}$ ?`, M, [[num(M, b), `Tu as lu l’écriture comme en base 10. Ici, les rangs valent $1$, $${b}$ et $${b * b}$.`, E.lettre], [envM, "Tu as compté les rangs dans l’autre sens. Les unités sont à droite.", E.envers], [somme(dM), "Tu as ajouté les chiffres. Chacun se multiplie par la valeur de son rang.", E.lettre]], `Le chiffre du milieu compte des $${b}$. Et celui de gauche ?`),
          entier(`Calcule $${B(X, b)}${op} ${y}$. Donne le résultat en base $${b}$.`, num(T, b), [[dec, `Tu as calculé comme en base 10. En base $${b}$, on retient dès qu’on atteint $${b}$.`, E.dix], [sansRet, "Il manque la première retenue.", E.retenue], [T, `C’est la bonne valeur, mais en base 10. Écris-la en base $${b}$.`, E.lettre]], `Commence à droite. Dès que tu atteins $${b}$, tu retiens.`),
          qcm(h, "Lequel de ces nombres est le plus grand ?", `$${B(...G)}$`, L.filter((t) => t !== G).map((t) => [`$${B(...t)}$`, num(...t) === ecr ? "Son écriture paraît la plus grande, mais la base compte aussi. Calcule sa valeur." : "Calcule la valeur de chaque nombre en base 10, puis compare.", E.lettre]), "Les bases sont différentes : reviens à la base 10."),
        ],
        correction: [
          ...restes(N, b).map(([x, q, r], i) => ({ tex: `${x}=${b}\\times ${q}+${r}`, r: i ? "On divise le quotient." : "Le premier reste est le chiffre des unités." })),
          { tex: `${N}=${B(N, b)}`, r: "Les restes, du dernier au premier." },
          { tex: `${B(M, b)}=${dM[0]}\\times ${b * b}+${dM[1]}\\times ${b}+${dM[2]}=${M}`, r: "Chaque chiffre, multiplié par la valeur de son rang." },
          ...pose,
          { tex: `${B(X, b)}${op} ${y}=${B(T, b)}`, r: `Vérification en base 10 : $${X}${op} ${Y}=${T}$.` },
          { tex: L.map((t) => `${B(...t)}=${t[0]}`).join("\\quad "), r: `Le plus grand est donc $${B(...G)}$.` },
        ],
      };
    },
  },

  /* 3 — les chiffres donnent un reste */
  {
    id: "chiffres", titre: "Un reste avec les chiffres", niveau: 2, filieres: SM, capacites: C(6),
    erreurs: [E.dernier, E.alterne, E.reduit, E.base10, E.lettre],
    gen(h) {
      const alt = (d) => d.reduceRight((a, x, i) => a + ((d.length - 1 - i) % 2 ? -x : x), 0);
      const b = h.int(5, 9), n = b - 1;
      const N = tirer(() => h.int(b ** 3 + 1, b ** 4 - 1), (x) => { const d = chiffres(x, b), s = mod(somme(d), n); return new Set([s, mod(alt(d), n), d[3], mod(num(x, b), n)]).size === 4 && somme(d) >= n && s > 0; }), d = chiffres(N, b), S = somme(d), R = sur(mod(S, n), mod(N, n));
      const K = tirer(() => h.int(10000, 99999), (x) => { const e = chiffres(x, 10), s = mod(somme(e), 9); return new Set([s, mod(alt(e), 9), e[4]]).size === 3 && s > 0 && somme(e) > 9; }), e = chiffres(K, 10), Q = sur(mod(somme(e), 9), mod(K, 9));
      // la somme alternée : modulo b + 1
      const J = tirer(() => h.int(b ** 3 + 1, b ** 4 - 1), (x) => { const f = chiffres(x, b), s = mod(alt(f), b + 1); return x !== N && new Set([s, mod(somme(f), b + 1), f[3], b + 1 - s]).size === 4 && alt(f) > 0 && s === alt(f) && s > 0; }), f = chiffres(J, b), A = sur(mod(alt(f), b + 1), mod(J, b + 1));
      return {
        enonce: `<p>$\\overline{\\cdots}_{(${b})}$ désigne une écriture en base $${b}$. Réponds sans calculer la valeur des nombres.</p>`,
        questions: [
          entier(`Quel est le reste de $${B(N, b)}$ dans la division par $${n}$ ?`, R, [[d[3], `Le dernier chiffre donne le reste par $${b}$, pas par $${n}$.`, E.dernier], [mod(alt(d), n), `Tu as alterné les signes. Ce serait bon si $${b}\\equiv -1$.`, E.alterne], [mod(num(N, b), n), "Tu as lu l’écriture comme un nombre en base 10.", E.lettre], [S, `C’est la somme des chiffres. Réduis-la encore modulo $${n}$.`, E.reduit]], `Que vaut $${b}$ modulo $${n}$ ? Et ses puissances ?`),
          entier(`Quel est le reste de $${K}$ dans la division par $9$ ?`, Q, [[e[4], "Le dernier chiffre donne le reste par $10$, pas par $9$.", E.dernier], [mod(alt(e), 9), "Tu as alterné les signes. Ce serait bon modulo $11$, car $10\\equiv -1\\ [11]$.", E.alterne], [somme(e), "C’est la somme des chiffres. Réduis-la encore modulo $9$.", E.reduit]], "Que vaut $10$ modulo $9$ ?"),
          entier(`Quel est le reste de $${B(J, b)}$ dans la division par $${b + 1}$ ?`, A, [[mod(somme(f), b + 1), `Tu as ajouté tous les chiffres. Ce serait bon modulo $${n}$. Ici, que vaut $${b}$ modulo $${b + 1}$ ?`, E.base10], [f[3], `Le dernier chiffre donne le reste par $${b}$, pas par $${b + 1}$.`, E.dernier], [b + 1 - A, "On alterne les signes en partant des unités, à droite.", E.alterne], [-A, "On alterne les signes en partant des unités, à droite.", E.alterne]], `$${b}$ vaut un de moins que $${b + 1}$ : à quoi est-il congru ?`),
        ],
        correction: [
          { tex: `${b}\\equiv 1\\ [${n}]`, r: `Donc chaque puissance de $${b}$ est congrue à $1$.` },
          { tex: `${B(N, b)}\\equiv ${d.join("+")}\\equiv ${S}\\equiv ${R}\\ [${n}]`, r: "La somme des chiffres suffit." },
          { tex: `${K}\\equiv ${e.join("+")}\\equiv ${somme(e)}\\equiv ${Q}\\ [9]`, r: "Même idée : $10\\equiv 1\\ [9]$." },
          { tex: `${b}\\equiv -1\\ [${b + 1}],\\quad ${B(J, b)}\\equiv ${f[3]}-${f[2]}+${f[1]}-${f[0]}\\equiv ${A}\\ [${b + 1}]`, r: "Les puissances valent $1$, $-1$, $1$, $-1$ : on alterne, en partant des unités." },
        ],
      };
    },
  },

  /* 4 — Euclide et Bézout */
  {
    id: "euclide", titre: "Euclide, puis Bézout", niveau: 1, filieres: SM, capacites: C(3),
    erreurs: [E.avant, E.zero, E.commun, E.signe, E.autreC, E.portee, E.premier],
    gen(h) {
      const [a, b] = tirer(() => [h.int(60, 400), h.int(20, 180)], ([x, y]) => { if (y >= x) return false; const n = divisions(x, y).length, [g, u, v] = bezout(x, y); return n >= 3 && n <= 5 && g >= 2 && g <= 15 && Math.abs(u) <= 12 && Math.abs(v) <= 12 && Math.abs(u) > 1; });
      const D = divisions(a, b), [g, u, v] = bezout(a, b); sur(a * u + b * v, g); sur(D[D.length - 2][3], g);
      const petit = [2, 3, 5, 7].find((p) => g % p === 0 && g !== p), c = h.pick([4, 6, 8, 9, 10]);
      return {
        enonce: `<p>On étudie $a=${a}$ et $b=${b}$.</p>`,
        questions: [
          entier(`Calcule $${a}\\wedge ${b}$ avec l’algorithme d’Euclide.`, g, [[0, "$0$ termine l’algorithme. Le PGCD est le reste juste avant.", E.zero], [D[0][3], "C’est le premier reste. Continue jusqu’au reste $0$.", E.avant], [D[D.length - 3]?.[3], "Ce reste n’est pas le dernier reste non nul. Continue.", E.avant], [petit ?? NaN, "Ce nombre divise bien les deux, mais il y a plus grand.", E.commun], [1, `$${a}$ et $${b}$ ont un diviseur commun plus grand que $1$.`, E.commun]], "Une division par ligne. Tu t’arrêtes au reste $0$."),
          entier(`On écrit $a\\wedge b=${a}u+${b}v$, avec $u=${u}$. Que vaut $v$ ?`, v, [[-v, "La valeur est bonne, pas son signe. Calcule la somme pour vérifier.", E.signe], [u, `C’est $u$. On demande le nombre qui multiplie $${b}$.`, E.autreC], [-u, `On demande le nombre qui multiplie $${b}$.`, E.autreC]], "Remonte les divisions en isolant chaque reste. Puis vérifie en calculant."),
          qcm(h, `Deux entiers $c$ et $d$ vérifient $cx+dy=${c}$, où $x$ et $y$ sont des entiers. Que sait-on de $c\\wedge d$ ?`, `Il divise $${c}$`, [[`Il vaut $${c}$`, `Il divise $${c}$, mais il peut être plus petit : $${c + 1}\\times 1-1\\times 1=${c}$, et $${c + 1}\\wedge 1=1$.`, E.portee], [`Il dépasse $${c}$`, `Un diviseur commun divise la somme $${c}$ : il ne peut pas la dépasser.`, E.portee], ["Il vaut $1$", "Ce serait sûr si la somme valait $1$.", E.premier]], "Un diviseur commun de $c$ et $d$ divise aussi $cx+dy$."),
        ],
        correction: [
          ...D.map(([x, y, q, r], i) => ({ tex: `${x}=${y}\\times ${q}+${r}`, r: i === D.length - 1 ? `Reste nul : $${a}\\wedge ${b}=${g}$, le reste d’avant.` : i ? "On divise l’ancien diviseur par le reste." : "On divise le grand par le petit." })),
          ...remontee(a, b).L,
          { tex: `${a}\\times ${pr(u)}+${b}\\times ${pr(v)}=${a * u}${sg(b * v)}=${g}`, r: `Vérification. Donc $v=${v}$.` },
          { t: `Un diviseur commun de $c$ et $d$ divise $cx+dy$. Donc $c\\wedge d$ divise $${c}$. Il ne lui est pas toujours égal.` },
        ],
      };
    },
  },

  /* 5 — l'inverse */
  {
    id: "inverse", titre: "Inverse, puis congruence", niveau: 2, filieres: SM, capacites: C(3, 7),
    erreurs: [E.autre, E.seul, E.reduit, E.divise, E.inversible, E.premier, E.oppose],
    gen(h) {
      const [n, a, b] = tirer(() => [h.int(11, 40), h.int(3, 20), h.int(2, 9)], ([m, x, y]) => {
        if (x >= m || pgcd(x, m) !== 1 || y >= m || y % x === 0) return false; const u = inverse(x, m), w = bezout(m, x)[1];
        return u !== 1 && u !== m - 1 && u !== x && new Set([u, mod(u * y, m), mod(w, m)]).size === 3 && mod(u * y, m) !== mod(w * y, m) && mod(u * y, m) > 0;
      });
      const u = inverse(a, n), x = sur(mod(u * b, n), [...Array(n).keys()].find((t) => mod(a * t, n) === b)), w = bezout(n, a)[1], v0 = sur(bezout(n, a)[2], remontee(n, a).v), D = divisions(n, a).filter(([, , , r]) => r > 0);
      // un module composé : lequel est inversible ?
      const k = h.pick([12, 15, 18, 20, 21, 24, 28, 30].filter((z) => z !== n)), P = [2, 3, 5, 7].filter((p) => k % p === 0), p0 = h.pick(P);
      const bon = tirer(() => h.int(4, k - 2), (t) => pgcd(t, k) === 1), f2 = tirer(() => h.int(4, k - 1), (t) => pgcd(t, k) > 1 && t !== p0);
      return {
        enonce: "<p>Les deux premières questions vont ensemble. La troisième est indépendante.</p>",
        questions: [
          entier(`Trouve l’entier $u$ compris entre $1$ et $${n - 1}$ tel que $${a}u\\equiv 1\\ [${n}]$.`, u, [[n - u, `Ce nombre donne $-1$, pas $1$. Le signe est à revoir.`, E.oppose], [w, `C’est le coefficient de $${n}$ dans l’égalité de Bézout. On cherche celui de $${a}$.`, E.autre], [mod(w, n), `Ce nombre vient du coefficient de $${n}$. On cherche celui de $${a}$.`, E.autre], [-w, `Ce nombre vient du coefficient de $${n}$. On cherche celui de $${a}$.`, E.autre], [u - n, `$${u - n}$ convient, mais on demande un entier entre $1$ et $${n - 1}$.`, E.reduit]], `Applique Euclide à $${n}$ et $${a}$, puis remonte jusqu’à $1$.`),
          entier(`Résous $${a}x\\equiv ${b}\\ [${n}]$. Donne la solution comprise entre $0$ et $${n - 1}$.`, x, [[u, `C’est l’inverse de $${a}$. Il reste à le multiplier par $${b}$.`, E.seul], [u * b, `Oui, mais réduis ce nombre modulo $${n}$.`, E.reduit], [b / a, `On ne divise pas une congruence par $${a}$. On multiplie par son inverse.`, E.divise], [mod(w * b, n), `Tu as multiplié par le coefficient de $${n}$, pas par l’inverse de $${a}$.`, E.autre]], `Multiplie les deux côtés par l’inverse de $${a}$.`),
          qcm(h, `Lequel de ces nombres a un inverse modulo $${k}$ ?`, `$${bon}$`, [[`$${p0}$`, `$${p0}$ est premier, mais il divise $${k}$ : il n’est pas premier avec $${k}$.`, E.premier], [`$${f2}$`, `$${f2}\\wedge ${k}=${pgcd(f2, k)}$, pas $1$.`, E.inversible]], `Cherche un diviseur commun avec $${k}$.`),
        ],
        correction: [
          ...D.map(([x1, y, q, r]) => ({ tex: `${x1}=${y}\\times ${q}+${r}`, r: "Algorithme d’Euclide." })),
          ...remontee(n, a).L,
          ...(v0 < 0 ? [{ tex: `${v0}\\equiv ${v0}+${n}\\equiv ${u}\\ [${n}]`, r: `Le coefficient de $${a}$ est négatif : on ajoute $${n}$.` }] : []),
          { tex: `${a}\\times ${u}=${a * u}=${n}\\times ${(a * u - 1) / n}+1`, r: `Donc $u=${u}$ est l’inverse de $${a}$ modulo $${n}$.` },
          { tex: `x\\equiv ${suite(`${u}\\times ${b}`, u * b, x)}\\ [${n}]`, r: `On multiplie les deux côtés par $${u}$. Réciproquement, $${a}\\times ${x}=${a * x}\\equiv ${b}\\ [${n}]$.` },
          { tex: `${bon}\\wedge ${k}=1`, r: "Un inverse existe exactement quand le PGCD vaut $1$." },
        ],
      };
    },
  },

  /* 6 — Gauss */
  {
    id: "gauss", titre: "Gauss : la bonne raison", niveau: 2, filieres: SM, capacites: C(8),
    erreurs: [E.hypothese, E.paire, E.contre, E.taille],
    gen(h) {
      const d = h.pick([6, 10, 12, 14, 15, 18, 20, 21]), P = [2, 3, 5, 7].filter((p) => d % p === 0);
      const bon = tirer(() => h.int(5, 40), (x) => pgcd(x, d) === 1), [k1, k2] = tirer(() => [h.int(4, 40), h.int(4, 40)], ([x, y]) => x !== y && pgcd(x, d) > 1 && pgcd(y, d) > 1 && x % d && y % d);
      const [e, k] = tirer(() => [h.int(7, 30), h.int(3, 29)], ([x, y]) => pgcd(x, y) === 1 && x !== d && y < x && x % y && y > 2), s = h.int(1, 9);
      const [m, j] = tirer(() => [h.pick([6, 8, 9, 10, 12, 14, 15]), h.int(4, 20)], ([x, y]) => { const g = pgcd(x, y); return x !== d && g > 1 && g < x && y % x && x / g > 1; }), g = pgcd(m, j), c = sur(m / g, [...Array(m).keys()].slice(1).find((t) => (j * t) % m === 0));
      const avant = h.r() < 0.5, non = tirer(() => (avant ? h.int(1, c - 1) : h.int(c + 1, 3 * m)), // la bonne valeur n’est pas toujours la plus petite
        (t) => (j * t) % m !== 0 && t !== c);
      return {
        enonce: "<p>Les lettres désignent des entiers. Les trois questions sont indépendantes.</p>",
        questions: [
          qcm(h, `Quelle hypothèse permet d’affirmer que $${d}$ divise $c$ ?`, `$${d}$ divise $${bon}c$`, [k1, k2].map((x) => [`$${d}$ divise $${x}c$`, `$${d}\\wedge ${x}=${pgcd(d, x)}$. Avec $c=${d / pgcd(d, x)}$, $${d}$ divise $${x}c$ sans diviser $c$.`, E.hypothese]), `Cherche le nombre premier avec $${d}$.`),
          qcm(h, `Une copie écrit : « $${e}$ divise $${k}(x+${s})$, donc $${e}$ divise $x+${s}$. » Quelle raison faut-il ajouter ?`, `$${e}\\wedge ${k}=1$`, [[`$${e}>${k}$`, "La taille ne compte pas : $6>4$, et $6$ divise $4\\times 9$ sans diviser $9$.", E.taille], [`$${k}\\wedge (x+${s})=1$`, `Gauss parle de $${e}$ et du facteur qu’on enlève.`, E.paire], [`$${e}\\wedge (x+${s})=1$`, `Alors $${e}$ ne diviserait pas $x+${s}$ : c’est le contraire de ce qu’on veut.`, E.paire]], "Quelles sont les deux hypothèses de Gauss ?"),
          qcm(h, `« Si $${m}$ divise $${j}c$, alors $${m}$ divise $c$. » Quelle valeur de $c$ montre que c’est faux ?`, `$c=${c}$`, [[`$c=${m}$`, `Ici, $${m}$ divise $c$ : l’affirmation est respectée.`, E.contre], [`$c=${non}$`, `$${m}$ ne divise pas $${j}\\times ${non}=${j * non}$ : l’hypothèse n’est pas vérifiée.`, E.contre]], `Il faut que $${m}$ divise $${j}c$, sans diviser $c$.`),
        ],
        correction: [
          { tex: `${d}\\wedge ${bon}=1`, r: `D’après Gauss, si $${d}$ divise $${bon}c$, alors $${d}$ divise $c$. Les deux autres nombres ont un diviseur commun avec $${d}$.` },
          { tex: `${e}\\wedge ${k}=1`, r: `C’est la seconde hypothèse de Gauss : $${e}$ divise le produit, et $${e}$ est premier avec $${k}$.` },
          { tex: `${j}\\times ${c}=${j * c}=${m}\\times ${(j * c) / m}`, r: `$${m}$ divise $${j}\\times ${c}$, mais ne divise pas $${c}$ : $${m}\\wedge ${j}=${g}$.` },
        ],
      };
    },
  },

  /* 7 — l'équation ax + by = c */
  {
    id: "equation", titre: "Résoudre ax + by = c", niveau: 2, filieres: SM, capacites: C(9),
    erreurs: [E.existe, E.unique, E.echange, E.sens, E.simplifie, E.naturel, E.petite],
    gen(h) {
      const T = tirer(() => {
        const g = h.int(2, 6), a1 = h.int(3, 13), b1 = h.int(3, 13), s = h.pick([1, -1]), x0 = h.pick([-1, 1]) * h.int(2, 6), y0 = h.pick([-1, 1]) * h.int(2, 6);
        return { g, a1, b1, s, a: g * a1, b: s * g * b1, x0, y0 };
      }, ({ g, a1, b1, a, b, x0, y0 }) => a1 !== b1 && pgcd(a1, b1) === 1 && Math.abs(a * x0 + b * y0) > 0 && !(a === 143) && (x0 < 0 || x0 > b1) && mod(x0, b1) > 0 && mod(x0, b1) !== mod(x0, g * b1));
      const { g, a1, b1, s, a, b, x0, y0 } = T, c = a * x0 + b * y0, eq = (z) => `{${a}x${scf(b, "y")}=${z}}`;
      // une autre équation, pour l'existence : a ∧ b divise c deux fois sur trois
      const ouiF = h.r() < 2 / 3, cF = tirer(() => h.int(g + 1, 12 * g), (z) => (z % g === 0) === ouiF && z !== Math.abs(c));
      const dy = -s * a1, forme = (p, q) => `$\\{(${x0}${scf(p, "k")},\\ ${y0}${scf(q, "k")})\\ /\\ {k\\in\\mathbb{Z}}\\}$`, tient = (p, q) => a * p + b * q === 0;
      if (!tient(b1, dy) || tient(a1, -s * b1) || tient(b1, -dy)) throw new Error("equation : leurre juste");
      const x = sur(mod(x0, b1), [...Array(b1).keys()].find((t) => (c - a * t) % b === 0));
      return {
        enonce: `<p>On considère dans $\\mathbb{Z}\\times\\mathbb{Z}$ l’équation $(E):\\ ${eq(c)}$. Le couple $(${x0},\\ ${y0})$ en est une solution.</p>`,
        questions: [
          qcm(h, `Une autre équation, d’abord : combien de solutions dans $\\mathbb{Z}\\times\\mathbb{Z}$ a $${eq(cF)}$ ?`, ouiF ? "Une infinité" : "Aucune", [
            [ouiF ? "Aucune" : "Une infinité", ouiF ? `$${a}\\wedge ${Math.abs(b)}=${g}$, et $${g}$ divise $${cF}$ : il y a des solutions.` : `$${a}\\wedge ${Math.abs(b)}=${g}$ divise le côté gauche, mais pas $${cF}$.`, E.existe],
            ["Une seule", ouiF ? "Dès qu’il y a une solution, on en fabrique d’autres : $x$ et $y$ bougent ensemble." : `$${g}$ divise le côté gauche, mais pas $${cF}$ : pas même une.`, E.unique]], `Calcule $${a}\\wedge ${Math.abs(b)}$. Divise-t-il le côté droit ?`),
          qcm(h, "Quel est l’ensemble des solutions de $(E)$ ?", forme(b1, dy), [
            [forme(a1, -s * b1), `Les coefficients sont échangés. Avec $k=1$, calcule $${a}x${scf(b, "y")}$.`, E.echange],
            [forme(b1, -dy), `Un signe est faux. Avec $k=1$, calcule $${a}x${scf(b, "y")}$.`, E.sens]], `Teste avec $k=1$. On doit retrouver $${c}$.`),
          entier("Parmi les solutions de $(E)$, quelle est la plus petite valeur positive ou nulle de $x$ ?", x, [[x0, x0 < 0 ? "Cette valeur est négative. Avance d’un pas, ou de plusieurs." : "C’est une solution, mais on peut encore reculer.", x0 < 0 ? E.naturel : E.petite], [mod(x0, g * b1), `$x$ avance de $${b1}$, pas de $${g * b1}$ : pense à simplifier par le PGCD.`, E.simplifie], [mod(x0, a1), `Le pas de $x$ vient du coefficient de $y$.`, E.echange]], "De combien $x$ change-t-il d’une solution à la suivante ?"),
        ],
        correction: [
          { tex: `${a}\\wedge ${Math.abs(b)}=${g}`, r: ouiF ? `$${g}$ divise $${cF}$ : il y a des solutions, donc une infinité.` : `$${g}$ ne divise pas $${cF}$ : aucune solution.` },
          { tex: `${a}(x${sg(-x0)})=${-b}(y${sg(-y0)})`, r: "On soustrait les deux égalités qui valent " + `$${c}$.` },
          { tex: `${a1}(x${sg(-x0)})=${-s * b1}(y${sg(-y0)})`, r: `On simplifie par $${g}$. Or $${a1}\\wedge ${b1}=1$ : d’après Gauss, $${b1}$ divise $x${sg(-x0)}$.` },
          { tex: `x${sg(-x0)}=${b1}k,\\quad ${a1}\\times ${b1}k=${-s * b1}(y${sg(-y0)})`, r: `On remplace $x${sg(-x0)}$ par $${b1}k$, puis on simplifie par $${b1}$ : $${a1}k=${s < 0 ? "" : "-("}y${sg(-y0)}${s < 0 ? "" : ")"}$.` },
          { tex: `x=${x0}${scf(b1, "k")},\\quad y=${y0}${scf(dy, "k")}\\quad (k\\in\\mathbb{Z})`, r: `Réciproquement, $${a}\\times ${pr(b1)}${sg(b)}\\times ${pr(dy)}=0$ : tous ces couples conviennent.` },
          { tex: `x\\equiv ${x0}\\equiv ${x}\\ [${b1}]`, r: `La plus petite valeur positive ou nulle est $${x}$.` },
        ],
      };
    },
  },

  /* 8 — la forme du bac */
  {
    id: "type-bac", titre: "Inverse, critère, système : la forme du bac", niveau: 3, filieres: SM, capacites: C(3, 6, 7, 8),
    erreurs: [E.autre, E.oppose, E.reduit, E.taille, E.paire, E.q, E.plus, E.naturel, E.petite, E.une],
    gen(h) {
      const p = h.pick([7, 13, 17, 19, 29, 31]), u = sur(inverse(10, p), { 7: 5, 13: 4, 17: 12, 19: 2, 29: 3, 31: 28 }[p]), w = (1 - 10 * u) / p, w0 = bezout(p, 10)[1], grand = Math.max(p, 10), petit = Math.min(p, 10), R = remontee(grand, petit), v0 = sur(bezout(p, 10)[2], p > 10 ? R.v : R.u);
      const [al, be] = tirer(() => [h.int(1, Math.min(p - 1, 9)), h.int(1, 9)], ([x, y]) => x !== y && mod(u * (x - y), p) > 0), q = mod(u * (al - be), p), x = sur(10 * q + be, [...Array(10 * p).keys()].find((t) => t % p === al && t % 10 === be));
      return {
        enonce: `<p>$m$ est un entier naturel. $q$ et $r$ sont le quotient et le reste de la division euclidienne de $m$ par $10$. On note $u$ l’entier compris entre $1$ et $${p - 1}$ tel que $10u\\equiv 1\\ [${p}]$.</p>`,
        questions: [
          entier("Détermine $u$.", u, [[w0, `C’est le coefficient de $${p}$ dans l’égalité de Bézout.`, E.autre], [-w0, `Ce nombre vient du coefficient de $${p}$. $u$ multiplie $10$.`, E.autre], [p - u, "Ce nombre donne $-1$, pas $1$ : le signe est à revoir.", E.oppose], [u - p, `Ce nombre convient, mais $u$ est compris entre $1$ et $${p - 1}$.`, E.reduit]], `Euclide avec $${grand}$ et $${petit}$, puis remonte.`),
          qcm(h, `On a montré que $m\\equiv {10(q+ur)}\\ [${p}]$. On suppose que $${p}$ divise $m$. Quelle raison permet de conclure que $${p}$ divise $q+ur$ ?`, `$${p}\\wedge 10=1$`, [[`$${p}\\wedge m=1$`, `On vient de supposer que $${p}$ divise $m$ : c’est impossible.`, E.paire], [`$10\\wedge (q+ur)=1$`, `On n’en sait rien. Gauss parle de $${p}$ et du facteur qu’on enlève.`, E.paire], [`$${p}\\ne 10$`, "Être différents ne suffit pas : $6\\ne 4$, et $6$ divise $4\\times 9$ sans diviser $9$.", E.taille]], "Quel théorème permet d’enlever le facteur $10$ ?"),
          entier(`Quelle est la plus petite solution dans $\\mathbb{N}$ du système $\\begin{cases}x\\equiv ${al}\\ [${p}]\\\\ x\\equiv ${be}\\ [10]\\end{cases}$ ?`, x, [[q, "C’est la valeur de $q$. On demande $x$.", E.q], [10 * q, `Il manque $${be}$ : $x=10q+${be}$.`, E.plus], [x - 10 * p, "Cette solution est négative. On cherche dans $\\mathbb{N}$.", E.naturel], [x + 10 * p, "C’est une solution, mais il y en a une plus petite.", E.petite]], `Écris $x=10q+${be}$, puis cherche $q$ modulo $${p}$.`),
          entier("Quel est l’écart entre deux solutions consécutives de ce système ?", 10 * p, [[p, `Ajouter $${p}$ change le dernier chiffre.`, E.une], [10, `Ajouter $10$ change le reste par $${p}$.`, E.une], [p + 10, `L’écart doit être un multiple de $${p}$ et de $10$ à la fois.`, E.une]], `L’écart est un multiple de $${p}$, et aussi de $10$.`),
        ],
        correction: [
          ...divisions(grand, petit).filter((d) => d[3] > 0).map(([x1, y, q1, r]) => ({ tex: `${x1}=${y}\\times ${q1}+${r}`, r: "Algorithme d’Euclide." })),
          ...R.L,
          { tex: `10\\times ${u}=${10 * u}=${p}\\times ${-w}+1`, r: v0 < 0 ? `Le coefficient de $10$ est $${v0}$. On ajoute $${p}$ : $u=${u}$.` : `Donc $u=${u}$.` },
          { tex: `${p}\\wedge 10=1`, r: `$${p}$ divise $10(q+ur)$. D’après Gauss, il divise $q+ur$.` },
          { tex: `10q\\equiv ${al}-${be}\\equiv ${al - be}\\ [${p}]`, r: `On écrit $x=10q+${be}$ dans la première congruence.` },
          { tex: `q\\equiv ${u}\\times ${pr(al - be)}\\equiv ${q}\\ [${p}]`, r: `On multiplie par $u=${u}$, l’inverse de $10$.` },
          { tex: `x=10\\times ${q}+${be}=${x}`, r: `Vérification : $${x}=${p}\\times ${(x - al) / p}+${al}$, et $${x}$ finit par $${be}$.` },
          { tex: `10(q+${p})+${be}=x+${10 * p}`, r: `$q$ avance de $${p}$, donc $x$ avance de $${10 * p}$.` },
        ],
      };
    },
  },
];
