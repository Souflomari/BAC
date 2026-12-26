// @ts-nocheck
/**
 * Les exercices de la leçon « La poussière de la fougère » (cycles de développement et cycles chromosomiques, SM-A).
 * Format : voir modele.js. Capacités : svt-sma 1.1.3 et 1.1.5 (docs/referentiel/).
 *
 * Tout ce qui décide d'une réponse (phases, type, rôle, formule, place de la méiose, figure) est CALCULÉ par
 * cycles-outils.js, les mêmes fonctions que la leçon. Les êtres vivants nommés viennent des sujets SM-A ; les autres
 * sont des cas construits, dits « une algue », « un champignon », « un ver », jamais d'un faux nom latin.
 * Les questions de Partie I citées le sont mot pour mot (docs/sujets/svt/cycles-de-developpement.md).
 */
import { CYCLES, phases, type, role, formule, nombre, placeMeiose, placesPossibles, verifier, M_TYPE, PAL_EXO as C, traceRoue, chemin, fleche } from "../cycles-outils.js";

const N = "$n$", D = "$2n$", NB = "\u00a0";
const T3 = ["haplophasique", "haplodiplophasique", "diplophasique"];
const Maj = (s) => s[0].toUpperCase() + s.slice(1);
const X = {
  spore: "spore prise pour un gamète", meiose: "méiose toujours suivie de gamètes", visible: "type lu sur l’organisme le plus visible", corps: "un corps cru toujours en 2n",
  dessin: "mauvais dessin rendu", croit: "croissance qui change le nombre", gamete: "gamètes toujours nés d’une méiose", cercle: "un même cercle pour tous", isolee: "cellule isolée crue toujours en n",
  ordre: "ordre de « suit » inversé", traits: "traits simple et double échangés", def: "définition incomplète", role: "rôles sporogène et gamétogène échangés", reduit: "nombre mal réduit par la méiose",
};
/** Un QCM : [texte, juste ?, explication, erreur], mélangé. */
const qcm = (h, q, L, indice) => ({ type: "qcm", q, ...(indice ? { indice } : {}), options: h.melange(L.map(([t, ok, fb, erreur]) => (ok ? { t, ok: true, ...(fb ? { fb } : {}) } : { t, fb, erreur }))) });
const nb = (q, reponse, pieges, indice) => ({ type: "nombre", q, reponse, tol: { abs: 0.4 }, unite: "chromosomes", indice, pieges: pieges.filter((p) => Math.abs(p.v - reponse) > 1 && p.v > 0) });

/* ---------- les cycles en mots ---------- */
const cas = (qui, stades, n = null) => verifier({ cle: "", qui, n, stades: stades.map(([nom, , corps]) => ({ nom, corps: !!corps })), liens: stades.map(([, l]) => l) });
const F = "fecondation", M = "mitoses", ME = "meiose";
/** Un cas construit du type voulu. */
function construit(h, ty, n = null) {
  if (ty === "haplodiplophasique") {
    if (h.int(0, 2) === 0) return cas("un champignon", [["la cellule-œuf", F], ["un réseau de filaments", M, 1], ["des cellules qui germent", ME], ["un autre réseau de filaments", M, 1], ["des cellules qui s’unissent", M]], n);
    const [a, b] = h.pick([["un grand ruban", "un petit disque"], ["une touffe dressée", "une croûte collée au rocher"], ["un petit disque", "un grand ruban"], ["une touffe dressée", "une touffe toute pareille"]]);
    return cas("une algue", [["la cellule-œuf", F], [a, M, 1], ["des cellules qui germent", ME], [b, M, 1], ["des cellules qui s’unissent", M]], n);
  }
  if (ty === "haplophasique") return cas(...h.pick([["un champignon", "un réseau de filaments"], ["une algue", "un long filament vert"]].map(([q, c]) => [q, [["la cellule-œuf", F], ["des cellules qui germent", ME], [c, M, 1], ["des cellules qui s’unissent", M]], n])));
  return cas(...h.pick([["un ver", "le ver adulte"], ["un poisson", "le poisson adulte"], ["une algue", "un grand ruban"]].map(([q, c]) => [q, [["la cellule-œuf", F], [c, M, 1], ["des cellules qui s’unissent", ME]], n])));
}
const LIEN = { [M]: "par mitoses", [ME]: "par méiose", [F]: "par union" };
/** La chaîne, en mots : « la cellule-œuf → (par mitoses) un corps → … ». */
const chaine = (c) => liste(c.stades.map((s, i) => `${i ? `${LIEN[c.liens[i]]} : ` : ""}${s.nom}${i === c.stades.length - 1 ? ", qui s’unissent et redonnent la cellule-œuf".replace(/^, qui s’unissent et/, /s’unissent/.test(s.nom) ? " et" : ", qui s’unissent et") : ""}`));
const corpsEn = (c, p) => { const ph = phases(c), i = c.stades.reduce((v, s, k) => (s.corps && ph[k] === p ? k : v), -1); return i < 0 ? null : c.stades[i].nom; };
const pourquoi = (c) => { const t = type(c), d = corpsEn(c, "2n"), g = corpsEn(c, "n");
  return t === "haplodiplophasique" ? `En ${D}, un corps pousse : ${d}. En ${N}, un autre corps pousse : ${g}. Le cycle est haplodiplophasique.`
    : t === "diplophasique" ? `${c.stades.filter((s) => s.corps).length > 1 ? `Tout ce qui pousse est en ${D}, jusqu’au dernier corps : ${d}.` : `Un seul corps pousse : ${d}, en ${D}.`} La méiose donne directement les gamètes, seuls en ${N}. Le cycle est diplophasique.`
      : `La cellule-œuf fait sa méiose aussitôt. Un seul corps pousse : ${g}, en ${N}. Le cycle est haplophasique.`; };
/** Les trois types proposés, avec l'explication qui répare chaque erreur sur ce cycle-là. */
function optionsType(c) {
  const t = type(c), d = corpsEn(c, "2n"), g = corpsEn(c, "n");
  const fb = {
    haplodiplophasique: { diplophasique: [`Tu n’as compté qu’un corps. Après la méiose, un autre pousse par mitoses : ${g}. Il est en ${N}.`, c.cle === "fougere" ? X.visible : X.corps], haplophasique: [`Tu n’as compté que le corps en ${N}. Avant la méiose, un corps naît de la cellule-œuf : ${d}. Il est en ${D}.`, X.cercle] },
    diplophasique: { haplophasique: [`Les gamètes sont en ${N}, mais ce ne sont pas des corps. Ce qui pousse, c’est ${d}, en ${D}.`, X.cercle], haplodiplophasique: [`Cherche un corps après la méiose : il n’y en a pas. Elle donne tout de suite les cellules qui s’unissent.`, X.cercle] },
    haplophasique: { diplophasique: [`Ce qui pousse, c’est ${g}. Il vient de cellules nées d’une méiose : il est en ${N}.`, X.corps], haplodiplophasique: [`La cellule-œuf est en ${D}, mais aucun corps ne pousse à partir d’elle : elle fait sa méiose aussitôt.`, X.cercle] },
  }[t];
  return T3.map((x) => [Maj(x), x === t, ...(x === t ? [] : fb[x])]);
}

