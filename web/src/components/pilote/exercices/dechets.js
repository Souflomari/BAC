// @ts-nocheck
/**
 * Les exercices de la leçon « Le gaz du marais » (les ordures ménagères, filière Sciences Physiques).
 * Format : voir modele.js. Capacités : svt-pc 3.1.1 à 3.1.8 (docs/referentiel/).
 *
 * Les tableaux, les barres et les courbes sont des données inventées, et l'énoncé le dit ; la réponse se calcule depuis
 * elles. Les questions de première partie citées le sont mot pour mot (docs/sujets/svt/matieres-organiques-pc.md).
 */
import { NB, fr, pc, compo, produits, CHAINES } from "../dechets-outils.js";

const C = { ink: "var(--color-text-primary)", a: "var(--color-signal)", dim: "var(--color-text-tertiary)", line: "var(--color-border-soft)", bg: "var(--color-surface-base)", cell: "var(--color-surface-raised)" };
const cap = (...n) => n.map((k) => `svt-pc 3.1.${k}`);
const X = {
  o2: "avec et sans dioxygène échangés", tech: "technique qui ne va pas avec le but ou le déchet", enfouir: "enfouir pris pour valoriser", dur: "part et durée confondues", vie: "sans air, plus rien ne vit",
  feu: "brûler fait tout disparaître", sol: "le sol nettoie tout", lu: "valeurs lues sans la phrase qui va avec", sens: "sens sans valeur, ou changement de sens oublié", crit: "critères ou lieux échangés", dbo: "la DBO₅ prise pour une réserve",
  inte: "économique et écologique échangés", maillon: "maillon oublié ou mal placé", def: "définition incomplète ou voisine", pb: "hypothèse prise pour un problème", mes: "mesure qui protège autre chose", calc: "écart mal calculé",
  env: "tableau lu à l’envers", qte: "taux pris pour une quantité", dom: "domaines échangés", stable: "baisse lente prise pour stable", opi: "opinion prise pour un problème", pol: "mesure qui pollue",
};
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, erreur }))) });
const cite = (t) => `<blockquote style="border-left:2px solid var(--color-border-strong);padding-left:12px;margin:8px 0">${t}</blockquote>`;
const liste = (L) => `<ul style="list-style:none;padding-left:.6em">${L.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const Maj = (s) => s[0].toUpperCase() + s.slice(1);

/* ---------- les figures ---------- */
const svg = (v, aria, s) => `<svg viewBox="${v}" role="img" aria-label="${aria}">${s}</svg>`;
const T = (x, y, t, s = 20, a = "middle", w = 500) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="${w}" fill="${C.ink}">${t}</text>`;
const tableau = (tete, L) => `<table style="border-collapse:collapse;margin:6px 0 10px;font-size:.9rem;width:100%"><thead><tr>${tete.map((t) => `<th style="border:1px solid var(--color-border-soft);padding:4px 5px;text-align:left;font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((l) => `<tr>${l.map((t) => `<td style="border:1px solid var(--color-border-soft);padding:4px 5px">${t}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
/** Des barres groupées : L = [[nom, a, b]], deux critères. */
function barres(L, [c1, c2]) {
  const y = (v) => 250 - v * 2.1; let s = "";
  for (let v = 0; v <= 100; v += 20) s += `<line x1="50" x2="440" y1="${y(v)}" y2="${y(v)}" stroke="${C.line}" stroke-width="1.5"/>` + T(42, y(v) + 6, v, 17, "end");
  L.forEach(([n, a, b], i) => { const x = 72 + i * 126;
    s += `<rect x="${x}" y="${y(a)}" width="42" height="${a * 2.1}" fill="${C.ink}"/><rect x="${x + 46}" y="${y(b)}" width="42" height="${b * 2.1}" fill="${C.bg}" stroke="${C.ink}" stroke-width="2.5"/>`;
    s += T(x + 21, y(a) - 7, a, 18, "middle", 700) + T(x + 67, y(b) - 7, b, 18, "middle", 700) + T(x + 44, 278, n, 19); });
  s += `<rect x="50" y="298" width="18" height="18" fill="${C.ink}"/>` + T(76, 314, c1, 18, "start") + `<rect x="270" y="298" width="18" height="18" fill="${C.bg}" stroke="${C.ink}" stroke-width="2.5"/>` + T(296, 314, c2, 18, "start");
  return svg("0 0 450 326", `Barres, en pour cent. ${L.map(([n, a, b]) => `${n} : ${c1} ${a}, ${c2} ${b}`).join(". ")}.`, T(50, 22, "Taux en %", 18, "start", 700) + s);
}
/** Deux courbes exponentielles : traité (plein), témoin (tirets). */
function courbes(D0, k1, k2, max, nom) {
  const px = (t) => 74 + t * 5.9, py = (v) => 262 - (v / max) * 214; let s = "";
  const pas = max > 30000 ? 10000 : 5000; for (let v = 0; v <= max; v += pas) { s += `<line x1="74" x2="428" y1="${py(v)}" y2="${py(v)}" stroke="${C.line}" stroke-width="1.5"/>` + T(66, py(v) + 6, fr(v), 16, "end"); }
  for (let t = 0; t <= 60; t += 10) s += `<line x1="${px(t)}" x2="${px(t)}" y1="48" y2="262" stroke="${C.line}" stroke-width="1.5"/>` + T(px(t), 284, t, 16);
  const tr = (k, w, d) => { let p = ""; for (let t = 0; t <= 60; t += 1.5) p += `${t ? "L" : "M"}${px(t).toFixed(1)} ${py(D0 * Math.exp(-k * t)).toFixed(1)}`; return `<path d="${p}" fill="none" stroke="${C.ink}" stroke-width="${w}"${d ? ` stroke-dasharray="${d}"` : ""}/>`; };
  s += tr(k1, 4) + tr(k2, 3, "9 6") + T(428, 306, "temps (jours)", 17, "end");
  s += `<line x1="74" x2="112" y1="326" y2="326" stroke="${C.ink}" stroke-width="4"/>` + T(120, 332, "bac 1", 17, "start") + `<line x1="230" x2="268" y1="326" y2="326" stroke="${C.ink}" stroke-width="3" stroke-dasharray="9 6"/>` + T(276, 332, "bac 2", 17, "start");
  return svg("0 0 446 340", `${nom} en mg/L pendant 60 jours, dans deux bacs. Les deux courbes partent de ${fr(D0)}.`, T(20, 28, `${nom} (mg/L)`, 18, "start", 700) + s);
}

