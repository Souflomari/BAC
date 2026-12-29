/* eslint-disable */
// @ts-nocheck
/**
 * Les exercices de la leçon « La seconde dose » (quand la défense se trompe, quand on l'aide ; filière SVT).
 * Format : voir modele.js. Capacités : svt-svt 5.3.1 à 5.3.4, 5.4.1 et 5.4.2 (docs/referentiel/).
 *
 * Les tableaux, les courbes et les cas sont inventés, et l'énoncé le dit ; la réponse se calcule depuis eux. Les items de première partie sont
 * cités mot pour mot (docs/sujets/svt/, docs/sujets/_incoming/), coquilles comprises.
 */
import { gonfle } from "../immunite-aides-outils.js";

const C = { ink: "var(--color-text-primary)", a: "var(--color-signal)", line: "var(--color-border-soft)" };
const cap = (...n) => n.map((k) => `svt-svt 5.${k}`);
const X = {
  ordre: "un maillon pris pour un autre", igm: "les rôles du mastocyte et du plasmocyte échangés", premier: "l’allergie crue frapper sans préparation", def: "l’allergie prise pour un manque de défense", ser: "ce que transporte un sérum mal compris", lu: "document mal lu", deux: "une comparaison où deux choses changent",
  adn: "le passage de l’ARN à l’ADN oublié", cib: "la cible du VIH mal identifiée", ltc: "la cible des LTc mal identifiée", lat: "la latence prise pour un arrêt du virus", axe: "les deux axes échangés", sero: "séropositif confondu avec malade du SIDA", rap: "rapport et différence confondus", guerit: "un effet mesuré pris pour une guérison",
  pass: "les anticorps reçus crus durer", vacs: "vaccin et sérum échangés", vacu: "un vaccin cru bon pour tout", sans: "un vaccin cru utile sans lymphocytes", mep: "moelle osseuse et moelle épinière échangées", conf: "allergie et SIDA échangés", hs: "une idée sans rapport avec la question",
};
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, O, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(O.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, fb } : { t, fb, erreur }))) });
/** un petit tableau dans l'énoncé */
const tableau = (tete, L) => `<table style="border-collapse:collapse;margin:10px 0;font-size:.95em;width:100%"><thead><tr>${tete.map((t) => `<th style="border:1px solid var(--color-border-soft);padding:5px 7px;text-align:left;font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((l) => `<tr>${l.map((t) => `<td style="border:1px solid var(--color-border-soft);padding:5px 7px">${t}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const Maj = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------- les figures ---------- */
const T = (x, y, t, s = 18, a = "middle", w = 500) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="${w}" fill="${C.ink}">${t}</text>`;
const ligne = (x1, y1, x2, y2, c = C.line, w = 1.5, d = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`;
const trait = (P, c, d) => `<polyline points="${P.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ")}" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round"${d ? ' stroke-dasharray="11 7"' : ""}/>`;

/* =============================== 1 : un maillon bloqué =============================== */
const BLOC = [
  { n: "Il capte les IgE dans le sang, dès leur sortie.", m: "La fixation des IgE sur les mastocytes", r: "La sécrétion d’IgE par des plasmocytes", apres: "les mastocytes ne sont plus armés" },
  { n: "Il empêche les mastocytes de vider leurs grains.", m: "La libération de l’histamine", r: "La fixation des IgE sur les mastocytes", apres: "l’histamine reste dans les grains" },
  { n: "Il prend la place de l’histamine sur les vaisseaux.", m: "L’élargissement des petits vaisseaux", r: "La libération de l’histamine", apres: "l’histamine est là, mais les vaisseaux ne la reçoivent plus" },
];
const CHA = ["La sécrétion d’IgE par des plasmocytes", "La fixation des IgE sur les mastocytes", "La libération de l’histamine", "L’élargissement des petits vaisseaux"];
const ex1 = {
  id: "all-mecanisme", titre: "Bloquer une allergie", niveau: 1, capacites: cap("3.1"), erreurs: [X.ordre, X.igm, X.def, X.premier, X.hs],
  gen(h) {
    const i = h.int(0, 2), K = BLOC[i], al = h.pick(["un pollen", "des poils de chat", "des acariens"]), j = i + 1, faux = CHA.filter((_, k) => k !== j && k !== i), g = h.int(0, 1);
    return {
      enonce: `Une personne est allergique à ${al}. On étudie un produit (situation construite). ${K.n} La personne le prend pendant plusieurs mois, puis elle rencontre son allergène.`,
      questions: [
        qcm(h, "Parmi ces maillons, lequel manque en premier ?", [[K.m, 1, `Oui : ${K.apres}.`], ...faux.map((t) => { const k = CHA.indexOf(t); return k < j ? [t, 0, "Ce maillon vient avant l’action du produit. Il se fait encore.", X.ordre] : [t, 0, "Il manque aussi, mais plus tard. Cherche le premier maillon qui casse.", X.ordre]; })], "Remets la chaîne dans l’ordre : IgE, mastocyte, histamine, vaisseaux."),
        g ? qcm(h, "D’où viennent les IgE de cette personne ?", [
          ["De plasmocytes, venus de lymphocytes B", 1, "Oui : comme tous les anticorps."],
          ["De mastocytes, armés au premier contact", 0, "Le mastocyte porte les IgE. Il ne les fabrique pas.", X.igm],
          ["De l’allergène, entré au premier contact", 0, "L’allergène déclenche la réponse. Il n’apporte pas d’anticorps.", X.hs]], "Les IgE sont des anticorps. Qui sécrète les anticorps ?")
          : qcm(h, "Sans ce produit, pourquoi cette personne réagirait-elle, et pas son voisin ?", [
            ["Un contact passé a armé ses mastocytes", 1, "Oui : c’est la sensibilisation."],
            ["Un manque de lymphocytes la rend fragile", 0, "Elle fait des anticorps : sa défense travaille. Elle se trompe de cible.", X.def],
            ["Un premier contact suffit pour réagir", 0, "Au premier contact, rien ne se voit. Le corps se prépare.", X.premier]], "Que s’est-il passé avant les premiers signes ?"),
        qcm(h, "Avec ce produit, qu’est-ce qui se fait encore ?", [
          [K.r, 1, "Oui : ce maillon vient avant celui que le produit bloque."],
          ...(i < 2 ? [["L’élargissement des petits vaisseaux", 0, "Il vient après le maillon bloqué. La suite ne se fait plus.", X.ordre]] : [["Le gonflement par fuite des vaisseaux", 0, "C’est l’effet de l’histamine sur les vaisseaux, justement ce qui est bloqué.", X.ordre]]),
          ["La sécrétion d’IgE par les mastocytes", 0, "Avec ou sans produit, un mastocyte ne sécrète pas d’anticorps.", X.igm]], "Tout ce qui vient avant le maillon bloqué continue."),
      ],
      correction: [{ t: "La chaîne normale : des plasmocytes sécrètent des IgE, elles se fixent sur les mastocytes, l’allergène revient, l’histamine sort, les vaisseaux s’élargissent." }, { t: `Le produit bloque un maillon : ${K.m[0].toLowerCase()}${K.m.slice(1)} ne se fait plus : ${K.apres}.` }, { t: "Tout ce qui vient avant ce maillon continue ; tout ce qui vient après s’arrête." }, { t: g ? "Les IgE sont des anticorps : des plasmocytes, venus de lymphocytes B, les sécrètent." : "Seule cette personne a été sensibilisée : un contact passé a armé ses mastocytes." }],
    };
  },
};

