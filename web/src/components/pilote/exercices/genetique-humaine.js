// @ts-nocheck
/**
 * Les exercices de la leçon « La génétique humaine » (V3). Format : voir modele.js.
 * Capacités : svt-svt 3.3.1 à 3.3.3, 3.1.2, 3.2.1 ; svt-sma 1.3.1, 1.3.2, 1.1.2, 1.2.1 ; svt-pc 2.4.1 (le cas
 * « gène lié au sexe », gabarit 3). Le diagnostic prénatal et l'opinion (3.3.3) n'ont pas de gabarit : une
 * opinion ne se note pas par un tirage.
 *
 * La réponse est CALCULÉE par genetique-humaine-outils.js : l'arbre est construit par le code puis vérifié par
 * l'énumération des génotypes (un seul mode doit rester possible), les fractions viennent des cases d'un
 * échiquier, les formules chromosomiques de la somme des chromosomes. Chaque leurre est une erreur classique
 * nommée ; la leçon n'enseigne que ce que ces gabarits exercent. Aucun arbre « lié à Y » ni « X dominant » n'est
 * tiré : aucun arbre de cette taille ne les isole d'un autre mode, l'énumération le montre. Les formules de la
 * trisomie 21 ne sont jamais tirées (aucune source n'en donne l'écriture). Les barèmes sont « indicatifs ».
 */
import {
  arbreExo, svgArbre, genotypesCertains, compte, grilleX, fLab, lab, LETTRES, SYNDROMES, caryo, gametesNd, etiqN, etiqGamete, oeufX, oeuf21, sexeDe, diploide,
} from "../genetique-humaine-outils.js";

const CAP = (...ids) => ids.flatMap((id) => [`svt-svt ${id}`, `svt-sma ${id.replace(/^3\.3/, "1.3").replace(/^3\.1/, "1.1").replace(/^3\.2/, "1.2")}`]);
const opt = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
const L = lab;
const sup = (a) => `X<sup>${a}</sup>`;
const xx = (...a) => a.map((t) => (t === "Y" ? "Y" : sup(t))).join("");
const NB_AR = (n, m) => `<i>NB : utilisez les symboles ${n} et ${m} pour désigner les allèles du gène étudié.</i>`;
const pl = (n, mot) => `${n} ${mot}${n > 1 ? "s" : ""}`;

