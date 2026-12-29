/* eslint-disable */
// @ts-nocheck
/**
 * Les exercices de la leçon « Le rein du jumeau » (le soi, le non-soi et la première défense, filière SVT).
 * Format : voir modele.js. Capacités : svt-svt 5.1.1 à 5.1.3, 5.2.1, 5.2.2 et 5.2.4 (docs/referentiel/).
 *
 * Les greffes, les familles et les mesures sont des données inventées, et l'énoncé le dit ; la réponse se calcule depuis elles, avec les règles
 * de `immunite-soi-outils.js`. Les items de première partie sont cités mot pour mot (docs/sujets/svt/), coquilles comprises.
 */
import { NB, fr, rejet, absents, GROUPES, anticorps, vises, enfants, communs } from "../immunite-soi-outils.js";

const C = { ink: "var(--color-text-primary)", a: "var(--color-signal)", dim: "var(--color-text-tertiary)", bg: "var(--color-surface-base)", cell: "var(--color-surface-raised)" };
const cap = (...n) => n.map((k) => `svt-svt 5.${k}`);
const X = {
  dose: "le rejet jugé sur la ressemblance", op: "le rejet attribué à l’opération ou à l’animal", manque: "ce qui manque au greffon pris pour la cause", support: "le support et le peptide confondus", cache: "un microbe entré cru invisible",
  sys: "ABO, CMH et anticorps confondus", agac: "marqueur et anticorps échangés", vise: "le marqueur du receveur visé au lieu de celui du donneur", frat: "la même famille crue identique", compte: "cases mal comptées", dom: "un allèle du CMH cru dominant",
  germe: "pas de microbe, donc pas de réaction", cause: "cause et signe mal associés", place: "les cellules oubliées dans l’inflammation", ordre: "étape de la phagocytose mal placée", spe: "la première défense crue spécifique", comp: "le complément pris pour un anticorps", lu: "valeurs lues sans comparer", expl: "expliquer au lieu de déduire", temoin: "témoin mal choisi", sens: "les deux lots échangés",
  hs: "une idée sans rapport avec la question", greffon: "la cellule d’un autre crue du soi", saine: "une cellule saine crue modifiée", goutte: "goutte mal lue", pop: "une personne confondue avec la population",
};
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, erreur }))) });
const cite = (t) => `<blockquote style="border-left:2px solid var(--color-border-strong);padding-left:12px;margin:8px 0">${t}</blockquote>`;
const tableau = (tete, L) => `<table style="border-collapse:collapse;margin:6px 0 10px;font-size:.95rem;width:100%"><thead><tr>${tete.map((t) => `<th style="border:1px solid var(--color-border-soft);padding:5px 7px;text-align:left;font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((l) => `<tr>${l.map((t) => `<td style="border:1px solid var(--color-border-soft);padding:5px 7px">${t}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const Maj = (s) => s[0].toUpperCase() + s.slice(1);
const ET = (L) => (L.length < 2 ? L.join("") : `${L.slice(0, -1).join(", ")} et ${L[L.length - 1]}`);