/* =============================== 2 : le sérum transféré =============================== */
const ALI = [["crevette", "de crevette"], ["arachide", "d’arachide"], ["lait", "de lait"], ["kiwi", "de kiwi"], ["blé", "de blé"]];
const ex2 = {
  id: "all-transfert", titre: "Transférer un sérum", niveau: 2, capacites: cap("3.1"), erreurs: [X.ser, X.lu, X.deux, X.igm, X.hs],
  gen(h) {
    const [a, b] = h.melange(ALI), L = h.melange([[a, a], [null, a], [a, b]]), nom = (s) => (s ? `allergique (${s[0]})` : "sans allergie"), li = (s, e) => L.findIndex((x) => x[0] === s && x[1] === e) + 1, P = (x, y) => `Les endroits ${Math.min(x, y)} et ${Math.max(x, y)}`, R = (s, e) => gonfle(s && s[0], e[0]);
    const cas = h.int(0, 1), S = cas ? [b, b] : [b, a], r = R(...S), Q = `On ajoute un endroit 4 : sérum d’une personne allergique (${b[0]}), puis extrait ${S[1][1]}. Que voit-on ?`;
    return {
      enonce: `En trois endroits de la peau d’un singe sans allergie, on injecte le sérum d’une personne. Le lendemain, on injecte un extrait aux mêmes endroits (expérience inventée).${tableau(["N°", "Sérum", "Extrait", "Peau"], L.map(([s, e], k) => [String(k + 1), nom(s), Maj(e[0]), R(s, e) ? "gonfle" : "rien"]))}`,
      questions: [
        qcm(h, "Quels endroits montrent que la cause vient du sérum ?", [
          [P(li(a, a), li(null, a)), 1, "Oui : même extrait, seul le sérum change."],
          [P(li(a, a), li(a, b)), 0, "Le sérum est le même aux deux endroits. Cette paire teste l’extrait.", X.lu],
          [P(li(null, a), li(a, b)), 0, "Deux choses changent : le sérum et l’extrait. Et aucun des deux ne gonfle.", X.deux]], "Il faut le même extrait, et deux sérums différents."),
        qcm(h, Q, r ? [
          ["La peau gonfle : ces IgE visent cet extrait", 1, `Oui : ce sérum porte des IgE contre l’extrait ${b[1]}.`],
          ["La peau gonfle : tout sérum d’allergique agit", 0, "Le verdict est juste, pas la raison. Regarde la ligne où le sérum et l’extrait ne vont pas ensemble.", X.ser],
          ["Rien ne change : ce singe n’est pas allergique", 0, "Il ne l’est pas, et pourtant un endroit a gonflé.", X.ser]] : [
          ["Rien ne change : ces IgE visent autre chose", 1, `Oui : ce sérum porte des IgE contre l’extrait ${b[1]}, pas ${a[1]}.`],
          ["Rien ne change : ce singe n’est pas allergique", 0, "Le verdict est juste, pas la raison. Sa peau a pourtant gonflé à un endroit.", X.ser],
          ["La peau gonfle : tout sérum d’allergique agit", 0, "Regarde la ligne où le sérum et l’extrait ne vont pas ensemble.", X.ser]], "Les IgE du sérum vont-elles avec l’extrait injecté ?"),
        qcm(h, "Dans la peau qui gonfle, où se sont fixées les IgE du sérum ?", [
          ["Sur des mastocytes", 1, "Oui : ils attendent dans la peau, et ils contiennent l’histamine."],
          ["Sur des plasmocytes", 0, "Les plasmocytes sécrètent des anticorps. Ils ne libèrent pas d’histamine.", X.igm],
          ["Sur des globules rouges", 0, "Ils transportent l’oxygène. Ils n’ont pas d’histamine à libérer.", X.hs]], "Quelle cellule des tissus est pleine de grains ?"),
      ],
      correction: [{ t: `${P(li(a, a), li(null, a))} : même extrait, sérums différents. Un seul gonfle, donc le sérum apporte la cause.` }, { t: `${P(li(a, a), li(a, b))} : même sérum, extraits différents. Le sérum ne vise que l’extrait ${a[1]}.` }, { t: `Endroit 4 : ${r ? "les IgE et l’extrait vont ensemble, la peau gonfle" : "les IgE et l’extrait ne vont pas ensemble, rien ne change"}.` }, { t: "Dans la peau, les IgE du sérum se fixent sur des mastocytes. Ce sont eux qui libèrent l’histamine." }],
    };
  },
};

