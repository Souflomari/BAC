// @ts-nocheck
/**
 * Les exercices de la leçon « Le produit vectoriel » (géométrie dans l’espace, 2 sur 2, V3). Format : voir modele.js.
 *
 * Tout est calculé en entiers et en racines exactes (produit-vectoriel-outils.js : chaque produit vectoriel y est contrôlé par
 * deux produits scalaires nuls) ; un tirage est refait tant qu’un leurre égale la bonne réponse ou un autre leurre.
 * Capacités : cadre 2025, maths-sexp 2.3.1 à 2.3.4, et 2.2.6 pour les positions.
 *
 * Six gabarits, dans l’ordre du bilan : les composantes, trois points alignés ou non, le plan de trois points, l’aire,
 * un point et une droite, puis un sujet (forme de 2019 et 2023 normales).
 * Les questions d’un exercice sont à l’écran ensemble : aucune ne donne la réponse d’une autre.
 */
import { num, texco, texPlan, texrac, texq, racine, pgcd, pied, qadd, qmul, affine } from "../plans-spheres-outils.js";
import { sca, vec, norme2, planPar, val, vect, texLigne, simple, pg, aire2, distDroite } from "../produit-vectoriel-outils.js";

const D = (s) => `$${s}$`;
const F = ["PC", "SVT"];
const X = {
  milieu: "signe de la composante du milieu", ordre: "facteurs échangés", croise: "composantes multipliées sans croiser", nul: "produit vectoriel nul mal lu", demi: "le ½ de l’aire mal placé",
  base: "aire et distance confondues", penche: "distance prise sur un chemin penché", constante: "nombre seul au mauvais signe", normal: "vecteur normal confondu avec un vecteur du plan", position: "position mal lue",
  formule: "formule de la distance mal formée", pythagore: "rayon du cercle mal calculé", contact: "point de contact mal placé", depart: "point de départ oublié", signe: "un signe perdu", norme: "norme mal calculée",
};
const tirer = (h, f) => {
  for (let i = 0; i < 4000; i++) { const t = f(); if (t && t.questions.every((q) => (q.type === "qcm" ? new Set(q.options.map((o) => o.t)).size === q.options.length : q.pieges.every((p, j) => p.v !== q.reponse && q.pieges.findIndex((r) => r.v === p.v) === j)))) return t; }
  throw new Error("produit-vectoriel : aucun tirage valide");
};
const qcm = (h, q, bonne, fautes, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange([{ t: bonne, ok: true }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) });
const nb = (q, reponse, pieges, indice) => ({ type: "nombre", q, reponse, tol: { abs: 0.001 }, indice, pieges: pieges.map(([v, fb, erreur]) => ({ v, fb, erreur })) });
const plus = (A, u, t = 1) => A.map((a, i) => a + t * u[i]);
const opp = (u) => u.map((x) => -x || 0);
const pt = (h, m = 4) => [h.int(-m, m), h.int(-m, m), h.int(-m, m)];
const signes = (h, u) => u.map((x) => (x && h.int(0, 1) ? -x : x));
const zeros = (u) => u.filter((x) => !x).length, grand = (...L) => Math.max(...L.flat().map(Math.abs));
const milieuFaux = (w) => [w[0], -w[1] || 0, w[2]];
const sansCroiser = (u, v) => u.map((x, i) => x * v[i] || 0);
const NOM = (L, M) => `${L}${D(texco(M))}`;
const par = (x) => (x < 0 ? `(${x})` : String(x));
const produits = (u, v) => u.map((x, i) => `${i ? par(x) : x}\\times${par(v[i])}`).join("+");
const orthogonal = (h, n, m = 3) => { for (let i = 0; i < 400; i++) { const v = pt(h, m); if (norme2(v) && sca(v, n) === 0) return v; } return null; };
const drt = (A, u) => D(["x", "y", "z"].map((l, i) => `${l}=${affine(A[i], u[i], (s) => s, "-")}`).join("\\ ;\\ "));
/** √(n/d), exact et sans racine en bas : « 3√2/2 », « √6 », « 4 » */
const racineDe = (n, d = 1) => { const { k, m } = racine(n * d), g = pgcd(k, d); return { k: k / g, m, d: d / g }; };
const texR = (n, d = 1) => { const r = racineDe(n, d), a = r.m === 1 ? String(r.k) : `${r.k === 1 ? "" : r.k}\\sqrt{${r.m}}`; return r.d === 1 ? a : `\\dfrac{${a}}{${r.d}}`; };
const simpleR = (n, d = 1) => { const r = racineDe(n, d); return r.m < 100 && r.d < 20 && r.k < 40; };
const VAB = "\\overrightarrow{AB}", VAC = "\\overrightarrow{AC}", PV = `${VAB}\\wedge${VAC}`;
const normeTex = (w) => `\\sqrt{${w.map((x) => `${par(x)}^2`).join("+")}}`;
/** la valeur de l’équation en M, écrite : « 2×(−1) − 3 + 5 » */
const dansPlan = (P, M) => [0, 1, 2].map((i) => (P[i] ? `${P[i] < 0 ? "-" : "+"}${Math.abs(P[i]) === 1 ? "" : `${Math.abs(P[i])}\\times`}${par(M[i])}` : "")).join("").replace(/^\+/, "") + (P[3] ? `${P[3] < 0 ? "-" : "+"}${Math.abs(P[3])}` : "");
const lignesW = (u, v, w) => [0, 1, 2].map((i) => ({ tex: `${texLigne(u, v, i)}=${w[i]}`, r: ["Première rangée cachée.", "Rangée du milieu cachée : on commence par le bas.", "Troisième rangée cachée."][i] }));
const FB_MIL = "Contrôle : son produit scalaire avec le premier vecteur n’est pas nul. La ligne du milieu commence par le bas.";
const IND_W = "Cache une rangée, croise les deux autres. Puis contrôle avec deux produits scalaires.";