/* =============================== 1 : lire une évolution =============================== */
const ex1 = {
  id: "lire-evolution", titre: "Décrire une ligne d’un tableau", niveau: 1, capacites: cap(4, 2), erreurs: [X.env, X.lu, X.calc, X.dur, X.sens],
  gen(h) {
    const an = h.pick([[1980, 1995, 2010, 2020], [1970, 1990, 2005, 2015], [1985, 1998, 2008, 2018]]);
    const mo = [h.int(66, 70), h.int(62, 65), h.int(58, 61), h.int(54, 57)], monte = [h.int(2, 4), h.int(5, 7), h.int(8, 10), h.int(11, 13)], pic = [h.int(1, 2), h.int(4, 5), h.int(7, 8), h.int(3, 4)], pa = [h.int(15, 18), h.int(12, 14), h.int(9, 11), h.int(6, 8)];
    const v = { "Matières organiques": mo, Plastique: monte, Métaux: pic, Papier: pa }, D = { "Matières organiques": compo("mo").duree, Plastique: compo("pl").duree, Métaux: compo("me").duree, Papier: compo("pa").duree };
    const q = h.pick(["Plastique", "Métaux", "Papier"]), L = v[q], art = { Plastique: "du plastique", Métaux: "des métaux", Papier: "du papier" }[q];
    const de = (i, j) => `de ${pc(L[i])} en ${an[i]} à ${pc(L[j])} en ${an[j]}`;
    const opts = q === "Métaux"
      ? [[`Elle monte ${de(0, 2)}, puis baisse à ${pc(L[3])} en ${an[3]}`, 1], [`Elle monte sans arrêt, ${de(0, 3)}, sur toute la période`, 0, `Les deux bouts sont justes. Mais après ${an[2]}, la valeur descend.`, X.sens], [`Elle vaut ${pc(L[0])}, ${pc(L[1])}, ${pc(L[2])} puis ${pc(L[3])} selon l’année du tableau`, 0, "Ce sont les valeurs lues. Il manque le sens.", X.lu]]
      : (() => { const u = L[3] > L[0]; return [[`Elle ${u ? "augmente" : "diminue"}, ${de(0, 3)}`, 1], [`Elle vaut ${pc(L[0])} en ${an[0]} et ${pc(L[3])} en ${an[3]}`, 0, "Ce sont les valeurs lues. Il manque le sens.", X.lu], [`Elle ${u ? "diminue" : "augmente"}, ${de(3, 0)}`, 0, `Tu as lu la ligne de droite à gauche. Le temps va de ${an[0]} à ${an[3]}.`, X.env]]; })();
    const e = Math.abs(L[2] - L[0]);
    return {
      enonce: `Une ville d’étude a trié ses ordures ménagères quatre fois (données inventées). Voici la part de chaque composante.${tableau(["", ...an, "Durée"], Object.keys(v).map((k) => [k, ...v[k].map(pc), D[k]]))}« Durée » : le temps de décomposition dans la nature. Le reste du sac : du verre, des textiles, etc.`,
      questions: [
        qcm(h, `Quelle phrase décrit le mieux la part ${art} ?`, opts, "Une description dit le sens, les valeurs et les dates."),
        { type: "nombre", q: `De combien de points la part ${art} change-t-elle entre ${an[0]} et ${an[2]} ?`, reponse: e, tol: { abs: 0.05 }, unite: "points", indice: `Lis les deux valeurs, en ${an[0]} et en ${an[2]}, puis fais la différence.`,
          pieges: [{ v: Math.abs(L[3] - L[0]), fb: `Tu as pris la valeur de ${an[3]}. La question s’arrête en ${an[2]}.`, erreur: X.calc }, { v: L[2] + L[0], fb: "Tu as additionné. Un changement est une différence.", erreur: X.calc }].filter((p) => Math.abs(p.v - e) > 0.5) },
        qcm(h, "Parmi ces trois composantes, laquelle reste le plus longtemps dans la nature ?", [["Le plastique", 1], ["Les matières organiques", 0, "C’est la plus grande part. Mais la question parle de durée.", X.dur], ["Le papier", 0, "Il se décompose en quelques mois.", X.dur]], "Quelle colonne parle de temps ?"),
      ],
      correction: [{ t: opts[0][0].replace(/^Elle/, `La part ${art}`) + "." }, { t: `Écart entre ${an[0]} et ${an[2]} : ${Math.max(L[0], L[2])} − ${Math.min(L[0], L[2])} = ${e} points.` }, { t: `Le plastique reste ${compo("pl").duree}. Les matières organiques, elles, se décomposent en ${compo("mo").duree}.` }],
    };
  },
};