/* =============================== 3 : une étape du cycle bloquée =============================== */
const CYC = ["La fixation du virus au récepteur CD4", "La copie de l’ARN viral en ADN", "L’insertion de l’ADN viral", "La fabrication des protéines du virus"];
const MED = [
  { n: "se fixe sur la gp120 et la recouvre", j: 0, r: "le virus ne s’accroche plus aux cellules" },
  { n: "bloque la transcriptase inverse", j: 1, r: "l’ARN du virus reste en ARN" },
  { n: "bloque une enzyme du virus : l’ADN viral est fabriqué, mais il reste à part", j: 2, r: "l’ADN viral ne rejoint pas celui de la cellule" },
];
const ex3 = {
  id: "vih-cycle", titre: "Bloquer le cycle du VIH", niveau: 1, capacites: cap("3.2"), erreurs: [X.ordre, X.adn, X.cib, X.guerit, X.hs],
  gen(h) {
    const M = h.pick(MED), j = M.j, V = h.int(0, 1), autres = CYC.filter((_, k) => k !== j);
    return {
      enonce: `On ajoute un médicament à des LT4 en culture, puis des VIH. Ce médicament ${M.n}.`,
      questions: [
        qcm(h, "Quelle est la première étape qui ne se fait plus ?", [[CYC[j], 1, `Oui : ${M.r}.`], ...h.melange(autres).slice(0, 2).map((t) => [t, 0, CYC.indexOf(t) < j ? "Cette étape vient avant. Elle se fait encore." : "Elle ne se fait plus, mais elle vient plus tard. Cherche la première.", X.ordre])], "Fixer, entrer, copier, insérer, fabriquer, sortir."),
        V ? qcm(h, "Dans une cellule sans médicament, quel est le trajet de l’information du virus ?", [
          ["ARN du virus, ADN, ARN, protéines", 1, "Oui : l’ARN est copié en ADN, puis la cellule le lit comme ses gènes."],
          ["ADN du virus, ARN, ADN, protéines", 0, "Le virus arrive avec de l’ARN, pas avec de l’ADN.", X.adn],
          ["ARN du virus, protéines, ADN, ARN", 0, "Une protéine ne sert pas de modèle pour faire de l’ADN.", X.adn]], "En quoi sont écrits les gènes du VIH ? Et ceux de la cellule ?")
          : qcm(h, "On refait l’essai avec des lymphocytes B, sans médicament. Que se passe-t-il ?", [
            ["Le virus n’entre pas : ils n’ont pas de CD4", 1, "Oui : sans CD4, la gp120 ne s’accroche pas."],
            ["Le virus entre : tout lymphocyte porte du CD4", 0, "CD4 est le récepteur des LT4. Un LB n’en porte pas.", X.cib],
            ["Le virus n’entre pas : ils font des anticorps", 0, "Le verdict est juste, pas la raison. Un LB en culture n’a pas eu le temps d’en faire.", X.hs]], "Quel récepteur le virus cherche-t-il ?"),
        qcm(h, "On donne ce médicament à une personne déjà infectée. Qu’en attend-on ?", [
          ["Moins de cellules nouvellement infectées", 1, "Oui : les LT4 peuvent alors remonter."],
          ["La disparition de l’ADN du virus déjà inséré", 0, "Ce médicament agit avant l’insertion, ou pendant. L’ADN déjà inséré reste.", X.guerit],
          ["Une protection contre les autres virus", 0, "Il vise une pièce du VIH. Les autres virus n’y sont pas sensibles.", X.hs]], "Certaines cellules sont déjà infectées. Que peut-il pour elles ?"),
      ],
      correction: [{ t: `Ce médicament ${M.n}. Donc ${M.r}. ${CYC[j]} ne se fait plus, ni la suite.` }, { t: "Le trajet du VIH : son ARN est copié en ADN, inséré dans l’ADN de la cellule, puis lu en ARN et en protéines." }, { t: "Le virus n’entre que dans des cellules qui portent CD4. L’ADN déjà inséré, lui, reste : le médicament freine l’infection, il ne guérit pas." }],
    };
  },
};

