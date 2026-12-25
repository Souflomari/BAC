// @ts-nocheck
/**
 * Les exercices de la leçon « Lois et groupes » (V3), tous réservés à la filière SM. Format : voir modele.js. Chaque réponse est
 * calculée ici, en fractions exactes. Le fichier est autonome : on le lance directement avec Node.
 *
 * Huit gabarits, dans l'ordre de la leçon : loi interne ; commutative, associative ; neutre et symétrique ; groupe ou non ;
 * sous-groupe ; homomorphisme ; transport ; une loi comme au bac. Niveaux 1, 1, 1, 2, 2, 2, 3, 3.
 * Un tirage est refait quand un leurre égale la bonne réponse. La loi de la question à rédiger (2024 normale) n'est jamais tirée.
 * Capacités : cadre 2025, maths-sm 2.4.1 à 2.4.6.
 */
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const F = (n, d = 1) => { const g = pgcd(n, d) || 1, s = d < 0 ? -1 : 1; return [(s * n) / g, (s * d) / g]; };
const plusF = (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), num = (a) => a[0] / a[1];
const tx = (a) => { const q = Array.isArray(a) ? a : F(a); return `${q[0] < 0 ? "-" : ""}${q[1] === 1 ? Math.abs(q[0]) : `\\dfrac{${Math.abs(q[0])}}{${q[1]}}`}`; };
/** « + 3 », « - 3 », rien pour 0 */
const sg = (v) => { const q = Array.isArray(v) ? v : F(v); return q[0] === 0 ? "" : q[0] < 0 ? ` - ${tx([-q[0], q[1]])}` : ` + ${tx(q)}`; };
const par = (v) => (v < 0 ? `(${v})` : `${v}`);
const co = (k) => (k === 1 ? "" : k === -1 ? "-" : `${k}`);
const D = (s) => `$${s}$`;
const T = { abs: 0.01 };
const qcm = (h, q, bonne, fautes) => ({ type: "qcm", q, options: h.melange([{ t: bonne[0], ok: true, fb: bonne[1] }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) });
const nombre = (q, reponse, indice, pieges) => ({
  type: "nombre", q, reponse, tol: T, indice,
  pieges: pieges.filter(([v], i) => Math.abs(v - reponse) > 0.02 && !pieges.slice(0, i).some(([w]) => Math.abs(w - v) <= 0.02)).map(([v, fb, erreur]) => ({ v, fb, erreur })),
});
const FRAC = " (tu peux écrire une fraction, comme 5/7)";
const EST = ["on ne sort pas de l’ensemble", "couple pris hors de l’ensemble", "ensemble qui n’est pas stable"];

/* ---------- 1. les lois qui sortent de l'ensemble ---------- */
const couple = (a, b) => D(`(${a}\\,;\\,${b})`);
function cas1(h) {
  const k = h.int(2, 9), a = h.int(1, 6), b = a + h.int(1, 7);
  return h.pick([
    () => ({ E: "\\mathbb{N}", loi: "la soustraction", bon: [a, b], calc: `${a} - ${b} = ${a - b}`, dedans: [b, a], c2: `${b} - ${a} = ${b - a}`, dehors: [-a, b], qui: `$-${a}$`,
      sont: ["\\mathbb{Z}", "La différence de deux entiers relatifs est un entier relatif."], non: [["\\mathbb{N}^*", "$1 - 2 = -1$ n’est pas dans $\\mathbb{N}^*$."], ["\\mathbb{R}_+", "$1 - 2 = -1$ n’est pas positif."]] }),
    () => { const d = h.int(2, 5), m = h.int(2, 6); return { E: "\\mathbb{Z}^*", loi: "la division", bon: [d * m + 1, d], calc: `\\dfrac{${d * m + 1}}{${d}}\\ \\text{n’est pas entier}`, dedans: [d * m, d], c2: `\\dfrac{${d * m}}{${d}} = ${m}`, dehors: [0, d], qui: "$0$",
      sont: ["\\mathbb{Q}^*", "Le quotient de deux rationnels non nuls est un rationnel non nul."], non: [["\\mathbb{N}^*", "$1 \\div 2$ n’est pas un entier."], ["\\mathbb{Z}", "On ne divise pas par $0$, et $1 \\div 2$ n’est pas un entier."]] }; },
    () => ({ E: `\\mathbb{R} - \\{${k}\\}`, loi: "l’addition", bon: [k + a, -a], calc: `${k + a} + (-${a}) = ${k}`, dedans: [k + a, -a - 1], c2: `${k + a} + (${-a - 1}) = ${k - 1}`, dehors: [k, -a], qui: `$${k}$`,
      sont: ["\\mathbb{Z}", "La somme de deux entiers relatifs est un entier relatif."], non: [["\\mathbb{R}^*", "$1 + (-1) = 0$ n’est pas dans $\\mathbb{R}^*$."], ["\\{-1\\,;\\,0\\,;\\,1\\}", "$1 + 1 = 2$ n’est pas dans cet ensemble."]] }),
    () => ({ E: `\\mathbb{R} - \\{${k}\\}`, loi: "la multiplication", bon: [2 * k, "\\frac{1}{2}"], calc: `${2 * k} \\times \\dfrac{1}{2} = ${k}`, dedans: [2 * k + 2, "\\frac{1}{2}"], c2: `${2 * k + 2} \\times \\dfrac{1}{2} = ${k + 1}`, dehors: [k, "\\frac{1}{2}"], qui: `$${k}$`,
      sont: ["\\mathbb{R}^*", "Le produit de deux réels non nuls n’est pas nul."], non: [["\\mathbb{R}_-", "$(-1) \\times (-2) = 2$ n’est pas négatif."], ["\\{0\\,;\\,1\\,;\\,2\\}", "$2 \\times 2 = 4$ n’est pas dans cet ensemble."]] }),
  ])();
}
/* ---------- 4. l'exigence qui tombe la première ---------- */
const EX4 = ["la loi n’est pas interne", "la loi n’est pas associative", "il n’y a pas d’élément neutre", "un élément n’a pas de symétrique"];
const NONS = [
  ["(\\mathbb{Z}^*, \\times)", 3, "Le neutre est $1$, mais $2$ n’a pas d’inverse entier."],
  ["(\\mathbb{N}, +)", 3, "Le neutre est $0$, mais l’opposé de $1$ n’est pas dans $\\mathbb{N}$."],
  ["(\\mathbb{C}, \\times)", 3, "Le neutre est $1$, mais $0$ n’a pas d’inverse."],
  ["(]0\\,;\\,1], \\times)", 3, "Le neutre est $1$, mais l’inverse de $\\frac{1}{2}$ est $2$ : il est hors de l’ensemble."],
  ["(\\mathbb{N}^*, +)", 2, "Le neutre de $+$ est $0$, et il n’est pas dans $\\mathbb{N}^*$."],
  ["(2\\mathbb{Z}, \\times)", 2, "$2\\mathbb{Z}$ est l’ensemble des entiers pairs. Le neutre de $\\times$ est $1$, et $1$ n’est pas pair."],
  ["(\\mathbb{Z}, -)", 1, "$(3 - 2) - 1 = 0$, mais $3 - (2 - 1) = 2$."],
  ["(\\mathbb{Q}^*, \\div)", 1, "$(8 \\div 4) \\div 2 = 1$, mais $8 \\div (4 \\div 2) = 4$."],
  ["(\\mathbb{R}^*, +)", 0, "$1 + (-1) = 0$ n’est pas dans $\\mathbb{R}^*$."],
  ["(\\mathbb{R}^*_-, \\times)", 0, "Le produit de deux nombres négatifs est positif."],
];
const OUIS = [["(\\mathbb{Z}, +)", "la loi est interne et associative, le neutre est $0$, et l’opposé d’un entier est un entier"], ["(\\mathbb{Q}^*, \\times)", "la loi est interne et associative, le neutre est $1$, et l’inverse d’un rationnel non nul est un rationnel non nul"], ["(\\mathbb{R}^*_+, \\times)", "la loi est interne et associative, le neutre est $1$, et l’inverse d’un réel strictement positif l’est aussi"], ["(2\\mathbb{Z}, +)", "la loi est interne et associative, le neutre est $0$, et l’opposé d’un nombre pair est pair"], ["(\\mathbb{C}^*, \\times)", "la loi est interne et associative, le neutre est $1$, et l’inverse d’un complexe non nul est un complexe non nul"]];

export const EXERCICES = [
  {
    id: "interne", titre: "La loi reste-t-elle dans l’ensemble ?", niveau: 1, filieres: ["SM"], capacites: ["maths-sm 2.4.1"], erreurs: EST,
    gen(h) {
      const c = cas1(h), autres = c.non;
      return {
        enonce: `On considère l’ensemble $${c.E}$ et ${c.loi}.`,
        questions: [
          qcm(h, `Quel couple prouve que ${c.loi} n’est pas interne dans $${c.E}$ ?`, [couple(...c.bon), `Oui : les deux nombres sont dans l’ensemble, et $${c.calc}$.`], [
            [couple(...c.dedans), `$${c.c2}$ est encore dans l’ensemble : ce couple ne prouve rien.`, EST[0]],
            [couple(...c.dehors), `${c.qui} n’est pas dans l’ensemble : on n’a pas le droit de le choisir.`, EST[1]]]),
          qcm(h, `Et dans lequel de ces ensembles ${c.loi} est-elle interne ?`, [D(c.sont[0]), `Oui : ${c.sont[1][0].toLowerCase()}${c.sont[1].slice(1)}`], autres.map(([t, fb]) => [D(t), fb, EST[2]])),
        ],
        correction: [
          { t: `Le couple ${couple(...c.bon)} est formé de deux éléments de $${c.E}$.` },
          { tex: c.calc, r: "Le résultat n’est pas dans l’ensemble : un seul couple suffit, la loi n’est pas interne." },
          { t: `Dans $${c.sont[0]}$, elle l’est. ${c.sont[1]}` },
        ],
      };
    },
  },
  {
    id: "proprietes", titre: "Commutative ? Associative ?", niveau: 1, filieres: ["SM"], capacites: ["maths-sm 2.4.1"],
    erreurs: ["commutative et associative confondues", "ordre des deux nombres échangé", "parenthèses déplacées", "constante ou coefficient oublié", "propriété affirmée sans vérification"],
    gen(h) {
      const genre = h.pick(["k", "x", "c", "p"]), k = h.int(2, 4), a = h.int(1, 4), b = a + h.int(1, 3), c = b + h.int(1, 3);
      const f = { k: (x, y) => k * x + k * y, x: (x, y) => x + k * y, c: (x, y) => x + y + k, p: (x) => x }[genre];
      const loi = { k: `${k}x + ${k}y`, x: `x + ${k}y`, c: `x + y + ${k}`, p: "x" }[genre];
      const pose = (x, y) => ({ k: `${k} \\times ${x} + ${k} \\times ${y}`, x: `${x} + ${k} \\times ${y}`, c: `${x} + ${y} + ${k}`, p: `${x}` }[genre]);
      const g = f(f(a, b), c), d = f(a, f(b, c));
      const O = ["commutative, mais pas associative", "associative, mais pas commutative", "ni commutative, ni associative", "à la fois commutative et associative"];
      const bon = { k: 0, x: 2, c: 3, p: 1 }[genre], pq = {
        k: "l’ordre ne change rien, mais les parenthèses changent le résultat", x: `$1 * 0 = 1$ et $0 * 1 = ${k}$ : l’ordre compte, et les parenthèses aussi`, c: `l’ordre ne change rien, et on trouve toujours $x + y + z + ${2 * k}$`, p: "$1 * 0 = 1$ et $0 * 1 = 0$, mais on trouve toujours $x$, où que soient les parenthèses" }[genre];
      const fbs = ["Vérifie les parenthèses avec des lettres, et l’ordre avec $x * y$ et $y * x$.", "Commutative : on échange les nombres. Associative : on déplace les parenthèses.", "Compare $x * y$ et $y * x$, puis $(x * y) * z$ et $x * (y * z)$.", "Compare tes deux résultats, puis compare $x * y$ et $y * x$."];
      return {
        enonce: `Sur $\\mathbb{R}$, on définit la loi $*$ par \${x * y} = ${loi}$.`,
        questions: [
          nombre(`Calcule $${a} * ${b}$.`, f(a, b), "Remplace $x$ par le premier nombre et $y$ par le second.", [[f(b, a), "Tu as échangé les deux nombres : ici, l’ordre compte.", "ordre des deux nombres échangé"], [a + b, "Tu as fait une simple addition : relis la formule de la loi.", "constante ou coefficient oublié"]]),
          nombre(`Calcule $(${a} * ${b}) * ${c}$.`, g, "Commence par la parenthèse, puis compose le résultat avec le troisième nombre.", [[d, "Tu as déplacé les parenthèses : commence par les deux premiers nombres.", "parenthèses déplacées"], [a + b + c, "Tu as fait une simple addition : relis la formule de la loi.", "constante ou coefficient oublié"]]),
          nombre(`Calcule $${a} * (${b} * ${c})$.`, d, "Commence par la parenthèse : c’est le second nombre.", [[g, "Tu as déplacé les parenthèses : commence par les deux derniers nombres.", "parenthèses déplacées"], [a + b + c, "Tu as fait une simple addition : relis la formule de la loi.", "constante ou coefficient oublié"]]),
          qcm(h, "La loi $*$ est…", [O[bon], `Oui : ${pq}.`], O.map((t, i) => [t, fbs[i], bon + i === 1 ? "commutative et associative confondues" : "propriété affirmée sans vérification"]).filter((_, i) => i !== bon)),
        ],
        correction: [
          ...(genre === "p" ? [{ t: "$x * y = x$ : le résultat est toujours le premier nombre." }] : []),
          { tex: genre === "p" ? `${a} * ${b} = ${a}` : `${a} * ${b} = ${pose(a, b)} = ${f(a, b)}` },
          { tex: genre === "p" ? `(${a} * ${b}) * ${c} = ${a} * ${c} = ${a}` : `${f(a, b)} * ${c} = ${pose(f(a, b), c)} = ${g}`, r: `C’est $(${a} * ${b}) * ${c}$.` },
          ...(genre === "p" ? [] : [{ tex: `${b} * ${c} = ${pose(b, c)} = ${f(b, c)}` }]),
          { tex: genre === "p" ? `${a} * (${b} * ${c}) = ${a} * ${b} = ${a}` : `${a} * ${f(b, c)} = ${pose(a, f(b, c))} = ${d}`, r: `C’est $${a} * (${b} * ${c})$. ${g === d ? "Le même résultat : ce n’est qu’un exemple, il faut des lettres pour conclure." : "Deux résultats différents : la loi n’est pas associative."}` },
          ...(genre === "c" ? [{ tex: `(x * y) * z = (x + y + ${k}) + z + ${k}` }, { tex: `x * (y * z) = x + (y + z + ${k}) + ${k}`, r: `Les deux valent $x + y + z + ${2 * k}$, pour tous $x$, $y$, $z$ : la loi est associative. Et $x * y = y * x$ : elle est commutative.` }]
            : genre === "p" ? [{ tex: "(x * y) * z = x * z = x", r: "Pour tous $x$, $y$, $z$." }, { tex: "x * (y * z) = x", r: "Le même résultat : la loi est associative. Mais $1 * 0 = 1$ et $0 * 1 = 0$ : elle n’est pas commutative." }]
            : genre === "k" ? [{ tex: `${loi} = ${k}y + ${k}x`, r: "Pour tous $x$ et $y$ : la loi est commutative." }]
            : [{ tex: `1 * 0 = 1 \\quad\\text{et}\\quad 0 * 1 = ${k}`, r: "Un seul couple suffit : la loi n’est pas commutative." }]),
        ],
      };
    },
  },
  {
    id: "neutre-symetrique", titre: "Le neutre, puis un symétrique", niveau: 1, filieres: ["SM"], capacites: ["maths-sm 2.4.1", "maths-sm 2.4.3"],
    erreurs: ["neutre de × ou de + pris d’office", "symétrique confondu avec le neutre", "inverse ou opposé pris pour le symétrique", "valeur exclue prise pour le neutre", "second membre 1 ou 0 au lieu du neutre", "signe inversé"],
    gen(h) {
      const N = this.erreurs;
      if (h.int(0, 2) === 0) {
        const c = h.pick([-7, -6, -4, -3, 2, 3, 4, 6, 8]); let s; do s = h.int(-6, 7); while (s === -c || s === 0 || s === -2 * c);
        const e = -c, r = -s - 2 * c;
        return {
          enonce: `Sur $\\mathbb{R}$, la loi $*$ est définie par \${x * y} = x + y${sg(c)}$. Elle est commutative.`,
          questions: [
            nombre("Quel est l’élément neutre $e$ ?", e, "Écris $x * e = x$, puis résous.", [[0, "$0$ est le neutre de $+$. Ici, la formule contient un terme de plus.", N[0]], [1, "$1$ est le neutre de $\\times$, pas de cette loi.", N[0]], [c, "Attention au signe : $e$ doit annuler la constante.", N[5]]]),
            nombre(`Quel est le symétrique de $${s}$ ?`, r, `Écris $${s} * y = e$, avec la valeur de $e$ que tu as trouvée.`, [[-s, "C’est l’opposé, le symétrique pour $+$. Ici, le résultat doit être le neutre de $*$.", N[2]], [e, "C’est le neutre. On cherche l’élément qui redonne ce neutre.", N[1]], [-s - c, "Tu as résolu avec $0$ dans le second membre : il faut y mettre $e$.", N[4]]]),
          ],
          correction: [
            { tex: `x + e${sg(c)} = x \\iff e = ${e}`, r: "La loi est commutative : un seul côté suffit." },
            { tex: `${s} + y${sg(c)} = ${e} \\iff y = ${r}`, r: "Le second membre est le neutre, pas $0$." },
          ],
        };
      }
      let a, k, s, e, y;
      do { a = h.pick([-4, -3, -2, 2, 3, 4, 5]); k = h.pick([1, 1, 2, 3, -1, -2]); s = a + h.pick([-3, -2, 2, 3, 4]); e = plusF(F(a), F(1, k)); y = plusF(F(a), F(1, k * k * (s - a))); } while (num(e) === 0 || num(e) === 1 || num(e) === s || s === 0);
      const u = `x${sg(-a)}`, v = `y${sg(-a)}`;
      return {
        enonce: `Sur $\\mathbb{R} - \\{${a}\\}$, la loi $*$ est définie par \${x * y} = ${co(k)}(${u})(${v})${sg(a)}$. Elle est interne et commutative.`,
        questions: [
          nombre(`Quel est l’élément neutre $e$ ?${FRAC}`, num(e), `Écris $x * e = x$, puis ${a > 0 ? `retranche $${a}$` : `ajoute $${-a}$`} aux deux membres.`, [[1, "$1$ est le neutre de $\\times$, pas de cette loi.", N[0]], [0, "$0$ est le neutre de $+$, pas de cette loi.", N[0]], [a, `$${a}$ n’est pas dans l’ensemble : ce ne peut pas être le neutre.`, N[3]]]),
          nombre(`Quel est le symétrique de $${s}$ ?${FRAC}`, num(y), `Écris $${s} * y = e$, avec la valeur de $e$ que tu as trouvée.`, [[1 / s, "C’est l’inverse, le symétrique pour $\\times$. Ici, le résultat doit être le neutre de $*$.", N[2]], [-s, "C’est l’opposé, le symétrique pour $+$.", N[2]], [num(e), "C’est le neutre. On cherche l’élément qui redonne ce neutre.", N[1]], [a + (1 - a) / (k * (s - a)), "Tu as résolu avec $1$ dans le second membre : il faut y mettre $e$.", N[4]]]),
        ],
        correction: [
          { tex: `${co(k)}(${u})(e${sg(-a)}) = ${u}`, r: `On écrit $x * e = x$. La loi est commutative : un seul côté suffit. Comme $x \\neq ${a}$, on divise par $${u}$.` },
          { tex: `${k === 1 ? "" : co(k)}${k === 1 ? `e${sg(-a)}` : `(e${sg(-a)})`} = 1 \\iff e = ${tx(e)}`, r: `Ce nombre n’est pas $${a}$ : il est dans l’ensemble.` },
          { tex: `${co(k * (s - a))}(${v})${sg(a)} = ${tx(e)}`, r: `On écrit $${s} * y = e$.` },
          { tex: `${co(k * (s - a))}(${v}) = ${tx(F(1, k))}`, r: `On ${a > 0 ? `retranche $${a}$` : `ajoute $${-a}$`}.` },
          { tex: `${v} = ${tx(F(1, k * k * (s - a)))} \\iff y = ${tx(y)}`, r: `On divise par $${k * (s - a)}$. Ce nombre n’est pas $${a}$ : il est dans l’ensemble.` },
        ],
      };
    },
  },
  {
    id: "groupe-ou-non", titre: "Groupe ou non ?", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.4.2"],
    erreurs: ["exigence du groupe mal repérée", "groupe déclaré sans vérifier les quatre exigences"],
    gen(h) {
      const L = h.melange(NONS), x = L[0], o = h.pick(OUIS), D2 = L.slice(1).filter((n) => n[0].split(",")[0] !== o[0].split(",")[0]).slice(0, 2);
      const dit = (i) => i > x[1] ? "Reprends la liste depuis le début : une exigence placée plus haut tombe déjà." : ["Compose deux éléments quelconques : on reste toujours dans l’ensemble.", "Ici, on peut déplacer les parenthèses sans changer le résultat : cette exigence tient.", "Il y a un neutre, et il est dans l’ensemble."][i];
      return {
        enonce: "Pour savoir si un couple est un groupe, on vérifie dans l’ordre : la loi est interne, elle est associative, il y a un neutre, chaque élément a un symétrique. ($2\\mathbb{Z}$ : les entiers pairs ; $\\mathbb{R}^*_-$ : les réels strictement négatifs.)",
        questions: [
          qcm(h, `$${x[0]}$ n’est pas un groupe. Dans cet ordre, qu’est-ce qui tombe en premier ?`, [EX4[x[1]], `Oui. ${x[2]}`], EX4.map((t, i) => [t, dit(i), "exigence du groupe mal repérée"]).filter((_, i) => i !== x[1])),
          qcm(h, "Lequel de ces couples est un groupe ?", [D(o[0]), `Oui : ${o[1]}.`], D2.map((n) => [D(n[0]), n[2], "groupe déclaré sans vérifier les quatre exigences"])),
        ],
        correction: [{ t: `$${x[0]}$ : ${EX4[x[1]]}. ${x[2]}` }, { t: `$${o[0]}$ est un groupe commutatif : ${o[1]}.` }, ...D2.map((n) => ({ t: `$${n[0]}$ : ${EX4[n[1]]}. ${n[2]}` }))],
      };
    },
  },
  {
    id: "sous-groupe", titre: "La ligne décisive d’un sous-groupe", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.4.6", "maths-sm 2.4.4"],
    erreurs: ["stabilité prise pour le critère", "condition d’appartenance fausse", "partie sans symétriques prise pour un sous-groupe", "partie sans neutre prise pour un sous-groupe"],
    gen(h) {
      const N = this.erreurs, k = h.pick([3, 5, 6, 7, 10]), d = h.pick([2, 3, 5]);
      const G = h.pick([
        { H: `\\{${k}n\\ /\\ n \\in \\mathbb{Z}\\}`, g: "(\\mathbb{Z}, +)", el: `x = ${k}n,\\ y = ${k}m`, bon: `x - y = ${k}(n - m),\\ n - m \\in \\mathbb{Z}`, st: `x + y = ${k}(n + m),\\ n + m \\in \\mathbb{Z}`, ko: `x - y = ${k}(n - m),\\ n - m \\in \\mathbb{N}`, noms: "n, m", nv: `0 = ${k} \\times 0`, op: "l’opposé", add: 1 },
        { H: `\\{${k}^n\\ /\\ n \\in \\mathbb{Z}\\}`, g: "(\\mathbb{R}^*, \\times)", el: `x = ${k}^n,\\ y = ${k}^m`, bon: `x \\times \\frac{1}{y} = ${k}^{n - m},\\ n - m \\in \\mathbb{Z}`, st: `x \\times y = ${k}^{n + m},\\ n + m \\in \\mathbb{Z}`, ko: `x \\times \\frac{1}{y} = ${k}^{n - m},\\ n - m \\in \\mathbb{N}`, noms: "n, m", nv: `1 = ${k}^0`, op: "l’inverse", add: 0 },
        { H: `\\{n + m\\sqrt{${d}}\\ /\\ (n, m) \\in \\mathbb{Z}^2\\}`, g: "(\\mathbb{R}, +)", el: `x = n + m\\sqrt{${d}},\\ y = p + q\\sqrt{${d}}`, bon: `x - y = (n - p) + (m - q)\\sqrt{${d}},\\ (n - p,\\, m - q) \\in \\mathbb{Z}^2`, st: `x + y = (n + p) + (m + q)\\sqrt{${d}},\\ (n + p,\\, m + q) \\in \\mathbb{Z}^2`, ko: `x - y = (n - p) + (m - q)\\sqrt{${d}},\\ (n - p,\\, m - q) \\in \\mathbb{N}^2`, noms: "n, m, p, q", nv: `0 = 0 + 0\\sqrt{${d}}`, op: "l’opposé", add: 1 },
        { H: `\\left\\{\\begin{pmatrix} n & ${k}m \\\\ m & n \\end{pmatrix}\\ /\\ (n, m) \\in \\mathbb{Z}^2\\right\\}`, g: "(M_2(\\mathbb{R}), +)", el: "x = M(n, m),\\ y = M(p, q)", bon: "x - y = M(n - p,\\, m - q),\\ (n - p,\\, m - q) \\in \\mathbb{Z}^2", st: "x + y = M(n + p,\\, m + q),\\ (n + p,\\, m + q) \\in \\mathbb{Z}^2", ko: "x - y = M(n - p,\\, m - q),\\ (n - p,\\, m - q) \\in \\mathbb{N}^2", noms: "n, m, p, q", nv: "M(0, 0)\\ \\text{est la matrice nulle}", op: "l’opposée", add: 1, mat: 1 },
      ]);
      const Q2 = G.add
        ? { g: "(\\mathbb{R}^*, \\times)", bon: h.pick([["\\{-1\\,;\\,1\\}", "$1$ y est, le produit y reste, et chacun est son propre inverse"], [`\\{${k}^n\\ /\\ n \\in \\mathbb{Z}\\}`, `$1 = ${k}^0$ y est, et le quotient de deux puissances de $${k}$ est une puissance de $${k}$`]]), f: [[`\\{${k}^n\\ /\\ n \\in \\mathbb{N}\\}`, `L’inverse de $${k}$ n’est pas dans cette partie.`, N[2]], [`\\{-${k}\\,;\\,${k}\\}`, "Le neutre $1$ n’est pas dans cette partie.", N[3]]] }
        : { g: "(\\mathbb{Z}, +)", bon: [`\\{${k}n\\ /\\ n \\in \\mathbb{Z}\\}`, `la différence de deux multiples de $${k}$ est un multiple de $${k}$`], f: [[`\\{${k}n\\ /\\ n \\in \\mathbb{N}\\}`, `L’opposé de $${k}$ n’est pas dans cette partie.`, N[2]], [`\\{${k}n + 1\\ /\\ n \\in \\mathbb{Z}\\}`, "Le neutre $0$ n’est pas dans cette partie.", N[3]]] };
      return {
        enonce: `Soit $H = ${G.H}$${G.mat ? ", dont on note les éléments $M(n, m)$" : ""}. On veut montrer que $H$ est un sous-groupe de $${G.g}$. ${G.mat ? "On additionne deux matrices case par case, et $(M_2(\\mathbb{R}), +)$ est un groupe, de neutre la matrice nulle. " : ""}$H$ n’est pas vide. On prend $${G.el}$ dans $H$, avec $${G.noms} \\in \\mathbb{Z}$.`,
        questions: [
          qcm(h, "Quelle ligne termine la preuve ?", [D(G.bon), `Oui : on compose $x$ avec ${G.op} de $y$, et la condition d’appartenance est vérifiée.`], [
            [D(G.st), `C’est la stabilité seule. Le critère compose $x$ avec ${G.op} de $y$.`, N[0]],
            [D(G.ko), "Une différence d’entiers peut être négative : elle est dans $\\mathbb{Z}$, pas toujours dans $\\mathbb{N}$.", N[1]],
            [D(G.st.replace("\\mathbb{Z}", "\\mathbb{N}")), `Le critère compose $x$ avec ${G.op} de $y$. Et les entiers de $H$ peuvent être négatifs.`, N[0]]]),
          qcm(h, `Laquelle de ces parties est un sous-groupe de $${Q2.g}$ ?`, [D(Q2.bon[0]), `Oui : ${Q2.bon[1]}.`], Q2.f.map(([t, fb, e]) => [D(t), fb, e])),
        ],
        correction: [
          { tex: G.nv, r: `$H$ est une partie de $${G.g.slice(1).split(",")[0]}$, et elle n’est pas vide : elle contient le neutre.` },
          ...G.bon.split(",\\ ").map((t, i) => ({ tex: t, r: i ? "La condition qui définit $H$ est vérifiée." : `On compose $x$ avec ${G.op} de $y$.` })),
          { t: `Donc $H$ est un sous-groupe de $${G.g}$.` },
          { t: `Et $${Q2.bon[0]}$ est un sous-groupe de $${Q2.g}$ : ${Q2.bon[1]}.` },
        ],
      };
    },
  },
  {
    id: "homomorphisme", titre: "Montrer que φ est un homomorphisme", niveau: 2, filieres: ["SM"], capacites: ["maths-sm 2.4.5"],
    erreurs: ["loi de départ gardée à l’arrivée", "constante de la loi oubliée", "image prise pour l’antécédent", "antécédent cherché dans le mauvais sens", "neutre repris sans passer par φ", "signe de la constante inversé", "image d’un autre élément que le neutre"],
    gen(h) {
      const N = this.erreurs;
      if (h.int(0, 1)) {
        let a, y0; do { a = h.pick([-5, -4, -2, 2, 4, 5, 6]); y0 = a + h.pick([-4, -3, 2, 3, 5]); } while (y0 === 0 || y0 === -a);
        const p = `X${sg(a)}`, q = `Y${sg(a)}`, m = sg(-a);
        return {
          enonce: `Sur $\\mathbb{R} - \\{${a}\\}$, on pose \${x * y} = (x${m})(y${m})${sg(a)}$. Soit $\\varphi$ l’application définie sur $\\mathbb{R}^*$ par $\\varphi(X) = ${p}$. On veut montrer que $\\varphi$ est un homomorphisme de $(\\mathbb{R}^*, \\times)$ vers $(\\mathbb{R} - \\{${a}\\}, *)$.`,
          questions: [
            qcm(h, "Comment commence le calcul de $\\varphi(X) * \\varphi(Y)$ ?", [D(`(${p}${m})(${q}${m})${sg(a)}`), "Oui : on applique la loi $*$ aux deux images."], [
              [D(`(${p})(${q})`), "Tu as multiplié. À l’arrivée, la loi est $*$, avec sa propre formule.", N[0]], [D(`(${p})(${q})${sg(a)}`), `Il manque le $${m.trim()}$ de la loi dans chaque facteur : $x * y = (x${m})(y${m})${sg(a)}$, avec $x = ${p}$.`, N[1]],
              [D(`(${p}${sg(a)})(${q}${sg(a)})${sg(a)}`), `Relis la formule de $*$ : chaque facteur est $x${m}$, pas $x${sg(a)}$.`, N[5]]]),
            nombre(`Quel est l’antécédent de $${y0}$ par $\\varphi$ ?`, y0 - a, `Résous $\\varphi(X) = ${y0}$.`, [[y0 + a, "Tu as calculé l’image. On cherche $X$ tel que $\\varphi(X)$ soit ce nombre.", N[2]], [a - y0, "Le signe est inversé : reprends l’équation.", N[3]]]),
            nombre("Quel est le neutre de la loi $*$ ?", 1 + a, "$\\varphi$ emporte le neutre de $(\\mathbb{R}^*, \\times)$.", [[1, "$1$ est le neutre de départ : prends son image par $\\varphi$.", N[4]], [0, "$0$ est le neutre de $+$. Au départ, la loi est $\\times$.", N[4]], [a, "Cette valeur n’est pas dans l’ensemble d’arrivée.", N[6]]]),
          ],
          correction: [
            { tex: `\\varphi(X) * \\varphi(Y) = (${p}${m})(${q}${m})${sg(a)}` },
            { tex: `= XY${sg(a)} = \\varphi(XY)`, r: "Pour tous $X$ et $Y$ de $\\mathbb{R}^*$ : $\\varphi$ est un homomorphisme." },
            { tex: `X${sg(a)} = ${y0} \\iff X = ${y0 - a}`, r: "Ce nombre n’est pas nul : il est bien dans $\\mathbb{R}^*$." },
            { tex: `y = X${sg(a)} \\iff X = y${m}`, r: `Avec des lettres : $X \\neq 0$ équivaut à $y \\neq ${a}$. Donc $\\varphi(\\mathbb{R}^*) = \\mathbb{R} - \\{${a}\\}$.` },
            { tex: `\\varphi(1) = ${1 + a}`, r: "Le neutre de départ est $1$ : son image est le neutre de $*$." },
          ],
        };
      }
      const k = h.pick([2, 3, 4, 5]), c = h.pick([-6, -4, -3, 2, 3, 5]); let t; do t = h.int(-4, 5); while (t === 0); const y0 = k * t - c;
      const p = `${k}X${sg(-c)}`, q = `${k}Y${sg(-c)}`;
      return {
        enonce: `Sur $\\mathbb{R}$, on pose \${x * y} = x + y${sg(c)}$. Soit $\\varphi$ l’application de $\\mathbb{R}$ vers $\\mathbb{R}$ définie par $\\varphi(X) = ${p}$. On veut montrer que $\\varphi$ est un homomorphisme de $(\\mathbb{R}, +)$ vers $(\\mathbb{R}, *)$.`,
        questions: [
          qcm(h, "Comment commence le calcul de $\\varphi(X) * \\varphi(Y)$ ?", [D(`(${p}) + (${q})${sg(c)}`), "Oui : on applique la loi $*$ aux deux images."], [
            [D(`(${p}) + (${q})`), "Tu as gardé l’addition. À l’arrivée, la loi est $*$, avec sa constante.", N[0]], [D(`${k}(X + Y)${sg(-c)}${sg(c)}`), "Chaque image porte sa constante : il y en a deux, pas une.", N[1]],
            [D(`(${p}) + (${q})${sg(-c)}`), `Relis la formule de $*$ : la constante de la loi est $${sg(c).trim()}$.`, N[5]]]),
          nombre(`Quel est l’antécédent de $${y0}$ par $\\varphi$ ?`, t, `Résous $\\varphi(X) = ${y0}$.`, [[k * y0 - c, "Tu as calculé l’image. On cherche $X$ tel que $\\varphi(X)$ soit ce nombre.", N[2]], [(y0 - c) / k, "Le signe de la constante est inversé en résolvant.", N[3]]]),
          nombre("Quel est le neutre de la loi $*$ ?", -c, "$\\varphi$ emporte le neutre de $(\\mathbb{R}, +)$.", [[0, "$0$ est le neutre de départ : prends son image par $\\varphi$.", N[4]], [1, "$1$ est le neutre de $\\times$. Au départ, la loi est $+$.", N[4]], [k - c, "C’est l’image de $1$. Au départ, la loi est $+$ : quel est son neutre ?", N[6]]]),
        ],
        correction: [
          { tex: `\\varphi(X) * \\varphi(Y) = (${p}) + (${q})${sg(c)}` },
          { tex: `= ${k}(X + Y)${sg(-c)} = \\varphi(X + Y)`, r: "Pour tous réels $X$ et $Y$ : $\\varphi$ est un homomorphisme." },
          { tex: `${p} = ${y0} \\iff X = ${t}` },
          { tex: `y = ${p} \\iff X = \\dfrac{y${sg(c)}}{${k}}`, r: "Avec des lettres : tout réel $y$ a un antécédent. Donc $\\varphi(\\mathbb{R}) = \\mathbb{R}$." },
          { tex: `\\varphi(0) = ${-c}`, r: "Le neutre de départ est $0$ : son image est le neutre de $*$." },
        ],
      };
    },
  },
  {
    id: "transport", titre: "Un groupe reçu par φ", niveau: 3, filieres: ["SM"], capacites: ["maths-sm 2.4.5", "maths-sm 2.4.4"],
    erreurs: ["neutre repris sans passer par φ", "symétrique repris sans passer par φ", "élément non ramené au départ", "image seulement incluse", "groupe de départ oublié", "image d’un autre élément que le neutre"],
    gen(h) {
      const N = this.erreurs, mul = h.int(0, 2) > 0;
      let k, b, X0; do { k = h.pick([1, 2, 3, 4]); b = h.pick([-5, -4, -3, 2, 3, 5]); X0 = h.pick(mul ? [2, 3, 4, 5, -2, -3] : [1, 2, 3, 4, -2, -3]); } while (k * X0 + b === 0 || (mul && k + b === 0) || k + b === 1);
      const y0 = k * X0 + b, e = mul ? k + b : b, s = mul ? plusF(F(k, X0), F(b)) : F(b - k * X0);
      const Dp = mul ? "\\mathbb{R}^*" : "\\mathbb{R}", gp = mul ? "(\\mathbb{R}^*, \\times)" : "(\\mathbb{R}, +)", E = mul ? `\\mathbb{R} - \\{${b}\\}` : "\\mathbb{R}";
      return {
        enonce: `Une loi $*$ est définie sur $E = ${E}$. On ne donne pas sa formule. On sait que l’application $\\varphi$, définie sur $${Dp}$ par $\\varphi(X) = ${co(k)}X${sg(b)}$, est un homomorphisme de $${gp}$ vers $(E, *)$.`,
        questions: [
          nombre("Quel est l’élément neutre de $(E, *)$ ?", e, `Quel est le neutre de $${gp}$ ? Prends son image.`, [[1, "Ce n’est pas le neutre de $*$ : on passe par $\\varphi$.", N[0]], [0, "Ce n’est pas le neutre de $*$ : on passe par $\\varphi$.", N[0]], [mul ? b : k + b, `Tu as pris l’image de $${mul ? 0 : 1}$. Quel est le neutre de $${gp}$ ?`, N[5]]]),
          nombre(`Quel est le symétrique de $${y0}$ dans $(E, *)$ ?${mul ? FRAC : ""}`, num(s), `Trouve d’abord $X$ tel que $\\varphi(X) = ${y0}$.`, [[1 / y0, "C’est l’inverse pour $\\times$. La loi de $E$ est $*$.", N[1]], [-y0, "C’est l’opposé pour $+$. La loi de $E$ est $*$.", N[1]], [mul ? 1 / X0 : -X0, "C’est le symétrique au départ. Il reste à prendre son image.", N[1]], [mul ? k / y0 + b : b - k * y0, `Tu as cherché le symétrique de $${y0}$ au départ. Il fallait d’abord son antécédent.`, N[2]]]),
          qcm(h, "On veut écrire : « donc $(E, *)$ est un groupe commutatif ». Quels faits faut-il citer, en plus de l’homomorphisme ?", [`$${gp}$ est un groupe commutatif, et $\\varphi(${Dp}) = E$`, "Oui : le groupe de départ, l’homomorphisme, l’image. Trois faits, puis « donc »."], [
            [`$${gp}$ est un groupe commutatif, et $\\varphi(${Dp}) \\subset E$`, "L’inclusion ne suffit pas : des éléments de $E$ pourraient ne pas être atteints.", N[3]],
            [`$*$ est une loi interne dans $E$, et $\\varphi(${Dp}) = E$`, "Il manque la structure de départ : sans elle, $\\varphi$ n’a rien à emporter.", N[4]]]),
        ],
        correction: [
          { tex: `y = ${co(k)}X${sg(b)} \\iff X = ${k === 1 ? `y${sg(-b)}` : `\\dfrac{y${sg(-b)}}{${k}}`}`, r: mul ? `Et $X \\neq 0$ équivaut à $y \\neq ${b}$ : donc $\\varphi(\\mathbb{R}^*) = E$.` : "Tout réel $y$ a un antécédent : donc $\\varphi(\\mathbb{R}) = E$." },
          { tex: `\\varphi(${mul ? 1 : 0}) = ${e}`, r: `Le neutre de $${gp}$ est $${mul ? 1 : 0}$ : son image est le neutre de $(E, *)$.` },
          { tex: `\\varphi(X) = ${y0} \\iff X = ${X0}`, r: "On ramène l’élément au départ." },
          { tex: `\\varphi\\left(${mul ? tx(F(1, X0)) : -X0}\\right) = ${tx(s)}`, r: `Le symétrique de $${X0}$ au départ est $${mul ? tx(F(1, X0)) : -X0}$ : on prend son image.` },
          { t: `$${gp}$ est un groupe commutatif, $\\varphi$ est un homomorphisme et $\\varphi(${Dp}) = E$, donc $(E, *)$ est un groupe commutatif.` },
        ],
      };
    },
  },
  {
    id: "type-bac", titre: "Une loi sur ℂ, comme au bac", niveau: 3, filieres: ["SM"], capacites: ["maths-sm 2.4.1", "maths-sm 2.4.3"],
    erreurs: ["les deux nombres échangés", "puissance prise pour un produit", "neutre de × pris d’office", "neutre non vérifié", "exposant mal compté", "contre-exemple hors de l’ensemble", "contre-exemple avec le neutre", "signe oublié"],
    gen(h) {
      const N = this.erreurs; let n, c; do { n = h.int(2, 4); c = h.int(2, 5); } while (c === 2 && n === 2);
      const a = h.int(1, 4), xy = (m) => `-\\dfrac{x}{${m === 1 ? "y" : `y^{${m}}`}}`;
      return {
        enonce: `Sur $\\mathbb{C}$, on définit la loi $*$ par : $$(x + iy) * (x' + iy') = (xy' + y^{${n}}x') + iyy'$$ pour tous réels $x, y, x', y'$. Elle est associative. Soit $E$ l’ensemble des complexes $x + iy$ avec $y \\neq 0$ : il est stable pour $*$.`,
        questions: [
          nombre(`Calcule $${c}i * 1$.`, c ** n, "Le premier nombre donne $x$ et $y$, le second donne $x'$ et $y'$.", [[c, `C’est $1 * ${c}i$ : tu as échangé les deux nombres.`, N[0]], [c * n, `$y^{${n}}$ est une puissance, pas un produit par $${n}$.`, N[1]]]),
          qcm(h, "Quel est l’élément neutre de $(E, *)$ ?", ["$i$", "Oui : avec $x' = 0$ et $y' = 1$, on retrouve $x + iy$. Et de l’autre côté aussi."], [["$1$", "C’est le neutre de $\\times$. Ici, il n’est même pas dans $E$.", N[2]], ["$-i$", "Essaie : $(x + iy) * (-i)$ donne $-x - iy$. Tout change de signe.", N[3]]]),
          qcm(h, "Le symétrique de $x + iy$ a pour partie imaginaire $\\dfrac{1}{y}$. Quelle est sa partie réelle ?", [D(xy(n + 1)), `Oui : $\\dfrac{x}{y} + y^{${n}}x' = 0$.`], [[D(xy(n)), "Tu as oublié le $\\dfrac{1}{y}$ qui vient de $xy'$.", N[4]], [D(xy(n + 1).slice(1)), "Tu as oublié le signe : $y^{" + n + "}x' = -\\dfrac{x}{y}$.", N[7]]]),
          qcm(h, "Quel couple montre que $(E, *)$ n’est pas commutatif ?", [D(`${a} + i\\ \\text{et}\\ ${c}i`), "Oui : les deux nombres sont dans $E$, et les deux résultats diffèrent."], [[D(`${a}\\ \\text{et}\\ ${c}i`), "Le premier nombre est réel : il n’est pas dans $E$.", N[5]], [D(`${a} + i\\ \\text{et}\\ i`), "L’un des deux est le neutre : on trouve le même résultat des deux côtés.", N[6]]]),
        ],
        correction: [
          { tex: `${c}i * 1 = 0 \\times 0 + ${c}^{${n}} \\times 1 = ${c ** n}`, r: `Ici $x = 0$, $y = ${c}$, $x' = 1$, $y' = 0$.` },
          { tex: "(x + iy) * i = x + iy", r: "Et $i * (x + iy) = x + iy$ : le neutre est $i$." },
          { tex: `\\dfrac{x}{y} + y^{${n}}x' = 0 \\iff x' = ${xy(n + 1)}`, r: "On compose $x + iy$ avec son symétrique : la partie réelle doit être nulle." },
          { tex: `-\\dfrac{x}{y^{${n + 1}}} \\times y + \\left(\\dfrac{1}{y}\\right)^{${n}} \\times x = 0`, r: "L’autre côté : la partie réelle est nulle aussi. Et la partie imaginaire vaut $\\dfrac{1}{y} \\times y = 1$ : on trouve $i$." },
          { tex: `(${a} + i) * ${c}i = ${a * c} + ${c}i` },
          { tex: `${c}i * (${a} + i) = ${a * c ** n} + ${c}i`, r: "Deux résultats différents, avec deux éléments de $E$." },
        ],
      };
    },
  },
];