/* ---------- 1 : le mode de transmission d'un arbre ---------- */
function opts1(h, mode, A) {
  const { fam, ev } = A;
  const cm = compte(fam), nMal = cm.h + cm.f, tot = fam.pers.length, parents = ev.parents && ev.parents.map(L).join(" et ");
  if (mode === "AR" || mode === "XR") {
    const dom = [
      opt(`${parents}, sains, ont ${mode === "XR" ? "un fils" : "un enfant"} malade, ${L(ev.enfant)} : l’allèle est récessif`, true),
      opt(`${L(ev.enfant)} est malade alors que ses parents ${parents} sont sains : l’allèle est dominant`, false, "Tu as pris « il apparaît » pour « il domine ». Un allèle dominant s’exprime chez tout porteur : le parent qui l’a transmis serait malade.", "dominance mal déduite"),
      opt(`peu de personnes sont malades dans l’arbre (${nMal} sur ${tot}) : l’allèle est récessif`, false, "Tu as pris « récessif » pour « rare ». Le nombre de malades ne dit rien de la dominance : c’est un couple sain et son enfant malade qui la prouvent.", "récessif pris pour rare"),
    ];
    const chr = mode === "AR" ? [
      opt(`${L(ev.fille)} est une fille malade : pas Y ; son père ${L(ev.pere)}, sain : pas X ; donc autosome`, true),
      h.pick([
        opt(`${L(ev.fille)} est une fille malade : pas Y ; donc l’allèle est porté par un autosome`, false, "Tu as conclu « autosome » après un seul test. Écarter Y ne dit rien de X : il faut encore un père sain qui a une fille malade.", "un test pour deux axes"),
        opt(`${L(ev.fille)} est une fille malade : pas Y ; sa mère ${L(ev.mere)}, saine : pas X ; donc autosome`, false, "Tu as testé X avec la mère. Une mère saine peut porter l’allèle sur l’un de ses deux X : seul un père sain qui a une fille malade écarte X.", "mère saine prise pour tester X"),
      ]),
      opt(`${parents}, sains, ont un enfant malade, ${L(ev.enfant)} : l’allèle est porté par X`, false, "Tu as pris « récessif » pour « lié au sexe ». Des parents sains qui ont un enfant malade prouvent que l’allèle est récessif, pas sur quel chromosome il est.", "récessif pris pour lié au sexe"),
    ] : [
      opt(`${L(ev.pere)}, sans l’allèle, a un fils malade, ${L(ev.fils)}, qui le tient de sa mère : l’allèle est porté par X`, true),
      opt(`${L(ev.pere)}, sans l’allèle, a un fils malade, ${L(ev.fils)}, et seuls des hommes sont malades : l’allèle est porté par Y`, false, "Tu as pris « seuls des hommes sont malades » pour une preuve de Y. Un gène de Y passe du père à tous ses fils ; ici le père ne porte pas l’allèle.", "seuls des hommes malades : Y"),
      opt(`${L(ev.pere)}, sans l’allèle, et ${L(ev.mere)}, saine, ont un fils malade, ${L(ev.fils)} : l’allèle est porté par un autosome`, false, "Tu as confondu récessif et autosome. Un père qui ne porte pas l’allèle ne peut pas donner la maladie à son fils si le gène est sur un autosome.", "récessif pris pour autosome"),
    ];
    return { dom, chr };
  }
  // autosomique dominant
  const dom = [
    opt(`${L(ev.homo)}, saine et homozygote, a un enfant malade, ${L(ev.enfant)} : l’allèle est dominant`, true),
    opt(`${L(ev.homo)}, saine et homozygote, a un enfant malade, ${L(ev.enfant)} : l’allèle est récessif`, false, "Tu as conclu « récessif » à partir d’un seul parent sain. Une mère homozygote saine ne cache aucun allèle : l’allèle de son enfant vient de son père malade.", "un enfant malade d’un seul parent sain"),
    opt(`${L(ev.homo)} est homozygote et les malades sont nombreux (${nMal} sur ${tot}) : l’allèle est dominant`, false, "Tu as pris « dominant » pour « fréquent ». Le nombre de malades ne prouve pas la dominance.", "dominant pris pour fréquent"),
  ];
  const critere = h.pick(["pere", "fils"]);
  const effectif = opt(`${pl(cm.h, "homme")} et ${pl(cm.f, "femme")} sont malades : l’allèle est porté par X`, false, "Tu as conclu d’un effectif. Un nombre de malades ne localise aucun gène : ce sont les couples parent-enfant qui testent X.", "effectif pris pour preuve");
  let chr, couple;
  if (critere === "pere") {
    couple = `${L(ev.filleSaine)}, saine, est la fille du père ${L(ev.pere)}, malade`;
    chr = [
      opt(`des femmes sont malades : pas Y ; ${L(ev.filleSaine)} saine, fille du père ${L(ev.pere)} malade : pas X ; donc autosome`, true),
      opt(`des femmes sont malades : pas Y ; ${L(ev.filsMalade)} malade, fils du père ${L(ev.pere)} malade : pas X ; donc autosome`, false, "Tu as testé X avec un père et son fils. Un père donne son Y à son fils : son X vient de sa mère, ce couple ne teste pas X.", "père et fils pris pour tester X"),
      h.pick([effectif, opt(`${L(ev.filleSaine)} saine, fille du père ${L(ev.pere)} malade, est conductrice : l’allèle est porté par X`, false, "Tu as appelé conductrice une femme saine sous dominance. Sous X, elle aurait reçu de son père malade son X porteur de l’allèle dominant et serait malade : elle est saine, l’allèle n’est pas sur X.", "conductrice sous dominance")]),
    ];
  } else {
    couple = `${L(ev.filsMalade)}, malade, est le fils de la mère ${L(ev.mere)}, saine`;
    chr = [
      opt(`des femmes sont malades : pas Y ; ${L(ev.filsMalade)} malade, fils de la mère ${L(ev.mere)} saine : pas X ; donc autosome`, true),
      opt(`des femmes sont malades : pas Y ; ${L(ev.filleSaine)} saine, fille de la mère ${L(ev.mere)} saine : pas X ; donc autosome`, false, "Tu as testé X avec une mère saine et sa fille saine. Ce couple ne contredit aucun mode : il faut un père malade et sa fille saine, ou une mère saine et son fils malade.", "mère saine et fille saine prises pour tester X"),
      h.pick([effectif, opt(`${L(ev.filsMalade)} malade, fils de la mère ${L(ev.mere)} saine, a une mère conductrice : l’allèle est porté par X`, false, "Tu as appelé conductrice une femme saine sous dominance. Le seul X du fils vient de sa mère, saine, qui ne porte pas l’allèle dominant : sous X il serait sain.", "conductrice sous dominance")]),
    ];
  }
  return { dom, chr, couple };
}
const ex1 = {
  id: "mode-arbre", titre: "Le mode de transmission d’un arbre", niveau: 2,
  capacites: [...CAP("3.3.1", "3.2.1")],
  erreurs: ["dominance mal déduite", "récessif pris pour rare", "un enfant malade d’un seul parent sain", "dominant pris pour fréquent", "un test pour deux axes", "mère saine prise pour tester X", "récessif pris pour lié au sexe", "seuls des hommes malades : Y", "récessif pris pour autosome", "père et fils pris pour tester X", "mère saine et fille saine prises pour tester X", "effectif pris pour preuve", "conductrice sous dominance"],
  gen(h) {
    const mode = h.pick(["AR", "AR", "AR", "AD", "AD", "XR"]), l = h.pick(LETTRES), A = arbreExo(h, mode);
    const { fam, ev } = A;
    const don = mode === "AD" ? `Sachant que ${L(ev.homo)} est homozygote, ` : mode === "XR" ? `Sachant que ${L(ev.pere)} ne porte pas l’allèle responsable de la maladie, ` : "";
    const { dom, chr, couple } = opts1(h, mode, A);
    const parents = ev.parents && ev.parents.map(L).join(" et ");
    // la correction conclut : le couple qui a tranché la dominance, celui qui a testé le chromosome, le nom du mode
    const corr = mode === "AR" ? [
      { t: `Le premier geste est de repérer le couple décisif : ${parents}, sains, et leur enfant malade ${L(ev.enfant)}.` },
      { t: `Dominance : ${parents}, sains, ont un enfant malade : l’allèle est récessif.` },
      { t: `Chromosome : ${L(ev.fille)} est une fille malade, donc pas Y ; son père ${L(ev.pere)} est sain, donc pas X ; l’allèle est porté par un autosome. Mode de transmission : autosomique récessif.` },
    ] : mode === "XR" ? [
      { t: `Le premier geste est de repérer le couple décisif : ${parents}, sains, et leur fils malade ${L(ev.enfant)}.` },
      { t: `Dominance : ${parents}, sains, ont un fils malade : l’allèle est récessif.` },
      { t: `Chromosome : ${L(ev.pere)} ne porte pas l’allèle et donne son Y à son fils ${L(ev.fils)}, qui est pourtant malade : ni Y ni un autosome ne l’expliquent, l’allèle vient de la mère et il est porté par X. Mode de transmission : récessif lié au chromosome X.` },
    ] : [
      { t: `Le premier geste est de repérer le couple décisif : ${L(ev.homo)} (homozygote, saine) et son enfant malade ${L(ev.enfant)}.` },
      { t: `Dominance : ${L(ev.homo)}, homozygote saine, ne donne que l’allèle normal ; son enfant malade tient donc l’allèle de la maladie de son père : l’allèle est dominant.` },
      { t: `Chromosome : des femmes sont malades, donc pas Y ; ${couple}, donc pas X ; l’allèle est porté par un autosome. Mode de transmission : autosomique dominant.` },
    ];
    return {
      enonce: `<p>L’arbre ci-dessous est celui d’une famille dont certains membres sont atteints d’une maladie héréditaire (carré : homme, cercle : femme, symbole plein : malade). ${don}${don ? "d" : "D"}éterminez le mode de transmission de cette maladie. ${NB_AR(l[0], l[1])}</p>`,
      figure: svgArbre(fam),
      questions: [
        { type: "qcm", q: "Quelle ligne de la copie établit la dominance de l’allèle ?", options: h.melange(dom) },
        { type: "qcm", q: "Quelle ligne de la copie établit le chromosome qui porte l’allèle ?", options: h.melange(chr) },
      ],
      correction: corr,
    };
  },
};

