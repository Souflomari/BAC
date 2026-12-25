// @ts-nocheck
/**
 * Les neuf exercices de la leçon « Ce qui fait varier une population » (SVT, SM-A). Plan : docs/refonte/specs/evolution-populations.md §7.
 * Format : voir modele.js. Capacités : svt-svt 4.2.1, 4.2.2, 4.3.1 ; svt-sma 2.2.4, 2.2.5, 2.2.6.
 *
 * Toute réponse chiffrée est CALCULÉE à partir du tirage. Les populations sont d'étude, inventées, et l'énoncé le dit. Les items du bac de
 * l'exercice 1 et les données de l'exercice 8 sont recopiés de docs/sujets/svt/ ; l'année est écrite.
 */
import { fr, derive } from "../evolution-populations-outils.js";
import { PAL_EXO as C } from "../cycles-outils.js";

const X = {
  homo: "deux populations crues égales après une migration", mut: "l’allèle utile créé par le besoin ou le milieu", adapte: "l’individu qui s’adapte", facteur: "un facteur choisi sans indice", derive: "dérive et sélection confondues",
  cause: "la cause donnée à la place du facteur", fond: "l’effet fondateur pris pour une migration", sens: "le sens de la migration ou de la dérive retourné", vague: "une description sans valeurs", saute: "une période sautée",
  explique: "une explication à la place d’une description", lecture: "une valeur lue au mauvais endroit", repro: "la reproduction oubliée dans la chaîne", moyenne: "une migration qui mènerait à la moyenne", parts: "les parts de la migration échangées", oubli: "la part d’origine oubliée",
  total: "les allèles des éliminés encore comptés", indiv: "les individus comptés à la place des allèles", dispar: "un allèle récessif cru vite éliminé", pheno: "un tri des phénotypes cru sans effet sur les allèles", taille: "l’effet de la taille lu à l’envers",
  retour: "la diversité crue revenue avec l’effectif", bon: "un caractère cru bon partout", ressemble: "l’espèce jugée à la ressemblance ou au lieu", fertile: "la descendance fertile oubliée", pop: "l’espèce et la population confondues",
};
const cap = (a, b) => [`svt-svt ${a}`, `svt-sma ${b}`];
const AGIR = cap("4.2.1", "2.2.4"), EFFET = cap("4.2.2", "2.2.5"), ESP = cap("4.3.1", "2.2.6");
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, erreur }))) });
/** Les pièges gardés : à plus de deux tolérances de la réponse, et distincts entre eux. */
const pieges = (rep, tol, L) => { const g = []; for (const [v, fb, erreur] of L) if (Math.abs(v - rep) > 2 * tol && !g.some((p) => Math.abs(p.v - v) <= 2 * tol)) g.push({ v, fb, erreur }); return g; };
const nombre = (q, reponse, tol, indice, L, unite) => ({ type: "nombre", q, reponse, tol: { abs: tol }, indice, ...(unite ? { unite } : {}), pieges: pieges(reponse, tol, L) });
function tire(f, ok) { for (let i = 0; i < 600; i++) { const t = f(); if (ok(t)) return t; } throw new Error("aucun tirage admissible"); }
const TD = "padding:6px 8px 6px 0;border-bottom:1px solid var(--color-border-soft);text-align:left;vertical-align:top";
const tab = (tete, L) => `<table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:.9375rem;line-height:1.35"><thead><tr>${tete.map((t) => `<th style="${TD};font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((r) => `<tr>${r.map((c) => `<td style="${TD}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const mil = (n) => String(n).replace(/(\d)(\d{3})$/, "$1\u00a0$2");
const sont = (n) => (n === 1 ? "1 est" : `${n} sont`);
const ETUDE = "Population d’étude, inventée.";
const SEL = "la sélection naturelle", DER = "la dérive génétique", MIG = "la migration", MUT = "la mutation";

