// @ts-nocheck
/**
 * Les exercices de la leçon « Des tonnes de poissons morts » (eaux polluées, Sciences Physiques).
 * Format : voir modele.js. Capacités : svt-pc 3.2 et 3.4 (docs/referentiel/).
 *
 * Tout verdict (qui dépasse, quel puits, quel creux, quelle classe) est CALCULÉ à partir des nombres tirés, avec les fonctions de
 * eaux-outils.js, les mêmes que la leçon. Les valeurs tirées sont inventées, dans les ordres de grandeur des sujets, et l'énoncé le dit
 * quand il pose une norme. Les items de l'exercice 8 sont recopiés mot pour mot (docs/sujets/svt/matieres-organiques-pc.md §5).
 */
import { RIV, o2, X_CREUX, fr, fr1, fbc, FBC_CLASSES, classeFbc, depasse } from "../eaux-outils.js";
import { PAL_EXO as C } from "../cycles-outils.js";

const X = {
  naturel: "un déchet naturel cru sans effet", plus: "plus de vie crue donner plus de dioxygène", dilue: "la dilution crue suffire", claire: "une eau jugée à l’œil ou à sa place", reste: "la DBO₅ prise pour du dioxygène présent",
  seule: "une moyenne prise pour chaque mesure", ref: "comparaison sans référence", sol: "le sol cru tout retenir", creux: "le creux placé à la sortie du tuyau", bloc: "un tableau jugé en bloc", fab: "le toxique cru fabriqué par l’animal",
  inverse: "division retournée", chaine: "chaîne en désordre ou coupée", donnee: "conclusion sans donnée", cible: "mesure qui vise une autre cause", habitude: "résistance prise pour une habitude", valeur: "description sans valeur ni date", def: "définition voisine", impact: "type de conséquence confondu", limite: "égal à la norme compté comme dépassé",
  partiel: "une seule ligne ou une seule colonne lue", lecture: "une valeur lue au mauvais endroit", calcul: "la mauvaise opération", borne: "valeur mal placée entre les bornes", cause: "la cause, la suite ou la solution confondues",
};
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, ...(erreur ? { erreur } : {}) }))) });
const NBS = "\u00a0";
const u = (v, unite, d = 2) => `${fr(v, d)}${NBS}${unite}`;
const TD = "padding:6px 8px 6px 0;border-bottom:1px solid var(--color-border-soft);text-align:left;vertical-align:top";
const tab = (tete, L) => `<table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:.9375rem;line-height:1.35"><thead><tr>${tete.map((t) => `<th style="${TD};font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((r) => `<tr>${r.map((c) => `<td style="${TD}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const liste = (L) => `<ul style="list-style:none;padding-left:0">${L.map((x) => `<li>${x}</li>`).join("")}</ul>`;
/** Un quotient affiché : « environ » seulement quand il est arrondi. */
const quot = (v) => (Math.abs(v - Math.round(v)) < 1e-6 ? fr(v, 0) : `environ ${fr(v, 0)}`);
const etListe = (L) => (L.length === 1 ? L[0] : `${L.slice(0, -1).join(", ")} et ${L[L.length - 1]}`);
const Maj = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------- une courbe sur un quadrillage ---------- */
function graphe({ xs, ys, pts, xt, yt, aria, dx = (v) => String(v) }) {
  const L = 62, R = 408, H = 44, B = 262, X0 = xs[0], X1 = xs[xs.length - 1], Y1 = ys[ys.length - 1];
  const px = (x) => L + ((R - L) * (x - X0)) / (X1 - X0), py = (y) => B - ((B - H) * y) / Y1, n = (v) => v.toFixed(1);
  const t = (x, y, s, a) => `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" font-size="18" fill="${C.ink}">${s}</text>`;
  const li = (a, b, c, d, w, k) => `<line x1="${n(a)}" y1="${n(b)}" x2="${n(c)}" y2="${n(d)}" stroke="${k}" stroke-width="${w}"/>`;
  return `<svg viewBox="0 0 430 312" role="img" aria-label="${aria}">${xs.map((x) => li(px(x), H, px(x), B, 1, C.line) + t(px(x), B + 22, dx(x), "middle")).join("")}${ys.map((y) => li(L, py(y), R, py(y), 1, C.line) + t(L - 8, py(y) + 6, fr(y), "end")).join("")}${li(L, B, R, B, 2, C.ink)}${li(L, H, L, B, 2, C.ink)}<polyline points="${pts.map(([x, y]) => `${n(px(x))},${n(py(y))}`).join(" ")}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"/>${t(8, 24, yt, "start")}${t(R, B + 44, xt, "end")}</svg>`;
}

/* ===== 1 : deux flacons et leur DBO₅ ===== */
const ex1 = {
  id: "flacon-dbo", titre: "Deux flacons, cinq jours", niveau: 1, capacites: ["svt-pc 3.2.2"], erreurs: [X.reste, X.calcul, X.donnee],
  gen(h) {
    const d0 = [h.int(80, 92) / 10, h.int(80, 92) / 10], c = h.melange([h.int(12, 28) / 10, h.int(45, 68) / 10]), r = d0.map((v, i) => Math.round((v - c[i]) * 10) / 10);
    const k = h.int(0, 1), forte = c[0] > c[1] ? 0 : 1, plus = h.int(0, 1) === 1, bon = plus ? forte : 1 - forte, N = ["A", "B"];
    return {
      enonce: `Deux eaux de rivière sont mises en flacons fermés, à l’obscurité, pendant cinq jours. On mesure le dioxygène dissous (mg/L).${tab(["", "Au début", "Après 5 jours"], [0, 1].map((i) => [`Eau ${N[i]}`, fr1(d0[i]), fr1(r[i])]))}`,
      questions: [
        { type: "nombre", q: `Quelle est la DBO₅ de l’eau ${N[k]} ?`, reponse: c[k], tol: { abs: 0.05 }, unite: "mg/L", indice: "La DBO₅ compte ce que les microbes ont pris.", pieges: [{ v: r[k], fb: "C’est ce qui reste dans le flacon. La DBO₅ est ce qui a disparu.", erreur: X.reste }, { v: Math.round((d0[k] + r[k]) * 10) / 10, fb: "Tu as ajouté. Une consommation est une différence : ce qu’il y avait, moins ce qui reste.", erreur: X.calcul }].filter((p) => Math.abs(p.v - c[k]) > 0.15) },
        qcm(h, `Laquelle des deux eaux est la ${plus ? "plus" : "moins"} chargée en matière organique ?`, [
          [`L’eau ${N[bon]}, où il a disparu le ${plus ? "plus" : "moins"} de dioxygène`, true, "Oui : plus il y a de matière organique, plus les microbes consomment."],
          [`L’eau ${N[1 - bon]}, où il est resté le ${plus ? "plus" : "moins"} de dioxygène`, false, "Ce qui reste n’est pas la demande. Regarde ce que les microbes ont consommé.", X.reste],
          ["Aucune des deux, car les flacons ont passé le même temps fermés", false, "Le temps est le même, et c’est ce qui permet de comparer. Regarde ce qui a disparu.", X.donnee]], "Qui consomme le dioxygène dans un flacon fermé ?"),
      ],
      correction: [...[0, 1].map((i) => ({ t: `Eau ${N[i]} : ${fr1(d0[i])} − ${fr1(r[i])} = ${fr1(c[i])}${NBS}mg/L.` })), { t: `L’eau ${N[forte]} a la plus grande DBO₅ : elle est la plus chargée en matière organique.` }],
    };
  },
};