/* ---------- 2 : les génotypes d'un arbre ---------- */
const GENO = {
  AR: (c, [a, b]) => (c === "00" ? `${a}//${a}` : c === "01" ? `${a}//${b}` : `${b}//${b}`),
  AD: (c, [a, b]) => (c === "00" ? `${b}//${b}` : c === "01" ? `${a}//${b}` : `${a}//${a}`),
};
const INCOMPAT = "génotype incompatible avec le phénotype";
const ex2 = {
  id: "genotypes-arbre", titre: "Les génotypes d’un arbre", niveau: 2,
  capacites: [...CAP("3.3.1", "3.2.1")],
  erreurs: ["parent sain qui ne transmet pas l’allèle", "même phénotype, même génotype", INCOMPAT, "homme à deux X (hémizygotie ignorée)"],
  gen(h) {
    const mode = h.pick(["AR", "AD", "XR"]), l = h.pick(LETTRES), A = arbreExo(h, mode), { fam, ev } = A, [a, b] = l;
    const certains = genotypesCertains(mode, fam);
    // le père dont l’énoncé dit « ne porte pas l’allèle » n’est pas demandé : son génotype y serait déjà
    const sels = h.melange(fam.pers.filter((p) => certains[p.id].length === 1 && p.g < 2 && !(mode === "XR" && p.id === ev.pere))).slice(0, 2);
    const nom = mode === "AR" ? "autosomique récessif" : mode === "AD" ? "autosomique dominant" : "récessif lié au chromosome X";
    const fmt = (p, code) => {
      if (mode !== "XR") return GENO[mode](code, l);
      if (p.sx === "M") return code === "0" ? `${xx(a)}Y` : code === "1" ? `${xx(b)}Y` : xx(a, b);
      return code === "00" ? xx(a, a) : code === "01" ? xx(a, b) : xx(b, b);
    };
    const sain = (p) => (p.sx === "M" ? "sain" : "saine");
    const etat = (p) => (p.ill ? "malade" : sain(p));
    const enfantMalade = (p) => fam.pers.find((q) => q.ill && q.par && q.par.includes(p.id));
    const parentDeMalade = (p) => !!enfantMalade(p);
    // le leurre c, pour la personne p dont le génotype est `vrai` : l'étiquette de l'erreur et son retour disent la même chose
    const leurre = (p, c, vrai) => {
      const g = fmt(p, c), dom = mode === "AD";
      if (mode === "XR" && p.sx === "M") {
        if (c === "01") return opt(g, false, "Tu as donné deux X à un homme. Un homme n’a qu’un X, qui vient de sa mère, et le Y de son père : il est hémizygote.", "homme à deux X (hémizygotie ignorée)");
        return opt(g, false, p.ill ? `Un homme n’a qu’un X : malade, il porte l’allèle de la maladie sur ce seul X. ${g} serait sain.` : `Un homme n’a qu’un X : s’il portait l’allèle de la maladie, il serait malade. ${g} serait malade.`, INCOMPAT);
      }
      if (mode === "AR" && p.ill) return opt(g, false, c === "00" ? `Un allèle récessif ne rend malade qu’en deux exemplaires : ${g} n’a aucun allèle de la maladie, la personne serait saine.` : `Un allèle récessif ne rend malade qu’en deux exemplaires : chez un hétérozygote, l’allèle normal masque celui de la maladie, la personne serait saine.`, INCOMPAT);
      if (mode === "AR" && c === "00" && vrai === "01") return opt(g, false, "Tu as cru qu’un parent sain ne transmet pas l’allèle. Leur enfant malade a reçu un allèle de la maladie de chacun de ses parents : ils sont hétérozygotes.", "parent sain qui ne transmet pas l’allèle");
      if (mode === "XR" && p.sx === "F" && c === "00" && vrai === "01") return opt(g, false, `Tu as cru qu’une mère saine ne transmet pas l’allèle. Son fils malade a reçu son seul X de sa mère (le père donne le Y) : la mère, saine, porte l’allèle sur l’un de ses deux X.`, "parent sain qui ne transmet pas l’allèle");
      if (dom && p.ill && c === "11") {
        const fb = !p.par ? `${L(p.id)} a un enfant sain avec ${L(ev.homo)}, homozygote saine : il lui a donné l’allèle normal, donc il n’est pas ${g}.` : `Sa mère ${L(ev.homo)}, homozygote saine, ne lui a donné que l’allèle normal : ${p.sx === "M" ? "il" : "elle"} n’est pas ${g}.`;
        return opt(g, false, fb, "même phénotype, même génotype");
      }
      if (dom) return opt(g, false, p.ill ? `Un seul allèle dominant suffit à rendre malade : ${g} n’en porte aucun, la personne serait saine.` : `Un allèle dominant s’exprime dès qu’il est présent : ${g} en porte au moins un, la personne serait malade.`, INCOMPAT);
      return opt(g, false, `Ce génotype ne correspond pas au phénotype de ${L(p.id)} (${etat(p)}) pour un allèle ${dom ? "dominant" : "récessif"} : ${p.ill ? "un malade a ses deux allèles de la maladie" : `${g} serait malade`}.`, INCOMPAT);
    };
    // la raison du génotype, une ligne de correction
    const raison = (p, vrai) => {
      if (mode === "XR" && p.sx === "M") return p.ill ? "un homme malade porte l’allèle de la maladie sur son seul X" : "un homme sain n’a pas l’allèle de la maladie sur son seul X";
      if (mode === "XR") return parentDeMalade(p) ? `saine, elle a un fils malade, ${L(enfantMalade(p).id)}, qui a reçu son seul X de sa mère : elle porte l’allèle sur l’un de ses X` : `${sain(p)}, elle a deux X`;
      if (mode === "AR") return p.ill ? `malade, ${p.sx === "M" ? "il" : "elle"} porte deux allèles de la maladie` : parentDeMalade(p) ? `${sain(p)}, mais son enfant malade ${L(enfantMalade(p).id)} a reçu un allèle de la maladie de chacun de ses parents` : `${sain(p)}`;
      if (p.ill) return !p.par ? `malade, avec un enfant sain : il lui a donné l’allèle normal` : `${etat(p)}, mais sa mère ${L(ev.homo)}, homozygote saine, ne lui a donné que l’allèle normal`;
      return p.id === ev.homo ? "saine et homozygote, comme l’énoncé le dit" : `${sain(p)} : un allèle dominant s’exprimerait, ${p.sx === "M" ? "il" : "elle"} n’en porte aucun`;
    };
    const questions = sels.map((p) => {
      const vrai = certains[p.id][0], formes = p.sx === "M" && mode === "XR" ? ["0", "1", "01"] : ["00", "01", "11"];
      return { type: "qcm", q: `Quel est le génotype de ${L(p.id)}, ${p.sx === "M" ? "un homme" : "une femme"} ${etat(p)} ?`, options: h.melange([opt(fmt(p, vrai), true), ...formes.filter((c) => c !== vrai).map((c) => leurre(p, c, vrai))]) };
    });
    return {
      enonce: `<p>Dans cette famille, l’allèle responsable de la maladie est ${nom}. ${mode === "AD" ? `${L(A.ev.homo)} est homozygote. ` : mode === "XR" ? `${L(A.ev.pere)} ne porte pas l’allèle de la maladie. ` : ""}${NB_AR(a, b)}</p>`,
      figure: svgArbre(fam, sels.map((p) => p.id)),
      questions,
      correction: sels.map((p) => ({ t: `${L(p.id)} : ${fmt(p, certains[p.id][0])}, car ${raison(p, certains[p.id][0])}.` })),
    };
  },
};

