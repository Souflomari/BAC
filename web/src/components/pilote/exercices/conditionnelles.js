// @ts-nocheck
/**
 * Les exercices de la leçon « Sachant que… » (probabilités conditionnelles et indépendance). Format : voir modele.js.
 * Chaque réponse est calculée deux fois, par les fractions et en écrivant tous les cas un à un (`memes`, conditionnelles-outils.js) :
 * un tirage où les deux ne s'accordent pas s'arrête, et le vérificateur (scripts/pilotes-exercices.mjs) en rejoue des centaines.
 *
 * Dans l'ordre de la leçon : compter dans un tableau ; traduire une phrase ; remplir et lire un arbre ; le remonter ; tester
 * l'indépendance ; la forme du bac, puis sa variante SM (2016 rattrapage : la seconde boîte change selon la première boule).
 * Rejets : p(A/B) = p(B/A) ou p(A/B) = p(A) hors de l'exercice sur l'indépendance (le piège tomberait juste), branche à 0 ou à 1.
 * Les questions d'un exercice sont à l'écran ensemble : aucune ne porte la valeur demandée par une autre.
 * Capacités : cadre 2025, maths-sexp 2.5.2 à 2.5.4, maths-sm 2.3.2 à 2.3.4.
 */
import { comb, egal, et, fois, memes, plus, red, sachant, sur, tirages } from "../conditionnelles-outils.js";

