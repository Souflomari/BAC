// @ts-nocheck
/**
 * Les exercices de la leçon « Hérédité liée au sexe et codominance » (V3). Format : voir modele.js.
 * Capacités : gabarits 1 à 6, svt-svt 3.2.1, svt-sma 1.2.1, svt-pc 2.4.1 ; gabarit 7, svt-svt 3.2.2, svt-sma 1.2.2,
 * svt-pc 2.4.2 (docs/referentiel/).
 *
 * La réponse est CALCULÉE par heredite-sexe-outils.js (`croiser`, puis les parts dans chaque sexe) ; chaque leurre est
 * une erreur nommée. Tous les cas sont construits, chez un animal « à gonosomes XX et XY », avec des lettres
 * neutres : une espèce réelle ne peut pas porter un gène sur X ou sur un autosome au hasard.
 *
 * Pièges de tirage (plan, §11), à garder :
 *  · `f2-x` : la part de [d] « dans toute la descendance », quand la femelle de départ est [D], n'est jamais demandée :
 *    ¼ s'obtient aussi en croyant le gène porté par un autosome ;
 *  · `quel-rapport` : un tirage qu'un autre rapport à deux classes expliquerait aussi (khi-deux < 3,84) est rejeté ;
 *  · `x-et-autosome`, F₁ : la mère est récessive pour les deux gènes, sinon « deux gènes sur l'X » donne la bonne
 *    réponse ; part sur huit cases : le père est [D], sinon ⅛ s'obtient aussi avec deux autosomes.
 */
import { croiser, parSexe, surTout, part, enHTML } from "../heredite-sexe-outils.js";
import { observe } from "../transmission-outils.js";

const CAP = (id) => [`svt-svt 3.2.${id}`, `svt-sma 1.2.${id}`, `svt-pc 2.4.${id}`];
const opt = (t, ok, fb, erreur) => (ok ? { t, ok: true } : { t, fb, erreur });
const LETTRES = [["B", "b"], ["M", "m"], ["N", "n"], ["A", "a"], ["D", "d"]];
const CODO = [["E", "F"], ["M", "N"], ["G", "H"]];
const gene = ([dom, rec]) => ({ dom, rec });
const X = (...a) => enHTML(a.map((t) => (t === "Y" ? "Y" : `X^{${t}}`)).join(" "));
const ANIMAL = "Chez un animal à gonosomes XX et XY (cas construit)";
/** « [E] » ou « ½ [E], ½ [EF] » */
const dit = (parts) => { const k = Object.keys(parts).sort((a, b) => a.length - b.length || (a < b ? -1 : 1)); return k.length === 1 ? k[0] : k.map((x) => `${part(parts[x])} ${x}`).join(", "); };
const sexes = (F, M) => `♀ ${dit(F)} ; ♂ ${dit(M)}`;
const un = (k) => ({ [k]: 1 });
const PERE = "Un père donne son Y à ses fils et son X à ses filles.";

/* ---------- le khi-deux d'un compte à deux classes contre un rapport ---------- */
const khi2 = ([a, b], p) => { const n = a + b; return (a - n * p) ** 2 / (n * p) + (b - n * (1 - p)) ** 2 / (n * (1 - p)); };