/* ---------- 3 : le risque pour un enfant ---------- */
const AUTO = (mp, pp, dom, rec, domMalade) => {
  const cells = [];
  pp.forEach((f, ci) => mp.forEach((m, ri) => {
    const geno = f === m ? `${f}//${f}` : `${dom}//${rec}`, ill = domMalade ? f === dom || m === dom : f === rec && m === rec;
    cells.push({ ri, ci, geno, ill, sx: null });
  }));
  return cells;
};
const E_DENOM = "dénominateur : un sexe ou tous les enfants";
const ex3 = {
  id: "risque-enfant", titre: "Le risque pour un enfant", niveau: 2,
  capacites: [...CAP("3.3.1", "3.2.1"), "svt-pc 2.4.1"],
  erreurs: ["½ par un seul parent", "proportions inversées", E_DENOM, "fraction sans lien avec l’échiquier", "dominance appliquée à la méiose", "deux allèles sur un même chromosome", "gamète à deux chromosomes de la paire", "père à deux X (hémizygotie ignorée)"],
  gen(h) {
    const type = h.pick(["AR", "AD", "XR1", "XR2"]);
    const l = h.pick(LETTRES), [a, b] = type.startsWith("X") ? ["H", "h"] : l, lieX = type.startsWith("X");
    let cells, parents, quest;
    if (type === "AR") { cells = AUTO([a, b], [a, b], a, b, false); parents = `${a}//${b} × ${a}//${b}`; quest = ["malade", "sain"]; }
    else if (type === "AD") { cells = AUTO([b], [a, b], a, b, true); parents = `${a}//${b} × ${b}//${b}`; quest = ["malade", "sain"]; }
    else if (type === "XR1") { cells = grilleX([a, b], [a, "Y"], a, b); parents = `${xx(a, b)} × ${xx(a)}Y`; quest = ["fils", "fille", "garcon"]; }
    else { cells = grilleX([a, b], [b, "Y"], a, b); parents = `${xx(a, b)} × ${xx(b)}Y`; quest = ["fils", "fille", "garcon"]; }
    const N = cells.length, ill = cells.filter((c) => c.ill).length;
    const fils = cells.filter((c) => c.sx === "M"), filles = cells.filter((c) => c.sx === "F");
    const q = h.pick(quest);
    let p, texte, autre = null, denom;
    if (q === "malade") { p = [ill, N]; texte = "un enfant malade"; denom = `On compte sur toutes les cases : ${ill} sur ${N}.`; }
    else if (q === "sain") { p = [N - ill, N]; texte = "un enfant sain"; denom = `On compte sur toutes les cases : ${N - ill} sur ${N}.`; }
    else if (q === "fils") { p = [fils.filter((c) => c.ill).length, fils.length]; texte = "un fils malade, sachant que l’enfant est un garçon"; autre = [fils.filter((c) => c.ill).length, N]; denom = `On compte sur les seules cases garçons : ${p[0]} fils malade${p[0] > 1 ? "s" : ""} sur ${fils.length} fils.`; }
    else if (q === "fille") { p = [filles.filter((c) => c.ill).length, N]; texte = "une fille malade (parmi tous les enfants du couple)"; autre = [filles.filter((c) => c.ill).length, filles.length]; denom = `On compte sur toutes les cases, filles et garçons : ${pl(p[0], "fille malade")} sur ${N} enfants.`; }
    else { p = [fils.filter((c) => c.ill).length, N]; texte = "un garçon malade (parmi tous les enfants du couple)"; autre = [fils.filter((c) => c.ill).length, fils.length]; denom = `On compte sur toutes les cases, filles et garçons : ${pl(p[0], "garçon malade")} sur ${N} enfants.`; }
    const v = (x) => x[0] / x[1], F = (x) => fLab(x[0], x[1]);
    // l'erreur de dénominateur d'abord quand elle existe (sur une question qui porte sur un sexe, un ½ vient du dénominateur), puis les autres erreurs nommées dans un ordre tiré au hasard, puis les fractions sans lien
    const baseNommees = [
      { f: [1, 2], e: "½ par un seul parent", fb: "Tu as raisonné sur un seul parent : « malade ou pas, une chance sur deux ». Le risque se lit sur l’échiquier des deux parents, case par case." },
    ];
    // des cases opposées qui valent 0 ou tout l'échiquier ne sont pas un calcul d'élève
    if (p[0] !== 0 && p[0] !== p[1]) baseNommees.push({ f: [p[1] - p[0], p[1]], e: "proportions inversées", fb: "Tu as inversé les proportions : tu as donné la part des cases opposées. Compte les cases qui répondent à la question." });
    const denomEntry = autre ? { f: autre, e: E_DENOM, fb: "Tu as confondu « parmi les enfants de ce sexe » et « parmi tous les enfants du couple ». Relis le dénominateur : sur quelles cases porte la question ?" } : null;
    const sansLien = [[1, 4], [3, 4]].map((f) => ({ f, e: "fraction sans lien avec l’échiquier", fb: "Cette fraction ne correspond pas aux cases de l’échiquier. Compte les cases qui répondent à la question, puis divise." }));
    const dist = []; const vus = [v(p)];
    [...(denomEntry ? [denomEntry] : []), ...h.melange(baseNommees), ...h.melange(sansLien)].forEach((x) => { if (!vus.some((y) => Math.abs(y - v(x.f)) < 1e-9) && dist.length < 2) { vus.push(v(x.f)); dist.push(x); } });
    if (dist.length < 2) throw new Error("risque-enfant : deux leurres distincts");
    const options = h.melange([opt(F(p), true), ...dist.map((x) => opt(F(x.f), false, x.fb, x.e))]);
    // les gamètes d'un parent (la ligne des gamètes du corrigé), puis, une fois sur deux, le schéma chromosomique
    const g1 = lieX ? [xx(a), xx(b)] : [`${a}`, `${b}`];
    const bar = lieX ? "" : "/";
    const parent1 = lieX ? `de la mère ${xx(a, b)}` : `du parent ${a}//${b}`;
    const lignesG = `½ ${g1[0]}${bar} et ½ ${g1[1]}${bar}`;
    const questions = [
      { type: "qcm", q: `Quelle ligne de la copie donne les gamètes ${parent1} ?`, options: h.melange([
        opt(lignesG, true),
        opt(`¼ ${g1[0]}${bar}, ¼ ${g1[1]}${bar} et ½ ${g1[0]}${g1[1]}${bar}`, false, "Tu as cru qu’un gamète peut porter les deux allèles. Un gamète reçoit un seul chromosome de la paire : un seul allèle.", "gamète à deux chromosomes de la paire"),
        opt(`tous ${g1[0]}${bar}`, false, "Tu as appliqué la dominance à la méiose. La méiose sépare les deux allèles à égalité : ½ et ½.", "dominance appliquée à la méiose"),
      ]) },
      { type: "qcm", q: `Quelle est la probabilité d’avoir ${texte} ?`, options },
    ];
    const schema = h.r() < 0.5, allPere = type === "XR1" ? a : b;
    if (schema && !lieX) questions.push({ type: "qcm", q: "Quel schéma chromosomique représente ce croisement ?", options: h.melange([
      opt("chaque parent : deux chromosomes de la paire, un allèle sur chacun ; chaque gamète : un seul chromosome de la paire", true),
      opt("chaque parent : les deux allèles sur un même chromosome de la paire ; chaque gamète : ce chromosome, avec ses deux allèles", false, "Tu as mis deux allèles d’un gène sur un même chromosome. Un chromosome porte un seul allèle de chaque gène : les deux allèles sont sur les deux chromosomes de la paire.", "deux allèles sur un même chromosome"),
      opt("chaque parent : deux chromosomes de la paire, un allèle sur chacun ; chaque gamète : les deux chromosomes de la paire", false, "Tu as donné deux chromosomes de la paire à un gamète. La méiose sépare les homologues : un gamète n’en reçoit qu’un.", "gamète à deux chromosomes de la paire"),
    ]) });
    if (schema && lieX) questions.push({ type: "qcm", q: "Quel schéma chromosomique représente ce croisement ?", options: h.melange([
      opt(`la mère : deux X, un allèle sur chacun ; le père : un X qui porte ${allPere} et un Y qui ne porte aucun allèle ; chaque gamète : un seul gonosome`, true),
      opt("la mère : deux X, un allèle sur chacun ; le père : deux X, un allèle sur chacun ; chaque gamète : un seul gonosome", false, "Tu as donné deux X au père. Un homme a un X et un Y, et le Y ne porte pas le gène : il n’a qu’un allèle.", "père à deux X (hémizygotie ignorée)"),
      opt(`la mère : deux X, un allèle sur chacun ; le père : un X qui porte ${allPere} et un Y qui ne porte aucun allèle ; chaque gamète : les deux gonosomes du parent`, false, "Tu as donné deux chromosomes de la paire à un gamète. La méiose sépare les gonosomes : un gamète n’en reçoit qu’un.", "gamète à deux chromosomes de la paire"),
    ]) });
    return {
      enonce: `<p>Un couple veut connaître le risque de maladie pour son enfant. La maladie est ${type === "AR" ? "autosomique récessive" : type === "AD" ? "autosomique dominante" : "récessive et liée au chromosome X"}. Les génotypes des parents sont : ${parents}. ${lieX ? "" : NB_AR(a, b)}</p>`,
      questions,
      correction: [
        { t: `Gamètes ${parent1} : ${lignesG}.` },
        { t: `Échiquier : ${N} cases${lieX ? ` (${fils.length} garçons, ${filles.length} filles)` : ""}, dont ${ill} ${ill > 1 ? "correspondent" : "correspond"} à un enfant malade.` },
        { t: denom },
        { t: `La probabilité d’avoir ${texte} est ${F(p)}.` },
        ...(schema ? [{ t: lieX ? "Schéma : la mère a deux X, un allèle sur chacun ; le père a un X qui porte un allèle et un Y qui n’en porte pas ; chaque gamète reçoit un seul gonosome." : "Schéma : chaque parent a deux chromosomes de la paire, un allèle sur chacun ; chaque gamète reçoit un seul chromosome de la paire." }] : []),
      ],
    };
  },
};