/* =============================== 4 : deux courbes, deux axes =============================== */
const EXP = ["10²", "10³", "10⁴", "10⁵", "10⁶", "10⁷"];
function vihFig({ fin, dep, pal, crit, bas }) {
  const x = (a) => 58 + a * 25.5, y = (v) => 220 - (v * 170) / 1200, z = (e) => 220 - ((e - 2) * 170) / 5; let g = "";
  for (let v = 0; v <= 1200; v += 200) g += `${ligne(58, y(v), 364, y(v), v ? C.line : C.ink, v ? 1.5 : 2.5)}${v % 400 ? "" : T(52, y(v) + 6, v, 17, "end")}`;
  EXP.forEach((t, i) => { g += T(370, z(i + 2) + 6, t, 17, "start"); });
  for (let a = 0; a <= 12; a += 2) g += `${ligne(x(a), 50, x(a), 220)}${T(x(a), 242, a, 17)}`;
  const L = [[0, dep], [0.4, dep * 0.6], [1, dep * 0.68], [crit, bas], [Math.min(fin, 12), 30]], V = [[0, 2.2], [0.25, 6.2], [0.6, 5], [1, pal], [crit - 1.5, pal + 0.2], [crit, pal + 1], [Math.min(fin, 12), 6.6]];
  return `<svg viewBox="0 0 410 316" role="img" aria-label="Deux courbes selon les années après l’infection : en tirets les LT4, axe de gauche ; en trait plein la charge virale, axe de droite.">${T(4, 20, "LT4 (par µL)", 17, "start")}${T(406, 20, "VIH (copies/mL)", 17, "end")}${g}${trait(V.map(([a, e]) => [x(a), z(e)]), C.a)}${trait(L.map(([a, v]) => [x(a), y(v)]), C.ink, 1)}${T(211, 266, "années après l’infection", 17)}${ligne(20, 296, 60, 296, C.ink, 4, "11 7")}${T(68, 302, "LT4", 17, "start")}${ligne(170, 296, 210, 296, C.a, 4)}${T(218, 302, "charge virale", 17, "start")}</svg>`;
}
const ex4 = {
  id: "vih-courbes", titre: "Deux courbes, deux axes", niveau: 2, capacites: cap("3.2", "3.3"), erreurs: [X.axe, X.lu, X.lat, X.sero, X.hs],
  gen(h) {
    const dep = h.pick([800, 1000, 1200]), crit = h.pick([6, 8]), fin = crit + 3, pal = h.pick([3, 4]), bas = h.pick([200, 400]), D = { dep, crit, fin, pal, bas };
    return {
      enonce: "Voici l’évolution chez une personne infectée par le VIH et non traitée (courbes inventées). Les traits de lecture vont de 200 en 200 pour les LT4.",
      figure: vihFig(D),
      questions: [
        { type: "nombre", q: `Combien de LT4 par µL lis-tu à l’année ${crit} ?`, reponse: bas, tol: { abs: 40 }, unite: "par µL", indice: "Les tirets se lisent sur l’axe de gauche. Monte depuis l’année, puis va à gauche.",
          pieges: [{ v: dep, fb: "C’est la valeur du départ, à l’année 0.", erreur: X.lu }, { v: 10 ** (pal + 1), fb: "Cette valeur est sur l’axe de droite, celui du virus.", erreur: X.axe }] },
        qcm(h, "Entre les années 1 et 4, que fait le virus dans le corps ?", [
          ["Il se multiplie encore, et des LT4 sont détruits", 1, "Oui : la charge n’est pas nulle, et les tirets descendent."],
          ["Il dort dans les LT4, sans se multiplier", 0, "Alors les LT4 ne baisseraient pas. Regarde les tirets.", X.lat],
          ["Il a disparu du sang, grâce aux anticorps", 0, `Lis l’axe de droite : la charge reste vers ${EXP[pal - 2]}.`, X.lat]], "Lis les deux courbes sur cette période, pas une seule."),
        qcm(h, "À l’année 2, cette personne n’a aucun signe de maladie. Comment la décrire ?", [
          ["Séropositive, sans SIDA déclaré", 1, "Oui : elle a des anticorps contre le VIH, et assez de LT4."],
          ["Séropositive, avec un SIDA déclaré", 0, "Le SIDA se déclare quand les LT4 manquent et que des maladies opportunistes arrivent.", X.sero],
          ["Séronégative, car elle va bien", 0, "Séronégatif veut dire : aucun anticorps contre le VIH dans le sérum. Cela ne dit rien de la santé.", X.sero]], "Que cherche-t-on dans le sérum ? Et que voit-on chez un malade du SIDA ?"),
        qcm(h, `À l’année ${fin}, à quoi cette personne est-elle exposée ?`, [
          ["À des maladies opportunistes", 1, "Oui : les défenses sont trop faibles pour des microbes ordinaires."],
          ["À des réactions allergiques", 0, "L’allergie est une défense qui se trompe de cible. Ici, la défense manque.", X.hs],
          ["À une seconde infection plus douce", 0, "Sans LT4, la mémoire ne suffit plus à la protéger.", X.hs]], "Presque plus de LT4 : que deviennent les deux réponses ?"),
      ],
      correction: [{ t: `Les LT4 se lisent à gauche : environ ${dep} par µL au départ, environ ${bas} à l’année ${crit}.` }, { t: `Le virus se lit à droite : un pic, puis un palier vers ${EXP[pal - 2]} copies/mL. Il n’est pas nul : le virus se multiplie toujours.` }, { t: `Séropositif : des anticorps contre le VIH dans le sérum. Le SIDA vient plus tard, quand les LT4 sont trop peu nombreux et que des maladies opportunistes apparaissent.` }],
    };
  },
};

