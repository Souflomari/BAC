// @ts-nocheck
/**
 * Les exercices de la leçon « La conductivité d’une solution » (V3). Format : voir modele.js.
 * Chaque réponse est calculée ici ; le vérificateur (scripts/pilotes-exercices.mjs) rejoue des centaines de tirages. Un
 * leurre qui retombe sur la bonne réponse, à deux tolérances près, est retiré du tirage (`pieges`) ;
 * `pres` : à une seule tolérance, pour la valeur que la copie affiche.
 *
 * Les conductivités « mesurées » d'un acide faible sont CALCULÉES à partir d'un pK_A de référence (4,75 éthanoïque, 3,75
 * méthanoïque, 4,2 benzoïque), puis arrondies à trois chiffres. Chaque valeur est arrondie comme elle est
 * AFFICHÉE avant de servir à la suivante : l'élève qui refait le calcul avec les nombres écrits retombe dessus.
 * Les solutions des sujets que l'élève traite dans la leçon (2010 N, 2013 R, 2015 N, 2019 N) sont exclues des tirages.
 *
 * Capacités : σ et G, pc-pc et pc-sm 2.2.2.1, pc-svt 2.2.4.1 ; τ, 2.2.1.5 et 2.2.3.5 ; pH, 2.2.1.3 et 2.2.3.3 ; K_A et pK_A,
 * 2.2.3.5 et 2.2.3.6, pc-svt 2.2.5.5 et 2.2.5.6.
 */
import { frTex, sciTex } from "./nombre.js";
import { L, sigma, kaDe, pk } from "../conductivite-outils.js";

const SIG = ["pc-pc 2.2.2.1", "pc-sm 2.2.2.1", "pc-svt 2.2.4.1"];
const TAU = ["pc-pc 2.2.1.5", "pc-sm 2.2.1.5", "pc-svt 2.2.3.5"];
const PH = ["pc-pc 2.2.1.3", "pc-sm 2.2.1.3", "pc-svt 2.2.3.3"];
const KA = ["2.2.3.5", "2.2.3.6"].flatMap((i) => [`pc-pc ${i}`, `pc-sm ${i}`, `pc-svt ${i.replace("2.2.3", "2.2.5")}`]);

function pieges(rep, tol, liste) {
  const seuil = tol.abs != null ? tol.abs : Math.abs(rep) * tol.rel, garde = [];
  for (const p of liste) {
    if (!Number.isFinite(p.v) || Math.abs(p.v - rep) <= (p.pres ? 1.05 : 2) * seuil) continue;
    if (garde.some((q) => Math.abs(q.v - p.v) <= (tol.abs != null ? tol.abs : Math.abs(q.v) * tol.rel))) continue;
    garde.push(p);
  }
  return garde;
}
function tire(f, ok) { let t = f(); for (let i = 0; i < 200 && !ok(t); i++) t = f(); return t; }
/** 3 % : une réponse arrondie à deux chiffres passe presque toujours ; un ion oublié change la valeur d'au moins 8 % */
const TOL = { rel: 0.03 }, TOLP = { abs: 0.06 };
/** les demis montent, malgré les flottants (0,01365 s'écrit 0,0137) */
const num = (x0, n = 3) => {
  const x = x0 * (1 + 1e-10);
  const a = Math.abs(x);
  if (a !== 0 && (a >= 1e4 || a < 1e-2)) return sciTex(x, n);
  return frTex(x, Math.max(0, n - 1 - Math.floor(Math.log10(a || 1))));
};
const arr = (x, n) => Number((x * (1 + 1e-10)).toPrecision(n));
const TROIS = " Donne trois chiffres significatifs.";
const m = (s) => `\\mathrm{${s}}`;
const U = { l: "\\ \\text{mol·L}^{-1}", v: "\\ \\text{mol·m}^{-3}", s: "\\ \\text{S·m}^{-1}", lam: "\\ \\text{S·m}^2\\text{·mol}^{-1}" };
const ION = { h3o: "H_3O^+", ho: "HO^-", cl: "Cl^-", na: "Na^+", hcoo: "HCOO^-", eth: "CH_3COO^-", benz: "C_6H_5COO^-" };
const lam = (...qs) => `<p>À 25 °C : ${qs.map((q) => `$\\lambda_{${m(ION[q])}} = ${num(L[q] * 1e3, 3)} \\times 10^{-3}${U.lam}$`).join(" ; ")}.</p>`;

