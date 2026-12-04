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
  arbreExo, svgArbre, genotypesCertains, compte, grilleX, fLab, lab, LETTRES, SYNDROMES, caryo, gametesNd, etiqN, etiqGamete, oeufX, oeuf21, sexeDe,
} from "../genetique-humaine-outils.js";

const CAP = (...ids) => ids.flatMap((id) => [`svt-svt ${id}`, `svt-sma ${id.replace(/^3\.3/, "1.3").replace(/^3\.1/, "1.1").replace(/^3\.2/, "1.2")}`]);
const opt = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
const L = lab;
const sup = (a) => `X<sup>${a}</sup>`;
const xx = (...a) => a.map((t) => (t === "Y" ? "Y" : sup(t))).join("");
const NB_AR = (n, m) => `<i>NB : utilisez les symboles ${n} et ${m} pour désigner les allèles du gène étudié.</i>`;

/* ---------- 1 : le mode de transmission d'un arbre ---------- */
function opts1(h, mode, A, l) {
  const { fam, ev } = A, [a, b] = l;                 // a : lettre de l'allèle dominant, b : celle du récessif
  const cm = compte(fam), parents = ev.parents && ev.parents.map(L).join(" et ");
  if (mode === "AR" || mode === "XR") {
    const dom = [
      opt(`${parents}, sains, ont ${mode === "XR" ? "un fils" : "un enfant"} malade, ${L(ev.enfant)} : l’allèle est récessif`, true),
      opt(`${L(ev.enfant)} est malade alors que ses parents sont sains : l’allèle est dominant`, false, "Tu as pris « il apparaît » pour « il domine ». Un allèle dominant s’exprime chez tout porteur : le parent qui l’a transmis serait malade.", "dominance mal déduite"),
      opt("peu de personnes sont malades dans l’arbre : l’allèle est récessif", false, "Tu as pris « récessif » pour « rare ». Le nombre de malades ne dit rien de la dominance : c’est un couple sain et son enfant malade qui la prouvent.", "récessif pris pour rare"),
    ];
    const chr = mode === "AR" ? [
      opt(`${L(ev.fille)} est une fille malade : pas Y ; son père ${L(ev.pere)}, sain : pas X ; donc autosome`, true),
      opt(`${L(ev.fille)} est une fille malade : pas Y ; donc l’allèle est porté par un autosome`, false, "Tu as conclu « autosome » après un seul test. Écarter Y ne dit rien de X : il faut encore un père sain qui a une fille malade.", "un test pour deux axes"),
      opt("des parents sains ont un enfant malade : l’allèle est porté par X", false, "Tu as pris « récessif » pour « lié au sexe ». Des parents sains qui ont un enfant malade prouvent la dominance, pas le chromosome.", "récessif pris pour lié au sexe"),
    ] : [
      opt(`${L(ev.pere)} ne porte pas l’allèle et son fils ${L(ev.fils)} est malade : l’allèle vient de la mère, il est porté par X`, true),
      opt("tous les malades sont des hommes : l’allèle est porté par Y", false, "Tu as pris « seuls des hommes sont malades » pour une preuve de Y. Un gène de Y passe du père à tous ses fils ; ici le père ne porte pas l’allèle.", "seuls des hommes malades : Y"),
      opt("des parents sains ont un fils malade : l’allèle est porté par un autosome", false, "Tu as confondu récessif et autosome. Un père qui ne porte pas l’allèle ne peut pas donner la maladie à son fils si le gène est sur un autosome.", "récessif pris pour autosome"),
    ];
    return [dom, chr];
  }
  // autosomique dominant
  const dom = [
    opt(`${L(ev.homo)}, saine et homozygote, a un enfant malade, ${L(ev.enfant)} : l’allèle est dominant`, true),
    opt(`${L(ev.homo)}, saine, a un enfant malade, ${L(ev.enfant)} : l’allèle est récessif`, false, "Tu as conclu « récessif » à partir d’un seul parent sain. Une mère homozygote saine ne cache aucun allèle : l’allèle de son enfant vient de son père malade.", "un enfant malade d’un seul parent sain"),
    opt("les malades sont nombreux dans l’arbre : l’allèle est dominant", false, "Tu as pris « dominant » pour « fréquent ». Le nombre de malades ne prouve pas la dominance.", "dominant pris pour fréquent"),
  ];
  const critere = h.pick(["pere", "fils"]);
  const effectif = opt(`${cm.h} hommes et ${cm.f} femmes sont malades : l’allèle est porté par X`, false, "Tu as conclu d’un effectif. Un nombre de malades ne localise aucun gène : ce sont les couples parent-enfant qui testent X.", "effectif pris pour preuve");
  const chr = critere === "pere" ? [
    opt(`des femmes sont malades : pas Y ; ${L(ev.filleSaine)} saine, fille du père ${L(ev.pere)} malade : pas X ; donc autosome`, true),
    effectif,
    opt(`${L(ev.filleSaine)} saine, fille du père ${L(ev.pere)} malade, est conductrice : l’allèle est porté par X`, false, "Tu as appelé conductrice une femme saine sous dominance. Une femme qui porte l’allèle dominant est malade : elle n’a pas reçu le X de son père.", "conductrice sous dominance"),
  ] : [
    opt(`des femmes sont malades : pas Y ; ${L(ev.filsMalade)} malade, fils de la mère ${L(ev.mere)} saine : pas X ; donc autosome`, true),
    effectif,
    opt(`${L(ev.filsMalade)} malade, fils de la mère ${L(ev.mere)} saine, a une mère conductrice : l’allèle est porté par X`, false, "Tu as appelé conductrice une femme saine sous dominance. Une mère qui porte l’allèle dominant est malade : sa mère n’a que des allèles normaux.", "conductrice sous dominance"),
  ];
  return [dom, chr];
}
const ex1 = {
  id: "mode-arbre", titre: "Le mode de transmission d’un arbre", niveau: 2,
  capacites: [...CAP("3.3.1", "3.2.1")],
  erreurs: ["un test pour deux axes", "récessif pris pour rare", "dominant pris pour fréquent", "effectif pris pour preuve", "conductrice sous dominance", "récessif pris pour lié au sexe"],
  gen(h) {
    const mode = h.pick(["AR", "AR", "AR", "AD", "AD", "XR"]), l = h.pick(LETTRES), A = arbreExo(h, mode);
    const { fam, ev } = A, [a, b] = l;
    const sym = mode === "AD" ? `${a} (l’allèle de la maladie) et ${b}` : `${a} et ${b}`;
    const don = mode === "AD" ? `Sachant que ${L(ev.homo)} est homozygote, ` : mode === "XR" ? `Sachant que ${L(ev.pere)} ne porte pas l’allèle responsable de la maladie, ` : "";
    const [dom, chr] = opts1(h, mode, A, l);
    const ligne = mode === "AD" ? "dominance" : "dominance";
    return {
      enonce: `<p>L’arbre ci-dessous est celui d’une famille dont certains membres sont atteints d’une maladie héréditaire (carré : homme, cercle : femme, symbole plein : malade). ${don}${don ? "d" : "D"}éterminez le mode de transmission de cette maladie. ${NB_AR(l[0], l[1])}</p>`,
      figure: svgArbre(fam),
      questions: [
        { type: "qcm", q: "Quelle ligne de la copie établit la dominance de l’allèle ?", options: h.melange(dom) },
        { type: "qcm", q: "Quelle ligne de la copie établit le chromosome qui porte l’allèle ?", options: h.melange(chr) },
      ],
      correction: [
        { t: `Le premier geste est de repérer l’individu ou le couple décisif : ${mode === "AD" ? `${L(ev.homo)} (homozygote, saine) et son enfant malade ${L(ev.enfant)}` : `${ev.parents.map(L).join(" et ")}, sains, et leur enfant malade ${L(ev.enfant)}`}.` },
        { t: "La dominance se démontre d’abord ; le chromosome ensuite, par un autre couple : Y avant X, puis l’autosome (barème indicatif)." },
      ],
    };
  },
};

