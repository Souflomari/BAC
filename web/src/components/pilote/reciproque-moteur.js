/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Fonction réciproque, Rolle et accroissements finis » (format v3). Plan d'auteur :
 * docs/refonte/specs/reciproque.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Onze parties : l'énigme (le réservoir cubique : du volume
 * au côté), ce qu'il faut savoir (résoudre y = ax + b en x), un seul antécédent (restreindre, le nom, l'expression, l'intervalle J), la courbe de f⁻¹ (le
 * reflet dans y = x, le sens, l'asymptote), la pente de f⁻¹ (m devient 1/m, le rappel du milieu, la formule,
 * la tangente verticale), le retour à l'énigme, deux extraits du bac (2020 et 2021), puis, pour la filière
 * SM, Rolle (1691), les accroissements finis, deux extraits du bac SM (2024 et 2019), et le bilan.
 *
 * Les scènes vivent dans reciproque-scenes-{a,b,c}.js, les outils et les nombres dans reciproque-outils.js ;
 * le déroulé, le panneau, les paris, les fiches et les calculs ligne à ligne dans noyau.js. Aucune valeur
 * calculée n'est tapée à la main : elle sort d'un calcul de reciproque-outils.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./reciproque-autrement";
import * as T from "./reciproque-outils";
import { scenesA } from "./reciproque-scenes-a";
import { scenesB } from "./reciproque-scenes-b";
import { scenesC } from "./reciproque-scenes-c";

const { fr, ent, M, outilsScene, fracTxt, fracTex, TN, inv, invTex, iv } = T;
const NNB = " ";