/* ===== 1 : les composantes ===== */
function parametre(h) {
  // forme de 2025 normale, question 3 a) : un vecteur dépend de m
  const nz = () => h.pick([-3, -2, -1, 1, 2, 3]), a = nz(), b = nz(), c = nz(), u = [a, 0, b], m0 = h.pick([-4, -3, -2, 2, 3, 4]);
  const k = (x) => (x === 1 ? "m" : x === -1 ? "-m" : `${x}m`), T = (p, q, r) => D(`(${p}\\,;\\,${q}\\,;\\,${r})`);
  if (Math.abs(a) === Math.abs(b)) return null;
  return {
    enonce: `<p>L’espace est rapporté à un repère orthonormé direct. On donne $\\vec u${texco(u)}$ et $\\vec v(0\\,;\\,m\\,;\\,${c})$, où $m$ est un nombre réel.</p>`,
    questions: [
      qcm(h, "Que vaut $\\vec u\\wedge\\vec v$ ?", T(k(-b), -a * c, k(a)), [
        [T(k(-b), a * c, k(a)), FB_MIL, X.milieu],
        [T(k(b), a * c, k(-a)), "C’est $\\vec v\\wedge\\vec u$ : l’ordre des deux vecteurs change le sens.", X.ordre],
      ], "Garde la lettre $m$ comme un nombre, et croise."),
      nb(`Pour quelle valeur de $m$ la troisième composante vaut-elle ${a * m0} ?`, m0, [[-m0, "Le signe est faux. Écris la troisième composante, en fonction de $m$.", X.signe]], "Cache la troisième rangée : tu obtiens une équation en $m$."),
    ],
    correction: [
      { tex: `0\\times${par(c)}-${par(b)}\\times m=${k(-b)}`, r: "Première rangée cachée." },
      { tex: `${b}\\times0-${par(a)}\\times${par(c)}=${-a * c}`, r: "Rangée du milieu cachée : on commence par le bas." },
      { tex: `${a}\\times m-0\\times0=${k(a)}`, r: "Troisième rangée cachée." },
      { t: `La troisième composante vaut ${a * m0} : ${a === 1 ? "" : `$${k(a)}=${a * m0}$, donc `}$m=${m0}$.` },
    ],
  };
}
const ex1 = {
  id: "composantes", titre: "Trois lignes à croiser", niveau: 1, filieres: F, capacites: ["maths-sexp 2.3.4"], erreurs: [X.milieu, X.ordre, X.croise, X.signe],
  gen: (h) => { const avecM = h.int(0, 3) === 0; return tirer(h, () => {
    if (avecM) return parametre(h);
    const u = pt(h), v = pt(h), w = vect(u, v), i = h.int(0, 2);
    if (zeros(u) + zeros(v) > 1 || !w[1] || zeros(w) || grand(w) > 20) return null;
    const [a, b] = [[1, 2], [2, 0], [0, 1]][i], N = ["première", "deuxième", "troisième"][i];
    const faux = [D(texco(milieuFaux(w))), FB_MIL, X.milieu];
    const autre = h.int(0, 2) ? [D(texco(opp(w))), "Les deux contrôles sont bons, mais tu as calculé $\\vec v\\wedge\\vec u$ : tous les signes sont changés.", X.ordre] : [D(texco(sansCroiser(u, v))), "Tu as multiplié rangée par rangée. Il faut croiser.", X.croise];
    return {
      enonce: `<p>L’espace est rapporté à un repère orthonormé direct. On donne $\\vec u${texco(u)}$ et $\\vec v${texco(v)}$.</p>`,
      questions: [
        qcm(h, `Quel calcul donne la ${N} composante de $\\vec u\\wedge\\vec v$ ?`, D(texLigne(u, v, i)), [
          [D(texLigne(v, u, i).replace(/^(.*?)\\times(.*?)-(\(-\d+\)|\d+)\\times(.*)$/, "$2\\times$1-$4\\times$3")), i === 1 ? "La ligne du milieu commence par le bas." : "Pour cette ligne, on commence par le haut, à gauche.", i === 1 ? X.milieu : X.ordre],
          [D(`${par(u[a])}\\times${par(v[a])}-${par(u[b])}\\times${par(v[b])}`), "Tu as multiplié sans croiser. Relie les nombres en diagonale.", X.croise],
        ], "Cache une rangée. Laquelle ?"),
        qcm(h, "Que vaut $\\vec u\\wedge\\vec v$ ?", D(texco(w)), [faux, autre], IND_W),
        nb("Que vaut la première composante de $\\vec v\\wedge\\vec u$ ?", -w[0], [[w[0], "C’est celle de $\\vec u\\wedge\\vec v$. Ici, les deux vecteurs sont échangés.", X.ordre]], "Que change-t-on quand on échange les deux vecteurs ?"),
      ],
      correction: [
        ...lignesW(u, v, w),
        { tex: `${produits(u, w)}=0\\quad\\text{et}\\quad ${produits(v, w)}=0`, r: "Le contrôle : deux produits scalaires nuls." },
        { t: `On échange les deux vecteurs : tous les signes changent. $\\vec v\\wedge\\vec u=${texco(opp(w))}$.` },
      ],
    };
  }); },
};