/* ---------- les figures ---------- */
const svg = (v, aria, s) => `<svg viewBox="${v}" role="img" aria-label="${aria}">${s}</svg>`;
const T = (x, y, t, s = 20, a = "middle", w = 500) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="${w}" fill="${C.ink}">${t}</text>`;
/** deux gouttes de sang : des paquets, ou des globules épars */
function gouttes(a, b) {
  const pts = (x, amas) => { let s = ""; if (amas) [[-34, -12], [30, -20], [2, 26]].forEach(([p, q]) => { for (let i = 0; i < 7; i++) { const an = i * 1.05, d = i ? 12.5 : 0; s += `<circle cx="${(x + p + d * Math.cos(an)).toFixed(1)}" cy="${(90 + q + d * Math.sin(an)).toFixed(1)}" r="6.5" fill="${C.cell}" stroke="${C.ink}" stroke-width="2"/>`; } });
    else for (let i = 0; i < 21; i++) { const an = i * 2.4, d = 13 * Math.sqrt(i); s += `<circle cx="${(x + d * 1.15 * Math.cos(an)).toFixed(1)}" cy="${(90 + d * 0.85 * Math.sin(an)).toFixed(1)}" r="6.5" fill="${C.cell}" stroke="${C.ink}" stroke-width="2"/>`; } return s; };
  const g = (x, n, k) => `<ellipse cx="${x}" cy="90" rx="86" ry="64" fill="${C.bg}" stroke="${C.ink}" stroke-width="3"/>${pts(x, k)}${T(x, 182, n, 20, "middle", 700)}`;
  return svg("0 0 400 196", `Deux gouttes du même sang. Avec anti-A : ${a ? "des paquets" : "des globules épars"}. Avec anti-B : ${b ? "des paquets" : "des globules épars"}.`, g(100, "avec anti-A", a) + g(300, "avec anti-B", b));
}

/* =============================== 1 : prévoir une greffe =============================== */
const nomS = (x) => (x.length > 1 ? `petit ${x[0]}×${x[1]}` : `souris ${x}`);
const ex1 = {
  id: "soi-greffes", titre: "Prévoir une greffe de peau", niveau: 2, capacites: cap("1.1"), erreurs: [X.dose, X.op, X.manque],
  gen(h) {
    const [p, q] = h.pick([["A", "B"], ["C", "D"], ["E", "F"]]), H = p + q, u = h.pick([p, q]), garde = h.int(0, 1) === 1, d = garde ? u : H, r = garde ? H : u, autre = u === p ? q : p;
    const connus = [[p, p], [p, q], [q, p]];
    return {
      enonce: `Deux souches de souris, ${p} et ${q}, ont des CMH différents. On les croise : leurs petits, notés ${p}×${q}, portent les deux CMH. Voici trois greffes déjà faites (situation inventée).${tableau(["La peau de…", "posée sur…", "est…"], connus.map(([a, b]) => [nomS(a), nomS(b), rejet(a, b) ? "rejetée" : "gardée"]))}On greffe maintenant la peau d’${d.length > 1 ? "un" : "une"} ${nomS(d)} sur ${r.length > 1 ? "un" : "une"} ${nomS(r)}.`,
      questions: [
        qcm(h, "Que devient cette peau ?", garde ? [
          [`Gardée : son CMH est connu du ${nomS(r)}`, 1, `Oui : le ${nomS(r)} porte ${p} et ${q}. La peau n’apporte rien de neuf.`],
          [`Rejetée : il lui manque le CMH de ${autre}`, 0, "Un manque ne se voit pas. Le corps réagit à ce que le greffon porte en plus.", X.manque],
          [`Gardée : un ${nomS(r)} ne rejette aucune peau`, 0, "Le verdict est juste, pas la raison. La peau d’une troisième souche serait rejetée.", X.dose],
          ["Rejetée : elle vient d’un autre animal", 0, `${p} sur ${p}, ce sont aussi deux animaux, et la peau est gardée.`, X.op],
        ] : [
          [`Rejetée : elle porte le CMH de ${autre}, absent chez la ${nomS(r)}`, 1, `Oui : le CMH de ${autre} est du non-soi pour cette souris.`],
          ["Rejetée : toute peau venue d’un autre animal est rejetée", 0, `Le verdict est juste, pas la raison. ${p} sur ${p}, ce sont aussi deux animaux, et la peau est gardée.`, X.op],
          ["Gardée : la moitié de ses gènes sont ceux du receveur", 0, "L’autre moitié suffit. Un seul CMH étranger fait rejeter le greffon.", X.dose],
          ["Gardée : le receveur est de la même famille que le donneur", 0, "La famille ne protège pas. Compare les CMH de l’un et de l’autre.", X.dose],
        ], "Écris les CMH du greffon, puis ceux du receveur. Le greffon porte-t-il quelque chose en plus ?"),
        qcm(h, `Quelle greffe du tableau montre que l’opération seule ne fait pas rejeter la peau ?`, [
          [`${Maj(nomS(p))} sur ${nomS(p)}`, 1, "Oui : l’opération a eu lieu, et la peau est gardée."],
          [`${Maj(nomS(p))} sur ${nomS(q)}`, 0, "Cette peau est rejetée. Elle ne dit pas si l’opération y est pour quelque chose.", X.op],
          [`${Maj(nomS(q))} sur ${nomS(p)}`, 0, "Cette peau est rejetée. Cherche une greffe opérée, puis gardée.", X.op],
        ], "On a opéré à chaque ligne. Compare ce que devient la peau."),
      ],
      correction: [{ t: `Le greffon porte ${ET([...d])}. Le receveur porte ${ET([...r])}.` }, { t: garde ? "Rien de nouveau n’arrive chez le receveur : la peau est gardée." : `Le CMH de ${ET(absents(d, r))} est absent chez le receveur : la peau est rejetée.` }, { t: `Le témoin de l’opération est la greffe ${p} sur ${p} : opérée, et gardée.` }],
    };
  },
};

/* =============================== 2 : ce que montre une cellule =============================== */
const CELL = [
  { n: "une cellule de peau, en bonne santé", c: ["Du soi", "Son CMH et ses peptides viennent de ses propres gènes."], p: "ses propres protéines" },
  { n: "une cellule du poumon, infectée par un virus", c: ["Du soi modifié", "Le CMH est celui du corps, mais certains peptides viennent du virus."], p: "ses protéines, et celles du virus" },
  { n: "une cellule cancéreuse du rein", c: ["Du soi modifié", "Le CMH est celui du corps, mais certains peptides sont anormaux."], p: "ses protéines, dont des anormales" },
  { n: "une cellule de peau greffée, venue d’un inconnu", c: ["Du non-soi", "Son CMH n’est pas celui du receveur."], p: "" },
  { n: "un globule rouge mûr, en bonne santé", c: ["Du soi", "Ses molécules viennent toutes des gènes du corps, même sans CMH de classe I."], p: "" },
];
const ex2 = {
  id: "soi-membrane", titre: "Lire la membrane d’une cellule", niveau: 1, capacites: cap("1.2"), erreurs: [X.support, X.cache, X.greffon, X.saine, X.sys, X.hs],
  gen(h) {
    const k = h.int(0, 4), K = CELL[k], bon = K.c[0];
    const fb = (t) => (t === "Du soi" ? (k === 1 ? "Le virus fait fabriquer ses protéines. La cellule en montre des morceaux." : k === 2 ? "Elle vient du corps, mais elle montre des peptides anormaux." : "Elle vient d’un autre individu : son CMH n’est pas celui du receveur.") : t === "Du soi modifié" ? (k === 0 || k === 4 ? "Aucun peptide étranger ici : la cellule est en bonne santé." : "Ici, c’est le CMH lui-même qui diffère, pas seulement le peptide.") : k === 4 ? "Ses molécules viennent des gènes de ce corps. Rien n’est étranger ici." : "Son CMH vient bien des gènes de ce corps. Il n’est pas étranger.");
    const err = (t) => (t === "Du soi" ? (k === 1 ? X.cache : k === 2 ? X.support : X.greffon) : t === "Du soi modifié" && (k === 0 || k === 4) ? X.saine : X.support);
    const Q2 = k === 3 ? qcm(h, "Quelle molécule de cette cellule le corps du receveur lit-il ?", [
      ["Son CMH", 1, "Oui : c’est un marqueur majeur, et il diffère presque toujours entre deux inconnus."],
      ["Son ADN", 0, "L’ADN reste dans le noyau. Le corps lit la surface.", X.hs],
      ["Ses anticorps", 0, "Une cellule de peau n’a pas d’anticorps à elle. On cherche un marqueur de surface.", X.sys]], "Le corps lit la surface d’une cellule, pas son contenu.")
      : k === 4 ? qcm(h, "Pourquoi cette cellule ne porte-t-elle pas de CMH de classe I ?", [
        ["Elle n’a plus de noyau, donc plus de gène à copier", 1, "Oui : sans gène à copier, elle ne fabrique plus ces molécules."],
        ["Elle circule dans le sang, donc loin des tissus", 0, "Un globule blanc circule aussi. Pourtant il porte ce CMH.", X.hs],
        ["Elle porte des marqueurs ABO, qui le remplacent", 0, "Les deux familles sont indépendantes. Une cellule de rein porte les deux.", X.sys]], "Compare le dedans de cette cellule avec celui d’une cellule de peau.")
      : qcm(h, "D’où viennent les peptides que cette cellule expose ?", [
        ["De ce qu’elle fabrique elle-même, au-dedans", 1, `Oui : ${K.p}.`],
        ["De ce qui flotte autour d’elle, dans le sang", 0, "Ces peptides sont pris à l’intérieur de la cellule, sur ce qu’elle a fabriqué.", X.hs],
        ["De ce que d’autres cellules lui donnent", 0, "Aucune autre cellule ne lui en donne. Regarde ce qui se passe au-dedans.", X.hs]], "Dans la leçon, les formes exposées étaient aussi ailleurs. Où ?");
    return {
      enonce: `Voici une cellule : <b>${K.n}</b>.`,
      questions: [
        qcm(h, k === 3 ? "Que montre-t-elle au corps du receveur ?" : "Que montre-t-elle au corps dont elle vient ?", ["Du soi", "Du soi modifié", "Du non-soi"].map((t) => (t === bon ? [t, 1, `Oui : ${K.c[1][0].toLowerCase()}${K.c[1].slice(1)}`] : [t, 0, fb(t), err(t)])), "Deux questions : à qui est le CMH ? D’où viennent les peptides ?"),
        Q2,
        /* Citation du bac : la bonne réponse est plus longue que les autres, elle ne se raccourcit pas (dérogation à la règle A5). */
        qcm(h, `Bac 2024, session normale (0,5 pt) : « Les protéines du complexe majeur d’histocompatibilité de type I: »`, [
          ["Sont des médiateurs chimiques.", 0, "Un médiateur est un messager libéré. Le CMH, lui, reste sur la membrane.", X.sys],
          ["Sont sécrétées par les plasmocytes.", 0, "Ce que sécrètent les plasmocytes, ce sont les anticorps.", X.sys],
          ["Présentent les peptides du soi aux cellules immunitaires.", 1, "Oui : c’est la réponse du corrigé. Si un virus entre, elles présentent aussi les siens."],
          ["Sont capables de reconnaitre des antigènes circulants.", 0, "Reconnaître un antigène qui circule, c’est le rôle des anticorps.", X.sys]], "Présenter, reconnaître, sécréter : quel verbe va au CMH ?"),
      ],
      correction: [{ t: `${Maj(K.n)} : ${bon.toLowerCase()}. ${K.c[1]}` }, { t: k === 3 ? "Ce que le corps lit, c’est le CMH, le marqueur majeur." : k === 4 ? "Un globule rouge mûr n’a plus de noyau : il ne fabrique plus de CMH de classe I." : `Les peptides viennent de ce que la cellule fabrique : ${K.p}.` }, { t: "Item du bac : « Présentent les peptides du soi aux cellules immunitaires. »" }],
    };
  },
};

/* =============================== 3 : les groupes ABO =============================== */
const a2 = (L) => (L.length ? `contient des ${ET(L.map((m) => `anti-${m}`))}` : "ne contient ni anti-A ni anti-B");
const ex3 = {
  id: "soi-abo", titre: "Lire un groupe, choisir un receveur", niveau: 2, capacites: cap("1.1"), erreurs: [X.agac, X.vise, X.goutte],
  gen(h) {
    const G = ["A", "B", "AB", "O"], d = h.pick(G), M = GROUPES[d], bons = G.filter((r) => !vises(d, r).length), r0 = h.pick(bons), non = h.melange(G.filter((r) => vises(d, r).length)).slice(0, 2);
    const lecture = { A: "seul l’anti-A fait des paquets", B: "seul l’anti-B fait des paquets", AB: "les deux sérums font des paquets", O: "aucun sérum ne fait de paquets" };
    const inverse = { A: "B", B: "A", AB: "O", O: "AB" }[d];
    // un seul receveur convient parmi les trois proposés ; les globules O conviennent à tous
    const Q2 = d === "O" ? qcm(h, "À quels receveurs peut-on donner ses globules, sans qu’ils soient détruits ?", [
      ["À ceux de tous les groupes", 1, "Oui : les anti-A et les anti-B ne trouvent rien où se fixer."],
      ["À ceux du groupe O seulement", 0, "Eux, oui. Mais que viserait le plasma des autres groupes, sur ces globules ?", X.vise],
      ["À ceux du groupe AB seulement", 0, "Eux, oui : leur plasma n’a ni anti-A ni anti-B. Mais que viserait celui des autres, sur ces globules ?", X.agac]], "Que cherche un anticorps, sur un globule reçu ?")
      : qcm(h, "À quel receveur peut-on donner ses globules, sans qu’ils soient détruits ?", [
        [`Un receveur du groupe ${r0}`, 1, `Oui : son plasma ${a2(anticorps(r0))}. Rien ne vise ces globules.`],
        ...non.map((r) => [`Un receveur du groupe ${r}`, 0, r === "O" ? `Ses globules n’ont pas de marqueur. Mais son plasma ${a2(anticorps(r))}, et ce sont les globules donnés qui sont visés.` : `Son plasma ${a2(anticorps(r))}. Ces globules portent ${ET(d === "AB" ? ["A", "B"] : [M])}.`, X.vise])], "Deux listes : les marqueurs des globules donnés, et les anticorps du plasma qui reçoit.");
    return {
      enonce: `On teste le sang d’un donneur avec deux sérums. Un paquet veut dire que l’anticorps a trouvé son marqueur.`,
      figure: gouttes(M.includes("A"), M.includes("B")),
      questions: [
        qcm(h, "De quel groupe est le donneur ?", G.map((x) => (x === d ? [`Groupe ${x}`, 1, `Oui : ${lecture[d]}.`] : [`Groupe ${x}`, 0, x === inverse ? "Tu as pris le nom à l’envers. L’anti-A fait des paquets quand les globules portent A." : `Pour le groupe ${x}, on verrait ceci : ${lecture[x]}.`, x === inverse ? X.agac : X.goutte])), "Un paquet avec anti-A veut dire que les globules portent A."),
        Q2,
      ],
      correction: [{ t: `Dans les gouttes, ${lecture[d]} : le donneur est du groupe ${d}.` }, ...(d === "O" ? [{ t: "Ses globules ne portent ni A ni B : aucun anti-A, aucun anti-B ne peut s’y fixer." }] : [{ t: `Le plasma d’un receveur du groupe ${r0} ${a2(anticorps(r0))} : ces globules sont gardés.` }, { t: non.map((r) => `Le plasma du groupe ${r} ${a2(anticorps(r))}.`).join(" ") + " Ces globules y sont détruits." }])],
    };
  },
};

/* =============================== 4 : le CMH dans une fratrie =============================== */
const ex4 = {
  id: "soi-haplotypes", titre: "Compter dans une fratrie", niveau: 2, capacites: cap("1.3"), erreurs: [X.frat, X.compte, X.dom],
  gen(h) {
    const commun = h.int(0, 2) === 0, pere = "ab", mere = commun ? "ac" : "cd", E = enfants(pere, mere), malade = commun ? "bc" : h.pick(E);
    const n = [0, 1, 2].map((k) => E.filter((e) => communs(e, malade) === k).length), k = h.pick([0, 1, 2].filter((x) => n[x] > 0)), p = 25 * n[k];
    const quoi = ["aucun bloc en commun", "un seul bloc en commun", "les deux mêmes blocs"][k], fr4 = h.pick([4, 8, 12]), att = (fr4 * n[2]) / 4;
    const cases = E.map((e) => `${e[0]}/${e[1]}`);
    return {
      enonce: `Les gènes du CMH passent en bloc. Le père porte les blocs ${pere[0]} et ${pere[1]}, la mère ${mere[0]} et ${mere[1]}. Leur enfant malade a reçu ${malade[0]} et ${malade[1]}. (Famille inventée.)`,
      questions: [
        { type: "nombre", q: `Quelle est la chance qu’un frère ou une sœur ${k ? "ait" : "n’ait"} <b>${quoi}</b> ${k === 2 ? "que" : "avec"} l’enfant malade ?`, reponse: p, tol: { abs: 0.05 }, unite: "%", indice: "Écris les quatre enfants possibles : un bloc du père, un bloc de la mère. Puis compare chacun à l’enfant malade.",
          pieges: [{ v: p / 100, fb: "C’est la bonne fraction. Écris-la en pour cent.", erreur: X.compte }, { v: 100, fb: "Mêmes parents, mais chacun ne transmet qu’un bloc sur deux, au hasard.", erreur: X.frat }, ...[0, 1, 2].filter((x) => x !== k && n[x] > 0 && n[x] !== n[k]).map((x) => ({ v: 25 * n[x], fb: k === 1 ? "25 %, c’est une seule case. Combien de cases ont un seul bloc en commun ?" : `C’est la chance ${["de n’avoir aucun bloc en commun", "d’avoir un seul bloc en commun", "d’avoir les deux mêmes blocs"][x]}. Relis la question.`, erreur: X.compte }))].filter((x, i, L) => Math.abs(x.v - p) > 0.06 && L.findIndex((y) => y.v === x.v) === i) },
        { type: "nombre", q: `Dans une famille comme celle-ci, le malade a ${fr4} frères et sœurs. En moyenne, combien d’entre eux ont le même CMH que lui ?`, reponse: att, tol: { abs: 0.05 }, unite: "", indice: "Prends la chance d’être identique, puis multiplie par le nombre de frères et sœurs.",
          pieges: [{ v: 25, fb: "C’est la chance, en pour cent, pour une personne. Applique-la au nombre de frères et sœurs.", erreur: X.compte }, { v: fr4, fb: "Ce serait tous. Or chacun n’a qu’une chance sur quatre.", erreur: X.frat }, { v: fr4 / 2, fb: "C’est une chance sur deux. Compte les cases identiques aux deux blocs.", erreur: X.compte }] },
        qcm(h, `Un frère porte les blocs ${malade[0]} et ${malade[1]}. Lesquels s’expriment sur ses cellules ?`, [
          ["Les deux blocs", 1, "Oui : les allèles du CMH sont codominants."],
          ["Celui du père seul", 0, "L’origine ne compte pas. Aucun des deux ne cache l’autre.", X.dom],
          ["Le dominant seul", 0, "Il n’y a pas d’allèle dominant ici. Les deux formes sont sur la cellule.", X.dom]], "Les allèles du CMH sont codominants. Que veut dire ce mot ?"),
      ],
      correction: [{ t: `Les quatre enfants possibles : ${ET(cases)}. Chacun a une chance sur quatre.` }, { t: `${quoi === "les deux mêmes blocs" ? "Les deux mêmes blocs" : Maj(quoi)} : ${n[k]} case${n[k] > 1 ? "s" : ""} sur 4, donc ${p}${NB}%.` }, { t: `Identiques au malade : ${n[2]} case sur 4. En moyenne, ${fr4} × ${n[2]}/4 = ${fr(att)}.` }, { t: "Les deux blocs s’expriment : les allèles du CMH sont codominants." }],
    };
  },
};

/* =============================== 5 : les signes de l'inflammation =============================== */
const SIGNES = [["la rougeur et la chaleur", "Les vaisseaux s’élargissent", "Plus de sang passe sous la peau."], ["le gonflement", "Du plasma sort des vaisseaux", "Le tissu contient plus de liquide."], ["la douleur", "Des nerfs sont stimulés", "Les messagers libérés sur place excitent les nerfs."]];
const LES_ = [["Tu te cognes le genou contre une table. La peau n’est pas ouverte.", 0], ["Une brûlure légère, avec de l’eau chaude. La peau reste fermée.", 0], ["Une écharde sale entre dans un doigt.", 1], ["Une coupure se salit avec de la terre.", 1]];
const ex5 = {
  id: "inn-signes", titre: "D’un signe à sa cause", niveau: 1, capacites: cap("2.1", "2.2"), erreurs: [X.cause, X.germe, X.place, X.hs],
  gen(h) {
    const i = h.int(0, 2), [s, m] = h.pick(LES_), S = SIGNES[i];
    return {
      enonce: `${s} Quelques minutes plus tard, l’endroit est rouge, chaud, gonflé et douloureux.`,
      questions: [
        qcm(h, `Qu’est-ce qui explique ${S[0]} ?`, SIGNES.map((x, j) => (j === i ? [x[1], 1, `Oui : ${x[2][0].toLowerCase()}${x[2].slice(1)}`] : [x[1], 0, `Cela explique plutôt ${x[0]}.`, X.cause])), "Trois causes : du sang en plus, du liquide qui sort, un nerf excité."),
        m ? qcm(h, "Des bactéries sont entrées. Qui sort du sang pour les avaler ?", [
          ["Des phagocytes", 1, "Oui : ils passent entre les cellules de la paroi. C’est la diapédèse."],
          ["Des globules rouges", 0, "Ils transportent le dioxygène. Ils n’avalent rien.", X.hs],
          ["Des anticorps", 0, "Un anticorps est une protéine : il se fixe, il n’avale pas.", X.hs]], "Repense à la larve de Metchnikoff et à ses cellules mobiles.")
          : qcm(h, "Aucun microbe n’est entré. Pourquoi le corps réagit-il ?", [
            ["Le tissu est abîmé, et cela suffit", 1, "Oui : des cellules du tissu blessé libèrent des messagers."],
            ["Un microbe était déjà là, et caché", 0, "Rien ne l’indique. Une épine propre fait déjà venir des cellules.", X.germe],
            ["Le corps se trompe, sans raison", 0, "La réaction est utile : elle prépare l’arrivée des phagocytes.", X.hs]], "Repense à la larve et à son épine."),
        qcm(h, "Au bout de quelques heures, que trouve-t-on en plus dans ce tissu ?", [
          ["Du plasma et des phagocytes", 1, "Oui : du liquide, et aussi des cellules venues du sang."],
          ["Du plasma, sans aucune cellule", 0, "Du liquide sort, mais des phagocytes aussi.", X.place],
          ["Du plasma et de nouveaux nerfs", 0, "Les nerfs étaient déjà là : ils sont stimulés. Cherche ce qui vient du sang.", X.hs]], "Repense aux phagocytes marqués : où étaient-ils à 0 h, puis à 24 h ?"),
      ],
      correction: [{ t: `${Maj(S[0])} : ${S[1][0].toLowerCase()}${S[1].slice(1)}. ${S[2]}` }, { t: m ? "Des phagocytes traversent la paroi des vaisseaux : c’est la diapédèse." : "Une lésion suffit : les cellules abîmées et leurs voisines libèrent des messagers, dont l’histamine." }, { t: "Dans le tissu, on trouve donc plus de plasma, et des phagocytes." }],
    };
  },
};

/* =============================== 6 : la phagocytose =============================== */
const PH = [["Adhésion", "La bactérie se colle à la membrane du phagocyte"], ["Ingestion", "Le phagocyte entoure la bactérie et la fait entrer"], ["Digestion", "La bactérie est découpée dans une vésicule"], ["Rejet des débris", "Des morceaux sortent de la cellule"]];
const ex6 = {
  id: "inn-phagocytose", titre: "Suivre une bactérie avalée", niveau: 1, capacites: cap("2.1"), erreurs: [X.ordre, X.spe, X.hs],
  gen(h) {
    const i = h.int(0, 3), k = h.pick([0, 1, 2].filter((x) => x !== i)), resiste = h.int(0, 1) === 1;
    return {
      enonce: `Un phagocyte rencontre une bactérie que ce corps n’a jamais vue. On observe : « ${PH[i][1]}. »`,
      questions: [
        qcm(h, "Comment s’appelle cette étape ?", PH.map((x, j) => (j === i ? [x[0], 1, "Oui."] : [x[0], 0, `Ce mot décrit autre chose : ${x[1][0].toLowerCase()}${x[1].slice(1)}.`, X.ordre])), "Se coller, faire entrer, découper, rejeter."),
        qcm(h, `Que se passe-t-il juste après l’étape « ${PH[k][0].toLowerCase()} » ?`, PH.filter((_, j) => j !== k).map((x) => (x === PH[k + 1] ? [x[1], 1, "Oui."] : [x[1], 0, PH.indexOf(x) < k ? "Cela se passe avant." : PH.indexOf(x) - k > 2 ? "Il manque deux étapes entre les deux." : "Il manque une étape entre les deux.", X.ordre])), "Suis la bactérie : dehors, puis dedans, puis en morceaux."),
        resiste ? qcm(h, "Certaines bactéries sont avalées, puis se multiplient dans le phagocyte. Quelle étape a échoué ?", [
          ["La digestion", 1, "Oui : elles sont entrées, mais elles n’ont pas été découpées."],
          ["L’adhésion", 0, "Sans adhésion, elles seraient restées dehors.", X.ordre],
          ["L’ingestion", 0, "Elles sont dans la cellule : l’ingestion a donc réussi.", X.ordre]], "Elles sont entrées. Que devait-il leur arriver ensuite ?")
          : qcm(h, "Pourquoi le phagocyte n’a-t-il pas besoin de connaître cette bactérie ?", [
            ["Il reconnaît des motifs communs à de nombreux microbes", 1, "Oui : c’est une défense non spécifique."],
            ["Il porte déjà un anticorps contre chacune des bactéries", 0, "Les anticorps précis viennent plus tard, et d’autres cellules.", X.spe],
            ["Il avale tout ce qu’il touche, même les cellules du corps", 0, "Il épargne les cellules saines du corps.", X.hs]], "Repense au phagocyte devant deux espèces de bactéries, à la première rencontre."),
      ],
      correction: [{ t: `« ${PH[i][1]} » : ${PH[i][0].toLowerCase()}.` }, { t: "L’ordre : adhésion, ingestion, digestion, rejet des débris." }, { t: resiste ? "Une bactérie qui se multiplie dans le phagocyte a résisté à la digestion." : "Un phagocyte reconnaît des motifs communs à beaucoup de microbes : sa défense est non spécifique." }],
    };
  },
};

/* =============================== 7 : deux tubes =============================== */
const TUBES = [
  { f: "du sérum frais d’un animal jamais immunisé", c: "ce sérum frais", base: `des bactéries, et des anticorps chauffés à 55${NB}°C`, e: "bactéries détruites", s: " D’après le cours, il apporte le complément.", x: ["Le sérum frais contient des anticorps contre ces bactéries", "Cet animal n’a jamais été immunisé contre elles. Ce qu’il apporte, c’est le complément.", X.comp] },
  { f: "un messager sécrété par d’autres cellules de défense", c: "ce messager", base: "des phagocytes et des bactéries", e: "bactéries détruites", x: ["Le messager tue ces bactéries, même sans phagocytes", "Aucun tube ne contient le messager sans phagocytes. On ne peut pas le savoir.", X.expl] },
  { f: "des protéines du complément", c: "ces protéines", base: "des phagocytes et des bactéries", e: "bactéries détruites", x: ["Le complément remplace les anticorps contre ces bactéries", "Le tableau ne parle pas d’anticorps. Reste à ce qui change entre les tubes.", X.comp] },
];
const ex7 = {
  id: "inn-tubes", titre: "Comparer deux tubes, puis déduire", niveau: 3, capacites: cap("2.2", "2.4"), erreurs: [X.lu, X.expl, X.comp, X.temoin, X.sens],
  gen(h) {
    const K = h.pick(TUBES), a = [h.int(3, 6), h.int(8, 12), h.int(13, 18)], b = [h.int(28, 38), h.int(52, 62), h.int(70, 84)], t = h.pick([[1, 2, 4], [2, 4, 6], [1, 3, 5]]), P = (v) => `${v}${NB}%`;
    return {
      enonce: `On prépare deux tubes (expérience et valeurs inventées).<br><b>Tube 1</b> : ${K.base}.<br><b>Tube 2</b> : la même chose, avec en plus ${K.f}.${tableau([Maj(K.e), ...t.map((x) => `${x} h`)], [["tube 1", ...a.map(P)], ["tube 2", ...b.map(P)]])}`,
      questions: [
        qcm(h, "Quelle phrase compare le mieux les deux tubes ?", [
          [`À ${t[2]} h, ${P(b[2])} dans le tube 2, alors que le tube 1 ne dépasse pas ${P(a[2])}`, 1, "Oui : même moment, deux valeurs, et un mot qui oppose."],
          [`Le tube 1 donne ${P(a[0])}, ${P(a[1])}, ${P(a[2])} ; le tube 2 donne ${P(b[0])}, ${P(b[1])}, ${P(b[2])}`, 0, "Les valeurs sont recopiées. Il manque le mot qui compare.", X.lu],
          [`À ${t[2]} h, ${P(b[2])} dans le tube 1, alors que le tube 2 ne dépasse pas ${P(a[2])}`, 0, "La phrase est bien faite, mais les deux tubes sont échangés.", X.sens],
        ], "Une comparaison met les deux lots dans la même phrase, au même moment."),
        qcm(h, "Que peut-on déduire de ce tableau ?", [
          [`Il faut ${K.c} pour que la destruction soit forte`, 1, "Oui : c’est la seule chose qui change d’un tube à l’autre."],
          [K.x[0], 0, K.x[1], K.x[2]],
          ["Les bactéries du tube 1 sont plus résistantes que les autres", 0, "Ce sont les mêmes bactéries dans les deux tubes.", X.expl],
        ], "Qu’est-ce que le tube 2 contient de plus ?"),
        qcm(h, `${Maj(K.c)} ${K.c.startsWith("ces") ? "suffisent-elles, seules" : "suffit-il, seul"} ? Quel tube faut-il ajouter pour le savoir ?`, [
          [`Un tube avec les bactéries et ${K.c}`, 1, "Oui : ce témoin montre ce que l’ajout fait sans le reste."],
          ["Un tube avec les bactéries, laissé plus longtemps", 0, "L’ajout n’y est pas. Ce tube ne dit rien de ce qu’il fait seul.", X.temoin],
          [`Un tube avec ${K.c}, sans les bactéries`, 0, "Sans bactéries, il n’y a rien à voir disparaître.", X.temoin],
        ], "Retire tout ce qui pourrait agir, sauf ce que tu testes."),
      ],
      correction: [{ t: `Comparaison : à ${t[2]} h, ${P(b[2])} dans le tube 2, alors que le tube 1 ne dépasse pas ${P(a[2])}.` }, { t: `Déduction : une seule chose change, l’ajout. L’effet fort demande donc ${K.c}.${K.s || ""}` }, { t: `Témoin manquant : des bactéries avec ${K.c}, et rien d’autre.` }],
    };
  },
};

/* =============================== 8 : première partie =============================== */
const ITEMS = [
  (h) => ({ s: "2024, rattrapage (0,5 pt)", q: qcm(h, "« Les gènes du CMH sont : »", [["Multi-alléliques avec dominance absolue.", 0, "Beaucoup d’allèles, oui. Mais aucun ne cache l’autre.", X.dom], ["Bi-alléliques avec dominance absolue.", 0, "Il y a bien plus de deux allèles, et aucun ne domine.", X.dom], ["Multi-alléliques avec codominance.", 1, "Oui : c’est la réponse du corrigé."], ["Bi-alléliques avec codominance.", 0, "Une personne porte deux allèles au plus. Dans la population, il y en a beaucoup.", X.pop]], "Combien d’allèles dans la population ? L’un cache-t-il l’autre ?"), c: "2024, rattrapage : « Multi-alléliques avec codominance. »" }),
  (h) => ({ s: "2017, normale (0,25 pt)", q: qcm(h, "« Les Macrophages reconnaissent spécifiquement les antigènes. »", [["Faux", 1, "Oui, c’est faux : leur défense est non spécifique."], ["Vrai", 0, "Un macrophage avale beaucoup de microbes différents. Le mot « spécifiquement » ne va pas.", X.spe]], "Pèse un seul mot : « spécifiquement »."), c: "2017, III. a : faux. Un macrophage n’est pas réservé à un microbe." }),
  (h) => ({ s: "2017, normale (0,25 pt)", q: qcm(h, "« Les histamines se fixent sur les membranes des cellules cibles pour former le complexe d’attaque membranaire. »", [["Faux", 1, "Oui, c’est faux : ce complexe est fait de protéines du complément."], ["Vrai", 0, "L’histamine élargit les vaisseaux. Qui perce la membrane du microbe ?", X.hs]], "Que fait l’histamine ?"), c: "2017, III. c : faux. Le complexe d’attaque membranaire vient du complément." }),
  (h) => ({ s: "2026, normale (0,25 pt)", q: qcm(h, "« Au cours de la réaction immunitaire non spécifique il y a sécrétion des histamines et des prostaglandines. »", [["Vrai", 1, "Oui : ce sont des messagers de l’inflammation."], ["Faux", 0, "Repense à l’inflammation : qui prévient les vaisseaux ?", X.hs]], "Quels messagers agissent sur les vaisseaux d’un tissu blessé ?"), c: "2026, III. 1 : vrai. Ce sont des messagers de l’inflammation." }),
  (h) => ({ s: "2017, normale (0,5 pt)", q: qcm(h, "« Définissez ce qui suit : L’autogreffe. » Quelle définition convient ?", [["Greffe où le donneur est aussi le receveur", 1, "Oui : le corrigé dit « d’un donneur qui est lui-même le receveur »."], ["Greffe où le donneur est de la même famille", 0, "Auto veut dire soi-même. Un frère est une autre personne.", X.frat], ["Greffe où le donneur a le même groupe ABO", 0, "Le groupe ne suffit pas. Auto veut dire soi-même.", X.sys]], "Le même début que dans « autoportrait »."), c: "2017, II. 2 : « greffe d’un tissu ou d’un organe (greffon) d’un donneur qui est lui-même le receveur. »" }),
  (h) => ({ s: "2026, normale (0,5 pt)", q: qcm(h, "« Citez deux rôles du système du complément. » Quelle réponse convient ?", [["Lyse des microbes et attraction des phagocytes", 1, "Oui : avec l’opsonisation, ce sont les trois rôles du corrigé."], ["Sécrétion d’anticorps et lyse des microbes", 0, "La lyse, oui. Mais le complément ne sécrète pas d’anticorps.", X.comp], ["Digestion des microbes et transport d’oxygène", 0, "Digérer, c’est le phagocyte. L’oxygène, c’est le globule rouge.", X.hs]], "Revois les trois images du complément, dans la leçon."), c: "2026, I. 2 : « Formation du CAM et lyse des agents pathogènes ; Facilitation de la phagocytose (opsonisation) ; Attraction des phagocytes (C3a et C5a). » Deux suffisent." }),
  (h) => ({ s: "2024, rattrapage (0,5 pt)", q: qcm(h, "« Définissez les notions suivantes : Les facteurs du complément. » Quelle définition convient ?", [["Des protéines du sérum qui s’activent en cascade", 1, "Oui : « des protéines sériques qui, en présence d’antigène, s’activent en cascade »."], ["Des cellules du sang qui avalent les microbes", 0, "Ce sont les phagocytes. Le complément est fait de protéines.", X.comp], ["Des anticorps que produit un animal immunisé", 0, "Le complément existe avant toute infection.", X.comp]], "Le sérum ne contient pas de cellules."), c: "2024, I. b : « sont des protéines sériques qui, en présence d’antigène, s’activent en cascade et jouent plusieurs rôles dans les réponses immunitaires »." }),
  (h) => ({ s: "2017, normale (0,5 pt)", q: qcm(h, "« Définissez ce qui suit : Les gènes du complexe majeur d’histocompatibilité. » Quelle définition convient ?", [["Des gènes qui contrôlent les marqueurs CMH", 1, "Oui : « ensemble de gènes qui contrôlent les marqueurs membranaires CMH »."], ["Des gènes qui contrôlent les anticorps", 0, "Les anticorps ont d’autres gènes. Ici, on parle de marqueurs de surface.", X.sys], ["Des protéines qui portent les peptides", 0, "Ce sont les protéines du CMH. La question demande les gènes.", X.support]], "La question porte sur des gènes."), c: "2017, II. 1 : « ensemble de gènes qui contrôlent les marqueurs membranaires CMH (les protéines CMH). »" }),
];
const ex8 = {
  id: "soi-partie-un", titre: "Des questions de première partie", niveau: 1, capacites: cap("1.1", "1.3", "2.1", "2.2"), erreurs: [X.dom, X.pop, X.spe, X.comp, X.hs, X.frat, X.sys, X.support],
  gen(h) {
    // les items 1 à 3 sont des vrai ou faux : deux au plus par tirage
    const M = h.melange(ITEMS.map((f, i) => ({ f, vf: i > 0 && i < 4 }))), trois = M.slice(0, 3);
    if (trois.every((x) => x.vf)) trois[2] = M.find((x) => !x.vf);
    const L = trois.map((x) => x.f(h));
    return { enonce: "Trois questions tirées de sujets nationaux, filière SVT. Les phrases entre guillemets sont celles du sujet. Pour les définitions et les rôles à citer, les choix proposés sont les nôtres.", questions: L.map((x) => ({ ...x.q, q: `<b>Bac ${x.s}.</b> ${x.q.q}` })), correction: L.map((x) => ({ t: x.c })) };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8];