/* ===== 1 : nommer le facteur ===== */
const SIT = [
  { f: SEL, t: "Dans un lac, des hérons chassent à vue. L’eau est devenue claire. En vingt ans, les poissons très colorés sont passés de 60 % à 15 %.", i: "les hérons voient mieux les poissons colorés", c: ["les hérons", "Les hérons sont la cause. On demande le nom du facteur de variation."] },
  { f: SEL, t: "Un champ reçoit chaque année le même herbicide. Les plantes résistantes passent de 1 % à 70 % en huit ans.", i: "les plantes résistantes survivent et font des graines", c: ["l’herbicide", "L’herbicide est la cause. On demande le nom du facteur de variation."] },
  { f: DER, t: "Un incendie laisse onze tortues sur un îlot, sans rapport avec leur couleur. Dix générations plus tard, la couleur brune, sans aucun avantage, est passée de 30 % à 75 %.", i: "très peu d’individus, et aucun avantage", c: ["l’incendie", "L’incendie a réduit l’effectif, mais ce n’est pas un facteur de variation. Lequel agit fort quand on est peu nombreux ?"] },
  { f: DER, t: "Douze plantes isolées sur un rocher se croisent entre elles. La couleur de la fleur ne change rien à leur vie. En quinze générations, l’allèle « blanc » a disparu.", i: "douze individus, et une couleur sans effet", c: ["l’isolement", "L’isolement décrit la situation. On demande le nom du facteur de variation."] },
  { f: MIG, t: "Chaque printemps, des oiseaux du continent s’installent sur une île et s’y reproduisent. L’allèle « bec court », absent de l’île il y a trente ans, y est maintenant courant.", i: "des individus arrivent d’une autre population", m: "L’allèle est nouveau sur l’île, mais il n’y est pas né : des oiseaux l’ont apporté.", c: ["le printemps", "Le printemps dit quand cela se passe. On demande le nom du facteur de variation."] },
  { f: MIG, t: "Un pont relie depuis dix ans deux vallées. Des mulots passent de l’une à l’autre et s’y reproduisent. Les fréquences des allèles des deux vallées se rapprochent.", i: "des mulots passent et se reproduisent", c: ["le pont", "Le pont permet le passage. On demande le nom du facteur de variation."] },
  { f: MUT, t: "Dans un élevage fermé, un rat naît sans poils. Aucun de ses ancêtres ne portait cet allèle : la séquence du gène a changé dans un gamète.", i: "la séquence d’ADN a changé : un allèle est né", c: ["l’élevage", "L’élevage est le lieu. On demande le nom du facteur de variation."] },
  { f: MUT, t: "Un chercheur séquence un gène chez une plante. Une lettre a été remplacée par une autre dans un gamète : cet allèle n’existait nulle part avant.", i: "la séquence d’ADN a changé : un allèle est né", c: ["le gamète", "Le gamète porte le changement. On demande le nom du facteur de variation."] },
];
const NON = {
  [MUT]: { d: "Aucun allèle nouveau n’est né ici. Ceux de la population ont seulement changé de fréquence.", e: "facteur" },
  [SEL]: { d: "Rien dans le texte n’avantage un phénotype.", e: "derive" },
  [DER]: { d: "La dérive, c’est le hasard dans un petit effectif. Ici, un autre indice est donné.", e: "derive" },
  [MIG]: { d: "Personne n’arrive d’une autre population.", e: "facteur" },
};
const FOND = (g, m) => `${g} qui conduit à la formation d’une nouvelle population à partir d’un ${m} groupe de migrants`;
const ITEMS = [
  { q: "« La migration unidirectionnelle selon le modèle insulaire conduit à : » (SM-A 2022, rattrapage)", r: "Des migrants du continent arrivent sur l’île : c’est elle qui change. C’est la réponse du corrigé.", o: [
    ["un changement de la structure génétique de la population \"île\" (de petit effectif)", true, "Oui : c’est la réponse du corrigé."],
    ["un changement de la structure génétique de la population \"continent\" (de grand effectif)", false, "La migration est à sens unique : personne n’arrive sur le continent.", X.sens],
    ["des fréquences alléliques homogènes entre la population \"île\" et la population \"continent\"", false, "Elles se rapprochent, mais le corrigé retient ce qui est sûr : l’île change.", X.homo],
    ["une stabilité des structures génétiques de la population \"île\" et de la population \"continent\"", false, "L’île reçoit des allèles à chaque génération : elle ne peut pas rester stable.", X.sens]] },
  { q: "« L’effet fondateur est un phénomène de : » (SM-A 2022, rattrapage)", r: "L’effet fondateur : une dérive génétique, à partir d’un petit groupe. C’est la réponse du corrigé.", o: [
    [FOND("dérive génétique", "petit"), true, "Oui : c’est la réponse du corrigé."],
    [FOND("dérive génétique", "grand"), false, "Un grand groupe ressemble au continent. Le hasard pèse quand on est peu.", X.taille],
    [FOND("migration", "petit"), false, "Il y a un voyage. Mais ce qui change les fréquences, c’est le hasard de qui est parti.", X.fond],
    [FOND("migration", "grand"), false, "Un grand groupe ressemble au continent, et ce n’est pas le voyage qui change les fréquences.", X.fond]] },
  { q: "« Au cours de la variation génétique de la population, la mutation n’a aucune relation avec la sélection naturelle. » Vrai ou faux ? (SM-A 2022, rattrapage)", r: "Faux : la mutation fournit les allèles que la sélection trie.", o: [
    ["Faux : elle fournit les allèles que la sélection trie", true, "Oui. Le corrigé dit « Faux » ; la raison est la nôtre."],
    ["Faux : la sélection fait muter les allèles utiles", false, "Bon mot, mauvaise raison : la mutation est un hasard, elle ne vise pas.", X.mut],
    ["Vrai : l’une est un hasard, et l’autre est un tri", false, "Ce sont bien un hasard et un tri. Mais que trierait la sélection, sans allèles différents ?", X.facteur]], n: 1 },
];
const ex1 = {
  id: "quel-facteur", titre: "Quel facteur ?", niveau: 1, capacites: EFFET, erreurs: [X.facteur, X.derive, X.cause, X.fond, X.mut, X.sens, X.taille, X.homo],
  gen(h) {
    const a = h.pick(SIT), b = h.pick(SIT.filter((s) => s.f !== a.f)), it = h.pick(ITEMS);
    const q = (s, n) => { const autre = h.pick([MUT, SEL, DER, MIG].filter((f) => f !== s.f && !(s.f === MUT && f === DER))); return qcm(h, `Situation ${n} : quel est le facteur de variation ?`, [[s.f, true, `Oui : ${s.i}.`], [autre, false, (autre === MUT && s.m) || NON[autre].d, [SEL, DER].includes(autre) && [SEL, DER].includes(s.f) ? X.derive : X.facteur], [s.c[0], false, s.c[1], X.cause]], "Un allèle nouveau ? Des arrivants ? Un avantage dans ce milieu ? Très peu d’individus ?"); };
    return {
      enonce: `<p>Deux populations d’étude, inventées.</p><p><b>Situation 1.</b> ${a.t}</p><p><b>Situation 2.</b> ${b.t}</p><p>${it.n ? "La question 3 reprend une proposition du bac, mot pour mot. Les réponses proposées sont de nous." : "La question 3 est un item du bac, mot pour mot."}</p>`,
      questions: [q(a, 1), q(b, 2), qcm(h, it.q, it.o)],
      correction: [{ t: `Situation 1 : ${a.i}. C’est ${a.f}.` }, { t: `Situation 2 : ${b.i}. C’est ${b.f}.` }, { t: it.r }],
    };
  },
};