/* =============================== 5 : deux lots, un vaccin d'essai =============================== */
const ex5 = {
  id: "vih-vaccin", titre: "Comparer deux lots", niveau: 3, capacites: cap("3.2", "4.2"), erreurs: [X.rap, X.lu, X.guerit, X.ltc, X.hs],
  gen(h) {
    const v = h.pick([4, 5, 6, 8]), k = h.pick([3, 4, 5, 6]), n = v * k, v2 = v + 1, m = h.pick([2, 3]), n2 = n * m, a = h.pick(["des macaques", "des singes"]);
    return {
      enonce: `On teste un vaccin contre un virus proche du VIH chez ${a}. Tous sont ensuite exposés au virus. On mesure la charge virale, en 10⁴ copies/mL (données inventées).${tableau(["Lot", "à 8 semaines", "à 24 semaines"], [["Vaccinés", String(v), String(v2)], ["Non vaccinés", String(n), String(n2)]])}`,
      questions: [
        { type: "nombre", q: "À 8 semaines, combien de <b>fois</b> la charge des non vaccinés est-elle plus grande ?", reponse: k, tol: { abs: 0.05 }, unite: "fois", indice: "« Combien de fois » : on divise la grande valeur par la petite.",
          pieges: [{ v: n - v, fb: "Tu as fait une soustraction. « Combien de fois » demande une division.", erreur: X.rap }, { v: n2 / v2, fb: "Ce sont les valeurs à 24 semaines. On demande 8 semaines.", erreur: X.lu }] },
        qcm(h, "Quelle phrase compare bien l’évolution des deux lots, de 8 à 24 semaines ?", [
          [`Elle est multipliée par ${m} sans vaccin, et augmente peu avec`, 1, `Oui : de ${n} à ${n2}, contre de ${v} à ${v2}.`],
          [`Elle est multipliée par ${m} avec vaccin, et augmente peu sans`, 0, "Les deux lots sont échangés. Relis les lignes.", X.lu],
          [`Elle est multipliée par ${m} dans les deux lots, avec un écart`, 0, `Chez les vaccinés, elle passe de ${v} à ${v2}. Est-ce ${m} fois plus ?`, X.lu]], "Prends un lot à la fois : combien de fois plus ?"),
        qcm(h, "Que peut-on déduire sur ce vaccin ?", [
          ["Il freine la multiplication du virus", 1, "Oui : la charge reste basse, mais elle n’est pas nulle."],
          ["Il élimine le virus des animaux", 0, `Il reste ${v2} × 10⁴ copies/mL à 24 semaines. Le virus est toujours là.`, X.guerit],
          ["Il empêche le virus d’entrer en eux", 0, "Les vaccinés portent le virus dans leur sang. Il est donc entré.", X.guerit]], "La valeur des vaccinés est-elle nulle ?"),
        qcm(h, "Les vaccinés ont beaucoup de LTc contre ce virus. Comment ces cellules agissent-elles ?", [
          ["Elles détruisent les cellules infectées", 1, "Oui : moins de cellules infectées, donc moins de virus fabriqués."],
          ["Elles détruisent les virus libres", 0, "Un LTc lit un peptide sur le CMH d’une cellule. Un virus n’en a pas.", X.ltc],
          ["Elles sécrètent des anticorps", 0, "Ce sont les plasmocytes qui sécrètent des anticorps.", X.hs]], "Où un LTc lit-il sa cible ?"),
      ],
      correction: [{ t: `À 8 semaines : ${n} ÷ ${v} = ${k}. La charge des non vaccinés est ${k} fois plus grande.` }, { t: `De 8 à 24 semaines : de ${n} à ${n2} sans vaccin (× ${m}), de ${v} à ${v2} avec vaccin (elle augmente peu).` }, { t: "Le vaccin freine la multiplication du virus. Il ne l’élimine pas, car la charge n’est pas nulle." }, { t: "Les LTc détruisent les cellules infectées, celles qui fabriquent le virus." }],
    };
  },
};

/* =============================== 6 : sérum ou vaccin, sur une courbe =============================== */
function antiFig(A, B, seuil) {
  const x = (j) => 52 + j * 5.4, y = (v) => 226 - (v * 180) / 100; let g = "";
  for (let v = 0; v <= 100; v += 20) g += `${ligne(52, y(v), 384, y(v), v ? C.line : C.ink, v ? 1.5 : 2.5)}${v % 40 ? "" : T(46, y(v) + 6, v, 17, "end")}`;
  for (let j = 0; j <= 60; j += 10) g += `${ligne(x(j), 46, x(j), 226)}${T(x(j), 248, j, 17)}`;
  return `<svg viewBox="0 0 400 322" role="img" aria-label="Deux courbes d’anticorps selon les jours, de 0 à 60 : la personne A en trait plein, la personne B en tirets ; un seuil de protection à ${seuil}.">${T(4, 22, "anticorps (UA)", 17, "start")}${g}${ligne(52, y(seuil), 384, y(seuil), C.ink, 2.5, "3 5")}${T(380, y(seuil) - 6, "seuil", 17, "end")}${trait(A.map(([a, b]) => [x(a), y(b)]), C.a)}${trait(B.map(([a, b]) => [x(a), y(b)]), C.ink, 1)}${T(218, 272, "jours après l’injection", 17)}${ligne(40, 302, 80, 302, C.a, 4)}${T(88, 308, "personne A", 17, "start")}${ligne(214, 302, 254, 302, C.ink, 4, "11 7")}${T(262, 308, "personne B", 17, "start")}</svg>`;
}
const ex6 = {
  id: "aid-courbe", titre: "Reconnaître un sérum, un vaccin", niveau: 2, capacites: cap("4.1", "4.2"), erreurs: [X.vacs, X.pass, X.lu],
  gen(h) {
    const s0 = h.pick([80, 90]), m = h.pick([80, 90]), d = h.pick([10, 15]), seuil = 40, S = [[0, s0], [10, s0 * 0.68], [20, s0 * 0.46], [30, s0 * 0.31], [45, s0 * 0.17], [60, s0 * 0.1]], V = [[0, 0], [d - 5, 0], [d, 8], [d + 10, m * 0.7], [d + 20, m], [60, m * 0.92]], inv = h.int(0, 1), ser = inv ? "B" : "A", vac = inv ? "A" : "B";
    const jour = h.pick([5, 50]), quiP = jour === 5 ? ser : vac;
    return {
      enonce: `Deux personnes n’ont jamais eu le tétanos, ni ce vaccin. L’une reçoit un sérum, l’autre un vaccin, au jour 0. On mesure les anticorps contre la toxine, en unités arbitraires (courbes inventées). Au-dessus du seuil, la personne est protégée.`,
      figure: antiFig(inv ? V : S, inv ? S : V, seuil),
      questions: [
        qcm(h, "Qui a reçu le sérum ?", [
          [`La personne ${ser}, car elle a des anticorps dès le jour 0`, 1, "Oui : ils ont été donnés tout faits."],
          [`La personne ${ser}, car ses anticorps sont faits par ses LB`, 0, "Le verdict est juste, pas la raison. Ses LB n’ont pas eu le temps.", X.vacs],
          [`La personne ${vac}, car elle a plus d’anticorps au jour 60`, 0, "Une montée lente qui dure, c’est le corps qui travaille lui-même.", X.vacs]], "Qui a des anticorps tout de suite ?"),
        qcm(h, `Au jour ${jour}, qui est protégé ?`, [
          [`La personne ${quiP} seule`, 1, `Oui : au jour ${jour}, seule cette courbe est au-dessus du seuil.`],
          [`La personne ${quiP === "A" ? "B" : "A"} seule`, 0, "Tu as pris l’autre courbe. Regarde la légende, sous la figure.", X.lu],
          ["Les deux personnes", 0, "Une des deux courbes est sous le seuil ce jour-là.", X.lu]], `Monte depuis le jour ${jour} : quelle courbe dépasse le seuil ?`),
        qcm(h, `Pourquoi les anticorps de la personne ${ser} diminuent-ils aussi vite ?`, [
          ["Ils s’usent, sans être remplacés par ses LB", 1, "Oui : elle les a reçus, elle ne les fait pas."],
          ["Ils entrent dans ses LB, qui les gardent", 0, "Un anticorps n’est pas mis en réserve dans une cellule.", X.pass],
          ["Ils se changent peu à peu en LB mémoire", 0, "Une protéine ne devient pas une cellule.", X.pass]], "D’où viennent ces anticorps ?"),
        qcm(h, "Un an plus tard, la toxine arrive chez chacun. Qui répond vite, et pourquoi ?", [
          [`La personne ${vac}, grâce à ses lymphocytes mémoire`, 1, "Oui : son corps a rencontré l’antigène."],
          [`La personne ${ser}, grâce à ses anticorps reçus`, 0, "Prolonge la courbe : il n’en reste presque rien.", X.pass],
          [`La personne ${ser}, grâce à ses lymphocytes mémoire`, 0, "Recevoir des anticorps ne met pas ses LB au travail.", X.vacs]], "Chez qui le corps a-t-il travaillé ?"),
      ],
      correction: [{ t: `Personne ${ser} : des anticorps dès le jour 0, puis une baisse. C’est le sérum, une immunité passive. Ces anticorps s’usent, et ses LB n’en font pas.` }, { t: `Personne ${vac} : rien au début, puis une montée qui dure. C’est le vaccin, une immunité active.` }, { t: `Au jour ${jour}, seule la personne ${quiP} dépasse le seuil de ${seuil} UA.` }, { t: "Le vaccin laisse des lymphocytes mémoire. Le sérum n’en laisse pas." }],
    };
  },
};