export function monterPilote(root) {
  return monterLecon(root, (ctx) => {
    const { scenes, hooks, S } = ctx;
    const $ = ctx.$;
    const O = outilsScene(ctx);
    const { ty } = O;

    const I = (x) => `<i>${x}</i>`;
    const x_ = I("x"), f_ = I("f"), fx_ = `${f_}(${x_})`;
    const FI = `${f_}⁻¹`;

    // le bilan : trois copies à juger, et la fin
    const COPIES = [
      {
        tag: "Copie 1 sur 3",
        copie: [`*f*(*x*) = *x*^{3} + ${T.Q1.c} est continue et strictement croissante sur ℝ,`, `donc *f*^{−1}(${T.Q1.b}) = 1/*f*(${T.Q1.b}) = 1/${ent(T.Q1.f9)}.`],
        lignes: [`*f*^{−1}(${T.Q1.b}) est le *x* tel que *f*(*x*) = ${T.Q1.b}`, `*x*^{3} + ${T.Q1.c} = ${T.Q1.b} donne *x* = ${ent(T.Q1.rep)}`],
      },
      {
        tag: "Copie 2 sur 3",
        copie: [`*f* est continue et strictement décroissante sur [${T.Q2.a} ; ${T.Q2.b}],`, `*f*(${T.Q2.a}) = ${ent(T.Q2.fa)} et *f*(${T.Q2.b}) = ${ent(T.Q2.fb)},`, `donc *f*^{−1} est définie sur [${T.Q2.a} ; ${T.Q2.b}].`],
        lignes: [`*J* = *f*([${T.Q2.a} ; ${T.Q2.b}]) = [${ent(T.Q2.fb)} ; ${ent(T.Q2.fa)}]`, `*f*^{−1} est définie sur [${ent(T.Q2.fb)} ; ${ent(T.Q2.fa)}]`],
      },
      {
        tag: "Copie 3 sur 3",
        copie: [`*g*(${T.Q3.x}) = ${T.Q3.y} et *g*′(${T.Q3.y}) = ${ent(T.Q3.gp1)},`, `donc *g*^{−1} n’est pas dérivable en ${T.Q3.y}.`],
        lignes: [`*g*^{−1}(${T.Q3.y}) = ${T.Q3.x} : on dérive *g* en ${T.Q3.x}`, `*g*′(${T.Q3.x}) = ${ent(T.Q3.gp0)}, donc (*g*^{−1})′(${T.Q3.y}) = ${ent(1 / T.Q3.gp0)}`],
      },
    ];
    const FIN = [
      ["Continue et strictement monotone sur *I* : *f*^{−1} existe, de *J* = *f*(*I*) vers *I*.", "*J* se calcule, dans le sens des variations ; *f*^{−1} n’est pas 1/*f*."],
      ["La courbe de *f*^{−1} est la symétrique de celle de *f* par rapport à *y* = *x*.", "Même sens de variation ; une asymptote horizontale devient verticale."],
      ["(*f*^{−1})′(*b*) = 1/*f*′(*a*), avec *a* = *f*^{−1}(*b*).", "On dérive *f* au point de départ ; *f*′(*a*) = 0 donne une tangente verticale."],
      ["Programme SM : Rolle, il existe *c* tel que *f*′(*c*) = 0.", "Il faut les trois hypothèses ; on l’applique aussi à *f*′."],
      ["Programme SM : accroissements finis, *f*(*b*) − *f*(*a*) = *f*′(*c*)(*b* − *a*).", "Le *c* reste inconnu : on ne le calcule pas, il suffit pour encadrer."],
      ["Programme SM : l’inégalité des accroissements finis majore avec |*f*′|.", "Une suite contractante : |*u*_{*n*+1} − α| ≤ *k*|*u*_{*n*} − α|."],
    ];
    // le bilan sur téléphone : les six lignes passent dans le panneau (la scène les écrirait en 8 px, rognées)
    const md = (s) => s.replace(/\*([^*]+)\*/g, "<i>$1</i>").replace(/\^\{([^}]+)\}/g, "<sup>$1</sup>").replace(/_\{([^}]+)\}/g, "<sub>$1</sub>");
    const FIN_TEL = `<div class="rc-fin-tel">${FIN.map(([a, b]) => `<p class="rc-res"><b>${md(a)}</b> ${md(b)}</p>`).join("")}</div>`;
    scenesA(ctx, O);
    scenesB(ctx, O);
    scenesC(ctx, O, COPIES, FIN);
    const ZR = scenes.reflet.defaults, ZT = scenes.toile.defaults;
    const Z = (f, o = {}) => ({ ...ZR, f, ...o });
    const ZZ = (o = {}) => ({ ...ZT, ...o });

    const BEATS = [
      { name: "L’énigme", court: "Énigme" },
      { name: "Ce qu’il faut savoir", court: "Savoir" },
      { name: "Un seul antécédent", court: "Unique" },
      { name: "La courbe de f⁻¹", court: "Courbe" },
      { name: "La pente de f⁻¹", court: "Pente" },
      { name: "Retour à l’énigme", court: "Retour" },
      { name: "Au bac", court: "Bac" },
      { name: "Programme SM : Rolle", court: "Rolle" },
      { name: "Programme SM : accroissements finis", court: "TAF" },
      { name: "Programme SM : au bac", court: "Bac SM" },
      { name: "Bilan", court: "Bilan" },
    ];
    const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });
    // une question : [texte, juste ?, explication, indice (pour une option fausse)]
    const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => (ok ? { t: x, ok: true, fb } : { t: x, fb, indice })) });
    const PARI_NOTE = "Pari noté. Regarde la suite.";
    // l'énoncé d'un sujet, cité mot pour mot, et ce que la leçon admet : deux blocs séparés
    const ENONCE = (ls) => `<div class="rc-copie rc-sujet">${ls.map((l) => `<p>${l}</p>`).join("")}</div>`;
    const ADMIS = (t, r) => `<details class="rc-admis"><summary>Admis ici${r ? ` : ${r}` : ""}</summary><p>${t}</p></details>`;
    const SAUT = `<button type="button" class="ctl-btn alt saut" data-aller="q1">Passer à la suite →</button>`;
    const VIRG = `<p class="rc-note">Les sujets écrivent la virgule dans les coordonnées et les intervalles.</p>`;
    const nwt = (s) => `<span style="white-space:nowrap">${s}</span>`;
    const lim = (a, b) => `\\lim_{${a}}${b}`;
    const OIJ = M("(O,\\vec{i}\\,,\\vec{j})", "(O, i, j)");
    const OIJ2 = M("(O, \\vec{i}, \\vec{j})", "(O, i, j)");

    const STEPS = [

      /* ===== 0. l'énigme : le réservoir cubique ===== */
      {
        cle: "cube-pari", beat: 0, scene: "reflet", set: Z("cube0", { pa: 1, v: T.CUBE.V1 }), d: 1, sujet: "le côté d’un cube en fonction de son volume",
        text: [`Un réservoir cubique contient ${ent(T.CUBE.V0)} L : son côté mesure ${ent(T.CUBE.c0)} dm (1 L = 1 dm³). On veut qu’il en contienne ${ent(T.CUBE.V1)}.`, { t: "Le côté doit grandir de…", fort: true }],
        pari: {
          ...BET([
            [`environ ${ent(T.CUBE.mm)} mm`, `Oui : regarde la lecture. Le volume a grandi d’un huitième, mais le côté de beaucoup moins.`, 1],
            [`environ ${fr(T.CUBE.propCm, 1)} cm`, "Le volume a grandi d’un huitième ; le côté, bien moins : regarde la lecture."],
            [`environ ${ent(T.CUBE.linDm)} dm`, "Un litre est un cube de 1 dm de côté, pas une longueur ajoutée au côté."],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1300 }, { p: { hl: 1 }, d: 800 }, { p: { lect: 1 }, d: 400 }],
          apres: { html: `Pour ${ent(T.CUBE.V1)} L, le côté est ${fr(T.CUBE.c1, 2)} dm : ${fr(T.CUBE.c1 - T.CUBE.c0, 2)} dm de plus, soit ${ent(T.CUBE.mm)} mm.` },
        },
      },
      {
        cle: "cube-curseur", beat: 0, scene: "reflet", set: Z("cube0", { pa: 1, cb: 1, hl: 1, lect: 1, v: T.CRANS_V[T.CRANS_V.length - 1] }), d: 1, ctl: "V",
        need: () => !!(S.vOk || S.vMontre), needLabel: "Essaie trois volumes", sujet: "un seul côté pour chaque volume",
        text: ["Fais glisser le volume : là où la droite horizontale coupe la courbe, on descend lire le côté.", "Deux questions restent ouvertes : le côté est-il une fonction du volume, et comment la tracer ? Pourquoi un litre de plus ne donne-t-il que quelques millimètres ?"],
      },
      /* ===== 1. ce qu'il faut savoir ===== */
      {
        cle: "sav-test", beat: 1, scene: "savoir", set: { q: 1, qr: 0, r1: 0, r2: 0, r3: 0 }, sujet: "résoudre y = ax + b en x",
        text: ["Du volume au côté, on remonte. Un seul test : repartir d’une valeur pour retrouver son point de départ.", { t: `Si <i>y</i> = ${T.SAV.a}${x_} + ${T.SAV.b}, que vaut ${x_} ?`, fort: true }],
        verifie: {
          ...VF([
            [`<i>x</i> = (<i>y</i> − ${T.SAV.b})/${T.SAV.a}`, true, `Oui : on retranche ${T.SAV.b}, puis on divise par ${T.SAV.a}, dans l’ordre inverse de celui de ${T.SAV.a}${x_} + ${T.SAV.b}.`],
            [`<i>x</i> = (<i>y</i> + ${T.SAV.b})/${T.SAV.a}`, false, `Tu as ajouté ${T.SAV.b} au lieu de le retrancher. Pour défaire « + ${T.SAV.b} », on retranche ${T.SAV.b}.`, `Pour isoler ${x_}, que fait-on d’abord du + ${T.SAV.b} ?`],
            [`<i>x</i> = ${T.SAV.a}<i>y</i> + ${T.SAV.b}`, false, `Tu as échangé ${x_} et <i>y</i> sans résoudre. Il faut isoler ${x_} dans l’égalité <i>y</i> = ${T.SAV.a}${x_} + ${T.SAV.b}.`, `Remplace ${x_} par 0 dans ta formule : retrouves-tu <i>y</i> = ${T.SAV.b} ?`],
          ]),
          reveal: [{ p: { qr: 1 }, d: 600 }, { p: { r1: 1 }, d: 600, w: 200 }, { p: { r2: 1 }, d: 600, w: 250 }, { p: { r3: 1 }, d: 600, w: 250 }],
          apres: { html: "Défaire une fonction, c’est refaire ses opérations à l’envers. La leçon le fait pour toute fonction continue et strictement monotone." },
        },
      },

      /* ===== 2. un seul antécédent ===== */
      {
        cle: "restreindre", beat: 2, scene: "courbe", set: Z("parab3", { cb: 1, hl: 1 }), d: 1, sujet: "restreindre à un intervalle de monotonie",
        text: [`Pour <i>q</i>(${x_}) = ${x_}², on a <i>q</i>(−${ent(T.PARAB.a)}) = <i>q</i>(${ent(T.PARAB.a)}) = ${ent(T.PARAB.v)} : la valeur ${ent(T.PARAB.v)} a deux antécédents.`, "On veut que chaque valeur n’en ait qu’un.", { t: `On garde <i>q</i> sur…`, fort: true }],
        pari: {
          ...VF([
            [iv(...T.PARAB.bon), true, `Oui : sur ${iv(...T.PARAB.bon)}, <i>q</i> est strictement croissante, donc chaque valeur n’a qu’un antécédent.`],
            [iv(...T.PARAB.bRestr), false, `Sur ${iv(...T.PARAB.bRestr)}, <i>q</i> décroît puis croît : la valeur ${ent(T.PARAB.un)} a encore deux antécédents.`, `Sur ${iv(...T.PARAB.bRestr)}, combien d’antécédents a ${ent(T.PARAB.un)} ?`],
            [iv(...T.PARAB.ant), false, `Tu as pris deux antécédents de ${ent(T.PARAB.v)} comme bornes : sur ${iv(...T.PARAB.ant)}, <i>q</i> n’est pas monotone, et ${ent(T.PARAB.un)} a deux antécédents.`, `Sur ${iv(...T.PARAB.ant)}, combien d’antécédents a ${ent(T.PARAB.un)} ?`],
          ]),
          reveal: [{ p: { pa: 1 }, d: 500 }, { p: { dr: 1 }, d: 1000 }],
          apres: { html: `Sur ${iv(...T.PARAB.bon)}, chaque valeur de ${iv(0, T.fParab(T.PARAB.hi))} a un seul antécédent. ${iv(T.PARAB.lo, 0)} conviendrait aussi.` },
        },
      },
      {
        cle: "reciproque-nom", beat: 2, scene: "courbe", set: Z("parab3", { dr: 1 }), d: 1, seq: [{ p: { fl: 1 }, d: 1300, w: 200 }], sujet: "la fonction réciproque et son intervalle",
        text: [`Une [[reciproque|fonction réciproque]] défait la fonction : elle renvoie chaque valeur de <i>J</i> à son unique antécédent dans <i>I</i>.`, `Programme SM : on dit que ${f_} est une [[bijection|bijection]] de <i>I</i> sur <i>J</i>.`, { t: `${FI} remonte d’une valeur à son unique antécédent.`, fort: true, a: 0 }],
        tex: [
          ["f\\text{ continue et strictement monotone sur }I", "f continue et strictement monotone sur I"],
          ["\\Longrightarrow\\ f\\text{ admet une réciproque }f^{-1}\\text{ sur }J=f(I)", "⟹ f admet une réciproque f⁻¹ sur J = f(I)"],
          ["f^{-1}:J\\to I\\ ;\\quad y=f(x)\\iff x=f^{-1}(y)", "f⁻¹ : J → I ; y = f(x) ⟺ x = f⁻¹(y)"],
        ],
      },
      {
        cle: "expression", beat: 2, scene: "courbe", set: Z("r1", { cb: 1 }), d: 1, sujet: "trouver l’expression de f⁻¹",
        text: ["Programme SM ; en PC et SVT, le bac ne demande pas f⁻¹(x) (2024 N, II 5-a).", `<i>r</i> est continue et strictement croissante sur [0 ; +∞[, et <i>r</i>([0 ; +∞[) = [1 ; +∞[.`, `Pour <i>y</i> ≥ 1, on résout <i>y</i> = ${x_}² + 1.`, { t: `<i>r</i>⁻¹(${x_}) = ?`, fort: true }],
        pari: {
          ...VF([
            [`√(${x_} − 1)`, true, `Oui : ${x_}² = <i>y</i> − 1 et ${x_} ≥ 0 donnent ${x_} = √(<i>y</i> − 1) ; on renomme la variable.`],
            [`−√(${x_} − 1)`, false, `Tu as gardé la mauvaise branche : <i>r</i>⁻¹ prend ses valeurs dans [0 ; +∞[, donc la racine est positive.`, `<i>r</i>⁻¹ prend ses valeurs dans [0 ; +∞[. −√(${x_} − 1) peut-il en être ?`],
            [`1/(${x_}² + 1)`, false, `Tu as pris l’inverse de <i>r</i>(${x_}) : <i>r</i>⁻¹ n’est pas 1/<i>r</i>. Le −1 est une notation, pas un exposant.`, `<i>r</i>⁻¹(${ent(T.REX.y)}) doit être l’antécédent de ${ent(T.REX.y)}. Que vaut 1/(${ent(T.REX.y)}² + 1) ?`],
          ]),
          reveal: [{ p: { hl: 1, lect: 1 }, d: 900 }],
          apres: { tex: [[`r^{-1}(x)=\\sqrt{x-1},\\quad x\\in[1\\,;+\\infty[`, "r⁻¹(x) = √(x − 1), x dans [1 ; +∞["]], html: `${FI} n’est pas 1/${f_} : le −1 est une notation, pas un exposant.` },
        },
      },
      {
        cle: "image-j", beat: 2, scene: "courbe", set: Z("homo", { cb: 1, as: 1 }), d: 1, sujet: "l’intervalle de définition de la réciproque",
        text: [`<i>g</i> est strictement décroissante sur ]${ent(T.G.a)} ; ${ent(T.G.b)}] : ${M("g'(x)=\\dfrac{-2}{(x-1)^2}", "g′(x) = −2/(x − 1)²")}.`, `On a <i>g</i>(${ent(T.G.b)}) = ${ent(T.G.gb)} et ${M("\\lim_{x\\to1^{+}}g(x)=+\\infty", "lim_{x→1⁺} g(x) = +∞")}.`, { t: `<i>g</i>⁻¹ est définie sur <i>J</i> = ?`, fort: true }],
        pari: {
          ...VF([
            [`[${ent(T.G.gb)} ; +∞[`, true, `Oui : <i>g</i> décroît, la borne fermée ${ent(T.G.b)} donne la borne fermée ${ent(T.G.gb)}, et la borne ouverte ${ent(T.G.a)} donne la limite +∞.`],
            [`]${ent(T.G.a)} ; ${ent(T.G.b)}]`, false, `Tu as recopié <i>I</i> : <i>J</i> est l’ensemble des valeurs de <i>g</i>, pas celui de ses antécédents.`, `<i>J</i> est l’ensemble des valeurs de <i>g</i>. ${ent(T.G.b)} en est-il une ?`],
            [`]${ent(T.G.gb)} ; +∞[`, false, `Tu as pris la valeur atteinte pour une borne ouverte : <i>g</i>(${ent(T.G.b)}) = ${ent(T.G.gb)} est bien prise.`, `<i>g</i>(${ent(T.G.b)}) = ${ent(T.G.gb)} : la valeur ${ent(T.G.gb)} est-elle prise ?`],
          ]),
          reveal: [{ p: { j: 1 }, d: 1000 }],
          apres: { html: `<i>g</i> décroît : la borne fermée donne la borne fermée, la borne ouverte donne la limite. <b>J se calcule, il ne se recopie pas.</b>` },
        },
      },

      /* ===== 3. la courbe de f⁻¹ ===== */
      {
        cle: "point-reflet", beat: 3, scene: "reflet", set: Z("cube", { cb: 1, pa: 1 }), d: 1, sujet: "un point de la courbe de f⁻¹",
        text: [`${fx_} = ${x_}³ est continue et strictement croissante sur ℝ, et <i>f</i>(ℝ) = ℝ : ${f_} admet une réciproque définie sur ℝ.`, `On a <i>f</i>(${ent(T.PREF.a)}) = ${ent(T.PREF.b)}.`, { t: `Quel point est sur la courbe de ${FI} ?`, fort: true }],
        pari: {
          ...VF([
            [`(${ent(T.PREF.b)} ; ${ent(T.PREF.a)})`, true, `Oui : ${FI}(${ent(T.PREF.b)}) est l’antécédent de ${ent(T.PREF.b)}, soit ${ent(T.PREF.a)}.`],
            [`(${ent(-T.PREF.a)} ; ${ent(-T.PREF.b)})`, false, `Tu as pris le symétrique par rapport à l’origine, sans échanger les coordonnées. Ce point est sur la courbe de ${f_}, pas sur celle de ${FI}.`, `${FI}(${ent(T.PREF.b)}) est l’antécédent de ${ent(T.PREF.b)}. Lequel ?`],
            [`(${ent(T.PREF.a)} ; −1/${ent(-T.PREF.b)})`, false, `${FI}(${ent(T.PREF.a)}) n’est pas 1/<i>f</i>(${ent(T.PREF.a)}) : l’inverse d’un nombre n’est pas son antécédent.`, `Quel nombre a pour cube ${ent(T.PREF.b)} ?`],
          ]),
          reveal: [{ p: { diag: 1 }, d: 700 }, { p: { pa2: 1 }, d: 700 }, { p: { perp: 1 }, d: 600 }],
          apres: { html: "Échanger les coordonnées, c’est la symétrie par rapport à <i>y</i> = <i>x</i>." },
        },
      },
      {
        cle: "pliage", beat: 3, scene: "reflet", set: Z("cube", { cb: 1, pa: 1, pa2: 1, perp: 1, diag: 1, pl: 1 }), d: 1, ctl: "plie",
        need: () => !!(S.pOk || S.pMontre), needLabel: "Plie la figure d’abord", sujet: "la symétrique par rapport à y = x",
        text: [`Plie la figure le long de la droite <i>y</i> = ${x_} : la courbe de ${f_} glisse sur son reflet.`],
      },
      {
        cle: "sens-pari", beat: 3, scene: "reflet", set: Z("homoS", { cb: 1, as: 1, diag: 1 }), d: 1, sujet: "le sens de variation de la réciproque",
        text: [`<i>g</i> est strictement décroissante sur ]${ent(T.G.a)} ; ${ent(T.G.b)}] et <i>g</i>⁻¹ est définie sur <i>J</i> = [${ent(T.G.gb)} ; +∞[.`, { t: `Sur <i>J</i>, <i>g</i>⁻¹…`, fort: true }],
        pari: {
          ...BET([
            ["décroît, comme <i>g</i>", "Oui : le miroir échange <i>x</i> et <i>y</i> sans retourner la montée. Regarde le reflet, qui descend aussi de gauche à droite.", 1],
            ["croît : le miroir renverse le sens", "Regarde : en descendant de gauche à droite, le reflet descend aussi."],
            ["croît, comme 1/<i>g</i>, l’inverse de <i>g</i>", "1/<i>g</i> croît bien, mais <i>g</i>⁻¹ n’est pas 1/<i>g</i>."],
          ]),
          reveal: [{ p: { rf: 1 }, d: 1800 }],
          apres: { html: `Le miroir échange <i>x</i> et <i>y</i> sans retourner la montée : ${FI} a le sens de variation de ${f_}.` },
        },
      },
      {
        cle: "asymptote", beat: 3, scene: "reflet", set: Z("h2", { cb: 1, as: 1, diag: 1 }), d: 1, sujet: "l’asymptote dans le miroir",
        text: [`<i>h</i> est continue et strictement croissante sur ]0 ; +∞[ : elle admet une réciproque.`, `On a ${M("\\lim_{x\\to+\\infty}h(x)=2", "lim_{x→+∞} h(x) = 2")} : la droite <i>y</i> = ${ent(T.H2.c)} est asymptote à la courbe de <i>h</i>.`, { t: `Sa symétrique, pour la courbe de <i>h</i>⁻¹ :`, fort: true }],
        pari: {
          ...VF([
            [`l’asymptote verticale <i>x</i> = ${ent(T.H2.c)}`, true, `Oui : l’asymptote <i>y</i> = ${ent(T.H2.c)} devient <i>x</i> = ${ent(T.H2.c)} dans la symétrie par rapport à la première bissectrice.`],
            [`l’asymptote horizontale <i>y</i> = ${ent(T.H2.c)}`, false, `Tu as gardé la direction de l’asymptote. Le miroir change les rôles de <i>x</i> et <i>y</i> : une horizontale ne peut pas rester horizontale.`, `Le point (5 ; ${fr(T.fH(5), 1)}) devient (${fr(T.fH(5), 1)} ; 5). Quand l’ordonnée grandit, de quoi l’abscisse s’approche-t-elle ?`],
            [`l’asymptote horizontale <i>y</i> = ${ent(-T.H2.c)}`, false, `Tu as gardé la direction de l’asymptote et changé le signe de la valeur : le miroir échange les rôles de <i>x</i> et <i>y</i>, sans les opposer, et une horizontale devient verticale.`, `Le point (5 ; ${fr(T.fH(5), 1)}) devient (${fr(T.fH(5), 1)} ; 5). Quand l’ordonnée grandit, de quoi l’abscisse s’approche-t-elle ?`],
          ]),
          reveal: [{ p: { rf: 1 }, d: 1500 }, { p: { as2: 1 }, d: 700 }],
          apres: { html: `Dans la symétrie par rapport à la première bissectrice, l’asymptote <i>y</i> = ${ent(T.H2.c)} devient <i>x</i> = ${ent(T.H2.c)}. <i>h</i>⁻¹ est définie sur ]−∞ ; ${ent(T.H2.c)}[.` },
        },
      },

      /* ===== 4. la pente de f⁻¹ ===== */
      {
        cle: "pente-pari", beat: 4, scene: "reflet", set: Z("k3", { cb: 1, diag: 1, pa: 1, tn: 1 }), d: 1, sujet: "la pente de la tangente reflétée",
        text: [`${M("k'(x)=3(x-1)^2", "k′(x) = 3(x − 1)²")}, donc <i>k</i>′(${ent(T.K3.a)}) = ${ent(T.K3.m)} ; le point (${ent(T.K3.a)} ; ${ent(T.K3.fa)}) est sur <i>y</i> = ${x_}.`, { t: `Reflétée dans <i>y</i> = ${x_}, la pente de cette tangente devient…`, fort: true }],
        pari: {
          ...BET([
            [inv(T.K3.m), `Oui : le triangle a échangé ses côtés, avancer de ${ent(T.K3.m)} pour monter de 1.`, 1],
            [ent(T.K3.m), `Le triangle a échangé ses côtés : avancer de ${ent(T.K3.m)} pour monter de 1, et non l’inverse.`],
            [ent(-T.K3.m), "La reflétée monte encore : sa pente reste positive."],
          ]),
          reveal: [{ p: { rf: 1 }, d: 900 }, { p: { rb: 1 }, d: 2400 }],
          apres: { html: "Le miroir échange avancer et monter : <b>une pente <i>m</i> devient 1/<i>m</i></b>." },
        },
      },
      {
        cle: "rappel", beat: 4, scene: "reflet", set: Z("cube", { cb: 1, rf: 1, diag: 1 }), d: 1, sujet: "rappel de mi-parcours",
        text: ["Mi-parcours : c’est le bon moment pour une pause, puis un rappel sur l’intervalle J.", { t: `<i>f</i>(${x_}) = ${ent(T.RAP.c)} − ${ent(T.RAP.m)}${x_} sur ${iv(T.RAP.a, T.RAP.b)}. ${FI} est définie sur…`, fort: true }],
        verifie: {
          ...VF([
            [iv(T.RAP.fb, T.RAP.fa), true, `Oui : ${f_} décroît de ${ent(T.RAP.fa)} à ${ent(T.RAP.fb)}, donc <i>J</i> = ${iv(T.RAP.fb, T.RAP.fa)}.`],
            [iv(T.RAP.a, T.RAP.b), false, `Tu as recopié <i>I</i> : ${FI} est définie sur l’ensemble des valeurs de ${f_}.`, `<i>J</i> est l’ensemble des valeurs de ${f_}. Que valent <i>f</i>(${T.RAP.a}) et <i>f</i>(${T.RAP.b}) ?`],
            [`[${ent(T.RAP.fa)} ; ${ent(T.RAP.fb)}]`, false, `Tu as rangé les bornes dans l’ordre de ${T.RAP.a} puis ${T.RAP.b}. ${f_} décroît : l’intervalle s’écrit du plus petit au plus grand.`, `Dans un intervalle [a ; b], lequel est le plus petit des deux nombres ?`],
          ]),
          apres: { html: "<i>J</i> se calcule : quand <i>f</i> décroît, les bornes s’échangent." },
        },
      },
      {
        cle: "formule", beat: 4, scene: "reflet", set: Z("k3", { cb: 1, diag: 1, rf: 1, pc: 1, pc2: 1 }), d: 1, sujet: "la formule de la dérivée de la réciproque",
        text: [`Un point courant (<i>a</i> ; <i>b</i>) de la courbe de <i>k</i> a pour reflet (<i>b</i> ; <i>a</i>) : les pentes de leurs tangentes sont <i>m</i> et 1/<i>m</i>.`, "Pour y voir clair, on part de la composée."],
        deriv: [
          { tex: "f\\bigl(f^{-1}(y)\\bigr)=y\\quad\\text{pour tout }y\\text{ de }J", alt: "f(f⁻¹(y)) = y pour tout y de J", r: `${FI}(<i>y</i>) est l’antécédent de <i>y</i>.` },
          { tex: "f'\\bigl(f^{-1}(y)\\bigr)\\times\\bigl(f^{-1}\\bigr)'(y)=1", alt: "f′(f⁻¹(y)) × (f⁻¹)′(y) = 1", r: `Dérivée d’une composée (leçon A), en admettant ici que ${FI} est dérivable en <i>y</i>.` },
        ],
        pari: {
          label: `La ligne suivante${NNB}?`,
          ...VF([
            [`(${FI})′(<i>y</i>) = 1/<i>f</i>′(${FI}(<i>y</i>)), si <i>f</i>′(${FI}(<i>y</i>)) ≠ 0`, true, `Oui : on divise la ligne 2 par <i>f</i>′(${FI}(<i>y</i>)), qui n’est pas nul.`],
            [`(${FI})′(<i>y</i>) = 1/<i>f</i>′(<i>y</i>), si <i>f</i>′(<i>y</i>) ≠ 0`, false, `Tu as dérivé ${f_} au point d’arrivée <i>y</i>. La ligne 2 dit que ${f_}′ se calcule en ${FI}(<i>y</i>).`, "Dans la ligne 2, en quel point f′ est-elle calculée ?"],
            [`(${FI})′(<i>y</i>) = <i>f</i>′(<i>y</i>), si <i>f</i>′(<i>y</i>) ≠ 0`, false, `Tu as oublié l’inverse et dérivé ${f_} au point d’arrivée <i>y</i> : la ligne 2 est un produit égal à 1, donc (${FI})′(<i>y</i>) est l’inverse de <i>f</i>′(${FI}(<i>y</i>)).`, "La ligne 2 est un produit égal à 1. Que vaut alors (f⁻¹)′(y), et en quel point f′ est-elle calculée ?"],
          ]),
          apres: { tex: [["\\bigl(f^{-1}\\bigr)'(b)=\\dfrac{1}{f'(a)}\\quad\\text{avec }a=f^{-1}(b)", "(f⁻¹)′(b) = 1/f′(a), avec a = f⁻¹(b)"]], html: `<b>On dérive ${f_} au point de départ <i>a</i>, jamais au point d’arrivée <i>b</i>.</b>` },
        },
      },
      {
        cle: "verticale-pari", beat: 4, scene: "reflet", set: Z("k3v", { cb: 1, diag: 1, pa: 1, tn: 1 }), d: 1, sujet: "une tangente horizontale dans le miroir",
        text: [`${M("k'(x)=3(x-1)^2", "k′(x) = 3(x − 1)²")}, donc <i>k</i>′(${ent(T.K3.v)}) = ${ent(T.K3.mv)}. Le point (${ent(T.K3.v)} ; ${ent(T.K3.fv)}) est sur <i>y</i> = ${x_} : il est son propre reflet.`, { t: `Reflétée dans <i>y</i> = ${x_}, la tangente horizontale devient…`, fort: true }],
        pari: {
          ...BET([
            ["verticale : <i>k</i>⁻¹ n’est pas dérivable en 1", "Oui : le miroir échange avancer et monter. Une droite qui avance sans monter devient une droite qui monte sans avancer.", 1],
            ["horizontale : (<i>k</i>⁻¹)′(1) = 0", "Tu as gardé la tangente. Le miroir change sa direction : l’horizontale <i>y</i> = 1 devient la verticale <i>x</i> = 1."],
            ["deux demi-tangentes : un point anguleux en 1", "<i>k</i> est dérivable en 1 : sa courbe a une seule tangente, pas deux demi-tangentes. Son reflet aussi : une seule tangente, verticale."],
          ]),
          reveal: [{ p: { rf: 1 }, d: 1400 }, { p: { rb: 1 }, d: 2000 }, { p: { note: 1 }, d: 500 }],
          apres: { html: `Si <i>k</i>⁻¹ était dérivable en 1, la ligne 2 de la formule donnerait <i>k</i>′(1) × (<i>k</i>⁻¹)′(1) = 1, soit 0 = 1 : <i>k</i>⁻¹ n’est pas dérivable en 1, sa tangente est verticale. <b>Avant d’écrire 1/<i>f</i>′(<i>a</i>), on vérifie <i>f</i>′(<i>a</i>) ≠ 0.</b>` },
        },
      },

      /* ===== 5. retour à l'énigme ===== */
      {
        cle: "retour-cube", beat: 5, scene: "reflet", set: Z("cube0", { cb: 1, diag: 1, pa: 1, tn: 1, v: T.CUBE.V1 }), d: 1, sujet: "la pente de la courbe du côté",
        text: () => {
          const r = ctx.rep("cube-pari");
          const mem = r === 0 ? `Tu avais parié sur ${ent(T.CUBE.mm)} mm : voici pourquoi.` : r === 1 ? "Tu avais parié que le côté grandit comme le volume : voici pourquoi il grandit moins." : r === 2 ? `Tu avais parié sur ${ent(T.CUBE.linDm)} dm : voici pourquoi c’est bien moins.` : "Voici pourquoi.";
          return ["Deux questions restaient : le côté est-il une fonction du volume, et pourquoi si peu ?", mem];
        },
        deriv: [
          { tex: "c=f^{-1}(V),\\quad f(c)=c^{3}", alt: "c = f⁻¹(V), avec f(c) = c³", r: "c ↦ c³ est continue et strictement croissante sur [0 ; +∞[ : à chaque volume, un seul côté (le curseur)." },
          { tex: "f'(c)=3c^{2}", alt: "f′(c) = 3c²", r: "Dérivée de c³." },
        ],
        pari: {
          label: `La pente de la courbe du côté, au volume ${ent(T.CUBE.V0)} L : (${FI})′(${ent(T.CUBE.V0)}) = ?`,
          ...VF([
            [inv(T.CUBE.fp0), true, `Oui : on dérive ${f_} au point de départ ${ent(T.CUBE.c0)}, <i>f</i>′(${ent(T.CUBE.c0)}) = ${ent(T.CUBE.fp0)}, et le miroir inverse la pente.`],
            [inv(T.CUBE.fpV), false, `Tu as dérivé ${f_} au point d’arrivée : <i>f</i>′(${ent(T.CUBE.V0)}) = ${ent(T.CUBE.fpV)}. La formule demande <i>f</i>′(${FI}(${ent(T.CUBE.V0)})) = <i>f</i>′(${ent(T.CUBE.c0)}).`, `${ent(T.CUBE.V0)} est un volume. En quel côté dérive-t-on c³ ?`],
            [ent(T.CUBE.fp0), false, `${ent(T.CUBE.fp0)} est la pente de la courbe du volume. Celle du côté est son inverse.`, "Que fait le miroir y = x à une pente ?"],
          ]),
          reveal: [{ p: { rf: 1, sw: 1, pa2: 1, cb: 0, pa: 0, tn: 0, hl: 0 }, d: 1300 }, { p: { tm: 1 }, d: 900 }, { p: { hl2: 1 }, d: 800 }],
          apres: {
            tex: [[`f^{-1}(${ent(T.CUBE.V0)})=${ent(T.CUBE.c0)},\\quad f'(${ent(T.CUBE.c0)})=${ent(T.CUBE.fp0)}`, `f⁻¹(${ent(T.CUBE.V0)}) = ${ent(T.CUBE.c0)}, f′(${ent(T.CUBE.c0)}) = ${ent(T.CUBE.fp0)}`], [`\\bigl(f^{-1}\\bigr)'(${ent(T.CUBE.V0)})=\\dfrac{1}{f'(${ent(T.CUBE.c0)})}=${invTex(T.CUBE.fp0)}`, `(f⁻¹)′(${ent(T.CUBE.V0)}) = 1/f′(${ent(T.CUBE.c0)}) = ${inv(T.CUBE.fp0)}`]],
            html: `Une image : près de ${ent(T.CUBE.V0)} L, la courbe du côté suit presque sa tangente ; 1 L de plus, le côté grandit d’à peu près ${inv(T.CUBE.fp0)} dm, environ ${ent(T.CUBE.penteMm)} mm. <b>Le côté est la réciproque du volume : sa pente est l’inverse.</b>`,
          },
        },
      },

      /* ===== 6. au bac ===== */
      {
        cle: "bac", beat: 6, scene: "reflet", set: Z("bac20"), d: 1, sujet: "premier geste : l’existence de la réciproque",
        text: ["Bac Sciences expérimentales 2020, session normale (problème, question 8).", { t: "Quel est le premier geste pour 8-a ?", fort: true }],
        html: () => ENONCE([
          `On considère la fonction numérique ${I("f")} définie sur ℝ par ${M("f(x)=-x+\\dfrac{5}{2}-\\dfrac{1}{2}e^{x-2}\\left(e^{x-2}-4\\right)", "f(x) = −x + 5/2 − (1/2)e^{x−2}(e^{x−2} − 4)")}`,
          `8. a) (0,5) Montrer que la fonction ${I("f")} admet une fonction réciproque ${I("f")}<sup>−1</sup> définie sur ℝ`,
          `b) (0,75) Construire dans le même repère ${OIJ} la courbe représentative de la fonction ${I("f")}<sup>−1</sup> <i>(remarquer que la droite (Δ) est perpendiculaire à la première bissectrice du repère)</i>`,
          `c) (0,5) Calculer ${M("\\left(f^{-1}\\right)'(2-\\ln 3)", "(f⁻¹)′(2 − ln 3)")} <i>(Remarquer que ${M("f^{-1}(2-\\ln 3)=2+\\ln 3", "f⁻¹(2 − ln 3) = 2 + ln 3")})</i>`,
        ]) + ADMIS(`Questions 1, 2-a et 4-a, supposées traitées : ${M("\\lim_{-\\infty}f=+\\infty", "lim_{−∞} f = +∞")}, ${M("\\lim_{+\\infty}f=-\\infty", "lim_{+∞} f = −∞")} ; (Δ) : ${M("y=-x+\\dfrac{5}{2}", "y = −x + 5/2")} est asymptote à (C) en −∞ ; ${M("f'(x)=-\\left(e^{x-2}-1\\right)^2", "f′(x) = −(e^{x−2} − 1)²")}. Et e<sup>ln 3</sup> = 3, e<sup>−ln 3</sup> = 1/3.`, "limites, f′, e<sup>ln 3</sup>") + VIRG,
        pari: {
          ...VF([
            ["dire que f est continue et strictement décroissante sur ℝ, puis calculer ses limites aux bornes", true, `Oui : continue et strictement monotone sur ℝ, puis les limites donnent <i>f</i>(ℝ) = ℝ. Le sujet ne demande pas ${FI}(${x_}).`],
            ["résoudre l’équation f(x) = y pour écrire f⁻¹(x), puis vérifier que f⁻¹ est définie sur ℝ", false, `Le sujet demande l’existence de ${FI}, pas son expression : il faut la continuité, la stricte monotonie et les limites.`, "8-a demande-t-il l’expression de f⁻¹ ?"],
            ["montrer que f′(x) &lt; 0 pour tout réel x, puis conclure que f est strictement décroissante", false, `Tu as exigé <i>f</i>′ &lt; 0 partout : <i>f</i>′(2) = 0, et pourtant <i>f</i> est strictement décroissante, car <i>f</i>′ ne s’annule qu’en un point.`, "Que vaut f′(2) ?"],
          ]),
          apres: { html: "Le sujet ne demande pas f⁻¹(x) : la continuité, la stricte monotonie et les limites suffisent." },
        },
      },
      {
        cle: "bac-calc", beat: 6, scene: "reflet", set: Z("bac20", { cb: 1, as: 1, pa: 1 }), d: 1, sujet: "la dérivée de la réciproque au bac",
        text: [`Pour 8-b et 8-c, on revient à la courbe de ${f_} et à (Δ). Puis on choisit la ligne 4.`],
        html: () => ENONCE([
          `8. b) (0,75) Construire dans le même repère ${OIJ} la courbe représentative de la fonction ${I("f")}<sup>−1</sup> <i>(remarquer que la droite (Δ) est perpendiculaire à la première bissectrice du repère)</i>`,
          `c) (0,5) Calculer ${M("\\left(f^{-1}\\right)'(2-\\ln 3)", "(f⁻¹)′(2 − ln 3)")} <i>(Remarquer que ${M("f^{-1}(2-\\ln 3)=2+\\ln 3", "f⁻¹(2 − ln 3) = 2 + ln 3")})</i>`,
        ]),
        deriv: [
          { tex: "f'(x)=-\\left(e^{x-2}-1\\right)^2\\le 0,\\ \\text{nulle seulement en }2", alt: "f′(x) = −(e^{x−2} − 1)² ≤ 0, nulle seulement en 2", r: "f est dérivable, donc continue, sur ℝ. Un seul zéro de f′ n’empêche pas la stricte monotonie (leçon A) : f est strictement décroissante sur ℝ." },
          { tex: `${lim("-\\infty", "f=+\\infty")},\\quad ${lim("+\\infty", "f=-\\infty")},\\ \\text{donc }f(\\mathbb{R})=\\mathbb{R}`, alt: "lim_{−∞} f = +∞, lim_{+∞} f = −∞, donc f(ℝ) = ℝ", r: "8-a : f admet une réciproque f⁻¹ définie sur ℝ." },
          { tex: "\\begin{aligned}&\\text{La courbe de }f^{-1}\\text{ est la symétrique de }(\\mathcal{C})\\\\&\\text{par rapport à la droite }y=x\\end{aligned}", alt: "la courbe de f⁻¹ est la symétrique de (C) par rapport à la première bissectrice, la droite y = x", r: "8-b : A(2,2) est sur y = x, donc sur les deux courbes, et f′(2) = 0 y donne à f⁻¹ une tangente verticale. (Δ) est perpendiculaire à y = x, donc sa propre symétrique.", p: { rf: 1, diag: 1 }, d: 1200 },
        ],
        pari: {
          label: `8-c, ligne 4 : ${FI}(2 − ln 3) = 2 + ln 3 (remarque du sujet) et…`,
          ...VF([
            [`<i>f</i>′(2 + ln 3) = −(e<sup>ln 3</sup> − 1)² = −${ent(T.B20.eln3 - 1)}² = ${ent(T.B20.fp)} ≠ 0`, true, `Oui : on dérive ${f_} au point ${FI}(2 − ln 3) = 2 + ln 3, pas en 2 − ln 3.`],
            [`<i>f</i>′(2 − ln 3) = −(e<sup>−ln 3</sup> − 1)² = ${fracTxt(T.B20.fpMauvais)} ≠ 0`, false, `Tu as dérivé ${f_} au point 2 − ln 3, le point d’arrivée. La formule demande <i>f</i>′(${FI}(2 − ln 3)) = <i>f</i>′(2 + ln 3).`, "La remarque du sujet donne f⁻¹(2 − ln 3). À quoi sert-elle ?"],
            [`<i>f</i>′(2 − ln 3) = (e<sup>−ln 3</sup> − 1)² = ${fracTxt(-T.B20.fpMauvais)} ≠ 0`, false, `Tu as dérivé ${f_} au point 2 − ln 3, le point d’arrivée, et perdu le signe moins : <i>f</i>′(${x_}) = −(e<sup>${x_}−2</sup> − 1)² est négatif ou nul, et la formule demande <i>f</i>′(2 + ln 3).`, "<i>f</i>′(<i>x</i>) = −(e<sup><i>x</i>−2</sup> − 1)² : quel est son signe ? Et à quoi sert la remarque du sujet ?"],
          ]),
          reveal: [{ p: { rf: 1, diag: 1, tn: 1 }, d: 800 }, { p: { tn2: 1 }, d: 1200 }],
          apres: { tex: [[`\\bigl(f^{-1}\\bigr)'(2-\\ln 3)=\\dfrac{1}{f'(2+\\ln 3)}=${fracTex(T.B20.pente)}`, `(f⁻¹)′(2 − ln 3) = 1/f′(2 + ln 3) = ${fracTxt(T.B20.pente)}`]], html: "Barème imprimé du sujet : 8-a 0,5 ; 8-b 0,75 ; 8-c 0,5." },
        },
      },
      {
        cle: "bac-2", beat: 6, scene: "reflet", set: Z("bac21"), d: 1, sujet: "l’intervalle J au bac",
        text: ["Bac Sciences expérimentales 2021, session normale (problème, question 7). À toi de compléter la copie.", { t: "Quelle est la ligne qui donne J ?", fort: true }],
        html: () => ENONCE([
          `Soit la fonction ${I("f")} définie sur [0, +∞[ par : ${I("f")}(0) = 0 et ${I("f")}(${x_}) = 2${x_} ln ${x_} − 2${x_} si ${x_} &gt; 0`,
          `7. Soit ${I("g")} la restriction de la fonction ${I("f")} à l’intervalle [1, +∞[`,
          `a) (0,5) Montrer que la fonction ${I("g")} admet une fonction réciproque ${I("g")}<sup>−1</sup> définie sur un intervalle ${I("J")} qu’on déterminera.`,
          `b) (0,75) Construire dans le même repère ${OIJ2} la courbe représentative de la fonction ${I("g")}<sup>−1</sup>`,
        ]) + ADMIS(`Questions 2-a et 3-b, supposées traitées : ${M("\\lim_{+\\infty}f=+\\infty", "lim_{+∞} f = +∞")} ; ${M("f'(x)=2\\ln x", "f′(x) = 2 ln x")} sur ]0, +∞[. Et ln 1 = 0, ln ${x_} &gt; 0 si ${x_} &gt; 1.`, "limite, f′, ln 1"),
        deriv: [{ tex: "g'(x)=2\\ln x>0\\ \\text{pour }x>1,\\quad g'(1)=0", alt: "g′(x) = 2 ln x > 0 pour x > 1 et g′(1) = 0", r: "g′ > 0 sur ]1, +∞[ et g est continue sur [1, +∞[ : g est strictement croissante sur [1, +∞[." }],
        pari: {
          ...VF([
            [`<i>g</i>(1) = ${ent(T.B21.g1)} et lim<sub>+∞</sub> <i>g</i> = +∞, donc <i>J</i> = <i>g</i>([1, +∞[) = [${ent(T.B21.g1)}, +∞[`, true, `Oui : <i>g</i> croît, donc <i>J</i> va de <i>g</i>(1) = ${ent(T.B21.g1)}, valeur prise, à la limite +∞.`],
            [`<i>g</i> est définie sur [1, +∞[, donc <i>J</i> = [1, +∞[`, false, `Tu as recopié <i>I</i> : <i>J</i> est l’ensemble des valeurs de <i>g</i>, pas son ensemble de définition.`, `<i>J</i> est l’ensemble des valeurs de <i>g</i>. Que vaut <i>g</i>(1) ?`],
            [`<i>g</i>(1) = ${ent(T.B21.g1)} et lim<sub>+∞</sub> <i>g</i> = +∞, donc <i>J</i> = ]${ent(T.B21.g1)}, +∞[`, false, `Tu as pris la valeur atteinte pour une borne ouverte : <i>g</i>(1) = ${ent(T.B21.g1)} est bien prise.`, `<i>g</i>(1) = ${ent(T.B21.g1)} : la valeur ${ent(T.B21.g1)} est-elle prise ?`],
            [`<i>g</i> est définie sur [1, +∞[ et lim<sub>+∞</sub> <i>g</i> = +∞, donc <i>J</i> = ]1, +∞[`, false, `Tu as recopié <i>I</i> et ouvert la borne : <i>J</i> est l’ensemble des valeurs de <i>g</i>, et <i>g</i>(1) = ${ent(T.B21.g1)} est bien prise.`, `<i>J</i> est l’ensemble des valeurs de <i>g</i>. Que vaut <i>g</i>(1) ?`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }],
          apres: { html: `Ligne 2 de la copie : <i>g</i>(1) = ${ent(T.B21.g1)}, donc <i>J</i> = [${ent(T.B21.g1)}, +∞[. Barème imprimé du sujet : 7-a 0,5 ; 7-b 0,75.` },
        },
      },
      {
        cle: "bac-2-trace", beat: 6, scene: "reflet", set: Z("bac21", { cb: 1, diag: 1 }), d: 1, sujet: "le départ de la courbe de la réciproque",
        text: ["Même sujet, question 7-b : on trace la courbe de g⁻¹. À toi de choisir la ligne 3.", { t: "Où commence la courbe de g⁻¹, et comment ?", fort: true }],
        html: () => ENONCE([`7. b) (0,75) Construire dans le même repère ${OIJ2} la courbe représentative de la fonction ${I("g")}<sup>−1</sup>`]),
        deriv: [
          { tex: "g\\text{ est strictement croissante sur }[1,+\\infty[", alt: "g est strictement croissante sur [1, +∞[", r: "Ligne 1 : donnée à la question précédente." },
          { tex: `g(1)=${ent(T.B21.g1)}\\text{ et }\\lim_{+\\infty}g=+\\infty,\\ \\text{donc }J=[${ent(T.B21.g1)},+\\infty[`, alt: `g(1) = ${ent(T.B21.g1)} et lim_{+∞} g = +∞, donc J = [${ent(T.B21.g1)}, +∞[`, r: "Ligne 2 : J, la ligne que tu viens de choisir." },
        ],
        pari: {
          ...VF([
            [`en (${ent(T.B21.g1)}, ${ent(T.B21.a)}), avec une tangente verticale, car <i>g</i>′(1) = 0`, true, `Oui : le point (1, ${ent(T.B21.g1)}) devient (${ent(T.B21.g1)}, 1), et la tangente horizontale devient verticale.`],
            [`en (${ent(T.B21.a)}, ${ent(T.B21.g1)}), avec une tangente horizontale, car <i>g</i>′(1) = 0`, false, `Tu as gardé le point de ${I("g")} sans échanger les coordonnées : la courbe de ${I("g")}⁻¹ commence en (${ent(T.B21.g1)}, 1).`, `Le point (1, ${ent(T.B21.g1)}) est sur la courbe de <i>g</i>. Et son reflet ?`],
            [`en (${ent(T.B21.g1)}, ${ent(T.B21.a)}), avec une tangente horizontale, car <i>g</i>′(1) = 0`, false, `Le point est juste, mais tu as gardé la tangente horizontale : le miroir la rend verticale.`, "Que devient une droite horizontale dans la symétrie par rapport à la première bissectrice ?"],
          ]),
          reveal: [{ p: { rf: 1 }, d: 1400 }, { p: { pa2: 1, tn2: 1 }, d: 800 }],
          apres: { html: `Ligne 3 : la courbe de g⁻¹ part de (${ent(T.B21.g1)}, ${ent(T.B21.a)}) avec une tangente verticale. Barème imprimé du sujet : 7-b 0,75.` },
        },
      },

      {
        cle: "bac-redige", beat: 6, scene: "reflet", set: Z("bac22"), d: 1,
        text: ["Une question neuve, à rédiger seul : Sciences expérimentales, 2022, session normale, problème."],
        html: () => ENONCE([
          `On considère la fonction numérique ${M("f", "f")} définie sur ${M("\\mathbb{R}", "ℝ")} par ${M("f(x)=x\\left(e^{\\frac{x}{2}}-1\\right)^2", "f(x) = x(e^{x/2} − 1)²")}`,
          `7. a) (0,5) Montrer que la fonction ${M("f", "f")} admet une fonction réciproque ${M("f^{-1}", "f⁻¹")} définie sur ${M("\\mathbb{R}", "ℝ")}`,
          `b) (0,25) Calculer ${M("\\left(f^{-1}\\right)'(\\ln 4)", "(f⁻¹)′(ln 4)")}`,
        ]) + `<p>On a trouvé avant : ${M("\\lim_{-\\infty}f=-\\infty", "lim_{−∞} f = −∞")}, ${M("\\lim_{+\\infty}f=+\\infty", "lim_{+∞} f = +∞")}, ${M("f(\\ln 4)=\\ln 4", "f(ln 4) = ln 4")} et ${M("f'(x)=\\left(e^{\\frac{x}{2}}-1\\right)^2+x\\,e^{\\frac{x}{2}}\\left(e^{\\frac{x}{2}}-1\\right)", "f′(x) = (e^{x/2} − 1)² + x e^{x/2}(e^{x/2} − 1)")}, avec ${M("f'(x)\\ge0", "f′(x) ≥ 0")} sur ℝ. Rappel : ${M("e^{\\frac{\\ln 4}{2}}=2", "e^{ln 4/2} = 2")}.</p>`,
        redige: {
          sur: 0.75, p: { cb: 1, rf: 1, diag: 1, pa: 1 },
          consigne: "Prends une feuille. Rédige les deux questions, comme au bac. Ensuite, on compare.",
          indices: ["Question a : deux propriétés de <i>f</i> donnent la réciproque, puis les limites donnent l’intervalle où elle est définie.", `Question b : cherche d’abord ${FI}(ln 4), puis dérive ${f_} en ce point.`],
          lignes: [
            { t: `J’ai écrit que ${f_} est continue sur ℝ, car dérivable, et strictement croissante, car ${f_}′ ≥ 0 et ne s’annule qu’en 0.`, p: 0.25 },
            { t: `J’ai calculé l’image, l’intervalle où ${FI} est définie : ${M("f(\\mathbb{R})=\\left]\\lim_{-\\infty}f,\\ \\lim_{+\\infty}f\\right[=\\mathbb{R}.", "f(ℝ) = ]lim_{−∞} f, lim_{+∞} f[ = ℝ.")}`, p: 0.25 },
            { t: `J’ai écrit ${FI}(ln 4) = ln 4, car ${f_}(ln 4) = ln 4, puis ${nwt(`${f_}′(ln 4) = (2 − 1)² + ln 4 × 2 × (2 − 1)`)} ${nwt("= 1 + 2 ln 4 ≠ 0")}.`, p: 0.125 },
            { t: `J’ai conclu : ${nwt(`(${FI})′(ln 4) = 1/${f_}′(ln 4)`)} ${nwt("= 1/(1 + 2 ln 4)")}.`, p: 0.125 },
          ],
          note: "Avec ln 4 = 2 ln 2, le résultat s’écrit aussi 1/(1 + 4 ln 2). Le sujet compte 0,5 point pour a et 0,25 point pour b. Le partage ligne par ligne est le nôtre.",
        },
      },

      /* ===== 7. Programme SM : Rolle ===== */
      {
        cle: "rolle-1691", beat: 7, scene: "der", tag: "1691", set: Z("rolle", { rac: 1 }), d: 1, sujet: "le théorème de Rolle, 1691",
        text: ["Programme SM. En PC et SVT, ce n’est pas à ton programme.", `En 1691, à Paris, l’algébriste Michel Rolle étudie les racines des polynômes. Il tire de chaque polynôme P un autre polynôme : le polynôme dérivé, notre P′.`, `Ici, P(${x_}) = ${x_}(${x_} − 1)(${x_} − 3).`, { t: "Entre les racines 1 et 3, P′ s’annule…", fort: true }],
        html: () => SAUT,
        pari: {
          ...BET([
            ["en un <i>x</i> de ]2 ; 3[", `Oui : la courbe part de 0 en 1 et y revient en 3 ; elle cesse de descendre pour remonter vers ${fr(T.ROLLE.c, 2)}, et la tangente y est horizontale.`, 1],
            ["en <i>x</i> = 2, au milieu des racines", `Le creux n’est pas au milieu : <i>P</i>′(2) = ${ent(T.ROLLE.pMil)}, la courbe descend encore en 2. Il est en (4 + √7)/3, vers ${fr(T.ROLLE.c, 2)}.`],
            ["en un <i>x</i> de ]1 ; 2[", `<i>P</i>′(2) = ${ent(T.ROLLE.pMil)} : en 2, la courbe descend encore. Le creux vient après 2.`],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1400 }, { p: { tn: 1 }, d: 700 }, { p: { mil: 1 }, d: 600 }],
          apres: { html: "Rolle l’énonce pour les polynômes : entre deux racines de P, il y a une racine de P′. Le théorème qui porte son nom vaut pour toute fonction continue sur [<i>a</i> ; <i>b</i>], dérivable sur ]<i>a</i> ; <i>b</i>[, avec <i>f</i>(<i>a</i>) = <i>f</i>(<i>b</i>)." },
        },
      },
      {
        cle: "rolle-nom", beat: 7, scene: "der", set: Z("rolle", { cb: 1, rac: 1, tn: 1 }), d: 1, seq: [{ p: { cd: 1 }, d: 1000, w: 200 }], sujet: "les hypothèses du théorème de Rolle",
        text: [`Le [[rolle|théorème de Rolle]] (admis) s’énonce pour toute fonction qui vérifie trois hypothèses.`, "Le théorème dit qu’un c existe, pas où il est.", { t: "Même hauteur aux deux bouts, dérivable entre : une tangente horizontale.", fort: true, a: 0 }],
        tex: [["f\\text{ continue sur }[a\\,;b]\\text{ et dérivable sur }]a\\,;b[", "f continue sur [a ; b] et dérivable sur ]a ; b["], ["f(a)=f(b)\\ \\Longrightarrow\\ \\exists\\,c\\in]a\\,;b[,\\ f'(c)=0", "f(a) = f(b) ⟹ il existe c dans ]a ; b[ tel que f′(c) = 0"]],
      },
      {
        cle: "rolle-abs", beat: 7, scene: "der", set: Z("abs1", { pa: 1, cd: 1 }), d: 1, sujet: "Rolle sans la dérivabilité",
        text: [`<i>f</i>(${x_}) = |${x_}| est continue sur [−1 ; 1] et <i>f</i>(−1) = <i>f</i>(1).`, { t: `Sur ]−1 ; 1[, la dérivée de ${f_}…`, fort: true }],
        pari: {
          ...BET([
            ["ne vaut jamais 0 : elle vaut −1 puis +1, et <i>f</i> n’est pas dérivable en 0", "Oui : au creux, deux demi-tangentes de pentes −1 et +1, et aucune n’est horizontale.", 1],
            ["vaut 0 en <i>x</i> = 0, au creux du V, où la tangente est horizontale", "Au creux, deux demi-tangentes de pentes −1 et +1 : aucune n’est horizontale."],
            ["vaut 0 quelque part, puisque <i>f</i>(−1) = <i>f</i>(1)", "Les hauteurs égales ne suffisent pas : il manque la dérivabilité en 0."],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1000 }, { p: { tn: 1 }, d: 800 }],
          apres: { html: "<i>f</i> n’est pas dérivable en 0 : <i>f</i>′ vaut −1 puis +1, jamais 0. Sans la dérivabilité sur ]<i>a</i> ; <i>b</i>[, Rolle ne dit rien." },
        },
      },
      {
        cle: "rolle-fprime", beat: 7, scene: "der", set: Z("cub", { cb: 1, tn: 1 }), d: 1, sujet: "appliquer Rolle à la dérivée",
        text: [`<i>d</i>′(${x_}) = 3${x_}² − 3. On veut un <i>c</i> de ]−1 ; 1[ tel que <i>d</i>″(<i>c</i>) = 0.`, { t: "On applique…", fort: true }],
        pari: {
          ...VF([
            ["Rolle à <i>d</i>′ sur [−1 ; 1]", true, "Oui : <i>d</i>″ est la dérivée de <i>d</i>′, et <i>d</i>′ prend la même valeur aux deux bouts. Rolle donne un <i>c</i> tel que <i>d</i>″(<i>c</i>) = 0."],
            ["Rolle à <i>d</i> sur [−1 ; 1]", false, `Rolle appliqué à <i>d</i> donnerait un <i>c</i> tel que <i>d</i>′(<i>c</i>) = 0, pas <i>d</i>″(<i>c</i>) = 0. De plus, <i>d</i>(−1) = ${ent(T.ROLD.fa)} et <i>d</i>(1) = ${ent(T.ROLD.fb)} diffèrent.`, "Calcule d(−1) et d(1)."],
            ["Rolle à <i>d</i>″ sur [−1 ; 1]", false, "Rolle appliqué à une fonction fait s’annuler sa dérivée : <i>d</i>″(<i>c</i>) = 0 viendrait de <i>d</i>‴, pas de <i>d</i>″.", "Rolle appliqué à une fonction fait s’annuler sa dérivée. La dérivée de quoi est <i>d</i>″ ?"],
          ]),
          reveal: [{ p: { f: "cub2", pa: 1 }, d: 900 }],
          apres: { html: "<i>d</i>′(−1) = <i>d</i>′(1) = 0, et <i>d</i>″ est la dérivée de <i>d</i>′, comme <i>d</i>′ est celle de <i>d</i> : on applique Rolle à <i>d</i>′. Ici <i>d</i>″(<i>x</i>) = 6<i>x</i> donne <i>c</i> = 0 ; au bac, <i>c</i> ne se calcule pas." },
        },
      },

      /* ===== 8. Programme SM : accroissements finis ===== */
      {
        cle: "corde-pari", beat: 8, scene: "der", set: Z("corde", { cb: 1, cd: 1, pa: 1 }), d: 1, sujet: "une tangente parallèle à la corde",
        text: [`On fait glisser, vers le haut, une droite parallèle à la corde AB, jusqu’à ce qu’elle touche la courbe de <i>s</i>(${x_}) = √${x_}.`, { t: "Elle la touche…", fort: true }],
        pari: {
          ...BET([
            [`en <i>x</i> = ${fracTxt(T.CORDE.mil)}, le milieu`, `Le contact est en ${fracTxt(T.CORDE.c)}, pas en ${fracTxt(T.CORDE.mil)} : rien n’impose le milieu.`],
            [`en un <i>x</i> de ]${ent(T.CORDE.a)} ; ${fracTxt(T.CORDE.mil)}[`, `Oui : la pente de √${x_} décroît, elle vaut ${fracTxt(T.CORDE.m)} en ${fracTxt(T.CORDE.c)} = ${fr(T.CORDE.c, 2)}, avant le milieu.`, 1],
            [`en un <i>x</i> de ]${fracTxt(T.CORDE.mil)} ; ${ent(T.CORDE.b)}[`, `La pente de √${x_} décroît : elle vaut ${fracTxt(T.CORDE.m)} avant le milieu, en ${fracTxt(T.CORDE.c)} = ${fr(T.CORDE.c, 2)}.`],
          ]),
          reveal: [{ p: { par: 1 }, d: 1600 }, { p: { ct: 1, mil: 1 }, d: 600 }],
          apres: { tex: [[`s'(c)=\\dfrac{1}{2\\sqrt{c}}=${fracTex(T.CORDE.m)}\\iff c=${fracTex(T.CORDE.c)}`, `s′(c) = 1/(2√c) = ${fracTxt(T.CORDE.m)} ⟺ c = ${fracTxt(T.CORDE.c)}`]], html: "Le contact n’est pas au milieu : on ne calcule pas c au bac, on s’en sert." },
        },
      },
      {
        cle: "taf-nom", beat: 8, scene: "der", set: Z("corde", { cb: 1, cd: 1, pa: 1, par: 1, ct: 1 }), d: 1, seq: [{ p: { tl: 1 }, d: 800, w: 200 }], sujet: "le théorème des accroissements finis",
        text: [`Le [[taf|théorème des accroissements finis]] (admis) généralise Rolle : c’est le cas <i>f</i>(<i>a</i>) = <i>f</i>(<i>b</i>) qui donne Rolle.`, `Une moyenne de ${ent(T.RADAR.v)} km/h entre deux radars : à un instant, le compteur affichait ${ent(T.RADAR.v)}.`, { t: "Une tangente au moins est parallèle à la corde.", fort: true, a: 0 }],
        tex: [["f\\text{ continue sur }[a\\,;b]\\text{ et dérivable sur }]a\\,;b[", "f continue sur [a ; b] et dérivable sur ]a ; b["], ["\\Longrightarrow\\ \\exists\\,c\\in]a\\,;b[,\\ f(b)-f(a)=f'(c)(b-a)", "⟹ il existe c dans ]a ; b[ tel que f(b) − f(a) = f′(c)(b − a)"]],
      },
      {
        cle: "taf-encadre", beat: 8, scene: "der", set: Z("tafe", { cb: 1, cd: 1, pa: 1 }), d: 1, sujet: "encadrer une expression par le théorème des accroissements finis",
        text: [`Pour tout <i>t</i> &gt; 0, le théorème sur [1 ; 1 + <i>t</i>] donne un <i>c</i>, avec 1 &lt; <i>c</i> &lt; 1 + <i>t</i>. On ne connaît pas <i>c</i>.`, { t: `Donc, pour tout <i>t</i> &gt; 0 :`, fort: true }],
        tex: [["\\sqrt{1+t}-1=\\dfrac{t}{2\\sqrt{c}},\\quad 1<c<1+t", "√(1 + t) − 1 = t/(2√c), avec 1 < c < 1 + t"]],
        pari: {
          ...VF([
            ["<i>t</i>/(2√(1 + <i>t</i>)) &lt; √(1 + <i>t</i>) − 1 &lt; <i>t</i>/2", true, "Oui : <i>c</i> est coincé entre 1 et 1 + <i>t</i>, et 1/(2√<i>c</i>) décroît, donc <i>t</i>/(2√<i>c</i>) est entre <i>t</i>/(2√(1 + <i>t</i>)) et <i>t</i>/2."],
            ["<i>t</i>/2 &lt; √(1 + <i>t</i>) − 1 &lt; <i>t</i>/(2√(1 + <i>t</i>))", false, "Tu as inversé les bornes : quand <i>c</i> grandit, 1/(2√<i>c</i>) diminue, donc la borne la plus grande est celle de <i>c</i> = 1.", "Quand <i>c</i> grandit, 1/(2√<i>c</i>) grandit-elle ou diminue-t-elle ?"],
            ["√(1 + <i>t</i>) − 1 = <i>t</i>/(2√(1 + <i>t</i>/2))", false, "Tu as pris <i>c</i> au milieu de [1 ; 1 + <i>t</i>]. Le théorème ne dit pas où est <i>c</i>, seulement qu’il existe.", "Le théorème dit-il où est <i>c</i> ?"],
          ]),
          reveal: [{ p: { tn: 1 }, d: 1000 }],
          apres: { html: `c est inconnu, mais coincé entre 1 et 1 + <i>t</i>, et 1/(2√<i>c</i>) décroît : cela suffit pour encadrer. Inégalités strictes, car <i>c</i> ∈ ]1 ; 1 + <i>t</i>[. Ici, pour <i>t</i> = ${ent(T.TAFE.t)} : ${fr(T.TAFE.lo, 2)} &lt; ${ent(T.TAFE.val)} &lt; ${fr(T.TAFE.hi, 1)}.` },
        },
      },
      {
        cle: "iaf-borne", beat: 8, scene: "der", set: Z("rac9", { cb: 1, cd: 1, pa: 1, tn: 1 }), d: 1, sujet: "l’inégalité des accroissements finis",
        text: [`Conséquence du théorème, [[iaf|l’inégalité des accroissements finis]] : si |<i>f</i>′(${x_})| ≤ <i>k</i> sur <i>I</i>, alors |<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)| ≤ <i>k</i>|<i>b</i> − <i>a</i>| pour <i>a</i> et <i>b</i> dans <i>I</i>.`, `Désormais <i>k</i> est une constante. Sur [${ent(T.IAF.x)} ; +∞[, <i>s</i>′(${x_}) = 1/(2√${x_}) ≤ ${inv(1 / T.IAF.k)}.`, { t: `Avec <i>k</i> = ${inv(1 / T.IAF.k)}, quelle majoration l’inégalité donne-t-elle pour √${fr(T.IAF.x + T.IAF.h, 1)} − ${ent(Math.sqrt(T.IAF.x))} ?`, fort: true }],
        pari: {
          ...VF([
            [`√${fr(T.IAF.x + T.IAF.h, 1)} − ${ent(Math.sqrt(T.IAF.x))} ≤ ${fr(T.IAF.borne, 2)}`, true, `Oui : ${inv(1 / T.IAF.k)} × ${fr(T.IAF.h, 1)} = ${fr(T.IAF.borne, 2)}. On borne sans calculer √${fr(T.IAF.x + T.IAF.h, 1)}.`],
            [`√${fr(T.IAF.x + T.IAF.h, 1)} − ${ent(Math.sqrt(T.IAF.x))} ≤ ${fr(T.IAF.borne * T.IAF.k, 3)}`, false, `Tu as multiplié deux fois par <i>k</i> : l’inégalité est |<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)| ≤ <i>k</i>|<i>b</i> − <i>a</i>|, avec <i>k</i> = ${inv(1 / T.IAF.k)} une seule fois. Et ${fr(T.IAF.borne * T.IAF.k, 3)} est plus petit que l’écart réel.`, "Combien de fois la borne k entre-t-elle dans l’inégalité ?"],
            [`√${fr(T.IAF.x + T.IAF.h, 1)} − ${ent(Math.sqrt(T.IAF.x))} = ${fr(T.IAF.borne, 2)}`, false, "Le théorème donne une inégalité, pas une égalité : c n’est pas connu, et la pente de la tangente en 9 est seulement un majorant.", "Le théorème donne une inégalité : c est-il connu ?"],
            [`√${fr(T.IAF.x + T.IAF.h, 1)} − ${ent(Math.sqrt(T.IAF.x))} = ${fr(T.IAF.borne * T.IAF.k, 3)}`, false, `Tu as multiplié deux fois par <i>k</i> et écrit une égalité : l’inégalité est |<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)| ≤ <i>k</i>|<i>b</i> − <i>a</i>|, avec <i>k</i> = ${inv(1 / T.IAF.k)} une seule fois, et le théorème ne donne pas d’égalité.`, "Combien de fois la borne k entre-t-elle dans l’inégalité ? Le théorème donne-t-il une égalité ?"],
          ]),
          apres: { tex: [[`0\\le\\sqrt{${TN(T.IAF.x + T.IAF.h, 1)}}-${ent(Math.sqrt(T.IAF.x))}\\le${invTex(1 / T.IAF.k)}\\times ${TN(T.IAF.h, 1)}=${TN(T.IAF.borne, 2)}`, `0 ≤ √${fr(T.IAF.x + T.IAF.h, 1)} − ${ent(Math.sqrt(T.IAF.x))} ≤ (${inv(1 / T.IAF.k)}) × ${fr(T.IAF.h, 1)} = ${fr(T.IAF.borne, 2)}`]], html: `On borne sans calculer √${fr(T.IAF.x + T.IAF.h, 1)}.` },
        },
      },
      {
        cle: "valeur-abs", beat: 8, scene: "der", set: Z("inv24", { cb: 1, pa: 1 }), d: 1, sujet: "majorer la valeur absolue de la dérivée",
        text: [`<i>v</i>(${x_}) = 1/${x_}, donc <i>v</i>′(${x_}) = −1/${x_}² sur ${iv(T.VABS.a, T.VABS.b)}.`, { t: `Quel <i>k</i> donne |<i>v</i>(<i>b</i>) − <i>v</i>(<i>a</i>)| ≤ <i>k</i>|<i>b</i> − <i>a</i>| sur ${iv(T.VABS.a, T.VABS.b)} ?`, fort: true }],
        pari: {
          ...VF([
            [inv(1 / T.VABS.k), true, `Oui : |<i>v</i>′| est la plus grande en ${ent(T.VABS.a)}, où elle vaut ${inv(1 / T.VABS.k)}. On majore |<i>f</i>′|, jamais <i>f</i>′.`],
            [inv(1 / T.VABS.kMauvais), false, `Tu as pris la valeur absolue du plus grand <i>v</i>′. Avec ${inv(1 / T.VABS.kMauvais)} × ${ent(T.VABS.b - T.VABS.a)} = ${inv(1 / T.VABS.fausse)} &lt; ${inv(1 / T.VABS.ecart)} : la majoration serait fausse.`, `Où |v′| est-elle la plus grande sur ${iv(T.VABS.a, T.VABS.b)} ?`],
            [`−${inv(1 / T.VABS.kMauvais)}`, false, `Tu as pris le plus grand <i>v</i>′ lui-même. Or <i>k</i> majore une valeur absolue : il ne peut pas être négatif.`, "k majore une valeur absolue : peut-il être négatif ?"],
          ]),
          reveal: [{ p: { tn: 1 }, d: 900 }],
          apres: { html: `|<i>v</i>(${ent(T.VABS.b)}) − <i>v</i>(${ent(T.VABS.a)})| = ${inv(1 / T.VABS.ecart)}. <b>On majore |<i>f</i>′|, jamais <i>f</i>′.</b>` },
        },
      },
      {
        cle: "iaf-ecart", beat: 8, scene: "toile", set: ZZ({ cb: 1, diag: 1, k: 2, al: 1 }), d: 1, sujet: "la contraction d’une suite",
        text: [`Pour <i>w</i>(${x_}) = √(${x_} + 2), la suite <i>u</i><sub><i>n</i>+1</sub> = <i>w</i>(<i>u</i><sub><i>n</i></sub>), <i>u</i><sub>0</sub> = ${T.SUITE.u0}, s’approche de α = ${ent(T.SUITE.al)}.`],
        deriv: [
          { tex: `\\alpha=w(\\alpha),\\ \\text{donc }u_{n+1}-\\alpha=w(u_n)-w(\\alpha)`, alt: "α = w(α), donc u_{n+1} − α = w(u_n) − w(α)", r: `<i>w</i>(${ent(T.SUITE.al)}) = √${ent(T.SUITE.al ** 2)} = ${ent(T.SUITE.al)}.` },
          { tex: `u_n\\text{ et }\\alpha\\text{ sont dans }I=[0\\,;+\\infty[`, alt: "u_n et α sont dans I = [0 ; +∞[", r: `Que <i>u</i><sub><i>n</i></sub> soit dans <i>I</i> se montre par récurrence, admis ici.` },
          { tex: `\\text{sur }I,\\ |w'(x)|=\\dfrac{1}{2\\sqrt{x+${ent(T.SUITE.al)}}}\\le${T.SUITE.kTex}`, alt: `sur I, |w′(x)| = 1/(2√(x + ${ent(T.SUITE.al)})) ≤ ${fracTxt(T.SUITE.K)}`, r: `√(x + ${ent(T.SUITE.al)}) ≥ √${ent(T.SUITE.al)} ≥ 1.` },
        ],
        pari: {
          label: `La ligne suivante${NNB}?`,
          ...VF([
            [`|<i>w</i>(<i>u</i><sub><i>n</i></sub>) − <i>w</i>(α)| ≤ ${T.SUITE.kTxt}|<i>u</i><sub><i>n</i></sub> − α|, par l’IAF sur <i>I</i>`, true, `Oui : l’IAF donne |<i>w</i>(<i>a</i>) − <i>w</i>(<i>b</i>)| ≤ <i>k</i>|<i>a</i> − <i>b</i>| avec <i>k</i> = ${fracTxt(T.SUITE.K)}, pour <i>a</i> et <i>b</i> dans <i>I</i>.`],
            [`<i>w</i>(<i>u</i><sub><i>n</i></sub>) − <i>w</i>(α) ≤ ${T.SUITE.kTxt}(<i>u</i><sub><i>n</i></sub> − α), par l’IAF sur <i>I</i>`, false, "Tu as oublié les valeurs absolues : l’IAF majore |<i>w</i>(<i>a</i>) − <i>w</i>(<i>b</i>)|. Ici <i>u</i><sub><i>n</i></sub> − α est négatif, et l’inégalité sans valeurs absolues est fausse.", "<i>u</i><sub>0</sub> = 0 < 2 : quel est le signe de chaque membre ?"],
            [`<i>w</i>(<i>u</i><sub><i>n</i></sub>) − <i>w</i>(α) = ${T.SUITE.kTxt}(<i>u</i><sub><i>n</i></sub> − α), par le théorème des accroissements finis`, false, `Tu as remplacé <i>w</i>′(<i>c</i>) par ${fracTxt(T.SUITE.K)} : le théorème donne un <i>c</i> inconnu, avec 0 < <i>w</i>′(<i>c</i>) ≤ 1/(2√2) < ${fracTxt(T.SUITE.K)}. On n’obtient donc qu’une inégalité, sur les valeurs absolues.`, "Le c du théorème est-il connu ? w′(c) vaut-il 1/2 ?"],
          ]),
          apres: { tex: [[`(\\forall n\\in\\mathbb{N})\\ ;\\quad |u_{n+1}-${ent(T.SUITE.al)}|\\le${T.SUITE.kTex}|u_n-${ent(T.SUITE.al)}|`, `(∀ n ∈ ℕ) ; |u_{n+1} − ${ent(T.SUITE.al)}| ≤ (${fracTxt(T.SUITE.K)})|u_n − ${ent(T.SUITE.al)}|`]], html: "C’est la forme que le bac demande, tous les ans." },
        },
      },
      {
        cle: "contraction-pari", beat: 8, scene: "toile", set: ZZ({ cb: 1, diag: 1, k: 2, al: 1 }), d: 1, sujet: "kⁿ et la limite d’une suite contractante",
        text: [`À chaque pas, l’écart est au plus la moitié du précédent ; |<i>u</i><sub>0</sub> − ${ent(T.SUITE.al)}| = ${ent(T.SUITE.ecarts[0])}.`, { t: `Répétée dix fois, cette majoration borne |<i>u</i><sub>${T.SUITE.n}</sub> − ${ent(T.SUITE.al)}|. La plus petite borne qu’elle garantit est…`, fort: true }],
        pari: {
          ...BET([
            [inv(T.SUITE.den), `Oui : dix fois divisé par 2, c’est divisé par 2<sup>${T.SUITE.n}</sup> = ${ent(T.SUITE.pow)} : ${ent(T.SUITE.ecarts[0])} × (½)<sup>${T.SUITE.n}</sup> = ${inv(T.SUITE.den)}.`, 1],
            [inv(T.SUITE.leurreDen), `Dix fois divisé par 2, c’est divisé par 2<sup>${T.SUITE.n}</sup> = ${ent(T.SUITE.pow)}, pas par ${ent(2 * T.SUITE.n)}.`],
            [ent(T.SUITE.un), "C’est la borne du premier pas. La majoration se répète à chaque pas : regarde les barres."],
          ]),
          reveal: [{ p: { gk: 6, k: 5 }, d: 3800 }],
          apres: { tex: [[`|u_n-${ent(T.SUITE.al)}|\\le\\left(${T.SUITE.kTex}\\right)^{n}\\times ${ent(T.SUITE.ecarts[0])}\\quad(\\forall n\\in\\mathbb{N})`, `|u_n − ${ent(T.SUITE.al)}| ≤ (${fracTxt(T.SUITE.K)})ⁿ × ${ent(T.SUITE.ecarts[0])} pour tout n`], [`\\left(${T.SUITE.kTex}\\right)^n\\to0,\\ \\text{donc }u_n\\to${ent(T.SUITE.al)}`, `(${fracTxt(T.SUITE.K)})ⁿ → 0, donc u_n → ${ent(T.SUITE.al)}`]], html: "<b>0 ≤ <i>k</i> &lt; 1 : l’écart fond comme <i>k</i><sup><i>n</i></sup>.</b>" },
        },
      },

      /* ===== 9. Programme SM : au bac ===== */
      {
        cle: "bac-sm-suite", beat: 9, scene: "der", set: Z("bac24", { cb: 1 }), d: 1, sujet: "premier geste : l’inégalité des accroissements finis sur une suite",
        text: ["Bac SM 2024, session normale (exercice 1, question 8).", { t: "Quel est le premier geste pour 8-a ?", fort: true }],
        html: () => ENONCE([
          `Soit ${I("f")} la fonction numérique définie sur l’intervalle [1, +∞[ par : ${I("f")}(1) = 1/2 et pour tout ${x_} ∈ ]1, +∞[ , ${I("f")}(${x_}) = ${M("\\dfrac{\\ln(x)}{x^2-1}", "ln(x)/(x² − 1)")}`,
          `8. Soit (<i>a</i><sub><i>n</i></sub>) la suite numérique définie par : <i>a</i><sub>0</sub> ∈ [1, +∞[ et pour tout <i>n</i> ∈ ℕ, <i>a</i><sub><i>n</i>+1</sub> = 1 + ${I("f")}(<i>a</i><sub><i>n</i></sub>)`,
          `a) (0,5) Montrer que : (∀ <i>n</i> ∈ ℕ), |<i>a</i><sub><i>n</i>+1</sub> − <i>a</i>| ≤ ½|<i>a</i><sub><i>n</i></sub> − <i>a</i>|`,
        ]) + ADMIS(`Questions 1, 5-d et 7, supposées traitées : ${f_} est continue sur [1, +∞[ et dérivable sur ]1, +∞[ ; pour tout ${x_} de ]1, +∞[, −1/2 ≤ ${f_}′(${x_}) ≤ 0 ; l’équation ${f_}(${x_}) = ${x_} − 1 a une unique solution <i>a</i> dans ]1, 2[. Et ln ${x_} &gt; 0 si ${x_} &gt; 1.`, "f′ bornée, a"),
        pari: {
          ...VF([
            [`écrire <i>a</i> = 1 + <i>f</i>(<i>a</i>), puis <i>a</i><sub><i>n</i>+1</sub> − <i>a</i> = <i>f</i>(<i>a</i><sub><i>n</i></sub>) − <i>f</i>(<i>a</i>)`, true, `Oui : le point fixe <i>a</i> vérifie <i>a</i> = 1 + <i>f</i>(<i>a</i>), donc la différence est <i>f</i>(<i>a</i><sub><i>n</i></sub>) − <i>f</i>(<i>a</i>), sur laquelle l’IAF s’applique.`],
            [`écrire <i>a</i><sub><i>n</i>+1</sub> − <i>a</i> = <i>f</i>(<i>a</i><sub><i>n</i></sub> − <i>a</i>), puis majorer |<i>f</i>′|`, false, `Tu as écrit <i>f</i>(<i>a</i><sub><i>n</i></sub> − <i>a</i>) à la place de <i>f</i>(<i>a</i><sub><i>n</i></sub>) − <i>f</i>(<i>a</i>) : ce n’est pas la même chose, et l’IAF ne s’applique pas.`, "<i>f</i>(<i>a</i><sub><i>n</i></sub>) − <i>f</i>(<i>a</i>) et <i>f</i>(<i>a</i><sub><i>n</i></sub> − <i>a</i>), est-ce la même chose ? Essaie <i>f</i>(<i>x</i>) = <i>x</i>²."],
            [`calculer <i>a</i>, puis comparer <i>a</i><sub><i>n</i>+1</sub> et <i>a</i>`, false, "Tu as cherché la valeur de a : l’équation f(x) = x − 1 ne se résout pas à la main, et la question 7 ne donne pas a.", "f(x) = x − 1 se résout-il à la main ? La question 7 donne-t-elle a ?"],
          ]),
          apres: {
            tex: [
              ["a_{n+1}=1+f(a_n)\\ge1\\ \\text{car }f\\ge0\\text{ sur }[1,+\\infty[", "a_{n+1} = 1 + f(a_n) ≥ 1, car f ≥ 0 sur [1, +∞["],
              ["\\text{par récurrence, }a_n\\in[1,+\\infty[", "par récurrence, a_n est dans [1, +∞["],
              ["|f(a_n)-f(a)|\\le\\dfrac{1}{2}|a_n-a|", "|f(a_n) − f(a)| ≤ ½|a_n − a|"],
              ["\\text{soit (8-a) }|a_{n+1}-a|\\le\\dfrac{1}{2}|a_n-a|", "soit (8-a) |a_{n+1} − a| ≤ ½|a_n − a|"],
              ["|a_n-a|\\le\\left(\\dfrac{1}{2}\\right)^{n}|a_0-a|\\ \\text{(8-b)}", "|a_n − a| ≤ (½)ⁿ|a_0 − a| (8-b, par récurrence)"],
            ],
            html: "Ligne 3 : <i>a</i><sub><i>n</i></sub> et <i>a</i> doivent être dans l’intervalle où |f′| ≤ ½, avec f continue sur [1, +∞[ et dérivable sur ]1, +∞[. Le sujet enchaîne :" + ENONCE([`b) (0,5) Montrer par récurrence que : (∀ <i>n</i> ∈ ℕ), |<i>a</i><sub><i>n</i></sub> − <i>a</i>| ≤ (½)<sup><i>n</i></sup>|<i>a</i><sub>0</sub> − <i>a</i>|`]) + "Barème imprimé du sujet : 8-a 0,5 ; 8-b 0,5.",
          },
        },
      },
      {
        cle: "bac-sm", beat: 9, scene: "der", set: Z("bac19"), d: 1, sujet: "premier geste : le théorème de Rolle sur f′",
        text: ["Bac SM 2019, session normale (exercice 4, partie I). À toi de compléter la copie.", { t: "Quel est le premier geste pour 3-a ?", fort: true }],
        html: () => ENONCE([
          `On considère la fonction ${I("f")} définie sur ℝ par : ${I("f")}(${x_}) = 4${x_}${M("\\left(e^{-x}+\\dfrac{1}{2}x-1\\right)", "(e^{−x} + x/2 − 1)")}`,
          `2. a) (0,5) Montrer que ${I("f")} est dérivable sur ℝ et que (∀ ${x_} ∈ ℝ) ; ${M("f'(x)=4\\left(e^{-x}-1\\right)(1-x)", "f′(x) = 4(e^{−x} − 1)(1 − x)")}`,
          `3. a) (0,5) En appliquant le théorème de ROLLE à la fonction ${I("f")}′, montrer qu’il existe un réel ${I("x")}<sub>0</sub> de l’intervalle ]0, 1[ tel que : ${I("f")}″(${I("x")}<sub>0</sub>) = 0`,
          `b) (0,5) En appliquant le théorème des accroissements finis à la fonction ${I("f")}″, montrer que, pour tout réel ${x_} différent de ${I("x")}<sub>0</sub> de l’intervalle [0, 1], on a : ${M("\\dfrac{f''(x)}{x-x_0}>0", "f″(x)/(x − x₀) > 0")}`,
          `c) (0,25) En déduire que I(${I("x")}<sub>0</sub>, ${I("f")}(${I("x")}<sub>0</sub>)) est un point d’inflexion de la courbe (C)`,
        ]) + ADMIS("2-a supposée traitée. (e<sup>−x</sup>)′ = −e<sup>−x</sup> ; e<sup>−x</sup> &gt; 0 ; e⁰ = 1.", "dérivée de e<sup>−x</sup>, e⁰"),
        pari: {
          ...VF([
            [`vérifier que <i>f</i>′ est continue sur [0, 1], dérivable en tout point de ]0, 1[, et <i>f</i>′(0) = <i>f</i>′(1)`, true, `Oui : Rolle a trois hypothèses, à vérifier pour <i>f</i>′ : continuité sur [0, 1], dérivabilité sur ]0, 1[, mêmes valeurs aux bornes.`],
            [`vérifier que <i>f</i>′(0) = <i>f</i>′(1) = 0, puis conclure que <i>f</i>″ s’annule dans ]0, 1[`, false, `Tu as oublié la continuité et la dérivabilité de <i>f</i>′ : sans elles, la copie perd des points, même si <i>f</i>′(0) = <i>f</i>′(1).`, "Rolle a trois hypothèses. Combien en vérifies-tu ?"],
            [`calculer <i>f</i>″ en dérivant <i>f</i>′, puis résoudre l’équation <i>f</i>″(${x_}) = 0 dans ]0, 1[`, false, `Tu as voulu calculer <i>x</i><sub>0</sub> : l’équation (x − 2)e<sup>−x</sup> + 1 = 0 ne se résout pas à la main, et le théorème ne le demande pas.`, "(<i>x</i> − 2)e<sup>−<i>x</i></sup> + 1 = 0 se résout-il à la main ?"],
          ]),
          reveal: [{ p: { cb: 1 }, d: 1100 }],
          apres: { tex: [[`f'(0)=4(1-1)(1)=${ent(T.F19p(0))}`, `f′(0) = 4(1 − 1)(1) = ${ent(T.F19p(0))}`], [`f'(1)=4(e^{-1}-1)(0)=${ent(T.F19p(1))}`, `f′(1) = 4(e^{−1} − 1)(0) = ${ent(T.F19p(1))}`]], html: "<i>f</i>′ est dérivable sur ℝ (produit de fonctions dérivables), donc continue sur [0, 1] et dérivable sur ]0, 1[ : Rolle à <i>f</i>′ sur [0, 1] donne <i>x</i><sub>0</sub>. Barème imprimé du sujet : 3-a 0,5." },
        },
      },
      {
        cle: "bac-sm-taf", beat: 9, scene: "der", set: Z("bac19", { cb: 1 }), d: 1, sujet: "le théorème des accroissements finis sur f″",
        text: [`Ligne 1 de 3-b : <i>f</i>″(${x_}) = 4((${x_} − 2)e<sup>−${x_}</sup> + 1), dérivable sur ℝ ; on prend ${x_} ≠ <i>x</i><sub>0</sub> dans [0, 1].`, { t: `Le théorème appliqué à <i>f</i>″ entre ${x_} et <i>x</i><sub>0</sub> donne…`, fort: true }],
        pari: {
          ...VF([
            [`il existe <i>c</i> entre ${x_} et <i>x</i><sub>0</sub> tel que <i>f</i>″(${x_}) − <i>f</i>″(<i>x</i><sub>0</sub>) = (${x_} − <i>x</i><sub>0</sub>) <i>f</i>‴(<i>c</i>)`, true, `Oui : c’est le théorème pour <i>f</i>″ sur l’intervalle d’extrémités ${x_} et <i>x</i><sub>0</sub>, avec la dérivée <i>f</i>‴ au point <i>c</i>.`],
            [`il existe <i>c</i> entre ${x_} et <i>x</i><sub>0</sub> tel que <i>f</i>‴(<i>c</i>) = 0 et <i>f</i>″(${x_}) = <i>f</i>″(<i>x</i><sub>0</sub>)`, false, `Tu as appliqué Rolle à <i>f</i>″ : il demanderait <i>f</i>″(${x_}) = <i>f</i>″(<i>x</i><sub>0</sub>), ce qui n’est pas le cas ici.`, "Rolle demande-t-il f″(x) = f″(x₀) ? Est-ce le cas ?"],
            [`en prenant <i>c</i> = <i>x</i><sub>0</sub> : <i>f</i>″(${x_}) − <i>f</i>″(<i>x</i><sub>0</sub>) = (${x_} − <i>x</i><sub>0</sub>) <i>f</i>‴(<i>x</i><sub>0</sub>)`, false, `Tu as pris <i>c</i> égal à <i>x</i><sub>0</sub> : le théorème dit seulement que <i>c</i> existe entre ${x_} et <i>x</i><sub>0</sub>.`, "Le théorème dit-il où est c ?"],
            [`en prenant <i>c</i> = <i>x</i><sub>0</sub> : <i>f</i>″(${x_}) − <i>f</i>″(<i>x</i><sub>0</sub>) = <i>f</i>‴(<i>x</i><sub>0</sub>)`, false, `Tu as pris <i>c</i> égal à <i>x</i><sub>0</sub> et oublié le facteur (${x_} − <i>x</i><sub>0</sub>) : le théorème s’écrit <i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>) = <i>f</i>′(<i>c</i>)(<i>b</i> − <i>a</i>), avec un <i>c</i> qui existe entre ${x_} et <i>x</i><sub>0</sub>.`, "Le théorème dit-il où est c ? Et que devient le facteur (b − a) ?"],
          ]),
          apres: { tex: [["f''(x)-f''(x_0)=(x-x_0)\\,f'''(c),\\quad c\\text{ entre }x\\text{ et }x_0", "f″(x) − f″(x₀) = (x − x₀) f‴(c), avec c entre x et x₀"]], html: "Barème imprimé du sujet : 3-b 0,5." },
        },
      },
      {
        cle: "bac-sm-signe", beat: 9, scene: "der", set: Z("bac19", { cb: 1 }), d: 1, sujet: "le signe de f‴",
        text: [`<i>f</i>″(${x_}) = 4((${x_} − 2)e<sup>−${x_}</sup> + 1). Lignes 1 et 2 écrites : <i>f</i>″(${x_}) − <i>f</i>″(<i>x</i><sub>0</sub>) = (${x_} − <i>x</i><sub>0</sub>) <i>f</i>‴(<i>c</i>), avec <i>c</i> entre ${x_} et <i>x</i><sub>0</sub>.`, { t: `Quelle est la ligne de <i>f</i>‴ ?`, fort: true }],
        pari: {
          ...VF([
            [`<i>f</i>‴(${x_}) = 4(3 − ${x_})e<sup>−${x_}</sup> &gt; 0 sur [0, 1]`, true, `Oui : on dérive (${x_} − 2)e<sup>−${x_}</sup> en produit, ce qui donne (3 − ${x_})e<sup>−${x_}</sup>, positif sur [0, 1].`],
            [`<i>f</i>‴(${x_}) = 4(${x_} − 1)e<sup>−${x_}</sup> ≤ 0 sur [0, 1]`, false, `Tu as perdu un signe en dérivant e<sup>−${x_}</sup> : sa dérivée est −e<sup>−${x_}</sup>, pas e<sup>−${x_}</sup>.`, "Quelle est la dérivée de e<sup>−<i>x</i></sup> ?"],
            [`<i>f</i>‴(${x_}) = 4((3 − ${x_})e<sup>−${x_}</sup> + 1) &gt; 0 sur [0, 1]`, false, `Tu as dérivé la constante 1 en 1 : sa dérivée est 0, donc <i>f</i>‴(${x_}) = 4(3 − ${x_})e<sup>−${x_}</sup>, sans le « + 1 ».`, "Quelle est la dérivée d’une constante ?"],
            [`<i>f</i>‴(${x_}) = −4e<sup>−${x_}</sup> &lt; 0 sur [0, 1]`, false, `Tu as dérivé le produit en <i>u</i>′<i>v</i>′ : la dérivée de (${x_} − 2)e<sup>−${x_}</sup> est <i>u</i>′<i>v</i> + <i>uv</i>′.`, "(<i>x</i> − 2)e<sup>−<i>x</i></sup> est un produit : <i>u</i>′<i>v</i> + <i>uv</i>′."],
          ]),
          apres: { html: `Ligne 3 : <i>f</i>″(<i>x</i><sub>0</sub>) = 0, donc <i>f</i>″(${x_})/(${x_} − <i>x</i><sub>0</sub>) = <i>f</i>‴(<i>c</i>) &gt; 0.` },
        },
      },
      {
        cle: "bac-sm-fin", beat: 9, scene: "der", set: Z("bac19", { cb: 1, pa: 1 }), d: 1, sujet: "conclure à un point d’inflexion",
        text: [`Ligne 3 écrite : <i>f</i>″(${x_})/(${x_} − <i>x</i><sub>0</sub>) &gt; 0 pour tout ${x_} ≠ <i>x</i><sub>0</sub> de [0, 1].`, { t: "Quelle est la conclusion de 3-c ?", fort: true }],
        pari: {
          ...VF([
            [`<i>f</i>″ &lt; 0 avant <i>x</i><sub>0</sub>, <i>f</i>″ &gt; 0 après : I est un point d’inflexion`, true, `Oui : le quotient est positif, donc <i>f</i>″(${x_}) a le signe de ${x_} − <i>x</i><sub>0</sub> : négatif avant <i>x</i><sub>0</sub>, positif après.`],
            [`<i>f</i>″(<i>x</i><sub>0</sub>) = 0 : <i>f</i>″ s’annule en <i>x</i><sub>0</sub>, donc I est un point d’inflexion`, false, `Tu as pris l’annulation de <i>f</i>″ pour suffisante : <i>f</i>(${x_}) = ${x_}⁴ a <i>f</i>″(0) = 0 sans point d’inflexion. Il faut que <i>f</i>″ change de signe.`, `<i>f</i>(${x_}) = ${x_}⁴ : <i>f</i>″(0) = 0. Y a-t-il un point d’inflexion en 0 ?`],
            [`<i>f</i>″(${x_}) a le signe de <i>x</i><sub>0</sub> − ${x_} : I est un point d’inflexion`, false, `Tu as inversé la différence : le quotient est positif, donc <i>f</i>″(${x_}) a le signe de ${x_} − <i>x</i><sub>0</sub>, négatif avant <i>x</i><sub>0</sub> et positif après, pas l’inverse.`, `Si ${x_} &lt; x₀, quel est le signe de x − x₀ ? Et celui de f″(x) ?`],
          ]),
          reveal: [{ p: { f: "bac19s", cb: 1, ax0: 1 }, d: 900 }],
          apres: { html: "Barème imprimé du sujet : 3-a 0,5 ; 3-b 0,5 ; 3-c 0,25." },
        },
      },

      /* ===== 10. bilan ===== */
      {
        cle: "q1", beat: 10, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "f⁻¹ n’est pas 1/f",
        text: [`Trois copies à juger, pour finir. Une copie : « ${f_}(${x_}) = ${x_}³ + ${T.Q1.c} est continue et strictement croissante sur ℝ, donc ${FI}(${T.Q1.b}) = 1/<i>f</i>(${T.Q1.b}) = 1/${ent(T.Q1.f9)}. »`, { t: "Que penses-tu de cette copie ?", fort: true }],
        verifie: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1500 }],
          ...VF([
            [`fausse : ${FI}(${T.Q1.b}) est le ${x_} tel que <i>f</i>(${x_}) = ${T.Q1.b}, soit ${ent(T.Q1.rep)}`, true, `Oui : ${x_}³ + ${T.Q1.c} = ${T.Q1.b} donne ${x_} = ${ent(T.Q1.rep)}. Le −1 de f⁻¹ n’est pas un exposant.`],
            [`juste : ${FI} se lit « ${f_} puissance −1 », c’est bien 1/${f_}`, false, `Tu as lu le −1 comme un exposant : ${FI} est la réciproque, pas l’inverse.`, `${FI}(${T.Q1.b}) est le nombre dont l’image par ${f_} est ${T.Q1.b}.`],
            [`fausse : ${FI}(${T.Q1.b}) vaut 1/${T.Q1.b}, pas 1/${ent(T.Q1.f9)}`, false, `Tu as inversé le nombre ${T.Q1.b} : c’est une autre fausse idée de la même erreur. ${FI}(${T.Q1.b}) est un antécédent.`, `${FI}(${T.Q1.b}) est le nombre dont l’image par ${f_} est ${T.Q1.b}.`],
          ]),
        },
      },
      {
        cle: "q2", beat: 10, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "l’intervalle J se calcule",
        text: [`Une copie : « ${f_} est continue et strictement décroissante sur [${T.Q2.a} ; ${T.Q2.b}], ${f_}(${T.Q2.a}) = ${ent(T.Q2.fa)} et ${f_}(${T.Q2.b}) = ${ent(T.Q2.fb)}, donc ${FI} est définie sur [${T.Q2.a} ; ${T.Q2.b}]. »`, { t: "Que penses-tu de cette copie ?", fort: true }],
        verifie: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1500 }],
          ...VF([
            [`fausse : <i>J</i> se calcule, <i>J</i> = ${f_}([${T.Q2.a} ; ${T.Q2.b}]) = [${ent(T.Q2.fb)} ; ${ent(T.Q2.fa)}]`, true, `Oui : ${f_} décroît de ${ent(T.Q2.fa)} à ${ent(T.Q2.fb)}, donc <i>J</i> = [${ent(T.Q2.fb)} ; ${ent(T.Q2.fa)}], du plus petit au plus grand.`],
            [`juste : ${FI} est définie là où ${f_} est définie`, false, `Tu as recopié <i>I</i> : ${FI} est définie sur l’ensemble des valeurs de ${f_}.`, `<i>J</i> est l’ensemble des valeurs de ${f_}. Que valent ${f_}(${T.Q2.a}) et ${f_}(${T.Q2.b}) ?`],
            [`fausse : il faut [${ent(T.Q2.fa)} ; ${ent(T.Q2.fb)}], dans l’ordre de ${T.Q2.a} puis ${T.Q2.b}`, false, `Tu as rangé les bornes dans l’ordre de ${T.Q2.a} puis ${T.Q2.b}. ${f_} décroît : l’intervalle s’écrit du plus petit au plus grand.`, `Dans [a ; b], lequel est le plus petit des deux nombres ?`],
          ]),
        },
      },
      {
        cle: "q3", beat: 10, scene: "quiz", set: { qi: 2, rv: 0 }, sujet: "dériver f au point de départ",
        text: [`Une copie imaginée, sur le sujet 2024 (problème, 5-b) : « ${I("g")}(${T.Q3.x}) = ${T.Q3.y} et ${I("g")}′(${T.Q3.y}) = ${ent(T.Q3.gp1)}, donc ${I("g")}⁻¹ n’est pas dérivable en ${T.Q3.y}. »`, { t: "Que penses-tu de cette copie ?", fort: true }],
        html: () => ADMIS(`${M("g'(x)=\\dfrac{1-x}{e^x-x}", "g′(x) = (1 − x)/(eˣ − x)")} (question 3-a, admise).`, "g′"),
        verifie: {
          label: "Réponds", reveal: [{ p: { rv: 2 }, d: 1500 }],
          ...VF([
            [`fausse : <i>g</i>′(${T.Q3.x}) = ${ent(T.Q3.gp0)}, donc (<i>g</i>⁻¹)′(${T.Q3.y}) = ${ent(1 / T.Q3.gp0)} : tangente de pente ${ent(1 / T.Q3.gp0)} en ${T.Q3.y}`, true, `Oui : ${I("g")}⁻¹(${T.Q3.y}) = ${T.Q3.x} et <i>g</i>′(${T.Q3.x}) = ${ent(T.Q3.gp0)} ≠ 0, donc (<i>g</i>⁻¹)′(${T.Q3.y}) = 1/<i>g</i>′(${T.Q3.x}) = ${ent(1 / T.Q3.gp0)}.`],
            [`juste : <i>g</i>′(${T.Q3.y}) = 0, donc (<i>g</i>⁻¹)′(${T.Q3.y}) n’existe pas : tangente verticale en ${T.Q3.y}`, false, `Tu as dérivé <i>g</i> au point ${T.Q3.y}, l’arrivée. La formule dérive <i>g</i> en ${I("g")}⁻¹(${T.Q3.y}) = ${T.Q3.x}.`, `En quel point la formule dérive-t-elle g : en 1 ou en g⁻¹(1) ?`],
            [`fausse : <i>g</i>′(${T.Q3.y}) = 0, donc (<i>g</i>⁻¹)′(${T.Q3.y}) = 0 : tangente horizontale en ${T.Q3.y}`, false, `Tu as gardé la pente : le miroir l’inverse, il ne la garde pas. Et <i>g</i>′ se calcule ici en ${T.Q3.x}.`, "Que devient la pente d’une tangente dans la symétrie par rapport à y = x ?"],
          ]),
          apres: { html: `<i>g</i>⁻¹(${T.Q3.y}) = ${T.Q3.x} et <i>g</i>′(${T.Q3.x}) = ${ent(T.Q3.gp0)} ≠ 0 : (<i>g</i>⁻¹)′(${T.Q3.y}) = ${ent(1 / T.Q3.gp0)}.` + ENONCE([`5. Soit ${I("g")} la restriction de la fonction ${f_} sur l’intervalle ${I("I")} = ]−∞, 1]. b) (0,75) Vérifier que ${I("g")}<sup>−1</sup> est dérivable en 1 et calculer (${I("g")}<sup>−1</sup>)′(1)`]) },
        },
      },
      {
        cle: "fin", beat: 10, scene: "end", set: { n: 0 }, seq: [{ p: { n: 6 }, d: 3600, w: 300 }],
        text: ["Fin de la leçon « Fonction réciproque, Rolle et accroissements finis »."], html: () => FIN_TEL + profileHTML(),
      },
    ];

    // une inégalité ne commence jamais une ligne : espace insécable devant < et >, le signe devant un chiffre
    const insec = (s) => (typeof s === "string"
      ? s.replace(/<i>([A-Za-z])<\/i>(?=[′″‴⁻])/g, '<i class="pr">$1</i>')
        .replace(/ (&lt;|&gt;|>) /g, " $1 ")
        .replace(/(≠|=|≤|≥|∈|∉) (?=\S)/g, "$1 ")
        .replace(/(\S) (=|≠|≤|≥)(?= )/g, "$1 $2")
        .replace(/(\S) ([+−]) (?=\S)/g, "$1 $2 ")
        .replace(/(\d) (L|dm|mm|cm|km\/h)(?![\wÀ-ÿ])/g, "$1 $2")
        .replace(/\]−/g, "]⁠−")
        .replace(/(<i[^>]*>[^<]*<\/i>[′″‴]\((?:<i>[^<]*<\/i>|<sub>[^<]*<\/sub>|[^)<]){1,24}\))/g, '<span class="nw">$1</span>')
        .replace(/(^|[\s(])([A-Za-z][′″]\([A-Za-z0-9+−]{1,8}\))/g, '$1<span class="nw">$2</span>')
      : s);
    const insecT = (v) => (typeof v === "function" ? () => insecT(v()) : Array.isArray(v) ? v.map(insecT) : v && typeof v === "object" && "t" in v ? { ...v, t: insec(v.t) } : insec(v));
    STEPS.forEach((st) => {
      st.text = insecT(st.text);
      const P = st.pari || st.verifie;
      if (P && P.label) P.label = insec(P.label);
      if (P) P.opts.forEach((o) => { o.t = insec(o.t); o.fb = insec(o.fb); if (o.indice) o.indice = insec(o.indice); });
      (st.deriv || []).forEach((x) => { x.r = insec(x.r); });
      if (P && P.apres && P.apres.html) P.apres.html = insec(P.apres.html);
      if (typeof st.html === "function") { const h = st.html; st.html = () => insec(h()); }
    });

    /* ---------- les mots ---------- */
    const mots = {
      reciproque: { t: "fonction réciproque", d: `Si <i>f</i> est continue et strictement monotone sur un intervalle <i>I</i>, chaque valeur de <i>J</i> = <i>f</i>(<i>I</i>) a un seul antécédent dans <i>I</i>. La fonction qui renvoie cet antécédent est la fonction réciproque, notée <i>f</i>⁻¹ : <i>J</i> → <i>I</i>. Le −1 est une notation, pas un exposant.` },
      bijection: { t: "bijection (filière SM)", d: "Une fonction <i>f</i> est une bijection de <i>I</i> sur <i>J</i> quand chaque valeur de <i>J</i> est prise une fois, et une seule, par un <i>x</i> de <i>I</i>. C’est le cas quand <i>f</i> est continue et strictement monotone sur <i>I</i>, et que <i>J</i> = <i>f</i>(<i>I</i>)." },
      rolle: { t: "théorème de Rolle (filière SM)", d: "Si <i>f</i> est continue sur [<i>a</i> ; <i>b</i>], dérivable sur ]<i>a</i> ; <i>b</i>[, et si <i>f</i>(<i>a</i>) = <i>f</i>(<i>b</i>), il existe un <i>c</i> de ]<i>a</i> ; <i>b</i>[ tel que <i>f</i>′(<i>c</i>) = 0. Michel Rolle l’avait vu en 1691 pour les polynômes. Le théorème donne l’existence de <i>c</i>, pas sa valeur." },
      taf: { t: "théorème des accroissements finis (filière SM)", d: "Si <i>f</i> est continue sur [<i>a</i> ; <i>b</i>] et dérivable sur ]<i>a</i> ; <i>b</i>[, il existe un <i>c</i> de ]<i>a</i> ; <i>b</i>[ tel que <i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>) = <i>f</i>′(<i>c</i>)(<i>b</i> − <i>a</i>) : une tangente est parallèle à la corde." },
      iaf: { t: "inégalité des accroissements finis (filière SM)", d: "Si |<i>f</i>′(<i>x</i>)| ≤ <i>k</i> pour tout <i>x</i> d’un intervalle <i>I</i>, alors |<i>f</i>(<i>b</i>) − <i>f</i>(<i>a</i>)| ≤ <i>k</i>|<i>b</i> − <i>a</i>| pour tous <i>a</i> et <i>b</i> de <i>I</i>. C’est le théorème des accroissements finis, sans le <i>c</i>." },
    };
    Object.values(mots).forEach((m) => { m.d = insec(m.d); });

    /* ---------- la fin de leçon ---------- */
    function profileHTML() {
      const Q = [
        ["q1", `${FI} n’est pas 1/${f_}`, "exercices 3 et 4"],
        ["q2", "l’intervalle J se calcule", "exercice 1"],
        ["q3", "dériver f au point de départ", "exercice 3"],
      ];
      const res = Q.map(([k]) => ctx.juste(k));
      const { phrase } = ctx.bilan();
      const r = (k) => ctx.rep(k), paris = [];
      if (r("cube-pari") != null) paris.push(r("cube-pari") === 0 ? "tu avais vu que le côté grandit de quelques millimètres" : "la petitesse de la variation du côté t’a surpris");
      if (r("sens-pari") != null) paris.push(r("sens-pari") === 0 ? "tu avais vu que le miroir garde le sens de variation" : "le sens de variation de la réciproque t’a surpris");
      if (r("verticale-pari") != null) paris.push(r("verticale-pari") === 0 ? "tu avais vu la tangente verticale" : "la tangente verticale t’a surpris");
      const ligne = `${phrase}${paris.length ? ` Tes paris : ${paris.join(" ; ")}.` : ""}`;
      const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${Q[i][1]} : ${Q[i][2]}</li>`).join("")
        + "<li>· la courbe de la réciproque et son sens de variation : exercice 4</li>"
        + "<li>· un problème de bac sur la réciproque : exercice 5</li>"
        + "<li>· en SM, l’expression de la réciproque : exercice 2</li>"
        + "<li>· en SM, Rolle et ses hypothèses : exercices 6 et 7</li>"
        + "<li>· en SM, accroissements finis et inégalité : exercices 8, 9 et 10</li>";
      return ty(`<p class="res">${ligne}</p><a class="lien-exos" href="/pilote/reciproque/exercices">Faire les exercices →</a>`
        + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`);
    }

    /* ---------- contrôles par étape ---------- */
    const resetS = () => { S.vVus = [T.CRANS_V.length - 1]; S.vOk = false; S.vMontre = false; S.vEssais = 0; S.vDispo = false; S.pOk = false; S.pMontre = false; S.pEssais = 0; S.pDispo = false; };
    resetS();
    let minuteurV = null, minuteurP = null, boucle = 0;
    const CTL = {
      // V : le volume, à cinq crans ; « Montre-moi » après deux essais ou vingt secondes ; l'étape attend trois crans
      V: {
        html: () => `<div class="ctl"><label class="sl"><span>Volume : <output id="ov"></output></span><input id="rv" type="range" min="0" max="${T.CRANS_V.length - 1}" step="1" value="${T.CRANS_V.length - 1}"></label></div><p class="ctl-note" id="vfb"></p><button type="button" class="ctl-btn alt${S.vDispo && !S.vOk && !S.vMontre ? "" : " rc-cache"}" id="vmontre"${S.vMontre || S.vOk ? " disabled hidden" : ""}>Montre-moi</button>`,
        init() {
          const sc = scenes.reflet, rv = $("#rv"), bt = $("#vmontre");
          const dispo = () => { if (S.vOk || S.vMontre) return; S.vDispo = true; const b = $("#vmontre"); if (b) b.classList.remove("rc-cache"); };
          const pose = (i) => { sc.p.v = T.CRANS_V[i]; sc.p.hl = 1; sc.p.lect = 1; sc.render(); };
          const sync = () => {
            if (!$("#ov")) return;
            const i = +rv.value;
            $("#ov").textContent = `${ent(T.CRANS_V[i])} L`;
            if (!S.vVus.includes(i)) S.vVus.push(i);
            if (S.vVus.length >= 3 && !S.vOk && !S.vMontre) { S.vOk = true; bt.disabled = true; bt.hidden = true; ctx.majNav(); }
            $("#vfb").innerHTML = ty(S.vOk || S.vMontre ? "<b>À chaque volume, un seul côté.</b>" : `Il reste ${3 - S.vVus.length} volume${3 - S.vVus.length > 1 ? "s" : ""} à essayer.`);
          };
          rv.addEventListener("input", () => { ctx.stop(); pose(+rv.value); sync(); });
          rv.addEventListener("change", () => { if (S.vOk || S.vMontre) return; S.vEssais++; if (S.vEssais >= 2) dispo(); });
          bt.addEventListener("click", () => {
            if (S.vOk || S.vMontre) return;
            S.vMontre = true; bt.disabled = true; bt.hidden = true; ctx.majNav(); ctx.stop();
            const mon = ++boucle;
            (async () => {
              for (let i = 0; i < T.CRANS_V.length; i++) { if (mon !== boucle || !$("#rv")) return; rv.value = i; pose(i); sync(); await ctx.wait(800); }
              sync();
            })();
          });
          pose(+rv.value); sync();
          clearTimeout(minuteurV);
          minuteurV = setTimeout(() => { const st = ctx.etape(); if (st && st.cle === "cube-curseur") dispo(); }, 20000);
        },
      },
      // plie : le pliage de la figure le long de y = x, de 0 à 10 ; l'étape attend le pliage complet
      plie: {
        html: () => `<div class="ctl"><label class="sl"><span>Pliage : <output id="op"></output></span><input id="rp" type="range" min="0" max="10" step="1" value="0"></label></div><p class="ctl-note" id="pfb"></p><button type="button" class="ctl-btn alt${S.pDispo && !S.pOk && !S.pMontre ? "" : " rc-cache"}" id="pmontre"${S.pMontre || S.pOk ? " disabled hidden" : ""}>Montre-moi</button>`,
        init() {
          const sc = scenes.reflet, rp = $("#rp"), bt = $("#pmontre");
          const dispo = () => { if (S.pOk || S.pMontre) return; S.pDispo = true; const b = $("#pmontre"); if (b) b.classList.remove("rc-cache"); };
          const pose = (i) => { sc.p.plie = i / 10; sc.p.pl = 1; sc.render(); };
          const sync = () => {
            if (!$("#op")) return;
            const i = +rp.value;
            $("#op").textContent = i === 0 ? "à plat" : i === 10 ? "plié" : `${i * 10} %`;
            if (i >= 10 && !S.pOk && !S.pMontre) { S.pOk = true; bt.disabled = true; bt.hidden = true; ctx.majNav(); }
            $("#pfb").innerHTML = ty(S.pOk || S.pMontre ? `<b>La courbe de ${FI} est la symétrique de celle de ${f_} par rapport à la première bissectrice, la droite d’équation <i>y</i> = <i>x</i>.</b> Le reflet d’une courbe d’un seul trait est d’un seul trait : ${FI} est continue sur <i>J</i>.` : "Fais glisser le curseur jusqu’au pliage complet.");
          };
          rp.addEventListener("input", () => { ctx.stop(); pose(+rp.value); sync(); });
          rp.addEventListener("change", () => { if (S.pOk || S.pMontre) return; S.pEssais++; if (S.pEssais >= 2) dispo(); });
          bt.addEventListener("click", () => {
            if (S.pOk || S.pMontre) return;
            S.pMontre = true; bt.disabled = true; bt.hidden = true; ctx.majNav(); ctx.stop();
            const mon = ++boucle;
            (async () => {
              for (let i = +rp.value; i <= 10; i++) { if (mon !== boucle || !$("#rp")) return; rp.value = i; pose(i); sync(); await ctx.wait(220); }
              sync();
            })();
          });
          pose(+rp.value); sync();
          clearTimeout(minuteurP);
          minuteurP = setTimeout(() => { const st = ctx.etape(); if (st && st.cle === "pliage") dispo(); }, 20000);
        },
      },
    };
    const surSaut = (e) => { const b = e.target.closest && e.target.closest("[data-aller]"); if (!b || !root.contains(b)) return; const i = STEPS.findIndex((s) => s.cle === b.dataset.aller); if (i >= 0) { e.preventDefault(); ctx.aller(i); } };
    root.addEventListener("click", surSaut);

    return {
      BEATS, STEPS, CTL, mots, profileHTML, autrement: AUTREMENT,
      reset() { resetS(); },
      plain: (s) => s.replace(/\+∞/g, " plus l’infini").replace(/−∞/g, " moins l’infini").replace(/≤/g, " inférieur ou égal à ").replace(/≥/g, " supérieur ou égal à ").replace(/≠/g, " différent de ").replace(/⟹/g, " donc ").replace(/⁻¹/g, " moins un "),
      demonter() { boucle++; clearTimeout(minuteurV); clearTimeout(minuteurP); root.removeEventListener("click", surSaut); },
    };
  });
}
