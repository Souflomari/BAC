// @ts-nocheck
/**
 * Les exercices de la leçon « Plans et sphères » (géométrie dans l’espace, 1 sur 2, V3). Format : voir modele.js.
 *
 * Tout est calculé en entiers et en fractions exactes (plans-spheres-outils.js) ; un tirage est refait tant qu’un leurre
 * égale la bonne réponse ou un autre leurre. Le vecteur normal est toujours donné ou lu : le produit vectoriel est la leçon
 * suivante. Capacités : cadre 2025, maths-sexp 2.1.1 à 2.2.6 (sans 2.1.4 et suivantes).
 *
 * Sept gabarits, dans l’ordre de la leçon : vecteurs orthogonaux, équation d’un plan, droite et plan, sphère, plan et
 * sphère, droite et sphère, puis un sujet (forme de 2024 normale, de 2018 rattrapage, ou de 2023 rattrapage).
 * Les questions d’un exercice sont à l’écran ensemble : aucune ne donne la réponse d’une autre.
 */
import {
  sca, norme2, vec, planPar, val, distPlan, pied, num, sphereDe, texq, texco, texPlan, texDroite, texSphere, texDev, texrac, affine, srac, qadd, qmul,
} from "../plans-spheres-outils.js";

const D = (s) => `$${s}$`;
const F = ["PC", "SVT"];
const X = {
  signe: "un signe perdu", vecteur: "le produit scalaire pris pour un vecteur", normal: "vecteur normal confondu avec le point ou un autre vecteur", echange: "point et direction échangés",
  unT: "une valeur de t oubliée ou inventée", donne: "la distance prise jusqu’au point donné", formule: "formule de la distance mal formée", centreRayon: "centre ou rayon mal lu",
  diametre: "diamètre et centre confondus", pythagore: "rayon du cercle mal calculé", centreCercle: "centre du cercle mal placé", commun: "un seul plan vérifié",
  depart: "départ oublié ou mauvais point de départ", constante: "terme constant oublié",
};
const tirer = (h, f) => {
  for (let i = 0; i < 900; i++) { const t = f(); if (t && t.questions.every((q) => q.type !== "qcm" || new Set(q.options.map((o) => o.t)).size === q.options.length) && t.questions.every((q) => q.type !== "nombre" || q.pieges.every((p, j) => p.v !== q.reponse && q.pieges.findIndex((r) => r.v === p.v) === j))) return t; }
  throw new Error("plans-spheres : aucun tirage valide");
};
const qcm = (h, q, bonne, fautes, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange([{ t: bonne, ok: true }, ...fautes.map(([t, fb, erreur]) => ({ t, fb, erreur }))]) });
const nb = (q, reponse, pieges, indice) => ({ type: "nombre", q, reponse, tol: { abs: 0.001 }, indice, pieges: pieges.map(([v, fb, erreur]) => ({ v, fb, erreur })) });
const plus = (A, u, t) => A.map((a, i) => a + t * u[i]);
const opp = (u) => u.map((x) => -x);
const pt = (h, m = 4) => [h.int(-m, m), h.int(-m, m), h.int(-m, m)];
const signes = (h, u) => u.map((x) => (x && h.int(0, 1) ? -x : x));
/** une normale de longueur entière, à l’ordre et aux signes près ; (2 ; 3 ; 6) mettrait les points en septièmes */
const NORMALES = [[1, 2, 2], [1, 2, 2], [4, 0, 3]];
const normale = (h) => signes(h, h.melange(h.pick(NORMALES)));
/** une droite qui passe par l’origine : point et direction échangés y donnent la même droite */
const colin = (u, v) => sca(u, v) ** 2 === norme2(u) * norme2(v);
const NOM = (L, M) => `${L}${D(texco(M))}`;
const somme = (n) => Math.abs(n.reduce((s, x) => s + Math.abs(x), 0));
const par = (x) => (x < 0 ? `(${x})` : String(x));
const produits = (u, v) => u.map((x, i) => `${i ? par(x) : x}\\times${par(v[i])}`).join("+");
/** un vecteur entier orthogonal à n, non nul, petit */
const orthogonal = (h, n, m = 3) => { for (let i = 0; i < 400; i++) { const v = pt(h, m); if (norme2(v) && sca(v, n) === 0) return v; } return null; };
const drt = (A, u) => D(["x", "y", "z"].map((l, i) => `${l}=${affine(A[i], u[i], (s) => s, "-")}`).join("\\ ;\\ "));
/** la valeur de l’équation en M, écrite : « 2×(−1) − 3 + 5 » */
const dansPlan = (P, M) => ["", "", ""].map((_, i) => (P[i] ? `${P[i] < 0 ? "-" : "+"}${Math.abs(P[i]) === 1 ? "" : `${Math.abs(P[i])}\\times`}${Math.abs(P[i]) === 1 ? (num(M[i]) < 0 ? `(${texq(M[i])})` : texq(M[i])) : (num(M[i]) < 0 ? `(${texq(M[i])})` : texq(M[i]))}` : "")).join("").replace(/^\+/, "") + (P[3] ? `${P[3] < 0 ? "-" : "+"}${Math.abs(P[3])}` : "");