/* =============================== 7 : choisir une aide =============================== */
const CAS = [
  { t: "Un enfant en bonne santé part dans un pays où sévit une maladie grave, dans six mois. Il n’a jamais rencontré ce microbe.", r: 1, pq: ["Il reste du temps, et il faut une mémoire", "Oui : six mois suffisent pour que le corps se prépare."], fb: ["Ses anticorps seraient usés avant le départ.", null, "Il a six mois devant lui : le sérum n’apporterait rien.", "Sa moelle osseuse marche bien."] },
  { t: "Une personne vient d’être mordue par un serpent venimeux. Le venin agit en quelques heures. Elle ne risque pas d’en revoir un.", r: 0, pq: ["Il faut des anticorps tout de suite", "Oui : le corps n’a pas le temps d’en fabriquer."], fb: [null, "Le corps mettrait des semaines à répondre.", "Rien ne demande ici une protection pour des années.", "Sa moelle osseuse marche bien."] },
  { t: "Une personne jamais vaccinée est mordue par un chien qui a la rage. La maladie se déclare parfois en deux semaines, parfois après des mois, et elle est mortelle.", r: 2, pq: ["Il faut une protection immédiate, puis une protection à soi", "Oui : le sérum couvre les premiers jours, le vaccin prend la suite."], fb: ["Ses anticorps vont s’user, et la maladie peut se déclarer plus tard.", "Il ne protégerait pas pendant les premiers jours.", null, "Sa moelle osseuse marche bien."] },
  { t: "Un bébé naît sans lymphocytes : ses cellules souches ne savent pas en faire. Il attrape des infections sans arrêt.", r: 3, pq: ["Il faut remplacer la source des lymphocytes", "Oui : des cellules souches saines en feront toute la vie."], fb: ["Il faudrait recommencer sans fin.", "Sans lymphocytes, son corps ne peut pas répondre à un vaccin.", "Il n’a pas de lymphocytes pour répondre au vaccin.", null] },
];
const AIDES = ["Un sérum", "Un vaccin", "Un sérum et un vaccin", "Une greffe de moelle osseuse"];
const ex7 = {
  id: "aid-choix", titre: "Choisir la bonne aide", niveau: 2, capacites: cap("4.1", "4.2"), erreurs: [X.vacs, X.pass, X.mep, X.vacu, X.sans, X.hs],
  gen(h) {
    const i = h.int(0, 3), K = CAS[i], g = h.int(0, 1), m = h.pick(["la grippe", "la rougeole", "la rubéole"]);
    return {
      enonce: `${K.t} (Situation construite. Ce n’est pas un avis médical.)`,
      questions: [
        qcm(h, "Quelle aide convient ?", AIDES.map((t, k) => (k === K.r ? [t, 1, `Oui. ${K.pq[0]}.`] : [t, 0, K.fb[k], k === 0 ? X.pass : k === 3 ? X.hs : K.r === 3 ? X.sans : X.vacs])), "Demande-toi : quand faut-il être protégé, et pour combien de temps ?"),
        i === 3 || g ? qcm(h, "Où prélève-t-on les cellules d’une greffe de moelle ?", [
          ["Dans l’os du bassin", 1, "Oui : la moelle osseuse est dans les os larges."],
          ["Dans la colonne, entre les nerfs", 0, "C’est la moelle épinière, faite de neurones. Elle ne fait pas de sang.", X.mep],
          ["Dans le thymus du donneur", 0, "Les LT y mûrissent. Les cellules souches n’y sont pas.", X.hs]], "Moelle osseuse, moelle épinière : laquelle fait du sang ?")
          : qcm(h, `Une personne est vaccinée contre le tétanos. Est-elle protégée contre ${m} ?`, [
            ["Non : ses lymphocytes mémoire visent le tétanos", 1, "Oui, c’est cela : la mémoire est spécifique."],
            ["Non : ses lymphocytes mémoire sont tous utilisés", 0, "Le verdict est juste, pas la raison. Ils ne reconnaissent pas cet antigène.", X.vacu],
            ["Oui : ses lymphocytes mémoire sont plus nombreux", 0, "Plus nombreux, mais contre une seule cible.", X.vacu]], "Que reconnaît un lymphocyte mémoire ?"),
        qcm(h, "Laquelle de ces aides donne au corps des anticorps faits par un autre ?", [
          ["Le sérum", 1, "Oui : c’est une immunité passive."],
          ["Le vaccin", 0, "Le vaccin apporte un antigène. Le corps fait ses anticorps lui-même.", X.vacs],
          ["La greffe de moelle osseuse", 0, "Elle apporte des cellules souches, pas des anticorps.", X.hs]], "Repense à Behring et à ses deux animaux."),
      ],
      correction: [{ t: `${K.pq[0]} : ${AIDES[K.r][0].toLowerCase()}${AIDES[K.r].slice(1)}.` }, { t: "Sérum : immédiat, court, sans mémoire. Vaccin : il faut des semaines, mais il laisse une mémoire." }, { t: i === 3 || g ? "Greffe de moelle osseuse : on remplace la source des lymphocytes. On la prélève dans l’os du bassin." : `Un vaccin protège contre une seule cible. Celui du tétanos ne protège pas contre ${m}.` }],
    };
  },
};