/* ---------- 4 : le porteur conditionnel ---------- */
const ex4 = {
  id: "porteur-conditionnel", titre: "Le frère ou la sœur d’un malade, porteur ou non", niveau: 3,
  capacites: [...CAP("3.3.1")],
  erreurs: ["échiquier entier lu pour un sain (½)", "« sain » pris pour « porteur » (¾)", "oubli de la pondération (¼)", "premier terme seul (⅔)", "conjoint homozygote pris pour porteur"],
  gen(h) {
    const [a, b] = h.pick(LETTRES);
    const cells = AUTO([a, b], [a, b], a, b, false), sains = cells.filter((c) => !c.ill), port = sains.filter((c) => c.geno === `${a}//${b}`).length;
    const deux = h.r() < 0.5, conj = h.pick([`${a}//${b}`, `${a}//${a}`]);
    const p1 = [port, sains.length];                           // ⅔ : sachant que III₂ est saine
    const questions = [{ type: "qcm", q: `Quelle est la probabilité que ${L("III2")}, saine, soit ${a}//${b} ?`, options: h.melange([
      opt(fLab(p1[0], p1[1]), true),
      opt(fLab(port, cells.length), false, "Tu as lu la probabilité dans l’échiquier entier. III₂ est saine : la case malade est exclue, on compte sur les cases qui restent.", "échiquier entier lu pour un sain (½)"),
      opt(fLab(sains.length, cells.length), false, "Tu as pris « sain » pour « porteur ». Parmi les cases saines, une seule est homozygote normale : les autres portent l’allèle de la maladie.", "« sain » pris pour « porteur » (¾)"),
    ]) }];
    let corr = [{ t: `L’échiquier compte ${cells.length} cases ; ${L("III2")} est saine : la case ${b}//${b} est exclue. Il reste ${sains.length} cases, dont ${port} sont ${a}//${b} : ${fLab(p1[0], p1[1])}.` }];
    if (deux) {
      const risque = conj === `${a}//${b}` ? [p1[0], p1[1] * 4] : [0, 1];
      const lib = conj === `${a}//${b}` ? [
        opt(fLab(risque[0], risque[1]), true),
        opt(fLab(1, 4), false, "Tu as oublié la probabilité que III₂ soit porteuse. Le risque est le produit : ⅔ pour que III₂ porte l’allèle, puis ¼ pour que l’enfant soit malade.", "oubli de la pondération (¼)"),
        opt(fLab(p1[0], p1[1]), false, "Tu as pris la probabilité d’être porteuse pour le risque de l’enfant. Il reste à multiplier par ¼, le risque d’un couple de porteurs.", "premier terme seul (⅔)"),
      ] : [
        opt("0", true),
        opt(fLab(1, 4), false, "Tu as appliqué le risque d’un couple de porteurs. Son conjoint est homozygote normal : il ne donne que l’allèle normal, aucun enfant ne peut être malade.", "conjoint homozygote pris pour porteur"),
        opt(fLab(p1[0], p1[1]), false, "Tu as pris la probabilité d’être porteuse pour le risque de l’enfant. Avec un conjoint homozygote normal, aucun enfant n’est malade.", "premier terme seul (⅔)"),
      ];
      questions.push({ type: "qcm", q: `${L("III2")} a un enfant avec un conjoint de génotype ${conj}. Quelle est la probabilité que cet enfant soit malade ?`, options: h.melange(lib) });
      corr.push({ t: conj === `${a}//${b}` ? `Le risque est le produit : ${fLab(p1[0], p1[1])} × ${fLab(1, 4)} = ${fLab(risque[0], risque[1])}.` : "Le conjoint est homozygote normal : le risque est nul." });
    }
    return {
      enonce: `<p>Une maladie est autosomique récessive. Deux parents sains, ${L("II1")} et ${L("II2")}, ont un enfant malade, ${L("III1")}, puis une fille saine, ${L("III2")}. ${NB_AR(a, b)}</p>`,
      questions, correction: corr,
    };
  },
};

