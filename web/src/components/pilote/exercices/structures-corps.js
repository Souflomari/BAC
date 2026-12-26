// @ts-nocheck
/**
 * Les exercices de la leçon « Anneaux, corps, espaces vectoriels » (V3), tous réservés à la filière SM. Format : voir modele.js.
 * Chaque réponse est calculée ici, en entiers ou en fractions exactes. Le fichier est autonome : on le lance directement avec Node.
 *
 * Neuf gabarits, dans l'ordre de la leçon : inverse et diviseur de zéro modulo n ; corps ou non ; une équation modulo n ;
 * sous-espace ; famille libre ou génératrice ; composantes ; un plan de matrices ; deux lois sur ℝ ; une question comme au bac.
 * Jamais tirés : les nombres de la leçon, la matrice de 2022 (K² = 3I) et le coefficient de 2025 (A² = −2A).
 * Capacités : cadre 2025, maths-sm 2.4.2 à 2.4.8.
 */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const F = (n, d = 1) => { const g = pgcd(n, d) || 1, s = d < 0 ? -1 : 1; return [(s * n) / g, (s * d) / g]; };
const num = (a) => a[0] / a[1];
const tx = (a) => { const q = Array.isArray(a) ? a : F(a); return `${q[0] < 0 ? "-" : ""}${q[1] === 1 ? Math.abs(q[0]) : `\\dfrac{${Math.abs(q[0])}}{${q[1]}}`}`; };
/** « + 3 », « - 3 », rien pour 0 */
const sg = (v) => { const q = Array.isArray(v) ? v : F(v); return q[0] === 0 ? "" : q[0] < 0 ? ` - ${tx([-q[0], q[1]])}` : ` + ${tx(q)}`; };
const par = (v) => (v < 0 ? `(${v})` : `${v}`);
const co = (k) => (k === 1 ? "" : k === -1 ? "-" : `${k}`);
/** « + 3x », « - x » */
const st = (k, l) => (k === 0 ? "" : `${k < 0 ? " - " : " + "}${Math.abs(k) === 1 ? "" : Math.abs(k)}${l}`);
/** « 2I - 3K » */
const cb = (a, l, b, m) => (a ? `${co(a)}${l}${st(b, m)}` : `${co(b)}${m}`);
const D = (s) => `$${s}$`;
const V2 = (v) => `(${v.join(",\\ ")})`;
const T = { abs: 0.01 };
const mod = (a, n) => ((a % n) + n) % n;
const qcm = (h, q, bonne, fautes) => ({ type: "qcm", q, options: h.melange([{ t: bonne[0], ok: true, fb: bonne[1] }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) });
const nombre = (q, reponse, indice, pieges) => ({
  type: "nombre", q, reponse, tol: T, indice,
  pieges: pieges.filter(([v], i) => Math.abs(v - reponse) > 0.02 && !pieges.slice(0, i).some(([w]) => Math.abs(w - v) <= 0.02)).map(([v, fb, erreur]) => ({ v, fb, erreur })),
});
const FRAC = " (tu peux écrire une fraction, comme 5/7)";
const N = (n) => Array.from({ length: n }, (_, i) => i);
const inverse = (a, n) => N(n).find((y) => mod(a * y, n) === 1);
const PREMIERS = [13, 19, 23, 29, 31, 37, 41, 43, 47], COMPOSES = [[21, 3], [25, 5], [27, 3], [33, 3], [35, 5], [39, 3], [49, 7], [51, 3]];

/* ---------- 2. la première exigence qui tombe ---------- */
const EX2 = ["l’ensemble avec $+$ n’est pas un groupe", "la multiplication n’est pas interne", "la multiplication n’a pas d’unité", "un élément non nul n’a pas d’inverse"];
const NONS = (h) => {
  const k = h.pick([3, 4, 5, 6]), d = h.pick([3, 5, 7]), [n, p] = h.pick(COMPOSES);
  return [
    ["\\mathbb{N}", 0, "$1$ n’a pas d’opposé dans $\\mathbb{N}$."],
    ["\\mathbb{R}_+", 0, "$1$ n’a pas d’opposé dans $\\mathbb{R}_+$."],
    [`\\{b\\sqrt{${d}}\\ /\\ b \\in \\mathbb{Z}\\}`, 1, `$\\sqrt{${d}} \\times \\sqrt{${d}} = ${d}$ : ce nombre n’est pas dans l’ensemble.`],
    ["\\{bi\\ /\\ b \\in \\mathbb{R}\\}", 1, "$i \\times i = -1$ : ce nombre n’est pas dans l’ensemble."],
    [`${k}\\mathbb{Z}`, 2, `$1$ n’est pas un multiple de $${k}$, et aucun autre nombre ne peut jouer son rôle.`],
    ["\\mathbb{Z}", 3, "$2$ n’a pas d’inverse dans $\\mathbb{Z}$ : $\\frac{1}{2}$ n’est pas entier."],
    [`\\mathbb{Z}/${n}\\mathbb{Z}`, 3, `$${p} \\times ${n / p} \\equiv 0$ : $${p}$ est un diviseur de zéro, il n’a pas d’inverse.`],
    [`\\{a + b\\sqrt{${d}}\\ /\\ (a, b) \\in \\mathbb{Z}^2\\}`, 3, "$2$ est dans l’ensemble, mais $\\frac{1}{2}$ n’y est pas."],
    ["M_2(\\mathbb{R})", 3, "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$ n’est pas nulle, et elle n’a pas d’inverse."],
  ];
};
const OUIS = (h) => { const p = h.pick(PREMIERS), d = h.pick([3, 5, 7]); return [
  ["\\mathbb{Q}", "l’inverse d’un rationnel non nul est un rationnel"], ["\\mathbb{R}", "tout réel non nul a un inverse réel"], ["\\mathbb{C}", "tout complexe non nul a un inverse complexe"],
  [`\\mathbb{Z}/${p}\\mathbb{Z}`, `$${p}$ est premier, donc chaque élément non nul a un inverse`],
  [`\\{a + b\\sqrt{${d}}\\ /\\ (a, b) \\in \\mathbb{Q}^2\\}`, `l’inverse s’obtient avec la quantité conjuguée $a - b\\sqrt{${d}}$, et il a encore cette forme`]]; };

/* ---------- 3. le nombre de solutions ---------- */
const EQ = { x: { t: "x^2 \\equiv x", f: (x, n) => mod(x * x - x, n) === 0, R: 2 }, z: { t: "x^2 \\equiv 0", f: (x, n) => mod(x * x, n) === 0, R: 1 }, u: { t: "x^2 \\equiv 1", f: (x, n) => mod(x * x - 1, n) === 0, R: 2 } };
const TIR3 = { x: [10, 12, 14, 15], z: [8, 9, 12, 16, 10], u: [8, 12, 15, 9, 10] };

/* ---------- 5. deux vecteurs du plan qui forment une base ---------- */
const vecteurs = (h) => { let u, v; do { u = [h.int(1, 3), h.int(-2, 3)]; v = [h.int(1, 4), h.int(-3, 5)]; } while (Math.abs(u[0] * v[1] - u[1] * v[0]) !== 1 || !u[1] || !v[1] || (u[0] === 1 && u[1] === 2)); return [u, v]; };

export const EXERCICES = [
  {
    id: "modulo", titre: "Un inverse, un diviseur de zéro", niveau: 1, filieres: ["SM"], capacites: ["maths-sm 2.4.3", "maths-sm 2.4.2"],
    erreurs: ["opposé pris pour l’inverse", "reste hors de la liste", "zéro pris pour un facteur non nul", "module composé pris pour un corps", "facteur donné au lieu du produit nul"],
    gen(h) {
      const R = this.erreurs; let n, a, y, d;
      do { n = h.pick([15, 18, 20, 21, 22, 26]); a = h.int(3, n - 2); y = inverse(a, n); } while (!y || y === a || y === n - a);
      do { d = h.int(2, n - 2); } while (pgcd(d, n) === 1 || n / pgcd(d, n) === d || (n === 15 && d === 6));
      const g = pgcd(d, n), b = n / g, p = h.pick(PREMIERS), C = h.melange(COMPOSES).slice(0, 2);
      return {
        enonce: `On calcule modulo $${n}$, avec les nombres de $0$ à $${n - 1}$.`,
        questions: [
          nombre(`Quel est l’inverse de $${a}$ pour $\\times$ ?`, y, `Cherche un multiple de $${a}$ qui dépasse de $1$ un multiple de $${n}$.`, [[n - a, `C’est l’opposé : $${a} + ${n - a} \\equiv 0$. Ici, on veut un produit congru à $1$.`, R[0]], [y - n, `Ce nombre est bien congru à l’inverse, mais on veut un nombre entre $0$ et $${n - 1}$.`, R[1]]]),
          nombre(`Quel est le plus petit entier $b > 0$ tel que $${d} \\times b \\equiv 0$ ?`, b, `Cherche le premier multiple de $${d}$ qui est aussi un multiple de $${n}$.`, [[0, "$0$ n’est pas permis : on demande $b > 0$.", R[2]], [n, `$${d} \\times ${n} \\equiv 0$, c’est vrai. Mais il y a plus petit.`, R[2]], ...(d * g % n ? [[g, `$${g}$ divise les deux nombres. Mais $${d} \\times ${g} = ${d * g}$ n’est pas un multiple de $${n}$.`, R[4]]] : [])]),
          qcm(h, "Lequel de ces ensembles est un corps ?", [D(`\\mathbb{Z}/${p}\\mathbb{Z}`), `Oui : $${p}$ est premier.`], C.map(([m, q]) => [D(`\\mathbb{Z}/${m}\\mathbb{Z}`), `$${q} \\times ${m / q} \\equiv 0$ : $${q}$ est un diviseur de zéro, il n’a pas d’inverse.`, R[3]])),
        ],
        correction: [
          { tex: `${a} \\times ${y} = ${a * y} = ${(a * y - 1) / n} \\times ${n} + 1`, r: `Donc l’inverse de $${a}$ est $${y}$.` },
          { tex: `${d} \\times ${b} = ${d * b} = ${(d * b) / n} \\times ${n}`, r: `Aucun multiple strictement positif plus petit de $${d}$ ne tombe sur un multiple de $${n}$. Donc $${d}$ est un diviseur de zéro : il n’a pas d’inverse.` },
          { t: `$${p}$ est premier : $\\mathbb{Z}/${p}\\mathbb{Z}$ est un corps.` },
          ...C.map(([m, q]) => ({ tex: `${m} = ${q} \\times ${m / q}`, r: `Dans $\\mathbb{Z}/${m}\\mathbb{Z}$, ce produit est nul, et aucun des deux facteurs ne l’est : ce n’est pas un corps.` })),
        ],
      };
    },
  },
  {
    id: "anneau-ou-corps", titre: "Un corps, ou pas ?", niveau: 1, filieres: ["SM"], capacites: ["maths-sm 2.4.2"],
    erreurs: ["exigence du corps mal repérée", "corps déclaré sans vérifier les inverses", "corps déclaré sans vérifier l’anneau"],
    gen(h) {
      const L = h.melange(NONS(h)), rg = h.int(0, 3), x = L.find((e) => e[1] === rg), o = h.pick(OUIS(h)), D2 = L.filter((e) => e !== x).slice(0, 2);
      const dit = (i) => i > x[1] ? "Reprends la liste depuis le début : une exigence placée plus haut tombe déjà." : ["La somme et l’opposé restent dans l’ensemble : cette exigence tient.", "Le produit de deux éléments reste dans l’ensemble : cette exigence tient.", "L’unité est dans l’ensemble : cette exigence tient."][i];
      return {
        enonce: "Pour savoir si un ensemble est un corps, avec $+$ et $\\times$ habituelles, on vérifie dans l’ordre : l’ensemble avec $+$ est un groupe, la multiplication est interne, elle a une unité, tout élément non nul a un inverse dans l’ensemble.",
        questions: [
          qcm(h, `$${x[0]}$ n’est pas un corps. Dans cet ordre, qu’est-ce qui tombe en premier ?`, [EX2[x[1]], `Oui. ${x[2]}`], EX2.map((t, i) => [t, dit(i), this.erreurs[0]]).filter((_, i) => i !== x[1])),
          qcm(h, "Lequel de ces ensembles est un corps ?", [D(o[0]), `Oui : ${o[1]}.`], D2.map((e) => [D(e[0]), e[2], this.erreurs[e[1] === 3 ? 1 : 2]])),
        ],
        correction: [{ t: `$${x[0]}$ : ${EX2[x[1]]}. ${x[2]}` }, { t: `$${o[0]}$ est un corps : ${o[1]}.` }, ...D2.map((e) => ({ t: `$${e[0]}$ : ${EX2[e[1]]}. ${e[2]}` }))],
      };
    },
  },
  {
    id: "equation", titre: "Une équation modulo n", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.4.3"],
    erreurs: ["nombre de solutions de ℝ repris", "produit nul avec un facteur nul", "produit qui n’est pas nul", "solution oubliée"],
    gen(h) {
      const R = this.erreurs, k = h.pick(["x", "z", "u"]), n = h.pick(TIR3[k]), e = EQ[k], S = N(n).filter((x) => e.f(x, n));
      const p = N(n).find((d) => d > 1 && n % d === 0), q = n / p, r = h.int(2, n - 1); let c; do c = h.int(2, n - 2); while (mod(c * p, n) === 0);
      const rs = mod(c * p, n);
      return {
        enonce: `On cherche les nombres $x$, de $0$ à $${n - 1}$, tels que $${e.t}$ modulo $${n}$.`,
        questions: [
          nombre("Combien y en a-t-il ?", S.length, `Essaie les $${n}$ nombres : calcule $x^2$, puis son reste dans la division par $${n}$.`, [[e.R, `C’est le nombre de solutions dans $\\mathbb{R}$. Modulo $${n}$, il faut essayer tous les nombres.`, R[0]], [S.length - 1, "Il en manque une : as-tu essayé tous les nombres, de $0$ jusqu’au dernier ?", R[3]]]),
          qcm(h, `Quelle égalité montre que, modulo $${n}$, un produit peut être nul sans facteur nul ?`, [D(`${p} \\times ${q} \\equiv 0`), `Oui : $${p} \\times ${q} = ${n}$, ${p === q ? `et $${p}$ n’est pas` : `et ni $${p}$ ni $${q}$ n’est`} nul modulo $${n}$.`], [
            [D(`0 \\times ${r} \\equiv 0`), "L’égalité est vraie, mais un des facteurs est nul.", R[1]],
            [D(`${c} \\times ${p} \\equiv ${rs}`), "L’égalité est vraie, mais ce produit n’est pas nul.", R[2]]]),
        ],
        correction: [
          ...S.map((x) => { const m = x * x, s = mod(m, n); return m === s ? { tex: `${x}^2 = ${m}` } : { tex: `${x}^2 = ${m} = ${(m - s) / n} \\times ${n}${s ? ` + ${s}` : ""}` }; }),
          { t: `Les autres nombres ne conviennent pas. Il y a ${S.length === 1 ? "une seule solution" : `$${S.length}$ solutions`} : $${S.join(",\\ ")}$.` },
          { tex: `${p} \\times ${q} = ${n} \\equiv 0`, r: `$\\mathbb{Z}/${n}\\mathbb{Z}$ a des diviseurs de zéro : on n’a pas le droit d’écrire « un produit nul a un facteur nul ».` },
        ],
      };
    },
  },
  {
    id: "sous-espace", titre: "Sous-espace, ou non ?", niveau: 1, filieres: ["SM"], capacites: ["maths-sm 2.4.6"],
    erreurs: ["vecteur nul oublié", "condition qui ne garde pas les combinaisons", "calcul qui reste dans la partie", "vecteur pris hors de la partie"],
    gen(h) {
      const R = this.erreurs, a = h.int(2, 5), b = h.pick([-4, -3, -2, 3, 4]), c = h.int(1, 6), m = h.pick([2, 3]);
      const [E, x, F1, F2, W] = h.pick([
        ["\\mathbb{R}^2", "(x, y)", `${a}x${st(b, "y")} = 0`, `${a}x${st(b, "y^2")} = 0`, `(${-a * b}, ${a})`],
        ["\\mathbb{R}^3", "(x, y, z)", `x${st(a, "y")}${st(b, "z")} = 0`, `x${st(a, "y")}${st(b, "z^2")} = 0`, `(${-b}, 0, 1)`],
        ["M_2(\\mathbb{R})", "\\begin{pmatrix} x & y \\\\ z & t \\end{pmatrix}", `x${st(b, "t")} = 0`, `x${st(b, "t^2")} = 0`, `\\begin{pmatrix} ${-b} & 0 \\\\ 0 & 1 \\end{pmatrix}`]]);
      const u = [1, h.int(1, 4)], v = [h.int(1, 4), 0], G = h.pick([
        { t: "xy = 0", bon: `(0, ${c}) + (${a}, 0) = (${a}, ${c})`, r: `${a} \\times ${c} \\neq 0`, ded: `(0, ${c}) + (0, ${m}) = (0, ${c + m})`, hors: `${m} \\cdot (1, ${c}) = (${m}, ${m * c})`, qui: `(1, ${c})` },
        { t: "x \\geq 0", bon: `(-1) \\cdot (1, ${u[1]}) = (-1, -${u[1]})`, r: "-1 < 0", ded: `(1, ${u[1]}) + (${v[0]}, 0) = (${1 + v[0]}, ${u[1]})`, hors: `${m} \\cdot (-1, ${c}) = (-${m}, ${m * c})`, qui: `(-1, ${c})` },
        { t: "y = x^2", bon: `${m} \\cdot (1, 1) = (${m}, ${m})`, r: `${m}^2 \\neq ${m}`, ded: "0 \\cdot (1, 1) = (0, 0)", hors: `${m} \\cdot (1, ${a}) = (${m}, ${m * a})`, qui: `(1, ${a})` }]);
      return {
        enonce: "Deux questions indépendantes sur les sous-espaces vectoriels.",
        questions: [
          qcm(h, `Les éléments de $${E}$ s’écrivent $${x}$. Laquelle de ces conditions donne un sous-espace vectoriel ?`, [D(F1), "Oui : le vecteur nul la vérifie, et chaque combinaison de deux solutions aussi."], [
            [D(F1.replace(/= 0$/, `= ${c}`)), `Le vecteur nul ne vérifie pas cette condition : $0 \\neq ${c}$.`, R[0]],
            [D(F2), `Le vecteur nul convient, mais le carré ne garde pas les combinaisons : essaie avec $${W}$ et son double.`, R[1]]]),
          qcm(h, `Soit $G = \\{(x, y) \\in \\mathbb{R}^2\\ /\\ ${G.t}\\}$. Quel calcul prouve que $G$ n’est pas un sous-espace ?`, [D(G.bon), "Oui : on part de vecteurs de $G$, et le résultat n’est pas dans $G$."], [
            [D(G.ded), "Le résultat est encore dans $G$ : ce calcul ne prouve rien.", R[2]],
            [D(G.hors), `$${G.qui}$ n’est pas dans $G$ : on n’a pas le droit de le choisir.`, R[3]]]),
        ],
        correction: [
          { tex: F1, r: "Soient $u$ et $v$ deux solutions. Pour $\\alpha u + \\beta v$, le membre de gauche vaut $\\alpha \\times 0 + \\beta \\times 0 = 0$ : c’est un sous-espace." },
          { t: `Avec $${F1.replace(/= 0$/, `= ${c}`)}$, le vecteur nul n’est pas une solution.` },
          { t: `Avec $${F2}$, prends $${W}$, qui convient. Quand on le double, le terme au carré est multiplié par $4$, l’autre par $2$ : on sort de l’ensemble.` },
          { tex: G.bon, r: `$${G.r}$ : le résultat n’est pas dans $G$. Un seul calcul suffit.` },
        ],
      };
    },
  },
  {
    id: "famille", titre: "Libre ? Génératrice ?", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.4.7"],
    erreurs: ["libre et génératrice confondues", "preuve à l’envers", "vecteurs différents pris pour une famille libre", "vecteur en trop mal repéré", "vecteurs atteints mal repérés"],
    gen(h) {
      const R = this.erreurs, g = h.pick(["base", "liee", "trois", "R3"]), O = ["libre et génératrice", "libre, mais pas génératrice", "génératrice, mais pas libre", "ni libre, ni génératrice"];
      let [u, v] = vecteurs(h), w, E = "\\mathbb{R}^2", al = 1, be = 1, k = h.pick([-3, -2, 2, 3]);
      if (g === "liee") v = u.map((z) => k * z);
      if (g === "trois") { do { al = h.pick([-2, -1, 1, 2]); be = h.pick([-1, 1, 2]); w = [al * u[0] + be * v[0], al * u[1] + be * v[1]]; } while ((!w[0] && !w[1]) || Math.max(...w.map(Math.abs)) > 12); }
      if (g === "R3") { E = "\\mathbb{R}^3"; u = [1, 0, h.pick([-3, -2, 2, 3, 4])]; v = [0, 1, h.pick([-4, -1, 1, 5])]; }
      const bon = { base: 0, R3: 1, trois: 2, liee: 3 }[g], fam = g === "trois" ? "(u, v, w)" : "(u, v)", zero = g === "R3" ? "(0, 0, 0)" : "(0, 0)";
      const pq = { base: "les deux vecteurs ne sont pas proportionnels, et ils fabriquent tout le plan", R3: "rien n’est de trop, mais deux vecteurs ne fabriquent pas tout $\\mathbb{R}^3$", trois: "$u$ et $v$ suffisent déjà pour tout le plan, donc $w$ est de trop", liee: `$v = ${co(k)}u$, donc un vecteur est de trop, et tout reste sur une droite` }[g];
      /* i : la réponse choisie ; on dit laquelle des deux moitiés est à revoir */
      const dit = (i) => {
        const l = (i < 2) !== (bon < 2), e = (i % 2 === 0) !== (bon % 2 === 0);
        if (l && e) return i === 1 || i === 2 ? ["C’est l’autre sens. Libre : rien n’est de trop. Génératrice : on atteint tout l’espace.", R[0]] : ["Reprends les deux moitiés : un vecteur est-il de trop ? Atteint-on tous les vecteurs de l’espace ?", R[4]];
        return l ? ["Reprends « libre » : un des vecteurs s’écrit-il avec les autres ?", R[3]] : ["Reprends « génératrice » : prends un vecteur quelconque de l’espace. Peut-on toujours l’atteindre ?", R[4]];
      };
      const comb = g === "trois" ? "\\alpha u + \\beta v + \\gamma w" : "\\alpha u + \\beta v", nuls = g === "trois" ? "$\\alpha = 0$, $\\beta = 0$ et $\\gamma = 0$" : "$\\alpha = 0$ et $\\beta = 0$";
      return {
        enonce: `Dans $${E}$, on donne $u = ${V2(u)}$${g === "trois" ? `, $v = ${V2(v)}$ et $w = ${V2(w)}$` : ` et $v = ${V2(v)}$`}.`,
        questions: [
          qcm(h, `La famille $${fam}$ de $${E}$ est…`, [O[bon], `Oui : ${pq}.`], O.map((t, i) => [t, ...dit(i)]).filter((_, i) => i !== bon)),
          qcm(h, "Pour savoir si elle est libre, par quelle ligne commence-t-on ?", [`on suppose $${comb} = ${zero}$`, "Oui : on part de la combinaison nulle. Si tous les coefficients sont forcément nuls, la famille est libre. Sinon, elle ne l’est pas."], [
            [`on suppose ${nuls}`, "Avec des coefficients nuls, on trouve toujours le vecteur nul : cela n’apprend rien sur la famille.", R[1]],
            ["on suppose que les vecteurs sont différents", "Des vecteurs différents peuvent être proportionnels : cela ne suffit pas.", R[2]]]),
        ],
        correction: g === "base" ? [
          { tex: `\\begin{cases} ${cb(u[0], "\\alpha", v[0], "\\beta")} = 0 \\\\ ${cb(u[1], "\\alpha", v[1], "\\beta")} = 0 \\end{cases}`, r: `On suppose $\\alpha u + \\beta v = ${zero}$.` },
          { t: "La seule solution est $\\alpha = \\beta = 0$, car les deux vecteurs ne sont pas proportionnels : la famille est libre." },
          { t: `Avec $(x, y)$ à la place de $(0, 0)$, ce système a toujours une solution, car $${par(u[0])} \\times ${par(v[1])} - ${par(v[0])} \\times ${par(u[1])} = ${u[0] * v[1] - u[1] * v[0]}$ n’est pas nul : la famille est génératrice. C’est donc une base.` },
        ] : g === "R3" ? [
          { tex: `\\alpha u + \\beta v = (\\alpha,\\ \\beta,\\ ${cb(u[2], "\\alpha", v[2], "\\beta")})` },
          { t: `Si ce vecteur est $${zero}$, alors $\\alpha = 0$ et $\\beta = 0$ : la famille est libre.` },
          { t: "Pour obtenir $(0, 0, 1)$, il faudrait $\\alpha = \\beta = 0$, et alors la troisième coordonnée serait $0$. Ce vecteur échappe à la famille : elle n’est pas génératrice." },
        ] : g === "trois" ? [
          { tex: `${cb(al, "u", be, "v")} = ${V2(w)} = w`, r: "Un vecteur s’écrit avec les deux autres : la famille n’est pas libre." },
          { t: "$u$ et $v$ ne sont pas proportionnels : ils fabriquent déjà tout le plan. La famille est génératrice." },
        ] : [
          { tex: `${co(k)}u = ${V2(v)} = v`, r: "Un vecteur s’écrit avec l’autre : la famille n’est pas libre." },
          { t: `Toutes les combinaisons sont des multiples de $u$ : elles restent sur une droite. La famille n’est pas génératrice de $${E}$.` },
        ],
      };
    },
  },
  {
    id: "composantes", titre: "Les composantes dans une base", niveau: 1, filieres: ["SM"], capacites: ["maths-sm 2.4.8"],
    erreurs: ["coordonnées habituelles recopiées", "composantes échangées", "erreur de signe"],
    gen(h) {
      const R = this.erreurs, mt = h.int(0, 2) === 0; let u, v, a, b, w;
      do { [u, v] = vecteurs(h); a = h.pick([-3, -2, -1, 1, 2, 3, 4]); b = h.pick([-3, -2, -1, 1, 2, 3, 4]); w = [a * u[0] + b * v[0], a * u[1] + b * v[1]]; } while (a === b || a === -b || !w[0] || !w[1] || w[0] === a || w[1] === b || Math.max(...w.map(Math.abs)) > 15);
      const ec = (z) => (mt ? cb(z[0], "I", z[1], "K") : V2(z)), [r, s, t] = mt ? ["P", "Q", "S"] : ["u", "v", "w"], det = u[0] * v[1] - u[1] * v[0];
      
      return {
        enonce: mt ? `On donne $K = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$. $(I, K)$ est une base de l’espace $E$ des matrices $aI + bK$, avec $a$ et $b$ réels. On pose $P = ${ec(u)}$ et $Q = ${ec(v)}$ : $(P, Q)$ est aussi une base de $E$. Soit $S = ${ec(w)}$.`
          : `$u = ${ec(u)}$ et $v = ${ec(v)}$ forment une base de $\\mathbb{R}^2$. Soit $w = ${ec(w)}$.`,
        questions: [
          nombre(`On écrit $${t} = \\alpha ${r} + \\beta ${s}$. Que vaut $\\alpha$ ?`, a, mt ? "Écris une équation pour les coefficients de $I$, une autre pour ceux de $K$." : "Écris une équation par coordonnée.", [[w[0], `C’est la première coordonnée ${mt ? "dans la base $(I, K)$" : "habituelle"}. Ici, on compte en $${r}$ et en $${s}$.`, R[0]], [b, `C’est la composante sur $${s}$.`, R[1]], [-a, "Vérifie le signe : refais le calcul avec ta réponse.", R[2]]]),
          nombre("Et que vaut $\\beta$ ?", b, "Remplace $\\alpha$ par sa valeur dans une des deux équations.", [[w[1], `C’est la seconde coordonnée ${mt ? "dans la base $(I, K)$" : "habituelle"}. Ici, on compte en $${r}$ et en $${s}$.`, R[0]], [a, `C’est la composante sur $${r}$.`, R[1]], [-b, "Vérifie le signe : refais le calcul avec ta réponse.", R[2]]]),
        ],
        correction: [
          { tex: `\\begin{cases} ${cb(u[0], "\\alpha", v[0], "\\beta")} = ${w[0]} \\\\ ${cb(u[1], "\\alpha", v[1], "\\beta")} = ${w[1]} \\end{cases}`, r: mt ? "La première ligne vient des coefficients de $I$, la seconde de ceux de $K$." : "Une équation par coordonnée." },
          { tex: `${par(u[0])} \\times ${par(w[1])} - ${par(u[1])} \\times ${par(w[0])} = ${u[0] * w[1] - u[1] * w[0]}`, r: `On multiplie la seconde ligne par $${u[0]}$, la première par $${u[1]}$, et on soustrait. $\\alpha$ disparaît, et il reste $${co(det)}\\beta$. Donc $\\beta = ${b}$.` },
          { tex: `${cb(u[0], "\\alpha", 0, "")}${sg(v[0] * b)} = ${w[0]} \\iff \\alpha = ${a}`, r: `On remplace $\\beta$ par $${b}$ dans la première ligne.` },
          { tex: `${t} = ${cb(a, r, b, s)}` },
        ],
      };
    },
  },
  {
    id: "plan-de-matrices", titre: "Un plan de matrices", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.4.3", "maths-sm 2.4.4"],
    erreurs: ["matrice mise au carré case par case", "K² remplacé par I", "terme en K² oublié", "termes croisés oubliés", "erreur de signe", "diviseurs de zéro mal cherchés", "a et b réels ou entiers confondus"],
    gen(h) {
      const R = this.erreurs, t = h.pick([1, 2, 4, 5, -1, -2, -3, -4]); let p, q, r;
      do { p = h.int(-2, 2); const m = t - p * p; q = h.pick([-5, -3, -2, -1, 1, 2, 3, 5]); r = m / q; } while (!Number.isInteger(r) || r === 0 || (p === 0 && q === t && r === 1) || Math.abs(r) > 6);
      let a, b, c, d; do { a = h.int(1, 4); b = h.pick([-2, -1, 1, 2, 3]); c = h.int(1, 4); d = h.pick([-2, -1, 1, 2, 3]); } while (a * d + b * c === 0 || (a === c && b === d) || a * c + t * b * d === 0);
      const al = a * c + t * b * d, be = a * d + b * c, ent = h.int(0, 1) === 1, car = t > 0 && Number.isInteger(Math.sqrt(t)), rac = car ? `${Math.sqrt(t)}` : `\\sqrt{${t}}`, K = car && t === 1 ? "I" : `${rac}I`;
      const O = ["un corps commutatif", "un anneau avec des diviseurs de zéro", "un anneau intègre, sans être un corps"], bon = ent ? (car ? 1 : 2) : t > 0 ? 1 : 0;
      const nr = `a^2${st(-t, "b^2")}`, pq = [`$${nr}$ n’est nul que si $a = b = 0$, et tout élément non nul a un inverse dans $E$`, `$(${K} + K)(${K} - K) = O$, et aucun des deux facteurs n’est nul`, `$${nr}$ n’est nul que si $a = b = 0$, mais $2I$ n’a pas d’inverse à coefficients entiers`];
      const dom = ent ? "entiers relatifs" : "réels";
      const dit = (i) => i === 1 ? [`Cherche $a$ et $b$ ${dom}, non tous les deux nuls, avec $${nr} = 0$ : il n’y en a pas.`, R[5]] : bon === 1 ? [`$${nr}$ peut être nul sans que $a$ et $b$ le soient tous les deux. Cherche un exemple.`, R[5]] : i === 0 ? ["Ici, $a$ et $b$ sont des entiers. L’inverse de $2I$ est-il dans $E$ ?", R[6]] : ["Ici, $a$ et $b$ sont des réels. On peut diviser par tout réel non nul.", R[6]];
      return {
        enonce: `On donne $K = \\begin{pmatrix} ${p} & ${q} \\\\ ${r} & ${-p} \\end{pmatrix}$. Soit $E$ l’ensemble des matrices $aI + bK$, avec $a$ et $b$ ${dom}. $(E, +, \\times)$ est un anneau commutatif et unitaire.`,
        questions: [
          nombre("On trouve $K^2 = tI$. Que vaut $t$ ?", t, "Première case de $K^2$ : la première ligne de $K$, avec sa première colonne.", [[p * p, "Tu as mis la première case au carré. Une case du produit utilise une ligne et une colonne entières.", R[0]], [-t, "Vérifie les signes dans la première case du produit.", R[4]], [p * p - q * r, "Les deux produits s’ajoutent : ce n’est pas une différence.", R[4]]]),
          nombre(`On écrit $(${cb(a, "I", b, "K")})(${cb(c, "I", d, "K")}) = \\alpha I + \\beta K$. Que vaut $\\alpha$ ?`, al, "Développe, puis remplace $K^2$ par $tI$.", [[a * c, "Le terme en $K^2$ donne aussi un multiple de $I$.", R[2]], [a * c + b * d, "Tu as remplacé $K^2$ par $I$. Ici, $K^2 = tI$.", R[1]], [a * c - t * b * d, "Vérifie le signe du terme en $K^2$.", R[4]]]),
          nombre("Et que vaut $\\beta$ ?", be, "Rassemble les deux termes qui contiennent $K$ une seule fois.", [[b * d, "C’est le coefficient de $K^2$. Cherche les deux termes croisés.", R[3]], [a * d, "Il y a deux termes croisés : il en manque un.", R[3]], [b * c, "Il y a deux termes croisés : il en manque un.", R[3]]]),
          qcm(h, `Que peut-on dire de $(E, +, \\times)$ ? Aide-toi de $(aI + bK)(aI - bK) = (a^2 - tb^2)I$.`, [O[bon], `Oui : ${pq[bon]}.`], O.map((x, i) => [x, ...dit(i)]).filter((_, i) => i !== bon)),
        ],
        correction: [
          { tex: `${par(p)} \\times ${par(p)} + ${par(q)} \\times ${par(r)} = ${t}`, r: `C’est la première case de $K^2$. Les trois autres se calculent de même : $K^2 = ${co(t)}I$.` },
          { tex: `${co(a * c)}I${st(a * d, "K")}${st(b * c, "K")}${st(b * d, "K^2")}`, r: "On développe." },
          { tex: `\\alpha = ${a * c}${sg(b * d)} \\times ${par(t)} = ${al}`, r: "Le terme en $K^2$ rejoint celui en $I$." },
          { tex: `\\beta = ${a * d}${sg(b * c)} = ${be}` },
          { tex: `(aI + bK)(aI - bK) = (${nr})I` },
          bon === 1 ? { tex: `(${K} + K)(${K} - K) = O`, r: `Avec $a = ${rac}$ et $b = 1$ : $E$ a des diviseurs de zéro, ce n’est pas un corps.` }
            : t < 0 ? { t: `$${nr}$ est une somme de carrés : elle n’est nulle que si $a = b = 0$.` } : { t: `$a^2 = ${t}b^2$ avec $b \\neq 0$ donnerait $\\sqrt{${t}} = \\dfrac{|a|}{|b|}$. C’est impossible : $\\sqrt{${t}}$ est irrationnel.` },
          ...(bon === 0 ? [{ tex: `(aI + bK)^{-1} = \\dfrac{1}{${nr}}(aI - bK)`, r: "Tout élément non nul de $E$ a un inverse dans $E$ : c’est un corps commutatif." }]
            : bon === 2 ? [{ t: "L’anneau est donc intègre : si $XY = O$ avec $X \\neq O$, on multiplie par $aI - bK$, et il reste $Y = O$. Mais l’inverse de $2I$ est $\\frac{1}{2}I$, qui n’est pas dans $E$ : ce n’est pas un corps." }] : []),
        ],
      };
    },
  },
  {
    id: "deux-lois", titre: "Un corps avec deux lois nouvelles", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.4.5"],
    erreurs: ["zéro ou unité de ℝ repris d’office", "zéro et unité confondus", "signe inversé", "inverse de ℝ pris d’office", "second membre 1 au lieu de l’unité", "unité donnée pour l’inverse"],
    gen(h) {
      const R = this.erreurs; let c, k, s, e, y;
      do { c = h.pick([-4, -3, -2, -1, 1, 2, 3, 4, 5]); k = h.pick([1, 1, 2, -1, -2, 3]); s = c + h.pick([-3, -2, 2, 3, 4]); e = F(c * k + 1, k); y = F(c * k * k * (s - c) + 1, k * k * (s - c)); }
      while ((c === 1 && k === -1) || num(e) === 0 || num(e) === 1 || num(e) === s || s === 0 || s === 1 || num(y) === s);
      const u = `x${sg(-c)}`, v = `y${sg(-c)}`;
      return {
        enonce: `Sur $\\mathbb{R}$, on pose $x \\oplus y = x + y${sg(-c)}$ et \${x \\otimes y} = ${co(k)}(${u})(${v})${sg(c)}$. On admet que $(\\mathbb{R}, \\oplus, \\otimes)$ est un corps commutatif.`,
        questions: [
          nombre("Quel est le zéro de ce corps, c’est-à-dire le neutre de $\\oplus$ ?", c, "Écris $x \\oplus z = x$, puis résous.", [[0, "$0$ est le zéro de $\\mathbb{R}$ avec $+$ et $\\times$. Ici, les lois ont changé.", R[0]], [-c, "Attention au signe : le zéro doit annuler la constante.", R[2]], [num(e), "C’est le neutre de $\\otimes$. On demande celui de $\\oplus$.", R[1]]]),
          nombre(`Quelle est son unité, c’est-à-dire le neutre de $\\otimes$ ?${FRAC}`, num(e), `Écris $x \\otimes e = x$, puis ${c > 0 ? `retranche $${c}$` : `ajoute $${-c}$`} aux deux membres.`, [[1, "$1$ est l’unité de $\\mathbb{R}$ avec $+$ et $\\times$. Ici, les lois ont changé.", R[0]], [c, "C’est le neutre de $\\oplus$. On demande celui de $\\otimes$.", R[1]], [num(e) - 2 * c, "Attention au signe de la constante.", R[2]]]),
          nombre(`Quel est l’inverse de $${s}$ pour $\\otimes$ ?${FRAC}`, num(y), `Écris $${s} \\otimes y = e$, avec l’unité que tu as trouvée.`, [[1 / s, "C’est l’inverse dans $\\mathbb{R}$ avec $\\times$. Ici, la loi est $\\otimes$.", R[3]], [c + (1 - c) / (k * (s - c)), "Tu as résolu avec $1$ dans le second membre : il faut y mettre l’unité de ce corps.", R[4]], [num(e), "C’est l’unité. On cherche l’élément qui redonne cette unité.", R[5]]]),
        ],
        correction: [
          { tex: `x + z${sg(-c)} = x \\iff z = ${c}`, r: "C’est le zéro." },
          { tex: `${co(k)}(${u})(e${sg(-c)}) = ${u}`, r: `On écrit $x \\otimes e = x$, puis on ${c > 0 ? `retranche $${c}$` : `ajoute $${-c}$`}. Il faut cette égalité pour tous les $x$.` },
          { tex: `${k === 1 ? `e${sg(-c)}` : `${co(k)}(e${sg(-c)})`} = 1 \\iff e = ${tx(e)}`, r: "C’est l’unité." },
          { tex: `${co(k * (s - c))}(${v})${sg(c)} = ${tx(e)}`, r: `On écrit $${s} \\otimes y = e$. Comme $${s} \\neq ${c}$, on pourra diviser.` },
          { tex: `${v} = ${tx(F(1, k * k * (s - c)))} \\iff y = ${tx(y)}` },
        ],
      };
    },
  },
  {
    id: "type-bac", titre: "Une question comme au bac", niveau: 3, filieres: ["SM"], capacites: ["maths-sm 2.4.3", "maths-sm 2.4.5"],
    erreurs: ["coefficient de A² oublié", "signe inversé", "opposé pris pour l’inverse", "inverse de ℝ pris d’office", "constante de la loi oubliée", "loi T mal lue", "unité mal repérée", "fraction inversée"],
    gen(h) {
      const R = this.erreurs; let p, q, r, s, l, z, y;
      do { const a = h.pick([1, 1, 2]), b = h.pick([-1, 1, 2, 3]), c = h.pick([-2, -1, 1, 2, 3]), d = h.pick([-2, -1, 1, 2]); p = a * c; q = a * d; r = b * c; s = b * d; l = p + s; } while (![-5, -4, -3, 2, 3, 4, 5].includes(l));
      do { z = h.pick([-3, -2, -1, 1, 2, 3]); y = F(-z, 1 + l * z); } while (1 + l * z === 0 || num(y) === z);
      const c = h.pick([-3, -2, 2, 3, 4]), X = F(-1, l), M = (t) => `M(${t})`, i1 = `(x${sg(c)})`, i2 = `(y${sg(c)})`;
      return {
        enonce: `Soit $A = \\begin{pmatrix} ${p} & ${q} \\\\ ${r} & ${s} \\end{pmatrix}$. On vérifie que $A^2 = ${l}A$. Soit $E$ l’ensemble des matrices $M(x) = I + xA$, avec $x$ réel. On munit aussi $E$ de la loi $T$ définie par $M(x)\\ T\\ M(y) = M(x + y${sg(-c)})$, et on pose $\\varphi(x) = M(x${sg(c)})$, pour tout réel $x$.`,
        questions: [
          qcm(h, "Que vaut $M(x) \\times M(y)$ ?", [D(M(`x + y${st(l, "xy")}`)), `Oui : $xyA^2 = ${l}xyA$ rejoint le terme en $A$.`], [
            [D(M("x + y + xy")), `Tu as remplacé $A^2$ par $A$. Ici, $A^2 = ${l}A$.`, R[0]], [D(M(`x + y${st(-l, "xy")}`)), `Vérifie le signe : $xyA^2 = ${l}xyA$.`, R[1]]]),
          nombre(`Une seule matrice $M(a)$ n’a pas d’inverse dans $E$ pour $\\times$. Que vaut $a$ ?${FRAC}`, num(X), "Écris $M(a) \\times M(y) = I$, c’est-à-dire $M(0)$, et mets $y$ en facteur.", [[-num(X), "Vérifie le signe : le facteur de $y$ doit être nul.", R[1]], [0, "$M(0) = I$ : c’est l’unité, elle est son propre inverse.", R[6]], [-l, "Tu as inversé la fraction : reprends l’équation.", R[7]]]),
          nombre(`Pour $\\times$, l’inverse de $M(${z})$ est $M(y)$. Que vaut $y$ ?${FRAC}`, num(y), `Écris $M(${z}) \\times M(y) = M(0)$, puis résous.`, [[-z, "C’est l’opposé. Développe le produit : il y a aussi un terme en $xy$.", R[2]], [1 / z, "C’est l’inverse dans $\\mathbb{R}$. Ici, on multiplie des matrices.", R[3]], [-num(y), "Vérifie le signe en isolant $y$.", R[1]], [(1 - z) / (1 + l * z), "$I = M(0)$, pas $M(1)$ : le second membre est $0$.", R[6]]]),
          qcm(h, "On veut montrer que $\\varphi$ est un homomorphisme de $(\\mathbb{R}, +)$ vers $(E, T)$. Par quoi commence le calcul de $\\varphi(x)\\ T\\ \\varphi(y)$ ?", [D(M(`${i1} + ${i2}${sg(-c)}`)), `Oui : la formule de $T$. Il reste $M(x + y${sg(c)}) = \\varphi(x + y)$.`], [
            [D(M(`${i1} + ${i2}`)), "Il manque la constante de la loi $T$.", R[4]], [D(M(`${i1} \\times ${i2}${sg(-c)}`)), "$T$ ajoute les deux nombres : elle ne les multiplie pas.", R[5]]]),
        ],
        correction: [
          { tex: `(I + xA)(I + yA) = I + (x + y)A + xyA^2` },
          { tex: `= I + (x + y${st(l, "xy")})A`, r: `Car $A^2 = ${l}A$.` },
          { tex: `a + y(1${st(l, "a")}) = 0`, r: `On écrit $M(a) \\times M(y) = M(0)$ (et $A \\neq O$). Pas de solution quand $1${st(l, "a")} = 0$, donc $a = ${tx(X)}$ : il reste alors $a = 0$, qui est faux.` },
          { tex: `${z}${st(1 + l * z, "y")} = 0 \\iff y = ${tx(y)}` },
          { tex: `\\varphi(x)\\ T\\ \\varphi(y) = ${M(`${i1} + ${i2}${sg(-c)}`)}` },
          { tex: `= M(x + y${sg(c)}) = \\varphi(x + y)`, r: "Pour tous réels $x$ et $y$ : $\\varphi$ est un homomorphisme." },
        ],
      };
    },
  },
];
