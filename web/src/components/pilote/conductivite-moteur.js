/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « La conductivité d'une solution » (format v3), chimie, PC, SM et SVT. Leçon courte.
 * Plan d'auteur : docs/refonte/specs/conductivite.md ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Huit parties : l'énigme (autant d'ions, deux conductivités), ce qu'il faut savoir, ce qui conduit, écrire σ et G,
 * de σ à pK_A, une réaction suivie (2010, PC et SM), le bac (2015, 2019, et 2013 à rédiger), le bilan.
 *
 * Les scènes vivent dans conductivite-scenes-{a,b}.js, les nombres dans conductivite-outils.js (contrôlés au chargement) ;
 * le déroulé, le panneau, les paris et les fiches dans noyau.js.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./conductivite-autrement";
import * as T from "./conductivite-outils";
import { scenesA } from "./conductivite-scenes-a";
import { scenesB } from "./conductivite-scenes-b";
import { lireAvecUnite, proche } from "./exercices/nombre";

const { fr, M, L, sciH, sciF, ETH, S13, S15, S19 } = T;
const D = String.raw;

export function monterPilote(root) {
return monterLecon(root, (ctx) => {
  const { scenes, S } = ctx;
  const $ = ctx.$;
  const O = T.outilsCd(ctx);

  /* ---------- les lignes de calcul de la scène `bac` : les données d'abord (x1, x2), le résultat après la réponse ---------- */
  const LIGNES = {
    unite: { t: "Changer d’unité", s: "du litre au mètre cube", r: 2, l: ["*C* = 5,0 × 10^{−3} mol·L^{−1}", "1 m^{3} = 1 000 L", "*C* = 5,0 mol·m^{−3}"] },
    tau: { t: "Un acide dans l’eau", s: "AH + H_{2}O ⇄ A^{−} + H_{3}O^{+}", r: 2, l: ["*C* = 10 mol·m^{−3}", "*τ* = 0,30", "[H_{3}O^{+}]_{f} = *C* *τ* = 3,0 mol·m^{−3}"] },
    litre: { t: "Eau salée", s: "Na^{+} et Cl^{−}", r: 2, l: ["*C* = 2,0 × 10^{−3} mol·L^{−1}", "*λ* : 5,01 et 7,63 × 10^{−3} S·m^{2}·mol^{−1}", "*C* = 2,0 mol·m^{−3}", "*σ* = 0,025 S·m^{−1}"] },
    inverse: { t: "Eau salée, même cellule", s: "de *G* à *C*", r: 2, l: ["*G* = 6,3 × 10^{−4} S", "*k* = 0,010 m", "*σ* = *G*/*k* = 0,063 S·m^{−1}", "*C* = 5,0 mol·m^{−3}"] },
    h: { t: "Acide éthanoïque", s: "*C* = 2,0 × 10^{−2} mol·L^{−1}", r: 2, l: ["*σ* = 2,3 × 10^{−2} S·m^{−1}", "*λ* : 35,0 et 4,09 × 10^{−3} S·m^{2}·mol^{−1}", "[H_{3}O^{+}]_{f} = 0,59 mol·m^{−3}"] },
    t: { t: "Acide éthanoïque", s: "le taux d’avancement final", r: 2, l: ["[H_{3}O^{+}]_{f} = 0,588 mol·m^{−3}", "*C* = 2,0 × 10^{−2} mol·L^{−1}", "*τ* = 0,029"] },
    ph: { t: "Acide éthanoïque", s: "le pH", r: 1, l: ["[H_{3}O^{+}]_{f} = 0,59 mol·m^{−3}", "= 5,9 × 10^{−4} mol·L^{−1}", "pH = 3,2"] },
    pka: { t: "Acide éthanoïque", s: "la constante d’acidité", r: 2, l: ["*C* = 2,0 × 10^{−2} mol·L^{−1}", "*τ* = 0,0294", "*K*_{A} = 1,8 × 10^{−5}", "p*K*_{A} = 4,75"] },
    b15: { t: "Bac PC 2015, session normale", s: "acide benzoïque", r: 2, l: ["*C* = 10 mol·m^{−3}", "*σ* = 2,76 × 10^{−2} S·m^{−1}", "[H_{3}O^{+}]_{f} = 0,72 mol·m^{−3}", "*τ* = 0,72 / 10 = 0,072"] },
    b15k: { t: "Bac PC 2015, session normale", s: "acide benzoïque", r: 2, l: ["*C* = 10 mol·m^{−3}", "*τ* = 0,072", "*K*_{A} = 5,6 × 10^{−5}", "p*K*_{A} = 4,25"] },
    b19: { t: "Bac PC 2019, session normale", s: "acide benzoïque", r: 2, l: ["*C* = 10^{−3} mol·L^{−1}", "*σ* = 8,6 × 10^{−3} S·m^{−1}", "*τ* = 0,22"] },
    b13: { t: "Bac PC 2013, session de rattrapage", s: "acide méthanoïque", r: 2, l: ["*C* = 5,0 mol·m^{−3}", "*σ* = 4,0 × 10^{−2} S·m^{−1}", "*τ* = 0,20 ; pH = 3,0", "p*K*_{A} = 3,6"] },
    sens: { t: "Trois réactions", s: "*G* monte ou descend ?", r: 0, l: ["ester : HO^{−} → HCOO^{−}", "acide et base : H_{3}O^{+} et HO^{−} → rien", "chlorure : rien → H_{3}O^{+} et Cl^{−}"] },
  };
  const COPIES = [
    { tag: "Copie 1 sur 2", copie: ["*C* = 20 mol·m^{−3} et *τ* = 0,029", "*K*_{A} = 20 × 0,029^{2} / (1 − 0,029)", "donc p*K*_{A} = 1,8"], lignes: ["*C* = 2,0 × 10^{−2} mol·L^{−1}", "p*K*_{A} = 4,8"] },
    { tag: "Copie 2 sur 2", copie: ["soude, *C* = 5,0 mol·m^{−3}", "*σ* = *λ*(HO^{−}) × *C*", "donc *σ* = 0,10 S·m^{−1}"], lignes: ["*σ* = (*λ*(HO^{−}) + *λ*(Na^{+})) × *C*", "*σ* = 0,12 S·m^{−1}"] },
  ];
  const FIN = [
    ["Seuls les ions conduisent, et tous comptent", "chacun apporte *λ* × [X], et on ajoute"],
    ["Avec *λ*, les concentrations sont en mol·m^{−3}", "*σ* en S·m^{−1}, puis *G* = *k* *σ* en S"],
    ["De *σ* à [H_{3}O^{+}], puis à *τ*", "pour le pH et *K*_{A}, repasse en mol·L^{−1}"],
    ["*G* change si les ions changent", "compare ceux qui partent et ceux qui arrivent"],
  ];
  scenesA(ctx, O);
  scenesB(ctx, O, LIGNES, COPIES, FIN);

  /* ---------- écritures pour le panneau : *x* italique, _{…} indice, ^{…} exposant ; un signe reste avec ce qui le suit ---------- */
  const conv = (p) => p
    .replace(/\*([^*\s][^*]*)\*/g, "<i>$1</i>")
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/(\d+(?:,\d+)?) × 10(<sup>[^<]*<\/sup>)/g, '<span class="nw">$1\u00a0×\u00a010$2</span>')
    .replace(/(=|≈) (?=[\d−<])/g, "$1\u00a0")   // le noyau soude déjà un opérateur à ce qui le précède : la coupe se fait après
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0")
    .replace(/([\d>]) (mol·|S·|S\b|m\b|L\b)/g, "$1\u00a0$2");
  const ix = (s) => (typeof s !== "string" ? s : s.split(/(<[^<>]+>|\[\[[^\]]*\]\])/).map((p, i) => (i % 2 ? p : conv(p))).join(""));
  const BET = (t) => ({ opts: t.map(([x, fb, vrai]) => ({ t: ix(x), fb: ix(fb), vrai: !!vrai })) });
  const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: ix(x), ok, fb: ix(fb), ...(indice ? { indice: ix(indice) } : {}) })) });
  const ENONCE = (ls) => `<div class="cd-sujet">${ls.map((l) => `<p>${ix(l)}</p>`).join("")}</div>`;
  const DON = (ls) => `<div class="cd-donnees">${ls.map((l) => `<p>${ix(l)}</p>`).join("")}</div>`;
  const SAUT = (cible, mot) => `<button type="button" class="ctl-btn alt saut" data-aller="${cible}">${mot}</button>`;
  const UL = "S·m²·mol⁻¹";
  const lam = (...qs) => `*λ*, en 10^{−3} ${UL} : ${qs.map(([n, v]) => `<span class="nw">${n} ${fr(v * 1e3, v === L.h3o || v === L.ho ? 1 : 2)}</span>`).join(" ; ")}.`;

  const BEATS = [
    { name: "L’énigme", court: "Énigme" },
    { name: "Ce qu’il faut savoir", court: "Savoir" },
    { name: "Ce qui conduit", court: "Les ions" },
    { name: "Écrire σ, écrire G", court: "σ et G" },
    { name: "De σ à l’acidité", court: "Acidité" },
    { name: "Une réaction suivie", court: "Suivre" },
    { name: "Au bac", court: "Au bac" },
    { name: "Bilan", court: "Bilan" },
  ];

  const NOTE = "Pari noté. On tranche dans la partie « Ce qui conduit ».";
  const SO = (o) => ({ duo: 0, cat: "na", ani: "cl", paires: 6, mol: "", om: 0, pl: 0, tr: 0, aff: "", aff2: "", val: 0, el: 1, io: 1, ani2: "", t: "", s: "", ...o });
  const BA = (o) => ({ jeu: "lam", k: "", m: 1, f: 0, mt: 0, t: "", s: "", ...o });
  const LG = (k, o) => ({ k, x1: 1, x2: 1, x3: 0, x4: 0, ...o });
  const TAB = (o) => ({ fx: -1, x1: 0, l: "", t: "Bac PC 2010, session normale", s: "HCO_{2}CH_{3} + OH^{−} → HCO_{2}^{−} + CH_{3}OH", ...o });
  const PCSM = "PC et SM";
  const SAUTER = () => SAUT("bac-exprimer", "En SVT, passe au bac →");

  const STEPS = [
    /* ===== 0. l'énigme ===== */
    { cle: "enigme", beat: 0, scene: "solution", set: SO({ duo: 1, t: "Deux solutions, même concentration", s: "la conductivité est masquée" }), sujet: "comparer deux solutions de même concentration",
      text: ["À gauche, de l’eau salée. À droite, de l’acide chlorhydrique. Même concentration, donc autant d’ions dans les deux béchers.", "On fait passer un courant entre deux plaques.", { t: "Quelle solution conduit le mieux ?", fort: true }],
      pari: { tranche: "lambda", ...BET([["l’eau salée", NOTE], ["l’acide chlorhydrique", NOTE, 1], ["autant l’une que l’autre", NOTE]]) } },

    /* ===== 1. ce qu'il faut savoir ===== */
    { cle: "savoir-unite", beat: 1, scene: "bac", set: LG("unite"), ctl: "calc", saut: true, sujet: "passer de mol·L⁻¹ à mol·m⁻³",
      text: ["Avant de répondre, deux rappels. Dans un mètre cube, il y a 1 000 litres.", "Une solution contient 5,0 × 10^{−3} mol dans chaque litre.", { t: "Calcule sa concentration en mol·m⁻³.", fort: true }] },
    { cle: "savoir-tau", beat: 1, scene: "bac", set: LG("tau"), ctl: "calc", saut: true, sujet: "relier [H₃O⁺] et le taux d’avancement final",
      text: ["Un acide faible ne réagit qu’en partie avec l’eau. Son taux d’avancement final dit quelle part a réagi : *τ* = [H₃O⁺]_{f}/*C*.", { t: "Calcule [H₃O⁺]_{f}, en mol·m⁻³.", fort: true }],
      html: () => `<p class="small">Si τ est encore flou, revois <a href="/pilote/transformations-non-totales">Transformations non totales</a>.</p>` },

    /* ===== 2. ce qui conduit ===== */
    { cle: "sucre", beat: 2, scene: "solution", set: SO({ aff: "inchangé", t: "Eau salée", s: "deux plaques, un conductimètre" }), sujet: "le rôle des molécules dans la conduction",
      text: ["Voici le bécher d’eau salée. L’appareil mesure si la solution conduit bien.", "On y dissout un peu de sucre. Le sucre reste en molécules : il ne donne pas d’ions.", { t: "Maintenant, la solution conduit…", fort: true }],
      pari: { ...BET([["mieux qu’avant", "Il y a plus de choses dissoutes, c’est vrai. Mais une molécule de sucre n’a pas de charge : elle ne porte pas de courant."], ["presque comme avant", "Bien vu : une molécule n’a pas de charge électrique. Elle ne porte pas de courant.", 1], ["beaucoup moins bien", "Un peu de sucre ne bloque pas les ions. Ils passent à côté."]]),
        reveal: [{ p: { mol: "sucre" }, d: 1 }, { p: { om: 1 }, d: 1200 }, { p: { val: 1 }, d: 500 }],
        apres: { html: "<p><b>Les molécules ne comptent pas.</b> Seuls les ions font conduire une solution.</p>" } } },
    { cle: "mouvement", beat: 2, scene: "solution", set: SO({ pl: 1, t: "Eau salée", s: "les plaques à un instant donné" }), sujet: "le mouvement des ions entre les plaques",
      text: ["À un instant donné, une plaque est chargée +, l’autre −.", { t: "Que font les ions Na⁺ et Cl⁻ ?", fort: true }],
      pari: { ...BET([["ils partent en sens opposés", "Bien vu : Na⁺ va vers la plaque −, Cl⁻ vers la plaque +.", 1], ["ils partent dans le même sens", "Leurs charges sont opposées : chaque plaque attire l’un et repousse l’autre."], ["ils restent, des électrons passent", "Dans les fils, ce sont bien des électrons. Mais ils ne traversent pas l’eau : ce sont les ions qui bougent."]]),
        reveal: [{ p: { tr: 1 }, d: 2600 }],
        apres: { html: "<p>Ce double mouvement d’ions, c’est le courant dans la solution.</p>" } } },
    { cle: "lambda", beat: 2, scene: "barres", set: BA({ k: "h3o,ho,cl,na", t: "Des ions plus ou moins bons", s: "*λ*, en 10^{−3} S·m^{2}·mol^{−1}" }), sujet: "comparer les conductivités molaires ioniques",
      text: ["Tous les ions ne conduisent pas aussi bien. Un nombre le dit pour chacun : sa [[lambda|conductivité molaire ionique]], notée *λ*. Le sujet la donne.", "On prend trois solutions de même concentration.", { t: "Laquelle conduit le mieux ?", fort: true }],
      pari: { ...VF([
        ["l’eau salée (Na⁺, Cl⁻)", false, "Na⁺ et Cl⁻ sont les deux barres les plus courtes de la figure.", "Quels ions contient chaque solution ? Regarde leurs barres."],
        ["la soude (Na⁺, HO⁻)", false, "HO⁻ est bon, mais H₃O⁺ est bien meilleur.", "Pour chaque solution, mets bout à bout les barres de ses deux ions."],
        ["l’acide chlorhydrique (H₃O⁺, Cl⁻)", true, "Oui : H₃O⁺ est de loin le meilleur."]]),
        reveal: [{ p: { m: 0 }, d: 500 }, { p: { jeu: "pile", k: "trois", t: "Les barres bout à bout", s: "la même concentration partout" }, d: 1 }, { p: { m: 1 }, d: 1800 }],
        apres: { html: ix("<p>L’énigme est tranchée : l’acide conduit 3,4 fois mieux que l’eau salée. <b>Autant d’ions ne veut pas dire même conductivité.</b></p>") } } },
    { cle: "somme", beat: 2, scene: "solution", set: SO({ aff: "0,126 S·m^{−1}", t: "Eau salée", s: "*C* = 10 mol·m^{−3}" }), ctl: "calc", sujet: "calculer une conductivité",
      text: ["Chaque ion apporte sa part : *λ* × sa concentration. On ajoute toutes les parts. C’est la [[conductivite|conductivité]] *σ* de la solution :"],
      tex: [[D`\sigma=\sum\lambda_i\,[\mathrm{X}_i]`, "σ = Σ λᵢ [Xᵢ]"]],
      html: () => `<p>${ix("Ici, [Na⁺] = [Cl⁻] = 10 mol·m⁻³. <b>Calcule *σ*.</b>")}</p>` + DON([lam(["Na⁺", L.na], ["Cl⁻", L.cl])]) },

    /* ===== 3. écrire σ, écrire G ===== */
    { cle: "sigma-litre", beat: 3, scene: "bac", set: LG("litre"), ctl: "calc", sujet: "calculer σ avec C en mol·L⁻¹",
      text: ["Regarde les unités de *λ* × [X] : (S·m²·mol⁻¹) × (mol·m⁻³) = S·m⁻¹. <b>Avec *λ*, la concentration est donc en mol·m⁻³.</b>", "Une autre eau salée : *C* = 2,0 × 10^{−3} mol·L⁻¹.", { t: "Calcule *σ*.", fort: true }] },
    { cle: "cellule", beat: 3, scene: "solution", set: SO({ aff: "2,5 × 10^{−4} S", t: "La même eau salée", s: "*σ* = 0,025 S·m^{−1}" }), ctl: "calc", sujet: "passer de σ à la conductance G",
      text: ["L’appareil mesure la [[conductance|conductance]] *G*, en siemens (S), entre ses deux plaques. *G* dépend de la solution, mais aussi des plaques :", ],
      tex: [[D`G=k\,\sigma`, "G = k σ"]],
      html: () => ix("<p>*k* est la constante de la cellule, en mètres. Ici, <span class=\"nw\">*k* = 0,010 m</span> et *σ* = 0,025 S·m⁻¹. <b>Calcule *G*.</b></p>") },
    { cle: "retrouver-c", beat: 3, scene: "bac", set: LG("inverse"), ctl: "calc", sujet: "retrouver une concentration à partir de G",
      text: ["À l’envers, maintenant. Avec la même cellule, une autre eau salée donne *G* = 6,3 × 10^{−4} S.", { t: "Calcule sa concentration *C*, en mol·m⁻³.", fort: true }],
      html: () => DON([lam(["Na⁺", L.na], ["Cl⁻", L.cl])]) },
    { cle: "especes", beat: 3, scene: "solution", set: SO({ cat: "h3o", ani: "eth", paires: 1, mol: "acide", om: 1, t: "Acide éthanoïque dans l’eau", s: "peu de molécules ont réagi" }), sujet: "choisir les espèces à compter dans σ",
      text: ["Un acide faible, de concentration apportée *C*. Une petite partie seulement a donné des ions : CH₃COOH + H₂O ⇄ CH₃COO⁻ + H₃O⁺.", "Il y a aussi un tout petit peu de HO⁻. Dans un acide, on le <b>néglige</b> : le sujet le dit.", { t: "Que vaut *σ* ?", fort: true }],
      pari: { ...VF([
        ["*λ*₁[H₃O⁺] + *λ*₂[CH₃COO⁻]", true, "Oui : les deux ions, avec leurs vraies concentrations dans la solution."],
        ["*λ*₁[H₃O⁺] + *λ*₂ *C*", false, "*C* est la concentration apportée en acide. Or presque tout l’acide est resté en molécules.", "Tout l’acide a-t-il donné des ions CH₃COO⁻ ? Regarde la figure."],
        ["*λ*₁[H₃O⁺] + *λ*₃[CH₃COOH]", false, "CH₃COOH est une molécule : elle n’a pas de *λ*. Et il manque un ion.", "Dans l’équation, quelles espèces ont une charge ?"]]),
        apres: { html: ix("<p>[X] est la concentration <b>effective</b> : ce qui est vraiment présent sous forme d’ions.</p>") } } },
    { cle: "rappel", beat: 3, scene: "solution", set: SO({ ani: "ho", aff: "1,0 × 10^{−1} S·m^{−1}", t: "Une solution de soude", s: "*C* = 4,0 × 10^{−3} mol·L^{−1}" }), sujet: "calculer seul une conductivité",
      text: ["On fait le point. La soude donne des ions Na⁺ et HO⁻, tous deux à la concentration *C* = 4,0 × 10^{−3} mol·L⁻¹.", { t: "Que vaut *σ*, en S·m⁻¹ ?", fort: true }],
      html: () => DON([lam(["Na⁺", L.na], ["HO⁻", L.ho])]),
      verifie: { label: "Vérifie", ...VF([
        ["1,0 × 10^{−1}", true, "Oui : *C* = 4,0 mol·m⁻³, et *σ* = (5,01 + 19,9) × 10^{−3} × 4,0."],
        ["1,0 × 10^{−4}", false, "Tu as laissé *C* en mol·L⁻¹. Avec *λ*, il faut des mol·m⁻³ : 1 000 fois plus.", "Dans quelle unité est *C* ? Et dans l’unité de *λ*, vois-tu des litres ?"],
        ["8,0 × 10^{−2}", false, "Tu as compté HO⁻ seul. Na⁺ conduit aussi, même s’il ne réagit pas.", "Combien de sortes d’ions y a-t-il dans la soude ?"]]),
        reveal: [{ p: { val: 1 }, d: 900 }] } },

    /* ===== 4. de σ à pK_A ===== */
    { cle: "remonter", beat: 4, scene: "solution", set: SO({ cat: "h3o", ani: "eth", paires: 1, mol: "acide", om: 1, t: "Acide éthanoïque dans l’eau", s: "un H_{3}O^{+} pour un CH_{3}COO^{−}" }), sujet: "tirer [H₃O⁺] de la conductivité",
      text: ["Au bac, on mesure *σ* pour savoir jusqu’où un acide a réagi. Les deux ions se forment <b>un pour un</b> : [CH₃COO⁻]_{f} = [H₃O⁺]_{f}.", "Et *σ* = *λ*₁[H₃O⁺]_{f} + *λ*₂[CH₃COO⁻]_{f}.", { t: "Que vaut [H₃O⁺]_{f} ?", fort: true }],
      pari: { ...VF([
        [M(D`\dfrac{\sigma}{\lambda_1+\lambda_2}`, "σ/(λ₁ + λ₂)"), true, "Oui : on remplace [CH₃COO⁻]_{f} par [H₃O⁺]_{f}, puis on met en facteur."],
        [M(D`\dfrac{\sigma}{\lambda_1}`, "σ/λ₁"), false, "Tu as oublié la part de CH₃COO⁻.", "Remplace [CH₃COO⁻]_{f} par [H₃O⁺]_{f}. Combien de termes restent ?"],
        [M(D`\dfrac{\sigma}{\lambda_1}+\dfrac{\sigma}{\lambda_2}`, "σ/λ₁ + σ/λ₂"), false, "On ne coupe pas une fraction en deux par son dénominateur.", "Écris *σ* = (… + …) × [H₃O⁺]_{f}, puis divise."]]),
        apres: { tex: [[D`\sigma=(\lambda_1+\lambda_2)\,[\mathrm{H_3O^+}]_\mathrm{f}`, "σ = (λ₁ + λ₂)[H₃O⁺]f"]] } } },
    { cle: "calc-h", beat: 4, scene: "bac", set: LG("h"), ctl: "calc", sujet: "calculer [H₃O⁺] à partir de σ",
      text: ["Une solution d’acide éthanoïque a pour concentration *C* = 2,0 × 10^{−2} mol·L⁻¹. On mesure *σ* = 2,3 × 10^{−2} S·m⁻¹.", { t: "Calcule [H₃O⁺]_{f}, en mol·m⁻³.", fort: true }],
      html: () => DON([lam(["H₃O⁺", L.h3o], ["CH₃COO⁻", L.eth])]) },
    { cle: "calc-tau", beat: 4, scene: "bac", set: LG("t"), ctl: "calc", sujet: "calculer τ à partir de σ",
      text: ["On garde un chiffre de plus : [H₃O⁺]_{f} = 0,588 mol·m⁻³. L’énoncé donne *C* = 2,0 × 10^{−2} mol·L⁻¹.", { t: "Calcule *τ* = [H₃O⁺]_{f}/*C*.", fort: true }] },
    { cle: "calc-ph", beat: 4, scene: "bac", set: LG("ph", { x2: 0 }), ctl: "calc", sujet: "calculer le pH à partir de σ",
      text: ["Attention, on repart dans l’autre sens. La relation pH = −log [H₃O⁺] veut des <b>mol·L⁻¹</b>.", "On a [H₃O⁺]_{f} = 0,59 mol·m⁻³.", { t: "Calcule le pH.", fort: true }] },
    { cle: "calc-pka", beat: 4, scene: "bac", set: LG("pka"), ctl: "calc", sujet: "calculer pK_A à partir de τ",
      text: ["Dernier pas. À l’équilibre, le quotient de réaction Q_{r,éq} est la constante d’acidité *K*_{A}. Tu as vu dans <a href=\"/pilote/acides-bases\">Acides et bases</a> que :"],
      tex: [[D`K_A=\dfrac{C\,\tau^2}{1-\tau}`, "K_A = C τ²/(1 − τ)"]],
      html: () => ix("<p>Avec *τ* = 0,0294 et *C* = 2,0 × 10^{−2} mol·L⁻¹, <b>calcule p*K*_{A} = −log *K*_{A}.</b></p>") },

    /* ===== 5. une réaction suivie ===== */
    { cle: "bac-ions", beat: 5, scene: "solution", set: SO({ el: 0, io: 0, ani: "oh", ani2: "hcoo", t: "Bac PC 2010, session normale", s: "un ester dans la soude" }), tag: "Sujet PC 2010", sujet: "faire l’inventaire des ions d’un mélange",
      text: ["On verse un ester dans une solution d’hydroxyde de sodium, la soude. Ce sujet écrit OH⁻ au lieu de HO⁻ : c’est le même ion. Il néglige H₃O⁺.", { t: "Question 1, 0,75 point : quels ions, pendant la réaction ?", fort: true }],
      html: () => ENONCE(["HCO₂CH₃₍ₐᵩ₎ + OH⁻₍ₐᵩ₎ ⟶ HCO₂⁻₍ₐᵩ₎ + CH₃OH₍ₐᵩ₎".replace(/₍ₐᵩ₎/g, "_{(aq)}"), "1- Faire l’inventaire des ions présent dans le mélange à un instant t."]),
      pari: { ...VF([
        ["Na⁺, OH⁻ et HCO₂⁻", true, "Oui : Na⁺ ne réagit pas, mais il est là, et il conduit."],
        ["OH⁻ et HCO₂⁻", false, "Il manque un ion : la soude apporte aussi Na⁺. Il ne réagit pas, mais il conduit.", "De quels ions est faite la soude ?"],
        ["OH⁻, HCO₂⁻ et CH₃OH", false, "CH₃OH est une molécule, pas un ion. Et il manque Na⁺.", "Laquelle de ces espèces n’a pas de charge ?"]]),
        reveal: [{ p: { io: 1, el: 1 }, d: 1200 }] } },
    { cle: "bac-conc", beat: 5, scene: "avancement", set: TAB({ fx: 5 }), tag: PCSM, sujet: "écrire une concentration avec l’avancement",
      text: ["Suivre une réaction par *G* : c’est au programme en PC et SM.", "Voici le tableau que demande la question 2. Au départ, il y a autant d’ester que d’OH⁻ : *n*_{B}. *V* est le volume du mélange, en m³.", { t: "Que vaut [OH⁻] à l’instant *t* ?", fort: true }],
      html: SAUTER,
      pari: { ...VF([
        [M(D`\dfrac{n_B-x}{V}`, "(n_B − x)/V"), true, "Oui : la quantité qui reste, divisée par le volume."],
        [M(D`\dfrac{n_B}{V}-x`, "n_B/V − x"), false, "*x* est une quantité, en mol. Elle se divise aussi par *V*.", "Quelle est l’unité de *x* ? Et celle d’une concentration ?"],
        [M(D`(n_B-x)\,V`, "(n_B − x)V"), false, "Une concentration est une quantité divisée par un volume.", "Dans mol·m⁻³, que fait-on avec le volume ?"]]),
        reveal: [{ p: { fx: 6, x1: 1, l: "[HCO_{2}^{−}] = *x*/*V*   et   [Na^{+}] = *n*_{B}/*V*" }, d: 800 }] } },
    { cle: "bac-g", beat: 5, scene: "avancement", set: TAB({ x1: 1, l: "*G* = *k*(*λ*_{1}[Na^{+}] + *λ*_{2}[OH^{−}] + *λ*_{3}[HCO_{2}^{−}])" }), ctl: "calc", tag: PCSM, sujet: "exprimer G en fonction de l’avancement",
      text: ["Question 3, 1 point. On remplace chaque concentration :"],
      tex: [[D`G=\frac kV\big(\lambda_1n_B+\lambda_2(n_B-x)+\lambda_3x\big)`, "G = (k/V)(λ₁ n_B + λ₂(n_B − x) + λ₃ x)"]],
      html: () => ix("<p>*k* = 0,01 m et *V* = 2 × 10^{−4} m³. <b>Calcule le nombre qui multiplie *x*</b>, avec son signe, en S·mol⁻¹.</p>") + DON([lam(["Na⁺", L.na], ["OH⁻", L.ho], ["HCO₂⁻", L.hcoo])]) },
    { cle: "bac-baisse", beat: 5, scene: "barres", set: BA({ jeu: "pile", k: "s10", t: "Bac PC 2010, session normale", s: "HCO_{2}CH_{3} + OH^{−} → HCO_{2}^{−} + CH_{3}OH" }), tag: PCSM, sujet: "justifier la baisse de la conductance",
      text: ["Le nombre devant *x* est négatif : *G* diminue quand la réaction avance.", { t: "Question 4, 0,5 point. Pour quelle raison ?", fort: true }],
      html: () => ENONCE(["4- Justifier la décroissance de la conductance G au cours de la réaction."]),
      pari: { ...VF([
        ["HCO₂⁻ conduit moins bien que OH⁻", true, "Oui : HCO₂⁻ prend la place de OH⁻, un pour un, et son *λ* est plus petit."],
        ["OH⁻ disparaît sans être remplacé", false, "Un ion OH⁻ part, un ion HCO₂⁻ arrive : le nombre d’ions ne change pas.", "Dans l’équation, compte les ions à gauche, puis à droite."],
        ["HCO₂⁻ se forme de moins en moins vite", false, "C’est vrai, mais cela dit à quelle vitesse *G* change, pas pourquoi elle baisse.", "Quel ion part ? Quel ion arrive ? Compare leurs *λ*."]]),
        reveal: [{ p: { f: 1 }, d: 2600 }],
        apres: { html: ix("<p>Dans <a href=\"/pilote/cinetique\">La cinétique</a>, avec les ions I⁻ et l’eau oxygénée, *G* baissait aussi, mais parce que des ions disparaissaient sans être remplacés. Écris toujours quel ion part et quel ion arrive.</p>") } } },
    { cle: "monte", beat: 5, scene: "bac", set: LG("sens", { x1: 0, x2: 0 }), tag: PCSM, sujet: "prévoir le sens de variation de G",
      text: ["À toi. Rappel : H₃O⁺ est le meilleur des ions, puis HO⁻. Ici, HCOO⁻ est une autre écriture de HCO₂⁻.", { t: "Dans laquelle de ces réactions *G* augmente-t-elle ?", fort: true }],
      pari: { ...VF([
        ["C₄H₉Cl + 2 H₂O → C₄H₉OH + H₃O⁺ + Cl⁻", true, "Oui : on part de molécules, et deux ions arrivent."],
        ["HCOOC₂H₅ + HO⁻ → HCOO⁻ + C₂H₅OH", false, "HO⁻ est remplacé par un ion moins bon : *G* diminue.", "Quel ion part ? Quel ion arrive ? Lequel est le meilleur ?"],
        ["H₃O⁺ + HO⁻ → 2 H₂O", false, "Les deux meilleurs ions disparaissent, et rien ne les remplace : *G* diminue.", "Quel ion part ? Quel ion arrive ? Lequel est le meilleur ?"]]),
        reveal: [{ p: { x1: 1, x2: 1, x3: 1 }, d: 1500 }] } },

    /* ===== 6. au bac ===== */
    { cle: "bac-exprimer", beat: 6, scene: "bac", set: LG("b19"), tag: "Sujet PC 2019", sujet: "exprimer σ en fonction de [H₃O⁺]",
      text: ["Acide benzoïque C₆H₅COOH dans l’eau. *λ*₁ est celle de H₃O⁺, *λ*₂ celle de C₆H₅COO⁻.", { t: "Question 3.1, 0,75 point. Que réponds-tu ?", fort: true }],
      html: () => ENONCE(["3.1. En négligeant la participation des ions hydroxyde HO⁻ à la conductivité de la solution, exprimer σ en fonction de λ₁, λ₂ et [H₃O⁺] la concentration molaire effective des ions oxonium à l’équilibre."]),
      pari: { ...VF([
        ["*σ* = (*λ*₁ + *λ*₂)[H₃O⁺]", true, "Oui. Sur ta copie, écris d’abord la somme, puis [C₆H₅COO⁻] = [H₃O⁺]."],
        ["*σ* = *λ*₁ *λ*₂ [H₃O⁺]", false, "Les parts des ions s’ajoutent. On ne multiplie pas les *λ* entre elles.", "Écris les deux parts, une par ion. Que fait-on ensuite ?"],
        ["*σ* = *λ*₁[H₃O⁺] + *λ*₂", false, "*λ*₂ doit être multipliée par une concentration : celle de C₆H₅COO⁻.", "Quelle est la concentration de C₆H₅COO⁻, comparée à celle de H₃O⁺ ?"]]) } },
    { cle: "bac-geste", beat: 6, scene: "bac", set: LG("b15"), tag: "Sujet PC 2015", sujet: "choisir le premier calcul",
      text: ["Le même acide, dans un autre sujet. Ici, *C* est donnée en mol·m⁻³.", { t: "Question 1-1, 0,75 point. Que calcules-tu d’abord ?", fort: true }],
      html: () => ENONCE(["1-1- Montrer que le taux d’avancement final de la réaction est τ = 0,072."]) + DON([lam(["H₃O⁺", L.h3o], ["C₆H₅COO⁻", L.benz])]),
      pari: { ...VF([
        ["[H₃O⁺]_{f}, avec *σ* et les *λ*", true, "Oui : *σ* est la mesure. Elle donne [H₃O⁺]_{f}, et *τ* suit."],
        ["le pH, avec −log *σ*", false, "Le pH se calcule avec [H₃O⁺], pas avec *σ*. Et on ne le demande pas ici.", "*τ* compare deux concentrations. Lesquelles ?"],
        ["*K*_{A}, avec *C* et *σ*", false, "*K*_{A} se calcule avec *C* et *τ*. Il faut donc trouver *τ* avant.", "*τ* compare deux concentrations. Lesquelles ?"]]),
        reveal: [{ p: { x3: 1 }, d: 900 }, { p: { x4: 1 }, d: 900 }],
        apres: { tex: [[D`[\mathrm{H_3O^+}]_\mathrm{f}=\frac{2{,}76\times10^{-2}}{(35+3{,}23)\times10^{-3}}\approx0{,}72`, "[H₃O⁺]f = 2,76 × 10⁻²/((35 + 3,23) × 10⁻³) ≈ 0,72"]], html: ix("<p>En mol·m⁻³, comme *C* : on divise sans rien convertir. <b>Regarde l’unité de *C* avant chaque calcul.</b></p>") } } },
    { cle: "bac-pka", beat: 6, scene: "bac", set: LG("b15k"), ctl: "calc", tag: "Sujet PC 2015", sujet: "déduire pK_A de τ",
      text: ["Question 1-3, 0,75 point. À la question 1-2, on a trouvé Q_{r,éq} = *C* *τ*²/(1 − *τ*).", "Rappel : *C* = 10 mol·m⁻³ et *τ* = 0,072."],
      html: () => ENONCE(["1-3- Déduire la valeur de la constante pK_{A} du couple (C₆H₅COOH/C₆H₅COO⁻)."]) },
    { cle: "bac-redige", beat: 6, scene: "bac", set: LG("b13"), tag: "Sujet PC 2013", sujet: "rédiger de σ à pK_A",
      text: ["Bac 2013, session de rattrapage. À toi d’écrire, sur papier : trois questions, 1,75 point."],
      html: () => ENONCE([
        "On considère une solution aqueuse d’acide méthanoïque, de volume V, et de concentration molaire C = 5,0 mol.m^{−3}. La mesure de la conductivité de cette solution donne à 25°C : <span class=\"nw\">σ = 4,0.10^{−2} S.m^{−1}.</span>",
        "L’expression de la conductivité σ d’une solution aqueuse est σ = Σ λ_{i}[X_{i}], où [X_{i}] est la concentrations molaires effectives de l’espèce ionique X_{i} se trouvant dans la solution et λ_{i} sa conductivité molaire ioniques.",
        "λ_{H₃O⁺} = 35,0.10^{−3} S.m².mol^{−1}", "λ_{HCOO⁻} = 5,46.10^{−3} S.m².mol^{−1}",
        "On néglige l’action des ions HO⁻ sur la conductivité de la solution."]) + ix("<p>L’équation (question 1-1) : HCOOH + H₂O ⇄ HCOO⁻ + H₃O⁺.</p>") + ENONCE([
        "1-2- (0,75) Trouver l’expression du taux d’avancement final τ en fonction de σ, λ_{HCOO⁻}, λ_{H₃O⁺} et C. Calculer sa valeur.",
        "1-3- (0,5) Calculer la valeur du pH de cette solution aqueuse.",
        "1-4- (0,5) Trover la valeur du pKa du couple (HCOOH_{(aq)}/HCOO⁻_{(aq)})."]),
      etats: [{ p: { x3: 1, x4: 1 } }],
      redige: {
        sur: 1.75, p: { x3: 1, x4: 1 }, consigne: "Prends une feuille. Écris les trois réponses, avec les calculs. Ensuite, on compare. « Trover » et « ioniques » sont des coquilles du sujet.",
        indices: [ix("Question 1-2 : écris *σ* avec les deux ions. Que vaut chaque concentration, avec *C* et *τ* ?"), ix("Questions 1-3 et 1-4 : dans quelle unité faut-il *C* pour le pH et pour *K*_{A} ?")],
        lignes: [
          { t: ix(`1-2. J’ai écrit les deux ions, [HCOO⁻] = [H₃O⁺] = *C* *τ*, donc <span class="nw">*σ* = (*λ*_{HCOO⁻} + *λ*_{H₃O⁺})*C* *τ*,</span> et ${M(D`\tau=\dfrac{\sigma}{C(\lambda_{HCOO^-}+\lambda_{H_3O^+})}`, "τ = σ/(C(λ_HCOO⁻ + λ_H₃O⁺))")}.`), p: 0.5 },
          { t: ix("1-2. J’ai la valeur : <span class=\"nw\">*τ* ≈ 0,20.</span>"), p: 0.25 },
          { t: ix(`1-3. J’ai converti : <span class="nw">[H₃O⁺] = *C* *τ* ≈ ${sciH(S13.h, 1)} mol·L⁻¹,</span> donc <span class="nw">pH ≈ 3,0.</span>`), p: 0.5 },
          { t: ix(`1-4. J’ai écrit *K*_{A} = *C* *τ*²/(1 − *τ*), avec <span class="nw">*C* = 5,0 × 10^{−3} mol·L⁻¹ :</span> <span class="nw">*K*_{A} ≈ ${sciH(S13.K, 1)}.</span>`), p: 0.25 },
          { t: ix("1-4. J’ai la valeur : <span class=\"nw\">pKa = −log *K*_{A} ≈ 3,6.</span>"), p: 0.25 },
        ],
        note: ix("Avec *τ* = 0,20 arrondi, tu trouves 1,0 × 10^{−3} mol·L⁻¹ et *K*_{A} ≈ 2,5 × 10^{−4} : c’est juste aussi. Tu peux aussi calculer *K*_{A} avec les trois concentrations, ou p*K*_{A} avec le pH : c’est juste aussi. Le sujet donne 0,75, 0,5 et 0,5 point ; le partage ligne par ligne est le nôtre."),
      } },
    { cle: "bac-tau", beat: 6, scene: "bac", set: LG("b19"), ctl: "calc", tag: "Sujet PC 2019", sujet: "calculer τ avec C en mol·L⁻¹",
      text: ["Retour au sujet 2019. La formule est donnée : il reste le calcul, une partie des 0,75 point.", "Regarde bien l’unité de *C*."],
      html: () => ENONCE([`3.2. Montrer que le taux d’avancement final τ de la réaction s’écrit ainsi: ${M(D`\tau=\dfrac{\sigma}{C(\lambda_1+\lambda_2)}`, "τ = σ/(C(λ₁ + λ₂))")}. Calculer sa valeur.`]) + DON([lam(["*λ*₁ =", L.h3o], ["*λ*₂ =", L.benz])]) },

    /* ===== 7. bilan ===== */
    { cle: "q1", beat: 7, scene: "quiz", set: { qi: 0, rv: 0 }, sujet: "l’unité de C dans K_A",
      text: ["Deux copies à juger, pour finir. Dans celle-ci, le p*K*_{A} est faux.", { t: "Qu’est-ce qui ne va pas ?", fort: true }],
      verifie: { label: "Réponds", ...VF([
        ["*C* devait être en mol·L⁻¹", true, "Oui : 1 000 fois trop pour *C*, 1 000 fois trop pour *K*_{A}, donc 3 de moins pour p*K*_{A}."],
        ["*τ* devait être en mol·m⁻³", false, "*τ* est un rapport de deux concentrations : il n’a pas d’unité.", "Laquelle de ces grandeurs a une unité qu’on peut changer ?"],
        ["il fallait diviser par 1 + *τ*", false, "Ce qui reste d’acide, c’est *C*(1 − *τ*). La formule est la bonne.", "La formule est juste. Que reste-t-il à vérifier ?"]]),
        reveal: [{ p: { rv: 2 }, d: 1200 }] } },
    { cle: "q2", beat: 7, scene: "quiz", set: { qi: 1, rv: 0 }, sujet: "compter tous les ions présents",
      text: ["Seconde copie. La concentration est dans la bonne unité, mais *σ* est fausse.", { t: "Qu’est-ce qui ne va pas ?", fort: true }],
      html: () => DON([lam(["Na⁺", L.na], ["HO⁻", L.ho])]),
      verifie: { label: "Réponds", ...VF([
        ["l’ion Na⁺ a été oublié", true, "Oui : il ne réagit pas, mais il conduit. Avec lui, *σ* = 0,12 S·m⁻¹."],
        ["l’eau a été oubliée", false, "L’eau est faite de molécules. Elle ne compte pas dans la somme.", "Quelles espèces portent une charge dans la soude ?"],
        ["il fallait diviser *λ* par *C*", false, "La part d’un ion est *λ* × [X] : plus il y a d’ions, mieux la solution conduit.", "La multiplication est juste. Combien de sortes d’ions vois-tu dans la soude ?"]]),
        reveal: [{ p: { rv: 2 }, d: 1200 }] } },
    { cle: "fin", beat: 7, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2800, w: 300 }],
      text: [{ t: "Avant chaque calcul, une question : <b>dans quelle unité est *C* ?</b>" }],
      html: () => `<div class="cd-fin-tel">${FIN.map(([a, b]) => `<p><b>${ix(a)}</b><br>${ix(b)}</p>`).join("")}</div>${profileHTML()}` },
  ];

  /* Quand la figure change, tout l’état de l’étape se pose dès la première image (voir integrales-sm-2-moteur.js) : sinon les
     étiquettes de la figure d’avant glissent sur la neuve, et la réponse se lit une demi-seconde avant la question. */
  const FIG = { bac: ["k"], barres: ["jeu", "k"], quiz: ["qi"], solution: ["cat", "ani", "ani2", "aff", "mol", "t", "s", "duo"], avancement: ["l", "fx"] };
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
    lambda: { t: "conductivité molaire ionique", d: "Un nombre propre à chaque ion, noté *λ*. Il dit combien une mole de cet ion, par mètre cube, aide la solution à conduire, à une température donnée. Son unité est S·m²·mol⁻¹. Tu n’as pas à l’apprendre : le sujet la donne." },
    conductivite: { t: "conductivité", d: "Elle dit si une solution conduit bien le courant. On la note *σ* (sigma). Son unité est le siemens par mètre, S·m⁻¹. Elle dépend des ions présents et de leur concentration, pas de l’appareil." },
    conductance: { t: "conductance", d: "Elle dit si la portion de solution placée entre les deux plaques conduit bien. On la note *G*. Son unité est le siemens, S. Avec d’autres plaques, *G* change, mais *σ* reste la même." },
  };
  Object.values(mots).forEach((m) => { m.d = ix(m.d); });

  /* ---------- les calculs que l'élève tape : la valeur, le calcul montré ensuite, les erreurs reconnues à leur résultat ---------- */
  S.calc = {};
  const CONV = "Tu as laissé *C* en mol·L⁻¹. Avec *λ*, il faut des mol·m⁻³.";
  const CALC = {
    "savoir-unite": { nom: "<i>C</i>", unite: "mol·m⁻³", ex: "12", val: 5, rel: 0.01, p: { x3: 1 },
      bon: "Dans 1 000 litres, il y en a 1 000 fois plus : 5,0 × 10^{−3} × 1 000 = <b>5,0 mol·m⁻³</b>.",
      pieges: [[5e-6, "Tu as divisé par 1 000. Un mètre cube est plus grand qu’un litre : il contient plus de moles."], [5e-3, "C’est la quantité dans un litre. On la veut dans un mètre cube."], [0.5, "Un mètre cube contient 1 000 litres, pas 100."]],
      sinon: "Ce n’est pas la bonne valeur. Combien de moles y a-t-il dans 1 000 litres ?" },
    "savoir-tau": { nom: "[H₃O⁺]<sub>f</sub>", unite: "mol·m⁻³", ex: "12", val: 3, rel: 0.01, p: { x3: 1 },
      bon: "[H₃O⁺]_{f} = *C* *τ* = 10 × 0,30 = <b>3,0 mol·m⁻³</b>. Sur dix molécules d’acide, trois ont donné leurs ions.",
      pieges: [[10 / 0.3, "Tu as divisé par *τ*. Il ne peut pas se former plus d’ions qu’il n’y avait d’acide."], [7, "C’est l’acide qui reste en molécules. On cherche ce qui a réagi."], [0.03, "Tu as divisé *τ* par *C*. Pars de *τ* = [H₃O⁺]_{f}/*C*, et isole [H₃O⁺]_{f}."]],
      sinon: "Ce n’est pas la bonne valeur. Prends la part *τ* de la concentration *C*." },
    somme: { nom: "<i>σ</i>", unite: "S·m⁻¹", ex: "1,25", val: T.SEL.v, rel: 0.035, p: { val: 1 },
      bon: "5,01 × 10^{−3} × 10 + 7,63 × 10^{−3} × 10 = <b>0,126 S·m⁻¹</b>. Deux ions, deux parts.",
      pieges: [[L.cl * 10, "C’est la part de Cl⁻ seul. Ajoute celle de Na⁺."], [L.na * 10, "C’est la part de Na⁺ seul. Ajoute celle de Cl⁻."], [T.SEL.v / 2, "Tu as fait la moyenne. On ajoute les parts, on ne les partage pas."], [L.na + L.cl, "Tu as ajouté les *λ*. Il reste à multiplier par la concentration."], [126.4, "Tu as oublié le 10^{−3} des *λ*."]],
      sinon: "Ce n’est pas la bonne valeur. Calcule *λ* × 10 pour Na⁺, puis pour Cl⁻, et ajoute. N’oublie pas le 10^{−3}." },
    "sigma-litre": { nom: "<i>σ</i>", unite: "S·m⁻¹", ex: "1,25", val: T.SEL2.v, rel: 0.03, p: { x3: 1, x4: 1 },
      bon: "*C* = 2,0 mol·m⁻³, donc *σ* = (5,01 + 7,63) × 10^{−3} × 2,0 = <b>0,025 S·m⁻¹</b>.",
      pieges: [[T.SEL2.v / 1000, `${CONV} Convertis d’abord.`], [L.cl * 2, "C’est la part de Cl⁻ seul. Il manque Na⁺."], [L.na * 2, "C’est la part de Na⁺ seul. Il manque Cl⁻."], [25.28, "Tu as oublié le 10^{−3} des *λ*."], [0.03, "La méthode est peut-être bonne. Garde deux chiffres : 0,0…", 1]],
      sinon: "Ce n’est pas la bonne valeur. Mets *C* en mol·m⁻³, puis ajoute les parts des deux ions." },
    cellule: { nom: "<i>G</i>", unite: "S", ex: "1,2 × 10^-3", val: T.SEL2.G, rel: 0.03, p: { val: 1 },
      bon: "*G* = 0,010 × 0,025 = <b>2,5 × 10^{−4} S</b>. Avec d’autres plaques, *k* et *G* changent. *σ* ne change pas : c’est toujours la même solution.",
      pieges: [[2.5, "Tu as divisé par *k*. La relation est *G* = *k* × *σ*."], [0.025, "C’est *σ*. Il reste à multiplier par *k*."], [0.4, "Tu as divisé *k* par *σ*. La relation est *G* = *k* × *σ*."]],
      sinon: "Ce n’est pas la bonne valeur. Multiplie *k* par *σ*." },
    "retrouver-c": { nom: "<i>C</i>", unite: "mol·m⁻³", ex: "12", val: T.INV.C, rel: 0.025, p: { x3: 1, x4: 1 },
      bon: "D’abord *σ* = *G*/*k* = 6,3 × 10^{−4}/0,010 = 0,063 S·m⁻¹. Puis *C* = *σ*/(*λ*(Na⁺) + *λ*(Cl⁻)) = 0,063/(12,64 × 10^{−3}) ≈ <b>5,0 mol·m⁻³</b>.",
      pieges: [[T.INV.G / (L.na + L.cl), "Tu as pris *G* pour *σ*. Divise d’abord *G* par *k*."], [T.INV.s / L.na, "Tu as compté Na⁺ seul. Cl⁻ conduit aussi."], [T.INV.s / L.cl, "Tu as compté Cl⁻ seul. Na⁺ conduit aussi."], [T.INV.s, "C’est *σ*. Il reste à trouver *C*."], [5e-3, "Il faut 1 000 fois plus, en mol·m⁻³. As-tu donné des mol·L⁻¹, ou oublié le 10^{−3} des *λ* ?", 1]],
      sinon: "Ce n’est pas la bonne valeur. Calcule d’abord *σ* = *G*/*k*. Puis divise par la somme des deux *λ*." },
    "calc-h": { nom: "[H₃O⁺]<sub>f</sub>", unite: "mol·m⁻³", ex: "1,25", val: ETH.h, rel: 0.025, p: { x3: 1 },
      bon: "2,3 × 10^{−2}/((35,0 + 4,09) × 10^{−3}) ≈ <b>0,59 mol·m⁻³</b>. On trouve des mol·m⁻³, parce que *λ* est en S·m²·mol⁻¹.",
      pieges: [[ETH.s / L.h3o, "Tu as divisé par *λ*(H₃O⁺) seule. Il faut la somme des deux *λ*."], [ETH.s / L.eth, "Tu as divisé par *λ*(CH₃COO⁻) seule. Il faut la somme des deux *λ*."], [ETH.h * 1e-3, "Il faut 1 000 fois plus, en mol·m⁻³. As-tu converti en mol·L⁻¹, ou oublié le 10^{−3} des *λ* ?", 1]],
      sinon: "Ce n’est pas la bonne valeur. Divise *σ* par la somme des deux *λ*, avec leur 10^{−3}." },
    "calc-tau": { nom: "<i>τ</i>", ex: "0,5", val: ETH.tau, rel: 0.035, p: { x3: 1 },
      bon: "*C* = 20 mol·m⁻³, donc *τ* = 0,588/20 = 0,0294 ≈ <b>0,029</b> : environ 3 % de l’acide a réagi. Peu importe l’unité choisie, si c’est la même en haut et en bas.",
      pieges: [[29.4, "Les deux concentrations n’ont pas la même unité. <b>Un *τ* plus grand que 1 est impossible</b> : c’est le signe d’un oubli de conversion."], [ETH.h / 2, "2,0 × 10^{−2} mol·L⁻¹ font 20 mol·m⁻³, pas 2."], [20 / ETH.h, "Tu as inversé. *τ* compare ce qui a réagi à ce qu’on a apporté."], [2.94, "Tu as sans doute donné un pourcentage. Écris *τ* en nombre décimal.", 1]],
      sinon: "Ce n’est pas la bonne valeur. Mets *C* en mol·m⁻³, comme [H₃O⁺]_{f}, puis divise." },
    "calc-ph": { nom: "pH", ex: "5,5", val: ETH.pH, rel: 0.012, p: { x2: 1, x3: 1 },
      bon: "0,59 mol·m⁻³ = 5,9 × 10^{−4} mol·L⁻¹, donc pH ≈ <b>3,2</b>. <b>La règle : avec *λ*, des mol·m⁻³ ; pour le pH et *K*_{A}, des mol·L⁻¹.</b>",
      pieges: [[0.23, "Tu as gardé des mol·m⁻³. Pour le pH, il faut des mol·L⁻¹ : divise par 1 000."], [0.2, "Tu as gardé des mol·m⁻³. Pour le pH, il faut des mol·L⁻¹ : divise par 1 000."], [-0.23, "Tu as gardé des mol·m⁻³. Pour le pH, il faut des mol·L⁻¹ : divise par 1 000."], [-2.77, "Tu as multiplié par 1 000. Pour passer en mol·L⁻¹, on divise."], [7.43, "Tu as pris la touche ln. Le pH se calcule avec log."], [3, "Garde un chiffre après la virgule.", 1]],
      sinon: "Ce n’est pas la bonne valeur. Mets [H₃O⁺]_{f} en mol·L⁻¹, puis prends −log." },
    "calc-pka": { nom: "p<i>K</i><sub>A</sub>", ex: "5,5", val: ETH.pk, rel: 0.012, p: { x3: 1, x4: 1 },
      bon: `*K*_{A} = 2,0 × 10^{−2} × 0,0294²/<span class="nw">(1 − 0,0294)</span> ≈ 1,8 × 10^{−5}, donc p*K*_{A} ≈ <b>4,75</b>. Tout est parti d’une seule mesure, *σ*.`,
      pieges: [[1.75, "Tu as pris *C* en mol·m⁻³. Pour *K*_{A}, il faut des mol·L⁻¹."], [ETH.K, "C’est *K*_{A}. Il reste à prendre −log."], [-4.75, "Attention au signe : p*K*_{A} = −log *K*_{A}."], [-Math.log10(0.02 * ETH.tau / (1 - ETH.tau)), "Tu as oublié de mettre *τ* au carré."], [ETH.pk * Math.LN10, "Tu as pris la touche ln. p*K*_{A} se calcule avec log."]],
      sinon: "Ce n’est pas la bonne valeur. Calcule *K*_{A} avec *C* en mol·L⁻¹, puis prends −log." },
    "bac-g": { nom: "Devant <i>x</i>", unite: "S·mol⁻¹", ex: "−1,5", val: T.S10.a, rel: 0.02, p: { x1: 1 },
      bon: "(*k*/*V*)(*λ*₃ − *λ*₂) = 50 × (5,46 − 19,9) × 10^{−3} ≈ <b>−0,72</b>. Le reste, (*k*/*V*)*n*_{B}(*λ*₁ + *λ*₂), vaut 2,5 × 10^{−3} S, avec *n*_{B} = 2 × 10^{−3} mol. Le sujet demandait : « Montrer que la conductance G dans le milieu réactionnel vérifie la relation : <span class=\"nw\">G = - 0,72 x + 2,5.10^{−3} (S).</span> »",
      pieges: [[-T.S10.a, "Bonne valeur, mais regarde le signe : *x* apparaît dans −*λ*₂*x* et dans +*λ*₃*x*."], [(L.hcoo - L.ho), "Tu as oublié *k*/*V*, qui multiplie tout."], [T.S10.k * (L.hcoo - L.ho), "Tu as oublié de diviser par *V*."], [T.S10.kV * (L.hcoo + L.ho), "Attention au signe : on enlève *λ*₂*x*, on ne l’ajoute pas."], [-722, "Tu as oublié le 10^{−3} des *λ*."], [T.S10.kV * L.hcoo, "Tu as oublié le −*x* de *n*_{B} − *x*."], [-0.7, "La méthode est bonne. Garde deux décimales.", 1]],
      sinon: "Ce n’est pas la bonne valeur. *x* apparaît deux fois : −*λ*₂*x* et +*λ*₃*x*. Regroupe, puis multiplie par *k*/*V*." },
    "bac-pka": { nom: "p<i>K</i><sub>A</sub>", ex: "5,5", val: S15.pk, rel: 0.013, p: { x3: 1, x4: 1 },
      bon: "*C* = 1,0 × 10^{−2} mol·L⁻¹, donc *K*_{A} = 1,0 × 10^{−2} × 0,072²/<span class=\"nw\">(1 − 0,072)</span> ≈ 5,6 × 10^{−5} et p*K*_{A} ≈ <b>4,25</b>. Pour *τ*, on n’avait rien converti. Pour *K*_{A}, si.",
      pieges: [[1.25, "*C* = 10 est en mol·m⁻³. Pour *K*_{A}, il faut des mol·L⁻¹."], [S15.K, "C’est *K*_{A}. Il reste à prendre −log."], [-4.25, "Attention au signe : p*K*_{A} = −log *K*_{A}."], [-Math.log10(0.01 * 0.072 / 0.928), "Tu as oublié de mettre *τ* au carré."], [S15.pk * Math.LN10, "Tu as pris la touche ln. p*K*_{A} se calcule avec log."]],
      sinon: "Ce n’est pas la bonne valeur. Mets *C* en mol·L⁻¹, calcule *K*_{A} = *C* *τ*²/(1 − *τ*), puis −log." },
    "bac-tau": { nom: "<i>τ</i>", ex: "0,5", val: S19.tau, rel: 0.025, p: { x3: 1 },
      bon: "*C* = 10^{−3} mol·L⁻¹ = 1 mol·m⁻³, donc *τ* = 8,6 × 10^{−3}/(1 × 38,23 × 10^{−3}) ≈ <b>0,22</b>.",
      pieges: [[225, "*C* est restée en mol·L⁻¹. *τ* ne dépasse jamais 1 : ce résultat t’avertit."], [S19.s / L.h3o, "Il manque *λ*₂ dans la somme."], [S19.s / L.benz, "Il manque *λ*₁ dans la somme."], [0.2, "La méthode est peut-être bonne. Garde deux décimales.", 1], [2.25e-4, "Le 10^{−3} des *λ* a été oublié."]],
      sinon: "Ce n’est pas la bonne valeur. Mets *C* en mol·m⁻³, puis divise *σ* par *C*(*λ*₁ + *λ*₂)." },
  };
  // ce que « Vérifier » fait paraître entre dans le cadre de la scène
  STEPS.forEach((st) => { if (CALC[st.cle]) st.etats = [{ p: CALC[st.cle].p }]; });
  const DEC = { "savoir-unite": "5,0", "savoir-tau": "3,0", somme: "0,126", "sigma-litre": "0,025", cellule: "2,5 × 10⁻⁴", "retrouver-c": "5,0", "calc-h": "0,59", "calc-tau": "0,029", "calc-ph": "3,2", "calc-pka": "4,75", "bac-g": "−0,72", "bac-pka": "4,25", "bac-tau": "0,22" };
  const mef = (s) => ctx.html(ix(s));
  const CTL = {
    calc: {
      html: (st) => { const K = CALC[st.cle]; return `<div class="ctl"><label class="saisie"><span>${K.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${K.ex}">${K.unite ? `<span class="unite">${K.unite}</span>` : ""}</label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><div class="ctl-note" id="cfb" aria-live="polite"></div>${st.saut ? SAUT("sucre", "Passer à la suite →") : ""}`; },
      init(st) {
        const K = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 }), inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
        const dire = (h) => { fb.innerHTML = h; ctx.renderMath(fb); };
        const fini = () => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); Object.assign(sc.p, K.p); sc.render(); ctx.majNav(); };
        if (c.ok) { inp.value = c.val || DEC[st.cle]; dire(mef(K.bon)); fini();
          // revue, l’étape se pose sur l’état de départ juste après : le résultat déjà trouvé revient sur la figure
          queueMicrotask(() => { if (ctx.etape() === st) { Object.assign(sc.p, st.base, K.p); sc.render(); } }); }
        inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
        const tester = () => {
          const { v, autre } = lireAvecUnite(inp.value.replace(/^[^=≈]*[=≈]/, "").replace(/\.\s*$/, "").trim(), K.unite || "");
          if (!Number.isFinite(v)) { dire(/%/.test(inp.value) ? "Écris un nombre décimal, sans le signe %." : autre && K.unite ? `Donne ta réponse en ${K.unite}.` : `Écris un nombre, par exemple ${K.ex}.`); return; }
          if (proche(v, K.val, { rel: K.rel })) { c.ok = true; c.val = inp.value; ctx.memoriser(); dire(`Oui. ${mef(K.bon)}`); fini(); $("#next").focus(); }
          else {
            const p = K.pieges.find(([x]) => proche(v, x, { rel: 0.02 }));
            if (p && p[2]) dire(mef(p[1]));
            else { c.essais++; ctx.memoriser(); dire(`<b>Pas tout à fait.</b> ${mef(p ? p[1] : K.sinon)}`); }
          }
          ctx.voir(fb);
        };
        ok.addEventListener("click", tester);
        inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
        voir.addEventListener("click", () => { c.ok = c.vu = true; inp.value = DEC[st.cle]; ctx.memoriser(); dire(mef(K.bon)); fini(); ctx.voir(fb); $("#next").focus(); });
      },
    },
  };

  /* ---------- fin de séance ---------- */
  const seul = (k) => { const c = S.calc[k]; return c && c.ok ? !c.vu && !c.essais : null; };
  function profileHTML() {
    const { phrase } = ctx.bilan();
    const LI = [
      [() => seul("sigma-litre"), "calculer σ : exercice 1"],
      [() => seul("retrouver-c"), "passer par G : exercice 2"],
      [() => seul("calc-tau"), "de σ à τ : exercice 3"],
      [() => seul("calc-pka"), "de σ à pK<sub>A</sub> : exercice 4"],
      [() => ctx.juste("bac-baisse"), "suivre une réaction (PC et SM) : exercice 5"],
      [() => ctx.juste("q1"), "corriger une copie : exercice 6"],
    ];
    const cal = Object.keys(CALC).map(seul).filter((x) => x != null), nc = cal.filter(Boolean).length;
    const calculs = cal.length ? ` Calculs réussis du premier coup : ${nc} sur ${cal.length}.` : "";
    const rows = LI.map(([f, t]) => { const ok = f(); return `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${t}</li>`; }).join("");
    return `<p class="res">${phrase}${calculs}</p><a class="lien-exos" href="/pilote/conductivite/exercices">Faire les exercices →</a><details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul></details>`;
  }

  /* un bouton « Passer à la suite » */
  const surSaut = (e) => { const b = e.target.closest && e.target.closest("[data-aller]"); if (!b || !root.contains(b)) return; const i = STEPS.findIndex((s) => s.cle === b.dataset.aller); if (i >= 0) { e.preventDefault(); ctx.aller(i); } };
  root.addEventListener("click", surSaut);

  return {
    BEATS, STEPS, CTL, mots, autrement: Object.fromEntries(Object.entries(AUTREMENT).map(([k, t]) => [k, ix(t)])),
    etat: () => ({ calc: S.calc }),
    retablir(o) { S.calc = (o && o.calc) || {}; },
    reset() { S.calc = {}; },
    plain: (s) => s.replace(/σ/g, " sigma ").replace(/λ/g, " lambda ").replace(/τ/g, " tau ").replace(/≈/g, " environ égal à ").replace(/Σ/g, " somme de ").replace(/⇄/g, " donne, en équilibre, "),
    demonter() { root.removeEventListener("click", surSaut); },
  };
});
}