/* ---------- la figure : la vue de côté, dans le plan qui contient l’axe (Δ) et un point du bord ---------- */
const INK = "var(--color-text-primary)", DIM = "var(--color-text-tertiary)", BASE = "var(--color-surface-base)";
function cote(R, d, cercle) {
  const k = 100 / R, cx = 150, cy = 140, x = cx + k * d, y = cercle ? cy - k * Math.sqrt(R * R - d * d) : cy;
  const t = (a, b, s, anc = "middle") => `<text x="${a.toFixed(1)}" y="${b.toFixed(1)}" text-anchor="${anc}" font-size="20" fill="${INK}" stroke="${BASE}" stroke-width="5" paint-order="stroke">${s}</text>`;
  const li = (a, b, c, e, w, col, ds = "") => `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${c.toFixed(1)}" y2="${e.toFixed(1)}" stroke="${col}" stroke-width="${w}"${ds ? ` stroke-dasharray="${ds}"` : ""}/>`;
  const pnt = (a, b) => `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="5" fill="${INK}"/>`;
  return `<svg viewBox="0 0 360 280" role="img" aria-label="La sphère et le plan vus de côté : le plan est un trait vertical${cercle ? ", qui coupe le cercle" : ", qui touche le cercle"}"><circle cx="${cx}" cy="${cy}" r="100" fill="none" stroke="${INK}" stroke-width="3"/>${li(20, cy, 340, cy, 2, DIM, "7 6")}${li(x, 20, x, 262, 3, INK)}${cercle ? li(cx, cy, x, y, 3, INK) : ""}${pnt(cx, cy)}${t(cx - 14, cy + 28, "Ω")}${t(332, cy - 10, "(Δ)", "end")}${t(x - 8, 34, "(P)", "end")}${cercle ? pnt(x, y) + t(x + 12, y - 8, "M", "start") : ""}</svg>`;
}

/* ===== 1 : le produit scalaire et l’angle droit ===== */
const ex1 = {
  id: "orthogonaux", titre: "Deux vecteurs et leur angle", niveau: 1, filieres: F, capacites: ["maths-sexp 2.1.1", "maths-sexp 2.1.2", "maths-sexp 2.1.3"],
  erreurs: [X.signe, X.vecteur, "sommes et produits échangés", "signe et angle mal reliés"],
  gen: (h) => { const droit = h.int(0, 2) === 0; return tirer(h, () => {
    const u = pt(h), v = droit ? orthogonal(h, u, 4) : pt(h);
    if (!v || u.includes(0) || v.filter((x) => !x).length > 1 || !u.some((x) => x < 0)) return null;
    const p = sca(u, v), faux = u.reduce((s, x, i) => s + Math.abs(x * v[i]), 0);
    if (faux === p || Math.abs(p) > 25 || p * p >= norme2(u) * norme2(v) || (p === 0) !== droit || u.reduce((s, x, i) => s * (x + v[i]), 1) === p) return null;
    // w(a ; b ; m) orthogonal à u : m entier non nul
    const m = h.pick([-4, -3, -2, 2, 3, 4]), a = h.int(-3, 3), rest = -(u[0] * a + u[2] * m);
    if (rest % u[1] || !(rest / u[1]) || Math.abs(rest / u[1]) > 6 || !a) return null;
    const b = rest / u[1], ang = p > 0 ? 0 : p < 0 ? 1 : 2, A = ["aigu", "obtus", "droit"];
    const fb = ["Un angle aigu donne un produit scalaire positif.", "Un angle obtus donne un produit scalaire négatif.", "Un angle droit donne un produit scalaire nul."];
    return {
      enonce: `<p>Dans un repère orthonormé, on donne $\\vec u${texco(u)}$ et $\\vec v${texco(v)}$.</p>`,
      questions: [
        qcm(h, "Quelle ligne calcule $\\vec u\\cdot\\vec v$ ?", D(produits(u, v)), [
          [u.map((x, i) => D(`${i ? "" : "("}${x}\\times${par(v[i])}${i < 2 ? "\\,;" : ")"}`)).join(" "), "Il manque l’addition. Un produit scalaire est un nombre, pas un vecteur.", X.vecteur],
          [D(u.map((x, i) => `(${x}+${par(v[i])})`).join("\\times")), "On multiplie les coordonnées de même nom, puis on ajoute. Pas l’inverse.", "sommes et produits échangés"],
        ]),
        nb("Que vaut $\\vec u\\cdot\\vec v$ ?", p, [[faux, "Tu as perdu un signe moins : un produit de deux nombres de signes contraires est négatif.", X.signe], [-p, "Reprends le signe de chaque produit, puis ajoute.", X.signe]].filter(([w]) => w !== p), "Calcule les trois produits à part, avec leur signe."),
        qcm(h, "Comment est l’angle entre $\\vec u$ et $\\vec v$ ?", A[ang], [0, 1, 2].filter((i) => i !== ang).map((i) => [A[i], fb[i], "signe et angle mal reliés"]), "Regarde le signe du produit scalaire."),
        nb(`On cherche $m$ pour que $\\vec w(${a}\\,;\\,${b}\\,;\\,m)$ soit orthogonal à $\\vec u$. Que vaut $m$ ?`, m, [[-m, "Le signe de $m$ est faux. Remplace dans le produit scalaire : il doit donner 0.", X.signe]], "Écris $\\vec u\\cdot\\vec w=0$ : c’est une équation en $m$."),
      ],
      correction: [
        { tex: `\\vec u\\cdot\\vec v=${produits(u, v)}=${p}`, r: "On multiplie colonne par colonne, puis on ajoute." },
        { t: `Le produit scalaire est ${p > 0 ? "positif" : p < 0 ? "négatif" : "nul"} : l’angle est ${A[ang]}${p ? "" : ", les vecteurs sont orthogonaux"}.` },
        { tex: `\\vec u\\cdot\\vec w=${produits(u.slice(0, 2), [a, b])}${u[2] < 0 ? "-" : "+"}${Math.abs(u[2]) === 1 ? "" : Math.abs(u[2])}m=0`, r: "Orthogonaux : le produit scalaire est nul." },
        { tex: `m=${m}`, r: `Car $${u[0] * a + u[1] * b}${u[2] < 0 ? "-" : "+"}${Math.abs(u[2]) === 1 ? "" : Math.abs(u[2])}m=0$.` },
      ],
    };
  }); },
};