/* ---------- 2 : les génotypes d'un arbre ---------- */
const GENO = {
  AR: (c, [a, b]) => (c === "00" ? `${a}//${a}` : c === "01" ? `${a}//${b}` : `${b}//${b}`),
  AD: (c, [a, b]) => (c === "00" ? `${b}//${b}` : c === "01" ? `${a}//${b}` : `${a}//${a}`),
};
const ex2 = {
  id: "genotypes-arbre", titre: "Les génotypes d’un arbre", niveau: 2,
  capacites: [...CAP("3.3.1", "3.2.1")],
  erreurs: ["parent sain qui ne transmet pas l’allèle", "même phénotype, même génotype", "génotype incompatible avec le phénotype", "homme à deux X (hémizygotie ignorée)"],
  gen(h) {
    const mode = h.pick(["AR", "AD", "XR"]), l = h.pick(LETTRES), A = arbreExo(h, mode), { fam } = A, [a, b] = l;
    const certains = genotypesCertains(mode, fam), sains = (id) => !fam.par[id].ill;
    const sels = h.melange(fam.pers.filter((p) => certains[p.id].length === 1 && p.g < 2)).slice(0, 2);
    const nom = mode === "AR" ? "autosomique récessif" : mode === "AD" ? "autosomique dominant" : "récessif lié au chromosome X";
    const fmt = (p, code) => {
      if (mode !== "XR") return GENO[mode](code, l);
      if (p.sx === "M") return code === "0" ? `${xx(a)}Y` : code === "1" ? `${xx(b)}Y` : xx(a, b);
      return code === "00" ? xx(a, a) : code === "01" ? xx(a, b) : xx(b, b);
    };
    const questions = sels.map((p) => {
      const vrai = certains[p.id][0], formes = p.sx === "M" && mode === "XR" ? ["0", "1", "01"] : ["00", "01", "11"];
      const bonne = fmt(p, vrai);
      const leurres = formes.filter((c) => c !== vrai).map((c) => {
        let erreur, fb;
        if (p.sx === "M" && mode === "XR" && c === "01") { erreur = "homme à deux X (hémizygotie ignorée)"; fb = "Tu as donné deux X à un homme. Un homme n’a qu’un X, qui vient de sa mère, et le Y de son père : il est hémizygote."; }
        else if (mode === "AD" ? (c === "11" && vrai === "01") : false) { erreur = "même phénotype, même génotype"; fb = "Tu as pris le phénotype pour le génotype. Un malade dominant n’est pas forcément homozygote : sa mère homozygote saine ne lui a donné que l’allèle normal."; }
        else if (c === "00" && mode !== "AD" && !p.ill) { erreur = "parent sain qui ne transmet pas l’allèle"; fb = "Tu as cru qu’un parent sain ne transmet pas l’allèle. Son enfant malade a reçu un allèle de la maladie de chacun de ses parents : il est hétérozygote."; }
        else if (p.ill && mode !== "AD" && c !== vrai) { erreur = "même phénotype, même génotype"; fb = "Tu as écrit un génotype qui ne correspond pas au phénotype malade d’un allèle récessif : il faut deux allèles de la maladie."; }
        else { erreur = "génotype incompatible avec le phénotype"; fb = `Ce génotype ne correspond pas au phénotype de ${L(p.id)} (${p.ill ? "malade" : "sain"}) pour un allèle ${mode === "AD" ? "dominant" : "récessif"}.`; }
        return opt(fmt(p, c), false, fb, erreur);
      });
      return { type: "qcm", q: `Quel est le génotype de ${L(p.id)}, ${p.sx === "M" ? "un homme" : "une femme"} ${p.ill ? "malade" : "saine"} ?`, options: h.melange([opt(bonne, true), ...leurres]) };
    });
    return {
      enonce: `<p>Dans cette famille, l’allèle responsable de la maladie est ${nom}. ${mode === "AD" ? `${L(A.ev.homo)} est homozygote. ` : mode === "XR" ? `${L(A.ev.pere)} ne porte pas l’allèle de la maladie. ` : ""}${NB_AR(a, b)}</p>`,
      figure: svgArbre(fam, sels.map((p) => p.id)),
      questions,
      correction: sels.map((p) => ({ t: `${L(p.id)} : ${fmt(p, certains[p.id][0])} (barème indicatif).` })),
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
const ex3 = {
  id: "risque-enfant", titre: "Le risque pour un enfant", niveau: 2,
  capacites: [...CAP("3.3.1", "3.2.1"), "svt-pc 2.4.1"],
  erreurs: ["½ par un seul parent", "proportions inversées", "fils malade parmi les fils et parmi tous confondus", "fraction sans lien avec l’échiquier", "deux allèles sur un même chromosome", "gamète à deux chromosomes de la paire"],
  gen(h) {
    const type = h.pick(["AR", "AD", "XR1", "XR2"]);
    const l = h.pick(LETTRES), [a, b] = type.startsWith("X") ? ["H", "h"] : l;
    let cells, parents, mere, pere, quest;
    if (type === "AR") { cells = AUTO([a, b], [a, b], a, b, false); parents = `${a}//${b} × ${a}//${b}`; quest = ["malade", "sain"]; }
    else if (type === "AD") { cells = AUTO([b], [a, b], a, b, true); parents = `${a}//${b} × ${b}//${b}`; quest = ["malade", "sain"]; }
    else if (type === "XR1") { cells = grilleX([a, b], [a, "Y"], a, b); parents = `${xx(a, b)} × ${xx(a)}Y`; quest = ["fils", "fille", "garcon"]; }
    else { cells = grilleX([a, b], [b, "Y"], a, b); parents = `${xx(a, b)} × ${xx(b)}Y`; quest = ["fils", "fille", "garcon"]; }
    const N = cells.length, ill = cells.filter((c) => c.ill).length;
    const fils = cells.filter((c) => c.sx === "M"), filles = cells.filter((c) => c.sx === "F");
    const q = h.pick(quest);
    let p, texte, autre = null;
    if (q === "malade") { p = [ill, N]; texte = "un enfant malade"; }
    else if (q === "sain") { p = [N - ill, N]; texte = "un enfant sain"; }
    else if (q === "fils") { p = [fils.filter((c) => c.ill).length, fils.length]; texte = "un fils malade, sachant que l’enfant est un garçon"; autre = [fils.filter((c) => c.ill).length, N]; }
    else if (q === "fille") { p = [filles.filter((c) => c.ill).length, N]; texte = "une fille malade (parmi tous les enfants du couple)"; autre = [filles.filter((c) => c.ill).length, filles.length]; }
    else { p = [fils.filter((c) => c.ill).length, N]; texte = "un garçon malade (parmi tous les enfants du couple)"; autre = [fils.filter((c) => c.ill).length, fils.length]; }
    const v = (x) => x[0] / x[1], F = (x) => fLab(x[0], x[1]);
    const pool = [
      { f: [1, 2], e: "½ par un seul parent", fb: "Tu as raisonné sur un seul parent : « malade ou pas, une chance sur deux ». Le risque se lit sur l’échiquier des deux parents, case par case." },
      { f: [p[1] - p[0], p[1]], e: "proportions inversées", fb: "Tu as inversé les proportions : tu as donné la part des cases opposées. Compte les cases qui répondent à la question." },
    ];
    if (autre) pool.push({ f: autre, e: "fils malade parmi les fils et parmi tous confondus", fb: "Tu as confondu « parmi les fils » et « parmi tous les enfants ». Relis le dénominateur : sur quelles cases porte la question ?" });
    pool.push({ f: [1, 4], e: "fraction sans lien avec l’échiquier", fb: "Cette fraction ne correspond pas aux cases de l’échiquier. Compte les cases qui répondent à la question, puis divise." }, { f: [3, 4], e: "fraction sans lien avec l’échiquier", fb: "Cette fraction ne correspond pas aux cases de l’échiquier. Compte les cases qui répondent à la question, puis divise." });
    const dist = []; const vus = [v(p)];
    h.melange(pool).forEach((x) => { if (!vus.some((y) => Math.abs(y - v(x.f)) < 1e-9) && dist.length < 2) { vus.push(v(x.f)); dist.push(x); } });
    if (dist.length < 2) throw new Error("risque-enfant : deux leurres distincts");
    const options = h.melange([opt(F(p), true), ...dist.map((x) => opt(F(x.f), false, x.fb, x.e))]);
    // les gamètes d'un parent (la ligne des gamètes du corrigé), puis, une fois sur deux, le schéma chromosomique
    const g1 = type.startsWith("X") ? [xx(a), xx(b)] : [`${a}`, `${b}`];
    const bar = type.startsWith("X") ? "" : "/";
    const parent1 = type.startsWith("X") ? `la mère ${xx(a, b)}` : `le parent ${a}//${b}`;
    const questions = [
      { type: "qcm", q: `Quelle ligne de la copie donne les gamètes de ${parent1} ?`, options: h.melange([
        opt(`½ ${g1[0]}${bar} et ½ ${g1[1]}${bar}`, true),
        opt(`¼ ${g1[0]}${bar}, ¼ ${g1[1]}${bar} et ½ ${g1[0]}${g1[1]}${bar}`, false, "Tu as cru qu’un gamète peut porter les deux allèles. Un gamète reçoit un seul chromosome de la paire : un seul allèle.", "gamète à deux chromosomes de la paire"),
        opt(`tous ${g1[0]}${bar}`, false, "Tu as appliqué la dominance à la méiose. La méiose sépare les deux allèles à égalité : ½ et ½.", "fraction sans lien avec l’échiquier"),
      ]) },
      { type: "qcm", q: `Quelle est la probabilité d’avoir ${texte} ?`, options },
    ];
    if (h.r() < 0.5) questions.push({ type: "qcm", q: "Quel schéma chromosomique représente ce croisement ?", options: h.melange([
      opt("chaque parent : deux chromosomes de la paire, un allèle sur chacun ; chaque gamète : un seul chromosome de la paire", true),
      opt("chaque parent : les deux allèles sur le même chromosome ; chaque gamète reçoit ce chromosome", false, "Tu as mis deux allèles d’un gène sur un même chromosome. Un chromosome porte un seul allèle de chaque gène : les deux allèles sont sur les deux chromosomes de la paire.", "deux allèles sur un même chromosome"),
      opt("chaque parent : deux chromosomes de la paire ; chaque gamète reçoit les deux chromosomes de la paire", false, "Tu as donné deux chromosomes de la paire à un gamète. La méiose sépare les homologues : un gamète n’en reçoit qu’un.", "gamète à deux chromosomes de la paire"),
    ]) });
    return {
      enonce: `<p>Un couple veut connaître le risque de maladie pour son enfant. La maladie est ${type === "AR" ? "autosomique récessive" : type === "AD" ? "autosomique dominante" : "récessive et liée au chromosome X"}. Les génotypes des parents sont : ${parents}. ${type.startsWith("X") ? "" : NB_AR(a, b)}</p>`,
      questions,
      correction: [
        { t: `Échiquier : ${N} cases, dont ${ill} correspondent à un enfant malade${type.startsWith("X") ? ` (${fils.length} garçons, ${filles.length} filles)` : ""}.` },
        { t: `La probabilité d’avoir ${texte} est ${F(p)} (barème indicatif).` },
      ],
    };
  },
};

/* ---------- 4 : le porteur conditionnel ---------- */
const ex4 = {
  id: "porteur-conditionnel", titre: "Le frère ou la sœur d’un malade, porteur ou non", niveau: 3,
  capacites: [...CAP("3.3.1")],
  erreurs: ["échiquier entier lu pour un sain (½)", "« sain » pris pour « porteur » (¾)", "oubli de la pondération (¼)", "premier terme seul (⅔)"],
  gen(h) {
    const [a, b] = h.pick(LETTRES);
    const cells = AUTO([a, b], [a, b], a, b, false), sains = cells.filter((c) => !c.ill), port = sains.filter((c) => c.geno === `${a}//${b}`).length;
    const deux = h.r() < 0.5, conj = h.pick([`${a}//${b}`, `${a}//${a}`]);
    const p1 = [port, sains.length];                           // ⅔ : sachant que III₃ est saine
    const questions = [{ type: "qcm", q: `Quelle est la probabilité que ${L("III3")}, saine, soit ${a}//${b} ?`, options: h.melange([
      opt(fLab(p1[0], p1[1]), true),
      opt(fLab(port, cells.length), false, "Tu as lu la probabilité dans l’échiquier entier. III₃ est saine : la case malade est exclue, on compte sur les cases qui restent.", "échiquier entier lu pour un sain (½)"),
      opt(fLab(sains.length, cells.length), false, "Tu as pris « sain » pour « porteur ». Parmi les cases saines, une seule est homozygote normale : les autres portent l’allèle de la maladie.", "« sain » pris pour « porteur » (¾)"),
    ]) }];
    let corr = [{ t: `L’échiquier compte ${cells.length} cases ; ${L("III3")} est saine : la case ${b}//${b} est exclue. Il reste ${sains.length} cases, dont ${port} sont ${a}//${b} : ${fLab(p1[0], p1[1])}.` }];
    if (deux) {
      const risque = conj === `${a}//${b}` ? [p1[0], p1[1] * 4] : [0, 1];
      const lib = conj === `${a}//${b}` ? [
        opt(fLab(risque[0], risque[1]), true),
        opt(fLab(1, 4), false, "Tu as oublié la probabilité que III₃ soit porteuse. Le risque est le produit : ⅔ pour que III₃ porte l’allèle, puis ¼ pour que l’enfant soit malade.", "oubli de la pondération (¼)"),
        opt(fLab(p1[0], p1[1]), false, "Tu as pris la probabilité d’être porteuse pour le risque de l’enfant. Il reste à multiplier par ¼, le risque d’un couple de porteurs.", "premier terme seul (⅔)"),
      ] : [
        opt("0", true),
        opt(fLab(1, 4), false, "Tu as appliqué le risque d’un couple de porteurs. Son conjoint est homozygote normal : il ne donne que l’allèle normal, aucun enfant ne peut être malade.", "oubli de la pondération (¼)"),
        opt(fLab(p1[0], p1[1]), false, "Tu as pris la probabilité d’être porteuse pour le risque de l’enfant. Avec un conjoint homozygote normal, aucun enfant n’est malade.", "premier terme seul (⅔)"),
      ];
      questions.push({ type: "qcm", q: `${L("III3")} a un enfant avec un conjoint de génotype ${conj}. Quelle est la probabilité que cet enfant soit malade ?`, options: h.melange(lib) });
      corr.push({ t: conj === `${a}//${b}` ? `Le risque est le produit : ${fLab(p1[0], p1[1])} × ${fLab(1, 4)} = ${fLab(risque[0], risque[1])}.` : "Le conjoint est homozygote normal : le risque est nul." });
    }
    return {
      enonce: `<p>Une maladie est autosomique récessive. Deux parents sains, ${L("II1")} et ${L("II2")}, ont un enfant malade, ${L("III1")}, puis une fille saine, ${L("III3")}. Exercice d’entraînement (barème indicatif). ${NB_AR(a, b)}</p>`,
      questions, correction: corr,
    };
  },
};

/* ---------- 5 : la formule d'un caryotype ---------- */
const ex5 = {
  id: "formule-caryotype", titre: "La formule d’un caryotype", niveau: 1,
  capacites: [...CAP("3.1.2", "3.3.2")],
  erreurs: ["paires comptées pour des chromosomes", "deux X donc une femme", "Turner chez un garçon", "gonosome compté en autosome", "mutation visible au caryotype"],
  gen(h) {
    if (h.r() < 0.2) {
      return {
        enonce: "<p>Une personne est atteinte de drépanocytose, une maladie due à la substitution d’un seul nucléotide dans un gène. On réalise son caryotype.</p>",
        questions: [{ type: "qcm", q: "Que montre son caryotype ?", options: h.melange([
          opt("46 chromosomes d’aspect normal", true),
          opt("un chromosome raccourci, à l’endroit du gène", false, "Tu as cru qu’une mutation se voit au caryotype. Une substitution d’un seul nucléotide ne change ni le nombre ni l’aspect des chromosomes.", "mutation visible au caryotype"),
          opt("47 chromosomes, dont un en trop", false, "Tu as cru que toute maladie héréditaire est une anomalie du nombre. Une maladie génique laisse un caryotype normal.", "mutation visible au caryotype"),
        ]) }],
        correction: [{ t: "Le caryotype compte et range les chromosomes ; il ne montre pas les allèles (barème indicatif)." }],
      };
    }
    const S = h.pick(SYNDROMES), K = caryo(S.sx, S.t21);
    const questions = [{ type: "nombre", q: "Combien de chromosomes compte cette cellule ?", reponse: K.total, tol: { abs: 0.5 }, indice: "Compte les chromosomes un par un, dernière place comprise.",
      pieges: [{ v: Math.round(K.total / 2), fb: "Tu as compté les paires. Un caryotype se compte chromosome par chromosome : une paire en compte deux.", erreur: "paires comptées pour des chromosomes" }, ...(K.total !== 46 ? [{ v: 46, fb: "Tu as supposé un caryotype normal. Compte les chromosomes : ils sont plus ou moins nombreux que 46.", erreur: "gonosome compté en autosome" }] : [])] }];
    questions.push({ type: "qcm", q: "S’agit-il d’un homme ou d’une femme ?", options: h.melange([
      opt(sexeDe(S.sx) === "homme" ? "un homme" : "une femme", true),
      opt(sexeDe(S.sx) === "homme" ? "une femme" : "un homme", false, S.sx === "XXY" ? "Tu as lu le sexe sur le nombre de X. Une personne 44A + XXY a un Y : c’est un homme, atteint du syndrome de Klinefelter." : S.sx === "X" ? "Tu as cru que le syndrome de Turner touche les garçons. Il ne touche que des filles, à un seul X." : "Tu as lu le sexe sur le mauvais gonosome : regarde la dernière place du caryotype.", S.sx === "XXY" ? "deux X donc une femme" : S.sx === "X" ? "Turner chez un garçon" : "deux X donc une femme"),
      opt("on ne peut pas le savoir", false, "Les gonosomes sont écrits sous la dernière place : ils donnent le sexe.", "deux X donc une femme"),
    ]) });
    if (!S.t21) {
      const bonne = K.formule, auto1 = K.sx.length > 1 ? `2n = ${K.total} = ${K.auto + 1}A + ${K.sx.slice(1)}` : `2n = ${K.total} = ${K.auto + 1}A`;
      questions.push({ type: "qcm", q: "Quelle est sa formule chromosomique ?", options: h.melange([
        opt(bonne, true),
        opt(auto1, false, "Tu as compté un gonosome parmi les autosomes. Il y a 44 autosomes ; les gonosomes s’écrivent à part.", "gonosome compté en autosome"),
        opt(`n = ${Math.round(K.total / 2)} = ${Math.round(K.auto / 2)}A + ${K.sx.length > 1 ? K.sx[0] : K.sx}`, false, "Tu as écrit le nombre de paires, ou la formule d’un gamète. Un caryotype de cellule diploïde s’écrit 2n = total.", "paires comptées pour des chromosomes"),
      ]) });
    }
    return {
      enonce: `<p>Le caryotype d’une cellule d’une personne montre ${K.auto} autosomes${S.t21 ? ", dont trois chromosomes 21," : ""} et les gonosomes ${S.sx.split("").join(" ")}.</p>`,
      questions,
      correction: [{ t: `${K.auto} autosomes et ${S.sx.length} gonosome${S.sx.length > 1 ? "s" : ""} : ${K.total} chromosomes${S.nom ? `, ${S.nom}` : ""}.` }, ...(S.t21 ? [] : [{ t: `Une écriture possible (forme indicative) : ${K.formule}.` }])],
    };
  },
};

/* ---------- 6 : la non-disjonction ---------- */
const ex6 = {
  id: "non-disjonction", titre: "Une erreur de méiose", niveau: 2,
  capacites: [...CAP("3.3.2")],
  erreurs: ["un seul gamète anormal", "division I recopiée en division II", "deux gamètes n + 1 en division II", "l’autre gamète pris pour celui qui féconde"],
  gen(h) {
    const division = h.pick([1, 2]), paire = h.pick(["21", "gonosomes"]), nd = division === 1 ? 1 : 2;
    const G = gametesNd(nd), anormaux = G.filter((c) => c !== 1).length;
    const lib = paire === "21" ? "chromosome 21" : "paire de gonosomes XX";
    const questions = [{ type: "nombre", q: "Sur les quatre gamètes, combien sont anormaux ?", reponse: anormaux, tol: { abs: 0.5 }, indice: "Compte les gamètes qui n’ont pas exactement un exemplaire de la paire.",
      pieges: [{ v: 1, fb: "Tu as cru qu’une erreur ne touche qu’un gamète. Les deux gamètes d’une cellule qui se divise mal sont anormaux : l’un a un exemplaire de trop, l’autre en manque.", erreur: "un seul gamète anormal" }, ...(division === 2 ? [{ v: 4, fb: "Tu as recopié la division I sur la division II. En division II l’erreur n’a lieu que dans une cellule : l’autre donne deux gamètes normaux.", erreur: "division I recopiée en division II" }] : [{ v: 2, fb: "Tu as compté une seule cellule. En division I, les deux cellules sont anormales : les quatre gamètes le sont.", erreur: "division I recopiée en division II" }])] }];
    // la formule de l'œuf quand un gamète anormal féconde (gonosomes de la mère)
    if (paire === "gonosomes") {
      const c = h.pick(G.filter((x) => x !== 1)), oeuf = oeufX(c, "X"), autre = oeufX(2 - c, "X");
      questions.push({ type: "qcm", q: `Un ovule « ${etiqGamete(c)} » est fécondé par un spermatozoïde « ${etiqGamete(1)} ». Quelle est la formule de l’œuf ?`, options: h.melange([
        opt(oeuf.formule, true),
        opt(autre.formule, false, `Tu as pris l’autre gamète de la non-disjonction pour celui qui féconde. C’est l’ovule « ${etiqGamete(c)} » qui féconde.`, "l’autre gamète pris pour celui qui féconde"),
        opt(`2n = 46 = 44A + XY`, false, "Tu as supposé un œuf normal. Le gamète anormal de la mère change le nombre de gonosomes de l’œuf.", "un seul gamète anormal"),
      ]) });
    } else {
      const c = h.pick(G.filter((x) => x !== 1)), o = oeuf21(c);
      questions.push({ type: "nombre", q: `Un gamète à ${c} exemplaire${c > 1 ? "s" : ""} du chromosome 21 féconde un gamète normal. Combien de chromosomes l’œuf compte-t-il ?`, reponse: o.total, tol: { abs: 0.5 }, indice: "Un gamète normal apporte un exemplaire du 21.",
        pieges: [{ v: 46, fb: "Tu as supposé un œuf normal. Un gamète à deux exemplaires du 21 donne un œuf à trois exemplaires, et un gamète sans 21 un œuf à un seul.", erreur: "un seul gamète anormal" }] });
    }
    return {
      enonce: `<p>On étudie la méiose d’un parent, en suivant une seule paire : la ${lib}. À l’${division === 1 ? "anaphase I, les deux chromosomes homologues partent au même pôle" : "anaphase II, dans une seule des deux cellules, les deux chromatides sœurs partent au même pôle"}.</p>`,
      questions,
      correction: [{ t: `${anormaux} gamètes sur quatre sont anormaux : ${G.map(etiqN).join(", ")} (barème indicatif).` }],
    };
  },
};

export const EXERCICES = [ex1, ex2, ex3, ex4, ex5, ex6];