/* ===== 2 : compléter une chaîne ===== */
const MIL = [
  { m: "Dans un désert de sable clair", p: "des faucons", s: "lézards", v: "sombres", c: "clairs", g: "m" },
  { m: "Dans une prairie jaunie par la sécheresse", p: "des cigognes", s: "sauterelles", v: "vertes", c: "jaunes", g: "f" },
  { m: "Sur une plage de galets gris", p: "des mouettes", s: "crabes", v: "blancs", c: "gris", g: "m" },
  { m: "Dans une forêt aux feuilles mortes brunes", p: "des grives", s: "escargots", v: "jaunes", c: "bruns", g: "m" },
];
const ex2 = {
  id: "chaine-a-completer", titre: "Compléter la chaîne", niveau: 2, capacites: AGIR, erreurs: [X.adapte, X.mut, X.repro],
  gen(h) {
    const M = h.pick(MIL), n0 = h.int(45, 65), n1 = h.int(8, 25), ans = h.pick([10, 15, 20]), ils = M.g === "f" ? "elles" : "ils", Vus = `${M.s} ${M.v}`, Cach = `${M.s} ${M.c}`, mang = M.g === "f" ? "mangées" : "mangés";
    return {
      enonce: `<p>${ETUDE} ${M.m} vivent des ${Vus} et des ${Cach}. La couleur dépend d’un gène. ${M.p[0].toUpperCase()}${M.p.slice(1)} chassent à vue. En ${ans} ans, les ${Vus} passent de ${n0} % à ${n1} %.</p><p>Les ${Vus} se voient de loin → ${ils} sont plus ${mang} → <b>?</b> → leur allèle est moins transmis → sa fréquence diminue.</p>`,
      questions: [
        qcm(h, `Quel maillon manque à la chaîne des ${Vus} ?`, [
          [`${ils} laissent moins de descendants`, true, "Oui : c’est le maillon que l’on oublie le plus."],
          [`${ils} changent peu à peu de couleur`, false, "Un individu garde sa couleur : elle dépend de ses allèles.", X.adapte],
          [`leur allèle mute vers la couleur utile`, false, "Une mutation est un hasard. Le milieu ne la commande pas.", X.mut]], "Que ne peut plus faire un animal mangé ?"),
        qcm(h, `Quelle chaîne explique le succès des ${Cach} ?`, [
          ["moins visibles → plus de survivants → plus de descendants → allèle plus fréquent", true, "Oui : survivre, se reproduire, transmettre."],
          ["moins visibles → vie plus longue → individus plus forts → allèle plus fréquent", false, "Un individu fort sans descendants ne transmet rien. Quel maillon manque ?", X.repro],
          ["moins visibles → ils apprennent à se cacher → leurs petits aussi → allèle plus fréquent".replace("ils", ils), false, "Ce qu’on apprend ne change pas les allèles.", X.adapte]], "Comment un allèle passe-t-il à la génération suivante ?"),
      ],
      correction: [{ t: `Les ${Vus} : plus visibles → plus ${mang} → moins de descendants → allèle moins transmis → fréquence en baisse. La sélection est négative.` }, { t: `Les ${Cach} : moins visibles → plus de survivants → plus de descendants → allèle plus transmis → fréquence en hausse. La sélection est positive.` }, { t: "Le facteur est la sélection naturelle. Une chaîne par phénotype, et la reproduction dans chacune." }],
    };
  },
};

/* ===== 3 : décrire ou expliquer ===== */
const ex3 = {
  id: "decrire-ou-expliquer", titre: "Décrire ou expliquer", niveau: 1, capacites: EFFET, erreurs: [X.saute, X.vague, X.explique, X.lecture],
  gen(h) {
    const S = h.pick([{ v: "capture", s: "papillons", a: "clairs", b: "sombres" }, { v: "ramasse", s: "coquillages", a: "rayés", b: "unis" }, { v: "capture", s: "mulots", a: "roux", b: "gris" }]), a0 = h.pick([1996, 2001, 2005, 2008]), an = [a0, a0 + h.int(5, 8), a0 + h.int(10, 14)];
    const T = tire(() => ({ n: [0, 1, 2].map(() => h.pick([50, 80, 100, 120, 150, 200])), p: [0, 1, 2].map(() => h.int(2, 16) * 5), k: h.int(0, 2) }), ({ n, p, k }) => {
      const c = n.map((x, i) => (x * p[i]) / 100); return c.every(Number.isInteger) && Math.abs(p[1] - p[0]) >= 15 && Math.abs(p[2] - p[1]) >= 10 && (p[1] - p[0]) * (p[2] - p[1]) < 0 && Math.abs(p[2] - p[0]) >= 5 && new Set(n).size > 1 && new Set(n.map((x, i) => x - c[i])).size === 3 && p.every((x) => x !== 50) && n[(k + 1) % 3] !== 100;
    });
    const { n, p, k } = T, c = n.map((x, i) => (x * p[i]) / 100), va = (x, y) => (y > x ? "augmente" : "diminue"), k2 = (k + 1) % 3;
    return {
      enonce: `<p>${ETUDE} On ${S.v} des ${S.s} trois fois, puis on compte les ${S.a}. Les autres sont ${S.b}.</p>${tab(["Année", ...an.map(String)], [["En tout", ...n.map(String)], [`Dont ${S.a}`, ...c.map(String)], [`Part des ${S.a}`, ...p.map((x) => `${x} %`)]])}`,
      questions: [
        nombre(`Combien de ${S.s} ${S.b} y avait-il en ${an[k]} ?`, n[k] - c[k], 0.4, "Le tableau ne les donne pas. Pars du total.", [[c[k], `C’est le nombre de ${S.a}. On demande les ${S.b}.`, X.lecture], [n[k], `C’est le total. Retire les ${S.a}.`, X.lecture], ...[0, 1, 2].filter((i) => i !== k).map((i) => [n[i] - c[i], `Tu as lu la colonne ${an[i]}.`, X.lecture])]),
        nombre(`Quelle est la part des ${S.b} en ${an[k2]}, en % ?`, 100 - p[k2], 0.5, "Les deux parts d’une même année font 100 %.", [[p[k2], `C’est la part des ${S.a}.`, X.lecture], [n[k2] - c[k2], "C’est un nombre d’individus. On demande une part, en %.", X.lecture], [(100 - p[k2]) / 100, "Tu as une fréquence. On la demande en pour cent.", X.lecture]], "%"),
        qcm(h, `« Décrivez l’évolution de la part des ${S.a}. » Quelle phrase écris-tu ?`, [
          [`De ${an[0]} à ${an[1]}, elle ${va(p[0], p[1])} de ${p[0]} % à ${p[1]} %, puis elle ${va(p[1], p[2])} jusqu’à ${p[2]} % en ${an[2]}`, true, "Oui : le sens, les dates, les valeurs, sur les deux périodes."],
          [`De ${an[0]} à ${an[2]}, elle ${va(p[0], p[2])} de ${p[0]} % à ${p[2]} %, sans rien d’autre à signaler`, false, `Tu as sauté ${an[1]} : le sens change à cette date.`, X.saute],
          h.r() < 0.5 ? [`De ${an[0]} à ${an[1]}, elle ${va(p[0], p[1])} jusqu’à ${p[1]} %, car les ${S.a} sont ${p[1] > p[0] ? "moins" : "plus"} visibles, puis c’est l’inverse`, false, "« Car » : c’est une explication. Et le tableau ne parle pas de visibilité.", X.explique]
            : [`De ${an[0]} à ${an[1]}, elle ${va(p[0], p[1])} beaucoup, puis elle ${va(p[1], p[2])} nettement jusqu’à la dernière date`, false, "« Beaucoup », « nettement » : ce sont des avis. Écris les valeurs.", X.vague]], "Que veut dire « décrire » : dire ce qu’on voit, ou dire pourquoi ?"),
      ],
      correction: [{ t: `En ${an[k]} : ${n[k]} − ${c[k]} = ${n[k] - c[k]} ${S.s} ${S.b}.` }, { t: `En ${an[k2]} : 100 − ${p[k2]} = ${100 - p[k2]} % de ${S.s} ${S.b}.` }, { t: `De ${an[0]} à ${an[1]}, la part des ${S.a} ${va(p[0], p[1])} de ${p[0]} % à ${p[1]} %. De ${an[1]} à ${an[2]}, elle ${va(p[1], p[2])} de ${p[1]} % à ${p[2]} %.` }],
    };
  },
};