/* ===== 2 : l’équation d’un plan ===== */
const ex2 = {
  id: "plan", titre: "Un plan, un point, une normale", niveau: 1, filieres: F, capacites: ["maths-sexp 2.2.1", "maths-sexp 2.1.3"], erreurs: [X.signe, X.normal],
  gen: (h) => tirer(h, () => {
    const A = pt(h, 3), n = signes(h, h.melange(h.pick([[1, 2, 2], [1, 1, 2], [2, 3, 1], [3, 1, 2]]))), P = planPar(A, n);
    if (!P[3] || A.filter((x) => !x).length > 1 || !norme2(A) || Math.abs(P[3]) > 20) return null;
    const v = orthogonal(h, n), E = v && plus(A, v, 1);
    const g1 = E && [...E], g2 = v && plus(A, n, 1); if (!E || num(val(A, [...A, P[3]])) === 0 || !norme2(plus(A, n, 1))) return null;
    // hors du plan : un point qui convient avec un signe faux dans l’équation, et un point du mât
    const i = h.int(0, 2); g1[i] = -g1[i];
    if (!val(g1, P) || Math.max(...E.map(Math.abs), ...g1.map(Math.abs), ...g2.map(Math.abs)) > 7) return null;
    // un second plan, à terme manquant : sa normale
    const a = h.pick([2, 3, 4, 5]), c = h.pick([-3, -2, -1]), d = h.pick([4, 5, 6, 7]), k = h.int(0, 2), n2 = k === 0 ? [0, a, c] : k === 1 ? [a, 0, c] : [a, c, 0], reste = [a, c, d];
    const colle = k === 2 ? [0, a, c] : [a, c, 0], L = ["x", "y", "z"][k];
    return {
      enonce: `<p>Le plan $(P)$ passe par ${NOM("A", A)}. Il a pour vecteur normal $\\vec n${texco(n)}$.</p>`,
      questions: [
        qcm(h, "Quelle est une équation cartésienne de $(P)$ ?", D(texPlan(P)), [
          [D(texPlan([...n, -P[3]])), "Remplace $x$, $y$, $z$ par les coordonnées de A : tu ne trouves pas 0. Le nombre seul a le mauvais signe.", X.signe],
          [D(texPlan([...A, P[3]])), "Les nombres devant $x$, $y$, $z$ sont ceux du vecteur normal, pas ceux du point.", X.normal],
        ], "Contrôle chaque équation avec le point A."),
        qcm(h, "Lequel de ces points est dans $(P)$ ?", D(texco(E)), [
          [D(texco(g1)), "Un signe est perdu : avec ce point, l’équation ne donne pas 0. Refais le calcul, terme par terme.", X.signe],
          [D(texco(g2)), "Ce point est A plus $\\vec n$ : il est sur le mât, pas au sol.", X.normal],
        ], "Un point est dans le plan quand ses coordonnées vérifient l’équation."),
        qcm(h, `Un autre plan a pour équation $${texPlan([...n2, d])}$. Quel vecteur lui est normal ?`, D(texco(n2)), [
          [D(texco(reste)), `Il n’y a pas de $${L}$ dans l’équation, et ${d} n’est devant aucune lettre.`, X.normal],
          [D(texco(colle)), `Le 0 n’est pas à sa place : c’est $${L}$ qui manque.`, X.normal],
        ], `Quel nombre est devant $${L}$ ?`),
      ],
      correction: [
        { tex: `\\overrightarrow{AM}\\cdot\\vec n=0`, r: "M est dans le plan quand $\\overrightarrow{AM}$ est orthogonal à $\\vec n$." },
        { tex: texPlan(P), r: `Le nombre seul vaut $-(${produits(n, A)})=${P[3]}$.` },
        { tex: `${dansPlan(P, E)}=0`, r: `Le point $${texco(E)}$ est donc dans $(P)$.` },
        { t: `Pour l’autre plan, on lit les nombres devant $x$, $y$, $z$, avec 0 pour la lettre absente : $${texco(n2)}$.` },
      ],
    };
  }),
};