/* ===== 2 : alignés, ou pas ===== */
const ex2 = {
  id: "alignes", titre: "Trois points alignés, ou pas", niveau: 1, filieres: F, capacites: ["maths-sexp 2.3.4"], erreurs: [X.nul, X.signe, X.depart],
  gen: (h) => { const oui = h.int(0, 1) === 1; return tirer(h, () => {
    const A = pt(h, 3), u = pt(h, 3), k = h.pick([-2, -1, 2, 3]), v = u.map((x) => k * x);
    if (zeros(u) || zeros(A) > 1 || pg(u) !== 1) return null;
    const j = h.int(0, 2), l = h.int(0, 2); if (!oui) v[j] += h.pick([-2, -1, 1, 2]);
    const B = plus(A, u), C = plus(A, v), w = vect(u, v), q = h.pick([-3, -2, 2, 4].filter((x) => x !== k)), E = plus(A, u, q);
    if (sca(u, v) === 0 || grand(B, C, E) > 9 || zeros(v) || E[l] === q * u[l]) return null;
    const coord = E.map((x, i) => (i === l ? "m" : x)), n = ["première", "deuxième", "troisième"];
    // une composante au choix : elle peut être nulle sans que les points soient alignés
    const i = h.int(0, 2);
    return {
      enonce: `<p>L’espace est rapporté à un repère orthonormé direct. On donne ${NOM("A", A)}, ${NOM("B", B)} et ${NOM("C", C)}.</p>`,
      questions: [
        nb(`Que vaut la ${n[i]} composante de $${PV}$ ?`, w[i], (w[i] ? [[-w[i], i === 1 ? "Le signe est faux : la ligne du milieu commence par le bas." : "Le signe est faux : reprends l’ordre de la croix.", X.signe]] : []), "Commence par les coordonnées des deux vecteurs."),
        qcm(h, "Que peux-tu dire des trois points ?", oui ? "ils sont alignés" : "ils définissent un plan", [
          oui ? ["ils définissent un plan", "Le produit vectoriel est nul : une infinité de plans passent par ces trois points.", X.nul] : ["ils sont alignés", "Il faut que les <b>trois</b> composantes soient nulles. Calcule les autres.", X.nul],
          ["ils forment un triangle rectangle en A", "Il faudrait un produit <b>scalaire</b> nul entre les deux vecteurs.", X.nul],
        ], "Calcule les trois composantes."),
        nb(`On donne aussi E$(${coord.join("\\,;\\,")})$. Quelle valeur de $m$ met E sur la droite $(AB)$ ?`, E[l], [[q * u[l], "C’est la coordonnée de $\\overrightarrow{AE}$. Il reste à ajouter celle de A.", X.depart]], `Par quel nombre faut-il multiplier $${VAB}$ pour obtenir $\\overrightarrow{AE}$ ?`),
      ],
      correction: [
        { t: `$${VAB}${texco(u)}$ et $${VAC}${texco(v)}$.` },
        ...lignesW(u, v, w),
        { t: oui ? `Les trois composantes sont nulles : A, B et C sont alignés. On voit aussi que $${VAC}=${k === -1 ? "-" : k}${VAB}$.` : "Une composante au moins n’est pas nulle : A, B et C ne sont pas alignés, ils définissent un plan." },
        { t: `Pour E : les deux coordonnées connues donnent $\\overrightarrow{AE}=${q}${VAB}$. Donc $m=${A[l]}+${par(q)}\\times${par(u[l])}=${E[l]}$.` },
      ],
    };
  }); },
};

