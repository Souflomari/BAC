/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « L’électrolyse » (`electrolyse`, V3 vitrine), SM et PC. Plan : docs/refonte/specs/electrolyse.md (fiche C9).
 * Suite directe des « Piles », dont elle reprend les scènes, les mots et les notations : anode = oxydation, cathode =
 * réduction, dans les deux cas ; seule la borne change de signe.
 *
 * Neuf parties : l’énigme, ce qu’il faut savoir, forcer, anode et cathode, les équations, compter les électrons, à quoi
 * ça sert, au bac (PC 2022 N, 2022 R, 2011 N, 2015 N ; réponse écrite : PC 2018 N), le retour.
 *
 * Les résultats affichés viennent de `electrolyse-outils.js`, sauf quelques données simples des questions et des jumelles. Les citations du bac gardent
 * leur typographie, lues sur les scans d’alloschool le 26 décembre 2026.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./electrolyse-autrement";
import {
  fr, ent, sciH, outilsEly, VERIF_DEFAUTS, F, M, SAV, CUVE, TP, GESTE, ERR, C22, R22, N11, S15, P18,
} from "./electrolyse-outils";
import { lireNombre, proche } from "./exercices/nombre.js";
import { tenir } from "./gestes.js";
import { scenesA } from "./electrolyse-scenes-a";
import { scenesB } from "./electrolyse-scenes-b";

