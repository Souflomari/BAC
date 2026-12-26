// @ts-nocheck
/**
 * Les exercices de la leçon « Deux granites, deux histoires » (métamorphisme des collisions, anatexie, granites ; SVT et Sciences Physiques).
 * Format : voir modele.js. Capacités : svt-svt 6.3, 6.4 et 6.5, svt-pc 4.3, 4.4 et 4.5 (docs/referentiel/).
 *
 * Les roches, les massifs et les points sont tirés et inventés, et l'énoncé le dit ; tout verdict vient de `domaineDe`, `typeDe` ou `fusionA`.
 * Les items de l'exercice 8 sont recopiés mot pour mot (content/svt/chaines-de-montagnes/bank.yaml) ; aucun n'est posé dans la leçon.
 */
import { PAL_EXO as C } from "../cycles-outils.js";
import { ALUMINE, FUSION, ZONES3, domaineDe, typeDe, fusionA, interp } from "../geologie-granites-outils.js";
import { proche } from "./nombre.js";

const X = {
  structure: "schistosité, foliation et structure grenue confondues", ordre: "l’ordre de la série métamorphique", magma: "une roche métamorphique prise pour une roche de magma", lave: "un granite pris pour une lave",
  echange: "ce qui apparaît et ce qui disparaît échangés", oubli: "un minéral oublié", decrire: "décrire au lieu d’expliquer", direct: "un minéral cru changé directement en un autre",
  domaine: "un domaine pris pour son voisin", sens: "l’axe de la pression lu à l’envers", type: "un type de métamorphisme pris pour un autre", lieu: "le lieu d’un métamorphisme mal choisi", extreme: "la plus petite valeur donnée pour la plus grande",
  cote: "le mauvais côté de la courbe de fusion", autrePoint: "le point lu à la place de la courbe", total: "une fusion partielle prise pour totale", granite: "un granite pris pour l’autre", neutre: "un fait qui ne prouve rien pris pour un indice",
  pression: "le métamorphisme de contact attribué à la pression", legende: "deux éléments du schéma échangés", histoire: "les étapes dans le désordre", def: "un item lu trop vite",
};
const cap = (...L) => L.flatMap((c) => [`svt-svt ${c}`, `svt-pc 4${c.slice(1)}`]);
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, ...(erreur ? { erreur } : {}) }))) });
const nombre = (q, reponse, abs, unite, indice, pieges = []) => ({ type: "nombre", q, reponse, tol: { abs }, unite, indice, pieges: pieges.filter((p) => !proche(p.v, reponse, { abs })) });
/** Un item du bac : ses mots, ses choix mélangés, sans le signe qui ferme chaque choix. */
const item = (h, q, L) => qcm(h, q, L.map(([t, ok, fb, e]) => [t.replace(/\s*[;.]$/, ""), !!ok, fb, e || X.def]));
const fr = (v, d = 2) => String(Number(v.toFixed(d))).replace(".", ",");
const TD = "padding:6px 8px 6px 0;border-bottom:1px solid var(--color-border-soft);text-align:left;vertical-align:top";
const tab = (tete, L) => `<table style="width:100%;border-collapse:collapse;margin:10px 0;font-size:.9375rem;line-height:1.35"><thead><tr>${tete.map((t) => `<th style="${TD};font-weight:700">${t}</th>`).join("")}</tr></thead><tbody>${L.map((r) => `<tr>${r.map((c) => `<td style="${TD}">${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
const liste = (L) => `<ul style="list-style:none;padding-left:0">${L.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const Maj = (s) => s[0].toUpperCase() + s.slice(1);
const et = (L) => (L.length > 1 ? `${L.slice(0, -1).join(", ")} et ${L[L.length - 1]}` : L[0]);
const LE = { chlorite: "la chlorite", biotite: "la biotite", muscovite: "la muscovite", "feldspath potassique": "le feldspath potassique", andalousite: "l’andalousite", disthène: "le disthène", sillimanite: "la sillimanite" };
const DE = { andalousite: "de l’andalousite", disthène: "du disthène", sillimanite: "de la sillimanite" };
/** un tirage recommencé jusqu'à ce qu'il convienne */
const tirer = (f, bon) => { for (let i = 0; i < 4000; i++) { const v = f(); if (bon(v)) return v; } return f(); };
/** loin des frontières : les quatre voisins ont la même réponse */
const loin = (f, T, P, dT = 25, dP = 0.05) => [[dT, 0], [-dT, 0], [0, dP], [0, -dP]].every(([a, b]) => f(T + a, P + b) === f(T, P));

/* ---------- les figures ---------- */
const r1 = (v) => Math.round(v * 10) / 10;
const svg = (H, aria, s) => `<svg viewBox="0 0 340 ${H}" role="img" aria-label="${aria}" style="display:block;width:100%;max-width:440px;height:auto;margin:0 auto">${s}</svg>`;
const txt = (x, y, t, o = {}) => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${o.a || "middle"}" font-size="${o.s || 13}" font-weight="${o.w || 400}" fill="${o.c || C.ink}" font-family="var(--font-ui)" stroke="${C.bg}" stroke-width="3" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const lg = (P, o = {}) => `<path d="M${P.map(([x, y]) => `${r1(x)} ${r1(y)}`).join(" L")}${o.z ? " Z" : ""}" fill="${o.f ? C.ink : "none"}" fill-opacity="${o.f || 0}" stroke="${o.c || C.ink}" stroke-width="${o.w || 1.8}" stroke-linejoin="round"${o.t ? ` stroke-dasharray="${o.t}"` : ""}/>`;
const pt = (x, y) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="4.8" fill="${C.a}" stroke="${C.bg}" stroke-width="1.2"/>`;
const num = (x, y, t) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="1.6"/>${txt(x, y + 4.6, t, { w: 700 })}`;
/** un repère : la température en haut et la pression vers le bas, ou l'inverse (haut) */
function repere({ T, p, haut = false, H = 270 }) {
  const x0 = 40, x1 = 318, y0 = haut ? 28 : 46, y1 = haut ? H - 40 : H - 10, pm = p[p.length - 1], Xx = (v) => x0 + ((x1 - x0) * (v - T[0])) / (T[T.length - 1] - T[0]), Y = (v) => (haut ? y1 - ((y1 - y0) * v) / pm : y0 + ((y1 - y0) * v) / pm), yT = haut ? y1 : y0;
  let s = txt(336, haut ? H - 6 : 14, "température (°C)", { a: "end" }) + txt(2, 14, "pression (GPa)", { a: "start" });
  T.forEach((v) => { s += lg([[Xx(v), y0], [Xx(v), y1]], { c: C.line, w: 1 }) + txt(Xx(v), haut ? y1 + 16 : y0 - 7, v); }); p.forEach((v) => { s += lg([[x0, Y(v)], [x1, Y(v)]], { c: C.line, w: 1 }) + txt(x0 - 6, Y(v) + 4.5, fr(v), { a: "end" }); });
  return { X: Xx, Y, s: s + lg([[x0, haut ? y0 : y1], [x0, yT], [x1, yT]], { w: 2 }), H };
}
const PR = [0, 0.2, 0.4, 0.6, 0.8, 1], TR = [300, 400, 500, 600, 700, 800];
const trace = (R, L, o) => lg(L.map(([t, p]) => [R.X(t), R.Y(p)]), o);
/** les trois domaines de l'andalousite, du disthène et de la sillimanite */
const troisDomaines = (R) => trace(R, [[300, interp(ALUMINE.and_dis, 300)], ALUMINE.triple], { w: 2.2 }) + trace(R, ALUMINE.and_sil, { w: 2.2 }) + trace(R, [ALUMINE.triple, [792, 0.99]], { w: 2.2 });
const NOMS_AL = [["andalousite", 440, 0.1], ["disthène", 400, 0.72], ["sillimanite", 712, 0.52]];
const nomsDomaines = (R, L = NOMS_AL) => L.map(([t, a, b]) => txt(R.X(a), R.Y(b), t)).join("");

/* ===== 1 : nommer une roche de la série ===== */
const SERIE = [
  { n: "argile", L: "L’argile" },
  { n: "schiste", L: "Le schiste", d: ["Des feuillets fins. Des grains invisibles à l’œil nu.", "Une roche grise et mate, qu’on débite en plaques minces. On ne voit aucun cristal."], st: 0 },
  { n: "micaschiste", L: "Le micaschiste", d: ["Des feuillets qui brillent : on voit bien les micas.", "Des feuillets couverts de paillettes brillantes, visibles à l’œil nu."], st: 0 },
  { n: "gneiss", L: "Le gneiss", d: ["Des lits clairs de quartz et de feldspath alternent avec des lits sombres de mica.", "Une roche rayée : une bande claire, une bande sombre, et ainsi de suite."], st: 1 },
];
const STRUCT = ["La schistosité", "La foliation", "La structure grenue", "La structure microlitique"];
const ex1 = {
  id: "serie-structure", titre: "Une roche à reconnaître", niveau: 1, capacites: cap("6.3.1"), erreurs: [X.ordre, X.structure, X.magma],
  gen(h) {
    const k = h.int(1, 3), R = SERIE[k], faux = h.melange(SERIE.slice(1).filter((x) => x !== R)), g = h.pick([["Le granite", "Un granite a de gros cristaux serrés, dans tous les sens."], ["L’andésite", "Une andésite est une lave : elle n’a ni feuillets, ni lits."]]);
    return {
      enonce: `Au départ, c’était une argile. Voici la roche qu’on trouve maintenant. ${h.pick(R.d)}`,
      questions: [
        qcm(h, "Quelle est cette roche ?", [[R.L, true, "Oui : la description correspond."], ...faux.map((x) => [x.L, false, `${x.L} : ${x.d[0][0].toLowerCase()}${x.d[0].slice(1)}`, X.ordre]), [g[0], false, g[1], X.magma]], "Cherche d’abord : des feuillets, ou des lits de deux couleurs ?"),
        qcm(h, "Comment s’appelle sa structure ?", STRUCT.map((t, i) => [t, i === R.st, i === R.st ? (i ? "Oui : des lits clairs et des lits sombres." : "Oui : des feuillets fins et parallèles.") : i > 1 ? "C’est la structure d’une roche née d’un magma." : i ? "La foliation demande des lits de deux couleurs." : "La schistosité, ce sont des feuillets, sans lits de deux couleurs.", X.structure]), "Deux de ces structures appartiennent aux roches de magma."),
        qcm(h, "Dans la série, quel état vient juste avant ?", SERIE.map((x) => { const i = SERIE.indexOf(x); return [x.L, i === k - 1, i === k - 1 ? "Oui : un cran moins transformé." : i === k ? "C’est la roche de la question. On cherche l’état d’avant." : i > k ? "Cet état est plus transformé, pas moins." : "La série passe encore par un autre état avant notre roche.", X.ordre]; }), "Récite la série depuis l’argile."),
      ],
      correction: [{ t: `${R.L}. ${R.d[0]}` }, { t: `Sa structure est ${R.st ? "la foliation" : "la schistosité"}.` }, { t: `La série : argile, schiste, micaschiste, gneiss. Juste avant, il y a ${["l’argile", "le schiste", "le micaschiste"][k - 1]}.` }],
    };
  },
};

/* ===== 2 : décrire, puis expliquer ===== */
const composer = (T, P) => [T < 410 ? "chlorite" : "biotite", ...(T > 410 && T < 650 ? ["muscovite"] : []), ...(T > 650 ? ["feldspath potassique"] : []), domaineDe(T, P)];
const ex2 = {
  id: "changements", titre: "D’une zone à l’autre", niveau: 2, capacites: cap("6.3.1", "6.3.2"), erreurs: [X.echange, X.oubli, X.decrire, X.direct, X.sens],
  gen(h) {
    const bas = h.pick([true, false]), pts = bas ? [[h.int(34, 38) * 10, 0.55], [h.int(47, 51) * 10, 0.68], [h.int(72, 75) * 10, 0.74]] : [[h.int(33, 37) * 10, 0.12], [h.int(45, 51) * 10, 0.24], [h.int(69, 75) * 10, 0.4]];
    const M = pts.map(([t, p]) => composer(t, p)), i = h.int(0, 1), A = M[i], B = M[i + 1], moins = A.filter((m) => !B.includes(m)), plus = B.filter((m) => !A.includes(m)), tous = [...new Set(M.flat())], n = [`R${i + 1}`, `R${i + 2}`];
    const ph = (a, b) => `${a.length > 1 ? "Disparaissent" : "Disparaît"} : ${et(a.map((m) => LE[m]))}. ${b.length > 1 ? "Apparaissent" : "Apparaît"} : ${et(b.map((m) => LE[m]))}.`;
    const R = repere({ T: TR, p: PR }); let s = R.s + troisDomaines(R) + trace(R, [[410, 0], [410, 1]], { t: "6 4", w: 2 }) + trace(R, [[650, 0], [650, 1]], { t: "6 4", w: 2 }) + num(R.X(410), R.Y(0.93), "1") + num(R.X(650), R.Y(0.93), "2") + nomsDomaines(R, [["And", 520, 0.1], ["Dist", 480, 0.86], ["Sill", 712, 0.56]]);
    pts.forEach(([t, p], j) => { s += pt(R.X(t), R.Y(p)) + txt(R.X(t), R.Y(p) + 18, `R${j + 1}`, { w: 700 }); });
    const incomplet = moins.length > 1 ? ph(moins.slice(0, 1), plus) : ph(moins, plus.slice(0, 1)), oublie = moins.length > 1 ? moins[1] : plus[1];
    return {
      enonce: `Trois roches d’un massif inventé, issues de la même argile.${tab(["minéral", "R1", "R2", "R3"], tous.map((m) => [m, ...M.map((x) => (x.includes(m) ? "+" : "−"))]))}<p>Sur la figure : And, Dist et Sill sont les domaines de l’andalousite, du disthène et de la sillimanite. Courbe 1 : à droite, plus de chlorite ; la biotite et la muscovite sont stables. Courbe 2 : à droite, plus de muscovite ; le feldspath potassique est stable. La courbe de début de fusion n’est pas tracée : on ne regarde ici que les minéraux.</p>`,
      figure: svg(R.H, "Un diagramme : la température en haut, la pression vers le bas, les domaines de trois minéraux, deux courbes en tirets, et trois points R1, R2, R3", s),
      questions: [
        qcm(h, `De ${n[0]} à ${n[1]}, que se passe-t-il ?`, [[ph(moins, plus), true, "Oui : tu as lu chaque ligne, dans le bon sens."], [ph(plus, moins), false, `C’est le passage de ${n[1]} à ${n[0]}.`, X.echange], [incomplet, false, `Il manque un minéral : relis la ligne ${/^[aeiou]/.test(oublie) ? "de l’" : oublie === "feldspath potassique" || oublie === "disthène" ? "du " : "de la "}${oublie}.`, X.oubli]], "Compare les deux colonnes, ligne par ligne."),
        qcm(h, `Quelle copie explique ce passage ?`, [
          [`T et P augmentent : la roche passe la courbe ${i + 1} et change de domaine, donc ses minéraux changent.`, true, "Oui : la cause, les domaines, puis la conséquence."],
          [`T augmente et P diminue : la roche passe la courbe ${i + 1} et change de domaine, donc ses minéraux changent.`, false, "La pression augmente vers le bas de la figure.", X.sens],
          [`Des minéraux disparaissent et d’autres apparaissent : la composition minéralogique de la roche change.`, false, "Cette copie décrit. Elle ne dit pas pourquoi.", X.decrire],
          [`Avec le temps, ${LE[moins[0]]} se transforme directement en ${plus[0]} : la roche change peu à peu.`, false, "Le temps seul ne suffit pas, et le tableau ne dit pas qui devient quoi.", X.direct]], "Cherche la copie qui se sert du diagramme, dans le bon sens."),
      ],
      correction: [{ t: ph(moins, plus) }, { t: `De ${n[0]} (${pts[i][0]} °C ; ${fr(pts[i][1])} GPa) à ${n[1]} (${pts[i + 1][0]} °C ; ${fr(pts[i + 1][1])} GPa), la température et la pression augmentent.` }, { t: `La roche passe la courbe ${i + 1} : elle quitte le domaine ${i ? "de la muscovite pour celui du feldspath potassique" : "de la chlorite pour celui de la biotite et de la muscovite"}.${domaineDe(...pts[i]) !== domaineDe(...pts[i + 1]) ? ` Elle quitte aussi le domaine ${DE[domaineDe(...pts[i])]} pour celui ${DE[domaineDe(...pts[i + 1])]}.` : ""} Les minéraux des domaines quittés disparaissent, ceux des domaines atteints apparaissent.` }],
    };
  },
};

/* ===== 3 : trois minéraux, trois domaines ===== */
const TROIS = ["andalousite", "disthène", "sillimanite"];
const ex3 = {
  id: "alumine", titre: "Le minéral stable", niveau: 1, capacites: cap("6.3.2"), erreurs: [X.domaine, X.sens],
  gen(h) {
    // loin des frontières, et jamais sur le nom d'un domaine
    const libre = ([t, p]) => NOMS_AL.every(([, a, b]) => Math.abs(p - b) > 0.09 || t < a - 110 || t > a + 80), bon = (v) => loin(domaineDe, ...v, 30, 0.06), but = h.pick(TROIS);
    const { M: [T, P], N: [T2, P2], parP } = tirer(() => { const M = [h.int(35, 76) * 10, h.int(2, 18) / 20], parP = h.pick([true, false]); return { M, parP, N: parP ? [M[0], h.int(2, 18) / 20] : [h.int(35, 76) * 10, M[1]] }; },
      ({ M, N, parP }) => domaineDe(...M) === but && domaineDe(...N) !== but && bon(M) && bon(N) && libre(M) && (parP ? Math.abs(N[1] - M[1]) > 0.15 : Math.abs(N[0] - M[0]) > 60));
    const b2 = domaineDe(T2, P2), R = repere({ T: TR, p: PR }), s = R.s + troisDomaines(R) + nomsDomaines(R) + pt(R.X(T), R.Y(P)) + txt(R.X(T) + 9, R.Y(P) - 6, "M", { w: 700, s: 15, a: "start" });
    const opts = (b, t, p) => TROIS.map((m) => [Maj(LE[m]), m === b, m === b ? `Oui : (${t} °C ; ${fr(p)} GPa) tombe dans son domaine.` : `Le point n’est pas dans le domaine ${DE[m]}. Suis les lignes autour de lui.`, X.domaine]);
    const change = parP ? `La température ne change pas. La pression passe à ${fr(P2)} GPa.` : `La pression ne change pas. La température passe à ${T2} °C.`;
    return {
      enonce: "Le point M donne les conditions où une roche s’est transformée. L’exemple est inventé.", figure: svg(R.H, "Un diagramme : la température en haut, la pression vers le bas, trois domaines qui se touchent en un point, et un point M", s),
      questions: [
        nombre("Quelle est la pression au point M ?", P, 0.05, "GPa", "Va tout droit vers la gauche. Entre deux nombres, il y a 0,2 GPa.", [{ v: Math.round((1 - P) * 100) / 100, fb: "Le zéro est en haut : la pression augmente vers le bas.", erreur: X.sens }]),
        qcm(h, "Quel minéral est stable au point M ?", opts(but, T, P), "Dans quel domaine le point est-il posé ?"),
        qcm(h, `${change} Quel minéral est stable maintenant ?`, opts(b2, T2, P2).map((o) => (!o[1] && o[0] === Maj(LE[but]) ? [o[0], false, "C’était le minéral du départ. Déplace le point.", X.domaine] : o)), parP ? "Déplace le point tout droit. Vers le bas, la pression augmente." : "Déplace le point sur le côté. Vers la droite, la température augmente."),
      ],
      correction: [{ t: `M est à ${T} °C et ${fr(P)} GPa. Un écart de 0,05 GPa est accepté.` }, { t: `M est dans le domaine ${DE[but]}.` }, { t: `${change} Le nouveau point est dans le domaine ${DE[b2]}.` }],
    };
  },
};

/* ===== 4 : le type de métamorphisme ===== */
const LIEUX = { dynamique: "Dans une plaque qui plonge", thermodynamique: "Dans une croûte épaissie", thermique: "Autour d’un granite intrusif" };
const NT = ["dynamique", "thermodynamique", "thermique"];
const dansZone = (k) => ([t, p]) => typeDe(t, p) === k && (k !== "thermodynamique" || t < fusionA(p) - 10) && loin(typeDe, t, p, 25, 0.04) && (k !== "dynamique" || t > interp([[0.37, 160], [0.735, 225], [1.2, 240]], p)) && [[215, 1.1], [755, 1.1], [755, 0.08]].every(([a, b]) => Math.abs(t - a) > 110 || Math.abs(p - b) > 0.1);
const ex4 = {
  id: "type-metamorphisme", titre: "Trois roches, un métamorphisme", niveau: 2, capacites: cap("6.3.3", "6.3.4"), erreurs: [X.type, X.lieu, X.extreme, X.sens],
  gen(h) {
    const k = h.pick(NT), haut = h.pick([true, false]), un = () => tirer(() => [h.int(18, 74) * 10, h.int(2, 21) / 20], dansZone(k));
    const L = tirer(() => [un(), un(), un()].sort((a, b) => a[0] - b[0]), ([a, b, c]) => { const Q = [a[1], b[1], c[1]]; return b[0] - a[0] >= 60 && c[0] - b[0] >= 60 && [a, b, c].every(dansZone(k)) && Math.max(...Q) - Math.min(...Q) > 0.09 && (k !== "thermodynamique" || (b[1] > a[1] && c[1] > b[1])); });
    const Pm = Math.max(...L.map((x) => x[1])), Pn = Math.min(...L.map((x) => x[1])), Tm = Math.max(...L.map((x) => x[0])), Tn = Math.min(...L.map((x) => x[0]));
    const R = repere({ T: [0, 200, 400, 600, 800], p: [0, 0.2, 0.4, 0.6, 0.8, 1, 1.2], haut, H: 290 }); let s = R.s + ZONES3.map((z, i) => trace(R, z.pts, { z: 1, f: 0.17 - 0.06 * i, w: 1.8 })).join("") + ZONES3.map((z, i) => num(R.X(i ? 755 : 215), R.Y([1.1, 1.1, 0.08][i]), String(i + 1))).join("");
    L.forEach(([t, p], i) => { s += pt(R.X(t), R.Y(p)) + (i === 1 ? txt(R.X(t), R.Y(p) - 9, "R2", { w: 700 }) : txt(R.X(t) + (i ? 8 : -8), R.Y(p) + 5, `R${i + 1}`, { a: i ? "start" : "end", w: 700 })); });
    const pour = { dynamique: "Zone 1 : pression haute, température basse.", thermodynamique: "Zone 2 : la pression et la température montent ensemble.", thermique: "Zone 3 : température haute, pression basse." };
    return {
      enonce: `Trois roches d’une région inventée. Les zones sont simplifiées. 1 : métamorphisme dynamique. 2 : métamorphisme thermodynamique. 3 : métamorphisme thermique. <b>Regarde bien l’axe de la pression : ici, elle augmente vers le ${haut ? "haut" : "bas"}.</b>`, figure: svg(R.H, `Un diagramme de trois zones numérotées, avec trois points R1, R2, R3 ; la pression augmente vers le ${haut ? "haut" : "bas"}`, s),
      questions: [
        nombre("Quelle est la température la plus haute des trois roches ?", Tm, 25, "°C", "Prends la roche la plus à droite, et lis l’axe des températures.", [{ v: Tn, fb: "C’est la température la plus basse des trois.", erreur: X.extreme }]),
        nombre("Quelle est la pression la plus haute des trois roches ?", Pm, 0.05, "GPa", `Ici, la pression augmente vers le ${haut ? "haut" : "bas"}. Entre deux nombres, il y a 0,2 GPa.`, [{ v: Pn, fb: "C’est la pression la plus basse des trois. Regarde le sens de l’axe.", erreur: X.sens }]),
        qcm(h, "Quel métamorphisme ces roches ont-elles subi ?", NT.map((t, i) => [Maj(t), t === k, t === k ? `Oui : les trois points sont dans la zone ${i + 1}.` : `C’est la zone ${i + 1}. Les trois points n’y sont pas.`, X.type]), "Lis le numéro de la zone où sont les points."),
        qcm(h, "Où trouve-t-on ce métamorphisme ?", NT.map((t) => [LIEUX[t], t === k, t === k ? `Oui. ${pour[t]}` : `Là, c’est un autre cas. ${pour[t]}`, X.lieu]), "La pression et la température sont-elles hautes, ou basses ?"),
      ],
      correction: [{ t: `De ${Tn} à ${Tm} °C, et de ${fr(Pn)} à ${fr(Pm)} GPa. Un écart de 25 °C et de 0,05 GPa est accepté.` }, { t: `Les trois points sont dans la zone ${NT.indexOf(k) + 1} : métamorphisme ${k}.` }, { t: `${LIEUX[k]}. ${pour[k].replace(/^Zone \d : /, "").replace(/^./, (c) => c.toUpperCase())}` }],
    };
  },
};

/* ===== 5 : fondu, ou pas ? ===== */
const ex5 = {
  id: "fusion", titre: "Le gneiss et sa courbe", niveau: 2, capacites: cap("6.4.2"), erreurs: [X.cote, X.autrePoint, X.total, X.lave],
  gen(h) {
    const P = h.int(3, 18) / 20, S = Math.round(fusionA(P)), fond = h.pick([true, false]), T = fond ? Math.min(790, Math.round((S + h.int(5, 9) * 10) / 10) * 10) : Math.round((S - h.int(6, 13) * 10) / 10) * 10;
    const R = repere({ T: [500, 600, 700, 800], p: PR }), C4 = FUSION.map(([p, t]) => [t, p]).filter(([, p]) => p <= 1), s = R.s + trace(R, [...C4, [fusionA(1), 1]], { w: 2.4, t: "8 5" }) + txt(R.X(650), R.Y(0.06), "début de la fusion", {}) + pt(R.X(T), R.Y(P)) + txt(R.X(T) + 9, R.Y(P) + 5, "G", { w: 700, s: 15, a: "start" });
    return {
      enonce: `Un gneiss G est à ${fr(P)} GPa et à ${T} °C. En tirets, la courbe où ce gneiss commence à fondre. L’exemple est inventé.`, figure: svg(R.H, "Un diagramme : la température en haut, la pression vers le bas, la courbe du début de la fusion en tirets, et un point G", s),
      questions: [
        nombre(`À ${fr(P)} GPa, à quelle température ce gneiss commence-t-il à fondre ?`, S, 20, "°C", "Pars de la pression, va jusqu’aux tirets, puis monte tout droit.", [{ v: T, fb: "C’est la température de G. On cherche celle de la courbe, à la même pression.", erreur: X.autrePoint }]),
        qcm(h, `Dans quel état est G, à ${T} °C ?`, [["Tout solide", !fond, fond ? "G est à droite de la courbe : il fait assez chaud pour qu’une partie fonde." : "Oui : G est à gauche de la courbe.", X.cote], ["En partie liquide", fond, fond ? "Oui : G est à droite de la courbe." : "G est à gauche de la courbe : il ne fait pas assez chaud.", X.cote], ["Tout liquide", false, fond ? "La courbe marque le début de la fusion. Tous les minéraux ne fondent pas à la même température." : "G est à gauche de la courbe : rien n’a fondu.", fond ? X.total : X.cote]], "De quel côté de la courbe est G ?"),
        qcm(h, "G refroidit ensuite lentement, sur place. Quelle roche trouve-t-on ?", [["Un gneiss", !fond, fond ? "Une partie avait fondu : elle a laissé des poches claires." : "Oui : rien n’avait fondu.", X.cote], ["Une migmatite", fond, fond ? "Oui : des lits de gneiss, et des poches de granite." : "Il aurait fallu qu’une partie fonde.", X.cote], ["Une andésite", false, "L’andésite est une lave : elle refroidit vite, en surface.", X.lave]], "Pars de ta réponse à la question précédente."),
      ],
      correction: [{ t: `À ${fr(P)} GPa, la courbe est à ${Math.round(S / 10) * 10} °C environ. Un écart de 20 °C est accepté.` }, { t: `G est à ${T} °C : à ${fond ? "droite" : "gauche"} de la courbe, donc ${fond ? "en partie liquide" : "tout solide"}.` }, { t: fond ? "La partie liquide durcit au milieu du gneiss : c’est une migmatite, née par anatexie." : "Sans fusion, la roche reste un gneiss." }],
    };
  },
};

/* ===== 6 : quel granite ? ===== */
const FAITS = {
  intrusif: ["Son bord est net : il coupe les couches de schiste.", "Tout autour, les roches sont cuites, sur 1 km environ.", "Des veines de granite entrent dans les schistes voisins.", "Contre lui, on trouve des cornéennes."],
  anatexie: ["On passe du gneiss au granite sans voir de limite.", "Autour de lui, on trouve des migmatites.", "Des lits de gneiss se perdent dans le granite.", "Tout autour, il y a du gneiss, et aucune roche cuite."],
};
const NEUTRES = ["Il contient du quartz, des feldspaths et du mica.", "Ses cristaux sont visibles à l’œil nu.", "Une rivière le traverse du nord au sud.", "Il forme aujourd’hui une colline arrondie."];
const croix = (x, y) => lg([[x - 4, y], [x + 4, y]], { w: 1.6 }) + lg([[x, y - 4], [x, y + 4]], { w: 1.6 });
const carte = (intr, cote) => {
  let s = ""; const mx = (x) => (cote ? 340 - x : x);
  if (intr) { for (let y = 26; y < 176; y += 9) s += lg([[14, y], [326, y]], { c: C.dim, w: 1 }); const ov = (rx, ry, f) => `<ellipse cx="${mx(150)}" cy="98" rx="${rx}" ry="${ry}" fill="${f}" stroke="${C.ink}" stroke-width="2"/>`; s += ov(104, 66, C.line) + ov(78, 44, C.bg); for (let x = -60; x <= 60; x += 20) for (let y = -28; y <= 28; y += 18) if ((x / 70) ** 2 + (y / 38) ** 2 < 0.9) s += croix(mx(150) + x, 98 + y); }
  else { for (let y = 30; y < 176; y += 16) s += lg(Array.from({ length: 27 }, (_, i) => [14 + i * 12, y + (i % 2 ? 3 : -3)]), { c: i2(y), w: i2(y) === C.ink ? 3.4 : 1.2 }); for (let i = 0; i < 90; i++) { const u = ((i * 61) % 97) / 97, v = ((i * 37) % 89) / 89; if (((i * 53) % 71) / 71 < u * 1.25 - 0.18) { const x = mx(24 + u * 294), y = 30 + v * 138; s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="8" fill="${C.bg}"/>${croix(x, y)}`; } } }
  return s + lg([[14, 20], [326, 20], [326, 178], [14, 178]], { z: 1, w: 2 });
};
function i2(y) { return ((y - 30) / 16) % 2 ? C.dim : C.ink; }
const ex6 = {
  id: "quel-granite", titre: "Le dossier d’un granite", niveau: 2, capacites: cap("6.4.1", "6.4.3", "6.4.4"), erreurs: [X.granite, X.neutre, X.lave],
  gen(h) {
    const k = h.pick(["intrusif", "anatexie"]), intr = k === "intrusif", deux = h.melange(FAITS[k]).slice(0, 2), nt = h.pick(NEUTRES), L = h.melange([...deux, nt]), LT = ["A", "B", "C"], j = L.indexOf(nt);
    return {
      enonce: `Un massif de granite inventé. Croix : granite. ${intr ? "Traits fins : schistes. Bande grise : roches cuites." : "Lignes ondulées : gneiss."} Sur le terrain, on a aussi noté :${liste(L.map((x, i) => `<b>${LT[i]}</b> : ${x}`))}`, figure: svg(190, intr ? "Une carte : un massif de granite ovale au bord net, une bande grise autour, des schistes plus loin" : "Une carte : du gneiss d’un côté, et des croix de granite de plus en plus serrées de l’autre côté", carte(intr, h.pick([true, false]))),
      questions: [
        qcm(h, "Quel est ce granite ?", [["Un granite intrusif", intr, intr ? "Oui : son magma est venu d’ailleurs." : "Un magma venu d’ailleurs laisserait un bord net.", X.granite], ["Un granite d’anatexie", !intr, intr ? "Il passerait peu à peu au gneiss, sans bord net." : "Oui : il est né sur place.", X.granite], ["Un granite volcanique", false, "Un granite refroidit en profondeur. Une lave n’a pas de gros cristaux.", X.lave]], "Regarde le bord, puis les roches voisines."),
        qcm({ melange: (z) => z }, "Quel fait ne sert pas à trancher ?", L.map((x, i) => [`Le fait ${LT[i]}`, i === j, i === j ? "Oui : il serait vrai pour les deux granites." : "Ce fait n’irait pas avec l’autre granite : il sert donc à trancher.", X.neutre]), "Pour chaque fait : serait-il vrai aussi avec l’autre granite ?"),
        qcm(h, "D’où vient son magma ?", [["De plus bas : il est monté dans des roches déjà solides", intr, intr ? "Oui : c’est pour cela qu’il les coupe et les cuit." : "Il aurait coupé et cuit ses voisines.", X.granite], ["D’ici même : les roches de la région ont fondu en partie", !intr, intr ? "On verrait des migmatites, et pas de bord net." : "Oui : c’est l’anatexie.", X.granite], ["D’un volcan : une lave a coulé, puis elle a durci en surface", false, "Une lave refroidit vite : elle n’a pas de gros cristaux.", X.lave]], "Le bord net, ou progressif, te donne la réponse."),
      ],
      correction: [{ t: `C’est un granite ${intr ? "intrusif" : "d’anatexie"}. Les faits ${et(LT.filter((_, i) => i !== j))} le montrent.` }, { t: `Le fait ${LT[j]} est vrai pour les deux granites : il ne prouve rien.` }, { t: intr ? "Le magma est monté dans des roches plus froides, puis il a durci lentement." : "Les roches de la région ont fondu en partie, et le magma a durci presque sur place." }],
    };
  },
};

/* ===== 7 : lire une auréole ===== */
const ex7 = {
  id: "aureole", titre: "Autour d’un granite", niveau: 2, capacites: cap("6.4.3", "6.4.4"), erreurs: [X.pression, X.type, X.ordre, X.extreme],
  gen(h) {
    const a = h.int(3, 6) / 10, b = h.int(5, 9) / 5 + (h.pick([0, 1]) ? 0.2 : 0), Xx = (d) => 74 + d * 82; // a : la limite des cornéennes ; b : le bord de l'auréole (km)
    const D = h.melange([[h.int(1, 2) / 10, "sillimanite, biotite, feldspath", "aucun feuillet"], [Math.round(((a + b) / 2) * 10) / 10, "andalousite, biotite, muscovite", "des feuillets, et des taches"], [Math.round((b + h.int(4, 7) / 10) * 10) / 10, "chlorite, muscovite", "des feuillets"]]), LT = ["A", "B", "C"], proche = D.reduce((m, x, i) => (x[0] < D[m][0] ? i : m), 0), loinI = D.reduce((m, x, i) => (x[0] > D[m][0] ? i : m), 0);
    let s = lg([[20, 40], [74, 40], [74, 120], [20, 120]], { z: 1, w: 2 }); for (let x = 32; x < 70; x += 15) for (let y = 54; y < 116; y += 17) s += croix(x, y);
    s += lg([[Xx(0), 40], [Xx(a), 40], [Xx(a), 120], [Xx(0), 120]], { z: 1, f: 0.16, w: 1.6 }) + lg([[Xx(a), 40], [Xx(b), 40], [Xx(b), 120], [Xx(a), 120]], { z: 1, f: 0.16, w: 1.6 }); for (let y = 48; y < 120; y += 9) s += lg([[Xx(b) + 2, y], [326, y]], { c: C.dim, w: 1 }); s += lg([[Xx(b), 40], [326, 40], [326, 120], [Xx(b), 120]], { w: 1.6 });
    for (let y = 50, i = 0; y < 118; y += 10, i++) for (let x = Xx(0) + (i % 2 ? 9 : 5); x < Xx(a) - 3; x += 9) s += `<circle cx="${r1(x)}" cy="${y}" r="2" fill="${C.ink}"/>`;
    s += txt(47, 30, "granite") + lg([[74, 138], [326, 138]], { w: 2 }); for (let d = 0; d <= 30; d++) s += lg([[Xx(d / 10), 138], [Xx(d / 10), d % 5 ? 143 : 149]], { w: d % 5 ? 1 : 1.8 }); [0, 1, 2, 3].forEach((d) => { s += txt(Xx(d), 163, d); }); s += txt(200, 182, "distance au granite (km)");
    return {
      enonce: `Une carte, le long d’un chemin qui part d’un granite. Traits fins : schiste ordinaire. Bandes grises : roches transformées ; avec des points, les plus transformées. L’exemple est inventé.${tab(["roche", "minéraux", "structure"], D.map((x, i) => [LT[i], x[1], x[2]]))}`, figure: svg(190, "Une carte en bande : le granite à gauche, deux bandes grises, dont une avec des points, puis le schiste, avec une échelle en kilomètres", s),
      questions: [
        nombre("Jusqu’à quelle distance du granite trouve-t-on des roches transformées ?", b, 0.1, "km", "Cherche où le gris s’arrête, puis descends sur l’échelle. Un petit trait compte 0,1 km.", [{ v: a, fb: "C’est la limite des points. La bande sans points est transformée, elle aussi.", erreur: X.extreme }]),
        qcm({ melange: (z) => z }, "Quelle roche a été ramassée tout contre le granite ?", LT.map((t, i) => [`La roche ${t}`, i === proche, i === proche ? "Oui : sans feuillets, avec de la sillimanite. C’est une cornéenne." : i === loinI ? "Elle a encore sa chlorite : c’est la moins transformée." : "Ses feuillets sont encore là. Une autre roche est plus transformée.", X.ordre]), "Cherche la roche la plus transformée."),
        qcm(h, "Quelle est la cause de ces changements ?", [["La chaleur du magma", true, "Oui : plus on est près, plus on a chauffé."], ["Le poids de la montagne", false, "Le long du chemin, la profondeur ne change pas : le poids non plus.", X.pression], ["Le choc de deux plaques", false, "Un choc aurait transformé toute la région, pas une bande autour du granite.", X.pression]], "Qu’est-ce qui change quand on marche vers le granite ?"),
        qcm(h, "Comment appelle-t-on ce métamorphisme ?", [["Thermique", true, "Oui, ou « de contact » : la température monte, la pression ne bouge presque pas."], ["Thermodynamique", false, "Celui-là touche toute une région : la pression monte aussi.", X.type], ["Dynamique", false, "Celui-là demande une forte pression, dans une plaque qui plonge.", X.type]], "Pars de la cause."),
      ],
      correction: [{ t: `Le gris s’arrête à ${fr(b)} km : c’est la largeur de l’auréole. Un écart de 0,1 km est accepté.` }, { t: `La roche ${LT[proche]} touchait le granite. La roche ${LT[loinI]} est un schiste presque intact.` }, { t: "La chaleur du magma a transformé ses voisines : métamorphisme thermique, ou de contact." }],
    };
  },
};

/* ===== 8 : la première partie ===== */
const vf = (t, s, vrai, fbV, fbF, c) => ({ q: `Vrai ou faux ? « ${t} »`, s, c, o: [["Vrai", vrai, fbV], ["Faux", !vrai, fbF]] });
const ITEMS = [
  { q: "« Le métamorphisme de contact résulte de : »", s: "SVT, 2023, rattrapage", c: "Le métamorphisme de contact transforme des roches à l’état solide", o: [["l’augmentation de la pression et de la température.", 0, "La pression ne change presque pas autour d’un granite.", X.pression], ["l’augmentation de la pression.", 0, "La pression ne change presque pas autour d’un granite.", X.pression], ["la transformation des roches à l’état liquide.", 0, "À l’état liquide, ce serait une fusion."], ["la transformation des roches à l’état solide.", 1, "Oui : la roche cuit, elle ne fond pas."]] },
  vf("Le granite d’anatexie se forme par fusion partielle des roches métamorphiques en profondeur.", "SVT, 2025, normale", true, "Oui : c’est l’anatexie.", "Relis le mot anatexie : quelles roches fondent ?", "Vrai : le granite d’anatexie vient de la fusion partielle de roches métamorphiques"),
];
const ITEMS2 = [vf("Les roches métamorphiques conservent toujours la même composition minéralogique que leur roche mère.", "SVT, 2025, normale", false, "Des minéraux disparaissent, d’autres apparaissent.", "Oui : c’est la composition chimique qui change peu.", "Faux : les minéraux changent, la composition chimique change peu"), vf("Lors de la subduction, la lithosphère océanique subit un métamorphisme dynamique.", "SVT, 2025, normale", true, "Oui : haute pression, basse température.", "La plaque plonge vite : la pression monte, elle reste froide.", "Vrai : haute pression et basse température")];
const D22 = ["zone qui entoure le granite intrusif et résulte d’un métamorphisme de contact.", "phénomène géologique qui consiste en l’émission d’une lave visqueuse au niveau des zones de subduction.", "complexe rocheux qui présente une composition pétrographique semblable à celle de la lithosphère océanique.", "type de roches magmatiques à structure grenue.", "type de roche métamorphique à structure foliée."];
const D23 = ["Roche magmatique à structure grenue caractérisant les zones de subduction.", "Roche métamorphique à structure foliée, issue des roches argileuses.", "Roche magmatique à structure microlitique appartenant à la croûte océanique.", "Roche magmatique à structure grenue appartenant à la croûte océanique.", "Roche magmatique à structure microlitique caractérisant les zones de collision."];
const PAIRES = [["Auréole métamorphique", D22, 0, "SVT, 2022, rattrapage", "l’anneau de roches cuites autour d’un granite intrusif"], ["Granitoïdes", D22, 3, "SVT, 2022, rattrapage", "la famille du granite, à gros cristaux"], ["Gneiss", D23, 1, "SVT, 2023, rattrapage", "une argile très transformée, à lits clairs et sombres"]];
const ex8 = {
  id: "partie-un", titre: "La première partie du bac", niveau: 1, capacites: cap("6.3.1", "6.3.4", "6.4.1", "6.4.3"), erreurs: [X.def, X.pression],
  gen(h) {
    const Q = h.melange([h.pick(ITEMS), h.pick(ITEMS2)]), [n, D, i, s, p] = h.pick(PAIRES);
    return {
      enonce: "Des items de la première partie, tombés au bac SVT. Ils sont recopiés mot pour mot, avec leurs choix, dans un autre ordre.",
      questions: [...Q.map((x) => item(h, `${x.q} <i>(${x.s})</i>`, x.o)), item(h, `Associe. Quelle définition va avec « ${n} » ? <i>(${s})</i>`, D.map((t, j) => [`« ${t} »`, j === i, j === i ? `Oui : ${p}.` : "Vérifie chaque mot : l’origine, la structure, l’endroit."]))],
      correction: [...Q.map((x) => ({ t: `${x.c}.` })), { t: `${n} : « ${D[i]} » C’est ${p}.` }],
    };
  },
};

/* ===== 9 : le schéma de synthèse ===== */
const ELEM = [
  { n: "granite intrusif", p: [212, 72] }, { n: "auréole de contact", p: [294, 88] }, { n: "gneiss", p: [62, 158] }, { n: "migmatite et granite d’anatexie", p: [150, 206] },
];
const RAISON = ["Il coupe les couches : son magma est monté", "Cette bande entoure seulement le granite du haut", "Des lits réguliers, sans aucune poche fondue", "Des poches de granite dans des lits de gneiss, tout en bas"];
function coupeSynthese() {
  let s = lg([[24, 60], [90, 44], [140, 30], [180, 40], [230, 28], [270, 46], [316, 58], [316, 236], [24, 236]], { z: 1, w: 2 });
  for (let y = 84; y < 134; y += 11) s += lg([[26, y], [314, y]], { c: C.dim, w: 1 });
  for (let y = 144, i = 0; y < 234; y += 11, i++) s += lg(Array.from({ length: 25 }, (_, j) => [26 + j * 12, y + (j % 2 ? 3 : -3)]), { c: i % 2 ? C.dim : C.ink, w: i % 2 ? 1.2 : 3 });
  s += `<path d="M160 100 C152 48 270 48 264 100 C260 128 232 134 226 134 L220 182 H206 L200 134 C184 132 164 126 160 100 Z" fill="${C.line}" stroke="${C.ink}" stroke-width="1.8"/><path d="M178 98 C174 60 250 60 246 98 C244 116 224 122 220 122 L214 186 H210 L206 122 C196 120 180 114 178 98 Z" fill="${C.bg}" stroke="${C.ink}" stroke-width="2.4"/>`;
  [[192, 92], [232, 92], [212, 106]].forEach(([x, y]) => { s += croix(x, y); });
  [[112, 194, 24, 9], [196, 200, 30, 11], [250, 214, 24, 9], [118, 222, 26, 8], [186, 224, 20, 7]].forEach(([x, y, a, b]) => { s += `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${C.bg}" stroke="${C.ink}" stroke-width="1.8"/>${croix(x - 9, y)}${croix(x + 9, y)}`; });
  const fl = (x, d) => lg([[x, 150], [x + 14 * d, 150]], { w: 3 }) + lg([[x + 9 * d, 144], [x + 16 * d, 150], [x + 9 * d, 156]], { w: 3 }); s += fl(3, 1) + fl(337, -1);
  s += lg([[284, 92], [255, 102]], { w: 1.8 }); ELEM.forEach((e, i) => { s += num(e.p[0], e.p[1], String(i + 1)); }); return s;
}
const ex9 = {
  id: "synthese", titre: "Un schéma à corriger", niveau: 3, capacites: cap("6.4.5", "6.5.1", "6.5.2"), erreurs: [X.legende, X.histoire, X.granite],
  gen(h) {
    const [a, b] = h.pick([[0, 3], [1, 3], [2, 3], [0, 1], [1, 2]]), noms = ELEM.map((e) => e.n); [noms[a], noms[b]] = [noms[b], noms[a]]; const m = h.pick([a, b]);
    const pair = (i, j) => `Les noms ${i + 1} et ${j + 1}`, autres = h.melange([[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]].filter(([i, j]) => (i === m || j === m) && !(i === a && j === b))); // la question 2 dit que le nom m est faux : chaque choix le contient
    const E = ["la croûte s’épaissit", "les roches enfouies deviennent du gneiss", "le gneiss fond en partie", "du magma monte et cuit ses voisines"], ch = (o) => Maj(o.map((i) => E[i]).join(", puis "));
    return {
      enonce: `Un élève a dessiné une collision, puis il a légendé son schéma. Deux noms sont échangés.${liste(noms.map((n, i) => `<b>${i + 1}</b> : ${n}`))}`, figure: svg(244, "Une coupe de croûte épaissie, serrée par deux flèches : des roches en lits, des poches en bas, une masse claire en haut avec une bande autour, et quatre numéros", coupeSynthese()),
      questions: [
        qcm(h, "Quels noms faut-il échanger ?", [[pair(a, b), true, "Oui : les deux autres noms sont à leur place."], ...autres.map(([i, j]) => { const juste = [i, j].find((q) => q !== a && q !== b); return [pair(i, j), false, `Le nom ${juste + 1} est juste. ${RAISON[juste]}.`, X.legende]; })], "Commence par le numéro 1 : que montre le dessin à cet endroit ?"),
        qcm(h, `Quel est le vrai nom du numéro ${m + 1} ?`, ELEM.map((e, i) => [Maj(e.n), i === m, i === m ? `Oui. ${RAISON[i]}.` : `C’est le numéro ${i + 1}. ${RAISON[i]}.`, (i === 0 && m === 3) || (i === 3 && m === 0) ? X.granite : X.legende]), "Regarde le bord, la place et le dessin."),
        qcm(h, "Quel récit va avec ce schéma ?", [[ch([0, 1, 2, 3]), true, "Oui : chaque étape prépare la suivante."], [ch([0, 2, 1, 3]), false, "Le gneiss doit exister avant de fondre.", X.histoire], [ch([3, 0, 1, 2]), false, "D’où viendrait ce magma, si rien n’a encore fondu ?", X.histoire]], "Demande-toi ce qu’il faut avant chaque étape."),
      ],
      correction: [{ t: `Les noms ${a + 1} et ${b + 1} sont échangés. ${ELEM.map((e, i) => `${i + 1} : ${e.n}`).join(" ; ")}.` }, { t: `Le numéro ${m + 1} : ${RAISON[m][0].toLowerCase()}${RAISON[m].slice(1)}.` }, { t: `${ch([0, 1, 2, 3])}.` }],
    };
  },
};

/** un nombre et son unité ne se séparent jamais en fin de ligne */
const souder = (v) => (typeof v === "string" ? v.replace(/(\d) (°C|GPa|km)/g, "$1\u00a0$2") : Array.isArray(v) ? v.map(souder) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k === "figure" ? x : souder(x)])) : v);
export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8, ex9].map((e) => ({ ...e, gen: (h) => souder(e.gen(h)) }));
