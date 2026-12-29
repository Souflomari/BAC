/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Plans et sphères » (géométrie dans l'espace, 1 sur 2), V3. Plan : docs/refonte/specs/geometrie-plans-spheres.md.
 *
 * Huit parties, 41 étapes : l'orange (l'énigme), ce qu'il faut savoir, l'angle droit et le plan, du point au plan (droite,
 * pied, distance), la sphère, un plan et une sphère (retour à l'énigme), le bac (2024 normale commentée, 2018 rattrapage
 * mené par l'élève, trois questions seules, 2018 normale à rédiger), le bilan. Le produit vectoriel est la leçon suivante : ici, le vecteur normal
 * est toujours donné ou lu.
 *
 * Scènes : plans-spheres-scenes-{a,b}.js. Les calculs sont dans plans-spheres-outils.js. Le déroulé est dans noyau.js.
 * Écriture des textes : *x* italique, *n⃗* ou *AM⃗* vecteur (rendu KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./plans-spheres-autrement";
import {
  outilsPS, sca, num, co, sq, texco, eqPlan, texPlan, eqSphere, eqDev, texDev, texSphere, affine, texDroite, vec, srac, long, coupe,
  SAV, ORANGE, SC, PLAN, AM, PC, DC, DE, DEUX, RAP, SPH, DEV, VIDE, N18, N18C, N18H, N24, N24C, N24H, R18, R18H, R18D, R24, R23, R23Q, distPlan,
} from "./plans-spheres-outils";
import { fr } from "./radioactivite-outils";
import { scenesA } from "./plans-spheres-scenes-a";
import { scenesB } from "./plans-spheres-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsPS(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const { A, n, M, C, E: PE, P } = PLAN;
  const plus = (X, u, t) => X.map((x, i) => x + t * u[i]);
  const eqP = eqPlan(P), nAM = sca(AM, n), nn = long(n);
  const dRap = distPlan(RAP.O, RAP.P), rDemi = Math.sqrt(ORANGE.R ** 2 - ORANGE.demi ** 2);
  const dr = (X, u) => ["x", "y", "z"].map((l, i) => `<span class="nw">*${l}* = ${affine(X[i], u[i])}</span>`).join(" ; ");
  const drS = (X, u) => ["x", "y", "z"].map((l, i) => `*${l}* = ${affine(X[i], u[i])}`).join(" ; ");
  const virg = (X) => `(${X.map(sq).join(",")})`;   // les coordonnées écrites comme dans les sujets

  /* ---------- les tableaux et les lignes de la scène `table` ---------- */
  const ecart = vec(SAV.A, SAV.B);
  const TABLES = {
    savoir: { ti: "Deux points de l’espace", w0: 250, rows: [{ c: ["", "*x*", "*y*", "*z*"] }, { c: ["A", ...SAV.A.map(sq)] }, { c: ["B", ...SAV.B.map(sq)] }, { c: ["écart", ...ecart.map(sq)] }] },
    scalaire: { ti: "Deux vecteurs", w0: 250, rows: [{ c: ["", "1", "2", "3"] }, { c: ["*u⃗*", ...SC.u.map(sq)] }, { c: ["*v⃗*", ...SC.v.map(sq)] }, { n: 1, fort: 1, c: ["produits", ...SC.u.map((x, i) => sq(x * SC.v[i]))] }] },
    equation: { ti: "Un plan, un point quelconque", lignes: [{ t: `A${co(A)}` }, { t: `*n⃗*${co(n)}` }, { t: "M(*x* ; *y* ; *z*)" }, { n: 1, fort: 1, t: eqP }] },
    normal: { ti: "Un plan", lignes: [{ t: "3*x* − *z* + 4 = 0" }, { n: 1, fort: 1, t: "3*x* + 0*y* − 1*z* + 4 = 0" }] },
    un: { ti: "Une droite, un point", lignes: [{ t: drS(C, n) }, { t: "F(6 ; −5 ; 10)" }, { n: 1, fort: 1, t: `*t* = 1 donne ${co(plus(C, n, 1))}` }] },
    distance: { ti: "De C au plan", su: eqP, lignes: [{ t: `C${co(C)}` }, { petit: 1, t: `${DC.v} : l’équation du plan, où l’on a mis C` }, { petit: 1, t: `${DC.n2} = 1² + (−2)² + 2² = ‖*n⃗*‖²` }] },
    rappel: { ti: "Un plan, un point", lignes: [{ t: `(*P*) : ${eqPlan(RAP.P)}` }, { t: `Ω${co(RAP.O)}` }, { n: 1, fort: 1, t: `*d*(Ω, (*P*)) = ${dRap.h}/3 = ${dRap.d}` }] },
    carre: { ti: "Une équation développée", lignes: [{ t: eqDev(DEV.k) }, { t: "*x*² − 4*x*" }, { n: 1, fort: 1, t: "*x*² − 4*x* = (*x* − 2)² − 4" }] },
    dev: { ti: "Une équation développée", lignes: [{ t: eqDev(DEV.k) }, { t: "*x*² − 4*x* = (*x* − 2)² − 4" }, { n: 1, fort: 1, t: "*y*² + 2*y* = (*y* + 1)² − 1" }, { n: 1, fort: 1, t: "*z*² − 6*z* = (*z* − 3)² − 9" }] },
    rayon: { ti: "Une équation développée", lignes: [{ t: eqDev(DEV.k) }, { petit: 1, t: "centre (2 ; −1 ; 3)" }, { n: 1, fort: 1, t: eqSphere(DEV.O, DEV.R2) }] },
    cas: { ti: "Un plan et une sphère de rayon *R*", w0: 300, rows: [{ c: ["", "points communs"] }, { n: 1, c: ["*ΩH* < *R*", "un cercle"] }, { n: 1, c: ["*ΩH* = *R*", "un seul point, H"] }, { n: 1, c: ["*ΩH* > *R*", "aucun point"] }] },
    enonce: { ti: "L’énoncé", pas: 62, lignes: [`« on considère les deux points *A*${virg(N24.A)}`, `et *B*${virg(N24.B)}, le plan (*P*) passant par *A*`, `et de vecteur normal *n⃗*${virg(N24.n)}`, `et la sphère (*S*) de centre Ω${virg(N24.O)}`, "et de rayon 5 »"].map((t) => ({ t, petit: 1 })) },
    copie: { ti: "Les données", lignes: [{ t: `A${co(N24.A)}  ·  *n⃗*${co(N24.n)}` }, { t: `Ω${co(N24.O)}  ·  *R* = ${N24.R}` }, { n: 1, fort: 1, t: `*d*(Ω, (*P*)) = ${N24C.d} et *r* = ${srac(N24C.r2)}` }] },
    droite: { ti: "Les données", lignes: [{ t: `Ω${co(N24.O)}` }, { t: `*n⃗*${co(N24.n)}` }, { t: `A${co(N24.A)}` }] },
    r18: { ti: "L’énoncé", pas: 66, lignes: [{ petit: 1, t: `« on considère la sphère (*S*) de centre Ω${virg(R18.O)}` }, { petit: 1, t: "et de rayon 3 et le plan (*P*) passant par le point" }, { petit: 1, t: `*A*${virg(R18.A)} et dont *u⃗*${virg(R18.n)}` }, { petit: 1, t: "est un vecteur normal . »" }, { t: `(*P*) : ${eqPlan(R18.P)}` }, { t: `(Δ) : ${drS(R18.O, R18.n)}` }] },
    r18d: { ti: "Le même sujet", lignes: [{ t: `Ω${co(R18.O)}` }, { t: `(*P*) : ${eqPlan(R18.P)}` }] },
    deux: { ti: "Des plans (*P*_{a}), une sphère (*S*)", lignes: [{ t: "*d*(Ω, (*P*_{a})) = |3*a* − 6|" }, { t: "*R* = 3" }] },
    centre: { ti: "Des plans qui passent tous par A", lignes: [{ t: `Ω${co(R24.O)}  ·  A${co(R24.A)}` }, { t: "(*Q*_{m}) : *x* + *y* + *mz* − 2 = 0" }, { petit: 1, t: `(*S*) : centre Ω, rayon ${R24.R}` }] },
    plans: { ti: "Deux plans, deux points", lignes: [{ t: `(ABC) : ${eqPlan(R23.ABC)}` }, { t: `(*Q*) : ${eqPlan(R23Q)}` }, { t: `B${co(R23.B)}  ·  C${co(R23.C)}` }] },
  };
  const FIN = [
    ["Le plan : un point et une normale.", "*AM⃗* · *n⃗* = 0 donne son équation"],
    ["La distance : l’équation, puis ‖*n⃗*‖.", "le point dans l’équation, valeur absolue, on divise"],
    ["La sphère : le centre, puis *R*².", "on complète les trois carrés"],
    ["Couper : compare *ΩH* et *R*.", "*r*² = *R*² − *ΩH*², et le centre est en H"],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O, TABLES, FIN);

  /* ---------- écritures pour le panneau ---------- */
  const escA = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const mathe = (tex, alt) => `<span class="m" data-tex="${escA(tex)}">${alt}</span>`;
  const conv = (p) => {
    const vecs = [];
    return p
      .replace(/\*([A-ZΩ]{1,2}|[a-z])⃗\*/g, (m, l) => { const L2 = l.replace("Ω", "\\Omega "); vecs.push(mathe(l.length > 1 ? `\\overrightarrow{${L2}}` : `\\vec{${L2}}`, `${l}⃗`)); return `\u0001${vecs.length - 1}\u0002`; })
      .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
      .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
      .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
      .replace(/\u0001(\d+)\u0002/g, (m, k) => vecs[Number(k)]);
  };
  const ix = (s) => (typeof s !== "string" ? s : s.split(/(<[^>]+>|\[\[[^\]|]*\|)/).map((p, i) => (i % 2 ? p : conv(p))).join(""));

  const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });

  /* l'état complet d'une scène : elle garde ses paramètres d'une étape à l'autre, on les pose donc tous */
  /** la place du curseur, réservée dans la suite de la réponse : le lecteur amène ainsi le curseur à l’écran avec elle */
  const PLACE = '<div class="ps-place"></div>';
  const T = (o) => ({ d: 3, R: 5, ra: 1, vol: 1, plan: 0, disq: 0, axe: 0, cout: 0, tri: 0, tO: "", tH: "", tr: "", nH: "H", pA: 0, pH: 0, pM: 0, da: 5.3, ray: 0, lr2: 0, mi: 0, m1: "", m2: "", lect: 0, tit: "", sub: "", bas: "", ...o });
  const SOL = (o) => ({ th: 0.5, dt: 0, n: 0, pen: 0, m: 0, mur: 0, c: 0, nc: 0, t: 0, vt: 0, dr: 0, hh: 0, ca: 0, ch: 0, e: 0, e2: 0, a: 1, tc: "", te: "", tit: "", sub: "", bas: "", ...o });
  const COUPE = (o) => ({ dc: "droit", th: 40, lect: 1, ph: 60, ci: 0, sp: 0, rv: 0, tit: "", sub: "", ...o });
  const TAB = (k) => ({ T: k, rv: 0 });
  const rv = (d = 800) => [{ p: { rv: 1 }, d }];
  const SE = "Sciences expérimentales, ";
  const q = (points, t) => `Question ${points} : ${t}`;

  /* ---------- les 8 parties (40 étapes) ---------- */
  const BEATS = [
    { name: "L’orange", court: "Orange" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "L’angle droit et le plan", court: "Plan" },
    { name: "Du point au plan", court: "Distance" },
    { name: "La sphère", court: "Sphère" },
    { name: "Un plan, une sphère", court: "Couper" },
    { name: "Au bac : à toi", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'orange ===== */
    { cle: "orange", beat: 0, scene: "tranche", set: T({ tit: "Une orange de 5 cm de rayon" }), seq: [{ p: { cout: 1 }, d: 900, w: 400 }],
      text: ["Une orange bien ronde a 5 cm de rayon.", "Tu la coupes à 3 cm de son centre."],
      pari: { label: "Quel est le rayon de la tranche\u202f?", tranche: "coupe", ...BET([
        ["2 cm", "Garde ton idée : un triangle la vérifiera."],
        ["4 cm", "Garde ton idée : un triangle la vérifiera.", 1],
        ["5 cm", "Garde ton idée : un triangle la vérifiera."],
      ]), apres: { html: "<p>Au bac, l’orange est une sphère et le couteau est un plan. Pour les décrire, on part des coordonnées des points.</p>" } } },
    /* ===== 1. Ce qu'il faut savoir ===== */
    { cle: "savoir", beat: 1, scene: "table", set: TAB("savoir"), sujet: "la distance entre deux points de l’espace",
      text: ["Voici deux points, dans un [[coordonnees|repère orthonormé]] de l’espace.", `Leurs coordonnées diffèrent de ${ecart.join(", ").replace(/, (\d)$/, " et $1")}.`],
      verifie: { label: "Quelle est la distance AB ?", ...VF([
        ["3", true, "Oui : √(2² + 1² + 2²) = √9."],
        ["5", false, "Tu as ajouté les écarts. C’est le trajet en suivant les axes, plus long que la ligne droite.", "Élève chaque écart au carré."],
        ["9", false, "C’est AB². Il reste la racine.", "Quelle est la dernière opération ?"],
      ]) } },

    /* ===== 2. L'angle droit et le plan ===== */
    { cle: "scalaire", beat: 2, scene: "table", set: TAB("scalaire"), sujet: "calculer un produit scalaire",
      text: ["Pour écrire un plan, il faut un calcul sur deux vecteurs : le [[produit-scalaire|produit scalaire]].", "On multiplie colonne par colonne, puis on ajoute."],
      verifie: { label: "Que vaut *u⃗* · *v⃗* ?", reveal: rv(), ...VF([
        ["0", true, "Oui : 2 × 1 + (−1) × 4 + 2 × 1 = 2 − 4 + 2."],
        ["8", false, "Le deuxième produit est négatif : (−1) × 4.", "Vérifie le signe du deuxième produit."],
        ["(2 ; −4 ; 2)", false, "Il manque l’addition. Un produit scalaire est un nombre, pas un vecteur.", "Tu as les trois produits. Que reste-t-il à faire ?"],
      ]) } },
    { cle: "droit", beat: 2, scene: "coupe", ctl: "angle", set: COUPE({ dc: "droit", tit: "Deux vecteurs et leur angle" }),
      text: ["À quoi sert ce nombre ? Ici, l’angle est de 40° et le produit scalaire est positif.", "On ouvre l’angle : le nombre diminue."],
      pari: { label: "À quel angle vaut-il 0 ?", ...BET([
        ["À 90°", "Oui : positif avant l’angle droit, négatif après.", 1],
        ["À 180°", "Là, le nombre est le plus négatif possible. Il passe par 0 bien avant."],
        ["À 0°", "Là, les vecteurs ont la même direction et le même sens : le nombre est le plus grand possible."],
      ]), reveal: [{ p: { th: 130 }, d: 2200 }, { p: { th: 90 }, d: 1200, w: 300 }],
      apres: { html: "<p>*u⃗* · *v⃗* = 0 : les vecteurs sont <b>[[orthogonal-perpendiculaire|orthogonaux]]</b>. Tourne *v⃗* pour le vérifier.</p>" + PLACE } } },
    { cle: "mat", beat: 2, scene: "mat", set: SOL({ pen: 1, dt: 0.5, th: 0.5, tit: "Un mât planté dans le sol" }),
      text: ["Un mât est planté droit dans le sol, au point A.", "On trace des droites sur le sol, toutes par A."],
      pari: { label: "Avec lesquelles le mât fait-il un angle droit ?", ...BET([
        ["Avec une seule", "Un mât penché en a encore une. S’il est droit, il en a davantage."],
        ["Avec deux, comme les axes", "Deux suffisent pour savoir qu’il est droit. Mais toutes les autres conviennent aussi."],
        ["Avec toutes", "Oui : quelle que soit la direction dans le sol.", 1],
      ]), reveal: [{ p: { dt: 1 }, d: 600 }, { p: { th: 0.5 + Math.PI }, d: 4200, w: 200 }, { p: { n: 1 }, d: 600 }],
      apres: { html: "<p>Le mât porte un <b>[[vecteur-normal|vecteur normal]]</b> au plan. On le note *n⃗*.</p>" } } },
    { cle: "dedans", beat: 2, scene: "mat", set: SOL({ n: 1, tit: `A${co(A)} et *n⃗*${co(n)}`, sub: `M${co(M)}` }), sujet: "dire si un point est dans un plan",
      text: ["Un plan passe par A et a pour vecteur normal *n⃗*.", `On donne le point M, et *AM⃗*${co(AM)}.`],
      verifie: { label: "Que vaut *AM⃗* · *n⃗*, et où est M ?", reveal: [{ p: { m: 1 }, d: 1200 }], ...VF([
        [`${nAM} : M est dans le plan`, true, "Oui : 2 − 4 + 2 = 0. *AM⃗* est couché dans le plan."],
        ["8 : M est hors du plan", false, "Le deuxième produit est négatif : le total n’est pas 8.", "2 × (−2) fait combien ?"],
        [`${nAM} : M est sur le mât`, false, "Sur le mât, *AM⃗* serait un multiple de *n⃗*. Un produit nul dit l’angle droit.", "Quel angle le mât fait-il avec le sol ?"],
      ]), apres: { html: "<p>M est dans le plan quand *AM⃗* · *n⃗* = 0, et seulement alors.</p>" } } },
    { cle: "equation", beat: 2, scene: "table", set: TAB("equation"), sujet: "écrire l’équation d’un plan",
      text: ["Même règle, avec un point quelconque M.", "On écrit que *AM⃗* · *n⃗* est nul."],
      verifie: { label: "Quelle ligne obtient-on ?", reveal: rv(), ...VF([
        ["(*x* − 1) − 2*y* + 2(*z* − 2) = 0", true, "Oui. Les coordonnées de *AM⃗*, multipliées par celles de *n⃗*."],
        ["(*x* + 1) − 2*y* + 2(*z* + 2) = 0", false, "*AM⃗*, c’est M moins A.", "Remplace *x*, *y*, *z* par ceux de A : trouves-tu 0 ?"],
        ["(*x* − 1) + 2(*z* − 2) = 0", false, "Tu as échangé le point et le vecteur normal.", "Quels nombres multiplient les coordonnées de *AM⃗* ?"],
      ]), apres: { tex: [[texPlan(P), "x − 2y + 2z − 5 = 0"]], html: "<p>On a développé : c’est une <b>équation cartésienne</b> du plan. Contrôle avec A : 1 − 0 + 4 − 5 = 0.</p>" } } },
    { cle: "lire-normal", beat: 2, scene: "table", set: TAB("normal"), sujet: "lire un vecteur normal",
      text: ["Dans l’équation d’un plan, les nombres devant *x*, *y*, *z* sont les coordonnées d’un vecteur normal.", "Voici un plan : 3*x* − *z* + 4 = 0."],
      verifie: { label: "Quel vecteur lui est normal ?", reveal: rv(), ...VF([
        ["(3 ; 0 ; −1)", true, "Oui : il n’y a pas de *y*, donc 0 au milieu."],
        ["(3 ; −1 ; 4)", false, "4 n’est devant aucune lettre.", "Quel nombre est devant *y* ?"],
        ["(3 ; −1 ; 0)", false, "−1 est devant *z*, pas devant *y*.", "Écris 3*x* + …*y* + …*z*."],
      ]) } },
    { cle: "deux-plans", beat: 2, scene: "mat", set: SOL({ n: 1, mur: 1, a: 0, tit: "Deux plans et leurs normales", bas: `${eqPlan(DEUX.P)}  et  ${eqPlan(DEUX.P2)}` }), sujet: "deux plans perpendiculaires",
      text: ["Un sol et un mur sont deux plans perpendiculaires.", "Sous la figure, voici les équations de deux autres plans."],
      verifie: { label: "Quel calcul dit s’ils sont perpendiculaires ?", ...VF([
        ["(1 ; 2 ; 1) · (1 ; 0 ; −1)", true, "Oui : 1 + 0 − 1 = 0. Les normales sont à angle droit, les plans aussi."],
        ["(1 ; 2 ; 1) · (1 ; −1 ; 3)", false, "Le second vecteur normal est mal lu : pas de *y*, et 3 n’est devant rien.", "Relis les nombres devant *x*, *y*, *z*."],
        ["(1 ; 2 ; 1) = *k* × (1 ; 0 ; −1)", false, "Des normales colinéaires, ce sont des plans parallèles.", "Deux murs face à face : que dire de leurs normales ?"],
      ]), apres: { html: "<p>Deux plans sont perpendiculaires quand leurs normales sont orthogonales. Ils sont parallèles quand leurs normales sont [[colineaires|colinéaires]].</p>" } } },
    { cle: "avancer", beat: 2, scene: "mat", ctl: "avance", set: SOL({ n: 0, a: 0, c: 1, nc: 1, vt: 0, t: 0, tit: `Depuis C${co(C)}`, sub: `*n⃗*${co(n)}` }), seq: [{ p: { vt: 1 }, d: 300, w: 300 }, { p: { t: 1 }, d: 1100 }], sujet: "avancer de t fois un vecteur",
      text: [`Un point C est au-dessus d’un plan. On se déplace depuis C, le long de *n⃗*.`, { t: `Avec *t* = 1, on ajoute une fois *n⃗* : on arrive en ${co(plus(C, n, 1))}.`, a: 1 }],
      verifie: { label: "Où est-on avec *t* = −1 ?", reveal: [{ p: { t: -1 }, d: 1600 }], ...VF([
        [co(plus(C, n, -1)), true, "Oui : on retire une fois *n⃗*. On part dans l’autre sens."],
        [co(C.map((x) => -x)), false, "Tu as multiplié C par −1. C’est *n⃗* que l’on multiplie par *t*.", "On part toujours de C."],
        ["(4 ; −5 ; 4)", false, "−3 moins (−2) fait −1.", "Refais la deuxième coordonnée."],
      ]), apres: { html: "<p>Fais glisser *t* : le point court sur une droite.</p>" + PLACE } } },

    /* ===== 3. Du point au plan ===== */
    { cle: "droite", beat: 3, scene: "mat", set: SOL({ c: 1, nc: 1, m: 1, tit: `C${co(C)} · *n⃗*${co(n)}`, sub: `*AM⃗*${co(AM)}, dans le plan` }), sujet: "la droite perpendiculaire à un plan",
      text: ["On veut la droite qui passe par C, perpendiculaire au plan.", "Une [[representation-parametrique|représentation paramétrique]] donne *x*, *y*, *z* pour chaque *t*."],
      verifie: { label: "Laquelle décrit cette droite ?", reveal: [{ p: { m: 0 }, d: 500 }, { p: { dr: 1 }, d: 1400 }], ...VF([
        [dr(C, n), true, "Oui : on part de C, on ajoute *t* fois *n⃗*."],
        [dr(n, C), false, "Le point et la direction sont échangés.", "Où es-tu quand *t* = 0 ?"],
        [dr(C, AM), false, "Cette direction est couchée dans le plan : la droite lui serait parallèle.", "Quel vecteur est perpendiculaire au plan ?"],
      ]), apres: { tex: [[texDroite(C, n), `x = 5 + t ; y = −3 − 2t ; z = 6 + 2t (t ∈ ℝ)`]], html: "<p>La normale du <b>plan</b> est la direction de la <b>droite</b> qui lui est perpendiculaire.</p>" } } },
    { cle: "un-seul-t", beat: 3, scene: "table", set: TAB("un"), sujet: "dire si un point est sur une droite",
      text: ["Voici la droite, et un point F.", "Pour F, *x* = 6 donne *t* = 1."],
      verifie: { label: "Que donne *t* = 1 pour les autres lignes ?", reveal: rv(), ...VF([
        ["*y* est bon, *z* est faux", true, "Oui : *z* vaudrait 8, pas 10. F n’est pas sur la droite : un seul *t* doit donner les trois coordonnées."],
        ["*z* est bon, *y* est faux", false, "Avec *t* = 1, *y* vaut −3 − 2 = −5 : c’est bien le *y* de F.", "Calcule −3 − 2 × 1."],
        ["*y* et *z* sont bons", false, "Deux lignes sur trois sont d’accord, *x* et *y*. Pas la dernière.", "Calcule *z* pour *t* = 1."],
      ]) } },
    { cle: "pied", beat: 3, scene: "mat", set: SOL({ c: 1, dr: 1, a: 0, tit: "La droite perce le plan", sub: eqP }), sujet: "le point où une droite perce un plan",
      text: ["La droite perce le plan en un point H.", "En H, les coordonnées vérifient les deux à la fois."],
      deriv: [
        { tex: tx`x=5+t\ ;\ y=-3-2t\ ;\ z=6+2t`, alt: "x = 5 + t ; y = −3 − 2t ; z = 6 + 2t", r: "H est sur la droite" },
        { tex: texPlan(P), alt: "x − 2y + 2z − 5 = 0", r: "H est dans le plan" },
      ],
      verifie: { label: "Quelle ligne écris-tu ?", reveal: [{ p: { hh: 1 }, d: 900 }], ...VF([
        ["(5 + *t*) − 2(−3 − 2*t*) + 2(6 + 2*t*) − 5 = 0", true, `Oui : 18 + 9*t* = 0, donc *t* = ${sq(PC.t)} et H${co(PC.H)}.`],
        ["(5 + *t*) − 2(−3 − 2*t*) + 2(6 + 2*t*) = 0", false, "Le −5 de l’équation a disparu.", "Recopie toute l’équation du plan."],
        ["(5 + *t*) + (−3 − 2*t*) + (6 + 2*t*) − 5 = 0", false, "Les nombres devant *y* et *z* ont disparu.", "Quels nombres sont devant *x*, *y*, *z* ?"],
      ]), apres: { html: "<p>*t* est négatif : de C au plan, on va dans le sens contraire de *n⃗*. Contrôle : 3 − 2 + 4 − 5 = 0.</p>" } } },
    { cle: "plus-court", beat: 3, scene: "mat", set: SOL({ c: 1, ca: 1, tit: "Un point et un plan" }),
      text: ["A est un point du plan. C n’est pas dans le plan, ni juste au-dessus de A.", "On mesure la longueur CA."],
      pari: { label: "Que dire de la distance de C au plan ?", ...BET([
        ["Elle est plus petite que CA", "Oui : on garde le chemin le plus court. Il va en H, le pied de la perpendiculaire.", 1],
        ["Elle est égale à CA", "A est un point parmi une infinité. Un autre est plus proche de C."],
        ["Elle change selon le point A choisi", "CA change avec A. La distance au plan, elle, est celle du point le plus proche : il n’y en a qu’un."],
      ]), reveal: [{ p: { hh: 1, ch: 1 }, d: 1400 }],
      apres: { html: `<p>De C à H, on fait deux pas, chacun long comme *n⃗*. La longueur de *n⃗*, sa <b>norme</b>, est <span style="white-space:nowrap">‖*n⃗*‖ = √(1 + 4 + 4)</span> = ${nn}. Donc CH = ${DC.d}.</p>` } } },
    { cle: "distance", beat: 3, scene: "table", set: TAB("distance"), sujet: "la distance d’un point à un plan",
      text: ["On veut un raccourci, sans chercher H.", "On repart de l’équation en *t*."],
      deriv: [
        { tex: tx`18+9t=0`, alt: "18 + 9t = 0", r: "l’équation trouvée pour H" },
        { tex: tx`|t|=\dfrac{18}{\|\vec n\|^2}`, alt: "|t| = 18/‖n⃗‖²", r: "car 9 = ‖*n⃗*‖²" },
        { tex: tx`CH=|t|\times\|\vec n\|`, alt: "CH = |t| × ‖n⃗‖", r: "|*t*| pas de longueur ‖*n⃗*‖" },
      ],
      verifie: { label: "Quelle ligne donne CH ?", ...VF([
        ["18 / ‖*n⃗*‖", true, "Oui : une norme se simplifie. 18/3 = 6, comme CH."],
        ["18 / ‖*n⃗*‖²", false, "C’est |*t*|, le nombre de pas : 2. Un pas mesure ‖*n⃗*‖.", "Multiplie |*t*| par ‖*n⃗*‖."],
        ["18 × ‖*n⃗*‖", false, "Cela donne 54, et CH vaut 6.", "Multiplie |*t*| par ‖*n⃗*‖, puis simplifie."],
      ]), apres: { tex: [[tx`d(M,(P))=\dfrac{|ax_M+by_M+cz_M+d|}{\sqrt{a^2+b^2+c^2}}`, "d(M, (P)) = |a·x + b·y + c·z + d| / √(a² + b² + c²)"]], html: "<p>Ici, M est un point quelconque, et (*P*) a pour équation *ax* + *by* + *cz* + *d* = 0. En haut : les coordonnées de M dans l’équation. En bas : la norme de *n⃗*. C’est la [[distance-point-plan|distance d’un point à un plan]].</p>" } } },
    { cle: "signe", beat: 3, scene: "mat", set: SOL({ a: 0, n: 1, e: 1, tit: `E${co(PE)}`, sub: eqP }), sujet: "le signe dans la distance",
      text: ["E est de l’autre côté du plan.", `L’équation, avec E, donne 1 − 0 − 2 − 5 = ${sq(DE.v)}.`],
      verifie: { label: "Quelle est la distance de E au plan ?", reveal: [{ p: { e2: 1 }, d: 900 }], ...VF([
        [`${DE.d}`, true, "Oui : |−6|/3. Le signe dit seulement de quel côté est E."],
        [`${sq(-DE.d)}`, false, "Une distance n’est jamais négative : d’où la valeur absolue.", "Que vaut |−6| ?"],
        [`${DE.h}`, false, "Il reste à diviser par ‖*n⃗*‖ = 3.", "Quelle est la norme de *n⃗* ?"],
      ]) } },

    /* ===== 4. La sphère ===== */
    { cle: "sphere", beat: 4, scene: "tranche", set: T({ d: 0, R: 3, vol: 0, ray: 1, tO: "3", tit: `Ω${co(SPH.O)}`, sub: "*ΩM* = 3" }), seq: [{ p: { vol: 0.8 }, d: 2400, w: 200 }, { p: { vol: 1 }, d: 600 }], sujet: "l’équation d’une sphère",
      text: ["Tous les points à la même distance d’un centre : c’est une [[sphere|sphère]].", `Ici, le centre est Ω${co(SPH.O)} et *ΩM* = ${SPH.R}.`],
      verifie: { label: "Quelle est son équation ?", ...VF([
        [eqSphere(SPH.O, 9), true, "Oui : les coordonnées de M moins celles de Ω, et *R*²."],
        [eqSphere(SPH.O, 3), false, "À gauche, c’est *ΩM*². À droite, il faut *R*².", "À gauche, est-ce *ΩM* ou son carré ?"],
        [eqSphere(SPH.O.map((x) => -x), 9), false, "Son centre serait (−1 ; 2 ; 0).", "Remplace par Ω : trouves-tu 0 à gauche ?"],
      ]) } },
    { cle: "rappel", beat: 4, scene: "table", tag: "Vérifie", set: TAB("rappel"), sujet: "la distance d’un point à un plan",
      text: ["Pause. Réponds sans regarder en arrière.", "Voici un plan (*P*) et un point Ω."],
      verifie: { label: "Quelle est la distance de Ω à (*P*) ?", reveal: rv(), ...VF([
        [`${dRap.d}`, true, "Oui : |3 + 4 + 0 − 1| = 6, et √(1 + 4 + 4) = 3."],
        ["6", false, "Il reste à diviser par ‖*n⃗*‖.", "Quelle est la longueur de (1 ; 2 ; 2) ?"],
        ["6/5", false, "Tu as divisé par 1 + 2 + 2.", "La longueur de (1 ; 2 ; 2) passe par des carrés et une racine."],
      ]) } },
    { cle: "carre", beat: 4, scene: "table", set: TAB("carre"), sujet: "compléter un carré",
      text: ["Le sujet donne souvent la sphère développée.", "On regroupe les *x* : *x*² − 4*x*."],
      verifie: { label: "C’est le début de quel carré ?", reveal: rv(), ...VF([
        ["(*x* − 2)²", true, "Oui : (*x* − 2)² = *x*² − 4*x* + 4. On prend la moitié de 4."],
        ["(*x* − 4)²", false, "Il donne *x*² − 8*x* + 16.", "Développe : quel nombre trouves-tu devant *x* ?"],
        ["(*x* + 2)²", false, "Il donne *x*² + 4*x* + 4.", "Développe : quel nombre trouves-tu devant *x* ?"],
      ]) } },
    { cle: "developpee", beat: 4, scene: "table", set: TAB("dev"), sujet: "lire le centre d’une sphère",
      text: ["Fais de même avec *y*² + 2*y*, puis avec *z*² − 6*z*."],
      verifie: { label: "Quel est le centre de la sphère ?", reveal: rv(), ...VF([
        [co(DEV.O), true, "Oui : (*x* − 2)², (*y* + 1)², (*z* − 3)²."],
        ["(−2 ; 1 ; −3)", false, "La moitié, oui. Mais (*x* − 2)² est nul pour *x* = 2.", "Pour quel *x* le carré (*x* − 2)² est-il nul ?"],
        ["(−4 ; 2 ; −6)", false, "Ce sont les nombres devant *x*, *y*, *z*. Prends-en la moitié, signe opposé.", "Pour quel *x* le carré (*x* − 2)² est-il nul ?"],
      ]) } },
    { cle: "rayon", beat: 4, scene: "table", set: TAB("rayon"), sujet: "lire le rayon d’une sphère",
      text: ["Chaque carré complété ajoute un nombre : on le retire aussitôt.", "Il reste à passer les nombres à droite."],
      deriv: [{ tex: tx`\begin{aligned}&(x-2)^2-4+(y+1)^2-1\\&\quad+(z-3)^2-9+5=0\end{aligned}`, alt: "(x − 2)² − 4 + (y + 1)² − 1 + (z − 3)² − 9 + 5 = 0", r: "les trois carrés, et le 5 de départ" }],
      verifie: { label: "Quelle ligne donne *R*² ?", reveal: rv(), ...VF([
        ["*R*² = 4 + 1 + 9 − 5", true, "Oui : *R*² = 9, donc *R* = 3."],
        ["*R*² = 4 + 1 + 9 + 5", false, "Le 5 est à gauche : il change de signe en passant à droite.", "Dans « … + 5 = 0 », que devient le 5 à droite ?"],
        ["*R*² = 5 − 4 − 1 − 9", false, "Tu trouves −9. En passant à droite, −4, −1, −9 et 5 changent tous de signe.", "Que deviennent −4, −1 et −9 à droite ?"],
      ]) } },
    { cle: "vide", beat: 4, scene: "tranche", set: T({ d: 0, ra: -0.1, mi: 1, m1: eqDev(VIDE.k), m2: "(*x* − 1)² + *y*² + *z*² = −3" }), sujet: "quand il n’y a pas de sphère",
      text: ["Une autre équation, le même travail.", "On arrive à (*x* − 1)² + *y*² + *z*² = −3."],
      verifie: { label: "Quels points conviennent ?", reveal: [{ p: { mi: 0 }, d: 300 }, { p: { lr2: 1, ra: 1, tit: "(*x* − 1)² + *y*² + *z*² = …" }, d: 900 }, { p: { ra: 0.5 }, d: 1100, w: 500 }, { p: { ra: 0 }, d: 1100, w: 400 }, { p: { ra: -0.1 }, d: 300, w: 900 }], ...VF([
        ["Aucun point", true, "Oui : une somme de carrés n’est jamais négative."],
        ["Un seul point", false, "Au point (1 ; 0 ; 0), la somme vaut 0, pas −3.", "Remplace *x* par 1."],
        ["Toute une sphère", false, "*R*² = −3 est impossible : le signe compte.", "Une somme de carrés peut-elle valoir −3 ?"],
      ]), apres: { html: "<p>Un nombre positif à droite : une sphère. Zéro : un seul point. Un nombre négatif : rien.</p>" } } },
    { cle: "angle-droit", beat: 4, scene: "coupe", set: COUPE({ dc: "vu", ph: 60, tit: "Voir [AB] à angle droit" }),
      text: ["A et B sont fixes.", "On cherche les points M de l’espace tels que <span style='white-space:nowrap'>*MA⃗* · *MB⃗* = 0</span>."],
      pari: { label: "Que forment-ils ?", ...BET([
        ["Le plan perpendiculaire à [AB] en son milieu", "C’est l’ensemble MA = MB : égales distances, pas angle droit."],
        ["La sphère de centre A qui passe par B", "Pour ces points, MA = AB. L’angle en M n’est pas droit."],
        ["La sphère de diamètre [AB]", "Oui : dans un plan, un cercle. On le fait tourner autour de (AB).", 1],
      ]), reveal: [{ p: { ph: 420, ci: 1 }, d: 3600 }, { p: { sp: 1 }, d: 900 }],
      apres: { html: "<p>Son centre est le milieu de [AB]. Son rayon est AB/2.</p>" } } },

    /* ===== 5. Un plan, une sphère ===== */
    { cle: "tranche", beat: 5, scene: "tranche", ctl: "glisse", set: T({ d: 0, plan: 1, disq: 1, tit: "Une sphère de 5 cm de rayon", sub: "le plan passe par le centre" }),
      text: ["Au centre, le rayon de la tranche est 5 cm. Au bord, il est nul.", "On s’arrête à mi-chemin : à 2,5 cm du centre."],
      pari: { label: "Quel est le rayon de la tranche ?", ...BET([
        ["Plus de 2,5 cm", `Oui, environ ${fr(rDemi, 1)} cm : il baisse peu près du centre, et vite près du bord.`, 1],
        ["Moins de 2,5 cm", "Près du centre, la tranche est encore presque aussi large que l’orange."],
        ["2,5 cm, la moitié", "Le rayon ne baisse pas régulièrement. Glisse le plan et regarde."],
      ]), reveal: [{ p: { d: 2.5, sub: "le mât est couché : c’est l’axe", axe: 1 }, d: 2000 }, { p: { lect: 1 }, d: 200 }],
      apres: { html: "<p>À toi : fais glisser le plan, du centre jusqu’au-delà du bord.</p>" + PLACE } } },
    { cle: "coupe", beat: 5, scene: "tranche", set: T({ d: 3, plan: 1, disq: 1, tit: "Retour à l’orange", sub: "coupée à 3 cm du centre" }), seq: [{ p: { tri: 1, tO: "5", tH: "3", tr: "*r*" }, d: 1600, w: 300 }], sujet: "le rayon du cercle de coupe",
      text: () => {
        const j = S.first.orange, mot = ["2 cm", "4 cm", "5 cm"][j];
        return [mot ? `Tu avais dit ${mot}. Un triangle va trancher.` : "Un triangle va donner la réponse.", "H est le point du plan le plus proche de Ω, et M un point du bord.", "(*ΩH*) est perpendiculaire au plan, donc à (HM)."];
      },
      verifie: { label: "Quelle ligne donne *r* = HM ?", reveal: [{ p: { tr: "4" }, d: 300 }], ...VF([
        ["*r*² = 5² − 3²", true, "Oui : *ΩM* = 5 est l’hypoténuse. *r*² = 16, donc *r* = 4 cm."],
        ["*r*² = 5² + 3²", false, "*r* serait plus grand que le rayon de l’orange.", "Quel côté est l’hypoténuse ?"],
        ["*r* = 5 − 3", false, "2 cm, c’est ce qui dépasse du plan, le long de l’axe.", "Pythagore relie-t-il les longueurs, ou leurs carrés ?"],
      ]), apres: { tex: [[tx`r=\sqrt{R^2-\Omega H^2}`, "r = √(R² − ΩH²)"]], html: "<p>Le bord de la tranche est un cercle : ce sont les points communs au plan et à la sphère.</p>" } } },
    { cle: "trois-cas", beat: 5, scene: "table", set: TAB("cas"), sujet: "compter les points communs",
      text: ["Une sphère a pour rayon 3.", "Un plan est à la distance 3 de son centre."],
      verifie: { label: "Combien de points communs ?", reveal: rv(1000), ...VF([
        ["Un seul", true, "Oui : *r* = 0. Le plan est [[plan-tangent|tangent]] à la sphère, au point H."],
        ["Aucun", false, "H est à 3 du centre : il est sur la sphère.", "H est-il sur la sphère ?"],
        ["Une infinité", false, "Il faudrait un cercle. Son rayon serait √(9 − 9).", "Calcule *R*² − *ΩH*²."],
      ]) } },
    { cle: "centre", beat: 5, scene: "tranche", set: T({ d: 3, plan: 1, pA: 1, tit: "Un plan coupe une sphère", sub: "A est un point du plan, donné par l’énoncé" }), sujet: "le centre du cercle de coupe",
      text: ["Le plan coupe la sphère suivant un cercle."],
      verifie: { label: "Où est le centre de ce cercle ?", reveal: [{ p: { axe: 1, pH: 1 }, d: 800 }, { p: { disq: 1 }, d: 700 }], ...VF([
        ["Au pied de la perpendiculaire issue de Ω", true, "Oui, en H : tous les points du cercle sont à la même distance de H."],
        ["En A, le point du plan que l’on connaît", false, "A sert à écrire l’équation. Rien ne le place au milieu.", "Quel point du plan est le plus proche de Ω ?"],
        ["En Ω, au centre même de la sphère", false, "Ω n’est pas dans le plan, sauf si le plan passe par lui.", "Le centre d’un cercle est dans le plan du cercle."],
      ]) } },
    { cle: "perce", beat: 5, scene: "coupe", set: COUPE({ dc: "perce", lect: 0 }), sujet: "une droite et une sphère",
      text: ["Une droite et une sphère, maintenant.", "On remplace *x*, *y*, *z* dans l’équation de la sphère."],
      verifie: { label: "Combien de points communs ?", reveal: [{ p: { rv: 1 }, d: 1400 }], ...VF([
        ["Deux", true, "Oui : *t*² + 1 + 4 = 9, donc *t* = 2 ou *t* = −2."],
        ["Un seul", false, "*t* = 2 convient. *t* = −2 aussi.", "Quels nombres ont le carré que tu trouves ?"],
        ["Aucun", false, "*t*² + 1 + 4 = 9 a des solutions.", "Écris l’équation en *t*, puis isole *t*²."],
      ]), apres: { html: "<p>Avec *x* = *t*, *y* = 3, *z* = 0 : *t*² = 0, un seul point. La droite est <b>tangente</b>. Aucune solution : elle passe à côté.</p>" } } },

    /* ===== 6. Au bac ===== */
    { cle: "bac-geste", beat: 6, scene: "table", tag: SE + "2024 normale", set: TAB("enonce"), sujet: "trouver le rayon du cercle de coupe",
      text: ["Cet exercice vaut 3 points. Le sujet sépare les coordonnées par des virgules.", "Il demande de montrer « que le plan (*P*) coupe la sphère (*S*) suivant un cercle (*Γ*) de rayon à déterminer »."],
      verifie: { label: "Quel calcul mène au rayon ?", ...VF([
        ["La distance de Ω à (*P*)", true, "Oui : on la compare à 5, puis Pythagore donne le rayon. Le sujet guide : c’est sa question 3 a)."],
        ["La distance de Ω à A", false, "A est un point du plan, pas le plus proche.", "Dans le triangle rectangle, quelles longueurs faut-il ?"],
        ["La distance de A à B", false, "AB ne dit rien de la position du plan.", "Dans le triangle rectangle, quelles longueurs faut-il ?"],
      ]) } },
    { cle: "bac-copie", beat: 6, scene: "table", tag: SE + "2024 normale", set: TAB("copie"), sujet: "calculer la distance au plan, dans une copie",
      text: ["Suis la copie, ligne après ligne.", "Avant chaque ligne, dis-toi d’où elle vient."],
      deriv: [
        { tex: tx`2(x+1)-2y+(z+1)=0`, alt: "2(x + 1) − 2y + (z + 1) = 0", r: "*AM⃗* · *n⃗* = 0" },
        { tex: texPlan(N24.P), alt: "2x − 2y + z + 3 = 0", r: "(*P*), développée" },
        { tex: tx`(x-2)^2+(y+1)^2+z^2=25`, alt: "(x − 2)² + (y + 1)² + z² = 25", r: "(*S*) : centre Ω, et *R*² = 25" },
      ],
      verifie: { label: "Quelle ligne donne *d*(Ω, (*P*)) ?", reveal: rv(), ...VF([
        ["|4 + 2 + 0 + 3| / √(4 + 4 + 1)", true, "Oui : 9/3 = 3."],
        ["|4 − 2 + 0 + 3| / √(4 + 4 + 1)", false, "−2 × (−1) fait +2.", "Remplace *y* par −1, avec sa parenthèse."],
        ["|4 + 2 + 0| / √(4 + 4 + 1)", false, "Le +3 de l’équation a disparu.", "Recopie toute l’équation du plan."],
      ]), apres: { tex: [[tx`d(\Omega,(P))=3<5=R`, "d(Ω, (P)) = 3 < 5 = R"], [tx`r=\sqrt{25-9}=4`, "r = √(25 − 9) = 4"]], html: "<p>La phrase à écrire : « *d*(Ω, (*P*)) &lt; *R*, donc (*P*) coupe (*S*) suivant un cercle (*Γ*), de rayon 4. »</p>" } } },
    { cle: "bac-droite", beat: 6, scene: "table", tag: SE + "2024 normale", set: TAB("droite"), sujet: "la droite perpendiculaire à un plan",
      text: ["Question 4 a), 0,5 point.", "« Déterminer une représentation paramétrique de la droite (Δ) passant par Ω et perpendiculaire au plan (*P*) »"],
      verifie: { label: "Laquelle convient ?", ...VF([
        [dr(N24.O, N24.n), true, "Oui : on part de Ω, dans la direction de *n⃗*."],
        [dr(N24.A, N24.n), false, "La direction est bonne, mais elle part de A.", "Par quel point passe (Δ) ?"],
        [dr(N24.n, N24.O), false, "Le point et la direction sont échangés.", "Où es-tu quand *t* = 0 ?"],
      ]) } },
    { cle: "bac-h", beat: 6, scene: "tranche", tag: SE + "2024 normale", set: T({ d: 3, plan: 1, axe: 1, lD: 1, tit: drS(N24.O, N24.n), sub: `(*P*) : ${eqPlan(N24.P)}` }), sujet: "le centre du cercle de coupe",
      text: ["Question 4 b), 0,5 point.", `« Montrer que le point *H*${virg(N24H.H)} est le centre du cercle (*Γ*) »`, "Le centre est le point commun à (Δ) et à (*P*)."],
      verifie: { label: "Pour quel *t* la droite (Δ) passe-t-elle par H ?", reveal: [{ p: { pH: 1 }, d: 500 }, { p: { disq: 1 }, d: 800 }], ...VF([
        [`*t* = ${sq(N24H.t)}`, true, "Oui : *x* = 0, *y* = 1, *z* = −1. Et 0 − 2 − 1 + 3 = 0 : H est aussi dans (*P*)."],
        ["*t* = 1", false, `Avec *t* = 1, on trouve ${co(plus(N24.O, N24.n, 1))}.`, "Sers-toi de *z* = *t*."],
        ["Aucun *t*", false, "Un même *t* donne bien les trois coordonnées.", "Sers-toi de *z* = *t*, puis vérifie *x* et *y*."],
      ]) } },
    { cle: "bac-mediatrice", beat: 6, scene: "coupe", tag: SE + "2024 normale", set: COUPE({ dc: "med", lect: 0, tit: `A${co(N24.A)} · B${co(N24.B)}` }), sujet: "reconnaître une médiatrice",
      text: ["Question 4 c), 0,5 point.", "« Montrer que la droite (Δ) est une médiatrice du segment [*AB*] »"],
      verifie: { label: "Que faut-il montrer ?", reveal: [{ p: { rv: 1 }, d: 1000 }], ...VF([
        ["(Δ) est orthogonale à (AB) et passe par le milieu de [AB]", true, "Oui : *AB⃗* · *n⃗* = 4 − 4 + 0 = 0, et le milieu de [AB] est H(0 ; 1 ; −1)."],
        ["(Δ) est orthogonale à (AB) et elle passe par Ω", false, "Rien ne dit alors qu’elle coupe [AB] en son milieu.", "Où une médiatrice coupe-t-elle le segment ?"],
        ["(Δ) passe par Ω et elle passe par le milieu de [AB]", false, "Il manque l’angle droit.", "Quel angle une médiatrice fait-elle avec le segment ?"],
      ]) } },
    { cle: "seul-h", beat: 6, scene: "table", tag: SE + "2018 rattrapage", set: TAB("r18"), sujet: "le point où une droite perce un plan",
      text: ["À toi, maintenant. Question 3 b), 0,5 point.", "« Déterminer les coordonnées de *H* point d’intersection de la droite (Δ) et du plan (*P*) »"],
      verifie: { label: "Que trouves-tu ?", ...VF([
        [co(R18H.H), true, "Oui : 15 + 25*t* = 0, donc *t* = −3/5."],
        ["(22/5 ; 1 ; 1/5)", false, "C’est *t* = 3/5.", "Remplace *x* et *z* dans l’équation du plan, puis surveille le signe de *t*."],
        ["(−2/5 ; 0 ; 19/5)", false, "*y* ne dépend pas de *t* : il vaut 1.", "Relis la ligne de *y*."],
      ]) } },
    { cle: "seul-tangent", beat: 6, scene: "table", tag: SE + "2018 rattrapage", set: TAB("r18d"), sujet: "la distance d’un point à un plan",
      text: ["Question 4 a), 0,25 point.", "« Calculer *d*(Ω, (*P*)) »"],
      verifie: { label: "Que trouves-tu ?", ...VF([
        [`${R18D.d}`, true, "Oui : |8 − 6 + 13|/√(16 + 9) = 15/5."],
        [`${R18D.h}`, false, "Il reste à diviser par la norme de (4 ; 0 ; −3).", "Quelle est la norme de (4 ; 0 ; −3) ?"],
        ["15/7", false, "Tu as divisé par 4 + 3.", "La norme de (4 ; 0 ; −3) passe par des carrés et une racine."],
      ]) } },
    { cle: "seul-contact", beat: 6, scene: "tranche", tag: SE + "2018 rattrapage", set: T({ d: 3, R: 3, da: 2.36, tit: `H${co(R18H.H)} · A${co(R18.A)}`, sub: `*d*(Ω, (*P*)) = ${R18D.d} et *R* = ${R18.R}` }), sujet: "le point de contact d’un plan tangent",
      text: ["Question 4 b), 0,75 point.", "« Montrer que le plan (*P*) est tangent à la sphère (*S*) en un point que l’on déterminera. »", "3 = *R* : le plan est tangent."],
      verifie: { label: "En quel point ?", reveal: [{ p: { plan: 1 }, d: 800 }, { p: { pH: 1, pA: 1, axe: 1, lD: 1 }, d: 600 }], ...VF([
        ["En H", true, "Oui : le point de contact est le pied de la perpendiculaire issue de Ω."],
        ["En A", false, `A est dans (*P*), mais *ΩA* = ${long(vec(R18.O, R18.A))}, plus que 3.`, "Quel point du plan est à la distance 3 de Ω ?"],
        ["En Ω", false, "Ω est le centre : il n’est ni sur la sphère, ni dans le plan.", "Quel point du plan est à la distance 3 de Ω ?"],
      ]) } },
    { cle: "seul-deux", beat: 6, scene: "table", tag: SE + "2022 rattrapage", set: TAB("deux"), sujet: "deux plans tangents à une sphère",
      text: ["Un autre sujet. Question 3 c), 0,5 point.", "« Déterminer les deux valeurs de *a* pour lesquelles le plan (*P*_{a}) est tangent à la sphère (*S*). »"],
      verifie: { label: "Que trouves-tu ?", ...VF([
        ["*a* = 1 et *a* = 3", true, "Oui : 3*a* − 6 = 3 ou 3*a* − 6 = −3. Un plan de chaque côté."],
        ["*a* = 2 et *a* = 3", false, "*a* = 2 donne une distance nulle : le plan passe par le centre.", "|3*a* − 6| doit valoir *R*."],
        ["*a* = −3 et *a* = 3", false, "Pour *a* = −3, la distance vaut 15.", "Quels nombres ont pour valeur absolue 3 ?"],
      ]) } },
    { cle: "seul-centre", beat: 6, scene: "table", tag: SE + "2024 rattrapage", set: TAB("centre"), sujet: "le centre du cercle de coupe",
      text: ["Question 3 c), 0,25 point.", "« Existe-t-il un plan (*Q*_{m}) qui coupe la sphère (*S*) suivant un cercle de centre *A* ? Justifier. »", `On a *ΩA⃗*${co(vec(R24.O, R24.A))}.`],
      verifie: { label: "Quel argument répond à la question ?", ...VF([
        ["Aucune normale n’est colinéaire à *ΩA⃗*", true, "Oui, et la réponse est non : si A est le centre, (ΩA) est perpendiculaire au plan. Or (1 ; 1 ; *m*) et (2 ; 0 ; 2) ne sont jamais colinéaires : le premier a pour *y* 1, le second 0."],
        ["A n’est pas un point de la sphère (*S*)", false, `C’est vrai, *ΩA* = ${long(vec(R24.O, R24.A))} < 3. Mais le centre du cercle n’est jamais sur la sphère.`, "Le centre d’un cercle est-il sur le bord ?"],
        ["A est un point de tous les plans (*Q*_{m})", false, "Être dans le plan ne suffit pas pour être le centre.", "Quelle droite relie Ω au centre du cercle ?"],
      ]) } },
    { cle: "seul-deux-plans", beat: 6, scene: "table", tag: SE + "2023 rattrapage", set: TAB("plans"), sujet: "deux plans qui se coupent suivant une droite",
      text: ["Question 3 b), 0,5 point.", "« Montrer que les plans (*Q*) et (*ABC*) se coupent suivant la droite (*BC*) »", "Les deux normales ne sont pas colinéaires : les plans se coupent suivant une droite."],
      verifie: { label: "Que faut-il encore vérifier ?", ...VF([
        ["B et C sont dans (*Q*)", true, "Oui : −4 + 0 − 5 + 9 = 0, et 8 − 10 − 7 + 9 = 0. Deux points communs, donc toute la droite (BC)."],
        ["B est dans (*Q*)", false, "Un point commun ne fixe pas la droite.", "Combien de points faut-il pour fixer une droite ?"],
        ["(*Q*) ⊥ (ABC)", false, "Ils ne le sont pas : 2 + 4 − 2 = 4. Et cela ne donnerait pas (BC).", "Qu’est-ce qui fixe une droite ?"],
      ]) } },
    { cle: "bac-redige", beat: 6, scene: "tranche", tag: SE + "2018 normale", set: T({ d: N18C.d, R: N18.R, lD: 0, tit: `(ABC) : ${eqPlan(N18.P)}`, sub: `(*S*) : centre Ω${co(N18.O)}, rayon ${N18.R}` }), sujet: "rédiger la coupe d’une sphère par un plan",
      text: ["Une question neuve, à rédiger seul : c’est l’exercice 1 du sujet."],
      html: () => ix(`<p>On a trouvé avant : le plan (ABC) a pour équation <span class="nw">${eqPlan(N18.P)}</span>. La sphère (*S*) a pour centre Ω${co(N18.O)} et pour rayon ${N18.R}. La droite (Δ) passe par Ω, elle est orthogonale au plan (ABC), et elle est donnée par ${dr(N18.O, N18.P.slice(0, 3))}.</p><blockquote class="ps-cite"><p>3) b) (0,5) Déterminer les coordonnées de *H* point d’intersection de la droite (Δ) et du plan (*ABC*)</p><p>4) (0,75) Vérifier que <span class="nw">*d*(Ω, (*ABC*)) = 3</span>, puis montrer que le plan (*ABC*) coupe la sphère (*S*) selon un cercle de rayon 4, dont on déterminera le centre.</p></blockquote>`),
      etats: [{ p: { plan: 1, disq: 1, axe: 1, lD: 1, pH: 1, tri: 1, tO: "5", tH: "3", tr: "4" } }],
      redige: { sur: 1.25, p: { plan: 1, disq: 1, axe: 1, lD: 1, pH: 1, tri: 1, tO: "5", tH: "3", tr: "4" },
        consigne: "Prends une feuille. Rédige les deux questions, comme au bac. Ensuite, on compare.",
        indices: ["Pour H : remplace *x*, *y* et *z* par leurs expressions en *t* dans l’équation du plan.", "Pour le cercle : compare la distance au rayon, puis sers-toi du triangle rectangle de sommets Ω, H et un point du cercle."],
        lignes: [
          { t: "J’ai remplacé dans l’équation du plan : <span class=\"nw\">2(1 + 2*t*) + 2(2*t*) + (1 + *t*) + 6 = 0</span>, soit <span class=\"nw\">9*t* + 9 = 0</span>.", p: 0.25 },
          { t: `J’ai trouvé <span class="nw">*t* = ${sq(N18H.t)}</span>, donc <span class="nw">H${co(N18H.H)}</span>.`, p: 0.25 },
          { t: `J’ai calculé la distance : ${mathe("d(\\Omega,(ABC))=\\dfrac{|2+0+1+6|}{\\sqrt{4+4+1}}=\\dfrac{9}{3}=3", "d(Ω, (ABC)) = |2 + 0 + 1 + 6|/√(4 + 4 + 1) = 9/3 = 3")}.`, p: 0.25 },
          { t: `J’ai comparé, 3 &lt; 5 : le plan coupe la sphère selon un cercle, de rayon ${mathe("r=\\sqrt{25-9}=4", "r = √(25 − 9) = 4")}.`, p: 0.25 },
          { t: "J’ai donné le centre, avec sa raison : c’est <span class=\"nw\">H(−1 ; −2 ; 0)</span>, le point où la perpendiculaire à (ABC) passant par Ω coupe ce plan.", p: 0.25 }],
        note: "Calculer la distance avec *ΩH* = 3 est juste aussi. Le sujet compte 0,5 point, puis 0,75 point. Le partage ligne par ligne est le nôtre." } },

    /* ===== 7. Bilan ===== */
    { cle: "fin", beat: 7, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
      text: ["Fin de la séance. L’orange se résume en trois longueurs : 5, 3 et 4."], html: () => profileHTML() },
  ];

  // une scène qui change de décor saute à son état de départ : un fondu montrerait une figure à moitié changée
  let av = null;
  STEPS.forEach((st) => { if (st.d == null && (st.scene === "mat" || st.scene === "tranche" || st.scene === "coupe") && !(av && av.scene === st.scene && st.cle === "coupe")) st.d = 1; av = st; });

  const pose = (p) => (typeof p === "string" ? ix(p) : p && typeof p === "object" ? { ...p, t: ix(p.t) } : p);
  const poseOpts = (Q) => { if (!Q) return; if (Q.label) Q.label = `<span>${ix(Q.label)}</span>`; if (Q.apres && Q.apres.html) Q.apres.html = ix(Q.apres.html); };
  STEPS.forEach((st) => {
    if (typeof st.text === "function") { const f = st.text; st.text = () => f().map(pose); } else st.text = st.text.map(pose);
    if (st.deriv) st.deriv.forEach((x) => { x.r = ix(x.r); });
    poseOpts(st.pari); poseOpts(st.verifie);
    if (st.redige) { const R = st.redige; R.indices = R.indices.map(ix); R.lignes.forEach((l) => { l.t = ix(l.t); }); R.note = ix(R.note); }
  });

  /* ---------- fiches de mots ---------- */
  const mots = {
    coordonnees: { t: "repère orthonormé", d: "Trois axes perpendiculaires deux à deux, avec la même unité. Chaque point a trois coordonnées : *x*, *y*, *z*. L’idée de décrire les figures par des nombres vient de Descartes, en 1637." },
    "produit-scalaire": { t: "produit scalaire", d: "*u⃗* · *v⃗* = *xx*′ + *yy*′ + *zz*′, dans un repère orthonormé. C’est un nombre, qui peut être négatif." },
    "vecteur-normal": { t: "vecteur normal", d: "Un vecteur non nul, orthogonal à toutes les droites du plan. Un plan en a une infinité, tous colinéaires." },
    colineaires: { t: "vecteurs colinéaires", d: "Deux vecteurs de même direction : l’un est l’autre multiplié par un nombre. (2 ; −4 ; 4) et (1 ; −2 ; 2) sont colinéaires." },
    "representation-parametrique": { t: "représentation paramétrique", d: "Trois égalités qui donnent *x*, *y*, *z* en fonction d’un nombre *t*. On y lit un point (pour *t* = 0) et une direction (les nombres devant *t*)." },
    "distance-point-plan": { t: "distance d’un point à un plan", d: "La longueur du plus court chemin du point au plan. Elle va jusqu’au pied de la perpendiculaire. Elle est nulle quand le point est dans le plan." },
    sphere: { t: "sphère", d: "Tous les points de l’espace à la distance *R* d’un centre Ω. C’est la surface seule : le centre n’en fait pas partie." },
    "plan-tangent": { t: "plan tangent", d: "Un plan qui touche la sphère en un seul point. Au point de contact, il est perpendiculaire au rayon." },
    "orthogonal-perpendiculaire": { t: "orthogonal, perpendiculaire", d: "Deux droites perpendiculaires se coupent à angle droit. « Orthogonal » se dit aussi pour deux vecteurs, ou pour deux droites qui ne se coupent pas. Pour une droite et un plan, les sujets écrivent les deux mots." },
  };
  Object.values(mots).forEach((m) => { m.d = ix(m.d); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return !st || j == null ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const paris = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), faits = paris.filter((s) => bet(s.cle) != null).length;
    const rows = [["rappel", "la distance d’un point à un plan"], ["developpee", "le centre d’une sphère développée"], ["coupe", "le rayon du cercle de coupe"], ["seul-h", "le pied de la perpendiculaire, au bac"], ["seul-contact", "le point de contact, au bac"]]
      .map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${t}</li>`; }).join("");
    return `<p class="res">${phrase}${faits ? ` Tu as aussi fait ${faits} pari${faits > 1 ? "s" : ""}.` : ""}</p><a class="lien-exos" href="/pilote/plans-spheres/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul><div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Un signe perdu, l’angle droit : exercice 1.</li><li>L’équation d’un plan, sa normale : exercice 2.</li><li>Le point et la direction, le bon ${ix("*t*")} : exercice 3.</li><li>Le centre et le rayon d’une sphère : exercice 4.</li><li>La distance, le cercle, son centre : exercice 5.</li><li>Une droite et une sphère : exercice 6.</li></ol></div></details>
<p class="small">La suite du chapitre : et si on ne te donne que trois points du plan, sans vecteur normal ?</p>`;
  }

  /* ---------- les gestes : un curseur, montré après la réponse (la feuille de style le cache avant) ---------- */
  const curseur = (id, nom, aria, min, max, pas, v) => `<div class="ctl ps-ctl"><label class="ps-cur"><span>${nom}</span><input id="${id}" type="range" min="${min}" max="${max}" step="${pas}" value="${v}" aria-label="${aria}"><output id="${id}-o" for="${id}"></output></label></div>`;
  const brancher = (id, lire, poser) => {
    const i = $(`#${id}`), o = $(`#${id}-o`); if (!i) return;
    o.innerHTML = lire(Number(i.value));
    i.addEventListener("input", () => { ctx.stop(); const v = Number(i.value); o.innerHTML = lire(v); poser(v); });
  };
  const CTL = {
    angle: {
      html: () => curseur("ps-th", "angle", "Angle entre les deux vecteurs, en degrés", 0, 180, 5, 90),
      init() { brancher("ps-th", (v) => `${v}°`, (v) => { const s = scenes.coupe; s.p.th = v; s.render(); }); },
    },
    avance: {
      html: () => curseur("ps-t", "<i>t</i>", "Nombre de fois que l’on ajoute le vecteur normal", -3, 1, 1, -1),
      init() { brancher("ps-t", (v) => `<span class="nw">${sq(v)} : ${co(plus(C, n, v))}</span>`, (v) => { const s = scenes.mat; s.p.vt = 1; s.p.t = v; s.render(); }); },
    },
    glisse: {
      html: () => curseur("ps-d", "distance", "Distance du plan au centre, en centimètres", 0, 6.5, 0.1, 2.5),
      init() { brancher("ps-d", (v) => `${fr(v, 1)} cm`, (v) => { const s = scenes.tranche; Object.assign(s.p, { d: v, lect: 1, axe: 1 }); s.render(); }); },
    },
  };

  return {
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, ix(t)])),
    plain: (s) => s.replace(/⃗/g, "").replace(/‖([a-z])‖/g, "norme de $1").replace(/·/g, " scalaire ").replace(/→/g, " vers "),
  };
});
}
