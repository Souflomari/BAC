/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Fonctions définies par une intégrale » (format v3), programme SM.
 * Plan d'auteur : docs/refonte/specs/integrales-sm.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Neuf parties : l'énigme (une aire sans formule), ce qu'il faut savoir, une borne qui bouge, la pente de F, une autre
 * borne que x, au bout du domaine, changer de variable, le bac (2012 à 2025, une question à rédiger), le bilan.
 *
 * Les scènes vivent dans integrales-sm-scenes-{a,c}.js, les nombres dans integrales-sm-outils.js (contrôlés par la
 * méthode de Simpson au chargement) ; le déroulé, le panneau, les paris et les fiches dans noyau.js. Les six calculs à
 * taper suivent le contrôle d'atome-moteur.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./integrales-sm-autrement";
import * as T from "./integrales-sm-outils";
import { scenesA, P_AIRE } from "./integrales-sm-scenes-a";
import { scenesC } from "./integrales-sm-scenes-c";
import { lireNombre, proche } from "./exercices/nombre";

const { fr, ent, M, outilsScene } = T;
const D = String.raw;

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const O = outilsScene(ctx);

  const COPIES = [
    { tag: "Copie 1 sur 2", copie: ["*K*(*x*) = ∫ *f*(*t*) d*t*, de *x*² à 3", "*K*′(*x*) = −*f*(*x*²)"], lignes: ["*K*(*x*) = *G*(3) − *G*(*x*²)", "*K*′(*x*) = −2*x* *f*(*x*²)"] },
    { tag: "Copie 2 sur 2", copie: ["*F*(*x*) = (e² − 1) − (e^{2*x*} − 1)/*x*,  0 < *x* ≤ 1", "*f* est continue sur [0 ; 1]", "Intégrale de *f*, de 0 à 1 : ?"], lignes: ["quand *x* tend vers 0, (e^{2*x*} − 1)/*x* tend vers 2", "l’intégrale vaut (e² − 1) − 2 = e² − 3"] },
  ];
  const FIN = [
    ["*F*(*x*) = ∫ *f*(*t*) d*t*, de *a* à *x*, donne *F*′(*x*) = *f*(*x*)", "si *f* est continue sur un intervalle qui contient *a*"],
    ["Une borne *u*(*x*) donne *u*′(*x*) *f*(*u*(*x*)) ; en bas, signe moins", "avec deux bornes, une différence"],
    ["Au bout, *F* est continue : la valeur est une limite", "la formule s’arrête, la fonction non"],
    ["Changer de variable : les bornes, d*x*, puis la fonction", "contrôle : si *a* < *b*, une fonction positive a une intégrale positive de *a* à *b*"],
  ];
  scenesA(ctx, O);
  scenesC(ctx, O, COPIES, FIN);

  /* ---------- écritures pour le panneau : *x* italique, _{…} indice, ^{…} exposant ; un signe reste avec ce qui le suit ---------- */
  const conv = (p) => p
    .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/<i>([A-Za-z])<\/i>(?=[′⁻])/g, '<i class="pr">$1</i>')
    .replace(/ ([<>]) (?=\S)/g, "\u00a0$1\u00a0")
    .replace(/(≠|=|≤|≥|∈|≈) (?=\S)/g, "$1\u00a0")
    .replace(/(\S) ([+−×]) (?=\S)/g, "$1\u00a0$2\u00a0")
    .replace(/(\d) (cm²|cm|u\.a\.)/g, "$1\u00a0$2");
  const ix = (s) => (typeof s !== "string" ? s : s.split(/(<[^<>]+>|\[\[[^\]]*\]\])/).map((p, i) => (i % 2 ? p : conv(p))).join(""));
  const BET = (t) => ({ opts: t.map(([x, fb, vrai]) => ({ t: ix(x), fb: ix(fb), vrai: !!vrai })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), ...(indice ? { indice: ix(indice) } : {}) })) });
  const A = (f, o) => ({ ...P_AIRE, f, ...o });
  /** une intégrale en ligne : bornes et fonction en TeX, puis le texte de repli */
  const I = (a, b, f, alt) => M(D`\int_{${a}}^{${b}}${f}`, alt);
  const ENONCE = (ls) => `<div class="is-sujet">${ls.map((l) => `<p>${l}</p>`).join("")}</div>`;
  const COPIE = (ls) => `<ol class="is-copie">${ls.map((l) => `<li>${ix(l)}</li>`).join("")}</ol>`;
  const NB = "\u00a0";
  const SAUT = `<button type="button" class="ctl-btn alt saut" data-aller="borne">Passer à la suite →</button>`;
  const CURS = (cle, nom, min, max, pas, val) => `<div class="ctl"><label class="sl"><span>${nom}</span><input type="range" data-curseur="${cle}" min="${min}" max="${max}" step="${pas}" value="${val}"></label></div>`;
  const ft = "f(t)\\,dt";

  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Une borne qui bouge", court: "Borne" },
    { name: "La pente de F", court: "Pente" },
    { name: "Une autre borne que x", court: "u(x)" },
    { name: "Au bout du domaine", court: "Au bout" },
    { name: "Changer de variable", court: "Variable" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const NOTE = "Pari noté. On tranche dans la partie « La pente de *F* ».";
  const STEPS = [
    /* ===== 0. l'énigme ===== */
    { cle: "enigme", beat: 0, scene: "aire", set: A("enig", { c1: 1, r1: 1, x4: 1, xb: 0.8 }), sujet: "ce qu’on connaît d’une aire sans formule",
      text: ["Regarde l’aire sous la courbe de e^{*t*²}, de 0 à *x*. On l’appelle *F*(*x*).", "Aucune formule ne donne *F* avec les fonctions que tu connais : c’est démontré.", { t: "Que peut-on quand même connaître exactement ?", fort: true }],
      pari: { tranche: "bande", ...BET([["la valeur de *F* en 1", NOTE], ["la pente de *F* en 1", NOTE, 1], ["ni l’une ni l’autre", NOTE]]), reveal: [{ p: { xb: 1.2 }, d: 1200 }] } },

    /* ===== 1. ce qu'il faut savoir ===== */
    { cle: "savoir", beat: 1, scene: "aire", set: A("rien", { k: "sav", t: "Une primitive", s: "*G* est une primitive de *f*", x1: 1, x2: 1, x3: 1 }), ctl: "calc", sujet: "calculer une intégrale avec une primitive",
      text: ["Avant de répondre à l’énigme, deux rappels : ils serviront tout de suite.", "La fonction *f* est continue sur [0 ; 2]. Une de ses primitives, *G*, vérifie *G*(0) = 3 et *G*(2) = 5.", { t: `Calcule ${I(0, 2, ft, "∫₀² f(t) dt")}.`, fort: true }], saut: true },
    { cle: "savoir-composee", beat: 1, scene: "aire", set: A("rien", { k: "savc", t: "Une fonction composée", x1: 1 }), ctl: "calc", sujet: "dériver une fonction composée",
      text: ["Second rappel : dériver une fonction composée.", "On pose *h*(*x*) = ln(1 + *x*²).", { t: "Calcule *h*′(2).", fort: true }], saut: true },

    /* ===== 2. une borne qui bouge ===== */
    { cle: "borne", beat: 2, scene: "aire", set: A("dr", { c1: 1, r1: 1, x2: 1, x4: 1, xb: 0.8 }), sujet: "suivre une aire quand la borne avance",
      text: [`Ici *f*(*t*) = 2 − *t*, sur [0 ; 4]. On pose *F*(*x*) = ${I(0, "x", ft, "∫₀ˣ f(t) dt")}.`, "La borne *x* part de 0 et avance jusqu’à 4. À chaque *x*, un nombre : *F* est une fonction.", { t: "Où *F*(*x*) est-elle la plus grande ?", fort: true }],
      pari: { ...BET([["en *x* = 0", "En 0, la hauteur *f* est la plus grande. Mais *F* compte l’aire : en 0, il n’y en a pas encore."], ["en *x* = 2", "Bien vu. Après 2, la courbe passe sous l’axe, et l’intégrale perd ce qu’elle avait gagné.", 1], ["en *x* = 4", "La région est la plus large en 4. Mais sous l’axe, l’intégrale compte en moins."]]),
        reveal: [{ p: { c2: 1, p1: 1, x1: 1, xb: 2 }, d: 2200 }, { p: { xb: 4, sp: 1, sn: 1 }, d: 2200 }],
        apres: { html: ix("*F* monte jusqu’à *F*(2) = 2, puis redescend : *F*(4) = 0. Au-dessus de l’axe, on ajoute ; au-dessous, on retire. Fais glisser *x*.") + CURS("xb", "<i>x</i>", 0, 4, 0.1, 4) } } },
    { cle: "signe", beat: 2, scene: "aire", set: A("gau", { c1: 1, r1: 1, xb: 4 }), ctl: "calc", sujet: "compter une aire avec son signe",
      text: [`Une autre fonction : *f*(*t*) = *t* − 3. On garde *F*(*x*) = ${I(0, "x", ft, "∫₀ˣ f(t) dt")}.`, "La région est faite de deux triangles.", { t: "Calcule *F*(4).", fort: true }] },
    { cle: "muette", beat: 2, scene: "aire", set: A("dr", { c1: 1, r1: 1, x2: 1, xb: 1 }), sujet: "ne pas confondre t et x",
      text: [`On revient à *F*(*x*) = ${I(0, "x", "(2-t)\\,dt", "∫₀ˣ (2 − t) dt")}.`, "Deux lettres : *t* et *x*. On remplace *x* par 1.", { t: "Comment s’écrit *F*(1) ?", fort: true }],
      pari: { ...VF([
        [I(0, 1, "(2-t)\\,dt", "∫₀¹ (2 − t) dt"), true, "Oui : *x* est au bord. La lettre *t* reste dedans : elle parcourt [0 ; 1]."],
        [I(0, 1, "(2-1)\\,dt", "∫₀¹ (2 − 1) dt"), false, "Tu as remplacé *t* par 1. Or *t* prend toutes les valeurs de 0 à 1, pas une seule.", "Où se trouve *x* dans l’écriture de *F*(*x*) : dans la fonction, ou au bord ?"],
        [I(1, 1, "(2-t)\\,dt", "∫₁¹ (2 − t) dt"), false, "Tu as changé les deux bornes. Celle du bas est 0, elle ne contient pas *x*.", "Une seule borne contient *x*. Laquelle ?"]]),
        apres: { html: ix(`*F*(1) = ${T.fracTxt(T.MUET[0])}. La lettre *t* est [[muette|muette]] : on peut écrire *s* à sa place, rien ne change. La fonction *F* ne dépend que de *x*.`) } } },

    /* ===== 3. la pente de F ===== */
    { cle: "bande", beat: 3, scene: "aire", set: A("enig", { c1: 1, r1: 1, r2: 1, x6: 1, xb: 1, h: 0.3 }), sujet: "trouver la pente de F avec une bande",
      text: [`Retour à l’énigme : *F*(*x*) = ${I(0, "x", "e^{t^2}dt", "∫₀ˣ e^{t²} dt")}. La borne passe de 1 à 1 + *h*.`, "*F* gagne la bande de largeur *h*. La pente de *F* en 1, c’est l’aire de la bande divisée par *h*, quand *h* devient très petit.", { t: "Combien vaut *F*′(1) ?", fort: true }],
      pari: { ...BET([["e", "Bien vu : la bande devient un rectangle de hauteur e^{1²} = e.", 1], ["2e", "2e est la pente de la courbe de e^{*t*²} en 1. Ici, on cherche la pente de l’aire."], ["e − 1", "Tu as retiré la hauteur en 0. Mais la bande est posée au bord, en 1 : elle ignore ce qui se passe en 0."]]),
        reveal: [{ p: { g1: 1, x7: 1 }, d: 900 }, { p: { h: 0.08 }, d: 1600 }, { p: { c2: 1, p1: 1, l2: 1, x3: 1 }, d: 900 }],
        apres: { tex: [[D`F'(x)=f(x)`, "F′(x) = f(x)"]], html: ix(`La largeur *h* se simplifie, il reste la hauteur. L’énigme est tranchée : la pente en 1 vaut exactement e. La valeur, elle, n’a pas de formule : *F*(1) ≈ ${fr(T.ENI.F1, 2)}.`) + CURS("h", "<i>h</i>", 0.02, 0.4, 0.02, 0.08) } } },
    { cle: "pourquoi", beat: 3, scene: "aire", set: A("rien", { k: "preuve", t: "La preuve", x1: 1, x2: 1, x3: 1 }), sujet: "comprendre la preuve de F′ = f",
      text: ["La figure donne l’idée. La preuve tient en trois lignes, avec une [[primitive|primitive]] *G*.", "On dérive la troisième ligne : *G*′ = *f*, et *G*(*a*) disparaît.", { t: "Pourquoi *G*(*a*) disparaît-il ?", fort: true }],
      pari: { ...VF([
        ["*G*(*a*) est un nombre fixe", true, "Oui : *a* ne bouge pas, donc *G*(*a*) est une constante, et sa dérivée est nulle."],
        ["*G*(*a*) est toujours nul", false, "Tu as cru *G*(*a*) nul. Au premier rappel, *G*(0) valait 3.", "Au premier rappel, combien valait *G*(0) ?"],
        ["*f*(*a*) est toujours nul", false, "Tu as cherché du côté de *f*(*a*). Dans l’énigme, *f*(0) = e⁰ = 1, et la règle marche quand même.", "Dans l’énigme, *a* = 0. Que vaut e^{0²} ?"]]),
        reveal: [{ p: { x4: 1 }, d: 700 }],
        apres: { tex: [[D`F(x)=\int_a^x f(t)\,dt\ \Rightarrow\ F'(x)=f(x)`, "F(x) = ∫ₐˣ f(t) dt, donc F′(x) = f(x)"]], html: ix("<b>Le théorème.</b> Si *f* est continue sur un intervalle *I*, et si *a* est dans *I*, alors *F* est dérivable sur *I* et *F*′ = *f*. C’est la primitive de *f* qui s’annule en *a*.") } } },
    { cle: "domaine", beat: 3, scene: "aire", set: A("dom", { c1: 1, l1: 1, r1: 1, x2: 1, x4: 1, xb: 3.4 }), sujet: "trouver où F existe",
      text: [`On pose *F*(*x*) = ${I(2, "x", D`\frac{dt}{t-1}`, "∫₂ˣ dt/(t − 1)")}.`, "La fonction 1/(*t* − 1) n’existe pas en 1.", { t: "Pour quels *x* le théorème s’applique-t-il ?", fort: true }],
      pari: { ...VF([
        ["*x* dans ]1 ; +∞[", true, "Oui : de 2 à *x*, la fonction doit être continue partout. On peut reculer vers 1, sans l’atteindre."],
        ["*x* dans ℝ, sauf 1", false, "Tu as retiré seulement 1. Pour aller de 2 à −3, il faut traverser 1 : la fonction n’y est pas continue.", "Prends *x* = −3. En allant de 2 à −3, par où passes-tu ?"],
        ["*x* dans [2 ; +∞[", false, "Tu as commencé à 2. Mais *x* peut être plus petit que 2 : de 2 à 1,5, la fonction est continue.", "Essaie *x* = 1,5. Y a-t-il un trou entre 1,5 et 2 ?"]]),
        reveal: [{ p: { xb: 1.3 }, d: 1800 }],
        apres: { html: "On cherche l’intervalle de continuité qui contient la borne fixe, ici 2. C’est là que vit <i>F</i>." } } },
    { cle: "retour", beat: 3, scene: "aire", set: A("enig", { c1: 1, r1: 1, xb: -1 }), sujet: "reculer la borne",
      text: [`Encore *F*(*x*) = ${I(0, "x", "e^{t^2}dt", "∫₀ˣ e^{t²} dt")}. Cette fois, *x* recule jusqu’à −1.`, "La courbe est symétrique par rapport à l’axe vertical.", { t: "Que vaut *F*(−1) ?", fort: true }],
      pari: { ...VF([
        ["−*F*(1)", true, "Oui : la même aire, mais parcourue à l’envers, de 0 vers −1. L’intégrale change de signe."],
        ["*F*(1)", false, "Tu as lu une aire. L’intégrale de 0 à −1 a ses bornes à l’envers.", "De 0 à −1, dans quel sens vas-tu ?"],
        ["0", false, "Tu as pensé que rien ne s’ajoute à gauche. La région de −1 à 0 a une aire, elle compte.", "La région hachurée est-elle vide ?"]]),
        reveal: [{ p: { c2: 1, p1: 1, p2: 1 }, d: 1000 }],
        apres: { html: ix("*F*′(*x*) = e^{*x*²} > 0 : *F* est strictement croissante. Comme *F*(0) = 0, *F* est négative avant 0, positive après. Tout cela sans formule.") } } },
    { cle: "borne-bas", beat: 3, scene: "aire", set: A("bas", { c1: 1, r1: 1, x2: 1, x4: 1, xb: 0.3, h: 0.02 }), sujet: "dériver quand x est la borne du bas",
      text: [`Maintenant *x* est en bas : *K*(*x*) = ${I("x", 1, ft, "∫ₓ¹ f(t) dt")}. Cette forme est tombée en 2017, 2022 et 2023.`, "La borne *x* avance vers 1.", { t: "Que vaut *K*′(*x*) ?", fort: true }],
      pari: { ...BET([["−*f*(*x*)", "Bien vu : quand *x* avance, la région perd une bande de hauteur *f*(*x*).", 1], ["*f*(*x*)", "La hauteur est la bonne. Mais ici, avancer enlève une bande au lieu d’en ajouter une."], ["*f*(1) − *f*(*x*)", "La borne 1 ne bouge pas : elle n’apporte rien à la pente."]]),
        reveal: [{ p: { xb: 0.6, h: 0.3, r2: 1, c2: 1, p1: 1, x3: 1 }, d: 1800 }],
        apres: { tex: [[D`\int_x^1 f(t)\,dt=-\int_1^x f(t)\,dt`, "∫ₓ¹ f(t) dt = −∫₁ˣ f(t) dt"]], html: ix("On échange les bornes, le signe change, puis on dérive : *K*′(*x*) = −*f*(*x*).") } } },
    { cle: "etude", beat: 3, scene: "aire", set: A("et", { c1: 1, x2: 1, xb: 0 }), sujet: "trouver les variations de F sans la calculer",
      text: [`Voici *f*(*t*) = (*t* − 1)e^{*t*²}. On pose *F*(*x*) = ${I(0, "x", ft, "∫₀ˣ f(t) dt")}, pour *x* ≥ 0.`, "Aucune formule pour *F*, mais on peut l’étudier.", { t: "Que se passe-t-il pour *F* en *x* = 1 ?", fort: true }],
      pari: { ...VF([
        ["*F* a un minimum", true, "Oui : *F*′ = *f* est négative avant 1, positive après. *F* descend, puis monte."],
        ["*F* a un maximum", false, "Tu as inversé les variations. Avant 1, *f* est négative : *F* descend.", "Entre 0 et 1, *f* est-elle positive ou négative ?"],
        ["*F* s’annule", false, "Tu as donné à *F* la valeur de *f*. En 1, c’est *f* qui s’annule, donc la pente de *F*.", "Quelle fonction s’annule en 1, sur la figure : *f* ou *F* ?"]]),
        reveal: [{ p: { r1: 1, c2: 1, xb: 1 }, d: 1500 }, { p: { xb: 1.5, p1: 1, x3: 1 }, d: 1200 }],
        apres: { html: ix("*F*′(*x*) = (*x* − 1)e^{*x*²} a le signe de *x* − 1. Et *F*(0) = 0, donc *F*(1) < 0. On lit les variations de *F* dans le signe de *f*.") } } },

    /* ===== 4. une autre borne que x ===== */
    { cle: "compose", beat: 4, scene: "aire", set: A("dbl", { c1: 1, r1: 1, p1: 1, p2: 1, l1: 1, x4: 1, x5: 1, xb: 0.5, h: 0.02 }), sujet: "dériver avec une borne en 2x",
      text: [`La borne n’est plus *x*, mais 2*x* : *H*(*x*) = ${I(0, "2x", ft, "∫₀²ˣ f(t) dt")}.`, "Quand *x* avance de *h*, regarde le bord de la région.", { t: "Que vaut *H*′(*x*) ?", fort: true }],
      pari: { ...BET([["2 *f*(2*x*)", "Bien vu : la bande est deux fois plus large que *h*, et sa hauteur se lit en 2*x*.", 1], ["*f*(2*x*)", "La hauteur est la bonne. Mais le bord avance plus vite que *x*."], ["2 *f*(*x*)", "Le facteur 2 est bon. Mais la bande est au bord, en 2*x* : c’est là que se lit la hauteur."]]),
        reveal: [{ p: { h: 0.12, r2: 1, b1: 1, x6: 1, x7: 1 }, d: 1600 }],
        apres: { html: ix("Quand *x* avance de *h*, la borne avance de 2*h*. La bande a pour aire environ 2*h* × *f*(2*x*). On divise par *h*. C’est la dérivée d’une fonction composée : *H*(*x*) = *F*(2*x*).") } } },
    { cle: "formule", beat: 4, scene: "aire", set: A("rac", { c1: 1, r1: 1, x4: 1, xb: 2 }), ctl: "calc", sujet: "dériver avec une borne en x²",
      text: [`À toi, avec une borne en *x*² : *H*(*x*) = ${I(0, "x^2", D`\sqrt{9+t^2}\,dt`, "∫₀^{x²} √(9 + t²) dt")}.`, { t: "Calcule *H*′(2).", fort: true }] },
    { cle: "deux-bornes", beat: 4, scene: "aire", set: A("inv", { c1: 1, r1: 1, l1: 1, x4: 1, xb: 1 }), sujet: "suivre une aire quand les deux bornes bougent",
      text: [`Les deux bornes bougent : *L*(*x*) = ${I("x", "2x", D`\frac{dt}{t}`, "∫ₓ²ˣ dt/t")}, pour *x* > 0.`, { t: "Quand *x* avance, que fait l’aire *L*(*x*) ?", fort: true }],
      pari: { ...BET([["elle augmente", "La région s’élargit, c’est vrai. Mais elle devient aussi moins haute."], ["elle diminue", "La courbe descend, c’est vrai. Mais la région s’élargit en même temps."], ["elle ne change pas", "Bien vu : la région s’élargit et s’abaisse, et les deux effets se compensent.", 1]]),
        reveal: [{ p: { xb: 2.1 }, d: 2600 }, { p: { x1: 1 }, d: 500 }],
        apres: { tex: [[D`L'(x)=2f(2x)-f(x)=\frac{2}{2x}-\frac1x=0`, "L′(x) = 2f(2x) − f(x) = 2/(2x) − 1/x = 0"]], html: ix("Le bord droit ajoute, le bord gauche retire. La dérivée est nulle sur ]0 ; +∞[ : *L* est constante, égale à *L*(1) = ln 2.") } } },
    { cle: "rappel", beat: 4, scene: "aire", set: A("rien", { k: "rap", t: "On fait le point", x1: 1 }), sujet: "dériver avec une borne 3x en bas",
      text: [`On fait le point avec *M*(*x*) = ${I("3x", 5, D`\sqrt{16+t^2}\,dt`, "∫ de 3x à 5 de √(16 + t²) dt")}.`, "La borne qui bouge est 3*x*.", { t: "Que vaut *M*′(1) ?", fort: true }],
      verifie: { label: "Vérifie", ...VF([
        ["−15", true, "Oui : la borne du bas donne le signe moins, elle avance de 3*h*, et la hauteur en 3 est √(16 + 9) = 5."],
        ["15", false, "Tu as oublié le signe : 3*x* est la borne du bas, avancer enlève une bande.", "Quand *x* avance, la région gagne-t-elle ou perd-elle une bande ?"],
        ["−5", false, "Tu as oublié le facteur 3 : quand *x* avance de *h*, la borne avance de 3*h*.", "Quand *x* avance de *h*, de combien avance 3*x* ?"]]),
        apres: { tex: [[D`M'(x)=-3\sqrt{16+(3x)^2}`, "M′(x) = −3√(16 + (3x)²)"]] } } },

    /* ===== 5. au bout du domaine ===== */
    { cle: "valeur-bout", beat: 5, scene: "aire", set: A("bout", { c1: 1, r1: 1, x2: 1, x4: 1, xb: 0.4 }), ctl: "calc", sujet: "trouver l’intégrale au bout, par une limite",
      text: [`Une fonction *f* est continue sur [0 ; 1]. Pour *x* dans ]0 ; 1], un calcul a donné *F*(*x*) = ${I("x", 1, ft, "∫ₓ¹ f(t) dt")} = (e − 1) − (e^{*x*} − 1)/*x*.`, "En 0, cette formule n’a pas de sens. Mais *F* est continue en 0.", { t: `Avec e ≈ 2,718, calcule ${I(0, 1, ft, "∫₀¹ f(t) dt")}.`, fort: true }] },
    { cle: "infini", beat: 5, scene: "aire", set: A("loin", { c1: 1, r1: 1, x4: 1, xb: 3 }), sujet: "une aire quand x tend vers +∞",
      text: [`On pose *A*(*x*) = ${I(1, "x", D`\frac{dt}{t^2}`, "∫₁ˣ dt/t²")}. La borne *x* part vers +∞ : la région s’allonge sans fin.`, { t: "Vers quoi tend l’aire *A*(*x*) ?", fort: true }],
      pari: { ...BET([["vers +∞", "L’aire augmente toujours, c’est vrai. Mais elle peut rester sous un plafond : calcule-la avec une primitive."], ["vers 1", "Bien vu : l’aire augmente toujours, sans jamais atteindre 1.", 1], ["vers 0", "C’est la hauteur 1/*t*² qui tend vers 0. L’aire, elle, garde tout ce qu’elle a déjà pris."]]),
        reveal: [{ p: { c2: 1, p1: 1, x1: 1, l1: 1, xb: 10 }, d: 3000 }],
        apres: { tex: [[D`A(x)=\Big[-\frac1t\Big]_1^x=1-\frac1x`, "A(x) = [−1/t] de 1 à x = 1 − 1/x"]], html: ix("Une fonction croissante ne va pas toujours vers +∞. Avec 1/*t* à la place de 1/*t*², l’aire vaut ln *x* : elle, elle tend vers +∞.") } } },
    { cle: "infini-compare", beat: 5, scene: "aire", set: A("comp", { c1: 1, r1: 1, x4: 1, xb: 1.2 }), sujet: "prouver une limite sans formule",
      text: [`Retour à *F*(*x*) = ${I(0, "x", "e^{t^2}dt", "∫₀ˣ e^{t²} dt")}, sans formule.`, "Ici *x* > 0. On veut prouver que *F*(*x*) tend vers +∞ quand *x* tend vers +∞.", { t: "Quelle ligne le prouve ?", fort: true }],
      pari: { ...VF([
        ["e^{*t*²} ≥ 1, donc *F*(*x*) ≥ *x*", true, "Oui : *F* reste au-dessus de *x*, et *x* tend vers +∞."],
        ["*F*′(*x*) > 0, donc *F*(*x*) → +∞", false, "Tu as conclu trop vite. L’aire sous 1/*t*² est croissante aussi, et elle tend vers 1.", "L’aire sous 1/*t*² était-elle croissante ? Vers quoi tendait-elle ?"],
        ["*F*(*x*) > 0, donc *F*(*x*) → +∞", false, "*F* est bien positive, mais cela ne dit rien de la limite. L’aire sous 1/*t*² est positive, et elle tend vers 1.", "Connais-tu une fonction positive qui ne tend pas vers +∞ ?"]]),
        reveal: [{ p: { g1: 1, x1: 1 }, d: 1000 }],
        apres: { html: ix("Le rectangle de hauteur 1 tient sous la courbe : son aire est *x*. On compare les fonctions, puis les intégrales, dans le même ordre, car 0 ≤ *x*.") } } },

    /* ===== 6. changer de variable ===== */
    { cle: "change-bornes", beat: 6, scene: "aire", set: A("chg", { c1: 1, r1: 1, x1: 1 }), sujet: "changer les bornes",
      text: ["Certaines intégrales deviennent simples quand on change de lettre.", `Voici *I* = ${I(0, D`\ln 3`, D`\frac{e^x}{e^x+1}dx`, "∫₀^{ln 3} eˣ/(eˣ + 1) dx")}. On pose *t* = e^{*x*}.`, { t: "Quand *x* va de 0 à ln 3, où va *t* ?", fort: true }],
      pari: { ...VF([
        ["de 1 à 3", true, "Oui : e⁰ = 1 et e^{ln 3} = 3. On calcule *t* à chaque bout."],
        ["de 0 à ln 3", false, "Tu as gardé les bornes de *x*. La nouvelle lettre a ses propres bornes.", "En *x* = 0, combien vaut e^{*x*} ?"],
        ["de 0 à 3", false, "Tu as changé une seule borne. En bas, *x* = 0 donne *t* = e⁰.", "Combien vaut e⁰ ?"]]),
        reveal: [{ p: { x2: 1 }, d: 600 }],
        apres: { html: ix("C’est le premier geste d’un [[changement|changement de variable]] : les bornes.") } } },
    { cle: "change-dt", beat: 6, scene: "aire", set: A("chg", { c1: 1, r1: 1, x1: 1, x2: 1 }), sujet: "remplacer dx",
      text: ["Deuxième geste : d*x*. Si *t* = e^{*x*}, alors d*t* = e^{*x*} d*x*.", "La fonction e^{*x*} est dérivable, de dérivée continue : on a le droit de changer.", { t: "Que devient *I* ?", fort: true }],
      pari: { ...VF([
        [I(1, 3, D`\frac{dt}{t+1}`, "∫₁³ dt/(t + 1)"), true, "Oui : e^{*x*} d*x* devient d*t* d’un bloc. En bas, il reste *t* + 1."],
        [I(1, 3, D`\frac{t}{t+1}dt`, "∫₁³ t/(t + 1) dt"), false, "Tu as remplacé d*x* par d*t* tel quel. Le e^{*x*} du haut est déjà dans d*t*.", "Le bloc e^{*x*} d*x* vaut d*t*. Que reste-t-il en haut ?"],
        [I(1, 3, D`\frac{dt}{t(t+1)}`, "∫₁³ dt/(t(t + 1))"), false, "Tu as divisé par *t* une fois de trop. d*x* = d*t*/*t*, mais le *t* du haut se simplifie avec.", "Écris d*x* = d*t*/*t*, puis simplifie avec le e^{*x*} du haut."]]),
        reveal: [{ p: { c2: 1, r2: 1, x3: 1, x4: 1 }, d: 1200 }],
        apres: { tex: [[D`I=\big[\ln(t+1)\big]_1^3=\ln 4-\ln 2=\ln 2`, "I = [ln(t + 1)] de 1 à 3 = ln 4 − ln 2 = ln 2"]], html: ix("Les deux régions ont la même aire. En général, si *u*′ est continue sur [*a* ; *b*] et *g* sur les valeurs de *u* : ") + M(D`\int_a^b g(u(x))\,u'(x)\,dx=\int_{u(a)}^{u(b)}g(t)\,dt`, "∫ₐᵇ g(u(x)) u′(x) dx = ∫ de u(a) à u(b) de g(t) dt") + "." } } },
    { cle: "change-moins", beat: 6, scene: "aire", set: A("moi", { c1: 1, r1: 1 }), sujet: "changer de variable avec t = 1 − x",
      text: [`Voici *J* = ${I(0, 1, "x(1-x)^5dx", "∫₀¹ x(1 − x)⁵ dx")}. Développer serait long. On pose *t* = 1 − *x*.`, { t: "Que devient *J* ?", fort: true }],
      pari: { ...VF([
        [I(0, 1, "(1-t)t^5dt", "∫₀¹ (1 − t)t⁵ dt"), true, "Oui : d*x* = −d*t* et les bornes s’inversent. Les deux signes moins se compensent."],
        [I(1, 0, "(1-t)t^5dt", "∫₁⁰ (1 − t)t⁵ dt"), false, "Tu as bien changé les bornes, mais oublié le signe : d*x* = −d*t*.", "Dérive *t* = 1 − *x* : que vaut d*t* ?"],
        [I(0, 1, "t\\times t^5dt", "∫₀¹ t × t⁵ dt"), false, "Tu as remplacé *x* par *t* tel quel. Mais *t* = 1 − *x*, donc *x* = 1 − *t*.", "Si *t* = 1 − *x*, combien vaut *x* ?"]]),
        reveal: [{ p: { c2: 1, r2: 1, x3: 1, x4: 1 }, d: 1200 }],
        apres: { tex: [[D`J=\int_0^1(t^5-t^6)\,dt=\frac16-\frac17=\frac1{42}`, "J = ∫₀¹ (t⁵ − t⁶) dt = 1/6 − 1/7 = 1/42"]], html: "La figure se retourne, l’aire reste la même." } } },

    /* ===== 7. au bac ===== */
    { cle: "bac-geste", beat: 7, scene: "aire", set: A("rien", { k: "d22", t: "Bac 2022, session normale", s: "exercice 1, *I* = [0 ; +∞[", x1: 1, x2: 1, x3: 1 }), tag: "Sujet SM 2022", sujet: "commencer une copie sur F",
      text: ["Question D-1, notée 0,5 point. Pas de figure ici : tout se joue dans la première ligne de la copie.", { t: "Par quoi commences-tu ?", fort: true }],
      html: () => ENONCE([`Montrer que la fonction ${M("F", "F")} est dérivable sur ${M("I", "I")} et calculer ${M("F'(x)", "F′(x)")} pour tout ${M(D`x\in I`, "x ∈ I")}`]),
      pari: { ...VF([
        ["*f* est continue sur *I*", true, "Oui : c’est l’hypothèse du théorème, et elle porte sur *f*."],
        ["*F* est continue sur *I*", false, "Tu es parti de *F*. Sa continuité viendra du théorème : elle ne le prouve pas.", "Le théorème demande une hypothèse. Sur quelle fonction ?"],
        ["*f* est positive sur *I*", false, "Le signe de *f* donne les variations de *F*. Il ne prouve pas qu’elle est dérivable.", "Dans le théorème, demande-t-on le signe de *f* ?"]]),
        apres: { html: "<b>La copie.</b>" + COPIE([
          "*f* est continue à droite en 0 (<span class=\"nw\">question B-1-a</span>), et dérivable, donc continue, sur ]0 ; +∞[ (B-2-a) : *f* est continue sur *I*.",
          "Donc *f* a une primitive *G* sur *I*, et 1 est dans *I* : *F*(*x*) = *G*(1) − *G*(*x*).",
          "*F* est dérivable sur *I*, et *F*′(*x*) = −*f*(*x*)."]) } } },
    { cle: "bac-limite", beat: 7, scene: "aire", set: A("b22", { c1: 1, r1: 1, x4: 1, x5: 1, xb: 0.4 }), tag: "Sujet SM 2022", sujet: "justifier le passage à la limite",
      text: [`Question D-2-b, 0,5 point. On vient de trouver, pour *x* > 0, *F*(*x*) = 2${NB}ln${NB}2 − (1 + 1/*x*)${NB}ln(1 + *x*).`, { t: `Quelle phrase permet d’écrire ${I(0, 1, ft, "∫₀¹ f(t) dt")} = lim *F*(*x*) ?`, fort: true }],
      html: () => ENONCE([`Calculer ${M(D`\lim_{x\to0^+}F(x)`, "lim F(x) quand x → 0⁺")}, puis en déduire que : ${M(D`\int_0^1 f(t)dt=2\ln2-1`, "∫₀¹ f(t) dt = 2 ln 2 − 1")}`]),
      pari: { ...VF([
        ["*F* est continue en 0", true, "Oui : alors la limite de *F* en 0 est *F*(0), et *F*(0) est l’intégrale cherchée."],
        ["*F* est définie en 0", false, "Définie ne suffit pas : une fonction peut avoir une valeur en 0, et une autre limite.", "Une fonction peut-elle sauter en 0, tout en ayant une valeur ?"],
        ["*F* est décroissante sur *I*", false, "C’est vrai, mais cela donne seulement une limite, pas sa valeur.", "Quelle propriété relie la limite en 0 et la valeur en 0 ?"]]),
        reveal: [{ p: { xb: 0 }, d: 1800 }, { p: { x1: 1 }, d: 500 }],
        apres: { tex: [[D`\ln(1+x)+\frac{\ln(1+x)}{x}\to 0+1`, "ln(1 + x) + ln(1 + x)/x → 0 + 1"]], html: ix(`C’est (1 + 1/*x*)${NB}ln(1 + *x*), développé. Donc *F*(*x*) tend vers 2${NB}ln${NB}2 − 1. *F* est dérivable sur *I*, donc continue en 0 : l’intégrale vaut 2${NB}ln${NB}2 − 1.`) } } },
    { cle: "bac-aire", beat: 7, scene: "aire", set: A("b22", { k: "cm", c1: 1, r1: 1, x5: 1, xb: 0 }), tag: "Sujet SM 2022", ctl: "calc", sujet: "passer d’une intégrale à une aire en cm²",
      text: ["Question D-2-c, 0,5 point. Le repère est orthonormé, d’unité 2 cm. Sur [0 ; 1], *f* est positive.", { t: "Avec ln 2 ≈ 0,69315, calcule l’aire, au centième.", fort: true }],
      html: () => ENONCE([`Calculer en ${M("cm^2", "cm²")}, l’aire du domaine plan limité par la courbe ${M("(C)", "(C)")}, l’axe des abscisses, l’axe des ordonnées et la droite d’équation ${M("x=1", "x = 1")}`]) },
    { cle: "bac-deux", beat: 7, scene: "aire", set: A("b12", { c1: 1, r1: 1, x4: 1, xb: T.B12.x }), tag: "Sujet SM 2012", sujet: "dériver avec deux bornes",
      text: ["Session de rattrapage 2012, exercice 5, 0,75 point. Les deux bornes bougent.", { t: "Que vaut *F*′(*x*) ?", fort: true }],
      html: () => ENONCE([`On considère la fonction ${M("F", "F")} définie sur ${M(D`]0,+\infty[`, "]0, +∞[")} par : ${M(D`F(x)=\int_{\frac1x}^{x}\frac{\ln t}{1+t^2}dt`, "F(x) = ∫ de 1/x à x de ln t/(1 + t²) dt")}`, `Montrer que ${M("F", "F")} est dérivable sur ${M(D`]0,+\infty[`, "]0, +∞[")} et calculer ${M("F'(x)", "F′(x)")}`]),
      pari: { ...VF([
        ["0", true, "Oui : le bord du bas ajoute exactement l’opposé de ce qu’ajoute le bord du haut."],
        [M(D`\frac{2\ln x}{1+x^2}`, "2 ln x/(1 + x²)"), false, "Tu as perdu un signe. La dérivée de 1/*x* est −1/*x*², et la borne du bas apporte aussi un moins.", "Quelle est la dérivée de 1/*x* ? Et le signe de la borne du bas ?"],
        [M(D`\ln x`, "ln x"), false, "Tu as oublié de multiplier par la dérivée de 1/*x*.", "La borne 1/*x* n’est pas *x* : par quoi faut-il multiplier ?"]]),
        reveal: [{ p: { sn: 1, sp: 1, x1: 1 }, d: 800 }],
        apres: { tex: [[D`-\Big(\!-\frac1{x^2}\Big)\frac{\ln\frac1x}{1+\frac1{x^2}}=\frac{-\ln x}{x^2+1}`, "−(−1/x²) × ln(1/x)/(1 + 1/x²) = −ln x/(x² + 1)"]], html: ix("C’est ce qu’apporte le bas ; le haut apporte <span class=\"nw\">ln *x*/(1 + *x*²)</span>. Somme nulle, et *F*(1) = 0 : *F* est nulle partout, c’est la question suivante. <b>Pourquoi dérivable ?</b> ln *t*/(1 + *t*²) est continue sur ]0 ; +∞[, et les bornes *x* et 1/*x* y restent, dérivables.") } } },
    { cle: "seul-erreur", beat: 7, scene: "aire", set: A("enig", { t: "Bac 2024, session normale", c1: 1, r1: 1, xb: 1 }), tag: "Sujet SM 2024", sujet: "relire une copie sur F",
      text: ["Exercice 2, question 1-a, 0,5 point. Voici une copie. Une ligne est fausse.", { t: "Laquelle ?", fort: true }],
      html: () => ENONCE([`Soit ${M("F", "F")} la fonction numérique définie sur l’intervalle ${M("[0;1]", "[0;1]")} par : ${M(D`F(x)=\int_0^x e^{t^2}dt`, "F(x) = ∫₀ˣ e^{t²} dt")}`, `Montrer que ${M("F", "F")} est continue, strictement croissante sur ${M("[0;1]", "[0;1]")}`])
        + COPIE(["*t* ↦ e^{*t*²} est continue sur [0 ; 1].", "Donc *F* est dérivable et *F*′(*x*) = 2*x* e^{*x*²}.", "*F* est dérivable, donc continue sur [0 ; 1].", "*F*′ > 0 sur ]0 ; 1], donc *F* est strictement croissante."]),
      pari: { fixe: true, ...VF([
        ["la ligne 1", false, "La ligne 1 est juste : c’est une fonction composée de fonctions continues.", "e^{*t*²} a-t-elle un trou entre 0 et 1 ?"],
        ["la ligne 2", true, "Oui : 2*x* e^{*x*²} est la dérivée de e^{*x*²}. Celle de *F* est e^{*x*²}."],
        ["la ligne 3", false, "La ligne 3 est juste : une fonction dérivable est continue.", "Une fonction dérivable peut-elle avoir un saut ?"],
        ["la ligne 4", false, "La ligne 4 raisonne bien : une dérivée positive, nulle au plus en un point, donne une fonction strictement croissante.", "Une dérivée positive, que dit-elle des variations ?"]]),
        apres: { html: ix("La bonne ligne : *F*′(*x*) = e^{*x*²} > 0. La question suivante en découle : *F* est continue et strictement croissante sur [0 ; 1], donc c’est une bijection de [0 ; 1] vers [*F*(0) ; *F*(1)] = [0 ; β], avec β = *F*(1).") } } },
    { cle: "seul-change", beat: 7, scene: "aire", set: A("b25", { c1: 1, r1: 1, x1: 1 }), tag: "Sujet SM 2025", sujet: "changer de variable sans aide",
      text: [`Bac 2025, session normale, 0,25 point. On pose *t* = e^{*x*} dans ${I(0, D`\frac12`, D`\frac{e^x}{e^{2x}+e}dx`, "∫₀^{1/2} eˣ/(e²ˣ + e) dx")}.`, { t: "Qu’obtient-on ?", fort: true }],
      pari: { ...VF([
        [I(1, D`\sqrt e`, D`\frac{dt}{t^2+e}`, "∫ de 1 à √e de dt/(t² + e)"), true, "Oui : les bornes deviennent e⁰ = 1 et e^{1/2} = √e, et e^{*x*} d*x* devient d*t*."],
        [I(0, D`\frac12`, D`\frac{dt}{t^2+e}`, "∫ de 0 à 1/2 de dt/(t² + e)"), false, "Tu as gardé les bornes de *x*.", "Si *x* = 0, combien vaut *t* ?"],
        [I(1, D`\sqrt e`, D`\frac{t\,dt}{t^2+e}`, "∫ de 1 à √e de t dt/(t² + e)"), false, "Tu as compté e^{*x*} deux fois : il est déjà dans d*t*.", "Le bloc e^{*x*} d*x* devient quoi, exactement ?"]]),
        reveal: [{ p: { c2: 1, r2: 1, x2: 1, x3: 1, x4: 1 }, d: 1200 }],
        apres: { html: "Le sujet, question I-5-a :" + ENONCE([`En effectuant le changement de variables : ${M("t=e^x", "t = eˣ")}, montrer que : ${M(D`\int_0^{\frac12}f(x)dx=\int_1^{\sqrt e}\frac{dt}{t^2+e}`, "∫₀^{1/2} f(x) dx = ∫ de 1 à √e de dt/(t² + e)")}`]) } } },
    { cle: "seul-arctan", beat: 7, scene: "aire", set: A("b25", { s: "la courbe de 1/(*t*² + e)", c2: 1, r2: 1, x2: 1 }), tag: "Sujet SM 2025", sujet: "trouver une primitive avec arctan",
      text: ["La suite vaut 0,5 point. Tu connais une primitive de 1/(*t*² + 1) : c’est arctan *t*.", { t: `Quelle est une primitive de ${M(D`\frac1{t^2+e}`, "1/(t² + e)")} ?`, fort: true }],
      pari: { ...VF([
        [M(D`\frac1{\sqrt e}\arctan\frac t{\sqrt e}`, "(1/√e) arctan(t/√e)"), true, "Oui : en la dérivant, on retrouve 1/(*t*² + e)."],
        [M(D`\sqrt e\,\arctan\frac t{\sqrt e}`, "√e arctan(t/√e)"), false, "Tu as multiplié au lieu de diviser. En dérivant, tu trouves e/(*t*² + e).", "Dérive ta réponse : quel facteur trouves-tu en haut ?"],
        [M(D`\frac1e\,\arctan\frac t{\sqrt e}`, "(1/e) arctan(t/√e)"), false, "Tu as divisé par e, sans compter la dérivée de *t*/√e, qui vaut 1/√e.", "Dérive ta réponse, sans oublier la dérivée de *t*/√e."]]),
        reveal: [{ p: { x4: 1 }, d: 500 }],
        apres: { tex: [[D`\Big[\tfrac1{\sqrt e}\arctan\tfrac t{\sqrt e}\Big]_1^{\sqrt e}=\tfrac1{\sqrt e}\Big(\tfrac\pi4-\arctan\tfrac1{\sqrt e}\Big)`, "[(1/√e) arctan(t/√e)] de 1 à √e = (1/√e)(π/4 − arctan(1/√e))"]],
          html: ix("Pour *x* > 0, arctan *x* + arctan(1/*x*) a une dérivée nulle : elle est constante, et vaut π/2 (prends *x* = 1). Donc <span class=\"nw\">arctan(1/√e)</span> = π/2 − arctan √e, et on arrive au résultat du sujet :") + ENONCE([M(D`\int_0^{\frac12}f(x)dx=\frac{1}{\sqrt e}\left(\arctan(\sqrt e)-\frac\pi4\right)`, "∫₀^{1/2} f(x) dx = (1/√e)(arctan(√e) − π/4)")]) } } },
    { cle: "bac-redige", beat: 7, scene: "aire", set: A("b17", { c1: 1, r1: 1 }), tag: "Sujet SM 2017", sujet: "rédiger la continuité de F et une intégrale au bout",
      text: ["Bac 2017, session normale, exercice 4. À toi d’écrire, sur papier.", "Deux résultats du sujet te sont donnés : la partie 1, et la question 2-b."],
      html: () => `<p>${M("f(0)=0", "f(0) = 0")} et, pour ${M("x>0", "x > 0")}, ${M(D`f(x)=\Big(1+\frac1x\Big)e^{-\frac1x}`, "f(x) = (1 + 1/x)e^{−1/x}")}. Partie 1 : ${M("f", "f")} est continue à droite en 0 et dérivable sur ${M(D`]0,+\infty[`, "]0, +∞[")}. Question 2-b : pour ${M("x>0", "x > 0")}, ${M(D`F(x)=e^{-1}-xe^{-\frac1x}`, "F(x) = e⁻¹ − x e^{−1/x}")}.</p>` + ENONCE([
        `On considère la fonction numérique ${M("F", "F")} définie sur ${M(D`[0,+\infty[`, "[0, +∞[")} par : ${M(D`F(x)=\int_x^1 f(t)dt`, "F(x) = ∫ₓ¹ f(t) dt")}`,
        `1. (0,25) Montrer que la fonction ${M("F", "F")} est continue sur l’intervalle ${M(D`[0,+\infty[`, "[0, +∞[")}`,
        `2. c) (0,5) Montrer que : ${M(D`\int_0^1 f(t)dt=e^{-1}`, "∫₀¹ f(t) dt = e⁻¹")}`]),
      redige: {
        sur: 0.75, consigne: "Prends une feuille. Écris la question 1, puis la question 2-c. Ensuite, on compare.",
        indices: [ix("Question 1 : le théorème demande une hypothèse sur *f*. La partie 1 te la donne, en deux morceaux."), ix("Question 2-c : la formule de 2-b vaut pour *x* > 0 seulement. Quelle propriété de *F*, prouvée à la question 1, permet d’aller jusqu’à 0 ?")],
        lignes: [
          { t: ix("J’ai écrit que *f* est continue sur [0 ; +∞[ (continue à droite en 0, dérivable donc continue ailleurs), donc que *F* est dérivable, donc continue sur [0 ; +∞[."), p: 0.25 },
          { t: ix(`J’ai écrit que ${I(0, 1, ft, "∫₀¹ f(t) dt")} = *F*(0) = lim *F*(*x*) en 0^{+}, <b>parce que *F* est continue en 0</b>.`), p: 0.25 },
          { t: ix(`J’ai justifié la limite : quand *x* tend vers 0^{+}, −1/*x* tend vers −∞, donc ${M(D`xe^{-\frac1x}`, "x e^{−1/x}")} tend vers 0, et il reste e^{−1}.`), p: 0.25 },
        ],
        note: ix("Pour la question 1, passer par une primitive *G* de *f*, avec *F*(*x*) = *G*(1) − *G*(*x*), vaut autant. Le sujet donne 0,25 et 0,5 point ; le partage ligne par ligne est le nôtre."),
      } },

    /* ===== 8. bilan ===== */
    { cle: "q1", beat: 8, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "la borne x² en bas",
      text: ["Deux copies à juger, pour finir. Dans la première, *f* est continue sur ℝ.", { t: "Que manque-t-il à *K*′(*x*) ?", fort: true }],
      verifie: { label: "Réponds", ...VF([
        ["le facteur 2*x*", true, "Oui : la borne *x*² avance à la vitesse 2*x*."],
        ["le terme *f*(3)", false, "La borne 3 ne bouge pas : elle n’apporte rien à la dérivée.", "Quand *x* change, la borne 3 bouge-t-elle ?"],
        ["il ne manque rien", false, "Tu as accepté la copie. Mais la borne est *x*², pas *x*.", "La borne est *x*². Que vaut sa dérivée ?"]]),
        reveal: [{ p: { rv: 2 }, d: 1200 }] } },
    { cle: "q2", beat: 8, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "l’intégrale au bout du domaine",
      text: ["*F*(*x*) est l’intégrale de *f*, de *x* à 1. La formule est donnée pour *x* dans ]0 ; 1].", { t: "Que vaut l’intégrale de 0 à 1 ?", fort: true }],
      verifie: { label: "Réponds", ...VF([
        ["e² − 3", true, "Oui : *F* est continue en 0, et (e^{2*x*} − 1)/*x* tend vers 2."],
        ["e² − 1", false, "Tu as effacé le terme en *x*. Il ne tend pas vers 0.", "Calcule (e^{2*x*} − 1)/*x* pour *x* = 0,01. Est-ce proche de 0 ?"],
        ["elle n’existe pas", false, "C’est la formule qui n’existe pas en 0. *f* est continue sur [0 ; 1], donc l’intégrale existe.", "*f* est continue sur [0 ; 1]. A-t-elle une intégrale ?"]]),
        reveal: [{ p: { rv: 2 }, d: 1200 }] } },
    { cle: "fin", beat: 8, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2800, w: 300 }],
      text: ["Des bornes comme 2*x*, 3*x* ou *x*² sont déjà tombées au bac : 2010, 2013, 2015. Tu sais les traiter."],
      html: () => `<div class="is-fin-tel">${FIN.map(([a, b]) => `<p><b>${ix(a)}</b><br>${ix(b)}</p>`).join("")}</div>${profileHTML()}` },
  ];
  /* Quand la figure change, tout l’état de l’étape se pose dès la première image. En glissant, les étiquettes qu’un calcul ou
     une révélation avait allumées s’éteignaient sur la figure neuve, avec son contenu : la réponse se lisait une demi-seconde
     avant la question. Seul `pas` glisse encore : le noyau range les textes une fois la scène à sa hauteur, comme ailleurs. */
  const FIG = { aire: ["f", "k", "t"], quiz: ["qi"] };
  STEPS.forEach((st, i) => {
    const cles = FIG[st.scene];
    if (cles) {
      let calcule = [];
      st.set = { ...st.set, pas: i };
      Object.defineProperty(st, "efface", { set(v) { calcule = v; }, get: () => (cles.some((c) => scenes[st.scene].p[c] !== st.base[c]) ? Object.keys(st.base).filter((c) => c !== "pas") : calcule) });
    }
    st.text = st.text.map((t) => (typeof t === "string" ? ix(t) : { ...t, t: ix(t.t) }));
    if (st.ctl === "calc") { st.needLabel = "Calcule d’abord"; st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok); }
  });

  const mots = {
    primitive: { t: "primitive", d: "Une primitive de *f* est une fonction *G* dont la dérivée est *f*. Toute fonction continue sur un intervalle en a." },
    muette: { t: "variable muette", d: "La lettre écrite dans l’intégrale. Elle parcourt l’intervalle entre les bornes, puis disparaît du résultat : on peut la remplacer par une autre lettre." },
    borne: { t: "borne variable", d: "Une borne de l’intégrale qui dépend de *x*. Quand *x* change, la région change, et l’intégrale devient une fonction de *x*." },
    changement: { t: "changement de variable", d: "On remplace *x* par une nouvelle lettre, *t* = *u*(*x*). Trois choses changent ensemble : les bornes, d*x*, et la fonction." },
  };
  Object.values(mots).forEach((m) => { m.d = ix(m.d); });

  /* ---------- les calculs que l'élève tape : la valeur, le calcul montré ensuite, les erreurs reconnues à leur résultat ---------- */
  S.calc = {};
  const CALC = {
    savoir: { nom: M(D`\int_0^2 f(t)\,dt`, "∫₀² f(t) dt"), ex: "1,5", val: 2, rel: 0.001, p: {},
      bon: "*G*(2) − *G*(0) = 5 − 3 = <b>2</b>. La valeur en haut moins la valeur en bas.",
      pieges: [[5, "Tu as gardé *G*(2) seul. Il faut retirer *G*(0), qui n’est pas nul ici."], [8, "Tu as ajouté les deux valeurs. On retranche celle du bas."], [-2, "Tu as retranché dans l’autre sens. C’est la borne du haut d’abord."]],
      sinon: "Ce n’est pas la bonne valeur. *G*(borne du haut) moins *G*(borne du bas)." },
    "savoir-composee": { nom: "<i>h</i>′(2)", ex: "1,5", val: 0.8, rel: 0.002, p: {},
      bon: "*h*′(*x*) = 2*x*/(1 + *x*²), donc *h*′(2) = 4/5 = <b>0,8</b>.",
      pieges: [[0.2, "Tu as oublié de multiplier par la dérivée de 1 + *x*², qui est 2*x*."], [4, "Tu as gardé 2*x*, sans diviser par 1 + *x*²."], [Math.log(5), "C’est *h*(2). On demande la dérivée."]],
      sinon: "Ce n’est pas la bonne valeur. La dérivée de ln *u* est *u*′/*u*, avec *u* = 1 + *x*²." },
    signe: { nom: "<i>F</i>(4)", ex: "1,5", val: T.SIG.v, rel: 0.001, p: { x2: 1, x3: 1, c2: 1, p1: 1 },
      bon: `Sous l’axe : 3 × 3/2 = ${fr(T.SIG.neg, 1)}, compté en moins. Au-dessus : 1 × 1/2 = ${fr(T.SIG.pos, 1)}. *F*(4) = −${fr(T.SIG.neg, 1)} + ${fr(T.SIG.pos, 1)} = <b>−4</b>.`,
      pieges: [[1, "C’est *f*(4), la hauteur de la courbe. On cherche une aire comptée avec son signe."], [5, "Tu as tout compté en plus. Le triangle sous l’axe compte en moins."], [4, "Les bons triangles. Mais lequel compte en moins ?"], [-4.5, "Tu as seulement le triangle sous l’axe. Ajoute celui de droite."], [4.5, "C’est l’aire d’un seul triangle, et il est sous l’axe."], [0.5, "Tu as seulement le petit triangle de droite."], [-8, "Tu as oublié de diviser par 2 l’aire des triangles."]],
      sinon: "Ce n’est pas la bonne valeur. L’aire d’un triangle est base × hauteur/2 ; sous l’axe, elle compte en moins." },
    formule: { nom: "<i>H</i>′(2)", ex: "1,5", val: T.RAC.v, rel: 0.002, p: { l3: 1, x1: 1 },
      bon: `*H*′(*x*) = 2*x* √(9 + *x*⁴). En 2, la borne est 4, la hauteur √25 = 5, et 2*x* = 4 : 4 × 5 = <b>20</b>. En général, si *f* est continue sur un intervalle *J* qui contient *a*, et si *u* est dérivable sur *I*, à valeurs dans *J* : ${M(D`\Big(\int_a^{u(x)}f(t)\,dt\Big)'=u'(x)\,f(u(x))`, "(∫ de a à u(x) de f)′ = u′(x) f(u(x))")}.`,
      pieges: [[T.RAC.haut, "C’est la hauteur en 4. Multiplie-la par la dérivée de *x*², prise en 2."], [T.RAC.enX, "Tu as lu la hauteur en 2. La borne est *x*², donc 4."], [Math.sqrt(13), "Tu as lu la hauteur en 2, et oublié la dérivée de *x*²."], [10, "Tu as multiplié par 2. La dérivée de *x*², prise en 2, vaut 4."]],
      sinon: "Ce n’est pas la bonne valeur. Dérivée de la borne en 2, fois hauteur de la courbe à la borne." },
    "valeur-bout": { env: true, nom: M(D`\int_0^1 f(t)\,dt`, "∫₀¹ f(t) dt"), ex: "1,5", val: T.BOUT.v, rel: 0.004, p: { xb: 0, c2: 1, p1: 1, x3: 1 },
      bon: `*F* est continue en 0, donc *F*(0) est la limite de *F*(*x*). Or (e^{*x*} − 1)/*x* tend vers 1. On trouve (e − 1) − 1 = e − 2 ≈ <b>${fr(T.BOUT.v, 3)}</b>. La formule s’arrête en 0, pas *F*.`,
      pieges: [[T.BOUT.efface, "Tu as effacé (e^{*x*} − 1)/*x*. En 0, ce terme ne tend pas vers 0 : c’est une limite connue."], [0.71, "La méthode est bonne. Garde trois décimales.", 1], [0.7, "La méthode est bonne. Garde trois décimales.", 1]],
      sinon: "Ce n’est pas la bonne valeur. Cherche la limite de (e^{*x*} − 1)/*x* quand *x* tend vers 0." },
    "bac-aire": { nom: "Aire", unite: "cm²", ex: "2,5", val: T.B22.cm2, rel: 0.004, p: { x1: 1 },
      bon: `L’intégrale vaut 2 ln 2 − 1 ≈ ${fr(T.B22.ua, 3)} unité d’aire. Une unité d’aire est un carré de 2 cm de côté : 4 cm². Donc 4(2 ln 2 − 1) ≈ <b>${fr(T.B22.cm2, 2)} cm²</b>. *f* est positive sur [0 ; 1] : elle décroît, et *f*(1) = 1 − ln 2 > 0.`,
      pieges: [[T.B22.ua, "C’est l’intégrale, en unités d’aire. Combien de cm² dans un carré de 2 cm de côté ?"], [2 * T.B22.ua, "Tu as multiplié par 2. Une unité d’aire est un carré : 2 cm sur 2 cm."], [1.5, "La méthode est bonne. Garde deux décimales.", 1]],
      sinon: "Ce n’est pas la bonne valeur. L’intégrale 2 ln 2 − 1, puis la conversion en cm²." },
  };
  const mef = (s) => ctx.html(ix(s));
  const montre = (K) => (Number.isInteger(K.val) ? ent(K.val) : K.val === 0.8 ? "0,8" : fr(K.val, K.unite ? 2 : 3));
  const CTL = {
    calc: {
      html: (st) => { const K = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${K.nom} ${K.unite || K.env ? "≈" : "="}</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${K.ex}">${K.unite ? `<span class="unite">${K.unite}</span>` : ""}</label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><div class="ctl-note" id="cfb" aria-live="polite"></div>${st.saut ? SAUT : ""}`; },
      init(st) {
        const K = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 }), inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
        const dire = (h) => { fb.innerHTML = h; ctx.renderMath(fb); };
        const fini = () => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); Object.assign(sc.p, K.p); sc.render(); ctx.majNav(); };
        if (c.ok) { inp.value = c.val || montre(K); dire(mef(K.bon)); fini();
          // revue, l’étape se pose sur l’état de départ juste après : le résultat déjà trouvé revient sur la figure
          queueMicrotask(() => { if (ctx.etape() === st) { Object.assign(sc.p, st.base, K.p); sc.render(); } }); }
        inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
        const tester = () => {
          const v = lireNombre(inp.value.replace(/^[^=≈]*[=≈]/, "").replace(/\s*cm\s*(²|2|\^2)?\s*$/i, "").replace(/\.\s*$/, "").trim()), rel = K.rel;
          if (!Number.isFinite(v)) { dire(`Écris un nombre décimal, par exemple ${K.ex}.`); return; }
          if (proche(v, K.val, { rel })) { c.ok = true; c.val = inp.value; ctx.memoriser(); dire(`Oui. ${mef(K.bon)}`); fini(); $("#next").focus(); }
          else {
            const p = K.pieges.find(([x]) => proche(v, x, { rel: Math.max(rel, 0.01) }));
            if (p && p[2]) dire(mef(p[1]));
            else { c.essais++; ctx.memoriser(); dire(`<b>Pas tout à fait.</b> ${mef(p ? p[1] : K.sinon)}`); }
          }
          ctx.voir(fb);
        };
        ok.addEventListener("click", tester);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
        voir.addEventListener("click", () => { c.ok = c.vu = true; inp.value = montre(K); ctx.memoriser(); dire(mef(K.bon)); fini(); ctx.voir(fb); $("#next").focus(); });
      },
    },
  };

  /* ---------- fin de séance ---------- */
  const seul = (k) => { const c = S.calc[k]; return c && c.ok ? !c.vu && !c.essais : null; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const L = [
      [() => ctx.juste("etude"), "étudier <i>F</i> sans la calculer : exercices 1 et 4"],
      [() => seul("formule"), "une borne <i>u</i>(<i>x</i>) : exercice 2"],
      [() => ctx.juste("rappel"), "la borne du bas, et deux bornes : exercice 3"],
      [() => seul("valeur-bout"), "l’intégrale au bout du domaine : exercice 5"],
      [() => ctx.juste("infini-compare"), "une limite à l’infini : exercice 6"],
      [() => ctx.juste("change-dt"), "changer de variable : exercice 7"],
      [() => ctx.juste("bac-geste"), "rédiger : exercice 8"],
    ];
    const cal = Object.keys(CALC).map(seul).filter((x) => x != null), nc = cal.filter(Boolean).length;
    const calculs = cal.length ? ` Calculs réussis du premier coup : ${nc} sur ${cal.length}.` : "";
    const rows = L.map(([f, t]) => { const ok = f(); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${t}</li>`; }).join("");
    return `<p class="res">${phrase}${calculs}</p><a class="lien-exos" href="/pilote/integrales-sm/exercices">Faire les exercices →</a><details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`;
  }

  /* un bouton « Passer à la suite », et le curseur proposé après la réponse (la borne x, la largeur h) */
  const surSaut = (e) => { const b = e.target.closest && e.target.closest("[data-aller]"); if (!b || !root.contains(b)) return; const i = STEPS.findIndex((s) => s.cle === b.dataset.aller); if (i >= 0) { e.preventDefault(); ctx.aller(i); } };
  const surCurseur = (e) => { const r = e.target; if (!r || !r.dataset || !r.dataset.curseur) return; ctx.stop(); scenes.aire.p[r.dataset.curseur] = +r.value; scenes.aire.render(); };
  root.addEventListener("click", surSaut);
  root.addEventListener("input", surCurseur);

  return {
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, ix(t)])),
    etat: () => ({ calc: S.calc }),
    retablir(o) { S.calc = (o && o.calc) || {}; },
    reset() { S.calc = {}; },
    plain: (s) => s.replace(/\+∞/g, " plus l’infini").replace(/≤/g, " inférieur ou égal à ").replace(/≥/g, " supérieur ou égal à ").replace(/∫/g, " intégrale ").replace(/≈/g, " environ égal à ").replace(/π/g, " pi "),
    demonter() { root.removeEventListener("click", surSaut); root.removeEventListener("input", surCurseur); },
  };
});
}