/* =============================== 2 : comparer des lieux =============================== */
const ex2 = {
  id: "comparer-lieux", titre: "Comparer trois lieux, puis déduire", niveau: 1, capacites: cap(4, 2), erreurs: [X.crit, X.lu, X.qte],
  gen(h) {
    const noms = h.pick([["Ville A", "Ville B", "Ville C"], ["Quartier 1", "Quartier 2", "Quartier 3"]]), dans = noms[0][0] === "V" ? "dans la v" : "dans le q", fort = h.int(0, 2);
    const mo = [0, 1, 2].map((i) => (i === fort ? h.int(68, 82) : 0)), hu = [0, 1, 2].map((i) => (i === fort ? h.int(55, 65) : 0)); const pe = h.melange([h.int(16, 24), h.int(28, 36)]), ph = h.melange([h.int(25, 30), h.int(33, 40)]);
    [0, 1, 2].filter((i) => i !== fort).forEach((i, k) => { mo[i] = pe[k]; hu[i] = ph[k]; });
    const [b, c] = [0, 1, 2].filter((i) => i !== fort), ou = (i) => dans + noms[i].slice(1), F = ou(fort);
    return {
      enonce: `Voici le taux de matière organique et le taux d’humidité des ordures ménagères de trois lieux (données inventées).`,
      figure: barres(noms.map((n, i) => [n, mo[i], hu[i]]), ["matière organique", "humidité"]),
      questions: [
        qcm(h, "Quelle phrase compare la matière organique des trois lieux ?", [
          [`Elle est plus abondante ${F} (${pc(mo[fort])}) que ${ou(b)} (${pc(mo[b])}) et ${ou(c)} (${pc(mo[c])})`, 1],
          [`Elle est de ${pc(mo[fort])} ${F}, de ${pc(mo[b])} ${ou(b)}, et de ${pc(mo[c])} ${ou(c)}`, 0, "Trois valeurs côte à côte. Il manque le mot qui compare : plus, moins, autant.", X.lu],
          [`Elle est plus abondante ${F} (${pc(hu[fort])}) que ${ou(b)} (${pc(hu[b])}) et ${ou(c)} (${pc(hu[c])})`, 0, "La phrase est bien faite, mais ces valeurs sont celles de l’humidité.", X.crit],
        ], "Une comparaison garde la même grandeur, et dit où elle est la plus forte."),
        qcm(h, `Que peut-on déduire des ordures jetées ${F} ?`, [
          ["Elles sont humides et riches en matière organique", 1],
          [`Elles ont ${pc(mo[fort])} de matière organique et ${pc(hu[fort])} d’eau`, 0, "Ce sont encore les valeurs lues. Dis ce qu’elles montrent.", X.lu],
          ["Elles sont plus lourdes que celles des deux autres lieux", 0, "Le document donne des taux, pas des tonnes.", X.qte],
        ], "Déduire, c’est dire ce que les nombres montrent, sans leur ajouter rien."),
      ],
      correction: [{ t: `La matière organique est plus abondante ${F} (${pc(mo[fort])}) que ${ou(b)} (${pc(mo[b])}) et ${ou(c)} (${pc(mo[c])}).` }, { t: `L’humidité aussi est plus élevée ${F} : ${pc(hu[fort])}, contre ${pc(hu[b])} et ${pc(hu[c])}.` }, { t: "Déduction : ces ordures sont riches en matière organique, et humides." }],
    };
  },
};

/* =============================== 3 : avec ou sans dioxygène =============================== */
const CAS = [
  [true, "Des feuilles et des épluchures sont en tas. On retourne le tas chaque semaine."], [true, "Des déchets de jardin sont étalés en longues bandes. Une machine les remue souvent."], [true, "Des restes de cuisine sont dans une caisse percée de trous. On les mélange avec des brindilles."],
  [false, "Du fumier et des restes de repas remplissent une cuve. On ferme la cuve et on la laisse pleine."], [false, "Des feuilles mortes sont tombées au fond d’un étang. La vase les a recouvertes."], [false, "Un gros tas d’herbe coupée est trempé par la pluie. Il est tassé, et personne ne le retourne."], [false, "Des épluchures sont au fond d’une vieille décharge, sous des mètres d’ordures tassées."],
];
const ex3 = {
  id: "avec-sans-o2", titre: "Que font les microbes ici ?", niveau: 1, capacites: cap(3), erreurs: [X.vie, X.o2, X.tech],
  gen(h) {
    const [o2, s] = h.pick(CAS), P = produits(o2);
    return {
      enonce: s,
      questions: [
        qcm(h, "Quel gaz les microbes rejettent-ils surtout ?", [
          ["Du CO₂, presque pas de méthane", o2, ...(o2 ? [] : ["Il faudrait que l’air entre. Relis la situation.", X.o2])],
          ["Du méthane, avec du CO₂", !o2, ...(o2 ? ["Le méthane se forme quand le dioxygène manque. Ici, l’air entre.", X.o2] : [])],
          ["Aucun gaz, faute de microbes", 0, o2 ? "La matière organique et l’air suffisent à nourrir beaucoup de microbes." : "Certains microbes vivent sans dioxygène. Pense à la boue du marais.", X.vie],
        ], "Pense à l’endroit où sont les microbes, au cœur de cette matière. L’air y entre-t-il ?"),
        qcm(h, "Quelle technique utilise ce même travail des microbes ?", [
          ["Le compostage", o2, ...(o2 ? [] : ["Le compostage a besoin d’air. Ici, il n’entre pas.", X.o2])],
          ["La méthanisation", !o2, ...(o2 ? ["La méthanisation se fait dans une cuve fermée. Ici, l’air entre.", X.o2] : [])],
          ["L’incinération", 0, "Incinérer, c’est brûler. Aucun microbe n’y travaille.", X.tech],
        ], "Une technique travaille avec de l’air, une autre sans."),
      ],
      correction: [{ t: o2 ? "L’air entre : le milieu est aérobie. Les microbes respirent, et rejettent du CO₂ et de la vapeur d’eau." : "L’air n’entre pas : le milieu est anaérobie. Les microbes fermentent, et rejettent du méthane mêlé à du CO₂." }, { t: `C’est ce que fait la technique appelée ${P.technique}.` }],
    };
  },
};

