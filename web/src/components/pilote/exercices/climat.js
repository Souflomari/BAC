// @ts-nocheck
/**
 * Les exercices de la leçon « Une Terre à −18 °C » (l'air, le climat et l'énergie nucléaire, Sciences Physiques).
 * Format : voir modele.js. Capacités : svt-pc 3.2 et 3.3 (docs/referentiel/).
 *
 * Tout verdict chiffré est CALCULÉ à partir des nombres tirés. Les valeurs tirées sont inventées, dans les ordres de grandeur des sujets, et
 * l'énoncé le dit. Les items de l'exercice 7 sont recopiés mot pour mot (docs/sujets/svt/matieres-organiques-pc.md et les sujets).
 * Sur le nucléaire, l'exercice 6 tire au sort l'avis à défendre : les deux avis se justifient.
 */
import { fr, reste } from "../climat-outils.js";
import { PAL_EXO as C } from "../cycles-outils.js";

const X = {
  uv: "ultraviolets pris pour des infrarouges", abondant: "le gaz le plus abondant cru le plus actif", ordre: "chaîne en désordre ou coupée", inverse: "effet retourné",
  gaz: "un gaz pris pour un autre", figure: "une seule figure lue", calcul: "la mauvaise opération", cible: "mesure qui vise une autre cause", roles: "observation, hypothèse et problème échangés", renouv: "énergie naturelle crue renouvelable",
  rien: "plus rien après deux demi-vies", rang: "une demi-vie de trop ou de moins", irradie: "un objet irradié cru radioactif", avis: "avis sans donnée", sansavis: "données sans avis", lecture: "une valeur lue au mauvais endroit", chlore: "le chlore cru consommé", def: "définition voisine", noyau: "la chaleur ou la dilution crue détruire la radioactivité",
};
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, ...(erreur ? { erreur } : {}) }))) });
const TD = "padding:6px 8px 6px 0;border-bottom:1px solid var(--color-border-soft);text-align:left;vertical-align:top";
const tab = (tete, L) => `<table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:.9375rem;line-height:1.35"><thead><tr>${tete.map((t) => `<th style="${TD};font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((r) => `<tr>${r.map((c) => `<td style="${TD}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const liste = (L) => `<ul style="list-style:none;padding-left:0">${L.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const Maj = (s) => s[0].toUpperCase() + s.slice(1);
const INVENTE = "Les valeurs sont inventées pour l’exercice.";

/* ===== 1 : les gaz et la température ===== */
const ex1 = {
  id: "effet-serre", titre: "Trois tubes et une planète", niveau: 1, capacites: ["svt-pc 3.2.2", "svt-pc 3.2.3"], erreurs: [X.abondant, X.uv, X.inverse, X.ordre],
  gen(h) {
    const N = h.melange(["A", "B", "C"]), passe = [h.int(96, 99), h.int(90, 94), h.int(48, 74)], ab = [h.int(70, 79), h.int(15, 22), h.int(2, 9) / 100], plus = h.int(0, 1) === 1;
    const L = N.map((n, i) => [n, passe[i], ab[i]]).sort((a, b) => (a[0] < b[0] ? -1 : 1)), g = N[2];
    const M = ["le sol absorbe la lumière du Soleil", "le sol se réchauffe et émet des infrarouges", `le gaz ${g} absorbe une partie de ces infrarouges`, "il en renvoie une partie vers le sol"];
    let ordre = h.melange([0, 1, 2, 3]); while (ordre.every((x, i) => x === i)) ordre = h.melange(ordre);
    const LT = "ABCD".replace(/[ABCD]/g, (c) => ({ A: "P", B: "Q", C: "R", D: "S" })[c]), rep = [0, 1, 2, 3].map((i) => LT[ordre.indexOf(i)]).join(" "), inv = rep.split(" ").reverse().join(" ");
    return {
      enonce: `Sur une planète imaginaire, l’air contient surtout trois gaz. On remplit un tube de chacun, devant une plaque chaude. On mesure la chaleur qui traverse.${tab(["Gaz", "Chaleur qui traverse", "Part dans l’air"], L.map(([n, p, a]) => [n, `${p} %`, `${fr(a)} %`]))}Voici quatre maillons, en désordre.${liste(ordre.map((i, k) => `<b>${LT[k]}</b> : ${M[i]}`))}`,
      questions: [
        qcm(h, "Quel gaz agit le plus sur la température de cette planète ?", [
          [`Le gaz ${g}, car il arrête ${100 - passe[2]} % de la chaleur`, true, "Oui : c’est celui qui retient le plus, même s’il est rare."],
          [`Le gaz ${N[0]}, car il occupe ${fr(ab[0])} % de l’air`, false, `Il est abondant, mais ${passe[0]} % de la chaleur le traverse. Regarde ce qui est arrêté.`, X.abondant],
          [`Le gaz ${N[1]}, car il occupe ${fr(ab[1])} % de l’air`, false, `Regarde l’autre colonne : ${passe[1]} % de la chaleur le traverse.`, X.abondant]], "Un gaz agit s’il arrête la chaleur."),
        qcm(h, `La planète ${plus ? "gagne" : "perd"} une grande partie de son gaz ${g}. Que devient la température au sol ?`, [
          [`Elle ${plus ? "monte" : "baisse"} : ${plus ? "plus" : "moins"} d’infrarouges reviennent vers le sol`, true, "Oui : le sol reçoit ce que l’air lui renvoie."],
          [`Elle ${plus ? "baisse" : "monte"} : ${plus ? "moins" : "plus"} de lumière du Soleil arrive au sol`, false, "Ce gaz laisse passer la lumière. Il agit sur ce que le sol émet.", X.inverse],
          [`Elle ${plus ? "monte" : "baisse"} : ${plus ? "plus" : "moins"} d’ultraviolets arrivent jusqu’au sol`, false, "Le sens est bon, mais pas la raison. La plaque chaude n’émet pas d’ultraviolets.", X.uv]], "Que fait ce gaz de la chaleur émise par le sol ?"),
        { type: "texte", q: "Range les quatre maillons, du Soleil à la température.", reponse: rep, aide: "les quatre lettres, séparées par des espaces", indice: "Le Soleil chauffe d’abord le sol, pas l’air.", pieges: [{ v: inv, fb: "Tu es parti de la fin. Pars de la lumière du Soleil.", erreur: X.ordre }] },
      ],
      correction: [{ t: `Le gaz ${g} arrête ${100 - passe[2]} % de la chaleur : c’est le gaz à effet de serre le plus actif, même à ${fr(ab[2])} % de l’air.` }, { t: `${plus ? "Plus" : "Moins"} de gaz ${g}, donc ${plus ? "plus" : "moins"} d’infrarouges renvoyés vers le sol : la température ${plus ? "monte" : "baisse"}.` }, { t: `${rep.split(" ").join(" → ")}, c’est-à-dire ${M.join(" → ")}.` }],
    };
  },
};

/* ===== 2 : relier trois figures ===== */
const ACT = [
  { n: "l’élevage", g: "méthane", o: "CO₂", u: "vaches", e: [0.1, 0.12], N: [20000, 60000, 5000], par: "une vache", autres: ["les rizières", "l’industrie"], m: "Changer l’alimentation des vaches, pour qu’elles rejettent moins de gaz", plus: "le nombre de vaches augmente" },
  { n: "la culture du riz", g: "méthane", o: "CO₂", u: "hectares", e: [0.2, 0.3, 0.4], N: [10000, 60000, 5000], par: "un hectare", autres: ["l’élevage", "l’industrie"], m: "Vider les rizières, puis les irriguer, pour que l’air entre dans le sol", plus: "la surface des rizières augmente" },
  { n: "les décharges", g: "méthane", o: "CO₂", u: "tonnes de déchets", e: [0.05, 0.06], N: [100000, 400000, 50000], par: "une tonne de déchets", autres: ["l’élevage", "les rizières"], m: "Capter le biogaz des décharges, puis le brûler pour produire de l’énergie", plus: "la masse des déchets enfouis augmente" },
  { n: "le transport routier", g: "CO₂", o: "méthane", u: "voitures", e: [1.5, 2, 2.5], N: [20000, 90000, 10000], par: "une voiture", autres: ["les centrales électriques", "l’industrie"], m: "Remplacer une partie des voitures par des trams et des bus électriques", plus: "le nombre de voitures augmente" },
];
const HORS = [["Mettre des filtres à soufre sur les cheminées, pour protéger les forêts", "Le soufre donne des pluies acides. Il n’est dans aucune des figures."], ["Interdire les derniers appareils à CFC, pour protéger la couche d’ozone", "Cette mesure vise surtout l’ozone d’en haut. Ce gaz n’est pas celui de l’activité."]];
const ex2 = {
  id: "relier-figures", titre: "Trois figures, une relation", niveau: 2, capacites: ["svt-pc 3.2.2", "svt-pc 3.2.3", "svt-pc 3.2.6"], erreurs: [X.gaz, X.figure, X.calcul, X.cible],
  gen(h) {
    const A = h.pick(ACT), e = h.pick(A.e), N = A.N[2] * h.int(A.N[0] / A.N[2], A.N[1] / A.N[2]), rep = Math.round(N * e), s = h.int(26, 44), s2 = h.int(18, 25), y0 = h.pick([1950, 1960, 1970]), v0 = h.int(20, 40) * 10, v1 = Math.round((v0 * h.int(14, 20)) / 100) * 10, pc = h.int(48, 56), pm = h.int(15, 21), p = A.g === "CO₂" ? pc : pm, po = A.g === "CO₂" ? pm : pc;
    const du = (g) => (g === "CO₂" ? "CO₂" : "méthane");
    return {
      enonce: `On étudie ${A.n}. ${INVENTE}<br><b>Figure a.</b> D’où vient le ${du(A.g)} de l’air ?${tab(["Source", "Part"], [[Maj(A.n), `${s} %`], [Maj(A.autres[0]), `${s2} %`], ["Autres sources", `${100 - s - s2} %`]])}<b>Figure b.</b> Le ${du(A.g)} de l’air, en UA.${tab([String(y0), "2020"], [[v0, v1]])}<b>Figure c.</b> La part de chaque gaz au réchauffement.${tab(["CO₂", "Méthane", "Autres gaz"], [[`${pc} %`, `${pm} %`, `${100 - pc - pm} %`]])}<b>Donnée.</b> En 2020, une région compte ${fr(N)} ${A.u}. Chaque année, ${A.par} libère en moyenne ${fr(e)} tonne${e >= 2 ? "s" : ""} de ${du(A.g)}.`,
      questions: [
        { type: "nombre", q: "Quelle masse de ce gaz la région libère-t-elle en un an ?", reponse: rep, tol: { rel: 0.02 }, unite: "tonnes", indice: "Combien pour un ? Et pour tous ?", pieges: [{ v: Math.round(N / e), fb: "Tu as divisé. Chacun ajoute sa part : on multiplie.", erreur: X.calcul }, { v: rep * 10, fb: "Recompte les zéros.", erreur: X.calcul }, { v: rep / 10, fb: "Recompte les zéros.", erreur: X.calcul }].filter((q) => Math.abs(q.v - rep) > 0.05 * rep) },
        qcm(h, `Quelle phrase relie ${A.n} au réchauffement, avec les figures a et c ?`, [
          [`${s} % de ce gaz vient de là, et il compte pour ${p} % du réchauffement`, true, "Oui : le gaz est le maillon commun aux deux figures."],
          [`${s} % de ce gaz vient de là, et il compte pour ${po} % du réchauffement`, false, `${po} %, c’est la part du ${du(A.o)}. Quel gaz la figure a étudie-t-elle ?`, X.gaz],
          [`${s} % du réchauffement vient de là, et ${p} % des autres sources`, false, "La figure a parle des sources d’un gaz, pas du réchauffement. Relis son titre.", X.figure]], "Quel gaz trouve-t-on dans les deux figures ?"),
        qcm(h, "Quelle mesure agit sur la cause étudiée ici ?", [[A.m, true, "Oui : elle réduit le gaz que cette activité libère."], ...HORS.map(([t, f]) => [t, false, f, X.cible])], "Quel gaz faut-il réduire, et d’où vient-il ?"),
      ],
      correction: [{ t: `${fr(N)} × ${fr(e)} = ${fr(rep)} tonnes par an.` }, { t: `${Maj(A.n)} donne ${s} % du ${du(A.g)} de l’air (a). Ce gaz passe de ${v0} à ${v1} UA (b). Il compte pour ${p} % du réchauffement (c).` }, { t: `La relation : ${A.plus} → plus de ${du(A.g)} dans l’air → le réchauffement s’accentue.` }, { t: `Une mesure : ${A.m[0].toLowerCase()}${A.m.slice(1)}.` }],
    };
  },
};

/* ===== 3 : problème, hypothèse, vérification ===== */
const CAS = [
  { s: "Un océan absorbe une partie du CO₂ émis par les pays voisins.", a: "CO₂ émis", b: "CO₂ absorbé", u: "Gt/an", e: "l’écart entre le CO₂ émis et le CO₂ absorbé", h: "L’eau de l’océan se réchaufferait et dissoudrait moins bien le CO₂", m: "La température de l’eau, aux deux dates", d: "la température de l’eau", v: (h) => { const t = h.int(150, 190) / 10; return [t, t + h.int(8, 14) / 10, "°C", 1]; } },
  { s: "Une forêt absorbe une partie du CO₂ émis par une région.", a: "CO₂ émis", b: "CO₂ absorbé", u: "Mt/an", e: "l’écart entre le CO₂ émis et le CO₂ absorbé", h: "La surface de la forêt diminuerait et ses arbres absorberaient moins", m: "La surface de la forêt, aux deux dates", d: "la surface de la forêt", v: (h) => { const t = h.int(60, 90) * 10; return [t, t - h.int(15, 30) * 10, "km²", 0]; } },
  { s: "Dans un sol gelé, des microbes produisent du méthane, d’autres en consomment.", a: "CH₄ produit", b: "CH₄ consommé", u: "kt/an", e: "l’écart entre le méthane produit et le méthane consommé", h: "Le sol dégèlerait et les microbes producteurs seraient plus actifs", m: "L’épaisseur de sol dégelé, aux deux dates", d: "l’épaisseur de sol dégelé", v: (h) => { const t = h.int(40, 70); return [t, t + h.int(20, 45), "cm", 0]; } },
];
const ex3 = {
  id: "probleme-hypothese", titre: "De l’observation à la vérification", niveau: 2, capacites: ["svt-pc 3.2.1", "svt-pc 3.2.3"], erreurs: [X.roles, X.calcul, X.lecture],
  gen(h) {
    const K = h.pick(CAS), y1 = h.pick([1990, 1995, 2000]), y2 = y1 + 20, a1 = h.int(20, 28), b1 = a1 - h.int(5, 9), a2 = a1 + h.int(14, 20), b2 = b1 + h.int(2, 5), e1 = a1 - b1, e2 = a2 - b2;
    const de = `de l’${K.e.slice(2)}`;
    return {
      enonce: `${K.s} ${INVENTE}${tab([`En ${K.u}`, String(y1), String(y2)], [[K.a, a1, a2], [K.b, b1, b2]])}`,
      questions: [
        { type: "nombre", q: `Quel est l’écart entre les deux lignes en ${y2} ?`, reponse: e2, tol: { abs: 0.4 }, unite: K.u, indice: "Un écart est une différence.", pieges: [{ v: e1, fb: `C’est l’écart de ${y1}. Change de colonne.`, erreur: X.lecture }, { v: a2 + b2, fb: "Tu as ajouté. Un écart se calcule par une soustraction.", erreur: X.calcul }, { v: a2 - a1, fb: "Tu as comparé deux dates. Compare les deux lignes, à la même date.", erreur: X.lecture }].filter((p) => Math.abs(p.v - e2) > 0.6) },
        qcm(h, "Laquelle de ces questions est un problème scientifique ?", [
          [`Comment expliquer que ${K.e} augmente entre ${y1} et ${y2} ?`, true, "Oui : elle demande une explication, qu’on pourra chercher."],
          [`De combien ${K.e} augmente-t-il entre ${y1} et ${y2} ?`, false, "Un calcul y répond tout de suite. Un problème demande une explication.", X.roles],
          [`Faut-il que l’État réduise ${K.e} avant ${y2 + 20} ?`, false, "C’est une question d’opinion : aucune mesure n’y répond.", X.roles]], "Laquelle demande une explication ?"),
        qcm(h, "Laquelle de ces phrases est une hypothèse ?", [
          [K.h, true, "Oui : une cause possible, qu’on peut vérifier."],
          [`${Maj(K.e)} serait plus grand à la fin qu’au début`, false, "Le tableau le montre déjà : c’est l’observation. Quelle en serait la cause ?", X.roles],
          ["Les pays devraient se réunir et décider vite d’une loi commune", false, "C’est une opinion. Elle ne dit pas pourquoi l’écart change.", X.roles]], "Laquelle propose une cause ?"),
        qcm(h, "Que faut-il mesurer pour vérifier cette hypothèse ?", [
          [K.m, true, "Oui : c’est la cause supposée. On regarde si elle a changé."],
          ["Le nombre d’habitants, aux deux dates", false, "L’hypothèse n’en parle pas. Mesure la cause qu’elle propose.", X.roles],
          ["Le même tableau, dix ans plus tard", false, "Tu aurais l’écart, une fois de plus. Il faut mesurer sa cause supposée.", X.roles]], "Relis la cause que l’hypothèse propose."),
      ],
      correction: (() => { const [t1, t2, un, dec] = K.v(h), n = (x) => fr(x, dec); return [{ t: `En ${y1} : ${a1} − ${b1} = ${e1} ${K.u}. En ${y2} : ${a2} − ${b2} = ${e2} ${K.u}.` }, { t: `Le problème : comment expliquer que ${K.e} augmente entre ${y1} et ${y2} ?` }, { t: `Une hypothèse : ${K.h[0].toLowerCase()}${K.h.slice(1)}.` }, { t: `Pour vérifier, on mesure ${K.d}. Si l’on trouve ${n(t1)} ${un} en ${y1}, puis ${n(t2)} ${un} en ${y2}, la mesure soutient l’hypothèse.` }]; })(),
    };
  },
};

/* ===== 4 : quel gaz, quelle mesure ===== */
const PHEN = [
  { k: "pluie", s: ["En aval du vent d’une centrale à charbon, les arbres d’une forêt perdent leurs aiguilles et l’eau des lacs devient acide.", "Près d’une raffinerie, la pluie attaque la pierre calcaire des statues et des façades."], g: "Des oxydes de soufre et d’azote", m: "Filtrer le soufre des fumées, à la sortie de l’usine", c: "une pluie acide, due aux oxydes de soufre et d’azote" },
  { k: "haut", s: ["Au-dessus de l’Antarctique, à 20 km d’altitude, une couche qui filtre les ultraviolets s’amincit.", "En altitude, un filtre naturel s’affaiblit. Au sol, on craint davantage de cancers de la peau."], g: "Des composés chlorés, comme les CFC", m: "Remplacer le gaz des vieux réfrigérateurs", c: "le trou d’ozone, dû au chlore des CFC" },
  { k: "serre", s: ["En deux siècles, la température moyenne de la Terre a augmenté d’environ un degré. Des glaciers reculent.", "L’océan se réchauffe un peu plus chaque décennie, et son niveau monte."], g: "Du CO₂ et du méthane en excès", m: "Brûler moins de charbon et de pétrole, et planter des arbres", c: "l’effet de serre renforcé, dû surtout au CO₂ et au méthane" },
];
const REN = [["Le vent", "le vent"], ["La lumière du Soleil", "la lumière du Soleil"], ["La chaleur interne de la Terre", "la chaleur interne de la Terre"], ["La force de l’eau d’un barrage", "la force de l’eau"]];
const NREN = [["Le gaz naturel des gisements", "Naturel, oui. Mais il se forme en millions d’années, et on l’épuise."], ["Le pétrole", "Il s’est formé en millions d’années : c’est une énergie fossile."], ["Le charbon", "Il s’est formé en millions d’années : c’est une énergie fossile."], ["L’uranium des mines", "C’est un minerai, en quantité limitée. Il n’est pas fossile, mais il ne se renouvelle pas."]];
const ex4 = {
  id: "quel-gaz", titre: "À chaque problème, son gaz", niveau: 1, capacites: ["svt-pc 3.2.4", "svt-pc 3.2.6"], erreurs: [X.gaz, X.cible, X.renouv],
  gen(h) {
    const [A, B, D] = h.melange(PHEN), r = h.pick(REN), n = h.melange(NREN).slice(0, 2);
    return {
      enonce: `<b>Situation 1.</b> ${h.pick(A.s)}<br><b>Situation 2.</b> ${h.pick(B.s)}`,
      questions: [
        qcm(h, "Situation 1 : quels gaz sont en cause ?", [[A.g, true, `Oui : c’est ${A.c}.`], ...[B, D].map((p) => [p.g, false, `Ces gaz existent, mais ils causent autre chose : ${p.k === "serre" ? "un réchauffement" : p.k === "haut" ? "un ozone aminci en altitude" : "une pluie acide"}.`, X.gaz])], "Quel est l’effet décrit : l’acidité, les ultraviolets ou la chaleur ?"),
        qcm(h, "Situation 2 : quelle mesure agit sur la cause ?", [[B.m, true, "Oui : elle vise le bon gaz."], ...[A, D].map((p) => [p.m, false, `Cette mesure est utile contre ${p.k === "serre" ? "le réchauffement" : p.k === "haut" ? "le trou d’ozone" : "les pluies acides"}. Ici, le gaz en cause est un autre.`, X.cible])], "Nomme d’abord le gaz en cause."),
        qcm(h, "Laquelle de ces énergies est renouvelable ?", [[r[0], true, "Oui : la source se reconstitue à notre échelle de temps."], ...n.map(([t, f]) => [t, false, f, X.renouv])], "La source se reconstitue-t-elle en quelques années ?"),
      ],
      correction: [{ t: `Situation 1 : ${A.c}.` }, { t: `Situation 2 : ${B.c}. La mesure : ${B.m[0].toLowerCase()}${B.m.slice(1)}.` }, { t: `Énergie renouvelable : ${r[1]}.` }],
    };
  },
};

/* ===== 5 : ce qui reste, ce qui voyage ===== */
const ISO = [["le césium 137", 30, "ans"], ["l’iode 131", 8, "jours"], ["le strontium 90", 29, "ans"], ["le tritium", 12, "ans"], ["le polonium 210", 138, "jours"]];
const EXPO = [
  ["Un patient passe une radiographie, puis rentre chez lui.", 0], ["Des épices sont exposées à une source, puis vendues.", 0], ["Une technicienne passe une minute près d’une source fermée, puis s’éloigne.", 0],
  ["Un enfant boit un lait qui contient de l’iode 131.", 1], ["Des poussières de césium se déposent sur la peau d’un agriculteur.", 1], ["Un pompier respire de la fumée chargée de particules radioactives.", 1],
];
const FUITE = [
  { s: "Une fuite dépose de l’iode 131 sur des prairies.", ok: "Retirer le lait de ces fermes de la vente, et nourrir les vaches avec du foin d’ailleurs", ko: [["Faire bouillir longtemps le lait de ces fermes avant de le vendre à la ville", "La chaleur tue des microbes. Elle ne change pas un noyau.", X.noyau], ["Installer un filtre à CO₂ sur les cheminées de la centrale la plus proche", "Le CO₂ n’est pas en cause : c’est de l’iode radioactif.", X.cible]] },
  { s: "Un pays doit garder des déchets actifs pendant des milliers d’années.", ok: "Les enfermer dans des colis étanches, au fond d’une couche d’argile sans nappe", ko: [["Les verser petit à petit dans l’océan, où ils seront très vite dilués", "La dilution répand la matière radioactive. Elle ne la détruit pas.", X.noyau], ["Les brûler dans un four très chaud, comme des ordures, puis jeter la cendre", "Le feu ne change pas les noyaux : fumée et cendre seraient radioactives.", X.noyau]] },
];
const ex5 = {
  id: "atome", titre: "Ce qui reste, ce qui voyage", niveau: 2, capacites: ["svt-pc 3.3.2", "svt-pc 3.3.3", "svt-pc 3.3.4", "svt-pc 3.3.7"], erreurs: [X.rien, X.rang, X.calcul, X.irradie, X.noyau, X.cible],
  gen(h) {
    const [nom, T, un] = h.pick(ISO), n = h.int(2, 5), d = h.int(3, 9) * 10, N0 = d * 2 ** n, rep = Math.round(N0 * reste(n * T, T)), E = h.pick(EXPO), F = h.pick(FUITE);
    const P = [{ v: 0, fb: "Deux demi-vies ne retirent pas deux moitiés du départ. La seconde se prend sur ce qui reste.", erreur: X.rien }, { v: d * 2, fb: "Il manque une demi-vie. Compte combien il y en a dans la durée.", erreur: X.rang }, { v: d / 2, fb: "Tu as divisé une fois de trop. Compte les demi-vies dans la durée.", erreur: X.rang }, { v: N0 / n, fb: `Tu as divisé par ${n}. À chaque demi-vie, on divise par 2.`, erreur: X.calcul }];
    return {
      enonce: `<b>Situation 1.</b> Un échantillon contient ${fr(N0)} milliers de noyaux radioactifs : ${nom}, de demi-vie ${T} ${un}.<br><b>Situation 2.</b> ${E[0]}<br><b>Situation 3.</b> ${F.s}`,
      questions: [
        { type: "nombre", q: `Situation 1 : combien de milliers de noyaux radioactifs reste-t-il après ${fr(n * T)} ${un} ?`, reponse: rep, tol: { rel: 0.02 }, unite: "milliers", indice: `Combien de fois ${T} ${un} dans cette durée ?`, pieges: P.filter((p, i) => Math.abs(p.v - rep) > 0.05 * rep && P.findIndex((q) => q.v === p.v) === i) },
        qcm(h, "Situation 2 : que s’est-il passé ?", [
          [E[1] ? "Une contamination : la matière est restée sur le corps ou dedans" : "Une irradiation : le rayonnement a cessé avec l’exposition", true, E[1] ? "Oui : la matière radioactive continue d’émettre, là où elle est." : "Oui : la source est restée sur place."],
          [E[1] ? "Une irradiation : le rayonnement a cessé avec l’exposition" : "Une contamination : la matière est restée sur le corps ou dedans", false, E[1] ? "Ici, de la matière radioactive a été avalée, respirée ou déposée. Elle ne s’en va pas toute seule." : "Aucune matière radioactive n’a été déposée ni avalée.", X.irradie],
          ["Une réaction : la cible est devenue une source à son tour", false, "Recevoir ce rayonnement ne rend pas radioactif. Cherche où se trouve la matière radioactive.", X.irradie]], "Où est la matière radioactive à la fin ?"),
        qcm(h, "Situation 3 : quelle mesure protège la population ?", [[F.ok, true, "Oui : elle coupe le chemin entre la matière radioactive et les habitants."], ...F.ko.map(([t, f, e]) => [t, false, f, e])], "Quel chemin mène jusqu’aux habitants ?"),
      ],
      correction: [{ t: `${fr(n * T)} ${un} : ${n} demi-vies. ${Array.from({ length: n + 1 }, (_, i) => fr(N0 / 2 ** i)).join(" → ")} milliers de noyaux.` }, { t: `Situation 2 : ${E[1] ? "de la matière radioactive est sur le corps ou dedans, c’est une contamination" : "un rayonnement reçu, aucune matière radioactive emportée, c’est une irradiation"}.` }, { t: `Situation 3 : ${F.ok[0].toLowerCase()}${F.ok.slice(1)}.` }],
    };
  },
};

/* ===== 6 : une opinion et ses données ===== */
const AVIS = [
  (h) => { const n = h.int(20, 45), c = h.int(90, 108) * 10, d = h.int(15, 30), T = h.pick(["10 000", "24 000", "100 000"]); return {
    s: "Un pays veut remplacer une centrale à charbon par une centrale nucléaire.", D1: tab(["CO₂ émis (g/kWh)", ""], [["Charbon", c], ["Nucléaire", n]]), D2: tab(["Déchets de la centrale nucléaire", ""], [["Masse par an", `${d} t`], ["Restent actifs", `plus de ${T} ans`]]),
    pour: `elle émet ${n} g de CO₂ par kWh au lieu de ${c}, mais il faudra garder ses déchets`, contre: `ses déchets restent actifs plus de ${T} ans, même si elle n’émet que ${n} g de CO₂ par kWh`,
    vP: "c’est une énergie d’avenir, que les pays modernes ont tous intérêt à développer", vC: "c’est une énergie qui fait peur, et la population a raison de s’en méfier", neutre: `le charbon émet ${c} g de CO₂ par kWh, et le nucléaire ${n} g, avec ${d} t de déchets`, aP: `Le CO₂ : ${n} g par kWh, contre ${c} pour le charbon`, aC: `Les déchets : actifs plus de ${T} ans` }; },
  (h) => { const a = h.int(35, 60) * 10, b = h.int(8, 15) * 10, p = h.int(2, 4), y = h.pick([1994, 1996, 1998]), v = h.int(12, 28); return {
    s: "Des pays ont interdit un gaz chloré qui détruit la couche d’ozone.", D1: tab(["Émissions (t/an)", ""], [[y, a], [y + 12, b]]), D2: tab(["Le gaz de remplacement", ""], [["Destruction de l’ozone", "nulle"], ["Durée de vie dans l’air", `${v} ans`], ["Prix", `${p} fois plus cher`]]),
    pour: `les émissions sont passées de ${a} à ${b} t par an, et le remplaçant ne détruit pas l’ozone`, contre: `il reste ${b} t émises par an, et le remplaçant coûte ${p} fois plus cher`,
    vP: "la planète est notre bien commun, et chacun doit faire un effort pour elle", vC: "les gouvernements promettent beaucoup, et rien ne change jamais vraiment", neutre: `on émettait ${a} t par an, puis ${b} t, et le remplaçant dure ${v} ans dans l’air`, aP: `Les émissions : ${a} t, puis ${b} t par an`, aC: `Le prix du remplaçant : ${p} fois plus cher` }; },
  (h) => { const a = h.int(80, 92), k = h.int(20, 35), t = h.int(3, 6), r = h.int(40, 80); return {
    s: "Une cimenterie veut capter son CO₂ et le stocker sous terre.", D1: tab(["CO₂ émis par l’usine (kt/an)", ""], [["Sans captage", r * 10], ["Avec captage", Math.round((r * 10 * (100 - a)) / 100)]]), D2: tab(["Le captage", ""], [["Énergie en plus", `${k} %`], ["Coût", `${t} millions de dirhams par an`]]),
    pour: `les émissions passent de ${r * 10} à ${Math.round((r * 10 * (100 - a)) / 100)} kt par an, même si le coût est de ${t} millions`, contre: `il faut ${k} % d’énergie en plus et ${t} millions de dirhams chaque année`,
    vP: "la technique est moderne, et il faut faire confiance aux ingénieurs de l’usine", vC: "cette idée paraît dangereuse, et personne n’en veut près de chez soi", neutre: `l’usine émet ${r * 10} kt de CO₂ par an sans captage, et le captage coûte ${t} millions`, aP: `Les émissions : ${r * 10} kt, puis ${Math.round((r * 10 * (100 - a)) / 100)} kt par an`, aC: `L’énergie : ${k} % en plus` }; },
];
const ex6 = {
  id: "opinion", titre: "Donner son avis, avec des données", niveau: 3, capacites: ["svt-pc 3.2.5", "svt-pc 3.3.5", "svt-pc 3.3.6"], erreurs: [X.avis, X.sansavis, X.figure],
  gen(h) {
    const A = h.pick(AVIS)(h), p = h.int(0, 1) === 1, [bon, vide] = p ? [A.pour, A.vP] : [A.contre, A.vC], me = p ? "favorable" : "défavorable", autre = p ? "défavorable" : "favorable";
    return {
      enonce: `${A.s} ${INVENTE}<br><b>Document 1.</b>${A.D1}<b>Document 2.</b>${A.D2}On demande : « Donne ton opinion sur cette décision, et justifie-la. » Les deux avis sont acceptés.`,
      questions: [
        qcm(h, "Trois élèves répondent. Quelle copie reçoit tous les points ?", [
          [`Je suis ${me} à cette décision : ${bon}.`, true, "Oui : un avis, et des données des documents."],
          [`Je suis ${me} à cette décision : ${vide}.`, false, "Il y a un avis. Mais aucun document n’est cité.", X.avis],
          [`J’ai lu les deux documents : ${A.neutre}.`, false, "Les données y sont. Mais quel est l’avis de cet élève ?", X.sansavis]], "Il faut deux choses : lesquelles ?"),
        qcm(h, `Un autre élève est ${autre} à cette décision. Quelle donnée peut-il citer pour appuyer son avis ?`, [
          [p ? A.aC : A.aP, true, "Oui : les deux avis se défendent, chacun avec ses données."],
          [p ? A.aP : A.aC, false, `Cette donnée appuie l’avis contraire au sien : elle est ${p ? "en faveur de la décision" : "contre la décision"}.`, X.figure],
          ["Aucune : un seul des deux avis se défend", false, "Relis l’énoncé : les deux avis sont acceptés, s’ils sont justifiés.", X.avis]], "Quelle donnée va dans son sens ?"),
      ],
      correction: [{ t: `Une réponse complète : « Je suis ${me} à cette décision : ${bon}. »` }, { t: `L’avis contraire se défend aussi : ${p ? A.contre : A.pour}.` }, { t: "Ce qui compte : un avis clair, des données des documents, un mot de liaison." }],
    };
  },
};

/* ===== 7 : la première partie, items officiels ===== */
const EVT = "L’effet de serre s’explique par les évènements suivants : 1. absorption d’une partie des rayonnement solaire par la surface terrestre; 2. réflexion d’une partie de rayonnement solaire à la surface de la terre ; 3. réception de la surface terrestre de rayonnement solaire ; 4. blocage et absorption de rayonnement solaire par les gaz à effet de serre ; 5. augmentation de la température de la surface de la terre. ";
const ITEMS = [
  { g: "se", s: "2020, normale", pre: EVT, q: "La chronologie de ces évènements est :", o: [["3 → 1 → 2 → 4 → 5", 1], ["3 → 1 → 4 → 2 → 5", 0, "Les gaz agissent sur ce qui repart du sol : la réflexion vient avant.", X.ordre], ["3 → 2 → 4 → 1 → 5", 0, "Le sol absorbe avant que les gaz retiennent.", X.ordre], ["3 → 4 → 2 → 1 → 5", 0, "Les gaz n’agissent pas avant le sol.", X.ordre]], c: "3 → 1 → 2 → 4 → 5. Le sujet écrit « rayonnement solaire » pour les gaz ; ce sont des infrarouges émis par le sol" },
  { g: "se", s: "2016, rattrapage", q: "L’augmentation de la concentration atmosphérique des gaz à effet de serre résulte de l’utilisation de l’énergie :", o: [["fossile", 1], ["éolienne", 0, "Le vent fait tourner l’éolienne : rien ne brûle."], ["géothermique", 0, "On utilise la chaleur de la Terre, sans rien brûler."], ["hydraulique", 0, "L’eau d’un barrage fait tourner la turbine : rien ne brûle."]], e: X.gaz, c: "l’énergie fossile : brûler du charbon, du gaz ou du pétrole libère du CO₂" },
  { g: "se", s: "2019, rattrapage", q: "L’effet de serre est le résultat de la pollution de l’air par :", o: [["le méthane (CH₄)", 1], ["les rayonnements radioactifs", 0, "Un rayonnement n’est pas un gaz. Cherche un gaz qui absorbe les infrarouges."], ["l’azote N₂", 0, "Le diazote laisse passer presque toute cette chaleur."], ["l’hydrogène H₂", 0, "Ce gaz est presque absent de l’air."]], e: X.gaz, c: "le méthane. L’effet de serre est d’abord naturel ; la pollution l’augmente" },
  { g: "oz", s: "2023, normale", q: "L’ozone troposphérique est un gaz qui :", o: [["pollue l’air et amplifie l’effet de serre", 1], ["pollue l’air et minimise l’effet de serre", 0, "C’est un gaz à effet de serre : il en ajoute.", X.inverse], ["protège les êtres vivants en absorbant les rayons infrarouges", 0, "Troposphérique : près du sol. C’est un polluant."], ["protège les êtres vivants en absorbant les rayons ultraviolets", 0, "C’est le rôle de l’ozone de la stratosphère, plus haut."]], c: "l’ozone troposphérique pollue l’air et amplifie l’effet de serre" },
  { g: "oz", s: "2021, rattrapage", q: "L’ozone troposphérique :", o: [["est un gaz à effet de serre résultant de la pollution de l’air", 1], ["forme une couche qui protège la Terre des rayons ultra-violets", 0, "Cette couche est dans la stratosphère."], ["provient de la dégradation de la couche d’ozone stratosphérique", 0, "Il se forme près du sol, avec les gaz des voitures et la lumière."], ["forme une couche dont l’épaisseur diminue sous l’effet de la pollution de l’air", 0, "Celui-là est en altitude. Près du sol, la pollution en fabrique."]], c: "l’ozone troposphérique est un gaz à effet de serre résultant de la pollution de l’air" },
  { g: "at", s: "2021, rattrapage", q: "Un élément radioactif est caractérisé par une :", o: [["demi-vie utilisée pour la datation absolue des fossiles", 1], ["demi-vie qui correspond au temps au bout duquel cet isotope est désintégré complétement", 0, "Après une demi-vie, il en reste la moitié.", X.rien], ["désintégration progressive qui aboutit à une augmentation du nombre de ses nucléides", 0, "Le nombre de noyaux radioactifs diminue avec le temps.", X.inverse], ["désintégration des nucléides stables en dégageant une énergie utilisable", 0, "Un noyau stable ne se désintègre pas."]], c: "la demi-vie sert à dater. On date en fait des roches ou des restes" },
  { g: "at", s: "2019, rattrapage", q: "Les déchets radioactifs du type B sont de :", o: [["faible activité radioactive et de longue durée de vie", 1], ["forte activité radioactive et de courte durée de vie", 0, "Ces déchets émettent moins, mais très longtemps."], ["forte activité radioactive et de longue durée de vie", 0, "C’est plutôt le type C. Le type B émet moins."], ["faible activité radioactive et de courte durée de vie", 0, "C’est plutôt le type A. Le type B dure bien plus longtemps."]], c: "au bac, type B : faible activité, longue durée de vie. On classe les déchets selon ces deux critères" },
  { g: "at", s: "2023, normale", q: "La production de l’énergie géothermique se base sur :", o: [["l’utilisation de la chaleur interne de la terre", 1], ["la combustion du charbon et du pétrole", 0, "Ce sont des énergies fossiles.", X.renouv], ["la combustion de la biomasse", 0, "« Géo » veut dire Terre. Que trouve-t-on en profondeur ?"], ["l’utilisation de la chaleur de l’effet de serre", 0, "L’effet de serre concerne l’air. « Géo » veut dire Terre."]], c: "la géothermie utilise la chaleur interne de la Terre" },
];
/** des propositions vraies ou fausses : [session, phrase, vrai ?, raison] ; une vraie parmi des fausses */
const VRAI = [
  ["2016, rattrapage", "Les pluies acides résultent de l’augmentation du taux des oxydes d’azote et des oxydes de soufre dans l’atmosphère.", 1], ["2025, rattrapage", "Les déchets nucléaires peuvent être classés selon leur activité radioactive et leur durée de vie.", 1],
  ["2021, rattrapage", "L’utilisation des combustibles fossiles est considérée comme la source principale de la pollution de l’atmosphère par les oxydes d’azote.", 1], ["2023, normale", "L’utilisation de substances radioactives dans le domaine médical constitue une source de pollution radioactive.", 1, "ces usages laissent des déchets radioactifs, à gérer"],
];
const FAUX = [
  ["2024, rattrapage", "L’effet de serre s’explique par l’absorption d’une partie des rayonnements ultraviolets par le CO2 atmosphérique.", "Le CO₂ absorbe des infrarouges.", X.uv], ["2016, rattrapage", "L’amincissement de la couche d’ozone résulte de la réaction de l’ozone avec le dioxyde de carbone.", "C’est le chlore qui détruit cet ozone.", X.gaz],
  ["2019, rattrapage", "Les pluies acides résultent de l’interaction de l’eau atmosphérique avec le complexe CFC.", "Les pluies acides viennent des oxydes de soufre et d’azote.", X.gaz], ["2019, rattrapage", "La demi-vie est le temps au bout duquel toute la matière radioactive est désintégrée.", "Après une demi-vie, il reste la moitié.", X.rien],
  ["2023, normale", "La production de l’énergie électrique dans une centrale nucléaire nécessite l’utilisation d’un carburant fossile.", "L’uranium est un minerai, pas un combustible fossile.", X.renouv], ["2021, rattrapage", "Le méthane est un gaz à effet de serre qui provient de l’utilisation des produits chimiques dans le domaine agricole.", "Des microbes le produisent, là où il n’y a pas de dioxygène.", X.def],
  ["2024, rattrapage", "Les énergies renouvelables sont produites à partir des ressources naturelles renouvelables, tel que : le gaz naturel, le pétrole et le charbon.", "Ces trois-là sont des énergies fossiles.", X.renouv],
];
const itemVrai = (h) => { const v = h.pick(VRAI), F = h.melange(FAUX).slice(0, 2); return { s: "trois sessions", q: "Laquelle de ces trois propositions est vraie ?", o: [[`${v[1]} (${v[0]})`, 1], ...F.map((f) => [`${f[1]} (${f[0]})`, 0, f[2], f[3]])], c: `Vrai : « ${v[1]} »${v[3] ? ` En effet, ${v[3]}.` : ""}`, d: F.map((f) => `Faux : « ${f[1]} » ${f[2]}`) }; };
const ex7 = {
  id: "partie-un", titre: "La première partie du bac", niveau: 1, capacites: ["svt-pc 3.2.2", "svt-pc 3.3.2"], erreurs: [X.def, X.gaz, X.ordre, X.uv, X.rien, X.renouv, X.inverse],
  gen(h) {
    const G = [...h.melange(["se", "oz", "at"]).slice(0, 2).map((g) => h.pick(ITEMS.filter((x) => x.g === g))), itemVrai(h)];
    return {
      enonce: `Des items de la première partie, tombés au bac Sciences Physiques. Ils sont recopiés mot pour mot.${G.filter((x) => x.pre).map((x) => `<br>${x.pre}`).join("")}`,
      questions: G.map((x) => qcm(h, `${x.q} <i>(${x.s})</i>`, x.o.map(([t, ok, fb, e]) => [t, !!ok, fb, e || x.e || X.def]))),
      correction: G.flatMap((x) => [{ t: `${Maj(x.c)}${/[.!»]$/.test(x.c) ? "" : "."}` }, ...(x.d || []).map((t) => ({ t }))]),
    };
  },
};

/* ===== 8 : l'ozone selon l'altitude ===== */
function profil({ pic, v1, v2, max }) {
  const L = 54, R = 408, H = 44, B = 262, px = (x) => L + ((R - L) * x) / 50, py = (y) => B - ((B - H) * y) / max, n = (v) => v.toFixed(1);
  const t = (x, y, s, a, w = 400) => `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" font-size="18" font-weight="${w}" fill="${C.ink}">${s}</text>`, li = (a, b, c, d, w, k) => `<line x1="${n(a)}" y1="${n(b)}" x2="${n(c)}" y2="${n(d)}" stroke="${k}" stroke-width="${w}"/>`;
  const cb = (v, dash) => `<polyline points="${Array.from({ length: 51 }, (_, x) => `${n(px(x))},${n(py(0.6 + (v - 0.6) * Math.exp(-(((x - pic) / (x < pic ? 9 : 11)) ** 2))))}`).join(" ")}" fill="none" stroke="${C.ink}" stroke-width="3.5" stroke-linejoin="round"${dash ? ` stroke-dasharray="9 7"` : ""}/>`;
  const ys = Array.from({ length: max / 2 + 1 }, (_, i) => i * 2);
  return `<svg viewBox="0 0 430 340" role="img" aria-label="La quantité d’ozone selon l’altitude, de 0 à 50 km, pour deux années : trait plein, puis tirets.">${[0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50].map((x) => li(px(x), H, px(x), B, 1, C.line) + (x % 10 ? "" : t(px(x), B + 22, String(x), "middle"))).join("")}${ys.map((y) => li(L, py(y), R, py(y), 1, C.line) + t(L - 8, py(y) + 6, String(y), "end")).join("")}${li(L, B, R, B, 2, C.ink)}${li(L, H, L, B, 2, C.ink)}${cb(v1)}${cb(v2, 1)}${t(8, 24, "Ozone (UA)", "start")}${t(R, B + 44, "altitude (km)", "end")}${li(60, 326, 96, 326, 3.5, C.ink)}${t(104, 332, "année 1", "start")}<line x1="220" y1="326" x2="256" y2="326" stroke="${C.ink}" stroke-width="3.5" stroke-dasharray="9 7"/>${t(264, 332, "année 2", "start")}</svg>`;
}
const ex8 = {
  id: "ozone-altitude", titre: "L’ozone, là-haut", niveau: 3, capacites: ["svt-pc 3.2.2", "svt-pc 3.2.3"], erreurs: [X.lecture, X.inverse, X.chlore, X.gaz],
  gen(h) {
    const pic = h.pick([20, 25, 30]), v1 = h.pick([8, 10]), v2 = v1 - h.pick([2, 4]), max = v1 + 2, c1 = h.int(1, 3) / 10, c2 = h.int(8, 14) / 10;
    return {
      enonce: `On mesure l’ozone selon l’altitude, la même saison, deux années différentes. Au sommet des courbes, on dose aussi le ClO, un composé du chlore : ${fr(c1)} UA l’année 1, puis ${fr(c2)} UA l’année 2. ${INVENTE}<br>Les deux réactions : Cl + O₃ → ClO + O₂, puis ClO + O → Cl + O₂.`,
      figure: profil({ pic, v1, v2, max }),
      questions: [
        { type: "nombre", q: "À quelle altitude y a-t-il le plus d’ozone ?", reponse: pic, tol: { abs: 2.5 }, unite: "km", indice: "Descends du sommet jusqu’à l’axe des altitudes.", pieges: [{ v: v1, fb: "C’est la quantité d’ozone, sur l’axe vertical. L’altitude se lit en bas.", erreur: X.lecture }] },
        qcm(h, "Comment l’ozone varie-t-il au sommet, de l’année 1 à l’année 2 ?", [
          [`Il passe de ${v1} à ${v2} UA`, true, "Oui : le sens et les deux valeurs."],
          [`Il passe de ${v2} à ${v1} UA`, false, "Tu as échangé les deux années. Relis la légende sous la figure.", X.inverse],
          [`Il reste stable, à ${v1} UA`, false, "Compare le sommet des deux courbes.", X.lecture]], "Lis la légende, puis les deux sommets."),
        qcm(h, "Comment expliques-tu cette variation ?", [
          ["Le chlore a détruit de l’ozone, et chaque atome libéré recommence", true, "Oui : la première réaction prend l’ozone, la seconde rend le chlore."],
          ["Le chlore a détruit de l’ozone, et chaque atome disparaît ensuite", false, "Regarde la fin de la seconde réaction : Cl est là.", X.chlore],
          ["Le CO₂ a détruit de l’ozone, et il se transforme ensuite en ClO", false, "Le CO₂ n’est dans aucune des deux réactions.", X.gaz]], "Suis Cl d’une réaction à l’autre."),
      ],
      correction: [{ t: `Le sommet des deux courbes est à ${pic} km : c’est dans la stratosphère.` }, { t: `Au sommet, l’ozone passe de ${v1} à ${v2} UA. Dans le même temps, le ClO passe de ${fr(c1)} à ${fr(c2)} UA.` }, { t: "Plus de ClO : du chlore a réagi avec l’ozone (Cl + O₃ → ClO + O₂). La seconde réaction libère Cl, qui détruit d’autres molécules d’ozone." }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8];
