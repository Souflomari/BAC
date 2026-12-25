/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L'atome et la mécanique de Newton », V3 (plan : docs/refonte/specs/atome.md).
 *
 * Six parties, 30 écrans : l'énigme (la lampe à hydrogène), ce qu'il faut savoir, l'atome comme un système solaire, ce que disent
 * les raies, le bac (PC 2015 N, SM 2013 R, SM 2017 N), le bilan. Filières SM et PC, même parcours.
 *
 * Suite de « noyaux » (électronvolt, diagramme d'énergie) et de « lumiere » (c = λ·ν, prisme). Les scènes vivent dans
 * atome-scenes-{a,b}.js, les données sourcées et les calculs dans atome-outils.js : AUCUN nombre affiché n'est écrit à la main ici.
 * Quand le sujet dit « calculer », l'élève tape sa valeur (`ctl: 'calc'`, modèle : radioactivite-moteur.js).
 *
 * Écriture des textes : *x* italique, _{…} indice, ^{…} exposant, ν (rendu dans la police des formules).
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./atome-autrement";
import { lireNombre, proche } from "./exercices/nombre";
import { fr, sciF, outilsMvt, nm, FORCES, NIV, D32, D42, MONTEE, P15, S13, S17 } from "./atome-outils";
import { scenesA } from "./atome-scenes-a";
import { scenesB } from "./atome-scenes-b";

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const tx = String.raw;
  const O = outilsMvt(ctx);

  /* ---------- les nombres du texte, tous calculés ---------- */
  const n0 = (x) => fr(nm(x), 0);                                    // une longueur d'onde, en nm
  const ev = (x, d = 2) => `${fr(x, d)} eV`;
  const pts = (b) => fr(b, (b * 4) % 2 ? 2 : b % 1 ? 1 : 0);
  const E1 = NIV[0].t, E2 = NIV[1].t, E3 = NIV[2].t, E6 = NIV[5].t;

  const FIN = [
    ["*F* = *G*·*m*·*m*′/*r*² ; *F* = *k*·*e*²/*r*²", "même forme ; dans l’atome, on néglige la gravitation"],
    ["Newton : toute distance, donc toute énergie", "la mécanique de Newton n’explique pas l’atome"],
    ["L’énergie de l’atome est quantifiée", "elle ne prend que certaines valeurs : les niveaux"],
    ["Δ*E* = *h*·ν = *h*·*c*/*λ*", "Δ*E* en joules, *λ* en mètres"],
    ["Descendre : émettre. Monter : absorber", "d’un niveau à un autre, il faut l’énergie exacte"],
    ["Une raie, une transition", "raies brillantes et raies sombres, aux mêmes places"],
  ];

  scenesA(ctx, O);
  scenesB(ctx, O, FIN);

  /* ---------- écritures pour le panneau ---------- */
  const conv = (p) => p
    .replace(/_(?!\{)([A-Za-z0-9]+)/g, "_{$1}")
    .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/ν/g, "<i class=\"nu\">ν</i>");
  const ix = (s) => (typeof s !== "string" ? s : s
    .split(/(<[^>]+>|\[\[[^\]]*\]\])/)
    .map((p, i) => (i % 2 ? p : conv(p)))
    .join(""));

  const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: ix(x), fb: ix(fb), juste: !!j, vrai: !!j })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), indice: ix(indice) })) });

  /* l'état complet de chaque jeu : la scène garde ses paramètres d'une étape à l'autre, on les pose donc tous */
  const P = (o) => ({ tit: "", sub: "", app: 0, Ag: "vide", Ak: 0, At: "", Bo: 0, Bg: "vide", Bk: 0, Bt: "", lam: "H", fl: 0, ...o });
  const M = (dec, o) => ({ dec, tit: "", sub: "", n1: "", n2: "", kr: 1, dbl: 0, fo: 0, sens: 1, l1: "", l2: "", kt: 0, av: 0, rr: 0, ...o });
  const N = (jeu, o) => ({ jeu, tit: "", sub: "", lv: 7, v: 1, ze: 1, fl: "", kf: 0, ac: -1, ph: "", kp: 0, bd: 0, bg: "vide", bk: 0, ba: -1, pa: 0, pb: 0, pk: 0, ...o });
  const ECH = "hauteurs non à l’échelle";
  const pcs = "Sujet PC", sms = "Tombé en SM";
  const passer = (vers) => `<button type="button" class="ctl-btn alt saut" data-aller="${vers}">Passer à la suite →</button>`;

  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "L’atome, un petit système solaire ?", court: "Newton" },
    { name: "Ce que disent les couleurs", court: "Niveaux" },
    { name: "Au bac", court: "Au bac" },
    { name: "Retour et bilan", court: "Bilan" },
  ];

  const STEPS = [

    /* ===== 0. L'énigme ===== */
    { cle: "raies-pari", beat: 0, scene: "prisme", set: P({ app: 1, Ag: "plein", Ak: 1, At: "lampe à filament", Bo: 1, Bg: "raies", Bt: "lampe à hydrogène", tit: "Deux lampes, un prisme", sub: "l’écran, vu de face" }),
      text: ["Une lampe à filament éclaire un prisme. Sur l’écran, on voit toutes les couleurs, du violet au rouge, sans trou.", "On la remplace par une lampe remplie d’hydrogène."],
      pari: {
        label: "Sur l’écran, on voit maintenant…", tranche: "retour",
        reveal: [{ p: { Bk: 1 }, d: 1400, w: 300 }],
        ...BET([
          ["la même bande, mais moins vive", "Non : presque toute la bande a disparu. Tu sauras pourquoi à la fin de la leçon."],
          ["une seule couleur, assez large", "Non : il y a plusieurs couleurs, et chacune est un trait fin. Tu sauras pourquoi à la fin de la leçon."],
          ["quelques traits fins, espacés", "C’est bien cela. Reste à savoir pourquoi.", 1],
        ]),
        apres: { html: "<p>Sur la figure, une zone pleine reçoit de la lumière, une zone vide n’en reçoit pas.</p><p>On voit quatre traits, toujours aux mêmes places. On les appelle des [[raies]].</p>" },
      } },

    /* ===== 1. Ce qu'il faut savoir ===== */
    { cle: "sav-gravite", beat: 1, scene: "mobile", set: M("paire", { n1: "*m*", n2: "*m*′", tit: "Deux corps", sub: "à la distance *r*" }), sujet: "la force de gravitation",
      html: () => passer("coulomb"),
      text: ["Deux corps s’attirent, parce qu’ils ont une masse. C’est la gravitation. Elle faiblit vite quand ils s’éloignent.", "*G* est une constante."],
      verifie: {
        label: "Cette force vaut…",
        reveal: [{ p: { fo: 1 }, d: 900 }],
        ...VF([
          ["*G*·*m*·*m*′/*r*²", true, "Oui : le produit des masses, divisé par le carré de la distance."],
          ["*G*·*m*·*m*′/*r*", false, "La distance est au carré : si elle double, la force est divisée par quatre.", "Quelle puissance de *r* fait faiblir la force le plus vite ?"],
          ["*G*·(*m* + *m*′)/*r*²", false, "Les masses se multiplient. Avec *m*′ = 0, cette formule donnerait encore une force.", "Que doit valoir la force si l’une des masses est nulle ?"],
        ]),
      } },
    { cle: "sav-lumiere", beat: 1, scene: "prisme", set: P({ Ag: "plein", Ak: 1, tit: "Les couleurs de la lumière", sub: "du violet au rouge" }), sujet: "longueur d’onde et fréquence d’une lumière",
      html: () => passer("coulomb"),
      text: ["Chaque couleur a sa longueur d’onde *λ* et sa fréquence ν. Dans le vide, *λ* = *c*/ν, où *c* est la célérité de la lumière.", "Le visible va d’environ 400 nm, côté violet, à 800 nm, côté rouge."],
      verifie: {
        label: "Comparée à une lumière rouge, une lumière bleue a…",
        ...VF([
          ["*λ* plus grande, ν plus petite", false, "C’est le rouge qui a la plus grande longueur d’onde.", "De quel côté de la bande se trouve le bleu ?"],
          ["*λ* plus petite, ν plus grande", true, "Oui : *c* ne change pas, donc quand *λ* diminue, ν augmente."],
          ["*λ* plus petite, ν plus petite", false, "Leur produit vaut toujours *c* : elles ne diminuent pas ensemble.", "Dans *λ*·ν = *c*, que fait ν quand *λ* diminue ?"],
        ]),
      } },

    /* ===== 2. L'atome comme un petit système solaire ===== */
    { cle: "coulomb", beat: 2, scene: "mobile", set: M("paire", { n1: "−*e*", n2: "−*e*", sens: -1, tit: "Deux électrons", sub: "à la distance *r*" }), sujet: "la force électrostatique",
      text: ["Entre deux charges aussi, il y a une force. Son expression ressemble à celle de la gravitation : les charges remplacent les masses, et une constante *k* remplace *G*.", "Chaque électron porte la charge −*e*."],
      pari: {
        label: "Entre deux électrons, la force vaut…",
        reveal: [{ p: { fo: 1 }, d: 900 }],
        ...VF([
          ["*k*·*e*²/*r*² : ils s’attirent", false, "L’expression est juste. Mais deux charges de même signe se repoussent.", "Les deux charges ont-elles le même signe ?"],
          ["*k*·*e*²/*r* : ils se repoussent", false, "Le sens est juste. Mais la distance est au carré, comme pour la gravitation.", "Reprends la formule de la gravitation. Que devient *r* ?"],
          ["*k*·*e*²/*r*² : ils se repoussent", true, "Oui : même forme que la gravitation, mais deux charges de même signe se repoussent."],
        ]),
        apres: { html: "<p>C’est la loi de Coulomb. Pour deux charges *q* et *q*′ : *F* = *k*·|*q*·*q*′|/*r*². De signes contraires, elles s’attirent. La gravitation, elle, attire toujours.</p>" },
      } },
    { cle: "rapport-forces", beat: 2, scene: "mobile", set: M("paire", { n1: "proton", n2: "électron", l1: `force électrique : ${sciF(FORCES.Fe, 1)} N`, l2: `gravitation : ${sciF(FORCES.Fg, 1)} N`, tit: "L’atome d’hydrogène", sub: `à ${sciF(FORCES.r, 1)} m l’un de l’autre` }),
      text: ["Un atome d’hydrogène contient un proton et un électron. Les deux forces les attirent l’un vers l’autre."],
      pari: {
        label: "La force électrique est plus grande que la gravitation, environ…",
        reveal: [{ p: { fo: 1 }, d: 700 }, { p: { kt: 1 }, d: 700 }],
        ...BET([
          ["10^{9} fois", "Un milliard de fois : c’est encore très loin du compte."],
          ["10^{39} fois", "Oui : un 1 suivi de 39 zéros.", 1],
          ["10^{19} fois", "C’est énorme, et pourtant bien trop peu."],
        ]),
        apres: { html: "<p>À l’échelle de la figure, la flèche de la gravitation serait invisible.</p><p>Dans l’atome, on néglige donc la gravitation.</p>" },
      } },
    { cle: "rapport-r", beat: 2, scene: "mobile", set: M("paire", { dbl: 1, fo: 1, n1: "proton", n2: "électron", l1: "force électrique : divisée par 4", l2: "gravitation : divisée par 4", tit: "On éloigne l’électron", sub: "la flèche : la force électrique" }), sujet: "comment les deux forces dépendent de la distance",
      text: ["L’électron s’éloigne : sa distance au proton double. Les deux forces changent.", "Compare *k*·*e*²/*r*² et *G*·*m*·*m*′/*r*²."],
      pari: {
        label: "Le rapport de la force électrique à la gravitation est…",
        reveal: [{ p: { kr: 2 }, d: 1500 }, { p: { kt: 1 }, d: 600 }],
        ...VF([
          ["divisé par quatre", false, "Chaque force est divisée par quatre. Mais on demande leur rapport.", "Écris la fraction : *r*² est-il en haut, en bas, ou aux deux ?"],
          ["inchangé", true, "Oui : *r*² est dans les deux forces, il se simplifie."],
          ["divisé par deux", false, "La distance double, mais aucune des deux forces n’est divisée par deux.", "Par combien chaque force est-elle divisée ?"],
        ]),
        apres: { html: "<p>On peut donc négliger la gravitation dans l’atome, à toute distance.</p>" },
      } },
    { cle: "satellite", beat: 2, scene: "mobile", set: M("sat", { tit: "Deux satellites de la Terre", sub: "sur deux orbites circulaires" }), sujet: "la vitesse d’un satellite selon sa distance",
      text: ["Un satellite tourne en cercle autour de la Terre, de masse *M*. La gravitation le retient. *r* est sa distance au centre de la Terre, *v* sa vitesse. Écris la deuxième loi de Newton, vers le centre."],
      deriv: [
        { tex: tx`G\,\dfrac{M\,m}{r^2}=m\,\dfrac{v^2}{r}`, alt: "G·M·m/r² = m·v²/r", r: "la force = la masse × l’accélération" },
        { tex: tx`v=\sqrt{\dfrac{G\,M}{r}}`, alt: "v = √(G·M/r)", r: "on isole *v* ; *m* se simplifie" },
      ],
      pari: {
        label: "Un satellite plus loin de la Terre tourne…",
        reveal: [{ p: { av: 1 }, d: 2600, w: 200 }],
        ...VF([
          ["plus vite", false, "*r* est en bas de la fraction : quand *r* grandit, *v* diminue.", "Dans √(*G*·*M*/*r*), que devient le résultat si *r* grandit ?"],
          ["à la même vitesse", false, "*r* figure dans la formule : si *r* change, *v* change.", "Dans la dernière ligne, *v* dépend-elle de *r* ?"],
          ["moins vite", true, "Oui : *r* est sous la fraction."],
        ]),
        apres: { html: "<p>Les deux arcs sont parcourus pendant la même durée. Le plus court est celui du satellite le plus loin.</p>" },
      } },
    { cle: "rampe", beat: 2, scene: "mobile", set: M("atome", { tit: "Un électron autour du noyau", sub: "imaginé comme un satellite" }), sujet: "ce que Newton prévoit pour l’électron",
      text: ["Imagine maintenant l’électron comme un satellite du noyau. La force a la même forme, avec *k*·*e*² à la place de *G*·*M*·*m*.", "La même démarche donne alors une vitesse *v*, qui dépend de *r*."],
      pari: {
        label: "Selon Newton, l’électron peut tourner…",
        reveal: [{ p: { rr: 1 }, d: 2200, w: 200 }],
        ...VF([
          ["à certaines distances seulement", false, "Rien, dans la formule, n’interdit une valeur de *r*.", "Choisis une distance au hasard. Peux-tu calculer *v* ?"],
          ["à n’importe quelle distance", true, "Oui : pour chaque *r*, il existe une vitesse qui convient."],
          ["à une seule distance, fixée", false, "La formule donne une vitesse pour chaque *r*, pas pour un seul.", "Si tu doubles *r*, la formule donne-t-elle encore une vitesse ?"],
        ]),
        apres: { html: "<p>Changer de distance, c’est changer d’énergie. Selon Newton, l’atome pourrait donc avoir toutes les énergies.</p>" },
      } },
    { cle: "couleur", beat: 2, scene: "niveaux", set: N("continu", { fl: "", bd: 1, bg: "plein", tit: "L’énergie de l’atome, selon Newton", sub: "trois exemples de pertes d’énergie" }), seq: [{ p: { kf: 3 }, d: 1800, w: 300 }], sujet: "les couleurs prévues par la mécanique de Newton",
      text: ["Quand un atome perd de l’énergie, il peut la rendre en lumière. L’énergie perdue fixe la couleur de cette lumière.", "Selon Newton, aucune perte n’est interdite, petite ou grande."],
      pari: {
        label: "La lampe à hydrogène devrait donc donner…",
        reveal: [{ p: { bk: 1 }, d: 1200 }],
        ...VF([
          ["toutes les couleurs, sans trou", true, "Oui : à chaque perte sa couleur, et toutes les pertes sont permises."],
          ["quelques couleurs, espacées", false, "C’est ce qu’on observe. Mais on demande ici ce que Newton prévoit.", "Si toutes les pertes sont permises, quelle couleur peut manquer ?"],
          ["une seule couleur, très fine", false, "Une seule couleur voudrait dire une seule perte possible.", "Entre deux flèches de la figure, peux-tu en dessiner une autre, un peu plus longue ?"],
        ]),
      } },
    { cle: "contradiction", beat: 2, scene: "prisme", set: P({ Ag: "plein", Ak: 1, At: "prévu avec Newton", Bo: 1, Bg: "raies", Bk: 1, Bt: "observé", tit: "La lampe à hydrogène", sub: "ce qui est prévu, ce qu’on observe" }), sujet: "la limite de la mécanique de Newton",
      text: ["Les deux bandes ne se ressemblent pas. Pourtant, on refait la mesure dans tous les laboratoires, et on retrouve les mêmes raies.", "La mécanique de Newton, elle, prévoit très bien le mouvement des satellites."],
      pari: {
        label: "Ce qui ne convient pas, c’est…",
        ...VF([
          ["la mécanique de Newton, dans tous les cas", false, "Elle prévoit très bien le mouvement d’un satellite. Le désaccord est ici, dans l’atome.", "Relis la dernière phrase du texte."],
          ["la mécanique de Newton, dans l’atome", true, "Oui : elle garde sa valeur pour un satellite, mais elle n’explique pas l’atome."],
          ["la mesure des raies de l’hydrogène", false, "On la refait partout, avec le même résultat : on peut lui faire confiance.", "Une mesure retrouvée partout est-elle douteuse ?"],
        ]),
        apres: { html: "<p>Il faut donc une idée nouvelle pour l’énergie de l’atome. Les raies vont nous la donner.</p>" },
      } },

    /* ===== 3. Ce que disent les raies ===== */
    { cle: "raies-energies", beat: 3, scene: "niveaux", set: N("hydro", { lv: 0, ze: 0, v: 0, bd: 1, bg: "raies", bk: 4, tit: "L’hydrogène", sub: "ses raies, sur l’écran" }), sujet: "ce que les raies disent de l’énergie de l’atome",
      text: ["Une couleur, c’est une perte d’énergie. Regarde les couleurs que donne l’hydrogène."],
      pari: {
        label: "On en déduit que l’énergie de l’atome…",
        reveal: [{ p: { lv: 6 }, d: 2200, w: 200 }],
        ...VF([
          ["prend toutes les valeurs possibles", false, "Alors toutes les pertes existeraient, et la bande serait pleine.", "Avec toutes les valeurs, quelles pertes seraient impossibles ?"],
          ["garde toujours la même valeur", false, "Alors l’atome ne perdrait jamais d’énergie : il n’y aurait aucune lumière.", "Si l’énergie ne change pas, d’où vient la lumière ?"],
          ["ne prend que certaines valeurs", true, "Oui : quelques couleurs, donc quelques pertes possibles, donc quelques valeurs."],
        ]),
        apres: { html: "<p>On dit que l’énergie de l’atome est [[quantifiee|quantifiée]]. Chaque valeur permise est un niveau d’énergie, repéré par un entier *n*.</p><p>C’est vrai aussi pour une molécule, et pour un noyau.</p>" },
      } },
    { cle: "escalier", beat: 3, scene: "niveaux", set: N("hydro", { pa: 3, pb: 2, bd: 0, tit: "Les niveaux de l’hydrogène", sub: ECH }), sujet: "le passage d’un niveau à un autre",
      text: [`Voici les valeurs des premiers niveaux. Le point montre l’énergie d’un atome : elle vaut ${E3}.`, `L’atome perd de l’énergie. Un instant plus tard, elle vaut ${E2}.`],
      pari: {
        label: "Entre les deux, l’énergie de l’atome…",
        reveal: [{ p: { pk: 1 }, d: 900, w: 400 }],
        ...VF([
          ["descend peu à peu, en continu", false, "Elle prendrait alors des valeurs entre deux niveaux. L’atome n’en a aucune.", `Y a-t-il un niveau entre ${E3} et ${E2} ?`],
          ["passe d’un coup d’un niveau à l’autre", true, "Oui : aucune valeur entre les deux n’est permise."],
          ["s’arrête un instant à mi-chemin", false, "À mi-chemin, il n’y a pas de niveau : cette énergie n’est pas permise.", "Le milieu entre les deux est-il une valeur permise ?"],
        ]),
        apres: { html: "<p>Ce passage s’appelle une [[transition]].</p>" },
      } },
    { cle: "fondamental", beat: 3, scene: "niveaux", set: N("hydro", { tit: "Les niveaux de l’hydrogène", sub: ECH }), sujet: "l’état fondamental",
      text: ["À 0 eV, l’électron est arraché : il n’est plus lié au noyau. Tant qu’il est lié, l’énergie est négative, car il faut en fournir pour l’arracher.", "Laissé seul, un atome finit dans son état fondamental : celui où son énergie est la plus basse."],
      pari: {
        label: "Sur le diagramme, l’état fondamental est…",
        reveal: [{ p: { pa: 1 }, d: 500 }],
        ...VF([
          ["sur la ligne 0 eV", false, "C’est la valeur la plus haute ici. Une énergie négative est plus basse que zéro.", "Range les énergies de la plus basse à la plus haute."],
          ["le niveau le plus proche de 0 eV", false, `Attention au signe : ${E6} est plus haut que ${E1}.`, "Range les nombres négatifs du plus petit au plus grand."],
          ["le niveau le plus loin de 0 eV", true, `Oui : *n* = 1, à ${E1}. C’est l’énergie la plus basse.`],
        ]),
        apres: { html: "<p>Les autres niveaux sont des états excités.</p>" },
      } },
    { cle: "descente", beat: 3, scene: "niveaux", set: N("hydro", { fl: "3-2", kf: 1, bd: 1, bg: "raies", ac: 0, ba: 0, tit: "Une descente", sub: ECH }), ctl: "calc", etats: [{ p: { bk: 1 } }], needLabel: "Calcule d’abord", sujet: "l’énergie du photon émis",
      text: ["L’atome descend du niveau *n* = 3 au niveau *n* = 2. Il rend l’énergie perdue en un seul grain de lumière : un [[photon]].", "Quelle est l’énergie de ce photon ?"] },
    { cle: "grande-marche", beat: 3, scene: "niveaux", set: N("hydro", { fl: "3-2;4-2", kf: 2, bd: 1, bg: "raies", bk: 1, ac: 0, ba: 0, tit: "Deux descentes", sub: ECH }),
      text: ["La descente de 3 à 2 donne la raie dessinée. Elle est rouge.", "Une autre descente, de 4 à 2, donne une autre raie."],
      pari: {
        label: "Cette autre raie est…",
        reveal: [{ p: { bk: 2 }, d: 900 }],
        ...BET([
          ["à la même place, mais plus vive", "Non : le photon emporte plus d’énergie, et cela change la couleur, pas l’éclat."],
          ["plus près du violet", "Une plus grande marche, un photon plus énergique, une plus grande fréquence.", 1],
          ["encore plus loin du violet", "Non, c’est l’inverse : un photon plus énergique est plus près du violet."],
        ]),
        apres: { tex: [[tx`\Delta E=h\,\nu`, "ΔE = h·ν"]], html: "<p>L’énergie Δ*E* du photon est proportionnelle à sa fréquence ν. *h* est la constante de Planck : *h* = 6,63·10^{−34} J·s.</p>" },
      } },
    { cle: "planck", beat: 3, scene: "niveaux", set: N("hydro", { lv: 3, ze: 0, fl: "3-2", kf: 1, bd: 1, bg: "raies", bk: 1, ac: 0, ba: 0, tit: "Une descente, une raie", sub: ECH }), sujet: "isoler λ dans ΔE = h·ν",
      text: ["Au bac, le sujet donne ou demande presque toujours la longueur d’onde *λ*, pas la fréquence. On remplace donc ν."],
      deriv: [
        { tex: tx`\Delta E=h\,\nu`, alt: "ΔE = h·ν", r: "l’énergie du photon" },
        { tex: tx`\nu=\dfrac{c}{\lambda}`, alt: "ν = c/λ", r: "dans le vide" },
      ],
      pari: {
        label: ix("*λ* = ?"),
        ...VF([
          ["*h*·*c*/Δ*E*", true, "Oui : Δ*E* = *h*·*c*/*λ*, puis on échange *λ* et Δ*E*."],
          ["Δ*E*/(*h*·*c*)", false, "C’est l’inverse. Un photon plus énergique aurait alors une plus grande longueur d’onde.", "Écris Δ*E* = *h*·*c*/*λ*, puis multiplie les deux côtés par *λ*."],
          ["*h*·Δ*E*/*c*", false, "Δ*E* doit être sous la fraction : plus elle est grande, plus *λ* est petite.", "Remplace d’abord ν par *c*/*λ* dans la première ligne."],
        ]),
        apres: { html: "<p>Avec *h* en J·s, l’énergie se met en joules : 1 eV = 1,602·10^{−19} J. *λ* sort alors en mètres.</p>" },
      } },
    { cle: "lambda-calc", beat: 3, scene: "niveaux", set: N("hydro", { fl: "3-2", kf: 1, bd: 1, bg: "raies", bk: 1, ac: 0, ba: 0, tit: "La raie rouge", sub: `énergie du photon : ${ev(D32.dE)}` }), ctl: "calc", needLabel: "Calcule d’abord", sujet: "calculer λ à partir d’une énergie en eV",
      text: [`Calcule la longueur d’onde de cette raie. Son photon a une énergie de ${ev(D32.dE)}.`, "Données : *h* = 6,63·10^{−34} J·s ; *c* = 3,00·10^{8} m·s^{−1} ; 1 eV = 1,602·10^{−19} J."] },
    { cle: "rappel", beat: 3, scene: "prisme", set: P({ tit: "Une pause", sub: "sans revenir en arrière" }), sujet: "l’énergie d’un photon et sa longueur d’onde, de mémoire",
      text: ["De mémoire, sans relire la leçon.", "Un photon A a deux fois plus d’énergie qu’un photon B."],
      verifie: {
        label: "La longueur d’onde de A est…",
        ...VF([
          ["deux fois plus grande que celle de B", false, "C’est la fréquence qui double.", "Un photon énergique est-il du côté du violet ou du rouge ?"],
          ["la même que celle de B", false, "L’énergie fixe la fréquence, donc aussi la longueur d’onde.", "Quelle relation y a-t-il entre l’énergie et *λ* ?"],
          ["deux fois plus petite que celle de B", true, "Oui : Δ*E* = *h*·*c*/*λ*. Énergie double, longueur d’onde moitié."],
        ]),
      } },
    { cle: "montee", beat: 3, scene: "niveaux", set: N("hydro", { ph: MONTEE.ph.join(";"), tit: "Trois photons arrivent", sub: ECH }),
      text: ["Un atome peut aussi monter : il absorbe alors un photon entier, et gagne toute son énergie.", `Trois photons arrivent sur un atome dans son état fondamental, à ${E1}. Leurs énergies sont écrites sous l’échelle.`],
      pari: {
        label: "L’atome peut absorber…",
        reveal: [{ p: { kp: 1 }, d: 1800, w: 200 }],
        ...BET([
          [`le photon de ${ev(MONTEE.ph[1], 1)} seulement`, `${E1} + ${ev(MONTEE.ph[1], 1)} = ${ev(MONTEE.at[1], 1)} : c’est le niveau *n* = 2.`, 1],
          [`ceux de ${fr(MONTEE.ph[1], 1)} et de ${ev(MONTEE.ph[2], 1)}`, `Avec ${ev(MONTEE.ph[2], 1)}, il arriverait à ${ev(MONTEE.at[2], 1)} : aucun niveau. Il ne peut pas garder une partie et rendre le reste.`],
          ["les trois photons, l’un ou l’autre", `Avec ${ev(MONTEE.ph[0], 1)}, il arriverait à ${ev(MONTEE.at[0], 1)}, et avec ${ev(MONTEE.ph[2], 1)}, à ${ev(MONTEE.at[2], 1)} : aucun niveau.`],
        ]),
        apres: { html: "<p>Pour passer d’un niveau à un autre, il faut exactement l’écart entre les deux. Un peu trop, c’est refusé aussi.</p><p>Dans une lampe, ce sont des chocs qui font monter les atomes.</p>" },
      } },
    { cle: "absorption", beat: 3, scene: "prisme", set: P({ Ag: "raies", Ak: 1, At: "la lampe à hydrogène", Bo: 1, Bg: "noires", Bt: "lumière blanche, après le gaz", tit: "De l’hydrogène, deux expériences", sub: "plein : de la lumière ; vide : rien" }), sujet: "les raies d’absorption",
      text: ["On fait traverser de l’hydrogène très chaud par de la lumière blanche. Une partie des atomes y est déjà au niveau *n* = 2.", "À la sortie, il manque quelques couleurs : le gaz les a absorbées."],
      pari: {
        label: "Les couleurs qui manquent sont…",
        reveal: [{ p: { Bk: 1 }, d: 1300 }],
        ...VF([
          ["entre les raies de la lampe", false, "Pour monter de *n* = 2, il faut les mêmes écarts que pour y descendre.", "Une montée de 2 à 3 demande quelle énergie ?"],
          ["aux places des raies de la lampe", true, "Oui : mêmes niveaux, donc mêmes écarts, à la montée et à la descente."],
          ["à des places dues au hasard", false, "Les niveaux de l’hydrogène sont fixés : les énergies absorbées aussi.", "Qu’est-ce qui fixe l’énergie qu’un atome peut absorber ?"],
        ]),
        apres: { html: "<p>Chaque élément a ses niveaux, donc ses raies. En regardant les raies d’une étoile, on sait de quels gaz elle est entourée.</p>" },
      } },
    { cle: "lampadaire", beat: 3, scene: "prisme", set: P({ lam: "Na", Ag: "raies", Ak: 1, At: "lampe au sodium", tit: "Un lampadaire orange", sub: "sa raie la plus vive" }), sujet: "ce qui fixe la couleur d’une raie",
      text: ["Certains lampadaires contiennent du sodium. Leur lumière est orange.", "On cherche un gaz dont la raie serait plus proche du violet."],
      pari: {
        label: "Par rapport au sodium, il faut…",
        reveal: [{ p: { fl: 1 }, d: 800 }],
        ...VF([
          ["une transition de plus grande énergie", true, "Oui : plus d’énergie, plus grande fréquence, plus près du violet."],
          ["une transition de plus petite énergie", false, "Alors ν serait plus petite : la raie irait vers le rouge.", "Vers le violet, la fréquence augmente-t-elle ou diminue-t-elle ?"],
          ["un plus grand nombre d’atomes de gaz", false, "Plus d’atomes, c’est plus de lumière, de la même couleur.", "Deux lampes orange allumées donnent-elles du violet ?"],
        ]),
      } },

    /* ===== 4. Au bac ===== */
    { cle: "pc15", beat: 4, scene: "prisme", tag: pcs, set: P({ lam: "laser", Ag: "raies", Ak: 1, At: "la lumière du laser", tit: "PC 2015 N, exercice 2", sub: "λ = 530 nm" }), sujet: "l’énergie d’un photon, en joules",
      text: ["« Sachant que la longueur d’onde de l’onde lumineuse issue du laser est λ = 530 nm, l’énergie d’un photon dans cette radiation (en J) est : »", "Données : h = 6,63.10^{−34} J.s ; c = 3.10^{8} m.s^{−1}."],
      pari: {
        label: "Les quatre choix du sujet :", fixe: true,
        ...VF([
          ["E ≈ 1,17.10^{−48}", false, "C’est h·λ/c : la relation est retournée.", "Si λ diminue, l’énergie du photon doit-elle augmenter ou diminuer ?"],
          ["E ≈ 3,75.10^{−19}", true, "Oui : *h*·*c*/*λ*, avec *λ* = 530·10^{−9} m."],
          ["E ≈ 35,7.10^{−19}", false, "Refais la division : 6,63 × 3 / 530, puis les puissances de 10.", "Calcule d’abord *h*·*c*, puis divise par 530·10^{−9}."],
          ["E ≈ 3,75.10^{−28}", false, "Les chiffres sont justes, mais *λ* est restée en nanomètres.", "Combien vaut 530 nm en mètres ?"],
        ]),
        apres: { html: "<p>Question 3, 0,5 point, dans l’exercice sur les ondes. La relation peut donc tomber loin du chapitre de l’atome.</p>" },
      } },
    { cle: "sm13-a", beat: 4, scene: "niveaux", tag: sms, set: N("sm13", { ze: 0, ph: String(S13.ph[1]), tit: "SM 2013 R, exercice 3", sub: ECH }), sujet: "par où commencer quand un photon arrive",
      text: ["« On expose les atomes d’hydrogène dans leurs états fondamentales à des photons d’énergie successives 1,51 eV et 12,09 eV . »", "« 1- Décrire à partir de ce diagramme ce qui se produit ? »"],
      pari: {
        label: "Pour chaque photon, on calcule d’abord…",
        reveal: [{ p: { kp: 1 }, d: 1200 }],
        ...VF([
          ["la longueur d’onde du photon", false, "Le diagramme porte des énergies : une longueur d’onde ne s’y lit pas.", "Quelle grandeur lit-on sur le diagramme ?"],
          ["la fréquence du photon", false, "Le diagramme porte des énergies, et celle du photon est déjà donnée.", "Quelle grandeur lit-on sur le diagramme ?"],
          ["l’énergie qu’aurait l’atome après", true, "Oui : on l’obtient par une addition, puis on la cherche sur le diagramme."],
        ]),
        apres: { html: `<p>Le photon de ${ev(S13.ph[1])}, rédigé :</p><p>${S13.niv[0].t} + ${ev(S13.ph[1])} = ${ev(S13.at[1])}. C’est l’énergie du niveau *n* = 3. L’atome absorbe ce photon et passe de *n* = 1 à *n* = 3.</p>` },
      } },
    { cle: "sm13-d", beat: 4, scene: "niveaux", tag: sms, set: N("sm13", { ze: 0, ph: String(S13.ph[0]), tit: "SM 2013 R, question 1", sub: ECH }), sujet: "un photon qui ne convient à aucun niveau",
      text: [`À toi, pour l’autre photon : ${ev(S13.ph[0])}. L’atome est dans son état fondamental.`],
      pari: {
        label: "Que se passe-t-il ?",
        reveal: [{ p: { kp: 1 }, d: 1200 }],
        ...VF([
          ["Le photon est absorbé, l’atome passe à *n* = 3.", false, `${ev(S13.niv[2].E)} est l’énergie du niveau 3, pas l’écart entre 1 et 3.`, `Ajoute ${ev(S13.ph[0])} à ${S13.niv[0].t}. Où arrives-tu ?`],
          ["Le photon est absorbé, l’atome reste à *n* = 1.", false, "Absorber un photon, c’est gagner son énergie : l’atome ne peut pas rester au même niveau.", "Après une absorption, l’énergie de l’atome change-t-elle ?"],
          ["Le photon n’est pas absorbé, l’atome reste à *n* = 1.", true, `Oui : ${S13.niv[0].t} + ${ev(S13.ph[0])} = ${ev(S13.at[0])}. Aucun niveau n’a cette énergie.`],
        ]),
        apres: { html: `<p>La question vaut ${pts(S13.bareme[0])} point pour les deux photons. Pour chacun, écris l’addition, puis ce qu’elle donne sur le diagramme.</p>` },
      } },
    { cle: "sm13-b", beat: 4, scene: "niveaux", tag: sms, set: N("sm13", { ze: 0, fl: "2-1", kf: 1, ac: 0, tit: "SM 2013 R, question 2", sub: ECH }), ctl: "calc", needLabel: "Calcule d’abord", sujet: "calculer λ pour une transition",
      text: ["« 2- Calculer la longueur d’onde λ du rayonnement émis lors de la transition de l’électron du niveau d’énergie n = 2 au niveau d’énergie n = 1 »", "Données : h = 6,63.10^{−34} J.s ; c = 3,00.10^{8} m.s^{−1} ; 1 eV = 1,602.10^{−19} J."] },
    { cle: "sm13-c", beat: 4, scene: "niveaux", tag: sms, set: N("sm13", { ze: 0, tit: "SM 2013 R, question 3", sub: ECH }), ctl: "calc", needLabel: "Calcule d’abord", sujet: "calculer l’énergie d’un photon, en eV",
      text: ["« 3- La longueur d’onde λ du rayonnement émis lors de la transition du niveau énergétique m au niveau énergétique n est λ = 489 nm . Déterminer m et n »", "Commence par l’énergie du photon, en électronvolts. Les données sont celles de la question 2 : h = 6,63.10^{−34} J.s ; c = 3,00.10^{8} m.s^{−1} ; 1 eV = 1,602.10^{−19} J."] },
    { cle: "sm13-e", beat: 4, scene: "niveaux", tag: sms, set: N("sm13", { ze: 0, fl: "4-2", ac: 0, tit: "SM 2013 R, question 3", sub: ECH }), sujet: "retrouver une transition à partir de son énergie",
      text: [`Le photon a une énergie de ${ev(S13.dE)}. L’atome l’a émis en passant du niveau m au niveau n.`, "Cherche les deux niveaux sur le diagramme."],
      pari: {
        label: "Les deux niveaux sont…",
        reveal: [{ p: { kf: 1 }, d: 1000 }],
        ...VF([
          ["m = 3 et n = 2", false, `Cet écart vaut ${ev(S13.d32)}.`, `Pose la soustraction : ${ev(S13.niv[2].E)} moins ${ev(S13.niv[1].E)}.`],
          ["m = 2 et n = 4", false, "L’écart est le bon. Mais pour émettre, l’atome perd de l’énergie : il part du niveau le plus haut.", "Le rayonnement est émis : l’atome monte-t-il ou descend-il ?"],
          ["m = 4 et n = 2", true, `Oui : ${ev(S13.niv[3].E)} − (${ev(S13.niv[1].E)}) = ${ev(S13.d42)}.`],
          ["m = 4 et n = 1", false, `Cet écart vaut ${ev(S13.d41)}, cinq fois trop.`, `Pose la soustraction : ${ev(S13.niv[3].E)} moins ${S13.niv[0].t}.`],
        ]),
        apres: { html: `<p>Deux nombres à comparer : l’énergie du photon, et l’écart entre deux niveaux. La question vaut ${pts(S13.bareme[2])} point.</p>` },
      } },
    { cle: "bac-redige", beat: 4, scene: "niveaux", tag: sms, set: N("neon", { ze: 0, fl: "5-2", ac: 0, tit: "SM 2017 N, figure 2", sub: "niveaux du néon, à l’échelle" }), sujet: "rédiger : énergie d’un photon, puis niveaux",
      text: ["Un laser hélium-néon émet une lumière rouge : λ = 633 nm. « 2-1- Calculer, en électron-volt ( eV), l’énergie du photon associée à la lumière rouge émise. »",
        "« 2-2- […] La radiation de longueur d’onde λ = 633nm émise par le laser He-Ne est due au passage de l’atome du néon Ne du niveau d’énergie E_{n} au niveau d’énergie E_{p} . Déterminer E_{n} et E_{p} . »",
        "h = 6,63.10^{−34} J.s ; c = 3.10^{8} m.s^{−1} ; 1 eV = 1,6022.10^{−19} J."],
      redige: { sur: 1, consigne: "Prends une feuille. Écris tes deux réponses comme au bac : l’expression littérale d’abord, puis la valeur avec son unité. Ensuite, on compare.",
        indices: ["Un photon, une fréquence : écris l’énergie avec λ, puis change d’unité.", "Compare ensuite cette énergie aux écarts entre les niveaux. L’atome émet : il part du plus haut des deux."],
        p: { kf: 1 },
        lignes: [
          { t: "J’ai écrit l’expression littérale : E = h·c/λ.", p: 0.25 },
          { t: `J’ai la valeur en électronvolts : E = ${sciF(S17.J, 2)} J, soit ${ev(S17.dE)}.`, p: 0.25 },
          { t: `J’ai écrit que E_{n} − E_{p} est l’énergie du photon, et trouvé cet écart : 20,66 − 18,70 = ${ev(S17.ecart)}.`, p: 0.25 },
          { t: "J’ai conclu dans le bon sens : E_{n} = 20,66 eV et E_{p} = 18,70 eV.", p: 0.25 },
        ],
        note: `Le sujet compte 0,5 point pour chacune des deux questions. Le partage ligne par ligne est le nôtre. Un écart voisin, 20,29 − 18,37 = ${ev(S17.voisin)}, ne convient pas : garde deux décimales.` } },

    /* ===== 5. Retour et bilan ===== */
    { cle: "retour", beat: 5, scene: "niveaux", set: N("hydro", { fl: "3-2;4-2;5-2;6-2", bd: 1, bg: "raies", tit: "Retour à l’énigme", sub: ECH }), sujet: "pourquoi l’hydrogène a des raies",
      text: ["Tu as tout pour répondre à l’énigme."],
      pari: {
        label: "L’hydrogène n’émet que certaines couleurs, car…",
        reveal: [{ p: { kf: 4, bk: 4 }, d: 3600, w: 200 }],
        ...VF([
          ["le prisme arrête les autres couleurs", false, "Avec la lampe à filament, le même prisme laisse passer toutes les couleurs.", "Que donnait ce prisme avec l’autre lampe ?"],
          ["ses écarts d’énergie sont fixés", true, "Oui : une couleur par écart, et quatre écarts seulement donnent une couleur visible."],
          ["son électron n’a qu’une vitesse", false, "Avec une seule énergie possible, il n’y aurait aucune perte, donc aucune lumière.", "D’où vient l’énergie du photon ?"],
        ]),
        apres: { html: "<p>Les quatre raies visibles sont les descentes vers *n* = 2, depuis 3, 4, 5 et 6. Les descentes vers *n* = 1 donnent de l’ultraviolet, que l’œil ne voit pas.</p><p class=\"say fort\">L’énergie de l’atome est un escalier, pas une rampe.</p>" },
      } },
    { cle: "fin", beat: 5, scene: "end", seq: [{ p: { n: 6 }, d: 3300, w: 300 }],
      text: ["Fin de la séance."], html: () => profileHTML() },
  ];

  /* une scène dont le décor change saute à l'état de départ (d = 1 ms) : un fondu montrerait un décor à moitié changé ; les animations sont dans `reveal` */
  STEPS.forEach((st) => { if (st.scene !== "end" && st.d == null) st.d = 1; if (st.ctl === "calc") st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok); });

  /** une égalité courte ne se coupe pas ; une longue se coupe devant « = », ou devant une opération si le morceau reste long */
  const souder = (s) => s.replace(/(>|[^\s<]) ([=≈×÷+−/]) (?=\S)/g, "$1\u00a0$2\u00a0").split(/ (?![^<]*>)/).map((mot) => {
    const long = (x) => x.replace(/<[^>]*>/g, "").length;
    if (long(mot) <= 24) {
      const o = (mot.match(/<(?!\/|wbr|br)[^>]*>/g) || []).length, f = (mot.match(/<\//g) || []).length;
      return /\u00a0[=≈×÷+−/]\u00a0/.test(mot) && o === f && !/<\/?(p|div)\b/.test(mot) ? `<span class="at-nc">${mot}</span>` : mot;
    }
    return mot.split(/(?=\u00a0[=≈]\u00a0)/).map((m) => (long(m) <= 30 ? m : m.replace(/\u00a0([×÷+−])\u00a0/g, "\u00a0<wbr>$1\u00a0"))).join("").replace(/\u00a0([=≈])\u00a0/g, "\u00a0<wbr>$1\u00a0");
  }).join(" ");
  // espace insécable entre nombre et unité
  const pct = (s) => (typeof s === "string"
    ? souder(s.replace(/(\d|<\/sup>) (m·s<sup>|m\.s<sup>|J·s|J\.s|eV|nm|m|J|N|points?)(?=[\s.,;:)<]|$|<)/g, "$1\u00a0$2").replace(/<\/sup> (m[·.]s<sup>)/g, "</sup>\u00a0$1"))
    : s);
  const pctP = (p) => (typeof p === "string" ? pct(ix(p)) : p && typeof p === "object" ? { ...p, t: pct(ix(p.t)) } : p);
  const pctOpts = (Q) => {
    if (!Q) return;
    if (Q.opts) Q.opts.forEach((o) => { o.t = pct(o.t); o.fb = pct(o.fb); o.indice = pct(o.indice); });
    if (Q.label) Q.label = `<span>${pct(ix(Q.label))}</span>`;
    if (Q.apres && typeof Q.apres.html === "string") Q.apres.html = pct(ix(Q.apres.html));
  };
  STEPS.forEach((st) => {
    st.text = st.text.map(pctP);
    if (st.deriv) st.deriv.forEach((x) => { x.r = pct(ix(x.r)); });
    pctOpts(st.pari); pctOpts(st.verifie);
    if (st.redige) { const R = st.redige; R.lignes.forEach((l) => { l.t = pct(ix(l.t)); }); R.indices = R.indices.map((x) => pct(ix(x))); R.note = pct(ix(R.note)); }
  });

  /* ---------- fiches de mots ---------- */
  const mots = {
    raies: { t: "raie", d: "Une couleur très fine, isolée, dans la lumière d’un gaz. En 1885, Balmer trouve une formule qui donne les places des raies de l’hydrogène, sans savoir pourquoi elle marche. En 1913, Bohr l’explique." },
    quantifiee: { t: "énergie quantifiée", d: "Une énergie qui ne prend que certaines valeurs, comme la hauteur de quelqu’un sur un escalier : une marche ou une autre, jamais entre les deux." },
    transition: { t: "transition", d: "Le passage d’un atome d’un niveau d’énergie à un autre. Vers le bas, il émet un photon. Vers le haut, il en absorbe un." },
    photon: { t: "photon", d: "Un grain de lumière. Il transporte une énergie, toujours la même pour une couleur donnée." },
  };
  Object.values(mots).forEach((m) => { m.d = pct(ix(m.d)); });

  /* ---------- les calculs que l'élève tape : la valeur, ce qui s'affiche une fois trouvée, les erreurs reconnues à leur résultat ---------- */
  S.calc = {};
  const JL = "Le photon est en électronvolts, *h* en J·s : convertis d’abord l’énergie en joules.";
  const HC = 6.63e-34 * 3e8, EV = 1.602e-19;
  const DIV = "1 eV vaut 1,602·10^{−19} J : pour passer en joules, on multiplie.", RET = "Tu as retourné la fraction. *λ* = *h*·*c*/Δ*E*.";
  const AR2 = "La méthode est bonne. Garde deux décimales : les niveaux sont donnés ainsi.", AR3 = "La méthode est bonne. Garde trois chiffres, comme dans les données.";
  const CALC = {
    descente: { nom: "Énergie", unite: "eV", ex: "0,75", val: D32.dE, rel: 0.004, p: { bk: 1 },
      bon: `${ev(NIV[2].E)} − (${ev(NIV[1].E)}) = <b>${ev(D32.dE)}</b>. Une descente, un photon, une raie.`,
      pieges: [[D32.somme, "Tu as ajouté les deux énergies. On cherche ce que l’atome a perdu : l’écart entre les deux niveaux."], [-NIV[2].E, "C’est l’énergie du niveau 3, sans son signe. On cherche l’écart entre deux niveaux."], [-NIV[1].E, "C’est l’énergie du niveau 2, sans son signe. On cherche l’écart entre deux niveaux."],
        [-D32.dE, "Le bon écart. Le signe moins dit que l’atome perd de l’énergie ; le photon, lui, emporte une énergie positive."], [-D32.somme, "Tu as ajouté les deux énergies. On cherche l’écart entre les deux niveaux."], [D32.J, "C’est juste en joules. On demande des électronvolts.", 1], [NIV[2].E, "C’est l’énergie du niveau 3. On cherche l’écart entre deux niveaux."], [NIV[1].E, "C’est l’énergie du niveau 2. On cherche l’écart entre deux niveaux."], [1.9, AR2]],
      sinon: "Ce n’est pas la bonne valeur. Énergie de départ moins énergie d’arrivée, avec les signes." },
    "lambda-calc": { nom: "<i>λ</i>", unite: "nm", ex: "310", val: nm(D32.lam), rel: 0.01, p: {},
      bon: `${ev(D32.dE)} = ${sciF(D32.J, 2)} J, donc *λ* = *h*·*c*/Δ*E* = ${sciF(D32.lam, 2)} m, soit <b>${n0(D32.lam)} nm</b>. Les mesures donnent bien une raie rouge à cette place.`,
      pieges: [[D32.lam, "C’est juste en mètres. On demande des nanomètres : 1 nm = 10^{−9} m.", 1], [(6.63e-34 * 3e8) / D32.dE, JL], [((6.63e-34 * 3e8) / D32.dE) * 1e9, JL], [D32.lam * 1e6, "Tu as converti en micromètres. 1 nm = 10^{−9} m."], [nm(HC / (D32.dE / EV)), DIV], [HC / (D32.dE / EV), "1 eV vaut 1,602·10^{−19} J : pour passer en joules, on multiplie."],
        [1e9 * D32.J / HC, RET], [D32.J / HC, RET]],
      sinon: "Ce n’est pas la bonne valeur. Trois pas : l’énergie en joules, *λ* = *h*·*c*/Δ*E* en mètres, puis en nanomètres." },
    "sm13-b": { nom: "λ", unite: "nm", ex: "310", val: nm(S13.l21), rel: 0.01, p: {},
      bon: `Δ*E* = ${ev(S13.niv[1].E)} − (${S13.niv[0].t}) = ${ev(S13.d21)}, soit ${sciF(S13.d21 * 1.602e-19, 2)} J. Donc λ = *h*·*c*/Δ*E* = ${sciF(S13.l21, 2)} m, soit <b>${n0(S13.l21)} nm</b> : de l’ultraviolet. La question vaut ${pts(S13.bareme[1])} point.`,
      pieges: [[S13.l21, "C’est juste en mètres. Ici, on écrit la réponse en nanomètres : 1 nm = 10^{−9} m.", 1], [nm(S13.l136), "Tu as pris 13,6 eV, l’énergie d’un seul niveau. Il faut l’écart entre les deux."], [nm(S13.lsom), "Tu as ajouté les deux énergies. Il faut l’écart entre les deux niveaux."], [nm(S13.l339), "Tu as pris 3,39 eV, l’énergie d’un seul niveau. Il faut l’écart entre les deux."],
        [(6.63e-34 * 3e8) / S13.d21, JL], [((6.63e-34 * 3e8) / S13.d21) * 1e9, JL], [S13.l21 * 1e6, "Tu as converti en micromètres. 1 nm = 10^{−9} m."], [nm(HC / (S13.d21 / EV)), DIV], [HC / (S13.d21 / EV), DIV], [1 / S13.l21, RET], [1e9 / S13.l21, RET], [120, AR3], [1.2e-7, AR3]],
      sinon: "Ce n’est pas la bonne valeur. L’écart entre les deux niveaux en eV, puis en joules, puis λ = *h*·*c*/Δ*E*." },
    "sm13-c": { nom: "Énergie", unite: "eV", ex: "0,75", val: S13.dE, rel: 0.006, p: {},
      bon: `*h*·*c*/λ = ${sciF(S13.J, 2)} J. On divise par 1,602·10^{−19} : <b>${ev(S13.dE)}</b>.`,
      pieges: [[S13.J, "C’est juste en joules. On demande des électronvolts : divise par 1,602·10^{−19}.", 1], [S13.J * 1.602e-19, "Pour passer des joules aux électronvolts, on divise par 1,602·10^{−19}."], [S13.dE * 1e-9, "Tu as laissé λ en nanomètres. Mets-la en mètres."], [S13.J * 1e-9, "Tu as laissé λ en nanomètres, et le résultat en joules."], [2.5, AR2]],
      sinon: "Ce n’est pas la bonne valeur. E = *h*·*c*/λ avec λ en mètres, puis on divise par 1,602·10^{−19}." },
  };
  const mef = (s) => ctx.html(pct(ix(s)));
  /** l'unité écrite après le nombre, et ce qu'elle vaut dans l'unité demandée (absente : une autre grandeur) */
  const FACTEURS = { eV: { J: 1 / EV, meV: 1e-3, keV: 1e3, MeV: 1e6 }, nm: { m: 1e9, "µm": 1e3, pm: 1e-3, mm: 1e6 } };
  const uniteDe = (t) => {
    const m = t.match(/\s*(électron-?\s?volts?|joules?|mètres?|nanomètres?|[a-zµμ]*(?:ev|v|m|j))$/i); if (!m || !/[\d⁰¹²³⁴-⁹)]$/.test(t.slice(0, -m[0].length))) return null;
    const x = m[1].replace("μ", "µ"), l = x.toLowerCase();
    const nom = /^électron/.test(l) || l === "ev" ? "eV" : /^joule/.test(l) || l === "j" ? "J" : /^nano/.test(l) || l === "nm" ? "nm" : /^mètre/.test(l) || l === "m" ? "m" : x;
    return { lu: m[0], nom };
  };
  const CTL = {
    // un calcul à faire : l'élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode
    calc: {
      html: (st) => { const K = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${K.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${K.ex}"><span class="unite">${K.unite}</span></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`; },
      init(st) {
        const K = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 }), inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene], montre = K.unite === "nm" ? fr(K.val, 0) : fr(K.val, 2);
        const fini = () => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); Object.assign(sc.p, K.p); sc.render(); ctx.majNav(); };
        if (c.ok) { inp.value = c.val || montre; fb.innerHTML = mef(K.bon); fini(); }
        inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
        const tester = () => {
          // « ΔE = 1,89 eV. » : on retire ce qui précède « = » et le point final, puis on lit l'unité écrite
          const brut = inp.value.replace(/^[^=]*=/, "").replace(/\.\s*$/, "").trim(), u = uniteDe(brut), v = lireNombre(u ? brut.slice(0, -u.lu.length) : brut), rel = K.rel;
          if (!Number.isFinite(v)) { fb.innerHTML = `Écris un nombre, par exemple ${K.ex}.`; return; }
          const f = !u || u.nom === K.unite ? 1 : FACTEURS[K.unite][u.nom], juste = !!f && proche(v * f, K.val, { rel });
          // la bonne grandeur dans une autre unité n'est pas une erreur : en mètres, elle est acceptée ; sinon on demande la conversion
          if (juste && (f === 1 || u.nom === "m")) { c.ok = true; c.val = inp.value; ctx.memoriser(); fb.innerHTML = `Oui. ${mef(K.bon)}`; fini(); $("#next").focus(); }
          else if (juste) fb.innerHTML = `C’est juste en ${u.nom}. Écris-la en ${K.unite}.`;
          else if (f !== 1 && proche(v, K.val, { rel })) { c.essais++; ctx.memoriser(); fb.innerHTML = `<b>Pas tout à fait.</b> Le nombre est bon, mais l’unité est ${K.unite}.`; }
          else {
            const p = K.pieges.find(([x]) => proche(v, x, { rel: Math.max(rel, 0.01) }));
            if (p && p[2]) fb.innerHTML = mef(p[1]);
            else { c.essais++; ctx.memoriser(); fb.innerHTML = `<b>Pas tout à fait.</b> ${mef(p ? p[1] : K.sinon)}`; }
          }
          ctx.voir(fb);
        };
        ok.addEventListener("click", tester);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
        voir.addEventListener("click", () => { c.ok = c.vu = true; inp.value = montre; ctx.memoriser(); fb.innerHTML = mef(K.bon); fini(); ctx.voir(fb); $("#next").focus(); });
      },
    },
  };

  /* ---------- fin de séance ---------- */
  const bet = (k) => { const st = STEPS.find((s) => s.cle === k), j = S.first[k]; return (!st || j == null) ? null : !!st.pari.opts[j].juste; };
  const seul = (k) => { const c = S.calc[k]; return c && c.ok ? !c.vu && !c.essais : null; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const Q = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), pv = Q.filter((s) => bet(s.cle) != null);
    const L = [[() => ctx.juste("coulomb"), "la force électrostatique, expression et sens"], [() => ctx.juste("contradiction"), "la limite de la mécanique de Newton"], [() => seul("descente"), "l’énergie d’un photon émis"], [() => seul("sm13-b"), "une longueur d’onde, à partir de deux niveaux"], [() => ctx.juste("sm13-d"), "un photon absorbé ou non"], [() => ctx.juste("sm13-e"), "une transition, à partir d’une longueur d’onde"]];
    const cal = Object.keys(CALC).map(seul).filter((x) => x != null), nc = cal.filter(Boolean).length;
    const calculs = cal.length ? ` Calculs réussis du premier coup : ${nc} sur ${cal.length}.` : "";
    const rows = L.map(([f, t]) => { const ok = f(); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${t}</li>`; }).join("");
    const bets = [["raies-pari", "tu avais prévu les raies de l’hydrogène", "les raies de l’hydrogène t’avaient surpris"], ["rapport-forces", "tu avais prévu l’écart entre les deux forces", "l’écart entre les deux forces t’avait surpris"], ["grande-marche", "tu avais vu qu’une plus grande marche va vers le violet", "le sens des couleurs t’avait surpris"], ["montee", "tu avais vu qu’il faut l’énergie exacte", "le photon trop énergique, refusé, t’avait surpris"]]
      .map(([k, o, n]) => { const b = bet(k); return b == null ? null : b ? o : n; }).filter(Boolean);
    return `<p class="res">${pct(`${phrase}${calculs} Tes paris : ${pv.length} fait${pv.length > 1 ? "s" : ""}.`)}</p><a class="lien-exos" href="/pilote/atome/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul>${bets.length ? `<p class="small">Tes paris : ${bets.join(" ; ")}.</p>` : ""}<div class="next"><div class="pari-k">Dans les exercices, piège par piège</div><ol><li>Les deux forces et ce que prévoit Newton : exercice 1.</li><li>L’énergie d’un photon : exercice 2.</li><li>Une transition de l’hydrogène : exercice 3.</li><li>Un photon absorbé ou non : exercice 4.</li><li>Retrouver les deux niveaux : exercice 5.</li><li>Lire un spectre : exercice 6.</li></ol></div></details>`;
  }

  const surSaut = (e) => {
    const b = e.target.closest && e.target.closest("[data-aller]");
    if (!b || !root.contains(b)) return;
    const i = STEPS.findIndex((s) => s.cle === b.dataset.aller);
    if (i >= 0) { e.preventDefault(); ctx.aller(i); }
  };
  root.addEventListener("click", surSaut);

  return {
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, ix(t)])),
    // ce que l'élève a tapé : gardé avec ses réponses, sur son appareil
    etat: () => ({ calc: S.calc }),
    retablir(o) { S.calc = (o && o.calc) || {}; },
    reset() { S.calc = {}; },
    plain: (s) => s.replace(/λ/g, " lambda ").replace(/ν/g, " nu ").replace(/Δ/g, "delta ").replace(/m·s⁻¹/g, " mètres par seconde "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