/* =============================== 4 : quelle filière =============================== */
const FIL = {
  compostage: { sacs: [["des épluchures et des tontes de gazon", 70], ["des restes de fruits et légumes d’un marché", 80]], but: "nourrir les champs autour de la ville", ok: "Le compostage", eco: "un fertilisant à vendre ou à utiliser", nat: "moins de déchets organiques dans la nature", nom: "le compostage", va: (e) => `ce déchet est organique et humide (${e}) : les microbes peuvent le décomposer à l’air, et le but est un fertilisant` },
  methanisation: { sacs: [["des restes de cantine, très mouillés", 75], ["du fumier et des épluchures", 80]], but: "produire un gaz pour chauffer des maisons", ok: "La méthanisation", eco: "un gaz qui remplace un achat d’énergie", nat: "moins de méthane perdu dans l’air", nom: "la méthanisation", va: (e) => `ce déchet est organique et humide (${e}) : les microbes peuvent le fermenter, et le but est un gaz` },
  incineration: { sacs: [["du bois et des chiffons, secs", 12], ["du papier sale et des cartons gras, secs", 15]], but: "produire de l’électricité et réduire le volume", ok: "L’incinération", eco: "de l’énergie électrique à vendre", nat: "un volume de déchets plus petit à enfouir", nom: "l’incinération", va: (e) => `ce déchet est sec (${e} d’eau) : il brûle bien, et le but est de l’électricité` },
  recyclage: { sacs: [["des canettes et des boîtes en métal", 3], ["des bouteilles en verre", 2]], but: "refaire des objets neufs", ok: "Le recyclage", eco: "une matière première moins chère", nat: "moins de mines et de carrières dans le paysage", nom: "le recyclage", va: () => "ce déchet n’est pas organique et ne brûle pas, mais sa matière peut resservir" },
};
const ex4 = {
  id: "quelle-filiere", titre: "Choisir une technique pour un déchet", niveau: 2, capacites: cap(3, 5), erreurs: [X.tech, X.enfouir, X.inte, X.feu],
  gen(h) {
    const k = h.pick(Object.keys(FIL)), F = FIL[k], [s, eau] = h.pick(F.sacs), eco = h.int(0, 1) === 0;
    const non = { compostage: { incineration: "Ce déchet est très humide : il brûle mal. Et un four ne nourrit pas un champ.", recyclage: "Recycler sert à refaire un objet. Des épluchures ne redeviennent pas un objet." }, methanisation: { incineration: "Ce déchet est très humide : l’eau prendrait une grande part de la chaleur.", compostage: "Le compostage donne un terreau, et du CO₂. Aucun gaz à brûler." }, incineration: { compostage: "Les microbes ont besoin d’eau. Et un compost ne donne pas d’électricité.", methanisation: "Ce déchet est trop sec pour les microbes, qui ont besoin d’eau." }, recyclage: { compostage: "Aucun microbe ne décompose ce déchet : il n’est pas organique.", incineration: "Ce déchet ne brûle pas : il ressortirait du four avec les cendres." } }[k];
    const autres = Object.keys(non), k2 = h.pick(Object.keys(FIL).filter((x) => x !== k)), F2 = FIL[k2];
    const G = [[Maj(eco ? F2.eco : F2.nat), 1], [Maj(eco ? F2.nat : F2.eco), 0, eco ? "C’est un gain pour la nature. La question parle d’argent." : "C’est un gain d’argent. La question parle de la nature.", X.inte], k2 === "incineration" ? ["Plus aucune cendre ni aucune fumée à traiter", 0, "Il reste toujours des cendres, et des fumées à filtrer.", X.feu] : ["Plus aucun déchet à ramasser ni à trier en ville", 0, "Cette technique ne traite qu’un seul type de déchet. Les autres restent.", X.tech]];
    return {
      enonce: `Une commune trie ${s}. Leur humidité est d’environ ${pc(eau)} (valeur inventée). Son but : ${F.but}.`,
      questions: [
        qcm(h, "Quelle technique lui conseilles-tu ?", [[F.ok, 1], ...autres.map((x) => [FIL[x].ok, 0, non[x], X.tech]), ["L’enfouissement", 0, "Enfouir isole le déchet. On n’en tire rien d’utile.", X.enfouir]], "Regarde trois choses : la matière, l’humidité, le but."),
        qcm(h, `Une autre commune, avec d’autres déchets, choisit ${F2.nom}. Quel est l’intérêt <b>${eco ? "économique" : "écologique"}</b> de ce choix ?`, G, eco ? "Économique : que peut-on vendre, ou ne plus acheter ?" : "Écologique : qu’est-ce qui va mieux dans la nature ?"),
      ],
      correction: [{ t: `${F.ok} convient : ${F.va(pc(eau))}.` }, { t: `Pour ${F2.nom}, l’intérêt économique : ${F2.eco}.` }, { t: `Son intérêt écologique : ${F2.nat}.` }],
    };
  },
};