export function monterPilote(root) {
  return monterLecon(root, (ctx) => {
    const { scenes, S, RM } = ctx;
    const $ = ctx.$;
    const tx = String.raw;
    const O = outilsEly(ctx);
    if (VERIF_DEFAUTS.length) throw new Error("contrôles électrolyse invalides : " + VERIF_DEFAUTS.join(" ; "));
    scenesA(ctx, O);
    scenesB(ctx, O);

    /* ---------- nombres formatés depuis les outils ---------- */
    const sN = (...a) => `<span class="nw">${sciH(...a)}</span>`;
    const Fh = sN(F, 2);
    const mSn = fr(CUVE.mSn, 2), neC = sN(CUVE.ne, 2), QC = ent(CUVE.Q), dtC = ent(CUVE.dt);
    const Vcl = fr(CUVE.VCl2, 2);

    /* ---------- un nombre ne se sépare pas de son unité ---------- */
    const pct = (s) => typeof s === "string"
      ? s.replace(/(\d|<\/sup>) (mol·L⁻¹|mol\.L⁻¹|g\.mol⁻¹|g·mol⁻¹|C·mol⁻¹|C\.mol⁻¹|mol|mL|mA|min|pt|C|A|V|g|h|s|L|e⁻)(?=[\s.,;:)<]|$)/g, "$1\u00a0$2")
      : s;

    const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: pct(x), fb: pct(fb), juste: !!j, vrai: !!j })) });
    const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: pct(x), ok, fb: pct(fb), indice: pct(indice) })) });
    const copie = (...l) => `<div class="el-copie">${l.map((x) => `<p>${ctx.html(pct(x))}</p>`).join("")}</div>`;
    const cite = (...l) => `<div class="el-cite">${l.map((x) => `<p>${x}</p>`).join("")}</div>`;

    /* ---------- états de scène ---------- */
    const CI = (o) => ({
      jeu: "cuve", gen: 0, dz: 0, el: 0, u: 0, an: 0, sg: 1, pos: "g", ci: 0, io: 0, im: 0, dep: 0, bu: 0, bc: 0, nm: 0, e1: 0,
      met: "graphite", sol: "", ion: "Sn", cpt: "", gn: 0, gs: 0, mince: 0, sr: 0, fi: 0, ut: "", rs: 0, tit: "", sub: "", ...o,
    });
    const PI = (o) => CI({ jeu: "pile", ...o });
    const AX = (o) => ({ lg: 16, kv: 1, qv: 1, depart: 0, tit: "", sub: "", ...o });
    const BC = (carte, n = 0) => ({ carte, n });
    const CHL = "solution de chlorure d’étain II";

    const BEATS = [
      { name: "L’énigme", court: "Énigme" },
      { name: "Ce qu’il faut savoir", court: "Savoir" },
      { name: "Forcer la réaction", court: "Forcer" },
      { name: "Anode et cathode", court: "Anode" },
      { name: "Les équations", court: "Équations" },
      { name: "Compter la matière", court: "Compter" },
      { name: "À quoi ça sert", court: "Usages" },
      { name: "Au bac", court: "Au bac" },
      { name: "Retour à l’énigme", court: "Retour" },
    ];

    const STEPS = [
      /* ===== 0. L’énigme ===== */
      {
        cle: "retourner-pari", beat: 0, scene: "circuit",
        set: PI({ gen: 0, dz: -0.4, tit: "Une pile qui a servi", sub: "la résistance fait place à un générateur" }),
        seq: [{ p: { gen: 1 }, d: 900, w: 500 }],
        text: ["La pile zinc-cuivre a déjà servi : sa lame de zinc a maigri. On enlève la résistance et on branche à sa place un générateur.", { t: "Il pousse le courant dans l’autre sens.", fort: true }],
        pari: {
          label: "La lame de zinc…", reveal: [{ p: { el: 1, u: 1, dz: 1 }, d: 2600 }],
          apres: { html: "<p>Elle reprend du métal : Zn²⁺ + Cu → Zn + Cu²⁺. La réaction de la pile a reculé. Comment un générateur peut-il faire cela ? La leçon répond.</p>" },
          ...BET([
            ["maigrit encore plus vite", "Regarde la lame : le générateur ne pousse pas dans le même sens que la pile."],
            ["s’épaissit de nouveau", "Regarde la lame : du zinc s’y redépose.", 1],
            ["ne change plus du tout", "Regarde la lame : un courant passe, et du métal se dépose."],
          ]),
        },
      },

      /* ===== 1. Ce qu’il faut savoir ===== */
      {
        cle: "sav-anode", beat: 1, scene: "circuit",
        set: PI({ tit: "Retour à la pile", sub: "elle débite dans la résistance" }), sujet: "anode, cathode et bornes d’une pile",
        text: ["Avant de répondre, un rappel.", "Une pile zinc-cuivre débite. Le zinc s’oxyde."],
        verifie: {
          label: "Le zinc est…",
          apres: {
            get html() {
              return ctx.juste("sav-anode")
                ? "<p><b>Anode : l’électrode de l’oxydation. Cathode : celle de la réduction.</b></p>"
                : "<p><b>Anode : oxydation. Cathode : réduction.</b> Pour revoir les bornes : <a href=\"/pilote/piles\">leçon sur les piles</a>.</p>";
            },
          },
          ...VF([
            ["l’anode, borne −", true, "Oui : le zinc cède des électrons (oxydation), c’est l’anode, et il les envoie par le fil depuis la borne −."],
            ["l’anode, borne +", false, "C’est bien l’anode. Mais dans une pile, les électrons partent du métal qui s’oxyde : de quelle borne partent-ils ?", "Les électrons sortent d’une pile par une borne. Laquelle ?"],
            ["la cathode, borne −", false, "La borne est juste, pas le nom : la cathode est l’électrode de la réduction.", "Comment appelle-t-on l’électrode de l’oxydation ?"],
          ]),
        },
      },
      {
        cle: "sav-faraday", beat: 1, scene: "bac", set: BC("faraday"), sujet: "la charge d’une mole d’électrons",
        text: ["Dans un fil, une charge <i>Q</i> = " + ent(SAV.Q) + " C est passée."],
        verifie: {
          label: "n(e⁻) = ?", reveal: [{ p: { n: 1 }, d: 600 }],
          apres: { html: "<p><i>Q</i> = <i>n</i>(e⁻)·<i>F</i>, donc <i>n</i>(e⁻) = <i>Q</i> / <i>F</i>. On s’en servira pour compter la matière.</p>" },
          ...VF([
            [`${sciH(SAV.ne, 1)} mol`, true, "Oui : on divise la charge par la charge d’une mole d’électrons."],
            [`${sciH(F / SAV.Q, 1)} mol`, false, "Le rapport est à l’envers : une charge plus grande doit donner plus d’électrons.", "Si Q double, le nombre d’électrons doit doubler. Ton calcul fait-il cela ?"],
            [`${sciH(SAV.Q * F, 1)} mol`, false, "Multiplier par F donne une valeur énorme : pour 386 C, on attend une petite quantité.", "Une mole d’électrons porte environ 96 500 C. Faut-il multiplier ou diviser ?"],
          ]),
        },
      },

      /* ===== 2. Forcer la réaction ===== */
      {
        cle: "force", beat: 2, scene: "echelle",
        set: AX({ lg: 16, depart: 1, tit: "Pendant qu’on force", sub: "d’une graduation à l’autre : × 10^{8}" }), sujet: "Qr s’éloigne de K pendant une électrolyse",
        text: ["La pile de l’énigme : Zn + Cu²⁺ ⇄ Zn²⁺ + Cu, et elle tend vers <i>K</i>. Le point marque <i>Q</i><sub>r</sub> au moment où l’on branche le générateur."],
        verifie: {
          label: "Ensuite, <i>Q</i><sub>r</sub>…", reveal: [{ p: { lg: 0 }, d: 2400 }],
          apres: { html: "<p>La transformation va à l’encontre du critère d’évolution : on dit qu’elle est [[forcee|forcée]]. Le système n’est pas à l’équilibre.</p>" },
          ...VF([
            ["s’éloigne de K", true, "Oui : la réaction recule, Zn²⁺ disparaît, <i>Q</i><sub>r</sub> diminue, et K est très loin au-dessus."],
            ["atteint K plus vite", false, "Ce serait accélérer la réaction de la pile. Or la lame de zinc a repris du métal : la réaction recule.", "Zn²⁺ se dépose en zinc. La fraction [Zn²⁺] / [Cu²⁺] grandit-elle, ou diminue-t-elle ?"],
            ["reste égal à K", false, "Au départ <i>Q</i><sub>r</sub> n’est pas égal à K : le point en est loin. Et les concentrations changent.", "Regarde où est le point, et où est K."],
          ]),
          jumelle: {
            text: "Une autre réaction tend vers K = 10⁻⁵ et part de <i>Q</i><sub>r</sub> = 10⁻². Un générateur la force. <i>Q</i><sub>r</sub>…",
            ...VF([
              ["monte au-dessus de 10⁻²", true, "Oui : la réaction spontanée ferait descendre <i>Q</i><sub>r</sub> vers K ; forcée, elle le fait monter, loin de K."],
              ["descend vers 10⁻⁵", false, "C’est la réaction spontanée. Forcée, elle va dans l’autre sens."],
              ["reste à 10⁻²", false, "Si un courant passe, la réaction avance et les concentrations changent."],
            ]),
          },
        },
      },
      {
        cle: "energie", beat: 2, scene: "circuit",
        set: PI({ gen: 1, dz: 1, el: 1, tit: "La réaction recule", sub: "tant que le générateur est branché" }), sujet: "d’où vient l’énergie d’une électrolyse",
        text: ["La cellule (les deux béchers) est reliée au générateur, qui impose le courant."],
        verifie: {
          label: "Pour la cellule, l’énergie électrique est…",
          apres: { html: "<p>On appelle cela une [[electrolyse|électrolyse]] : de l’énergie électrique reçue devient de l’énergie chimique.</p>" },
          ...VF([
            ["reçue par la cellule", true, "Oui : la réaction ne se fait pas seule, c’est le générateur qui fournit l’énergie."],
            ["fournie par la cellule", false, "Ce serait le rôle d’une pile. Ici, sans générateur, rien ne recule.", "Qui, dans ce montage, pousse le courant à contre-sens ?"],
            ["absente de la cellule", false, "La réaction va contre son sens naturel : il faut lui donner de l’énergie.", "Une réaction qui recule toute seule, est-ce possible ?"],
          ]),
        },
      },

      /* ===== 3. Anode et cathode ===== */
      {
        cle: "anode-pari", beat: 3, scene: "circuit",
        set: PI({ gen: 1, dz: 1, el: 1, u: 0, tit: "La même cellule", sub: "le générateur tire et pousse les électrons" }),
        seq: [{ p: { u: 1 }, d: 1600 }],
        text: ["Le générateur tire des électrons de l’électrode reliée à sa borne +."],
        pari: {
          label: "Cette électrode est…", reveal: [{ p: { an: 1 }, d: 800 }],
          apres: { html: "<p class=\"el-fort\"><b>L’anode, c’est l’oxydation. En électrolyse, elle est à la borne +.</b></p><p>Dans une pile, l’anode était à la borne −. Le nom suit la réaction, pas la borne.</p>" },
          ...BET([
            ["la cathode, comme dans la pile", "Le nom suit la réaction, pas la borne. Que fait une électrode qui perd des électrons ?"],
            ["l’anode, car on y perd des e⁻", "Regarde l’étiquette : perdre des électrons, c’est une oxydation.", 1],
            ["l’une ou l’autre, au hasard", "La borne du générateur fixe le sens : ce n’est pas un hasard."],
          ]),
        },
      },
      {
        cle: "electrons-sens", beat: 3, scene: "circuit",
        set: CI({ sol: CHL, tit: "Une seule cuve", sub: "deux électrodes en graphite", io: 0 }), sujet: "le sens des électrons dans une électrolyse",
        text: ["Une cuve de chlorure d’étain, deux électrodes en graphite. Le courant sort du générateur par la borne +."],
        pari: {
          label: "Dans les fils, les électrons vont…", reveal: [{ p: { el: 1, u: 1, ci: 1 }, d: 2000 }],
          apres: { html: "<p>Le générateur les pousse jusqu’à l’autre électrode. Ils traversent le générateur et les fils, jamais la solution.</p>" },
          ...VF([
            ["de l’anode à la cathode", true, "Oui : ils partent de l’anode, où ils sont cédés, et arrivent à la cathode, où ils sont captés."],
            ["de la cathode à l’anode", false, "C’est le sens du courant I, pas celui des électrons : ils vont dans l’autre sens.", "Le courant sort par la borne +. Les électrons vont-ils dans le même sens que I ?"],
            ["dans les deux sens à la fois", false, "Un générateur continu pousse les charges dans un seul sens.", "Le générateur ne change pas de sens pendant qu’il débite."],
          ]),
          jumelle: {
            text: "Dans une autre cuve, la borne + est reliée à l’électrode de droite. Dans les fils, les électrons vont…",
            ...VF([
              ["de droite à gauche", true, "Oui : ils partent de l’anode (à droite) et vont à la cathode."],
              ["de gauche à droite", false, "La borne + est à droite : c’est là que les électrons sont tirés, à l’anode."],
              ["à travers la solution", false, "Les électrons restent dans les métaux."],
            ]),
          },
        },
      },
      {
        cle: "ions-sens", beat: 3, scene: "circuit",
        set: CI({ sol: CHL, el: 1, u: 1, ci: 1, io: 1, tit: "Dans la solution", sub: "les ions sont là" }),
        seq: [], sujet: "le déplacement des ions dans la solution",
        text: ["La solution contient des ions Sn²⁺ et Cl⁻."],
        verifie: {
          label: "Les ions Sn²⁺ vont vers…", reveal: [{ p: { im: 1, u: 2 }, d: 2600 }, { p: { fi: 1, sol: "" }, d: 400 }],
          apres: { html: "<p>Les ions Cl⁻ vont vers l’anode. <b>Électrons dans les fils, ions dans la solution :</b> le circuit est fermé.</p>" },
          ...VF([
            ["la cathode", true, "Oui : les cations vont vers la cathode, où les électrons arrivent."],
            ["l’anode", false, "Sn²⁺ porte une charge positive : il est attiré là où les électrons arrivent.", "Où les électrons arrivent-ils ? Un cation va vers quoi ?"],
            ["nulle part", false, "Dans une solution, les ions se déplacent : c’est ainsi que le courant la traverse.", "Si aucun ion ne bouge, comment le courant passerait-il dans la solution ?"],
          ]),
          jumelle: {
            text: "Dans une solution de bromure de cuivre II en cours d’électrolyse, les ions Br⁻ vont vers…",
            ...VF([
              ["l’anode", true, "Oui : un anion va vers l’anode, où il peut céder des électrons."],
              ["la cathode", false, "Br⁻ est négatif : il va à l’opposé des cations."],
              ["nulle part", false, "Les ions transportent le courant dans la solution."],
            ]),
          },
        },
      },
      {
        cle: "observation", beat: 3, scene: "circuit",
        set: CI({ sol: CHL, sg: 0, e1: 1, pos: "d", tit: "Les signes sont effacés", sub: "le générateur débite" }),
        seq: [{ p: { dep: 0.8 }, d: 1800, w: 200 }], sujet: "nommer les électrodes à partir d’un dépôt",
        text: ["Cette fois, on ne voit plus les signes du générateur. On voit de l’étain se déposer sur l’électrode E₁."],
        verifie: {
          label: "E₁ est reliée…", reveal: [{ p: { sg: 1 }, d: 700 }, { p: { nm: 1 }, d: 500 }],
          apres: { html: "<p>Un métal qui se dépose capte des électrons : réduction, donc cathode, donc borne −. Une observation suffit.</p>" },
          ...VF([
            ["à la borne −", true, "Oui : l’étain déposé vient d’ions Sn²⁺ qui ont capté des électrons. E₁ est la cathode."],
            ["à la borne +", false, "À la borne + on perd des électrons. Un dépôt de métal, lui, les capte.", "Que font les ions Sn²⁺ pour devenir du métal ?"],
            ["à aucune des deux", false, "On peut le savoir : ce qui se passe à l’électrode le dit.", "Pour devenir de l’étain, les ions Sn²⁺ captent ou cèdent des électrons ?"],
          ]),
          jumelle: {
            text: "Sur une autre cuve, les signes effacés, un dégagement de dichlore se forme sur E₂. E₂ est reliée…",
            ...VF([
              ["à la borne +", true, "Oui : Cl⁻ cède des électrons, c’est une oxydation, donc l’anode, à la borne +."],
              ["à la borne −", false, "Le dichlore vient d’ions Cl⁻ qui ont cédé des électrons : c’est l’oxydation."],
              ["à aucune des deux", false, "Un dégagement de Cl₂ dit qu’il y a eu oxydation : on sait laquelle c’est."],
            ]),
          },
        },
      },
      {
        cle: "montage", beat: 3, scene: "circuit",
        set: CI({ jeu: "schema", tit: "Trois schémas", sub: "le même montage, chlorure d’étain II" }), sujet: "dessiner le montage d’une électrolyse",
        text: ["Trois élèves ont dessiné le montage d’une cuve de chlorure d’étain : A, B et C."],
        verifie: {
          label: "Lequel est juste ?", fixe: true,
          apres: { html: "<p><b>Pour un schéma complet</b>, ajoute au schéma A trois noms : l’anode, la cathode, la solution. Le générateur, le sens de <i>I</i> et les produits y sont déjà.</p>" },
          ...VF([
            ["le schéma A", true, "Oui : I sort de la borne + et va à l’anode, où se forme Cl₂. À la cathode, l’étain se dépose."],
            ["le schéma B", false, "La flèche de I est à contre-sens : dehors, le courant sort par la borne + du générateur.", "Par quelle borne le courant sort-il d’un générateur ?"],
            ["le schéma C", false, "Il dessine des électrons dans la solution. Les électrons restent dans les fils.", "Que transporte le courant dans une solution ?"],
          ]),
        },
      },

      /* ===== 4. Les équations ===== */
      {
        cle: "chlorure", beat: 4, scene: "bac", set: BC("chlorure"), sujet: "les demi-équations à partir des couples",
        text: ["Le sujet donne les couples. Il faut écrire chaque demi-équation dans le sens où elle a lieu."],
        verifie: {
          label: "À l’anode :", reveal: [{ p: { n: 3 }, d: 1300 }],
          apres: { html: "<p>Comme pour la pile, on écrit ⇄ aux électrodes et une seule flèche → pour le bilan. Les ions Sn²⁺ et Cl⁻ sont consommés. Le dichlore est un gaz toxique : on ne fait pas cette expérience chez soi.</p>" },
          ...VF([
            ["2 Cl⁻ ⇄ Cl₂ + 2 e⁻", true, "Oui : à l’anode, les ions Cl⁻ cèdent des électrons."],
            ["Cl₂ + 2 e⁻ ⇄ 2 Cl⁻", false, "Écrite ainsi, l’équation capte des électrons : c’est une réduction, pas celle de l’anode.", "À l’anode, des électrons sont cédés. De quel côté doit être e⁻ ?"],
            ["Sn²⁺ + 2 e⁻ ⇄ Sn", false, "Celle-là capte des électrons : c’est la réduction de la cathode.", "Quel couple est celui de l’oxydation ?"],
          ]),
          jumelle: {
            text: "Bromure de cuivre II, couples Cu²⁺/Cu et Br₂/Br⁻. À l’anode :",
            ...VF([
              ["2 Br⁻ ⇄ Br₂ + 2 e⁻", true, "Oui : les ions Br⁻ cèdent des électrons."],
              ["Br₂ + 2 e⁻ ⇄ 2 Br⁻", false, "Elle capte des électrons : c’est l’écriture d’une réduction."],
              ["Cu²⁺ + 2 e⁻ ⇄ Cu", false, "C’est la réaction de la cathode."],
            ]),
          },
        },
      },
      {
        cle: "eau-pari", beat: 4, scene: "circuit",
        set: CI({ ion: "eau", sol: "sulfate de sodium : eau, Na^{+}, SO_{4}^{2−}", io: 1, tit: "Une autre solution", sub: "les mêmes électrodes en graphite" }),
        text: ["On remplace la solution par du sulfate de sodium. Elle contient de l’eau, des ions Na⁺ et SO₄²⁻."],
        pari: {
          label: "À la cathode, il se forme…", reveal: [{ p: { bc: 1, bu: 1, u: 1 }, d: 1800 }],
          apres: { html: "<p>2 H₂O + 2 e⁻ ⇄ H₂ + 2 HO⁻ : la solution devient basique près de la cathode. <b>Dans l’eau, l’eau peut réagir.</b></p><p class=\"small\">En 1807, Humphry Davy a obtenu du sodium métallique en faisant passer un courant dans de la soude fondue, sans eau (<a href=\"https://en.wikipedia.org/wiki/Humphry_Davy\" rel=\"noopener\">Wikipedia</a>).</p>" },
          ...BET([
            ["du sodium métallique", "Regarde la cathode : ce qui s’y forme est un gaz, pas un métal."],
            ["du dihydrogène gazeux", "Regarde la cathode : des bulles de H₂.", 1],
            ["du dioxygène gazeux", "Le dioxygène se forme par oxydation : à l’autre électrode."],
          ]),
        },
      },
      {
        cle: "couples", beat: 4, scene: "bac", set: BC("couples"), sujet: "choisir la demi-équation quand l’eau réagit",
        text: ["Une électrolyse du sulfate de cuivre : les couples sont Cu²⁺/Cu et O₂/H₂O."],
        verifie: {
          label: "À l’anode :", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: { html: "<p>Un gaz qui rallume une bûchette incandescente, c’est le dioxygène : il vient de l’eau.</p>" },
          ...VF([
            ["2 H₂O ⇄ O₂ + 4 H⁺ + 4 e⁻", true, "Oui : l’eau cède des électrons, et donne du dioxygène."],
            ["O₂ + 4 H⁺ + 4 e⁻ ⇄ 2 H₂O", false, "Elle capte des électrons et consomme O₂ : à l’anode, on cède des électrons et O₂ apparaît.", "O₂ se dégage. Doit-il être à droite ou à gauche ?"],
            ["2 H₂O + 2 e⁻ ⇄ H₂ + 2 HO⁻", false, "C’est une réduction, pas celle de l’anode : elle donne H₂, pas O₂.", "Quel gaz rallume une bûchette ?"],
          ]),
          jumelle: {
            text: "Solution d’iodure de potassium, couples I₂/I⁻ et H₂O/H₂. Une couleur brune de diiode apparaît près d’une électrode. Ce qui s’y passe :",
            ...VF([
              ["2 I⁻ ⇄ I₂ + 2 e⁻", true, "Oui : les ions I⁻ cèdent des électrons : c’est l’anode."],
              ["I₂ + 2 e⁻ ⇄ 2 I⁻", false, "Le diiode apparaît : il doit être à droite."],
              ["2 H₂O + 2 e⁻ ⇄ H₂ + 2 HO⁻", false, "Cette équation ne fait pas de diiode."],
            ]),
          },
        },
      },
      {
        cle: "bilan", beat: 4, scene: "bac", set: BC("bilan"), sujet: "écrire le bilan d’une électrolyse",
        text: ["Les deux demi-équations sont là. Autant d’électrons doivent être cédés que captés."],
        verifie: {
          label: "Le bilan :", reveal: [{ p: { n: 2 }, d: 800 }],
          apres: { html: "<p>Les charges sont égales des deux côtés : à gauche 2 × 2 = 4, à droite 4 × 1 = 4. Une seule flèche : →.</p>" },
          ...VF([
            ["2 Cu²⁺ + 2 H₂O → 2 Cu + O₂ + 4 H⁺", true, "Oui : la cathode compte deux fois pour 4 électrons."],
            ["Cu²⁺ + 2 H₂O → Cu + O₂ + 4 H⁺", false, "Compte les charges : +2 à gauche, +4 à droite. Les électrons n’ont pas été égalisés.", "Un ion Cu²⁺ capte 2 électrons, et l’eau en libère 4. Combien d’ions Cu²⁺ faut-il ?"],
            ["4 Cu²⁺ + 2 H₂O → 4 Cu + O₂ + 4 H⁺", false, "Compte les charges : +8 à gauche, +4 à droite. Il y a deux fois trop de cuivre.", "Combien d’électrons l’eau libère-t-elle, et combien chaque Cu²⁺ en capte-t-il ?"],
          ]),
          jumelle: {
            text: "Cathode : Ag⁺ + e⁻ ⇄ Ag. Anode : 2 H₂O ⇄ O₂ + 4 H⁺ + 4 e⁻. Le bilan :",
            ...VF([
              ["4 Ag⁺ + 2 H₂O → 4 Ag + O₂ + 4 H⁺", true, "Oui : quatre ions Ag⁺ captent les 4 électrons."],
              ["Ag⁺ + 2 H₂O → Ag + O₂ + 4 H⁺", false, "Les charges ne sont pas égales : +1 à gauche, +4 à droite."],
              ["2 Ag⁺ + 2 H₂O → 2 Ag + O₂ + 4 H⁺", false, "Les charges ne sont pas égales : +2 à gauche, +4 à droite."],
            ]),
          },
        },
      },
      {
        cle: "rappel", beat: 4, scene: "circuit",
        set: CI({ met: "cle", ion: "Ni", sg: 0, sol: "ions Ni^{2+}", tit: "De mémoire", sub: "un objet à couvrir de nickel" }), sujet: "brancher l’objet à couvrir d’un métal",
        text: ["Sans la leçon sous les yeux : on veut couvrir de nickel une clé, dans une solution d’ions Ni²⁺."],
        verifie: {
          label: "On relie la clé…", reveal: [{ p: { sg: 1, pos: "d" }, d: 500 }, { p: { nm: 1, dep: 0.6 }, d: 900 }],
          apres: { html: "<p>La clé capte les ions Ni²⁺ : réduction, cathode, borne −. La voilà nickelée.</p>" },
          ...VF([
            ["à la borne − : c’est la cathode", true, "Oui : des ions Ni²⁺ captent des électrons sur la clé."],
            ["à la borne + : c’est l’anode", false, "À l’anode, on cède des électrons : la clé pourrait perdre du métal, pas en gagner.", "Le métal se dépose : quelle réaction a lieu sur la clé ?"],
            ["à la borne + : c’est la cathode", false, "En électrolyse, la cathode est à la borne −.", "Anode à la borne +. Alors, la cathode ?"],
          ]),
        },
      },

      /* ===== 5. Compter la matière ===== */
      {
        cle: "compter", beat: 5, scene: "circuit",
        set: CI({ sol: CHL, el: 1, ci: 1, io: 1, pos: "g", gs: 1, tit: "Compte avec la cathode", sub: "chlorure d’étain II" }),
        etats: [{ p: { gn: GESTE.ne, dep: 0.7, u: GESTE.ne / 6 } }],
        ctl: "compter", needLabel: "Tiens le bouton",
        text: ["La cathode reçoit des électrons. Tiens le bouton : regarde ce qui se forme sur elle."],
      },
      {
        cle: "relation", beat: 5, scene: "bac", set: BC("relation"), sujet: "relier la masse à l’intensité et à la durée",
        text: ["La demi-équation de la cathode et la charge donnent la masse."],
        deriv: [
          { tex: tx`\mathrm{Sn^{2+}}+2\,e^-\rightleftharpoons \mathrm{Sn}`, alt: "Sn²⁺ + 2 e⁻ ⇄ Sn", r: "Pour un atome d’étain : deux électrons." },
          { tex: tx`n(e^-)=\dfrac{I\,\Delta t}{F}`, alt: "n(e⁻) = I·Δt / F", r: "La charge Q = I·Δt, divisée par la charge d’une mole d’électrons." },
        ],
        verifie: {
          label: "m(Sn) = ?", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: { tex: [[tx`m=\dfrac{I\,\Delta t\,M}{z\,F}`, "m = I·Δt·M / (z·F)"]], html: "<p><i>z</i> : le nombre d’électrons par ion métallique. Pour l’étain, <i>z</i> = 2.</p>" },
          ...VF([
            ["<i>I</i>·Δ<i>t</i>·<i>M</i> / (2<i>F</i>)", true, "Oui : n(Sn) = n(e⁻) / 2, puis m = n·M."],
            ["<i>I</i>·Δ<i>t</i>·<i>M</i> / <i>F</i>", false, "C’est la masse si chaque atome prenait un seul électron.", "Combien d’électrons pour un atome d’étain ?"],
            ["2·<i>I</i>·Δ<i>t</i>·<i>M</i> / <i>F</i>", false, "Il faut deux électrons pour un atome : il y a donc deux fois moins d’atomes que d’électrons.", "Plus d’électrons par atome, est-ce plus ou moins d’atomes ?"],
          ]),
          jumelle: {
            text: "Pour l’argent, Ag⁺ + e⁻ ⇄ Ag. m(Ag) = ?",
            ...VF([
              ["<i>I</i>·Δ<i>t</i>·<i>M</i> / <i>F</i>", true, "Oui : un électron par atome, z = 1."],
              ["<i>I</i>·Δ<i>t</i>·<i>M</i> / (2<i>F</i>)", false, "Deux, c’est pour Sn²⁺. Ag⁺ ne capte qu’un électron."],
              ["2·<i>I</i>·Δ<i>t</i>·<i>M</i> / <i>F</i>", false, "Un électron fait un atome : n(Ag) = n(e⁻)."],
            ]),
          },
        },
      },
      {
        cle: "masse", beat: 5, scene: "bac", set: BC("masse"), sujet: "calculer une masse déposée",
        ctl: "calc", etats: [{ p: { n: 1 } }], needLabel: "Calcule d’abord",
        text: [`Le courant vaut ${fr(CUVE.I, 2)} A pendant ${CUVE.min} min. Calcule la masse d’étain déposée.`],
      },
      {
        cle: "tension-exp", beat: 5, scene: "bac", set: BC("tension"), sujet: "tester une seule cause à la fois",
        text: ["Nadia affirme : « Avec 12 V au lieu de 6 V, on dépose plus. »"],
        verifie: {
          label: "Quelle expérience tranche ?", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: { html: "<p>On ne change qu’une cause à la fois. Une résistance en plus garde la même intensité quand la tension passe de 6 à 12 V.</p>" },
          ...VF([
            ["6 V puis 12 V, même I, même Δt", true, "Oui : seule la tension change."],
            ["6 V 20 min, puis 12 V 40 min", false, "La durée change aussi : si la masse varie, on ne saura pas pourquoi.", "Combien de choses changent entre les deux essais ?"],
            ["6 V et 12 V, deux intensités", false, "Si l’intensité change, on ne sait pas si la masse vient de la tension ou de l’intensité.", "Combien de choses changent entre les deux essais ?"],
          ]),
        },
      },
      {
        cle: "tension-pari", beat: 5, scene: "circuit",
        set: CI({ sol: CHL, el: 1, ci: 1, io: 1, ut: "6 V", dep: 0.8, cpt: `${mSn} g`, tit: "Deux tensions", sub: "d’abord 6 V" }),
        text: [`Sous 6 V, on a recueilli ${mSn} g d’étain. On recommence sous 12 V, avec une résistance en plus : même intensité, même durée.`],
        pari: {
          label: "La masse d’étain…", reveal: [{ p: { ut: "12 V", sub: "puis 12 V, avec une résistance", rs: 1, dep: 0, cpt: "" }, d: 500 }, { p: { dep: 0.8, u: 1 }, d: 1800 }, { p: { cpt: `encore ${mSn} g` }, d: 200 }],
          apres: { html: `<p>Ce qui compte les électrons, c’est <i>I</i>·Δ<i>t</i>. La tension n’y figure pas.</p>` },
          ...BET([
            ["est deux fois plus grande", "La tension ne compte pas les électrons : regarde la masse."],
            ["reste exactement la même", "Regarde le résultat : c’est I·Δt qui compte.", 1],
            ["est deux fois plus petite", "Regarde la masse : ni la tension ni la résistance ne changent le compte."],
          ]),
        },
      },
      {
        cle: "trois-cuves-pari", beat: 5, scene: "circuit",
        set: CI({ jeu: "serie", tit: "Trois cuves à la suite", sub: "le même courant les traverse" }),
        text: ["Trois cuves en série : ions Ag⁺, ions Cu²⁺, ions Cr³⁺. Il passe 6 électrons dans chacune."],
        pari: {
          label: "Le plus de moles de métal :", reveal: [{ p: { sr: 1 }, d: 1200 }],
          apres: { html: "<p>Pour 6 électrons : 6 Ag, 3 Cu, 2 Cr. Le nombre <i>z</i> d’électrons par ion décide.</p>" },
          ...BET([
            ["le chrome, ion le plus chargé", "Regarde les atomes formés : un ion plus chargé coûte plus d’électrons."],
            ["l’argent, ion le moins chargé", "Regarde les atomes : un seul électron par atome, donc le plus d’atomes.", 1],
            ["autant dans les trois cuves", "Les électrons sont les mêmes, mais chaque métal n’en prend pas autant par atome."],
          ]),
        },
      },
      {
        cle: "duree", beat: 5, scene: "bac", set: BC("duree"), sujet: "isoler la durée dans la relation",
        text: ["Le bac demande souvent la durée. La relation est la même, à l’envers."],
        deriv: [{ tex: tx`m=\dfrac{I\,\Delta t\,M}{z\,F}`, alt: "m = I·Δt·M / (z·F)", r: "Cette fois m, I, M, z et F sont connus." }],
        verifie: {
          label: "Δt = ?", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: { html: "<p>La même ligne donne <i>I</i> quand la durée est connue. Le résultat sort en secondes.</p>" },
          ...VF([
            ["<i>z</i>·<i>m</i>·<i>F</i> / (<i>M</i>·<i>I</i>)", true, "Oui : on multiplie les deux côtés par z·F, puis on divise par I·M."],
            ["<i>m</i>·<i>F</i> / (<i>z</i>·<i>M</i>·<i>I</i>)", false, "Le z est passé du mauvais côté : quand il faut plus d’électrons par atome, il faut plus de temps.", "Si z double, faut-il plus ou moins de temps ?"],
            ["<i>z</i>·<i>m</i>·<i>F</i>·<i>I</i> / <i>M</i>", false, "Avec plus de courant, il faudrait plus de temps : c’est l’inverse.", "Deux fois plus de courant : combien de temps faut-il ?"],
          ]),
          jumelle: {
            text: "Cette fois, on cherche l’intensité, la durée Δt étant connue. I = ?",
            ...VF([
              ["<i>z</i>·<i>m</i>·<i>F</i> / (<i>M</i>·Δ<i>t</i>)", true, "Oui : on échange les rôles de I et de Δt."],
              ["<i>m</i>·<i>F</i> / (<i>z</i>·<i>M</i>·Δ<i>t</i>)", false, "Le z est passé du mauvais côté."],
              ["<i>z</i>·<i>m</i>·<i>F</i>·Δ<i>t</i> / <i>M</i>", false, "Plus de temps demande moins de courant pour la même masse."],
            ]),
          },
        },
      },
      {
        cle: "erreur", beat: 5, scene: "bac", set: BC("erreur"), sujet: "repérer un nombre d’électrons oublié",
        text: ["Yassine calcule la masse de cuivre déposée à la cathode. Sa copie dérape à une ligne."],
        verifie: {
          label: "La première ligne fausse :", fixe: true, reveal: [{ p: { n: 1 }, d: 700 }],
          apres: { html: `<p>La bonne ligne : <i>n</i>(Cu) = <i>n</i>(e⁻)/2. La masse vaut alors ${fr(ERR.m, 3)} g, deux fois moins que la sienne.</p>` },
          ...VF([
            ["la ligne (1)", false, "30 min font 1 800 s : la charge est juste.", "Vérifie la durée en secondes."],
            ["la ligne (2)", false, "Q / F est la bonne formule pour les électrons.", "Comment trouve-t-on les moles d’électrons à partir de Q ?"],
            ["la ligne (3)", true, "Oui : Cu²⁺ capte 2 électrons, donc n(Cu) = n(e⁻) / 2."],
            ["la ligne (4)", false, "La ligne (4) multiplie bien des moles par la masse molaire : l’erreur vient avant.", "Regarde d’où vient la quantité de cuivre."],
          ]),
          jumelle: {
            text: "Salma dépose du chrome : Cr³⁺ + 3 e⁻ ⇄ Cr. De <i>n</i>(e⁻) = 0,030 mol, elle tire <i>n</i>(Cr) = 0,090 mol. Son erreur :",
            ...VF([
              ["elle multiplie par 3", true, "Oui : un atome de chrome capte 3 électrons. Il faut diviser par 3 : 0,010 mol."],
              ["elle oublie de diviser par F", false, "F sert à passer de la charge aux électrons. Ici, n(e⁻) est déjà connu."],
              ["elle oublie la masse molaire", false, "La masse molaire donne une masse. Ici, on cherche une quantité, en moles."],
            ]),
          },
        },
      },
      {
        cle: "volume-gaz", beat: 5, scene: "bac", set: BC("volume"), sujet: "calculer un volume de gaz",
        ctl: "calc", etats: [{ p: { n: 1 } }], needLabel: "Calcule d’abord",
        text: ["À la cuve de l’étain, le dichlore se forme à l’anode. <i>V</i><sub>m</sub> est donnée : c’est le volume d’une mole de gaz."],
      },
      {
        cle: "ions-suffisants", beat: 5, scene: "bac", set: BC("ions"), sujet: "vérifier qu’il y a assez d’ions",
        text: [`Même courant, même durée, mais la cuve ne contient que ${ent(CUVE.V * 1000)} mL de solution.`],
        verifie: {
          label: `Au bout de ${CUVE.min} min…`, reveal: [{ p: { n: 2 }, d: 900 }],
          apres: { html: `<p>Il n’y a pas assez d’ions Sn²⁺ : le dépôt s’arrête avant ${mSn} g, puis une autre réaction (l’eau) prend le relais.</p>` },
          ...VF([
            ["les ions Sn²⁺ ont manqué", true, "Oui : la cuve contient moins d’ions que le calcul n’en demande."],
            [`${mSn} g d’étain est déposé`, false, "La formule compte les électrons, pas les ions présents. Compare avec ce que la cuve contient.", "Combien de moles d’ions Sn²⁺ y a-t-il dans la cuve ?"],
            ["le générateur a fourni des ions", false, "Le générateur donne des électrons, jamais de la matière.", "D’où viennent les ions qui se déposent ?"],
          ]),
        },
      },
      {
        cle: "mesure-f", beat: 5, scene: "bac", set: BC("tp"), sujet: "la constante de Faraday ne change pas",
        text: ["Au TP, on mesure <i>F</i> avec un dépôt de cuivre. Puis on recommence avec de l’argent, sous 12 V."],
        deriv: [{ tex: tx`F=\dfrac{Q}{z\,n}`, alt: "F = Q / (z·n)", r: "La charge passée, divisée par les moles d’électrons captés." }],
        verifie: {
          label: "On trouve pour F…", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: { html: "<p><i>F</i> est la charge d’une mole d’électrons : elle ne dépend ni du métal ni du réglage.</p>" },
          ...VF([
            ["la même valeur", true, "Oui : un électron porte toujours la même charge."],
            ["la moitié de la valeur", false, "Le nombre d’électrons par ion entre dans le calcul de n, pas dans la charge d’un électron.", "La charge d’un électron change-t-elle avec le métal ?"],
            ["le double de la valeur", false, "La tension change l’énergie fournie, pas la charge d’un électron.", "La charge d’un électron change-t-elle avec la tension ?"],
          ]),
        },
      },

      /* ===== 6. À quoi ça sert ===== */
      {
        cle: "purifier-pari", beat: 6, scene: "circuit",
        set: CI({ met: "cuivre", ion: "Cu", sol: "solution d’ions cuivre Cu^{2+}", el: 1, ci: 1, io: 1, tit: "Deux lames de cuivre", sub: "l’anode est impure" }),
        text: ["L’anode impure s’oxyde. On néglige les impuretés."],
        pari: {
          label: "La concentration [Cu²⁺]…", reveal: [{ p: { mince: 1, u: 2, im: 1, nm: 1 }, d: 2400 }],
          apres: { html: "<p>L’anode rend à la solution ce que la cathode lui prend. On purifie ainsi le cuivre.</p>" },
          ...BET([
            ["diminue peu à peu", "La cathode prend des ions, mais l’anode en redonne."],
            ["reste la même", "Une lame maigrit, l’autre grossit : ce que l’une prend, l’autre le donne.", 1],
            ["augmente peu à peu", "L’anode donne des ions, mais la cathode les reprend."],
          ]),
        },
      },
      {
        cle: "recharger", beat: 6, scene: "bac", set: BC("recharge"), sujet: "recharger un accumulateur",
        text: ["Un accumulateur débite comme une pile. On le recharge en branchant un générateur qui inverse le courant."],
        verifie: {
          label: "À la borne −, pendant la charge…", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: { html: "<p><b>Recharger, c’est électrolyser</b> : le chargeur fait reculer la réaction.</p>" },
          ...VF([
            ["une réduction a lieu", true, "Oui : la charge force la réaction à l’envers, l’oxydation devient réduction."],
            ["l’oxydation va plus vite", false, "Ce serait continuer à débiter. Le chargeur fait reculer la réaction.", "Le courant change de sens : et la réaction ?"],
            ["l’oxydation continue", false, "Le courant est inversé : la réaction change de sens.", "Le courant change de sens : et la réaction ?"],
          ]),
          jumelle: {
            text: "À l’autre borne, la borne +, pendant la charge…",
            ...VF([
              ["une oxydation a lieu", true, "Oui : les deux réactions s’inversent ensemble."],
              ["la réduction va plus vite", false, "Le courant inverse fait reculer la réaction."],
              ["la réduction continue", false, "La réaction est forcée dans l’autre sens."],
            ]),
          },
        },
      },

      /* ===== 7. Au bac ===== */
      {
        cle: "bac22n-geste", beat: 7, scene: "bac", set: BC("s2022n"), sujet: "lire les observations avant de calculer",
        text: ["Sujet PC 2022, session normale, chromage d’une plaque d’acier."],
        html: () => cite("« On observe un dégagement de dioxygène O₂(g) au niveau de l’électrode en graphite et un dépôt uniforme de chrome sur la plaque d’acier. »", "« 1. Identifier l’électrode qui joue le rôle de la cathode. Justifier votre réponse. » (0,5 pt)"),
        verifie: {
          label: "Premier geste :", reveal: [{ p: { n: 1 }, d: 700 }],
          apres: {
            get html() {
              return "<p>La rédaction attendue, une raison par ligne :</p>" + copie(
                "1. La cathode est la plaque d’acier : le chrome s’y dépose, les ions Cr³⁺ y captent des électrons (réduction).",
                "2.1. Au graphite (réponse A) : 2 H₂O ⇄ O₂ + 4 H⁺ + 4 e⁻.",
                "2.2. Sur l’acier (réponse B) : Cr³⁺ + 3 e⁻ ⇄ Cr.");
            },
          },
          ...VF([
            ["lire ce qui se forme sur la plaque", true, "Oui : le dépôt de chrome dit qu’il y a réduction."],
            ["dire anode, car la plaque est en métal", false, "Le matériau de l’électrode ne dit rien de la réaction.", "Qu’est-ce que la phrase dit de ce qui se passe sur la plaque ?"],
            ["calculer la charge Q = I·Δt", false, "La question demande d’identifier l’électrode : un calcul ne l’identifie pas.", "La charge dit-elle où est la réduction ?"],
          ]),
        },
      },
      {
        cle: "bac22n-ligne", beat: 7, scene: "bac", set: BC("s2022n2"), sujet: "compter les moles de métal",
        text: ["Question 3 : la masse de chrome. D’abord, ses moles."],
        html: () => cite("« 3. L’électrolyse a duré Δt = 2 h. Déterminer la masse m(Cr) de chrome déposé sur la plaque d’acier. » (0,75 pt)"),
        deriv: [
          { tex: tx`\mathrm{Cr^{3+}}+3\,e^-\rightleftharpoons \mathrm{Cr}`, alt: "Cr³⁺ + 3 e⁻ ⇄ Cr", r: "La cathode, sur la plaque d’acier." },
          { tex: tx`n(e^-)=\dfrac{I\,\Delta t}{F}`, alt: "n(e⁻) = I·Δt / F", r: "La charge, en moles d’électrons." },
        ],
        verifie: {
          label: "n(Cr) = ?", reveal: [{ p: { n: 1 }, d: 700 }],
          ...VF([
            ["<i>I</i>·Δ<i>t</i> / (3<i>F</i>)", true, "Oui : trois électrons pour un atome de chrome."],
            ["<i>I</i>·Δ<i>t</i> / <i>F</i>", false, "C’est la quantité d’électrons, pas celle de chrome.", "Combien d’électrons pour un atome de chrome ?"],
            ["3·<i>I</i>·Δ<i>t</i> / <i>F</i>", false, "Chaque atome prend trois électrons : il y a trois fois moins d’atomes que d’électrons.", "Plus d’électrons par atome, est-ce plus ou moins d’atomes ?"],
          ]),
        },
      },
      {
        cle: "bac22n-num", beat: 7, scene: "bac", set: BC("s2022n2", 1), sujet: "calculer une masse au bac",
        ctl: "calc", etats: [{ p: { n: 2 } }], needLabel: "Calcule d’abord",
        text: ["Calcule la masse de chrome déposé."],
      },
      {
        cle: "bac22r-schema", beat: 7, scene: "circuit",
        set: CI({ met: "or", ion: "Au", sg: 0, pos: "d", io: 1, sol: "Au^{3+} + 3 Cl^{−}", tit: "La dorure", sub: "sujet 2022, rattrapage (filière PC)" }), sujet: "brancher un montage à partir d’un énoncé",
        text: ["Sujet PC 2022, session de rattrapage : on dore une plaque de cuivre. Le schéma n’est pas donné."],
        html: () => cite(
          "« On plonge totalement une plaque de cuivre dans une solution aqueuse de chlorure d’or (III) Au³⁺(aq) + 3 Cl⁻(aq) et on la relie à l’un des pôles d’un générateur électrique G, puis on relie l’autre pôle de G à une électrode de graphite immergée dans la même solution. »",
          "« Au cours de cette électrolyse, on observe un dépôt métallique d’or sur la plaque du cuivre et un dégagement gazeux de dichlore Cl₂(g) au niveau de l’électrode de graphite. »",
          "« 1. Faire un schéma du dispositif expérimental utilisé pour cette électrolyse, en précisant l’anode et le sens du courant dans le circuit extérieur de l’électrolyseur. » (0,75 pt)"),
        verifie: {
          label: "On relie…", reveal: [{ p: { sg: 1, ci: 1, el: 1 }, d: 600 }, { p: { nm: 1, dep: 0.6, bu: 1, u: 1 }, d: 1600 }],
          apres: { html: "<p>Le schéma complet : l’anode en graphite à la borne +, la plaque à la borne −, <i>I</i> qui sort de la borne +, l’or sur la cathode, le dichlore à l’anode.</p>" },
          ...VF([
            ["la plaque à −, le graphite à +", true, "Oui : l’or se dépose sur la plaque (réduction, cathode)."],
            ["la plaque à +, le graphite à −", false, "À la borne +, la plaque perdrait des électrons : l’or ne s’y déposerait pas.", "L’or se dépose sur la plaque : capte-t-elle ou cède-t-elle des électrons ?"],
            ["peu importe le branchement", false, "Le branchement fixe le sens : inversé, rien ne se dorerait.", "Le générateur impose un sens. Sa borne + tire les électrons."],
          ]),
        },
      },
      {
        cle: "bac22r-bilan", beat: 7, scene: "bac", set: BC("s2022r"), sujet: "équilibrer un bilan à électrons différents",
        text: ["Question 2 : les demi-équations sont écrites. Il reste le bilan."],
        html: () => cite("« 2. Écrire l’équation de la réaction chimique ayant lieu au niveau de chaque électrode ainsi que l’équation bilan. » (0,75 pt)"),
        verifie: {
          label: "Le bilan :", reveal: [{ p: { n: 1 }, d: 700 }],
          ...VF([
            ["2 Au³⁺ + 6 Cl⁻ → 2 Au + 3 Cl₂", true, "Oui : 6 électrons échangés, 2 fois 3 à la cathode, 3 fois 2 à l’anode."],
            ["Au³⁺ + 2 Cl⁻ → Au + Cl₂", false, "La charge n’est pas conservée : +1 à gauche, 0 à droite.", "3 électrons à la cathode, 2 à l’anode : combien de fois chacune ?"],
            ["Au³⁺ + 6 Cl⁻ → Au + 3 Cl₂", false, "La charge n’est pas conservée : −3 à gauche, 0 à droite.", "Combien d’atomes d’or faut-il pour 6 électrons ?"],
          ]),
          jumelle: {
            text: "Cathode : Al³⁺ + 3 e⁻ ⇄ Al. Anode : 2 O²⁻ ⇄ O₂ + 4 e⁻. Le bilan :",
            ...VF([
              ["4 Al³⁺ + 6 O²⁻ → 4 Al + 3 O₂", true, "Oui : 12 électrons échangés."],
              ["2 Al³⁺ + 2 O²⁻ → 2 Al + O₂", false, "Les charges ne sont pas égales des deux côtés."],
              ["3 Al³⁺ + 4 O²⁻ → 3 Al + 2 O₂", false, "Les charges ne sont pas égales des deux côtés."],
            ]),
          },
        },
      },
      {
        cle: "bac22r-duree", beat: 7, scene: "bac", set: BC("s2022rd"), sujet: "calculer une durée au bac",
        ctl: "calc", etats: [{ p: { n: 1 } }], needLabel: "Calcule d’abord",
        text: ["Question 3."],
        html: () => cite("« 3. Trouver, en minutes (min), la durée Δt nécessaire au dépôt d’une masse d’or m(Au) = 0,031 g. » (0,75 pt)", "Données : I = 50 mA ; M(Au) = 197 g.mol⁻¹ ; 1F = 9,65.10⁴ C.mol⁻¹."),
      },
      {
        cle: "bac11-solution", beat: 7, scene: "bac", set: BC("s2011"), sujet: "choisir la solution qui contient assez d’ions",
        text: ["Sujet PC 2011, argenture d’une pièce de cuivre. Pour la masse d’argent demandée, il faut n(Ag) = " + sciH(N11.ne, 1) + " mol."],
        html: () => cite("« 3- On dispose de deux solutions (S₁) et (S₂) de nitrate d’argent, de concentrations respectives C₁ = 1,8.10⁻² mol.L⁻¹ et C₂ = 3.10⁻² mol.L⁻¹ et de même volume V = 0,5 L. Déterminer parmi ces deux solutions celle qui permet d’obtenir la masse m(Ag). » (0,5 pt)"),
        verifie: {
          label: "Convient…", reveal: [{ p: { n: 2 }, d: 900 }],
          ...VF([
            ["la solution (S₂)", true, "Oui : elle contient plus d’ions Ag⁺ que nécessaire."],
            ["la solution (S₁)", false, "Calcule C·V et compare avec la quantité nécessaire : S₁ s’épuise avant.", "Combien de moles d’ions Ag⁺ y a-t-il dans chaque solution ?"],
            ["les deux solutions", false, "Une solution diluée peut manquer d’ions. Compare C·V à la quantité nécessaire.", "Combien de moles d’ions Ag⁺ y a-t-il dans chaque solution ?"],
          ]),
        },
      },
      {
        cle: "bac15-volume", beat: 7, scene: "bac", set: BC("s2015"), sujet: "calculer un volume au bac",
        ctl: "calc", etats: [{ p: { n: 1 } }], needLabel: "Calcule d’abord",
        text: ["Sujet PC 2015, électrolyse du chlorure de sodium. Le dichlore se forme à l’anode."],
        html: () => cite("« 3- Le générateur alimente le circuit avec un courant électrique d’intensité constante I = 3A. Calculer le volume du dichlore formé pendant la durée Δt = 25 min. » (1 pt)"),
      },
      {
        cle: "bac-redige", beat: 7, scene: "bac", set: BC("s2018"), sujet: "trouver une intensité par écrit",
        text: ["Une question neuve, sujet PC 2018, à rédiger sur ta feuille."],
        html: () => cite(
          "« On réalise l’électrolyse du bromure de plomb Pb²⁺ + 2 Br⁻ à haute température par un générateur fournissant un courant électrique d’intensité I constante. Au cours de cette électrolyse, le métal plomb se dépose sur l’une des électrodes et au niveau de l’autre, il se forme le gaz dibrome. »",
          "« 3. Déterminer la valeur de l’intensité I du courant électrique passant dans le circuit pendant la durée Δt. » (0,5 pt)"),
        redige: {
          sur: P18.bar, p: { n: 1 },
          consigne: "Écris la demi-équation utile, l’expression littérale de I, puis sa valeur.",
          indices: ["Le plomb se dépose : écris la demi-équation de sa réduction, pour connaître le nombre d’électrons.", "Relie n(Pb) à n(e⁻), puis n(e⁻) à I et Δt."],
          lignes: [
            { t: "J’ai écrit Pb²⁺ + 2 e⁻ ⇄ Pb (2 électrons par atome).", p: 0.125 },
            { t: `J’ai calculé n(Pb) = m / M, soit ${fr(P18.n, 2)} mol.`, p: 0.125 },
            { t: "J’ai isolé I : I = 2·m·F / (M·Δt), ou I = 2·n(Pb)·F / Δt.", p: 0.125 },
            { t: `J’ai donné la valeur avec son unité : I ≈ ${fr(P18.I, 1)} A.`, p: 0.125 },
          ],
          note: "Le sujet donne 0,5 point à la question ; le partage en quatre lignes est le nôtre.",
        },
      },

      /* ===== 8. Retour ===== */
      {
        cle: "retour", beat: 8, scene: "circuit",
        set: PI({ gen: 1, dz: 0.5, tit: "La pile de l’énigme", sub: "le zinc a repris du métal" }),
        seq: [{ p: { gen: 0 }, d: 900, w: 500 }], sujet: "ce qui se passe quand le générateur s’en va",
        text: ["On enlève le générateur et on remet la résistance."],
        verifie: {
          label: "La lame de zinc…", reveal: [{ p: { el: 1, u: 1, dz: -0.8 }, d: 2600 }],
          apres: { html: "<p>La pile redébite : <i>Q</i><sub>r</sub> repart vers <i>K</i>. Elle avait été rechargée par une électrolyse.</p>" },
          ...VF([
            ["maigrit de nouveau", true, "Oui : sans générateur, la réaction spontanée reprend."],
            ["continue de s’épaissir", false, "Sans générateur, plus rien ne force la réaction.", "Qui fait reculer la réaction ?"],
            ["ne change plus du tout", false, "La cellule a été rechargée : elle n’est pas à l’équilibre.", "La pile est-elle à l’équilibre après la charge ?"],
          ]),
        },
      },
      {
        cle: "fin", beat: 8, scene: "end", seq: [{ p: { n: 7 }, d: 3800, w: 300 }],
        text: ["Fin de la séance."], html: () => profileHTML(),
      },
    ];

    /* ---------- les calculs à faire ---------- */
    const f3 = (v) => sN(v, 2);
    const CALC = {
      masse: {
        nom: "m(Sn)", unite: "g", ex: "0,25", val: CUVE.mSn, p: { n: 1 },
        bon: `<i>Q</i> = ${fr(CUVE.I, 2)} × ${dtC} = ${QC} C ; <i>n</i>(e⁻) = <i>Q</i> / <i>F</i> ≈ ${neC} mol ; <i>n</i>(Sn) = <i>n</i>(e⁻) / 2 ≈ ${f3(CUVE.nSn)} mol ; <i>m</i> ≈ <b>${mSn} g</b>.`,
        pieges: [
          [CUVE.mSansZ, "Sn²⁺ capte 2 électrons : il y a deux fois moins d’atomes d’étain que d’électrons."],
          [CUVE.mMin, `La durée est en minutes : ${CUVE.min} min = ${dtC} s.`],
          [CUVE.nSn, "C’est la quantité d’étain, en moles. Multiplie par la masse molaire."],
          [CUVE.Q, "C’est la charge Q, en coulombs. Passe aux moles d’électrons, puis aux moles d’étain."],
          [CUVE.mSn * 1000, "C’est la valeur en milligrammes. On la demande en grammes."],
        ],
        sinon: "Ce n’est pas la bonne valeur. Trois pas : Q = I·Δt (Δt en secondes), n(Sn) = Q / (2F), puis m = n·M.",
      },
      "volume-gaz": {
        nom: "V(Cl₂)", unite: "L", ex: "0,75", val: CUVE.VCl2, p: { n: 1 },
        bon: `<i>n</i>(Cl₂) = <i>n</i>(e⁻) / 2 ≈ ${f3(CUVE.ne / 2)} mol, puis <i>V</i> = <i>n</i>·<i>V</i><sub>m</sub> ≈ <b>${Vcl} L</b>.`,
        pieges: [
          [CUVE.VCl2SansZ, "La demi-équation libère 2 électrons pour une molécule Cl₂ : divise n(e⁻) par 2."],
          [CUVE.VDiv, "On multiplie par <i>V</i><sub>m</sub> : <i>V</i> = <i>n</i>·<i>V</i><sub>m</sub>, avec <i>V</i><sub>m</sub> en L·mol⁻¹."],
          [CUVE.ne / 2, "C’est la quantité de dichlore, en moles. Il reste à multiplier par <i>V</i><sub>m</sub>."],
          [CUVE.VCl2 * 1000, "C’est la valeur en millilitres. On la demande en litres."],
        ],
        sinon: "Ce n’est pas la bonne valeur. Combien de moles de Cl₂ pour les électrons passés ? Puis <i>V</i> = <i>n</i>·<i>V</i><sub>m</sub>.",
      },
      "bac22n-num": {
        nom: "m(Cr)", unite: "g", ex: "4,5", val: C22.m, p: { n: 2 },
        bon: `<i>n</i>(Cr) = <i>I</i>·Δ<i>t</i> / (3<i>F</i>) = ${fr(C22.I, 0)} × ${ent(C22.dt)} / (3 × ${ent(C22.F)}) ≈ ${f3(C22.n)} mol ; <i>m</i> = <i>n</i>·<i>M</i> ≈ <b>${fr(C22.m, 1)} g</b>.`,
        pieges: [
          [C22.mSansZ, "Cr³⁺ capte 3 électrons : divise la quantité d’électrons par 3."],
          [C22.mMin, "La durée est en heures : 2 h = 7 200 s."],
          [C22.n, "C’est la quantité de chrome, en moles. Multiplie par M(Cr)."],
          [C22.ne, "C’est la quantité d’électrons. Divise par 3, puis multiplie par M(Cr)."],
        ],
        sinon: "Ce n’est pas la bonne valeur. n(Cr) = I·Δt / (3F), avec Δt en secondes ; puis m = n·M(Cr).",
      },
      "bac22r-duree": {
        nom: "Δt", unite: "min", ex: "30", val: R22.min, p: { n: 1 },
        bon: `<i>n</i>(Au) = ${fr(R22.m, 3)} / ${R22.M} ≈ ${f3(R22.n)} mol ; <i>Q</i> = 3·<i>n</i>·<i>F</i> ≈ ${fr(R22.Q, 1)} C ; Δ<i>t</i> = <i>Q</i> / <i>I</i> ≈ ${ent(R22.dt)} s ≈ <b>${fr(R22.min, 0)} min</b>.`,
        pieges: [
          [R22.min1, "Au³⁺ capte 3 électrons par atome : la charge est 3 fois plus grande."],
          [R22.min2, "Au³⁺ capte 3 électrons, pas 2."],
          [R22.dt, "C’est la durée en secondes. Le sujet la demande en minutes."],
          [R22.min / 1000, "I = 50 mA = 0,050 A."],
          [R22.Q, "C’est la charge Q, en coulombs. Divise par I, puis passe en minutes."],
        ],
        sinon: "Ce n’est pas la bonne valeur. n(Au) = m / M ; Q = 3·n·F ; Δt = Q / I, en secondes, puis en minutes.",
      },
      "bac15-volume": {
        nom: "V(Cl₂)", unite: "L", ex: "1,5", val: S15.V, p: { n: 1 },
        bon: `<i>n</i>(e⁻) = <i>I</i>·Δ<i>t</i> / <i>F</i> ≈ ${f3(S15.ne)} mol ; <i>n</i>(Cl₂) = <i>n</i>(e⁻) / 2 ; <i>V</i> = <i>n</i>·<i>V</i><sub>m</sub> ≈ <b>${fr(S15.V, 2)} L</b>.`,
        pieges: [
          [S15.VSansZ, "Deux ions Cl⁻ cèdent 2 électrons pour une seule molécule Cl₂ : divise par 2."],
          [S15.VMin, "La durée est en minutes : 25 min = 1 500 s."],
          [S15.n, "C’est la quantité de dichlore, en moles. Multiplie par <i>V</i><sub>m</sub>."],
        ],
        sinon: "Ce n’est pas la bonne valeur. n(Cl₂) = I·Δt / (2F), avec Δt en secondes ; puis <i>V</i> = <i>n</i>·<i>V</i><sub>m</sub>.",
      },
    };
    S.calc = {}; S.cpt = {};
    let geste = null;
    const UNITE = /\s*(mol(?:es?)?\b.*|g|grammes?|mg|mL|L|litres?|min(?:utes?)?|s|secondes?|h|C|coulombs?|A)\.?\s*$/i;
    const nomUnite = (u) => { const t = u.trim().toLowerCase(); return /^mol/.test(t) ? "mol" : /^mg/.test(t) ? "mg" : /^ml/.test(t) ? "ml" : /^(min)/.test(t) ? "min" : /^l/.test(t) ? "l" : t[0]; };

    const TIENS = "Tiens le bouton";
    const CTL = {
      // l’élève tape sa valeur ; une erreur connue est nommée, une autre renvoie à la méthode (repris de « radioactivite »)
      calc: {
        html: (st) => {
          const C = CALC[st.cle];
          return `<div class="ctl"><label class="saisie"><span>${C.nom} =</span><input id="cin" type="text" inputmode="text" autocomplete="off" spellcheck="false" placeholder="par exemple ${C.ex}"><span class="unite">${C.unite}</span></label><div class="ctl-btns"><button type="button" class="ctl-btn" id="cok" disabled>Vérifier</button><button type="button" class="ctl-btn alt" id="cvoir">Voir le calcul</button></div></div><p class="ctl-note" id="cfb" aria-live="polite"></p>`;
        },
        init(st) {
          const C = CALC[st.cle], c = S.calc[st.cle] || (S.calc[st.cle] = { ok: false, vu: false, val: "", essais: 0 });
          const inp = $("#cin"), ok = $("#cok"), voir = $("#cvoir"), fb = $("#cfb"), sc = scenes[st.scene];
          const fini = () => { inp.disabled = ok.disabled = voir.disabled = ok.hidden = voir.hidden = true; ctx.stop(); Object.assign(sc.p, st.base, C.p); sc.render(); ctx.majNav(); };
          if (c.ok) { inp.value = c.val; fb.innerHTML = ctx.html(pct(C.bon)); fini(); }
          inp.addEventListener("input", () => { ok.disabled = !inp.value.trim(); });
          const tester = () => {
            const mU = inp.value.match(UNITE), v = lireNombre(mU ? inp.value.slice(0, mU.index) : inp.value), rel = C.rel || 0.03;
            if (!Number.isFinite(v)) { fb.innerHTML = `Écris un nombre, par exemple ${C.ex}.`; return; }
            const u = mU && nomUnite(mU[1]);
            if (u && u !== nomUnite(C.unite)) {
              const p = C.pieges.find(([x]) => proche(v, x, { rel }));
              fb.innerHTML = ctx.html(pct(p ? p[1] : `On demande le résultat en ${C.unite}.`)); ctx.voir(fb); return;
            }
            if (proche(v, C.val, { rel })) { c.ok = true; c.val = inp.value; ctx.memoriser(); fb.innerHTML = `Oui. ${ctx.html(pct(C.bon))}`; fini(); $("#next").focus(); }
            else { c.essais++; ctx.memoriser(); const p = C.pieges.find(([x]) => proche(v, x, { rel })); fb.innerHTML = ctx.html(pct(`<b>Pas tout à fait.</b> ${p ? p[1] : C.sinon}`)); }
            ctx.voir(fb);
          };
          ok.addEventListener("click", tester);
          inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && inp.value.trim()) { e.preventDefault(); tester(); } });
          voir.addEventListener("click", () => { c.ok = c.vu = true; ctx.memoriser(); fb.innerHTML = ctx.html(pct(C.bon)); fini(); ctx.voir(fb); $("#next").focus(); });
        },
      },
      // le grand geste : tenir le bouton fait arriver les électrons à la cathode ; le bouton de secours en fait passer deux
      compter: {
        html: () => `<div class="ctl-btns tenir"><button type="button" class="ctl-btn" id="tenir"><span>${TIENS}</span></button><button type="button" class="ctl-btn alt" id="pas">Deux électrons de plus</button><button type="button" class="ctl-btn alt" id="refais" hidden disabled>Recommencer</button></div><p class="ctl-note" id="tfb" aria-live="polite"></p>`,
        init(st) {
          const sc = scenes[st.scene], b = $("#tenir"), p = $("#pas"), rf = $("#refais"), fb = $("#tfb"), N = GESTE.ne;
          // un électron qui arrive : tout le rang avance d’un intervalle (il y en a 6), sans saut
          const poser = (n) => { sc.p.gn = Math.floor(n); sc.p.dep = (0.7 * Math.floor(n / 2)) / GESTE.atomes; sc.p.u = n / 6; sc.render(); };
          const sync = (tenu) => {
            const n = S.cpt[st.cle] || 0, fini = n >= N;
            b.hidden = false; b.disabled = fini && !tenu; b.firstElementChild.textContent = fini ? (tenu ? "Relâche" : "C’est fait") : TIENS;
            p.hidden = p.disabled = fini; rf.hidden = rf.disabled = !fini || !!tenu;
            fb.innerHTML = fini ? `<b>${GESTE.atomes} atomes d’étain pour ${N} électrons</b> : chaque ion Sn²⁺ a capté 2 électrons.` : n >= 2 ? `${Math.floor(n / 2)} atome${n >= 4 ? "s" : ""} d’étain pour ${n} électrons.` : "";
            ctx.majNav();
          };
          let acc = S.cpt[st.cle] || 0, vu = acc, glis = 0;           // vu : ce que la scène montre
          if (acc) { ctx.stop(); Object.assign(sc.p, st.base); poser(acc); }
          const compte = (tenu) => { const e = Math.floor(acc); if (e !== (S.cpt[st.cle] || 0)) { S.cpt[st.cle] = e; sync(tenu); } };
          const avancer = (n) => { acc = vu = Math.min(N, n); poser(vu); compte(true); return acc < N; };
          const figer = () => { cancelAnimationFrame(glis); vu = acc; };
          const glisser = () => {
            cancelAnimationFrame(glis);
            if (RM && RM.matches) { vu = acc; poser(vu); return; }
            let t = performance.now();
            const pas = (now) => { vu = Math.min(acc, vu + Math.min(64, Math.max(0, now - t)) / 400); t = now; poser(vu); if (vu < acc) glis = requestAnimationFrame(pas); };
            glis = requestAnimationFrame(pas);
          };
          const g = tenir(b, {
            RM, bref: 800,
            debut() { ctx.stop(); figer(); },
            image(dt) { return avancer(acc + dt / 400); },
            fin() { sync(true); ctx.memoriser(); },
            lache() { sync(false); const n = $("#next"); if (b.disabled && n && !n.disabled) { n.focus({ preventScroll: true }); ctx.voir(b, fb); } },
          });
          geste = { stop() { cancelAnimationFrame(glis); g.stop(); } };
          p.addEventListener("click", () => { ctx.stop(); acc = Math.min(N, Math.floor(acc) + 2); compte(false); glisser(); ctx.memoriser(); if ((S.cpt[st.cle] || 0) >= N) { const n = $("#next"); n && n.focus({ preventScroll: true }); } });
          rf.addEventListener("click", () => { ctx.stop(); acc = 0; figer(); S.cpt[st.cle] = 0; poser(0); sync(false); ctx.memoriser(); b.focus(); });
          sync(false);
        },
      },
    };
    STEPS.forEach((st) => {
      if (st.ctl === "calc") st.need = () => !!(S.calc[st.cle] && S.calc[st.cle].ok);
      if (st.ctl === "compter") st.need = () => (S.cpt[st.cle] || 0) >= GESTE.ne;
    });

    // une carte change d’un coup : ses lignes de résultat aussi, sinon celles de la carte neuve se lisent avant la question
    STEPS.forEach((st) => { if (st.scene === "bac") st.d = 1; });

    /* ---------- mise en forme de tous les textes ---------- */
    const pP = (p) => (typeof p === "string" ? pct(p) : { ...p, t: pct(p.t) });
    STEPS.forEach((st) => {
      st.text = st.text.map(pP);
      if (st.redige) { const R = st.redige; R.consigne = pct(R.consigne); R.note = pct(R.note); R.indices = R.indices.map(pct); R.lignes.forEach((l) => { l.t = pct(l.t); }); }
      const Q = st.pari || st.verifie;
      if (Q && Q.apres) {
        const d = Object.getOwnPropertyDescriptor(Q.apres, "html");
        if (d && d.get) Object.defineProperty(Q.apres, "html", { get: () => pct(d.get()), enumerable: true, configurable: true });
        else if (d) Q.apres.html = pct(Q.apres.html);
      }
    });

    /* ---------- fiches de mots ---------- */
    const mots = {
      forcee: { t: "transformation forcée", d: "Une transformation qui va dans le sens opposé à son évolution spontanée, parce qu’un générateur l’y oblige : le quotient de réaction s’éloigne de K." },
      electrolyse: { t: "électrolyse", d: "Une transformation forcée par un générateur, qui fait passer un courant dans une solution (ou un sel fondu). Elle transforme de l’énergie électrique en énergie chimique." },
      anode: { t: "anode", d: "L’électrode où a lieu une oxydation : une espèce y cède des électrons." },
      cathode: { t: "cathode", d: "L’électrode où a lieu une réduction : une espèce y capte des électrons." },
    };

    /* ---------- fin de séance ---------- */
    function profileHTML() {
      const { phrase } = ctx.bilan();
      const seul = (k) => { const c = S.calc[k]; return c && c.ok ? !c.vu && !c.essais : null; };
      const Q = [
        [ctx.juste("force"), "forcer, ce n’est pas accélérer", "l’exercice 10"],
        [ctx.juste("observation"), "nommer les électrodes d’après ce qui s’y forme", "l’exercice 1"],
        [ctx.juste("montage"), "dessiner le montage", "l’exercice 2"],
        [ctx.juste("bilan"), "équilibrer les électrons du bilan", "l’exercice 3"],
        [seul("masse"), "ampères, secondes et électrons avant la masse", "l’exercice 4"],
        [ctx.juste("duree"), "isoler la durée ou l’intensité", "l’exercice 5"],
        [seul("volume-gaz"), "le volume d’un gaz", "l’exercice 6"],
        [ctx.juste("ions-suffisants"), "vérifier qu’il y a assez d’ions", "l’exercice 7"],
      ];
      const rows = Q.map(([ok, t, exo]) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${t}${ok === false ? ` : refais ${exo}` : ""}</li>`).join("");
      const cles = Object.keys(CALC), seuls = cles.filter((k) => S.calc[k] && S.calc[k].ok && !S.calc[k].vu).length;
      return `<p class="res">${phrase}</p><p class="res">Calculs trouvés sans ouvrir la solution : <b>${seuls} sur ${cles.length}</b>.</p><p class="res">L’énigme : le zinc a repris du métal parce qu’un générateur a forcé la réaction à reculer.</p><a class="lien-exos" href="/pilote/electrolyse/exercices">Faire les exercices →</a>
<details class="detail"><summary>Voir le détail</summary><div class="pari-k">Les pièges, un par un</div><ul class="prof">${rows}</ul></details>`;
    }

    return {
      BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
      etat: () => ({ calc: S.calc, cpt: S.cpt }),
      retablir(o) { S.calc = (o && o.calc) || {}; S.cpt = (o && o.cpt) || {}; },
      reset() { S.calc = {}; S.cpt = {}; },
      plain: (s) => s.replace(/⇄/g, " double flèche ").replace(/→/g, " donne ").replace(/e⁻/g, "électrons"),
      quitter() { if (geste) { geste.stop(); geste = null; } },
      demonter() { if (geste) geste.stop(); },
    };
  });
}
