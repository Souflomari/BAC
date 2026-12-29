/* eslint-disable */
// @ts-nocheck
/**
 * Leçon « Le génie génétique » : principes et techniques (SVT, 2ᵉ Bac, filière SVT), suite de
 * /pilote/expression-genetique. Plan d'auteur : docs/refonte/specs/genie-genetique.md (il fait foi pour
 * l'ordre, les paris, les leurres) ; règles : docs/refonte/07-regles-du-format.md.
 *
 * Onze parties, 37 étapes : l'énigme de la galle, ce qu'il faut savoir, un transfert naturel (l'ADN-T, la
 * modification génétique), un problème et des outils (l'insuline, le plasmide, les enzymes de restriction),
 * couper puis coller (la figure-clé : « le couper-coller »), dans la bactérie (transformation, tri sur
 * antibiotique, code commun, insuline), le retour à la galle (plasmide désarmé, Bt), le schéma, le bac, le bilan.
 * Couvertes : svt-svt 2.3.1, 2.3.2, 2.3.3.
 *
 * Scènes : genie-genetique-scenes-{a,b,c}.js ; outils et TOUS les nombres et séquences : genie-genetique-outils.js ;
 * fiches de mots : genie-genetique-mots.js. Aucune lettre de séquence n'est tapée dans un texte.
 */
import { monterLecon } from "./noyau";
import { AUTREMENT } from "./genie-genetique-autrement";
import {
  SITES, bouts, apparie, decrit, FRAG_A, SITE_A, bas, decale, siteGaucheDroite, BRIN_SAVOIR, compl, ETAPES, ETAPES_LONGUES, suite,
  encadre, siteDansCodante, nbSites, enzymesQuiEncadrent, enzymesQuiCoupent, CARTE, poussent, LOTS, INSULINES, nbMot, deNb, nbOuAucun, nbMorceaux, nbSitesPlasmide,
} from "./genie-genetique-outils";
import { mots } from "./genie-genetique-mots";
import { scenesA } from "./genie-genetique-scenes-a";
import { scenesB } from "./genie-genetique-scenes-b";
import { scenesC, REPERES } from "./genie-genetique-scenes-c";

/** Une séquence dans le panneau : le style des lettres de la scène (genie-genetique.css). */
const sq = (s) => `<span class="gg-seq">${s}</span>`;