/* ===== 4 : une île et son continent ===== */
const ex4 = {
  id: "ile-et-continent", titre: "Une île et son continent", niveau: 2, capacites: AGIR, erreurs: [X.parts, X.moyenne, X.oubli, X.sens],
  gen(h) {
    const { a, b, m } = tire(() => ({ a: h.int(1, 9) / 10, b: h.int(1, 9) / 10, m: h.pick([0.1, 0.2, 0.05]) }), (t) => Math.abs(t.a - t.b) > 0.29), un = Math.round(1 / m), f1 = (1 - m) * a + m * b, moy = (a + b) / 2;
    return {
      enonce: `<p>${ETUDE} Sur une île, la fréquence de l’allèle B vaut ${fr(a)}. Sur le continent, très peuplé, elle vaut ${fr(b)}. À chaque génération, 1 habitant de l’île sur ${un} vient du continent. Personne ne fait le chemin inverse. Rien d’autre n’agit.</p><p>Le premier calcul va plus loin que les sujets du bac que nous avons lus. Il aide à comprendre le modèle insulaire.</p>`,
      questions: [
        nombre("Quelle est la fréquence de B sur l’île, une génération plus tard ? Donne la valeur exacte, sans arrondir.", f1, 0.0012, `Sur ${un} habitants, ${un - 1} viennent de l’île et 1 vient du continent.`, [[a, "Un habitant sur ${un} est nouveau, et il apporte les allèles du continent.".replace("${un}", un), X.oubli], [m * a + (1 - m) * b, "Tu as échangé les deux parts : les arrivants sont la petite part.", X.parts], [moy, "Tu as fait la moyenne simple. Les arrivants sont bien moins nombreux que les habitants.", X.moyenne], [a + m * b, "Tu as ajouté les arrivants sans réduire la part de l’île. Les deux parts font 1.", X.oubli], [m * b, "C’est ce qu’apportent les arrivants. Il manque les habitants de l’île.", X.oubli], [(1 - m) * a, "Ce sont les habitants de l’île. Il manque les arrivants.", X.oubli]]),
        qcm(h, "Au bout de très nombreuses générations, de quelle valeur l’île s’approche-t-elle ?", [
          [`${fr(b)}, la valeur du continent`, true, "Oui : le continent ne change pas, l’île le rejoint."],
          [`${fr(moy)}, la moyenne des deux`, false, "Il faudrait que le continent change aussi. Or personne n’y arrive.", X.moyenne],
          [`${fr(a)}, sa valeur de départ`, false, "À chaque génération, des allèles du continent entrent dans l’île.", X.sens]], "Lequel des deux reçoit des migrants ?"),
      ],
      correction: [{ t: `Une génération plus tard : ${fr(1 - m)} × ${fr(a)} + ${fr(m)} × ${fr(b)} = ${fr(f1, 4)}.` }, { t: `L’écart avec le continent diminue à chaque génération : l’île s’approche de ${fr(b)}. Le continent, lui, ne change pas.` }],
    };
  },
};

/* ===== 5 : un allèle récessif qui se cache ===== */
const ex5 = {
  id: "recessif-cache", titre: "Un allèle récessif qui se cache", niveau: 2, capacites: AGIR, erreurs: [X.total, X.indiv, X.pheno, X.dispar],
  gen(h) {
    const { a, b, c } = tire(() => { const b = h.int(12, 26) * 2, c = h.int(4, 20); return { b, c, a: 100 - b - c }; }, (t) => { const q0 = (t.b + 2 * t.c) / 200, q1 = t.b / (2 * (t.a + t.b)); return t.a >= 25 && q1 - t.b / 200 > 0.0125 && q0 - q1 >= 0.05 && Math.abs(q1 * 1000 - Math.round(q1 * 100) * 10) < 4; });
    const S = h.pick([["lapins", "les b//b meurent avant de se reproduire"], ["souris", "les b//b sont stériles"], ["plantes", "les b//b ne fleurissent pas"]]), q0 = (b + 2 * c) / 200, q1 = b / (2 * (a + b)), T = 0.006;
    return {
      enonce: `<p>${ETUDE} On compte 100 ${S[0]} : ${a} sont B//B, ${b} sont B//b et ${c} sont b//b. L’allèle b est récessif, et ${S[1]}. Donne les fréquences au centième.</p>`,
      questions: [
        nombre("Quelle est la fréquence de b dans le groupe de départ ?", q0, T, "Chaque individu porte deux allèles : il y en a 200.", [[c / 100, "Tu as compté les seuls b//b. Les B//b portent aussi un b.", X.indiv], [(b + c) / 100, "Tu as compté des individus. Compte les allèles, sur 200.", X.indiv], [(b + 2 * c) / 100, "Tu as divisé par 100 individus. Ils portent 200 allèles.", X.indiv], [1 - q0, "C’est la fréquence de B.", X.indiv]]),
        nombre("Quelle est la fréquence de b chez ceux qui se reproduisent ?", q1, T, "Retire les b//b, puis recompte tous les allèles.", [[q0, "Les b//b sont retirés : leurs allèles aussi. La fréquence change.", X.pheno], [0, "Les B//b portent encore b, et ils se reproduisent.", X.dispar], [b / 200, `Tu as gardé 200 allèles au total. Il ne reste que ${a + b} individus.`, X.total], [b / (a + b), "Tu as divisé par le nombre d’individus. Chacun porte deux allèles.", X.indiv], [1 - q1, "C’est la fréquence de B.", X.indiv]]),
        qcm(h, "Ce tri recommence à chaque génération. Que devient b, dix générations plus tard ?", [
          ["Il recule sans disparaître, car les B//b le transmettent", true, "Oui : chez eux, b ne se voit pas, et le tri ne les touche pas."],
          ["Il a disparu, car aucun b//b n’a de descendants", false, "Les B//b ont des descendants, et ils transmettent b une fois sur deux.", X.dispar],
          ["Il garde sa fréquence, car le tri vise le phénotype", false, "Le tri vise le phénotype, mais il retire des allèles b à chaque fois.", X.pheno]], "Qui porte encore b après le tri ?"),
      ],
      correction: [{ t: `Au départ : (${b} + 2 × ${c}) ÷ 200 = ${fr(q0, 3)}${Math.abs(q0 * 100 - Math.round(q0 * 100)) < 1e-6 ? "" : `, soit ${fr(Math.round(q0 * 100) / 100, 2)}`}.` }, { t: `Chez les reproducteurs : ${a} + ${b} = ${a + b} individus, donc ${2 * (a + b)} allèles. ${b} ÷ ${2 * (a + b)} ≈ ${fr(q1, 2)}.` }, { t: "b recule à chaque génération, de moins en moins vite : les porteurs B//b ont un phénotype normal." }],
    };
  },
};