/* =============================== 5 : la chaîne du lixiviat =============================== */
const SITES = [
  [true, "Une décharge est posée sur du sable. On l’a recouverte de terre et d’herbe."], [true, "Une décharge à ciel ouvert est posée sur un sol perméable."], [true, "On jette des ordures dans une ancienne carrière de sable, sans rien au fond."],
  [false, "Les déchets sont dans un casier. Le fond est étanche, et des tuyaux recueillent le jus pour le traiter."], [false, "Une décharge a un fond étanche. Une pompe envoie le lixiviat vers une station de traitement."],
];
const CONS = [["Des habitants tombent malades après avoir bu l’eau du puits", "santé"], ["La commune paie une station pour traiter l’eau", "économie"], ["Des paysans perdent leur récolte et leur revenu", "économie"], ["L’eau souterraine contient des métaux lourds", "environnement"], ["Des plantes et des poissons d’un cours d’eau voisin meurent", "environnement"], ["Un enfant a une infection de l’intestin à cause des microbes de l’eau", "santé"]];
const ex5 = {
  id: "chaine-lixiviat", titre: "Une décharge près d’un puits", niveau: 2, capacites: cap(6, 7), erreurs: [X.maillon, X.sol, X.dom],
  gen(h) {
    const [men, s] = h.pick(SITES), i = h.int(2, 3), P = CHAINES.puits;
    // la conséquence citée ne doit pas donner le maillon caché : toutes les questions sont à l’écran ensemble
    const [ct, cl] = h.pick(CONS.filter(([t, c]) => (i === 3 ? c !== "santé" : !/métaux|microbes/.test(t))));
    const D = ["santé", "économie", "environnement"], fb = { santé: "La santé, c’est le corps des habitants. Ici, qui est touché ?", économie: "L’économie, c’est l’argent et le travail. Ici, qui est touché ?", environnement: "L’environnement, c’est l’eau, le sol, les êtres vivants. Ici, qui est touché ?" };
    const trou = `${P[i - 1]} → <b>?</b> → ${P[i + 1]}`;
    const faux = { 2: [["l’eau du puits devient bien plus abondante", "Le lixiviat apporte des polluants. Le maillon d’après parle de maladie."], ["l’eau du puits redevient potable", "Lis le maillon d’après : des habitants tombent malades."]], 3: [["les habitants décident de construire ensemble un nouveau puits", "Un nouveau puits n’explique pas qu’il faille traiter cette eau."], ["la nappe reçoit moins d’eau de pluie qu’avant la décharge", "La pluie n’a pas changé. Pars des microbes et des métaux de l’eau."]] }[i];
    return {
      enonce: `${s} La pluie traverse les déchets. Un puits se trouve tout près.`,
      questions: [
        qcm(h, "L’eau du puits est-elle menacée ?", [
          ["Oui, car le lixiviat descend jusqu’à la nappe", men, ...(men ? [] : ["Le fond arrête le lixiviat, et on le recueille.", X.maillon])],
          ["Non, car le lixiviat est arrêté puis recueilli", !men, ...(men ? ["Rien ne l’arrête ici. Relis ce qu’il y a sous les déchets.", X.maillon] : [])],
          ["Non, car le sol nettoie tout ce qui le traverse", 0, "Un sol retient une part des polluants, pas tout.", X.sol],
          ["Oui, car le lixiviat s’évapore puis retombe en pluie", 0, "Ce qui s’évapore, c’est de l’eau. Les polluants restent dans le liquide, en bas.", X.maillon],
        ], "Suis la pluie : où va-t-elle après les déchets ?"),
        qcm(h, `Voici un morceau de chaîne, pour une autre décharge, sans protection : ${trou}. Quel maillon manque ?`, [[Maj(P[i]), 1], ...faux.map(([t, f]) => [Maj(t), 0, f, X.maillon])], "Le maillon manquant est l’effet de celui d’avant, et la cause de celui d’après."),
        qcm(h, `« ${ct}. » De quel domaine est cette conséquence ?`, D.map((x) => [Maj(x), x === cl, ...(x === cl ? [] : [fb[x], X.dom])]), "Demande-toi qui est touché : la nature, le corps des gens, ou leur argent."),
      ],
      correction: [{ t: men ? "Rien n’arrête le lixiviat. Il s’infiltre, et peut atteindre la nappe." : "Le fond étanche arrête le lixiviat, et on le traite. Le puits est protégé tant que le fond tient." }, { t: `La chaîne complète : ${P.join(" → ")}.` }, { t: `Cette conséquence touche ${{ santé: "la santé", économie: "l’économie", environnement: "l’environnement" }[cl]}.` }],
    };
  },
};