/* ===== 2 : trois stations ===== */
const ex2 = {
  id: "trois-stations", titre: "Trois stations sur un oued", niveau: 1, capacites: ["svt-pc 3.2.2", "svt-pc 3.4.1"], erreurs: [X.ref, X.limite, X.bloc],
  gen(h) {
    const M = [["DBO₅", "mg/L", 10, [1, 4], [180, 900], [12, 40]], ["DCO", "mg/L", 40, [8, 25], [400, 1500], [48, 120]], ["matière en suspension", "mg/L", 50, [6, 30], [600, 3500], [60, 210]], ["ammonium", "mg/L", 5, [0.1, 0.5], [7, 20], [6, 9]]];
    const egal = h.int(0, 3), sous = h.melange([0, 1, 2, 3].filter((i) => i !== egal)).slice(0, h.int(0, 2)), ent = ([a, b]) => (b <= 1 ? h.int(a * 10, b * 10) / 10 : h.int(a, b));
    const V = M.map(([, , n, a, b, c], i) => [ent(a), ent(b), i === egal ? n : sous.includes(i) ? Math.max(1, Math.round(n * 0.6)) : ent(c)]);
    /* la DCO dépasse toujours la DBO₅ : elle oxyde aussi ce que les microbes laissent */
    V[1][1] = Math.round((V[0][1] * h.int(16, 30)) / 10); if (sous.includes(1)) V[1][2] = 36; if (V[1][2] <= 40) V[0][2] = Math.min(V[0][2], 22); else V[1][2] = Math.max(V[1][2], Math.round(V[0][2] * 1.6));
    const dep = V.map((v, i) => depasse(v[2], M[i][2])), nb = dep.filter(Boolean).length, i = h.int(0, 3), j = (i + h.int(1, 3)) % 4, nom = (k) => (k === 3 ? "L’ammonium" : `La ${M[k][0]}`), S = (k, s) => u(V[k][s], M[k][1]);
    return {
      enonce: `On mesure la pollution d’un oued. La station 1, avant la ville, sert de référence. Les normes sont choisies pour l’exercice.${tab(["en mg/L", `St.${NBS}1`, `St.${NBS}2`, `St.${NBS}3`, "Norme"], M.map((m, k) => [Maj(m[0]), ...V[k].map((v) => fr(v)), `≤ ${m[2]}`]))}`,
      questions: [
        qcm(h, `Quelle phrase compare ${i === 3 ? "l’ammonium" : `la ${M[i][0]}`} de la station 2 à la référence ?`, [
          [`${nom(i)} passe de ${S(i, 0)} à la station 1 à ${S(i, 1)} à la station 2`, true, "Oui : la même mesure, dans deux stations, avec ses deux valeurs."],
          [`${nom(i)} est très élevé${i === 3 ? "" : "e"} à la station 2, où l’on relève ${S(i, 1)}`, false, "C’est une description. Il manque la station 1, qui sert de référence.", X.ref],
          [`${nom(i)} atteint ${S(i, 1)} à la station 2, contre ${S(j, 1)} pour ${j === 3 ? "l’ammonium" : `la ${M[j][0]}`}`, false, "Tu compares deux mesures différentes. Garde la même mesure, et change de station.", X.ref]], "Comparer demande deux valeurs. Lesquelles ?"),
        { type: "nombre", q: "À la station 3, combien de mesures dépassent leur norme ?", reponse: nb, tol: { abs: 0.4 }, unite: "mesures", indice: "Une ligne à la fois. Que veut dire le signe ≤ ?", pieges: [{ v: nb + 1, fb: `Relis la ligne « ${M[egal][0]} » : la valeur est égale à la norme. Avec le signe ≤, elle est permise.`, erreur: X.limite }, { v: 4, fb: "Tu as jugé le tableau d’un coup. Compare chaque ligne à sa propre norme.", erreur: X.bloc }].filter((p) => p.v !== nb) },
      ],
      correction: [{ t: `${nom(i)} : ${S(i, 0)} à la station 1, ${S(i, 1)} à la station 2. La comparaison cite les deux valeurs.` }, { t: `Station 3 : ${M.map((m, k) => `${m[0]} ${fr(V[k][2])} pour ${m[2]}, ${dep[k] ? "au-dessus" : V[k][2] === m[2] ? "à la norme" : "au-dessous"}`).join(" ; ")}.` }, { t: nb === 1 ? "Une seule mesure dépasse sa norme." : `${nb} mesures dépassent leur norme.` }],
    };
  },
};