/* ===== 6 : lire des tracés ===== */
function deuxCadres(P, G) {
  const n = (v) => v.toFixed(1), H = 52, B = 236, t = (x, y, s, a = "middle", w = 400) => `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" font-size="18" font-weight="${w}" fill="${C.ink}">${s}</text>`;
  const cadre = (x0, x1, L, nom) => { const px = (g) => x0 + ((x1 - x0) * g) / G, py = (v) => B - (B - H) * v; return [0, 0.5, 1].map((v) => `<line x1="${x0}" y1="${n(py(v))}" x2="${x1}" y2="${n(py(v))}" stroke="${v ? C.line : C.ink}" stroke-width="${v ? 1 : 2}"/>${t(x0 - 6, py(v) + 6, fr(v), "end")}`).join("") + `<line x1="${x0}" y1="${H}" x2="${x0}" y2="${B}" stroke="${C.ink}" stroke-width="2"/>` + L.map((l) => `<polyline points="${l.map((v, g) => `${n(px(g))},${n(py(v))}`).join(" ")}" fill="none" stroke="${C.ink}" stroke-width="2.6" stroke-linejoin="round"/>`).join("") + t((x0 + x1) / 2, 34, nom, "middle", 700) + t(x0, B + 22, "0") + t(x1, B + 22, String(G)); };
  const aria = P.map((L, i) => `Cadre ${"AB"[i]} : quatre tracés partent de ${fr(L[0][0])} et finissent à ${L.map((l) => fr(l[G], 2)).join(", ")}`).join(". ");
  return `<svg viewBox="0 0 430 296" role="img" aria-label="Fréquence de B selon les générations. ${aria}.">${t(6, 34, "f(B)", "start")}${cadre(44, 204, P[0], "Cadre A")}${cadre(258, 418, P[1], "Cadre B")}${t(418, B + 48, "générations", "end")}</svg>`;
}
const etendue = (L, G) => Math.max(...L.map((l) => l[G])) - Math.min(...L.map((l) => l[G]));
const ex6 = {
  id: "lire-des-traces", titre: "Lire des tracés", niveau: 2, capacites: AGIR, erreurs: [X.taille, X.derive, X.facteur],
  gen(h) {
    const G = 12, p = h.pick([0.4, 0.5, 0.6]), pe = h.pick([10, 12, 15]), gr = h.pick([600, 800, 1000]), quatre = (N) => { const s = h.int(1, 1e6); return [0, 1, 2, 3].map((i) => derive(p, N, G, s + 7 * i)); };
    const P = tire(() => quatre(pe), (L) => etendue(L, G) >= 0.45 && L.some((l) => l[G] > p + 0.1) && L.some((l) => l[G] < p - 0.1)), Q = tire(() => quatre(gr), (L) => etendue(L, G) <= 0.16);
    const aPetit = h.r() < 0.5, pt = aPetit ? "A" : "B", gd = aPetit ? "B" : "A", monte = h.r() < 0.5, tri = h.r() < 0.5, N = tri ? h.pick([2000, 3000, 5000]) : h.pick([12, 15, 18]), juste = (x) => Math.round((x / 100) * 2 * N) / (2 * N), fin = tri ? [0, 1, 2, 3].map(() => 0.5 + (monte ? 1 : -1) * h.int(32, 44) / 100) : h.melange([h.int(5, 15), h.int(30, 42), h.int(60, 70), h.int(85, 95)]).map(juste);
    return {
      enonce: `<p>${ETUDE} Chaque tracé montre la fréquence de l’allèle B dans une population. Ces populations n’échangent aucun individu. Aucun phénotype n’est avantagé dans ces deux cadres. L’un montre des populations de ${pe} individus, l’autre de ${mil(gr)}.</p><p><b>Une autre étude.</b> Quatre îles de ${mil(N)} individus chacune, même climat, partent toutes de f(B) = 0,5. Aucun individu n’y arrive, aucun n’en part. Vingt générations plus tard, on y trouve ${fin.map((x) => fr(x, 2)).join(" ; ")}.</p>`,
      figure: deuxCadres(aPetit ? [P, Q] : [Q, P], G),
      questions: [
        qcm(h, `Quel cadre montre les populations de ${pe} individus ?`, [
          [`le cadre ${pt}, où les tracés s’écartent`, true, "Oui : plus l’effectif est petit, plus le hasard pèse."],
          [`le cadre ${gd}, où les tracés restent groupés`, false, "Avec beaucoup d’individus, les écarts dus au hasard se compensent. C’est le grand effectif.", X.taille],
          ["aucun des deux : la taille ne s’y lit pas", false, "Elle se lit : compare l’écart entre les tracés, à la fin.", X.taille]], "Dans quel cas le hasard pèse-t-il le plus ?"),
        qcm(h, "Dans l’autre étude, quel facteur explique le mieux ces quatre valeurs ?", [
          [tri ? `la sélection : quatre fois le même sens` : "la dérive : quatre îles, des sens différents", true, tri ? "Oui : le hasard ne pousserait pas quatre grandes populations du même côté." : "Oui : rien de commun ne pousse ces quatre îles."],
          [tri ? "la dérive : les fréquences ont changé partout" : "la sélection : les fréquences ont changé partout", false, tri ? "Dans une grande population, la dérive est faible. Et ici, le sens est commun." : "Avec le même climat, un tri aurait poussé les quatre îles du même côté.", X.derive],
          ["la migration : les îles n’ont pas la même valeur", false, "Les îles n’échangent aucun individu.", X.facteur]], "Compare les quatre sens, puis regarde l’effectif."),
      ],
      correction: [{ t: `Les tracés s’écartent dans le cadre ${pt} : ce sont les populations de ${pe} individus. La dérive y est forte.` }, { t: tri ? `Les quatre îles vont dans le même sens, avec ${mil(N)} individus : une raison commune agit. C’est la sélection naturelle.` : `Les quatre îles partent dans des sens différents, avec ${N} individus : c’est la dérive génétique.` }],
    };
  },
};