/* ---------- 5 : la formule d'un caryotype ---------- */
const ex5 = {
  id: "formule-caryotype", titre: "La formule d’un caryotype", niveau: 1,
  capacites: [...CAP("3.1.2", "3.3.2")],
  erreurs: ["paires comptées pour des chromosomes", "caryotype normal supposé", "deux X donc une femme", "Turner chez un garçon", "gonosome mal lu", "sexe illisible au caryotype", "gonosome compté en autosome", "formule d’un gamète pour celle de la cellule", "mutation visible au caryotype"],
  gen(h) {
    const NORMAL = caryo("XX").total;
    if (h.r() < 0.2) {
      return {
        enonce: "<p>Une personne est atteinte de drépanocytose, une maladie due à la substitution d’un seul nucléotide dans un gène. On réalise son caryotype.</p>",
        questions: [{ type: "qcm", q: "Que montre son caryotype ?", options: h.melange([
          opt(`${NORMAL} chromosomes d’aspect normal`, true),
          opt("un chromosome raccourci, à l’endroit du gène", false, "Tu as cru qu’une mutation se voit au caryotype. Une substitution d’un seul nucléotide ne change ni le nombre ni l’aspect des chromosomes.", "mutation visible au caryotype"),
          opt(`${NORMAL + 1} chromosomes, dont un en trop`, false, "Tu as cru que toute maladie héréditaire est une anomalie du nombre. Une maladie génique laisse un caryotype normal.", "mutation visible au caryotype"),
        ]) }],
        correction: [{ t: "Le caryotype compte et range les chromosomes ; il ne montre pas les allèles." }],
      };
    }
    const S = h.pick(SYNDROMES), K = caryo(S.sx, S.t21), homme = sexeDe(S.sx) === "homme";
    const questions = [{ type: "nombre", q: "Combien de chromosomes compte cette cellule ?", reponse: K.total, tol: { abs: 0.5 }, indice: "Additionne les autosomes et les gonosomes que donne l’énoncé.",
      pieges: [{ v: Math.round(K.total / 2), fb: "Tu as compté les paires. Un caryotype se compte chromosome par chromosome : une paire en compte deux.", erreur: "paires comptées pour des chromosomes" }, ...(K.total !== NORMAL ? [{ v: NORMAL, fb: "Tu as supposé un caryotype normal. Additionne les autosomes et les gonosomes de l’énoncé : le total n’est pas celui d’une cellule normale.", erreur: "caryotype normal supposé" }] : [])] }];
    const fbSexe = S.sx === "XXY" ? `Tu as lu le sexe sur le nombre de X. Une personne ${K.auto}A + XXY a un Y : c’est un homme, atteint du syndrome de Klinefelter.`
      : S.sx === "X" ? "Tu as cru que le syndrome de Turner touche les garçons. Il ne touche que des filles, à un seul X."
        : homme ? "Tu as lu le sexe sur le mauvais gonosome. Une personne qui a un Y est un homme." : "Tu as lu le sexe sur le mauvais gonosome. Une personne sans Y est une femme.";
    const erSexe = S.sx === "XXY" ? "deux X donc une femme" : S.sx === "X" ? "Turner chez un garçon" : "gonosome mal lu";
    questions.push({ type: "qcm", q: "S’agit-il d’un homme ou d’une femme ?", options: h.melange([
      opt(homme ? "un homme" : "une femme", true),
      opt(homme ? "une femme" : "un homme", false, fbSexe, erSexe),
      opt("on ne peut pas le savoir", false, "Les gonosomes sont donnés dans l’énoncé : avec un Y, c’est un homme ; sans Y, une femme.", "sexe illisible au caryotype"),
    ]) });
    if (!S.t21) {
      const bonne = K.formule, auto1 = K.sx.length > 1 ? `${diploide(K.total)} = ${K.auto + 1}A + ${K.sx.slice(1)}` : `${diploide(K.total)} = ${K.auto + 1}A`, gam = K.auto / 2;
      questions.push({ type: "qcm", q: "Quelle est sa formule chromosomique ?", options: h.melange([
        opt(bonne, true),
        opt(auto1, false, `Tu as compté un gonosome parmi les autosomes. Il y a ${K.auto} autosomes ; les gonosomes s’écrivent à part.`, "gonosome compté en autosome"),
        opt(`n = ${gam + 1} = ${gam}A + ${K.sx[0]}`, false, "Tu as écrit la formule d’un gamète. Une cellule du corps a deux jeux de chromosomes : sa formule part de 2n, avec le total compté.", "formule d’un gamète pour celle de la cellule"),
      ]) });
    }
    return {
      enonce: `<p>Le caryotype d’une cellule d’une personne montre ${K.auto} autosomes${S.t21 ? ", dont trois chromosomes 21," : ""} et ${S.sx.length > 1 ? "les gonosomes" : "le gonosome"} ${S.sx.split("").join(" ")}.</p>`,
      questions,
      correction: [{ t: `${K.auto} autosomes et ${S.sx.length} gonosome${S.sx.length > 1 ? "s" : ""} : ${K.total} chromosomes${S.nom ? `, ${S.nom}` : ""}.` }, ...(S.t21 ? [] : [{ t: `Une écriture possible (forme indicative) : ${K.formule}.` }])],
    };
  },
};