/* ===== 3 : la chaîne des causes ===== */
const ORGA = [
  { s: "Une sucrerie verse ses eaux sucrées dans un oued.", q: "le sucre", eco: "les pêcheurs de l’oued vendent moins de poisson" }, { s: "Une laiterie verse du lait dans une rivière.", q: "le lait", eco: "le village paie plus cher le traitement de son eau" },
  { s: "Un abattoir verse ses eaux de lavage dans un oued.", q: "le sang", eco: "l’élevage de poissons voisin perd une partie de ses ventes" }, { s: "Une conserverie verse des restes de légumes dans une rivière.", q: "ces restes", eco: "la ville paie plus de réactifs pour rendre l’eau potable" },
];
const SOLS = [
  { s: "Un agriculteur met trop d’engrais azotés sur son champ. Un puits est à 80 m.", L: ["l’engrais apporte plus de nitrates que les plantes n’en prennent", "la pluie dissout les nitrates en trop", "l’eau s’infiltre jusqu’à la nappe", "les nitrates augmentent dans l’eau du puits"] },
  { s: "Un éleveur répand beaucoup de fumier sur son champ. Un puits est à 60 m.", L: ["le fumier enrichit le sol en ammoniac", "l’ammoniac se transforme en nitrates", "l’eau de pluie emporte les nitrates vers la nappe", "les nitrates augmentent dans l’eau du puits"] },
  { s: "Des engrais arrivent dans un petit lac.", L: ["le lac reçoit trop de nitrates et de phosphates", "les algues se multiplient en surface", "les algues mortes sont décomposées au fond", "le dioxygène diminue au fond du lac"] },
];
const ex3 = {
  id: "chaine-causes", titre: "De la cause à la conséquence", niveau: 2, capacites: ["svt-pc 3.2.3", "svt-pc 3.2.4"], erreurs: [X.naturel, X.plus, X.impact, X.chaine],
  gen(h) {
    const A = h.pick(ORGA), B = h.pick(SOLS); let ordre = h.melange([0, 1, 2, 3]); while (ordre.every((x, i) => x === i)) ordre = h.melange(ordre);
    const LT = "ABCD", rep = [0, 1, 2, 3].map((i) => LT[ordre.indexOf(i)]).join(" "), inv = rep.split(" ").reverse().join(" ");
    const ec = h.melange(ORGA.filter((x) => x !== A));
    return {
      enonce: `<b>Situation 1.</b> ${A.s} Quelques kilomètres plus bas, le dioxygène dissous a baissé.<br><b>Situation 2.</b> ${B.s} Voici quatre maillons, en désordre.${liste(ordre.map((i, k) => `<b>${LT[k]}</b> : ${B.L[i]}`))}`,
      questions: [
        qcm(h, "Situation 1 : quel maillon relie le rejet à la baisse du dioxygène ?", [
          [`des microbes oxydent ${A.q} et respirent davantage`, true, "Oui : la matière organique nourrit des microbes, et ils consomment le dioxygène."],
          [`des microbes se multiplient et rejettent du dioxygène`, false, "Ces microbes respirent : ils prennent du dioxygène, ils n’en donnent pas.", X.plus],
          [`un produit chimique du rejet a tué les poissons de l’eau`, false, `L’énoncé ne parle d’aucun poison. Un déchet naturel suffit : qui se nourrit de cela ?`, X.naturel]], "Qui, dans l’eau, consomme du dioxygène ?"),
        qcm(h, "Situation 1 : laquelle de ces conséquences est économique ?", [
          [Maj(A.eco), true, "Oui : on parle d’argent gagné, perdu ou dépensé."],
          ["Les poissons les plus fragiles disparaissent de cette partie de l’eau", false, "C’est une conséquence pour l’environnement.", X.impact],
          ["Les baigneurs tombent plus souvent malades après avoir avalé cette eau", false, "C’est une conséquence pour la santé.", X.impact]], "Laquelle se compte en dirhams ?"),
        { type: "texte", q: "Situation 2 : range les quatre maillons, de la cause à la conséquence.", reponse: rep, aide: "quatre lettres, dans l’ordre", indice: "Commence par ce qui arrive dans le milieu. Finis par la mesure.", pieges: [{ v: inv, fb: "Tu es parti de la conséquence. Pars de la cause.", erreur: X.chaine }] },
      ],
      correction: [{ t: `Situation 1 : rejet de matière organique → des microbes l’oxydent en respirant → le dioxygène dissous diminue.` }, { t: `Conséquence économique : ${A.eco}.` }, { t: `Situation 2 : ${rep.split(" ").join(" → ")}, c’est-à-dire ${B.L.join(" → ")}.` }],
    };
  },
};

/* ===== 4 : le verdict par la norme ===== */
const ex4 = {
  id: "verdict-norme", titre: "Boire ou arroser ?", niveau: 2, capacites: ["svt-pc 3.4.1"], erreurs: [X.claire, X.limite, X.seule],
  gen(h) {
    const W = h.melange([{ k: "ok", no3: h.int(12, 30), cf: 0, sf: 0 }, { k: "egal", no3: 50, cf: 0, sf: 0 }, { k: "no3", no3: h.int(62, 84), cf: 0, sf: 0 }, { k: "bact", no3: h.int(8, 26), cf: h.int(3, 40), sf: h.int(2, 30) }]).map((w, i) => ({ ...w, n: `P${i + 1}` }));
    const nom = (...K) => etListe(W.filter((w) => K.includes(w.k)).map((w) => w.n)), moy = W.reduce((s, w) => s + w.no3, 0) / 4;
    const E = [["DBO₅ (mg/L)", 10, h.int(4, 9) * 10], ["DCO (mg/L)", 40, h.int(9, 18) * 10], ["Coliformes (/100 mL)", 1000, h.int(12, 60) * 1000]], q = h.int(0, 2);
    E[q][2] = E[q][1]; if (q === 1) E[0][2] = h.int(3, 5) * 5; else if (q === 2) E[1][2] = Math.max(E[1][2], Math.round(E[0][2] * 0.17) * 10); /* DCO > DBO₅, toujours */ const court = ["la DBO₅", "la DCO", "les coliformes"], hors = [0, 1, 2].filter((i) => i !== q);
    return {
      enonce: `<b>Quatre puits.</b> L’eau du puits ${nom("bact")} est la plus limpide. Une eau potable a 50 mg/L de nitrates au plus, et aucune bactérie fécale.${tab(["", ...W.map((w) => w.n)], [["Nitrates (mg/L)", ...W.map((w) => fr(w.no3))], ["Coliformes (/100 mL)", ...W.map((w) => fr(w.cf))], ["Streptocoques (/100 mL)", ...W.map((w) => fr(w.sf))]])}<b>Une eau traitée</b>, à la sortie d’une station d’épuration :${tab(["", "Mesure", "Norme d’irrigation"], E.map(([n, no, v]) => [n, fr(v), `≤ ${fr(no)}`]))}`,
      questions: [
        qcm(h, "Quels puits donnent une eau potable, d’après ces mesures ?", [
          [`${nom("ok", "egal")}, et aucun autre puits`, true, "Oui : ces deux puits respectent les trois lignes. 50 est permis par la norme."],
          [`${nom("ok")}, et aucun autre puits`, false, `Relis le puits ${nom("egal")} : 50 mg/L au plus, donc 50 est permis.`, X.limite],
          [`${nom("ok", "egal", "bact")}, et aucun autre puits`, false, `Le puits ${nom("bact")} contient des bactéries fécales. L’œil ne les voit pas, et la norme en demande zéro.`, X.claire],
          ["P1, P2, P3 et P4, tous les puits", false, `La moyenne des nitrates est sous 50 (environ ${fr(moy, 0)}). Mais on boit l’eau d’un puits, pas une moyenne.`, X.seule]], "Un puits à la fois, une ligne à la fois."),
        qcm(h, "On ne peut pas arroser avec l’eau traitée. Quelles mesures cites-tu pour le montrer ?", [
          [Maj(etListe(hors.map((i) => court[i]))), true, "Oui : ces deux-là dépassent leur norme, et elles suffisent à montrer."],
          [Maj(etListe(court)), false, `Relis la ligne « ${E[q][0]} » : ${fr(E[q][2])} pour une norme ≤ ${fr(E[q][1])}. Elle est à la norme.`, X.limite],
          [Maj(etListe([q, hors[0]].sort().map((i) => court[i]))), false, `La ligne « ${E[q][0]} » est à la norme : le signe ≤ le permet. Et la ligne « ${E[hors[1]][0]} » dépasse la sienne.`, X.limite]], "Compare chaque mesure à sa propre norme."),
      ],
      correction: [...W.map((w) => ({ t: `${w.n} : ${w.k === "ok" ? "les trois lignes respectent la norme, eau potable" : w.k === "egal" ? "50 mg/L de nitrates, la limite est permise, aucune bactérie : eau potable" : w.k === "no3" ? `${w.no3} mg/L de nitrates, plus que 50 : eau non potable` : `${w.cf} coliformes et ${w.sf} streptocoques, il en faut zéro : eau non potable`}.` })), { t: `Eau traitée : ${etListe(hors.map((i) => `${court[i]} (${fr(E[i][2])} pour ${fr(E[i][1])})`))}. Leur norme est dépassée : pas d’irrigation.` }],
    };
  },
};