/* ===== 3 : le plan de trois points ===== */
const ex3 = {
  id: "plan-trois-points", titre: "Trois points, une équation", niveau: 2, filieres: F, capacites: ["maths-sexp 2.3.2"], erreurs: [X.milieu, X.normal, X.constante, X.signe],
  gen: (h) => tirer(h, () => {
    const A = pt(h, 3), u = pt(h, 3), v = pt(h, 3), w = vect(u, v), n = simple(w);
    if (!norme2(w) || !w[1] || zeros(n) > 1 || zeros(u) > 1 || zeros(v) > 1 || zeros(A) > 1 || grand(n) > 6) return null;
    const B = plus(A, u), C = plus(A, v), P = planPar(A, n), n1 = milieuFaux(n), P1 = planPar(A, n1), g = pg(w);
    if (!P[3] || Math.abs(P[3]) > 25 || grand(B, C) > 6 || P1[3] === P[3] || P1[3] === -P[3]) return null;
    const E = plus(B, v), M = plus(A, n), i = h.int(0, 2), G = [...E]; G[i] = -G[i];
    if (grand(E, M) > 9 || !G[i] || val(G, P) === 0) return null;
    return {
      enonce: `<p>L’espace est rapporté à un repère orthonormé direct. On donne ${NOM("A", A)}, ${NOM("B", B)} et ${NOM("C", C)}.</p>`,
      questions: [
        qcm(h, "Quel vecteur est normal au plan $(ABC)$ ?", D(texco(n)), [
          [D(texco(n1)), "Contrôle avec $\\overrightarrow{AB}$ : le produit scalaire n’est pas nul. La ligne du milieu commence par le bas.", X.milieu],
          [D(texco(u)), `C’est $${VAB}$ : il est couché dans le plan.`, X.normal],
        ], `Calcule $${PV}$, puis simplifie.`),
        nb(`On écrit l’équation de $(ABC)$ avec le vecteur normal de la question a) : $ax+by+cz+d=0$. Que vaut $d$ ?`, P[3], [
          [-P[3], "Remplace $x$, $y$, $z$ par les coordonnées de A : tu ne trouves pas 0.", X.constante],
          [P1[3], "Ton vecteur normal a un signe faux au milieu. Contrôle-le avec $\\overrightarrow{AB}$.", X.milieu],
        ], "Le point A doit vérifier l’équation."),
        qcm(h, "Lequel de ces points est aussi dans $(ABC)$ ?", D(texco(E)), [
          [D(texco(M)), "C’est A plus un vecteur normal : ce point est sur le mât, pas au sol.", X.normal],
          [D(texco(G)), "Avec ce point, l’équation ne donne pas 0. Refais le calcul, terme par terme.", X.signe],
        ], "Mets chaque point dans l’équation."),
      ],
      correction: [
        { t: `$${VAB}${texco(u)}$ et $${VAC}${texco(v)}$.` },
        ...lignesW(u, v, w),
        ...(g > 1 || texco(n) !== texco(w) ? [{ tex: `${texco(w)}=${g}${texco(n)}`, r: "On garde le vecteur le plus simple : il a la même direction." }] : []),
        { tex: texPlan(P), r: `A vérifie l’équation : $d=-(${produits(n, A)})=${P[3]}$. Contrôle avec B et C.` },
        { tex: `${dansPlan(P, E)}=0`, r: `Le point $${texco(E)}$ est donc dans le plan.` },
      ],
    };
  }),
};