/* =============================== 6 : forme bac, un lixiviat aéré =============================== */
const ex6 = {
  id: "exercice-type", titre: "Un lixiviat dans deux bacs", niveau: 3, capacites: cap(4, 5, 6, 7), erreurs: [X.crit, X.lu, X.stable, X.maillon, X.o2, X.dbo],
  gen(h) {
    const D0 = h.pick([20000, 30000, 40000]), max = D0 + 10000, k1 = h.pick([0.06, 0.07, 0.08]), k2 = h.pick([0.012, 0.015, 0.018]), t = h.pick([10, 20]), v = (k) => Math.round((D0 * Math.exp(-k * t)) / 100) * 100;
    const a = v(k1), b = v(k2), tol = (x) => ({ abs: Math.max(1500, 0.13 * x) }); // au moins 1 500 mg/L : ce qu’on lit au téléphone
    return {
      enonce: `On verse un même lixiviat dans deux bacs. On envoie de l’air dans le bac 1. Le bac 2 est le témoin. On suit la DBO₅ pendant 60 jours (données inventées, sur le modèle du sujet 2018 rattrapage).`,
      figure: courbes(D0, k1, k2, max, "DBO₅"),
      questions: [
        { type: "nombre", q: `Lis la DBO₅ du bac 1 au jour ${t}.`, reponse: a, tol: tol(a), unite: "mg/L", indice: `Monte depuis ${t} jours jusqu’au trait plein, puis va à gauche.`, pieges: [{ v: b, fb: "Tu as lu les tirets : c’est le bac 2.", erreur: X.crit }] },
        qcm(h, "Quelle phrase compare les deux bacs ?", [
          ["La DBO₅ baisse plus vite dans le bac 1 que dans le bac 2", 1],
          ["La DBO₅ baisse très vite dans le bac 1 au fil des jours", 0, "Où est le bac 2 ? Une comparaison parle des deux.", X.lu],
          ["La DBO₅ baisse dans le bac 1 et reste stable dans le bac 2", 0, "Les tirets descendent aussi, plus lentement.", X.stable],
        ], "La même grandeur, les deux bacs, une seule phrase."),
        qcm(h, "Quelle chaîne explique ce qui se passe dans le bac 1 ?", [
          ["air → microbes aérobies plus actifs → matière organique oxydée → DBO₅ plus basse", 1],
          ["air → microbes anaérobies plus actifs → méthane produit → DBO₅ plus basse", 0, "Les microbes anaérobies travaillent sans dioxygène. Ici, on envoie de l’air.", X.o2],
          ["air → beaucoup de matière organique apportée → microbes nourris → DBO₅ plus basse", 0, "L’air apporte du dioxygène, pas de matière organique.", X.maillon],
        ], "Pars de ce qu’on ajoute dans le bac 1."),
        qcm(h, "Au jour 0, la DBO₅ est très élevée. Que contient ce lixiviat ?", [
          ["Beaucoup de matière organique", 1],
          ["Beaucoup de dioxygène dissous", 0, "La DBO₅ mesure le dioxygène demandé, pas celui qui est là.", X.dbo],
          ["Beaucoup de gaz comme le CO₂", 0, "La DBO₅ ne mesure pas un gaz présent : elle mesure une demande en dioxygène.", X.dbo],
        ], "Le D de DBO₅ veut dire « demande ». Qui demande, et pour quoi faire ?"),
      ],
      correction: [{ t: `Au jour ${t}, dans le bac 1 : environ ${fr(a)}${NB}mg/L.` }, { t: "Comparer : la DBO₅ baisse plus vite dans le bac 1, aéré, que dans le bac 2, le témoin." }, { t: `Expliquer : ${CHAINES.aeration.join(" → ")}.` }, { t: "Au départ, la DBO₅ est élevée : ce lixiviat contient beaucoup de matière organique, que les microbes vont oxyder." }],
    };
  },
};