/* ===== 5 : la chaîne alimentaire et le facteur ===== */
const ex5 = {
  id: "chaine-alimentaire", titre: "Du plancton à l’oiseau", niveau: 2, capacites: ["svt-pc 3.2.2", "svt-pc 3.2.4"], erreurs: [X.inverse, X.calcul, X.lecture, X.fab, X.dilue, X.borne],
  gen(h) {
    const a = h.pick([0.02, 0.04, 0.05]), k = [h.int(4, 9), h.int(3, 8), h.int(4, 9)], c = [a, a * k[0], a * k[0] * k[1], a * k[0] * k[1] * k[2]].map((v) => Number(v.toPrecision(3)));
    const [n4, tox] = h.pick([["héron", "un pesticide"], ["mouette", "du mercure"], ["cormoran", "un pesticide"], ["balbuzard", "du mercure"]]), noms = ["plancton", "petit poisson", "gros poisson", n4], i = h.int(0, 1), j = 3, rap = c[j] / c[i];
    const eau = h.pick([0.0004, 0.0005, 0.0008, 0.001]), but = h.pick([[600, 1800], [2200, 4600], [5600, 9000]]), tis = Number((eau * h.int(...but)).toFixed(2)), F = fbc(tis, eau), cl = classeFbc(F);
    return {
      enonce: `<b>Un lac.</b> On y mesure ${tox}, en mg par kg de tissus. Chaque animal mange le précédent.${tab(["Maillon", "mg/kg"], noms.map((x, m) => [Maj(x), fr(c[m], 3)]))}<b>Une lagune.</b> Une moule contient ${u(tis, "mg/kg")} de cadmium. L’eau où elle vit en contient ${u(eau, "mg/L", 4)}. Le FBC est la concentration dans l’animal, divisée par la concentration dans l’eau. L’échelle : moins de 2000, non bioaccumulable ; de 2000 à 5000, bioaccumulable ; à partir de 5000, très bioaccumulable.`,
      questions: [
        { type: "nombre", q: `Combien de fois la concentration est-elle plus forte chez le dernier maillon que chez le ${noms[i]} ?`, reponse: rap, tol: { rel: 0.03 }, unite: "fois", indice: "Le dernier maillon, divisé par celui que la question nomme.", pieges: [{ v: 1 / rap, fb: "Tu as divisé dans l’autre sens. « Combien de fois plus » donne un nombre plus grand que 1.", erreur: X.inverse }, { v: c[j] - c[i], fb: "Tu as soustrait. « Combien de fois » demande une division.", erreur: X.calcul }, ...(i ? [{ v: c[j] / c[0], fb: `Tu as pris le plancton. La question parle du ${noms[i]}.`, erreur: X.lecture }] : [])].filter((p) => Math.abs(p.v - rap) > 0.1 * rap) },
        qcm(h, "Pourquoi la concentration monte-t-elle d’un maillon à l’autre ?", [
          ["Chaque animal garde dans son corps presque tout le toxique de ses repas", true, "Oui : il s’élimine très lentement, et les repas s’ajoutent."],
          ["Chaque animal fabrique un peu plus de ce toxique que l’animal précédent", false, "Aucun animal n’en fabrique. Tout vient de ce qu’il mange.", X.fab],
          ["Chaque animal vit dans une eau un peu plus chargée que le précédent", false, "Ils vivent dans le même lac, où le toxique est très dilué. C’est dans les corps qu’il se concentre.", X.dilue]], "D’où vient ce qu’un animal contient ?"),
        { type: "nombre", q: "Calcule le FBC du cadmium chez la moule.", reponse: F, tol: { rel: 0.02 }, indice: "L’animal en haut, l’eau en bas.", pieges: [{ v: 1 / F, fb: "Tu as divisé l’eau par la moule. Le facteur dit combien de fois plus dans la moule.", erreur: X.inverse }, ...[10, 100, 1000, 0.1, 0.01, 0.001].map((z) => ({ v: F * z, fb: `Compte les zéros de ${fr(eau, 4)}, et ceux de ton résultat.`, erreur: X.calcul }))] },
        qcm(h, "Dans quelle classe ce cadmium tombe-t-il ?", FBC_CLASSES.map((t, m) => [Maj(t), m === cl, m === cl ? "Oui : tu as placé ton facteur entre ses bornes." : "Reprends ton facteur et place-le entre les bornes 2000 et 5000.", X.borne]), "Place ton facteur sur l’échelle."),
      ],
      correction: [{ t: `Lac : ${fr(c[j], 3)} ÷ ${fr(c[i], 3)} = ${quot(rap)}.` }, { t: "Le toxique avalé s’élimine très lentement. D’un maillon à l’autre, il se concentre : c’est la bioamplification." }, { t: `Lagune : ${fr(tis)} ÷ ${fr(eau, 4)} = ${quot(F)}. Le cadmium est ${FBC_CLASSES[cl]} chez cette moule.` }],
    };
  },
};