/* ===== 4 : l’aire, puis la hauteur ===== */
const ex4 = {
  id: "aire", titre: "L’aire d’un triangle", niveau: 2, filieres: F, capacites: ["maths-sexp 2.3.1", "maths-sexp 2.3.3"], erreurs: [X.milieu, X.ordre, X.demi, X.norme, X.penche],
  gen: (h) => { const entier = h.int(0, 1) === 1; return tirer(h, () => {
    const A = pt(h, 3), u = pt(h, 3), v = pt(h, 3), w = vect(u, v), N = norme2(w), som = w.reduce((s, x) => s + Math.abs(x), 0);
    if (!N || !w[1] || zeros(u) > 1 || zeros(v) > 1 || (racineDe(N).m === 1) !== entier || !simpleR(N, 4) || !simpleR(N, norme2(u)) || !simpleR(N, 4 * norme2(u)) || grand(w) > 16) return null;
    const B = plus(A, u), C = plus(A, v), u2 = norme2(u), v2 = norme2(v);
    if (grand(B, C) > 6 || som * som === N || sca(u, v) === 0) return null;
    return {
      enonce: `<p>L’espace est rapporté à un repère orthonormé direct. On donne ${NOM("A", A)}, ${NOM("B", B)} et ${NOM("C", C)}.</p>`,
      questions: [
        qcm(h, `Que vaut $${PV}$ ?`, D(texco(w)), [
          [D(texco(milieuFaux(w))), FB_MIL, X.milieu],
          [D(texco(opp(w))), `C’est $${VAC}\\wedge${VAB}$ : l’ordre des deux vecteurs change le sens.`, X.ordre],
        ], IND_W),
        qcm(h, "Quelle est l’aire du triangle ABC ?", D(texR(N, 4)), [
          [D(texR(N)), "C’est l’aire du parallélogramme. Le triangle en est la moitié.", X.demi],
          [D(texR(som * som, 4)), "La norme n’est pas la somme des coordonnées : c’est la racine de la somme des carrés.", X.norme],
        ], "Que mesure la norme du produit vectoriel ?"),
        qcm(h, "Quelle est la distance de C à la droite $(AB)$ ?", D(texR(N, u2)), [
          [D(texR(N, 4 * u2)), "Tu as divisé l’aire du triangle par la base. C’est l’aire du <b>parallélogramme</b> qu’il faut diviser.", X.demi],
          [D(texR(v2)), "C’est AC, un chemin penché. La distance se mesure à angle droit.", X.penche],
        ], "Aire du parallélogramme = base × hauteur. Quelle est la base ?"),
      ],
      correction: [
        { t: `$${VAB}${texco(u)}$ et $${VAC}${texco(v)}$.` },
        ...lignesW(u, v, w),
        { tex: `\\lVert${PV}\\rVert=${normeTex(w)}=${texR(N)}`, r: "C’est l’aire du parallélogramme." },
        { tex: `\\text{Aire}(ABC)=\\dfrac12\\times${texR(N)}${racineDe(N, 4).d === 1 ? `=${texR(N, 4)}` : ""}`, r: "Le triangle en est la moitié." },
        { tex: `d(C,(AB))=\\dfrac{\\lVert${PV}\\rVert}{AB}=\\dfrac{${texR(N)}}{${texR(u2)}}${racineDe(u2).m === 1 && racineDe(u2).k === 1 ? "" : `=${texR(N, u2)}`}`, r: "L’aire du parallélogramme, divisée par la base AB." },
      ],
    };
  }); },
};