const INT = ["maths-sexp 2.5.2", "maths-sm 2.3.2"], CON = ["maths-sexp 2.5.3", "maths-sm 2.3.3"], IND = ["maths-sexp 2.5.4", "maths-sm 2.3.4"];
const E = {
  univers: "l’information oubliée", inter: "« sachant » et « à la fois » confondus", sens: "les deux sens de « sachant » échangés", chemin: "opérations de l’arbre confondues", oubli: "un chemin oublié", produit: "indépendance supposée",
  incomp: "indépendants et incompatibles confondus", barre: "la barre lue comme une division", egal: "départ cru à chances égales", ordre: "ordre compté à tort", arrondi: "égalité jugée sur des arrondis",
};
const nTex = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
const fr = ([a, b]) => (b === 1 ? String(a) : `\\dfrac{${nTex(a)}}{${nTex(b)}}`);
/** a/b = c/d, ou a/b seul quand la fraction est déjà simplifiée */
const frS = (f) => (red(f)[1] === f[1] ? fr(f) : `\\dfrac{${nTex(f[0])}}{${nTex(f[1])}}=${fr(red(f))}`);
const dec = (x) => String(Math.round(x * 1e4) / 1e4).replace(".", "{,}");
/** deux fractions au même dénominateur, pour que la comparaison se voie : [haut, haut, bas] */
const commun = (f, g) => { const [a, b] = red(f), [c, d] = red(g), p = (x, y) => (y ? p(y, x % y) : x), m = (b * d) / p(b, d); return [(a * m) / b, (c * m) / d, m]; };
const val = ([a, b]) => a / b;
const tirer = (f, bon = () => true) => { for (let i = 0; i < 4000; i++) { const r = f(); if (r && bon(r)) return r; } throw new Error("conditionnelles : aucun tirage valide"); };
const loin = (...F) => F.every((f, i) => F.every((g, j) => j <= i || Math.abs(val(f) - val(g)) > 0.012));
const qcm = (h, q, bonne, fautes, indice) => ({ type: "qcm", q, options: h.melange([{ t: bonne, ok: true }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]), indice });
const PROBA = " (une fraction, ou une valeur à $0{,}001$ près)";
/** une probabilité à écrire : [valeur, retour, erreur] pour chaque erreur visée ; les pièges se distinguent de la réponse et entre eux */
const proba = (q, f, L, indice) => ({
  type: "nombre", q: q + PROBA, reponse: val(f), tol: { abs: 0.001 }, indice,
  pieges: L.reduce((a, [g, fb, erreur]) => { const v = val(g); return Number.isFinite(v) && Math.abs(v - val(f)) > 0.002 && a.every((x) => Math.abs(x.v - v) > 0.002) ? [...a, { v, fb: v > 1 ? `${fb} Et une probabilité ne dépasse jamais 1.` : fb, erreur }] : a; }, []),
});
const mot = (k) => ["zéro", "une", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"][k];
/** « trois boules rouges et une boule bleue » */
const dit = (x, y) => `${x > 1 ? `${mot(x)} boules rouges` : "une boule rouge"} et ${y > 1 ? `${mot(y)} boules bleues` : "une boule bleue"}`;
const urne = (...L) => L.flatMap(([k, c, n]) => Array.from({ length: k }, () => ({ c, n })));
const TD = "border:1px solid var(--color-border-soft);padding:6px 8px;text-align:center";
const tableau = (tete, L) => `<table style="border-collapse:collapse;margin:8px 0;width:100%;font-size:.9375rem;font-variant-numeric:tabular-nums"><thead><tr>${tete.map((t) => `<th style="${TD};font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((l) => `<tr>${l.map((t, i) => (i ? `<td style="${TD}">${t}</td>` : `<th scope="row" style="${TD};text-align:left;font-weight:700">${t}</th>`)).join("")}</tr>`).join("")}</tbody></table>`;

/* ---------- les situations : un groupe A, un groupe B, et la façon de les dire ---------- */
const GROUPES = [
  { lieu: "un club", gens: "membres", un: "un membre", le: "le membre", A: "joue aux échecs", Am: "Échecs", nA: "Pas d’échecs", B: "est lycéen", Bm: "Lycéen", nB: "Pas lycéen", dit: "Ce membre est lycéen.", ditA: "Ce membre joue aux échecs." },
  { lieu: "une étagère", gens: "livres", un: "un livre", le: "le livre", A: "est un roman", Am: "Roman", nA: "Autre livre", B: "est en arabe", Bm: "En arabe", nB: "Autre langue", dit: "Ce livre est en arabe.", ditA: "Ce livre est un roman." },
  { lieu: "une classe", gens: "élèves", un: "un élève", le: "l’élève", A: "fait du théâtre", Am: "Théâtre", nA: "Pas de théâtre", B: "est interne", Bm: "Interne", nB: "Externe", dit: "Cet élève est interne.", ditA: "Cet élève fait du théâtre." },
  { lieu: "un verger", gens: "arbres", un: "un arbre", le: "l’arbre", A: "est malade", Am: "Malade", nA: "Sain", B: "est un oranger", Bm: "Oranger", nB: "Citronnier", dit: "Cet arbre est un oranger.", ditA: "Cet arbre est malade." },
];
const PHRASES = [
  { lieu: "Dans un lycée", un: "un élève", I: "I", T: "T", dI: "l’élève est interne", dT: "l’élève fait du théâtre", tous: "des élèves", sI: "sont internes", desI: "des internes", parI: "Parmi les internes", sT: "font du théâtre", deux: "sont internes et font du théâtre", sachI: "l’élève est interne", qT: "l’élève fasse du théâtre", qI: "l’élève soit interne", q2: "l’élève soit interne et fasse du théâtre", saitI: "L’élève choisi est interne.", saitT: "L’élève choisi fait du théâtre.", ceux: "ceux" },
  { lieu: "Dans une ville", un: "un foyer", I: "J", T: "C", dI: "le foyer a un jardin", dT: "le foyer a un chat", tous: "des foyers", sI: "ont un jardin", desI: "des foyers avec jardin", parI: "Parmi les foyers avec jardin", sT: "ont un chat", deux: "ont un jardin et un chat", sachI: "le foyer a un jardin", qT: "le foyer ait un chat", qI: "le foyer ait un jardin", q2: "le foyer ait un jardin et un chat", saitI: "Le foyer choisi a un jardin.", saitT: "Le foyer choisi a un chat.", ceux: "ceux" },
  { lieu: "Dans une usine", un: "une pièce", I: "M", T: "A", dI: "la pièce vient de la machine 1", dT: "la pièce est en acier", tous: "des pièces", sI: "viennent de la machine 1", desI: "des pièces de la machine 1", parI: "Parmi les pièces de la machine 1", sT: "sont en acier", deux: "viennent de la machine 1 et sont en acier", sachI: "la pièce vient de la machine 1", qT: "la pièce soit en acier", qI: "la pièce vienne de la machine 1", q2: "la pièce vienne de la machine 1 et soit en acier", saitI: "La pièce choisie vient de la machine 1.", saitT: "La pièce choisie est en acier.", ceux: "celles" },
];
const pc = (x) => `${x}\u00a0%`;

export const EXERCICES = [
  /* 1 — compter dans un tableau */
  {
    id: "sachant-compter", titre: "Un tableau, et une information", niveau: 1, capacites: [...CON, ...INT],
    erreurs: [E.univers, E.inter, E.sens],
    gen(h) {
      const G = h.pick(GROUPES);
      const [i, a, b, z] = tirer(() => [h.int(3, 14), h.int(2, 14), h.int(2, 14), h.int(3, 18)], ([i, a, b, z]) => { const n = i + a + b + z; return n >= 20 && n <= 50 && n % 5 === 0 && loin([i, i + b], [i, i + a], [i, n], [i + a, n], [i + b, n]); });
      const n = i + a + b + z, pop = [[i, 1, 1], [a, 1, 0], [b, 0, 1], [z, 0, 0]].flatMap(([k, A, B]) => Array.from({ length: k }, () => ({ A, B }))), A = (x) => !!x.A, B = (x) => !!x.B;
      const pA = [i + a, n], pB = [i + b, n], pI = [i, n], AB = memes(sachant(pop, A, B), sur(pI, pB)), BA = memes(sachant(pop, B, A), sur(pI, pA));
      return {
        enonce: `<p>Voici les ${n} ${G.gens} d’${G.lieu}.</p>${tableau(["", G.Bm, G.nB, "Total"], [[G.Am, i, a, i + a], [G.nA, b, z, b + z], ["Total", i + b, a + z, n]])}<p>On choisit ${G.un} au hasard. $A$ : « ${G.le} ${G.A} ». $B$ : « ${G.le} ${G.B} ».</p>`,
        questions: [
          proba(`On te dit : « ${G.dit} » Quelle est la probabilité de $A$ maintenant ?`, AB, [
            [pI, "C’est « les deux à la fois », rapporté à tous. Garde seulement ceux que l’information laisse possibles.", E.inter], [BA, "Tu as gardé la ligne de $A$. L’information donnée, c’est $B$.", E.sens], [pA, "C’était vrai avant l’information.", E.univers]], "Quelle colonne reste possible ? Son total va en bas."),
          proba(`On te dit seulement : « ${G.ditA} » Quelle est la probabilité de $B$ maintenant ?`, BA, [
            [pI, "C’est « les deux à la fois », rapporté à tous. Garde seulement ceux que l’information laisse possibles.", E.inter], [AB, "Tu as gardé la colonne de $B$. L’information donnée, cette fois, c’est $A$.", E.sens], [pB, "C’était vrai avant l’information.", E.univers]], "Quelle ligne reste possible ? Son total va en bas."),
          proba("On ne te dit rien. Que vaut $p(A\\cap B)$ ?", pI, [
            [AB, "Tu as gardé seulement la colonne de $B$. Ici, aucune information : tous comptent.", E.inter], [BA, "Tu as gardé seulement la ligne de $A$. Ici, aucune information : tous comptent.", E.inter], [fois(pA, pB), "Tu as multiplié $p(A)$ par $p(B)$. Lis plutôt la case commune.", E.produit]], "Une seule case du tableau réalise les deux."),
        ],
        correction: [
          { tex: `p(A/B)=${frS(AB)}`, r: `On garde la colonne « ${G.Bm} » : ${i + b} cas, dont ${i} qui réalisent $A$.` },
          { tex: `p(B/A)=${frS(BA)}`, r: `On garde la ligne « ${G.Am} » : ${i + a} cas, dont ${i} qui réalisent $B$.` },
          { tex: `p(A\\cap B)=${frS(pI)}`, r: "Le même haut, mais rapporté à tous." },
        ],
      };
    },
  },

  /* 2 — traduire une phrase */
  {
    id: "traduire", titre: "Une phrase, une notation", niveau: 1, capacites: CON,
    erreurs: [E.sens, E.inter, E.barre, E.chemin],
    gen(h) {
      const P = h.pick(PHRASES), { I, T } = P, deux = h.pick([false, false, true]);
      // en pour cent : i = p(I), c = p(T sachant I), t = p(T) ; l'intersection tombe juste
      const [i, c, t] = tirer(() => [5 * h.int(4, 12), 5 * h.int(3, 14), 5 * h.int(4, 14)], ([i, c, t]) => { const k = (i * c) / 100; return Number.isInteger(k) && i !== c && t !== c && t !== i && k + 3 < t && t - k <= 100 - i - 5 && k !== c && loin([k, 100], [c, 100], [i, 100], [t, 100], [k, t]) && (deux ? loin([c, 100], [t, i], [k, 100]) : loin([k, t], [i, t], [c, 100])); });
      const k = (i * c) / 100, pI = [i, 100], pT = [t, 100], pc_ = [c, 100], pK = memes([k, 100], fois(pI, pc_)), TI = `$p(${T}/${I})$`, IT = `$p(${I}/${T})$`, X = `$p(${I}\\cap ${T})$`;
      const dite = h.pick([`${pc(c)} ${P.desI} ${P.sT}`, `${P.parI}, ${pc(c)} ${P.sT}`, `sachant que ${P.sachI}, la probabilité que ${P.qT} est de ${pc(c)}`]);
      const phrase = deux ? `${pc(k)} ${P.tous} ${P.deux}` : dite, x = deux ? k : c;
      const enonce = `<p>${P.lieu}, ${pc(i)} ${P.tous} ${P.sI}, et ${pc(t)} ${P.sT}. On choisit ${P.un} au hasard.</p><p>$${I}$ : « ${P.dI} ». $${T}$ : « ${P.dT} ».</p><p>De plus, ${phrase.replace(/^Parmi/, "parmi")}.</p>`;
      const q1 = qcm(h, `Quelle probabilité vaut $${dec(x / 100)}$ ?`, deux ? X : TI, deux
        ? [[TI, `Ce serait : ${pc(x)} ${P.desI}. Ici, c’est ${pc(x)} de l’ensemble.`, E.inter], [IT, `Ce serait : ${pc(x)} de ${P.ceux} qui ${P.sT}. Ici, c’est ${pc(x)} de l’ensemble.`, E.inter]]
        : [[IT, "C’est l’autre sens. Le groupe dont on prend une part va après la barre.", E.sens], [X, `Ce serait : ${pc(x)} de l’ensemble. Ici, on regarde un seul groupe.`, E.inter]], `${pc(x)} de qui ? Cherche le groupe dont on prend une part.`);
      const q2 = deux
        ? proba(`${P.saitI} Quelle est la probabilité que ${P.qT} ?`, pc_, [[pK, `C’est $p(${I}\\cap ${T})$. Il reste à le rapporter à $p(${I})$.`, E.inter], [[k, t], `Tu as divisé par $p(${T})$. L’information, c’est $${I}$.`, E.sens], [[t, i], `La barre ne dit pas de diviser $p(${T})$ par $p(${I})$. En haut, il faut les deux à la fois.`, E.barre], [fois(pK, pI), "Tu as multiplié. Pour trouver un « sachant », on divise.", E.chemin]], "Écris-la d’abord en notation. Ce que l’on sait va après la barre, puis en bas de la fraction.")
        : proba(`Quelle est la probabilité que ${P.q2} ?`, pK, [[pc_, "C’est une part d’un seul groupe. On veut une part de l’ensemble.", E.inter], [plus(pI, pc_), "Tu as ajouté. On prend une part d’une part : on multiplie.", E.chemin], [fois(pI, pT), `Tu as multiplié $p(${I})$ par $p(${T})$, comme si l’un ne renseignait pas sur l’autre.`, E.produit], [[c, i], "Tu as divisé. On prend une part d’une part : on multiplie.", E.chemin]], "Imagine cent cas. Combien sont dans le premier groupe ? Quelle part de ceux-là convient ?");
      const q3 = proba(`${P.saitT} Quelle est la probabilité que ${P.qI} ?`, [k, t], [[pc_, `C’est $p(${T}/${I})$, l’autre sens.`, E.sens], [pK, `C’est $p(${I}\\cap ${T})$. Il reste à le rapporter à $p(${T})$.`, E.inter], [[i, t], `La barre ne dit pas de diviser $p(${I})$ par $p(${T})$. En haut, il faut les deux à la fois.`, E.barre], [pI, "C’était vrai avant l’information.", E.univers]], "Écris-la d’abord en notation. Ce que l’on sait va après la barre, puis en bas de la fraction.");
      return {
        enonce, questions: [q1, q2, q3],
        correction: [
          { tex: `${deux ? `p(${I}\\cap ${T})` : `p(${T}/${I})`}=${dec(x / 100)}`, r: deux ? "Une part de l’ensemble : c’est l’intersection." : "Une part d’un seul groupe : ce groupe va après la barre." },
          deux ? { tex: `p(${T}/${I})=\\dfrac{p(${I}\\cap ${T})}{p(${I})}=\\dfrac{${dec(k / 100)}}{${dec(i / 100)}}=${dec(c / 100)}`, r: `On rapporte au groupe que l’on sait, $${I}$.` } : { tex: `p(${I}\\cap ${T})=p(${I})\\times p(${T}/${I})=${dec(i / 100)}\\times ${dec(c / 100)}=${dec(k / 100)}`, r: "Une part d’une part : on multiplie." },
          { tex: `p(${I}/${T})=\\dfrac{p(${I}\\cap ${T})}{p(${T})}=\\dfrac{${dec(k / 100)}}{${dec(t / 100)}}=${fr(red([k, t]))}`, r: `Le même haut, mais l’information est $${T}$.` },
        ],
      };
    },
  },

  /* 3 — remplir un arbre, puis le lire */
  {
    id: "arbre-deux-tirages", titre: "Un arbre à deux étages", niveau: 2, capacites: CON,
    erreurs: [E.univers, E.chemin, E.oubli],
    gen(h) {
      const passe = h.pick([true, false]);
      if (!passe) { // une urne, deux tirages sans remise
        const [r, b] = tirer(() => [h.int(3, 6), h.int(2, 6)], ([x, y]) => { const n = x + y; return n >= 6 && n <= 10 && x !== y && loin([x, n - 1], [x, n], [x - 1, n - 1], [x * y, n * (n - 1)]) && loin([2 * x * y, n * (n - 1)], [x * y, n * (n - 1)], [2 * x * y, n * n]); }), n = r + b, U = urne([r, "r"], [b, "b"]);
        const T = tirages(n, 2, "successif").map((t) => t.map((i) => U[i].c)), c = (f) => [T.filter(f).length, T.length];
        const br = memes([r, n - 1], sachant(T, (t) => t[1] === "r", (t) => t[0] === "b")), RB = memes(fois([r, n], [b, n - 1]), c((t) => t[0] === "r" && t[1] === "b")), D = memes(plus(RB, fois([b, n], [r, n - 1])), c((t) => t[0] !== t[1]));
        return {
          enonce: `<p>Une urne contient ${dit(r, b)}, indiscernables au toucher. On tire au hasard deux boules, successivement et sans remise.</p>`,
          questions: [
            proba("La première boule est bleue. Quelle est la probabilité que la seconde soit rouge ?", br, [[[r, n], "Il manque une boule dans l’urne : la première n’y est plus.", E.univers], [[r - 1, n - 1], "La boule sortie est bleue. Toutes les rouges sont encore là.", E.univers], [fois([b, n], [r, n - 1]), "C’est le chemin entier. Ici, la première boule est déjà connue.", E.inter]], "Écris ce que contient l’urne après ce premier tirage."),
            qcm(h, "Quelle ligne donne la probabilité d’avoir deux rouges ?", `$\\dfrac{${r}}{${n}}\\times\\dfrac{${r - 1}}{${n - 1}}$`, [[`$\\dfrac{${r}}{${n}}+\\dfrac{${r - 1}}{${n - 1}}$`, "Le long d’un chemin, on prend une part d’une part : on multiplie.", E.chemin], [`$\\dfrac{${r}}{${n}}\\times\\dfrac{${r}}{${n}}$`, "Ce serait avec remise. Ici, la première rouge n’est plus dans l’urne.", E.univers]], "Suis un seul chemin de l’arbre, du début à la fin."),
            proba("Quelle est la probabilité d’avoir deux boules de couleurs différentes ?", D, [[RB, "Tu as suivi un seul chemin. L’ordre inverse convient aussi.", E.oubli], [plus([b, n - 1], [r, n - 1]), "Tu as ajouté des branches. On multiplie le long de chaque chemin, puis on ajoute les bouts.", E.chemin], [fois([2, 1], fois([r, n], [b, n])), "Ce serait avec remise. Ici, il manque une boule au second tirage.", E.univers]], "Deux chemins conviennent. Calcule le bout de chacun."),
          ],
          correction: [
            { tex: `p(\\text{seconde rouge}/\\text{première bleue})=${frS(br)}`, r: `Il reste ${n - 1} boules, et les ${r} rouges y sont toutes.` },
            { tex: `p(\\text{deux rouges})=\\dfrac{${r}}{${n}}\\times\\dfrac{${r - 1}}{${n - 1}}=${fr(red(fois([r, n], [r - 1, n - 1])))}`, r: "Le long du chemin, on multiplie." },
            { tex: `p(\\text{couleurs différentes})=\\dfrac{${r}}{${n}}\\times\\dfrac{${b}}{${n - 1}}+\\dfrac{${b}}{${n}}\\times\\dfrac{${r}}{${n - 1}}=${frS(D)}`, r: "Rouge puis bleue, ou bleue puis rouge : on ajoute les deux chemins." },
          ],
        };
      }
      // deux urnes : la boule tirée dans la première passe dans la seconde
      const [r, b, s, c] = tirer(() => [h.int(2, 5), h.int(1, 4), h.int(1, 5), h.int(2, 5)], ([r, b, s, c]) => { const n = r + b, m = s + c; const X = plus(fois([r, n], [s + 1, m + 1]), fois([b, n], [s, m + 1])); return n >= 4 && n <= 6 && m >= 4 && m <= 7 && r !== b && loin([s + 1, m + 1], [s, m], [s, m + 1], fois([r, n], [s + 1, m + 1])) && loin(fois([r, n], [s + 1, m + 1]), fois([b, n], [s, m + 1])) && loin(X, [s, m], [2 * s + 1, 2 * (m + 1)], fois([r, n], [s + 1, m + 1])); });
      const n = r + b, m = s + c, cas = urne([r, "r"], [b, "b"]).flatMap((x) => [...urne([s, "r"], [c, "b"]), x].map((y) => [x.c, y.c]));
      const br = memes([s + 1, m + 1], sachant(cas, (t) => t[1] === "r", (t) => t[0] === "r")), RR = fois([r, n], br), BR = fois([b, n], [s, m + 1]), X = memes(plus(RR, BR), sachant(cas, (t) => t[1] === "r"));
      return {
        enonce: `<p>L’urne $U$ contient ${dit(r, b)}. L’urne $V$ contient ${dit(s, c)}. Les boules sont indiscernables au toucher.</p><p>On tire au hasard une boule de $U$ et on la met dans $V$. Puis on tire au hasard une boule de $V$.</p>`,
        questions: [
          proba("La première boule est rouge. Quelle est la probabilité que la seconde soit rouge ?", br, [[[s, m], "$V$ a reçu une boule. Son contenu a changé.", E.univers], [[s, m + 1], "La boule reçue est rouge : elle compte aussi en haut.", E.univers], [RR, "C’est le chemin entier. Ici, la première boule est déjà connue.", E.inter]], "Écris ce que contient $V$ après avoir reçu la boule."),
          qcm(h, "Quelle ligne donne la probabilité d’avoir deux bleues ?", `$\\dfrac{${b}}{${n}}\\times\\dfrac{${c + 1}}{${m + 1}}$`, [[`$\\dfrac{${b}}{${n}}+\\dfrac{${c + 1}}{${m + 1}}$`, "Le long d’un chemin, on prend une part d’une part : on multiplie.", E.chemin], [`$\\dfrac{${b}}{${n}}\\times\\dfrac{${c}}{${m}}$`, "$V$ a reçu une boule bleue. Son contenu a changé.", E.univers]], "Suis un seul chemin de l’arbre, du début à la fin."),
          proba("Quelle est la probabilité que la seconde boule soit rouge ?", X, [[RR, "Tu as suivi un seul chemin. La première boule peut aussi être bleue.", E.oubli], [BR, "Tu as suivi un seul chemin. La première boule peut aussi être rouge.", E.oubli], [plus(br, [s, m + 1]), "Tu as ajouté des branches. On multiplie le long de chaque chemin, puis on ajoute les bouts.", E.chemin], [[2 * s + 1, 2 * (m + 1)], "Tu as pris le milieu des deux branches. Mais les deux couleurs n’ont pas la même chance au premier tirage.", E.egal], [[s, m], "$V$ a reçu une boule. Son contenu a changé.", E.univers]], "Deux chemins finissent par une rouge. Calcule le bout de chacun."),
        ],
        correction: [
          { tex: `p(\\text{seconde rouge}/\\text{première rouge})=${frS(br)}`, r: `$V$ contient maintenant ${m + 1} boules, dont ${s + 1} rouges.` },
          { tex: `p(\\text{deux bleues})=\\dfrac{${b}}{${n}}\\times\\dfrac{${c + 1}}{${m + 1}}=${fr(red(fois([b, n], [c + 1, m + 1])))}`, r: "Le long du chemin, on multiplie." },
          { tex: `p(\\text{seconde rouge})=\\dfrac{${r}}{${n}}\\times\\dfrac{${s + 1}}{${m + 1}}+\\dfrac{${b}}{${n}}\\times\\dfrac{${s}}{${m + 1}}=${fr(red(RR))}+${fr(red(BR))}=${fr(red(X))}`, r: "Rouge puis rouge, ou bleue puis rouge : on ajoute les deux chemins." },
        ],
      };
    },
  },

  /* 4 — remonter l'arbre */
  {
    id: "rebours", titre: "On voit la fin, on cherche le début", niveau: 2, capacites: CON,
    erreurs: [E.sens, E.inter, E.univers, E.oubli, E.egal],
    gen(h) {
      const inv = h.pick([true, false, false]); // un tirage sur trois : l’écriture demandée est dans l’autre sens
      if (h.pick([true, false])) { // un test et une population, en effectifs
        const [N, m, v, f] = tirer(() => { const N = h.pick([200, 400, 500]), m = h.pick([10, 20, 40, 50]); return [N, m, m - h.int(1, 4), h.int(5, 40)]; }, ([N, m, v, f]) => m * 4 <= N && loin([v, v + f], [v, m], [v, N], [m, N]) && loin([v + f, N], [v, N], [f, N], [m, N]) && v + f < N / 2);
        const pop = [[v, 1, 1], [m - v, 1, 0], [f, 0, 1], [N - m - f, 0, 0]].flatMap(([k, M, P]) => Array.from({ length: k }, () => ({ M, P }))), M = (x) => !!x.M, P = (x) => !!x.P;
        const pP = sachant(pop, P), MP = memes(sachant(pop, M, P), sur([v, N], pP));
        return {
          enonce: `<p>Situation inventée. Dans une population de ${N} personnes, ${m} sont malades. On teste tout le monde. Le test est positif pour ${v} malades, et pour ${f} personnes saines.</p><p>On choisit une personne au hasard. $M$ : « elle est malade ». $T$ : « son test est positif ».</p>`,
          questions: [
            proba("Que vaut $p(T)$ ?", pP, [[[v, N], "Tu as compté les malades seulement. Des personnes saines ont aussi un test positif.", E.oubli], [[f, N], "Tu as compté les personnes saines seulement. Des malades ont aussi un test positif.", E.oubli], [[m, N], "C’est la part des malades. On cherche la part des tests positifs."]], "Compte tous les tests positifs : ceux des malades, et ceux des personnes saines."),
            inv ? qcm(h, "Quelle écriture veut dire « la probabilité que son test soit positif, quand on sait qu’elle est malade » ?", "$p(T/M)$", [["$p(M/T)$", "C’est l’autre sens : elle est malade, quand on sait que son test est positif.", E.sens], ["$p(M\\cap T)$", "C’est « malade et test positif », dans toute la population. Ici, on sait déjà quelque chose.", E.inter]], "Ce que l’on sait va après la barre.") : qcm(h, "Quelle écriture veut dire « la probabilité qu’elle soit malade, quand on sait que son test est positif » ?", "$p(M/T)$", [["$p(T/M)$", "C’est l’autre sens : le test est positif, quand on sait qu’elle est malade.", E.sens], ["$p(M\\cap T)$", "C’est « malade et test positif », dans toute la population. Ici, on sait déjà quelque chose.", E.inter]], "Ce que l’on sait va après la barre."),
            proba("Son test est positif. Quelle est la probabilité qu’elle soit malade ?", MP, [[[v, m], "Tu as gardé les malades. L’information donnée, c’est le test positif.", E.sens], [[v, N], "C’est « malade et test positif », rapporté à tous. Garde seulement les tests positifs.", E.inter], [[m, N], "C’était vrai avant le test.", E.univers]], "Garde seulement les tests positifs. Combien sont malades ?"),
          ],
          correction: [
            { tex: `p(T)=\\dfrac{${v}+${f}}{${N}}=${frS(pP)}`, r: "Les tests positifs : les malades trouvés, et les personnes saines." },
            inv ? { tex: "p(T/M)", r: "On sait $M$ : il va après la barre." } : { tex: "p(M/T)", r: "On sait $T$ : il va après la barre." },
            { tex: `p(M/T)=\\dfrac{${v}}{${v}+${f}}=${frS(MP)}`, r: `Parmi les ${v + f} tests positifs, ${v} viennent d’une personne malade.` },
          ],
        };
      }
      const [k, a, n, b, m] = tirer(() => [h.pick([1, 2, 4, 5]), h.int(1, 4), h.int(4, 6), h.int(1, 4), h.int(4, 6)], ([k, a, n, b, m]) => { const u = fois([k, 6], [a, n]), v = fois([6 - k, 6], [b, m]), t = plus(u, v); return a < n && b < m && !egal([a, n], [b, m]) && loin(sur(u, t), [a, n], u, [k, 6], sur([a, n], plus([a, n], [b, m]))) && loin(t, u, v, plus(fois([1, 2], [a, n]), fois([1, 2], [b, m]))) && red(sur(u, t))[1] <= 200; });
      const u = fois([k, 6], [a, n]), v = fois([6 - k, 6], [b, m]);
      const cas = [1, 2, 3, 4, 5, 6].flatMap((d) => Array.from({ length: n * m }, (_, i) => ({ U: d <= k, R: d <= k ? i % n < a : i % m < b })));
      const t = memes(plus(u, v), sachant(cas, (x) => x.R)), Ut = memes(sur(u, t), sachant(cas, (x) => x.U, (x) => x.R));
      const face = k === 1 ? "Si on obtient 1" : k === 2 ? "Si on obtient 1 ou 2" : `Si on obtient ${k} ou moins`;
      return {
        enonce: `<p>L’urne $U$ contient ${dit(a, n - a)}. L’urne $V$ contient ${dit(b, m - b)}. Les boules sont indiscernables au toucher.</p><p>On lance un dé équilibré. ${face}, on tire une boule dans $U$. Sinon, on tire une boule dans $V$. $R$ : « la boule est rouge ».</p>`,
        questions: [
          proba("Que vaut $p(R)$ ?", t, [[u, "Tu as suivi un seul chemin. La rouge peut aussi venir de $V$.", E.oubli], [v, "Tu as suivi un seul chemin. La rouge peut aussi venir de $U$.", E.oubli], [plus(fois([1, 2], [a, n]), fois([1, 2], [b, m])), "Les deux urnes n’ont pas la même chance : compte les faces du dé.", E.egal], [plus([a, n], [b, m]), "Tu as ajouté des branches. Il manque la chance de chaque urne.", E.chemin]], "Deux chemins finissent par une rouge. Calcule le bout de chacun, puis ajoute."),
          inv ? qcm(h, "Quelle écriture veut dire « la probabilité que la boule soit rouge, quand on sait qu’elle vient de $U$ » ?", "$p(R/U)$", [["$p(U/R)$", "C’est l’autre sens : elle vient de $U$, quand on voit qu’elle est rouge.", E.sens], ["$p(U\\cap R)$", "C’est « elle vient de $U$ et elle est rouge », sans rien savoir. Ici, on sait déjà quelque chose.", E.inter]], "Ce que l’on sait va après la barre.") : qcm(h, "Quelle écriture veut dire « la probabilité que la boule vienne de $U$, quand on voit qu’elle est rouge » ?", "$p(U/R)$", [["$p(R/U)$", "C’est l’autre sens : elle est rouge, quand on sait qu’elle vient de $U$.", E.sens], ["$p(U\\cap R)$", "C’est « elle vient de $U$ et elle est rouge », avant de rien voir. Ici, on sait déjà quelque chose.", E.inter]], "Ce que l’on sait va après la barre."),
          proba("La boule tirée est rouge. Quelle est la probabilité qu’elle vienne de $U$ ?", Ut, [[[a, n], "C’est la branche de l’arbre : rouge, quand on vient de $U$. On cherche l’autre sens.", E.sens], [u, "C’est le bout d’un seul chemin. Il reste à le rapporter à tous les chemins rouges.", E.inter], [[k, 6], "C’était vrai avant de voir la boule.", E.univers], [sur([a, n], plus([a, n], [b, m])), "Tu as comparé les deux branches seules. Les deux urnes n’ont pas la même chance.", E.egal]], "Garde seulement les chemins rouges. Quelle part passe par $U$ ?"),
        ],
        correction: [
          { tex: `p(R)=\\dfrac{${k}}{6}\\times\\dfrac{${a}}{${n}}+\\dfrac{${6 - k}}{6}\\times\\dfrac{${b}}{${m}}=${fr(red(u))}+${fr(red(v))}=${fr(red(t))}`, r: "Deux chemins finissent par une rouge : on ajoute leurs bouts." },
          inv ? { tex: "p(R/U)", r: "On sait $U$ : il va après la barre." } : { tex: "p(U/R)", r: "On sait $R$ : il va après la barre." },
          { tex: `p(U/R)=\\dfrac{p(U\\cap R)}{p(R)}=${fr(red(u))}\\div${fr(red(t))}=${fr(red(Ut))}`, r: "Le chemin qui passe par $U$, rapporté à tous les chemins rouges." },
        ],
      };
    },
  },

  /* 5 — tester l'indépendance */
  {
    id: "independance", titre: "Indépendants, incompatibles, ou aucun des deux ?", niveau: 2, capacites: [...IND, ...CON],
    erreurs: [E.incomp, E.arrondi, E.inter, E.sens, E.barre],
    gen(h) {
      const cas = h.pick(["oui", "oui", "proche", "non", "incomp"]);
      const [N, a, b, i] = tirer(() => { const N = h.pick([20, 24, 30, 36, 40, 45, 60]), a = h.int(4, N - 6), b = h.int(4, N - 6), x = (a * b) / N; return [N, a, b, cas === "oui" ? x : cas === "proche" ? Math.round(x) : cas === "incomp" ? 0 : h.int(1, Math.min(a, b) - 1)]; }, ([N, a, b, i]) => {
        const d = Math.abs((a * b) / N - i) / N;
        return Number.isInteger(i) && a !== b && a + b - i <= N && i < Math.min(a, b) && red([a, N])[1] <= 30 && red([b, N])[1] <= 30 && N * N <= 3600
          && (cas === "oui" ? i > 0 : cas === "proche" ? i > 0 && d > 0.0022 && d < 0.012 : cas === "incomp" ? a + b < N : d > 0.03);
      });
      const pop = [[i, 1, 1], [a - i, 1, 0], [b - i, 0, 1], [N - a - b + i, 0, 0]].flatMap(([k, A, B]) => Array.from({ length: k }, () => ({ A, B }))), A = (x) => !!x.A, B = (x) => !!x.B;
      const pA = memes(red([a, N]), sachant(pop, A)), pB = memes(red([b, N]), sachant(pop, B)), pI = memes(i ? red([i, N]) : [0, N], sachant(pop, et(A, B))), Pr = fois(pA, pB), AB = sachant(pop, A, B), ind = egal(Pr, pI);
      if (ind !== (cas === "oui")) throw new Error("conditionnelles : cas d’indépendance mal tiré");
      const [cI, cP, cD] = commun(pI, Pr);
      const tI = i ? fr(pI) : "0", OUI = "Ils sont indépendants", INC = "Ils sont incompatibles", NI = "Ils ne sont ni l’un, ni l’autre";
      const bonne = cas === "oui" ? OUI : cas === "incomp" ? INC : NI;
      const F = {
        [OUI]: [OUI, cas === "incomp" ? "Ils n’arrivent jamais ensemble : cela s’appelle « incompatibles ». Savoir que $B$ est réalisé dit tout sur $A$." : cas === "proche" ? "Les deux nombres sont proches, mais pas égaux. Compare les fractions exactes." : "Le produit et l’intersection ne sont pas égaux.", cas === "incomp" ? E.incomp : cas === "proche" ? E.arrondi : E.produit],
        [INC]: [INC, "Incompatibles veut dire : ils n’arrivent jamais ensemble. Ici, $p(A\\cap B)$ n’est pas nul.", E.incomp],
        [NI]: [NI, cas === "oui" ? "Compare encore : le produit et l’intersection sont égaux." : "Regarde $p(A\\cap B)$ : peuvent-ils arriver ensemble ?", cas === "oui" ? E.arrondi : E.incomp],
      };
      return {
        enonce: `<p>Pour deux événements $A$ et $B$ d’une même expérience, on donne :</p><p>\${p(A)}=${fr(pA)}$</p><p>\${p(B)}=${fr(pB)}$</p><p>\${p(A\\cap B)}=${tI}$</p>`,
        questions: [
          proba("Que vaut $p(A)\\times p(B)$ ?", Pr, [[plus(pA, pB), "Tu as ajouté. On demande un produit.", E.chemin], [pI, "C’est $p(A\\cap B)$. Calcule le produit sans le supposer égal.", E.produit]], "Multiplie les deux hauts, puis les deux bas."),
          qcm(h, "Que dis-tu de $A$ et $B$ ?", bonne, [OUI, INC, NI].filter((x) => x !== bonne).map((x) => F[x]), "Deux questions : l’intersection est-elle nulle ? Est-elle égale au produit ?"),
          proba("Que vaut $p(A/B)$ ?", AB, [...(i ? [[sachant(pop, B, A), "Tu as divisé par $p(A)$. Ce que l’on sait, c’est $B$.", E.sens]] : []), [pI, "C’est « les deux à la fois ». Il reste à rapporter à $p(B)$.", E.inter], [sur(pA, pB), "La barre ne dit pas de diviser $p(A)$ par $p(B)$. En haut, il faut les deux à la fois.", E.barre], [pA, "C’est la probabilité de $A$ avant l’information. Ici, elle change.", E.produit]], "En haut, les deux à la fois. En bas, ce que l’on sait."),
        ],
        correction: [
          { tex: `p(A)\\times p(B)=${fr(pA)}\\times${fr(pB)}=${frS(Pr)}`, r: "D’abord le produit." },
          { tex: ind || !i ? ind ? `p(A\\cap B)=${tI}=p(A)\\times p(B)` : `p(A\\cap B)=${tI}\\neq${fr(red(Pr))}` : `p(A\\cap B)=${fr([cI, cD])}\\neq${fr([cP, cD])}`, r: cas === "oui" ? "L’intersection est égale au produit : $A$ et $B$ sont indépendants." : cas === "incomp" ? "L’intersection est nulle : $A$ et $B$ sont incompatibles. Elle n’est pas égale au produit : ils ne sont pas indépendants." : `${cas === "proche" ? "L’intersection est proche du produit, mais elle n’est pas égale." : "L’intersection n’est pas égale au produit."} Elle n’est pas nulle non plus : ni indépendants, ni incompatibles.` },
          { tex: `p(A/B)=\\dfrac{p(A\\cap B)}{p(B)}=${i ? `${fr(pI)}\\div${fr(pB)}=${fr(red(AB))}` : "0"}`, r: cas === "oui" ? "On retrouve $p(A)$ : savoir $B$ ne change rien." : cas === "incomp" ? "Quand $B$ est réalisé, $A$ ne peut plus l’être." : "Ce n’est pas $p(A)$ : savoir $B$ change la probabilité de $A$." },
        ],
      };
    },
  },

  /* 6 — la forme du bac */
  {
    id: "type-bac", titre: "Couleur et nombre : la forme du bac", niveau: 3, capacites: [...INT, ...CON, ...IND],
    erreurs: [E.sens, E.inter, E.barre, E.produit, E.ordre, E.univers],
    gen(h) {
      const ind = h.pick([true, false, false]); // un tirage sur trois : A et B sont indépendants, sinon « non » serait toujours la réponse
      const t = tirer(() => {
        const [r1, r2, v1, v2] = [h.int(1, 4), h.int(1, 5), h.int(0, 4), h.int(1, 5)], U = urne([r1, "r", 1], [r2, "r", 2], [v1, "v", 1], [v2, "v", 2]), n = U.length; if (n < 7 || n > 10) return null;
        const L = tirages(n, 2, "simultane").map((x) => x.map((j) => U[j])), A = ([x, y]) => x.n === y.n, B = ([x, y]) => x.c !== y.c, O = comb(n, 2), r = r1 + r2, v = v1 + v2;
        const nA = comb(r1 + v1, 2) + comb(r2 + v2, 2), nB = r * v, nI = r1 * v1 + r2 * v2;
        return { r1, r2, v1, v2, n, r, v, O, nA, nB, nI, pA: memes([nA, O], sachant(L, A)), pB: memes([nB, O], sachant(L, B)), pI: memes([nI, O], sachant(L, et(A, B))), AB: memes([nI, nB], sachant(L, A, B)), BA: sachant(L, B, A) };
      }, (x) => x && x.nI > 2 && x.v > 1 && loin(x.AB, x.BA, x.pI) && (!egal(x.AB, [1, 2]) || h.pick([true, false, false])) && egal(fois(x.pA, x.pB), x.pI) === ind && (ind || (loin(x.AB, x.pA) && Math.abs(val(fois(x.pA, x.pB)) - val(x.pI)) > 0.004)));
      const { r1, r2, v1, v2, n, r, v, O, nA, nB, nI, pA, pB, pI, AB, BA } = t, Pr = fois(pA, pB), [cI, cP, cD] = commun(pI, Pr);
      const NE = "$p(A\\cap B)\\neq p(A)\\times p(B)$ : $A$ et $B$ ne sont pas indépendants", EG = "$p(A\\cap B)=p(A)\\times p(B)$ : $A$ et $B$ sont indépendants";
      const liste = (x, y) => [...Array(x).fill(1), ...Array(y).fill(2)].join(" ; ");
      const boules = (k, c) => (k > 1 ? `${mot(k)} boules ${c}s portant les nombres` : `une boule ${c} portant le nombre`);
      return {
        enonce: `<p>Une urne contient ${boules(r, "rouge")} $${liste(r1, r2)}$, et ${boules(v, "verte")} $${liste(v1, v2)}$. Elles sont indiscernables au toucher.</p><p>On tire au hasard et simultanément deux boules. $A$ : « elles portent le même nombre ». $B$ : « elles sont de couleurs différentes ». On admet que $p(A)=${fr(red(pA))}$ et $p(B)=${fr(red(pB))}$.</p>`,
        questions: [
          proba("Que vaut $p(A\\cap B)$ ?", pI, [[Pr, "Tu as multiplié $p(A)$ par $p(B)$ : ce serait vrai s’ils étaient indépendants. Compte plutôt les paires.", E.produit], 2 * nB === O ? [[nI, nB], "Compte les paires sans ordre, et rapporte-les à tous les tirages, pas à ceux de $B$."] : [[2 * nI, O], "Le tirage est simultané : l’ordre ne compte pas.", E.ordre], ...(v1 && r1 * v1 === r2 * v2 ? [[[r1 * v1, O], "Tu as compté un seul des deux nombres. Les paires qui portent l’autre nombre conviennent aussi.", E.oubli]] : v1 ? [[[r2 * v2, O], "Deux boules qui portent 1 conviennent aussi, si leurs couleurs sont différentes.", E.oubli], [[r1 * v1, O], "Deux boules qui portent 2 conviennent aussi, si leurs couleurs sont différentes.", E.oubli]] : []), [[nI, nB], "Tu as rapporté aux tirages de $B$. Ici, on ne sait rien : rapporte à tous les tirages.", E.inter]], "Traduis d’abord : couleurs différentes et même nombre. Quelles paires conviennent ?"),
          qcm(h, "Quelle conclusion est juste, avec sa raison ?", ind ? EG : NE, [
            ind ? [NE, "Compare les deux fractions exactes, simplifiées.", E.arrondi] : [EG, "Tu as supposé l’égalité. Compare les deux fractions exactes.", E.produit],
            ["$p(A\\cap B)\\neq 0$ : $A$ et $B$ sont incompatibles", "Incompatibles, ce serait $p(A\\cap B)=0$.", E.incomp],
            ["$p(A\\cap B)\\neq 0$ : $A$ et $B$ ne sont pas indépendants", "Cette raison dit seulement qu’ils ne sont pas incompatibles.", E.incomp]], "Calcule le produit des deux probabilités données, puis compare."),
          proba("Sachant que $B$ est réalisé, quelle est la probabilité d’obtenir deux boules portant le même nombre ?", AB, [[BA, "Tu as divisé par $p(A)$. Ce que l’on sait, c’est $B$.", E.sens], [pI, "C’est $p(A\\cap B)$, rapporté à tous les tirages. Garde ceux de $B$.", E.inter], [sur(pA, pB), "La barre ne dit pas de diviser $p(A)$ par $p(B)$. En haut, il faut les deux à la fois.", E.barre], ...(ind ? [] : [[pA, "C’était vrai avant l’information.", E.univers]])], "Parmi les tirages de deux couleurs, lesquels ont le même nombre ?"),
        ],
        correction: [
          { tex: `p(A\\cap B)=\\dfrac{${v1 ? `${r1}\\times ${v1}+${r2}\\times ${v2}` : `${r2}\\times ${v2}`}}{C_{${n}}^{2}}=${frS(pI)}`, r: v1 ? "Une rouge et une verte portant 1, ou une rouge et une verte portant 2." : "Les vertes portent toutes le 2 : une rouge portant 2, et une verte." },
          { tex: `p(A)\\times p(B)=${fr(red(pA))}\\times${fr(red(pB))}=${fr([cP, cD])}`, r: "D’abord le produit." },
          { tex: `p(A\\cap B)=${fr([cI, cD])}${ind ? "=" : "\\neq "}p(A)\\times p(B)`, r: ind ? "Les deux sont égaux : $A$ et $B$ sont indépendants." : "Au même dénominateur, la différence se voit : $A$ et $B$ ne sont pas indépendants." },
          { tex: `p(A/B)=\\dfrac{p(A\\cap B)}{p(B)}=\\dfrac{${nI}}{${nB}}${red(AB)[1] === nB ? "" : `=${fr(red(AB))}`}`, r: `$B$ a $${r}\\times ${v}=${nB}$ tirages, dont ${nI} au même nombre.` },
        ],
      };
    },
  },

  /* 7 — la forme du bac SM : la seconde boîte change selon la première boule */
  {
    id: "type-bac-sm", titre: "Deux boîtes qui s’enchaînent : la forme du bac SM", niveau: 3, filieres: ["SM"], capacites: ["maths-sm 2.3.3"],
    erreurs: [E.univers, E.sens, E.inter, E.oubli, E.chemin],
    gen(h) {
      const [r, b, s, c] = tirer(() => [h.int(2, 5), h.int(2, 5), h.int(2, 5), h.int(2, 5)], ([r, b, s, c]) => { const n = r + b, m = s + c, u = fois([r, n], [c, m + 1]), t = plus(u, fois([b, n], [c, m])), x = plus(u, fois([b, n], [c + 1, m + 1])); return n <= 9 && m <= 8 && r !== s && loin([c, m + 1], [c, m], [c + 1, m + 1], u) && loin(t, [c, m], u, fois([b, n], [c, m]), [c, m + 1], x) && loin(sur(u, t), [c, m + 1], u, [r, n]) && red(t)[1] <= 500; });
      const n = r + b, m = s + c, cas = urne([r, "r"], [b, "b"]).flatMap((x) => { const V = urne([s, "r"], [c, "b"]).map((y) => y.c), W = x.c === "r" ? [...V, "r"] : V; const ppcm = m * (m + 1); return Array.from({ length: ppcm }, (_, i) => [x.c, W[i % W.length]]); });
      const br = memes([c, m + 1], sachant(cas, (t) => t[1] === "b", (t) => t[0] === "r")), u = fois([r, n], br), w = fois([b, n], [c, m]), t = memes(plus(u, w), sachant(cas, (x) => x[1] === "b")), rb = memes(sur(u, t), sachant(cas, (x) => x[0] === "r", (x) => x[1] === "b"));
      return {
        enonce: `<p>La boîte $U$ contient ${mot(r)} boules rouges et ${mot(b)} boules bleues. La boîte $V$ contient ${mot(s)} boules rouges et ${mot(c)} boules bleues. Les boules sont indiscernables au toucher.</p><p>On tire au hasard une boule de $U$. Si elle est rouge, on la met dans $V$. Si elle est bleue, on la pose de côté. Puis on tire au hasard une boule de $V$.</p><p>$R_U$ : « la boule tirée de $U$ est rouge ». $B_V$ : « la boule tirée de $V$ est bleue ».</p>`,
        questions: [
          proba("Quelle est la probabilité de $B_V$ sachant que $R_U$ est réalisé ?", br, [[[c, m], "$V$ a reçu une boule. Elle en contient une de plus.", E.univers], [[c + 1, m + 1], "La boule reçue est rouge : elle ne compte pas parmi les bleues.", E.univers], [u, "C’est le chemin entier. Ici, $R_U$ est déjà réalisé.", E.inter]], "Écris ce que contient $V$ quand $R_U$ est réalisé."),
          proba("Que vaut $p(B_V)$ ?", t, [[u, "Tu as suivi un seul chemin. La première boule peut aussi être bleue.", E.oubli], [w, "Tu as suivi un seul chemin. La première boule peut aussi être rouge.", E.oubli], [plus(br, [c, m]), "Tu as ajouté des branches. On multiplie le long de chaque chemin, puis on ajoute les bouts.", E.chemin], [plus(u, fois([b, n], [c + 1, m + 1])), "La boule bleue est posée de côté : dans ce cas, $V$ ne change pas.", E.univers], [[c, m], "$V$ change quand la première boule est rouge.", E.univers], [br, "Ce serait vrai si la première boule était toujours rouge.", E.univers]], "Deux chemins finissent par une bleue. $V$ a-t-elle le même contenu dans les deux ?"),
          proba("La boule tirée de $V$ est bleue. Quelle est la probabilité que $R_U$ soit réalisé ?", rb, [[br, "C’est l’autre sens : bleue, quand la première est rouge.", E.sens], [u, "C’est le bout d’un seul chemin. Rapporte-le à tous ceux qui finissent par une bleue.", E.inter], [[r, n], "C’était vrai avant de voir la seconde boule.", E.univers]], "Garde seulement les chemins qui finissent par une bleue."),
        ],
        correction: [
          { tex: `p(B_V/R_U)=${frS(br)}`, r: `$V$ contient ${m + 1} boules, dont ${c} bleues.` },
          { tex: `p(B_V)=\\dfrac{${r}}{${n}}\\times\\dfrac{${c}}{${m + 1}}+\\dfrac{${b}}{${n}}\\times\\dfrac{${c}}{${m}}=${fr(red(u))}+${fr(red(w))}=${fr(red(t))}`, r: "Si la première est bleue, $V$ n’a pas changé. On ajoute les deux chemins." },
          { tex: `p(R_U/B_V)=\\dfrac{p(R_U\\cap B_V)}{p(B_V)}=${fr(red(u))}\\div${fr(red(t))}=${fr(red(rb))}`, r: "Le chemin qui commence par une rouge, rapporté à tous ceux qui finissent par une bleue." },
        ],
      };
    },
  },
];