/* ===== 6 : la rivière et son creux ===== */
const ex6 = {
  id: "riviere", titre: "Lire le creux d’une rivière", niveau: 3, capacites: ["svt-pc 3.2.3"], erreurs: [X.creux, X.plus, X.dilue],
  gen(h) {
    const L = h.int(10, 26), v = h.pick([10, 15, 20, 25, 30]), xmax = v <= 10 ? 100 : v <= 20 ? 200 : 250, pas = xmax / 5, eq = (x) => o2(L, (x * RIV.vit) / v), xc = (X_CREUX * v) / RIV.vit, yc = eq(xc);
    const pts = Array.from({ length: 81 }, (_, i) => [(xmax * i) / 80, eq((xmax * i) / 80)]);
    return {
      enonce: `Un tuyau verse des eaux riches en matière organique dans une rivière, au point 0 km. La courbe donne le dioxygène dissous vers l’aval. C’est un modèle simplifié, avec des valeurs inventées. Lis au plus près.`,
      figure: graphe({ xs: [0, 1, 2, 3, 4, 5].map((i) => i * pas), ys: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10], pts, xt: "distance depuis le tuyau (km)", yt: "dioxygène (mg/L)", aria: "Le dioxygène dissous selon la distance au tuyau, sur un quadrillage" }),
      questions: [
        { type: "nombre", q: "À quelle distance du tuyau le dioxygène est-il le plus bas ?", reponse: xc, tol: { abs: 0.06 * xmax }, unite: "km", indice: "Cherche le point le plus bas, puis descends jusqu’à l’axe.", pieges: [{ v: 0, fb: "À la sortie du tuyau, les microbes n’ont pas encore eu le temps de consommer. Cherche le bas de la courbe.", erreur: X.creux }] },
        { type: "nombre", q: "Combien vaut-il à cet endroit ?", reponse: yc, tol: { abs: 0.5 }, unite: "mg/L", indice: "Du point le plus bas, va jusqu’à l’axe de gauche.", pieges: [{ v: RIV.sat, fb: "C’est la valeur au tuyau, au tout début. Cherche le bas de la courbe.", erreur: X.creux }] },
        qcm(h, "Plus loin, la courbe remonte. Pourquoi ?", [
          ["La matière à oxyder diminue, et l’air redonne du dioxygène à l’eau", true, "Oui : la demande baisse, et l’eau se réoxygène au contact de l’air."],
          ["Les microbes, plus nombreux, finissent par produire du dioxygène", false, "Ces microbes respirent : ils consomment du dioxygène, ils n’en produisent pas.", X.plus],
          ["La matière organique est toujours là, mais l’eau l’a assez diluée", false, "Elle n’est plus toute là : des microbes l’ont oxydée en route.", X.dilue]], "Que devient la matière organique en route ?"),
        qcm(h, "Dans ce modèle, le tuyau verse un peu plus de matière organique. Que devient le creux ?", [
          ["Il descend plus bas, au même endroit", true, "Oui : le rejet change la profondeur du creux, pas sa place."],
          ["Il descend plus bas, juste au tuyau", false, "Les microbes ont toujours besoin de temps, et l’eau avance pendant ce temps.", X.creux],
          ["Il garde sa valeur, mais plus loin", false, "Plus de matière à oxyder demande plus de dioxygène : le creux descend.", X.dilue]], "Souviens-toi du tuyau que tu as réglé dans la leçon."),
      ],
      correction: [{ t: `Le point le plus bas est vers ${fr(xc, 0)} km, à ${fr1(yc)}${NBS}mg/L environ.` }, { t: "Avant lui, les microbes consomment plus de dioxygène que l’air n’en redonne. Après lui, il reste moins de matière à oxyder, et l’air l’emporte." }, { t: "Avec un rejet plus fort, le creux est plus profond, au même endroit." }],
    };
  },
};