/* ===== 5 : un point, une droite, une sphère ===== */
const ex5 = {
  id: "point-droite", titre: "Une droite et une sphère", niveau: 2, filieres: F, capacites: ["maths-sexp 2.3.3", "maths-sexp 2.2.6"], erreurs: [X.milieu, X.ordre, X.base, X.penche, X.position],
  gen: (h) => { const cas = h.int(0, 2); return tirer(h, () => {
    const O = pt(h, 3), u = pt(h, 2), a = pt(h, 3), A = plus(O, a), w = vect(a, u), u2 = norme2(u), N = norme2(w), a2 = norme2(a);
    if (!N || !w[1] || zeros(w) > 1 || zeros(u) > 1 || zeros(a) > 1 || zeros(A) > 1 || u2 === 1 || pg(u) !== 1 || !simpleR(N, u2) || sca(a, u) === 0 || grand(A) > 6 || N % u2) return null;
    const d2 = N / u2, R2 = cas === 1 ? d2 : cas === 0 ? d2 + h.pick([1, 2, 3, 4]) : d2 - h.pick([1, 2, 3]);
    if (d2 > 30 || R2 < 1) return null;
    const NP = ["deux", "un seul", "aucun"], cmp = ["<", "=", ">"][cas];
    const VOA = "\\overrightarrow{\\Omega A}";
    return {
      enonce: `<p>L’espace est rapporté à un repère orthonormé direct. La droite $(D)$ passe par ${NOM("A", A)}, et elle est dirigée par $\\vec u${texco(u)}$. $(S)$ est la sphère de centre $\\Omega${texco(O)}$ et de rayon $${texrac(R2)}$.</p>`,
      questions: [
        qcm(h, `Que vaut $${VOA}\\wedge\\vec u$ ?`, D(texco(w)), [
          [D(texco(milieuFaux(w))), FB_MIL, X.milieu],
          [D(texco(opp(w))), "Le sens est inversé : $\\overrightarrow{\\Omega A}$ part de $\\Omega$, et il est écrit en premier.", X.ordre],
        ], IND_W),
        qcm(h, "Quelle est la distance de $\\Omega$ à $(D)$ ?", D(texR(d2)), [
          [D(texR(N)), "C’est l’aire du parallélogramme. Il reste à diviser par la base, la norme de $\\vec u$.", X.base],
          [D(texR(a2)), "C’est $\\Omega A$, un chemin penché. La distance se mesure à angle droit.", X.penche],
        ], "Aire du parallélogramme = base × hauteur."),
        qcm(h, "Combien de points communs $(D)$ et $(S)$ ont-elles ?", NP[cas], [0, 1, 2].filter((i) => i !== cas).map((i) => [NP[i], ["Deux points demandent une distance plus petite que le rayon.", "Un seul point demande une distance égale au rayon.", "Aucun point demande une distance plus grande que le rayon."][i], X.position]), "Compare la distance et le rayon."),
      ],
      correction: [
        { t: `$${VOA}${texco(a)}$ : arrivée moins départ.` },
        ...lignesW(a, u, w),
        { tex: `d(\\Omega,(D))=\\dfrac{\\lVert${VOA}\\wedge\\vec u\\rVert}{\\lVert\\vec u\\rVert}=\\dfrac{${texR(N)}}{${texR(u2)}}=${texR(d2)}`, r: "L’aire du parallélogramme, divisée par la base." },
        { t: `On compare la distance et le rayon : $${texR(d2)}${cmp}${texrac(R2)}$. ${["La droite coupe la sphère en deux points.", "La droite est tangente à la sphère : un seul point commun.", "La droite passe à côté de la sphère : aucun point commun."][cas]}` },
      ],
    };
  }); },
};