/* ===== 3 : la droite perpendiculaire à un plan, et son pied ===== */
const ex3 = {
  id: "droite-et-plan", titre: "Du point au plan", niveau: 2, filieres: F, capacites: ["maths-sexp 2.2.2"], erreurs: [X.echange, X.normal, X.signe, X.depart],
  gen: (h) => tirer(h, () => {
    const demi = h.int(0, 3) === 0, n = demi ? signes(h, h.melange([1, 1, 0])) : signes(h, h.melange(h.pick([[1, 2, 2], [1, 1, 1], [1, 1, 2]])));
    const C = pt(h, 5), t = demi ? h.pick([-1.5, -0.5, 0.5, 1.5]) : h.pick([-2, -1, 1, 2]), P = [...n, -sca(n, C) - t * norme2(n)];
    if (C.filter((x) => !x).length > 1 || !P[3] || Math.abs(P[3]) > 20 || !norme2(C) || colin(C, n)) return null;
    const { H } = pied(C, P);
    const autre = C.map((c, i) => num(c) - t * n[i]), fr2 = (x) => (Number.isInteger(x) ? x : [Math.round(2 * x), 2]);
    const v = orthogonal(h, n, 2); if (!v) return null;
    const seul = n.map((x) => fr2(t * x)); if (num(val(seul, P)) === 0) return null;
    return {
      enonce: `<p>On donne le point ${NOM("C", C)} et le plan $(P)$ d’équation $${texPlan(P)}$. La droite $(\\Delta)$ passe par C et elle est perpendiculaire à $(P)$.</p>`,
      questions: [
        qcm(h, "Quelle est une représentation paramétrique de $(\\Delta)$, avec $t\\in\\mathbb R$ ?", drt(C, n), [
          [drt(n, C), "Le point et la direction sont échangés : pour $t=0$, tu dois être en C.", X.echange],
          [drt(C, v), "Cette direction est orthogonale à la normale : la droite serait parallèle au plan.", X.normal],
        ], "Où es-tu quand $t=0$ ? Dans quelle direction pars-tu ?"),
        nb("Vérifie d’abord ta réponse à la question a). Dans cette représentation, pour quelle valeur de $t$ la droite $(\\Delta)$ perce-t-elle $(P)$ ?", t, [[-t, "Le signe est faux. Remplace dans l’équation du plan : tu dois trouver 0.", X.signe]], "Remplace $x$, $y$, $z$ dans l’équation du plan."),
        qcm(h, "Quelles sont les coordonnées du point où $(\\Delta)$ perce $(P)$ ?", D(texco(H)), [
          [D(texco(autre.map(fr2))), "Tu es parti de C dans le mauvais sens. Ce point n’est pas dans $(P)$.", X.signe],
          [D(texco(seul)), "C’est $t$ fois $\\vec n$, sans le départ. On part de C.", X.depart],
        ], "Reporte $t$ dans les trois lignes, puis contrôle dans l’équation du plan."),
      ],
      correction: [
        { tex: texDroite(C, n), r: "Départ C, direction : le vecteur normal lu dans l’équation." },
        { tex: `${n.map((a, i) => (a ? `${a < 0 ? "-" : "+"}${Math.abs(a) === 1 ? "" : Math.abs(a)}(${affine(C[i], n[i], (x) => x, "-")})` : "")).join("").replace(/^\+/, "")}${P[3] < 0 ? "-" : "+"}${Math.abs(P[3])}=0`, r: "On remplace $x$, $y$, $z$ dans l’équation du plan." },
        { tex: `${val(C, P)}+${norme2(n)}t=0`, r: "On développe, puis on range." },
        { tex: `t=${texq(fr2(t))}`, r: "La valeur de $t$ au point où la droite perce le plan." },
        { t: `On reporte : le point est $${texco(H)}$. C’est aussi le point de $(P)$ le plus proche de C.` },
      ],
    };
  }),
};

/* ===== 4 : la sphère, dans les deux sens ===== */
const ex4 = {
  id: "sphere", titre: "L’équation d’une sphère", niveau: 2, filieres: F, capacites: ["maths-sexp 2.2.3", "maths-sexp 2.2.4", "maths-sexp 2.2.5"], erreurs: [X.centreRayon, X.diametre],
  gen: (h) => tirer(h, () => {
    const O = pt(h, 4), R = h.int(2, 5), k = O.map((x) => -2 * x), d = norme2(O) - R * R;
    if (O.filter((x) => !x).length > 1 || !d || !norme2(O)) return null;
    // le nombre seul change : sphère, un point, ou rien
    const cas = h.int(0, 2), d2 = norme2(O) + (cas === 0 ? -h.pick([1, 4, 9]) : cas === 1 ? 0 : h.pick([1, 3, 4])), N = ["une sphère", "un seul point", "aucun point"], r2 = norme2(O) - d2;
    if (d2 === d || !d2) return null;
    // une sphère de diamètre [AB] : A = I − w, B = I + w
    const I = pt(h, 3), w = pt(h, 2), A = plus(I, w, -1), B = plus(I, w, 1); if (norme2(w) < 2 || w.includes(0) || I.filter((x) => !x).length > 1) return null;
    return {
      enonce: `<p>$(S)$ est l’ensemble des points $M(x\\,;\\,y\\,;\\,z)$ de l’espace tels que $${texDev([...k, d])}$. C’est une sphère.</p>`,
      questions: [
        qcm(h, "Quel est le centre de $(S)$ ?", D(texco(O)), [
          [D(texco(opp(O))), "Tu as pris la moitié, mais pas le signe opposé. Cherche ce qui annule chaque carré.", X.centreRayon],
          [D(texco(k)), "Ce sont les nombres devant $x$, $y$, $z$. Il faut en prendre la moitié, et changer le signe.", X.centreRayon],
        ], "Complète les trois carrés."),
        nb("Quel est le rayon de $(S)$ ?", R, [[R * R, "C’est $R^2$. Il reste la racine.", X.centreRayon], [Math.round(Math.sqrt(Math.max(0, norme2(O) + d)) * 1000) / 1000, "Le nombre seul change de signe quand il passe à droite.", X.centreRayon]].filter(([v]) => v !== R && v > 0), "Chaque carré complété ajoute un nombre : passe-les tous à droite."),
        qcm(h, `On remplace le nombre seul, $${d}$, par $${d2}$. Que devient l’ensemble ?`, N[cas], [0, 1, 2].filter((i) => i !== cas).map((i) => [N[i], ["Une sphère demande un nombre positif à droite, une fois les carrés complétés.", "Un seul point demande 0 à droite, une fois les carrés complétés.", "Un ensemble vide demande un nombre négatif à droite, une fois les carrés complétés."][i], X.centreRayon]), "Complète encore les carrés, et regarde le signe du nombre à droite."),
        qcm(h, `On donne aussi ${NOM("A", A)} et ${NOM("B", B)}. Quelle est une équation de l’ensemble des points $M$ tels que $\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$ ?`, D(texSphere(I, norme2(w))), [
          [D(texSphere(I, 4 * norme2(w))), "Tu as pris $AB^2$ pour $R^2$. AB est le diamètre : le rayon est AB/2.", X.diametre],
          [D(texSphere(A, 4 * norme2(w))), "Cette sphère a pour centre A et elle passe par B. Le centre est le milieu de $[AB]$.", X.diametre],
        ], "De $M$, on voit $[AB]$ à angle droit : c’est une sphère. Où est son centre ? Quel est son rayon ?"),
      ],
      correction: [
        { tex: texSphere(O, `${norme2(O)}${-d < 0 ? "-" : "+"}${Math.abs(d)}`).replace(/=(\d+)([+-]\d+)$/, "=$1$2"), r: `On complète les carrés : ils ajoutent $${O.filter((x) => x).map((x) => x * x).join("+")}=${norme2(O)}$.` },
        { t: `Donc le centre est $${texco(O)}$, et $R^2=${R * R}$, d’où $R=${R}$.` },
        { t: `Avec $${d2}$, le nombre à droite devient $${norme2(O)}${-d2 < 0 ? "-" : "+"}${Math.abs(d2)}=${r2}$ : l’ensemble est ${cas === 2 ? "vide" : N[cas]}.` },
        { t: `$\\overrightarrow{MA}\\cdot\\overrightarrow{MB}=0$ : c’est la sphère de diamètre $[AB]$. Son centre est le milieu, $${texco(I)}$.` },
        { tex: texSphere(I, norme2(w)), r: `$AB^2=${4 * norme2(w)}$, donc $R^2=AB^2/4=${norme2(w)}$.` },
      ],
    };
  }),
};