/* =============================== 7 : première partie =============================== */
const ABCD = "abcd";
/** Un item officiel : les propositions restent dans l'énoncé, mot pour mot et dans l'ordre ; on répond par la lettre. */
const item = (src, stem, props, j, fbs) => ({ src, stem, props, j, fbs });
const ITEMS = [
  item("2016, rattrapage", "L’infiltration du lixiviat dans le sol provoque :", ["la production du méthane.", "l’effet de serre.", "les pluies acides.", "la pollution des nappes phréatiques."], 3, [["Le méthane vient de microbes sans dioxygène, pas du liquide qui s’infiltre.", X.maillon], ["L’effet de serre vient de gaz, dans l’air. Le lixiviat est un liquide, dans le sol.", X.maillon], ["Les pluies acides viennent de gaz rejetés dans l’air.", X.maillon]]),
  item("2020, normale", "Au Maroc les ordures ménagèrs se caractérisent par :", ["un taux élevé d’humidité ;", "un taux faible d’humidité ;", "une faible quantité en matière organique ;", "une faible quantité en matière recyclable."], 0, [null, ["Le document de 2018 donne 60\u00a0% au Maroc, contre 35\u00a0% et 33\u00a0% ailleurs.", X.crit], ["C’est la plus grande part du sac : 70\u00a0% en 2013.", X.crit], ["Plastique, métaux et papier se recyclent, mais ce n’est pas ce qui distingue ces ordures. Le corrigé retient l’eau.", X.crit]]),
  item("2023, normale", "La valorisation optimale des déchets métalliques consiste en leur :", ["enfouissement.", "incinération.", "recyclage.", "méthanisation."], 2, [["Un métal enfoui est perdu : on n’en tire rien.", X.enfouir], ["Un métal ne brûle pas : il ressort avec les cendres.", X.tech], null, ["Les microbes décomposent la matière organique, pas un métal.", X.tech]]),
  item("2025, rattrapage", "La production du biogaz se fait par des microorganismes qui décomposent :", ["la matière organique par fermentation.", "la matière inorganique par fermentation.", "la matière organique par respiration.", "la matière inorganique par respiration."], 0, [null, ["Inorganique : du métal, du verre. Les microbes n’en font pas de gaz.", X.tech], ["La respiration demande du dioxygène. Le biogaz se forme sans lui.", X.o2], ["Ni la matière, ni la voie ne conviennent.", X.o2]]),
];
const VFX = [
  ["2024, rattrapage", "Les ordures ménagères au Maroc se caractérisent par une humidité élevée et une grande teneur en matière organique.", true, "C’est ce que montre le document de 2018 : 60\u00a0% d’humidité et 80\u00a0% de matière organique.", X.crit],
  ["2024, rattrapage", "L’incinération est une technique qui permet la diminution du volume des ordures ménagères avec la production d’énergie électrique.", true, "La chaleur du four sert à produire de l’électricité, et ce qui reste prend bien moins de place.", X.feu],
  ["2019, rattrapage", "Le biogaz résulte de l’oxydation des déchets organiques en anaérobie sous l’action des microorganismes.", true, "Le corrigé répond « vrai ». L’indice qui compte est « en anaérobie » : sans dioxygène.", X.o2],
  ["2025, rattrapage", "Le compostage permet la diminution du volume des déchets organiques et la production des fertilisants du sol.", true, "Une part de la matière part en CO₂ et en vapeur d’eau. Le reste est le compost.", X.tech],
  [null, "Le compost se forme dans une cuve fermée, quand le dioxygène manque.", false, "Sans dioxygène, c’est du biogaz. Le compost demande de l’air.", X.o2],
  [null, "L’enfouissement valorise les déchets organiques en produisant un fertilisant.", false, "Enfouir isole le déchet. C’est le compostage qui donne un fertilisant.", X.enfouir],
  [null, "Après l’incinération, il ne reste ni cendres ni fumées à traiter.", false, "Il reste des cendres, et des fumées à filtrer.", X.feu],
  [null, "Un sol perméable empêche le lixiviat d’atteindre la nappe.", false, "Perméable veut dire : qui laisse passer l’eau.", X.sol],
];
const PB = [
  ["Autour d’une décharge, des bulles de gaz sortent du sol mouillé.", "Comment des ordures enterrées peuvent-elles produire un gaz ?", "Le gaz vient peut-être des épluchures enterrées sous la terre.", "Faut-il punir ceux qui jettent trop d’ordures ?"],
  ["En aval d’une décharge, les poissons d’un oued disparaissent.", "Pourquoi les poissons de cet oued disparaissent-ils peu à peu ?", "Les poissons meurent sans doute à cause du lixiviat rejeté.", "Ne vaut-il pas mieux vivre loin d’un oued ?"],
  ["Une ville produit chaque année plus de déchets humides.", "Quelle technique convient à des déchets aussi humides ?", "Le compostage est sûrement la solution pour cette ville.", "Les habitants de cette ville sont-ils assez sérieux ?"],
];
const MES = {
  "les eaux souterraines": { ok: ["Un casier au fond étanche, et le traitement du lixiviat", "Une décharge contrôlée, et le traitement du lixiviat"], ko: [["Un filtre sur les fumées, et des camions plus propres", "Cela protège l’air. La nappe reçoit toujours le lixiviat."], ["Une couche de terre sur la décharge, et une clôture", "La pluie traverse la terre. Le lixiviat descend toujours."]] },
  "l’air": { ok: ["Un filtre sur les fumées du four, et le captage du biogaz", "Le captage du méthane de la décharge, et un four à fumées filtrées"], ko: [["Un fond étanche sous la décharge, et un puits plus profond", "Cela concerne l’eau. Les gaz sortent toujours."], ["Un feu à l’air libre chaque soir, et des sacs plus épais", "Un feu à l’air libre rejette toutes ses fumées.", X.pol]] },
};
const ex7 = {
  id: "partie-un", titre: "Questions de première partie", niveau: 1, capacites: cap(1, 3, 8), erreurs: [X.enfouir, X.tech, X.sol, X.opi, X.pb, X.mes, X.o2, X.crit, X.pol, X.feu, X.maillon],
  gen(h) {
    // les quatre questions sont à l’écran ensemble : on écarte les tirages où l’une répond à l’autre
    const I = h.pick(ITEMS), n = ITEMS.indexOf(I), cible = h.pick(Object.keys(MES).filter((c) => n !== 0 || c === "l’air")), M = MES[cible], ok = h.pick(M.ok);
    const [src, aff, vrai, fb, er] = h.pick(VFX.filter(([, t, , , e], i) => !(n === 0 && e === X.sol) && !(n === 1 && i === 0) && !(n === 3 && e === X.o2) && !(cible === "l’air" && /fumées/.test(t)))), [fait, q, hyp, op] = h.pick(PB);
    return {
      enonce: `Quatre questions courtes, comme en première partie du bac.<br><b>Item du sujet ${I.src}</b> : « ${I.stem} »${liste(I.props.map((p, i) => `${ABCD[i]}. ${p}`))}`,
      questions: [
        { type: "qcm", q: "Pour l’item ci-dessus, quelle lettre choisis-tu ?", indice: "Élimine d’abord ce qui parle d’autre chose.", options: I.props.map((_, i) => (i === I.j ? { t: ABCD[i], ok: true } : { t: ABCD[i], fb: I.fbs[i][0], erreur: I.fbs[i][1] })) },
        { type: "qcm", q: `« ${aff} » Vrai ou faux ?`, indice: "Cherche le mot qui décide, puis compare-le à ce que tu sais de la leçon.", options: [{ t: "Vrai", ...(vrai ? { ok: true } : { fb, erreur: er }) }, { t: "Faux", ...(vrai ? { fb, erreur: er } : { ok: true }) }] },
        qcm(h, `${fait} Quelle phrase formule un problème scientifique ?`, [[q, 1], [hyp, 0, "C’est une réponse possible, donc une hypothèse. Le problème est la question d’avant.", X.pb], [op, 0, "C’est une question d’opinion. Aucune mesure n’y répond.", X.opi]], "Un problème est une question à laquelle une étude peut répondre."),
        qcm(h, `Quelles deux mesures protègent ${cible} ?`, [[ok, 1], ...M.ko.map(([t, f, e]) => [t, 0, f, e || X.mes])], "Pour chaque mesure, demande-toi ce qu’elle arrête, et où."),
      ],
      correction: [{ t: `Item : réponse ${ABCD[I.j]}, « ${I.props[I.j].replace(/\s*[;.]$/, "")} ».` }, { t: `${vrai ? "Vrai" : "Faux"}. ${fb}${src ? ` (Sujet ${src}.)` : ""}` }, { t: `Le problème : « ${q} »` }, { t: `Pour protéger ${cible} : ${ok[0].toLowerCase() + ok.slice(1)}.` }],
    };
  },
};