/* ===== 7 : après un goulot ===== */
const ex7 = {
  id: "goulot", titre: "Après un goulot", niveau: 2, capacites: AGIR, erreurs: [X.indiv, X.retour, X.mut],
  gen(h) {
    const S = h.pick([["phoques", "Une chasse"], ["cerfs", "Une épidémie"], ["lapins", "Un cyclone"], ["perdrix", "Un hiver très froid"]]), { n, a, b, c, q } = tire(() => { const n = h.pick([10, 20]), q = h.int(1, 4) / 10, G = Array.from({ length: n }, () => (h.r() < q ? 1 : 0) + (h.r() < q ? 1 : 0)), nb = (k) => G.filter((x) => x === k).length; return { n, q, a: nb(0), b: nb(1), c: nb(2) }; }, (t) => t.a >= 1 && t.b >= 1 && t.c >= 1 && Math.abs((t.b + 2 * t.c) / (2 * t.n) - t.q) >= 0.1), f = (b + 2 * c) / (2 * n), rare = h.pick([0.01, 0.02]), eff = h.pick([3000, 5000, 8000]);
    return {
      enonce: `<p>${ETUDE} Une population de ${mil(eff)} ${S[0]} porte trois allèles d’un gène : B, b et c. La fréquence de b vaut ${fr(q)}, celle de c vaut ${fr(rare)}. ${S[1]} ne laisse que ${n} survivants, pris au hasard : ${sont(a)} B//B, ${sont(b)} B//b et ${sont(c)} b//b.</p><p>Un siècle plus tard, la population compte de nouveau ${mil(eff)} individus. Personne n’est venu d’ailleurs.</p>`,
      questions: [
        nombre("Quelle est la fréquence de b chez les survivants ? Donne la valeur exacte, sans arrondir.", f, 0.0012, `${n} survivants portent ${2 * n} allèles. Garde toutes les décimales.`, [[(b + c) / n, "Tu as compté des individus. Compte les allèles b.", X.indiv], [(b + 2 * c) / n, `Tu as divisé par ${n} individus. Ils portent ${2 * n} allèles.`, X.indiv], [c / n, "Tu as oublié les B//b, qui portent un b chacun.", X.indiv], [q, "C’est la fréquence d’avant. Les survivants sont un tirage : recompte.", X.retour]]),
        qcm(h, "Un siècle plus tard, quelle est la fréquence de c ? (Aucune mutation n’a touché ce gène.)", [
          ["0 : ses porteurs ont tous péri", true, "Oui : on ne transmet que ce qu’on porte."],
          [`${fr(rare)} : l’effectif est revenu`, false, "L’effectif revient, pas les allèles perdus.", X.retour],
          [`${fr(2 * rare)} : les plus rares se multiplient`, false, "Pour se multiplier, il faut au moins un exemplaire. Cherche c chez les survivants.", X.retour]], "Cherche c parmi les survivants."),
        qcm(h, "Ailleurs, une population a perdu un allèle. Qu’est-ce qui peut l’y ramener ?", [
          ["l’arrivée d’un migrant qui le porte", true, "Oui. Une mutation au hasard le pourrait aussi, mais c’est très rare."],
          ["un milieu nouveau, où il serait un avantage", false, "La sélection trie les allèles présents. Elle ne crée pas celui qui manque.", X.mut],
          ["un effectif plus grand, pendant longtemps", false, "Recopier les allèles présents ne donne pas celui qui manque, même en grand nombre.", X.retour]], "D’où peut venir un allèle absent ?"),
      ],
      correction: [{ t: `Chez les survivants : (${b} + 2 × ${c}) ÷ ${2 * n} = ${fr(f)}, contre ${fr(q)} avant. Le hasard a changé la fréquence.` }, { t: "Aucun survivant ne porte c : sa fréquence est 0, et elle le reste." }, { t: "C’est un goulot d’étranglement, un cas de dérive génétique. L’effectif revient, la diversité non." }],
    };
  },
};