/** Ω, un plan à la distance entière d, H, et un point A du plan, autre que H, à distance entière ou non */
function planEtSphere(h, d) {
  const n = normale(h), L = Math.sqrt(norme2(n)), O = pt(h, 3), s = h.pick([-1, 1]);
  const P = [...n, -sca(n, O) + s * d * L], { H, t } = pied(O, P);
  if (!P[3] || Math.abs(P[3]) > 40 || O.filter((x) => !x).length > 1) return null;
  // un point entier du plan
  for (let i = 0; i < 60; i++) { const A = pt(h, 6); if (val(A, P) === 0 && norme2(vec(O, A)) !== d * d && !A.every((x) => !x)) return { n, L, O, P, H, t, A, h: d * L, v: num(val(O, P)) }; }
  return null;
}
/** le point atteint en partant de Ω dans le mauvais sens : aussi loin que H, de l’autre côté */
const envers = ({ O, n, t }) => O.map((x, i) => qadd(x, qmul(-n[i], t)));
const fauxDist = (G, d) => [[G.h, `Il reste à diviser par la norme de $\\vec n$, qui vaut ${G.L}.`, X.formule], [-d, "Une distance n’est jamais négative.", X.formule], [Math.round((G.h / somme(G.n)) * 1000) / 1000, "La norme n’est pas la somme des coordonnées : c’est la racine de la somme des carrés.", X.formule]];