/* =============================== 8 : définir et nommer =============================== */
const DEFS = [
  { m: "Le compostage", src: "2024, normale", d: "Décomposition biologique des déchets organiques en aérobiose pour produire des fertilisants du sol.", proche: ["La méthanisation", "Elle se fait sans dioxygène. Relis : « aérobiose ».", X.o2] },
  { m: "Le tri", src: "2024, normale", d: "Technique qui consiste à séparer les ordures ménagères selon leur nature dans le but de les valoriser.", proche: ["Le recyclage", "Le recyclage vient après. Ici, on sépare seulement.", X.def] },
  { m: "La méthanisation", src: "2023, normale", d: "Fermenter les déchets organiques pour produire un biogaz.", proche: ["Le compostage", "Le compostage a besoin d’air, et ne donne pas de biogaz.", X.o2] },
  { m: "Le lixiviat", src: "2023, normale", d: "Liquide résiduel engendré par l’infiltration de l’eau à travers les déchets dans les décharges.", proche: ["Le biogaz", "Le biogaz est un gaz. Ici, c’est un liquide.", X.def] },
  { m: "L’enfouissement", src: "2023, normale", d: "Enterrer les déchets dans une décharge contrôlée.", proche: ["L’incinération", "Incinérer, c’est brûler dans un four.", X.def] },
];
const ECRIRE = [
  { m: "l’incinération", c: ["2025, rattrapage", "Technique de traitement des déchets qui consiste à les brûler dans des fours. Elle permet de réduire le volume des déchets et de produire de l’énergie électrique"], ok: "Brûler les déchets dans un four, pour réduire leur volume et produire de l’énergie", ko: [["Réduire le volume des déchets, puis en tirer de la chaleur et de l’énergie électrique", "Il manque le moyen : les brûler dans un four.", X.def], ["Faire fermenter les déchets dans une cuve, pour produire un gaz qui brûle", "C’est la méthanisation. Le gaz brûle après, pas les déchets.", X.def]] },
  { m: "le fertilisant organique", c: ["2019, rattrapage", "fertilisant obtenu par la décomposition de la matière organique des déchets en aérobie sous l’action des microorganismes"], ok: "Un fertilisant né de la matière organique, décomposée par des microbes avec du dioxygène", ko: [["Un fertilisant né de la matière organique, décomposée par des microbes sans dioxygène", "Le corrigé dit « en aérobie » : avec du dioxygène.", X.o2], ["Un fertilisant né d’une usine chimique, riche en nitrates et vendu en sacs pour les plantes", "C’est un engrais chimique. Ici, tout part de la matière organique.", X.def]] },
  { m: "le tri des ordures ménagères", c: ["2020, normale", "opération visant à séparer les ordures ménagères en différentes catégories en vue d’en faciliter leur élimination par des processus spécifiques à chaque catégorie."], ok: "Séparer les ordures en catégories, pour traiter chacune avec la technique qui lui va", ko: [["Séparer les ordures en catégories, à la maison d’abord, puis dans un grand centre de tri", "Il manque le but : pourquoi sépare-t-on ?", X.def], ["Transformer les ordures en matière première, pour refaire des objets tout neufs", "C’est le recyclage. Il vient après le tri.", X.def]] },
  { m: "le lixiviat", c: ["2025, rattrapage", "Liquide résiduel, issu de l’infiltration de l’eau à travers les déchets, enrichi de polluants organiques , de métaux lourds et de microbes."], ok: "Un liquide issu de l’eau qui a traversé les déchets, chargé de polluants et de microbes", ko: [["Un liquide sombre et nauséabond, dangereux pour les eaux, le sol et les habitants voisins", "Tu dis ses effets. Il manque d’où il vient.", X.def], ["Un gaz issu des microbes qui travaillent sous les déchets, chargé en méthane", "C’est le biogaz. Le lixiviat est un liquide.", X.def]] },
];
const ex8 = {
  id: "definir-nommer", titre: "Du mot à la définition", niveau: 1, capacites: cap(3), erreurs: [X.o2, X.def],
  gen(h) {
    const E = h.pick(ECRIRE), A = h.pick(DEFS.filter((d) => d.m.toLowerCase() !== E.m && !(d.m === "Le tri" && E.m.startsWith("le tri")) && !(d.m === "Le compostage" && E.m === "le fertilisant organique") && !(d.m === "La méthanisation" && E.m === "l’incinération")));
    const tiers = h.pick(["Le recyclage", "L’incinération", "Le compostage", "L’enfouissement"].filter((x) => x !== A.m && x !== A.proche[0]));
    const fbT = { "Le recyclage": "Recycler, c’est refaire un objet avec la matière d’un autre.", "L’incinération": "Incinérer, c’est brûler dans un four.", "Le compostage": "Le compostage laisse des microbes travailler à l’air, pour faire un terreau.", "L’enfouissement": "Enfouir, c’est déposer le déchet dans le sol, à part." }[tiers];
    return {
      enonce: `Une définition à reconnaître, puis une à écrire.<br>Sujet ${A.src} :${cite(`« ${A.d} »`)}`,
      questions: [
        qcm(h, "Quel mot correspond à cette définition ?", [[A.m, 1], [A.proche[0], 0, A.proche[1], A.proche[2]], [tiers, 0, fbT, X.def]], "Souligne le mot qui décide : la matière, l’air, ou ce qu’on obtient."),
        qcm(h, `Écris d’abord sur ta feuille une définition pour « ${E.m} ». Laquelle a tout ce qu’il faut ?`, [[E.ok, 1], ...E.ko.map(([t, f, e]) => [t, 0, f, e])], "Vérifie : ce que c’est, d’où ça vient ou comment on fait, et à quoi ça mène."),
      ],
      correction: [{ t: `Le mot défini : ${A.m[0].toLowerCase() + A.m.slice(1)}.` }, { t: `Pour « ${E.m} », le corrigé (${E.c[0]}) écrit : « ${E.c[1]} »` }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8];