/* ===== 6 : un sujet ===== */
const NORMALES = [[1, 2, 2], [1, 2, 2], [1, 2, 2], [4, 0, 3], [2, 3, 6]];
const ex6 = {
  id: "type-bac", titre: "Un sujet, de trois points à la sphère", niveau: 3, filieres: F, capacites: ["maths-sexp 2.3.1", "maths-sexp 2.3.2", "maths-sexp 2.3.3", "maths-sexp 2.3.4", "maths-sexp 2.2.6"],
  erreurs: [X.milieu, X.ordre, X.constante, X.formule, X.contact, X.pythagore, X.demi, X.penche],
  gen: (h) => { const fin = h.int(0, 2), tangent = h.int(0, 1) === 1; return tirer(h, () => {
    const n0 = signes(h, h.melange(h.pick(NORMALES))), L = Math.sqrt(norme2(n0)), A = pt(h, 3), u = orthogonal(h, n0, 3), v = orthogonal(h, n0, 3); if (!u || !v) return null;
    const w = vect(u, v), n = simple(w), N = norme2(w); if (!N || !w[1] || zeros(u) > 1 || zeros(v) > 1 || zeros(A) > 1 || grand(w) > 24) return null;
    const B = plus(A, u), C = plus(A, v), P = planPar(A, n), g = pg(w), O = pt(h, 5), V = val(O, P), d = Math.abs(V) / L;
    if (!P[3] || Math.abs(P[3]) > 40 || grand(B, C) > 6 || !Number.isInteger(d) || d < 1 || d > 5 || zeros(O) > 1) return null;
    const { H, t } = pied(O, P), envers = O.map((x, i) => qadd(x, qmul(-n[i], t))), n1 = milieuFaux(n), P1 = planPar(A, n1), S = n.reduce((s, x) => s + Math.abs(x), 0);
    if (!P1[3] || P1[3] === P[3] || L === 7 && !H.every((x) => Number.isInteger(num(x))) || norme2(vec(O, A)) === d * d) return null;
    const R = tangent ? d : h.pick([d + 1, d + 2]), r2 = R * R - d * d;
    // la question de fin : une aire, une distance à une droite, ou deux plans parallèles
    const e = h.pick([1, 2, 3].filter((x) => x !== d)), v0 = V - P[3], u2 = norme2(u), cple = (a, b) => D(`k=${Math.max(a, b)}`) + " ou " + D(`k=${Math.min(a, b)}`);
    if (fin === 2 && g < 2) return null;
    if (fin === 1 && (!simpleR(N, u2) || !simpleR(N, 4 * u2) || sca(u, v) === 0)) return null;
    const FIN = [
      () => qcm(h, "Quelle est l’aire du triangle ABC ?", D(texR(N, 4)), [
        [D(texR(N)), "C’est l’aire du parallélogramme. Le triangle en est la moitié.", X.demi],
        [D(texR(4 * N)), "Tu as multiplié par 2 au lieu de diviser.", X.demi],
      ], "Que mesure la norme du produit vectoriel ?"),
      () => qcm(h, "Quelle est la distance de C à la droite $(AB)$ ?", D(texR(N, u2)), [
        [D(texR(N, 4 * u2)), "Tu as divisé l’aire du triangle par la base. C’est l’aire du <b>parallélogramme</b> qu’il faut diviser.", X.demi],
        [D(texR(norme2(v))), "C’est AC, un chemin penché. La distance se mesure à angle droit.", X.penche],
      ], "Aire du parallélogramme = base × hauteur."),
      () => qcm(h, `Deux plans parallèles à $(ABC)$ sont à la distance ${e} de $\\Omega$. On écrit leurs équations avec le vecteur normal $${texco(n)}$ et un nombre seul $k$. Quelles sont les deux valeurs de $k$ ?`, cple(-v0 + e * L, -v0 - e * L), [
        [cple(-v0 + e, -v0 - e), "Tu as oublié la norme du vecteur normal : elle divise, dans la formule de la distance.", X.formule],
        [cple(P[3] + e, P[3] - e), "Tu as décalé le nombre seul de $(ABC)$. Ce décalage n’est pas une distance, et il ne part pas de $\\Omega$.", X.formule],
      ], "Écris la distance de $\\Omega$ à un tel plan, avec $k$."),
    ][fin]();
    // l’équation : une fois sur deux, deux options portent le vecteur normal faux, pour que le nombre d’options ne dise rien
    const eq3 = h.int(0, 1) ? [D(texPlan([...n, -P[3]])), "Contrôle avec A : tu ne trouves pas 0. Le nombre seul a le mauvais signe.", X.constante] : [D(texPlan([...n1, -P1[3]])), "Contrôle avec A : tu ne trouves pas 0. Le nombre seul a le mauvais signe.", X.constante];
    const q = [
      ...(fin === 2 ? [] : [qcm(h, `Que vaut $${PV}$ ?`, D(texco(w)), [[D(texco(milieuFaux(w))), FB_MIL, X.milieu], [D(texco(opp(w))), `C’est $${VAC}\\wedge${VAB}$ : l’ordre des deux vecteurs change le sens.`, X.ordre]], IND_W)]),
      ...(fin === 2 ? [nb(`Le vecteur $${PV}$ est égal à $a${texco(n)}$. Que vaut $a$ ?`, g, [[-g, `Tu as calculé $${VAC}\\wedge${VAB}$ : l’ordre change le sens.`, X.ordre]], "Une seule composante suffit pour trouver $a$.")] : [qcm(h, "Quelle est une équation cartésienne du plan $(ABC)$ ?", D(texPlan(P)), [[D(texPlan(P1)), "Contrôle avec B ou C : l’un d’eux ne vérifie pas cette équation. Le signe du milieu est faux.", X.milieu], eq3], "Contrôle avec les trois points.")]),
      nb("Calculer $d(\\Omega,(ABC))$.", d, [[Math.abs(V), "Il reste à diviser par la norme du vecteur normal.", X.formule], [Math.round((Math.abs(V) / S) * 1000) / 1000, "La norme n’est pas la somme des coordonnées : c’est la racine de la somme des carrés.", X.formule]], "Mets $\\Omega$ dans l’équation du plan, puis divise par la norme du vecteur normal."),
      tangent
        ? qcm(h, "Quel est le point de contact de $(ABC)$ et de $(S)$ ?", D(texco(H)), [
          [D(texco(envers)), "Tu es parti de $\\Omega$ dans le mauvais sens : ce point n’est pas dans $(ABC)$.", X.contact],
          [D(texco(A)), "A est dans le plan, mais il n’est pas au pied de la perpendiculaire issue de $\\Omega$.", X.contact],
        ], "Cherche le pied de la perpendiculaire au plan, issue de $\\Omega$.")
        : qcm(h, "Quel est le rayon du cercle $(\\Gamma)$ ?", D(texrac(r2)), [
          [D(String(R - d)), "C’est ce qui dépasse du plan, le long de l’axe. Utilise Pythagore.", X.pythagore],
          [D(texrac(R * R + d * d)), "Ce rayon serait plus grand que celui de la sphère. L’hypoténuse est $R$.", X.pythagore],
        ], "Dans le triangle rectangle, l’hypoténuse est le rayon de la sphère."),
      FIN,
    ];
    const kk = [-v0 + e * L, -v0 - e * L].sort((a, b) => b - a);
    return {
      enonce: `<p>L’espace est rapporté à un repère orthonormé direct. On considère les points ${NOM("A", A)}, ${NOM("B", B)} et ${NOM("C", C)}, et la sphère $(S)$ de centre $\\Omega${texco(O)}$${tangent ? ", tangente au plan $(ABC)$." : ` et de rayon ${R}. Le plan $(ABC)$ coupe $(S)$ suivant un cercle $(\\Gamma)$.`}</p>`,
      questions: q,
      correction: [
        { t: `$${VAB}${texco(u)}$ et $${VAC}${texco(v)}$.` },
        ...lignesW(u, v, w),
        ...(g > 1 ? [{ tex: `${PV}=${g}${texco(n)}`, r: "On garde le vecteur le plus simple pour l’équation." }] : []),
        { tex: texPlan(P), r: "A, B et C vérifient cette équation." },
        { tex: `d(\\Omega,(ABC))=\\dfrac{|${dansPlan(P, O)}|}{${L}}=\\dfrac{${Math.abs(V)}}{${L}}=${d}`, r: "On met $\\Omega$ dans l’équation, puis on divise par la norme." },
        tangent
          ? { t: `On part de $\\Omega$, dans la direction du vecteur normal, jusqu’au plan : $${V}+${L * L}t=0$, donc $t=${texq(t)}$. Le point de contact est $${texco(H)}$.` }
          : { tex: `r=\\sqrt{${R}^2-${d}^2}=${texrac(r2)}`, r: "Pythagore, avec $R$ pour hypoténuse." },
        fin === 0 ? { tex: `\\text{Aire}(ABC)=\\dfrac12\\lVert${PV}\\rVert=\\dfrac12\\times${texR(N)}${racineDe(N, 4).d === 1 ? `=${texR(N, 4)}` : ""}`, r: "La moitié du parallélogramme." }
          : fin === 1 ? { tex: `d(C,(AB))=\\dfrac{\\lVert${PV}\\rVert}{AB}=\\dfrac{${texR(N)}}{${texR(u2)}}=${texR(N, u2)}`, r: "L’aire du parallélogramme, divisée par la base AB." }
            : { t: `La distance de $\\Omega$ à un tel plan est $\\dfrac{|${v0}+k|}{${L}}=${e}$. Donc $${v0}+k=${e * L}$ ou $${v0}+k=-${e * L}$ : $k=${kk[0]}$ ou $k=${kk[1]}$.` },
      ],
    };
  }); },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6];
