/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le produit vectoriel » (géométrie dans l'espace, 2 sur 2), V3. Plan : docs/refonte/specs/geometrie-produit-vectoriel.md.
 *
 * Sept parties, 33 étapes : trois points (l'énigme du tabouret), ce qu'il faut savoir, deux vecteurs et un troisième, sa longueur
 * (l'aire, puis la hauteur), s'en servir, le bac (2022 normale commentée, 2023 normale menée par l'élève, 2019 normale à rédiger), le bilan. Elle
 * suit « Plans et sphères » : mêmes mots (le mât, le sol, le pied de la perpendiculaire), mêmes notations.
 *
 * Scènes : produit-vectoriel-scenes-{a,b}.js. Les calculs sont dans produit-vectoriel-outils.js. Le déroulé est dans noyau.js.
 * Écriture des textes : *x* italique, *n⃗* ou *AM⃗* vecteur (rendu KaTeX dans le panneau), _{…} indice, ^{…} exposant.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./produit-vectoriel-autrement";
import { outilsPS, co, sq, eqPlan, texPlan, eqSphere, texSphere, eqDev, long, affine } from "./plans-spheres-outils";
import { vect, ligneVect, texLigne, planTrois, distDroite, sca, vec, srac, norme2, SAV, PREM, FAUX, ALI, RAP, LONG, MOI, TROIS, R17, N19, N22, N23, N23P } from "./produit-vectoriel-outils";
import { fr } from "./radioactivite-outils";
import { scenesA } from "./produit-vectoriel-scenes-a";
import { scenesB } from "./produit-vectoriel-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsPS(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const W1 = vect(PREM.u, PREM.v), WR = vect(RAP.u, RAP.v);
  const AB0 = vec(TROIS.A, TROIS.B), AC0 = vec(TROIS.A, TROIS.C), W0 = vect(AB0, AC0), P0 = planTrois(TROIS.A, TROIS.B, TROIS.C), P0f = [P0[0], -P0[1], P0[2], P0[3]];
  const OA17 = vec(R17.O, R17.A), W17 = vect(OA17, R17.u), D17 = distDroite(R17.O, R17.A, R17.u);
  const AB2 = vec(N22.A, N22.B), AC2 = vec(N22.A, N22.C), W2 = vect(AB2, AC2), P2 = planTrois(N22.A, N22.B, N22.C);
  const AB9 = vec(N19.A, N19.B), AC9 = vec(N19.A, N19.C), W9 = vect(AB9, AC9), P9 = planTrois(N19.A, N19.B, N19.C);
  const AB3 = vec(N23.A, N23.B), AC3 = vec(N23.A, N23.C), W3 = vect(AB3, AC3), n3 = W3.map((x) => x / 4), DO3 = vec(N23.D, N23.O);
  const aireR = LONG.lu * LONG.lv;
  const virg = (X) => `(${X.map(sq).join(",")})`;   // les coordonnées écrites comme dans les sujets
  const somme = (u, v) => u.map((x, i) => { const y = x * v[i]; return `${i ? (y < 0 ? " − " : " + ") : y < 0 ? "−" : ""}${Math.abs(y)}`; }).join("");
  const lig = (u, v, i) => `${ligneVect(u, v, i)} = ${sq(vect(u, v)[i])}`;

  /* ---------- les jeux de la scène `composantes`, les lignes de la scène `table` ---------- */
  const AB = "*AB⃗*", AC = "*AC⃗*";
  const JEUX = {
    premiere: { ti: "*u⃗* ∧ *v⃗*, ligne par ligne", ...PREM, r: [{ n: 1, fort: 1, t: lig(PREM.u, PREM.v, 0) }] },
    milieu: { ti: "La copie d’un élève", ...PREM, r: [{ t: "2×4 − 3×1 = 5" }, { t: "1×4 − 3×2 = −2" }, { t: "1×1 − 2×2 = −3" }], b: [{ t: `*w⃗*${co(FAUX)}` }, { petit: 1, t: `*u⃗* · *w⃗* = ${somme(PREM.u, FAUX)} = ${sq(sca(PREM.u, FAUX))}` }] },
    juste: { ti: "La copie, corrigée", ...PREM, r: [{ t: lig(PREM.u, PREM.v, 0) }, { n: 1, fort: 1, t: lig(PREM.u, PREM.v, 1) }, { t: lig(PREM.u, PREM.v, 2) }], b: [{ n: 1, t: `*u⃗* ∧ *v⃗* = ${co(W1)}` }, { n: 1, petit: 1, t: `*u⃗* : ${somme(PREM.u, W1)} = 0` }, { n: 1, petit: 1, t: `*v⃗* : ${somme(PREM.v, W1)} = 0` }] },
    alignes: { ti: "Trois points A, B, C", nu: AB, nv: AC, ...ALI, b: [{ n: 1, fort: 1, t: `${AC} = −2 ${AB}` }] },
    rappel: { ti: "Deux vecteurs", ...RAP, b: [{ n: 1, fort: 1, t: `*u⃗* ∧ *v⃗* = ${co(WR)}` }] },
    trois: { ti: `A${co(TROIS.A)} · B${co(TROIS.B)} · C${co(TROIS.C)}`, nu: AB, nv: AC, u: AB0, v: AC0, b: [{ t: `${AB} ∧ ${AC} = ${co(W0)}` }, { n: 1, fort: 1, t: `(ABC) : ${eqPlan(P0)}` }] },
    copie: { ti: `A${co(N22.A)} · B${co(N22.B)} · C${co(N22.C)}`, nu: AB, nv: AC, u: AB2, v: AC2, r: [{ n: 1, t: lig(AB2, AC2, 0) }, { n: 2, t: lig(AB2, AC2, 1) }, { n: 3, fort: 1, t: lig(AB2, AC2, 2) }] },
    seul: { ti: `A${co(N23.A)} · B${co(N23.B)} · C${co(N23.C)}`, nu: AB, nv: AC, u: AB3, v: AC3, r: [{ n: 1, t: lig(AB3, AC3, 0) }, { n: 1, fort: 1, t: lig(AB3, AC3, 1) }, { n: 1, t: lig(AB3, AC3, 2) }], b: [{ n: 1, t: `${co(W3)} = 4${co(n3)}` }] },
  };
  const TABLES = {
    controle: { ti: "Une copie, avec une faute", lignes: [{ t: eqPlan(P0f) }, { t: `A${co(TROIS.A)}` }, { t: `B${co(TROIS.B)}` }, { t: `C${co(TROIS.C)}` }, { n: 1, fort: 1, t: "en B : −2 − 2 = −4" }] },
    r17: { ti: "Un point et une droite", lignes: [{ t: `Ω${co(R17.O)}` }, { t: `(Δ) passe par A${co(R17.A)}` }, { t: `direction : *u⃗*${co(R17.u)}` }, { t: `*ΩA⃗* ∧ *u⃗* = ${co(W17)}` }, { n: 1, fort: 1, t: `*d*(Ω, (Δ)) = ${srac(D17.n2)}/${srac(D17.u2)} = √2` }] },
    enonce: { ti: "L’énoncé", pas: 66, lignes: [{ petit: 1, t: "« Dans l’espace rapporté à un repère orthonormé" }, { petit: 1, t: "direct (*O* ; *i⃗*, *j⃗*, *k⃗*), on considère les points" }, { petit: 1, t: `*A*${virg(N22.A)}, *B*${virg(N22.B)} et *C*${virg(N22.C)} »` }, { petit: 1, t: "« Montrer que *AB⃗* ∧ *AC⃗* = *i⃗* + *k⃗* »" }] },
    aire: { ti: "Le même sujet", lignes: [{ t: `${AB} ∧ ${AC} = 4${co(n3)}` }, { t: `${AC}${co(AC3)}` }, { n: 1, fort: 1, t: "aire du triangle : 12 ÷ 2 = 6" }, { n: 1, fort: 1, t: "distance : 12 ÷ 6 = 2" }] },
    pied: { ti: "D est le milieu de [AC]", lignes: [{ t: `D${co(N23.D)}  ·  Ω${co(N23.O)}` }, { t: "« Vérifier que *DΩ⃗* = ¼ ( *AB⃗* ∧ *AC⃗* ) »" }, { t: `*DΩ⃗*${co(DO3)}` }, { n: 1, fort: 1, t: "D : le pied de la perpendiculaire" }] },
    n19: { ti: "Trois points", lignes: [{ t: `A${co(N19.A)}` }, { t: `B${co(N19.B)}` }, { t: `C${co(N19.C)}` }, { n: 1, t: `${AB}${co(AB9)}  ·  ${AC}${co(AC9)}` }, { n: 1, fort: 1, t: `${AB} ∧ ${AC} = ${co(W9)}` }, { n: 1, fort: 1, t: `(ABC) : ${eqPlan(P9)}` }] },
    rayon: { ti: "Le même sujet", lignes: [{ petit: 1, t: "« Soit (*S*) la sphère d’équation" }, { t: `${eqDev(N23.k)} »` }, { n: 1, fort: 1, t: eqSphere(N23.S.O, N23.S.R2) }] },
  };
  const FIN = [
    ["Trois points : une normale.", "deux vecteurs, un produit vectoriel"],
    ["Contrôle : deux produits scalaires nuls.", "la ligne du milieu commence par le bas"],
    ["Sa longueur : le parallélogramme.", "la moitié donne l’aire du triangle"],
    ["Divisée par la base : une distance.", "du point à la droite, à angle droit"],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O, JEUX, TABLES, FIN);

  /* ---------- écritures pour le panneau ---------- */
  const escA = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
  const mathe = (tex, alt) => `<span class="m" data-tex="${escA(tex)}">${alt}</span>`;
  const conv = (p) => {
    const vecs = [];
    return p
      .replace(/\*([A-ZΩ]{1,2}|[a-z0])⃗\*/g, (m, l) => { const L2 = l.replace("Ω", "\\Omega "); vecs.push(mathe(l.length > 1 ? `\\overrightarrow{${L2}}` : `\\vec{${L2}}`, `${l}⃗`)); return `\u0001${vecs.length - 1}\u0002`; })
      .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
      .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
      .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
      .replace(/\u0001(\d+)\u0002/g, (m, k) => vecs[Number(k)]);
  };
  // un calcul et un triplet ne se coupent pas en fin de ligne : espaces insécables autour des signes
  const souder = (p) => p.replace(/ ([=≠<>+−×÷∧·]) /g, "\u00a0$1\u00a0").replace(/([\dkt]) ; (?=[−\d])/g, "$1\u202f;\u00a0");
  const ix = (s) => (typeof s !== "string" ? s : s.split(/(<[^>]+>|\[\[[^\]|]*\|)/).map((p, i) => (i % 2 ? p : conv(souder(p)))).join(""));

  const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });

  /* l'état complet d'une scène : elle garde ses paramètres d'une étape à l'autre, on les pose donc tous */
  const PLACE = '<div class="pv-place"></div>';      // la place du curseur, réservée dans la suite de la réponse
  const SOL = (o) => ({ dc: "sol", lu: 4, lv: 3, th: 60, u: 1, v: 1, par: 0, w: 0, w2: 0, vert: 0, eq: 1, nu: "*u⃗*", nv: "*v⃗*", nw: "", nw2: "", pts: 0, a: 0, ds: 0, la: 0, lect: 0, tb: 0, tp: 0, tit: "", sub: "", bas: "", ...o });
  const T = (o) => ({ d: 3, R: 3, plan: 0, disq: 0, axe: 0, tri: 0, tO: "", tH: "", tr: "", pH: 0, nH: "H", pA: 0, nA: "A", da: 4, p2: 0, q1: "", q2: "", tit: "", sub: "", bas: "", ...o });
  const COUPE = (o) => ({ dc: "aire", bx: 4, vx: 0, vy: 3, ech: 100, diag: 0, hau: 0, pts: 0, tb: "", tv: "", th: "", tc: "", t1: "", t2: "", s: 0, rv: 0, pl: 0, dl: 0, ra: 0, ac: 0, pA: 0, pC: 0, pD: 0, tit: "", sub: "", ...o });
  const JEU = (k, cache = 0, o = {}) => ({ J: k, cache, cr: 0, rv: 0, ...o });
  const TAB = (k) => ({ T: k, rv: 0 });
  const rv = (d = 800) => [{ p: { rv: 1 }, d }];
  const VUV = "*u⃗* ∧ *v⃗*";
  const CROIX = [{ p: { cr: 1 }, d: 700, w: 200 }, { p: { cr: 2 }, d: 700, w: 200 }, { p: { rv: 1 }, d: 600 }];
  const MO = { bx: MOI.base, vx: Math.sqrt(MOI.cote ** 2 - MOI.h ** 2), vy: MOI.h, ech: 82, pts: 1 };
  const SE = "Sciences expérimentales, ";

  /* ---------- les 7 parties (32 étapes) ---------- */
  const BEATS = [
    { name: "Trois points", court: "Points" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Deux vecteurs, un troisième", court: "Calculer" },
    { name: "Sa longueur", court: "Longueur" },
    { name: "S’en servir", court: "Servir" },
    { name: "Au bac : à toi", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. Trois points ===== */
    { cle: "tabouret", beat: 0, scene: "dresse", set: SOL({ dc: "tab", tit: "Un sol bosselé" }),
      text: ["Boiter, c’est avoir un pied en l’air.", "Sur ce sol bosselé, la chaise à quatre pieds boite. On va poser un tabouret à trois pieds."],
      pari: { label: "Que fera le tabouret\u202f?", ...BET([
        ["Il boitera, à certains endroits", "Trois bouts de pied sont toujours dans un même plan. On trouve une position où aucun ne reste en l’air."],
        ["Il ne boitera à aucun endroit", "Oui : trois points non alignés sont dans un plan, et un seul.", 1],
        ["Il boitera si ses pieds sont inégaux", "Des pieds inégaux le font pencher, pas boiter."],
      ]), reveal: [{ p: { tb: 1 }, d: 1300, w: 300 }, { p: { tp: 1 }, d: 700 }],
      apres: { html: "<p>Au bac, on te donne trois points. Le plus souvent, on te donne aussi l’équation du plan (ABC) : à toi de la démontrer.</p>" } } },
    { cle: "deux-conditions", beat: 0, scene: "dresse", set: SOL({ pts: 1, nu: AB, nv: AC, tit: "Le plan (ABC)" }), sujet: "ce que doit vérifier un vecteur normal",
      text: ["Un point du plan, tu en as trois.", "Il manque un [[vecteur-normal|vecteur normal]] *n⃗*."],
      verifie: { label: "À quoi doit-il être orthogonal ?", reveal: [{ p: { nw: "*n⃗*", w: 1 }, d: 1300 }], ...VF([
        ["À *AB⃗* et à *AC⃗*", true, "Oui : deux directions du sol suffisent pour planter le mât droit."],
        ["À *AB⃗* seulement", false, "Un mât orthogonal à (AB) peut encore pencher.", "Si le mât penche d’avant en arrière, reste-t-il orthogonal à *AB⃗* ?"],
        ["À *OA⃗* et à *OB⃗*", false, "L’origine O n’est pas forcément dans le plan.", "Quels vecteurs sont couchés dans le plan ?"],
      ]) } },
    /* ===== 1. Ce qu'il faut savoir ===== */
    { cle: "savoir", beat: 1, scene: "dresse", set: SOL({ u: 0, v: 0, eq: 0, w: 1, th: 90, a: 1, nw: "*n⃗*", tit: `A${co(SAV.A)}`, sub: `*n⃗*${co(SAV.n)}` }), sujet: "écrire l’équation d’un plan avec un point et une normale",
      text: [`Une fois ce vecteur trouvé, le reste est un rappel. Un autre plan passe par A${co(SAV.A)}.`, `*n⃗*${co(SAV.n)} est un [[vecteur-normal|vecteur normal]] à ce plan.`],
      verifie: { label: "Quelle est son équation ?", ...VF([
        [eqPlan(SAV.P), true, "Oui : 1(*x* − 3) + 2*y* + 1(*z* − 1) = 0, développé."],
        ["3*x* + *z* − 4 = 0", false, "Tu as mis le point à la place de la normale.", "Quels nombres se placent devant *x*, *y*, *z* ?"],
        [eqPlan([...SAV.n, 4]), false, "Remplace par A : 3 + 0 + 1 + 4 ne fait pas 0.", "Remplace *x*, *y*, *z* par ceux de A."],
      ]) } },

    /* ===== 2. Deux vecteurs, un troisième ===== */
    { cle: "dresse", beat: 2, scene: "dresse", set: SOL({ nw: VUV, tit: "Deux vecteurs dans un plan" }),
      text: ["Reste à trouver le vecteur normal. Deux vecteurs *u⃗* et *v⃗* sont couchés dans un plan.", "On cherche des vecteurs non nuls, orthogonaux aux deux à la fois."],
      pari: { label: "Combien y en a-t-il ?", ...BET([
        ["Un seul", "Le mât en est un. Un mât deux fois plus haut en est un autre."],
        ["Deux, de sens opposés", "Vers le haut et vers le bas, oui. Mais chaque sens en contient beaucoup : des courts et des longs."],
        ["Une infinité", "Oui, tous sur la même verticale : vers le haut ou vers le bas, courts ou longs.", 1],
      ]), reveal: [{ p: { vert: 1 }, d: 900, w: 500 }, { p: { w: 1 }, d: 1300 }],
      apres: { html: "<p>On en choisit un, qui se calcule. C’est le <b>[[produit-vectoriel|produit vectoriel]]</b> de *u⃗* et *v⃗*. On le note *u⃗* ∧ *v⃗*.</p>" } } },
    { cle: "ordre", beat: 2, scene: "dresse", tag: "Dublin, 1843", set: SOL({ lu: 3, lv: 3, th: 90, w: 1, nu: "*i⃗*", nv: "*j⃗*", nw: "*k⃗*", nw2: "−*k⃗*", tit: "*i⃗* ∧ *j⃗* = *k⃗*" }),
      text: ["À Dublin, en 1843, [[hamilton|Hamilton]] trouve une multiplication d’un genre nouveau. Le produit vectoriel en viendra.", "Avec nos vecteurs, elle donne *i⃗* ∧ *j⃗* = *k⃗*. On échange les deux facteurs."],
      pari: { label: "Que vaut *j⃗* ∧ *i⃗* ?", ...BET([
        ["*k⃗*", "C’est vrai des nombres : 2 × 3 = 3 × 2. Ici, l’ordre change le sens."],
        ["−*k⃗*", "Oui : même direction, même longueur, sens opposé.", 1],
        ["*0⃗*", "Il reste orthogonal aux deux, avec la même longueur. Seul son sens change."],
      ]), reveal: [{ p: { w2: 1 }, d: 1300 }],
      apres: { html: "<p>*v⃗* ∧ *u⃗* = −(*u⃗* ∧ *v⃗*). Les deux sont normaux au plan : l’un ou l’autre convient pour écrire son équation.</p>" } } },
    { cle: "premiere", beat: 2, scene: "composantes", set: JEU("premiere", 1), sujet: "calculer une composante du produit vectoriel",
      text: ["Dans un [[repere-direct|repère orthonormé direct]], *u⃗* ∧ *v⃗* se calcule ligne par ligne.", "Pour la première composante, <b>cache la première ligne</b>.", "Puis croise : le produit en descendant, moins le produit en montant."],
      verifie: { label: "Quel calcul donne la première composante ?", reveal: CROIX, ...VF([
        ["2×4 − 3×1", true, "Oui : 8 − 3 = 5."],
        ["3×1 − 2×4", false, "Tu as commencé en montant : tu trouves −5.", "Pars du nombre en haut à gauche, puis descends."],
        ["2×1 − 3×4", false, "Tu as multiplié sans croiser.", "Relie par une diagonale : 2 avec quel nombre ?"],
      ]) } },
    { cle: "milieu", beat: 2, scene: "composantes", set: JEU("milieu"), sujet: "trouver une faute avec le contrôle",
      text: ["Un élève fait les trois lignes de la même façon.", "Contrôle : *u⃗* · *w⃗* = −8. Il fallait 0. Un seul signe est faux."],
      verifie: { label: "Quelle composante corriges-tu ?", reveal: [{ p: { J: "juste", cache: 2, cr: 0, rv: 0 }, d: 1 }, { p: { cr: 1 }, d: 700, w: 200 }, { p: { cr: 2 }, d: 700, w: 200 }, { p: { rv: 1 }, d: 600, w: 700 }, { p: { cache: 0 }, d: 1 }], ...VF([
        ["La deuxième", true, "Oui : avec 2, on a 5 + 4 − 9 = 0. Et avec *v⃗* : 10 + 2 − 12 = 0."],
        ["La première", false, "Avec −5 : −5 − 4 − 9 ne fait pas 0.", "Change un signe à la fois, et refais le contrôle."],
        ["La troisième", false, "Avec 3 : 5 − 4 + 9 ne fait pas 0.", "Change un signe à la fois, et refais le contrôle."],
      ]), apres: { html: "<p><b>La ligne du milieu commence par le bas</b> : 3×2 − 1×4 = 2. Garde ce contrôle : deux produits scalaires nuls. Il vérifie la direction, pas le sens ni la longueur.</p>" } } },
    { cle: "colineaires", beat: 2, scene: "dresse", ctl: "ferme", set: SOL({ w: 1, nw: VUV, lect: 0, tit: "L’angle entre *u⃗* et *v⃗* : 60°" }),
      text: ["*u⃗* et *v⃗* gardent leurs longueurs. On referme l’angle : *v⃗* tourne vers *u⃗*, de 60° à 0°."],
      pari: { label: "Que devient le vecteur dressé ?", ...BET([
        ["Il garde sa longueur", "Fais tourner *v⃗* : plus l’angle se ferme, plus il raccourcit."],
        ["Il raccourcit, jusqu’à 0", "Oui : alignés, les deux vecteurs ne fixent plus un plan.", 1],
        ["Il se couche sur *u⃗*", "Il reste orthogonal à *u⃗* : il ne peut pas se coucher."],
      ]), reveal: [{ p: { tit: "On referme l’angle" }, d: 1 }, { p: { th: 0 }, d: 2600 }],
      apres: { html: "<p>*u⃗* ∧ *v⃗* = *0⃗* quand les vecteurs sont [[colineaires|colinéaires]], et seulement alors. Contrôle : <span class=\"nw\">(1 ; 2 ; 3) ∧ (2 ; 4 ; 6) = (0 ; 0 ; 0)</span>.</p>" + PLACE } } },
    { cle: "alignes", beat: 2, scene: "composantes", set: JEU("alignes"), sujet: "lire deux vecteurs partis du même point",
      text: ["On te donne trois points A, B, C.", `On a calculé *AB⃗*${co(ALI.u)} et *AC⃗*${co(ALI.v)}.`],
      verifie: { label: "Que peux-tu dire des trois points ?", reveal: rv(), ...VF([
        ["Ils sont alignés", true, "Oui : *AC⃗* = −2 *AB⃗*, donc *AB⃗* ∧ *AC⃗* = *0⃗*."],
        ["Ils forment un triangle rectangle en A", false, "Il faudrait un produit <b>scalaire</b> nul. Ici, il vaut −12.", "Un angle droit en A demande *AB⃗* · *AC⃗* = 0. Calcule ce produit."],
        ["Ils définissent un plan et un seul", false, "Le tabouret aurait ses trois pieds sur une ligne : il basculerait.", "Compare les coordonnées des deux vecteurs."],
      ]), apres: { html: "<p>Si *AB⃗* ∧ *AC⃗* ≠ *0⃗*, les points A, B, C ne sont pas alignés. Le sujet de 2023, au rattrapage, demande de le déduire ainsi.</p>" } } },

    /* ===== 3. Sa longueur ===== */
    { cle: "longueur", beat: 3, scene: "dresse", ctl: "ouvre", set: SOL({ th: 30, w: 1, par: 1, ds: 1, la: 1, lect: 1, nw: VUV, tit: "Deux longueurs fixes : 4 et 3" }),
      text: ["Les longueurs de *u⃗* et *v⃗* ne changent pas : 4 et 3.", "On ouvre l’angle, de 30° à 150°."],
      pari: { label: "Quand le vecteur dressé est-il le plus long ?", ...BET([
        ["À 30°", "Souviens-toi : quand l’angle se ferme, il raccourcit."],
        ["À 90°", "Oui. Regarde le parallélogramme : lui aussi est alors le plus grand.", 1],
        ["À 150°", "À 180°, les vecteurs sont encore alignés : à 150°, il raccourcit déjà."],
      ]), reveal: [{ p: { lect: 2 }, d: 1, w: 200 }, { p: { th: 150 }, d: 3600, w: 300 }, { p: { th: 90 }, d: 1800 }],
      apres: { html: "<p>Ouvre et ferme l’angle : le vecteur et le parallélogramme grandissent et diminuent ensemble.</p>" + PLACE } } },
    { cle: "rectangle", beat: 3, scene: "coupe", set: COUPE({ tb: "4", tv: "3", tit: "*u⃗*(4 ; 0 ; 0) et *v⃗*(0 ; 3 ; 0)", sub: "vus de dessus, à 90°" }), sujet: "ce que mesure la longueur du produit vectoriel",
      text: [`Calculons : *u⃗* ∧ *v⃗* = ${co(vect([4, 0, 0], [0, 3, 0]))}.`, `Sa longueur est ${aireR}.`],
      verifie: { label: "À quoi ce nombre est-il égal, sur la figure ?", reveal: [{ p: { tc: "4 × 3 = 12" }, d: 400 }], ...VF([
        ["À l’aire du rectangle", true, "Oui : 4 × 3 = 12."],
        ["Au périmètre du rectangle", false, "Il vaut 14.", "Calcule-le : 4 + 3 + 4 + 3."],
        ["Au produit scalaire *u⃗* · *v⃗*", false, "Il est nul : les vecteurs sont à angle droit.", "Que vaut le produit scalaire à angle droit ?"],
      ]), apres: { html: "<p>C’est vrai à tout angle : ‖*u⃗* ∧ *v⃗*‖ mesure une <b>[[aire-parallelogramme|aire]]</b>, celle du parallélogramme construit sur *u⃗* et *v⃗*.</p>" } } },
    { cle: "moitie", beat: 3, scene: "coupe", set: COUPE({ ...MO, tit: "Le parallélogramme construit sur *AB⃗* et *AC⃗*" }), sujet: "l’aire d’un triangle",
      text: [`On donne ‖*AB⃗* ∧ *AC⃗*‖ = ${MOI.aire}.`],
      verifie: { label: "Quelle est l’aire du triangle ABC ?", reveal: [{ p: { t1: "10", t2: "10", diag: 1 }, d: 1000 }], ...VF([
        ["10", true, "Oui : la diagonale coupe le parallélogramme en deux triangles de même aire."],
        ["20", false, "C’est le parallélogramme entier.", "Trace [BC] : combien de triangles vois-tu ?"],
        ["40", false, "Tu as multiplié par 2. Le triangle est plus petit que le parallélogramme.", "Trace [BC] : combien de triangles vois-tu ?"],
      ]), apres: { tex: [[tx`\text{Aire}(ABC)=\dfrac12\,\lVert\overrightarrow{AB}\wedge\overrightarrow{AC}\rVert`, "Aire(ABC) = ½ ‖AB ∧ AC‖"]] } } },
    { cle: "hauteur", beat: 3, scene: "coupe", set: COUPE({ ...MO, hau: 1, tb: "5", tv: "6", tc: "", tit: "Le même parallélogramme, d’aire 20" }), sujet: "la distance d’un point à une droite",
      text: [`Le parallélogramme a toujours pour aire ${MOI.aire}. On mesure AC = ${MOI.base} et AB = ${MOI.cote}.`],
      verifie: { label: "Quelle est la distance de B à la droite (AC) ?", reveal: [{ p: { th: "4" }, d: 400 }], ...VF([
        ["4", true, "Oui : c’est la hauteur, et 5 × 4 = 20."],
        ["6", false, "C’est AB, un chemin penché. La distance se mesure à angle droit.", "Quel trait de la figure est cette distance ?"],
        ["2", false, "Tu as divisé 10, l’aire du triangle. C’est celle du parallélogramme, 20, qu’on divise.", "Aire du parallélogramme = base × hauteur."],
      ]), apres: { tex: [[tx`d(M,(D))=\dfrac{\lVert\overrightarrow{AM}\wedge\vec u\rVert}{\lVert\vec u\rVert}`, "d(M, (D)) = ‖AM ∧ u‖ / ‖u‖"]], html: "<p>En haut, l’aire. En bas, la base. A est un point de la droite (*D*), et *u⃗* sa direction. C’est la [[distance-point-droite|distance d’un point à une droite]].</p>" } } },
    { cle: "rappel", beat: 3, scene: "composantes", tag: "Vérifie", set: JEU("rappel"), sujet: "calculer un produit vectoriel",
      text: ["Pause. Réponds sans regarder en arrière.", `Voici *u⃗*${co(RAP.u)} et *v⃗*${co(RAP.v)}.`],
      verifie: { label: "Que vaut *u⃗* ∧ *v⃗* ?", reveal: rv(), ...VF([
        [co(WR), true, "Oui. Contrôle : −2 + 0 + 2 = 0, et <span class=\"nw\">0 − 1 + 1 = 0</span>."],
        [co([WR[0], -WR[1], WR[2]]), false, "Contrôle avec *v⃗* : 0 + 1 + 1 = 2, pas 0. C’est le signe du milieu.", "Fais le contrôle avec *v⃗*."],
        [co(RAP.u.map((x, i) => x * RAP.v[i])), false, "Tu as multiplié ligne par ligne, sans croiser.", "Cache une ligne, croise les deux autres."],
      ]) } },

    /* ===== 4. S'en servir ===== */
    { cle: "trois-points", beat: 4, scene: "composantes", set: JEU("trois"), sujet: "un vecteur normal à partir de trois points",
      text: ["Voici trois points, et le produit vectoriel déjà calculé.", "On veut un vecteur normal au plan (ABC), avec des nombres aussi petits que possible."],
      verifie: { label: "Lequel prends-tu ?", reveal: rv(), ...VF([
        [co(P0.slice(0, 3)), true, `Oui : la moitié de ${co(W0)}, même direction.`],
        [co(AB0), false, "C’est *AB⃗* : il est couché dans le plan.", "Quel vecteur est orthogonal au plan ?"],
        [co(TROIS.A), false, "Ce sont les coordonnées de A, un point du plan.", "Quel vecteur est orthogonal au plan ?"],
      ]), apres: { tex: [[`2(x-1)+y+z=0`, "2(x − 1) + y + z = 0"], [texPlan(P0), eqPlan(P0).replace(/\*/g, "")]], html: "<p>La fin, tu la connais : un point, une normale, une équation.</p>" } } },
    { cle: "controle", beat: 4, scene: "table", set: TAB("controle"), sujet: "contrôler l’équation d’un plan",
      text: ["Une autre copie part des mêmes points. Elle a une faute de signe au milieu.", `Elle trouve ${eqPlan(P0f)}.`],
      verifie: { label: "Quel point révèle la faute ?", reveal: rv(), ...VF([
        ["B", true, "Oui : −2 − 2 = −4, pas 0."],
        ["A", false, "2 − 2 = 0 : A vérifie cette équation, car la copie est partie de A.", "Mets chaque point dans l’équation."],
        ["C", false, "2 − 2 = 0 : C la vérifie aussi.", "Mets chaque point dans l’équation."],
      ]), apres: { html: "<p>Contrôle <b>les trois points</b>. S’ils vérifient l’équation, elle est juste : un seul plan passe par trois points non alignés.</p>" } } },
    { cle: "quel-point", beat: 4, scene: "coupe", set: COUPE({ dc: "glisse", tit: "Le parallélogramme construit sur A" }), sujet: "le choix du point sur la droite",
      text: ["Dans la formule de la distance, A est un point de la droite (*D*).", "On en choisit un autre, A′, plus loin de M."],
      verifie: { label: "Que devient la distance trouvée ?", reveal: [{ p: { hau: 1 }, d: 500, w: 200 }, { p: { tit: "Le parallélogramme glisse jusqu’en A′", s: 1 }, d: 2200 }], ...VF([
        ["Elle reste la même", true, "Oui : le parallélogramme penche plus, mais il garde sa base et sa hauteur."],
        ["Elle grandit, comme A′M", false, "A′M est plus long que AM. Mais la distance à la droite est la hauteur, pas A′M.", "Trace la perpendiculaire à (*D*) issue de M."],
        ["Elle diminue, comme l’angle", false, "L’angle se ferme, mais A′M s’allonge.", "Trace la perpendiculaire à (*D*) issue de M."],
      ]), apres: { html: "<p>Choisis le point de la droite le plus simple.</p>" } } },
    { cle: "distance-droite", beat: 4, scene: "table", tag: SE + "2017 rattrapage", set: TAB("r17"), sujet: "calculer la distance d’un point à une droite",
      text: ["Question 2 b), 0,75 point. Le produit vectoriel est déjà calculé."],
      verifie: { label: "Quelle est la distance de Ω à (Δ) ?", reveal: rv(), ...VF([
        [srac(2), true, "Oui : 2/‖*u⃗*‖ = 2/√2 = √2."],
        ["2", false, "C’est l’aire du parallélogramme. On la divise par la base, ‖*u⃗*‖.", "Aire = base × hauteur. Quelle est la base ?"],
        [long(OA17), false, "C’est *ΩA*, un chemin penché.", "Aire = base × hauteur. Quelle est la base ?"],
      ]), apres: { html: "<p>Le sujet l’écrit : « Montrer que <span class=\"nw\">‖*ΩA⃗* ∧ *u⃗*‖ = √2 ‖*u⃗*‖</span> ». C’est la même égalité, avant de diviser. *ΩA⃗* ou *AΩ⃗* : le sens change, pas la longueur.</p>" } } },
    { cle: "droite-sphere", beat: 4, scene: "coupe", tag: SE + "2017 rattrapage", set: COUPE({ dc: "perce", tit: "Une sphère de centre Ω et de rayon 2", sub: "*d*(Ω, (Δ)) = √2" }), sujet: "la position d’une droite et d’une sphère",
      text: ["La suite de la question. La sphère (*S*) a pour centre Ω et pour rayon 2.", "La distance de Ω à la droite (Δ) est √2."],
      verifie: { label: "Que partagent la droite et la sphère ?", reveal: [{ p: { rv: 1 }, d: 1000 }], ...VF([
        ["Deux points", true, "Oui : √2 < 2, la droite traverse la sphère."],
        ["Un cercle", false, "C’est un plan qui coupe en cercle. Une droite entre, puis sort.", "Une aiguille traverse une orange : que perce-t-elle ?"],
        ["Un seul point", false, "Il faudrait une distance égale au rayon.", "√2 est-il plus petit que 2 ?"],
      ]), apres: { html: "<p>Distance égale à *R* : la droite est tangente. Plus grande que *R* : aucun point commun.</p>" } } },

    /* ===== 5. Au bac ===== */
    { cle: "bac-geste", beat: 5, scene: "table", tag: SE + "2022 normale", set: TAB("enonce"), sujet: "commencer un calcul de produit vectoriel",
      text: ["Cet exercice vaut 3 points. Voici sa question 1 a), 0,5 point."],
      verifie: { label: "Quel est le premier geste ?", ...VF([
        ["Écrire les coordonnées de *AB⃗* et *AC⃗*", true, `Oui : arrivée moins départ. ${co(AB2)} et ${co(AC2)}.`],
        ["Croiser les coordonnées de A, B et C", false, "On croise des <b>vecteurs</b>, pas des points.", "Quels vecteurs sont dans la formule ?"],
        ["Calculer les longueurs AB et AC", false, "Une longueur ne donne pas de composante.", "Que mets-tu dans les deux colonnes ?"],
      ]) } },
    { cle: "bac-copie", beat: 5, scene: "composantes", tag: SE + "2022 normale", set: JEU("copie", 1), sujet: "calculer une composante, dans une copie",
      text: ["Suis la copie.", "Avant chaque calcul, dis-toi quelle ligne est cachée."],
      deriv: [
        { tex: `${texLigne(AB2, AC2, 0)}=${W2[0]}`, alt: lig(AB2, AC2, 0), r: "première ligne cachée", p: { cache: 1, rv: 1 }, d: 500 },
        { tex: `${texLigne(AB2, AC2, 1)}=${W2[1]}`, alt: lig(AB2, AC2, 1), r: "ligne du milieu cachée : on commence par le bas", p: { cache: 2, rv: 2 }, d: 500 },
      ],
      verifie: { label: "Quel calcul donne la troisième composante ?", reveal: [{ p: { cache: 3 }, d: 1 }, ...CROIX.slice(0, 2), { p: { rv: 3 }, d: 600 }], ...VF([
        [ligneVect(AB2, AC2, 2), true, "Oui : 0 + 1 = 1."],
        ["1×0 − 1×1", false, "La première coordonnée de *AC⃗* est −1.", "Relis les signes dans la colonne de *AC⃗*."],
        ["1×(−1) − 1×0", false, "Seule la ligne du milieu commence par le bas.", "Pour la dernière ligne, par où commence-t-on ?"],
      ]), apres: { tex: [[tx`\overrightarrow{AB}\wedge\overrightarrow{AC}=\vec i+\vec k`, "AB ∧ AC = i + k"], [texPlan(P2), eqPlan(P2).replace(/\*/g, "")]], html: "<p>La copie continue. *i⃗* + *k⃗* est normal à (ABC) : *x* + *z* + *d* = 0, et A donne *d* = −1. Puis la question 2, la sphère de centre Ω(1 ; 1 ; 2) et de rayon √2 : " + eqSphere(N22.O, N22.R2) + ".</p>" } } },
    { cle: "bac-tangent", beat: 5, scene: "coupe", tag: SE + "2022 normale", set: COUPE({ dc: "carre", pl: 1, pA: 1, pC: 1, tit: "Ω, A et C sont dans le plan *y* = 1", sub: "la figure est tracée dans ce plan" }), sujet: "le point de contact d’un plan tangent",
      text: ["Question 3, 0,5 point.", "« Montrer que le plan (*ABC*) est tangent à la sphère (*S*) au point *A* »", "On trouve <span class=\"nw\">*d*(Ω, (ABC)) = |1 + 2 − 1|/√2 = √2</span>. C’est *R* : le plan est tangent."],
      verifie: { label: "Pourquoi le point de contact est-il A ?", reveal: [{ p: { ra: 1 }, d: 800 }], ...VF([
        ["Parce que A est à la distance *R* de Ω", true, "Oui : *ΩA* = √2 = *R*, donc A est aussi sur la sphère. Et il est dans le plan."],
        ["Parce que A est dans le plan (ABC)", false, "B et C y sont aussi.", "Que faut-il de plus que d’être dans le plan ?"],
        ["Parce que A est sur la droite (AC)", false, "Tout point de (AC) est dans le plan. Il n’est pas pour autant sur la sphère.", "Que faut-il de plus que d’être dans le plan ?"],
      ]) } },
    { cle: "bac-tangente", beat: 5, scene: "coupe", tag: SE + "2022 normale", set: COUPE({ dc: "carre", pC: 1, tit: "(Δ) passe par C, de direction *i⃗* + *k⃗*", sub: `*x* = ${affine(-1, 1)} ; *y* = 1 ; *z* = ${affine(2, 1)}` }), sujet: "le point où une droite touche une sphère",
      text: ["Question 4 b), 0,5 point.", "« Montrer que la droite (Δ) est tangente à la sphère (*S*) en un point *D* dont on déterminera les coordonnées »"],
      deriv: [
        { tex: tx`(t-2)^2+0+t^2=2`, alt: "(t − 2)² + 0 + t² = 2", r: "(Δ) dans l’équation de (*S*)" },
        { tex: tx`2(t-1)^2=0`, alt: "2(t − 1)² = 0", r: "développé, rangé : une seule solution, donc tangente" },
      ],
      verifie: { label: "Quel est le point D ?", reveal: [{ p: { dl: 1 }, d: 900 }, { p: { pD: 1 }, d: 600 }], ...VF([
        [co(N22.D), true, "Oui : *t* = 1 dans les trois lignes de (Δ)."],
        ["(1 ; 0 ; 1)", false, "C’est le vecteur directeur, pas le point.", "Calcule *x*, *y*, *z* avec la valeur de *t*."],
        ["(−2 ; 1 ; 1)", false, "C’est *t* = −1.", "Pour quel *t* le carré est-il nul ?"],
      ]) } },
    { cle: "bac-distance", beat: 5, scene: "coupe", tag: SE + "2022 normale", set: COUPE({ dc: "carre", dl: 1, pA: 1, pC: 1, tit: "La droite (Δ) et le point A", sub: `*AC⃗*${co(AC2)}` }), sujet: "une distance à une droite, sans la formule",
      text: ["Question 4 c), 0,5 point.", "« Calculer le produit scalaire *AC⃗* · (*i⃗* + *k⃗*), puis en déduire la distance *d*(*A*, (Δ)) »", "Le produit scalaire vaut −1 + 0 + 1 = 0."],
      verifie: { label: "Et la distance ?", reveal: [{ p: { ac: 1 }, d: 800 }], ...VF([
        [long(AC2), true, "Oui : (AC) est perpendiculaire à (Δ) en C. La distance est AC : pas besoin de la formule."],
        ["0", false, "C’est le produit scalaire. A n’est pas sur (Δ).", "Quel angle font (AC) et (Δ) ?"],
        ["√2/2", false, "Il n’y a pas d’aire à couper en deux ici.", "Quel point de (Δ) est le plus proche de A ?"],
      ]) } },
    { cle: "seul-milieu", beat: 5, scene: "composantes", tag: SE + "2023 normale", set: JEU("seul", 2), sujet: "le signe de la composante du milieu",
      text: ["À toi. Question 1 a), 0,25 point.", "« Montrer que <span class=\"nw\">*AB⃗* ∧ *AC⃗* = 4(2*i⃗* + *j⃗* + 2*k⃗*)</span> »", "Calcule d’abord sur ta feuille."],
      verifie: { label: "Quel calcul donne la deuxième composante ?", reveal: CROIX, ...VF([
        [ligneVect(AB3, AC3, 1), true, "Oui : −4 + 8 = 4. Avec 8 en haut et 8 en bas : 4(2 ; 1 ; 2)."],
        ["2×(−4) − (−2)×2", false, "Tu trouves −4. La ligne du milieu commence par le bas.", "Fais le calcul, puis compare avec le résultat du sujet."],
        ["2×2 − (−2)×(−4)", false, "Tu as multiplié sans croiser.", "Relie par une diagonale : −2 avec quel nombre ?"],
      ]) } },
    { cle: "seul-aire", beat: 5, scene: "table", tag: SE + "2023 normale", set: TAB("aire"), sujet: "une aire, puis une distance",
      text: ["Question 1 b), 0,5 point.", "« En déduire l’aire du triangle *ABC* et la distance *d*(*B*, (*AC*)) »"],
      verifie: { label: "Que trouves-tu ?", reveal: rv(), ...VF([
        ["6, puis 2", true, "Oui : la norme est 4 × 3 = 12, sa moitié 6. Puis 12 divisé par AC = 6."],
        ["12, puis 2", false, "12 est l’aire du parallélogramme.", "Quelle part du parallélogramme est le triangle ?"],
        ["6, puis 1", false, "Pour la distance, on divise l’aire du <b>parallélogramme</b> par la base.", "Aire du parallélogramme = AC × hauteur."],
      ]) } },
    { cle: "seul-pied", beat: 5, scene: "table", tag: SE + "2023 normale", set: TAB("pied"), sujet: "reconnaître une distance à un plan",
      text: ["La question 2 a) est faite. Question 2 b), 0,5 point.", "« En déduire que *d*(Ω, (*ABC*)) = 3. »", "D est dans le plan, et *DΩ* = 3."],
      verifie: { label: "Pourquoi la distance de Ω au plan est-elle *DΩ* ?", reveal: rv(), ...VF([
        ["(DΩ) est perpendiculaire au plan (ABC)", true, "Oui : *DΩ⃗* est colinéaire à *AB⃗* ∧ *AC⃗*, donc normal au plan. D est le pied de la perpendiculaire."],
        ["D est le milieu du segment [AC]", false, "Un milieu n’a aucune raison d’être le point le plus proche de Ω.", "Quel point du plan est le plus proche de Ω ?"],
        ["D est le point de [AC] le plus proche de Ω", false, "Sur [AC], oui. Il faut le plus proche dans tout le plan.", "Quel point du plan est le plus proche de Ω ?"],
      ]) } },
    { cle: "seul-rayon", beat: 5, scene: "table", tag: SE + "2023 normale", set: TAB("rayon"), sujet: "lire le centre et le rayon d’une sphère",
      text: ["Question 3 a), 0,5 point.", "« Déterminer le centre et le rayon de la sphère (*S*) »"],
      verifie: { label: "Que trouves-tu ?", reveal: rv(), ...VF([
        ["(3 ; 4 ; 4) et 3", true, "Oui : le centre est Ω, et <span class=\"nw\">*R*² = 9 + 16 + 16 − 32 = 9</span>."],
        ["(−3 ; −4 ; −4) et 3", false, "*x*² − 6*x* est le début de (*x* − 3)².", "Pour quel *x* le carré (*x* − 3)² est-il nul ?"],
        ["(3 ; 4 ; 4) et 9", false, "9, c’est *R*². Il reste la racine.", "À droite de l’équation, est-ce *R* ou *R*² ?"],
      ]) } },
    { cle: "seul-contact", beat: 5, scene: "tranche", tag: SE + "2023 normale", set: T({ d: 3, tit: "La sphère (*S*), de rayon 3", sub: "*d*(Ω, (ABC)) = 3" }), sujet: "le point de contact d’un plan tangent",
      text: ["Question 3 b), 0,5 point.", "« Montrer que le plan (*ABC*) est tangent à la sphère (*S*) en un point que l’on déterminera. »", "La distance est égale au rayon : il est tangent."],
      verifie: { label: "En quel point ?", reveal: [{ p: { plan: 1 }, d: 800 }, { p: { nH: "D", pH: 1, axe: 1, nA: "B", da: (Math.sqrt(norme2(vec(N23.D, N23.B))) * 5) / 3, pA: 1 }, d: 600 }], ...VF([
        ["En D", true, "Oui : D est le pied de la perpendiculaire issue de Ω, et *DΩ* = 3."],
        ["En B", false, `B est dans le plan, mais *ΩB* = ${long(vec(N23.O, N23.B))}, plus que 3.`, "Quel point du plan est à la distance 3 de Ω ?"],
        ["En Ω", false, "Ω est le centre : il n’est pas dans le plan.", "Quel point du plan est à la distance 3 de Ω ?"],
      ]) } },
    { cle: "seul-distance", beat: 5, scene: "tranche", tag: SE + "2023 normale", set: T({ d: 2, plan: 1, disq: 1, tri: 1, tO: "3", tr: "√5", tH: "", tit: "Un des deux plans", sub: "il coupe (*S*) suivant un cercle" }), sujet: "Pythagore dans la sphère",
      text: ["Question 4, 0,5 point.", "« Soient (*Q*_{1}) et (*Q*_{2}) les deux plans parallèles à (*ABC*) tels que chacun d’eux coupe (*S*) suivant un cercle de rayon √5 »", "Commence par placer ces plans."],
      verifie: { label: "À quelle distance de Ω sont-ils ?", reveal: [{ p: { tH: "2" }, d: 300 }], ...VF([
        ["2", true, "Oui : *ΩH*² = *R*² − *r*² = 9 − 5 = 4."],
        ["√14", false, "Cette distance serait plus grande que *R* : aucun point commun.", "Dans le triangle rectangle, quel côté est l’hypoténuse ?"],
        ["3 − √5", false, "Pythagore relie les carrés des longueurs.", "Dans le triangle rectangle, quel côté est l’hypoténuse ?"],
      ]) } },
    { cle: "seul-paralleles", beat: 5, scene: "tranche", tag: SE + "2023 normale", set: T({ d: 2, plan: 1, disq: 1, q1: "(*Q*_{1})", tit: `Ω${co(N23.O)}`, sub: `(ABC) : ${eqPlan(N23P)}` }), sujet: "deux plans parallèles, à une distance donnée",
      text: ["« Déterminer une équation cartésienne pour chacun des deux plans (*Q*_{1}) et (*Q*_{2}) »", "Un plan parallèle à (ABC) a la même normale : <span class=\"nw\">2*x* + *y* + 2*z* + *k* = 0</span>.", "Il doit être à la distance 2 de Ω."],
      verifie: { label: "Que vaut *k* ?", reveal: [{ p: { q2: "(*Q*_{2})", p2: 1 }, d: 1000 }], ...VF([
        ["−12 ou −24", true, "Oui : |18 + *k*|/3 = 2, donc 18 + *k* = 6 ou −6. Un plan de chaque côté de Ω."],
        ["−16 ou −20", false, "Tu as oublié de diviser par ‖*n⃗*‖ = 3 : la distance serait 2/3.", "Écris la distance de Ω à ce plan, avec *k*."],
        ["−7 ou −11", false, "Tu as décalé −9 de 2. Ce n’est pas une distance.", "Écris la distance de Ω à ce plan, avec *k*."],
      ]), apres: { tex: [["(Q_1)\\ :\\ 2x+y+2z-12=0", "(Q₁) : 2x + y + 2z − 12 = 0"], ["(Q_2)\\ :\\ 2x+y+2z-24=0", "(Q₂) : 2x + y + 2z − 24 = 0"]] } } },
    { cle: "bac-redige", beat: 5, scene: "table", tag: SE + "2019 normale", set: TAB("n19"), sujet: "rédiger un produit vectoriel, puis un plan",
      text: ["Une question neuve, à rédiger seul : c’est l’exercice 1 du sujet."],
      html: () => ix(`<blockquote class="pv-cite"><p>Dans l’espace rapporté à un repère orthonormé direct (*O*, *i⃗*, *j⃗*, *k⃗*), on considère les points <span class="nw">*A*${virg(N19.A)}</span>, <span class="nw">*B*${virg(N19.B)}</span> et <span class="nw">*C*${virg(N19.C)}</span></p><p>1) a) (0,75) Montrer que <span class="nw">*AB⃗* ∧ *AC⃗* = *i⃗* + *j⃗* + *k⃗*</span></p><p>b) (0,5) En déduire que <span class="nw">*x* + *y* + *z* + 1 = 0</span> est une équation cartésienne du plan (*ABC*)</p></blockquote>`),
      etats: [{ p: { rv: 1 } }],
  redige: { sur: 1.25, p: { rv: 1 },
        consigne: "Prends une feuille. Rédige les deux questions, comme au bac. Ensuite, on compare.",
        indices: ["Commence par les coordonnées de *AB⃗* et de *AC⃗* : arrivée moins départ.", "Pour le plan : *AB⃗* ∧ *AC⃗* en est un vecteur normal. Il reste à trouver *d*, avec un point du plan."],
        lignes: [
          { t: `J’ai calculé les coordonnées : <span class="nw">*AB⃗*${co(AB9)}</span> et <span class="nw">*AC⃗*${co(AC9)}</span>.`, p: 0.25 },
          { t: `J’ai posé les trois calculs : <span class="nw">${ligneVect(AB9, AC9, 0)} = 1</span> ; <span class="nw">${ligneVect(AB9, AC9, 1)} = 1</span> ; <span class="nw">${ligneVect(AB9, AC9, 2)} = 1</span>.`, p: 0.25 },
          { t: "J’ai conclu avec les vecteurs du repère : <span class=\"nw\">*AB⃗* ∧ *AC⃗* = *i⃗* + *j⃗* + *k⃗*</span>.", p: 0.25 },
          { t: "J’ai écrit que ce vecteur, non nul, est normal au plan (ABC). Son équation est donc de la forme <span class=\"nw\">*x* + *y* + *z* + *d* = 0</span>.", p: 0.25 },
          { t: "J’ai remplacé par les coordonnées de A : <span class=\"nw\">1 − 1 − 1 + *d* = 0</span>, donc <span class=\"nw\">*d* = 1</span>, et j’ai conclu.", p: 0.25 }],
        note: "Partir de *AM⃗* · (*AB⃗* ∧ *AC⃗*) = 0 est juste aussi. Vérifier que A, B et C sont dans ce plan l’est aussi, si tu as dit qu’ils ne sont pas alignés. Le sujet compte 0,75 point pour a et 0,5 point pour b. Le partage ligne par ligne est le nôtre." } },

    /* ===== 6. Bilan ===== */
    { cle: "fin", beat: 6, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2600, w: 300 }],
      text: ["Fin de la séance. Le tabouret tient sur trois points : un plan, et une normale que tu sais fabriquer."], html: () => profileHTML() },
  ];

  // une scène qui change de décor saute à son état de départ : un fondu montrerait une figure à moitié changée
  STEPS.forEach((st) => { if (st.d == null && st.scene !== "end") st.d = 1; });

  const pose = (p) => (typeof p === "string" ? ix(p) : p && typeof p === "object" ? { ...p, t: ix(p.t) } : p);
  const poseOpts = (Q) => { if (!Q) return; if (Q.label) Q.label = `<span>${ix(Q.label)}</span>`; if (Q.apres && Q.apres.html) Q.apres.html = ix(Q.apres.html); };
  STEPS.forEach((st) => {
    st.text = st.text.map(pose);
    if (st.deriv) st.deriv.forEach((x) => { x.r = ix(x.r); });
    poseOpts(st.pari); poseOpts(st.verifie);
    if (st.redige) { const R = st.redige; R.indices = R.indices.map(ix); R.lignes.forEach((l) => { l.t = ix(l.t); }); R.note = ix(R.note); }
  });

  /* ---------- fiches de mots ---------- */
  const mots = {
    "vecteur-normal": { t: "vecteur normal", d: "Un vecteur non nul, orthogonal à toutes les droites du plan. Un plan en a une infinité, tous colinéaires." },
    "produit-vectoriel": { t: "produit vectoriel", d: "*u⃗* ∧ *v⃗* est un vecteur, orthogonal à *u⃗* et à *v⃗*. Le produit scalaire, lui, est un nombre. Le signe ∧ est celui des sujets du bac." },
    "repere-direct": { t: "repère orthonormé direct", d: "Trois axes perpendiculaires, la même unité, et un ordre. Main droite : le pouce suit *i⃗*, l’index suit *j⃗*, et le majeur, plié à angle droit, montre *k⃗*." },
    "aire-parallelogramme": { t: "aire d’un parallélogramme", d: "Base × hauteur. La hauteur est perpendiculaire à la base : ce n’est pas le côté penché." },
    "distance-point-droite": { t: "distance d’un point à une droite", d: "La longueur du plus court chemin du point à la droite. Il arrive sur la droite à angle droit." },
    colineaires: { t: "vecteurs colinéaires", d: "Deux vecteurs de même direction : l’un est l’autre multiplié par un nombre. (2 ; −4 ; 4) et (1 ; −2 ; 2) sont colinéaires." },
    hamilton: { t: "William Rowan Hamilton", d: "Mathématicien irlandais. Le 16 octobre 1843, à Dublin, il trouve les quaternions : des nombres où *ij* = *k*, mais *ji* = −*k*." },
  };
  Object.values(mots).forEach((m) => { m.d = ix(m.d); });

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return !st || j == null ? null : !!st.pari.opts[j].juste; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const paris = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), faits = paris.filter((s) => bet(s.cle) != null).length;
    const rows = [["rappel", "le calcul d’un produit vectoriel"], ["moitie", "l’aire d’un triangle"], ["distance-droite", "la distance d’un point à une droite"], ["seul-milieu", "la ligne du milieu, au bac"], ["seul-aire", "l’aire, puis la distance, au bac"]]
      .map(([k, t]) => { const ok = ctx.juste(k); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${t}</li>`; }).join("");
    return `<p class="res">${phrase}${faits ? ` Tu as aussi fait ${faits} pari${faits > 1 ? "s" : ""}.` : ""}</p><a class="lien-exos" href="/pilote/produit-vectoriel/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul><div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Le signe du milieu, l’ordre, le croisement : exercice 1.</li><li>Trois points alignés, ou pas : exercice 2.</li><li>Le point, la normale, l’équation : exercice 3.</li><li>Le ½ oublié : exercice 4.</li><li>La distance à une droite, la droite et la sphère : exercice 5.</li></ol></div></details>
<p class="small">En Sciences Physiques, la force magnétique se dresse de la même façon : c’est aussi un produit vectoriel.</p>`;
  }

  /* ---------- les gestes : un curseur, montré après la réponse (la feuille de style le cache avant) ---------- */
  const curseur = (id, min, max, v) => `<div class="ctl pv-ctl"><label class="pv-cur"><span>angle</span><input id="${id}" type="range" min="${min}" max="${max}" step="5" value="${v}" aria-label="Angle entre les deux vecteurs, en degrés"><output id="${id}-o" for="${id}"></output></label></div>`;
  const brancher = (id) => {
    const i = $(`#${id}`), o = $(`#${id}-o`); if (!i) return;
    const lire = (v) => `${fr(v, 0)}°`; o.innerHTML = lire(Number(i.value));
    i.addEventListener("input", () => { ctx.stop(); const v = Number(i.value), s = scenes.dresse; s.p.th = v; if (s.p.ds) s.p.lect = 2; else s.p.tit = `L’angle entre *u⃗* et *v⃗* : ${lire(v)}`; s.render(); });
    // pendant une animation, le curseur suit la figure
    scenes.dresse.suivre = (th) => { if (!i.isConnected) return; const t = lire(Math.round(th)); if (o.innerHTML !== t) { i.value = String(th); o.innerHTML = t; } };
  };
  const CTL = {
    ferme: { html: () => curseur("pv-f", 0, 90, 0), init() { brancher("pv-f"); } },
    ouvre: { html: () => curseur("pv-o", 0, 180, 90), init() { brancher("pv-o"); } },
  };

  return {
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, ix(t)])),
    plain: (s) => s.replace(/⃗/g, "").replace(/‖([^‖]+)‖/g, "norme de $1").replace(/∧/g, " vectoriel ").replace(/·/g, " scalaire ").replace(/→/g, " vers "),
  };
});
}