/* ---------- 6 : la non-disjonction ---------- */
const ex6 = {
  id: "non-disjonction", titre: "Une erreur de méiose", niveau: 2,
  capacites: [...CAP("3.3.2")],
  erreurs: ["un seul gamète anormal", "division I recopiée en division II", "division II appliquée à la division I", "œuf supposé normal", "l’autre gamète pris pour celui qui féconde"],
  gen(h) {
    const division = h.pick([1, 2]), paire = h.pick(["21", "gonosomes"]), nd = division === 1 ? 1 : 2;
    const G = gametesNd(nd), anormaux = G.filter((c) => c !== 1).length;
    const lib = paire === "21" ? "paire de chromosomes 21" : "paire de gonosomes XX";
    const questions = [{ type: "nombre", q: "Sur les quatre cellules issues de cette méiose, combien ont un nombre anormal de chromosomes dans cette paire ?", reponse: anormaux, tol: { abs: 0.5 }, indice: "Compte les cellules qui n’ont pas exactement un exemplaire de la paire.",
      pieges: [{ v: 1, fb: "Tu as cru qu’une erreur ne touche qu’une cellule. Les deux cellules issues d’une cellule qui se divise mal sont anormales : l’une a un exemplaire de trop, l’autre en manque.", erreur: "un seul gamète anormal" }, ...(division === 2 ? [{ v: 4, fb: "Tu as recopié la division I sur la division II. En division II l’erreur n’a lieu que dans une cellule : l’autre donne deux cellules normales.", erreur: "division I recopiée en division II" }] : [{ v: 2, fb: "Tu as compté une seule cellule. En division I, les deux cellules sont anormales : les quatre cellules le sont.", erreur: "division II appliquée à la division I" }])] }];
    // la formule de l'œuf quand un gamète anormal féconde (gonosomes de la mère)
    let ligne2;
    if (paire === "gonosomes") {
      const c = h.pick(G.filter((x) => x !== 1)), oeuf = oeufX(c, "X"), autre = oeufX(2 - c, "X"), normal = oeufX(1, "X");
      questions.push({ type: "qcm", q: `Un ovule « ${etiqGamete(c)} » est fécondé par un spermatozoïde « ${etiqGamete(1)} ». Quelle est la formule de l’œuf ?`, options: h.melange([
        opt(oeuf.formule, true),
        opt(autre.formule, false, `Tu as pris l’autre gamète de la non-disjonction pour celui qui féconde. C’est l’ovule « ${etiqGamete(c)} » qui féconde.`, "l’autre gamète pris pour celui qui féconde"),
        opt(normal.formule, false, "Tu as supposé un œuf normal. Le gamète anormal de la mère change le nombre de gonosomes de l’œuf.", "œuf supposé normal"),
      ]) });
      ligne2 = `Un ovule « ${etiqGamete(c)} » et un spermatozoïde « ${etiqGamete(1)} » donnent l’œuf ${oeuf.formule}.`;
    } else {
      const c = h.pick(G.filter((x) => x !== 1)), o = oeuf21(c);
      questions.push({ type: "nombre", q: `Un gamète ${c === 0 ? "sans chromosome 21" : `à ${c} exemplaires du chromosome 21`} féconde un gamète normal. Combien de chromosomes l’œuf compte-t-il ?`, reponse: o.total, tol: { abs: 0.5 }, indice: "Un gamète normal apporte un exemplaire du 21.",
        pieges: [{ v: caryo("XY").total, fb: "Tu as supposé un œuf normal. Un gamète à deux exemplaires du 21 donne un œuf à trois exemplaires, et un gamète sans 21 un œuf à un seul.", erreur: "œuf supposé normal" }] });
      ligne2 = `Le gamète apporte ${c} exemplaire${c > 1 ? "s" : ""} du 21, le gamète normal un : ${c} + 1 = ${o.n21} chromosome${o.n21 > 1 ? "s" : ""} 21 dans l’œuf, soit ${o.total} chromosomes.`;
    }
    return {
      enonce: `<p>On étudie la méiose d’${paire === "21" ? "un parent" : "une mère"}, en suivant une seule paire : la ${lib}. À l’${division === 1 ? "anaphase I, les deux chromosomes homologues partent au même pôle" : "anaphase II, dans une seule des deux cellules, les deux chromatides sœurs partent au même pôle"}.</p>`,
      questions,
      correction: [{ t: `${anormaux} cellules sur quatre sont anormales : ${G.map(etiqN).join(", ")}.` }, { t: ligne2 }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6];
