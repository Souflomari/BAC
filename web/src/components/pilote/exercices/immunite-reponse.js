/* eslint-disable */
// @ts-nocheck
/**
 * Les exercices de la leçon « La molécule jamais vue » (la réponse immunitaire spécifique, filière SVT).
 * Format : voir modele.js. Capacités : svt-svt 5.2.3 à 5.2.7 (docs/referentiel/).
 *
 * Les puits, les lots et les mesures sont des données inventées, et l'énoncé le dit ; la réponse se calcule depuis elles, avec les règles
 * de `immunite-reponse-outils.js`. Les items de première partie sont cités mot pour mot (docs/sujets/svt/), coquilles comprises.
 */
import { NB, fr, lyse, anticorpsFaits } from "../immunite-reponse-outils.js";

const C = { ink: "var(--color-text-primary)", a: "var(--color-signal)", dim: "var(--color-text-tertiary)", bg: "var(--color-surface-base)", cell: "var(--color-surface-raised)", line: "var(--color-border-soft)" };
const cap = (...n) => n.map((k) => `svt-svt 5.${k}`);
const X = {
  uni: "un anticorps ou un lymphocyte cru bon pour tout", seul: "un seul virus cru capable de faire agir des LTc", lu: "résultat mal lu", moule: "l’antigène cru fabriquer la bonne cellule", ordre: "phases dans le désordre", thy: "rôle du thymus et de la moelle échangé", lblt: "LB et LT échangés",
  acd: "l’anticorps cru capable de détruire seul", acin: "l’anticorps cru capable d’entrer dans une cellule", mono: "le CMH ou le peptide oublié", deux: "deux choses changées dans une comparaison", lt4: "LT4 et LTc confondus", seulb: "les LB crus suffisants",
  cont: "le message pris pour un contact", ag: "l’antigène oublié", rep: "le résultat répété à la place d’une cause", inv: "conclusion inverse", oubli: "la mémoire oubliée", mem: "la mémoire attribuée aux anticorps", vite: "plus rapide et plus fort confondus", hs: "une idée sans rapport avec la question", autre: "une comparaison qui prouve autre chose", mit: "la mitose crue changer les gènes",
};
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, erreur }))) });
const tableau = (tete, L) => `<table style="border-collapse:collapse;margin:6px 0 10px;font-size:.95rem;width:100%"><thead><tr>${tete.map((t) => `<th style="border:1px solid var(--color-border-soft);padding:5px 7px;text-align:left;font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((l) => `<tr>${l.map((t) => `<td style="border:1px solid var(--color-border-soft);padding:5px 7px">${t}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const Maj = (s) => s[0].toUpperCase() + s.slice(1);
const ET = (L) => (L.length < 2 ? L.join("") : `${L.slice(0, -1).join(", ")} et ${L[L.length - 1]}`);