/** des solutions d'électrolytes entièrement dissociés, un ion positif pour un ion négatif */
const SELS = [
  { de: "de chlorure de sodium", a: "na", b: "cl" },
  { de: "d’hydroxyde de sodium", a: "na", b: "ho" },
  { de: "d’acide chlorhydrique", a: "h3o", b: "cl" },
  { de: "d’éthanoate de sodium", a: "na", b: "eth" },
  { de: "de méthanoate de sodium", a: "na", b: "hcoo" },
];
const ACIDES = [
  { de: "d’acide éthanoïque", AH: "CH_3COOH", b: "eth", pka: 4.75, exclu: [20], cs: [2, 4, 5, 8, 10, 25, 40, 50] },
  { de: "d’acide méthanoïque", AH: "HCOOH", b: "hcoo", pka: 3.75, exclu: [5], cs: [2, 4, 8, 10, 20, 25, 40] },
  { de: "d’acide benzoïque", AH: "C_6H_5COOH", b: "benz", pka: 4.2, exclu: [1, 10], cs: [2, 4, 5, 8, 15, 20] },
];
/** un acide faible : C en mol·m⁻³, σ affichée à trois chiffres ; tout le reste part de cette σ */
function acideFaible(h) {
  const a = h.pick(ACIDES), C = h.pick(a.cs), CL = C / 1000, K = 10 ** -a.pka;
  const s = arr(1000 * ((-K + Math.sqrt(K * K + 4 * K * CL)) / 2) * (L.h3o + L[a.b]), 3);
  const c = arr(s / (L.h3o + L[a.b]), 3), tau = arr(c / C, 3), Ka = arr(kaDe(CL, tau), 3);
  return { a, C, CL, s, c, tau, pH: pk(c / 1000), K: Ka, pk: pk(Ka) };
}
const eqAcide = (a) => `$${m(a.AH)}+${m("H_2O")}\\rightleftarrows ${m(ION[a.b])}+${m("H_3O^+")}$`;
const NEGLIGE = "On néglige l’action des ions $\\mathrm{HO^-}$ sur la conductivité.";
const E = {
  unite: "concentration laissée en mol·L⁻¹ dans σ", spect: "un ion oublié", k: "G et σ confondues", inv: "relation prise à l’envers", dix: "10⁻³ des λ oublié",
  mol: "une molécule comptée", faible: "l’acide faible cru entièrement ionisé", ka: "C en mol·m⁻³ dans le pH ou $K_A$", nb: "nombre d’ions seul regardé", signe: "signe du coefficient perdu", vol: "volume oublié", carre: "carré de τ oublié", vite: "vitesse et conductance confondues", ligne: "première ligne fausse mal repérée",
  uni: "réponse dans la mauvaise unité", mix: "deux unités mélangées dans $\\tau$", log: "−log mal appliqué", tot: "un ion compté trop tôt", conv: "conversion fausse",
};