/* ===== 5 : un plan et une sphère ===== */
const ex5 = {
  id: "plan-et-sphere", titre: "Un plan et une sphère", niveau: 2, filieres: F, capacites: ["maths-sexp 2.2.6"], erreurs: [X.donne, X.formule, X.pythagore, X.centreCercle, X.signe, "position mal lue"],
  gen: (h) => tirer(h, () => {
    const cercle = h.int(0, 1) === 1, [R, d] = cercle ? h.pick([[5, 3], [5, 4], [3, 1], [3, 2], [4, 2]]) : h.pick([[3, 3], [2, 2], [4, 4], [3, 2], [5, 3], [2, 3], [3, 4]]), G = planEtSphere(h, d);
    if (!G || R === d && cercle) return null;
    const { O, P, H, A } = G, r2 = R * R - d * d;
    // jamais Ω comme leurre : il est dans l’énoncé, et la réponse serait le seul point nouveau
    const leurre = [D(texco(envers(G))), "Le signe de $t$ est faux : ce point n’est pas dans $(P)$.", X.signe];
    const POS = ["une infinité : un cercle", "un seul point", "aucun"], pos = d < R ? 0 : d === R ? 1 : 2;
    const q = [nb("Quelle est la distance de $\\Omega$ à $(P)$ ?", d, fauxDist(G, d), "Mets $\\Omega$ dans l’équation du plan, puis divise par la norme de $\\vec n$.")];
    if (cercle) {
      q.push(qcm(h, "Quel est le rayon de ce cercle ?", D(texrac(r2)), [
        [D(String(R - d)), "C’est ce qui dépasse du plan, le long de l’axe. Utilise Pythagore.", X.pythagore],
        [D(texrac(R * R + d * d)), "Ce rayon serait plus grand que celui de la sphère. L’hypoténuse est $R$.", X.pythagore],
      ], "Dans le triangle rectangle, l’hypoténuse est le rayon de la sphère."));
      q.push(qcm(h, "Quel est le centre de ce cercle ?", D(texco(H)), [
        [D(texco(A)), "Ce point est dans le plan, mais il n’est pas au pied de la perpendiculaire issue de $\\Omega$.", X.centreCercle],
        leurre,
      ], "Cherche le point du plan le plus proche de $\\Omega$."));
    } else {
      q.push(qcm(h, "Combien de points communs $(P)$ et $(S)$ ont-ils ?", POS[pos], [0, 1, 2].filter((i) => i !== pos).map((i) => [POS[i], ["Il y a un cercle quand la distance est plus petite que $R$.", "Il y a un seul point quand la distance est égale à $R$.", "Il n’y a aucun point quand la distance est plus grande que $R$."][i], "position mal lue"]), "Compare la distance et le rayon."));
      q.push(qcm(h, "Quel est le point de $(P)$ le plus proche de $\\Omega$ ?", D(texco(H)), [
        [D(texco(A)), "Ce point est dans le plan, mais un autre est plus proche.", X.donne],
        leurre,
      ], "C’est le pied de la perpendiculaire au plan, issue de $\\Omega$."));
    }
    const cmp = d < R ? "<" : d === R ? "=" : ">";
    return {
      enonce: `<p>$(S)$ est la sphère de centre ${`$\\Omega${texco(O)}$`} et de rayon ${R}. Le plan $(P)$ a pour équation $${texPlan(P)}$. Il passe par ${NOM("A", A)}.${cercle ? " Il coupe $(S)$ suivant un cercle." : ""}</p>`,
      questions: q,
      correction: [
        { tex: `d(\\Omega,(P))=\\dfrac{|${dansPlan(P, O)}|}{\\sqrt{${G.n.filter((x) => x).map((x) => x * x).join("+")}}}=\\dfrac{${G.h}}{${G.L}}=${d}`, r: "On met $\\Omega$ dans l’équation du plan, puis on divise par la norme de $\\vec n$." },
        { t: cercle ? `$d(\\Omega,(P))=${d}$ est plus petite que $R=${R}$ : c’est bien un cercle.` : `On compare : $${d}${cmp}${R}$. ${pos === 0 ? "Le plan coupe la sphère suivant un cercle." : pos === 1 ? "Le plan est tangent à la sphère." : "Le plan passe à côté de la sphère."}` },
        ...(cercle ? [{ tex: `r=\\sqrt{${R}^2-${d}^2}=${texrac(r2)}`, r: "Pythagore : $R$ est l’hypoténuse." }] : []),
        { t: `On part de $\\Omega$, dans la direction de $\\vec n$. On remplace dans l’équation de $(P)$ : $${G.v}+${G.L * G.L}t=0$, donc $t=${texq(G.t)}$. On trouve $${texco(H)}$.` },
      ],
    };
  }),
};

/* ===== 6 : une droite et une sphère ===== */
const ex6 = {
  id: "droite-et-sphere", titre: "Une droite et une sphère", niveau: 2, filieres: F, capacites: ["maths-sexp 2.2.6"], erreurs: [X.unT, X.centreRayon, X.signe, X.constante],
  gen: (h) => tirer(h, () => {
    const O = h.int(0, 1) ? [0, 0, 0] : pt(h, 2), w = signes(h, h.melange(h.pick([[1, 2, 2], [1, 2, 2], [0, 3, 4], [2, 0, 0], [2, 4, 4]]))), W = norme2(w), u = orthogonal(h, w, 2);
    if (!u || norme2(u) > 6) return null;
    const cas = h.int(0, 2), s = h.pick([1, 2]), a = norme2(u), R2 = cas === 0 ? W + a * s * s : cas === 1 ? W : W - h.pick([1, 2, 3]), A = plus(O, w, 1), c = R2 - W;
    const N = ["deux", "un seul", "aucun"], eq = (x) => D(`${a === 1 ? "" : a}t^2=${x}`);
    if (A.filter((x) => !x).length > 1) return null;
    const fautes = [[eq(R2), `Il manque les termes sans $t$ : ils font ${W}, et ils passent à droite.`, X.constante], c ? [eq(-c), `Le ${R2} reste à droite et le ${W} y passe : c’est ${R2} − ${W}, pas l’inverse.`, X.signe] : [eq(R2 + W), `Le ${W} change de signe en passant à droite.`, X.signe]];
    return {
      enonce: `<p>$(S)$ est la sphère d’équation $${texSphere(O, R2)}$, de centre $\\Omega$. La droite $(D)$ a pour représentation paramétrique ${drt(A, u)}, avec $t\\in\\mathbb R$.</p>`,
      questions: [
        qcm(h, "On remplace $x$, $y$, $z$ dans l’équation de $(S)$. Quelle équation en $t$ obtient-on ?", eq(c), fautes, "Développe les trois carrés : les termes en $t$ s’en vont."),
        qcm(h, "Combien de points communs $(D)$ et $(S)$ ont-elles ?", N[cas], [0, 1, 2].filter((i) => i !== cas).map((i) => [N[i], ["Deux points demandent deux valeurs de $t$ : il faut $t^2$ strictement positif.", "Un seul point demande une seule valeur de $t$ : il faut $t^2=0$.", "Il n’y a aucun point quand $t^2$ devrait être négatif."][i], X.unT]), "Combien de valeurs de $t$ conviennent ?"),
        nb("On garde le centre $\\Omega$. Quel rayon faut-il pour que $(D)$ soit tangente à la sphère ?", Math.sqrt(W), [[W, "C’est le carré du rayon. Il reste la racine.", X.centreRayon]], "Tangente : l’équation en $t$ n’a qu’une solution, $t=0$."),
      ],
      correction: [
        { tex: `${["x", "y", "z"].map((_, i) => { const p = w[i], k = u[i]; return k ? `(${affine(p, k, (x) => x, "-")})^2`.replace("(t)", "t") : `${p < 0 ? `(${p})` : p}^2`; }).join("+")}=${R2}`, r: "On remplace $x$, $y$, $z$ dans l’équation de la sphère." },
        { tex: `${a === 1 ? "" : a}t^2+${W}=${R2}`, r: "On développe : les termes en $t$ s’en vont." },
        { tex: `${a === 1 ? "" : a}t^2=${c}`, r: `Le ${W} passe à droite.` },
        { t: cas === 0 ? `$t^2=${s * s}$, donc $t=${s}$ ou $t=-${s}$ : deux points communs.` : cas === 1 ? "$t^2=0$, donc $t=0$ : un seul point, la droite est tangente." : "$t^2$ serait négatif : aucun point commun, la droite passe à côté." },
        { t: `La droite est tangente quand $R^2-${W}=0$, donc pour $R=${Math.sqrt(W)}$.` },
      ],
    };
  }),
};