/* ---------- les figures ---------- */
const T = (x, y, t, s = 20, a = "middle", w = 500) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="${w}" fill="${C.ink}">${t}</text>`;
/** deux courbes, premier et second contact, sur un quadrillage de lecture */
function courbes({ p, s, max, pas, unite }) {
  const x = (j) => 58 + j * 16, y = (v) => 236 - (196 * v) / max; let g = "";
  for (let v = 0; v <= max + 1e-6; v += pas) g += `<line x1="58" x2="378" y1="${y(v)}" y2="${y(v)}" stroke="${v ? C.line : C.ink}" stroke-width="${v ? 1.5 : 2.5}"/>${T(50, y(v) + 6, fr(v), 18, "end")}`;
  for (let j = 0; j <= 20; j += 2) g += `<line x1="${x(j)}" x2="${x(j)}" y1="40" y2="236" stroke="${C.line}" stroke-width="1"/>${j % 4 ? "" : T(x(j), 258, j, 18)}`;
  const L = (P, d) => `<polyline points="${P.map(([a, b]) => `${x(a)},${y(b).toFixed(1)}`).join(" ")}" fill="none" stroke="${d ? C.ink : C.a}" stroke-width="4" stroke-linejoin="round"${d ? ' stroke-dasharray="11 7"' : ""}/>`;
  return `<svg viewBox="0 0 400 320" role="img" aria-label="Deux courbes en fonction du temps, en jours, de 0 à 20 : le premier contact en tirets, le second en trait plein.">${T(8, 24, unite, 18, "start")}${g}${L(p, 1)}${L(s, 0)}${T(218, 282, "jours après le contact", 18)}<line x1="14" x2="54" y1="306" y2="306" stroke="${C.ink}" stroke-width="4" stroke-dasharray="11 7"/>${T(62, 312, "premier contact", 18, "start")}<line x1="212" x2="252" y1="306" y2="306" stroke="${C.a}" stroke-width="4"/>${T(260, 312, "second", 18, "start")}</svg>`;
}

/* =============================== 1 : quatre puits =============================== */
const ex1 = {
  id: "rep-puits", titre: "Lire des puits", niveau: 1, capacites: cap("2.3"), erreurs: [X.uni, X.lu, X.hs],
  gen(h) {
    const [p, q] = h.pick([["P", "Q"], ["R", "S"], ["M", "N"]]), v = h.melange([p, q, null, h.pick([p, q])]), i = h.pick([0, 1, 2, 3].filter((k) => v[k])), a = v[i], b = a === p ? q : p, mot = (k, s) => (v[k] === s ? "arrêtées" : "nagent"), j = h.pick(["cinq", "dix", "quinze"]), sort = (k) => (k === p ? `Les ${p} s’arrêtent, les ${q} nagent` : `Les ${p} nagent, les ${q} s’arrêtent`);
    return {
      enonce: `Une souris a reçu des bactéries de deux souches, ${p} et ${q}. On met un de ses plasmocytes dans chaque puits, sans contact avec les bactéries. On ajoute des bactéries ${p}, puis des bactéries ${q} (expérience inventée).${tableau(["Puits", `Bactéries ${p}`, `Bactéries ${q}`], [0, 1, 2, 3].map((k) => [String(k + 1), mot(k, p), mot(k, q)]))}`,
      questions: [
        qcm(h, `Que contient le liquide du puits ${i + 1} ?`, [
          [`Des anticorps contre ${a}`, 1, `Oui : seules les bactéries ${a} s’y arrêtent.`],
          [`Des anticorps contre ${b}`, 0, `Dans ce puits, les bactéries ${b} nagent encore. Rien ne les vise.`, X.lu],
          [`Des anticorps contre ${p} et ${q}`, 0, "Alors les deux souches seraient arrêtées. Et un plasmocyte ne fait qu’un type d’anticorps.", X.uni]], "Lis la ligne de ce puits : quelle souche ne nage plus ?"),
        qcm(h, `On verse ce liquide, sans le plasmocyte, sur ${j} nouvelles bactéries ${p} et ${j} nouvelles bactéries ${q}. Que voit-on ?`, [
          [sort(a), 1, "Oui : les anticorps sont libres dans le liquide, et ils gardent leur cible."],
          [sort(b), 0, `C’est l’inverse. Dans ce puits, ce sont les bactéries ${a} qui sont arrêtées.`, X.lu],
          [`Les ${p} et les ${q} s’arrêtent`, 0, "Un anticorps ne se fixe qu’à son antigène.", X.uni],
          [`Les ${p} et les ${q} nagent`, 0, "Les anticorps agissent sans la cellule qui les a faits.", X.hs]], "Dans le puits, le plasmocyte touchait-il les bactéries ?"),
        qcm(h, "Quelle caractéristique de la réponse immunitaire cette expérience montre-t-elle ?", [
          ["La spécificité", 1, "Oui : chaque anticorps vise un seul antigène."],
          ["La mémoire", 0, "Il faudrait comparer un premier et un second contact.", X.hs],
          ["La coopération", 0, "Il faudrait comparer des cellules seules et des cellules ensemble.", X.hs]], "Compare deux souches dans le même puits."),
      ],
      correction: [{ t: `Puits ${i + 1} : les bactéries ${a} sont arrêtées, les bactéries ${b} nagent. Le liquide contient des anticorps contre ${a}.` }, { t: `Sans contact, c’est une substance du liquide qui agit : versé ailleurs, il arrête encore les ${a}, pas les ${b}.` }, { t: "Un plasmocyte ne sécrète qu’un type d’anticorps, contre un seul antigène : c’est la spécificité." }],
    };
  },
};

/* =============================== 2 : les phases =============================== */
const VOIES = [
  { n: "une bactérie libre dans le sang", l: "LB", f: "plasmocytes", ev: ["Un LB fixe l’antigène avec son récepteur.", "Ce LB se divise de nombreuses fois.", "Des plasmocytes sécrètent des anticorps."], m: "Dans la moelle osseuse", o: ["Dans le thymus", "Le thymus fait mûrir les LT. Les LB mûrissent là où ils naissent.", "thy"] },
  { n: "un virus caché dans des cellules", l: "LT8", f: "LTc", ev: ["Un LT8 reconnaît un peptide sur un CMH de classe I.", "Ce LT8 se divise de nombreuses fois.", "Des LTc détruisent des cellules infectées."], m: "Dans le thymus", o: ["Dans la moelle osseuse", "Les LT y naissent. Mais ils mûrissent ailleurs.", "thy"] },
];
const PH = ["Induction", "Amplification", "Phase effectrice"];
const ex2 = {
  id: "rep-phases", titre: "Situer un événement", niveau: 1, capacites: cap("2.3"), erreurs: [X.ordre, X.thy, X.moule, X.mit, X.hs],
  gen(h) {
    const V = h.pick(VOIES), i = h.int(0, 2), s = i === 1 ? 1 : h.pick([0, 1]); // « se divise » dans l’énoncé répondrait à l’autre question
    return {
      enonce: `Le corps répond à ${V.n}. On observe : « ${V.ev[i]} »`,
      questions: [
        qcm(h, "À quelle phase de la réponse est-on ?", PH.map((n, k) => (k === i ? [n, 1, "Oui."] : [n, 0, `Cette phase, c’est plutôt : « ${V.ev[k]} »`, X.ordre])), "Est-ce le début de la réponse, son milieu, ou sa fin ?"),
        s ? qcm(h, `Le lymphocyte choisi se divise. Combien de récepteurs différents auront ses descendants ?`, [
          ["Un seul type, le même que lui", 1, "Oui : la mitose donne des cellules aux mêmes gènes."],
          ["Deux types, un par cellule fille", 0, "La mitose copie l’ADN, puis le partage : les deux filles reçoivent les mêmes gènes.", X.mit],
          ["Autant de types que de cellules", 0, "Alors la plupart ne serviraient à rien contre cet antigène.", X.mit]], "Repense à la mitose : que reçoit chaque cellule fille ?")
          : qcm(h, `Entre le choix du ${V.l} et l’action des ${V.f}, que se passe-t-il ?`, [
            [`Le ${V.l} se multiplie, puis se différencie`, 1, `Oui : beaucoup de cellules, puis des ${V.f}.`],
            [`Le ${V.l} se différencie, puis devient mûr`, 0, "Il était déjà mûr avant la rencontre. Et il manque l’étape où son nombre augmente.", X.ordre],
            [`L’antigène fabrique de nouveaux récepteurs`, 0, "Les récepteurs existaient avant. L’antigène choisit la cellule qui a le bon.", X.moule]], "Au départ, les bonnes cellules sont très peu nombreuses."),
        qcm(h, `Où ce ${V.l} a-t-il mûri ?`, [
          [V.m, 1, V.l === "LB" ? "Oui : il y naît et il y mûrit." : "Oui : il naît dans la moelle osseuse, puis il mûrit dans le thymus."],
          [V.o[0], 0, V.o[1], X.thy],
          ["Dans un ganglion", 0, "C’est là qu’il rencontre l’antigène, une fois mûr.", X.hs]], "Moelle osseuse, thymus, ganglions : naître, mûrir, rencontrer."),
      ],
      correction: [{ t: `Les trois phases : ${V.ev.map((e, k) => `${PH[k].toLowerCase()} (${e[0].toLowerCase()}${e.slice(1, -1)})`).join(", puis ")}.` }, { t: s ? "Par mitose, tous les descendants ont le même récepteur : ils visent tous le même antigène." : `Le ${V.l} choisi se multiplie, puis ses descendants se différencient en ${V.f}.` }, { t: V.l === "LB" ? "Les LB naissent et mûrissent dans la moelle osseuse." : "Les LT naissent dans la moelle osseuse et mûrissent dans le thymus." }],
    };
  },
};

/* =============================== 3 : l'anticorps devant sa cible =============================== */
const CIBLES = [
  { n: "une toxine libre dans le sang", ok: 1, q: "la toxine", effet: "Elle ne peut plus se fixer aux cellules", faux: ["Elle est digérée par les anticorps", "Un anticorps ne digère rien : il se fixe."], fin: ["Un phagocyte, qui avale le complexe", "Oui : il porte des récepteurs pour les anticorps."] },
  { n: "un virus libre dans le sang", ok: 1, q: "le virus", effet: "Il ne peut plus entrer dans une cellule", faux: ["Il est percé par les anticorps", "Un anticorps n’a rien pour percer : il se fixe."], fin: ["Un phagocyte, qui avale le complexe", "Oui : il porte des récepteurs pour les anticorps."] },
  { n: "des bactéries libres dans la lymphe", ok: 1, q: "ces bactéries", effet: "Elles sont attachées entre elles, en paquets", faux: ["Elles sont digérées par les anticorps", "Un anticorps ne digère rien : il se fixe."], fin: ["Un phagocyte, ou le complément", "Oui : l’un avale, l’autre perce la membrane."] },
  { n: "un virus déjà entré dans une cellule", ok: 0, q: "ce virus" },
];
const ex3 = {
  id: "rep-anticorps", titre: "Un anticorps devant sa cible", niveau: 2, capacites: cap("2.3"), erreurs: [X.acd, X.acin, X.uni, X.lt4, X.hs],
  gen(h) {
    const K = h.pick([...CIBLES, CIBLES[3]]), autre = h.pick(["d’une grippe", "d’une angine", "d’une rougeole"]);
    return {
      enonce: `Le corps affronte <b>${K.n}</b>. Il a déjà des anticorps contre ${K.q}.`,
      questions: K.ok ? [
        qcm(h, `Que change la fixation des anticorps pour ${K.q} ?`, [
          [K.effet, 1, "Oui : l’anticorps gêne sa cible en se fixant dessus."],
          [K.faux[0], 0, K.faux[1], X.acd],
          ["Rien, tant qu’aucun LTc n’est arrivé", 0, "L’anticorps agit sans LTc. Les LTc, eux, visent des cellules infectées.", X.hs]], "Imagine la cible couverte d’anticorps. Que lui arrive-t-il ?"),
        qcm(h, "Qui termine le travail ?", [
          [K.fin[0], 1, K.fin[1]],
          ["Le plasmocyte, qui revient sur la cible", 0, "Le plasmocyte sécrète à distance. Il ne vient pas sur la cible.", X.hs],
          ["L’anticorps, qui détruit la cible seul", 0, "Il se fixe, et c’est tout. Il faut une autre défense pour détruire.", X.acd]], "L’anticorps marque la cible. Qui sait lire cette marque ?"),
        qcm(h, `Ces anticorps protègent-ils ${autre}, si la cause est différente ?`, [
          ["Non : chaque anticorps vise un seul antigène", 1, "Oui, c’est cela : la réponse est spécifique."],
          ["Non : les anticorps ne servent qu’une seule fois", 0, "Le verdict est juste, pas la raison. C’est leur forme qui ne convient pas.", X.hs],
          ["Oui : les anticorps attaquent tout ce qui est étranger", 0, "Leurs deux bouts ont une forme précise. Elle ne va qu’à un antigène.", X.uni]], "Que sais-tu de la forme de leurs deux bouts ?"),
      ] : [
        qcm(h, "Que font les anticorps à ce virus ?", [
          ["Rien : ils ne traversent pas la membrane", 1, "Oui : ils n’agissent que dehors."],
          ["Rien : ils attendent un signal des LTc", 0, "Le verdict est juste, pas la raison. Aucun signal ne les ferait entrer.", X.hs],
          ["Ils entrent dans la cellule et s’y fixent", 0, "Un anticorps est trop gros pour traverser la membrane.", X.acin]], "Où circulent les anticorps ?"),
        qcm(h, "Qui peut arrêter cette cellule infectée ?", [
          ["Un LTc sensibilisé contre ce virus", 1, "Oui : il lit le peptide du virus sur le CMH de la cellule."],
          ["Un LT4 sensibilisé contre ce virus", 0, "Le LT4 aide les autres lymphocytes par des messagers. Il ne perce pas les cellules.", X.lt4],
          ["Un plasmocyte formé contre ce virus", 0, "Il sécrète des anticorps, qui restent dehors.", X.acin]], "Il faut une cellule qui en détruit une autre."),
        qcm(h, "De nouveaux virus sortent de la cellule. Que font alors les anticorps ?", [
          ["Ils s’y fixent, et freinent l’infection d’autres cellules", 1, "Oui : dehors, ils retrouvent leur cible."],
          ["Ils les ignorent, car ces virus sont encore nouveaux", 0, "Ce sont des copies du même virus, avec les mêmes antigènes.", X.hs],
          ["Ils les percent, et ensuite les virus sont tous morts", 0, "Un anticorps se fixe. Il ne perce pas.", X.acd]], "Maintenant, les virus sont dehors."),
      ],
      correction: K.ok ? [{ t: `Les anticorps se fixent sur ${K.q}. ${K.effet}.` }, { t: `Pour détruire : ${K.fin[0][0].toLowerCase()}${K.fin[0].slice(1)}.` }, { t: "Un anticorps a deux bouts de même forme : il ne vise qu’un antigène." }] : [{ t: "Un anticorps n’entre pas dans une cellule : le virus caché lui échappe." }, { t: "Un LTc reconnaît le CMH et le peptide du virus, puis détruit la cellule." }, { t: "Les virus qui sortent sont neutralisés par les anticorps. Les deux voies se complètent." }],
    };
  },
};

/* =============================== 4 : un tableau de lyse =============================== */
const ex4 = {
  id: "rep-lyse", titre: "Prévoir une lyse", niveau: 2, capacites: cap("2.3"), erreurs: [X.mono, X.uni, X.seul, X.autre, X.lu, X.hs],
  gen(h) {
    const [p, q] = h.pick([["X", "Y"], ["V", "W"], ["J", "K"]]), s = h.pick([p, q]), a = s === p ? q : p, cas = h.int(0, 2), oui = (b) => (b ? "oui" : "non");
    const cel = h.melange([["saine", null], [`infectée par ${p}`, p], [`infectée par ${q}`, q]]), li = (v) => cel.findIndex((x) => x[1] === v) + 1, paire = (x, y) => `Les lignes ${Math.min(li(x), li(y))} et ${Math.max(li(x), li(y))}`, CAS = [
      { q: `On prend les LTc d’une autre souris, infectée par ${a}. Ils rencontrent une cellule infectée par ${a}, de la même souche. Que devient-elle ?`, r: lyse(a, a), O: [["Détruite : ces LTc visent ce virus", 1, `Oui : même virus, et même CMH.`], [`Intacte : seul ${s} fait agir des LTc`, 0, `Chaque souris a des LTc contre le virus qu’elle a rencontré. Ici, c’est ${a}.`, X.seul], ["Détruite : tout LTc tue une cellule infectée", 0, `Le verdict est juste, pas la raison. Dans le tableau, la cellule infectée par ${a} est restée intacte.`, X.uni]] },
      { q: `On remplace la cellule infectée par ${s} par une cellule d’une autre souche, infectée par ${s} aussi. En quelques heures, que devient-elle ?`, r: lyse(s, s, false), O: [["Intacte : son CMH n’est pas le bon", 1, "Oui : un LTc lit le peptide et le CMH ensemble."], ["Détruite : elle montre le bon peptide", 0, "Le peptide y est, mais sur un autre CMH. Le LTc ne le lit pas.", X.mono], ["Intacte : ce virus n’entre pas chez elle", 0, "L’énoncé dit qu’elle est infectée. Cherche ce qui change dans ce qu’elle montre.", X.lu]] },
      { q: `Une autre souris a rencontré ${p} et ${q}. On met ses LT avec une cellule infectée par ${a}, de même souche. Que devient-elle ?`, r: true, O: [[`Détruite : certains de ses LTc visent ${a}`, 1, "Oui : cette souris a deux groupes de LTc, un par virus."], [`Détruite : chacun de ses LTc vise ${p} et ${q}`, 0, "Le verdict est juste, pas la raison. Un LTc n’a qu’un type de récepteur.", X.uni], [`Intacte : ses LTc hésitent entre ${p} et ${q}`, 0, "Chaque LTc a sa cible. Ceux qui visent l’autre virus ne gênent pas.", X.hs]] },
    ], K = CAS[cas];
    return {
      enonce: `On prélève des LT chez une souris infectée par le virus ${s}, il y a une semaine. On les met avec des cellules de peau de la même souche (expérience inventée).${tableau(["Ligne", "Cellule de peau", "Détruite ?"], cel.map(([n, v], k) => [String(k + 1), n, oui(lyse(s, v))]))}`,
      questions: [
        qcm(h, "Quelles lignes du tableau montrent qu’il faut le bon virus, et pas seulement une infection ?", [
          [paire(p, q), 1, "Oui : les deux sont infectées, et une seule est détruite."],
          [paire(null, s), 0, "Ces deux lignes montrent qu’il faut une infection. Pas laquelle.", X.autre],
          [paire(null, a), 0, "Les deux restent intactes : cette paire ne montre aucune différence.", X.lu]], "Cherche deux cellules infectées, avec deux résultats différents."),
        qcm(h, K.q, K.O, "Vérifie deux choses : le peptide, et le CMH qui le porte."),
        qcm(h, "Quelle caractéristique de la réponse immunitaire ce tableau montre-t-il ?", [
          ["La spécificité", 1, "Oui : ces LTc ne visent qu’un virus."],
          ["La mémoire", 0, "Le tableau ne compare pas deux contacts dans le temps.", X.hs],
          ["La neutralisation", 0, "Neutraliser, c’est ce que font des anticorps. Ici, des cellules agissent.", X.hs]], "Une seule cellule sur trois est détruite."),
      ],
      correction: [{ t: `Les deux cellules infectées ne diffèrent que par le virus. Seule celle de ${s} est détruite : les LTc visent un virus précis.` }, { t: `${K.O[0][0]}.` }, { t: "Les conditions de la lyse : une cellule infectée, par le virus pour lequel les LTc sont sensibilisés, avec le bon CMH. C’est la spécificité." }],
    };
  },
};

/* =============================== 5 : un maillon bloqué =============================== */
const BLOC = [
  { n: "Il empêche les LTc de libérer les perforines.", m: "Le trou dans la membrane", d: "La reconnaissance de la cellule", apres: "les granzymes n’entrent pas" },
  { n: "Il empêche les LTc de fabriquer les granzymes.", m: "La mort programmée de la cellule", d: "Le trou dans la membrane", apres: "le trou sert à faire entrer les granzymes, et il n’y en a pas" },
  { n: "Il cache le CMH de classe I des cellules infectées.", m: "La reconnaissance de la cellule", d: "La fabrication de virus par la cellule", apres: "le LTc passe sans rien lire" },
];
const ex5 = {
  id: "rep-ltc", titre: "Un maillon bloqué", niveau: 1, capacites: cap("2.3"), erreurs: [X.ordre, X.lt4, X.acin, X.lblt, X.hs],
  gen(h) {
    const i = h.int(0, 2), K = BLOC[i];
    const lead = [["La reconnaissance de la cellule", "Le récepteur T se fixe avant que le LTc libère quoi que ce soit."], ["Le trou dans la membrane", "Ce sont les perforines qui percent, et elles sont là."]];
    const Q1 = i === 0 ? [[K.m, 1, "Oui : ce sont les perforines qui percent."], [lead[0][0], 0, lead[0][1], X.ordre], ["La présentation du peptide", 0, "La cellule infectée continue à montrer ce qu’elle fabrique.", X.ordre]]
      : i === 1 ? [[K.m, 1, "Oui : ce sont les granzymes qui la déclenchent."], [lead[0][0], 0, lead[0][1], X.ordre], [lead[1][0], 0, lead[1][1], X.ordre]]
      : [[K.m, 1, "Oui : sans CMH à lire, le LTc ne s’arrête pas."], ["Le trou dans la membrane", 0, "Il manque aussi, mais plus tard. Cherche le premier maillon qui casse.", X.ordre], ["La mort de la cellule infectée", 0, "Elle manque aussi, mais c’est la fin de la chaîne. Cherche le premier maillon qui casse.", X.ordre]];
    return {
      enonce: `On étudie l’action des LTc sur des cellules infectées. On ajoute un produit (inventé). ${K.n}`,
      questions: [
        qcm(h, "Parmi ces maillons, lequel manque en premier ?", Q1, "Reconnaître, percer, faire entrer, faire mourir."),
        qcm(h, "Que deviennent les cellules infectées ?", [
          ["Elles survivent, et font des virus", 1, `Oui : ${K.apres}.`],
          ["Elles meurent, tuées par les LT4", 0, "Les LT4 envoient des messagers. Ils ne détruisent pas ces cellules.", X.lt4],
          ["Elles meurent, tuées par des anticorps", 0, "Un anticorps n’entre pas dans une cellule, et il ne tue pas seul.", X.acin]], "Un maillon manque : la suite peut-elle se faire ?"),
        qcm(h, "Quel type de réponse ce produit bloque-t-il ?", [
          ["Spécifique, à médiation cellulaire", 1, "Oui : l’arme est une cellule, le LTc."],
          ["Spécifique, à médiation humorale", 0, "Humorale veut dire par des anticorps. Ici, c’est une cellule qui agit.", X.lblt],
          ["Non spécifique, par phagocytose", 0, "Le LTc n’avale pas, et il ne vise qu’un antigène.", X.hs]], "Qui agit : des molécules libres, ou des cellules ?"),
      ],
      correction: [{ t: "La chaîne normale : le récepteur T se fixe au CMH et au peptide, les perforines percent, les granzymes entrent, la cellule meurt." }, { t: i === 1 ? "Ici, le trou se fait, mais rien n’entre : la mort programmée ne se déclenche pas. La cellule survit." : `Ici, le premier maillon qui manque : ${K.m[0].toLowerCase()}${K.m.slice(1)}. La cellule survit.` }, { t: "L’arme est une cellule, le LTc : c’est une réponse spécifique à médiation cellulaire." }],
    };
  },
};

/* =============================== 6 : des lots de souris =============================== */
const NOMSL = { b: "LB", t: "LT", bt: "LB + LT", r: "rien" };
const ex6 = {
  id: "rep-lots", titre: "Choisir ses lots", niveau: 3, capacites: cap("2.4", "2.5"), erreurs: [X.seulb, X.lblt, X.autre, X.cont, X.deux, X.ag],
  gen(h) {
    const ag = h.pick(["une toxine", "des globules rouges de mouton", "une protéine étrangère"]), ordre = h.melange(["b", "t", "bt"]), i = ordre.indexOf("bt") + 1, ib = ordre.indexOf("b") + 1, it = ordre.indexOf("t") + 1, sorte = h.int(0, 1);
    const f = (k) => anticorpsFaits({ lb: k !== "t", lt: k !== "b", antigene: true });
    const manque = sorte ? { Q: "Les LT agissent-ils par contact, ou par des messagers ? Quel lot irradié ajouter pour le savoir ?", O: [["LB, antigène, et le liquide où ont vécu des LT activés", 1, "Oui : les messagers sont là, sans les cellules."], ["LB, antigène, et des LT activés pris sur une souris", 0, "Les LT sont là : on ne saura pas si le messager suffit.", X.cont], ["LT, antigène, et le liquide où ont vécu des LT activés", 0, "Il n’y a pas de LB : aucun plasmocyte ne se formera.", X.lblt]], r: "Le lot à ajouter : LB, antigène, et le liquide de culture des LT activés, sans les LT." }
      : { Q: "Quel lot irradié ajouter, pour montrer que ces cellules ne font rien sans l’antigène ?", O: [["LB + LT, sans antigène", 1, "Oui : une seule chose change par rapport au lot qui répond."], ["Aucune cellule, avec l’antigène", 0, "Ce lot montre qu’il faut des cellules. Pas qu’il faut l’antigène.", X.ag], ["LB seuls, sans antigène", 0, "Deux choses changent à la fois : les LT et l’antigène.", X.deux]], r: "Le lot à ajouter : LB + LT, sans antigène. Une seule chose change." };
    return {
      enonce: `On irradie trois lots de souris : elles n’ont plus de lymphocytes. On leur injecte des cellules, puis ${ag}. Une semaine après, on cherche des anticorps dans leur sérum (expérience inventée).${tableau(["Lot", "Cellules injectées"], ordre.map((k, j) => [String(j + 1), NOMSL[k]]))}`,
      questions: [
        qcm(h, "Dans quels lots trouve-t-on beaucoup d’anticorps ?", [
          [`Le lot ${i} seul`, 1, "Oui : il a les LB et les LT."],
          [`Les lots ${Math.min(i, ib)} et ${Math.max(i, ib)}`, 0, `Le lot ${ib} a des LB, mais aucun LT pour les aider.`, X.seulb],
          [`Les lots ${Math.min(i, it)} et ${Math.max(i, it)}`, 0, `Le lot ${it} n’a pas de LB : aucun plasmocyte ne s’y forme.`, X.lblt]], "Qui devient plasmocyte ? Qui l’aide ?"),
        qcm(h, "On veut savoir si les LB peuvent se passer des LT. Quels lots faut-il comparer ?", [
          [`Les lots ${Math.min(i, ib)} et ${Math.max(i, ib)}`, 1, "Oui : les deux ont des LB. Seuls les LT changent."],
          [`Les lots ${Math.min(ib, it)} et ${Math.max(ib, it)}`, 0, "Deux choses changent : les LB et les LT.", X.deux],
          [`Les lots ${Math.min(i, it)} et ${Math.max(i, it)}`, 0, "Ici, ce sont les LB qui changent. Tu montrerais le rôle des LB.", X.autre]], "Une seule chose doit changer d’un lot à l’autre : laquelle ?"),
        qcm(h, manque.Q, manque.O, "Garde tout pareil, sauf ce que tu veux tester."),
      ],
      correction: [{ t: ordre.map((k, j) => `Lot ${j + 1} (${NOMSL[k]}) : ${f(k) ? "beaucoup d’anticorps" : "pas ou très peu d’anticorps"}`).join(". ") + "." }, { t: `Les lots ${Math.min(i, ib)} et ${Math.max(i, ib)} ne diffèrent que par les LT : les LB ont donc besoin des LT. C’est la coopération cellulaire.` }, { t: manque.r }],
    };
  },
};

/* =============================== 7 : une hypothèse à vérifier =============================== */
const FACT = [
  { qui: "qui dorment trop peu", f: "le manque de sommeil", l: "souris privées de sommeil", m: "LTc dans la rate (en milliers)", u: "milliers", d: "la réponse à médiation cellulaire", b: [60, 95], sans: "souris au sommeil normal" },
  { qui: "qui prennent ce médicament", f: "ce médicament", l: "souris traitées", m: "anticorps dans le sérum (UA)", u: "UA", d: "la réponse à médiation humorale", b: [200, 400], sans: "souris non traitées" },
  { qui: "qui manquent de zinc", f: "le manque de zinc", l: "souris nourries sans zinc", m: "interleukines sécrétées (UA)", u: "UA", d: "l’aide que donnent les LT4", b: [40, 90], sans: "souris nourries normalement" },
];
const ex7 = {
  id: "rep-hypothese", titre: "Une hypothèse et des mesures", niveau: 3, capacites: cap("2.4"), erreurs: [X.rep, X.inv, X.lu],
  gen(h) {
    const K = h.pick(FACT), t = h.int(...K.b), baisse = h.int(0, 2) > 0, e = Math.round(t * (baisse ? h.pick([0.3, 0.4, 0.5]) : h.pick([1.4, 1.6]))), F = Maj(K.f);
    const comp = (a, x, mot, b, y) => `${x} ${K.u} chez les ${a}, ${mot} ${y} chez les ${b}`;
    return {
      enonce: `On remarque que des personnes ${K.qui} ont plus souvent des infections. On compare deux lots de souris qui ont reçu le même antigène (données inventées).${tableau(["Lot", Maj(K.m)], [[`1 : ${K.sans}`, String(t)], [`2 : ${K.l}`, String(e)]])}`,
      questions: [
        qcm(h, "Avant de regarder les mesures, quelle hypothèse peut-on proposer ?", [
          [`${F} affaiblit ${K.d}`, 1, "Oui : elle propose une cause, et le tableau peut la tester."],
          [`${F} renforce ${K.d}`, 0, "Alors ces personnes auraient moins souvent des infections.", X.inv],
          [`${F} donne des infections plus souvent`, 0, "C’est ce qu’on a remarqué, redit autrement. Il manque la cause.", X.rep]], "Une hypothèse explique ce qu’on a remarqué. Elle ne le répète pas."),
        qcm(h, "Quelle phrase compare bien les deux lots ?", [
          [comp(K.l, e, "contre", K.sans, t), 1, "Oui : les deux valeurs, et les deux lots."],
          [comp(K.l, t, "contre", K.sans, e), 0, "Les deux valeurs sont échangées. Relis le tableau.", X.lu],
          [`${e} ${K.u} chez les ${K.l}, une valeur plutôt ${baisse ? "basse" : "haute"} pour ce lot`, 0, "Une valeur seule ne compare rien. Il manque celle du témoin.", X.lu]], "Deux lots, deux valeurs, dans la même phrase."),
        qcm(h, "Reprends la bonne hypothèse de la première question. Que devient-elle ?", baisse ? [
          ["Elle est vérifiée : la mesure baisse dans le lot 2", 1, `Oui : ${e} au lieu de ${t}.`],
          ["Elle est vérifiée : la mesure monte dans le lot 2", 0, "Le verdict est juste, pas la lecture. Compare encore les deux nombres.", X.lu],
          ["Elle est rejetée : la mesure baisse dans le lot 2", 0, "Une baisse, c’est justement ce que l’hypothèse prévoyait.", X.inv],
          ["Elle est rejetée : la mesure monte dans le lot 2", 0, "Relis les deux nombres, puis demande-toi ce que l’hypothèse prévoyait.", X.lu]] : [
          ["Elle est rejetée : la mesure monte dans le lot 2", 1, `Oui : ${e} au lieu de ${t}. Il faut chercher une autre cause.`],
          ["Elle est rejetée : la mesure baisse dans le lot 2", 0, "Le verdict est juste, pas la lecture. Compare encore les deux nombres.", X.lu],
          ["Elle est vérifiée : la mesure monte dans le lot 2", 0, "Un affaiblissement donnerait une baisse. On garde les données, pas l’idée.", X.inv],
          ["Elle est vérifiée : la mesure baisse dans le lot 2", 0, "C’est ce qu’elle prévoyait. Mais relis les deux nombres.", X.lu]], "Que prévoit l’hypothèse : une hausse, ou une baisse ?"),
      ],
      correction: [{ t: `Hypothèse : ${K.f} affaiblit ${K.d}. Elle prévoit une baisse dans le lot 2.` }, { t: `Mesures : ${e} ${K.u} dans le lot 2, contre ${t} dans le lot témoin.` }, { t: baisse ? "La mesure baisse, comme prévu : l’hypothèse est vérifiée." : "La mesure monte, au lieu de baisser : l’hypothèse est rejetée. Un résultat inattendu est un résultat." }],
    };
  },
};

/* =============================== 8 : deux contacts =============================== */
const ex8 = {
  id: "rep-courbes", titre: "Premier et second contact", niveau: 2, capacites: cap("2.3", "2.6"), erreurs: [X.lu, X.vite, X.lblt, X.mem, X.oubli],
  gen(h) {
    const ac = h.int(0, 1) === 1, u = ac ? 100 : 500, max = 10 * u, m1 = h.pick([2, 3]) * u, m2 = h.pick([7, 8, 9]) * u, j1 = h.pick([12, 14]), j2 = h.pick([6, 8]);
    const P = [[0, 0], [j1 - 8, 0], [j1 - 3, m1 * 0.55], [j1, m1], [j1 + 3, m1 * 0.6], [20, m1 * 0.25]], S = [[0, 0], [j2 - 5, 0.04 * m2], [j2 - 2, m2 * 0.6], [j2, m2], [j2 + 5, m2 * 0.85], [20, m2 * 0.55]];
    const g = ac ? "les anticorps" : "les LTc", un = ac ? "UA" : "";
    return {
      enonce: `On injecte le même antigène à des souris, deux fois, à trois mois d’écart. On mesure ${ac ? "les anticorps du sérum" : "les LTc de la rate"} (courbes inventées).`,
      figure: courbes({ p: P, s: S, max, pas: 2 * u, unite: ac ? "anticorps (UA)" : "nombre de LTc" }),
      questions: [
        { type: "nombre", q: `Quelle valeur maximale atteint la courbe du <b>second</b> contact ?`, reponse: m2, tol: { abs: 0.9 * u }, unite: un, indice: "Trouve le sommet du trait plein, puis va à gauche jusqu’à l’axe.",
          pieges: [{ v: m1, fb: "C’est le sommet du premier contact, en tirets.", erreur: X.lu }, { v: j2, fb: "C’est trop petit. As-tu donné le jour du sommet ? On demande sa hauteur.", erreur: X.lu }] },
        qcm(h, "Quelle lecture montre que la seconde réponse est plus <b>rapide</b> ?", [
          ["Le maximum du second contact vient plus tôt", 1, "Oui : un temps plus court, c’est une réponse plus rapide."],
          ["Le maximum du second contact est plus haut", 0, "Cette lecture est juste, mais elle montre une réponse plus forte.", X.vite],
          [`Au jour 20, le second garde plus ${ac ? "d’anticorps" : "de LTc"}`, 0, "Cette lecture montre une réponse qui dure plus, ou plus forte. Cherche un temps.", X.vite]], "Une lecture en jours, ou en hauteur ?"),
        qcm(h, "Comment nommes-tu cette réponse, avec sa justification ?", [
          [`À médiation ${ac ? "humorale, car des anticorps" : "cellulaire, car des LTc"} interviennent`, 1, "Oui. Écris aussi « spécifique »."],
          [`À médiation ${ac ? "cellulaire, car des anticorps" : "humorale, car des LTc"} interviennent`, 0, ac ? "Les anticorps sont des molécules libres : c’est la voie humorale." : "Les LTc sont des cellules : c’est la voie cellulaire.", X.lblt],
          [`À médiation ${ac ? "cellulaire, car des LTc" : "humorale, car des anticorps"} interviennent`, 0, "Regarde ce que mesure l’axe : ce n’est pas ce que tu cites.", X.lblt]], "Lis le nom de la grandeur, en haut de l’axe."),
        qcm(h, "Qu’est-ce qui explique la différence entre les deux contacts ?", [
          ["Des lymphocytes mémoire, gardés depuis le premier", 1, "Oui : ils sont déjà nombreux, et prêts."],
          ["Des anticorps, gardés en réserve depuis le premier", 0, "Des anticorps peuvent rester un temps. Mais ils ne se multiplient pas.", X.mem],
          ["Un antigène, devenu plus fort depuis le premier", 0, "C’est le même antigène. Ce qui a changé, c’est la souris.", X.oubli]], "Repense aux souris qui ont reçu des lymphocytes."),
      ],
      correction: [{ t: `Second contact : maximum ≈ ${fr(m2)}${un ? ` ${un}` : ""} vers le jour ${j2}. Premier contact : ≈ ${fr(m1)}${un ? ` ${un}` : ""} vers le jour ${j1}.` }, { t: "Plus tôt : plus rapide. Plus haut : plus forte." }, { t: `On mesure ${g} : réponse spécifique à médiation ${ac ? "humorale" : "cellulaire"}.` }, { t: "Des lymphocytes mémoire sont restés depuis le premier contact." }],
    };
  },
};

/* =============================== 9 : le schéma, et la première partie =============================== */
/* x : les questions du bac auxquelles ce schéma répondrait. */
const SCH = [
  { x: ["2026, II. 3", "2026, III. 3", "2017, I. 3"], L: ["antigène", "LB activés", "?", "anticorps", "complexe immun"], r: ["des plasmocytes", "Oui : ils viennent des LB, et ils sécrètent les anticorps."], f: [["des LTc", "Les LTc viennent des LT8. Ils ne sécrètent pas d’anticorps."], ["des macrophages", "Un macrophage avale et présente. Il ne sécrète pas d’anticorps."]] },
  { x: ["2017, I. 4"], L: ["cellule infectée", "LT8 activés", "?", "perforines et granzymes", "mort de la cellule"], r: ["des LTc", "Oui : ils viennent des LT8, et ils libèrent ces molécules."], f: [["des plasmocytes", "Les plasmocytes viennent des LB. Ils sécrètent des anticorps."], ["des LT4", "Les LT4 envoient des messagers. Ils ne percent pas les cellules."]] },
  { x: ["2026, III. 2", "2026, IV"], L: ["macrophage qui présente l’antigène", "LT4 activés", "?", "LB et LT8 activés qui se multiplient"], r: ["des interleukines", "Oui : c’est le message des LT4."], f: [["des anticorps", "Les anticorps viennent des plasmocytes, plus tard."], ["des perforines", "Les perforines percent une cellule. Elles n’envoient pas d’ordre."]] },
];
/* deux questions du bac qui se répondent ne sortent pas ensemble */
const VOISINES = [["2026, III. 2", "2026, IV"], ["2024, normale, III. 4", "2017, III. b"]];
const schema = (L) => `<div style="display:grid;gap:4px;justify-items:center;margin:8px 0">${L.map((t, i) => `${i ? '<span aria-hidden="true">↓</span>' : ""}<span style="border:2px ${t === "?" ? "dashed var(--color-signal)" : "solid var(--color-text-primary)"};padding:6px 14px;text-align:center;${t === "?" ? "font-weight:700" : ""}">${t}</span>`).join("")}</div>`;
/* Citations du bac : les options sont celles du sujet, elles ne se retouchent pas (dérogation à la règle A5 là où une option est plus longue). */
const ITEMS = [
  (h) => ({ s: "2026, normale (0,5 pt)", q: qcm(h, "« Par rapport à la réponse immunitaire primaire, la réponse secondaire est : »", [["Moins rapide et plus forte.", 0, "Plus forte, oui. Mais le virus disparaît aussi plus tôt.", X.vite], ["Moins rapide et moins forte.", 0, "C’est l’inverse : le corps a gardé des lymphocytes mémoire.", X.oubli], ["Plus rapide et plus forte.", 1, "Oui : c’est la réponse du corrigé."], ["Plus rapide et moins forte.", 0, "Plus rapide, oui. Mais les courbes montent aussi plus haut.", X.vite]], "Revois les deux grippes de la leçon."), c: "2026, II. 2 : « Plus rapide et plus forte. »" }),
  (h) => ({ s: "2024, rattrapage (0,5 pt)", q: qcm(h, "« L’ordre chronologique des étapes de la réaction immunitaire humorale est : »", [["Prolifération → Induction → Phase effectrice.", 0, "Avant de se multiplier, la cellule doit être choisie.", X.ordre], ["Induction → Prolifération → Phase effectrice.", 1, "Oui : choisir, multiplier, agir."], ["Phase effectrice → Prolifération → Induction.", 0, "C’est l’ordre inverse.", X.ordre], ["Induction → Phase effectrice → Prolifération.", 0, "Pour agir, il faut d’abord être nombreux.", X.ordre]], "Une cellule seule suffit-elle pour agir ? Et avant de se multiplier, que lui faut-il ?"), c: "2024, rattrapage, II. 2 : « Induction → Prolifération → Phase effectrice. »" }),
  (h) => ({ s: "2017, normale (0,5 pt)", q: qcm(h, "« La mémoire immunitaire se manifeste par : »", [["Des anticorps qui persistent longtemps, à forte dose, dans le corps;", 0, "Il en reste un peu. Mais ce sont des lymphocytes qui répondent vite.", X.mem], ["Des plasmocytes qui sécrètent de grandes quantités d’anticorps, pour une longue durée;", 0, "Les plasmocytes agissent. Ce qui reste prêt, ce sont des lymphocytes.", X.mem], ["Des lymphocytes spécifiques sensibilisés qui persistent longtemps dans le corps;", 1, "Oui : c’est la réponse du corrigé."], ["Des antigènes que l’organisme garde longtemps dans les organes lymphoïdes.", 0, "Le corps ne garde pas l’ennemi. Il garde des cellules qui le connaissent.", X.hs]], "Qu’a-t-on transféré à la souris 2 ?"), c: "2017, I. 3 : « Des lymphocytes spécifiques sensibilisés qui persistent longtemps dans le corps; »" }),
  (h) => ({ s: "2017, normale (0,5 pt)", q: qcm(h, "« Les lymphocytes Tc reconnaissent les cellules infectées suite à la liaison : »", [["Du récepteur T et du marqueur CD₄ avec le déterminant antigénique et le CMHI ;", 0, "CD₄, c’est le marqueur des LT4.", X.lt4], ["Du récepteur T et du marqueur CD₈ avec le déterminant antigénique et le CMHI;", 1, "Oui : CD₈ et CMH de classe I vont ensemble."], ["Du récepteur T et du marqueur CD₄ avec le déterminant antigénique et le CMHII;", 0, "C’est ce que fait un LT4.", X.lt4], ["Du récepteur T et du marqueur CD₈ avec le déterminant antigénique et le CMHII.", 0, "CD₈ est juste. Mais une cellule infectée montre ce qu’elle fabrique sur la classe I.", X.mono]], "De quel lymphocyte vient un LTc ? Et ce que montre une cellule infectée, l’a-t-elle avalé, ou fabriqué ?"), c: "2017, I. 4 : le récepteur T et CD₈, avec le déterminant antigénique et le CMH I." }),
  (h) => ({ s: "2026, normale (0,5 pt)", q: qcm(h, "« Le complexe immun se forme par liaison entre : »", [["Les anticorps et le complément.", 0, "Le complément peut venir ensuite, sur le complexe.", X.hs], ["Les anticorps et l’antigène.", 1, "Oui : c’est la réponse du corrigé."], ["Les antigènes et le complément.", 0, "Il manque la molécule qui reconnaît l’antigène.", X.hs], ["Les lymphocytes Tc et l’antigène.", 0, "Un LTc lit une cellule. Le complexe immun, lui, est fait de molécules.", X.lblt]], "Repense au tube : qui s’est posé sur les virus ?"), c: "2026, II. 3 : « Les anticorps et l’antigène. »" }),
  (h) => ({ s: "2024, normale (0,5 pt)", q: qcm(h, "« Les anticorps sont des immunoglobulines formées de : »", [["Deux chaines lourdes et quatre chaines légères.", 0, "Deux lourdes, oui. Compte les légères : une par bras.", X.lu], ["Deux chaines lourdes et deux chaines légères.", 1, "Oui : c’est la réponse du corrigé."], ["Quatre chaines lourdes et deux chaines légères.", 0, "Deux légères, oui. Et les lourdes : une par moitié.", X.lu], ["Quatre chaines lourdes et quatre chaines légères.", 0, "Il y en a deux de chaque.", X.lu]], "Un Y a deux moitiés pareilles."), c: "2024, normale, III. 4 : « Deux chaines lourdes et deux chaines légères. »" }),
  (h) => ({ vf: 1, s: "2026, normale (0,25 pt)", q: qcm(h, "« Au cours de la réaction immunitaire spécifique, les lymphocytes T₄ reconnaissent directement l’antigène. »", [["Faux", 1, "Oui, c’est faux : il leur faut une cellule qui présente, avec un CMH de classe II."], ["Vrai", 0, "Pèse le mot « directement ». Que lit un LT4 ?", X.mono]], "Pèse un seul mot : « directement »."), c: "2026, III. 2 : faux. Le LT4 lit un peptide porté par un CMH de classe II." }),
  (h) => ({ vf: 1, s: "2026, normale (0,25 pt)", q: qcm(h, "« Les lymphocytes B interviennent dans la réaction immunitaire spécifique humorale. »", [["Vrai", 1, "Oui : ils deviennent des plasmocytes, qui sécrètent les anticorps."], ["Faux", 0, "D’où viennent les anticorps ? Remonte la chaîne.", X.lblt]], "Humorale : par des anticorps."), c: "2026, III. 3 : vrai." }),
  (h) => ({ vf: 1, s: "2017, normale (0,25 pt)", q: qcm(h, "« Les immunoglobulines sont des protéines sériques qui se lient spécifiquement aux antigènes. »", [["Vrai", 1, "Oui : immunoglobuline est l’autre nom de l’anticorps."], ["Faux", 0, "Immunoglobuline est l’autre nom de l’anticorps. Relis la phrase avec ce mot.", X.uni]], "Remplace « immunoglobulines » par « anticorps »."), c: "2017, III. b : vrai." }),
  (h) => ({ s: "2026, normale (IV, 0,25 pt)", q: qcm(h, "Le sujet demande d’associer à chaque cellule sa fonction. Laquelle « reconnait les antigènes présentés par les protéines du complexe CMH-II et active les réponses immunitaires spécifiques » ?", [["Le lymphocyte Tₕ", 1, "Oui : Tₕ est un autre nom du LT4."], ["Le lymphocyte T₈", 0, "Lui lit les antigènes portés par le CMH de classe I.", X.lt4], ["Le lymphocyte B", 0, "Lui se différencie en plasmocyte.", X.lblt], ["Le macrophage", 0, "Lui présente l’antigène. Il ne le reconnaît pas de façon spécifique.", X.hs]], "Classe II, et un rôle d’aide."), c: "2026, IV : le lymphocyte Tₕ, autre nom du LT4." }),
];
const ex9 = {
  id: "rep-partie-un", titre: "Un schéma, puis la première partie", niveau: 2, capacites: cap("2.6", "2.7"), erreurs: [X.lblt, X.lt4, X.ordre, X.mem, X.vite, X.oubli, X.mono, X.uni, X.lu, X.hs],
  gen(h) {
    const S = h.pick(SCH), M = h.melange(ITEMS).map((f) => f(h)).filter((x) => !(S.x || []).some((k) => x.c.startsWith(k))), a = M[0], b = M.find((x, i) => i > 0 && !(a.vf && x.vf) && !(x.c === a.c) && !VOISINES.some((P) => P.every((k) => a.c.startsWith(k) || x.c.startsWith(k))));
    const err = (t) => (t === "des LT4" || t === "des perforines" ? X.lt4 : t === "des macrophages" || t === "des anticorps" ? X.hs : X.lblt);
    return {
      enonce: `Il manque un cadre dans ce schéma. Puis, deux questions de sujets nationaux, filière SVT : les phrases entre guillemets sont celles du sujet.${schema(S.L)}`,
      questions: [qcm(h, "Que faut-il écrire dans le cadre « ? » ?", [[Maj(S.r[0]), 1, S.r[1]], ...S.f.map(([t, fb]) => [Maj(t), 0, fb, err(t)])], "Lis le cadre d’avant, puis le cadre d’après."), ...[a, b].map((x) => ({ ...x.q, q: `<b>Bac ${x.s}.</b> ${x.q.q}` }))],
      correction: [{ t: `Le schéma complet : ${S.L.map((t) => (t === "?" ? S.r[0] : t)).join(" → ")}.` }, { t: a.c }, { t: b.c }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8, ex9];