export function monterPilote(root) {
  return monterLecon(root, (ctx) => {
    const { ty, S, scenes, hooks, juste, rep } = ctx;
    const $ = ctx.$;

    /* Dans le panneau, un mot à fiche ne se coupe pas d'avec la ponctuation qui le touche. */
    const nw = (h) => (typeof h === "string"
      ? h.replace(/([^\s>\]]{1,2})?(\[\[[^\]]+\]\])([,.;:)’]| [?!;:»])?/g, (m, a, c, z) => ((a || z) ? `<span class="gg-nw">${a || ""}${c}${z || ""}</span>` : m))
      : h);
    const nwL = (v) => (Array.isArray(v) ? v.map((x) => (typeof x === "string" ? nw(x) : x && x.t != null ? { ...x, t: nw(x.t) } : x)) : nw(v));

    /* ---------- ce que le script calcule ---------- */
    const SE = SITES.EcoRI, SB = SITES.BamHI;
    const B = bouts("EcoRI"), N = B.length, BB = bouts("BamHI");
    const X = SE.seq[SE.cut - 1], Y = SE.seq[SE.cut];
    const PAIRES = apparie(bouts("EcoRI"), bouts("BamHI")), FAUX = decrit(PAIRES);
    const BAS = bas(FRAG_A);
    const DECALE = decale(BAS, 1), GAUCHE_DROITE = siteGaucheDroite;
    const HAUT = B, BASLG = compl(B);                                   // les deux bouts face à face : haut 5′→3′, bas 3′→5′
    const SAV = BRIN_SAVOIR, SAV_OK = compl(SAV);
    const NBS_P = nbSitesPlasmide("EcoRI");                              // les sites EcoRI du plasmide dessiné
    const M_ECO = enzymesQuiEncadrent()[0], M_BAM = enzymesQuiCoupent()[0];
    const liste = (a) => (a.length > 1 ? `${a.slice(0, -1).join(", ")} et ${a[a.length - 1]}` : String(a[0]));
    const PV = poussent(LOTS, true), PNON = LOTS.filter((l) => !l.avec).map((l) => l.n);
    const LOTS_PV = `lots ${liste(PV)}`, LOT_NON = `lot ${liste(PNON)}`;
    const INS = Object.fromEntries(INSULINES.map((x) => [x.cle, x]));

    scenesA(ctx);
    scenesB(ctx);
    scenesC(ctx);

    const VF = (t) => ({ opts: t.map(([x, ok, fb, indice]) => ({ t: x, ok, fb, indice })) });
    const BET = (t) => ({ opts: t.map(([x, fb, j]) => ({ t: x, fb, vrai: !!j })) });

    // l'état complet d'une scène à l'entrée d'une étape : aucun état hérité par accident
    const cp = (o) => ({ frag: "A", hl: 0, hl2: 0, cut: 0, lib: 0, pieces: 0, near: 0, bad: 0, gap: 0, lig: 0, sel: -1, ...o });
    const ce = (o) => ({ m: 0, q: 0, int: 0, div: 0, pl: 0, ex: 0, en: 0, dv: 0, vir: 0, cutv: 0, nob: 0, rib: 0, prot: 0, zp: 0, open: 0, gal: 0, ins: 0, ...o });
    const lv = (o) => ({ m: 0, seg: 0, chil: 0, tous: 0, ...o });
    const tb = (o) => ({ mode: "ins", n: 0, dig: 0, ...o });
    const bc = (o) => ({ doc: 0, hl: 0, e2: 0, e3: 0, c: 0, df: 0, ...o });

    /* ---------- le script ---------- */
    const BEATS = [
      { name: "L’énigme", court: "Énigme" }, { name: "Ce qu’il faut savoir", court: "Savoir" }, { name: "Un transfert naturel", court: "Naturel" },
      { name: "Un problème, des outils", court: "Outils" }, { name: "Couper", court: "Couper" }, { name: "Coller", court: "Coller" },
      { name: "Dans la bactérie", court: "Bactérie" }, { name: "Retour à la galle", court: "Retour" }, { name: "Le schéma", court: "Schéma" },
      { name: "Au bac", court: "Au bac" }, { name: "Bilan", court: "Bilan" }];

    const STEPS = [

      /* ===== 0. l'énigme ===== */
      { cle: "galle", beat: 0, scene: "levels", set: lv({}), sujet: "l’origine des cellules de la galle",
        text: ["<i>Agrobacterium tumefaciens</i>, une bactérie du sol, entre dans une tige par une blessure : une galle pousse.", "Dans les cellules de la galle, on ne trouve aucune bactérie.", { t: "Qu’est-ce qui les fait se diviser sans arrêt ?", fort: true }],
        pari: {
          label: "Ton pari", reveal: [{ p: { seg: 1 }, d: 1200 }, { p: { chil: 1 }, d: 700, w: 300 }],
          apres: { html: "<b>Trois questions restent ouvertes : comment ce segment entre-t-il dans la cellule, et que porte-t-il ? Peut-on faire de même avec un gène choisi, chez une bactérie ? À quoi cela sert-il ?</b>" },
          ...BET([
            ["un produit de la bactérie, resté dans le cytoplasme", "Un produit passager se dilue à chaque division, alors que la galle continue de pousser. Mary-Dell Chilton trouve autre chose, dans l’ADN des cellules de la galle : un fragment d’ADN de la bactérie."],
            ["un segment d’ADN de la bactérie, dans le noyau", "Oui : en 1977, Mary-Dell Chilton trouve un fragment de l’ADN d’un [[plasmide-ti|plasmide]] de la bactérie dans l’ADN des cellules de la galle.", 1],
            ["une bactérie cachée entre les cellules", "On n’en trouve aucune dans ces cellules. Chilton cherche ailleurs : elle trouve un fragment d’ADN de la bactérie, dans l’ADN des cellules de la galle."]]),
        } },
      /* ===== 1. ce qu'il faut savoir ===== */
      { cle: "v-savoir", beat: 1, scene: "apercu", set: { n: 0, bar: 0 }, seq: [{ p: { n: 4 }, d: 1800, w: 200 }], sujet: "les deux brins complémentaires et leur sens",
        text: ["Avant de répondre, quatre idées que tu connais : l’ADN, le gène, le code, l’enzyme.", `Un brin d’ADN porte ${sq(`5′-${SAV}-3′`)}. Quel est le brin d’en face ?`],
        verifie: {
          ...VF([
            [sq(`3′-${SAV_OK}-5′`), true, `Oui : A avec T, G avec C, et le brin d’en face est de sens opposé.`],
            [sq(`5′-${SAV_OK}-3′`), false, `Les bases sont justes, mais le brin d’en face est de sens opposé : s’il est écrit sous le premier, il va de 3′ vers 5′. <a class="gg-lien" href="/pilote/expression-genetique">Revoir la double hélice</a>`, "Les deux brins ont des sens opposés : regarde où sont écrits 5′ et 3′."],
            [sq(`3′-${SAV_OK.replace(/T/g, "U")}-5′`), false, `U n’existe que dans l’ARN : en face d’un A de l’ADN, on met T. <a class="gg-lien" href="/pilote/expression-genetique">Revoir la double hélice</a>`, "Cherche la lettre qui est propre à l’ARN : l’ADN l’emploie-t-il ?"]]),
          reveal: [{ p: { bar: 1 }, d: 900 }],
        } },

      /* ===== 2. un transfert naturel ===== */
      { cle: "adn-t", beat: 2, scene: "cellule", set: ce({ m: 0, q: 1 }), sujet: "ce que porte le segment transféré",
        text: ["La bactérie reste collée à la paroi. Seul le segment [[adn-t|ADN-T]] de son [[plasmide-ti|plasmide Ti]] entre dans le noyau.", { t: "Que doit-il porter pour que la cellule se divise sans arrêt ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { int: 1 }, d: 2200 }],
          apres: { html: "L’ADN-T porte des gènes d’auxine et de cytokinines : deux hormones de croissance. Retiens ce que ce segment apporte à la cellule : on y reviendra." },
          ...VF([
            ["des gènes, lus par la cellule : ils lui font fabriquer des hormones de croissance", true, "Oui : le segment porte des gènes, que la cellule de plante lit. Les hormones qu’elle fabrique la font se diviser."],
            ["des gènes de division de bactérie : la cellule se divise comme une bactérie", false, "Ce que le segment lui apporte, ce sont des gènes qu’elle lit : ils lui font fabriquer des hormones de croissance.", "La cellule garde sa nature de plante. Que peut lui apporter un segment d’ADN, une fois lu ?"],
            ["des hormones de croissance de la bactérie, toutes prêtes à agir", false, "Le segment est de l’ADN : il porte des gènes, pas des hormones. Des hormones apportées une fois s’épuiseraient, alors que la galle continue de pousser.", "Un segment d’ADN porte-t-il des produits tout faits, ou des gènes ?"]]),
        } },
      { cle: "modification", beat: 2, scene: "cellule", set: ce({ m: 0, q: 0, int: 1 }), sujet: "la modification génétique",
        text: ["Le segment a atteint le noyau de la cellule.", { t: "Qu’est-ce qui a changé dans cette cellule ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { div: 1 }, d: 1800 }],
          apres: { html: "<b>Une cellule dont l’ADN porte un gène venu d’un autre être vivant, qu’elle exprime : c’est une [[modification-genetique|modification génétique]] (formulation indicative).</b> Elle se transmet aux cellules filles." },
          ...VF([
            ["son ADN porte un gène venu d’un autre être vivant, qu’elle exprime", true, "Oui : un gène étranger est dans son ADN, et la cellule le lit."],
            ["son ADN porte un gène de plus, venu d’un autre être vivant, mais elle ne le lit pas", false, "Elle lit ce gène : c’est ce qui lui fait fabriquer des hormones de croissance.", "Le gène ajouté reste-t-il sans effet, ou la cellule s’en sert-elle ?"],
            ["un de ses gènes a été remplacé par un gène venu d’un autre être vivant", false, "Elle n’a perdu aucun de ses gènes : le gène étranger s’est ajouté aux siens.", "Les gènes de la cellule ont-ils été retirés, ou le segment s’est-il ajouté à eux ?"]]),
        } },

      /* ===== 3. un problème, des outils ===== */
      { cle: "insuline", beat: 3, scene: "cellule", tag: "1922", set: ce({ m: 1 }), sujet: "l’origine de l’insuline avant le génie génétique",
        text: ["Dès 1922, on soigne des diabétiques avec de l’[[insuline]].", { t: "D’où venait-elle ?", fort: true }],
        pari: {
          label: "Ton pari", apres: { html: "<b>Le projet : faire fabriquer l’insuline humaine par une bactérie.</b>",
          },
          ...BET([
            ["de cellules humaines cultivées", "Elle n’était pas fabriquée à partir de cellules humaines : on l’extrayait du pancréas d’animaux, porcs ou bovins."],
            ["d’une fabrication chimique", "Elle n’était pas fabriquée par synthèse : on l’extrayait du pancréas d’animaux, porcs ou bovins."],
            ["du pancréas d’autres animaux", "Oui : on l’extrayait du pancréas d’autres animaux, porcs ou bovins. Une insuline qui n’est pas humaine.", 1]]),
        } },
      { cle: "plasmide", beat: 3, scene: "cellule", set: ce({ m: 1, pl: 1 }), sujet: "le plasmide, un vecteur",
        text: ["Il faut donner à la bactérie la partie codante du gène humain de l’insuline.", "Elle a, en plus de son chromosome, de petites molécules d’ADN circulaires : des [[plasmide|plasmides]].", { t: "Pourquoi y loger le gène ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { dv: 1 }, d: 1800 }],
          apres: { html: "Un plasmide qui transporte un gène d’une cellule à une autre est un [[vecteur]]. La bactérie lit les gènes d’un plasmide : le gène sera copié et lu." },
          ...VF([
            ["la bactérie copie le plasmide avant de se diviser : le gène sera copié avec lui", true, "Oui : chaque bactérie fille reçoit ses plasmides, donc le gène."],
            ["le plasmide fabrique lui-même la protéine : il suffit d’y mettre le gène", false, "Un plasmide est de l’ADN : il ne fabrique rien. La bactérie copie le plasmide, puis lit ses gènes avec ses ribosomes.", "Un plasmide est de l’ADN. Qui fabrique les protéines dans une bactérie ?"],
            ["pour stocker le gène : il ira ensuite dans le chromosome, seul lu par la bactérie", false, "Le gène reste dans le plasmide, et la bactérie le lit : les gènes d’un plasmide sont exprimés.", "Que fait la bactérie des gènes de ses plasmides : les lit-elle ?"]]),
        } },
      { cle: "defense", beat: 3, scene: "cellule", set: ce({ m: 1, pl: 0 }), sujet: "les enzymes de restriction, une défense des bactéries",
        text: ["Pour ouvrir le plasmide et découper le gène, il faut des ciseaux.", "Les bactéries fabriquent des enzymes qui coupent l’ADN à une séquence précise.", { t: "À quoi leur servent-elles ?", fort: true }],
        pari: {
          label: "Ton pari", reveal: [{ p: { vir: 1 }, d: 1500 }, { p: { cutv: 1 }, d: 1300, w: 200 }, { p: { nob: 1 }, d: 600 }],
          apres: { html: "Ce sont les [[enzyme-restriction|enzymes de restriction]]. Le chromosome de la bactérie, protégé par une modification chimique, n’est pas coupé." },
          ...BET([
            ["à digérer l’ADN de leur nourriture", "Une bactérie digère sa nourriture avec d’autres enzymes. Ces ciseaux servent à se défendre : ils coupent l’ADN d’un virus qui entre."],
            ["à couper l’ADN des virus qui les attaquent", "Oui : l’ADN d’un virus qui entre est coupé en morceaux. Le chromosome de la bactérie, protégé par une modification chimique, ne l’est pas.", 1],
            ["à couper leur propre chromosome avant de se diviser", "Une bactérie qui couperait son chromosome se détruirait : il est protégé par une modification chimique. Ce sont les virus qui sont visés."]]),
        } },

      /* ===== 4. couper (la figure-clé : le couper-coller) ===== */
      { cle: "site", beat: 4, scene: "coupe", set: cp({}), ctl: "site", need: () => S.siteOk, needLabel: "Touche le début du site", sujet: "le site de reconnaissance d’une enzyme de restriction",
        text: [`[[enzyme-restriction|EcoRI]] reconnaît une seule séquence : ${sq(`5′-${SE.seq}-3′`)}.`, "Trouve-la sur le brin du haut : touche son premier nucléotide."] },
      { cle: "palindrome", beat: 4, scene: "coupe", set: cp({ hl: 1 }), sujet: "le site se lit pareil sur les deux brins",
        text: ["Le site est encadré sur le brin du haut.", { t: "Lis le brin du bas, en face du site, de 5′ vers 3′. Quelle séquence obtiens-tu ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { hl2: 1 }, d: 900 }],
          apres: { html: `La même séquence sur les deux brins. Un site qui se lit pareil sur les deux brins est dit [[palindromique]] : le mot n’est pas à retenir.` },
          ...VF([
            [sq(`5′-${SE.seq}-3′`), true, "Oui : lu de 5′ vers 3′, le brin du bas porte la même séquence que le brin du haut."],
            [sq(`5′-${GAUCHE_DROITE}-3′`), false, "Tu as lu le brin du bas de gauche à droite, donc de 3′ vers 5′. Lu de 5′ vers 3′, c’est dans l’autre sens.", "Le brin du bas va de 3′ vers 5′ quand on le lit de gauche à droite : dans quel sens faut-il le lire ?"],
            [sq(`5′-${DECALE}-3′`), false, "Tu lis dans le bon sens, mais une position trop loin : commence au premier nucléotide du site, côté 5′.", "Le sens est bon. Où commence le site sur le brin du bas, côté 5′ ?"]]),
        } },
      { cle: "coupure", beat: 4, scene: "coupe", set: cp({ hl: 1, hl2: 1 }), sujet: "la coupure d’une enzyme de restriction",
        text: [`Sur chaque brin, lu de 5′ vers 3′, EcoRI coupe entre ${X} et ${Y}.`, { t: "Les deux coupures sont-elles face à face ?", fort: true }],
        pari: {
          label: "Ton pari", reveal: [{ p: { cut: 1 }, d: 1600 }, { p: { lib: 1 }, d: 800 }],
          ...BET([
            ["face à face, au début du site", `Tu as lu les deux brins de gauche à droite. Le brin du bas se lit dans l’autre sens : son ${X}-${Y} est à l’autre bout du site, et chaque bout garde ${N} bases libres, ${sq(B)}.`],
            ["décalées, à deux bouts opposés du site", `Oui : le site se lit pareil sur les deux brins, donc chaque coupure est à un bout opposé. Chaque bout garde ${N} bases libres, ${sq(B)}.`, 1],
            ["face à face, au milieu du site", `Une coupure au milieu, en face, laisserait des bouts droits. Ici chaque coupure est entre ${X} et ${Y}, à deux bouts opposés : chaque bout garde ${N} bases libres, ${sq(B)}.`]]),
        } },
      { cle: "bouts-collants", beat: 4, scene: "coupe", set: cp({ cut: 1, lib: 1 }), sujet: "les bouts collants s’apparient",
        text: ["Les deux morceaux sont écartés. Les bases libres de chaque bout sont en couleur.", { t: "Que se passe-t-il si on rapproche ces deux bouts ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { near: 1 }, d: 1500 }],
          apres: { html: `On les appelle des [[bouts-collants|bouts collants]]. Les deux bouts portent ${sq(B)}, et ${sq(B)} s’apparie à ${sq(B)} : c’est ce que donne un site qui se lit pareil sur les deux brins.` },
          ...VF([
            ["ils s’apparient : en face de chaque base libre, sa complémentaire", true, "Oui : lus de 5′ vers 3′, les deux bouts portent la même séquence, et en face l’un de l’autre chaque base trouve sa complémentaire."],
            [`ils ne s’apparient pas : ils portent la même séquence, ${sq(B)}`, false, `Deux bouts qui se font face sont de sens opposés. Lu chacun de 5′ vers 3′, ${sq(B)} porte A en face de T, et T en face de A : ils s’apparient.`, "Les deux bouts se font face, en sens opposés. Compare une base d’un bout avec celle qui lui est en face."],
            ["ils ne s’apparient pas : seul un bout d’une autre enzyme leur convient", false, "Les bouts d’une même enzyme se rejoignent : c’est même la règle. Un bout d’une autre enzyme n’a pas les mêmes bases.", "Avec quel bout un bout d’EcoRI trouve-t-il sa complémentaire : le sien, ou un autre ?"]]),
        } },
      { cle: "sortir-gene", beat: 4, scene: "coupe", set: cp({ frag: "G", hl: 1 }), sujet: "choisir l’enzyme qui encadre la partie codante",
        text: ["Voici un gène et ses sites de coupure.", { t: "On veut sortir la partie codante entière. Quelle enzyme utiliser ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { cut: 1 }, d: 1800 }],
          apres: { html: "Une coupure dans la partie codante la couperait en deux : on choisit l’enzyme dont les sites l’encadrent." },
          ...VF([
            ["EcoRI : ses deux sites encadrent la partie codante", encadre("EcoRI") && !siteDansCodante("EcoRI"), "Oui : EcoRI coupe de part et d’autre, la partie codante sort d’un seul morceau."],
            ["BamHI : un seul site, donc la partie codante sort en une coupure", false, "Le site BamHI est dans la partie codante : la couper en deux la détruirait. Il faut des coupures autour d’elle.", "Où tombe la coupure de BamHI : autour de la partie codante, ou dedans ?"],
            ["les deux : plus de coupures, un gène mieux dégagé", false, "Chaque coupure de plus peut tomber dans la partie codante, et BamHI le fait. Couper plus n’est pas mieux.", "Parmi ces coupures, y en a-t-il une qui tombe dans la partie codante ?"]]),
        } },

      /* ===== 5. coller ===== */
      { cle: "autre-enzyme", beat: 5, scene: "coupe", set: cp({ pieces: 2, cut: 1, lib: 1 }), sujet: "la même enzyme des deux côtés",
        text: [`À gauche, le bout du gène coupé par EcoRI : ${sq(B)}.`, `À droite, un bout de plasmide coupé par BamHI : ${sq(BB)}.`, { t: "Que donne le rapprochement de ces deux bouts ?", fort: true }],
        pari: {
          label: "Ton pari", reveal: [{ p: { near: 1 }, d: 1400 }, { p: { bad: 1 }, d: 800 }],
          ...BET([
            [`un bout refermé : les deux ont ${nbMot(N)} bases libres`, `Compter les bases ne suffit pas : chaque base doit trouver sa complémentaire. Les bases du milieu s’apparient, celles des bords non (${FAUX}) : le bout ne se referme pas.`],
            ["un bout non refermé : toutes les bases ne sont pas complémentaires", `Oui : les bases du milieu s’apparient, celles des bords non (${FAUX}). Le gène et le plasmide se coupent donc avec la même enzyme.`, 1],
            ["un bout refermé : une partie des bases s’apparie, cela suffit", `Il faut que toutes s’apparient. Les bases du milieu le font, celles des bords non (${FAUX}) : le bout ne se referme pas.`]]),
        } },
      { cle: "meme-enzyme", beat: 5, scene: "cellule", set: ce({ m: 1, pl: 1, zp: 1 }), sujet: "un plasmide circulaire coupé une fois",
        text: [`Le plasmide n’a qu’un site EcoRI, marqué sur le dessin.`, { t: "Coupé par EcoRI, que devient-il ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { open: 1 }, d: 1500 }],
          apres: { html: `On ouvre le plasmide avec la même enzyme que le gène : ses deux bouts portent ${sq(B)}, comme ceux du gène.` },
          ...VF([
            ["un seul morceau : l’anneau s’ouvre en un point", nbMorceaux(NBS_P) === 1, "Oui : un anneau coupé en un seul point s’ouvre, sans se séparer en deux."],
            ["deux morceaux : une coupure fait deux bouts, donc deux morceaux", false, "Un anneau coupé en un seul point reste d’un seul tenant : il s’ouvre. Les deux bouts sont ceux du même morceau.", "Une corde coupée en un point donne deux morceaux. Et un anneau coupé en un point ?"],
            ["plusieurs morceaux : EcoRI coupe aussi hors de son site", false, "Une enzyme de restriction ne coupe qu’à son site. Le plasmide n’en a qu’un : une seule coupure.", "L’enzyme coupe-t-elle ailleurs qu’à la séquence qu’elle reconnaît ?"]]),
        } },
      { cle: "appariement", beat: 5, scene: "coupe", set: cp({ pieces: 3 }), sujet: "l’appariement ne suffit pas à relier l’ADN",
        text: ["Le gène est entre deux bouts de plasmide, tous coupés par EcoRI. Les bases libres sont appariées.", { t: "Qu’est-ce qui manque encore ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { gap: 1 }, d: 1100 }],
          apres: { html: "À chaque jonction, il reste une coupure par brin : aucune base ne manque." },
          ...VF([
            ["des liaisons : à chaque jonction, chaque brin garde une coupure", true, "Oui : les deux brins restent appariés ensemble, mais chaque brin reste coupé à chaque jonction."],
            ["rien : l’appariement des bases suffit à tenir le gène", false, "Les bases appariées tiennent mal : à chaque jonction, chaque brin reste coupé.", "L’appariement tient les deux brins ensemble. Et le long d’un même brin, la coupure est-elle refermée ?"],
            ["des bases : la coupure en a enlevé, il faut les remettre", false, "Une coupure ne retire aucune base : rien ne manque, il reste à refermer les coupures.", "Compte les bases avant et après la coupure : en manque-t-il une ?"]]),
        } },
      { cle: "ligase", beat: 5, scene: "coupe", set: cp({ pieces: 3, gap: 1 }), sujet: "la ligase relie les nucléotides voisins",
        text: ["Les coupures sont marquées sur chaque brin.", { t: "Quelle sorte d’enzyme referme ces coupures ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { lig: 1 }, d: 1300 }],
          apres: { html: "Cette enzyme s’appelle la [[ligase]]. <b>Le plasmide porte le gène : c’est un [[adn-recombine|ADN recombiné]].</b>" },
          ...VF([
            ["une enzyme qui relie deux nucléotides voisins d’un même brin", true, "Oui : elle referme chaque coupure en reliant les deux nucléotides voisins."],
            ["l’enzyme de restriction, qui agit en sens inverse", false, "L’enzyme de restriction coupe : elle a fait les coupures. Pour les refermer, il faut une autre enzyme.", "Qui a fait ces coupures ? Peut-elle aussi les refermer ?"],
            ["une enzyme qui renforce les liaisons entre les bases appariées des deux brins", false, "Les bases appariées tiennent déjà les deux brins ensemble. Ce qui manque, c’est la liaison le long de chaque brin, entre deux nucléotides voisins.", "La coupure est-elle entre les deux brins, ou le long d’un même brin ?"]]),
        } },

      /* ===== 6. dans la bactérie ===== */
      { cle: "transfert", beat: 6, scene: "cellule", set: ce({ m: 1, pl: 1, ex: 1 }), sujet: "la transformation : un plasmide de plus",
        text: ["Le plasmide recombiné est prêt, hors de la bactérie.", "Mises au contact des plasmides, certaines bactéries en font entrer un.", { t: "Qu’a reçu une bactérie qui en a fait entrer un ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { en: 1 }, d: 1800 }],
          apres: { html: "L’entrée d’un plasmide dans une bactérie s’appelle la [[transformation]]." },
          ...VF([
            ["un plasmide de plus, à côté de son chromosome inchangé", true, "Oui : le plasmide reste un anneau à part, et le chromosome de la bactérie ne bouge pas."],
            ["un plasmide qui se fond dans son chromosome", false, "Le plasmide reste indépendant du chromosome : c’est même sa définition.", "Un plasmide est une molécule d’ADN indépendante du chromosome : se fond-il dedans ?"],
            ["un plasmide dont le gène prend la place d’un des siens", false, "Le gène étranger s’ajoute : il ne remplace aucun gène de la bactérie. C’est un gène de plus.", "Le plasmide enlève-t-il un gène à la bactérie, ou lui en apporte-t-il un ?"]]),
        } },
      { cle: "selection", beat: 6, scene: "boites", set: { pl: 0, ab: 0 }, sujet: "le tri sur antibiotique",
        text: ["Mises au contact des plasmides, une partie seulement des bactéries en a fait entrer un.", "Rien ne les distingue à l’œil. Le plasmide porte aussi un gène de résistance à un antibiotique.", { t: "Sur un milieu qui contient cet antibiotique, lesquelles poussent ?", fort: true }],
        pari: {
          label: "Ton pari", reveal: [{ p: { pl: 1 }, d: 900 }, { p: { ab: 1 }, d: 1600 }],
          ...BET([
            ["toutes : l’antibiotique les rend résistantes", "Un antibiotique ne rend personne résistant. Seules celles qui ont reçu le plasmide, donc le gène de résistance, poussent ; les autres s’arrêtent."],
            ["celles qui ont le plasmide : il porte la résistance", "Oui : le gène de résistance voyage avec le gène utile. L’antibiotique ne crée rien : il trie.", 1],
            ["aucune : l’antibiotique tue les bactéries", "Il tue celles qui n’ont pas le gène de résistance. Celles qui ont reçu le plasmide poussent : l’antibiotique trie."]]),
        } },
      { cle: "rappel", beat: 6, scene: "boites", set: { pl: 1, ab: 1 }, sujet: "les bouts d’un gène et d’un plasmide coupés par la même enzyme",
        text: ["Mi-parcours, le bon moment pour une pause.", { t: "Un gène et un plasmide sont coupés tous deux par EcoRI. Quels sont leurs bouts ?", fort: true }],
        verifie: {
          apres: { html: `Face à face : ${sq(`5′-${HAUT}-3′`)} au-dessus de ${sq(`3′-${BASLG}-5′`)}, apparié base à base. Les bouts du gène et du plasmide s’apparient : relis la partie « Couper ».` },
          ...VF([
            [`deux bouts ${sq(B)}, qui s’apparient l’un à l’autre`, true, `Oui : EcoRI laisse ${sq(B)} de chaque côté, et deux bouts de même enzyme s’apparient.`],
            [`deux bouts ${sq(B)} : la même séquence, ils ne s’apparient pas`, false, `Deux bouts qui se font face sont de sens opposés : ${sq(B)} s’apparie à ${sq(B)}.`, "Deux bouts qui se font face se lisent en sens opposés : compare-les base à base."],
            ["deux bouts droits, sans base libre", false, "La coupure d’EcoRI est décalée : chaque bout garde des bases libres.", "Les deux coupures sont-elles face à face, ou décalées ?"]]),
        } },
      { cle: "code-commun", beat: 6, scene: "cellule", set: ce({ m: 1, pl: 1, en: 1, ex: 1, rib: 1 }), sujet: "le code génétique est commun",
        text: ["Le plasmide recombiné est dans la bactérie. Le gène est humain, la bactérie est une bactérie.", { t: "Que fabrique-t-elle à partir de ce gène ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { prot: 1 }, d: 2200 }],
          apres: { html: "<b>Un gène ne se lit pas autrement ailleurs.</b>" },
          ...VF([
            ["une insuline humaine : avec la même suite d’acides aminés que chez nous", true, "Oui : le code est le même, la bactérie lit les codons comme nous. Un gène humain donne la même suite d’acides aminés."],
            ["une autre protéine : la bactérie lit les gènes avec son propre code", false, "Le code génétique est le même chez presque tous les êtres vivants : la bactérie lit les codons comme nous.", "Le code est le même chez presque tous les êtres vivants : revois, dans la leçon précédente, la lecture du tableau du code."],
            ["une insuline différente : elle utilise d’autres acides aminés que les nôtres", false, "Chaque codon désigne le même acide aminé chez la bactérie et chez nous : la suite d’acides aminés est la même.", "Un même codon désigne-t-il le même acide aminé chez la bactérie et chez nous ?"]]),
        } },
      { cle: "trois-insulines", beat: 6, scene: "table", set: tb({ mode: "ins" }), seq: [{ p: { n: 3 }, d: 1500, w: 200 }], sujet: "lire un tableau : l’insuline de la bactérie",
        text: ["Voici trois insulines.", { t: "En te basant sur ce tableau, quelle insuline est la plus proche de l’insuline humaine ?", fort: true }],
        pari: {
          label: "Ta réponse",
          apres: { html: `Le gène est humain et le code est commun : la bactérie fabrique la même suite d’acides aminés que l’insuline humaine. Les insulines de porc et de bœuf diffèrent respectivement ${deNb(INS.porc.diff)} et ${deNb(INS.boeuf.diff)} acides aminés. 1978 : une bactérie fabrique l’insuline humaine, sans prélever de pancréas d’animal.` },
          ...VF([
            ["celle de la bactérie", true, `Oui : ${nbOuAucun(INS.bacterie.diff)} acide aminé de différence, car son gène est humain et lu avec le même code que le nôtre.`],
            ["celle de bœuf", false, `Plus la différence est grande, plus l’insuline est éloignée de l’humaine : ${nbMot(INS.boeuf.diff)} est la plus grande des différences du tableau.`, `Une différence de ${nbMot(INS.boeuf.diff)} acides aminés rapproche-t-elle de l’insuline humaine, ou en éloigne-t-elle ?`],
            ["celle de porc", false, `Une différence ${deNb(INS.porc.diff)} acide aminé est petite, mais la ligne de la bactérie en compte moins encore : ${nbOuAucun(INS.bacterie.diff)}.`, "Relis les trois lignes du tableau : laquelle a la plus petite différence ?"]]),
        } },
      { cle: "pas-humaine", beat: 6, scene: "cellule", set: ce({ m: 1, pl: 1, en: 1, ex: 1, rib: 1, prot: 1 }), sujet: "la bactérie reste une bactérie",
        text: ["La bactérie fabrique de l’insuline humaine.", { t: "Qu’est-elle devenue ?", fort: true }],
        pari: {
          label: "Ta réponse",
          apres: { html: "Un gène sur des milliers : tout le reste de la bactérie est inchangé. Les exercices reprennent ce piège." },
          ...VF([
            ["une protéine humaine de plus : tout le reste d’elle est bactérien", true, "Oui : elle a un gène humain de plus et fabrique une protéine humaine de plus. Elle reste une bactérie."],
            ["elle devient en partie humaine : elle a reçu un gène humain", false, "Un gène humain ne rend pas la bactérie humaine : elle fabrique une protéine humaine de plus, c’est tout.", "Combien de gènes humains a-t-elle reçus, sur les milliers de gènes qu’elle porte ?"],
            ["elle perd ses propres protéines : la nôtre les remplace", false, "Elle garde tous ses gènes : le gène humain s’ajoute aux siens, aucune de ses protéines ne disparaît.", "Le plasmide enlève-t-il des gènes à la bactérie, ou lui en ajoute-t-il un ?"]]),
        } },

      /* ===== 7. retour à la galle ===== */
      { cle: "desarme", beat: 7, scene: "cellule", set: ce({ m: 0, zp: 1 }), sujet: "le plasmide Ti désarmé",
        text: ["Voici le plasmide Ti, avec son segment ADN-T, qui porte les gènes de la galle.", { t: "On veut donner un gène utile à une plante, sans galle. Que faire ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { gal: 1 }, d: 1100 }, { p: { ins: 1 }, d: 1100, w: 200 }],
          apres: { html: "On obtient un [[desarme|plasmide désarmé]]. 1983 : premières plantes modifiées par un plasmide Ti désarmé." },
          ...VF([
            ["remplacer les gènes de la galle par le gène utile", true, "Oui : sans les gènes de la galle, la plante reste saine ; le gène utile prend leur place."],
            ["garder les gènes de la galle et ajouter le gène utile", false, "Avec les gènes de la galle, la galle pousse encore. Il faut les retirer.", "Si on garde les gènes de la galle dans le plasmide, que fait la plante ?"],
            ["renoncer à cette bactérie : elle rend la plante malade", false, "C’est la bactérie qui sait transférer un segment d’ADN dans une plante : on garde ce talent, on retire ce qui rend malade.", "Qu’est-ce qui rend la plante malade : toute la bactérie, ou certains de ses gènes ?"]]),
        } },
      { cle: "plante-entiere", beat: 7, scene: "levels", set: lv({ m: 1 }), sujet: "la modification génétique se transmet aux cellules filles",
        text: ["Pour aller plus loin : cultivée, une seule cellule peut donner une plante entière.", { t: "Dans la plante issue de cette cellule transformée, quelles cellules portent le gène ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { tous: 1 }, d: 1800 }],
          apres: { html: "La modification génétique est transmise à toutes les cellules issues de la cellule transformée : voir la leçon sur la mitose." },
          ...VF([
            ["toutes : avant chaque mitose, l’ADN est copié, avec le gène", true, "Oui : l’ADN est copié avant chaque mitose, gène compris, puis partagé. Toutes les cellules de la plante descendent de la cellule transformée."],
            ["celles de la tige : là où la bactérie est entrée", false, "La bactérie n’intervient plus ici : la plante est issue d’une cellule déjà transformée, donc toutes ses cellules sont ses descendantes.", "D’où vient chaque cellule de cette plante : de la bactérie, ou de la cellule de départ ?"],
            ["la cellule de départ seulement : ses filles n’ont pas le gène", false, "Avant de se diviser, une cellule copie son ADN : ses cellules filles reçoivent le gène.", "Que devient l’ADN d’une cellule avant une mitose : est-il copié, avec le gène ?"]]),
        } },
      { cle: "bt", beat: 7, scene: "bt", set: { g: 0 }, sujet: "un gène de Bt dans le maïs",
        text: ["Une bactérie du sol, <i>Bacillus thuringiensis</i> (Bt), a été découverte chez des vers à soie.", "On a donné au maïs quelque chose qui vient d’elle.", { t: "Quoi ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { g: 1 }, d: 1600 }],
          apres: { html: "Le gène vient de la bactérie ; la plante fabrique elle-même une [[bt|protéine toxique pour des insectes nuisibles]]." },
          ...VF([
            ["un gène qui fait fabriquer une protéine toxique", true, "Oui : le maïs reçoit le gène et fabrique lui-même la protéine."],
            ["la bactérie Bt entière, qui vit dans le maïs", false, "Comme pour la galle, ce n’est pas la bactérie qui passe : c’est un segment d’ADN, avec un gène.", "Qu’est-ce qui passe de la bactérie à la plante : la bactérie, ou un morceau de son ADN ?"],
            ["un insecticide pulvérisé, qui entre dans la plante", false, "Un produit pulvérisé reste un produit : la plante modifiée, elle, a un gène de plus et fabrique la protéine toute seule.", "Un insecticide pulvérisé est-il dans l’ADN de la plante, ou à sa surface ?"]]),
        } },
      { cle: "cible", beat: 7, scene: "table", set: tb({ mode: "cry" }), seq: [{ p: { n: 3 }, d: 1500, w: 200 }], sujet: "lire un tableau : une protéine qui vise un insecte",
        text: ["Une même protéine, trois animaux.", { t: "En te basant sur ce tableau, explique pourquoi cette protéine ne touche pas tous les animaux.", fort: true }],
        pari: {
          label: "Ta réponse",
          apres: { html: "Un animal dont l’intestin n’a pas le récepteur ne peut pas être touché par la protéine. Elle vise le ravageur, et laisse les autres animaux intacts." },
          ...VF([
            ["elle n’agit que sur les animaux dont l’intestin porte son récepteur", true, "Oui : seul l’insecte A a le récepteur, et lui seul est touché."],
            ["elle agit sur tout animal qui en mange, selon la dose", false, "Le tableau montre l’inverse : l’insecte B et le mammifère n’ont aucun effet. Elle n’agit que là où le récepteur existe.", "Dans le tableau, tous les animaux sont-ils touchés ?"],
            ["elle n’agit que sur les petits animaux", false, "L’insecte B est petit, et la protéine ne le touche pas : ce n’est pas la taille qui compte, c’est le récepteur.", "Dans le tableau, un animal petit est-il toujours touché ?"]]),
        } },
      { cle: "manger", beat: 7, scene: "table", set: tb({ mode: "plus" }), sujet: "la digestion de l’ADN mangé",
        text: ["Pour aller plus loin, hors programme du bac. Une question de société existe sur les OGM : ce n’est pas celle-ci.", { t: "Quand on mange une plante Bt, que devient son ADN ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { dig: 1 }, d: 1800 }],
          apres: { html: "L’ADN est découpé pendant la digestion, pour une plante Bt comme pour tout aliment : il y en a toujours eu dans la nourriture. Ce sont les enzymes de la digestion, comme dans la leçon sur le rôle des enzymes." },
          ...VF([
            ["la digestion découpe l’ADN mangé, comme celui de tout aliment", true, "Oui : l’ADN d’un aliment est découpé par la digestion, qu’il soit modifié ou non."],
            ["les gènes mangés entrent dans nos cellules et les modifient", false, "L’ADN mangé est découpé en petits morceaux : il ne passe pas dans nos cellules avec ses gènes.", "Que fait la digestion d’une grosse molécule comme l’ADN d’un aliment ?"],
            ["les gènes mangés entrent dans les cellules de l’intestin seulement", false, "L’ADN mangé est découpé avant : aucun gène entier n’atteint les cellules de l’intestin.", "L’ADN arrive-t-il entier jusqu’aux cellules de l’intestin ?"]]),
        } },

      /* ===== 8. le schéma ===== */
      { cle: "v-etapes", beat: 8, scene: "schema", set: { dessin: 0, pl: 0, cur: 0 }, sujet: "l’ordre des étapes du transfert d’un gène",
        text: ["Au bac, on demande de résumer les étapes du génie génétique.", { t: "Remets les étapes dans l’ordre.", fort: true }],
        verifie: {
          apres: { html: `<ol class="gg-liste">${ETAPES_LONGUES.map((e) => `<li>${e}</li>`).join("")}</ol>` },
          ...VF([
            [suite([0, 1, 2, 3, 4, 5]), true, "Oui : on prépare le gène et le plasmide, on les relie, la bactérie reçoit le plasmide, on trie, puis la bactérie fabrique la protéine."],
            [suite([0, 1, 2, 4, 3, 5]), false, "Le tri vient après l’entrée du plasmide : il faut d’abord que des bactéries aient reçu un plasmide.", "On trie les bactéries qui ont reçu le plasmide : ont-elles déjà pu le recevoir ?"],
            [suite([0, 2, 1, 3, 4, 5]), false, "La ligase relie un gène à un plasmide déjà ouvert : il faut ouvrir le plasmide avant de relier.", "Peut-on relier le gène à un plasmide qui n’est pas encore coupé ?"]]),
        } },
      { cle: "schema", beat: 8, scene: "schema", set: { dessin: 0, pl: 0, cur: 0 }, seq: [{ p: { dessin: 1 }, d: 1200, w: 200 }], ctl: "schema", need: () => S.schema >= REPERES.length, needLabel: "Place les légendes", sujet: "le schéma des étapes du génie génétique",
        text: ["Au bac, on demande ce schéma.", "Pour chaque repère, du 1 au 6, choisis sa légende."] },

      /* ===== 9. au bac ===== */
      { cle: "bac-doc", beat: 9, scene: "bac", set: bc({}), seq: [{ p: { doc: 1 }, d: 1100, w: 300 }], sujet: "le premier geste : repérer les sites qui encadrent la partie codante",
        text: ["Document 1 : un fragment d’ADN portant la partie codante d’un gène, et un plasmide.", "En vous basant sur le document 1, déterminez l’enzyme de restriction à utiliser pour insérer cette partie codante dans le plasmide ; justifiez. (1 pt, indicatif)", { t: "Ton premier geste ?", fort: true }],
        pari: {
          label: "Ta réponse", reveal: [{ p: { hl: 1 }, d: 1200 }],
          apres: { html: "Les sites hors de la partie codante se surlignent. Ce geste a été construit quand tu as sorti la partie codante du gène." },
          ...VF([
            ["Repérer les sites qui encadrent la partie codante sans la couper", true, "Oui : une enzyme qui coupe dans la partie codante la détruirait, il faut des sites autour d’elle."],
            ["Écrire l’ARNm de la partie codante, comme dans la leçon précédente", false, "Ce geste servait à lire un gène. Ici on veut l’insérer : il faut choisir où couper.", "Veut-on lire le gène, ou le sortir et l’insérer dans un plasmide ?"],
            ["Choisir l’enzyme qui coupe le plus souvent le fragment", false, "Couper plus n’est pas mieux : une coupure de plus peut tomber dans la partie codante.", "Que risque une coupure supplémentaire dans le fragment ?"]]),
        } },
      { cle: "bac-enzyme", beat: 9, scene: "bac", set: bc({ doc: 1, hl: 1 }), ctl: "lignes", sujet: "rédiger le choix de l’enzyme",
        text: ["Deuxième geste : tu écris la réponse, une ligne par idée."],
        deriv: [
          { tex: "", alt: `${M_ECO} coupe deux fois, de part et d’autre de la partie codante`, h: `<b>${M_ECO}</b> coupe deux fois, de part et d’autre de la partie codante`, r: "Elle la laisse entière. (0,25 pt, indicatif)" },
          { tex: "", alt: `${M_BAM} coupe à l’intérieur de la partie codante : écartée`, h: `<b>${M_BAM}</b> coupe à l’intérieur de la partie codante : écartée`, r: "Elle la couperait en deux. (0,25 pt, indicatif)", p: { e2: 1 } }],
        pari: {
          label: "Ligne 3", reveal: [{ p: { e2: 1, e3: 1 }, d: 1000 }],
          apres: { html: `<p>3. <b>Le plasmide porte un site ${M_ECO}</b> : la même enzyme l’ouvre, et les bouts sont complémentaires. (0,25 pt, indicatif)</p><p>4. <b>Une ligase</b> relie le gène et le plasmide : ADN recombiné. (0,25 pt, indicatif)</p>` },
          ...VF([
            [`Le plasmide a un site ${M_ECO} : on l’ouvre avec ${M_ECO}, les bouts s’apparient`, true, "Oui : la même enzyme des deux côtés donne des bouts qui s’apparient."],
            [`Le plasmide porte un site ${M_BAM} : on l’ouvre avec ${M_BAM}, pour y loger le gène`, false, `Avec deux enzymes différentes, les bouts ne s’apparient pas : le gène coupé par ${M_ECO} ne se colle pas à un plasmide coupé par ${M_BAM}.`, `Le gène a été coupé par ${M_ECO} : avec quelle enzyme faut-il ouvrir le plasmide ?`],
            [`On coupe le gène avec ${M_ECO} et on recolle les bouts avec ${M_ECO}`, false, `${M_ECO} coupe, elle ne recolle pas : c’est le rôle d’une autre enzyme, la ligase.`, "Qui recolle les bouts : l’enzyme qui coupe, ou une autre ?"]]),
        } },
      { cle: "bac-2", beat: 9, scene: "table", set: tb({ mode: "lots", n: 3 }), sujet: "comparer la croissance de trois lots sur antibiotique",
        text: ["Document 2 : trois lots de bactéries, mises au contact de plasmides, cultivées avec et sans antibiotique.", "1. En vous basant sur le document 2, comparez la croissance des trois lots sur le milieu contenant l’antibiotique, puis expliquez la présence de la protéine humaine dans le seul lot 1. (1,5 pt, indicatif)", { t: "La ligne de la comparaison ?", fort: true }],
        pari: {
          label: "Ligne 1",
          apres: { html: `Une comparaison s’appuie sur le document : avec l’antibiotique, les ${LOTS_PV} poussent, le ${LOT_NON} non. (0,5 pt, indicatif)` },
          ...VF([
            [`Les ${LOTS_PV} poussent, pas le ${LOT_NON}`, true, "Oui : c’est ce que montre la colonne « avec antibiotique ». Seuls poussent les lots dont le plasmide porte le gène de résistance."],
            ["Le lot 1 pousse, pas les lots 2 et 3", false, "Tu as lu la colonne de la protéine humaine : le lot 1 est le seul à la fabriquer. Mais le lot 2 pousse aussi avec l’antibiotique : son plasmide porte le gène de résistance.", "Quelle colonne du document montre la croissance sur antibiotique ? Relis-la, lot par lot."],
            ["Les lots 1, 2 et 3 poussent tous", false, `C’est vrai sans antibiotique. Avec lui, le ${LOT_NON} ne pousse pas : il n’a pas de plasmide, donc pas de gène de résistance.`, "La question porte sur le milieu avec antibiotique : lis-tu la bonne colonne ?"]]),
        } },
      { cle: "bac-2-prot", beat: 9, scene: "table", set: tb({ mode: "lots", n: 3 }), sujet: "expliquer la présence de la protéine humaine",
        text: ["Même document 2.", { t: "La ligne de l’explication ?", fort: true }],
        pari: {
          label: "Ligne 2",
          apres: { html: "On explique avec le gène, pas avec le seul plasmide. (1 pt, indicatif)" },
          ...VF([
            ["Le plasmide du lot 1 porte le gène humain : la bactérie lit ce gène et fabrique la protéine", true, "Oui : le lot 2 a un plasmide sans le gène humain, donc sans la protéine."],
            ["Un plasmide suffit : toute bactérie qui en a un fabrique la protéine humaine", false, "Le lot 2 a un plasmide et n’a pas la protéine : son plasmide, non coupé, ne porte pas le gène humain. Un plasmide ne suffit pas.", "Le lot 2 a un plasmide : fabrique-t-il la protéine humaine ?"],
            ["La bactérie du lot 1 est devenue humaine : elle fabrique donc la protéine", false, "Une bactérie ne devient pas humaine : elle fabrique une protéine de plus, grâce à un gène de plus.", "Que reçoit la bactérie du lot 1 : un organisme humain, ou un gène ?"]]),
        } },
      { cle: "bac-2-concl", beat: 9, scene: "table", set: tb({ mode: "lots", n: 3 }), sujet: "déduire la modification génétique",
        text: ["Même document 2.", "2. Déduisez ce qu’a subi la bactérie du lot 1. (0,5 pt, indicatif)", { t: "La ligne de la déduction ?", fort: true }],
        pari: {
          label: "Ligne 3",
          apres: { html: "La déduction nomme la modification génétique, avec ses trois éléments : un gène étranger, exprimé, transmis. (0,5 pt, indicatif)" },
          ...VF([
            ["Elle a reçu un gène étranger, l’exprime et le transmet : c’est une modification génétique", true, "Oui : un gène étranger est exprimé, et ses cellules filles le porteront."],
            ["Elle a reçu un plasmide, comme celle du lot 2 : c’est une modification génétique de même effet", false, "Le lot 2 a reçu le gène de résistance, pas le gène humain : il ne fabrique pas la protéine. Seul le lot 1 a reçu le gène humain et l’exprime.", "Les lots 1 et 2 fabriquent-ils la même protéine ?"],
            ["Elle a réagi à l’antibiotique, qui lui fait fabriquer la protéine : c’est une adaptation", false, "L’antibiotique trie les bactéries, il ne fait rien fabriquer. La protéine vient du gène du plasmide : ce n’est pas une adaptation.", "L’antibiotique crée-t-il quelque chose, ou sert-il à trier ?"]]),
        } },
      { cle: "bac-p1-vf", beat: 9, scene: "bac", set: bc({ c: 1 }), sujet: "le plasmide, une définition de la Partie I",
        text: ["Une question réelle de la Partie I : session de rattrapage 2024, question III, proposition d.", "« Le plasmide est une molécule d’ADN circulaire indépendante du chromosome bactérien. »", { t: "Écris :", fort: true }],
        pari: {
          label: "Ta réponse",
          apres: { html: "Sous la forme d’examen : <b>(d, Vrai)</b>. Note : (0,25x4) pt, pour les quatre propositions." },
          ...VF([
            ["(d, Vrai) : un anneau d’ADN, à part du chromosome", true, "Oui : un plasmide est une molécule d’ADN circulaire, indépendante du chromosome."],
            ["(d, Faux) : le plasmide fait partie du chromosome bactérien", false, "Le plasmide est une molécule à part : il ne fait pas partie du chromosome.", "Le plasmide est-il dans le chromosome, ou à côté de lui ?"],
            ["(d, Faux) : le plasmide est une molécule d’ARN", false, "Le plasmide est une molécule d’ADN, comme le chromosome : un anneau d’ADN.", "De quoi est fait un plasmide : d’ADN, ou d’ARN ?"]]),
        } },
      { cle: "bac-redige", beat: 9, scene: "bac", set: bc({ df: 1 }), sujet: "définir le génie génétique et citer deux applications",
        text: ["SVT, filière SVT, session normale 2020, Partie I (restitution des connaissances), question I : 1 pt en tout.", { t: "À toi de rédiger : une phrase pour la définition, une ligne par exemple.", fort: true }],
        redige: {
          sur: 1, consigne: "Prends une feuille et écris tes deux réponses. Ensuite, on compare avec le corrigé.",
          indices: ["Pour la définition, dis deux choses : ce qu’on fait à l’organisme, puis dans quel but.", "Pour chaque exemple, nomme l’organisme modifié ou le produit obtenu, et à quoi il sert."],
          lignes: [
            { t: "J’ai écrit que ce sont des techniques qui modifient l’ADN d’une cellule ou d’un organisme.", p: 0.25 },
            { t: "J’ai dit le but : lui faire exprimer un nouveau caractère.", p: 0.25 },
            { t: "J’ai cité un exemple agricole, comme une plante qui résiste aux insectes nuisibles.", p: 0.25 },
            { t: "J’ai cité un exemple médical, comme la production d’insuline humaine.", p: 0.25 }],
          note: "Le corrigé accepte toute définition et tout exemple corrects ; il donne 0,5 pour la définition, son partage en deux est le nôtre. « Transférer un gène d’un être vivant à un autre pour qu’il l’exprime » compte pour les deux premières lignes.",
        } },

      /* ===== 10. bilan ===== */
      { cle: "fin", beat: 10, scene: "end", set: { n: 0 }, seq: [{ p: { n: 4 }, d: 2800, w: 300 }], text: ["Fin de la séance. La scène résume ce que tu as compris."], html: () => finHTML() },
    ];

    /* les mots à fiche : insécables, dans tous les textes du panneau */
    STEPS.forEach((st) => {
      if (typeof st.text === "function") { const f = st.text; st.text = () => nwL(f()); } else st.text = nwL(st.text);
      const P = st.pari || st.verifie;
      if (P) { P.opts.forEach((o) => { o.fb = nw(o.fb); if (o.indice) o.indice = nw(o.indice); }); if (P.apres && P.apres.html) P.apres.html = nw(P.apres.html); }
      if (st.deriv) st.deriv.forEach((x) => { if (x.r) x.r = nw(x.r); });
    });

    /* ---------- la fin : une ligne de résultat, les exercices, le détail replié ---------- */
    // [clé, ce qu'on retient, l'exercice qui le travaille, indice de la bonne réponse si l'étape est un pari]
    const PIEGES = [
      ["autre-enzyme", "la même enzyme des deux côtés", "l’exercice « Choisir l’enzyme de restriction »", 1],
      ["sortir-gene", "l’enzyme dont les sites encadrent la partie codante", "l’exercice « Choisir l’enzyme de restriction »"],
      ["bouts-collants", "deux bouts de même enzyme s’apparient", "l’exercice « Les bouts collants d’une coupure »"],
      ["selection", "l’antibiotique trie, il ne crée rien", "l’exercice « Trier sur antibiotique »", 1],
      ["pas-humaine", "un gène de plus, la bactérie ne devient pas humaine", "l’exercice « Qu’est-ce qui a changé ? »"],
      ["meme-enzyme", "un anneau coupé une fois s’ouvre en un seul morceau", "l’exercice « Un plasmide coupé »"]];
    const resultat = ([k, , , bon]) => (bon != null ? (rep(k) == null ? null : rep(k) === bon) : juste(k));
    function finHTML() {
      const res = PIEGES.map(resultat);
      const rows = res.map((ok, i) => `<li class="${ok === true ? "ok" : ok === false ? "ko" : ""}">${ok === true ? "✓" : ok === false ? "✗" : "·"} ${PIEGES[i][1]}</li>`).join("");
      const { phrase } = ctx.bilan();
      const P = STEPS.filter((s) => s.pari && !s.pari.opts.some((o) => o.ok)), faits = P.filter((s) => rep(s.cle) != null).length;
      const plan = res.map((ok, i) => (ok === false ? `Le piège « ${PIEGES[i][1]} » : ${PIEGES[i][2]}.` : null)).filter(Boolean)
        .concat([res.every((ok) => ok !== false) ? "Aucun piège ne t’a eu : va directement à l’exercice sur les étapes du transfert d’un gène." : "Puis l’exercice sur les étapes du transfert d’un gène : le schéma du bac."]).map((x) => `<li>${x}</li>`).join("");
      return ty(`<p class="res">${phrase} Tes paris : ${faits} faits.</p>`
        + `<a class="lien-exos" href="/pilote/genie-genetique/exercices">Faire les exercices →</a>`
        + `<details class="detail"><summary>Voir le détail</summary><ul class="prof">${rows}</ul><div class="next"><div class="pari-k">Par où commencer les exercices</div><ol>${plan}</ol></div></details>`);
    }

    /* ---------- contrôles par étape ---------- */
    S.siteOk = false; S.siteKo = new Set(); S.schema = 0; S.schemaKo = new Set();
    const CTL = {
      // la manipulation « site » : toucher le premier nucléotide du site, sur le brin du haut
      site: {
        html: () => `<div class="ctl gg-ctl"><div class="gg-bases" role="group" aria-label="Les nucléotides du brin du haut">${[...FRAG_A].map((b, i) => `<button type="button" class="ctl-btn gg-b" data-i="${i}" aria-label="nucléotide ${i + 1}, ${b}">${b}</button>`).join("")}</div></div><p class="ctl-note" id="sitefb" aria-live="polite"></p>`,
        init() {
          const sc = scenes.coupe;
          const sync = (msg) => {
            root.querySelectorAll(".gg-b").forEach((b) => { const i = +b.dataset.i; b.disabled = S.siteOk || S.siteKo.has(i); b.classList.toggle("fait", S.siteOk && i === SITE_A); });
            const m = S.siteOk ? `Oui : le site ${sq(SE.seq)} commence ici. EcoRI ne coupe qu’à cet endroit du fragment.` : msg || "Touche un nucléotide du brin du haut.";
            $("#sitefb").innerHTML = ty(m);
            sc.p.hl = S.siteOk ? 1 : 0; sc.p.sel = S.siteOk ? -1 : sc.p.sel; sc.render(); ctx.majNav();
          };
          const choisir = (i) => {
            if (S.siteOk || S.siteKo.has(i)) return;
            if (i === SITE_A) { S.siteOk = true; sc.p.sel = -1; sync(); return; }
            S.siteKo.add(i); sc.p.sel = i; sc.render();
            sync(`Pas ici : à partir de ce nucléotide, les six suivants, lus de 5′ vers 3′, ne forment pas ${sq(SE.seq)}. Lis six bases de suite.`);
          };
          root.querySelectorAll(".gg-b").forEach((b) => b.addEventListener("click", () => choisir(+b.dataset.i)));
          hooks.onBase = choisir;
          sync();
        },
      },
      // le schéma de synthèse : un repère à la fois, l'élève choisit sa légende ; une légende fausse reçoit un indice
      schema: {
        html: () => { const L = [...REPERES.map((r) => r.t)].sort((a, b) => a.localeCompare(b, "fr")); return `<div class="ctl gg-ctl"><div class="gg-chips" role="group" aria-label="Les légendes">${L.map((t) => `<button type="button" class="gg-chip ctl-btn" data-leg="${t}">${t}</button>`).join("")}</div></div><p class="ctl-note" id="schfb" aria-live="polite"></p>`; },
        init() {
          const sc = scenes.schema;
          const sync = (msg) => {
            const n = S.schema, fini = n >= REPERES.length; sc.p.pl = n; sc.render();
            root.querySelectorAll("[data-leg]").forEach((b) => { const t = b.dataset.leg, place = REPERES.findIndex((r) => r.t === t) < n; b.disabled = fini || place || S.schemaKo.has(t); b.classList.toggle("gg-place", place); });
            $("#schfb").innerHTML = ty((msg ? msg + "<br>" : "") + (fini ? "Les six repères sont légendés : c’est le schéma attendu au bac." : `Repère ${n + 1} : quelle légende ?`));
          };
          root.querySelectorAll("[data-leg]").forEach((b) => b.addEventListener("click", () => {
            const n = S.schema; if (n >= REPERES.length) return;
            const t = b.dataset.leg, R = REPERES[n];
            if (t === R.t) { S.schema = n + 1; S.schemaKo = new Set(); sync(`<b>${n + 1}. ${t}</b> : juste.`); ctx.majNav(); }
            else { S.schemaKo.add(t); sync(`Pas « ${t} » pour le repère ${n + 1}. Indice : ${R.i}`); }
          }));
          sync("");
        },
      },
      // une rédaction ligne à ligne, dans la police de l'interface
      lignes: { html: () => "", init(st) { root.querySelectorAll("#body .deriv li").forEach((li) => { const x = st.deriv[+li.dataset.l], m = li.querySelector(".m"); if (m && x && x.h) { m.innerHTML = ty(x.h); m.dataset.done = "1"; m.classList.add("gg-ligne"); } }); } },
    };

    /* une fiche de mot qui s'ouvre sous le texte : on la ramène à l'écran */
    const surMot = (e) => { if (e.target.closest && e.target.closest(".mot")) setTimeout(() => { const z = $("#motz"); if (z && z.firstChild) z.scrollIntoView({ block: "nearest", behavior: ctx.RM.matches ? "auto" : "smooth" }); }, 30); };
    root.addEventListener("click", surMot);

    return {
      BEATS, STEPS, CTL, mots, autrement: AUTREMENT,
      reset() { S.siteOk = false; S.siteKo = new Set(); S.schema = 0; S.schemaKo = new Set(); },
      plain: (s) => s.replace(/(\d)′/g, "$1 prime").replace(/n° /g, "numéro ").replace(/\b[ACGTU]{2,}\b/g, (m) => m.split("").join(" ")).replace(/→/g, ", "),
      demonter() { root.removeEventListener("click", surMot); },
    };
  });
}