/* =============================== 8 : la première partie =============================== */
/* Citations du bac : les phrases et les options sont celles du sujet, elles ne se retouchent pas (dérogation à la règle A5 là où une option est plus longue). */
const vf = (h, q, vrai, oui, non, e, ind) => qcm(h, q, [["Vrai", vrai, vrai ? oui : non, e], ["Faux", !vrai, vrai ? non : oui, e]], ind);
const ITEMS = [
  (h) => ({ g: "all", s: "2026, normale (0,5 pt)", q: qcm(h, "« Au cours de la phase de la sensibilisation allergique : »", [["Les plasmocytes secrètent les immunoglobulines de type E (IgE).", 1, "Oui : c’est la réponse du corrigé."], ["Les mastocytes secrètent les immunoglobulines de type E (IgE).", 0, "Ils les portent. Qui les fabrique ?", X.igm], ["Les plasmocytes secrètent l’histamine.", 0, "L’histamine est dans des grains. Quelle cellule en a ?", X.ordre], ["Les mastocytes secrètent l’histamine.", 0, "C’est vrai au second contact. Ici, on est au premier.", X.ordre]], "Premier contact : on fabrique, on arme. Rien ne se voit."), c: "2026, II. 4 : « Les plasmocytes secrètent les immunoglobulines de type E (IgE). »" }),
  (h) => ({ g: "all", vf: 1, s: "2017, normale (0,25 pt)", q: vf(h, "« La phase de sensibilisation allergique consiste en la fixation des anticorps spécifiques de l’allergène sur les membranes des mastocytes et des basophiles. »", 1, "Oui, c’est vrai : la cellule est armée.", "Relis la chaîne du premier contact : quel est son dernier maillon ?", X.ordre, "Où vont les IgE, au premier contact ?"), c: "2017, III. d : vrai." }),
  (h) => ({ g: "vih", vf: 1, s: "2026, normale (0,25 pt)", q: vf(h, "« Le VIH se fixe sur les lymphocytes T₄ après reconnaissance entre la protéine gp₁₂₀ et le récepteur CD₈. »", 0, "Oui, c’est faux : la gp₁₂₀ se fixe au récepteur CD₄.", "Lis le nom du récepteur. Est-ce celui des LT4 ?", X.cib, "Quel récepteur portent les LT4 ?"), c: "2026, III. 4 : faux. C’est le récepteur CD₄." }),
  (h) => ({ g: "vih", vf: 1, s: "2025, rattrapage (0,25 pt)", q: vf(h, "« Les cellules exprimant les récepteurs CD₈ sont des cellules cibles du virus du SIDA. »", 0, "Oui, c’est faux : le virus vise les cellules qui portent CD₄.", "Reprends le tableau des quatre cellules, ligne des LT8.", X.cib, "Quel lymphocyte porte CD₈ ? Le virus y entre-t-il ?"), c: "2025, rattrapage, III. d : faux. Les cibles portent CD₄." }),
  (h) => ({ g: "aid", s: "2017, normale (0,5 pt)", q: qcm(h, "« La sérothérapie est un moyen de soutien du système immunitaire qui assure au corps: »", [["Une immunité active contre les antigènes;", 0, "Active : le corps travaille lui-même. Ici, il reçoit.", X.vacs], ["Une mémoire immunitaire contre les antigènes;", 0, "Les LB du corps n’ont pas travaillé : aucune mémoire.", X.vacs], ["Une protection instantanée contre les antigènes;", 1, "Oui : c’est la réponse du corrigé."], ["Des lymphocytes spécifiques contre les antigènes.", 0, "Un sérum ne contient pas de cellules.", X.vacs]], "Des anticorps tout faits : quand agissent-ils ?"), c: "2017, I. 2 : « Une protection instantanée contre les antigènes; »" }),
  (h) => ({ g: "aid", s: "2023, normale (IV, 0,25 pt)", q: qcm(h, "Le sujet demande d’associer. Quel mot va avec « Moyen d’aide au système immunitaire à action rapide. » ?", [["La sérothérapie", 1, "Oui : les anticorps sont déjà faits."], ["La vaccination", 0, "Le corps met des semaines à répondre à un vaccin.", X.vacs]], "Lequel donne une arme toute prête ?"), c: "2023, IV : la sérothérapie." }),
  (h) => ({ g: "aid", s: "2023, normale (IV, 0,25 pt)", q: qcm(h, "Le sujet demande d’associer. Quel mot va avec « Moyen d’aide au système immunitaire basé sur la mémoire immunitaire. » ?", [["La vaccination", 1, "Oui : elle laisse des lymphocytes mémoire."], ["La sérothérapie", 0, "Elle apporte des anticorps, qui s’usent. Aucune mémoire.", X.vacs]], "Chez qui les LB ont-ils travaillé ?"), c: "2023, IV : la vaccination." }),
];
const ex8 = {
  id: "aid-partie-un", titre: "La première partie du bac", niveau: 1, capacites: cap("3.1", "3.2", "4.1"), erreurs: [X.igm, X.ordre, X.cib, X.vacs],
  gen(h) {
    const M = ["all", "vih", "aid"].map((g) => h.pick(ITEMS.map((f) => f(h)).filter((x) => x.g === g)));
    return {
      enonce: "Trois questions de sujets nationaux, filière SVT : une sur l’allergie, une sur le VIH, une sur les aides. Les phrases entre guillemets sont celles des sujets.",
      questions: M.map((x) => ({ ...x.q, q: `<b>Bac ${x.s}.</b> ${x.q.q}` })),
      correction: M.map((x) => ({ t: x.c })),
    };
  },
};