export const EXERCICES = [
  /* 1 : calculer σ */
  {
    id: "cd-sigma", titre: "Calculer la conductivité d’une solution", niveau: 1, capacites: SIG,
    erreurs: [E.uni, E.unite, E.inv, E.spect, E.dix, E.nb],
    gen(h) {
      const t = h.pick(SELS), C = h.pick([1.5, 2, 2.5, 3, 4, 5, 6, 8]), CL = C / 1000, s = sigma([[L[t.a], C], [L[t.b], C]]);
      const [p, q] = h.melange(SELS.filter((x) => x !== t && Math.abs(L[x.a] + L[x.b] - L[t.a] - L[t.b]) > 2e-3)).slice(0, 2);
      const tri = [t, p, q].map((x) => ({ x, l: L[x.a] + L[x.b] })).sort((a, b) => b.l - a.l);
      const ions = [...new Set([t, p, q].flatMap((x) => [x.a, x.b]))];
      return {
        enonce: `<p>On prépare une solution ${t.de}, de concentration $C = ${sciTex(CL, 2)}${U.l}$. Elle contient les ions $${m(ION[t.a])}$ et $${m(ION[t.b])}$, chacun à la concentration $C$.</p>${lam(...ions)}`,
        questions: [
          { type: "nombre", q: "Convertis $C$ en mol·m⁻³.", reponse: C, tol: TOL, unite: "mol·m⁻³", indice: "Dans 1 m³, il y a 1 000 L.", pieges: pieges(C, TOL, [{ v: CL / 1000, fb: "Tu as divisé par 1 000. Un mètre cube contient plus de moles qu’un litre.", erreur: E.inv }, { v: CL, fb: "C’est la concentration en mol·L⁻¹. Un mètre cube, c’est 1 000 litres.", erreur: E.uni }]) },
          { type: "nombre", q: "Calcule la conductivité $\\sigma$ de la solution." + TROIS, reponse: s, tol: TOL, unite: "S·m⁻¹", indice: "Une part par ion : $\\lambda \\times [\\mathrm{X}]$, avec $[\\mathrm{X}]$ en mol·m⁻³. Puis on ajoute.", pieges: pieges(s, TOL, [
            { v: s / 1000, fb: "Tu as laissé $C$ en mol·L⁻¹. Avec $\\lambda$, il faut des mol·m⁻³.", erreur: E.unite },
            { v: L[t.a] * C, fb: `Tu as compté $${m(ION[t.a])}$ seul. L’autre ion conduit aussi.`, erreur: E.spect },
            { v: L[t.b] * C, fb: `Tu as compté $${m(ION[t.b])}$ seul. L’autre ion conduit aussi.`, erreur: E.spect },
            { v: s * 1000, fb: "Le $10^{-3}$ des $\\lambda$ a disparu.", erreur: E.dix }]) },
          { type: "qcm", q: "Trois solutions ont la même concentration. Laquelle conduit le mieux ?", options: h.melange(tri.map(({ x }, i) => i === 0 ? { t: `la solution ${x.de}`, ok: true } : { t: `la solution ${x.de}`, fb: `Il y a autant d’ions dans les trois. Ajoute les $\\lambda$ des deux ions : la somme est plus petite ici que pour la solution ${tri[0].x.de}.`, erreur: E.nb })) },
        ],
        correction: [
          { tex: `C = ${sciTex(CL, 2)}\\times 1000 = ${num(C, 2)}${U.v}`, r: "1 m³ contient 1 000 L." },
          { tex: `\\sigma = (\\lambda_{${m(ION[t.a])}}+\\lambda_{${m(ION[t.b])}})\\,C`, r: "Deux ions, deux parts qu’on ajoute." },
          { tex: `\\sigma = (${num(L[t.a] * 1e3, 3)}+${num(L[t.b] * 1e3, 3)})\\times 10^{-3}\\times ${num(C, 2)} = ${num(s, 3)}${U.s}`, r: "Avec $C$ en mol·m⁻³." },
          { t: `À la même concentration, on compare les sommes $\\lambda_+ + \\lambda_-$. La plus grande est celle de la solution ${tri[0].x.de} : $${num(tri[0].l, 3)}${U.lam}$.` },
        ],
      };
    },
  },

  /* 2 : G, k et la concentration */
  {
    id: "cd-conductance", titre: "Passer par la conductance G", niveau: 1, capacites: SIG,
    erreurs: [E.k, E.unite, E.uni, E.spect, E.inv],
    gen(h) {
      const t = h.pick(SELS), k = h.pick([0.008, 0.012, 0.015, 0.02, 0.025]), C = h.pick([1, 2, 3, 4, 5]), C2 = h.pick([1.5, 2.5, 4.5, 6, 7.5, 9]);
      const l = L[t.a] + L[t.b], s = l * C, G = k * s, G2 = arr(k * l * C2, 3), rep = G2 / k / l, monte = h.int(0, 1) === 0;
      return {
        enonce: `<p>Une cellule de constante $k = ${num(k, 2)}\\ \\text{m}$ mesure la conductance $G = k\\,\\sigma$ de solutions ${t.de} (ions $${m(ION[t.a])}$ et $${m(ION[t.b])}$).</p>${lam(t.a, t.b)}`,
        questions: [
          { type: "nombre", q: `Une première solution a pour concentration $C_1 = ${sciTex(C / 1000, 2)}${U.l}$. Calcule sa conductance.${TROIS}`, reponse: G, tol: TOL, unite: "S", indice: "Convertis $C_1$ en mol·m⁻³, calcule $\\sigma$, puis multiplie par $k$.", pieges: pieges(G, TOL, [
            { v: s, fb: "C’est $\\sigma$. Il reste à multiplier par $k$.", erreur: E.k }, { v: s / k, fb: "Tu as divisé par $k$. La relation est $G = k\\,\\sigma$.", erreur: E.inv },
            { v: G / 1000, fb: "Tu as laissé $C_1$ en mol·L⁻¹. Avec $\\lambda$, il faut des mol·m⁻³.", erreur: E.unite },
            { v: k * L[t.a] * C, fb: "Il manque un ion dans la somme.", erreur: E.spect }, { v: k * L[t.b] * C, fb: "Il manque un ion dans la somme.", erreur: E.spect }]) },
          { type: "nombre", q: `Une seconde solution donne $G_2 = ${num(G2, 3)}\\ \\text{S}$. Calcule sa concentration, en mol·m⁻³.`, reponse: rep, tol: TOL, unite: "mol·m⁻³", indice: "D’abord $\\sigma_2 = G_2/k$. Ensuite, divise par la somme des deux $\\lambda$.", pieges: pieges(rep, TOL, [
            { v: G2 / l, fb: "Tu as pris $G_2$ pour $\\sigma_2$. Divise d’abord par $k$.", erreur: E.k }, { v: (G2 * k) / l, fb: "Tu as multiplié par $k$. De $G$ à $\\sigma$, on divise.", erreur: E.inv },
            { v: G2 / k / L[t.a], fb: "Tu as divisé par un seul $\\lambda$. Il y a deux ions.", erreur: E.spect }, { v: G2 / k / L[t.b], fb: "Tu as divisé par un seul $\\lambda$. Il y a deux ions.", erreur: E.spect },
            { v: rep / 1000, fb: "Il faut 1 000 fois plus, en mol·m⁻³. As-tu donné des mol·L⁻¹, ou oublié le 10⁻³ des λ ?", erreur: E.uni }]) },
          { type: "qcm", q: `On plonge dans la première solution une autre cellule, de constante deux fois plus ${monte ? "grande" : "petite"}. Que se passe-t-il ?`, options: h.melange([
            { t: `$G$ est ${monte ? "multipliée" : "divisée"} par 2, $\\sigma$ ne change pas`, ok: true },
            { t: `$\\sigma$ est ${monte ? "multipliée" : "divisée"} par 2, $G$ ne change pas`, fb: "La solution est la même : sa conductivité $\\sigma$ ne dépend pas de la cellule. C’est $G$ qui change.", erreur: E.k },
            { t: `$G$ et $\\sigma$ sont ${monte ? "multipliées" : "divisées"} par 2`, fb: "$\\sigma$ dépend des ions de la solution, pas de la cellule. Seule $G = k\\,\\sigma$ change.", erreur: E.k }]) },
        ],
        correction: [
          { tex: `\\sigma_1 = (${num(L[t.a] * 1e3, 3)}+${num(L[t.b] * 1e3, 3)})\\times 10^{-3}\\times ${num(C, 2)} = ${num(s, 3)}${U.s}`, r: `$C_1 = ${num(C, 2)}${U.v}$.` },
          { tex: `G_1 = k\\,\\sigma_1 = ${num(k, 2)}\\times ${num(s, 3)} = ${num(G, 3)}\\ \\text{S}` },
          { tex: `\\sigma_2 = \\dfrac{G_2}{k} = ${num(G2 / k, 3)}${U.s}`, r: "De $G$ à $\\sigma$, on divise par $k$." },
          { tex: `C_2 = \\dfrac{\\sigma_2}{\\lambda_{${m(ION[t.a])}}+\\lambda_{${m(ION[t.b])}}} = ${num(rep, 2)}${U.v}` },
          { t: "Changer de cellule change $k$, donc $G$. La solution, elle, garde la même conductivité $\\sigma$." },
        ],
      };
    },
  },

  /* 3 : de σ à τ */
  {
    id: "cd-tau", titre: "De la conductivité au taux d’avancement final", niveau: 2, capacites: [...SIG, ...TAU],
    erreurs: [E.mol, E.faible, E.spect, E.uni, E.mix, E.inv],
    gen(h) {
      const T = tire(() => acideFaible(h), (t) => !t.a.exclu.includes(t.C)), { a, C, CL, s, c, tau } = T, A = m(ION[a.b]);
      return {
        enonce: `<p>Une solution ${a.de} a pour concentration $C = ${sciTex(CL, 2)}${U.l}$. On mesure sa conductivité : $\\sigma = ${num(s, 3)}${U.s}$. La réaction est ${eqAcide(a)}.</p><p>${NEGLIGE}</p>${lam("h3o", a.b)}`,
        questions: [
          { type: "qcm", q: "Quelle est l’expression de $\\sigma$ à l’équilibre ? On note $\\lambda_1$ pour $\\mathrm{H_3O^+}$ et $\\lambda_2$ pour l’autre ion.", options: h.melange([
            { t: `$\\lambda_1[\\mathrm{H_3O^+}]+\\lambda_2[${A}]$`, ok: true },
            { t: `$\\lambda_1[\\mathrm{H_3O^+}]+\\lambda_2[${m(a.AH)}]$`, fb: `$${m(a.AH)}$ est une molécule : elle ne conduit pas. L’autre ion est $${A}$.`, erreur: E.mol },
            { t: `$\\lambda_1[\\mathrm{H_3O^+}]+\\lambda_2\\,C$`, fb: "$C$ est la concentration apportée. Seule une partie de l’acide a donné des ions : on prend la concentration effective de l’ion.", erreur: E.faible }]) },
          { type: "nombre", q: "Calcule $[\\mathrm{H_3O^+}]_\\mathrm{f}$, en mol·m⁻³." + TROIS, reponse: c, tol: TOL, unite: "mol·m⁻³", indice: "Les deux ions se forment un pour un : ils ont la même concentration. Mets-la en facteur.", pieges: pieges(c, TOL, [
            { v: s / L.h3o, fb: "Tu as divisé par $\\lambda_1$ seule. Il faut la somme des deux $\\lambda$.", erreur: E.spect }, { v: s / L[a.b], fb: "Tu as divisé par $\\lambda_2$ seule. Il faut la somme des deux $\\lambda$.", erreur: E.spect },
            { v: c / 1000, fb: "Il faut 1 000 fois plus, en mol·m⁻³. As-tu donné des mol·L⁻¹, ou oublié le 10⁻³ des λ ?", erreur: E.uni }]) },
          { type: "nombre", q: "Calcule le taux d’avancement final $\\tau$, en nombre décimal." + TROIS, reponse: tau, tol: TOL, indice: "$\\tau = [\\mathrm{H_3O^+}]_\\mathrm{f}/C$, avec les deux concentrations dans la même unité.", pieges: pieges(tau, TOL, [
            { v: tau * 1000, fb: "Les deux concentrations n’ont pas la même unité. $\\tau$ ne dépasse jamais 1.", erreur: E.mix }, { v: 1 / tau, fb: "Tu as inversé la fraction. $\\tau$ ne dépasse jamais 1.", erreur: E.inv },
            { v: s / L.h3o / C, fb: "Ta valeur de $[\\mathrm{H_3O^+}]_\\mathrm{f}$ est fausse : il manque un ion dans la somme des $\\lambda$.", erreur: E.spect }]) },
        ],
        correction: [
          { tex: `\\sigma = \\lambda_1[\\mathrm{H_3O^+}]_\\mathrm{f}+\\lambda_2[${A}]_\\mathrm{f} = (\\lambda_1+\\lambda_2)[\\mathrm{H_3O^+}]_\\mathrm{f}`, r: "Les deux ions se forment un pour un." },
          { tex: `[\\mathrm{H_3O^+}]_\\mathrm{f} = \\dfrac{${num(s, 3)}}{(${num(L.h3o * 1e3, 3)}+${num(L[a.b] * 1e3, 3)})\\times 10^{-3}} = ${num(c, 3)}${U.v}`, r: "On divise $\\sigma$ par $\\lambda_1+\\lambda_2$. Avec $\\lambda$, on obtient des mol·m⁻³." },
          { tex: `C = ${sciTex(CL, 2)}\\times 1000 = ${num(C, 2)}${U.v}`, r: "La même unité en haut et en bas." },
          { tex: `\\tau = \\dfrac{${num(c, 3)}}{${num(C, 2)}} = ${num(tau, 3)}` },
        ],
      };
    },
  },

  /* 4 : de σ à pK_A */
  {
    id: "cd-pka", titre: "De la conductivité au pH et à la constante d’acidité", niveau: 2, capacites: [...SIG, ...TAU, ...PH, ...KA],
    erreurs: [E.mix, E.spect, E.ka, E.faible, E.log, E.carre],
    gen(h) {
      const T = tire(() => acideFaible(h), (t) => !t.a.exclu.includes(t.C)), { a, C, CL, s, c, tau } = T, m3 = h.int(0, 1) === 0;
      return {
        enonce: `<p>Une solution ${a.de} a pour concentration $C = ${m3 ? num(C, 2) + U.v : sciTex(CL, 2) + U.l}$. On mesure sa conductivité : $\\sigma = ${num(s, 3)}${U.s}$. La réaction est ${eqAcide(a)}.</p><p>${NEGLIGE}</p>${lam("h3o", a.b)}`,
        questions: [
          { type: "nombre", q: "Calcule le taux d’avancement final $\\tau$, en nombre décimal." + TROIS, reponse: tau, tol: TOL, indice: "Trouve d’abord $[\\mathrm{H_3O^+}]_\\mathrm{f}$ avec $\\sigma$, en mol·m⁻³. Regarde ensuite l’unité de $C$.", pieges: pieges(tau, TOL, [
            { v: tau * 1000, fb: "$[\\mathrm{H_3O^+}]_\\mathrm{f}$ et $C$ n’ont pas la même unité. $\\tau$ ne dépasse jamais 1.", erreur: E.mix }, { v: tau / 1000, fb: "Tu as converti une seule des deux concentrations.", erreur: E.mix }, { v: s / L.h3o / C, fb: "Il manque un ion dans la somme des $\\lambda$.", erreur: E.spect }]) },
          { type: "nombre", q: "Calcule le pH de la solution.", reponse: T.pH, tol: TOLP, indice: "$\\mathrm{pH} = -\\log[\\mathrm{H_3O^+}]$, avec la concentration en mol·L⁻¹.", pieges: pieges(T.pH, TOLP, [
            { v: T.pH - 3, fb: "Tu as gardé des mol·m⁻³. Le pH veut des mol·L⁻¹.", erreur: E.ka }, { v: pk(CL), fb: "Tu as pris $C$. Le pH se calcule avec $[\\mathrm{H_3O^+}]_\\mathrm{f} = C\\,\\tau$.", erreur: E.faible }, { v: -T.pH, fb: "Attention au signe : $\\mathrm{pH} = -\\log[\\mathrm{H_3O^+}]$.", erreur: E.log }]) },
          { type: "nombre", q: "Calcule $\\mathrm{p}K_A$ du couple.", reponse: T.pk, tol: TOLP, indice: "$K_A = \\dfrac{C\\,\\tau^2}{1-\\tau}$, avec $C$ en mol·L⁻¹. Puis $\\mathrm{p}K_A = -\\log K_A$.", pieges: pieges(T.pk, TOLP, [
            { v: T.pk - 3, fb: "Tu as pris $C$ en mol·m⁻³. Pour $K_A$, il faut des mol·L⁻¹.", erreur: E.ka }, { v: pk((CL * tau) / (1 - tau)), fb: "Le carré de $\\tau$ a disparu.", erreur: E.carre }, { v: T.K, fb: "C’est $K_A$. Il reste à prendre $-\\log$.", erreur: E.log }, { v: -T.pk, fb: "Attention au signe : $\\mathrm{p}K_A = -\\log K_A$.", erreur: E.log }]) },
        ],
        correction: [
          { tex: `[\\mathrm{H_3O^+}]_\\mathrm{f} = \\dfrac{${num(s, 3)}}{(${num(L.h3o * 1e3, 3)}+${num(L[a.b] * 1e3, 3)})\\times 10^{-3}} = ${num(c, 3)}${U.v}`, r: "Les deux ions ont la même concentration : on divise $\\sigma$ par la somme des deux $\\lambda$." },
          { tex: `\\tau = \\dfrac{${num(c, 3)}}{${num(C, 2)}} = ${num(tau, 3)}`, r: `Même unité en haut et en bas : $C = ${num(C, 2)}${U.v}$.` },
          { tex: `\\mathrm{pH} = -\\log\\left(${sciTex(c / 1000, 3)}\\right) = ${frTex(T.pH, 2)}`, r: "Ici, on passe en mol·L⁻¹." },
          { tex: `K_A = \\dfrac{C\\,\\tau^2}{1-\\tau} = ${sciTex(T.K, 3)}`, r: `Avec $C = ${sciTex(CL, 2)}${U.l}$.` },
          { tex: `\\mathrm{p}K_A = -\\log K_A = ${frTex(T.pk, 2)}` },
        ],
      };
    },
  },

  /* 5 : suivre une réaction par G */
  {
    id: "cd-suivi", titre: "Suivre une réaction par la conductance", niveau: 2, filieres: ["PC", "SM"], capacites: SIG.slice(0, 2),
    erreurs: [E.spect, E.tot, E.vol, E.signe, E.dix, E.nb, E.vite],
    gen(h) {
      const e = h.pick([{ f: "HCOOC_2H_5", b: "hcoo", al: "C_2H_5OH" }, { f: "CH_3COOCH_3", b: "eth", al: "CH_3OH" }, { f: "CH_3COOC_2H_5", b: "eth", al: "C_2H_5OH" }]);
      const V = h.pick([1e-4, 1.5e-4, 2.5e-4, 4e-4]), CB = h.pick([5, 8, 12, 15]), k = h.pick([0.008, 0.01, 0.012, 0.02]), n = CB * V, d = L[e.b] - L.ho, a = (k / V) * d, b = k * CB * (L.na + L.ho);
      const R = h.pick([
        { eq: `${m("NH_3")}+${m("H_3O^+")}\\rightarrow ${m("NH_4^+")}+${m("H_2O")}`, s: "diminue", bon: "le meilleur ion est remplacé par un ion moins bon", egal: "un ion part et un ion arrive", don: ` On donne $\\lambda_{${m("H_3O^+")}} = 35{,}0$ et $\\lambda_{${m("NH_4^+")}} = 7{,}35$, en $10^{-3}\\ \\text{S}\\cdot\\text{m}^2\\cdot\\text{mol}^{-1}$.` },
        { eq: `${m("C_4H_9Cl")}+2\\,${m("H_2O")}\\rightarrow ${m("C_4H_9OH")}+${m("H_3O^+")}+${m("Cl^-")}`, s: "augmente", bon: "il y a deux ions de plus", egal: "l’ion + et l’ion − se compensent" },
        { eq: `${m("H_3O^+")}+${m("HO^-")}\\rightarrow 2\\,${m("H_2O")}`, s: "diminue", bon: "il y a deux ions de moins", egal: "l’ion + et l’ion − se compensent" }]);
      const autre = R.s === "diminue" ? "augmente" : "diminue";
      return {
        enonce: `<p>On ajoute un ester à une solution d’hydroxyde de sodium. Le volume du mélange est constant : $V = ${sciTex(V, 2)}\\ \\text{m}^3$. La réaction est $${m(e.f)}+${m("HO^-")}\\rightarrow ${m(ION[e.b])}+${m(e.al)}$.</p><p>Au départ, le mélange contient $n_B$ moles d’ions $\\mathrm{HO^-}$, soit $[\\mathrm{HO^-}] = ${num(CB, 2)}${U.v}$. La cellule a pour constante $k = ${num(k, 2)}\\ \\text{m}$. On néglige les ions $\\mathrm{H_3O^+}$. On note $x$ l’avancement.</p>${lam("na", "ho", e.b)}`,
        questions: [
          { type: "nombre", q: "Calcule la conductance au départ, quand $x = 0$." + TROIS, reponse: b, tol: TOL, unite: "S", indice: "Au départ, deux sortes d’ions : $\\mathrm{Na^+}$ et $\\mathrm{HO^-}$, à la même concentration.", pieges: pieges(b, TOL, [
            { v: k * CB * L.ho, fb: "Tu as oublié $\\mathrm{Na^+}$. Il ne réagit pas, mais il conduit.", erreur: E.spect }, { v: b * 1000, fb: "Le $10^{-3}$ des $\\lambda$ a disparu.", erreur: E.dix }, { v: k * CB * (L.na + L.ho + L[e.b]), fb: `Au départ, il n’y a pas encore de $${m(ION[e.b])}$.`, erreur: E.tot }]) },
          { type: "nombre", q: "On écrit $G = a\\,x + b$. Calcule $a$, avec son signe." + TROIS, reponse: a, tol: TOL, unite: "S·mol⁻¹", indice: `$[\\mathrm{HO^-}] = (n_B - x)/V$ et $[${m(ION[e.b])}] = x/V$. Regroupe ce qui multiplie $x$.`, pieges: pieges(a, TOL, [
            { v: -a, fb: "La valeur est bonne, le signe non. L’ion qui arrive a un $\\lambda$ plus petit que celui qui part.", erreur: E.signe }, { v: k * d, fb: "Tu as oublié de diviser par $V$.", erreur: E.vol }, { v: d, fb: "Tu as oublié le facteur $k/V$.", erreur: E.vol },
            { v: (k / V) * (L[e.b] + L.ho), fb: "$\\mathrm{HO^-}$ part : sa part s’enlève, elle ne s’ajoute pas.", erreur: E.signe }, { v: a * 1000, fb: "Le $10^{-3}$ des $\\lambda$ a disparu.", erreur: E.dix }]) },
          { type: "qcm", q: `On suit maintenant une autre réaction : $${R.eq}$.${R.don || ""} Comment évolue $G$ ?`, options: h.melange([
            { t: `$G$ ${R.s} : ${R.bon}`, ok: true },
            { t: `$G$ ${autre} : la réaction est de plus en plus lente`, fb: "La vitesse ne donne pas le sens de $G$. Regarde quels ions partent, et quels ions arrivent.", erreur: E.vite },
            { t: `$G$ reste constante : ${R.egal}`, fb: "Chaque ion apporte sa part, et ces parts s’ajoutent toujours. Compare la part des ions qui partent et celle des ions qui arrivent.", erreur: E.nb }]) },
        ],
        correction: [
          { tex: `b = k\\,(\\lambda_{\\mathrm{Na^+}}+\\lambda_{\\mathrm{HO^-}})\\,\\dfrac{n_B}{V} = ${num(b, 3)}\\ \\text{S}`, r: `$n_B/V = ${num(CB, 2)}${U.v}$.` },
          { tex: `G = \\dfrac{k}{V}\\left(\\lambda_{\\mathrm{Na^+}}\\,n_B+\\lambda_{\\mathrm{HO^-}}(n_B-x)+\\lambda_{${m(ION[e.b])}}\\,x\\right)`, r: "Chaque concentration est une quantité divisée par $V$." },
          { tex: `a = \\dfrac{k}{V}\\,(\\lambda_{${m(ION[e.b])}}-\\lambda_{\\mathrm{HO^-}}) = ${num(a, 3)}\\ \\text{S·mol}^{-1}`, r: "Un ion arrive (+), un autre part (−)." },
          { t: `Dans la seconde réaction, ${R.bon} : $G$ ${R.s}.` },
        ],
      };
    },
  },

  /* 6 : trouver l'erreur dans une copie */
  {
    id: "cd-copie", titre: "Corriger une copie, de σ à la constante d’acidité", niveau: 3, capacites: [...SIG, ...TAU, ...PH, ...KA],
    erreurs: [E.ligne, E.conv, E.spect, E.uni, E.ka, E.faible],
    gen(h) {
      const faute = h.pick(["conv", "ion", "ph", "ka"]);
      const T = tire(() => acideFaible(h), (t) => !t.a.exclu.includes(t.C) && t.tau < 0.085), { a, C, CL, s, c } = T;
      const Cv = faute === "conv" ? C / 10 : C, c2 = faute === "ion" ? arr(s / L.h3o, 3) : c, t2 = arr(c2 / Cv, 3), ph2 = faute === "ph" ? pk(c2) : pk(c2 / 1000), K2 = arr(kaDe(faute === "ka" ? C : CL, t2), 3), p2 = pk(K2);
      const n = { conv: 0, ion: 1, ph: 3, ka: 4 }[faute];
      const suite = { conv: [2, 4], ion: [2, 3, 4], ph: [], ka: [] }[faute]; // les lignes qui utilisent le résultat faux
      const lignes = [
        `$C = ${sciTex(CL, 2)}${U.l} = ${num(Cv, 2)}${U.v}$`,
        `$[\\mathrm{H_3O^+}]_\\mathrm{f} = \\dfrac{${num(s, 3)}}{${faute === "ion" ? `${num(L.h3o * 1e3, 3)}\\times 10^{-3}` : `(${num(L.h3o * 1e3, 3)}+${num(L[a.b] * 1e3, 3)})\\times 10^{-3}`}} = ${num(c2, 3)}${U.v}$`,
        `$\\tau = \\dfrac{${num(c2, 3)}}{${num(Cv, 2)}} = ${num(t2, 3)}$`,
        `$\\mathrm{pH} = -\\log\\left(${faute === "ph" ? num(c2, 3) : sciTex(c2 / 1000, 3)}\\right) = ${frTex(ph2, 2)}$`,
        `$K_A = \\dfrac{${faute === "ka" ? num(C, 2) : sciTex(CL, 2)}\\times ${num(t2, 3)}^2}{1-${num(t2, 3)}} = ${sciTex(K2, 3)}$, donc $\\mathrm{p}K_A = ${frTex(p2, 2)}$`,
      ];
      const pourquoi = {
        conv: "1 m³ contient 1 000 L, pas 100 : la conversion est fausse.", ion: `La part de $${m(ION[a.b])}$ manque : il faut diviser par la somme des deux $\\lambda$.`,
        ph: "Le pH veut une concentration en mol·L⁻¹. La copie a gardé des mol·m⁻³.", ka: "Pour $K_A$, $C$ doit être en mol·L⁻¹. La copie l’a prise en mol·m⁻³.",
      }[faute];
      const NOMS = ["la ligne 1, sur $C$", "la ligne 2, sur $[\\mathrm{H_3O^+}]_\\mathrm{f}$", "la ligne 3, sur $\\tau$", "la ligne 4, sur le pH", "la ligne 5, sur $K_A$"];
      const juste = ["La conversion est juste : 1 m³ contient 1 000 L.", "Les deux ions sont comptés, et l’unité est la bonne.", "La division est bien faite, avec les nombres écrits au-dessus.", "La concentration est bien passée en mol·L⁻¹.", "$C$ est bien en mol·L⁻¹, et la formule est la bonne."];
      const choix = h.melange([0, 1, 2, 3, 4].filter((i) => i !== n)).slice(0, 2);
      const erreurDe = { conv: E.conv, ion: E.spect, ph: E.ka, ka: E.ka }[faute];
      return {
        enonce: `<p>Une solution ${a.de} a pour concentration $C = ${sciTex(CL, 2)}${U.l}$ et pour conductivité $\\sigma = ${num(s, 3)}${U.s}$. ${NEGLIGE}</p>${lam("h3o", a.b)}<p>Voici une copie. Un seul raisonnement y est faux. Une ligne qui utilise ce résultat devient fausse aussi.</p>${lignes.map((l, i) => `<p><b>Ligne ${i + 1}.</b> ${l}</p>`).join("")}`,
        questions: [
          { type: "qcm", q: "Où est l’erreur de raisonnement ?", options: h.melange([{ t: NOMS[n], ok: true }, ...choix.map((i) => ({ t: NOMS[i], fb: `${juste[i]}${suite.includes(i) ? " Son résultat est faux, mais c’est à cause d’une ligne au-dessus." : ""}`, erreur: E.ligne }))]) },
          // un ion oublié ne déplace le pH que de 0,04 à 0,06, moins que la tolérance : on demande alors la concentration
          faute === "ion"
            ? { type: "nombre", q: "Refais le calcul. Que vaut $[\\mathrm{H_3O^+}]_\\mathrm{f}$, en mol·m⁻³ ?" + TROIS, reponse: c, tol: TOL, unite: "mol·m⁻³", indice: "Quels ions conduisent ici ? Chacun a son $\\lambda$.", pieges: pieges(c, TOL, [{ v: c2, pres: 1, fb: "C’est la valeur de la copie : il y manque un ion.", erreur: E.spect }, { v: c / 1000, fb: "Il faut 1 000 fois plus, en mol·m⁻³. As-tu donné des mol·L⁻¹, ou oublié le 10⁻³ des λ ?", erreur: E.uni }]) }
            : { type: "nombre", q: "Refais le calcul. Que vaut le pH ? La copie peut avoir raison sur ce point.", reponse: T.pH, tol: TOLP, indice: "Une concentration tirée de $\\sigma$ est en mol·m⁻³. Le pH la veut en mol·L⁻¹.", pieges: pieges(T.pH, TOLP, [{ v: T.pH - 3, fb: "Tu as gardé des mol·m⁻³ dans le logarithme.", erreur: E.ka }, { v: pk(CL), fb: "Tu as pris $C$ au lieu de $[\\mathrm{H_3O^+}]_\\mathrm{f}$.", erreur: E.faible }]) },
          { type: "nombre", q: "Et que vaut $\\mathrm{p}K_A$ ? Là aussi, vérifie la copie.", reponse: T.pk, tol: TOLP, indice: "Reprends chaque ligne, avec les deux ions, et l’unité que la formule attend.", pieges: pieges(T.pk, TOLP, [{ v: p2, pres: 1, fb: "C’est la valeur de la copie : elle vient de l’erreur.", erreur: erreurDe }, { v: T.pk - 3, fb: "Tu as pris $C$ en mol·m⁻³. Pour $K_A$, il faut des mol·L⁻¹.", erreur: E.ka }]) },
        ],
        correction: [
          { t: `L’erreur est à la ligne ${n + 1}. ${pourquoi}` },
          { tex: `[\\mathrm{H_3O^+}]_\\mathrm{f} = ${num(c, 3)}${U.v}\\quad\\text{et}\\quad \\tau = ${num(T.tau, 3)}`, r: `Avec $C = ${num(C, 2)}${U.v}$.` },
          { tex: `\\mathrm{pH} = -\\log\\left(${sciTex(c / 1000, 3)}\\right) = ${frTex(T.pH, 2)}`, r: "En mol·L⁻¹." },
          { tex: `K_A = \\dfrac{C\\,\\tau^2}{1-\\tau} = ${sciTex(T.K, 3)}\\quad\\text{et}\\quad \\mathrm{p}K_A = ${frTex(T.pk, 2)}`, r: `Avec $C = ${sciTex(CL, 2)}${U.l}$.` },
        ],
      };
    },
  },
];