/* ===== 8 : comme au bac ===== */
const FORET = "la forêt", SAV = "la savane";
const leopards = (h) => {
  const sombre = h.r() < 0.5, foret = h.r() < 0.5, F = sombre ? "sombres" : "clairs", L = foret ? FORET : SAV, cache = sombre === foret, v = foret ? (sombre ? 0.55 : 0.45) : sombre ? 0.01 : 0.99;
  const ch = (vis, dif, chance, n) => `${vis} visibles → ${dif} de mal à approcher les proies → ${chance} de nourriture → ${n} de descendants`;
  return {
    enonce: `<p><b>SM-A 2023, session normale, exercice 4.</b> Les léopards ont un pelage clair ou sombre. « Vu la compétition importante entre les individus de la population pour la nourriture disponible dans le milieu, le léopard doit s’approcher au plus près de sa proie sans se faire repérer. »</p>${tab(["Milieu", "Végétation", "Forme claire", "Forme sombre"], [["Forêt subtropicale humide d’Asie", "forêts denses dominées par des plantes arborées", "0,45", "0,55"], ["Savane d’Afrique", "Forêts moins denses dominées par les plantes herbacées", "0,99", "0,01"]])}`,
    d: [["Presque à égalité en forêt (0,45 et 0,55) ; la forme claire domine en savane (0,99)", true, "Oui : les deux milieux, avec leurs valeurs."], ["La forme sombre domine en forêt (0,55), et elle domine encore en savane (0,01)", false, "0,01, c’est 1 léopard sur 100. Relis la ligne de la savane.", X.lecture], ["La forme claire domine en savane (0,99), car l’herbe haute la cache mieux", false, "« Car » : c’est déjà l’explication. Et il manque la forêt.", X.explique]],
    qe: `« expliquez la répartition phénotypique des léopards dans chaque milieu ». Quelle chaîne écris-tu pour les ${F}, dans ${L} ?`,
    e: [[cache ? ch("moins", "moins", "plus", "plus") : ch("plus", "plus", "moins", "moins"), true, "Oui : le corrigé s’arrête à la nourriture et à la fréquence. Le maillon « descendants » complète la chaîne."], [cache ? ch("plus", "plus", "moins", "moins") : ch("moins", "moins", "plus", "plus"), false, `Compare le pelage et le milieu : dans ${L}, un léopard ${sombre ? "sombre" : "clair"} se voit ${cache ? "mal" : "bien"}.`, X.lecture], [`${cache ? "moins" : "plus"} visibles → le milieu fait muter le gène → pelage mieux adapté → plus de descendants`, false, "Le milieu ne crée pas l’allèle. La mutation est un hasard, le milieu trie ensuite.", X.mut]],
    n: [[SEL, true, "Oui : c’est le mot du corrigé."], [DER, false, "Ici, un phénotype est avantagé, et le milieu dit pourquoi.", X.derive], ["la densité de la forêt", false, "C’est la cause dans le milieu. On demande un des quatre facteurs.", X.cause]],
    r: [`En forêt, les fréquences sont 0,45 (claire) et 0,55 (sombre). En savane : 0,99 et 0,01.`, "Forêt, forme sombre : moins visible → approche mieux ses proies → se nourrit mieux → laisse plus de descendants → 0,55.", "Forêt, forme claire : plus visible → approche moins bien ses proies → se nourrit moins → laisse moins de descendants → 0,45.", "Savane, forme claire : moins visible → approche mieux ses proies → se nourrit mieux → laisse plus de descendants → 0,99.", "Savane, forme sombre : plus visible → approche mal ses proies → se nourrit moins → laisse moins de descendants → 0,01.", "Le facteur est la sélection naturelle."],
  };
};
const temperature = (h) => {
  const chaud = h.r() < 0.5, T = chaud ? 25 : 16, A = chaud ? "ST" : "AR", B = chaud ? "AR" : "ST";
  return {
    enonce: `<p><b>SVT 2016, session normale, exercice 3.</b> Des mouches ont deux phénotypes, [ST] et [AR]. « La population 1 : composée de 90% [AR] et 10% [ST] est maintenue à 25°C. La population 2 : composée de 10% [AR] et 90% [ST] est maintenue à 16°C. » On suit la fréquence de l’allèle ST pendant 23 générations. Valeurs du corrigé :</p>${tab(["Fréquence de l’allèle ST", "au début", "à la 23ᵉ génération"], [["Population 1, à 25 °C", "10 %", "80 %"], ["Population 2, à 16 °C", "90 %", "20 %"]])}`,
    d: [["À 25 °C, ST augmente de 10 % à 80 % ; à 16 °C, il diminue de 90 % à 20 %", true, "Oui : les deux populations, le sens et les valeurs."], ["À 25 °C, ST augmente de 10 % à 80 % ; à 16 °C, il augmente de 20 % à 90 %", false, "À 16 °C, 90 % est la valeur du début. Relis l’ordre des colonnes.", X.lecture], ["À 25 °C, ST augmente parce que la chaleur l’avantage ; à 16 °C, c’est le froid", false, "« Parce que » : c’est déjà l’explication. Et il manque les valeurs.", X.explique]],
    qe: `« montrez comment la sélection naturelle influence la structure génétique de la population de la drosophile. » Que se passe-t-il à ${T} °C ?`,
    e: [[`les [${A}] sont avantagés → ils ont plus de descendants → l’allèle ${A} devient plus fréquent`, true, "Oui : une sélection positive sur cet allèle, à cette température."], [`les [${B}] sont avantagés → ils ont plus de descendants → l’allèle ${B} devient plus fréquent`, false, `À ${T} °C, ST passe de ${chaud ? "10 % à 80 %" : "90 % à 20 %"}, donc ${B} baisse.`, X.bon], [`les [${B}] s’habituent à ${T} °C → ils deviennent [${A}] → l’allèle ${A} devient plus fréquent`, false, "Une mouche garde son phénotype. Ce sont les nombres de descendants qui changent.", X.adapte]],
    n: [["le milieu décide quel allèle est favorisé", true, "Oui : ST est favorisé au chaud, AR au froid."], ["l’allèle ST est favorisé dans tous les milieux", false, "À 16 °C, il passe de 90 % à 20 %.", X.bon], ["la dérive décide quel allèle est favorisé", false, "La dérive ne favorise personne : c’est un hasard. Ici, chaque température a son sens.", X.derive]],
    r: ["À 25 °C, la fréquence de ST augmente de 10 % à 80 %. À 16 °C, elle diminue de 90 % à 20 %.", `À ${T} °C, les mouches [${A}] laissent plus de descendants : l’allèle ${A} devient plus fréquent. La sélection est positive pour ${A} et négative pour ${B}.`, "La température du milieu décide quel allèle est favorisé : la structure génétique de la population change."],
  };
};
const petite = (h) => {
  const n = h.int(8, 14), a = Math.round(2 * n * h.pick([0.3, 0.4])) / (2 * n), z = h.pick([0.75, 0.85, 0.9]), an = h.pick([1950, 1962, 1974]), fin = an + h.pick([40, 50]);
  return {
    enonce: `<p>${ETUDE} En ${an}, ${n} cerfs échappent à un incendie sur une île. Personne n’arrive ensuite. Leurs bois sont lisses ou granuleux : cela ne change rien à leur vie. Le caractère dépend d’un gène à deux allèles, L et g.</p>${tab(["Année", String(an), String(fin)], [["Nombre de cerfs", String(n), "350"], ["Fréquence de g", fr(a, 2), fr(z)]])}`,
    d: [[`De ${an} à ${fin}, l’effectif augmente de ${n} à 350 et la fréquence de g de ${fr(a, 2)} à ${fr(z)}`, true, "Oui : les deux grandeurs, avec leurs dates et leurs valeurs."], [`De ${an} à ${fin}, la fréquence de g augmente beaucoup, et l’effectif augmente encore plus`, false, "« Beaucoup » ne suffit pas. Écris les valeurs du tableau.", X.vague], [`De ${an} à ${fin}, la fréquence de g augmente de ${fr(a, 2)} à ${fr(z)}, car g est avantageux`, false, "« Car » : c’est une explication. Et le texte dit que les bois ne changent rien.", X.explique]],
    qe: "Explique la variation de la fréquence de g. Quelle chaîne écris-tu ?",
    e: [["peu de cerfs → tirage au hasard des gamètes → g se trouve plus transmis → sa fréquence augmente", true, "Oui : au bac, « l’échantillonnage aléatoire des gamètes »."], ["g avantage les cerfs → plus de survivants → plus de descendants → sa fréquence augmente", false, "C’est la chaîne d’une sélection. Or le texte dit que ce caractère ne change rien.", X.derive], ["incendie → les cerfs s’adaptent → l’allèle L se change en g → sa fréquence augmente", false, "Un incendie ne change pas les allèles, et un individu ne change pas les siens.", X.mut]],
    n: [["la dérive génétique, après un goulot", true, "Oui : très peu d’individus, et aucun avantage."], ["la sélection naturelle, après un incendie", false, "Aucun phénotype n’est avantagé dans le texte.", X.derive], ["l’incendie, qui a réduit l’effectif", false, "C’est l’événement. On demande le nom du facteur.", X.cause]],
    r: [`De ${an} à ${fin}, l’effectif passe de ${n} à 350, et la fréquence de g de ${fr(a, 2)} à ${fr(z)}.`, "Effectif très réduit → échantillonnage aléatoire des gamètes → par hasard, g est plus transmis que L → sa fréquence augmente.", "Le facteur est la dérive génétique, favorisée par un goulot d’étranglement."],
  };
};
const ex8 = {
  id: "type-bac", titre: "Décrire, expliquer, nommer", niveau: 3, capacites: EFFET, erreurs: [X.lecture, X.explique, X.vague, X.bon, X.mut, X.adapte, X.derive, X.cause],
  gen(h) {
    const K = h.pick([leopards, temperature, petite])(h);
    return { enonce: K.enonce, questions: [qcm(h, "Quelle phrase décrit ce tableau ?", K.d, "Le sens et les valeurs, sans la raison."), qcm(h, K.qe, K.e, "Un allèle devient fréquent quand il est plus transmis."), qcm(h, "Quelle conclusion écris-tu ?", K.n, "Qu’est-ce qui agit sur les fréquences, d’après tes deux premières réponses ?")], correction: K.r.map((t) => ({ t })) };
  },
};