/* ===== 7 : un sujet ===== */
function sujetSphere(h) {
  const cercle = h.int(0, 2) > 0, [R, d] = cercle ? h.pick([[5, 3], [5, 4]]) : h.pick([[3, 3], [2, 2], [4, 4]]), G = planEtSphere(h, d); if (!G) return null;
  const { O, P, H, A, n } = G, Pf = [...n, -P[3]], k = O.map((x) => -2 * x), d0 = norme2(O) - R * R; if (!d0 || colin(O, n) || num(val(A, [...A, P[3]])) === 0) return null;
  const q = [
    qcm(h, "Quelle est une équation cartésienne de $(P)$ ?", D(texPlan(P)), [
      [D(texPlan(Pf)), "Contrôle avec A : tu ne trouves pas 0. Le nombre seul a le mauvais signe.", X.signe],
      [D(texPlan([...A, P[3]])), "Les nombres devant $x$, $y$, $z$ sont ceux du vecteur normal, pas ceux de A.", X.normal],
    ], "Contrôle chaque équation avec le point A."),
    nb(cercle ? "Calculer $d(\\Omega,(P))$." : "Quel est le rayon de $(S)$ ?", d, fauxDist(G, d), cercle ? "Mets $\\Omega$ dans l’équation du plan, puis divise par la norme de $\\vec n$." : "Quelle distance relie le centre d’une sphère à un plan tangent ?"),
    qcm(h, "Quelle est une représentation paramétrique de $(\\Delta)$ ?", drt(O, n), [
      [drt(n, O), "Le point et la direction sont échangés : pour $t=0$, tu dois être en $\\Omega$.", X.echange],
      [drt(A, n), "La direction est bonne, mais cette droite part de A.", X.depart],
    ], "Par quel point passe $(\\Delta)$ ?"),
    qcm(h, cercle ? "Quel est le centre du cercle $(\\Gamma)$ ?" : "Quel est le point de contact de $(P)$ et de $(S)$ ?", D(texco(H)), [
      [D(texco(envers(G))), "Le signe de $t$ est faux : ce point n’est pas dans $(P)$.", X.signe],
      [D(texco(A)), "A est dans $(P)$, mais il n’est pas au pied de la perpendiculaire issue de $\\Omega$.", X.centreCercle],
    ], "C’est le point où $(\\Delta)$ perce $(P)$."),
    cercle
      ? nb("Quel est le rayon du cercle $(\\Gamma)$ ?", Math.sqrt(R * R - d * d), [[R - d, "C’est ce qui dépasse du plan, le long de l’axe. Utilise Pythagore.", X.pythagore], [R * R - d * d, "C’est le carré du rayon. Il reste la racine.", X.pythagore]], "Dans le triangle rectangle, l’hypoténuse est le rayon de la sphère.")
      : qcm(h, "Quelle est une équation de $(S)$, développée ?", D(texDev([...k, d0])), [
        [D(texDev([...k, norme2(O) + R * R])), "Le carré du rayon passe à gauche : il change de signe.", X.centreRayon],
        [D(texDev([...opp(k), d0])), "Le centre de cette sphère serait l’opposé de $\\Omega$.", X.centreRayon],
      ], "Développe les trois carrés, puis passe tout à gauche."),
  ];
  return {
    enonce: `<p>Dans l’espace rapporté à un repère orthonormé, on considère le plan $(P)$ passant par ${NOM("A", A)} et de vecteur normal $\\vec n${texco(n)}$, et la sphère $(S)$ de centre $\\Omega${texco(O)}$${cercle ? ` et de rayon ${R}. Le plan $(P)$ coupe $(S)$ suivant un cercle $(\\Gamma)$.` : ", tangente à $(P)$."} La droite $(\\Delta)$ passe par $\\Omega$ et elle est perpendiculaire à $(P)$. La figure est une vue de côté${cercle ? " ; M est un point du cercle" : ""}.</p>`,
    figure: cote(R, d, cercle),
    questions: q,
    correction: [
      { tex: texPlan(P), r: "$\\overrightarrow{AM}\\cdot\\vec n=0$, développé. Contrôle avec A." },
      { tex: `d(\\Omega,(P))=\\dfrac{|${dansPlan(P, O)}|}{\\sqrt{${G.n.filter((x) => x).map((x) => x * x).join("+")}}}=\\dfrac{${G.h}}{${G.L}}=${d}`, r: `On met $\\Omega$ dans l’équation, puis on divise par la norme de $\\vec n$. ${cercle ? `${d} est plus petit que ${R} : c’est un cercle.` : `Le plan est tangent : $R=${d}$.`}` },
      { tex: texDroite(O, n), r: "Départ $\\Omega$, direction $\\vec n$." },
      { t: `On remplace dans l’équation de $(P)$ : $${G.v}+${G.L * G.L}t=0$, donc $t=${texq(G.t)}$, et le point est $${texco(H)}$.` },
      cercle ? { tex: `r=\\sqrt{${R * R}-${d * d}}=${srac(R * R - d * d)}`, r: "Pythagore, avec $R$ pour hypoténuse." } : { tex: texDev([...k, d0]), r: `On développe $${texSphere(O, R * R)}$.` },
    ],
  };
}
function sujetDeuxPlans(h) {
  const n1 = normale(h), n2 = signes(h, h.melange(h.pick([[1, 2, 2], [1, 1, 1], [1, 1, 2]]))), B = pt(h, 4);
  const w = [n1[1] * n2[2] - n1[2] * n2[1], n1[2] * n2[0] - n1[0] * n2[2], n1[0] * n2[1] - n1[1] * n2[0]];
  let a = 0; w.forEach((x) => { let p = a, y = Math.abs(x); while (y) [p, y] = [y, p % y]; a = p; }); if (!a) return null;
  const dir = w.map((x) => x / a); if (Math.max(...dir.map(Math.abs)) > 5) return null;
  const C = plus(B, dir, 1), P1 = planPar(B, n1), P2 = planPar(B, n2); if (!P1[3] || !P2[3] || Math.max(...C.map(Math.abs)) > 8 || Math.abs(P1[3]) > 30) return null;
  // E dans (P) seulement, G dans (Q) seulement ; D, le point qui définit (Q)
  const v1 = orthogonal(h, n1), v2 = orthogonal(h, n2), v3 = orthogonal(h, n2); if (!v1 || !v2 || !v3) return null;
  const E1 = plus(B, v1, 1), G1 = plus(B, v2, 1), Dq = plus(B, v3, 1); if (!val(E1, P2) || !val(G1, P1) || !val(Dq, P1) || !norme2(Dq) || !norme2(vec(G1, Dq)) || num(val(Dq, [...Dq, P2[3]])) === 0) return null;
  const S = sca(n1, n2);
  return {
    enonce: `<p>Dans l’espace rapporté à un repère orthonormé, on considère le plan $(P)$ d’équation $${texPlan(P1)}$, et le plan $(Q)$ passant par ${NOM("D", Dq)}, de vecteur normal $\\vec n${texco(n2)}$. Le point ${NOM("B", B)} est dans les deux plans.</p>`,
    questions: [
      qcm(h, "Quelle est une équation cartésienne de $(Q)$ ?", D(texPlan(P2)), [
        [D(texPlan([...n2, -P2[3]])), "Contrôle avec D : tu ne trouves pas 0. Le nombre seul a le mauvais signe.", X.signe],
        [D(texPlan([...Dq, P2[3]])), "Les nombres devant $x$, $y$, $z$ sont ceux du vecteur normal, pas ceux de D.", X.normal],
      ], "Contrôle chaque équation avec le point D."),
      nb("Que vaut le produit scalaire des deux vecteurs normaux, lus dans l’ordre des coordonnées ?", S, [[n1.reduce((s, x, i) => s + Math.abs(x * n2[i]), 0), "Tu as perdu un signe moins.", X.signe]].filter(([v]) => v !== S), "Lis la normale de $(P)$ devant $x$, $y$, $z$."),
      qcm(h, "Les deux plans se coupent suivant une droite. Lequel de ces points est aussi sur cette droite ?", D(texco(C)), [
        [D(texco(E1)), "Ce point est dans $(P)$, pas dans $(Q)$. Il faut vérifier les deux équations.", X.commun],
        [D(texco(G1)), "Ce point est dans $(Q)$, pas dans $(P)$. Il faut vérifier les deux équations.", X.commun],
      ], "Un point de la droite est dans les deux plans."),
    ],
    correction: [
      { tex: texPlan(P2), r: "$\\overrightarrow{DM}\\cdot\\vec n=0$, développé. Contrôle avec D." },
      { tex: `${produits(n1, n2)}=${S}`, r: S ? "Il n’est pas nul : les plans ne sont pas perpendiculaires." : "Il est nul : les plans sont perpendiculaires." },
      { tex: `${dansPlan(P1, C)}=0`, r: `$${texco(C)}$ est dans $(P)$.` },
      { tex: `${dansPlan(P2, C)}=0`, r: "Il est aussi dans $(Q)$." },
      { t: `B et ce point sont dans les deux plans : la droite commune est celle qui passe par ces deux points.` },
    ],
  };
}
const ex7 = {
  id: "type-bac", titre: "Un sujet, de l’équation du plan au dernier point", niveau: 3, filieres: F, capacites: ["maths-sexp 2.1.3", "maths-sexp 2.2.1", "maths-sexp 2.2.2", "maths-sexp 2.2.6"],
  erreurs: [X.signe, X.normal, X.formule, X.echange, X.centreCercle, X.pythagore, X.centreRayon, X.commun, X.depart],
  gen: (h) => { const deux = h.int(0, 3) === 0; return tirer(h, () => (deux ? sujetDeuxPlans(h) : sujetSphere(h))); },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7];