/* ===== 7 : une mesure, une hypothèse ===== */
const CAUSES = [
  ["les nitrates montent dans des puits, au milieu de champs trop fertilisés", "Mettre moins d’engrais azotés dans les champs"], ["un village sans égout pollue les puits par ses fosses septiques", "Construire un réseau d’assainissement"],
  ["une tannerie verse du chrome dans l’oued", "Traiter les rejets de l’usine"], ["un insecticide répandu chaque été arrive à la mer", "Libérer un prédateur naturel du ravageur"],
];
const HYPO = [
  (h) => { const n = h.pick([0.3, 0.5, 0.8]), v = Number((n * (1.3 + h.r() * 0.9)).toFixed(2)); return { s: "Dans une lagune, les moules sont de moins en moins nombreuses.", H: ["la pêche est trop intense", "un métal rejeté par une usine les empoisonne"], T: tab(["Dans les moules", "Mesuré", "Norme"], [["Plomb (mg/kg)", fr(v), fr(n)]]), ok: 1, a: "le plomb mesuré dépasse sa norme", b: "la pêche peut épuiser les moules", fin: "Rien ne mesure la pêche : elle peut jouer aussi, mais ces données ne le disent pas" }; },
  (h) => { const a = h.int(80, 90) / 10, b = h.int(4, 15) / 10, T = h.int(17, 21); return { s: "Dans un oued, les poissons meurent en aval d’un village.", H: ["l’eau manque de dioxygène", "l’eau est devenue trop chaude"], T: tab(["", "Amont", "Aval"], [["Dioxygène (mg/L)", fr1(a), fr1(b)], ["Température (°C)", T, T]]), ok: 0, a: "le dioxygène chute entre l’amont et l’aval", b: "une eau chaude contient moins de dioxygène", fin: `La température est la même, ${T} °C : l’eau n’est pas plus chaude en aval` }; },
  (h) => { const a = h.int(5, 9), b = h.int(90, 140), p = h.int(410, 460); return { s: "Un lac se couvre d’algues depuis dix ans.", H: ["il reçoit plus de phosphates", "il pleut moins qu’avant"], T: tab(["", "Il y a dix ans", "Aujourd’hui"], [["Phosphates (µg/L)", a, b], ["Pluie (mm par an)", p, p]]), ok: 0, a: "les phosphates ont augmenté en dix ans", b: "un lac se réchauffe plus vite sans pluie", fin: `La pluie est la même, ${p} mm par an : il ne pleut pas moins qu’avant` }; },
];
const ex7 = {
  id: "mesures-hypotheses", titre: "La bonne mesure, la bonne hypothèse", niveau: 1, capacites: ["svt-pc 3.2.1", "svt-pc 3.2.6", "svt-pc 3.4.2"], erreurs: [X.cible, X.donnee],
  gen(h) {
    const [c, ...R] = h.melange(CAUSES), H = h.pick(HYPO)(h), n = H.ok + 1, m = 2 - H.ok;
    return {
      enonce: `<b>Situation 1.</b> ${Maj(c[0])}.<br><b>Situation 2.</b> ${H.s} Hypothèse 1 : ${H.H[0]}. Hypothèse 2 : ${H.H[1]}.${H.T}`,
      questions: [
        qcm(h, "Situation 1 : quelle mesure agit sur la cause ?", [[c[1], true, "Oui : elle agit là où la pollution commence."], ...R.slice(0, 2).map((x) => [x[1], false, `Cette mesure est utile quand ${x[0]}. Ici, la cause est une autre.`, X.cible])], "Nomme d’abord la cause."),
        qcm(h, "Situation 2 : que conclus-tu de ces données ?", [
          [`Elles soutiennent l’hypothèse ${n} : ${H.a}`, true, "Oui : une hypothèse se juge sur les mesures."],
          [`Elles soutiennent l’hypothèse ${m} : ${H.b}`, false, "C’est une idée possible. Mais aucune mesure du tableau ne va dans ce sens.", X.donnee],
          ["Elles ne soutiennent aucune des deux : il manque des mesures", false, "Une ligne du tableau va dans le sens d’une hypothèse. Cherche laquelle.", X.donnee]], "De quoi parle chaque ligne du tableau ?"),
      ],
      correction: [{ t: `Situation 1 : ${c[0]}. La mesure adaptée : ${c[1][0].toLowerCase()}${c[1].slice(1)}.` }, { t: `Situation 2 : ${H.a}. Les données soutiennent l’hypothèse ${n}. ${H.fin}.` }],
    };
  },
};