/* ===== 9 : espèce ou population ===== */
const UNE = "une seule espèce, une seule population", DEUX = "une seule espèce, deux populations", ESPS = "deux espèces différentes";
const CAS = [
  { t: "Des carpes d’un même étang, claires ou foncées, se reproduisent ensemble. Leurs petits sont fertiles.", r: UNE, i: "même lieu, croisements, petits fertiles" },
  { t: "Dans un même bois, des coccinelles rouges à points noirs et des coccinelles noires à points rouges s’accouplent. Leurs petits sont fertiles.", r: UNE, i: "même lieu, croisements, petits fertiles" },
  { t: "Des grenouilles vivent dans deux lacs séparés par une montagne. Réunies au laboratoire, elles ont des petits fertiles.", r: DEUX, i: "petits fertiles, mais deux lieux sans rencontre" },
  { t: "Des mulots vivent sur deux îles, sans aucun échange. Réunis en élevage, ils donnent des petits, eux-mêmes fertiles.", r: DEUX, i: "petits fertiles, mais deux lieux sans rencontre" },
  { t: "Dans une même prairie, deux sortes de criquets se ressemblent beaucoup. Élevés ensemble, ils n’ont jamais de petits.", r: ESPS, i: "aucun petit, malgré la ressemblance" },
  { t: "Dans un même parc, deux sortes de canards ont parfois des petits. Tous ces petits sont stériles.", r: ESPS, i: "des petits, mais stériles" },
];
const FBC = {
  [UNE]: { [DEUX]: ["Ils vivent au même endroit et se croisent : rien ne les sépare.", X.pop], [ESPS]: ["Ils ont des petits fertiles. La différence d’aspect ne compte pas.", X.ressemble] },
  [DEUX]: { [UNE]: ["Ils ne se rencontrent jamais dans la nature : ils ne se croisent pas.", X.pop], [ESPS]: ["Réunis, ils ont des petits fertiles. Vivre loin ne fait pas deux espèces.", X.ressemble] },
  [ESPS]: { [UNE]: ["Vivre au même endroit ne suffit pas. Regarde s’ils ont des petits fertiles.", X.fertile], [DEUX]: ["Pour être de la même espèce, il faut des petits fertiles.", X.fertile] },
};
const ex9 = {
  id: "espece-ou-population", titre: "Espèce ou population", niveau: 1, capacites: ESP, erreurs: [X.pop, X.ressemble, X.fertile],
  gen(h) {
    const [r1, r2] = h.melange([UNE, DEUX, ESPS]), a = h.pick(CAS.filter((c) => c.r === r1)), b = h.pick(CAS.filter((c) => c.r === r2)), quoi = h.r() < 0.5;
    const q = (c, n) => qcm(h, `Cas ${n} : que forment ces animaux ?`, [UNE, DEUX, ESPS].map((o) => (o === c.r ? [o, true, `Oui : ${c.i}.`] : [o, false, FBC[c.r][o][0], FBC[c.r][o][1]])), "Leurs petits sont-ils fertiles ? Puis : se rencontrent-ils ?");
    return {
      enonce: `<p>Deux cas d’étude, inventés.</p><p><b>Cas 1.</b> ${a.t}</p><p><b>Cas 2.</b> ${b.t}</p>`,
      questions: [q(a, 1), q(b, 2), quoi
        ? qcm(h, "Complète : « Une espèce est l’ensemble des individus qui peuvent… »", [["se reproduire entre eux et donner une descendance fertile", true, "Oui : les deux idées y sont."], ["se reproduire entre eux et donner une descendance", false, "Il manque un mot : le mulet est une descendance, mais il est presque toujours stérile.", X.fertile], ["vivre dans un même milieu, où ils se ressemblent beaucoup", false, "Deux espèces peuvent se ressembler et partager un milieu.", X.ressemble]], "Pense au mulet.")
        : qcm(h, "Quelle phrase convient à une population, et pas à toute une espèce ?", [["Ses individus se croisent dans un même lieu", true, "Oui : le lieu fait la différence."], ["Ses individus peuvent avoir des petits fertiles", false, "C’est vrai des deux : c’est la définition de l’espèce.", X.pop], ["Ses individus portent les mêmes gènes", false, "C’est vrai de toute l’espèce. Cherche ce qui est plus petit.", X.pop]], "Laquelle des deux est la plus petite ?")],
      correction: [{ t: `Cas 1 : ${a.i}. Donc ${a.r}.` }, { t: `Cas 2 : ${b.i}. Donc ${b.r}.` }, { t: "Une espèce : l’ensemble des individus qui peuvent se reproduire entre eux et donner une descendance fertile. Une population : des individus d’une même espèce, qui se croisent dans un même lieu." }],
    };
  },
};

// l'espace avant % et °C ne se coupe pas en fin de ligne
const insecable = (v) => (typeof v === "string" ? v.replace(/ (?=%|°C)/g, "\u00a0") : Array.isArray(v) ? v.map(insecable) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, insecable(x)])) : v);
export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8, ex9].map((e) => ({ ...e, gen: (h) => insecable(e.gen(h)) }));