export const EXERCICES = [
  /* 1 : la F1 du croisement réciproque */
  {
    id: "reciproque-x",
    titre: "Le croisement réciproque",
    niveau: 1,
    capacites: CAP(1),
    erreurs: ["les croisements réciproques donnent toujours la même F1", "le X pris au parent de son sexe", "la première F1 retournée sans refaire les gamètes", "toute la F1 comme un seul parent"],
    gen(h) {
      const l = h.pick(LETTRES), [D, d] = l, g = { x: gene(l) }, A = h.r() < 0.5;
      const pure = (f, m) => croiser({ x: [f, f] }, { x: [m, "Y"] }, g);
      const donne = parSexe(A ? pure(D, d) : pure(d, D)), rep = parSexe(A ? pure(d, D) : pure(D, d));
      const pheF = A ? D : d, pheM = A ? d : D;
      const bonne = sexes(rep.F, rep.M);
      return {
        enonce: `<p>${ANIMAL}, un gène porté par X a deux allèles : ${D} domine ${d}. Tous les parents sont de lignée pure.</p><p>Croisement 1 : ♀ [${pheF}] × ♂ [${pheM}]. F₁ : ${sexes(donne.F, donne.M)}.</p><p>Croisement 2, le réciproque : ♀ [${pheM}] × ♂ [${pheF}].</p>`,
        questions: [{ type: "qcm", q: "Quelle est la F₁ du croisement 2 ?", options: h.melange([
          opt(bonne, true),
          opt(sexes(donne.F, donne.M), false, `Tu as recopié la première F₁ : c’est la règle d’un autosome. Pour un gène de l’X, on refait les gamètes : ici, chaque fils reçoit ${X(A ? d : D)} de sa mère.`, "les croisements réciproques donnent toujours la même F1"),
          opt(sexes(un(`[${d}]`), un(`[${D}]`)), false, A ? "Tu as donné à chaque enfant l’X du parent de son sexe. Un fils tient son X de sa mère ; une fille reçoit un X de chaque parent." : `Tu as retourné la première F₁ sans refaire les gamètes. Ici la mère est ${X(D, D)} : elle donne ${X(D)} à tous ses enfants.`, A ? "le X pris au parent de son sexe" : "la première F1 retournée sans refaire les gamètes"),
          opt(sexes(un(`[${d}]`), un(`[${d}]`)), false, `Tu as donné à toute la F₁ le phénotype ${A ? "de la mère" : "du père"}. ${A ? `Les filles reçoivent aussi ${X(D)} de leur père` : `La mère donne ${X(D)} à tous ses enfants`}, et ${D} domine.`, "toute la F1 comme un seul parent"),
        ]) }],
        correction: [
          { t: `Génotypes du croisement 2 : ♀ ${A ? X(d, d) : X(D, D)} × ♂ ${A ? X(D, "Y") : X(d, "Y")}.` },
          { t: `Les filles sont ${X(D, d)}, donc [${D}] ; les fils sont ${A ? X(d, "Y") : X(D, "Y")}, donc ${dit(rep.M)}.`, r: "Un fils n’a que l’X de sa mère." },
          { t: `F₁ du croisement 2 : ${bonne}. Les deux F₁ diffèrent : c’est le signe d’un gène lié au sexe.` },
        ],
      };
    },
  },

  /* 2 : la F2 d'un gène de l'X */
  {
    id: "f2-x",
    titre: "La F₂ d’un gène de l’X",
    niveau: 2,
    capacites: CAP(1),
    erreurs: ["part prise sur toute la descendance", "un gène de l’X traité comme un autosome", "le résultat des mâles donné aux femelles", "un caractère récessif de l’X réservé aux mâles", "la moitié des gamètes de la mère oubliée", "le X du père donné au fils", "l’allèle dominant du père oublié", "part prise parmi les mâles seulement", "le résultat des femelles donné à tous"],
    gen(h) {
      const l = h.pick(LETTRES), [D, d] = l, g = { x: gene(l) };
      // trois réponses justes possibles (½, ¼, aucune) : répondre toujours ½ ne doit pas suffire
      const cas = h.pick(["AM", "AF", "AF", "AT", "AT", "BF", "BF", "BM", "BT"]), A = cas[0] === "A", qui = cas[1];
      const mere = [D, d], pere = A ? [D, "Y"] : [d, "Y"];
      const F2 = croiser({ x: mere }, { x: pere }, g), P = parSexe(F2), T = surTout(F2);
      const p = (qui === "F" ? P.F : qui === "M" ? P.M : T)[`[${d}]`] || 0;
      const nom = qui === "F" ? "les femelles" : qui === "M" ? "les mâles" : "tous les descendants", tous = qui === "F" ? "toutes" : "tous", aucun = qui === "F" ? "aucune" : "aucun";
      const mat = `La mère de F₁ est ${X(D, d)} : la moitié de ses gamètes porte ${D}, l’autre ${d}.`;
      const surToute = opt("¼", false, "Tu as compté sur toute la descendance, ou raisonné comme pour un autosome. La question porte sur les mâles seulement : deux cases de l’échiquier.", "part prise sur toute la descendance");
      let options;
      if (cas === "AM") options = [opt("½", true),
        surToute,
        opt(tous, false, `Tu as pris un caractère vu chez des mâles pour celui de tous les mâles. ${mat}`, "la moitié des gamètes de la mère oubliée"),
        opt(aucun, false, `Tu as donné aux fils l’X de leur père. ${PERE}`, "le X du père donné au fils")];
      else if (cas === "AF") options = [opt(aucun, true),
        opt("¼", false, `Tu as raisonné comme pour un autosome. Une fille reçoit toujours l’X de son père, ici ${X(D)}.`, "un gène de l’X traité comme un autosome"),
        opt("½", false, `Tu as donné aux femelles le résultat des mâles. Une fille a aussi ${X(D)}, reçu de son père.`, "le résultat des mâles donné aux femelles"),
        opt(tous, false, `Tu as donné [${d}] à toutes les femelles. Chacune reçoit ${X(D)} de son père, et ${D} domine.`, "l’allèle dominant du père oublié")];
      else if (cas === "AT") options = [opt("¼", true),
        opt("½", false, `Tu as donné la part des mâles. La question porte sur tous les descendants : les femelles comptent aussi, et aucune n’est [${d}].`, "part prise parmi les mâles seulement"),
        opt(aucun, false, `Tu as donné le résultat des femelles. La moitié des mâles est [${d}], et les mâles comptent parmi les descendants.`, "le résultat des femelles donné à tous"),
        opt(tous, false, `Tu n’as gardé que l’allèle ${d}. ${mat}`, "la moitié des gamètes de la mère oubliée")];
      else options = [opt("½", true),
        qui === "M" ? surToute : opt("¼", false, `Tu as récité la F₂ de Mendel, valable pour un autosome. Ici le mâle de F₁ est ${X(d, "Y")} : ses gamètes ne portent jamais ${D}.`, "un gène de l’X traité comme un autosome"),
        opt(aucun, false, qui !== "F" ? `Tu as oublié l’allèle ${d} de la mère. ${mat}` : `Tu as cru le caractère [${d}] réservé aux mâles. Une fille est [${d}] quand elle reçoit ${X(d)} de ses deux parents.`, qui !== "F" ? "la moitié des gamètes de la mère oubliée" : "un caractère récessif de l’X réservé aux mâles"),
        opt(tous, false, `Tu n’as gardé que l’allèle ${d}. ${mat}`, "la moitié des gamètes de la mère oubliée")];
      if (part(p) !== (cas === "AF" ? "0" : cas === "AT" ? "¼" : "½")) throw new Error("f2-x : la réponse calculée ne suit pas");
      return {
        enonce: `<p>${ANIMAL}, un gène porté par X a deux allèles : ${D} domine ${d}. On croise une ♀ [${A ? D : d}] et un ♂ [${A ? d : D}], de lignées pures, puis les individus de F₁ entre eux.</p>`,
        questions: [{ type: "qcm", q: `En F₂, quelle part attend-on de [${d}] parmi ${nom} ?`, options: h.melange(options) }],
        correction: [
          { t: `Parents : ♀ ${A ? X(D, D) : X(d, d)} × ♂ ${A ? X(d, "Y") : X(D, "Y")}. F₁ : ♀ ${X(D, d)} et ♂ ${X(...pere)}.` },
          { t: `Gamètes de F₁ : ♀ ½ ${X(D)} et ½ ${X(d)} ; ♂ ½ ${X(pere[0])} et ½ Y.` },
          { t: `F₂, sexe par sexe : ♀ ${dit(P.F)} ; ♂ ${dit(P.M)}.`, r: "Un pourcentage se lit toujours avec son total : les femelles, les mâles, ou tous." },
          { t: `Parmi ${nom}, la part de [${d}] est ${part(p)}.` },
        ],
      };
    },
  },

  /* 3 : X ou autosome ? */
  {
    id: "x-ou-autosome",
    titre: "X ou autosome ?",
    niveau: 2,
    capacites: CAP(1),
    erreurs: ["une seule des deux F1 lue", "deux phénotypes en F1, donc un parent hybride", "vu chez des mâles, donc porté par Y", "un caractère masqué pris pour un gène de l’X", "des fils semblables au père, donc Y", "la F2 exigée pour conclure"],
    gen(h) {
      const l = h.pick(LETTRES), [D, d] = l, surX = h.r() < 0.5, ordre = h.r() < 0.5;
      const F = (f, m) => (surX ? parSexe(croiser({ x: [f, f] }, { x: [m, "Y"] }, { x: gene(l) })) : { F: un(`[${D}]`), M: un(`[${D}]`) });
      const c = [[D, d], [d, D]].map(([f, m]) => `♀ [${f}] × ♂ [${m}] ; F₁ : ${sexes(F(f, m).F, F(f, m).M)}`);
      if (ordre) c.reverse();
      const options = surX ? [
        opt("X : les deux F₁ sont différentes", true),
        opt("autosome : une des deux F₁ est homogène", false, "Tu as lu une seule des deux F₁. C’est leur comparaison qui dit où est le gène, et elles diffèrent.", "une seule des deux F1 lue"),
        opt("autosome : un des parents est hybride", false, "Tu as pris deux phénotypes pour le signe d’un hybride. Les parents sont de lignée pure, et chaque phénotype va ici avec un sexe.", "deux phénotypes en F1, donc un parent hybride"),
        opt(`Y : seuls des mâles de F₁ sont [${d}]`, false, `Tu as confondu « vu chez des mâles » et « porté par Y ». Le père de ces mâles [${d}] est [${D}], et c’est lui qui donne le Y.`, "vu chez des mâles, donc porté par Y"),
      ] : [
        opt("autosome : les deux F₁ sont identiques", true),
        opt(`X : le caractère [${d}] a disparu en F₁`, false, `Tu as pris un caractère masqué pour un gène de l’X. [${d}] est masqué parce que ${d} est récessif ; pour un gène de l’X, une des deux F₁ aurait des fils [${d}].`, "un caractère masqué pris pour un gène de l’X"),
        opt(`Y : des fils [${D}] ont un père [${D}]`, false, `Tu n’as lu qu’un croisement. Dans l’autre, le père est [${d}] et ses fils sont [${D}] : ils n’ont pas reçu leur caractère avec le Y.`, "des fils semblables au père, donc Y"),
        opt("on ne peut pas conclure sans la F₂", false, "Tu as demandé une génération de trop. Deux croisements réciproques suffisent : leurs F₁ sont identiques ou elles ne le sont pas.", "la F2 exigée pour conclure"),
      ];
      return {
        enonce: `<p>${ANIMAL}, on réalise deux croisements réciproques entre des lignées pures [${D}] et [${d}].</p><p>Croisement 1 : ${c[0]}.</p><p>Croisement 2 : ${c[1]}.</p>`,
        questions: [{ type: "qcm", q: "Quel chromosome porte le gène, et pour quelle raison ?", options: h.melange(options) }],
        correction: surX ? [
          { t: "On compare les deux F₁, sexe par sexe : elles sont différentes. Le gène est lié au sexe." },
          { t: `Les fils de la mère [${d}] sont [${d}], alors que leur père, qui leur donne le Y, est [${D}] : ce n’est pas Y, c’est X.`, r: "Des femelles montrent aussi les deux caractères." },
        ] : [
          { t: "On compare les deux F₁, sexe par sexe : elles sont identiques. Échanger le sexe des parents ne change rien." },
          { t: `Le gène est porté par un autosome, et ${D} domine ${d}.`, r: `Toute la F₁ est [${D}].` },
        ],
      };
    },
  },

  /* 4 : deux hybrides codominants */
  {
    id: "f2-codominante",
    titre: "Deux hybrides codominants",
    niveau: 1,
    capacites: CAP(1),
    erreurs: ["3 pour 1 appliqué à la codominance", "trois classes supposées égales", "l’hybride pris pour une lignée pure", "l’hybride et la lignée pure échangés", "une minuscule pour un allèle codominant", "le génotype écrit comme un phénotype"],
    gen(h) {
      const [a, b] = h.pick(CODO), N = 12 * h.int(4, 40), g = { auto: { co: [a, b] } };
      const T = surTout(croiser({ auto: [a, b] }, { auto: [a, b] }, g));
      const hyb = h.r() < 0.5, pur = h.pick([a, b]), cl = hyb ? `[${a}${b}]` : `[${pur}]`, rep = T[cl] * N;
      const tiers = { v: N / 3, fb: "Tu as partagé en trois classes égales. L’échiquier a quatre cases, et l’hybride en occupe deux.", erreur: "trois classes supposées égales" };
      const pieges = hyb ? [
        { v: N, fb: `Tu as pris les hybrides pour une lignée pure. Chaque parent hybride donne deux types de gamètes.`, erreur: "l’hybride pris pour une lignée pure" },
        { v: (3 * N) / 4, fb: "Tu as appliqué le 3 pour 1 de la dominance. Sans allèle masqué, l’hybride a son propre phénotype.", erreur: "3 pour 1 appliqué à la codominance" }, tiers,
        { v: N / 4, fb: `Tu as compté une lignée pure. Deux cases sur quatre sont hybrides.`, erreur: "l’hybride et la lignée pure échangés" },
      ] : [
        { v: (3 * N) / 4, fb: "Tu as appliqué le 3 pour 1 de la dominance. Sans allèle masqué, l’hybride a son propre phénotype.", erreur: "3 pour 1 appliqué à la codominance" }, tiers,
        { v: N / 2, fb: `Tu as compté les hybrides. Une seule case sur quatre reçoit ${pur} des deux parents.`, erreur: "l’hybride et la lignée pure échangés" },
      ];
      return {
        enonce: `<p>${ANIMAL}, un gène porté par un autosome a deux allèles codominants, ${a} et ${b}. On croise deux individus de phénotype [${a}${b}] et on obtient ${N} descendants.</p>`,
        questions: [
          { type: "nombre", q: `Combien de descendants ${cl} attend-on ?`, reponse: rep, tol: { abs: 0.5 }, indice: "Écris les gamètes de chaque parent, puis remplis les quatre cases de l’échiquier.", pieges },
          { type: "qcm", q: "Comment s’écrit le génotype des deux parents ?", options: h.melange([
            opt(`${a}//${b}`, true),
            opt(`${a}//${b.toLowerCase()}`, false, `Tu as écrit une dominance. La minuscule annonce un allèle masqué ; ici, ${a} et ${b} s’expriment tous les deux.`, "une minuscule pour un allèle codominant"),
            opt(`${a}${b}`, false, "Tu as écrit un phénotype sans crochets. Dans un génotype, une double barre sépare les deux allèles.", "le génotype écrit comme un phénotype"),
          ]) },
        ],
        correction: [
          { t: `Gamètes de chaque parent : ½ ${a}/ et ½ ${b}/.` },
          { t: `Quatre cases : ${dit(T)}.`, r: "Aucun allèle ne masque l’autre : trois génotypes, trois phénotypes." },
          { t: `${cl} : ${N} × ${part(T[cl])} = ${rep}.` },
        ],
      };
    },
  },

  /* 5 : quel rapport, quel croisement ? */
  {
    id: "quel-rapport",
    titre: "Quel rapport, quel croisement ?",
    niveau: 2,
    capacites: CAP(1),
    erreurs: ["3 pour 1 lu comme un autre rapport", "1, 2, 1 lu comme un autre rapport", "2 pour 1 lu comme un autre rapport", "1 pour 1 lu comme un autre rapport"],
    gen(h) {
      const CAS = {
        dom: { p: [3 / 4, 1 / 4], t: "dominance, deux parents hybrides", dit: "3 pour 1", cl: "deux classes, 3 pour 1" },
        codo: { p: [1 / 4, 1 / 2, 1 / 4], t: "codominance, deux parents hybrides", dit: "1, 2, 1", cl: "trois classes, 1, 2, 1" },
        letal: { p: [2 / 3, 1 / 3], t: "gène létal, deux parents hybrides", dit: "2 pour 1", cl: "deux classes, 2 pour 1" },
        pur: { p: [1 / 2, 1 / 2], t: "codominance, un hybride et un parent pur", dit: "1 pour 1", cl: "deux classes, 1 pour 1" },
      };
      const k = h.pick(Object.keys(CAS)), C = CAS[k];
      let N, obs, ok = false;
      for (let i = 0; i < 200 && !ok; i++) {
        N = 12 * h.int(22, 50); obs = observe(h, C.p, N);
        // un autre rapport à deux classes ne doit pas expliquer le même compte
        ok = C.p.length === 3 || [3 / 4, 2 / 3, 1 / 2].filter((p) => p !== C.p[0]).every((p) => khi2(obs, p) >= 3.84 && khi2([obs[1], obs[0]], p) >= 3.84);
      }
      if (!ok) { N = 600; obs = C.p.map((p) => p * N); }
      const aff = h.melange(obs.slice()), lu = aff.length === 3 ? `${aff[0]}, ${aff[1]} et ${aff[2]}` : `${aff[0]} et ${aff[1]}`;
      const tri = obs.slice().sort((a, b) => b - a), q = (tri[0] / tri[1]).toFixed(2).replace(".", ",");
      const fait = C.p.length === 3 ? `L’énoncé donne trois classes, dont une vaut environ la moitié du total.` : `L’énoncé donne deux classes, et ${tri[0]} ÷ ${tri[1]} vaut environ ${q}.`;
      return {
        enonce: `<p>${ANIMAL}, un gène est porté par un autosome. On croise un mâle et une femelle, plusieurs fois. Leurs ${N} descendants se répartissent en ${C.p.length === 3 ? "trois" : "deux"} classes de phénotypes : ${lu}.</p>`,
        questions: [{ type: "qcm", q: "Quel croisement explique ces effectifs ?", options: h.melange(Object.keys(CAS).map((x) => (x === k ? opt(CAS[x].t, true) : opt(CAS[x].t, false, `Tu as choisi un croisement qui donne ${CAS[x].cl}. ${fait}`, `${C.dit} lu comme un autre rapport`)))) }],
        correction: [
          { t: C.p.length === 3 ? "Trois classes : aucun allèle n’est masqué, l’hybride a son propre phénotype." : `Deux classes : on divise le grand effectif par le petit, ${tri[0]} ÷ ${tri[1]} ≈ ${q}.` },
          { t: `Le rapport est proche de ${C.dit} : ${C.t}.`, r: { dom: "Trois cases sur quatre portent l’allèle dominant.", codo: "Deux cases sur quatre sont hybrides.", letal: "Une case sur quatre ne naît pas : il en reste trois, dont deux hybrides.", pur: "Le parent pur donne un seul gamète, l’hybride en donne deux." }[k] },
        ],
      };
    },
  },

  /* 6 : allèles codominants sur l'X */
  {
    id: "codominant-x",
    titre: "Codominance sur l’X",
    niveau: 3,
    capacites: CAP(1),
    erreurs: ["deux allèles de l’X chez un mâle", "un allèle codominant pris pour dominant", "le X du père donné au fils"],
    gen(h) {
      const [a, b] = h.pick(CODO), [mere, pere] = h.pick([[[a, a], b], [[b, b], a], [[a, b], a], [[a, b], b]]);
      const cr = (g) => parSexe(croiser({ x: mere }, { x: [pere, "Y"] }, { x: g }));
      const J = cr({ co: [a, b] }), D = cr({ dom: a, rec: b });
      const pheM = mere[0] === mere[1] ? `[${mere[0]}]` : `[${a}${b}]`;
      return {
        enonce: `<p>${ANIMAL}, un gène porté par X a deux allèles codominants, ${a} et ${b}. On croise une femelle ${pheM} et un mâle [${pere}].</p>`,
        questions: [{ type: "qcm", q: "Quelle descendance attend-on, sexe par sexe ?", options: h.melange([
          opt(sexes(J.F, J.M), true),
          opt(sexes(J.F, J.F), false, `Tu as donné aux fils le résultat des filles. Un fils n’a qu’un X : il ne porte qu’un allèle et ne peut pas être [${a}${b}].`, "deux allèles de l’X chez un mâle"),
          opt(sexes(D.F, D.M), false, `Tu as fait de ${a} un allèle dominant. Les deux allèles s’expriment : une femelle ${X(a, b)} est [${a}${b}].`, "un allèle codominant pris pour dominant"),
          opt(sexes(J.F, un(`[${pere}]`)), false, `Tu as donné aux fils l’X de leur père. ${PERE}`, "le X du père donné au fils"),
        ]) }],
        correction: [
          { t: `Génotypes : ♀ ${X(...mere)} × ♂ ${X(pere, "Y")}.` },
          { t: `Les filles reçoivent ${X(pere)} de leur père et un X de leur mère : ${dit(J.F)}.` },
          { t: `Les fils reçoivent le Y de leur père et un X de leur mère : ${dit(J.M)}.`, r: "Un seul X, donc un seul des deux allèles." },
        ],
      };
    },
  },

  /* 7 : un gène sur X, un gène sur un autosome */
  {
    id: "x-et-autosome",
    titre: "Un gène sur X, un gène sur un autosome",
    niveau: 3,
    capacites: CAP(2),
    erreurs: ["le gène de l’X traité comme un autosome", "les deux gènes placés sur l’X", "le X du père donné au fils", "part prise parmi les mâles seulement"],
    gen(h) {
      const l = h.pick(LETTRES), m = h.pick(LETTRES.filter((x) => x !== l)), [D, d] = l, [A, a] = m, g = { x: gene(l), auto: gene(m) };
      const debut = `<p>${ANIMAL}, on suit deux gènes. Le premier est porté par X : ${D} domine ${d}. Le second est porté par un autosome : ${A} domine ${a}.</p>`;
      if (h.r() < 0.5) {
        const F1 = parSexe(croiser({ x: [d, d], auto: [a, a] }, { x: [D, "Y"], auto: [A, A] }, g)), f = (x, y) => un(`[${x}, ${y}]`);
        return {
          enonce: `${debut}<p>On croise une femelle ${X(d, d)} ; ${a}//${a} et un mâle ${X(D, "Y")} ; ${A}//${A}.</p>`,
          questions: [{ type: "qcm", q: "Quelle est la F₁, sexe par sexe ?", options: h.melange([
            opt(sexes(F1.F, F1.M), true),
            opt(sexes(f(D, A), f(D, A)), false, `Tu as traité le premier gène comme un gène d’autosome. Un fils n’a que l’X de sa mère, ${X(d)}.`, "le gène de l’X traité comme un autosome"),
            opt(sexes(f(D, A), f(d, a)), false, `Tu as placé les deux gènes sur l’X. Le second est sur un autosome : le père donne ${A} à ses fils comme à ses filles.`, "les deux gènes placés sur l’X"),
            opt(sexes(f(d, A), f(D, A)), false, `Tu as donné aux fils l’X de leur père. ${PERE}`, "le X du père donné au fils"),
          ]) }],
          correction: [
            { t: `Gamètes : ♀ 1 ${X(d)} ${a}/ ; ♂ ½ ${X(D)} ${A}/ et ½ Y ${A}/.` },
            { t: `Filles : ${X(D, d)} ; ${A}//${a}, donc ${dit(F1.F)}. Fils : ${X(d, "Y")} ; ${A}//${a}, donc ${dit(F1.M)}.`, r: "Chaque gamète porte un gonosome et un autosome." },
          ],
        };
      }
      const cr = croiser({ x: [D, d], auto: [A, a] }, { x: [D, "Y"], auto: [a, a] }, g);
      const rep = cr.filter((c) => c.sexe === "M" && c.phe === `[${d}, ${a}]`).reduce((s, c) => s + c.p, 0);
      return {
        enonce: `${debut}<p>On croise une femelle ${X(D, d)} ; ${A}//${a} et un mâle ${X(D, "Y")} ; ${a}//${a}.</p>`,
        questions: [{ type: "qcm", q: `Dans toute la descendance, quelle part attend-on de mâles [${d}, ${a}] ?`, options: h.melange([
          opt(part(rep), true),
          opt("1/4", false, "Tu as donné la part parmi les mâles. La question porte sur toute la descendance, dont la moitié sont des mâles.", "part prise parmi les mâles seulement"),
          opt("1/16", false, `Tu as traité le premier gène comme un gène d’autosome. Un fils est [${d}] dès qu’il reçoit ${X(d)} de sa mère : une fois sur deux.`, "le gène de l’X traité comme un autosome"),
          opt("0", false, `Tu as donné aux fils l’X de leur père. ${PERE}`, "le X du père donné au fils"),
        ]) }],
        correction: [
          { t: `Gamètes de la femelle : ¼ ${X(D)} ${A}/, ¼ ${X(D)} ${a}/, ¼ ${X(d)} ${A}/, ¼ ${X(d)} ${a}/.`, r: "Les deux gènes sont indépendants." },
          { t: `Gamètes du mâle : ½ ${X(D)} ${a}/ et ½ Y ${a}/.` },
          { t: `Un mâle [${d}, ${a}] naît de ${X(d)} ${a}/ et de Y ${a}/ : ¼ × ½ = ${part(rep)}.` },
        ],
      };
    },
  },
];