/* ===== 8 : la première partie, items officiels ===== */
const ITEMS = [
  { g: "eu", s: "2019, rattrapage", q: "L’eutrophisation des lacs résulte de :", o: [["l’enrichissement de ses eaux par les nitrates", 1], ["la prolifération de ses êtres vivants", 0, "La prolifération des algues est la suite. On te demande la cause."], ["l’enrichissement de ses eaux par le calcium", 0, "Le calcium n’est pas ce qui nourrit les algues en excès."], ["l’enrichissement de ses eaux par les pesticides chimiques", 0, "Un pesticide empoisonne. Ici, il faut quelque chose qui nourrit."]], c: "l’enrichissement en nitrates nourrit les algues" },
  { g: "eu", s: "2021, rattrapage", q: "L’enrichissement des eaux d’un lac en matière minérale provoque directement une :", o: [["prolifération des algues vertes", 1], ["diminution de la demande biologique en oxygène", 0, "Plus tard, les algues mortes augmentent cette demande."], ["augmentation du taux d’oxygène dissous dans l’eau", 0, "Le mot « directement » demande la première conséquence. Et au fond, le dioxygène baisse ensuite."], ["prolifération des champignons microscopiques", 0, "Les matières minérales et la lumière nourrissent d’abord des êtres chlorophylliens."]], c: "les algues utilisent directement les matières minérales" },
  { g: "eu", s: "2025, rattrapage", pre: "L’eutrophisation résulte des évènements suivants : 1. Mort des êtres vivants ; 2. Diminution de la quantité de dioxygène dissoute dans l’eau profonde ; 3. Multiplication des algues en surface ; 4. Apport excessif en nitrates et en phosphates ; 5. Arrêt de la pénétration de la lumière et interruption de la photosynthèse et décomposition des algues mortes par les bactéries aérobies en profondeur. ", q: "L’ordre chronologique de ces évènements est :", o: [["4 → 3 → 5 → 2 → 1", 1], ["4 → 5 → 3 → 1 → 2", 0, "Les algues mortes ne peuvent pas être décomposées avant que les algues se multiplient."], ["4 → 2 → 5 → 3 → 1", 0, "Qui aurait déjà consommé le dioxygène, avant les algues ?"], ["4 → 5 → 2 → 1 → 3", 0, "Les algues sont la première réponse à l’apport, pas la dernière."]], c: "l’apport, les algues, l’ombre et la décomposition, le manque de dioxygène, la mort" },
  { g: "ni", s: "2019, rattrapage", q: "La pollution des eaux par les nitrates résulte principalement de :", o: [["l’utilisation excessive des engrais chimiques", 1], ["lexiviat", 0, "Le lixiviat (le sujet écrit « lexiviat ») vient des décharges. La source principale des nitrates est agricole."], ["l’utilisation excessive des pesticides", 0, "Un pesticide vise un ravageur. Les nitrates nourrissent les plantes."], ["polluants industriels", 0, "Cherche plutôt ce que l’on répand dans les champs."]], c: "les engrais apportent les nitrates" },
  { g: "bi", s: "2023, normale", q: "La bioaccumulation correspond à l’augmentation de la concentration d’un polluant dans les :", o: [["tissus d’un organisme vivant", 1], ["différents milieux naturels", 0, "« Bio » parle d’un être vivant, pas d’un milieu."], ["milieux naturels en fonction du temps", 0, "« Bio » parle d’un être vivant, pas d’un milieu."], ["tissus des êtres vivants d’une génération à l’autre", 0, "Elle se passe au cours de la vie d’un même organisme."]], c: "la bioaccumulation se passe dans les tissus d’un organisme" },
  { g: "bi", s: "2020, normale", q: "Pour limiter la pollution de l’environnement résultante de l’activité agricole, il est possible de recourir à :", o: [["la lutte biologique", 1], ["la lutte chimique", 0, "La lutte chimique, ce sont les pesticides : ils polluent.", X.cause], ["l’utilisation des engrais", 0, "Les engrais en excès polluent les nappes et les lacs.", X.cause], ["la culture sous serres", 0, "Une serre ne supprime ni les engrais ni les pesticides.", X.cause]], c: "la lutte biologique remplace le pesticide" },
  { g: "us", s: "2020, normale", q: "Le rejet des eaux usées non traitées dans les milieux aquatiques entraîne une :", o: [["élévation de la quantité de la matière organique et diminution de la teneur en O₂ dissous dans l’eau", 1], ["diminution de la quantité de la matière organique et de la teneur en O₂ dissous dans l’eau", 0, "Les eaux usées apportent de la matière organique.", X.cause], ["élévation de la quantité de la matière organique et de la teneur en O₂ dissous dans l’eau", 0, "Des microbes oxydent cette matière et consomment le dioxygène.", X.plus], ["diminution de la quantité de la matière organique et élévation de la teneur en O₂ dissous dans l’eau", 0, "C’est l’inverse, pour les deux.", X.plus]], c: "plus de matière organique, donc moins de dioxygène" },
];
/** 2019, rattrapage, exercice IV : quatre indicateurs à relier à leur définition (mot pour mot) */
const INDICES = [
  ["DBO₅", "indicateur qui exprime la demande en oxygène nécessaire pour l’oxydation biologique de la matière organique dans un litre d’eau pendant cinq jours en obscurité", "« B » pour biologique, « 5 » pour cinq jours : des microbes oxydent la matière.", "la DBO₅"],
  ["IB", "indicateur d’estimation de la pollution des eaux basé sur son peuplement en invertébrés aquatiques", "« Biotique » : des êtres vivants. Sans « S », il parle de l’eau.", "l’IB"],
  ["IBQS", "indicateur de l’état du sol basé sur le peuplement des macro-invertébrés", "« Biotique » : des êtres vivants. Le « S » est celui de sol.", "l’IBQS"],
  ["DCO", "indicateur qui exprime la demande en oxygène nécessaire pour l’oxydation chimique de la matière organique dans un litre d’eau", "« C » pour chimique : un produit oxyde la matière, sans microbes.", "la DCO"],
];
const itemIndice = (h) => { const k = h.int(0, 3); return { g: "me", s: "2019, rattrapage", q: `D’après l’exercice IV du sujet, quelle définition relies-tu à ${INDICES[k][0]} ?`, o: INDICES.map(([, d, , n], i) => (i === k ? [d, 1] : [d, 0, `C’est la définition de ${n}. Pour ${INDICES[k][0]} : ${INDICES[k][2]}`])), c: `${INDICES[k][0]} : ${INDICES[k][1]}` }; };
const ex8 = {
  id: "partie-un", titre: "La première partie du bac", niveau: 1, capacites: ["svt-pc 3.2.2", "svt-pc 3.4.1"], erreurs: [X.def, X.cause, X.chaine, X.plus],
  gen(h) {
    const G = h.melange(["eu", "ni", "me", "bi", "us"]).slice(0, 3).map((g) => (g === "me" ? itemIndice(h) : h.pick(ITEMS.filter((x) => x.g === g))));
    return {
      enonce: `Trois items de la première partie, tombés au bac Sciences Physiques. Une seule suggestion est correcte.${G.filter((x) => x.pre).map((x) => `<br>${x.pre}`).join("")}`,
      questions: G.map((x) => qcm(h, `${x.q} <i>(${x.s})</i>`, x.o.map(([t, ok, fb, e]) => [t, !!ok, fb, e || (x.pre ? X.chaine : x.g === "eu" || x.g === "ni" ? X.cause : X.def)]))),
      correction: G.map((x) => ({ t: `${Maj(x.c)}.` })),
    };
  },
};

/* ===== 9 : pesticide ou prédateur ===== */
const ex9 = {
  id: "alternative", titre: "Deux façons de protéger une culture", niveau: 2, capacites: ["svt-pc 3.2.6"], erreurs: [X.partiel, X.habitude, X.donnee],
  gen(h) {
    const [r, cu, p, f] = h.pick([["pucerons", "des fèves", "des coccinelles", 0], ["cochenilles", "des orangers", "un insecte prédateur", 1], ["aleurodes", "des tomates", "une punaise prédatrice", 0], ["acariens", "des fraisiers", "un acarien prédateur", 0]]);
    const d = h.int(9, 15) * 100, a = h.int(2, 5) * 10, b = h.int(20, 34) * 10, c = h.int(8, 13) * 100, e = h.int(1, 4) * 10, bon = h.int(0, 1), l = f ? "elles" : "ils";
    return {
      enonce: `Des ${r} attaquent ${cu}. On compare un pesticide, appliqué chaque année, et ${p}, qui les ${p === "des coccinelles" ? "mangent" : "mange"}. On compte les ${r} par plante.${tab(["", "Au départ", "Fin de la période 1", "Fin de la période 2"], [["Pesticide", fr(d), a, fr(c)], ["Prédateur", fr(d), b, e]])}`,
      questions: [
        qcm(h, "Quelle phrase est juste, période par période ?", [
          ["Le pesticide est plus efficace en période 1, et le prédateur en période 2", true, "Oui : tu as jugé chaque période avec ses propres nombres."],
          ["Le pesticide est plus efficace en période 1, et encore en période 2", false, `Regarde la fin de la période 2 : ${fr(c)} avec le pesticide, ${e} avec le prédateur.`, X.partiel],
          ["Le prédateur est plus efficace en période 1, et encore en période 2", false, `Regarde la fin de la période 1 : ${a} avec le pesticide, ${b} avec le prédateur.`, X.partiel]], "Compare les deux lignes, une colonne à la fois."),
        qcm(h, `Le pesticide n’a jamais été arrêté. Pourquoi les ${r} reviennent-${l} en période 2 ?`, [
          [`Quelques ${r} résistaient déjà, et leurs petits ont pris la place`, true, "Oui : le pesticide a laissé vivre les résistants, et eux seuls se sont reproduits."],
          [`Quelques ${r} se sont ${f ? "habituées" : "habitués"} au pesticide, à force d’en recevoir`, false, `Aucun animal n’apprend à résister. Le pesticide trie : qui survit ?`, X.habitude],
          [`Quelques ${r} ont mangé le prédateur, et ont pu se multiplier`, false, "Le prédateur est dans l’autre essai. Relis le tableau.", X.donnee]], "Qui survit au premier traitement ?"),
        qcm(h, bon ? "Quelle méthode conseilles-tu pour protéger la culture et l’environnement ?" : "Tu dois défendre le prédateur devant un agriculteur. Quel est le meilleur argument ?", [
          [`Le prédateur garde l’insecte rare dans la durée, sans polluer l’eau`.replace("l’insecte", r === "acariens" ? "le ravageur" : "l’insecte"), true, "Oui : deux raisons, l’efficacité dans la durée et l’environnement."],
          [bon ? "Le pesticide fait baisser le ravageur plus vite, dès le début" : "Le prédateur fait baisser le ravageur plus vite, dès le début", false, bon ? "Au début, oui. À la fin de la période 2, le ravageur est revenu." : "Le tableau dit le contraire pour la période 1.", X.partiel],
          ["Le prédateur est un être vivant, et le vivant est sans danger", false, "Ce n’est pas une donnée du tableau. Cite les nombres, puis l’environnement.", X.donnee]], "Une alternative se défend avec deux raisons."),
      ],
      correction: [{ t: `Période 1 : ${a} contre ${b}, le pesticide est plus efficace. Période 2 : ${fr(c)} contre ${e}, c’est le prédateur.` }, { t: `Les ${r} résistants survivent au pesticide et se multiplient : une résistance s’installe.`.replace("résistants", f ? "résistantes" : "résistants") }, { t: "La lutte biologique : elle reste efficace, et elle ne pollue pas l’environnement." }],
    };
  },
};