/* ---------- les figures ---------- */
const svg = (v, aria, s, plus = "") => `<svg viewBox="${v}" role="img" aria-label="${aria}"${plus}>${s}</svg>`;
const T = (x, y, t, s = 24, a = "middle", w = 600) => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="${s}" font-weight="${w}" fill="${C.ink}">${t}</text>`;
const roue = (ty, i, plus = {}) => svg("0 0 292 270", `Figure ${i}`, T(48, 26, `figure ${i}`, 20) + traceRoue({ cx: 132, cy: 150, R: 84, k: 0.62, m: M_TYPE[ty], ext: ty === "diplophasique" ? 1 : 0, ...plus }, C));
/** Une boucle d'étapes à lettres ou à mots, sans formule ni nom de division. */
function boucle(noms, aria, { titre = "", w = 280, h = 270, r = 84, rr = 23, cy = 150, t = 18 } = {}) {
  const k = noms.length, P = noms.map((_, i) => { const a = (-90 + (360 * i) / k) * (Math.PI / 180); return [w / 2 + r * Math.cos(a), cy + r * Math.sin(a)]; });
  let s = titre ? T(w / 2, 26, titre, 20) : "";
  P.forEach(([x, y], i) => { const [u, v] = P[(i + 1) % k], L = Math.hypot(u - x, v - y), a = (u - x) / L, b = (v - y) / L; s += fleche(x + (rr + 4) * a, y + (rr + 4) * b, u - (rr + 4) * a, v - (rr + 4) * b, 0, C, { w: 2.5 }); });
  P.forEach(([x, y], i) => { s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rr}" fill="${C.cell}" stroke="${C.ink}" stroke-width="2.5"/>` + T(x.toFixed(1), (y + t * 0.35).toFixed(1), noms[i], t); });
  return svg(`0 0 ${w} ${h}`, aria, s);
}
/** Une liste à puces : la feuille de style des exercices les retire. */
const liste = (L) => `<ul style="list-style:disc;padding-left:1.2em">${L.map((x) => `<li>${x}</li>`).join("")}</ul>`;
const rang = (...f) => `<div class="exos-rang">${f.join("")}</div>`;
const LEG = `Un trait simple : la phase en ${N}. Un trait double : la phase en ${D}.`;
/** Le cercle à compléter : gris, la fécondation à droite, trois repères. */
function cercleGris() {
  const o = { cx: 200, cy: 170, R: 112, k: 0.75 }, P = chemin(o);
  let s = traceRoue({ ...o, m: 0.5, trait: 0, sym: 0, fec: 1 }, C);
  [0.1, 0.5, 0.9].forEach((q, i) => { const [x, y] = P(q, 36); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="${C.cell}" stroke="${C.ink}" stroke-width="2"/>` + T(x.toFixed(1), (y + 7).toFixed(1), i + 1, 20); });
  s += T(430, 156, "fécondation", 19, "end");
  return svg("0 0 432 330", "Un cercle gris. La fécondation est à droite, le zygote juste dessous. On tourne comme une montre : repère 1, puis 2, puis 3.", s);
}

/* =====================================================================================================
 * 1 : le type, d'après une chaîne en mots
 * ===================================================================================================== */
const ex1 = {
  id: "type-place", titre: "Nommer le type d’un cycle", niveau: 1, capacites: ["svt-sma 1.1.3"], erreurs: [X.visible, X.cercle, X.corps],
  gen(h) {
    const ty = h.pick(T3), reels = [CYCLES.fougere, CYCLES.homme, CYCLES.helix, CYCLES.venturia].filter((c) => type(c) === ty);
    const c = reels.length && h.int(0, 2) === 0 ? h.pick(reels) : construit(h, ty);
    return {
      enonce: `Voici le cycle d’un être vivant (${c.cle === "venturia" ? "le champignon de la tavelure" : c.qui}). La liste se lit de haut en bas, puis elle recommence.${chaine(c)}`,
      questions: [qcm(h, "Quel est le type de ce cycle ?", optionsType(c), "Repère la méiose, puis cherche les corps : avant elle, après elle, ou des deux côtés ?")],
      correction: [{ t: `Avant la méiose, tout est en ${D}. Après elle, et jusqu’à l’union, tout est en ${N}.` }, { t: pourquoi(c) }],
    };
  },
};

/* =====================================================================================================
 * 2 : la formule d'une cellule
 * ===================================================================================================== */
const ex2 = {
  id: "formules", titre: "Trouver le nombre de chromosomes d’une cellule", niveau: 1, capacites: ["svt-sma 1.1.3"], erreurs: [X.corps, X.croit, X.isolee, X.gamete, X.reduit],
  gen(h) {
    const k = h.pick(["allo", "algue", "champignon", "helix", "homme", "ver"]);
    const pCorps = (n) => ({ v: 2 * n, fb: `Tu as donné $2n$ parce que c’est un corps. Il vient d’une cellule en ${N}, par mitoses, et la mitose garde le nombre.`, erreur: X.corps });
    const pDouble = (v) => ({ v: 2 * v, fb: k === "allo" || k === "algue" ? "Le nombre ne double pas quand un corps pousse : la mitose le garde." : "Grossir ne double pas les chromosomes : des réserves n’en ajoutent pas.", erreur: X.croit });
    const pMere = (n) => ({ v: n, fb: `Tu l’as placée après la méiose. Cette cellule va la subir : elle est encore en ${D}.`, erreur: X.isolee });
    if (k === "allo" || k === "algue") {
      const n = k === "allo" ? CYCLES.allomyces.n : h.int(3, 24), c = k === "allo" ? CYCLES.allomyces : construit(h, "haplodiplophasique", n);
      const nom = k === "allo" ? "<i>Allomyces</i>, un champignon," : "Une algue";
      return {
        enonce: `${nom} a pour formule $2n = ${2 * n}$. La cellule (c), née d’une union, donne par mitoses le thalle (I). Dans une structure (A) de ce thalle, des cellules mères vont subir la méiose et donner les cellules (a). Chaque cellule (a) germe et donne, par mitoses, le thalle (II).`,
        questions: [
          nb("Combien de chromosomes a une cellule du thalle (II) ?", nombre(c, 3), [pCorps(n), { v: 4 * n, fb: "Le nombre ne double pas quand un corps pousse.", erreur: X.croit }], "D’où vient le thalle (II), et par quelle division ?"),
          nb("Et une cellule mère de la structure (A) ?", nombre(c, 1), [pMere(n), pDouble(2 * n)], "Est-elle avant ou après la méiose ?"),
        ],
        correction: [{ tex: `${formule(c, 3)}`, r: "le thalle (II) vient de la cellule (a), née d’une méiose ; les mitoses gardent le nombre" }, { tex: `${formule(c, 1)}`, r: "la cellule mère appartient au thalle (I) ; elle n’a pas encore fait sa méiose" }],
      };
    }
    if (k === "champignon") {
      const n = h.int(3, 24), c = construit(h, "haplophasique", n);
      return {
        enonce: `Chez un champignon, l’union de deux cellules donne une cellule-œuf à ${2 * n} chromosomes. Elle subit aussitôt la méiose. Les cellules obtenues germent et donnent, par mitoses, un réseau de filaments. Au bout des filaments se forment, par mitoses, les cellules qui s’unissent.`,
        questions: [
          nb("Combien de chromosomes a une cellule des filaments ?", nombre(c, 2), [pCorps(n), { v: 4 * n, fb: "Le nombre ne double pas quand un corps pousse.", erreur: X.croit }], "La méiose a-t-elle lieu avant ou après la naissance des filaments ?"),
          nb("Et une des cellules qui s’unissent ?", nombre(c, 3), [{ v: 2 * n, fb: `Deux cellules en ${D} donneraient une cellule-œuf à ${4 * n} chromosomes. Or elle en a ${2 * n}.`, erreur: X.corps }, ...(n % 2 ? [] : [{ v: n / 2, fb: "Tu as divisé encore une fois. L’énoncé dit « par mitoses » : le nombre reste celui des filaments.", erreur: X.gamete }])], "À deux, elles donnent la cellule-œuf."),
        ],
        correction: [{ tex: formule(c, 2), r: "les filaments viennent de cellules nées de la méiose ; les mitoses gardent le nombre" }, { tex: formule(c, 3), r: "par mitoses, le nombre reste le même ; à deux, elles redonnent la cellule-œuf" }],
      };
    }
    const c = k === "ver" ? construit(h, "diplophasique", h.int(3, 24)) : CYCLES[k], n = c.n, g = c.stades.length - 1;
    const qui = { helix: "<i>Helix pomatia</i> (l’escargot de Bourgogne)", homme: "L’Homme", ver: "Un ver" }[k];
    return {
      enonce: `${qui} a des cellules à ${2 * n} chromosomes. Dans l’organe qui forme les gamètes, une cellule (m) accumule des réserves, augmente de taille et devient une cellule (p). La cellule (p) subit ensuite deux divisions successives, qui donnent le gamète (g).`,
      questions: [
        nb("Combien de chromosomes a la cellule (p) ?", nombre(c, 1), [pMere(n), pDouble(2 * n)], "Les deux divisions successives sont la méiose. (p) les a-t-elle déjà faites ?"),
        nb("Et le gamète (g) ?", nombre(c, g), [{ v: 2 * n, fb: "La méiose sépare les paires : le nombre est divisé par deux.", erreur: X.reduit }, ...(n % 2 ? [] : [{ v: n / 2, fb: "Deux divisions, mais une seule réduit le nombre : la seconde sépare les chromatides.", erreur: X.reduit }])], "Que fait la méiose au nombre ?"),
      ],
      correction: [{ tex: formule(c, 1), r: "la cellule (p) a grossi, et elle va subir la méiose : elle est encore en $2n$" }, { tex: formule(c, g), r: "le gamète est né de la méiose" }],
    };
  },
};

/* =====================================================================================================
 * 3 : spore ou gamète
 * ===================================================================================================== */
const ex3 = {
  id: "spore-ou-gamete", titre: "Donner son nom à une cellule", niveau: 1, capacites: ["svt-sma 1.1.3"], erreurs: [X.spore, X.meiose, X.gamete],
  gen(h) {
    const pour = (nom) => ({ spore: "Une spore", gamete: "Un gamète", graine: "Une graine", zygote: "Un zygote" })[nom];
    // [ce que l'on voit, le nom, la bonne raison, les fausses raisons du nom d'à côté, l'erreur]
    const S = [
      [`Une cellule en ${N} sort d’une méiose, sous la feuille d’une fougère. Elle tombe sur un sol humide et se divise.`, "spore", "elle germe seule", "elle vient d’une méiose", X.meiose],
      [`Une algue libère une cellule en ${N}, munie d’un flagelle. Elle nage, se fixe sur un rocher et donne un petit disque.`, "spore", "elle germe seule", "elle nage grâce à son flagelle", X.spore],
      [`Un champignon libère des cellules en ${N}, nées d’une méiose. Le vent les porte sur une feuille, où chacune donne un filament.`, "spore", "elle germe seule", "elle est haploïde", X.spore],
    ];
    const G = [
      [`Une algue libère une cellule en ${N}, munie d’un flagelle. Elle nage jusqu’à une autre cellule, et leurs noyaux fusionnent.`, "gamete", "elle s’unit à une autre", "elle nage dans l’eau", X.spore],
      [`Sur la lame d’une fougère, une cellule en ${N} se forme par mitose. Elle rejoint une autre cellule et fusionne avec elle.`, "gamete", "elle s’unit à une autre", "elle vient d’une mitose", X.gamete],
      [`Au bout d’un filament de champignon, une cellule en ${N} attend. Elle fusionne avec la cellule d’un autre filament.`, "gamete", "elle s’unit à une autre", "elle vient d’un champignon", X.spore],
    ];
    const deux = h.pick([[h.pick(S), h.pick(G)], h.melange(S).slice(0, 2), h.melange(G).slice(0, 2), [h.pick(G), h.pick(S)]]);
    const Q = (z, i) => { const s = z[1] === "spore", tiers = s ? "graine" : "zygote";
      return qcm(h, `Cellule ${i + 1} : quel est son nom, et pourquoi ?`, [
        [`${pour(z[1])}, car ${z[2]}`, true],
        [`${pour(s ? "gamete" : "spore")}, car ${z[3]}`, false, s ? "Un gamète doit s’unir à un autre. Cette cellule n’a besoin d’aucune autre : elle se divise." : "Une spore germe seule. Cette cellule s’unit à une autre : c’est ce qu’elle devient qui la nomme.", z[4]],
        [`${pour(tiers)}, car ${s ? "elle donne un individu" : "elle vient d’une union"}`, false, s ? "Une graine contient déjà un embryon, fait de nombreuses cellules. Ici, il n’y a qu’une cellule." : `Le zygote est la cellule d’après, celle qui naît de l’union. Il est en ${D}.`, X.spore],
      ], "Relis la fin de la description : que devient la cellule ?"); };
    return {
      enonce: `<p>Cellule 1. ${deux[0][0]}</p><p>Cellule 2. ${deux[1][0]}</p>`,
      questions: deux.map(Q),
      correction: deux.map((z, i) => ({ t: `Cellule ${i + 1} : ${z[1] === "spore" ? "une spore, car elle germe seule" : "un gamète, car elle s’unit à une autre"}. Ni la formule, ni le flagelle, ni la division dont elle vient ne suffisent à la nommer.` })),
    };
  },
};

/* =====================================================================================================
 * 4 : la génération, avec sa justification
 * ===================================================================================================== */
const phrases = (qui, bon) => { const [bs, bn] = bon; // bs : gametogene ? bn : "n" ou "2n"
  return ["gametogene", "sporogene"].flatMap((r) => ["n", "2n"].map((p) => { const ok = r === bs && p === bn, g = r === "gametogene";
    const fb = r !== bs ? `${bs === "gametogene" ? "Les cellules qu’il produit s’unissent : ce sont des gamètes." : "Les cellules qu’il produit germent seules : ce sont des spores."}${p !== bn ? " Revois aussi la formule." : ""}` : bn === "n" ? "Le rôle est juste, pas la formule. Ce corps vient d’une cellule née d’une méiose, par mitoses." : "Le rôle est juste, pas la formule. Ce corps vient de la cellule née de l’union, par mitoses.";
    return [`Génération ${g ? "gamétogène" : "sporogène"} en $${p}$, car il produit des ${g ? "gamètes" : "spores"}`, ok, ok ? undefined : fb, ok ? undefined : r !== bs ? X.role : bn === "n" ? X.corps : X.reduit]; })); };
const ex4 = {
  id: "generation", titre: "Justifier une génération", niveau: 2, capacites: ["svt-sma 1.1.3"], erreurs: [X.role, X.corps, X.reduit, X.def, X.visible],
  gen(h) {
    const v = h.pick(["un", "un", "deux", "tulipe"]);
    if (v === "tulipe") {
      const t = CYCLES.tulipe;
      return {
        enonce: `La tulipe possède ${2 * t.n} chromosomes. La plante feuillée porte la fleur. Dans la fleur, des cellules subissent la méiose : elles donnent les microspores et les macrospores. Par mitoses, les microspores donnent les grains de pollen, et une macrospore donne le sac embryonnaire. Dans le grain de pollen et le sac embryonnaire se forment les gamètes.`,
        questions: [
          qcm(h, "Dans ce cycle, qu’est-ce qui représente la phase gamétophyte ?", [
            ["Le grain de pollen et le sac embryonnaire", true],
            ["La plante feuillée et la fleur qu’elle porte", false, "C’est la plante qu’on voit, mais elle produit des spores : c’est le sporophyte. Cherche ce qui produit les gamètes.", X.visible],
            ["Les microspores et les macrospores", false, "Ce sont des spores, nées de la méiose. Le gamétophyte est ce qu’elles donnent par mitoses.", X.role],
          ], "Le gamétophyte est ce qui produit les gamètes."),
          nb("Combien de chromosomes a l’oosphère, le gamète femelle formé dans le sac embryonnaire ?", nombre(t, 4), [{ v: 2 * t.n, fb: `C’est le nombre de la plante feuillée. L’oosphère se forme dans le sac embryonnaire, qui vient d’une macrospore, née d’une méiose.`, erreur: X.corps }], "D’où vient le sac embryonnaire ?"),
        ],
        correction: [{ t: "Le corrigé de 2022 (rattrapage) : « La phase gamétophyte est représentée par le grain de pollen et le sac embryonnaire car ils produisent les gamètes mâles et femelles »." }, { t: "Et : « La phase sporophyte est représentée par la plante feuillée qui porte la fleur, car elle produit des spores (microspores et macrospores) »." }, { tex: formule(t, 4), r: "l’oosphère vient d’une spore, par mitoses" }],
      };
    }
    if (v === "deux") {
      const cible = h.pick(["I", "II", "III"]);
      const L = { I: ["Issu d’une spore (g), il produit les gamètes mâles (a)", "gamétophyte mâle"], II: ["Issu d’une spore (g), il produit les gamètes femelles (b)", "gamétophyte femelle"], III: ["Issu du zygote (c), il produit les spores (g)", "sporophyte"] };
      const faux = cible === "III" ? ["Issu du zygote (c), il produit les gamètes (a) et (b)", "Les gamètes (a) et (b) viennent des thalles I et II. Le thalle III donne les cellules (g), qui germent."] : [`Issu du zygote (c), il produit les gamètes ${cible === "I" ? "mâles (a)" : "femelles (b)"}`, `Relis d’où il vient : une cellule (g) germe et donne le thalle ${cible}. Le zygote (c), lui, donne le thalle III.`];
      const taille = cible === "III" ? "Il vit fixé dans l’eau, et il porte les éléments (f)" : "Il vit fixé dans l’eau, comme les deux autres thalles";
      return {
        enonce: `Chez une algue rouge, l’appareil végétatif existe sous trois formes, toutes fixées dans l’eau. Une cellule (g), née d’une méiose, germe et donne le thalle I ou le thalle II. Le thalle I produit de petites cellules (a). Le thalle II produit des cellules (b). Une cellule (a) s’unit à une cellule (b) et donne (c). Par mitoses, (c) mène au thalle III, qui porte des éléments (f) ; chacun libère 4 cellules (g).`,
        questions: [qcm(h, `Le thalle ${cible} est ${cible === "III" ? "le" : "un"} ${L[cible][1]}. Quelle phrase le justifie ?`, [
          [L[cible][0], true], [faux[0], false, faux[1], cible === "III" ? X.role : X.corps],
          [taille, false, "L’allure et le lieu de vie ne nomment pas une génération. Dis d’où vient le thalle, et ce qu’il produit.", X.def],
        ], "Deux informations : d’où il vient, et ce qu’il produit.")],
        correction: [{ t: "Pour justifier, dis d’où vient le thalle, puis ce qu’il produit." }, ...Object.entries(L).map(([k, [p, nom]]) => ({ t: `Thalle ${k} : ${nom}. ${p}.` }))],
      };
    }
    const S = [
      ["<i>Allomyces</i>, un champignon", "la cellule (a), née d’une méiose,", "le thalle (II)", "des cellules (b₁) et (b₂), qui s’unissent deux à deux", CYCLES.allomyces, 3],
      ["<i>Allomyces</i>, un champignon", "la cellule (c), née d’une union,", "le thalle (I)", "des cellules (a), qui germent chacune sans s’unir", CYCLES.allomyces, 1],
      ["<i>Coelomomyces</i>, un champignon parasite", "la cellule (d), née d’une méiose,", "le mycélium \"D\"", "des cellules (a) et (a'), qui fusionnent", CYCLES.coelomomyces, 3],
      ["<i>Coelomomyces</i>, un champignon parasite", "la cellule (b), née d’une fusion,", "le mycélium \"B\"", "des cellules (d), qui se développent chacune sans s’unir", CYCLES.coelomomyces, 1],
    ];
    const [qui, de, corps, prod, c, i] = h.pick(S), r = role(c, i), p = phases(c)[i];
    return {
      enonce: `Chez ${qui}, ${de} donne par mitoses ${corps}. Celui-ci produit à son tour ${prod}.`,
      questions: [qcm(h, `Quelle phrase écris-tu pour ${corps} ?`, phrases(corps, [r, p]), "Le nom vient de ce qu’il produit. La formule vient de la cellule dont il est né.")],
      correction: [{ t: r === "gametogene" ? "Les cellules produites s’unissent : ce sont des gamètes. Le corps est la génération gamétogène." : "Les cellules produites germent seules : ce sont des spores. Le corps est la génération sporogène." }, { t: `Il vient, par mitoses, d’une cellule en $${p}$ : il est en $${p}$.` }, { t: "Au bac : le nom, la formule si on la demande, puis « car » et ce qu’il produit." }],
    };
  },
};

/* =====================================================================================================
 * 5 : où est la méiose ?
 * ===================================================================================================== */
const LETTRES = ["a", "b", "c", "d", "e", "f", "g"];
/** Une chaîne à lettres : l'union et les mitoses sont dites, la méiose non. Un seul lien reste ouvert. */
function enigme(h, ty) {
  const [a, b, c, d, e, f] = h.melange(LETTRES), P = (x) => `(${x})`, g2 = `(${a}) et (${b})`;
  if (ty === "haplodiplophasique") { return { c: cas("un être vivant", [[P(c), F], [`le corps ${P(d)}`, M, 1], [P(e), ME], [`le corps ${P(f)}`, M, 1], [g2, M]]), dits: [1, 3, 4],
      phrases: [`Les cellules ${g2} s’unissent et donnent la cellule (${c}).`, `La cellule (${c}) donne, par mitoses, un corps (${d}).`, `Le corps (${d}) produit des cellules (${e}).`, `Chaque cellule (${e}) germe et donne, par mitoses, un corps (${f}).`, `Le corps (${f}) produit, par mitoses, les cellules ${g2}.`], ordre: [c, d, e, f],
      leurres: [[f, g2, `L’énoncé dit « par mitoses » : (${f}) est déjà en ${N}.`, X.gamete], [c, P(d), `La cellule (${c}) donne le corps (${d}) par mitoses : elle ne fait pas sa méiose tout de suite.`, X.cercle]] }; }
  if (ty === "diplophasique") return { c: cas("un être vivant", [[P(c), F], [`le petit corps ${P(d)}`, M, 1], [`le grand corps ${P(e)}`, M, 1], [g2, ME]]), dits: [1, 2],
    phrases: [`Les cellules ${g2} s’unissent et donnent la cellule (${c}).`, `La cellule (${c}) donne, par mitoses, un petit corps (${d}).`, `Le petit corps (${d}) grandit, par mitoses, et devient un grand corps (${e}).`, `Le grand corps (${e}) produit les cellules ${g2}.`], ordre: [c, d, e],
    leurres: [[c, P(d), `La cellule (${c}) donne le petit corps par mitoses : le nombre est gardé.`, X.cercle], [d, P(e), "Le petit corps grandit par mitoses : grandir ne change pas le nombre.", X.croit]] };
  return { c: cas("un être vivant", [[P(c), F], [`quatre cellules ${P(d)}`, ME], [`le corps ${P(e)}`, M, 1], [g2, M]]), dits: [2, 3],
    phrases: [`Les cellules ${g2} s’unissent et donnent la cellule (${c}).`, `La cellule (${c}) se divise aussitôt en quatre cellules (${d}), que le vent emporte.`, `Chaque cellule (${d}) germe et donne, par mitoses, un corps (${e}).`, `Le corps (${e}) produit, par mitoses, les cellules ${g2}.`], ordre: [c, d, e],
    leurres: [[e, g2, `L’énoncé dit « par mitoses » : (${e}) est déjà en ${N}.`, X.gamete], [d, P(e), `La cellule (${d}) germe par mitoses. Le nombre a changé avant elle.`, X.croit]] };
}
const bonLien = (z) => { const k = placeMeiose(z.c); return [z.ordre[k - 1], k < z.ordre.length ? `(${z.ordre[k]})` : z.c.stades[k].nom]; };
const ex5 = {
  id: "ou-meiose", titre: "Trouver la place de la méiose", niveau: 2, capacites: ["svt-sma 1.1.3"], erreurs: [X.gamete, X.cercle, X.croit, X.corps, "ordre des étapes"],
  gen(h) {
    const ty = h.pick(T3), z = enigme(h, ty);
    if (placesPossibles(z.c, z.dits).length !== 1) throw new Error("cycles : l’énoncé ne place pas la méiose");
    const [p, q] = bonLien(z), ranger = h.int(0, 2) === 0, dep = z.ordre[0];
    const lien = (x, y) => `Quand (${x}) donne ${y}`;
    const Q = [];
    if (ranger) { const rep = z.ordre.join(" "), inv = [z.ordre[0], ...z.ordre.slice(1).reverse()].join(" ");
      Q.push({ type: "texte", q: `Range les lettres dans l’ordre de la vie, de (${dep}) jusqu’au corps qui produit (${z.c.stades.at(-1).nom.match(/\w/g)[0]}).`, reponse: rep, aide: "les lettres, séparées par des espaces", indice: `Cherche la phrase qui commence par (${dep}), puis suis la lettre qu’elle donne.`, pieges: [{ v: inv, fb: "Tu as tourné à l’envers. « Donne » va de la cellule vers ce qu’elle devient.", erreur: "ordre des étapes" }] }); }
    Q.push(qcm(h, "Où se fait la méiose ?", [[lien(p, q), true], ...z.leurres.map(([x, y, fb, er]) => [lien(x, y), false, fb, er])], `Pars de l’union : (${dep}) est en ${D}. Suis les mitoses, et cherche le passage dont l’énoncé ne nomme pas la division.`));
    Q.push(qcm(h, "Quel est donc le type du cycle ?", optionsType(z.c).map(([t, ok, fb, er]) => [t, ok, fb, er]), "Regarde s’il y a un corps avant la méiose, après elle, ou des deux côtés."));
    return {
      enonce: `Chez ${z.c.qui} :${liste(ranger ? h.melange(z.phrases) : z.phrases)}`,
      questions: Q,
      correction: [{ t: `L’union donne (${dep}), en ${D}. Les mitoses gardent le nombre.` }, { t: `Les cellules ${z.c.stades.at(-1).nom} s’unissent : elles sont en ${N}.` }, { t: `Un seul passage reste possible : quand (${p}) donne ${q}. C’est la méiose.` }, { t: pourquoi(z.c) }],
    };
  },
};

/* =====================================================================================================
 * 6 : la bonne figure
 * ===================================================================================================== */
const ex6 = {
  id: "bonne-figure", titre: "Choisir la bonne figure", niveau: 2, capacites: ["svt-sma 1.1.5"], erreurs: [X.cercle, X.traits, X.dessin],
  gen(h) {
    const ty = h.pick(T3), c = construit(h, ty), autres = T3.filter((t) => t !== ty), v = h.pick(["places", "traits", "boucle"]);
    const D0 = { t: ty, ok: true }, autre = (t) => ({ t, fb: { haplophasique: `Sur cette figure, la méiose suit aussitôt la fécondation : aucun corps ne pousse en ${D}.`, diplophasique: `Sur cette figure, la méiose précède juste la fécondation : aucun corps ne pousse en ${N}.`, haplodiplophasique: `Sur cette figure, un corps pousse en ${D}, et un autre en ${N}.` }[t] + " Compare avec la liste.", erreur: X.cercle });
    const L = h.melange(v === "places" ? [D0, ...autres.map(autre)] : v === "traits" ? [D0, { t: ty, inv: true, fb: `La méiose est bien placée, mais les traits sont échangés. Le zygote est en ${D} : le trait double part de lui.`, erreur: X.traits }, autre(h.pick(autres))]
      : [D0, { boucle: true, fb: `Cette figure montre les étapes, pas les chromosomes. Un cycle chromosomique montre les phases ${N} et ${D}.`, erreur: X.dessin }, autre(h.pick(autres))]);
    const fig = (o, i) => (o.boucle ? boucle(["œuf", ...(ty === "haplodiplophasique" ? ["corps", "cel.", "corps"] : ty === "diplophasique" ? ["corps"] : ["cel.", "corps"]), "cel."], `Figure ${i}`, { titre: `figure ${i}`, rr: 27, t: 15 }) : roue(o.t, i, o.inv ? { inverse: true } : {}));
    return {
      enonce: `${Maj(c.qui)} a le cycle suivant.${chaine(c)}${LEG}`,
      figure: rang(...L.map((o, i) => fig(o, i + 1))),
      questions: [{ type: "qcm", q: "Quelle figure est son cycle chromosomique ?", indice: `Sur chaque figure, pars de la fécondation, à droite, et tourne comme une montre. Où rencontres-tu la méiose ?${v === "traits" ? " Et quel trait part du zygote ?" : ""}`, options: L.map((o, i) => (o.ok ? { t: `La figure ${i + 1}`, ok: true } : { t: `La figure ${i + 1}`, fb: o.fb, erreur: o.erreur })) }],
      correction: [{ t: pourquoi(c) }, { t: `C’est la figure ${L.findIndex((o) => o.ok) + 1} : la méiose y est ${{ haplophasique: "juste après la fécondation", haplodiplophasique: "à l’opposé de la fécondation", diplophasique: "juste avant la fécondation, une fois pour chaque gamète" }[ty]}${v === "traits" ? ", et le trait double part du zygote" : ""}.` }],
    };
  },
};

/* =====================================================================================================
 * 7 : compléter le cercle, repère par repère
 * ===================================================================================================== */
const ex7 = {
  id: "completer-cercle", titre: "Compléter le cercle, repère par repère", niveau: 2, capacites: ["svt-sma 1.1.5"], erreurs: [X.cercle, X.traits, X.spore, X.meiose, X.reduit, X.corps],
  gen(h) {
    const ty = h.pick(T3), z = enigme(h, ty), c = z.c, ph = phases(c), rep = { haplophasique: 1, haplodiplophasique: 2, diplophasique: 3 }[ty];
    const ou = (r) => ["", "juste après la fécondation", "à l’opposé de la fécondation", "juste avant la fécondation"][r];
    const Q = [qcm(h, "À quel repère dessines-tu la méiose ?", [1, 2, 3].map((r) => [`Au repère ${r}`, r === rep, r === rep ? undefined : `Le repère ${r} est ${ou(r)}. Relis ce qui pousse avant la méiose, et ce qui pousse après.`, r === rep ? undefined : X.cercle]), "On tourne comme une montre, à partir de la fécondation. Qu’est-ce qui pousse avant la méiose ?")];
    Q.push(qcm(h, "Qu’écris-tu au bout des branches de la méiose ?", ty === "diplophasique"
      ? [["Gamètes", true], ["Spores", false, "Ces cellules ne germent pas : elles s’unissent. Ce sont des gamètes.", X.spore], ["Zygote", false, "Le zygote naît de l’union, juste sous la barre de fécondation.", X.cercle]]
      : [["Spores", true], ["Gamètes", false, "Ces cellules germent seules et donnent un corps : ce sont des spores.", X.meiose], ["Zygote", false, "Le zygote naît de l’union, juste sous la barre de fécondation.", X.cercle]], "Que font ces cellules : germer ou s’unir ?"));
    if (h.int(0, 1)) Q.push(qcm(h, "Combien de symboles de méiose dessines-tu ?", ty === "diplophasique"
      ? [["Deux", true], ["Un", false, "Ici la méiose donne directement les gamètes. Deux gamètes arrivent, chacun sort de sa propre méiose.", X.cercle], ["Quatre", false, "Les quatre branches sont déjà dans le symbole. Compte les gamètes qui arrivent.", X.cercle]]
      : [["Un", true], ["Deux", false, "Deux symboles, c’est quand la méiose donne directement les gamètes. Ici, elle donne des cellules qui germent.", X.meiose], ["Quatre", false, "Les quatre branches sont déjà dans le symbole.", X.cercle]], "Que donne la méiose : des spores, ou les gamètes eux-mêmes ?"));
    else { const avant = h.int(0, 1), p = avant ? "2n" : "n", s = avant ? "double" : "simple", inv = avant ? "simple" : "double", ip = avant ? "n" : "2n";
      Q.push(qcm(h, avant ? "Quel trait traces-tu du zygote à la méiose ?" : "Quel trait traces-tu de la méiose à la fécondation ?", [
        [`Un trait ${s}, pour $${p}$`, true], [`Un trait ${inv}, pour $${ip}$`, false, avant ? `Le zygote naît d’une union : il est en ${D}, et il le reste jusqu’à la méiose.` : `La méiose a séparé les paires : jusqu’à l’union, tout est en ${N}.`, X.traits],
        [`Un trait ${inv}, pour $${p}$`, false, `La formule est juste. Mais un trait simple veut dire ${N}, un trait double ${D}.`, X.traits], [`Un trait ${s}, pour $${ip}$`, false, `Le trait est juste. Mais un trait simple veut dire ${N}, un trait double ${D}.`, X.traits]], "Avant la méiose, ou après elle ?")); }
    const cand = c.stades.map((s, i) => [s, i]).filter(([s]) => s.corps), [st, i] = h.pick(cand), dbl = ph[i] === "2n";
    Q.push(qcm(h, `Où écris-tu ${st.nom} ?`, [["Le long du trait simple", !dbl, dbl ? `Suis les mitoses depuis la cellule née de l’union : il est en ${D}.` : undefined, dbl ? X.reduit : undefined], ["Le long du trait double", dbl, dbl ? undefined : `Il vient d’une cellule née de la méiose, par mitoses : il est en ${N}.`, dbl ? undefined : X.corps], ["Sous la barre de fécondation", false, `C’est la place du zygote, (${z.ordre[0]}).`, X.cercle]], `Est-il en ${N} ou en ${D} ?`));
    return {
      enonce: `Chez ${c.qui} :${liste(z.phrases)}Trace son cycle chromosomique sur ta feuille. Puis réponds pour ce cercle, où la fécondation est déjà placée.`,
      figure: cercleGris(), questions: Q,
      correction: [{ t: `La méiose est ${ou(rep)}, quand (${bonLien(z)[0]}) donne ${bonLien(z)[1]} : repère ${rep}${ty === "diplophasique" ? ", avec deux symboles, un par gamète" : ", avec un seul symbole"}.` }, { t: `Du zygote (${z.ordre[0]}) à la méiose, un trait double (${D}). De la méiose à la fécondation, un trait simple (${N}).` }, { t: pourquoi(c) }],
    };
  },
};

/* =====================================================================================================
 * 8 : justifier un type
 * ===================================================================================================== */
const JUST = { diplophasique: "La fécondation suit immédiatement la méiose", haplophasique: "La méiose suit immédiatement la fécondation", haplodiplophasique: `Un corps vit en ${D}, un autre vit en ${N}` };
const ex8 = {
  id: "justifier-type", titre: "Choisir la phrase qui justifie", niveau: 2, capacites: ["svt-sma 1.1.3"], erreurs: [X.ordre, X.visible, X.cercle],
  gen(h) {
    const QUI = { diplophasique: ["l’Homme", "l’escargot <i>Helix pomatia</i>"], haplophasique: ["le champignon de la tavelure du pommier"], haplodiplophasique: ["la fougère", "la tulipe", "l’algue rouge <i>Antithamnion plumata</i>", "le champignon <i>Allomyces</i>"] };
    const deux = h.melange(T3).slice(0, 2).map((t) => [t, h.int(0, 1) ? h.pick(QUI[t]) : null]);
    const Q = deux.map(([t, qui]) => {
      const sens = "Dans « A suit B », c’est B qui vient en premier.";
      const L = [[JUST[t], true]];
      if (t === "haplodiplophasique") { const x = h.pick(["diplophasique", "haplophasique"]);
        L.push([JUST[x], false, `Alors une seule des deux phases aurait un corps. Ici, les deux en ont un.`, X.cercle]);
        L.push(!/fougère|tulipe/.test(qui || "") || h.int(0, 1) ? [`Les gamètes sont en ${N}, le zygote est en ${D}`, false, `C’est vrai de tous les cycles. Cherche plutôt combien de corps vivent, et dans quelle phase.`, X.cercle] : [`Le corps le plus visible est en ${D}`, false, `C’est vrai aussi d’un cycle diplophasique. La taille ne décide pas du type.`, X.visible]);
      } else {
        L.push([JUST[t === "diplophasique" ? "haplophasique" : "diplophasique"], false, `${sens} Cette phrase justifie l’autre type.`, X.ordre]);
        L.push(h.int(0, 1) ? [JUST.haplodiplophasique, false, "Un seul corps pousse dans ce cycle. Cette phrase va avec un cycle haplodiplophasique.", X.cercle] : t === "diplophasique" ? [`Le corps le plus visible est en ${D}`, false, "C’est vrai aussi de la fougère, qui est haplodiplophasique. La place de la méiose décide.", X.visible] : [`Les cellules qui s’unissent sont en ${N}`, false, "C’est vrai de tous les cycles. Cherche ce qui n’est vrai que de celui-ci.", X.cercle]);
      }
      return qcm(h, qui ? `Le cycle de ${qui.replace(/^le /, "du ").replace(/^du /, "du ")} est ${t}. Quelle phrase le justifie ?`.replace("de du ", "du ") : `Quelle phrase caractérise un cycle ${t} ?`, L, t === "haplodiplophasique" ? "Combien de corps vivent, et dans quelle phase ?" : "Imagine le cercle : où est la méiose par rapport à la fécondation ?");
    });
    return {
      enonce: "Au bac, une phrase suffit pour justifier un type. Elle doit être vraie de ce type, et de lui seul.",
      questions: Q,
      correction: [{ t: `Diplophasique : « La fécondation suit immédiatement la méiose. » D’abord la méiose, puis aussitôt la fécondation : seuls les gamètes sont en ${N}.` }, { t: `Haplophasique : « la méiose suit immédiatement la fécondation ». Seule la cellule-œuf est en ${D}.` }, { t: `Haplodiplophasique : une génération « gamétogène haploïde et une génération sporogène diploïde ». Un corps dans chaque phase.` }],
    };
  },
};

/* =====================================================================================================
 * 9 : Partie I
 * ===================================================================================================== */
const DEFS = [
  ["cycle de développement", "Les évènements qui se suivent, de l’œuf d’une génération à l’œuf de la génération suivante", [["Les évènements qui se suivent, de l’œuf d’un être vivant jusqu’à l’adulte qu’il devient", "Tu t’arrêtes à l’adulte. Un cycle se referme : il va jusqu’à l’œuf suivant."], ["Les évènements qui se suivent, de la première mitose de l’œuf à la dernière mitose de l’adulte", "Il manque la méiose et la fécondation, sans lesquelles le cycle ne se referme pas."]], "« Ensemble d’évènements qui se succèdent au cours du développement de l’être vivant depuis la formation de l’œuf d’une génération jusqu’à la formation de l’œuf de la génération suivante » (corrigé 2023, normale)"],
  ["gamètes", "Des cellules sexuelles haploïdes, qui donnent un zygote diploïde après leur fusion", [["Des cellules haploïdes libérées, qui donnent chacune un individu en germant", "Tu as défini une spore. Un gamète fusionne avec un autre.", X.spore], ["Des cellules sexuelles diploïdes, qui donnent un zygote diploïde après leur fusion", `Deux cellules en ${D} donneraient un zygote en $4n$.`, X.corps]], "« cellules sexuelles haploïdes mâles ou femelles qui donnent un zygote diploïde après fusion lors de la reproduction sexuée » (corrigé 2023, normale)"],
  ["gamétophyte", "Le végétal issu d’une spore, destiné à produire les gamètes", [["Le végétal issu du zygote, destiné à produire les spores", "Tu as défini le sporophyte.", X.role], ["Le végétal le plus visible du cycle, celui qui porte les feuilles", "Le nom ne dit rien de la taille : il dit ce que le végétal produit.", X.visible]], "« végétal issu d’une spore destiné à produire les gamètes. » (corrigé 2021, rattrapage)"],
  ["spore", "Une cellule en général haploïde, qui se développe seule et donne un individu qui produit des gamètes", [["Une cellule en général haploïde, qui fusionne avec une autre pour donner un individu diploïde", "Tu as décrit un gamète. Une spore germe seule.", X.spore], ["Une cellule en général diploïde, qui se développe seule et donne un individu qui produit des spores", `Une spore naît d’une méiose : elle est en général en ${N}, et elle donne la génération gamétogène.`]], "« Cellule généralement haploïde capable de se développer pour donner un individu qui produit des gamètes. » (corrigé 2021, rattrapage)"],
];
const VFS = [
  [`La phase en ${D} commence par la fécondation.`, true, `La fécondation réunit deux lots : elle ouvre la phase en ${D}.`, X.ordre], [`La phase en ${N} se termine par la méiose.`, false, `La méiose ouvre la phase en ${N}. C’est la fécondation qui la termine.`, X.ordre],
  ["Un gamète vient toujours d’une méiose.", false, "Chez la fougère, les gamètes viennent d’une mitose, sur la lame.", X.gamete], [`Un corps fait de nombreuses cellules peut être tout entier en ${N}.`, true, "La lame de la fougère en est un exemple.", X.corps],
  [`Une spore qui germe donne un corps en ${D}.`, false, `La germination se fait par mitoses : une spore en ${N} donne un corps en ${N}.`, X.corps], ["Dans un cycle haplophasique, la méiose donne des spores.", true, "Elles germent et donnent le corps.", X.meiose],
  ["À chaque tour du cycle, il y a une seule fécondation.", true, `Une seule union par tour : elle fait passer de ${N} à ${D}, et la méiose ramène à ${N}. Une seconde union donnerait $4n$.`, X.cercle], ["Dans un cycle diplophasique, un corps vit en $n$.", false, `Seuls les gamètes sont en ${N}, et ils s’unissent aussitôt.`, X.cercle],
];
const OFF = [
  ["Bac 2020, rattrapage", "Dans un cycle de développement haplophasique :", [["le gamétophyte est diploïde et donne des gamètes à n chromosomes", "Dans ce cycle, aucun corps n’est diploïde.", X.corps], ["le gamétophyte est haploïde et donne des gamètes à n chromosomes"], ["le sporophyte est diploïde et donne des gamètes à n chromosomes", "Il n’y a pas de sporophyte : la cellule-œuf fait sa méiose aussitôt.", X.cercle], ["le sporophyte est haploïde et donne des gamètes à n chromosomes", "Le corps qui donne des gamètes est le gamétophyte.", X.role]], true],
  ["Bac 2021, normale", "Le cycle de développement diplophasique est caractérisé par :", [["une phase à n chromosomes qui se limite aux gamètes"], ["une phase à 2n chromosomes qui se limite à l’œuf", "C’est le cycle haplophasique.", X.ordre], ["une méiose qui conduit à la formation des spores", "Ici, la méiose donne les gamètes.", X.cercle], ["une cellule œuf qui subit directement la méiose pour donner des gamètes", "La cellule-œuf donne d’abord un corps, par mitoses.", X.cercle]], true],
  ["Bac 2023, normale", "Le cycle chromosomique haplodiplophasique se caractérise par une génération :", [["sporogène haploïde et une génération gamétogène diploïde", "Les deux formules sont échangées.", X.role], ["gamétogène haploïde et une génération sporogène diploïde"], ["sporogène haploïde issue du développement du zygote", "Le zygote est diploïde : ce qui en naît par mitoses l’est aussi.", X.reduit], ["gamétogène diploïde issue du développement du zygote", "Ce qui naît du zygote donne des spores. C’est la génération sporogène.", X.role]], true],
  ["Bac 2026, rattrapage", "Concernant les phases du cycle de développement de l’être vivant :", [["la phase diploïde commence par la fécondation."], ["la phase diploïde se termine par la fécondation.", "Elle se termine par la méiose.", X.ordre], ["la phase haploïde se termine par la méiose.", "Elle commence par la méiose.", X.ordre], ["la phase diploïde commence par la méiose.", "Après la méiose, les cellules sont haploïdes.", X.ordre]], false, "la fécondation fait passer de $n$ à $2n$"],
  ["Bac 2026, rattrapage", "Le cycle de développement diplophasique se caractérise par une génération :", [["diploïde qui produit les gamètes."], ["haploïde qui produit les gamètes.", "Aucun corps ne vit en $n$ dans ce cycle.", X.cercle], ["diploïde qui produit les spores.", "Ici, la méiose donne des gamètes, pas des spores.", X.cercle], ["haploïde qui produit les spores.", "Le seul corps est diploïde, et il produit des gamètes.", X.cercle]], false, "seuls les gamètes sont en $n$, donc le corps qui les produit est en $2n$"],
  ["Bac 2026, rattrapage", "Le cycle de développement digénétique haplodiplophasique se caractérise par une génération :", [["haploïde produisant des spores par mitose.", "La génération haploïde produit les gamètes.", X.role], ["diploïde produisant des gamètes par mitose.", "Une mitose garderait $2n$, et un gamète est en $n$.", X.role], ["haploïde produisant des gamètes par méiose.", "Déjà en $n$, elle ne peut plus faire de méiose : ses gamètes viennent d’une mitose.", X.gamete], ["diploïde produisant des spores par méiose."]], false, "la génération sporogène est en $2n$, et ses spores naissent de la méiose"],
];
const ex9 = {
  id: "partie-un", titre: "Restituer le cours, comme en Partie I", niveau: 1, capacites: ["svt-sma 1.1.3"], erreurs: [X.def, X.ordre, X.cercle, X.corps, X.role, X.meiose, X.gamete, X.spore, X.visible, X.reduit],
  gen(h) {
    const formes = h.melange(["def", h.pick(["deux", "app", "diff"]), h.pick(["vf", "off"])]), Q = [], K = [];
    formes.forEach((f) => {
      if (f === "def") { const [m, bon, faux, off] = h.pick(DEFS); Q.push(qcm(h, `Définis ${m === "gamètes" ? "les gamètes" : m === "spore" ? "la spore" : `le ${m}`} sur ta feuille. Laquelle de ces définitions est juste et complète ?`, [[bon, true], ...faux.map(([t, fb, er]) => [t, false, fb, er || X.def])], "Vérifie d’où vient ce qu’on définit, et ce qu’il devient.")); K.push({ t: `Le corrigé, à comparer avec ta feuille : ${off}.` }); }
      if (f === "deux") { const d = h.int(0, 1), t = d ? "diplophasique" : "haplophasique";
        const a = [`Seuls les gamètes sont en ${N} ; la fécondation suit aussitôt la méiose`, `Seule la cellule-œuf est en ${D} ; la méiose suit aussitôt la fécondation`], bon = d ? a[0] : a[1], inv = d ? a[1] : a[0];
        const mel = d ? `Seuls les gamètes sont en ${N} ; la méiose suit aussitôt la fécondation` : `Seule la cellule-œuf est en ${D} ; la fécondation suit aussitôt la méiose`;
        Q.push(qcm(h, `Quelle ligne donne deux caractéristiques d’un cycle ${t} ?`, [[bon, true], [inv, false, "Les deux phrases vont avec l’autre type.", X.ordre], [mel, false, "La première est juste, la seconde est inversée. Dans « A suit B », B vient en premier.", X.ordre]], "Dans « A suit B », lequel vient en premier ?"));
        K.push({ t: `Cycle ${t} : ${bon[0].toLowerCase()}${bon.slice(1)}.` }); }
      if (f === "diff") { const L = (a, x, b, y) => `Haplophasique : la méiose donne des ${a}, juste ${x} la fécondation ; diplophasique : des ${b}, juste ${y}`;
        Q.push(qcm(h, "Quelle ligne donne deux différences justes entre un cycle haplophasique et un cycle diplophasique ?", [[L("spores", "après", "gamètes", "avant"), true], [L("gamètes", "avant", "spores", "après"), false, "Les deux types sont échangés. Dans le nom, le premier mot dit la phase où le corps vit.", X.cercle], [L("gamètes", "après", "spores", "avant"), false, "La place est bonne, pas ce que donne la méiose. Juste après la fécondation, ses cellules germent ; juste avant, elles s’unissent.", X.spore]], "Pense à la tavelure, puis à l’Homme."));
        K.push({ t: "Le corrigé de 2023 (normale) : « Dans le cycle diplophasique la méiose donne les gamètes alors qu’elle donne des spores dans les cycles haplophasiques ». Et : « Dans le cycle diplophasique la fécondation suit immédiatement la méiose alors que dans les cycles haplophasiques la méiose suit immédiatement la fécondation »." }); }
      if (f === "vf") { const [p, v, r, er] = h.pick(VFS); Q.push({ type: "qcm", q: `Vrai ou faux ? « ${p} »`, options: [["Vrai", v], ["Faux", !v]].map(([t, ok]) => (ok ? { t, ok: true } : { t, fb: r, erreur: er })) }); K.push({ t: `« ${p} » ${v ? "Vrai" : "Faux"}. ${r}` }); }
      if (f === "app") { const t = h.pick(T3), S = { haplophasique: "Juste après la fécondation", haplodiplophasique: "Entre deux corps qui poussent", diplophasique: "Juste avant la fécondation" };
        Q.push(qcm(h, `Associe : dans un cycle ${t}, où se place la méiose ?`, T3.map((x) => [S[x], x === t, x === t ? undefined : `C’est sa place dans un cycle ${x}.`, x === t ? undefined : X.cercle]), "Pense à la fougère, à l’Homme et à la tavelure.")); K.push({ t: `Cycle ${t} : la méiose est ${S[t][0].toLowerCase()}${S[t].slice(1)}.` }); }
      if (f === "off") { const [src, q, L, officiel, raison] = h.pick(OFF); const bon = L.find((x) => x.length === 1)[0];
        Q.push(qcm(h, `${src}. « ${q} »`, L.map(([t, fb, er]) => [t, !fb, fb, er]), "Élimine d’abord ce qui est impossible : que devient le nombre à la méiose, à la fécondation ?"));
        K.push({ t: `${src} : « ${bon.replace(/\.$/, "")} ». ${officiel ? "C’est la réponse du corrigé." : `Le corrigé n’a pas été trouvé : c’est la réponse de la leçon, car ${raison}.`}` }); }
    });
    return { enonce: `Trois questions courtes, comme en Partie I.${formes.includes("off") ? " La question qui porte une date est recopiée d’un sujet SM-A." : ""}`, questions: Q, correction: K };
  },
};

/* =====================================================================================================
 * 10 : un exercice type, avec un document à lettres
 * ===================================================================================================== */
const ex10 = {
  id: "document-cycle", titre: "Un cycle inconnu, du document à la figure", niveau: 3, capacites: ["svt-sma 1.1.3", "svt-sma 1.1.5"], erreurs: [X.isolee, X.gamete, X.corps, X.cercle, X.role, X.croit, X.reduit],
  gen(h) {
    const ty = h.pick(["haplodiplophasique", "haplodiplophasique", "diplophasique", "diplophasique", "haplophasique"]), n = h.int(4, 20), disp = h.int(0, 1) === 1;
    let c, texte, doc, lieu, cell, just;
    if (ty === "haplodiplophasique") {
      const st = [["(c)", F], ...(disp ? [["les cellules (d)", M]] : []), ["l’individu (I)", M, 1], ["les cellules (g)", ME], ["l’individu (II)", M, 1], ["(a) et (b)", M]];
      c = cas("une algue", st, n);
      texte = `L’union de deux cellules (a) et (b) donne une cellule (c). ${disp ? "Par mitoses, (c) forme un petit organe qui libère des cellules (d). Elles se dispersent dans l’eau, se fixent, et donnent par mitoses l’individu (I)." : "Par mitoses, (c) donne l’individu (I)."} L’individu (I) porte des éléments (f) : chacun libère 4 cellules (g). Chaque cellule (g) germe et donne l’individu (II), qui produit les cellules (a) et (b).`;
      doc = ["a, b", "c", ...(disp ? ["d"] : []), "I", "f", "g", "II"];
      lieu = [["Dans les éléments (f), qui donnent (g)", true], [disp ? "Dans l’organe qui donne les cellules (d)" : "Dans la cellule (c), qui donne (I)", false, disp ? "Des cellules qui se dispersent ne sont pas toujours nées d’une méiose. Ici, l’organe se forme par mitoses. Cherche les cellules qui sortent par quatre." : "(c) donne l’individu (I) par mitoses. Cherche les cellules qui sortent par quatre.", disp ? X.isolee : X.cercle], ["Dans l’individu (II), qui donne (a) et (b)", false, `L’individu (II) vient de (g), par mitoses. Il est déjà en ${N} : ses gamètes viennent d’une mitose.`, X.gamete]];
      cell = disp ? ["les cellules (d)", nombre(c, 1), [{ v: n, fb: `Une cellule isolée n’est pas toujours en ${N}. (d) est avant la méiose.`, erreur: X.isolee }]] : ["l’individu (II)", n, [{ v: 2 * n, fb: "L’individu (II) vient de (g), après la méiose.", erreur: X.corps }]];
      const deux = h.int(0, 1), i = c.stades.findIndex((s) => s.nom === (deux ? "l’individu (II)" : "l’individu (I)"));
      just = [c.stades[i].nom, role(c, i), phases(c)[i]];
    } else if (ty === "diplophasique") {
      c = cas("un ver marin", [["(c)", F], ["la larve (d)", M, 1], ["l’adulte (E)", M, 1], ["(a) et (b)", ME]], n);
      texte = `L’union de deux cellules (a) et (b) donne une cellule (c). Par mitoses, (c) devient une larve (d)${disp ? ", libérée dans l’eau, où le courant la disperse" : ""}. La larve grandit et devient l’adulte (E). Dans l’adulte, une cellule (f) grossit et devient (g). La cellule (g) subit deux divisions successives et donne les cellules (a). Les cellules (b) se forment de la même façon.`;
      doc = ["a, b", "c", "d", "E", "f", "g"];
      lieu = [["Quand (g) donne les cellules (a)", true], ["Quand (c) donne la larve (d)", false, "L’énoncé dit « par mitoses » : la larve garde le nombre de (c).", X.cercle], ["Quand (f) grossit et devient (g)", false, "Grossir ne change pas le nombre de chromosomes.", X.croit]];
      cell = ["la cellule (g)", 2 * n, [{ v: n, fb: "(g) n’a pas encore subi les deux divisions successives : elle est avant la méiose.", erreur: X.isolee }, { v: 4 * n, fb: "La cellule a grossi, mais ses chromosomes n’ont pas doublé en nombre.", erreur: X.croit }]];
    } else {
      c = cas("un champignon", [["(c)", F], ["les cellules (g)", ME], ["le réseau de filaments (E)", M, 1], ["(a) et (b)", M]], n);
      texte = `L’union de deux cellules (a) et (b) donne une cellule (c), qui s’entoure d’une paroi épaisse. Dès que l’humidité revient, (c) subit deux divisions successives et libère 4 cellules (g). Le vent les disperse. Chacune germe et donne un réseau de filaments (E), qui envahit le sol et produit les cellules (a) et (b).`;
      doc = ["a, b", "c", "g", "E"];
      lieu = [["Quand (c) donne les cellules (g)", true], ["Quand (g) germe et donne (E)", false, "Germer, c’est se diviser par mitoses. Cherche les cellules qui sortent par quatre.", X.croit], ["Quand (E) donne (a) et (b)", false, `Le réseau vient de (g) : il est déjà en ${N}. Ses gamètes viennent d’une mitose.`, X.gamete]];
      cell = ["le réseau de filaments (E)", n, [{ v: 2 * n, fb: "Le réseau vient de (g), après la méiose. Un corps entier peut être en $n$.", erreur: X.corps }]];
    }
    const rep = { haplophasique: "Juste sous la fécondation", haplodiplophasique: "À gauche, face à la fécondation", diplophasique: "En haut à droite, avant la fécondation" };
    const Q = [
      qcm(h, "Où se fait la méiose ?", lieu, "Pars de (c). Suis les mitoses, et demande-toi où le nombre peut changer."),
      nb(`Combien de chromosomes ${/^les /.test(cell[0]) ? `ont les cellules ${cell[0].replace("les cellules ", "")}` : /individu|réseau/.test(cell[0]) ? `a une cellule ${/^le /.test(cell[0]) ? cell[0].replace("le ", "du ") : `de ${cell[0]}`}` : `a ${cell[0]}`} ?`, cell[1], cell[2], "Avant la méiose, ou après elle ?"),
    ];
    if (just) Q.push(qcm(h, `Quelle phrase écris-tu pour ${just[0]} ?`, phrases(just[0], [just[1], just[2]]), "Le nom vient de ce qu’il produit. La formule vient de la cellule dont il est né."));
    Q.push(qcm(h, "Trace le cycle chromosomique sur ta feuille, la fécondation à droite, en tournant comme une montre. Où est la méiose ?", T3.map((t) => [rep[t], t === ty, t === ty ? undefined : { haplophasique: `Alors rien ne pousserait en ${D}. Relis ce que devient (c).`, haplodiplophasique: "Alors un corps pousserait de chaque côté de la méiose. Un seul corps pousse ici.", diplophasique: `Alors rien ne pousserait en ${N}. Relis ce que deviennent les cellules nées de la méiose.` }[t], t === ty ? undefined : X.cercle]), "Qu’est-ce qui pousse avant la méiose ? Et après ?"));
    Q.push(qcm(h, "Quel est le type de ce cycle ?", optionsType(c), "Cherche les corps, avant et après la méiose."));
    return {
      enonce: `Exercice type, à la manière du bac. Voici des étapes du cycle d’un être vivant. ${texte} Les cellules de l’espèce qui portent les chromosomes par paires en ont ${2 * n}.`,
      figure: boucle(doc, `Document : les étapes du cycle, dans l’ordre, ${doc.join(", ")}, puis de nouveau ${doc[0]}`, { w: 420, h: 330, r: 122, rr: 29, cy: 165, t: 22 }),
      questions: Q,
      correction: [{ t: `(c) naît d’une union : elle est en ${D}. ${lieu[0][0]} : c’est la méiose.` }, { tex: `${cell[1] === n ? "n" : "2n"} = ${cell[1]}`, r: `${cell[0]}, ${cell[1] === n ? "après" : "avant"} la méiose` }, ...(just ? [{ t: `${Maj(just[0])} : génération ${just[1] === "gametogene" ? "gamétogène" : "sporogène"}, en $${just[2]}$, car il produit des ${just[1] === "gametogene" ? "gamètes" : "spores"}.` }] : []), { t: `Sur le cercle : ${rep[ty][0].toLowerCase()}${rep[ty].slice(1)}${ty === "diplophasique" ? ", deux fois, une par gamète" : ""}.` }, { t: pourquoi(c) }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6, ex7, ex8, ex9, ex10];