/* =============================== 9 : un schéma à compléter =============================== */
const SCH = [
  { L: ["premier contact avec l’allergène", "plasmocytes", "?", "mastocytes armés"], q: "Au prochain contact avec l’allergène, quel signe attend-on ?", i: "Rien ne se voit encore. Que libéreront ces mastocytes ?", r: ["Des IgE", "Oui : des plasmocytes les sécrètent, et elles se fixent sur les mastocytes."], f: [["De l’histamine", "Elle sort des mastocytes, au second contact.", X.ordre], ["Des LTc", "Un plasmocyte ne donne pas de cellules. Il sécrète des molécules.", X.hs]], n: ["Une allergie", "Un SIDA"], pq: "la défense vise une cible inoffensive", s: ["une rougeur et un gonflement, en quelques minutes", "des infections rares, l’une après l’autre"] },
  { L: ["mastocytes armés", "retour de l’allergène", "?", "vaisseaux élargis, bronches serrées"], r: ["De l’histamine", "Oui : elle sort des grains du mastocyte."], f: [["Des IgE", "Elles sont déjà fixées sur le mastocyte.", X.ordre], ["Des perforines", "Elles percent une cellule infectée. Aucune ne l’est ici.", X.hs]], n: ["Une allergie", "Un SIDA"], pq: "la défense vise une cible inoffensive", s: ["une rougeur et un gonflement, en quelques minutes", "des infections rares, l’une après l’autre"] },
  { L: ["entrée du VIH", "?", "moins d’interleukines", "peu de LTc et peu d’anticorps"], r: ["Destruction de LT4", "Oui : ce sont eux qui envoient les interleukines."], f: [["Destruction de LB", "Le VIH n’entre pas dans les LB : ils ne portent pas CD4.", X.cib], ["Fixation d’IgE", "C’est l’allergie. Ici, un virus détruit des cellules.", X.conf]], n: ["Un SIDA", "Une allergie"], pq: "un maillon de la défense a disparu", s: ["des infections rares, l’une après l’autre", "une rougeur et un gonflement, en quelques minutes"] },
];
const schema = (L) => `<div style="display:grid;gap:4px;justify-items:center;margin:8px 0">${L.map((t, i) => `${i ? '<span aria-hidden="true">↓</span>' : ""}<span style="border:2px ${t === "?" ? "dashed var(--color-signal)" : "solid var(--color-text-primary)"};padding:6px 14px;text-align:center;${t === "?" ? "font-weight:700" : ""}">${t}</span>`).join("")}</div>`;
const ex9 = {
  id: "dys-schema", titre: "Un schéma de dérèglement", niveau: 2, capacites: cap("3.4"), erreurs: [X.ordre, X.cib, X.conf, X.def, X.hs],
  gen(h) {
    const S = h.pick(SCH), al = S.n[0] === "Une allergie", nom = (x) => (x === "Un SIDA" ? "un SIDA" : "une allergie");
    return {
      enonce: `Il manque un cadre dans ce schéma d’un dérèglement.${schema(S.L)}`,
      questions: [
        qcm(h, "Que faut-il écrire dans le cadre « ? » ?", [[S.r[0], 1, S.r[1]], ...S.f.map(([t, fb, e]) => [t, 0, fb, e])], "Lis le cadre d’avant, puis le cadre d’après."),
        qcm(h, S.q || "Quel signe attend-on chez ce malade ?", [[Maj(S.s[0]), 1, `Oui : c’est ce que donne ${nom(S.n[0])}.`], [Maj(S.s[1]), 0, `Ce signe-là va avec ${nom(S.n[1])}.`, X.conf], ["Un rejet de sa propre peau, en quelques jours", 0, "Le rejet vise un organe d’un autre. Rien ici ne parle de greffe.", X.hs]], S.i || "Lis le dernier cadre : que devient le corps ?"),
        qcm(h, "Comment résumer ce dérèglement ?", al ? [
          ["La défense agit fort, contre une cible inoffensive", 1, "Oui : elle se trompe, mais elle travaille."],
          ["La défense manque, faute d’un maillon utile", 0, "Ici, des plasmocytes et des IgE ont été faits. La défense travaille.", X.def],
          ["La défense attaque, contre un organe greffé", 0, "Aucun organe d’un autre dans ce schéma.", X.hs]] : [
          ["La défense manque, faute d’un maillon utile", 1, "Oui : un seul maillon manque, et tout faiblit."],
          ["La défense agit fort, contre une cible inoffensive", 0, "C’est l’allergie. Ici, les armes manquent.", X.conf],
          ["La défense attaque, contre un organe greffé", 0, "Aucun organe d’un autre dans ce schéma.", X.hs]], "La défense travaille-t-elle trop, ou pas assez ?"),
      ],
      correction: [{ t: `Le schéma complet : ${S.L.map((t) => (t === "?" ? S.r[0][0].toLowerCase() + S.r[0].slice(1) : t)).join(" → ")}.` }, { t: `C’est ${nom(S.n[0])} : ${S.pq}. Signe attendu${S.q ? " au prochain contact" : ""} : ${S.s[0]}.` }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8, ex9];