/* ===== 10 : décrire une courbe, lire un tableau ===== */
const ex10 = {
  id: "decrire-courbe", titre: "Décrire une courbe, puis lire un tableau", niveau: 2, capacites: ["svt-pc 3.2.2", "svt-pc 3.4.1"], erreurs: [X.valeur, X.lecture, X.donnee, X.partiel],
  gen(h) {
    const a0 = h.pick([1990, 2000, 2010]), t1 = h.int(3, 5), t2 = t1 + h.int(2, 3), t3 = 10, v0 = h.int(1, 3) * 10, v1 = h.int(8, 11) * 10, v2 = h.int(3, 5) * 10;
    const pts = [[a0, v0], [a0 + t1, v0], [a0 + t2, v1], [a0 + t3, v2]], A = (t) => a0 + t;
    const ble = h.int(50, 60), ble2 = ble - h.int(4, 9), plu = h.int(6, 12), cu = h.int(20, 60) * 1000, cb = h.int(2, 9) * 10;
    return {
      enonce: `<b>La courbe</b> donne la teneur en nitrates d’une nappe. Lis au plus près.<br><b>Le tableau</b> compare un champ de blé et une culture de laitues, selon l’eau d’arrosage.${tab(["Eau", "Blé (quintaux/ha)", "Coliformes de la laitue (germes/g)"], [["eau usée", ble, fr(cu)], ["eau de barrage, avec engrais", ble2, cb], ["pluie seule", plu, "non mesuré"]])}`,
      figure: graphe({ xs: [0, 2, 4, 6, 8, 10].map((t) => a0 + t), ys: [0, 20, 40, 60, 80, 100, 120], pts, xt: "année", yt: "nitrates (mg/L)", aria: "La teneur en nitrates d’une nappe pendant dix ans, sur un quadrillage" }),
      questions: [
        { type: "nombre", q: "Quelle est la plus grande teneur en nitrates ?", reponse: v1, tol: { abs: 8 }, unite: "mg/L", indice: "Le sommet, puis l’axe de gauche.", pieges: [{ v: v0, fb: "C’est la valeur du début. Cherche le sommet.", erreur: X.lecture }, { v: v2, fb: "C’est la valeur de la fin. Cherche le sommet.", erreur: X.lecture }] },
        qcm(h, "Quelle phrase décrit le mieux le début de la courbe ?", [
          [`De ${A(0)} à ${A(t1)}, la teneur reste stable, près de ${v0}${NBS}mg/L`, true, "Oui : la période, la variation, la valeur."],
          [`De ${A(0)} à ${A(t1)}, la teneur reste stable, près de ${v1}${NBS}mg/L`, false, `${v1} mg/L, c’est le sommet. Lis la hauteur de la courbe entre ces deux dates.`, X.lecture],
          ["Au début, la teneur reste stable, puis elle augmente beaucoup", false, "Le sens est juste. Il manque les dates et les valeurs.", X.valeur],
          [`De ${A(0)} à ${A(t1)}, les agriculteurs mettent très peu d’engrais`, false, "C’est une explication, et le document n’en parle pas. Décrire, c’est dire ce qu’on voit.", X.donnee]], "Que faut-il écrire pour qu’un lecteur puisse redessiner la courbe ?"),
        qcm(h, "Que montre le tableau sur l’eau usée ?", [
          ["Elle augmente le rendement du blé, et elle contamine la laitue", true, "Oui : les deux effets sont là, et il faut citer les deux."],
          ["Elle augmente le rendement du blé, et elle convient à la laitue", false, `Lis la dernière colonne : ${fr(cu)} coliformes par gramme, contre ${cb}.`, X.partiel],
          ["Elle contamine la laitue, et elle diminue le rendement du blé", false, `Lis la colonne du blé : ${ble} quintaux, contre ${ble2} et ${plu}. Polluée ne veut pas dire moins fertile.`, X.donnee]], "Lis chaque colonne séparément."),
      ],
      correction: [{ t: `De ${A(0)} à ${A(t1)} : stable, près de ${v0}${NBS}mg/L. De ${A(t1)} à ${A(t2)} : elle monte jusqu’à ${v1}${NBS}mg/L. De ${A(t2)} à ${A(t3)} : elle descend jusqu’à ${v2}${NBS}mg/L.` }, { t: `Le blé rend ${ble} quintaux/ha avec l’eau usée, contre ${ble2} et ${plu} : l’eau usée nourrit la plante.` }, { t: `Mais la laitue porte ${fr(cu)} coliformes par gramme, contre ${cb} : elle est bien plus contaminée.` }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8, ex9, ex10];
